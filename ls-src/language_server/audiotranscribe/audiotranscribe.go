// Package audiotranscribe streams audio over gRPC BidiGenerateContent to the
// AICode PredictionService and accumulates live/final input transcriptions.
package audiotranscribe

import (
	"context"
	"errors"
	"fmt"
	"io"
	"strings"
	"sync"
	"time"
	"unicode"
	"unicode/utf8"

	"golang.org/x/oauth2"
	"google.golang.org/grpc"
	"google.golang.org/grpc/credentials"
	"google.golang.org/grpc/credentials/oauth"
	"google.golang.org/grpc/metadata"
	"google.golang.org/protobuf/proto"

	aicodepb "lsrestored/gen/google/gca/aicode/v1main_prediction_service_go_proto"
	"lsrestored/internal/shim/log"
)

const (
	defaultEndpoint = "aicode.googleapis.com:443"
	bidiMethodPath  = "/google.gca.aicode.v1alpha.PredictionService/BidiGenerateContent"
	defaultMimeType = "audio/pcm;rate=16000"

	updatesBufferSize           = 64
	continuousSilenceDurationMs = int32(500)
)

// Binary compile-time duration constants (vars here so unit tests can override).
var (
	idleTimeout          = 4 * time.Minute         // 0x37e11d6000 ns
	finalizeTimeout      = 10 * time.Second        // 0x2540be400 ns (.rdata 0x1449d0580)
	closeSendGracePeriod = 1500 * time.Millisecond // 0x59682f00 ns
)

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.init @0x1434cdfe0 pclntab_size=224 conf=high
// UNCERTAIN(exported sentinel error variable names are stripped in PE; exact strings and external references in language_server confirmed)
var (
	ErrIdleTimeout     = errors.New("session timed out due to inactivity")       // glob 0x14c870110
	ErrSessionFinished = errors.New("audiotranscribe: session already finished") // glob 0x14c870120
	ErrSessionClosed   = errors.New("audiotranscribe: session is closed")        // glob 0x14c870130
)

// Update represents a single finalized or interim transcription event.
type Update struct {
	Text    string
	IsFinal bool
}

// Transcript tracks accumulated finalized segments and the active interim partial.
type Transcript struct {
	mu      sync.Mutex
	finals  []string
	partial string
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.(*Transcript).Apply @0x1434ce0c0 pclntab_size=544 conf=high
func (t *Transcript) Apply(u Update) {
	t.mu.Lock()
	defer t.mu.Unlock()
	if u.Text == "" {
		return
	}
	if u.IsFinal {
		t.finals = append(t.finals, u.Text)
		t.partial = undecidedResidual(t.partial, u.Text)
		return
	}
	t.partial = u.Text
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.(*Transcript).Draft @0x1434ce2e0 pclntab_size=544 conf=high
func (t *Transcript) Draft() string {
	t.mu.Lock()
	defer t.mu.Unlock()
	parts := append([]string(nil), t.finals...)
	parts = append(parts, t.partial)
	return collapseCJKSpaces(strings.TrimSpace(strings.Join(parts, " ")))
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.(*Transcript).Final @0x1434ce500 pclntab_size=64 conf=high
func (t *Transcript) Final() string {
	return t.Draft()
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.collapseCJKSpaces @0x1434ce540 pclntab_size=1088 conf=high
func collapseCJKSpaces(s string) string {
	if !strings.ContainsRune(s, ' ') {
		return s
	}
	runes := []rune(s)
	out := make([]rune, 0, len(runes))
	for i := 0; i < len(runes); i++ {
		if runes[i] != ' ' {
			out = append(out, runes[i])
			continue
		}
		start := i
		for i < len(runes) && runes[i] == ' ' {
			i++
		}
		drop := len(out) > 0 && i < len(runes) && IsSpacelessCJKRune(out[len(out)-1]) && IsSpacelessCJKRune(runes[i])
		if !drop {
			out = append(out, runes[start:i]...)
		}
		i--
	}
	return string(out)
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.IsSpacelessCJKRune @0x1434ce980 pclntab_size=288 conf=high
func IsSpacelessCJKRune(r rune) bool {
	if unicode.Is(unicode.Han, r) || unicode.Is(unicode.Hiragana, r) || unicode.Is(unicode.Katakana, r) || unicode.Is(unicode.Bopomofo, r) {
		return true
	}
	if r >= 0x3001 && r <= 0x303F {
		return true
	}
	if isFullwidthPunctuation(r) {
		return true
	}
	return r >= 0xFF61 && r <= 0xFF9F
}

// Inlined helper recovered from pclntab inline tree (audiotranscribe.isFullwidthPunctuation).
func isFullwidthPunctuation(r rune) bool {
	if r < 0xFF01 || r > 0xFF60 {
		return false
	}
	if (r >= 0xFF10 && r <= 0xFF19) || (r >= 0xFF21 && r <= 0xFF3A) || (r >= 0xFF41 && r <= 0xFF5A) {
		return false
	}
	return true
}

// Stream abstracts the bidirectional gRPC stream for BidiGenerateContent.
type Stream interface {
	Send(*aicodepb.BidiGenerateContentClientMessage) error
	Recv() (*aicodepb.BidiGenerateContentServerMessage, error)
	CloseSend() error
}

type bidiStream struct {
	grpc.ClientStream
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.(*bidiStream).Send @0x1434ceaa0 pclntab_size=96 conf=high
func (b *bidiStream) Send(msg *aicodepb.BidiGenerateContentClientMessage) error {
	return b.ClientStream.SendMsg(msg)
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.(*bidiStream).Recv @0x1434ceb00 pclntab_size=128 conf=high
func (b *bidiStream) Recv() (*aicodepb.BidiGenerateContentServerMessage, error) {
	msg := new(aicodepb.BidiGenerateContentServerMessage)
	if err := b.ClientStream.RecvMsg(msg); err != nil {
		return nil, err
	}
	return msg, nil
}

// Options configures a live audio transcription session opened by Start.
// UNCERTAIN(struct name and field names other than TokenSource are not in RTTI; exact layout, types, and offsets verified from Start and language_server callers)
type Options struct {
	TokenSource           oauth2.TokenSource
	UserProject           string
	Location              string
	Model                 string
	MimeType              string
	Continuous            bool
	Endpoint              string
	AsrContext            []*aicodepb.AsrContext
	TransportCredentials  credentials.TransportCredentials
	LanguageCodes         []string
	LanguageCodesExplicit bool
}

// UNCERTAIN(unexported helper struct name not in RTTI; exact 0x68-byte layout verified from Start -> startWithStream)
type streamOptions struct {
	model                 string
	mimeType              string
	continuous            bool
	asrContext            []*aicodepb.AsrContext
	languageCodes         []string
	languageCodesExplicit bool
	cancel                context.CancelFunc
}

// Session manages a streaming audio transcription lifecycle.
type Session struct {
	stream              Stream
	conn                *grpc.ClientConn
	mimeType            string
	continuous          bool
	sendMu              sync.Mutex
	stateMu             sync.Mutex
	activityEndSent     bool
	pendingInterim      bool
	lastUndecided       string
	recvExited          bool
	closeSent           bool
	closeSendGraceTimer *time.Timer
	updates             chan Update
	quit                chan struct{}
	recvDone            chan struct{}
	transcript          Transcript
	cancel              context.CancelFunc
	idleTimer           *time.Timer
	finalizeTimer       *time.Timer
	mu                  sync.Mutex
	err                 error
	finished            bool
	closed              bool
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.Start @0x1434ceb80 pclntab_size=1824 conf=high
func Start(ctx context.Context, opts Options) (*Session, error) {
	if opts.TokenSource == nil {
		return nil, errors.New("audiotranscribe: TokenSource is required")
	}

	endpoint := opts.Endpoint
	if endpoint == "" {
		endpoint = defaultEndpoint
	}

	creds := opts.TransportCredentials
	if creds == nil {
		creds = credentials.NewTLS(nil)
	}

	conn, err := grpc.NewClient(
		endpoint,
		grpc.WithTransportCredentials(creds),
		grpc.WithPerRPCCredentials(oauth.TokenSource{TokenSource: opts.TokenSource}),
	)
	if err != nil {
		return nil, fmt.Errorf("failed to dial aicode endpoint: %w", err)
	}

	if opts.UserProject != "" {
		ctx = metadata.AppendToOutgoingContext(ctx, "x-goog-user-project", opts.UserProject)
	}
	if opts.Location != "" {
		ctx = metadata.AppendToOutgoingContext(ctx, "x-goog-request-params", "location="+opts.Location)
	}

	streamCtx, cancel := context.WithCancel(ctx)
	desc := &grpc.StreamDesc{
		StreamName:    "BidiGenerateContent",
		ServerStreams: true,
		ClientStreams: true,
	}
	cs, err := conn.NewStream(streamCtx, desc, bidiMethodPath)
	if err != nil {
		cancel()
		conn.Close()
		return nil, fmt.Errorf("failed to open bidi stream: %w", err)
	}

	sess, err := startWithStream(&bidiStream{ClientStream: cs}, conn, streamOptions{
		model:                 opts.Model,
		mimeType:              opts.MimeType,
		continuous:            opts.Continuous,
		asrContext:            opts.AsrContext,
		languageCodes:         opts.LanguageCodes,
		languageCodesExplicit: opts.LanguageCodesExplicit,
		cancel:                cancel,
	})
	if err != nil {
		cancel()
		conn.Close()
		return nil, err
	}
	return sess, nil
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.startWithStream @0x1434cf2a0 pclntab_size=672 conf=high
func startWithStream(stream Stream, conn *grpc.ClientConn, opts streamOptions) (*Session, error) {
	mimeType := normalizeMimeType(opts.mimeType)
	sess, err := startSession(
		stream,
		mimeType,
		opts.model,
		opts.continuous,
		opts.asrContext,
		opts.languageCodes,
		opts.languageCodesExplicit,
	)
	if err != nil {
		return nil, err
	}
	sess.conn = conn
	sess.cancel = opts.cancel
	sess.idleTimer = time.AfterFunc(idleTimeout, func() {
		sess.fail(ErrIdleTimeout)
		sess.Close()
	})
	return sess, nil
}

// Inlined helper recovered from pclntab inline tree (audiotranscribe.normalizeMimeType).
func normalizeMimeType(mimeType string) string {
	if mimeType == "" || strings.HasPrefix(mimeType, "audio/L16") || strings.HasPrefix(mimeType, "audio/wav") {
		return defaultMimeType
	}
	return mimeType
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.transcriptionConfig @0x1434cf540 pclntab_size=704 conf=high
func transcriptionConfig(languageCodes []string, explicit bool) *aicodepb.AudioTranscriptionConfig {
	var cleaned []string
	hasNonEnglish := false
	for _, code := range languageCodes {
		code = strings.TrimSpace(code)
		if code == "" {
			continue
		}
		cleaned = append(cleaned, code)
		primary, _, _ := strings.Cut(code, "-")
		if !strings.EqualFold(primary, "en") {
			hasNonEnglish = true
		}
	}
	if len(cleaned) == 0 || (!explicit && !hasNonEnglish) {
		return &aicodepb.AudioTranscriptionConfig{}
	}
	return &aicodepb.AudioTranscriptionConfig{
		LanguageConfig: &aicodepb.AudioTranscriptionConfig_LanguageHints_{
			LanguageHints: &aicodepb.AudioTranscriptionConfig_LanguageHints{
				LanguageCodes: cleaned,
			},
		},
	}
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.startSession @0x1434cf800 pclntab_size=2208 conf=high
func startSession(
	stream Stream,
	mimeType string,
	model string,
	continuous bool,
	asrContext []*aicodepb.AsrContext,
	languageCodes []string,
	languageCodesExplicit bool,
) (*Session, error) {
	sess := &Session{
		stream:     stream,
		mimeType:   mimeType,
		continuous: continuous,
		updates:    make(chan Update, updatesBufferSize),
		quit:       make(chan struct{}),
		recvDone:   make(chan struct{}),
	}

	aad := &aicodepb.RealtimeInputConfig_AutomaticActivityDetection{
		Disabled: proto.Bool(!continuous),
	}
	if continuous {
		aad.SilenceDurationMs = proto.Int32(continuousSilenceDurationMs)
		endSens := aicodepb.RealtimeInputConfig_AutomaticActivityDetection_END_SENSITIVITY_HIGH
		aad.EndOfSpeechSensitivity = &endSens
	}

	tc := transcriptionConfig(languageCodes, languageCodesExplicit)

	setupMsg := &aicodepb.BidiGenerateContentClientMessage{
		MessageType: &aicodepb.BidiGenerateContentClientMessage_Setup{
			Setup: &aicodepb.BidiGenerateContentSetup{
				Model: model,
				RealtimeInputConfig: &aicodepb.RealtimeInputConfig{
					AutomaticActivityDetection: aad,
				},
				InputAudioTranscription: tc,
			},
		},
	}
	if err := sendOrStatus(stream, setupMsg); err != nil {
		return nil, fmt.Errorf("failed to send setup: %w", err)
	}

	resp, err := stream.Recv()
	if err != nil {
		return nil, fmt.Errorf("failed to receive setup response: %w", err)
	}
	if resp.GetSetupComplete() == nil {
		return nil, fmt.Errorf("expected SetupComplete but got: %v", resp)
	}

	if len(asrContext) > 0 {
		ctxMsg := &aicodepb.BidiGenerateContentClientMessage{
			MessageType: &aicodepb.BidiGenerateContentClientMessage_ContextUpdate{
				ContextUpdate: &aicodepb.BidiGenerateContentContextUpdate{
					AsrContext: asrContext,
				},
			},
		}
		if err := sendOrStatus(stream, ctxMsg); err != nil {
			return nil, fmt.Errorf("failed to send context update: %w", err)
		}
		log.V(1).Infof("audiotranscribe: sent %d AsrContext entries", len(asrContext))
	}

	if !continuous {
		startMsg := &aicodepb.BidiGenerateContentClientMessage{
			MessageType: &aicodepb.BidiGenerateContentClientMessage_RealtimeInput{
				RealtimeInput: &aicodepb.BidiGenerateContentRealtimeInput{
					ActivityStart: &aicodepb.BidiGenerateContentRealtimeInput_ActivityStart{},
				},
			},
		}
		if err := sendOrStatus(stream, startMsg); err != nil {
			return nil, fmt.Errorf("failed to send activity_start: %w", err)
		}
	}

	go sess.recvLoop()
	return sess, nil
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.sendOrStatus @0x1434d00a0 pclntab_size=224 conf=high
func sendOrStatus(stream Stream, msg *aicodepb.BidiGenerateContentClientMessage) error {
	err := stream.Send(msg)
	if isEOF(err) {
		if _, recvErr := stream.Recv(); recvErr != nil && !isEOF(recvErr) {
			return recvErr
		}
	}
	return err
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.(*Session).Write @0x1434d0180 pclntab_size=1088 conf=high
func (s *Session) Write(pcm []byte) error {
	s.mu.Lock()
	if s.closed {
		s.mu.Unlock()
		return ErrSessionClosed
	}
	if s.finished {
		s.mu.Unlock()
		return ErrSessionFinished
	}
	if s.idleTimer != nil {
		s.idleTimer.Reset(idleTimeout)
	}
	s.mu.Unlock()

	if len(pcm) == 0 {
		return nil
	}

	s.sendMu.Lock()
	s.mu.Lock()
	closed := s.closed
	finished := s.finished
	s.mu.Unlock()
	if closed || finished {
		s.sendMu.Unlock()
		if closed {
			return ErrSessionClosed
		}
		return ErrSessionFinished
	}

	err := s.stream.Send(&aicodepb.BidiGenerateContentClientMessage{
		MessageType: &aicodepb.BidiGenerateContentClientMessage_RealtimeInput{
			RealtimeInput: &aicodepb.BidiGenerateContentRealtimeInput{
				Audio: &aicodepb.Blob{
					MimeType: s.mimeType,
					Data:     pcm,
				},
			},
		},
	})
	s.sendMu.Unlock()
	if err != nil {
		return fmt.Errorf("failed to send audio: %w", err)
	}
	return nil
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.(*Session).EndTurn @0x1434d05c0 pclntab_size=864 conf=high
func (s *Session) EndTurn() error {
	s.mu.Lock()
	if s.closed {
		s.mu.Unlock()
		return ErrSessionClosed
	}
	if s.finished {
		s.mu.Unlock()
		return ErrSessionFinished
	}
	s.mu.Unlock()

	s.sendMu.Lock()
	s.mu.Lock()
	closed := s.closed
	finished := s.finished
	s.mu.Unlock()
	if closed || finished {
		s.sendMu.Unlock()
		if closed {
			return ErrSessionClosed
		}
		return ErrSessionFinished
	}

	err := s.stream.Send(&aicodepb.BidiGenerateContentClientMessage{
		MessageType: &aicodepb.BidiGenerateContentClientMessage_RealtimeInput{
			RealtimeInput: &aicodepb.BidiGenerateContentRealtimeInput{
				AudioStreamEnd: proto.Bool(true),
			},
		},
	})
	s.sendMu.Unlock()
	if err != nil {
		return fmt.Errorf("failed to send audio_stream_end: %w", err)
	}
	return nil
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.(*Session).Updates @0x1434d0920 pclntab_size=32 conf=high
func (s *Session) Updates() <-chan Update {
	return s.updates
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.(*Session).Draft @0x1434d0940 pclntab_size=64 conf=high
func (s *Session) Draft() string {
	return s.transcript.Draft()
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.(*Session).End @0x1434d0980 pclntab_size=1280 conf=high
func (s *Session) End() error {
	s.mu.Lock()
	if s.closed {
		s.mu.Unlock()
		return ErrSessionClosed
	}
	if s.finished {
		s.mu.Unlock()
		return nil
	}
	s.finished = true
	if s.idleTimer != nil {
		s.idleTimer.Stop()
	}
	s.mu.Unlock()

	input := &aicodepb.BidiGenerateContentRealtimeInput{
		AudioStreamEnd: proto.Bool(true),
	}
	if !s.continuous {
		input.ActivityEnd = &aicodepb.BidiGenerateContentRealtimeInput_ActivityEnd{}
	}

	s.sendMu.Lock()
	err := s.stream.Send(&aicodepb.BidiGenerateContentClientMessage{
		MessageType: &aicodepb.BidiGenerateContentClientMessage_RealtimeInput{
			RealtimeInput: input,
		},
	})
	s.sendMu.Unlock()
	if err != nil {
		wrapped := fmt.Errorf("failed to send activity_end: %w", err)
		if s.continuous {
			wrapped = fmt.Errorf("failed to send audio_stream_end: %w", err)
		}
		if isEOF(err) {
			s.armFinalizeTimer()
		} else {
			s.fail(wrapped)
			s.teardown()
		}
		return wrapped
	}

	s.stateMu.Lock()
	s.activityEndSent = true
	closeNow := s.recvExited || (!s.continuous && !s.pendingInterim)
	if !closeNow && s.continuous && !s.pendingInterim {
		select {
		case <-s.quit:
		default:
			s.armCloseSendGraceLocked()
		}
	}
	s.stateMu.Unlock()

	if closeNow {
		if err := s.closeSendIfNeeded(); err != nil {
			if isEOF(err) {
				s.armFinalizeTimer()
			} else {
				s.fail(err)
				s.teardown()
			}
			return err
		}
	}
	s.armFinalizeTimer()
	return nil
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.(*Session).armFinalizeTimer @0x1434d0e80 pclntab_size=288 conf=high
func (s *Session) armFinalizeTimer() {
	s.mu.Lock()
	select {
	case <-s.quit:
	default:
		s.finalizeTimer = time.AfterFunc(finalizeTimeout, func() {
			select {
			case <-s.recvDone:
			default:
				log.V(1).Infof("audiotranscribe: finalize timed out after %v; tearing down session", finalizeTimeout)
			}
			if err := s.closeSendIfActivityEnded(); err != nil {
				s.fail(err)
			}
			s.teardown()
		})
	}
	s.mu.Unlock()
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.(*Session).armCloseSendGraceLocked @0x1434d0fa0 pclntab_size=256 conf=high
func (s *Session) armCloseSendGraceLocked() {
	var timer *time.Timer
	timer = time.AfterFunc(closeSendGracePeriod, func() {
		s.stateMu.Lock()
		if s.closeSendGraceTimer != timer {
			s.stateMu.Unlock()
			return
		}
		s.closeSent = true
		s.closeSendGraceTimer = nil
		s.stateMu.Unlock()

		s.sendMu.Lock()
		err := s.stream.CloseSend()
		s.sendMu.Unlock()
		if err != nil {
			select {
			case <-s.quit:
			default:
				s.fail(fmt.Errorf("failed to close send: %w", err))
			}
		}
	})
	s.closeSendGraceTimer = timer
}

// Inlined method confirmed in RTTI method table (audiotranscribe.(*Session).stopCloseSendGraceLocked).
func (s *Session) stopCloseSendGraceLocked() {
	if s.closeSendGraceTimer != nil {
		s.closeSendGraceTimer.Stop()
		s.closeSendGraceTimer = nil
	}
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.(*Session).closeSendIfNeeded @0x1434d10a0 pclntab_size=416 conf=high
func (s *Session) closeSendIfNeeded() error {
	s.stateMu.Lock()
	s.stopCloseSendGraceLocked()
	if s.closeSent {
		s.stateMu.Unlock()
		return nil
	}
	s.closeSent = true
	s.stateMu.Unlock()

	s.sendMu.Lock()
	err := s.stream.CloseSend()
	s.sendMu.Unlock()
	if err != nil {
		return fmt.Errorf("failed to close send: %w", err)
	}
	return nil
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.(*Session).closeSendIfActivityEnded @0x1434d1240 pclntab_size=192 conf=high
func (s *Session) closeSendIfActivityEnded() error {
	s.stateMu.Lock()
	ended := s.activityEndSent
	s.stateMu.Unlock()
	if !ended {
		return nil
	}
	return s.closeSendIfNeeded()
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.(*Session).Finish @0x1434d1300 pclntab_size=672 conf=high
func (s *Session) Finish(ctx context.Context) (string, error) {
	endErr := s.End()
	if endErr != nil && !isEOF(endErr) {
		s.teardown()
		return "", endErr
	}

	select {
	case <-ctx.Done():
		s.teardown()
		return "", ctx.Err()
	case <-s.recvDone:
	}

	s.teardown()
	final := s.transcript.Final()
	if err := s.Err(); err != nil {
		return final, err
	}
	if endErr != nil {
		return final, endErr
	}
	log.V(1).InfoContextf(ctx, "audiotranscribe: transcribed -> %d chars", len(final))
	return final, nil
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.(*Session).Close @0x1434d15a0 pclntab_size=224 conf=high
func (s *Session) Close() error {
	s.mu.Lock()
	if s.closed {
		s.mu.Unlock()
		return nil
	}
	s.closed = true
	s.mu.Unlock()
	s.teardown()
	return nil
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.(*Session).Err @0x1434d1680 pclntab_size=224 conf=high
func (s *Session) Err() error {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.err
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.(*Session).teardown @0x1434d1760 pclntab_size=416 conf=high
func (s *Session) teardown() {
	s.mu.Lock()
	if s.idleTimer != nil {
		s.idleTimer.Stop()
	}
	if s.finalizeTimer != nil {
		s.finalizeTimer.Stop()
	}
	select {
	case <-s.quit:
	default:
		close(s.quit)
	}
	s.mu.Unlock()

	s.stateMu.Lock()
	s.stopCloseSendGraceLocked()
	s.stateMu.Unlock()

	if s.cancel != nil {
		s.cancel()
	}
	if s.conn != nil {
		s.conn.Close()
	}
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.(*Session).fail @0x1434d1900 pclntab_size=288 conf=high
func (s *Session) fail(err error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.err == nil {
		s.err = err
	}
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.(*Session).recvLoop @0x1434d1a20 pclntab_size=1312 conf=high
func (s *Session) recvLoop() {
	defer close(s.recvDone)
	defer close(s.updates)
	defer func() {
		s.stateMu.Lock()
		s.recvExited = true
		s.stopCloseSendGraceLocked()
		s.stateMu.Unlock()
		select {
		case <-s.quit:
		default:
			if err := s.closeSendIfActivityEnded(); err != nil {
				s.fail(err)
			}
		}
	}()

	for {
		msg, err := s.stream.Recv()
		if err != nil {
			if !isEOF(err) {
				select {
				case <-s.quit:
				default:
					s.fail(fmt.Errorf("backend stream error: %w", err))
				}
			}
			return
		}

		sc := msg.GetServerContent()
		if sc == nil {
			continue
		}

		shouldCloseSend := false
		if it := sc.GetInputTranscription(); it != nil && it.Text != "" {
			s.stateMu.Lock()
			s.lastUndecided = undecidedResidual(s.lastUndecided, it.Text)
			s.pendingInterim = s.lastUndecided != ""
			shouldCloseSend = s.activityEndSent && s.lastUndecided == ""
			s.stateMu.Unlock()

			if !s.emit(it.Text, true) {
				return
			}
		}

		if ut := sc.GetUndecidedInputTranscription(); ut != nil && ut.Text != "" {
			s.stateMu.Lock()
			s.lastUndecided = ut.Text
			s.pendingInterim = true
			s.stopCloseSendGraceLocked()
			s.stateMu.Unlock()

			if !s.emit(ut.Text, false) {
				return
			}
			shouldCloseSend = false
		}

		if shouldCloseSend {
			if err := s.closeSendIfNeeded(); err != nil {
				s.fail(err)
				return
			}
		}
	}
}

// Inlined helper recovered from pclntab inline tree (audiotranscribe.isEOF).
func isEOF(err error) bool {
	return errors.Is(err, io.EOF)
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.undecidedResidual @0x1434d1f40 pclntab_size=1600 conf=high
func undecidedResidual(undecided, final string) string {
	var uNorm []rune
	var uEnd []int
	for i, r := range undecided {
		if isSeparator(r) {
			continue
		}
		uNorm = append(uNorm, unicode.ToLower(r))
		uEnd = append(uEnd, i+utf8.RuneLen(r))
	}

	var fNorm []rune
	for _, r := range final {
		if isSeparator(r) {
			continue
		}
		fNorm = append(fNorm, unicode.ToLower(r))
	}

	if len(fNorm) == 0 {
		return ""
	}

	matchIdx := -1
	for i := 0; i+len(fNorm) <= len(uNorm); i++ {
		matched := true
		for j := 0; j < len(fNorm); j++ {
			if uNorm[i+j] != fNorm[j] {
				matched = false
				break
			}
		}
		if matched {
			matchIdx = i
			break
		}
	}
	if matchIdx < 0 {
		return ""
	}

	endByte := uEnd[matchIdx+len(fNorm)-1]
	return strings.TrimLeftFunc(undecided[endByte:], isSeparator)
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.isSeparator @0x1434d2580 pclntab_size=128 conf=high
func isSeparator(r rune) bool {
	return unicode.IsSpace(r) || unicode.IsPunct(r)
}

// orig: google3/third_party/jetski/language_server/audiotranscribe/audiotranscribe.(*Session).emit @0x1434d2600 pclntab_size=704 conf=high
func (s *Session) emit(text string, isFinal bool) bool {
	text = collapseCJKSpaces(text)
	upd := Update{
		Text:    text,
		IsFinal: isFinal,
	}
	s.transcript.Apply(upd)
	if log.V(2) {
		kind := "interim"
		if isFinal {
			kind = "final"
		}
		log.V(2).Infof("audiotranscribe: %s=%q draft=%q", kind, text, s.transcript.Draft())
	}
	select {
	case s.updates <- upd:
		return true
	case <-s.quit:
		return false
	}
}

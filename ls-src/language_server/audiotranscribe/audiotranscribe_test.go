package audiotranscribe

import (
	"context"
	"crypto/ecdsa"
	"crypto/elliptic"
	"crypto/rand"
	"crypto/tls"
	"crypto/x509"
	"crypto/x509/pkix"
	"errors"
	"io"
	"math/big"
	"net"
	"strings"
	"sync"
	"testing"
	"time"
	"unsafe"

	"golang.org/x/oauth2"
	"google.golang.org/grpc"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/credentials"
	"google.golang.org/grpc/metadata"
	"google.golang.org/grpc/status"

	aicodepb "lsrestored/gen/google/gca/aicode/v1main_prediction_service_go_proto"
)

// Compile-time interface check matching binary itab 0x14aa39a00.
var _ Stream = (*bidiStream)(nil)

func TestStructLayoutsMatchBinary(t *testing.T) {
	if got := unsafe.Sizeof(Session{}); got != 224 {
		t.Fatalf("Session size = %d, want 224", got)
	}
	var s Session
	sessionOffsets := []struct {
		name string
		got  uintptr
		want uintptr
	}{
		{"stream", unsafe.Offsetof(s.stream), 0x00},
		{"conn", unsafe.Offsetof(s.conn), 0x10},
		{"mimeType", unsafe.Offsetof(s.mimeType), 0x18},
		{"continuous", unsafe.Offsetof(s.continuous), 0x28},
		{"sendMu", unsafe.Offsetof(s.sendMu), 0x2c},
		{"stateMu", unsafe.Offsetof(s.stateMu), 0x34},
		{"activityEndSent", unsafe.Offsetof(s.activityEndSent), 0x3c},
		{"pendingInterim", unsafe.Offsetof(s.pendingInterim), 0x3d},
		{"lastUndecided", unsafe.Offsetof(s.lastUndecided), 0x40},
		{"recvExited", unsafe.Offsetof(s.recvExited), 0x50},
		{"closeSent", unsafe.Offsetof(s.closeSent), 0x51},
		{"closeSendGraceTimer", unsafe.Offsetof(s.closeSendGraceTimer), 0x58},
		{"updates", unsafe.Offsetof(s.updates), 0x60},
		{"quit", unsafe.Offsetof(s.quit), 0x68},
		{"recvDone", unsafe.Offsetof(s.recvDone), 0x70},
		{"transcript", unsafe.Offsetof(s.transcript), 0x78},
		{"cancel", unsafe.Offsetof(s.cancel), 0xa8},
		{"idleTimer", unsafe.Offsetof(s.idleTimer), 0xb0},
		{"finalizeTimer", unsafe.Offsetof(s.finalizeTimer), 0xb8},
		{"mu", unsafe.Offsetof(s.mu), 0xc0},
		{"err", unsafe.Offsetof(s.err), 0xc8},
		{"finished", unsafe.Offsetof(s.finished), 0xd8},
		{"closed", unsafe.Offsetof(s.closed), 0xd9},
	}
	for _, tc := range sessionOffsets {
		if tc.got != tc.want {
			t.Errorf("Session.%s offset = 0x%x, want 0x%x", tc.name, tc.got, tc.want)
		}
	}

	if got := unsafe.Sizeof(Transcript{}); got != 48 {
		t.Fatalf("Transcript size = %d, want 48", got)
	}
	if got := unsafe.Sizeof(Update{}); got != 24 {
		t.Fatalf("Update size = %d, want 24", got)
	}
	if got := unsafe.Sizeof(bidiStream{}); got != 16 {
		t.Fatalf("bidiStream size = %d, want 16", got)
	}
	if got := unsafe.Sizeof(Options{}); got != 0xB0 {
		t.Fatalf("Options size = 0x%x, want 0xb0", got)
	}
	var o Options
	optOffsets := []struct {
		name string
		got  uintptr
		want uintptr
	}{
		{"TokenSource", unsafe.Offsetof(o.TokenSource), 0x00},
		{"UserProject", unsafe.Offsetof(o.UserProject), 0x10},
		{"Location", unsafe.Offsetof(o.Location), 0x20},
		{"Model", unsafe.Offsetof(o.Model), 0x30},
		{"MimeType", unsafe.Offsetof(o.MimeType), 0x40},
		{"Continuous", unsafe.Offsetof(o.Continuous), 0x50},
		{"Endpoint", unsafe.Offsetof(o.Endpoint), 0x58},
		{"AsrContext", unsafe.Offsetof(o.AsrContext), 0x68},
		{"TransportCredentials", unsafe.Offsetof(o.TransportCredentials), 0x80},
		{"LanguageCodes", unsafe.Offsetof(o.LanguageCodes), 0x90},
		{"LanguageCodesExplicit", unsafe.Offsetof(o.LanguageCodesExplicit), 0xa8},
	}
	for _, tc := range optOffsets {
		if tc.got != tc.want {
			t.Errorf("Options.%s offset = 0x%x, want 0x%x", tc.name, tc.got, tc.want)
		}
	}
	if got := unsafe.Sizeof(streamOptions{}); got != 0x68 {
		t.Fatalf("streamOptions size = 0x%x, want 0x68", got)
	}
}

func TestIsSpacelessCJKRune(t *testing.T) {
	cases := []struct {
		name string
		r    rune
		want bool
	}{
		{"Han", '中', true},
		{"Hiragana", 'あ', true},
		{"Katakana", 'ア', true},
		{"Bopomofo", 'ㄅ', true},
		{"CJKSymbolStart", 0x3001, true},
		{"CJKSymbolEnd", 0x303F, true},
		{"IdeographicSpace", 0x3000, false},
		{"FullwidthBang", 0xFF01, true},
		{"FullwidthComma", '，', true},
		{"FullwidthRangeEnd", 0xFF60, true},
		{"FullwidthDigit0", '０', false},
		{"FullwidthDigit9", '９', false},
		{"FullwidthUpperA", 'Ａ', false},
		{"FullwidthUpperZ", 'Ｚ', false},
		{"FullwidthLowerA", 'ａ', false},
		{"FullwidthLowerZ", 'ｚ', false},
		{"HalfwidthKatakanaStart", 0xFF61, true},
		{"HalfwidthKatakanaEnd", 0xFF9F, true},
		{"ASCIIA", 'A', false},
		{"ASCIISpace", ' ', false},
		{"Hangul", '한', false},
	}
	for _, tc := range cases {
		if got := IsSpacelessCJKRune(tc.r); got != tc.want {
			t.Errorf("IsSpacelessCJKRune(%s %U) = %v, want %v", tc.name, tc.r, got, tc.want)
		}
	}
}

func TestCollapseCJKSpaces(t *testing.T) {
	cases := []struct {
		in   string
		want string
	}{
		{"hello", "hello"},
		{"hello world", "hello world"},
		{"你好 世界", "你好世界"},
		{"你好   世界", "你好世界"},
		{"こんにちは 世界", "こんにちは世界"},
		{"テスト 、 完了", "テスト、完了"},
		{"hello 世界", "hello 世界"},
		{"你好 world", "你好 world"},
		{" 你好 世界 ", " 你好世界 "},
		{"你好， 世界！ test  case", "你好，世界！ test  case"},
		{"Ａ Ｂ", "Ａ Ｂ"},
	}
	for _, tc := range cases {
		if got := collapseCJKSpaces(tc.in); got != tc.want {
			t.Errorf("collapseCJKSpaces(%q) = %q, want %q", tc.in, got, tc.want)
		}
	}
}

func TestUndecidedResidual(t *testing.T) {
	cases := []struct {
		undecided string
		final     string
		want      string
	}{
		{"Hello, world! How are you?", "hello world", "How are you?"},
		{"um hello world next phrase", "hello world", "next phrase"},
		{"Hello world", "hello, world!", ""},
		{"Hello world...", "hello world", ""},
		{"Hello world", "   !!!  ", ""},
		{"Hello world", "unrelated", ""},
		{"", "hello", ""},
		{"你好，世界再见", "你好", "世界再见"},
		{"你好，世界", "你好世界", ""},
	}
	for _, tc := range cases {
		if got := undecidedResidual(tc.undecided, tc.final); got != tc.want {
			t.Errorf("undecidedResidual(%q, %q) = %q, want %q", tc.undecided, tc.final, got, tc.want)
		}
	}
}

func TestTranscriptApplyDraftFinal(t *testing.T) {
	var tr Transcript
	tr.Apply(Update{Text: "", IsFinal: false})
	tr.Apply(Update{Text: "", IsFinal: true})
	if got := tr.Draft(); got != "" {
		t.Fatalf("empty Draft() = %q, want empty", got)
	}

	tr.Apply(Update{Text: "hello world next", IsFinal: false})
	if got := tr.Draft(); got != "hello world next" {
		t.Fatalf("interim Draft() = %q", got)
	}

	tr.Apply(Update{Text: "Hello, world", IsFinal: true})
	if got := tr.Draft(); got != "Hello, world next" {
		t.Fatalf("after final with residual Draft() = %q, want %q", got, "Hello, world next")
	}

	tr.Apply(Update{Text: "next", IsFinal: true})
	if got := tr.Final(); got != "Hello, world next" {
		t.Fatalf("Final() = %q, want %q", got, "Hello, world next")
	}

	var cjk Transcript
	cjk.Apply(Update{Text: "你好", IsFinal: true})
	cjk.Apply(Update{Text: "世界", IsFinal: false})
	if got := cjk.Draft(); got != "你好世界" {
		t.Fatalf("CJK Draft() = %q, want %q", got, "你好世界")
	}
}

func TestNormalizeMimeType(t *testing.T) {
	cases := []struct {
		in   string
		want string
	}{
		{"", defaultMimeType},
		{"audio/L16", defaultMimeType},
		{"audio/L16;rate=16000;channels=1", defaultMimeType},
		{"audio/wav", defaultMimeType},
		{"audio/wav;rate=8000", defaultMimeType},
		{"audio/pcm;rate=16000", "audio/pcm;rate=16000"},
		{"audio/pcm;rate=24000", "audio/pcm;rate=24000"},
		{"audio/ogg;codecs=opus", "audio/ogg;codecs=opus"},
	}
	for _, tc := range cases {
		if got := normalizeMimeType(tc.in); got != tc.want {
			t.Errorf("normalizeMimeType(%q) = %q, want %q", tc.in, got, tc.want)
		}
	}
}

func TestTranscriptionConfig(t *testing.T) {
	if cfg := transcriptionConfig(nil, false); cfg.LanguageConfig != nil {
		t.Fatalf("nil codes -> %v, want nil LanguageConfig", cfg.LanguageConfig)
	}
	if cfg := transcriptionConfig([]string{"  ", ""}, true); cfg.LanguageConfig != nil {
		t.Fatalf("blank codes -> %v, want nil LanguageConfig", cfg.LanguageConfig)
	}
	if cfg := transcriptionConfig([]string{"en", "EN-US"}, false); cfg.LanguageConfig != nil {
		t.Fatalf("english-only non-explicit -> %v, want nil LanguageConfig", cfg.LanguageConfig)
	}
	cfg := transcriptionConfig([]string{" en-US ", ""}, true)
	hints := cfg.GetLanguageHints()
	if hints == nil || len(hints.LanguageCodes) != 1 || hints.LanguageCodes[0] != "en-US" {
		t.Fatalf("english-only explicit -> %v, want [en-US]", hints)
	}
	cfg = transcriptionConfig([]string{"en-US", " ja-JP "}, false)
	hints = cfg.GetLanguageHints()
	if hints == nil || len(hints.LanguageCodes) != 2 || hints.LanguageCodes[0] != "en-US" || hints.LanguageCodes[1] != "ja-JP" {
		t.Fatalf("mixed non-explicit -> %v, want [en-US ja-JP]", hints)
	}
}

type fakeStream struct {
	mu           sync.Mutex
	sent         []*aicodepb.BidiGenerateContentClientMessage
	closeSendCnt int
	closeSendCh  chan struct{}
	closeSendErr error

	sendFn func(*aicodepb.BidiGenerateContentClientMessage) error
	recvCh chan recvResult
}

type recvResult struct {
	msg *aicodepb.BidiGenerateContentServerMessage
	err error
}

func newFakeStream() *fakeStream {
	return &fakeStream{
		closeSendCh: make(chan struct{}, 4),
		recvCh:      make(chan recvResult, 32),
	}
}

func (f *fakeStream) Send(msg *aicodepb.BidiGenerateContentClientMessage) error {
	f.mu.Lock()
	f.sent = append(f.sent, msg)
	fn := f.sendFn
	f.mu.Unlock()
	if fn != nil {
		return fn(msg)
	}
	return nil
}

func (f *fakeStream) Recv() (*aicodepb.BidiGenerateContentServerMessage, error) {
	res, ok := <-f.recvCh
	if !ok {
		return nil, io.EOF
	}
	return res.msg, res.err
}

func (f *fakeStream) CloseSend() error {
	f.mu.Lock()
	f.closeSendCnt++
	err := f.closeSendErr
	f.mu.Unlock()
	select {
	case f.closeSendCh <- struct{}{}:
	default:
	}
	return err
}

func (f *fakeStream) pushSetupComplete() {
	f.recvCh <- recvResult{
		msg: &aicodepb.BidiGenerateContentServerMessage{
			MessageType: &aicodepb.BidiGenerateContentServerMessage_SetupComplete{
				SetupComplete: &aicodepb.BidiGenerateContentSetupComplete{},
			},
		},
	}
}

func (f *fakeStream) pushTranscription(finalText, undecidedText string) {
	sc := &aicodepb.BidiGenerateContentServerContent{}
	if finalText != "" {
		sc.InputTranscription = &aicodepb.BidiGenerateContentTranscription{Text: finalText}
	}
	if undecidedText != "" {
		sc.UndecidedInputTranscription = &aicodepb.BidiGenerateContentTranscription{Text: undecidedText}
	}
	f.recvCh <- recvResult{
		msg: &aicodepb.BidiGenerateContentServerMessage{
			MessageType: &aicodepb.BidiGenerateContentServerMessage_ServerContent{
				ServerContent: sc,
			},
		},
	}
}

func (f *fakeStream) sentMessages() []*aicodepb.BidiGenerateContentClientMessage {
	f.mu.Lock()
	defer f.mu.Unlock()
	cp := make([]*aicodepb.BidiGenerateContentClientMessage, len(f.sent))
	copy(cp, f.sent)
	return cp
}

func (f *fakeStream) closeSendCount() int {
	f.mu.Lock()
	defer f.mu.Unlock()
	return f.closeSendCnt
}

func TestSendOrStatus(t *testing.T) {
	// Non-EOF send error returned directly without calling Recv.
	fs := newFakeStream()
	boom := errors.New("boom")
	fs.sendFn = func(*aicodepb.BidiGenerateContentClientMessage) error { return boom }
	if err := sendOrStatus(fs, &aicodepb.BidiGenerateContentClientMessage{}); !errors.Is(err, boom) {
		t.Fatalf("got %v, want boom", err)
	}

	// EOF on Send retrieves real gRPC error from Recv.
	fs2 := newFakeStream()
	fs2.sendFn = func(*aicodepb.BidiGenerateContentClientMessage) error { return io.EOF }
	grpcErr := status.Error(codes.PermissionDenied, "denied")
	fs2.recvCh <- recvResult{err: grpcErr}
	if err := sendOrStatus(fs2, &aicodepb.BidiGenerateContentClientMessage{}); !errors.Is(err, grpcErr) {
		t.Fatalf("got %v, want %v", err, grpcErr)
	}

	// EOF on Send + EOF on Recv returns io.EOF.
	fs3 := newFakeStream()
	fs3.sendFn = func(*aicodepb.BidiGenerateContentClientMessage) error { return io.EOF }
	fs3.recvCh <- recvResult{err: io.EOF}
	if err := sendOrStatus(fs3, &aicodepb.BidiGenerateContentClientMessage{}); !errors.Is(err, io.EOF) {
		t.Fatalf("got %v, want io.EOF", err)
	}
}

func TestPushToTalkLifecycleAndPendingInterim(t *testing.T) {
	fs := newFakeStream()
	fs.pushSetupComplete()

	asrCtx := []*aicodepb.AsrContext{{CustomTarget: "code"}}
	sess, err := startSession(fs, defaultMimeType, "models/test", false, asrCtx, []string{"ja-JP"}, false)
	if err != nil {
		t.Fatalf("startSession: %v", err)
	}
	defer sess.Close()

	// Verify Setup, ContextUpdate, and ActivityStart messages.
	msgs := fs.sentMessages()
	if len(msgs) != 3 {
		t.Fatalf("initial sent msgs = %d, want 3", len(msgs))
	}
	setup := msgs[0].GetSetup()
	if setup == nil || setup.Model != "models/test" {
		t.Fatalf("unexpected setup: %v", setup)
	}
	aad := setup.GetRealtimeInputConfig().GetAutomaticActivityDetection()
	if aad == nil || aad.Disabled == nil || !*aad.Disabled || aad.SilenceDurationMs != nil {
		t.Fatalf("unexpected AAD for push-to-talk: %v", aad)
	}
	if hints := setup.GetInputAudioTranscription().GetLanguageHints(); hints == nil || len(hints.LanguageCodes) != 1 || hints.LanguageCodes[0] != "ja-JP" {
		t.Fatalf("unexpected transcription config: %v", setup.GetInputAudioTranscription())
	}
	if cu := msgs[1].GetContextUpdate(); cu == nil || len(cu.AsrContext) != 1 {
		t.Fatalf("unexpected context update: %v", msgs[1])
	}
	if ri := msgs[2].GetRealtimeInput(); ri == nil || ri.ActivityStart == nil {
		t.Fatalf("expected ActivityStart in msg[2], got %v", msgs[2])
	}

	// Empty Write is a no-op.
	if err := sess.Write(nil); err != nil {
		t.Fatalf("empty Write: %v", err)
	}
	if len(fs.sentMessages()) != 3 {
		t.Fatalf("empty Write should not send message")
	}

	// Non-empty Write sends Audio blob.
	if err := sess.Write([]byte{1, 2, 3, 4}); err != nil {
		t.Fatalf("Write: %v", err)
	}
	msgs = fs.sentMessages()
	blob := msgs[3].GetRealtimeInput().GetAudio()
	if blob == nil || blob.MimeType != defaultMimeType || len(blob.Data) != 4 {
		t.Fatalf("unexpected audio blob: %v", blob)
	}

	// Push an interim transcription so pendingInterim becomes true.
	fs.pushTranscription("", "hello world")
	upd := <-sess.Updates()
	if upd.IsFinal || upd.Text != "hello world" {
		t.Fatalf("unexpected interim update: %+v", upd)
	}

	// Call End() while interim is pending -> sends AudioStreamEnd + ActivityEnd, does NOT CloseSend yet.
	if err := sess.End(); err != nil {
		t.Fatalf("End: %v", err)
	}
	// Idempotent second End().
	if err := sess.End(); err != nil {
		t.Fatalf("second End: %v", err)
	}
	// Write/EndTurn after End() return ErrSessionFinished.
	if err := sess.Write([]byte{5}); !errors.Is(err, ErrSessionFinished) {
		t.Fatalf("Write after End = %v, want ErrSessionFinished", err)
	}
	if err := sess.EndTurn(); !errors.Is(err, ErrSessionFinished) {
		t.Fatalf("EndTurn after End = %v, want ErrSessionFinished", err)
	}
	msgs = fs.sentMessages()
	endRI := msgs[len(msgs)-1].GetRealtimeInput()
	if endRI == nil || endRI.AudioStreamEnd == nil || !*endRI.AudioStreamEnd || endRI.ActivityEnd == nil {
		t.Fatalf("unexpected End message: %v", endRI)
	}
	if fs.closeSendCount() != 0 {
		t.Fatalf("CloseSend called prematurely while interim pending")
	}

	// Push partial final + fresh undecided in the SAME ServerContent -> still must not CloseSend!
	fs.pushTranscription("hello", "world again")
	u1 := <-sess.Updates()
	u2 := <-sess.Updates()
	if !u1.IsFinal || u1.Text != "hello" || u2.IsFinal || u2.Text != "world again" {
		t.Fatalf("unexpected paired updates: %+v %+v", u1, u2)
	}
	if fs.closeSendCount() != 0 {
		t.Fatalf("CloseSend called prematurely after new undecided in same message")
	}

	// Now push final consuming the remaining undecided text -> triggers CloseSend!
	fs.pushTranscription("world again", "")
	u3 := <-sess.Updates()
	if !u3.IsFinal || u3.Text != "world again" {
		t.Fatalf("unexpected final update: %+v", u3)
	}
	select {
	case <-fs.closeSendCh:
	case <-time.After(time.Second):
		t.Fatalf("timed out waiting for CloseSend after undecided consumed")
	}

	// Close server side -> Finish returns combined transcript.
	close(fs.recvCh)
	final, err := sess.Finish(context.Background())
	if err != nil {
		t.Fatalf("Finish: %v", err)
	}
	if final != "hello world again" {
		t.Fatalf("final = %q, want %q", final, "hello world again")
	}
}

func TestContinuousModeGraceTimerAndEndTurn(t *testing.T) {
	origGrace := closeSendGracePeriod
	closeSendGracePeriod = 40 * time.Millisecond
	t.Cleanup(func() { closeSendGracePeriod = origGrace })

	fs := newFakeStream()
	fs.pushSetupComplete()

	sess, err := startSession(fs, defaultMimeType, "models/live", true, nil, nil, false)
	if err != nil {
		t.Fatalf("startSession: %v", err)
	}
	defer sess.Close()

	// Continuous mode: only Setup is sent (no ActivityStart), AAD enabled with 500ms + HIGH.
	msgs := fs.sentMessages()
	if len(msgs) != 1 {
		t.Fatalf("continuous initial sent = %d, want 1", len(msgs))
	}
	aad := msgs[0].GetSetup().GetRealtimeInputConfig().GetAutomaticActivityDetection()
	if aad == nil || aad.Disabled == nil || *aad.Disabled {
		t.Fatalf("expected AAD disabled=false, got %v", aad)
	}
	if aad.SilenceDurationMs == nil || *aad.SilenceDurationMs != 500 {
		t.Fatalf("SilenceDurationMs = %v, want 500", aad.SilenceDurationMs)
	}
	if aad.EndOfSpeechSensitivity == nil || *aad.EndOfSpeechSensitivity != aicodepb.RealtimeInputConfig_AutomaticActivityDetection_END_SENSITIVITY_HIGH {
		t.Fatalf("EndOfSpeechSensitivity = %v, want HIGH", aad.EndOfSpeechSensitivity)
	}

	// EndTurn sends AudioStreamEnd=true without ActivityEnd.
	if err := sess.EndTurn(); err != nil {
		t.Fatalf("EndTurn: %v", err)
	}
	msgs = fs.sentMessages()
	turnRI := msgs[len(msgs)-1].GetRealtimeInput()
	if turnRI == nil || turnRI.AudioStreamEnd == nil || !*turnRI.AudioStreamEnd || turnRI.ActivityEnd != nil {
		t.Fatalf("unexpected EndTurn message: %v", turnRI)
	}

	// End() in continuous mode with no pending interim sends AudioStreamEnd (no ActivityEnd) and arms grace timer.
	if err := sess.End(); err != nil {
		t.Fatalf("End: %v", err)
	}
	msgs = fs.sentMessages()
	endRI := msgs[len(msgs)-1].GetRealtimeInput()
	if endRI == nil || endRI.AudioStreamEnd == nil || !*endRI.AudioStreamEnd || endRI.ActivityEnd != nil {
		t.Fatalf("unexpected continuous End message: %v", endRI)
	}
	if fs.closeSendCount() != 0 {
		t.Fatalf("continuous mode should wait grace period before CloseSend")
	}

	select {
	case <-fs.closeSendCh:
	case <-time.After(time.Second):
		t.Fatalf("timed out waiting for closeSendGraceTimer to fire")
	}
	close(fs.recvCh)
	if _, err := sess.Finish(context.Background()); err != nil {
		t.Fatalf("Finish: %v", err)
	}
}

func TestContinuousModeInterimCancelsGraceTimer(t *testing.T) {
	origGrace := closeSendGracePeriod
	closeSendGracePeriod = 80 * time.Millisecond
	t.Cleanup(func() { closeSendGracePeriod = origGrace })

	fs := newFakeStream()
	fs.pushSetupComplete()

	sess, err := startSession(fs, defaultMimeType, "models/live", true, nil, nil, false)
	if err != nil {
		t.Fatalf("startSession: %v", err)
	}
	defer sess.Close()

	if err := sess.End(); err != nil {
		t.Fatalf("End: %v", err)
	}

	// Arrive an interim while grace timer is pending -> cancels grace timer.
	fs.pushTranscription("", "late utterance")
	<-sess.Updates()

	// Wait longer than grace period -> CloseSend must NOT have fired yet.
	time.Sleep(120 * time.Millisecond)
	if fs.closeSendCount() != 0 {
		t.Fatalf("CloseSend fired despite interim canceling grace timer")
	}

	// Final consumes undecided -> CloseSend fires immediately.
	fs.pushTranscription("late utterance", "")
	<-sess.Updates()
	select {
	case <-fs.closeSendCh:
	case <-time.After(time.Second):
		t.Fatalf("timed out waiting for CloseSend after final")
	}
	close(fs.recvCh)
	final, err := sess.Finish(context.Background())
	if err != nil || final != "late utterance" {
		t.Fatalf("Finish = (%q, %v), want (%q, nil)", final, err, "late utterance")
	}
}

func TestIdleTimeoutAndReset(t *testing.T) {
	origIdle := idleTimeout
	idleTimeout = 40 * time.Millisecond
	t.Cleanup(func() { idleTimeout = origIdle })

	fs := newFakeStream()
	fs.pushSetupComplete()

	canceled := false
	sess, err := startWithStream(fs, nil, streamOptions{
		model:    "models/test",
		mimeType: "audio/wav",
		cancel:   func() { canceled = true },
	})
	if err != nil {
		t.Fatalf("startWithStream: %v", err)
	}
	if sess.mimeType != defaultMimeType {
		t.Fatalf("mimeType = %q, want %q", sess.mimeType, defaultMimeType)
	}

	// Reset timer with Write.
	if err := sess.Write([]byte{1, 2}); err != nil {
		t.Fatalf("Write: %v", err)
	}

	// Wait for idle timeout to trigger fail(ErrIdleTimeout) + Close().
	deadline := time.Now().Add(time.Second)
	for time.Now().Before(deadline) {
		if errors.Is(sess.Err(), ErrIdleTimeout) {
			break
		}
		time.Sleep(10 * time.Millisecond)
	}
	if !errors.Is(sess.Err(), ErrIdleTimeout) {
		t.Fatalf("sess.Err() = %v, want ErrIdleTimeout", sess.Err())
	}
	if !canceled {
		t.Fatalf("expected cancel to be invoked on idle timeout")
	}
	if err := sess.Write([]byte{3}); !errors.Is(err, ErrSessionClosed) {
		t.Fatalf("Write after Close = %v, want ErrSessionClosed", err)
	}
	if err := sess.EndTurn(); !errors.Is(err, ErrSessionClosed) {
		t.Fatalf("EndTurn after Close = %v, want ErrSessionClosed", err)
	}
	if err := sess.End(); !errors.Is(err, ErrSessionClosed) {
		t.Fatalf("End after Close = %v, want ErrSessionClosed", err)
	}
	// Close is idempotent.
	if err := sess.Close(); err != nil {
		t.Fatalf("second Close: %v", err)
	}
	close(fs.recvCh)
}

func TestFinalizeTimeout(t *testing.T) {
	origFin := finalizeTimeout
	finalizeTimeout = 30 * time.Millisecond
	t.Cleanup(func() { finalizeTimeout = origFin })

	fs := newFakeStream()
	fs.pushSetupComplete()

	sess, err := startSession(fs, defaultMimeType, "models/test", false, nil, nil, false)
	if err != nil {
		t.Fatalf("startSession: %v", err)
	}

	// Keep interim pending so End() doesn't CloseSend immediately.
	fs.pushTranscription("", "pending")
	<-sess.Updates()

	canceled := make(chan struct{})
	sess.cancel = func() {
		select {
		case <-canceled:
		default:
			close(canceled)
		}
	}

	if err := sess.End(); err != nil {
		t.Fatalf("End: %v", err)
	}

	select {
	case <-canceled:
	case <-time.After(time.Second):
		t.Fatalf("timed out waiting for finalizeTimeout teardown")
	}
	if fs.closeSendCount() != 1 {
		t.Fatalf("closeSendCount = %d, want 1", fs.closeSendCount())
	}
	close(fs.recvCh)
}

func TestStartSessionErrorsAndFinishErrors(t *testing.T) {
	// Unexpected server message instead of SetupComplete.
	fs := newFakeStream()
	fs.recvCh <- recvResult{msg: &aicodepb.BidiGenerateContentServerMessage{}}
	if _, err := startSession(fs, defaultMimeType, "m", false, nil, nil, false); err == nil || !strings.Contains(err.Error(), "expected SetupComplete") {
		t.Fatalf("expected SetupComplete error, got %v", err)
	}

	// Backend error during recvLoop surfaces via Finish + preserves partial transcript.
	fs2 := newFakeStream()
	fs2.pushSetupComplete()
	sess, err := startSession(fs2, defaultMimeType, "m", false, nil, nil, false)
	if err != nil {
		t.Fatalf("startSession: %v", err)
	}
	fs2.pushTranscription("partial text", "")
	<-sess.Updates()
	fs2.recvCh <- recvResult{err: errors.New("backend boom")}
	<-sess.recvDone

	gotText, gotErr := sess.Finish(context.Background())
	if gotText != "partial text" {
		t.Fatalf("Finish text = %q, want %q", gotText, "partial text")
	}
	if gotErr == nil || !strings.Contains(gotErr.Error(), "backend stream error") {
		t.Fatalf("Finish err = %v, want backend stream error", gotErr)
	}

	// Finish with canceled context returns context.Canceled.
	fs3 := newFakeStream()
	fs3.pushSetupComplete()
	sess3, err := startSession(fs3, defaultMimeType, "m", false, nil, nil, false)
	if err != nil {
		t.Fatalf("startSession: %v", err)
	}
	ctx, cancel := context.WithCancel(context.Background())
	cancel()
	if _, err := sess3.Finish(ctx); !errors.Is(err, context.Canceled) {
		t.Fatalf("Finish(canceled) = %v, want context.Canceled", err)
	}
	close(fs3.recvCh)

	// End receiving io.EOF still waits for recvDone in Finish and returns endErr if recvLoop exited cleanly.
	fs4 := newFakeStream()
	fs4.pushSetupComplete()
	sess4, err := startSession(fs4, defaultMimeType, "m", false, nil, nil, false)
	if err != nil {
		t.Fatalf("startSession: %v", err)
	}
	fs4.pushTranscription("done", "")
	<-sess4.Updates()
	fs4.mu.Lock()
	fs4.sendFn = func(*aicodepb.BidiGenerateContentClientMessage) error { return io.EOF }
	fs4.mu.Unlock()
	close(fs4.recvCh)
	gotText4, gotErr4 := sess4.Finish(context.Background())
	if gotText4 != "done" || !errors.Is(gotErr4, io.EOF) {
		t.Fatalf("Finish after End EOF = (%q, %v), want (%q, io.EOF)", gotText4, gotErr4, "done")
	}
}

func makeLoopbackTLSCreds(t *testing.T) (credentials.TransportCredentials, credentials.TransportCredentials) {
	t.Helper()
	key, err := ecdsa.GenerateKey(elliptic.P256(), rand.Reader)
	if err != nil {
		t.Fatalf("GenerateKey: %v", err)
	}
	tmpl := &x509.Certificate{
		SerialNumber: big.NewInt(1),
		Subject:      pkix.Name{CommonName: "127.0.0.1"},
		NotBefore:    time.Now().Add(-time.Hour),
		NotAfter:     time.Now().Add(time.Hour),
		KeyUsage:     x509.KeyUsageDigitalSignature,
		ExtKeyUsage:  []x509.ExtKeyUsage{x509.ExtKeyUsageServerAuth},
		IPAddresses:  []net.IP{net.ParseIP("127.0.0.1")},
	}
	der, err := x509.CreateCertificate(rand.Reader, tmpl, tmpl, &key.PublicKey, key)
	if err != nil {
		t.Fatalf("CreateCertificate: %v", err)
	}
	serverCert := tls.Certificate{
		Certificate: [][]byte{der},
		PrivateKey:  key,
	}
	pool := x509.NewCertPool()
	cert, err := x509.ParseCertificate(der)
	if err != nil {
		t.Fatalf("ParseCertificate: %v", err)
	}
	pool.AddCert(cert)

	serverCreds := credentials.NewTLS(&tls.Config{Certificates: []tls.Certificate{serverCert}})
	clientCreds := credentials.NewTLS(&tls.Config{RootCAs: pool, ServerName: "127.0.0.1"})
	return serverCreds, clientCreds
}

func TestStartEndToEndLocalGRPC(t *testing.T) {
	// Missing TokenSource fails immediately.
	if _, err := Start(context.Background(), Options{}); err == nil || !strings.Contains(err.Error(), "TokenSource is required") {
		t.Fatalf("Start without TokenSource = %v, want TokenSource is required", err)
	}

	serverCreds, clientCreds := makeLoopbackTLSCreds(t)
	lis, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatalf("Listen: %v", err)
	}
	t.Cleanup(func() { lis.Close() })

	var (
		mu             sync.Mutex
		gotMethod      string
		gotAuth        []string
		gotUserProject []string
		gotReqParams   []string
		gotMsgs        []*aicodepb.BidiGenerateContentClientMessage
	)

	srv := grpc.NewServer(
		grpc.Creds(serverCreds),
		grpc.UnknownServiceHandler(func(_ any, stream grpc.ServerStream) error {
			method, _ := grpc.MethodFromServerStream(stream)
			md, _ := metadata.FromIncomingContext(stream.Context())

			mu.Lock()
			gotMethod = method
			gotAuth = append([]string(nil), md.Get("authorization")...)
			gotUserProject = append([]string(nil), md.Get("x-goog-user-project")...)
			gotReqParams = append([]string(nil), md.Get("x-goog-request-params")...)
			mu.Unlock()

			// 1. Expect Setup.
			setupMsg := new(aicodepb.BidiGenerateContentClientMessage)
			if err := stream.RecvMsg(setupMsg); err != nil {
				return err
			}
			mu.Lock()
			gotMsgs = append(gotMsgs, setupMsg)
			mu.Unlock()

			// 2. Send SetupComplete.
			if err := stream.SendMsg(&aicodepb.BidiGenerateContentServerMessage{
				MessageType: &aicodepb.BidiGenerateContentServerMessage_SetupComplete{
					SetupComplete: &aicodepb.BidiGenerateContentSetupComplete{},
				},
			}); err != nil {
				return err
			}

			// 3. Receive remaining messages until client CloseSend (io.EOF).
			for {
				m := new(aicodepb.BidiGenerateContentClientMessage)
				err := stream.RecvMsg(m)
				if errors.Is(err, io.EOF) {
					return nil
				}
				if err != nil {
					return err
				}
				mu.Lock()
				gotMsgs = append(gotMsgs, m)
				mu.Unlock()

				if ri := m.GetRealtimeInput(); ri != nil && ri.Audio != nil {
					_ = stream.SendMsg(&aicodepb.BidiGenerateContentServerMessage{
						MessageType: &aicodepb.BidiGenerateContentServerMessage_ServerContent{
							ServerContent: &aicodepb.BidiGenerateContentServerContent{
								UndecidedInputTranscription: &aicodepb.BidiGenerateContentTranscription{Text: "你好 世界"},
							},
						},
					})
				}
				if ri := m.GetRealtimeInput(); ri != nil && ri.ActivityEnd != nil {
					_ = stream.SendMsg(&aicodepb.BidiGenerateContentServerMessage{
						MessageType: &aicodepb.BidiGenerateContentServerMessage_ServerContent{
							ServerContent: &aicodepb.BidiGenerateContentServerContent{
								InputTranscription: &aicodepb.BidiGenerateContentTranscription{Text: "你好 世界"},
							},
						},
					})
				}
			}
		}),
	)
	go srv.Serve(lis)
	t.Cleanup(srv.Stop)

	ts := oauth2.StaticTokenSource(&oauth2.Token{AccessToken: "fake-test-token", TokenType: "Bearer"})
	sess, err := Start(context.Background(), Options{
		TokenSource:          ts,
		UserProject:          "test-project",
		Location:             "us-central1",
		Model:                "models/test-audio",
		MimeType:             "audio/L16;rate=16000",
		Continuous:           false,
		Endpoint:             lis.Addr().String(),
		AsrContext:           []*aicodepb.AsrContext{{CustomTarget: "editor"}},
		TransportCredentials: clientCreds,
		LanguageCodes:        []string{"zh-CN"},
	})
	if err != nil {
		t.Fatalf("Start: %v", err)
	}
	defer sess.Close()

	if err := sess.Write([]byte{0x10, 0x20, 0x30, 0x40}); err != nil {
		t.Fatalf("Write: %v", err)
	}

	upd := <-sess.Updates()
	if upd.IsFinal || upd.Text != "你好世界" {
		t.Fatalf("interim update = %+v, want {Text:\"你好世界\" IsFinal:false}", upd)
	}
	if got := sess.Draft(); got != "你好世界" {
		t.Fatalf("Draft() = %q, want %q", got, "你好世界")
	}

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	final, err := sess.Finish(ctx)
	if err != nil {
		t.Fatalf("Finish: %v", err)
	}
	if final != "你好世界" {
		t.Fatalf("Finish = %q, want %q", final, "你好世界")
	}

	mu.Lock()
	defer mu.Unlock()
	if gotMethod != "/google.gca.aicode.v1alpha.PredictionService/BidiGenerateContent" {
		t.Errorf("method = %q", gotMethod)
	}
	if len(gotAuth) != 1 || gotAuth[0] != "Bearer fake-test-token" {
		t.Errorf("authorization = %v", gotAuth)
	}
	if len(gotUserProject) != 1 || gotUserProject[0] != "test-project" {
		t.Errorf("x-goog-user-project = %v", gotUserProject)
	}
	if len(gotReqParams) != 1 || gotReqParams[0] != "location=us-central1" {
		t.Errorf("x-goog-request-params = %v", gotReqParams)
	}
	if len(gotMsgs) != 5 {
		t.Fatalf("server received %d messages, want 5 (setup, context, activity_start, audio, activity_end)", len(gotMsgs))
	}
}

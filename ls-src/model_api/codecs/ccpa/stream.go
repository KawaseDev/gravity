package ccpa

import (
	"errors"
	"io"
	"sync"

	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/model_api/common/toolname"
	"lsrestored/model_api/transports"
	"lsrestored/modelapiinterface"
)

const sherlogLinkHeader = "X-Goog-Sherlog-Link"

var _ modelapiinterface.ModelResponseStream = (*ResponseStream)(nil)

// ResponseStream adapts a CCPA v1internal GenerateContentResponse proto receiver
// into a modelapiinterface.ModelResponseStream.
type ResponseStream struct {
	recvMu           sync.Mutex
	stream           transports.ProtoReceiver[*v1internalpb.GenerateContentResponse]
	toolNames        *toolname.Mapper
	annotateUsage    func(*commonpb.ModelUsageStats)
	onDone           func(error)
	doneOnce         sync.Once
	wrapErr          func(error) error
	sentSherlogLink  bool
	sentInitialUsage bool
	lastResponseID   string
	msg              *modelapiinterface.ModelResponseChunk
	err              error
	done             bool
}

// ResponseStreamOption configures optional hooks on a ResponseStream.
type ResponseStreamOption func(*ResponseStream)

// WithToolNames attaches a tool name mapper used to restore original tool names
// on streamed tool calls.
func WithToolNames(mapper *toolname.Mapper) ResponseStreamOption {
	return func(s *ResponseStream) {
		s.toolNames = mapper
	}
}

// WithAnnotateUsage registers a callback invoked on each emitted usage block
// (and guarantees an initial usage block is emitted on the first chunk if
// absent).
func WithAnnotateUsage(fn func(*commonpb.ModelUsageStats)) ResponseStreamOption {
	return func(s *ResponseStream) {
		s.annotateUsage = fn
	}
}

// WithOnDone registers a callback invoked at most once when the stream ends or
// is closed.
func WithOnDone(fn func(error)) ResponseStreamOption {
	return func(s *ResponseStream) {
		s.onDone = fn
	}
}

// WithWrapErr registers a wrapper applied to non-nil errors returned by Err.
func WithWrapErr(fn func(error) error) ResponseStreamOption {
	return func(s *ResponseStream) {
		s.wrapErr = fn
	}
}

// NewResponseStream wraps a CCPA proto receiver as a ModelResponseStream.
// In the binary this constructor is inlined at caller sites
// (e.g. codeassistclient.openCCPAContinuationStream @0x142d77b3e and
// codeassistclient.openStreamGenerateContentWithOptions.func3 @0x142db7ce7).
func NewResponseStream(stream transports.ProtoReceiver[*v1internalpb.GenerateContentResponse], opts ...ResponseStreamOption) *ResponseStream {
	s := &ResponseStream{
		stream: stream,
	}
	for _, opt := range opts {
		if opt != nil {
			opt(s)
		}
	}
	return s
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.(*ResponseStream).Receive @0x142564c20 pclntab_size=256 conf=high
func (s *ResponseStream) Receive() bool {
	s.recvMu.Lock()
	if s.receiveLocked() {
		s.recvMu.Unlock()
		return true
	}
	err := s.err
	s.recvMu.Unlock()
	if s.onDone != nil {
		// Folded closure (*ResponseStream).Receive.func1 @0x142571580 (pclntab_size=64).
		s.doneOnce.Do(func() {
			s.onDone(err)
		})
	}
	return false
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.(*ResponseStream).receiveLocked @0x142564d20 pclntab_size=992 conf=high
func (s *ResponseStream) receiveLocked() bool {
	if s.err != nil || s.done {
		return false
	}
	resp, err := s.stream.Recv()
	if err != nil {
		s.done = true
		if !errors.Is(err, io.EOF) {
			s.err = err
		}
		return false
	}

	chunk, err := ConvertResponse(resp)
	if err != nil {
		s.err = err
		s.done = true
		_ = s.stream.Close()
		return false
	}

	if s.toolNames != nil {
		for _, tc := range chunk.DeltaToolCalls {
			if tc.GetName() != "" {
				tc.Name = s.toolNames.Original(tc.GetName())
			}
		}
	}

	if chunk.ID != "" {
		s.lastResponseID = chunk.ID
	}

	if chunk.Usage == nil && s.annotateUsage != nil && !s.sentInitialUsage {
		chunk.Usage = &commonpb.ModelUsageStats{}
	}

	if chunk.Usage != nil {
		s.sentInitialUsage = true
		if s.lastResponseID != "" {
			if chunk.Usage.ResponseId == "" {
				chunk.Usage.ResponseId = s.lastResponseID
			}
			if chunk.Usage.MessageId == "" {
				chunk.Usage.MessageId = s.lastResponseID
			}
		}
		if s.annotateUsage != nil {
			s.annotateUsage(chunk.Usage)
		}
	}

	if !s.sentSherlogLink && chunk.SherlogLink == "" {
		if hdr := s.stream.Header(); hdr != nil {
			chunk.SherlogLink = hdr.Get(sherlogLinkHeader)
		}
		if chunk.SherlogLink != "" {
			s.sentSherlogLink = true
		}
	}

	s.msg = chunk
	return true
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.(*ResponseStream).Msg @0x142565100 pclntab_size=32 conf=high
func (s *ResponseStream) Msg() *modelapiinterface.ModelResponseChunk {
	return s.msg
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.(*ResponseStream).Err @0x142565120 pclntab_size=96 conf=high
func (s *ResponseStream) Err() error {
	if s.err != nil && s.wrapErr != nil {
		return s.wrapErr(s.err)
	}
	return s.err
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.(*ResponseStream).Close @0x142565180 pclntab_size=288 conf=high
func (s *ResponseStream) Close() error {
	closeErr := s.stream.Close()
	if s.onDone != nil {
		s.recvMu.Lock()
		err := s.err
		s.recvMu.Unlock()
		// Folded closure (*ResponseStream).Close.func1 @0x1425715c0 (pclntab_size=64).
		s.doneOnce.Do(func() {
			s.onDone(err)
		})
	}
	return closeErr
}

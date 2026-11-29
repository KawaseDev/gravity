package continuation

import (
	"context"
	"errors"
	"fmt"
	"io"
	"net/http"
	"sync"
	"testing"
	"time"

	"google.golang.org/genproto/googleapis/rpc/errdetails"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
	"google.golang.org/protobuf/encoding/protowire"
	"google.golang.org/protobuf/types/known/durationpb"
	"google.golang.org/protobuf/types/known/structpb"
	"google.golang.org/protobuf/types/known/wrapperspb"

	"lsrestored/model_api/transports"
)

type fakeReceiver struct {
	mu      sync.Mutex
	chunks  []*wrapperspb.StringValue
	endErr  error
	idx     int
	header  http.Header
	closed  bool
	onRecv  func(idx int)
}

func (r *fakeReceiver) Recv() (*wrapperspb.StringValue, error) {
	r.mu.Lock()
	idx := r.idx
	r.idx++
	var chunk *wrapperspb.StringValue
	var err error
	if idx < len(r.chunks) {
		chunk = r.chunks[idx]
	} else if r.endErr != nil {
		err = r.endErr
	} else {
		err = io.EOF
	}
	onRecv := r.onRecv
	r.mu.Unlock()
	if onRecv != nil {
		onRecv(idx)
	}
	return chunk, err
}

func (r *fakeReceiver) Header() http.Header {
	return r.header
}

func (r *fakeReceiver) Close() error {
	r.mu.Lock()
	r.closed = true
	r.mu.Unlock()
	return nil
}

type fakeStreamResult struct {
	recv transports.ProtoReceiver[*wrapperspb.StringValue]
	err  error
}

type fakeTransport struct {
	mu          sync.Mutex
	results     []fakeStreamResult
	streamCalls []struct {
		meta transports.CallMetadata
		req  *wrapperspb.StringValue
	}
	classifyFn func(error) transports.ClassifyErrorResult
}

func (t *fakeTransport) ClassifyTransportError(err error) transports.ClassifyErrorResult {
	if t.classifyFn != nil {
		return t.classifyFn(err)
	}
	return transports.ClassifyErrorResult{}
}

func (t *fakeTransport) Stream(_ context.Context, meta transports.CallMetadata, req *wrapperspb.StringValue) (transports.ProtoReceiver[*wrapperspb.StringValue], error) {
	t.mu.Lock()
	defer t.mu.Unlock()
	idx := len(t.streamCalls)
	t.streamCalls = append(t.streamCalls, struct {
		meta transports.CallMetadata
		req  *wrapperspb.StringValue
	}{meta: meta, req: req})
	if idx >= len(t.results) {
		return nil, errors.New("unexpected extra Stream call")
	}
	return t.results[idx].recv, t.results[idx].err
}

func (t *fakeTransport) Unary(context.Context, transports.CallMetadata, *wrapperspb.StringValue) (*wrapperspb.StringValue, error) {
	return nil, errors.New("not implemented")
}

func TestCopyReflectFieldsExcept(t *testing.T) {
	src := &structpb.Struct{
		Fields: map[string]*structpb.Value{
			"k": structpb.NewStringValue("v"),
		},
	}
	unknown := protowire.AppendTag(nil, 99, protowire.VarintType)
	unknown = protowire.AppendVarint(unknown, 42)
	src.ProtoReflect().SetUnknown(unknown)

	dst := &structpb.Struct{}
	CopyReflectFieldsExcept(dst.ProtoReflect(), src.ProtoReflect(), "fields")
	if len(dst.Fields) != 0 {
		t.Fatalf("expected skipped field 'fields' to remain empty, got %v", dst.Fields)
	}
	if string(dst.ProtoReflect().GetUnknown()) != string(unknown) {
		t.Fatalf("expected unknown fields to be cloned")
	}

	dst2 := &structpb.Struct{}
	CopyReflectFieldsExcept(dst2.ProtoReflect(), src.ProtoReflect())
	if dst2.Fields["k"].GetStringValue() != "v" {
		t.Fatalf("expected field copied, got %v", dst2.Fields)
	}

	// Nil / invalid messages must not panic.
	var nilStruct *structpb.Struct
	CopyReflectFieldsExcept(nil, src.ProtoReflect())
	CopyReflectFieldsExcept(dst2.ProtoReflect(), nil)
	CopyReflectFieldsExcept(nilStruct.ProtoReflect(), src.ProtoReflect())
}

func TestIsContinuationBudgetExhaustedError(t *testing.T) {
	cases := []struct {
		name string
		err  error
		want bool
	}{
		{"nil", nil, false},
		{"grpc_invalid_arg_max_output_exhausted", status.Error(codes.InvalidArgument, "MAX_OUTPUT_TOKENS has already been exhausted for continuation"), true},
		{"grpc_out_of_range_input_exceeds", status.Error(codes.OutOfRange, "The input token count exceeds the maximum number of tokens allowed (1000000)"), true},
		{"transport_invalid_arg_limit", &transports.TransportError{Code: codes.InvalidArgument, Message: "request has more than the max tokens limit allowed"}, true},
		{"transport_http_400_canonical", &transports.TransportError{HTTPStatus: http.StatusBadRequest, Message: "max_output_tokens has already been exhausted"}, true},
		{"wrong_code_internal", status.Error(codes.Internal, "max_output_tokens has already been exhausted"), false},
		{"wrong_code_resource_exhausted", status.Error(codes.ResourceExhausted, "max_output_tokens has already been exhausted"), false},
		{"partial_match_missing_exhausted", status.Error(codes.InvalidArgument, "max_output_tokens invalid"), false},
		{"plain_unknown_error", errors.New("max_output_tokens has already been exhausted"), false},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			if got := isContinuationBudgetExhaustedError(tc.err); got != tc.want {
				t.Fatalf("isContinuationBudgetExhaustedError(%v) = %v, want %v", tc.err, got, tc.want)
			}
		})
	}
}

func TestOrchestratorRecordCandidateAndUsagePinning(t *testing.T) {
	o := newOrchestrator(Config{
		InitialMaxOutputTokens:  100,
		MaxContinuationAttempts: 2,
		MaxMidStreamRetries:     3,
	})

	// Leg 1 chunk with checkpoint token and usage.
	out1 := o.RecordCandidate(CandidateInput{
		ContinuationToken: []byte("tok-1"),
		HasContent:        true,
		HasUsage:          true,
		PromptTokens:      500,
		CachedTokens:      200,
		ThoughtsTokens:    10,
		CandidatesTokens:  20,
		FinishReason:      FinishReasonContinuation,
	})
	if !out1.HasUsage || !out1.Usage.CapturedInitialDetails || out1.Usage.ReuseInitialDetails {
		t.Fatalf("unexpected leg1 usage flags: %+v", out1.Usage)
	}
	if out1.Usage.InputTokens != 300 || out1.Usage.CacheReadTokens != 200 || out1.Usage.PinnedPromptTokenCount != 500 || out1.Usage.OutputTokens != 30 || out1.Usage.TotalTokenCount != 530 {
		t.Fatalf("unexpected leg1 usage: %+v", out1.Usage)
	}
	if !out1.SuppressFinishReason {
		t.Fatalf("expected FinishReasonContinuation to be suppressed when budget & attempts remain")
	}

	// EOF on leg 1 triggers continuation and commits leg boundary tokens.
	dec1 := o.evaluateLegEnd(context.Background(), io.EOF, nil)
	if !dec1.shouldContinue || dec1.isMidStreamRetry || dec1.emitSyntheticMaxTokens {
		t.Fatalf("unexpected leg1 end decision: %+v", dec1)
	}
	if !o.HasPriorLeg() || o.LegSawCandidate() {
		t.Fatalf("expected HasPriorLeg=true and LegSawCandidate=false after leg boundary")
	}

	// Leg 2 usage should reuse pinned initial prompt/cache counts and sum output tokens.
	out2 := o.RecordCandidate(CandidateInput{
		ContinuationToken: []byte("tok-2"),
		HasContent:        true,
		HasUsage:          true,
		PromptTokens:      999,
		CachedTokens:      111,
		ThoughtsTokens:    30,
		CandidatesTokens:  40, // cumulative output = 30 + 70 = 100 == InitialMaxOutputTokens!
		FinishReason:      FinishReasonMaxTokens,
	})
	if !out2.Usage.ReuseInitialDetails || out2.Usage.CapturedInitialDetails {
		t.Fatalf("expected leg2 ReuseInitialDetails=true, got %+v", out2.Usage)
	}
	if out2.Usage.InputTokens != 300 || out2.Usage.CacheReadTokens != 200 || out2.Usage.OutputTokens != 100 || out2.Usage.TotalTokenCount != 600 {
		t.Fatalf("unexpected leg2 usage: %+v", out2.Usage)
	}
	if out2.SuppressFinishReason {
		t.Fatalf("expected FinishReasonMaxTokens NOT to be suppressed once output token budget (100) is exhausted")
	}
	if last, ok := o.LastUsage(); !ok || last != out2.Usage {
		t.Fatalf("LastUsage mismatch: got (%+v, %v)", last, ok)
	}

	// EOF on leg 2 does NOT continue because output token budget is exhausted.
	dec2 := o.evaluateLegEnd(context.Background(), io.EOF, nil)
	if dec2.shouldContinue || dec2.emitSyntheticMaxTokens || dec2.err != nil {
		t.Fatalf("unexpected leg2 end decision: %+v", dec2)
	}
}

func TestOrchestratorMidStreamErrorResumeAndEmptyEOFFallback(t *testing.T) {
	o := newOrchestrator(Config{
		MaxContinuationAttempts: 1,
		MaxMidStreamRetries:     2,
	})
	o.RecordCandidate(CandidateInput{
		ContinuationToken: []byte("ckpt-1"),
		HasContent:        true,
		HasUsage:          true,
		PromptTokens:      100,
		ThoughtsTokens:    5,
		CandidatesTokens:  15,
	})

	transientErr := errors.New("connection reset")
	classify := func(err error) (bool, time.Duration) {
		return true, 10 * time.Millisecond
	}

	// First mid-stream error -> resumes from checkpoint.
	dec := o.evaluateLegEnd(context.Background(), transientErr, classify)
	if !dec.shouldContinue || !dec.isMidStreamRetry || dec.retryDelay != 10*time.Millisecond {
		t.Fatalf("expected mid-stream resume, got %+v", dec)
	}
	if o.continuationCount != 1 || o.midStreamRetryCount != 1 {
		t.Fatalf("unexpected counts after 1st resume: cont=%d retry=%d", o.continuationCount, o.midStreamRetryCount)
	}

	// Dial error on continuation leg when continuationCount == maxContinuationAttempts (1 == 1):
	// canResumeOnError uses `continuationCount > maxContinuationAttempts`, so retry #2 is STILL allowed!
	dialDec := o.evaluateDialError(context.Background(), transientErr, classify)
	if !dialDec.shouldRetry || dialDec.emitSyntheticMaxTokens {
		t.Fatalf("expected dial retry #2 to be allowed at continuationCount == maxContinuationAttempts, got %+v", dialDec)
	}
	if o.midStreamRetryCount != 2 {
		t.Fatalf("expected midStreamRetryCount=2, got %d", o.midStreamRetryCount)
	}

	// Now midStreamRetryCount == maxMidStreamRetries (2). Empty EOF while resuming must fall back to lastMidStreamErr!
	eofDec := o.evaluateLegEnd(context.Background(), io.EOF, classify)
	if eofDec.shouldContinue || !errors.Is(eofDec.err, transientErr) {
		t.Fatalf("expected empty EOF after resuming to surface lastMidStreamErr, got %+v", eofDec)
	}
}

func TestOrchestratorCanResumeGuards(t *testing.T) {
	ctx := context.Background()
	retryable := func(error) (bool, time.Duration) { return true, time.Second }
	tooLongDelay := func(error) (bool, time.Duration) { return true, 61 * time.Second }

	// Uncheckpointed content blocks resume.
	o := newOrchestrator(Config{MaxContinuationAttempts: 5, MaxMidStreamRetries: 3})
	o.RecordCandidate(CandidateInput{ContinuationToken: []byte("t1"), HasContent: true})
	o.RecordCandidate(CandidateInput{HasContent: true})
	if ok, _ := o.canResumeOnError(ctx, errors.New("boom"), retryable); ok {
		t.Fatalf("expected uncheckpointed chunks to block resume")
	}

	// ResourceExhausted error blocks resume.
	o2 := newOrchestrator(Config{MaxContinuationAttempts: 5, MaxMidStreamRetries: 3})
	o2.RecordCandidate(CandidateInput{ContinuationToken: []byte("t1"), HasContent: true})
	resExhausted := &transports.TransportError{Code: codes.ResourceExhausted, HTTPStatus: http.StatusTooManyRequests, Message: "quota"}
	if ok, _ := o2.canResumeOnError(ctx, resExhausted, retryable); ok {
		t.Fatalf("expected ResourceExhausted to block resume")
	}

	// Retry delay > 60s blocks resume.
	if ok, _ := o2.canResumeOnError(ctx, errors.New("boom"), tooLongDelay); ok {
		t.Fatalf("expected retry delay > 60s to block resume")
	}

	// Terminal FinishReasonOther blocks resume.
	o2.RecordCandidate(CandidateInput{ContinuationToken: []byte("t1"), FinishReason: FinishReasonOther})
	if ok, _ := o2.canResumeOnError(ctx, errors.New("boom"), retryable); ok {
		t.Fatalf("expected non-suppressed FinishReasonOther to block resume")
	}
}

func TestStreamDirectMultiLegAndBudgetExhaustedSynthetic(t *testing.T) {
	leg1 := &fakeReceiver{
		header: http.Header{"X-Leg": []string{"1"}},
		chunks: []*wrapperspb.StringValue{wrapperspb.String("chunk1")},
		endErr: io.EOF,
	}
	leg2 := &fakeReceiver{
		header: http.Header{"X-Leg": []string{"2"}},
		chunks: []*wrapperspb.StringValue{nil, wrapperspb.String("chunk2")},
		endErr: status.Error(codes.InvalidArgument, "max_output_tokens has already been exhausted"),
	}
	tr := &fakeTransport{
		results: []fakeStreamResult{
			{recv: leg1},
			{recv: leg2},
		},
	}

	var openedLegs []int
	var openedReqIDs []string
	reqCounter := 0
	s, err := NewStream(StreamConfig[*wrapperspb.StringValue, *wrapperspb.StringValue]{
		Ctx:         context.Background(),
		Transport:   tr,
		BaseMeta:    transports.CallMetadata{Model: "m", RequestID: "req-0"},
		BaseRequest: wrapperspb.String("base"),
		Adapter: WireAdapter[*wrapperspb.StringValue, *wrapperspb.StringValue]{
			CloneRequestWithToken: func(base *wrapperspb.StringValue, tok []byte, reqID string) *wrapperspb.StringValue {
				return wrapperspb.String(fmt.Sprintf("%s:%s:%s", base.GetValue(), string(tok), reqID))
			},
			ProcessResponse: func(resp *wrapperspb.StringValue, orch *Orchestrator) error {
				if resp.GetValue() == "chunk1" {
					orch.RecordCandidate(CandidateInput{
						ContinuationToken: []byte("tok1"),
						HasContent:        true,
						FinishReason:      FinishReasonContinuation,
					})
				} else if resp.GetValue() == "chunk2" {
					orch.RecordCandidate(CandidateInput{
						ContinuationToken: []byte("tok2"),
						HasContent:        true,
					})
				}
				return nil
			},
			NewSyntheticMaxTokens: func(orch *Orchestrator) *wrapperspb.StringValue {
				return wrapperspb.String("SYNTHETIC_MAX_TOKENS")
			},
		},
		NextRequestID: func() string {
			reqCounter++
			return fmt.Sprintf("req-%d", reqCounter)
		},
		OnLegOpen: func(leg int, meta transports.CallMetadata) {
			openedLegs = append(openedLegs, leg)
			openedReqIDs = append(openedReqIDs, meta.RequestID)
		},
	})
	if err != nil {
		t.Fatalf("NewStream failed: %v", err)
	}
	if s.Header().Get("X-Leg") != "1" {
		t.Fatalf("unexpected header: %v", s.Header())
	}

	var got []string
	for {
		msg, err := s.Recv()
		if errors.Is(err, io.EOF) {
			break
		}
		if err != nil {
			t.Fatalf("unexpected Recv error: %v", err)
		}
		got = append(got, msg.GetValue())
	}
	want := []string{"chunk1", "chunk2", "SYNTHETIC_MAX_TOKENS"}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Fatalf("got[%d]=%q, want %q", i, got[i], want[i])
		}
	}
	if len(openedLegs) != 1 || openedLegs[0] != 2 || openedReqIDs[0] != "req-1" {
		t.Fatalf("unexpected OnLegOpen: legs=%v reqIDs=%v", openedLegs, openedReqIDs)
	}
	if !leg1.closed || !leg2.closed {
		t.Fatalf("expected both legs to be closed")
	}
}

func TestStreamHoldLastChunkAndMidStreamRetry(t *testing.T) {
	retryErr := &transports.TransportError{
		Code:      codes.Unavailable,
		Message:   "transient drop",
		RetryInfo: &errdetails.RetryInfo{RetryDelay: durationpb.New(1 * time.Millisecond)},
	}
	leg1 := &fakeReceiver{
		chunks: []*wrapperspb.StringValue{wrapperspb.String("a"), wrapperspb.String("b")},
		endErr: retryErr,
	}
	leg2 := &fakeReceiver{
		chunks: []*wrapperspb.StringValue{wrapperspb.String("c")},
		endErr: io.EOF,
	}
	tr := &fakeTransport{
		results: []fakeStreamResult{
			{err: retryErr}, // dial retry #1 fails
			{recv: leg2},    // dial retry #2 succeeds
		},
		classifyFn: func(err error) transports.ClassifyErrorResult {
			return transports.ClassifyErrorResult{IsRetryable: true}
		},
	}

	var legEndChunks []string
	s, err := NewStream(StreamConfig[*wrapperspb.StringValue, *wrapperspb.StringValue]{
		Ctx:             context.Background(),
		Transport:       tr,
		InitialReceiver: leg1,
		BaseRequest:     wrapperspb.String("base"),
		OrchestratorConfig: &Config{
			MaxContinuationAttempts:   4,
			MaxMidStreamRetries:       3,
			MidStreamRetryBaseBackoff: time.Millisecond,
		},
		Adapter: WireAdapter[*wrapperspb.StringValue, *wrapperspb.StringValue]{
			CloneRequestWithToken: func(base *wrapperspb.StringValue, tok []byte, reqID string) *wrapperspb.StringValue {
				return wrapperspb.String(string(tok))
			},
			ProcessResponse: func(resp *wrapperspb.StringValue, orch *Orchestrator) error {
				switch resp.GetValue() {
				case "a", "b":
					orch.RecordCandidate(CandidateInput{
						ContinuationToken: []byte("tok-" + resp.GetValue()),
						HasContent:        true,
					})
				case "c":
					orch.RecordCandidate(CandidateInput{
						ContinuationToken: []byte("tok-c"),
						HasContent:        true,
						FinishReason:      FinishReasonOther,
					})
				}
				return nil
			},
		},
		OnLegEndChunk: func(resp *wrapperspb.StringValue, err error) error {
			legEndChunks = append(legEndChunks, resp.GetValue())
			return nil
		},
		OnTrailingEOF: func(orch *Orchestrator) (*wrapperspb.StringValue, bool) {
			return wrapperspb.String("TRAILING"), true
		},
	})
	if err != nil {
		t.Fatalf("NewStream failed: %v", err)
	}

	var got []string
	for {
		msg, err := s.Recv()
		if errors.Is(err, io.EOF) {
			break
		}
		if err != nil {
			t.Fatalf("unexpected Recv error: %v", err)
		}
		got = append(got, msg.GetValue())
	}
	want := []string{"a", "b", "c", "TRAILING"}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Fatalf("got[%d]=%q, want %q", i, got[i], want[i])
		}
	}
	if len(legEndChunks) != 2 || legEndChunks[0] != "b" || legEndChunks[1] != "c" {
		t.Fatalf("unexpected OnLegEndChunk calls: %v", legEndChunks)
	}
}

func TestNewStreamValidationErrors(t *testing.T) {
	if _, err := NewStream(StreamConfig[*wrapperspb.StringValue, *wrapperspb.StringValue]{}); err == nil {
		t.Fatalf("expected error when both Transport and InitialReceiver are nil")
	}
	tr := &fakeTransport{results: []fakeStreamResult{{recv: nil, err: nil}}}
	if _, err := NewStream(StreamConfig[*wrapperspb.StringValue, *wrapperspb.StringValue]{Transport: tr}); err == nil {
		t.Fatalf("expected error when Transport.Stream returns nil ProtoReceiver")
	}
}

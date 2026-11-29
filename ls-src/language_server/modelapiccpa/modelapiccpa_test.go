package modelapiccpa

import (
	"context"
	"errors"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"connectrpc.com/connect"
	"google.golang.org/genproto/googleapis/rpc/errdetails"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
	"google.golang.org/protobuf/types/known/durationpb"

	"lsrestored/experiments"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_go_proto"
	predpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	chatpb "lsrestored/gen/third_party/jetski/chat_pb/chat_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	"lsrestored/model_api/transports"
	"lsrestored/modelapiinterface"
)

type fakeStream struct {
	chunks []*modelapiinterface.ModelResponseChunk
	idx    int
	err    error
	closed atomic.Bool
}

func (s *fakeStream) Receive() bool {
	if s.idx >= len(s.chunks) {
		return false
	}
	s.idx++
	return true
}

func (s *fakeStream) Msg() *modelapiinterface.ModelResponseChunk {
	if s.idx == 0 || s.idx > len(s.chunks) {
		return nil
	}
	return s.chunks[s.idx-1]
}

func (s *fakeStream) Err() error { return s.err }

func (s *fakeStream) Close() error {
	s.closed.Store(true)
	return nil
}

type fakeFeatureProvider struct {
	experiments.NoOpFeatureProvider
	bools map[string]bool
	ints  map[string]int64
}

func (f *fakeFeatureProvider) IsEnabled(name string) bool {
	return f.bools[name]
}

func (f *fakeFeatureProvider) GetInt(name string) (int64, bool) {
	v, ok := f.ints[name]
	return v, ok
}

type fakeBackend struct {
	mu               sync.Mutex
	generateReqs     []*GenerateStreamRequest
	generateFn       func(ctx context.Context, req *GenerateStreamRequest) (modelapiinterface.ModelResponseStream, error)
	listExpCalls     atomic.Int32
	fetchModelsCalls atomic.Int32
	listExpResp      *v1internalpb.ListExperimentsResponse
	fetchModelsResp  *predpb.FetchAvailableModelsResponse

	imgResp    *modelapiinterface.ImageGenerationResponse
	vidSumResp *modelapiinterface.VideoSummarizationResponse
	webResp    *modelapiinterface.WebSearchResponse
	vidAnResp  *modelapiinterface.VideoUnderstandingResponse
	modelInfos []*commonpb.ModelInfo
	cascadeCfg *commonpb.CascadeModelConfigData
	reroute    commonpb.Model
	commitEnum commonpb.Model
}

func (b *fakeBackend) FetchAvailableModels(ctx context.Context) (*predpb.FetchAvailableModelsResponse, error) {
	b.fetchModelsCalls.Add(1)
	if b.fetchModelsResp != nil {
		return b.fetchModelsResp, nil
	}
	return &predpb.FetchAvailableModelsResponse{}, nil
}

func (b *fakeBackend) ListExperiments(ctx context.Context, req *v1internalpb.ListExperimentsRequest) (*v1internalpb.ListExperimentsResponse, error) {
	b.listExpCalls.Add(1)
	if b.listExpResp != nil {
		return b.listExpResp, nil
	}
	return &v1internalpb.ListExperimentsResponse{}, nil
}

func (b *fakeBackend) GenerateStream(ctx context.Context, req *GenerateStreamRequest) (modelapiinterface.ModelResponseStream, error) {
	b.mu.Lock()
	b.generateReqs = append(b.generateReqs, req)
	fn := b.generateFn
	b.mu.Unlock()
	if fn != nil {
		return fn(ctx, req)
	}
	return &fakeStream{}, nil
}

func (b *fakeBackend) GetImageGeneration(ctx context.Context, req *modelapiinterface.ImageGenerationRequest) (*modelapiinterface.ImageGenerationResponse, error) {
	return b.imgResp, nil
}

func (b *fakeBackend) GetVideoSummarization(ctx context.Context, req *modelapiinterface.VideoSummarizationRequest) (*modelapiinterface.VideoSummarizationResponse, error) {
	return b.vidSumResp, nil
}

func (b *fakeBackend) GetWebSearchResults(ctx context.Context, req *modelapiinterface.WebSearchRequest) (*modelapiinterface.WebSearchResponse, error) {
	return b.webResp, nil
}

func (b *fakeBackend) AnalyzeVideo(ctx context.Context, req *modelapiinterface.VideoUnderstandingRequest) (*modelapiinterface.VideoUnderstandingResponse, error) {
	return b.vidAnResp, nil
}

func (b *fakeBackend) GetModelInfos(ctx context.Context) ([]*commonpb.ModelInfo, error) {
	return b.modelInfos, nil
}

func (b *fakeBackend) GetCascadeModelConfigData(ctx context.Context) (*commonpb.CascadeModelConfigData, error) {
	return b.cascadeCfg, nil
}

func (b *fakeBackend) GetDeprecatedModelReroute(ctx context.Context, model commonpb.Model) (commonpb.Model, error) {
	return b.reroute, nil
}

func (b *fakeBackend) GetCommitMessageModelEnum(ctx context.Context) (commonpb.Model, error) {
	return b.commitEnum, nil
}

func captureReportedErrors(t *testing.T) *[]error {
	t.Helper()
	var reported []error
	orig := ReportErrorFn
	ReportErrorFn = func(err error) {
		reported = append(reported, err)
	}
	t.Cleanup(func() { ReportErrorFn = orig })
	return &reported
}

func TestBuildGenerateStreamRequest_RequestTypesAndValidation(t *testing.T) {
	reported := captureReportedErrors(t)
	backend := &fakeBackend{}
	c := NewModelAPIClient(
		backend,
		nil, // nil option safely skipped
		WithFeatureProviderResolver(func(context.Context, commonpb.Model) experiments.FeatureProvider {
			return &experiments.NoOpFeatureProvider{}
		}),
		WithUseAICreditsResolver(func(context.Context) bool { return true }),
	)

	knownTypes := []modelapiinterface.RequestType{
		"chat", "eval", "plan", "agent", "mquery", "command",
		"fastapply", "checkpoint", "custom_agent", "context_check",
		"agent_monitoring", "antigravity_review", "generate_commit_message",
	}
	for _, rt := range knownTypes {
		got, err := c.buildGenerateStreamRequest(context.Background(), &modelapiinterface.ModelRequest{
			RequestType: rt,
			RequestID:   "req-1",
			CustomMetadata: map[string]string{
				"k": "v",
			},
		})
		if err != nil {
			t.Fatalf("known requestType %q returned error: %v", rt, err)
		}
		if got.RequestType != rt {
			t.Fatalf("RequestType = %q, want %q", got.RequestType, rt)
		}
		if !got.EnableAICredits {
			t.Fatalf("EnableAICredits = false, want true")
		}
		if got.CustomMetadata["request_id"] != "req-1" || got.CustomMetadata["k"] != "v" {
			t.Fatalf("unexpected CustomMetadata: %+v", got.CustomMetadata)
		}
	}
	if len(*reported) != 0 {
		t.Fatalf("expected no reported errors for known request types, got %v", *reported)
	}

	// Unspecified request type reports error, keeps "".
	got, err := c.buildGenerateStreamRequest(context.Background(), &modelapiinterface.ModelRequest{})
	if err != nil {
		t.Fatalf("unspecified requestType returned hard error: %v", err)
	}
	if got.RequestType != "" {
		t.Fatalf("RequestType = %q, want empty", got.RequestType)
	}
	if len(*reported) != 1 || (*reported)[0].Error() != "requestType is unspecified" {
		t.Fatalf("unexpected reported errors: %v", *reported)
	}

	// Unknown request type reports error and clears RequestType to "".
	got, err = c.buildGenerateStreamRequest(context.Background(), &modelapiinterface.ModelRequest{
		RequestType: "bogus_type",
	})
	if err != nil {
		t.Fatalf("unknown requestType returned hard error: %v", err)
	}
	if got.RequestType != "" {
		t.Fatalf("RequestType = %q, want cleared to empty", got.RequestType)
	}
	if len(*reported) != 2 || (*reported)[1].Error() != `unknown requestType: "bogus_type"` {
		t.Fatalf("unexpected reported errors: %v", *reported)
	}

	// Colon in metadata key or value returns hard error.
	for _, tc := range []map[string]string{
		{"bad:key": "val"},
		{"key": "bad:val"},
	} {
		_, err := c.buildGenerateStreamRequest(context.Background(), &modelapiinterface.ModelRequest{
			RequestType:    "agent",
			CustomMetadata: tc,
		})
		if err == nil || !strings.Contains(err.Error(), "custom metadata key or value contains colon:") {
			t.Fatalf("metadata %v: expected colon error, got %v", tc, err)
		}
	}

	// Caller metadata map must not be mutated when RequestID is injected.
	origMeta := map[string]string{"foo": "bar"}
	got, err = c.buildGenerateStreamRequest(context.Background(), &modelapiinterface.ModelRequest{
		RequestType:    "agent",
		RequestID:      "req-42",
		CustomMetadata: origMeta,
	})
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if _, exists := origMeta["request_id"]; exists {
		t.Fatalf("caller CustomMetadata was mutated")
	}
	if got.CustomMetadata["request_id"] != "req-42" {
		t.Fatalf("got request_id=%q, want req-42", got.CustomMetadata["request_id"])
	}
}

func TestBuildGenerateStreamRequest_CustomAgentRewriting(t *testing.T) {
	_ = captureReportedErrors(t)
	c := NewModelAPIClient(&fakeBackend{}, WithFeatureProviderResolver(func(context.Context, commonpb.Model) experiments.FeatureProvider {
		return &experiments.NoOpFeatureProvider{}
	}))
	c.customAgentRequestType = true

	// Main agent without customAgentMainAgent stays "agent".
	got, err := c.buildGenerateStreamRequest(context.Background(), &modelapiinterface.ModelRequest{
		RequestType: "agent",
		CustomMetadata: map[string]string{
			"root_cascade_id": "c1",
			"cascade_id":      "c1",
		},
	})
	if err != nil || got.RequestType != "agent" {
		t.Fatalf("main agent without customAgentMainAgent: got %q, err=%v", got.RequestType, err)
	}

	// Child agent (root_cascade_id != "" && root_cascade_id != cascade_id) rewrites to "custom_agent".
	got, err = c.buildGenerateStreamRequest(context.Background(), &modelapiinterface.ModelRequest{
		RequestType: "agent",
		CustomMetadata: map[string]string{
			"root_cascade_id": "c1",
			"cascade_id":      "c2",
		},
	})
	if err != nil || got.RequestType != "custom_agent" {
		t.Fatalf("child agent: got %q, want custom_agent, err=%v", got.RequestType, err)
	}

	// Non-agent requestType is not rewritten even for child agent.
	got, err = c.buildGenerateStreamRequest(context.Background(), &modelapiinterface.ModelRequest{
		RequestType: "chat",
		CustomMetadata: map[string]string{
			"root_cascade_id": "c1",
			"cascade_id":      "c2",
		},
	})
	if err != nil || got.RequestType != "chat" {
		t.Fatalf("non-agent child: got %q, want chat, err=%v", got.RequestType, err)
	}

	// With customAgentMainAgent enabled, main agent also rewrites to "custom_agent".
	c.customAgentMainAgent = true
	got, err = c.buildGenerateStreamRequest(context.Background(), &modelapiinterface.ModelRequest{
		RequestType: "agent",
	})
	if err != nil || got.RequestType != "custom_agent" {
		t.Fatalf("main agent with customAgentMainAgent: got %q, want custom_agent, err=%v", got.RequestType, err)
	}
}

func TestGenerate_RetryFlagWrappingAndStreamBehavior(t *testing.T) {
	_ = captureReportedErrors(t)

	for _, tc := range []struct {
		name      string
		fp        experiments.FeatureProvider
		wantRetry bool
	}{
		{"nil_fp", nil, false},
		{"neither_flag", &fakeFeatureProvider{bools: map[string]bool{}}, false},
		{"only_global_flag", &fakeFeatureProvider{bools: map[string]bool{"enable-model-capacity-exhausted-retries": true}}, false},
		{"only_model_flag", &fakeFeatureProvider{bools: map[string]bool{"retry_model_capacity_exhausted": true}}, false},
		{"both_flags", &fakeFeatureProvider{bools: map[string]bool{
			"enable-model-capacity-exhausted-retries": true,
			"retry_model_capacity_exhausted":          true,
		}}, true},
	} {
		t.Run(tc.name, func(t *testing.T) {
			upstreamErr := errors.New("capacity boom")
			backend := &fakeBackend{
				generateFn: func(ctx context.Context, req *GenerateStreamRequest) (modelapiinterface.ModelResponseStream, error) {
					if req.RetryOnModelCapacityExhausted != tc.wantRetry {
						t.Errorf("streamReq.RetryOnModelCapacityExhausted = %v, want %v", req.RetryOnModelCapacityExhausted, tc.wantRetry)
					}
					return nil, upstreamErr
				},
			}
			c := NewModelAPIClient(backend, WithFeatureProviderResolver(func(context.Context, commonpb.Model) experiments.FeatureProvider {
				return tc.fp
			}))
			_, err := c.Generate(context.Background(), &modelapiinterface.ModelRequest{RequestType: "agent"})
			if err == nil {
				t.Fatalf("expected error")
			}
			var mae *ModelAwareError
			if !errors.As(err, &mae) {
				t.Fatalf("expected *ModelAwareError, got %T", err)
			}
			if mae.Error() != "capacity boom" || !errors.Is(err, upstreamErr) {
				t.Fatalf("unexpected ModelAwareError wrapping: %v", mae)
			}
			if mae.ShouldRetryModelCapacityExhausted() != tc.wantRetry {
				t.Fatalf("ShouldRetryModelCapacityExhausted = %v, want %v", mae.ShouldRetryModelCapacityExhausted(), tc.wantRetry)
			}
		})
	}

	// Stream error wrapping via modelAwareResponseStream.Err().
	streamErr := errors.New("mid-stream fail")
	inner := &fakeStream{
		chunks: []*modelapiinterface.ModelResponseChunk{{DeltaText: "hi"}},
		err:    streamErr,
	}
	backend := &fakeBackend{
		generateFn: func(ctx context.Context, req *GenerateStreamRequest) (modelapiinterface.ModelResponseStream, error) {
			return inner, nil
		},
	}
	c := NewModelAPIClient(backend, WithFeatureProviderResolver(func(context.Context, commonpb.Model) experiments.FeatureProvider {
		return &fakeFeatureProvider{bools: map[string]bool{
			"enable-model-capacity-exhausted-retries": true,
			"retry_model_capacity_exhausted":          true,
		}}
	}))
	stream, err := c.Generate(context.Background(), &modelapiinterface.ModelRequest{RequestType: "agent"})
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if !stream.Receive() || stream.Msg().DeltaText != "hi" {
		t.Fatalf("expected first chunk")
	}
	if stream.Receive() {
		t.Fatalf("expected EOF")
	}
	var policy transports.CapacityRetryPolicy
	if !errors.As(stream.Err(), &policy) || !policy.ShouldRetryModelCapacityExhausted() {
		t.Fatalf("expected CapacityRetryPolicy=true on stream.Err(), got %v", stream.Err())
	}
	if !errors.Is(stream.Err(), streamErr) {
		t.Fatalf("expected stream.Err() to unwrap to streamErr")
	}
	if err := stream.Close(); err != nil || !inner.closed.Load() {
		t.Fatalf("Close failed or did not delegate: err=%v closed=%v", err, inner.closed.Load())
	}
}

func TestClassifyErrorAndCapabilities(t *testing.T) {
	c := NewModelAPIClient(&fakeBackend{}, WithFeatureProviderResolver(func(context.Context, commonpb.Model) experiments.FeatureProvider {
		return &experiments.NoOpFeatureProvider{}
	}))

	if caps := c.Capabilities(context.Background(), commonpb.Model_MODEL_UNSPECIFIED, nil); caps != (modelapiinterface.ModelAPICapabilities{}) {
		t.Fatalf("unexpected capabilities: %+v", caps)
	}

	// MODEL_CAPACITY_EXHAUSTED with RetryOnModelCapacityExhausted=false -> non-retryable, UserErrorNumber still extracted.
	teCap := &transports.TransportError{
		Code:       codes.ResourceExhausted,
		HTTPStatus: 429,
		ErrorInfo: &errdetails.ErrorInfo{
			Reason:   "MODEL_CAPACITY_EXHAUSTED",
			Metadata: map[string]string{"error_number": "ERR-429-CAP"},
		},
		RetryInfo: &errdetails.RetryInfo{RetryDelay: durationpb.New(3 * time.Second)},
	}
	resNoRetry := c.ClassifyError(&ModelAwareError{Err: teCap, RetryOnModelCapacityExhausted: false})
	if resNoRetry.IsRetryable {
		t.Fatalf("expected non-retryable when RetryOnModelCapacityExhausted=false, got %+v", resNoRetry)
	}
	if resNoRetry.UserErrorNumber != "ERR-429-CAP" {
		t.Fatalf("UserErrorNumber = %q, want ERR-429-CAP", resNoRetry.UserErrorNumber)
	}

	// MODEL_CAPACITY_EXHAUSTED with RetryOnModelCapacityExhausted=true -> retryable with retry delay.
	resRetry := c.ClassifyError(&ModelAwareError{Err: teCap, RetryOnModelCapacityExhausted: true})
	if !resRetry.IsRetryable || resRetry.MinimumSleepDuration != 3*time.Second || resRetry.UserErrorNumber != "ERR-429-CAP" {
		t.Fatalf("unexpected retryable capacity result: %+v", resRetry)
	}

	// gRPC status with ErrorInfo error_number.
	st, err := status.New(codes.Unavailable, "backend down").WithDetails(&errdetails.ErrorInfo{
		Reason:   "BACKEND_UNAVAILABLE",
		Metadata: map[string]string{"error_number": "GRPC-503"},
	})
	if err != nil {
		t.Fatalf("WithDetails: %v", err)
	}
	resGRPC := c.ClassifyError(st.Err())
	if !resGRPC.IsRetryable || resGRPC.UserErrorNumber != "GRPC-503" {
		t.Fatalf("unexpected gRPC classify result: %+v", resGRPC)
	}

	// Connect error with ErrorInfo error_number.
	cErr := connect.NewError(connect.CodeInvalidArgument, errors.New("bad input"))
	detail, err := connect.NewErrorDetail(&errdetails.ErrorInfo{
		Reason:   "INVALID",
		Metadata: map[string]string{"error_number": "CONN-400"},
	})
	if err != nil {
		t.Fatalf("NewErrorDetail: %v", err)
	}
	cErr.AddDetail(detail)
	resConn := c.ClassifyError(cErr)
	if resConn.IsRetryable || resConn.UserErrorNumber != "CONN-400" {
		t.Fatalf("unexpected connect classify result: %+v", resConn)
	}
}

func TestDelegationMethods(t *testing.T) {
	backend := &fakeBackend{
		imgResp:    &modelapiinterface.ImageGenerationResponse{ModelName: "img-model"},
		vidSumResp: &modelapiinterface.VideoSummarizationResponse{Summary: "vid-sum"},
		webResp:    &modelapiinterface.WebSearchResponse{Summary: "web-sum"},
		vidAnResp:  &modelapiinterface.VideoUnderstandingResponse{Text: "vid-text"},
		modelInfos: []*commonpb.ModelInfo{{ModelName: "m1"}},
		cascadeCfg: &commonpb.CascadeModelConfigData{},
		reroute:    commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
		commitEnum: commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH,
	}
	c := NewModelAPIClient(backend, WithFeatureProviderResolver(func(context.Context, commonpb.Model) experiments.FeatureProvider {
		return &experiments.NoOpFeatureProvider{}
	}))
	ctx := context.Background()

	if r, err := c.GetImageGeneration(ctx, &modelapiinterface.ImageGenerationRequest{}); err != nil || r.ModelName != "img-model" {
		t.Fatalf("GetImageGeneration: %v, %v", r, err)
	}
	if r, err := c.GetVideoSummarization(ctx, &modelapiinterface.VideoSummarizationRequest{}); err != nil || r.Summary != "vid-sum" {
		t.Fatalf("GetVideoSummarization: %v, %v", r, err)
	}
	if r, err := c.GetWebSearchResults(ctx, &modelapiinterface.WebSearchRequest{}); err != nil || r.Summary != "web-sum" {
		t.Fatalf("GetWebSearchResults: %v, %v", r, err)
	}
	if r, err := c.AnalyzeVideo(ctx, &modelapiinterface.VideoUnderstandingRequest{}); err != nil || r.Text != "vid-text" {
		t.Fatalf("AnalyzeVideo: %v, %v", r, err)
	}
	if r, err := c.GetModelInfos(ctx); err != nil || len(r) != 1 || r[0].ModelName != "m1" {
		t.Fatalf("GetModelInfos: %v, %v", r, err)
	}
	if r, err := c.GetCascadeModelConfigData(ctx); err != nil || r != backend.cascadeCfg {
		t.Fatalf("GetCascadeModelConfigData: %v, %v", r, err)
	}
	if r, err := c.GetDeprecatedModelReroute(ctx, commonpb.Model_MODEL_UNSPECIFIED); err != nil || r != backend.reroute {
		t.Fatalf("GetDeprecatedModelReroute: %v, %v", r, err)
	}
	if r, err := c.GetCommitMessageModelEnum(ctx); err != nil || r != backend.commitEnum {
		t.Fatalf("GetCommitMessageModelEnum: %v, %v", r, err)
	}
}

func TestNewLazyMendelResolver(t *testing.T) {
	backend := &fakeBackend{
		listExpResp: &v1internalpb.ListExperimentsResponse{
			Flags: []*v1internalpb.ListExperimentsResponse_Flag{
				{
					Name:  "enable-prompt-cache-keep-alive",
					Value: &v1internalpb.ListExperimentsResponse_Flag_BoolValue{BoolValue: true},
				},
			},
		},
	}

	resolver, stop := newLazyMendelResolver(backend)
	defer stop()

	// Lazy: no RPCs until first resolution.
	if backend.listExpCalls.Load() != 0 || backend.fetchModelsCalls.Load() != 0 {
		t.Fatalf("expected lazy start with 0 calls before resolution")
	}

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	fp := resolver(ctx, commonpb.Model_MODEL_UNSPECIFIED)
	if !fp.IsEnabled("enable-prompt-cache-keep-alive") {
		t.Fatalf("expected Mendel flag to be enabled after lazy start")
	}
	if backend.listExpCalls.Load() != 1 {
		t.Fatalf("expected 1 ListExperiments call, got %d", backend.listExpCalls.Load())
	}

	// Second call reuses the already-started cache without starting another poll loop.
	fp2 := resolver(ctx, commonpb.Model_MODEL_UNSPECIFIED)
	if !fp2.IsEnabled("enable-prompt-cache-keep-alive") {
		t.Fatalf("expected Mendel flag on second resolution")
	}
}

type fakeTimer struct {
	delay   time.Duration
	fn      func()
	stopped atomic.Bool
}

func TestKeepAliveLifecycleAndPings(t *testing.T) {
	t0 := time.Date(2026, 11, 28, 12, 0, 0, 0, time.UTC)
	now := t0
	var timers []*fakeTimer
	var sentReqs []*GenerateStreamRequest
	var pingStreams []*fakeStream

	ka := &keepAlives{
		now: func() time.Time { return now },
		afterFunc: func(d time.Duration, fn func()) func() bool {
			tm := &fakeTimer{delay: d, fn: fn}
			timers = append(timers, tm)
			return func() bool {
				return !tm.stopped.Swap(true)
			}
		},
		send: func(ctx context.Context, req *GenerateStreamRequest) (modelapiinterface.ModelResponseStream, error) {
			sentReqs = append(sentReqs, req)
			st := pingStreams[0]
			pingStreams = pingStreams[1:]
			return st, nil
		},
		byTrajectory: make(map[string]*keepAlive),
	}

	origCC := &commonpb.CompletionConfiguration{MaxTokens: 4096}
	origMsg := &chatpb.ChatMessagePrompt{
		Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER,
		Prompt: "long user prompt",
	}
	req := &modelapiinterface.ModelRequest{
		RequestType: "agent",
		RequestID:   "req-base",
		TrajectoryReference: &cortexpb.CortexTrajectoryReference{
			TrajectoryId:   "traj-1",
			TrajectoryType: cortexpb.CortexTrajectoryType_CORTEX_TRAJECTORY_TYPE_CASCADE,
		},
	}
	streamReq := &GenerateStreamRequest{
		Messages:         []*chatpb.ChatMessagePrompt{origMsg},
		CompletionConfig: origCC,
		CustomMetadata:   map[string]string{"request_id": "req-base"},
	}

	onPromptRead, onDone := ka.beforeRequest(context.Background(), req, streamReq, 2)
	if onPromptRead == nil || onDone == nil {
		t.Fatalf("expected non-nil keep-alive callbacks")
	}
	// Original CompletionConfig and ChatMessagePrompt must remain untouched.
	if origCC.MaxTokens != 4096 || origMsg.Prompt != "long user prompt" {
		t.Fatalf("original request was mutated: maxTokens=%d prompt=%q", origCC.MaxTokens, origMsg.Prompt)
	}

	// Advance 5s before prompt is read; onPromptRead refreshes refreshedAt and schedules for 4m30s.
	now = t0.Add(5 * time.Second)
	onPromptRead()
	onPromptRead() // idempotent
	if len(timers) != 1 || timers[0].delay != keepAlivePingInterval {
		t.Fatalf("expected 1 timer with delay %v, got %d timers", keepAlivePingInterval, len(timers))
	}
	// onDone(true) after started is a no-op.
	onDone(true)
	if len(timers) != 1 {
		t.Fatalf("expected no extra timer after onDone(true)")
	}

	// Fire ping #1 at t0 + 5s + 4m30s with >50% cache hit -> schedules ping #2.
	now = t0.Add(5*time.Second + keepAlivePingInterval)
	ping1Stream := &fakeStream{
		chunks: []*modelapiinterface.ModelResponseChunk{
			{Usage: &commonpb.ModelUsageStats{CacheReadTokens: 1000, InputTokens: 50, CacheWriteTokens: 10}},
			{DeltaText: "should not be read"},
		},
	}
	pingStreams = []*fakeStream{ping1Stream}
	timers[0].fn()

	if len(sentReqs) != 1 {
		t.Fatalf("expected 1 ping sent, got %d", len(sentReqs))
	}
	if sentReqs[0].CompletionConfig.MaxTokens != 1 {
		t.Fatalf("ping MaxTokens = %d, want 1", sentReqs[0].CompletionConfig.MaxTokens)
	}
	if sentReqs[0].Messages[0].Prompt != "." {
		t.Fatalf("ping prompt = %q, want '.'", sentReqs[0].Messages[0].Prompt)
	}
	if sentReqs[0].CustomMetadata["prompt_cache_keep_alive"] != "true" {
		t.Fatalf("missing prompt_cache_keep_alive metadata")
	}
	if sentReqs[0].CustomMetadata["request_id"] != "req-base-keepalive-1" {
		t.Fatalf("ping request_id = %q, want req-base-keepalive-1", sentReqs[0].CustomMetadata["request_id"])
	}
	if !ping1Stream.closed.Load() || ping1Stream.idx != 1 {
		t.Fatalf("expected sendPing to stop and close on first usage chunk, closed=%v idx=%d", ping1Stream.closed.Load(), ping1Stream.idx)
	}
	if len(timers) != 2 {
		t.Fatalf("expected ping #2 scheduled, got %d timers", len(timers))
	}

	// Fire ping #2 -> consumes last ping (pingsLeft becomes 0), no 3rd timer scheduled.
	now = now.Add(keepAlivePingInterval)
	pingStreams = []*fakeStream{{
		chunks: []*modelapiinterface.ModelResponseChunk{
			{Usage: &commonpb.ModelUsageStats{CacheReadTokens: 1000, InputTokens: 10}},
		},
	}}
	timers[1].fn()
	if len(sentReqs) != 2 || sentReqs[1].CustomMetadata["request_id"] != "req-base-keepalive-2" {
		t.Fatalf("unexpected ping #2 request: %+v", sentReqs)
	}
	if len(timers) != 2 {
		t.Fatalf("expected no ping #3 after maxPings exhausted")
	}
	if _, exists := ka.byTrajectory["traj-1"]; exists {
		t.Fatalf("expected trajectory entry deleted after maxPings exhausted")
	}
}

func TestKeepAlive_EdgeCasesAndFilters(t *testing.T) {
	if keepAlivePings(nil) != 0 {
		t.Fatalf("expected 0 for nil fp")
	}
	if keepAlivePings(&fakeFeatureProvider{ints: map[string]int64{"prompt_cache_keep_alive_max_pings": 3}}) != 0 {
		t.Fatalf("expected 0 when flag disabled")
	}
	if n := keepAlivePings(&fakeFeatureProvider{
		bools: map[string]bool{"enable-prompt-cache-keep-alive": true},
		ints:  map[string]int64{"prompt_cache_keep_alive_max_pings": 3},
	}); n != 3 {
		t.Fatalf("keepAlivePings = %d, want 3", n)
	}

	t0 := time.Date(2026, 11, 28, 12, 0, 0, 0, time.UTC)
	now := t0
	var timers []*fakeTimer
	var pingCount int
	ka := &keepAlives{
		now: func() time.Time { return now },
		afterFunc: func(d time.Duration, fn func()) func() bool {
			tm := &fakeTimer{delay: d, fn: fn}
			timers = append(timers, tm)
			return func() bool { return !tm.stopped.Swap(true) }
		},
		send: func(ctx context.Context, req *GenerateStreamRequest) (modelapiinterface.ModelResponseStream, error) {
			pingCount++
			return &fakeStream{
				chunks: []*modelapiinterface.ModelResponseChunk{
					{Usage: &commonpb.ModelUsageStats{CacheReadTokens: 100, InputTokens: 100}}, // <= 50% hit -> stops!
				},
			}, nil
		},
		byTrajectory: make(map[string]*keepAlive),
	}

	// Non-worker subagent excluded without touching trajectory.
	p1, d1 := ka.beforeRequest(context.Background(), &modelapiinterface.ModelRequest{
		RequestType:    "agent",
		CustomMetadata: map[string]string{"parent_cascade_id": "p1", "subagent_type": "browser"},
		TrajectoryReference: &cortexpb.CortexTrajectoryReference{
			TrajectoryId: "t1",
		},
	}, &GenerateStreamRequest{}, 3)
	if p1 != nil || d1 != nil {
		t.Fatalf("non-worker subagent should not schedule keep-alive")
	}

	// Worker subagent IS eligible.
	p1, d1 = ka.beforeRequest(context.Background(), &modelapiinterface.ModelRequest{
		RequestType:    "agent",
		CustomMetadata: map[string]string{"parent_cascade_id": "p1", "subagent_type": "worker"},
		TrajectoryReference: &cortexpb.CortexTrajectoryReference{
			TrajectoryId: "t-worker",
		},
	}, &GenerateStreamRequest{}, 3)
	if p1 == nil || d1 == nil {
		t.Fatalf("worker subagent should schedule keep-alive")
	}
	// If stream finishes ok without promptRead, onDone(true) still schedules.
	d1(true)
	if len(timers) != 1 {
		t.Fatalf("expected timer scheduled on onDone(true)")
	}
	// Checkpoint request stops the pending timer for that trajectory!
	pc, dc := ka.beforeRequest(context.Background(), &modelapiinterface.ModelRequest{
		RequestType: "checkpoint",
		TrajectoryReference: &cortexpb.CortexTrajectoryReference{
			TrajectoryId: "t-worker",
		},
	}, &GenerateStreamRequest{}, 3)
	if pc != nil || dc != nil || !timers[0].stopped.Load() {
		t.Fatalf("checkpoint should stop existing timer and return nil callbacks")
	}

	// Wall-clock staleness (> 4m45s) abandons ping without calling send.
	timers = nil
	p2, _ := ka.beforeRequest(context.Background(), &modelapiinterface.ModelRequest{
		RequestType:         "custom_agent",
		TrajectoryReference: &cortexpb.CortexTrajectoryReference{TrajectoryId: "t-stale"},
	}, &GenerateStreamRequest{}, 2)
	p2()
	now = t0.Add(keepAliveMaxAge + time.Second)
	timers[0].fn()
	if pingCount != 0 {
		t.Fatalf("expected stale ping (>4m45s) to be skipped, got %d pings", pingCount)
	}
	if _, ok := ka.byTrajectory["t-stale"]; ok {
		t.Fatalf("expected stale trajectory deleted")
	}

	// Cache miss (cacheRead <= input + cacheWrite) deletes entry and stops rescheduling.
	timers = nil
	now = t0
	p3, _ := ka.beforeRequest(context.Background(), &modelapiinterface.ModelRequest{
		RequestType:         "agent",
		TrajectoryReference: &cortexpb.CortexTrajectoryReference{TrajectoryId: "t-miss"},
	}, &GenerateStreamRequest{}, 5)
	p3()
	now = t0.Add(keepAlivePingInterval)
	timers[0].fn()
	if pingCount != 1 || len(timers) != 1 {
		t.Fatalf("expected 1 ping and no reschedule on cache miss, pingCount=%d timers=%d", pingCount, len(timers))
	}
	if _, ok := ka.byTrajectory["t-miss"]; ok {
		t.Fatalf("expected trajectory deleted on cache miss")
	}

	// Non-cascade trajectory type excluded.
	p4, d4 := ka.beforeRequest(context.Background(), &modelapiinterface.ModelRequest{
		RequestType: "agent",
		TrajectoryReference: &cortexpb.CortexTrajectoryReference{
			TrajectoryId:   "t-super",
			TrajectoryType: cortexpb.CortexTrajectoryType_CORTEX_TRAJECTORY_TYPE_SUPERCOMPLETE,
		},
	}, &GenerateStreamRequest{}, 3)
	if p4 != nil || d4 != nil {
		t.Fatalf("expected non-cascade trajectory type to be ignored")
	}

	// sendPing with no usage report returns exact error.
	_, err := sendPing(context.Background(), func(context.Context, *GenerateStreamRequest) (modelapiinterface.ModelResponseStream, error) {
		return &fakeStream{chunks: []*modelapiinterface.ModelResponseChunk{{DeltaText: "no usage"}}}, nil
	}, &GenerateStreamRequest{})
	if err == nil || err.Error() != "response has no usage report" {
		t.Fatalf("expected 'response has no usage report', got %v", err)
	}
}

func TestTrimLastBlock(t *testing.T) {
	t.Run("user_text", func(t *testing.T) {
		m1 := &chatpb.ChatMessagePrompt{Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER, Prompt: "hello world"}
		req := &GenerateStreamRequest{Messages: []*chatpb.ChatMessagePrompt{m1}}
		trimLastBlock(req)
		if req.Messages[0].Prompt != "." {
			t.Fatalf("got %q, want '.'", req.Messages[0].Prompt)
		}
		if m1.Prompt != "hello world" {
			t.Fatalf("original message mutated")
		}
	})

	t.Run("skips_empty_trailing_user_to_trim_context", func(t *testing.T) {
		m0 := &chatpb.ChatMessagePrompt{Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_CONTEXT, Prompt: "ctx"}
		m1 := &chatpb.ChatMessagePrompt{Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER}
		req := &GenerateStreamRequest{Messages: []*chatpb.ChatMessagePrompt{m0, m1}}
		trimLastBlock(req)
		if req.Messages[0].Prompt != "." || len(req.Messages) != 2 {
			t.Fatalf("unexpected messages: %+v", req.Messages)
		}
	})

	t.Run("single_media_empty_prompt", func(t *testing.T) {
		m0 := &chatpb.ChatMessagePrompt{
			Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER,
			Media:  []*commonpb.Media{{MimeType: "image/png"}},
		}
		req := &GenerateStreamRequest{Messages: []*chatpb.ChatMessagePrompt{m0}}
		trimLastBlock(req)
		if len(req.Messages) != 1 || len(req.Messages[0].Media) != 0 || req.Messages[0].Prompt != "." {
			t.Fatalf("unexpected trimmed message: len=%d media=%d prompt=%q", len(req.Messages), len(req.Messages[0].Media), req.Messages[0].Prompt)
		}
	})

	t.Run("multiple_media_appends_dot_and_truncates_tail", func(t *testing.T) {
		m0 := &chatpb.ChatMessagePrompt{
			Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER,
			Prompt: "look",
			Media:  []*commonpb.Media{{MimeType: "image/png"}, {MimeType: "image/jpeg"}},
		}
		m1 := &chatpb.ChatMessagePrompt{Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER}
		req := &GenerateStreamRequest{Messages: []*chatpb.ChatMessagePrompt{m0, m1}}
		trimLastBlock(req)
		if len(req.Messages) != 2 {
			t.Fatalf("len=%d, want 2", len(req.Messages))
		}
		if len(req.Messages[0].Media) != 1 || req.Messages[0].Prompt != "look" {
			t.Fatalf("m0 not trimmed properly: media=%d prompt=%q", len(req.Messages[0].Media), req.Messages[0].Prompt)
		}
		if req.Messages[1].Source != commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER || req.Messages[1].Prompt != "." {
			t.Fatalf("m1 = %+v, want USER '.'", req.Messages[1])
		}
	})

	t.Run("tool_clears_prompt_and_media", func(t *testing.T) {
		m0 := &chatpb.ChatMessagePrompt{
			Source:     commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_TOOL,
			ToolCallId: "tc-1",
			Prompt:     "huge tool output",
			Media:      []*commonpb.Media{{MimeType: "image/png"}},
		}
		req := &GenerateStreamRequest{Messages: []*chatpb.ChatMessagePrompt{m0}}
		trimLastBlock(req)
		if req.Messages[0].Prompt != "" || req.Messages[0].Media != nil || req.Messages[0].ToolCallId != "tc-1" {
			t.Fatalf("unexpected tool trim: %+v", req.Messages[0])
		}
	})

	t.Run("stops_at_system_message", func(t *testing.T) {
		m0 := &chatpb.ChatMessagePrompt{Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER, Prompt: "keep"}
		m1 := &chatpb.ChatMessagePrompt{Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_SYSTEM, Prompt: "sys"}
		req := &GenerateStreamRequest{Messages: []*chatpb.ChatMessagePrompt{m0, m1}}
		trimLastBlock(req)
		if req.Messages[0].Prompt != "keep" || req.Messages[1].Prompt != "sys" {
			t.Fatalf("expected stop at system message, got %q / %q", req.Messages[0].Prompt, req.Messages[1].Prompt)
		}
	})
}

func TestKeepAlive_InFlightCancelCloseAndDefaultResolver(t *testing.T) {
	// Verify real newKeepAlives.func1 stops a scheduled timer cleanly.
	realKA := newKeepAlives(nil)
	stopFn := realKA.afterFunc(time.Hour, func() {})
	if !stopFn() {
		t.Fatalf("expected timer Stop() to return true")
	}

	// Verify a new request cancels an in-flight ping context.
	t0 := time.Date(2026, 11, 28, 12, 0, 0, 0, time.UTC)
	now := t0
	pingStarted := make(chan struct{})
	pingCanceled := make(chan struct{})
	var timers []*fakeTimer
	ka := &keepAlives{
		now: func() time.Time { return now },
		afterFunc: func(d time.Duration, fn func()) func() bool {
			tm := &fakeTimer{delay: d, fn: fn}
			timers = append(timers, tm)
			return func() bool { return !tm.stopped.Swap(true) }
		},
		send: func(ctx context.Context, req *GenerateStreamRequest) (modelapiinterface.ModelResponseStream, error) {
			close(pingStarted)
			<-ctx.Done()
			close(pingCanceled)
			return nil, ctx.Err()
		},
		byTrajectory: make(map[string]*keepAlive),
	}

	req := &modelapiinterface.ModelRequest{
		RequestType:         "agent",
		TrajectoryReference: &cortexpb.CortexTrajectoryReference{TrajectoryId: "traj-cancel"},
	}
	onPromptRead, _ := ka.beforeRequest(context.Background(), req, &GenerateStreamRequest{}, 2)
	onPromptRead()
	now = t0.Add(keepAlivePingInterval)

	var wg sync.WaitGroup
	wg.Add(1)
	go func() {
		defer wg.Done()
		timers[0].fn()
	}()
	<-pingStarted

	// Subsequent request on same trajectory cancels the in-flight ping.
	_, onDone2 := ka.beforeRequest(context.Background(), req, &GenerateStreamRequest{}, 2)
	<-pingCanceled
	wg.Wait()

	// Closing a stream before EOF triggers onDone(false) and deletes the entry.
	inner := &fakeStream{chunks: []*modelapiinterface.ModelResponseChunk{{DeltaText: "partial"}}}
	wrapped := &modelAwareResponseStream{
		stream: inner,
		onDone: onDone2,
	}
	if err := wrapped.Close(); err != nil {
		t.Fatalf("Close: %v", err)
	}
	if _, exists := ka.byTrajectory["traj-cancel"]; exists {
		t.Fatalf("expected trajectory removed after early Close()")
	}

	// Colon metadata validation error is returned directly (not wrapped in ModelAwareError).
	backend := &fakeBackend{}
	c := NewModelAPIClient(backend) // exercises newDefaultFeatureProviderResolver
	_, err := c.Generate(context.Background(), &modelapiinterface.ModelRequest{
		RequestType:    "agent",
		CustomMetadata: map[string]string{"bad:k": "v"},
	})
	if err == nil {
		t.Fatalf("expected metadata validation error")
	}
	var mae *ModelAwareError
	if errors.As(err, &mae) {
		t.Fatalf("buildGenerateStreamRequest error should not be wrapped in ModelAwareError")
	}
}

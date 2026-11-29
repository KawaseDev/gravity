package modelapiinterface

import (
	"context"
	"errors"
	"math"
	"testing"
	"time"
	"unsafe"

	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
)

func TestStructLayoutsMatchRTTI(t *testing.T) {
	checkSize := func(name string, got, want uintptr) {
		t.Helper()
		if got != want {
			t.Errorf("%s size = %d, want %d", name, got, want)
		}
	}
	checkOffset := func(name string, got, want uintptr) {
		t.Helper()
		if got != want {
			t.Errorf("%s offset = %d, want %d", name, got, want)
		}
	}

	var igr ImageGenerationRequest
	checkSize("ImageGenerationRequest", unsafe.Sizeof(igr), 88)
	checkOffset("ImageGenerationRequest.Prompt", unsafe.Offsetof(igr.Prompt), 0)
	checkOffset("ImageGenerationRequest.Model", unsafe.Offsetof(igr.Model), 16)
	checkOffset("ImageGenerationRequest.InputMedia", unsafe.Offsetof(igr.InputMedia), 24)
	checkOffset("ImageGenerationRequest.TrajectoryID", unsafe.Offsetof(igr.TrajectoryID), 48)
	checkOffset("ImageGenerationRequest.StepIndex", unsafe.Offsetof(igr.StepIndex), 64)
	checkOffset("ImageGenerationRequest.AspectRatio", unsafe.Offsetof(igr.AspectRatio), 72)

	var igresp ImageGenerationResponse
	checkSize("ImageGenerationResponse", unsafe.Sizeof(igresp), 24)
	checkOffset("ImageGenerationResponse.GeneratedMedia", unsafe.Offsetof(igresp.GeneratedMedia), 0)
	checkOffset("ImageGenerationResponse.ModelName", unsafe.Offsetof(igresp.ModelName), 8)

	var vsr VideoSummarizationRequest
	checkSize("VideoSummarizationRequest", unsafe.Sizeof(vsr), 48)
	checkOffset("VideoSummarizationRequest.VideoBytes", unsafe.Offsetof(vsr.VideoBytes), 0)
	checkOffset("VideoSummarizationRequest.MIMEType", unsafe.Offsetof(vsr.MIMEType), 24)
	checkOffset("VideoSummarizationRequest.ChatModel", unsafe.Offsetof(vsr.ChatModel), 40)

	var vsresp VideoSummarizationResponse
	checkSize("VideoSummarizationResponse", unsafe.Sizeof(vsresp), 16)
	checkOffset("VideoSummarizationResponse.Summary", unsafe.Offsetof(vsresp.Summary), 0)

	var vur VideoUnderstandingRequest
	checkSize("VideoUnderstandingRequest", unsafe.Sizeof(vur), 96)
	checkOffset("VideoUnderstandingRequest.VideoURI", unsafe.Offsetof(vur.VideoURI), 0)
	checkOffset("VideoUnderstandingRequest.MIMEType", unsafe.Offsetof(vur.MIMEType), 16)
	checkOffset("VideoUnderstandingRequest.SystemPrompt", unsafe.Offsetof(vur.SystemPrompt), 32)
	checkOffset("VideoUnderstandingRequest.Prompt", unsafe.Offsetof(vur.Prompt), 48)
	checkOffset("VideoUnderstandingRequest.StartOffset", unsafe.Offsetof(vur.StartOffset), 64)
	checkOffset("VideoUnderstandingRequest.EndOffset", unsafe.Offsetof(vur.EndOffset), 72)
	checkOffset("VideoUnderstandingRequest.FPS", unsafe.Offsetof(vur.FPS), 80)
	checkOffset("VideoUnderstandingRequest.Agentic", unsafe.Offsetof(vur.Agentic), 88)
	checkOffset("VideoUnderstandingRequest.HighResolution", unsafe.Offsetof(vur.HighResolution), 89)
	checkOffset("VideoUnderstandingRequest.PreferredModel", unsafe.Offsetof(vur.PreferredModel), 92)

	var vuresp VideoUnderstandingResponse
	checkSize("VideoUnderstandingResponse", unsafe.Sizeof(vuresp), 32)
	checkOffset("VideoUnderstandingResponse.Text", unsafe.Offsetof(vuresp.Text), 0)
	checkOffset("VideoUnderstandingResponse.ModelUsed", unsafe.Offsetof(vuresp.ModelUsed), 16)

	var wfr WebFetchRequest
	checkSize("WebFetchRequest", unsafe.Sizeof(wfr), 24)
	checkOffset("WebFetchRequest.URL", unsafe.Offsetof(wfr.URL), 0)
	checkOffset("WebFetchRequest.LiveFetch", unsafe.Offsetof(wfr.LiveFetch), 16)

	var wfresp WebFetchResponse
	checkSize("WebFetchResponse", unsafe.Sizeof(wfresp), 16)
	checkOffset("WebFetchResponse.Content", unsafe.Offsetof(wfresp.Content), 0)

	var wsr WebSearchRequest
	checkSize("WebSearchRequest", unsafe.Sizeof(wsr), 48)
	checkOffset("WebSearchRequest.Query", unsafe.Offsetof(wsr.Query), 0)
	checkOffset("WebSearchRequest.Model", unsafe.Offsetof(wsr.Model), 16)
	checkOffset("WebSearchRequest.CustomModelInfoOverride", unsafe.Offsetof(wsr.CustomModelInfoOverride), 24)
	checkOffset("WebSearchRequest.Domain", unsafe.Offsetof(wsr.Domain), 32)

	var wsresp WebSearchResponse
	checkSize("WebSearchResponse", unsafe.Sizeof(wsresp), 40)
	checkOffset("WebSearchResponse.Results", unsafe.Offsetof(wsresp.Results), 0)
	checkOffset("WebSearchResponse.Summary", unsafe.Offsetof(wsresp.Summary), 24)

	var cap0 ModelAPICapabilities
	checkSize("ModelAPICapabilities", unsafe.Sizeof(cap0), 0)

	var cer ClassifyErrorResult
	checkSize("ClassifyErrorResult", unsafe.Sizeof(cer), 48)
	checkOffset("ClassifyErrorResult.IsRetryable", unsafe.Offsetof(cer.IsRetryable), 0)
	checkOffset("ClassifyErrorResult.ModelGuidanceMessage", unsafe.Offsetof(cer.ModelGuidanceMessage), 8)
	checkOffset("ClassifyErrorResult.MinimumSleepDuration", unsafe.Offsetof(cer.MinimumSleepDuration), 24)
	checkOffset("ClassifyErrorResult.UserErrorNumber", unsafe.Offsetof(cer.UserErrorNumber), 32)

	var mr ModelRequest
	checkSize("ModelRequest", unsafe.Sizeof(mr), 160)
	checkOffset("ModelRequest.ConversationID", unsafe.Offsetof(mr.ConversationID), 0)
	checkOffset("ModelRequest.SystemPrompt", unsafe.Offsetof(mr.SystemPrompt), 16)
	checkOffset("ModelRequest.Tools", unsafe.Offsetof(mr.Tools), 32)
	checkOffset("ModelRequest.ToolChoice", unsafe.Offsetof(mr.ToolChoice), 56)
	checkOffset("ModelRequest.Messages", unsafe.Offsetof(mr.Messages), 64)
	checkOffset("ModelRequest.Model", unsafe.Offsetof(mr.Model), 88)
	checkOffset("ModelRequest.CustomModelInfoOverride", unsafe.Offsetof(mr.CustomModelInfoOverride), 96)
	checkOffset("ModelRequest.CompletionConfig", unsafe.Offsetof(mr.CompletionConfig), 104)
	checkOffset("ModelRequest.TrajectoryReference", unsafe.Offsetof(mr.TrajectoryReference), 112)
	checkOffset("ModelRequest.RequestType", unsafe.Offsetof(mr.RequestType), 120)
	checkOffset("ModelRequest.CustomMetadata", unsafe.Offsetof(mr.CustomMetadata), 136)
	checkOffset("ModelRequest.RequestID", unsafe.Offsetof(mr.RequestID), 144)

	var mrc ModelResponseChunk
	checkSize("ModelResponseChunk", unsafe.Sizeof(mrc), 360)
	checkOffset("ModelResponseChunk.DeltaText", unsafe.Offsetof(mrc.DeltaText), 32)
	checkOffset("ModelResponseChunk.DeltaSignature", unsafe.Offsetof(mrc.DeltaSignature), 96)
	checkOffset("ModelResponseChunk.DeltaToolCalls", unsafe.Offsetof(mrc.DeltaToolCalls), 120)
	checkOffset("ModelResponseChunk.DeltaTokens", unsafe.Offsetof(mrc.DeltaTokens), 144)
	checkOffset("ModelResponseChunk.ThinkingRedacted", unsafe.Offsetof(mrc.ThinkingRedacted), 148)
	checkOffset("ModelResponseChunk.StopReason", unsafe.Offsetof(mrc.StopReason), 152)
	checkOffset("ModelResponseChunk.Usage", unsafe.Offsetof(mrc.Usage), 160)
	checkOffset("ModelResponseChunk.Latency", unsafe.Offsetof(mrc.Latency), 168)
	checkOffset("ModelResponseChunk.ConsumedCredits", unsafe.Offsetof(mrc.ConsumedCredits), 240)
	checkOffset("ModelResponseChunk.DeltaPassbackContext", unsafe.Offsetof(mrc.DeltaPassbackContext), 280)
	checkOffset("ModelResponseChunk.DeltaSideChannels", unsafe.Offsetof(mrc.DeltaSideChannels), 304)
	checkOffset("ModelResponseChunk.DeltaCustomExtensions", unsafe.Offsetof(mrc.DeltaCustomExtensions), 328)
	checkOffset("ModelResponseChunk.Events", unsafe.Offsetof(mrc.Events), 336)
}

type baseClient struct{}

func (*baseClient) Capabilities(context.Context, commonpb.Model, *commonpb.ModelInfo) ModelAPICapabilities {
	return ModelAPICapabilities{}
}
func (*baseClient) ClassifyError(error) ClassifyErrorResult { return ClassifyErrorResult{} }
func (*baseClient) Generate(context.Context, *ModelRequest) (ModelResponseStream, error) {
	return nil, nil
}

type nonComparableWrapper struct {
	tags  []string // makes struct non-comparable
	inner ModelAPI
}

func (nonComparableWrapper) Capabilities(context.Context, commonpb.Model, *commonpb.ModelInfo) ModelAPICapabilities {
	return ModelAPICapabilities{}
}
func (nonComparableWrapper) ClassifyError(error) ClassifyErrorResult { return ClassifyErrorResult{} }
func (nonComparableWrapper) Generate(context.Context, *ModelRequest) (ModelResponseStream, error) {
	return nil, nil
}
func (w nonComparableWrapper) Unwrap() ModelAPI { return w.inner }

type wrapClient struct {
	baseClient
	inner ModelAPI
}

func (w *wrapClient) Unwrap() ModelAPI { return w.inner }

type fullCapClient struct {
	baseClient
}

func (*fullCapClient) GetModelInfos(context.Context) ([]*commonpb.ModelInfo, error) {
	return []*commonpb.ModelInfo{{}}, nil
}
func (*fullCapClient) GetCascadeModelConfigData(context.Context) (*commonpb.CascadeModelConfigData, error) {
	return &commonpb.CascadeModelConfigData{}, nil
}
func (*fullCapClient) GetDeprecatedModelReroute(_ context.Context, m commonpb.Model) (commonpb.Model, error) {
	return m + 1, nil
}
func (*fullCapClient) GetCommitMessageModelEnum(context.Context) (commonpb.Model, error) {
	return commonpb.Model(42), nil
}
func (*fullCapClient) GetVideoSummarization(context.Context, *VideoSummarizationRequest) (*VideoSummarizationResponse, error) {
	return &VideoSummarizationResponse{Summary: "ok"}, nil
}
func (*fullCapClient) GetImageGeneration(context.Context, *ImageGenerationRequest) (*ImageGenerationResponse, error) {
	return &ImageGenerationResponse{ModelName: "img"}, nil
}
func (*fullCapClient) AnalyzeVideo(context.Context, *VideoUnderstandingRequest) (*VideoUnderstandingResponse, error) {
	return &VideoUnderstandingResponse{Text: "vid"}, nil
}
func (*fullCapClient) GetWebSearchResults(context.Context, *WebSearchRequest) (*WebSearchResponse, error) {
	return &WebSearchResponse{Summary: "web"}, nil
}

func TestIsNilClientAndUnwrapAs(t *testing.T) {
	if !isNilClient(nil) {
		t.Fatal("nil interface should be nil")
	}
	var typedNil *baseClient
	if !isNilClient(typedNil) {
		t.Fatal("typed nil pointer should be nil")
	}
	if isNilClient(&baseClient{}) {
		t.Fatal("non-nil pointer should not be nil")
	}
	if isNilClient(nonComparableWrapper{}) {
		t.Fatal("non-nil struct value should not be nil")
	}

	// Cycle detection
	a := &wrapClient{}
	b := &wrapClient{inner: a}
	a.inner = b
	if _, ok := unwrapAs[ModelInfosClient](a); ok {
		t.Fatal("cycle should terminate with ok=false")
	}

	// Non-comparable wrapper unwrapping to fullCapClient
	leaf := &fullCapClient{}
	nc := nonComparableWrapper{tags: []string{"x"}, inner: &wrapClient{inner: leaf}}
	ctx := context.Background()

	if infos, err := GetModelInfos(ctx, nc); err != nil || len(infos) != 1 {
		t.Fatalf("GetModelInfos = %v, %v", infos, err)
	}
	if cfg, err := GetCascadeModelConfigData(ctx, nc); err != nil || cfg == nil {
		t.Fatalf("GetCascadeModelConfigData = %v, %v", cfg, err)
	}
	if m, err := GetDeprecatedModelReroute(ctx, nc, commonpb.Model(5)); err != nil || m != commonpb.Model(6) {
		t.Fatalf("GetDeprecatedModelReroute = %v, %v", m, err)
	}
	if m, err := GetCommitMessageModelEnum(ctx, nc); err != nil || m != commonpb.Model(42) {
		t.Fatalf("GetCommitMessageModelEnum = %v, %v", m, err)
	}
	if resp, err := GetVideoSummarization(ctx, nc, &VideoSummarizationRequest{}); err != nil || resp.Summary != "ok" {
		t.Fatalf("GetVideoSummarization = %v, %v", resp, err)
	}
	if AsImageGenerationClient(nc) == nil || AsVideoUnderstandingClient(nc) == nil || AsWebSearchClient(nc) == nil {
		t.Fatal("As*Client helpers failed to unwrap")
	}

	// Unimplemented fallback behavior
	plain := &baseClient{}
	if _, err := GetModelInfos(ctx, plain); err == nil || err.Error() != "modelapiinterface: client does not implement ModelInfosClient" {
		t.Fatalf("unexpected GetModelInfos err: %v", err)
	}
	if _, err := GetCascadeModelConfigData(ctx, plain); err == nil || err.Error() != "modelapiinterface: client does not implement CascadeModelConfigClient" {
		t.Fatalf("unexpected GetCascadeModelConfigData err: %v", err)
	}
	if m, err := GetDeprecatedModelReroute(ctx, plain, commonpb.Model(7)); err != nil || m != commonpb.Model(7) {
		t.Fatalf("unimplemented GetDeprecatedModelReroute = %v, %v", m, err)
	}
	if m, err := GetCommitMessageModelEnum(ctx, plain); err != nil || m != commonpb.Model_MODEL_UNSPECIFIED {
		t.Fatalf("unimplemented GetCommitMessageModelEnum = %v, %v", m, err)
	}
	if _, err := GetVideoSummarization(ctx, plain, &VideoSummarizationRequest{}); err == nil || err.Error() != "modelapiinterface: client does not implement VideoSummarizationClient" {
		t.Fatalf("unexpected GetVideoSummarization err: %v", err)
	}
	if AsImageGenerationClient(plain) != nil || AsVideoUnderstandingClient(plain) != nil || AsWebSearchClient(plain) != nil {
		t.Fatal("As*Client helpers should return nil for unimplemented client")
	}
}

type fakeStream struct {
	chunks      []*ModelResponseChunk
	idx         int
	err         error
	closed      bool
	ctx         context.Context
	sawCanceled bool
}

func (s *fakeStream) Receive() bool {
	if s.ctx != nil && s.ctx.Err() != nil {
		s.sawCanceled = true
	}
	if s.idx >= len(s.chunks) {
		return false
	}
	s.idx++
	return true
}

func (s *fakeStream) Msg() *ModelResponseChunk {
	return s.chunks[s.idx-1]
}

func (s *fakeStream) Err() error { return s.err }
func (s *fakeStream) Close() error {
	s.closed = true
	return nil
}

type streamClient struct {
	baseClient
	stream *fakeStream
	err    error
}

func (c *streamClient) Generate(ctx context.Context, _ *ModelRequest) (ModelResponseStream, error) {
	if c.err != nil {
		return nil, c.err
	}
	c.stream.ctx = ctx
	return c.stream, nil
}

func TestGenerateNonStreaming(t *testing.T) {
	ctx := context.Background()

	// Normal concat skipping nil chunks
	st := &fakeStream{chunks: []*ModelResponseChunk{{DeltaText: "hello "}, nil, {DeltaText: "world"}}}
	got, err := GenerateNonStreaming(ctx, &streamClient{stream: st}, &ModelRequest{}, 0)
	if err != nil || got != "hello world" || !st.closed {
		t.Fatalf("normal = %q, %v, closed=%v", got, err, st.closed)
	}

	// Early stop: cancels context, drains stream, ignores stream.Err(), returns full accumulated builder string
	st2 := &fakeStream{
		chunks: []*ModelResponseChunk{{DeltaText: "abc"}, {DeltaText: "defg"}, {DeltaText: "ignored"}},
		err:    context.Canceled,
	}
	got, err = GenerateNonStreaming(ctx, &streamClient{stream: st2}, &ModelRequest{}, 5)
	if err != nil || got != "abcdefg" || !st2.closed || !st2.sawCanceled || st2.idx != len(st2.chunks) {
		t.Fatalf("early stop = %q, %v, closed=%v, canceled=%v, idx=%d", got, err, st2.closed, st2.sawCanceled, st2.idx)
	}

	// Stream error when not stopped early
	boom := errors.New("stream boom")
	st3 := &fakeStream{chunks: []*ModelResponseChunk{{DeltaText: "hi"}}, err: boom}
	got, err = GenerateNonStreaming(ctx, &streamClient{stream: st3}, &ModelRequest{}, 5)
	if !errors.Is(err, boom) || got != "" || !st3.closed {
		t.Fatalf("stream err = %q, %v, closed=%v", got, err, st3.closed)
	}
}

func TestValidateVideoClipAndFPS(t *testing.T) {
	durPtr := func(d time.Duration) *time.Duration { return &d }
	f64Ptr := func(f float64) *float64 { return &f }

	if err := ValidateVideoClipAndFPS(nil, nil, nil); err != nil {
		t.Fatalf("all nil failed: %v", err)
	}
	if err := ValidateVideoClipAndFPS(durPtr(0), durPtr(8*time.Hour), f64Ptr(5.0)); err != nil {
		t.Fatalf("boundary valid failed: %v", err)
	}
	if err := ValidateVideoClipAndFPS(durPtr(-1), nil, nil); err == nil || err.Error() != "start offset -1ns must be between 0s and 8h0m0s" {
		t.Fatalf("neg start = %v", err)
	}
	if err := ValidateVideoClipAndFPS(durPtr(8*time.Hour+1), nil, nil); err == nil {
		t.Fatal("start > 8h should fail")
	}
	if err := ValidateVideoClipAndFPS(nil, durPtr(0), nil); err == nil || err.Error() != "end offset 0s must be greater than 0s and at most 8h0m0s" {
		t.Fatalf("zero end = %v", err)
	}
	if err := ValidateVideoClipAndFPS(durPtr(5*time.Second), durPtr(5*time.Second), nil); err == nil || err.Error() != "end offset (5s) must be greater than start offset (5s)" {
		t.Fatalf("end <= start = %v", err)
	}
	for _, bad := range []float64{0, -1, 5.1, math.NaN(), math.Inf(1), math.Inf(-1)} {
		if err := ValidateVideoClipAndFPS(nil, nil, f64Ptr(bad)); err == nil {
			t.Fatalf("fps=%v should fail", bad)
		}
	}
}

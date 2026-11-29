// Original source file in pclntab:
//   - third_party/jetski/language_server/modelapiccpa/client.go
package modelapiccpa

import (
	"context"
	"errors"
	"fmt"
	"strings"
	"sync"

	"lsrestored/experiments"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/model_api/transports"
	"lsrestored/modelapiinterface"
)

// FeatureProviderResolver resolves an experiments.FeatureProvider for a given
// request context and model (RTTI @0x149e8a368).
type FeatureProviderResolver func(ctx context.Context, model commonpb.Model) experiments.FeatureProvider

// UseAICreditsResolver reports whether AI credits should be enabled for a
// given request context (RTTI @0x149e45308).
type UseAICreditsResolver func(ctx context.Context) bool

// Option configures a Client during construction.
// UNCERTAIN(exact option type identifier not present in RTTI; func(*Client) signature verified in NewModelAPIClient @0x1439ab840 and setUpClients @0x143ab2f12)
type Option func(*Client)

// WithFeatureProviderResolver overrides the Client's feature provider resolver.
//
// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.WithFeatureProviderResolver (inlined in setUpClients @0x143ab2f12) conf=high
// Folded artifact:
//   - WithFeatureProviderResolver.func1 @0x1439af0e0 pclntab_size=96
func WithFeatureProviderResolver(resolver FeatureProviderResolver) Option {
	return func(c *Client) {
		c.featureProviderResolver = resolver
	}
}

// WithUseAICreditsResolver sets the Client's AI-credits resolver.
//
// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.WithUseAICreditsResolver (inlined in setUpClients @0x143ab2f29) conf=high
// Folded artifact:
//   - WithUseAICreditsResolver.func1 @0x1439af140 pclntab_size=96
func WithUseAICreditsResolver(resolver UseAICreditsResolver) Option {
	return func(c *Client) {
		c.useAICreditsResolver = resolver
	}
}

// Client adapts a CodeAssistBackend (*codeassistclient.CodeAssistClient) to
// modelapiinterface.ModelAPI and its optional model-catalog/multimodal
// sub-interfaces, adding request validation, Mendel experiment lookups,
// capacity-retry policy wrapping, and prompt-cache keep-alive scheduling.
//
// Struct layout verified in RTTI (@0x14a6915c8, size=40).
// UNCERTAIN(option constructors for customAgentRequestType/customAgentMainAgent were dead-code eliminated in language-server.exe; fields preserved verbatim from RTTI and buildGenerateStreamRequest @0x1439ac1da)
type Client struct {
	codeAssistClient        codeAssistBackend
	featureProviderResolver FeatureProviderResolver
	useAICreditsResolver    UseAICreditsResolver
	customAgentRequestType  bool
	customAgentMainAgent    bool
	keepAlives              *keepAlives
}

var (
	_ modelapiinterface.ModelAPI                 = (*Client)(nil)
	_ modelapiinterface.ModelInfosClient         = (*Client)(nil)
	_ modelapiinterface.CascadeModelConfigClient = (*Client)(nil)
	_ modelapiinterface.ModelRerouteClient       = (*Client)(nil)
	_ modelapiinterface.CommitMessageModelClient = (*Client)(nil)
	_ modelapiinterface.ImageGenerationClient    = (*Client)(nil)
	_ modelapiinterface.VideoSummarizationClient = (*Client)(nil)
	_ modelapiinterface.VideoUnderstandingClient = (*Client)(nil)
	_ modelapiinterface.WebSearchClient          = (*Client)(nil)
)

// NewModelAPIClient creates a CCPA-backed ModelAPI client around codeAssistClient.
//
// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.NewModelAPIClient @0x1439ab840 pclntab_size=512 conf=high
func NewModelAPIClient(codeAssistClient CodeAssistBackend, opts ...Option) *Client {
	c := &Client{
		codeAssistClient: codeAssistClient,
	}
	var send sendFunc
	if codeAssistClient != nil {
		send = codeAssistClient.GenerateStream
	}
	c.keepAlives = newKeepAlives(send)
	for _, opt := range opts {
		if opt != nil {
			opt(c)
		}
	}
	if c.featureProviderResolver == nil {
		c.featureProviderResolver = newDefaultFeatureProviderResolver(codeAssistClient)
	}
	return c
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.newDefaultFeatureProviderResolver (inlined in NewModelAPIClient @0x1439ab9b0) conf=high
func newDefaultFeatureProviderResolver(client experiments.MendelClient) FeatureProviderResolver {
	resolver, _ := newLazyMendelResolver(client)
	return resolver
}

// ModelAwareError wraps a generation or streaming error with the resolved
// model-capacity-exhausted retry policy for that request.
//
// Struct layout verified in RTTI (@0x14a15cb20, size=24).
type ModelAwareError struct {
	Err                           error
	RetryOnModelCapacityExhausted bool
}

var (
	_ error                          = (*ModelAwareError)(nil)
	_ transports.CapacityRetryPolicy = (*ModelAwareError)(nil)
)

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*ModelAwareError).Error @0x1439aba40 pclntab_size=64 conf=high
func (e *ModelAwareError) Error() string {
	return e.Err.Error()
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*ModelAwareError).Unwrap @0x1439aba80 pclntab_size=32 conf=high
func (e *ModelAwareError) Unwrap() error {
	return e.Err
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*ModelAwareError).ShouldRetryModelCapacityExhausted @0x1439abaa0 pclntab_size=32 conf=high
func (e *ModelAwareError) ShouldRetryModelCapacityExhausted() bool {
	return e.RetryOnModelCapacityExhausted
}

// Generate translates req into a GenerateStreamRequest, resolves per-model
// Mendel retry and prompt-cache keep-alive flags, starts the upstream stream,
// and wraps the returned stream/error with ModelAwareError and keep-alive hooks.
//
// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*Client).Generate @0x1439abac0 pclntab_size=672 conf=high
func (c *Client) Generate(ctx context.Context, req *modelapiinterface.ModelRequest) (modelapiinterface.ModelResponseStream, error) {
	streamReq, err := c.buildGenerateStreamRequest(ctx, req)
	if err != nil {
		return nil, err
	}

	var retryOnCapacityExhausted bool
	var maxKeepAlivePings int64
	if fp := c.featureProviderResolver(ctx, req.Model); fp != nil {
		retryOnCapacityExhausted = fp.IsEnabled("enable-model-capacity-exhausted-retries") &&
			fp.IsEnabled("retry_model_capacity_exhausted")
		maxKeepAlivePings = keepAlivePings(fp)
	}
	streamReq.RetryOnModelCapacityExhausted = retryOnCapacityExhausted

	onPromptRead, onDone := c.keepAlives.beforeRequest(ctx, req, streamReq, maxKeepAlivePings)

	stream, err := c.codeAssistClient.GenerateStream(ctx, streamReq)
	if err != nil {
		if onDone != nil {
			onDone(false)
		}
		return nil, &ModelAwareError{
			Err:                           err,
			RetryOnModelCapacityExhausted: retryOnCapacityExhausted,
		}
	}

	return &modelAwareResponseStream{
		stream:                   stream,
		retryOnCapacityExhausted: retryOnCapacityExhausted,
		onPromptRead:             onPromptRead,
		onDone:                   onDone,
	}, nil
}

// ClassifyError classifies an API/stream error for retryability, guidance
// message, backoff delay, and user-facing error number.
//
// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*Client).ClassifyError @0x1439abd60 pclntab_size=320 conf=high
func (c *Client) ClassifyError(err error) modelapiinterface.ClassifyErrorResult {
	res := ClassifyAPIErrorFn(err, false, false)
	if details := GeneratorErrorToDetailsFn(err); details != nil {
		res.UserErrorNumber = details.UserErrorNumber
	}
	return res
}

// Capabilities returns the empty ModelAPICapabilities struct for CCPA.
//
// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*Client).Capabilities @0x1439abea0 pclntab_size=32 conf=high
func (c *Client) Capabilities(ctx context.Context, model commonpb.Model, customModelInfo *commonpb.ModelInfo) modelapiinterface.ModelAPICapabilities {
	return modelapiinterface.ModelAPICapabilities{}
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*Client).buildGenerateStreamRequest @0x1439abec0 pclntab_size=2208 conf=high
func (c *Client) buildGenerateStreamRequest(ctx context.Context, req *modelapiinterface.ModelRequest) (*GenerateStreamRequest, error) {
	requestType := req.RequestType
	if requestType == "" {
		ReportErrorFn(errors.New("requestType is unspecified"))
	} else if !isKnownAgentRequestType(requestType) {
		ReportErrorFn(fmt.Errorf("unknown requestType: %q", requestType))
		requestType = ""
	}

	if c.customAgentRequestType && requestType == "agent" {
		if c.customAgentMainAgent || isChildAgentRequest(req.CustomMetadata) {
			requestType = "custom_agent"
		}
	}

	for k, v := range req.CustomMetadata {
		if strings.Contains(k, ":") || strings.Contains(v, ":") {
			return nil, fmt.Errorf("custom metadata key or value contains colon: %s=%s", k, v)
		}
	}

	customMetadata := make(map[string]string)
	for k, v := range req.CustomMetadata {
		customMetadata[k] = v
	}
	if req.RequestID != "" {
		customMetadata["request_id"] = req.RequestID
	}

	var enableAICredits bool
	if c.useAICreditsResolver != nil {
		enableAICredits = c.useAICreditsResolver(ctx)
	}

	return &GenerateStreamRequest{
		Model:                   req.Model,
		CustomModelInfoOverride: req.CustomModelInfoOverride,
		SystemPrompt:            req.SystemPrompt,
		Messages:                req.Messages,
		Tools:                   req.Tools,
		ToolChoice:              req.ToolChoice,
		CompletionConfig:        req.CompletionConfig,
		ConversationID:          req.ConversationID,
		TrajectoryReference:     req.TrajectoryReference,
		RequestType:             requestType,
		EnableAICredits:         enableAICredits,
		CustomMetadata:          customMetadata,
	}, nil
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.isKnownAgentRequestType (inlined in buildGenerateStreamRequest @0x1439abf1e..0x1439ac138) conf=high
func isKnownAgentRequestType(rt modelapiinterface.RequestType) bool {
	switch rt {
	case "chat",
		"eval",
		"plan",
		"agent",
		"mquery",
		"command",
		"fastapply",
		"checkpoint",
		"custom_agent",
		"context_check",
		"agent_monitoring",
		"antigravity_review",
		"generate_commit_message":
		return true
	default:
		return false
	}
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.isChildAgentRequest (inlined in buildGenerateStreamRequest @0x1439ac217..0x1439ac2a8) conf=high
func isChildAgentRequest(metadata map[string]string) bool {
	rootID := metadata["root_cascade_id"]
	return rootID != "" && rootID != metadata["cascade_id"]
}

// modelAwareResponseStream wraps a ModelResponseStream to propagate
// capacity-retry policy in Err() and trigger prompt-cache keep-alive callbacks
// on first prompt-usage observation and stream completion/close.
//
// Struct layout verified in RTTI (@0x14a5a2628, size=48).
type modelAwareResponseStream struct {
	stream                   modelapiinterface.ModelResponseStream
	retryOnCapacityExhausted bool
	mu                       sync.Mutex
	onPromptRead             func()
	onDone                   func(bool)
}

var _ modelapiinterface.ModelResponseStream = (*modelAwareResponseStream)(nil)

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*modelAwareResponseStream).firePromptRead @0x1439ac760 pclntab_size=192 conf=high
func (s *modelAwareResponseStream) firePromptRead() {
	s.mu.Lock()
	fn := s.onPromptRead
	s.onPromptRead = nil
	s.mu.Unlock()
	if fn != nil {
		fn()
	}
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*modelAwareResponseStream).finish @0x1439ac820 pclntab_size=256 conf=high
func (s *modelAwareResponseStream) finish(ok bool) {
	s.mu.Lock()
	s.onPromptRead = nil
	fn := s.onDone
	s.onDone = nil
	s.mu.Unlock()
	if fn != nil {
		fn(ok)
	}
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*modelAwareResponseStream).Receive @0x1439ac920 pclntab_size=224 conf=high
func (s *modelAwareResponseStream) Receive() bool {
	if s.stream.Receive() {
		if msg := s.stream.Msg(); msg != nil && promptRead(msg.Usage) {
			s.firePromptRead()
		}
		return true
	}
	s.finish(s.stream.Err() == nil)
	return false
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.promptRead (inlined in Receive @0x1439ac95a and sendPing @0x1439ae882) conf=high
func promptRead(usage *commonpb.ModelUsageStats) bool {
	return usage.GetCacheReadTokens() > 0 ||
		usage.GetInputTokens() > 0 ||
		usage.GetCacheWriteTokens() > 0
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*modelAwareResponseStream).Msg @0x1439aca00 pclntab_size=64 conf=high
func (s *modelAwareResponseStream) Msg() *modelapiinterface.ModelResponseChunk {
	return s.stream.Msg()
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*modelAwareResponseStream).Err @0x1439aca40 pclntab_size=192 conf=high
func (s *modelAwareResponseStream) Err() error {
	err := s.stream.Err()
	if err == nil {
		return nil
	}
	return &ModelAwareError{
		Err:                           err,
		RetryOnModelCapacityExhausted: s.retryOnCapacityExhausted,
	}
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*modelAwareResponseStream).Close @0x1439acb00 pclntab_size=64 conf=high
func (s *modelAwareResponseStream) Close() error {
	s.finish(false)
	return s.stream.Close()
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*Client).GetImageGeneration @0x1439acb40 pclntab_size=96 conf=high
func (c *Client) GetImageGeneration(ctx context.Context, req *modelapiinterface.ImageGenerationRequest) (*modelapiinterface.ImageGenerationResponse, error) {
	return c.codeAssistClient.GetImageGeneration(ctx, req)
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*Client).GetVideoSummarization @0x1439acba0 pclntab_size=96 conf=high
func (c *Client) GetVideoSummarization(ctx context.Context, req *modelapiinterface.VideoSummarizationRequest) (*modelapiinterface.VideoSummarizationResponse, error) {
	return c.codeAssistClient.GetVideoSummarization(ctx, req)
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*Client).GetWebSearchResults @0x1439acc00 pclntab_size=96 conf=high
func (c *Client) GetWebSearchResults(ctx context.Context, req *modelapiinterface.WebSearchRequest) (*modelapiinterface.WebSearchResponse, error) {
	return c.codeAssistClient.GetWebSearchResults(ctx, req)
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*Client).AnalyzeVideo @0x1439acc60 pclntab_size=96 conf=high
func (c *Client) AnalyzeVideo(ctx context.Context, req *modelapiinterface.VideoUnderstandingRequest) (*modelapiinterface.VideoUnderstandingResponse, error) {
	return c.codeAssistClient.AnalyzeVideo(ctx, req)
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*Client).GetModelInfos @0x1439accc0 pclntab_size=96 conf=high
func (c *Client) GetModelInfos(ctx context.Context) ([]*commonpb.ModelInfo, error) {
	return c.codeAssistClient.GetModelInfos(ctx)
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*Client).GetCascadeModelConfigData @0x1439acd20 pclntab_size=96 conf=high
func (c *Client) GetCascadeModelConfigData(ctx context.Context) (*commonpb.CascadeModelConfigData, error) {
	return c.codeAssistClient.GetCascadeModelConfigData(ctx)
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*Client).GetDeprecatedModelReroute @0x1439acd80 pclntab_size=96 conf=high
func (c *Client) GetDeprecatedModelReroute(ctx context.Context, model commonpb.Model) (commonpb.Model, error) {
	return c.codeAssistClient.GetDeprecatedModelReroute(ctx, model)
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*Client).GetCommitMessageModelEnum @0x1439acde0 pclntab_size=96 conf=high
func (c *Client) GetCommitMessageModelEnum(ctx context.Context) (commonpb.Model, error) {
	return c.codeAssistClient.GetCommitMessageModelEnum(ctx)
}

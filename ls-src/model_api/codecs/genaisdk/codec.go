package genaisdk

import (
	"context"
	"errors"
	"fmt"
	"iter"
	"net/http"
	"os"
	"strings"
	"sync"
	"sync/atomic"

	"google.golang.org/genai"
	"google.golang.org/protobuf/proto"

	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/modelapiinterface"
	"lsrestored/models/geminimodels"
	"lsrestored/models/model_config"
)

const (
	defaultGeminiBaseURL     = "https://generativelanguage.googleapis.com"
	defaultImageGenModelName = "gemini-3.1-flash-image"
)

// GenAIClientInterface abstracts *genai.Models for content generation and streaming
// (RTTI @0x149f456a0).
type GenAIClientInterface interface {
	GenerateContent(ctx context.Context, model string, contents []*genai.Content, config *genai.GenerateContentConfig) (*genai.GenerateContentResponse, error)
	GenerateContentStream(ctx context.Context, model string, contents []*genai.Content, config *genai.GenerateContentConfig) iter.Seq2[*genai.GenerateContentResponse, error]
}

// CodeAssistClient abstracts model discovery and cascade config lookups from Code Assist
// (RTTI @0x149fdfe00).
type CodeAssistClient interface {
	GetCascadeModelConfigData(ctx context.Context) (*commonpb.CascadeModelConfigData, error)
	GetFetchAvailableModelsResponse(ctx context.Context, forceRefresh bool) (*v1internalpb.FetchAvailableModelsResponse, error)
	GetModelInfos(ctx context.Context) ([]*commonpb.ModelInfo, error)
}

// TraceHook observes outgoing GenAI SDK requests and incoming streaming responses
// (RTTI @0x14a171b80, size=16).
type TraceHook struct {
	OnRequest  func(ctx context.Context, sessionKey string, modelName string, contents []*genai.Content, config *genai.GenerateContentConfig)
	OnResponse func(ctx context.Context, sessionKey string, resp *genai.GenerateContentResponse, err error)
}

// Config configures a GenAI SDK codec Client (RTTI @0x14a8ff850, size=192).
type Config struct {
	CodeAssistClient             CodeAssistClient
	ModelCatalog                 model_config.Catalog
	APIKey                       string
	Backend                      genai.Backend
	Project                      string
	Location                     string
	BaseURL                      string
	AllowEnvBaseURL              bool
	HTTPHeaders                  http.Header
	HTTPClient                   *http.Client
	ImageModelName               string
	WebSearchModelName           string
	ContentIDs                   bool
	IncludeResponseID            bool
	PreserveSessionIDInExtraBody bool
	TraceHook                    *TraceHook
	CustomGenAIClient            GenAIClientInterface
}

// Client implements modelapiinterface.ModelAPI (and auxiliary capabilities)
// backed by google.golang.org/genai (RTTI @0x14a5bb030, size=240).
type Client struct {
	cfg           Config
	mu            sync.Mutex
	sdkClient     *genai.Client
	cachedAPIKey  string
	cachedBaseURL string
}

// modelResponseStream adapts a GenAI SDK streaming iterator to modelapiinterface.ModelResponseStream
// (RTTI @0x14a8a9100, size=120).
type modelResponseStream struct {
	mu                sync.Mutex
	closing           atomic.Bool
	cancel            context.CancelFunc
	callerErr         func() error
	next              func() (*genai.GenerateContentResponse, error, bool)
	stop              func()
	closed            bool
	modelInfo         *commonpb.ModelInfo
	sessionID         string
	includeResponseID bool
	onResponse        func(*genai.GenerateContentResponse, error)
	msg               *modelapiinterface.ModelResponseChunk
	err               error
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.New (inlined into google3/third_party/jetski/model_api/endpoints/genaisdk/genaisdk.newGemini @0x143254780) conf=high
func New(cfg Config) *Client {
	return &Client{cfg: cfg}
}

// isCustomBaseURL reports whether baseURL is non-empty and points to a host other than
// the default Gemini API endpoint (inlined into (*Client).Generate @0x143248ae0).
func isCustomBaseURL(baseURL string) bool {
	if baseURL == "" {
		return false
	}
	u := baseURL
	if len(u) > 0 && u[len(u)-1] == '/' {
		u = u[:len(u)-1]
	}
	return u != defaultGeminiBaseURL
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*Client).Generate @0x143248ae0 pclntab_size=2176 conf=high
// (folds compiler artifact (*Client).Generate.func1 @0x1432545c0 pclntab_size=128)
func (c *Client) Generate(ctx context.Context, req *modelapiinterface.ModelRequest) (modelapiinterface.ModelResponseStream, error) {
	if req == nil {
		return nil, errors.New("model request is nil")
	}

	sdkClient, err := c.getGenAIClient(ctx)
	if err != nil {
		return nil, fmt.Errorf("failed to create Gemini client: %w", err)
	}

	modelInfo, modelName, err := c.resolveModelInfoAndName(ctx, req)
	if err != nil {
		return nil, err
	}

	sessionKey := ""
	if req.TrajectoryReference != nil {
		sessionKey = req.TrajectoryReference.GetTrajectoryId()
	}
	if sessionKey == "" {
		sessionKey = req.ConversationID
	}

	var opts []requestOption
	if c.cfg.ContentIDs {
		opts = append(opts, withContentIDs(req.ConversationID))
	}

	contents, config, err := buildGenerateContentRequest(
		modelInfo,
		req.SystemPrompt,
		req.Messages,
		req.CompletionConfig,
		req.ToolChoice,
		req.Tools,
		sessionKey,
		opts...,
	)
	if err != nil {
		return nil, fmt.Errorf("failed to build generate content request: %w", err)
	}

	if config != nil && config.HTTPOptions != nil && config.HTTPOptions.ExtraBody != nil {
		if c.cfg.Backend == genai.BackendVertexAI || (!c.cfg.PreserveSessionIDInExtraBody && isCustomBaseURL(c.resolvedBaseURL())) {
			delete(config.HTTPOptions.ExtraBody, "sessionId")
		}
	}

	var sessionID string
	if config != nil && config.HTTPOptions != nil && config.HTTPOptions.ExtraBody != nil {
		sessionID, _ = config.HTTPOptions.ExtraBody["sessionId"].(string)
	}

	if c.cfg.TraceHook != nil && c.cfg.TraceHook.OnRequest != nil {
		c.cfg.TraceHook.OnRequest(ctx, sessionKey, modelName, contents, config)
	}

	var onResponse func(*genai.GenerateContentResponse, error)
	if c.cfg.TraceHook != nil && c.cfg.TraceHook.OnResponse != nil {
		fn := c.cfg.TraceHook.OnResponse
		// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*Client).Generate.func1 @0x1432545c0 pclntab_size=128 conf=high
		onResponse = func(resp *genai.GenerateContentResponse, err error) {
			fn(ctx, sessionKey, resp, err)
		}
	}

	streamCtx, cancel := context.WithCancel(ctx)
	seq := sdkClient.GenerateContentStream(streamCtx, modelName, contents, config)
	next, stop := iter.Pull2(seq)

	return &modelResponseStream{
		cancel:            cancel,
		callerErr:         ctx.Err,
		next:              next,
		stop:              stop,
		modelInfo:         modelInfo,
		sessionID:         sessionID,
		includeResponseID: c.cfg.ContentIDs || c.cfg.IncludeResponseID,
		onResponse:        onResponse,
	}, nil
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.mergeModelInfoOverride @0x143249360 pclntab_size=224 conf=high
func mergeModelInfoOverride(base, override *commonpb.ModelInfo) *commonpb.ModelInfo {
	if override == nil {
		return base
	}
	if base == nil {
		return proto.Clone(override).(*commonpb.ModelInfo)
	}
	merged := proto.Clone(base).(*commonpb.ModelInfo)
	proto.Merge(merged, override)
	return merged
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*Client).getModelInfoFromKey @0x143249440 pclntab_size=128 conf=high
func (c *Client) getModelInfoFromKey(ctx context.Context, model commonpb.Model) (*commonpb.ModelInfo, error) {
	if c.cfg.ModelCatalog != nil {
		return c.cfg.ModelCatalog.GetModelInfoFromKey(model)
	}
	return model_config.GetModelInfoFromKeyWithContext(ctx, model)
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.resolveWireModelName @0x1432494c0 pclntab_size=256 conf=high
func resolveWireModelName(info *commonpb.ModelInfo) string {
	if info == nil {
		return ""
	}
	if s := strings.TrimSpace(info.ChatModelName); s != "" {
		return s
	}
	s := strings.TrimSpace(info.ModelName)
	if s == "" || strings.EqualFold(s, "gemini") || strings.EqualFold(s, "unspecified") {
		return ""
	}
	return geminimodels.ChatModelID(s)
}

// resolveBaseModelKey chooses the lookup model enum for base ModelInfo resolution
// (inlined into (*Client).resolveModelInfoAndName @0x1432495c0).
func resolveBaseModelKey(model commonpb.Model, override *commonpb.ModelInfo) commonpb.Model {
	if model != commonpb.Model_MODEL_UNSPECIFIED {
		return model
	}
	if override != nil && override.ModelId != commonpb.Model_MODEL_UNSPECIFIED {
		return override.ModelId
	}
	return commonpb.Model_MODEL_GOOGLE_GEMINI_INTERNAL_BYOM
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*Client).resolveModelInfoAndName @0x1432495c0 pclntab_size=1536 conf=high
func (c *Client) resolveModelInfoAndName(ctx context.Context, req *modelapiinterface.ModelRequest) (*commonpb.ModelInfo, string, error) {
	if c.cfg.CodeAssistClient != nil && c.cfg.ModelCatalog == nil {
		infos, err := c.cfg.CodeAssistClient.GetModelInfos(ctx)
		if err != nil && req.CustomModelInfoOverride == nil {
			return nil, "", fmt.Errorf("failed to get model infos for lookup: %w", err)
		}

		var found *commonpb.ModelInfo
		if err == nil && req.Model != commonpb.Model_MODEL_UNSPECIFIED {
			for _, info := range infos {
				if info != nil && info.ModelId == req.Model {
					found = info
					break
				}
			}
		}

		if req.CustomModelInfoOverride != nil {
			if found == nil {
				key := resolveBaseModelKey(req.Model, req.CustomModelInfoOverride)
				if baseInfo, baseErr := c.getModelInfoFromKey(ctx, key); baseErr == nil {
					found = baseInfo
				}
			}
			found = mergeModelInfoOverride(found, req.CustomModelInfoOverride)
		}

		if found == nil {
			return nil, "", fmt.Errorf("could not find model info for model %v", req.Model)
		}
		wireName := resolveWireModelName(found)
		if wireName == "" {
			return nil, "", fmt.Errorf("could not resolve model name for model %v", req.Model)
		}
		return found, wireName, nil
	}

	if req.Model == commonpb.Model_MODEL_UNSPECIFIED && req.CustomModelInfoOverride == nil {
		return nil, "", fmt.Errorf("could not find model info for model %v", req.Model)
	}

	key := resolveBaseModelKey(req.Model, req.CustomModelInfoOverride)
	info, err := c.getModelInfoFromKey(ctx, key)
	if err != nil {
		if req.CustomModelInfoOverride == nil {
			return nil, "", fmt.Errorf("failed to get model info for model %q: %w", req.Model, err)
		}
		if c.cfg.ModelCatalog == nil {
			info, _ = model_config.GetModelInfoFromKeyWithContext(ctx, commonpb.Model_MODEL_GOOGLE_GEMINI_INTERNAL_BYOM)
		}
	}

	merged := mergeModelInfoOverride(info, req.CustomModelInfoOverride)
	wireName := resolveWireModelName(merged)
	if merged == nil || wireName == "" {
		return nil, "", fmt.Errorf("could not find model info for model %v", req.Model)
	}
	return merged, wireName, nil
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*Client).ClassifyError @0x143249bc0 pclntab_size=224 conf=high
func (c *Client) ClassifyError(err error) modelapiinterface.ClassifyErrorResult {
	return ClassifyAPIErrorFn(err, false, false)
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*Client).Capabilities @0x143249ca0 pclntab_size=32 conf=high
func (c *Client) Capabilities(_ context.Context, _ commonpb.Model, _ *commonpb.ModelInfo) modelapiinterface.ModelAPICapabilities {
	return modelapiinterface.ModelAPICapabilities{}
}

// mapServiceTier normalizes GenAI TrafficType values to ModelUsageStats.ServiceTier
// (inlined into (*modelResponseStream).Receive @0x143249cc0).
func mapServiceTier(t genai.TrafficType) string {
	switch t {
	case "FLEX", "flex", genai.TrafficTypeOnDemandFlex:
		return "flex"
	case "STANDARD", "standard", genai.TrafficTypeOnDemand:
		return "standard"
	case "PRIORITY", "priority", genai.TrafficTypeOnDemandPriority:
		return "priority"
	default:
		return string(t)
	}
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*modelResponseStream).Receive @0x143249cc0 pclntab_size=1984 conf=high
func (s *modelResponseStream) Receive() bool {
	for {
		if s.closing.Load() {
			_ = s.Close()
			return false
		}

		s.mu.Lock()
		if s.closed || s.closing.Load() {
			s.mu.Unlock()
			return false
		}
		resp, err, ok := s.next()
		closing := s.closed || s.closing.Load()
		s.mu.Unlock()

		if closing {
			return false
		}

		if !ok {
			_ = s.Close()
			if s.onResponse != nil {
				s.onResponse(nil, nil)
			}
			return false
		}

		if err != nil {
			_ = s.Close()
			if errors.Is(err, context.Canceled) && s.callerErr != nil && s.callerErr() == nil {
				err = fmt.Errorf("internal API timeout (%v): %w", err, context.DeadlineExceeded)
			}
			if s.msg != nil && err != nil {
				err = midStreamError{err: err}
			}
			if s.onResponse != nil {
				s.onResponse(nil, err)
			}
			s.err = err
			return false
		}

		if s.onResponse != nil {
			s.onResponse(resp, nil)
		}
		if resp == nil {
			continue
		}

		chunk := convertGeminiResponseToModelResponseChunk(resp)
		if chunk == nil {
			continue
		}

		if !s.includeResponseID {
			chunk.ProviderAssignedMessageID = ""
		}

		if chunk.Usage != nil {
			chunk.Usage.Model = s.modelInfo.GetModelId()
			chunk.Usage.ApiProvider = s.modelInfo.GetApiProvider()

			hasTrafficType := resp.UsageMetadata != nil && resp.UsageMetadata.TrafficType != ""
			if resp.ResponseID != "" || s.sessionID != "" || hasTrafficType {
				hdr := make(map[string]string)
				if resp.ResponseID != "" {
					hdr["responseId"] = resp.ResponseID
				}
				if s.sessionID != "" {
					hdr["sessionId"] = s.sessionID
				}
				if hasTrafficType {
					chunk.Usage.ServiceTier = mapServiceTier(resp.UsageMetadata.TrafficType)
					hdr["trafficType"] = string(resp.UsageMetadata.TrafficType)
				}
				chunk.Usage.ResponseHeader = hdr
			}
		}

		s.msg = chunk
		return true
	}
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*modelResponseStream).Msg @0x14324a480 pclntab_size=32 conf=high
func (s *modelResponseStream) Msg() *modelapiinterface.ModelResponseChunk {
	return s.msg
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*modelResponseStream).Err @0x14324a4a0 pclntab_size=32 conf=high
func (s *modelResponseStream) Err() error {
	return s.err
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*modelResponseStream).Close @0x14324a4c0 pclntab_size=256 conf=high
// (folds compiler artifact google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*modelResponseStream).Close.deferwrap1 @0x1432546a0 pclntab_size=64 conf=high)
func (s *modelResponseStream) Close() error {
	s.closing.Store(true)
	if s.cancel != nil {
		s.cancel()
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	if !s.closed {
		s.closed = true
		if s.stop != nil {
			s.stop()
		}
	}
	return nil
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*Client).GetImageGeneration @0x14324a5c0 pclntab_size=2304 conf=high
func (c *Client) GetImageGeneration(ctx context.Context, req *modelapiinterface.ImageGenerationRequest) (*modelapiinterface.ImageGenerationResponse, error) {
	if req == nil {
		return nil, errors.New("image generation request is nil")
	}

	sdkClient, err := c.getGenAIClient(ctx)
	if err != nil {
		return nil, fmt.Errorf("failed to create Gemini client: %w", err)
	}

	modelName := c.imageGenerationModelName(ctx)

	parts := []*genai.Part{{Text: req.Prompt}}
	for _, m := range req.InputMedia {
		inline := m.GetInlineData()
		if len(inline) > 0 {
			parts = append(parts, &genai.Part{
				InlineData: &genai.Blob{
					Data:     inline,
					MIMEType: m.GetMimeType(),
				},
			})
		}
	}

	contents := []*genai.Content{{
		Role:  "user",
		Parts: parts,
	}}

	cfg := &genai.GenerateContentConfig{
		ResponseModalities: []string{"image"},
	}

	aspectRatio := req.AspectRatio
	if aspectRatio == "" && c.cfg.ImageModelName != "" {
		aspectRatio = "1:1"
	}
	if aspectRatio != "" {
		cfg.ImageConfig = &genai.ImageConfig{
			AspectRatio: aspectRatio,
		}
	}

	resp, err := sdkClient.GenerateContent(ctx, modelName, contents, cfg)
	if err != nil {
		return nil, fmt.Errorf("GenerateContent failed: %w", err)
	}

	var imgData []byte
	var mimeType string
	if resp != nil {
		for _, cand := range resp.Candidates {
			if cand == nil || cand.Content == nil {
				continue
			}
			for _, part := range cand.Content.Parts {
				if part != nil && part.InlineData != nil {
					imgData = part.InlineData.Data
					mimeType = part.InlineData.MIMEType
					break
				}
			}
			if len(imgData) > 0 {
				break
			}
		}
	}

	if len(imgData) == 0 {
		return nil, errors.New("no image data returned by the model")
	}

	return &modelapiinterface.ImageGenerationResponse{
		GeneratedMedia: &commonpb.Media{
			MimeType: mimeType,
			Payload: &commonpb.Media_InlineData{
				InlineData: imgData,
			},
		},
		ModelName: modelName,
	}, nil
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*Client).imageGenerationModelName @0x14324aec0 pclntab_size=256 conf=high
func (c *Client) imageGenerationModelName(ctx context.Context) string {
	if c.cfg.ImageModelName != "" {
		return c.cfg.ImageModelName
	}
	if c.cfg.CodeAssistClient != nil {
		resp, err := c.cfg.CodeAssistClient.GetFetchAvailableModelsResponse(ctx, false)
		if err == nil && resp != nil {
			if len(resp.ImageGenerationModelIds) > 0 {
				return resp.ImageGenerationModelIds[0]
			}
			if flash := resp.GetTieredModelIds().GetFlash(); len(flash) > 0 {
				return flash[0]
			}
		}
	}
	return defaultImageGenModelName
}

// resolvedBackend returns the effective GenAI backend, defaulting BackendUnspecified to BackendGeminiAPI
// (inlined into effectiveAPIKey, createGenAIClient, and resolvedBaseURL).
func (c *Client) resolvedBackend() genai.Backend {
	if c.cfg.Backend == genai.BackendUnspecified {
		return genai.BackendGeminiAPI
	}
	return c.cfg.Backend
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*Client).effectiveAPIKey @0x14324afc0 pclntab_size=96 conf=high
func (c *Client) effectiveAPIKey() string {
	if c.cfg.APIKey != "" {
		return c.cfg.APIKey
	}
	if c.resolvedBackend() == genai.BackendGeminiAPI {
		return os.Getenv("GEMINI_API_KEY")
	}
	return ""
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*Client).getGenAIClient @0x14324b020 pclntab_size=768 conf=high
func (c *Client) getGenAIClient(ctx context.Context) (GenAIClientInterface, error) {
	if c.cfg.CustomGenAIClient != nil {
		return c.cfg.CustomGenAIClient, nil
	}

	apiKey := c.effectiveAPIKey()
	baseURL := c.resolvedBaseURL()

	c.mu.Lock()
	if c.sdkClient != nil && c.cachedAPIKey == apiKey && c.cachedBaseURL == baseURL {
		models := c.sdkClient.Models
		c.mu.Unlock()
		return models, nil
	}
	c.mu.Unlock()

	client, err := c.createGenAIClient(ctx)
	if err != nil {
		return nil, err
	}

	c.mu.Lock()
	c.sdkClient = client
	c.cachedAPIKey = apiKey
	c.cachedBaseURL = baseURL
	models := client.Models
	c.mu.Unlock()
	return models, nil
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*Client).createGenAIClient @0x14324b320 pclntab_size=1504 conf=high
func (c *Client) createGenAIClient(ctx context.Context) (*genai.Client, error) {
	apiKey := c.effectiveAPIKey()
	baseURL := c.resolvedBaseURL()

	if c.resolvedBackend() == genai.BackendVertexAI {
		vcfg := VertexAIConfig{
			BaseURL:    baseURL,
			APIKey:     apiKey,
			Project:    c.cfg.Project,
			Location:   c.cfg.Location,
			HTTPClient: c.cfg.HTTPClient,
		}
		if err := vcfg.validate(); err != nil {
			return nil, err
		}
		cc, err := vcfg.genAIClientConfig(ctx, c.cfg.HTTPHeaders)
		if err != nil {
			return nil, err
		}
		return genai.NewClient(ctx, cc)
	}

	if baseURL == "" {
		baseURL = defaultGeminiBaseURL
	}

	var headers http.Header
	if c.cfg.HTTPHeaders != nil {
		headers = c.cfg.HTTPHeaders.Clone()
	}

	cc := &genai.ClientConfig{
		APIKey:     apiKey,
		Backend:    genai.BackendGeminiAPI,
		HTTPClient: c.cfg.HTTPClient,
		HTTPOptions: genai.HTTPOptions{
			BaseURL: baseURL,
			Headers: headers,
		},
	}
	return genai.NewClient(ctx, cc)
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*Client).resolvedBaseURL @0x14324b900 pclntab_size=128 conf=high
func (c *Client) resolvedBaseURL() string {
	if c.cfg.BaseURL != "" {
		return c.cfg.BaseURL
	}
	if c.cfg.AllowEnvBaseURL && c.resolvedBackend() == genai.BackendGeminiAPI {
		return os.Getenv("GOOGLE_GEMINI_BASE_URL")
	}
	return ""
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*Client).GetModelInfos @0x14324b980 pclntab_size=192 conf=high
func (c *Client) GetModelInfos(ctx context.Context) ([]*commonpb.ModelInfo, error) {
	if c.cfg.ModelCatalog != nil {
		return c.cfg.ModelCatalog.GetModelInfos()
	}
	if c.cfg.CodeAssistClient != nil {
		return c.cfg.CodeAssistClient.GetModelInfos(ctx)
	}
	return nil, errors.New("code assist client is required")
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*Client).GetCascadeModelConfigData @0x14324ba40 pclntab_size=160 conf=high
func (c *Client) GetCascadeModelConfigData(ctx context.Context) (*commonpb.CascadeModelConfigData, error) {
	if c.cfg.CodeAssistClient != nil {
		return c.cfg.CodeAssistClient.GetCascadeModelConfigData(ctx)
	}
	return nil, errors.New("code assist client is required")
}

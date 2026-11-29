package codeassistclient

import (
	"bufio"
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"maps"
	"net/http"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	statuspb "google.golang.org/genproto/googleapis/rpc/status"
	"google.golang.org/protobuf/encoding/protojson"
	"google.golang.org/protobuf/proto"

	"lsrestored/admin_controls/admincontrols"
	"lsrestored/cortex/utils"
	aiplatformpb "lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	predpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/constants"
	"lsrestored/model_api/codecs/ccpa"
	"lsrestored/model_api/common/continuation"
	"lsrestored/model_api/transports"
	"lsrestored/model_api/transports/ccpahttp"
	"lsrestored/modelapiinterface"
	"lsrestored/models/geminimodels"
	"lsrestored/models/model_config"
)

const (
	aicodeAPIVersion   = "v1alpha"
	sseMaxBufferBytes  = 16 * 1024 * 1024 // 16 MiB max SSE event buffer
	sseInitBufferBytes = 64 * 1024        // 64 KiB initial SSE scanner buffer
)

// TokenExpiry returns the expiry timestamp of the active OAuth token (or zero time if unavailable).
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.TokenExpiry @0x142d74140 pclntab_size=256 conf=high
func TokenExpiry(ctx context.Context, client *CodeAssistClient) time.Time {
	if client == nil {
		return time.Time{}
	}
	tok, err := client.GetOAuthToken(ctx)
	if err != nil || tok == nil {
		return time.Time{}
	}
	return tok.Expiry
}

// =============================================================================
// Gateway Model Details & Capabilities
// =============================================================================

// IsGatewayImageModel reports whether a gateway model ID denotes an image-generation model.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.IsGatewayImageModel @0x142d74d20 pclntab_size=448 conf=high
func IsGatewayImageModel(modelID string) bool {
	lower := strings.ToLower(strings.TrimSpace(modelID))
	return strings.Contains(lower, "image") || strings.Contains(lower, "imagen")
}

// isSupportedMimeType reports whether mime matches any exact, wildcard ("*/*"), or prefix
// ("image/", "video/") key in supported.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.isSupportedMimeType @0x142d74ee0 pclntab_size=320 conf=high
func isSupportedMimeType(supported map[string]bool, mime string) bool {
	if len(supported) == 0 {
		return false
	}
	if supported[mime] || supported["*/*"] {
		return true
	}
	if idx := strings.Index(mime, "/"); idx > 0 {
		prefix := mime[:idx+1]
		if supported[prefix] || supported[prefix+"*"] {
			return true
		}
	}
	return false
}

// GatewayModelDetails constructs ModelDetails for a Gateway-configured model entry.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.GatewayModelDetails @0x142d75020 pclntab_size=2560 conf=high
func GatewayModelDetails(entry admincontrols.ModelEntry, wireProtocol string) *predpb.ModelDetails {
	modelID := strings.TrimSpace(entry.ModelID)
	displayName := strings.TrimSpace(entry.DisplayName)
	if displayName == "" {
		displayName = modelID
	}

	details := &predpb.ModelDetails{
		DisplayName:   displayName,
		VertexModelId: modelID,
	}

	if info := geminimodels.LookupModelInfo(modelID); info != nil {
		if info.GetMaxTokens() > 0 {
			details.MaxTokens = info.GetMaxTokens()
		}
		if info.GetMaxOutputTokens() > 0 {
			details.MaxOutputTokens = info.GetMaxOutputTokens()
		}
		if info.GetModelProvider() != commonpb.ModelProvider_MODEL_PROVIDER_UNSPECIFIED {
			details.ModelProvider = info.GetModelProvider()
		}
		if info.GetApiProvider() != commonpb.APIProvider_API_PROVIDER_UNSPECIFIED {
			details.ApiProvider = info.GetApiProvider()
		}
		if info.GetModelId() != commonpb.Model_MODEL_UNSPECIFIED {
			details.Model = info.GetModelId()
		}
	}

	if strings.EqualFold(strings.TrimSpace(wireProtocol), "openai") {
		details.ApiProvider = commonpb.APIProvider_API_PROVIDER_OPENAI_VERTEX
	} else if details.ApiProvider == commonpb.APIProvider_API_PROVIDER_UNSPECIFIED {
		if strings.Contains(strings.ToLower(modelID), "gemini") {
			details.ApiProvider = commonpb.APIProvider_API_PROVIDER_GOOGLE_VERTEX
		} else {
			details.ApiProvider = commonpb.APIProvider_API_PROVIDER_OPENAI_VERTEX
		}
	}

	defaultMimes := map[string]bool{
		"text/plain":      true,
		"image/png":       true,
		"image/jpeg":      true,
		"image/webp":      true,
		"image/heic":      true,
		"image/heif":      true,
		"application/pdf": true,
		"video/mp4":       true,
	}
	details.SupportedMimeTypes = maps.Clone(defaultMimes)
	if IsGatewayImageModel(modelID) {
		details.SupportsImages = true
	}

	// Inline equivalent of admincontrols.(*ModelEntry).ApplyToModelDetails.
	if entry.Description != "" {
		details.Description = entry.Description
	}
	if entry.MaxTokens > 0 {
		details.MaxTokens = int32(entry.MaxTokens)
	}
	if entry.MaxOutputTokens > 0 {
		details.MaxOutputTokens = int32(entry.MaxOutputTokens)
	}
	if entry.SupportsThinking != nil {
		details.SupportsThinking = *entry.SupportsThinking
	}
	if entry.ThinkingBudget > 0 {
		details.ThinkingBudget = int32(entry.ThinkingBudget)
	}
	if entry.SupportsThoughtCirculation != nil {
		details.SupportsThoughtCirculation = *entry.SupportsThoughtCirculation
	}
	if len(entry.SupportedMimeTypes) > 0 {
		details.SupportedMimeTypes = maps.Clone(entry.SupportedMimeTypes)
	}
	if entry.SupportsImages != nil {
		details.SupportsImages = *entry.SupportsImages
	}
	if entry.SupportsVideo != nil {
		details.SupportsVideo = *entry.SupportsVideo
	}
	if entry.SupportsPdf != nil {
		details.SupportsPdf = *entry.SupportsPdf
	}

	if isSupportedMimeType(details.SupportedMimeTypes, "image/png") || isSupportedMimeType(details.SupportedMimeTypes, "image/") {
		details.SupportsImages = true
	}
	if isSupportedMimeType(details.SupportedMimeTypes, "video/mp4") || isSupportedMimeType(details.SupportedMimeTypes, "video/") {
		details.SupportsVideo = true
	}
	return details
}

// =============================================================================
// Model Resolution & GenerateStream Entry Point
// =============================================================================

type streamOptions struct {
	trajectoryRef                 *cortexpb.CortexTrajectoryReference
	conversationID                string
	modelInfo                     *commonpb.ModelInfo
	retryOnModelCapacityExhausted bool
}

// getModelInfoFromKey resolves a ModelInfo by model enum from the client's model catalog.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).getModelInfoFromKey @0x142d76140 pclntab_size=128 conf=high
func (c *CodeAssistClient) getModelInfoFromKey(ctx context.Context, model commonpb.Model) (*commonpb.ModelInfo, error) {
	cat, err := c.getModelCatalog(ctx)
	if err != nil {
		return model_config.ResolveCatalog(nil).GetModelInfoFromKey(model)
	}
	return cat.GetModelInfoFromKey(model)
}

// ResolveModelInfo resolves ModelInfo for model and merges any custom override.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).ResolveModelInfo @0x142d76d40 pclntab_size=448 conf=high
func (c *CodeAssistClient) ResolveModelInfo(ctx context.Context, model commonpb.Model, override *commonpb.ModelInfo) (*commonpb.ModelInfo, error) {
	info, err := c.getModelInfoFromKey(ctx, model)
	if err != nil {
		if override != nil {
			cloned := proto.Clone(override).(*commonpb.ModelInfo)
			if cloned.ModelId == commonpb.Model_MODEL_UNSPECIFIED {
				cloned.ModelId = model
			}
			return cloned, nil
		}
		return nil, err
	}
	if info.GetModelFeatures().GetSupportsModelInfoOverride() && override == nil {
		return nil, fmt.Errorf("Model %v requires model info override", model)
	}
	if override != nil {
		merged := proto.Clone(info).(*commonpb.ModelInfo)
		model_config.MergeModelInfoOverride(merged, override)
		return merged, nil
	}
	return info, nil
}

// GenerateStream builds a CCPA GenerateContentRequest and opens a streaming response routed
// according to AuthProvider.ResolveAuthMode.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GenerateStream @0x142d75e00 pclntab_size=832 conf=high
func (c *CodeAssistClient) GenerateStream(ctx context.Context, req *GenerateStreamRequest) (modelapiinterface.ModelResponseStream, error) {
	if req == nil || req.Model == commonpb.Model_MODEL_UNSPECIFIED {
		return nil, errors.New("cannot call GenerateStream with MODEL_UNSPECIFIED")
	}
	modelInfo, err := c.ResolveModelInfo(ctx, req.Model, req.CustomModelInfoOverride)
	if err != nil {
		return nil, err
	}
	ccpaReq, err := ccpa.BuildRequest(&ccpa.BuildRequestParams{
		ModelInfo:        modelInfo,
		SystemPrompt:     req.SystemPrompt,
		Messages:         req.Messages,
		CompletionConfig: req.CompletionConfig,
		Tools:            req.Tools,
		ToolChoice:       req.ToolChoice,
		ConversationID:   req.ConversationID,
		RequestType:      string(req.RequestType),
		EnableAICredits:  req.EnableAICredits,
		CustomMetadata:   req.CustomMetadata,
		UseOpenAPISchema: true,
	})
	if err != nil {
		return nil, err
	}
	return c.openStreamGenerateContentWithOptions(ctx, ccpaReq, streamOptions{
		trajectoryRef:                 req.TrajectoryReference,
		conversationID:                req.ConversationID,
		modelInfo:                     modelInfo,
		retryOnModelCapacityExhausted: req.RetryOnModelCapacityExhausted,
	})
}

// openStreamGenerateContentWithOptions populates request metadata, resolves AuthMode, and
// dispatches to Gateway, AICode (with CCPA scope-cooldown fallback), CCPA continuation,
// Vertex AI (PayGo), or Business AI Code (Enterprise).
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).openStreamGenerateContentWithOptions @0x142d76f00 pclntab_size=2432 conf=high
// Closures func1..func7 (@0x142db7e60..@0x142db7aa0) folded inline.
func (c *CodeAssistClient) openStreamGenerateContentWithOptions(
	ctx context.Context,
	req *predpb.GenerateContentRequest,
	opts streamOptions,
) (*ccpa.ResponseStream, error) {
	if alias, ok := modelAliasMap[req.GetModel()]; ok {
		req.Model = alias
	}

	var trajID string
	var stepIdx int32
	if opts.trajectoryRef != nil {
		trajID = opts.trajectoryRef.GetTrajectoryId()
		stepIdx = opts.trajectoryRef.GetStepIndex()
	}

	nextRequestID := func() string {
		return ccpa.ComputeRequestID(req.GetRequestType(), opts.conversationID, time.Now().UnixMilli(), trajID, stepIdx)
	}

	project, err := c.getCAICProject(ctx)
	if err != nil {
		return nil, err
	}
	req.Project = project
	req.RequestId = nextRequestID()
	req.UserAgent = c.AuthProvider.GetUserAgentName()
	if inner := req.GetRequest(); inner != nil {
		inner.ServiceAccount = ""
	}
	req.UserPromptId = ""

	mode, err := c.AuthProvider.ResolveAuthMode(ctx)
	if err != nil {
		return nil, err
	}

	sessionID := req.GetRequest().GetSessionId()
	annotateUsage := func(usage *commonpb.ModelUsageStats) {
		if usage == nil {
			return
		}
		if opts.modelInfo != nil {
			usage.Model = opts.modelInfo.GetModelId()
			usage.ApiProvider = opts.modelInfo.GetApiProvider()
		}
		usage.ResponseHeader = map[string]string{
			"sessionID": sessionID,
		}
	}

	openWrapped := func(openFn func(context.Context) (*sseStreamLeg, error)) (*ccpa.ResponseStream, error) {
		streamCtx, cancel := newStreamContext(ctx)
		leg, err := openFn(streamCtx)
		if err != nil {
			cancel()
			return nil, err
		}
		wrapped := &cancelOnCloseReceiver{
			ProtoReceiver: leg,
			ctx:           streamCtx,
			cancel:        cancel,
		}
		return ccpa.NewResponseStream(wrapped, ccpa.WithAnnotateUsage(annotateUsage)), nil
	}

	switch mode {
	case AuthModeGateway:
		return openWrapped(func(streamCtx context.Context) (*sseStreamLeg, error) {
			return c.openGatewaySSEStreamLeg(streamCtx, req, opts.modelInfo)
		})

	case AuthModePersonalConsumer:
		if c.useAICodePredictionFlow() {
			stream, err := openWrapped(func(streamCtx context.Context) (*sseStreamLeg, error) {
				return c.openAICodeSSEStreamLeg(streamCtx, req, opts.modelInfo)
			})
			if err == nil || !c.isInAICodeScopeCooldown() {
				return stream, err
			}
			return c.openCCPAContinuationStream(ctx, req, nextRequestID, annotateUsage, opts.retryOnModelCapacityExhausted)
		}
		return c.openCCPAContinuationStream(ctx, req, nextRequestID, annotateUsage, opts.retryOnModelCapacityExhausted)

	case AuthModeBusinessAgentPlatformPayGo:
		return openWrapped(func(streamCtx context.Context) (*sseStreamLeg, error) {
			return c.openVertexAISSEStreamLeg(streamCtx, req, opts.modelInfo)
		})

	case AuthModeBusinessLicensedEnterprise:
		return openWrapped(func(streamCtx context.Context) (*sseStreamLeg, error) {
			return c.openBusinessAICodeSSEStreamLeg(streamCtx, req, opts.modelInfo)
		})

	default:
		return nil, constants.ErrNotLoggedIn
	}
}

// openCCPAContinuationStream opens a multi-leg CCPA continuation stream backed by ccpahttp.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).openCCPAContinuationStream @0x142d77880 pclntab_size=896 conf=high
func (c *CodeAssistClient) openCCPAContinuationStream(
	ctx context.Context,
	req *predpb.GenerateContentRequest,
	nextRequestID func() string,
	annotateUsage func(*commonpb.ModelUsageStats),
	retryOnModelCapacityExhausted bool,
) (*ccpa.ResponseStream, error) {
	tr, err := c.newCCPAHTTPTransport()
	if err != nil {
		return nil, err
	}
	tr.retryOnModelCapacityExhausted = retryOnModelCapacityExhausted

	var maxOutputTokens int32
	if gc := req.GetRequest().GetGenerationConfig(); gc != nil && gc.MaxOutputTokens != nil {
		maxOutputTokens = *gc.MaxOutputTokens
	}

	stream, err := continuation.NewStream(continuation.StreamConfig[*predpb.GenerateContentRequest, *predpb.GenerateContentResponse]{
		Ctx:           ctx,
		Transport:     tr,
		BaseRequest:   req,
		Adapter:       ccpa.NewContinuationWireAdapter(),
		NextRequestID: nextRequestID,
		OrchestratorConfig: &continuation.Config{
			InitialMaxOutputTokens:    maxOutputTokens,
			MaxContinuationAttempts:   continuation.DefaultMaxContinuationAttempts,
			MaxMidStreamRetries:       continuation.DefaultMaxMidStreamRetries,
			MidStreamRetryBaseBackoff: continuation.DefaultMidStreamRetryBaseBackoff,
		},
	})
	if err != nil {
		return nil, err
	}
	return ccpa.NewResponseStream(stream, ccpa.WithAnnotateUsage(annotateUsage)), nil
}

// =============================================================================
// CCPA HTTP Transport Adapter & Receivers
// =============================================================================

// cancelOnCloseReceiver cancels its stream context when closed and translates Recv errors
// accordingly. Layout verified in typedump (size=48).
type cancelOnCloseReceiver struct {
	transports.ProtoReceiver[*predpb.GenerateContentResponse]
	ctx    context.Context
	cancel context.CancelFunc
	closed atomic.Bool
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*cancelOnCloseReceiver).Recv @0x142d761c0 pclntab_size=352 conf=high
func (r *cancelOnCloseReceiver) Recv() (*predpb.GenerateContentResponse, error) {
	if r.closed.Load() {
		return nil, r.closedErr()
	}
	resp, err := r.ProtoReceiver.Recv()
	if err != nil {
		if r.closed.Load() {
			return nil, r.closedErr()
		}
		if errors.Is(err, io.EOF) {
			_ = r.Close()
		}
		return nil, err
	}
	return resp, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*cancelOnCloseReceiver).closedErr @0x142d76320 pclntab_size=96 conf=high
func (r *cancelOnCloseReceiver) closedErr() error {
	if r.ctx != nil && r.ctx.Err() != nil {
		return r.ctx.Err()
	}
	return io.EOF
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*cancelOnCloseReceiver).Close @0x142d76380 pclntab_size=128 conf=high
func (r *cancelOnCloseReceiver) Close() error {
	r.closed.Store(true)
	if r.cancel != nil {
		r.cancel()
	}
	return r.ProtoReceiver.Close()
}

// ccpaHTTPTransport wraps ccpahttp.Transport to capture call URLs, emit debug info, observe
// AI policy hard blocks, and optionally permit capacity-exhausted retries.
// Layout verified in typedump (size=24).
type ccpaHTTPTransport struct {
	client                        *CodeAssistClient
	inner                         *ccpahttp.Transport
	retryOnModelCapacityExhausted bool
}

var _ transports.ProtoTransport[*predpb.GenerateContentRequest, *predpb.GenerateContentResponse] = (*ccpaHTTPTransport)(nil)

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).newCCPAHTTPTransport @0x142d76400 pclntab_size=640 conf=high
// Closures func1 @0x142db7a40, func2 @0x142db79a0, func3 @0x142db78c0 folded inline.
func (c *CodeAssistClient) newCCPAHTTPTransport() (*ccpaHTTPTransport, error) {
	if c.AuthProvider == nil {
		return nil, constants.ErrNotLoggedIn
	}
	inner, err := ccpahttp.New(ccpahttp.Config{
		BaseURLFunc: func(ctx context.Context) string {
			return c.AuthProvider.GetEndpointURL(ctx)
		},
		HTTPClientFunc: func(ctx context.Context) (*http.Client, error) {
			return c.AuthProvider.GetHTTPClient(ctx, c.onTokenChanged)
		},
		SetHeaders: func(_ context.Context, req *http.Request) error {
			c.setHeaders(req)
			if slot, ok := req.Context().Value(ccpaCallURLKey{}).(*string); ok && slot != nil {
				*slot = req.URL.String()
			}
			return nil
		},
		IdleTimeout: streamIdleTimeout,
		EvalMode:    c.AuthProvider.IsEval(),
	})
	if err != nil {
		return nil, err
	}
	return &ccpaHTTPTransport{
		client: c,
		inner:  inner,
	}, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*ccpaHTTPTransport).Stream @0x142d76680 pclntab_size=608 conf=high
func (t *ccpaHTTPTransport) Stream(
	ctx context.Context,
	meta transports.CallMetadata,
	req *predpb.GenerateContentRequest,
) (transports.ProtoReceiver[*predpb.GenerateContentResponse], error) {
	var callURL string
	callCtx := context.WithValue(ctx, ccpaCallURLKey{}, &callURL)
	recv, err := t.inner.Stream(callCtx, meta, req)
	if err != nil {
		t.client.observeAIPolicyHardBlock(ctx, "stream", err)
		return nil, err
	}
	return &ccpaObservingReceiver{
		ProtoReceiver: recv,
		ctx:           ctx,
		client:        t.client,
		reqURL:        callURL,
	}, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*ccpaHTTPTransport).Unary @0x142d768e0 pclntab_size=512 conf=high
func (t *ccpaHTTPTransport) Unary(
	ctx context.Context,
	meta transports.CallMetadata,
	req *predpb.GenerateContentRequest,
) (*predpb.GenerateContentResponse, error) {
	var callURL string
	callCtx := context.WithValue(ctx, ccpaCallURLKey{}, &callURL)
	resp, err := t.inner.Unary(callCtx, meta, req)
	if err != nil {
		t.client.observeAIPolicyHardBlock(ctx, "http", err)
		return nil, err
	}
	if resp != nil {
		printDebugInfoFields(callURL, resp.GetTraceId(), "", t.client.isGoogleInternal, resp.GetResponse().GetResponseId())
	}
	return resp, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*ccpaHTTPTransport).ClassifyTransportError @0x142d76ae0 pclntab_size=256 conf=high
func (t *ccpaHTTPTransport) ClassifyTransportError(err error) transports.ClassifyErrorResult {
	if t.retryOnModelCapacityExhausted && err != nil {
		err = transports.WithCapacityRetryAllowed(err)
	}
	return t.inner.ClassifyTransportError(err)
}

// ccpaObservingReceiver wraps a CCPA stream receiver to emit debug trace/sherlog info on the
// first chunk and observe AI policy hard blocks on errors. Layout verified in typedump (size=64).
type ccpaObservingReceiver struct {
	transports.ProtoReceiver[*predpb.GenerateContentResponse]
	ctx              context.Context
	client           *CodeAssistClient
	reqURL           string
	printedDebugInfo bool
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*ccpaObservingReceiver).Recv @0x142d76be0 pclntab_size=352 conf=high
func (r *ccpaObservingReceiver) Recv() (*predpb.GenerateContentResponse, error) {
	resp, err := r.ProtoReceiver.Recv()
	if err != nil {
		if !errors.Is(err, io.EOF) {
			r.client.observeAIPolicyHardBlock(r.ctx, "stream", err)
		}
		return nil, err
	}
	if resp != nil && !r.printedDebugInfo {
		r.printedDebugInfo = true
		var sherlog string
		if hdr := r.ProtoReceiver.Header(); hdr != nil {
			sherlog = hdr.Get("x-goog-sherlog-Link")
		}
		printDebugInfoFields(r.reqURL, resp.GetTraceId(), sherlog, r.client.isGoogleInternal, resp.GetResponse().GetResponseId())
	}
	return resp, nil
}

// =============================================================================
// Non-Streaming GenerateContent Dispatch
// =============================================================================

// GenerateContent dispatches a unary GenerateContentRequest according to ResolveAuthMode.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GenerateContent @0x142d77c00 pclntab_size=960 conf=high
func (c *CodeAssistClient) GenerateContent(
	ctx context.Context,
	req *predpb.GenerateContentRequest,
	modelInfo *commonpb.ModelInfo,
) (*predpb.GenerateContentResponse, error) {
	if alias, ok := modelAliasMap[req.GetModel()]; ok {
		req.Model = alias
	}
	project, err := c.getCAICProject(ctx)
	if err != nil {
		return nil, err
	}
	req.Project = project

	mode, err := c.AuthProvider.ResolveAuthMode(ctx)
	if err != nil {
		return nil, err
	}

	switch mode {
	case AuthModeGateway:
		return c.GenerateContentFromGateway(ctx, req, modelInfo)
	case AuthModePersonalConsumer:
		if c.useAICodePredictionFlow() {
			resp, err := c.GenerateContentFromAICode(ctx, req, modelInfo)
			if err == nil || !c.isInAICodeScopeCooldown() {
				return resp, err
			}
			return c.generateContentFromCCPA(ctx, req)
		}
		return c.generateContentFromCCPA(ctx, req)
	case AuthModeBusinessAgentPlatformPayGo:
		return c.GenerateContentFromVertexAI(ctx, req, modelInfo)
	case AuthModeBusinessLicensedEnterprise:
		return c.GenerateContentFromBusinessAICode(ctx, req)
	default:
		return nil, constants.ErrNotLoggedIn
	}
}

// generateContentFromCCPA sends a unary GenerateContent call over ccpaHTTPTransport.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).generateContentFromCCPA @0x142d77fc0 pclntab_size=224 conf=high
func (c *CodeAssistClient) generateContentFromCCPA(ctx context.Context, req *predpb.GenerateContentRequest) (*predpb.GenerateContentResponse, error) {
	tr, err := c.newCCPAHTTPTransport()
	if err != nil {
		return nil, err
	}
	return tr.Unary(ctx, transports.CallMetadata{}, req)
}

// =============================================================================
// AICode Streaming & Unary Prediction
// =============================================================================

// openAICodeSSEStreamLeg opens a streaming SSE leg against <resolveAICodeBaseURL>/v1alpha:streamGenerateContent?alt=sse.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).openAICodeSSEStreamLeg @0x142d3c240 pclntab_size=1952 conf=high
// Closure func1 @0x142db35e0 folded inline.
func (c *CodeAssistClient) openAICodeSSEStreamLeg(
	ctx context.Context,
	req *predpb.GenerateContentRequest,
	modelInfo *commonpb.ModelInfo,
) (*sseStreamLeg, error) {
	ent, err := c.aicodeEntitlement(ctx)
	if err != nil {
		return nil, err
	}
	conv := &aicodeConverter{
		modelInfo:   modelInfo,
		entitlement: ent,
	}
	payload, extraHeaders, err := conv.ToRequestPayload(ctx, req)
	if err != nil {
		return nil, err
	}

	rawURL := fmt.Sprintf("%s/%s:streamGenerateContent", c.resolveAICodeBaseURL(ctx), aicodeAPIVersion)
	targetURL, err := addParamsToURL(rawURL, map[string]string{"alt": "sse"})
	if err != nil {
		return nil, err
	}
	log.V(2).InfoContextf(ctx, "Making AICode request to: %s", targetURL)

	httpReq, err := http.NewRequestWithContext(ctx, http.MethodPost, targetURL, bytes.NewReader(payload))
	if err != nil {
		return nil, err
	}
	c.setHeaders(httpReq)
	for k, v := range extraHeaders {
		httpReq.Header.Set(k, v)
	}
	c.maybeOverrideQuotaProject(ctx, httpReq)

	httpClient, tok, err := c.getAICodeHTTPClient(ctx)
	if err != nil {
		return nil, err
	}

	onChunk := func(resp *predpb.GenerateContentResponse, chunkErr error) {
		if chunkErr != nil {
			c.observeAICodeError(ctx, chunkErr, tok)
			return
		}
		if resp != nil {
			c.clearAICodeLocationBlocked(tok)
		}
	}

	leg, err := c.openSSEStreamLeg(ctx, httpClient, httpReq, conv, nil, onChunk)
	if err != nil {
		c.observeAICodeError(ctx, err, tok)
		return nil, err
	}
	return leg, nil
}

// GenerateContentFromAICode performs a unary POST to <resolveAICodeBaseURL>/v1alpha:generateContent.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GenerateContentFromAICode @0x142d3c9e0 pclntab_size=3360 conf=high
func (c *CodeAssistClient) GenerateContentFromAICode(
	ctx context.Context,
	req *predpb.GenerateContentRequest,
	modelInfo *commonpb.ModelInfo,
) (*predpb.GenerateContentResponse, error) {
	ent, err := c.aicodeEntitlement(ctx)
	if err != nil {
		return nil, err
	}
	conv := &aicodeConverter{
		modelInfo:   modelInfo,
		entitlement: ent,
	}
	payload, extraHeaders, err := conv.ToRequestPayload(ctx, req)
	if err != nil {
		return nil, fmt.Errorf("failed to convert CCPA request to AI Code request: %w", err)
	}

	targetURL := fmt.Sprintf("%s/%s:generateContent", c.resolveAICodeBaseURL(ctx), aicodeAPIVersion)
	log.V(2).InfoContextf(ctx, "Making AI Code request to: %s", targetURL)

	httpClient, tok, err := c.getAICodeHTTPClient(ctx)
	if err != nil {
		return nil, fmt.Errorf("failed to get HTTP client: %w", err)
	}

	httpReq, err := http.NewRequestWithContext(ctx, http.MethodPost, targetURL, bytes.NewReader(payload))
	if err != nil {
		return nil, fmt.Errorf("failed to create request: %w", err)
	}
	c.setHeaders(httpReq)
	for k, v := range extraHeaders {
		httpReq.Header.Set(k, v)
	}
	c.maybeOverrideQuotaProject(ctx, httpReq)

	resp, err := httpClient.Do(httpReq)
	if err != nil {
		return nil, fmt.Errorf("failed to make AI Code request: %w", err)
	}
	defer resp.Body.Close()
	printDebugInfo(httpReq, resp, c.isGoogleInternal)

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, fmt.Errorf("failed to read AI Code response body: %w", err)
	}
	if resp.StatusCode != http.StatusOK {
		c.observeAICodeHTTPRejection(ctx, resp.StatusCode, string(body), tok)
		httpErr := &utils.HTTPError{
			StatusCode:  resp.StatusCode,
			Body:        string(body),
			Response:    resp,
			SherlogLink: resp.Header.Get("x-goog-sherlog-Link"),
			TraceID:     resp.Header.Get("x-cloudaicompanion-trace-id"),
		}
		c.observeAIPolicyHardBlock(ctx, "http", httpErr)
		return nil, fmt.Errorf("failed to make AI Code GenerateContent request: %s, body: %s: %w", resp.Status, string(body), httpErr)
	}

	out, err := conv.ToGenerateContentResponse(ctx, string(body))
	if err != nil {
		return nil, fmt.Errorf("failed to convert AI Code response to CCPA GenerateContentResponse: %w", err)
	}
	c.clearAICodeLocationBlocked(tok)
	return out, nil
}

// =============================================================================
// Business AI Code (BAIC) Streaming & Unary Prediction
// =============================================================================

// openBusinessAICodeSSEStreamLeg opens an SSE stream to Business AI Code :streamGenerateContent?alt=sse.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).openBusinessAICodeSSEStreamLeg @0x142d62b60 pclntab_size=1984 conf=high
func (c *CodeAssistClient) openBusinessAICodeSSEStreamLeg(
	ctx context.Context,
	req *predpb.GenerateContentRequest,
	_ *commonpb.ModelInfo,
) (*sseStreamLeg, error) {
	ent, err := c.AuthProvider.GetEntitlement(ctx)
	if err != nil {
		return nil, err
	}
	conv := &baicodeConverter{entitlement: ent}
	payload, extraHeaders, err := conv.ToRequestPayload(ctx, req)
	if err != nil {
		return nil, err
	}

	targetURL, err := c.getBusinessAICodeResourceURL(ctx, "streamGenerateContent", map[string]string{"alt": "sse"})
	if err != nil {
		return nil, err
	}
	log.V(2).InfoContextf(ctx, "Making Business AI Code request to: %s", targetURL)

	httpClient, err := c.AuthProvider.GetHTTPClient(ctx, c.onTokenChanged)
	if err != nil {
		return nil, err
	}
	httpReq, err := http.NewRequestWithContext(ctx, http.MethodPost, targetURL, bytes.NewReader(payload))
	if err != nil {
		return nil, err
	}
	c.setHeaders(httpReq)
	for k, v := range extraHeaders {
		httpReq.Header.Set(k, v)
	}

	recorder := c.startBAICAttempt(ctx, httpReq, req.GetModel(), true)
	leg, err := c.openSSEStreamLeg(ctx, httpClient, httpReq, conv, recorder, nil)
	if err != nil {
		abandoned := errors.Is(context.Cause(ctx), errStreamClosed)
		recorder.finish(err, abandoned)
		return nil, err
	}
	return leg, nil
}

// GenerateContentFromBusinessAICode performs a unary POST to Business AI Code :generateContent.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GenerateContentFromBusinessAICode @0x142d63320 pclntab_size=4160 conf=high
func (c *CodeAssistClient) GenerateContentFromBusinessAICode(
	ctx context.Context,
	req *predpb.GenerateContentRequest,
) (*predpb.GenerateContentResponse, error) {
	ent, err := c.AuthProvider.GetEntitlement(ctx)
	if err != nil {
		return nil, fmt.Errorf("failed to get entitlement: %w", err)
	}
	conv := &baicodeConverter{entitlement: ent}
	payload, extraHeaders, err := conv.ToRequestPayload(ctx, req)
	if err != nil {
		return nil, fmt.Errorf("failed to convert CCPA request to Business AI Code request: %w", err)
	}

	targetURL, err := c.getBusinessAICodeResourceURL(ctx, "generateContent", nil)
	if err != nil {
		return nil, fmt.Errorf("failed to create Business AI Code URL: %w", err)
	}
	log.V(2).InfoContextf(ctx, "Making Business AI Code request to: %s", targetURL)

	httpClient, err := c.AuthProvider.GetHTTPClient(ctx, c.onTokenChanged)
	if err != nil {
		return nil, fmt.Errorf("failed to get HTTP client: %w", err)
	}
	httpReq, err := http.NewRequestWithContext(ctx, http.MethodPost, targetURL, bytes.NewReader(payload))
	if err != nil {
		return nil, fmt.Errorf("failed to create request: %w", err)
	}
	c.setHeaders(httpReq)
	for k, v := range extraHeaders {
		httpReq.Header.Set(k, v)
	}

	recorder := c.startBAICAttempt(ctx, httpReq, req.GetModel(), false)
	resp, err := httpClient.Do(httpReq)
	if err != nil {
		recorder.finish(err, false)
		return nil, fmt.Errorf("failed to make Business AI Code request: %w", err)
	}
	defer resp.Body.Close()
	printDebugInfo(httpReq, resp, c.isGoogleInternal)

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		recorder.finish(err, false)
		return nil, fmt.Errorf("failed to read Business AI Code response body: %w", err)
	}
	if resp.StatusCode != http.StatusOK {
		httpErr := &utils.HTTPError{
			StatusCode:  resp.StatusCode,
			Body:        string(body),
			Response:    resp,
			SherlogLink: resp.Header.Get("x-goog-sherlog-Link"),
			TraceID:     resp.Header.Get("x-cloudaicompanion-trace-id"),
		}
		recorder.finish(httpErr, false)
		c.observeAIPolicyHardBlock(ctx, "http", httpErr)
		return nil, httpErr
	}

	out, err := conv.ToGenerateContentResponse(ctx, string(body))
	if err != nil {
		recorder.finish(err, false)
		return nil, fmt.Errorf("failed to convert Business AI Code response to CCPA GenerateContentResponse: %w", err)
	}
	recorder.observe(out, nil)
	recorder.finish(nil, false)
	return out, nil
}

// isForbiddenHTTPError reports whether err wraps a *utils.HTTPError with StatusCode 403.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.isForbiddenHTTPError @0x142d66b00 pclntab_size=160 conf=high
func isForbiddenHTTPError(err error) bool {
	var httpErr *utils.HTTPError
	return errors.As(err, &httpErr) && httpErr != nil && httpErr.StatusCode == http.StatusForbidden
}

// =============================================================================
// Gateway Streaming & Unary Prediction
// =============================================================================

// isOpenAIGateway reports whether authProvider uses the OpenAI wire protocol (or modelInfo specifies OpenAI).
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.isOpenAIGateway @0x142d78a80 pclntab_size=224 conf=high
func isOpenAIGateway(authProvider AuthProvider, modelInfo *commonpb.ModelInfo) bool {
	if wp, ok := authProvider.(WireProtocolProvider); ok {
		if proto := strings.TrimSpace(wp.GetWireProtocol()); proto != "" {
			return strings.EqualFold(proto, "openai")
		}
	}
	if modelInfo != nil {
		return modelInfo.GetApiProvider() == commonpb.APIProvider_API_PROVIDER_OPENAI_VERTEX
	}
	return false
}

// setToolResultRoleToUser rewrites function-response content roles to "user" for Gateway compatibility.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.setToolResultRoleToUser @0x142d78b60 pclntab_size=224 conf=high
func setToolResultRoleToUser(req *aiplatformpb.GenerateContentRequest) {
	if req == nil {
		return
	}
	for _, content := range req.GetContents() {
		if content == nil {
			continue
		}
		for _, part := range content.GetParts() {
			if part.GetFunctionResponse() != nil {
				content.Role = "user"
				break
			}
		}
	}
}

// buildGatewayHTTPRequest builds the HTTP request, HTTP client, and ContentConverter for Gateway calls.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).buildGatewayHTTPRequest @0x142d78c40 pclntab_size=2528 conf=high
func (c *CodeAssistClient) buildGatewayHTTPRequest(
	ctx context.Context,
	req *predpb.GenerateContentRequest,
	modelInfo *commonpb.ModelInfo,
	streaming bool,
) (*http.Client, *http.Request, ContentConverter, error) {
	modelID := modelInfo.GetVertexModelId()
	if modelID == "" {
		modelID = geminimodels.ChatModelID(modelInfo.GetModelName())
	}
	if modelID == "" {
		modelID = modelInfo.GetModelName()
	}
	if modelID == "" {
		return nil, nil, nil, errors.New("could not determine model for Gateway request: model name is empty")
	}

	effectiveInfo := &commonpb.ModelInfo{}
	if modelInfo != nil {
		effectiveInfo = proto.Clone(modelInfo).(*commonpb.ModelInfo)
	}
	effectiveInfo.VertexModelId = modelID
	openAIGW := isOpenAIGateway(c.AuthProvider, effectiveInfo)
	if openAIGW {
		effectiveInfo.ApiProvider = commonpb.APIProvider_API_PROVIDER_OPENAI_VERTEX
	}

	clonedReq := proto.Clone(req).(*predpb.GenerateContentRequest)
	if inner := clonedReq.GetRequest(); inner != nil {
		setToolResultRoleToUser(inner)
		inner.SessionId = ""
	}

	var conv ContentConverter
	switch effectiveInfo.GetApiProvider() {
	case commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX:
		conv = &anthropicConverter{
			modelInfo:    effectiveInfo,
			forStreaming: streaming,
		}
	case commonpb.APIProvider_API_PROVIDER_OPENAI_VERTEX:
		conv = &openaiConverter{
			modelInfo:    effectiveInfo,
			forStreaming: streaming,
		}
	case commonpb.APIProvider_API_PROVIDER_OPENAI_RESPONSES_VERTEX:
		conv = &openaiResponsesConverter{
			modelInfo:    effectiveInfo,
			forStreaming: streaming,
		}
	default:
		conv = &geminiConverter{
			modelInfo: effectiveInfo,
		}
	}

	payload, extraHeaders, err := conv.ToRequestPayload(ctx, clonedReq)
	if err != nil {
		return nil, nil, nil, err
	}

	baseURL := strings.TrimRight(c.AuthProvider.GetEndpointURL(ctx), "/")
	var targetURL string
	if openAIGW {
		if strings.HasSuffix(baseURL, "/v1") {
			targetURL = baseURL + "/chat/completions"
		} else {
			targetURL = baseURL + "/v1/chat/completions"
		}
	} else if streaming {
		targetURL = fmt.Sprintf("%s/v1beta/models/%s:streamGenerateContent?alt=sse", baseURL, modelID)
	} else {
		targetURL = fmt.Sprintf("%s/v1beta/models/%s:generateContent", baseURL, modelID)
	}

	if streaming {
		log.InfoContextf(ctx, "Making Gateway streaming request to: %s", targetURL)
	} else {
		log.InfoContextf(ctx, "Making Gateway request to: %s", targetURL)
	}

	httpClient, err := c.AuthProvider.GetHTTPClient(ctx, c.onTokenChanged)
	if err != nil {
		return nil, nil, nil, err
	}
	httpReq, err := http.NewRequestWithContext(ctx, http.MethodPost, targetURL, bytes.NewReader(payload))
	if err != nil {
		return nil, nil, nil, err
	}
	httpReq.Header.Set("Content-Type", "application/json")
	httpReq.ContentLength = int64(len(payload))
	for k, v := range extraHeaders {
		httpReq.Header.Set(k, v)
	}
	c.AuthProvider.SetHTTPHeaders(httpReq)
	return httpClient, httpReq, conv, nil
}

// openGatewaySSEStreamLeg opens an SSE stream leg to a configured LLM Gateway.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).openGatewaySSEStreamLeg @0x142d79620 pclntab_size=160 conf=high
func (c *CodeAssistClient) openGatewaySSEStreamLeg(
	ctx context.Context,
	req *predpb.GenerateContentRequest,
	modelInfo *commonpb.ModelInfo,
) (*sseStreamLeg, error) {
	httpClient, httpReq, conv, err := c.buildGatewayHTTPRequest(ctx, req, modelInfo, true)
	if err != nil {
		return nil, err
	}
	return c.openSSEStreamLeg(ctx, httpClient, httpReq, conv, nil, nil)
}

// GenerateContentFromGateway sends a non-streaming request to a configured LLM Gateway.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GenerateContentFromGateway @0x142d796c0 pclntab_size=1088 conf=high
func (c *CodeAssistClient) GenerateContentFromGateway(
	ctx context.Context,
	req *predpb.GenerateContentRequest,
	modelInfo *commonpb.ModelInfo,
) (*predpb.GenerateContentResponse, error) {
	httpClient, httpReq, conv, err := c.buildGatewayHTTPRequest(ctx, req, modelInfo, false)
	if err != nil {
		return nil, err
	}
	resp, err := httpClient.Do(httpReq)
	if err != nil {
		return nil, wrapVertexErrorToUserFacing(err)
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, err
	}
	if resp.StatusCode != http.StatusOK {
		httpErr := &utils.HTTPError{
			StatusCode:  resp.StatusCode,
			Body:        string(body),
			Response:    resp,
			SherlogLink: resp.Header.Get("x-goog-sherlog-Link"),
			TraceID:     resp.Header.Get("x-cloudaicompanion-trace-id"),
		}
		return nil, wrapVertexErrorToUserFacing(fmt.Errorf("failed to generate content: %s, body: %s: %w", resp.Status, string(body), httpErr))
	}
	return conv.ToGenerateContentResponse(ctx, string(body))
}

// =============================================================================
// SSE Scanner, Idle Timeout, In-Band Error Decoding & Generic Stream Plumbing
// =============================================================================

type inBandSSEErrorEnvelope struct {
	Error *struct {
		Code    int    `json:"code"`
		Message string `json:"message"`
		Status  string `json:"status"`
	} `json:"error"`
}

// decodeInBandSSEError decodes a JSON `{"error": {...}}` object delivered inside an SSE data frame.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.decodeInBandSSEError @0x142da0aa0 pclntab_size=512 conf=high
func decodeInBandSSEError(raw string, hdr http.Header) (error, bool) {
	trimmed := strings.TrimSpace(raw)
	if !strings.HasPrefix(trimmed, "{") {
		return nil, false
	}
	var env inBandSSEErrorEnvelope
	if err := json.Unmarshal([]byte(trimmed), &env); err != nil {
		return fmt.Errorf("decoding in-band SSE JSON error: %w", err), false
	}
	if env.Error == nil {
		return nil, false
	}
	statusCode := env.Error.Code
	if statusCode == 0 {
		statusCode = http.StatusInternalServerError
	}
	httpErr := &utils.HTTPError{
		StatusCode: statusCode,
		Body:       trimmed,
	}
	if hdr != nil {
		httpErr.SherlogLink = hdr.Get("x-goog-sherlog-Link")
		httpErr.TraceID = hdr.Get("x-cloudaicompanion-trace-id")
	}
	return httpErr, true
}

// checkInBandSSEError checks a raw SSE data payload for an embedded JSON error object.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.checkInBandSSEError @0x142d8cec0 pclntab_size=192 conf=high
func checkInBandSSEError(raw string, hdr http.Header) error {
	if err, isErr := decodeInBandSSEError(raw, hdr); isErr {
		return err
	}
	return nil
}

// idleTimeoutReadCloser cancels streamCtx with context.DeadlineExceeded if no Read returns
// within idleTimeout. Layout verified in typedump (size=112).
type idleTimeoutReadCloser struct {
	rc          io.ReadCloser
	parentCtx   context.Context
	streamCtx   context.Context
	cancel      context.CancelCauseFunc
	mu          sync.Mutex
	timer       *time.Timer
	closed      bool
	closeOnce   sync.Once
	closeErr    error
	idleTimeout time.Duration
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*idleTimeoutReadCloser).Read @0x142da2e20 pclntab_size=544 conf=high
func (r *idleTimeoutReadCloser) Read(p []byte) (int, error) {
	r.mu.Lock()
	if r.closed {
		r.mu.Unlock()
		return 0, io.EOF
	}
	if r.timer != nil && r.idleTimeout > 0 {
		r.timer.Reset(r.idleTimeout)
	}
	r.mu.Unlock()

	n, err := r.rc.Read(p)

	r.mu.Lock()
	if r.timer != nil && err != nil {
		r.timer.Stop()
	}
	r.mu.Unlock()

	if err != nil && r.parentCtx != nil && r.parentCtx.Err() == nil && errors.Is(context.Cause(r.streamCtx), context.DeadlineExceeded) {
		return n, context.DeadlineExceeded
	}
	return n, err
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*idleTimeoutReadCloser).Close @0x142da3040 pclntab_size=224 conf=high
// Closure func1 @0x142db9a40 folded inline.
func (r *idleTimeoutReadCloser) Close() error {
	r.closeOnce.Do(func() {
		r.mu.Lock()
		r.closed = true
		if r.timer != nil {
			r.timer.Stop()
		}
		r.mu.Unlock()
		if r.cancel != nil {
			r.cancel(nil)
		}
		if r.rc != nil {
			r.closeErr = r.rc.Close()
		}
	})
	return r.closeErr
}

// scan is a bufio.SplitFunc splitting SSE streams on "\r\n\r\n" or "\n\n".
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.scan @0x142da3120 pclntab_size=480 conf=high
func scan(data []byte, atEOF bool) (advance int, token []byte, err error) {
	if atEOF && len(data) == 0 {
		return 0, nil, nil
	}
	idxLF := bytes.Index(data, []byte("\n\n"))
	idxCRLF := bytes.Index(data, []byte("\r\n\r\n"))
	switch {
	case idxLF >= 0 && (idxCRLF < 0 || idxLF < idxCRLF):
		return idxLF + 2, data[:idxLF], nil
	case idxCRLF >= 0:
		return idxCRLF + 4, data[:idxCRLF], nil
	}
	if atEOF {
		return len(data), data, nil
	}
	return 0, nil, nil
}

// sseChunkScanner incrementally scans and converts SSE frames using a ContentConverter.
// Layout verified in typedump (size=72).
type sseChunkScanner struct {
	ctx              context.Context
	scanner          *bufio.Scanner
	header           http.Header
	converter        ContentConverter
	printDebugInfo   func(*predpb.GenerateContentResponse)
	wrapErr          func(error) error
	printedDebugInfo bool
	receivedChunk    bool
	done             bool
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*sseChunkScanner).nextChunk @0x142da3300 pclntab_size=1888 conf=high
func (s *sseChunkScanner) nextChunk() (*predpb.GenerateContentResponse, error) {
	if s.done {
		return nil, io.EOF
	}
	for s.scanner.Scan() {
		raw := s.scanner.Text()
		chunk := toStreamResponseChunk(raw)
		if chunk.DataChunk == "" {
			continue
		}
		log.V(2).InfoContextf(s.ctx, "Cortex API Chunk: %s\n", chunk.DataChunk)
		if chunk.DataChunk == "[DONE]" {
			s.done = true
			return nil, io.EOF
		}

		// Detect in-band JSON error objects before handing to converter.
		if err, isErr := decodeInBandSSEError(chunk.DataChunk, s.header); isErr {
			s.done = true
			if s.wrapErr != nil {
				err = s.wrapErr(err)
			}
			if s.receivedChunk {
				err = transports.MarkMidStream(err)
			}
			return nil, err
		}

		resp, err := s.converter.ToStreamGenerateContentResponse(s.ctx, chunk)
		if err != nil {
			s.done = true
			if s.wrapErr != nil {
				err = s.wrapErr(err)
			}
			if s.receivedChunk {
				err = transports.MarkMidStream(err)
			}
			return nil, err
		}
		if resp == nil {
			continue
		}
		s.receivedChunk = true
		if !s.printedDebugInfo && s.printDebugInfo != nil {
			s.printedDebugInfo = true
			s.printDebugInfo(resp)
		}
		return resp, nil
	}

	s.done = true
	if err := s.scanner.Err(); err != nil {
		wrapped := fmt.Errorf("stream reading error: %w", err)
		if s.wrapErr != nil {
			wrapped = s.wrapErr(wrapped)
		}
		if s.receivedChunk {
			wrapped = transports.MarkMidStream(wrapped)
		}
		return nil, wrapped
	}
	return nil, io.EOF
}

// sseStreamLeg implements transports.ProtoReceiver[*predpb.GenerateContentResponse] for
// non-CCPA SSE backends (AICode, Business AI Code, Vertex AI, Gateway).
// Layout verified in typedump (size=168).
type sseStreamLeg struct {
	closeOnce sync.Once
	closeErr  error
	client    *CodeAssistClient
	rc        io.ReadCloser
	hdr       http.Header
	sc        sseChunkScanner
	mu        sync.Mutex
	closed    bool
	eof       bool
	failed    bool
	recorder  *baicAttemptRecorder
	onChunk   func(*predpb.GenerateContentResponse, error)
}

var _ transports.ProtoReceiver[*predpb.GenerateContentResponse] = (*sseStreamLeg)(nil)

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*sseStreamLeg).Header @0x142da3b00 pclntab_size=32 conf=high
func (l *sseStreamLeg) Header() http.Header {
	return l.hdr
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*sseStreamLeg).Close @0x142da3b20 pclntab_size=96 conf=high
// Closure func1 @0x142db9ae0 folded inline.
func (l *sseStreamLeg) Close() error {
	l.closeOnce.Do(func() {
		l.mu.Lock()
		l.closed = true
		eof := l.eof
		failed := l.failed
		l.mu.Unlock()
		if l.rc != nil {
			l.closeErr = l.rc.Close()
		}
		if l.recorder != nil && !eof && !failed {
			l.recorder.finish(nil, true)
		}
	})
	return l.closeErr
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*sseStreamLeg).readChunk @0x142da3b80 pclntab_size=1152 conf=high
func (l *sseStreamLeg) readChunk() (*predpb.GenerateContentResponse, error) {
	resp, err := l.sc.nextChunk()
	if err != nil {
		if errors.Is(err, io.EOF) {
			l.mu.Lock()
			l.eof = true
			l.mu.Unlock()
			if l.recorder != nil {
				l.recorder.finish(nil, false)
			}
			return nil, io.EOF
		}
		l.mu.Lock()
		l.failed = true
		l.mu.Unlock()
		if l.onChunk != nil {
			l.onChunk(nil, err)
		}
		if l.recorder != nil {
			abandoned := errors.Is(context.Cause(l.sc.ctx), errStreamClosed)
			l.recorder.finish(err, abandoned)
		}
		if l.client != nil {
			l.client.observeAIPolicyHardBlock(l.sc.ctx, "stream", err)
		}
		return nil, err
	}
	if l.recorder != nil {
		l.recorder.observe(resp, nil)
	}
	if l.onChunk != nil {
		l.onChunk(resp, nil)
	}
	return resp, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*sseStreamLeg).Recv @0x142da4000 pclntab_size=96 conf=high
func (l *sseStreamLeg) Recv() (*predpb.GenerateContentResponse, error) {
	resp, err := l.readChunk()
	if err != nil {
		_ = l.Close()
		return nil, err
	}
	return resp, nil
}

// responseStream wraps a scanned HTTP streaming response body.
type responseStream[T any] struct {
	r  *bufio.Scanner
	rc io.ReadCloser
	h  http.Header
}

func (s *responseStream[T]) close() error {
	if s == nil || s.rc == nil {
		return nil
	}
	return s.rc.Close()
}

// sendStreamRequestWithIdleTimeout sends an HTTP streaming request guarded by an idle timeout
// timer and returns a responseStream whose scanner splits on SSE boundaries.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.sendStreamRequestWithIdleTimeout @0x142dbfc80..@0x142dc34a0 conf=high
// Closure func1 @0x142dbc1e0 folded inline.
func sendStreamRequestWithIdleTimeout[T any](
	ctx context.Context,
	httpClient *http.Client,
	req *http.Request,
	idleTimeout time.Duration,
) (*responseStream[T], error) {
	streamCtx, cancel := context.WithCancelCause(ctx)
	reqWithCtx := req.WithContext(streamCtx)

	var timer *time.Timer
	if idleTimeout > 0 {
		timer = time.AfterFunc(idleTimeout, func() {
			cancel(context.DeadlineExceeded)
		})
	}

	resp, err := httpClient.Do(reqWithCtx)
	if err != nil {
		if timer != nil {
			timer.Stop()
		}
		cancel(nil)
		if ctx.Err() == nil && errors.Is(context.Cause(streamCtx), context.DeadlineExceeded) {
			return nil, context.DeadlineExceeded
		}
		return nil, err
	}

	if resp.StatusCode != http.StatusOK {
		if timer != nil {
			timer.Stop()
		}
		body, _ := io.ReadAll(resp.Body)
		_ = resp.Body.Close()
		cancel(nil)
		return nil, &utils.HTTPError{
			StatusCode:  resp.StatusCode,
			Body:        string(body),
			Response:    resp,
			SherlogLink: resp.Header.Get("x-goog-sherlog-Link"),
			TraceID:     resp.Header.Get("x-cloudaicompanion-trace-id"),
		}
	}

	rc := &idleTimeoutReadCloser{
		rc:          resp.Body,
		parentCtx:   ctx,
		streamCtx:   streamCtx,
		cancel:      cancel,
		timer:       timer,
		idleTimeout: idleTimeout,
	}
	sc := bufio.NewScanner(rc)
	sc.Buffer(make([]byte, 0, sseInitBufferBytes), sseMaxBufferBytes)
	sc.Split(scan)

	return &responseStream[T]{
		r:  sc,
		rc: rc,
		h:  resp.Header,
	}, nil
}

// sendStreamRequest sends an SSE HTTP stream request without an idle timeout.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.sendStreamRequest @0x142dc34c0..@0x142dc3b40 conf=high
func sendStreamRequest[T any](
	ctx context.Context,
	httpClient *http.Client,
	req *http.Request,
) (*responseStream[T], error) {
	return sendStreamRequestWithIdleTimeout[T](ctx, httpClient, req, 0)
}

// deserializeStreamResponse reads SSE data frames from rs and unmarshals each via unmarshalFn.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.deserializeStreamResponse @0x142dc35e0..@0x142dc3c60 conf=high
func deserializeStreamResponse[T any](
	rs *responseStream[T],
	unmarshalFn func(data []byte) (T, error),
	onItem func(T) error,
) error {
	defer rs.close()
	for rs.r.Scan() {
		chunk := toStreamResponseChunk(rs.r.Text())
		if chunk.DataChunk == "" || chunk.DataChunk == "[DONE]" {
			continue
		}
		if err := checkInBandSSEError(chunk.DataChunk, rs.h); err != nil {
			return err
		}
		item, err := unmarshalFn([]byte(chunk.DataChunk))
		if err != nil {
			return err
		}
		if err := onItem(item); err != nil {
			return err
		}
	}
	return rs.r.Err()
}

// openSSEStreamLeg sends an SSE streaming request with streamIdleTimeout and constructs an sseStreamLeg.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).openSSEStreamLeg @0x142da4060 pclntab_size=832 conf=high
// Closure func1 @0x142db9c20 folded inline.
func (c *CodeAssistClient) openSSEStreamLeg(
	ctx context.Context,
	httpClient *http.Client,
	req *http.Request,
	conv ContentConverter,
	recorder *baicAttemptRecorder,
	onChunk func(*predpb.GenerateContentResponse, error),
) (*sseStreamLeg, error) {
	rs, err := sendStreamRequestWithIdleTimeout[predpb.GenerateContentResponse](ctx, httpClient, req, streamIdleTimeout)
	if err != nil {
		c.observeAIPolicyHardBlock(ctx, "stream", err)
		return nil, err
	}
	reqURL := req.URL.String()
	hdr := rs.h
	return &sseStreamLeg{
		client:   c,
		rc:       rs.rc,
		hdr:      hdr,
		recorder: recorder,
		onChunk:  onChunk,
		sc: sseChunkScanner{
			ctx:       ctx,
			scanner:   rs.r,
			header:    hdr,
			converter: conv,
			printDebugInfo: func(resp *predpb.GenerateContentResponse) {
				var sherlog string
				if hdr != nil {
					sherlog = hdr.Get("x-goog-sherlog-Link")
				}
				printDebugInfoFields(reqURL, resp.GetTraceId(), sherlog, c.isGoogleInternal, resp.GetResponse().GetResponseId())
			},
		},
	}, nil
}

// extractStatusFromHTTPError extracts a google.rpc.Status proto from an HTTP error JSON body.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.extractStatusFromHTTPError @0x142dac8a0 pclntab_size=352 conf=high
func extractStatusFromHTTPError(body string) *statuspb.Status {
	var wrapper struct {
		Error json.RawMessage `json:"error"`
	}
	if err := json.Unmarshal([]byte(body), &wrapper); err != nil || len(wrapper.Error) == 0 {
		return nil
	}
	st := &statuspb.Status{}
	if err := (protojson.UnmarshalOptions{DiscardUnknown: true}).Unmarshal(wrapper.Error, st); err != nil {
		return nil
	}
	return st
}

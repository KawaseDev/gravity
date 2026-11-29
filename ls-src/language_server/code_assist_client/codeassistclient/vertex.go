package codeassistclient

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"slices"
	"strings"
	"sync"
	"time"

	"google.golang.org/protobuf/proto"

	"lsrestored/cortex/utils"
	aiplatformpb "lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	toolpb "lsrestored/gen/google/cloud/aiplatform/master/tool_go_proto"
	predpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/models/model_config"
)

const (
	vertexAPIVersion            = "v1"
	vertex3PProbePurpose        = "antigravity-model-availability-probe"
	vertex3PProbeTimeout        = 5 * time.Second
	vertex3PProbeCacheTTL       = 2 * time.Hour // 0x68c61714000 ns
	vertex3PProbeMaxConcurrency = 8
)

// wrapVertexErrorToUserFacing maps Vertex AI / Gateway HTTP errors to a UserFacingError,
// replacing Vertex 404 model-path errors with the enterprise location-support guidance message.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.wrapVertexErrorToUserFacing @0x142daca00 pclntab_size=576 conf=high
func wrapVertexErrorToUserFacing(err error) error {
	if err == nil {
		return nil
	}
	var httpErr *utils.HTTPError
	if !errors.As(err, &httpErr) || httpErr == nil {
		return err
	}
	msg := utils.CustomUserErrorMessageFromHTTPError(httpErr)
	if msg == "" {
		if st := extractStatusFromHTTPError(httpErr.Body); st != nil {
			if st.GetCode() == http.StatusNotFound && vertexModelPathRe != nil && vertexModelPathRe.MatchString(st.GetMessage()) {
				msg = "Selected model is not supported in the selected location. For a full list of available locations and deployment endpoints, please refer to Antigravity documentation at https://antigravity.google/docs/enterprise."
			} else {
				msg = st.GetMessage()
			}
		}
	}
	if msg == "" {
		msg = "Agent execution terminated due to error."
	}
	return &utils.UserFacingError{
		Err:     err,
		Message: msg,
	}
}

// newVertexConverter selects the ContentConverter for a Vertex AI APIProvider.
func newVertexConverter(modelInfo *commonpb.ModelInfo, streaming bool) (ContentConverter, error) {
	switch modelInfo.GetApiProvider() {
	case commonpb.APIProvider_API_PROVIDER_GOOGLE_VERTEX:
		return &geminiConverter{modelInfo: modelInfo}, nil
	case commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX:
		return &anthropicConverter{
			modelInfo:    modelInfo,
			forStreaming: streaming,
			blockBinding: true,
		}, nil
	case commonpb.APIProvider_API_PROVIDER_OPENAI_VERTEX:
		return &openaiConverter{
			modelInfo:    modelInfo,
			forStreaming: streaming,
		}, nil
	case commonpb.APIProvider_API_PROVIDER_OPENAI_RESPONSES_VERTEX:
		return &openaiResponsesConverter{
			modelInfo:    modelInfo,
			forStreaming: streaming,
		}, nil
	default:
		return nil, fmt.Errorf("unsupported API provider: %v", modelInfo.GetApiProvider())
	}
}

// openVertexAISSEStreamLeg opens an SSE streaming leg directly to Vertex AI (PayGo mode).
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).openVertexAISSEStreamLeg @0x142dacc40 pclntab_size=1664 conf=high
func (c *CodeAssistClient) openVertexAISSEStreamLeg(
	ctx context.Context,
	req *predpb.GenerateContentRequest,
	modelInfo *commonpb.ModelInfo,
) (*sseStreamLeg, error) {
	conv, err := newVertexConverter(modelInfo, true)
	if err != nil {
		return nil, err
	}
	payload, extraHeaders, err := conv.ToRequestPayload(ctx, req)
	if err != nil {
		return nil, err
	}
	targetURL, err := c.vertexURL(ctx, modelInfo, true)
	if err != nil {
		return nil, err
	}
	log.V(2).InfoContextf(ctx, "Making Vertex AI request to: %s", targetURL)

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
	addInternalVertexMetadataHeader(httpReq, c.isProdEnv(ctx))
	c.addServiceTierHeader(ctx, httpReq)
	addVertexAILabelsHeader(httpReq, modelInfo)

	leg, err := c.openSSEStreamLeg(ctx, httpClient, httpReq, conv, nil, nil)
	if err != nil {
		return nil, wrapVertexErrorToUserFacing(err)
	}
	leg.sc.wrapErr = wrapVertexErrorToUserFacing
	return leg, nil
}

// vertexURL constructs the full HTTPS Vertex AI URL for modelInfo, including ?alt=sse when
// streaming Gemini or Anthropic models.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).vertexURL @0x142dad740 pclntab_size=704 conf=high
func (c *CodeAssistClient) vertexURL(ctx context.Context, modelInfo *commonpb.ModelInfo, streaming bool) (string, error) {
	project, location, err := c.getAndValidateProjectAndLocation(ctx)
	if err != nil {
		return "", err
	}
	path, err := vertexURLPath(modelInfo, project, location, streaming)
	if err != nil {
		return "", err
	}
	u := &url.URL{
		Scheme: "https",
		Host:   urlHostForLocation("aiplatform", location),
		Path:   "/" + path,
	}
	if streaming {
		switch modelInfo.GetApiProvider() {
		case commonpb.APIProvider_API_PROVIDER_GOOGLE_VERTEX,
			commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX:
			q := url.Values{}
			q.Set("alt", "sse")
			u.RawQuery = q.Encode()
		}
	}
	return u.String(), nil
}

// vertexURLPath computes "v1/projects/<project>/locations/<location>/<endpoint><method>".
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.vertexURLPath @0x142dada00 pclntab_size=1120 conf=high
func vertexURLPath(modelInfo *commonpb.ModelInfo, project, location string, streaming bool) (string, error) {
	ep, err := modelEndpoint(modelInfo)
	if err != nil {
		return "", err
	}
	var fullEndpoint string
	provider := modelInfo.GetApiProvider()
	if streaming {
		switch provider {
		case commonpb.APIProvider_API_PROVIDER_GOOGLE_VERTEX:
			fullEndpoint = ep + ":streamGenerateContent"
		case commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX:
			fullEndpoint = ep + ":streamRawPredict"
		case commonpb.APIProvider_API_PROVIDER_OPENAI_VERTEX:
			fullEndpoint = ep + "chat/completions"
		case commonpb.APIProvider_API_PROVIDER_OPENAI_RESPONSES_VERTEX:
			fullEndpoint = ep + "/v1/responses"
		default:
			return "", fmt.Errorf("unsupported API provider for streaming method: %v", provider)
		}
	} else {
		switch provider {
		case commonpb.APIProvider_API_PROVIDER_GOOGLE_VERTEX:
			fullEndpoint = ep + ":generateContent"
		case commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX:
			fullEndpoint = ep + ":rawPredict"
		case commonpb.APIProvider_API_PROVIDER_OPENAI_VERTEX:
			fullEndpoint = ep + "chat/completions"
		case commonpb.APIProvider_API_PROVIDER_OPENAI_RESPONSES_VERTEX:
			fullEndpoint = ep + "/v1/responses"
		default:
			return "", fmt.Errorf("unsupported API provider for non-streaming method: %v", provider)
		}
	}
	return fmt.Sprintf("%s/projects/%s/locations/%s/%s", vertexAPIVersion, project, location, fullEndpoint), nil
}

// modelEndpoint computes the publisher/endpoint path suffix for Vertex AI providers.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.modelEndpoint @0x142dade60 pclntab_size=480 conf=high
func modelEndpoint(modelInfo *commonpb.ModelInfo) (string, error) {
	id := vertexModelID(modelInfo)
	if id == "" {
		return "", fmt.Errorf("Could not determine Vertex model ID")
	}
	switch modelInfo.GetApiProvider() {
	case commonpb.APIProvider_API_PROVIDER_GOOGLE_VERTEX:
		return "publishers/google/models/" + id, nil
	case commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX:
		return "publishers/anthropic/models/" + id, nil
	case commonpb.APIProvider_API_PROVIDER_OPENAI_VERTEX:
		return "endpoints/openapi/", nil
	case commonpb.APIProvider_API_PROVIDER_OPENAI_RESPONSES_VERTEX:
		return "publishers/openai", nil
	default:
		return "", fmt.Errorf("unsupported API provider: %v", modelInfo.GetApiProvider())
	}
}

// vertexModelID returns VERTEX_AI_MODEL if set, otherwise modelInfo.VertexModelId.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.vertexModelID @0x142dae040 pclntab_size=192 conf=high
func vertexModelID(modelInfo *commonpb.ModelInfo) string {
	if env := os.Getenv("VERTEX_AI_MODEL"); env != "" {
		return env
	}
	return modelInfo.GetVertexModelId()
}

// convertToVertexV1 clones req.Request, strips tool call/response IDs, merges function declarations
// into a single Tool for Gemini 2.5 models, and stamps Vertex AI labels.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.convertToVertexV1 @0x142dae100 pclntab_size=1440 conf=high
func convertToVertexV1(req *predpb.GenerateContentRequest, modelInfo *commonpb.ModelInfo) (*aiplatformpb.GenerateContentRequest, error) {
	if req.GetRequest() == nil {
		return nil, fmt.Errorf("nil request")
	}
	cloned := proto.Clone(req.GetRequest()).(*aiplatformpb.GenerateContentRequest)
	for _, content := range cloned.GetContents() {
		for _, part := range content.GetParts() {
			if fc := part.GetFunctionCall(); fc != nil {
				fc.Id = ""
			}
			if fr := part.GetFunctionResponse(); fr != nil {
				fr.Id = ""
			}
		}
	}

	if strings.Contains(vertexModelID(modelInfo), "gemini-2.5") {
		var mergedDecls []*toolpb.FunctionDeclaration
		var otherTools []*toolpb.Tool
		for _, t := range cloned.GetTools() {
			if t == nil {
				continue
			}
			if len(t.GetFunctionDeclarations()) > 0 {
				mergedDecls = append(mergedDecls, t.GetFunctionDeclarations()...)
			} else {
				otherTools = append(otherTools, t)
			}
		}
		if len(mergedDecls) > 0 {
			newTools := make([]*toolpb.Tool, 0, len(otherTools)+1)
			newTools = append(newTools, &toolpb.Tool{FunctionDeclarations: mergedDecls})
			newTools = append(newTools, otherTools...)
			cloned.Tools = newTools
		} else {
			cloned.Tools = otherTools
		}
	}

	setVertexAILabels(cloned)
	return cloned, nil
}

// GenerateContentFromVertexAI performs a unary Vertex AI generation call.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GenerateContentFromVertexAI @0x142daf280 pclntab_size=2048 conf=high
func (c *CodeAssistClient) GenerateContentFromVertexAI(
	ctx context.Context,
	req *predpb.GenerateContentRequest,
	modelInfo *commonpb.ModelInfo,
) (*predpb.GenerateContentResponse, error) {
	conv, err := newVertexConverter(modelInfo, false)
	if err != nil {
		return nil, err
	}
	payload, extraHeaders, err := conv.ToRequestPayload(ctx, req)
	if err != nil {
		return nil, err
	}
	targetURL, err := c.vertexURL(ctx, modelInfo, false)
	if err != nil {
		return nil, err
	}
	log.V(2).InfoContextf(ctx, "Making Vertex AI request to: %s", targetURL)

	resp, err := c.postVertexAIRequest(ctx, targetURL, bytes.NewReader(payload), modelInfo, extraHeaders)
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

// postVertexAIRequest acquires an HTTP client, stamps standard + Vertex metadata/service-tier/labels
// headers, executes POST, and logs debug info.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).postVertexAIRequest @0x142dafa80 pclntab_size=576 conf=high
func (c *CodeAssistClient) postVertexAIRequest(
	ctx context.Context,
	targetURL string,
	body io.Reader,
	modelInfo *commonpb.ModelInfo,
	extraHeaders map[string]string,
) (*http.Response, error) {
	httpClient, err := c.AuthProvider.GetHTTPClient(ctx, c.onTokenChanged)
	if err != nil {
		return nil, err
	}
	httpReq, err := http.NewRequestWithContext(ctx, http.MethodPost, targetURL, body)
	if err != nil {
		return nil, err
	}
	c.setHeaders(httpReq)
	for k, v := range extraHeaders {
		httpReq.Header.Set(k, v)
	}
	addInternalVertexMetadataHeader(httpReq, c.isProdEnv(ctx))
	c.addServiceTierHeader(ctx, httpReq)
	addVertexAILabelsHeader(httpReq, modelInfo)

	resp, err := httpClient.Do(httpReq)
	printDebugInfo(httpReq, resp, c.isGoogleInternal)
	return resp, err
}

// =============================================================================
// Vertex AI 3P Model Availability Probing & Catalog Filtering
// =============================================================================

type vertex3POpenAIChatProbeBody struct {
	Model    string   `json:"model"`
	Messages []string `json:"messages"`
}

type vertex3POpenAIResponsesProbeBody struct {
	Model string   `json:"model"`
	Input []string `json:"input"`
}

// vertex3PProbeBody builds the minimal probe JSON payload for Vertex AI 3P model availability checks.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.vertex3PProbeBody @0x142dafcc0 pclntab_size=352 conf=high
func vertex3PProbeBody(modelInfo *commonpb.ModelInfo) []byte {
	switch modelInfo.GetApiProvider() {
	case commonpb.APIProvider_API_PROVIDER_OPENAI_VERTEX:
		b, _ := json.Marshal(vertex3POpenAIChatProbeBody{
			Model:    vertexModelID(modelInfo),
			Messages: []string{},
		})
		return b
	case commonpb.APIProvider_API_PROVIDER_OPENAI_RESPONSES_VERTEX:
		b, _ := json.Marshal(vertex3POpenAIResponsesProbeBody{
			Model: vertexModelID(modelInfo),
			Input: []string{},
		})
		return b
	default:
		return []byte("{}")
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*vertex3PProbeCache).get @0x142dafee0 pclntab_size=480 conf=high
// deferwrap1 @0x142dba680 folded inline.
func (c *vertex3PProbeCache) get(key vertex3PProbeKey) (accessible bool, ok bool, gen uint64) {
	c.mu.Lock()
	defer c.mu.Unlock()
	entry, found := c.entries[key]
	if !found || time.Since(entry.probedAt) >= vertex3PProbeCacheTTL {
		return false, false, c.gen
	}
	return entry.accessible, true, c.gen
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*vertex3PProbeCache).set @0x142db00c0 pclntab_size=512 conf=high
// deferwrap1 @0x142dba6c0 folded inline.
func (c *vertex3PProbeCache) set(key vertex3PProbeKey, accessible bool, expectedGen uint64) {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.gen != expectedGen {
		return
	}
	if c.entries == nil {
		c.entries = make(map[vertex3PProbeKey]vertex3PProbeCacheEntry)
	}
	c.entries[key] = vertex3PProbeCacheEntry{
		accessible: accessible,
		probedAt:   time.Now(),
	}
}

// probeVertex3PModelAccess probes whether a third-party Vertex AI model is accessible in the
// user's GCP project/location. HTTP 200 or 400 indicates accessible; HTTP 403 or 404 indicates
// inaccessible; any other status returns an error (not cached).
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).probeVertex3PModelAccess @0x142db02c0 pclntab_size=1408 conf=high
// deferwrap1 @0x142dba700 folded inline.
func (c *CodeAssistClient) probeVertex3PModelAccess(ctx context.Context, modelInfo *commonpb.ModelInfo) (bool, error) {
	probeCtx, cancel := context.WithTimeout(WithRequestPurpose(ctx, vertex3PProbePurpose), vertex3PProbeTimeout)
	defer cancel()

	targetURL, err := c.vertexURL(probeCtx, modelInfo, false)
	if err != nil {
		return false, err
	}
	body := vertex3PProbeBody(modelInfo)
	resp, err := c.postVertexAIRequest(probeCtx, targetURL, bytes.NewReader(body), modelInfo, nil)
	if err != nil {
		return false, err
	}
	defer resp.Body.Close()

	switch resp.StatusCode {
	case http.StatusOK, http.StatusBadRequest:
		return true, nil
	case http.StatusForbidden, http.StatusNotFound:
		log.V(2).InfoContextf(probeCtx, "[%s] Vertex AI 3P model %s is not accessible (HTTP %d)", vertex3PProbePurpose, modelInfo.GetVertexModelId(), resp.StatusCode)
		return false, nil
	default:
		return false, fmt.Errorf("unexpected probe HTTP status %d", resp.StatusCode)
	}
}

// filterUnavailableVertex3PModels concurrently probes third-party Vertex AI models in resp
// (Anthropic / OpenAI / OpenAI Responses) and removes any confirmed inaccessible (403/404)
// models from Models, ModelSorts, and GroupedModels.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).filterUnavailableVertex3PModels @0x142db0840 pclntab_size=2272 conf=high
// Closure func1 @0x142dba740 folded inline.
func (c *CodeAssistClient) filterUnavailableVertex3PModels(ctx context.Context, resp *predpb.FetchAvailableModelsResponse) {
	if resp == nil || len(resp.GetModels()) == 0 {
		return
	}
	project, location, err := c.getAndValidateProjectAndLocation(ctx)
	if err != nil {
		return
	}

	type probeCandidate struct {
		key       string
		modelInfo *commonpb.ModelInfo
		cacheKey  vertex3PProbeKey
		gen       uint64
	}

	var toProbe []probeCandidate
	unavailable := make(map[string]bool)

	for modelName, details := range resp.GetModels() {
		info := model_config.ModelDetailsToModelInfo(modelName, details)
		if info == nil {
			continue
		}
		switch info.GetApiProvider() {
		case commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
			commonpb.APIProvider_API_PROVIDER_OPENAI_VERTEX,
			commonpb.APIProvider_API_PROVIDER_OPENAI_RESPONSES_VERTEX:
		default:
			continue
		}
		vid := vertexModelID(info)
		if vid == "" {
			continue
		}
		ck := vertex3PProbeKey{project: project, location: location, vertexID: vid}
		if accessible, ok, gen := c.vertex3PProbeCache.get(ck); ok {
			if !accessible {
				unavailable[modelName] = true
			}
			continue
		} else {
			toProbe = append(toProbe, probeCandidate{
				key:       modelName,
				modelInfo: info,
				cacheKey:  ck,
				gen:       gen,
			})
		}
	}

	if len(toProbe) > 0 {
		var mu sync.Mutex
		var wg sync.WaitGroup
		sem := make(chan struct{}, vertex3PProbeMaxConcurrency)
		for _, cand := range toProbe {
			wg.Add(1)
			go func(cand probeCandidate) {
				defer wg.Done()
				sem <- struct{}{}
				defer func() { <-sem }()
				accessible, err := c.probeVertex3PModelAccess(ctx, cand.modelInfo)
				if err != nil {
					return
				}
				c.vertex3PProbeCache.set(cand.cacheKey, accessible, cand.gen)
				if !accessible {
					mu.Lock()
					unavailable[cand.key] = true
					mu.Unlock()
				}
			}(cand)
		}
		wg.Wait()
	}

	if len(unavailable) == 0 {
		return
	}
	for name := range unavailable {
		delete(resp.Models, name)
	}
	filterModelSortGroups(resp.AgentModelSorts, resp.Models)
	filterModelSortGroups(resp.BattleModeModelSorts, resp.Models)
	filterGroupedModels(resp.GroupedModels, resp.Models)
}

// filterGroupedModels prunes model variants absent from availableModels, removing empty groups
// and clearing DefaultThinkingSuffix if its variant was pruned.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.filterGroupedModels @0x142db1120 pclntab_size=576 conf=high
// Closure func1 @0x142dbaa40 folded inline.
func filterGroupedModels(groupedModels map[string]*predpb.ModelVariantList, availableModels map[string]*predpb.ModelDetails) {
	for baseKey, variantList := range groupedModels {
		if variantList == nil {
			continue
		}
		variantList.SupportedThinkingLevels = slices.DeleteFunc(variantList.SupportedThinkingLevels, func(lvl *predpb.SupportedThinkingLevel) bool {
			modelKey := baseKey
			if suffix := lvl.GetThinkingSuffix(); suffix != "" {
				modelKey = baseKey + "-" + suffix
				if _, ok := availableModels[modelKey]; !ok {
					modelKey = baseKey + suffix
				}
			}
			_, ok := availableModels[modelKey]
			return !ok
		})
		if len(variantList.SupportedThinkingLevels) == 0 {
			delete(groupedModels, baseKey)
			continue
		}
		if variantList.DefaultThinkingSuffix != "" {
			found := false
			for _, lvl := range variantList.SupportedThinkingLevels {
				if lvl.GetThinkingSuffix() == variantList.DefaultThinkingSuffix {
					found = true
					break
				}
			}
			if !found {
				variantList.DefaultThinkingSuffix = ""
			}
		}
	}
}

// filterModelSortGroups prunes model IDs absent from availableModels in each sort group.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.filterModelSortGroups @0x142db1360 pclntab_size=320 conf=high
// Closure func1 @0x142dbab00 folded inline.
func filterModelSortGroups(sorts []*predpb.ModelSort, availableModels map[string]*predpb.ModelDetails) {
	for _, sort := range sorts {
		if sort == nil {
			continue
		}
		for _, grp := range sort.GetGroups() {
			if grp == nil {
				continue
			}
			grp.ModelIds = slices.DeleteFunc(grp.ModelIds, func(id string) bool {
				_, ok := availableModels[id]
				return !ok
			})
		}
	}
}

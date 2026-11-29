package codeassistclient

import (
	"context"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"

	aiplatformpb "lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/internal/shim/log"
)

// WithRequestPurpose attaches a request purpose string to ctx; setHeaders emits it as
// X-Goog-Request-Reason and userAgent appends purpose=<value>.
func WithRequestPurpose(ctx context.Context, purpose string) context.Context {
	if ctx == nil {
		ctx = context.Background()
	}
	return context.WithValue(ctx, requestPurposeKey{}, purpose)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).setHeaders @0x142d7d740 pclntab_size=992 conf=high
func (c *CodeAssistClient) setHeaders(req *http.Request) {
	req.Header.Set("User-Agent", c.userAgent(req.Context()))

	if purpose, _ := req.Context().Value(requestPurposeKey{}).(string); purpose != "" {
		req.Header.Set("X-Goog-Request-Reason", purpose)
	}

	if req.Method == http.MethodPost {
		req.Header.Set("Content-Type", "application/json")
	}

	c.AuthProvider.SetHTTPHeaders(req)

	if isRemoteAgentRequestURL(req.URL) || isAICodeRequestURL(req.URL) {
		c.maybeOverrideQuotaProject(req.Context(), req)
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).maybeOverrideQuotaProject @0x142d3d700 pclntab_size=320 conf=high
func (c *CodeAssistClient) maybeOverrideQuotaProject(ctx context.Context, req *http.Request) {
	if project := aicodeQuotaProject(ctx); project != "" {
		req.Header.Set("X-Goog-User-Project", project)
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.aicodeQuotaProject @0x142d3d840 pclntab_size=320 conf=high
func aicodeQuotaProject(ctx context.Context) string {
	project := os.Getenv("AICODE_DEV_PROJECT")
	if project == "" {
		return ""
	}
	log.V(2).InfoContextf(ctx, "Overriding quota project for AI Code to: %s", project)
	return project
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.normalizeServiceTier @0x142dac640 pclntab_size=224 conf=high
func normalizeServiceTier(tier string) string {
	switch strings.ToLower(strings.TrimSpace(tier)) {
	case "flex":
		return "flex"
	case "priority":
		return "priority"
	case "", "standard", "unspecified":
		return ""
	default:
		return ""
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).SetVertexServiceTier @0x142d68e00 pclntab_size=256 conf=high
func (c *CodeAssistClient) SetVertexServiceTier(tier string) {
	c.vertexServiceTierMu.Lock()
	defer c.vertexServiceTierMu.Unlock()
	c.vertexServiceTier = normalizeServiceTier(tier)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GetVertexServiceTier @0x142d68f00 pclntab_size=224 conf=high
func (c *CodeAssistClient) GetVertexServiceTier() string {
	c.vertexServiceTierMu.RLock()
	defer c.vertexServiceTierMu.RUnlock()
	return c.vertexServiceTier
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).addServiceTierHeader @0x142dac720 pclntab_size=384 conf=high
func (c *CodeAssistClient) addServiceTierHeader(ctx context.Context, req *http.Request) {
	tier := normalizeServiceTier(c.GetVertexServiceTier())
	if tier == "" {
		return
	}
	if c.AuthProvider != nil {
		isPayGo, err := c.AuthProvider.IsBusinessPayGo(ctx)
		if err != nil || !isPayGo {
			return
		}
	}
	req.Header.Set("X-Vertex-AI-LLM-Shared-Request-Type", tier)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.vertexAILabels @0x142dae800 pclntab_size=384 conf=high
func vertexAILabels() map[string]string {
	client := "antigravity"
	if SubclientType != "" {
		client = fmt.Sprintf("antigravity-%s", SubclientType)
	}
	return map[string]string{
		"goog-originating-logical-product-id": "48c6cd67-05ce-4112-a170-ad8e0c7c136c",
		"goog-originating-service-id":         "a153-a454-6272",
		"client":                              client,
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.setVertexAILabels @0x142dae6a0 pclntab_size=352 conf=high
func setVertexAILabels(req *aiplatformpb.GenerateContentRequest) {
	if req.Labels == nil {
		req.Labels = make(map[string]string)
	}
	for k, v := range vertexAILabels() {
		req.Labels[k] = v
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.addVertexAILabelsHeader @0x142dae980 pclntab_size=672 conf=high
func addVertexAILabelsHeader(req *http.Request, modelInfo *commonpb.ModelInfo) {
	if modelInfo.GetApiProvider() != commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX {
		return
	}
	data, err := json.Marshal(vertexAILabels())
	if err != nil {
		log.ErrorContextf(req.Context(), "Failed to encode %s header: %v", "X-Vertex-AI-Labels", err)
		return
	}
	req.Header.Set("X-Vertex-AI-Labels", base64.RawURLEncoding.EncodeToString(data))
}

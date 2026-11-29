package codeassistclient

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync/atomic"
	"testing"
	"time"

	"golang.org/x/oauth2"

	"lsrestored/admin_controls/admincontrols"
	"lsrestored/cortex/utils"
	contentpb "lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	aiplatformpb "lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	toolpb "lsrestored/gen/google/cloud/aiplatform/master/tool_go_proto"
	creditspb "lsrestored/gen/google/internal_/cloud/code/v1internal/credits_go_proto"
	predpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	chatpb "lsrestored/gen/third_party/jetski/chat_pb/chat_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/models/model_config"
)

type stubStreamAuthProvider struct {
	mode          AuthMode
	endpointURL   string
	project       string
	location      string
	wireProtocol  string
	entitlement   *Entitlement
	httpClient    *http.Client
	extraHeaders  map[string]string
	uaName        string
	token         *oauth2.Token
	isPayGo       bool
	isEnterprise  bool
}

func (p *stubStreamAuthProvider) GetAuthMethod() string                              { return string(p.mode) }
func (p *stubStreamAuthProvider) GetCAICProject(context.Context) (string, error)     { return p.project, nil }
func (p *stubStreamAuthProvider) GetEndpointURL(context.Context) string              { return p.endpointURL }
func (p *stubStreamAuthProvider) GetEntitlement(context.Context) (*Entitlement, error) { return p.entitlement, nil }
func (p *stubStreamAuthProvider) GetGCPLocation(context.Context) (string, error)     { return p.location, nil }
func (p *stubStreamAuthProvider) GetHTTPClient(context.Context, func()) (*http.Client, error) {
	if p.httpClient != nil {
		return p.httpClient, nil
	}
	return http.DefaultClient, nil
}
func (p *stubStreamAuthProvider) GetTokenSource(context.Context) (oauth2.TokenSource, bool, error) {
	tok := p.token
	if tok == nil {
		tok = &oauth2.Token{AccessToken: "fake-stream-token", Expiry: time.Now().Add(time.Hour)}
	}
	return oauth2.StaticTokenSource(tok), false, nil
}
func (p *stubStreamAuthProvider) GetUserAgentName() string {
	if p.uaName != "" {
		return p.uaName
	}
	return "antigravity"
}
func (p *stubStreamAuthProvider) GetUserTier() (string, string)                  { return "", "" }
func (p *stubStreamAuthProvider) GetWIFProvider() string                         { return "" }
func (p *stubStreamAuthProvider) IsBusinessEnterprise(context.Context) bool      { return p.isEnterprise }
func (p *stubStreamAuthProvider) IsBusinessPayGo(context.Context) (bool, error)  { return p.isPayGo, nil }
func (p *stubStreamAuthProvider) IsEval() bool                                   { return false }
func (p *stubStreamAuthProvider) ResolveAuthMode(context.Context) (AuthMode, error) { return p.mode, nil }
func (p *stubStreamAuthProvider) SetEndpointURL(u string)                        { p.endpointURL = u }
func (p *stubStreamAuthProvider) SetHTTPHeaders(req *http.Request) {
	for k, v := range p.extraHeaders {
		req.Header.Set(k, v)
	}
}
func (p *stubStreamAuthProvider) SetUserTier(string, string)            {}
func (p *stubStreamAuthProvider) ShouldUseCAICProjectAsOverride() bool  { return false }
func (p *stubStreamAuthProvider) GetWireProtocol() string               { return p.wireProtocol }

func TestM4CCPAContinuationStreaming(t *testing.T) {
	var gotPath, gotQuery, gotUA string
	var gotBody map[string]any
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path == "/v1internal:loadCodeAssist" {
			w.Header().Set("Content-Type", "application/json")
			_, _ = w.Write([]byte(`{"cloudaicompanionProject":"test-proj"}`))
			return
		}
		gotPath = r.URL.Path
		gotQuery = r.URL.RawQuery
		gotUA = r.Header.Get("User-Agent")
		raw, _ := io.ReadAll(r.Body)
		_ = json.Unmarshal(raw, &gotBody)

		w.Header().Set("Content-Type", "text/event-stream")
		w.Header().Set("x-cloudaicompanion-trace-id", "abc123")
		_, _ = fmt.Fprint(w, "data: {\"response\":{\"candidates\":[{\"content\":{\"role\":\"model\",\"parts\":[{\"text\":\"hello ccpa\"}]},\"finishReason\":\"STOP\"}],\"usageMetadata\":{\"promptTokenCount\":5,\"candidatesTokenCount\":2}},\"traceId\":\"abc123\"}\n\n")
	}))
	defer srv.Close()

	SetUseAICodePredictionFlow(false)
	ap := &stubStreamAuthProvider{
		mode:        AuthModePersonalConsumer,
		endpointURL: srv.URL,
		project:     "test-proj",
		httpClient:  srv.Client(),
	}
	client := NewCodeAssistClient(ap, false)
	modelInfo := &commonpb.ModelInfo{
		ModelId:       commonpb.Model_MODEL_PLACEHOLDER_M18,
		ModelName:     "gemini-2.5-pro-windsurf",
		VertexModelId: "gemini-2.5-pro",
		ApiProvider:   commonpb.APIProvider_API_PROVIDER_GOOGLE_VERTEX,
	}
	client.modelCatalog = model_config.NewLegacyStaticCatalog([]*commonpb.ModelInfo{modelInfo})

	stream, err := client.GenerateStream(context.Background(), &GenerateStreamRequest{
		Model:          commonpb.Model_MODEL_PLACEHOLDER_M18,
		ConversationID: "conv-1",
		Messages: []*chatpb.ChatMessagePrompt{
			{Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER, Prompt: "hi"},
		},
	})
	if err != nil {
		t.Fatalf("GenerateStream failed: %v", err)
	}
	defer stream.Close()

	var text strings.Builder
	for stream.Receive() {
		msg := stream.Msg()
		if msg != nil {
			text.WriteString(msg.DeltaText)
		}
	}
	if err := stream.Err(); err != nil {
		t.Fatalf("stream.Err: %v", err)
	}
	if text.String() != "hello ccpa" {
		t.Fatalf("got text %q, want %q", text.String(), "hello ccpa")
	}
	if gotPath != "/v1internal:streamGenerateContent" || gotQuery != "alt=sse" {
		t.Fatalf("unexpected CCPA URL: %s?%s", gotPath, gotQuery)
	}
	if gotBody["model"] != "gemini-2.5-pro" {
		t.Fatalf("model alias not applied: got %v", gotBody["model"])
	}
	if !strings.HasPrefix(gotUA, "antigravity/") {
		t.Fatalf("unexpected User-Agent: %q", gotUA)
	}
}

func TestM4AICodeConverterAndScopeCooldownFallback(t *testing.T) {
	// Verify aicodeConverter ThinkingLevel/ThinkingBudget mutual exclusion and experience field.
	budget := int32(1024)
	lvl := contentpb.GenerationConfig_ThinkingConfig_HIGH
	conv := &aicodeConverter{
		entitlement: &Entitlement{UserTier: "g1-pro-tier"},
	}
	payload, _, err := conv.ToRequestPayload(context.Background(), &predpb.GenerateContentRequest{
		EnabledCreditTypes: []creditspb.Credits_CreditType{creditspb.Credits_GOOGLE_ONE_AI},
		Request: &aiplatformpb.GenerateContentRequest{
			GenerationConfig: &contentpb.GenerationConfig{
				ThinkingConfig: &contentpb.GenerationConfig_ThinkingConfig{
					ThinkingBudget: &budget,
					ThinkingLevel:  &lvl,
				},
			},
		},
	})
	if err != nil {
		t.Fatalf("ToRequestPayload: %v", err)
	}
	var body map[string]any
	if err := json.Unmarshal(payload, &body); err != nil {
		t.Fatalf("json unmarshal: %v", err)
	}
	aicodeObj, ok := body["aicode"].(map[string]any)
	if !ok || aicodeObj["experience"] != aicodeDefaultExperience {
		t.Fatalf("expected aicode.experience=%q, got %v", aicodeDefaultExperience, body["aicode"])
	}
	gc := body["generationConfig"].(map[string]any)
	tc := gc["thinkingConfig"].(map[string]any)
	if _, hasBudget := tc["thinkingBudget"]; hasBudget {
		t.Fatalf("expected thinkingBudget cleared when thinkingLevel is non-zero, got %v", tc)
	}

	// Verify AICode 403 ACCESS_TOKEN_SCOPE_INSUFFICIENT triggers automatic CCPA fallback.
	var aicodeCalls, ccpaCalls atomic.Int32
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.URL.Path {
		case "/v1internal:loadCodeAssist":
			w.Header().Set("Content-Type", "application/json")
			_, _ = w.Write([]byte(`{"cloudaicompanionProject":"test-proj","paidTier":{"id":"g1-pro-tier"}}`))
		case "/v1alpha:generateContent":
			aicodeCalls.Add(1)
			w.WriteHeader(http.StatusForbidden)
			_, _ = w.Write([]byte(`{"error":{"code":403,"status":"PERMISSION_DENIED","details":[{"@type":"type.googleapis.com/google.rpc.ErrorInfo","reason":"ACCESS_TOKEN_SCOPE_INSUFFICIENT"}]}}`))
		case "/v1internal:generateContent":
			ccpaCalls.Add(1)
			w.Header().Set("Content-Type", "application/json")
			_, _ = w.Write([]byte(`{"response":{"candidates":[{"content":{"role":"model","parts":[{"text":"fallback ok"}]}}]}}`))
		default:
			http.NotFound(w, r)
		}
	}))
	defer srv.Close()

	t.Setenv("AICODE_ENDPOINT_URL", srv.URL)
	SetUseAICodePredictionFlow(true)
	defer SetUseAICodePredictionFlow(false)

	ap := &stubStreamAuthProvider{
		mode:        AuthModePersonalConsumer,
		endpointURL: srv.URL,
		project:     "test-proj",
		httpClient:  srv.Client(),
	}
	client := NewCodeAssistClient(ap, false)
	resp, err := client.GenerateContent(context.Background(), &predpb.GenerateContentRequest{
		Model:   "gemini-2.5-pro",
		Request: &aiplatformpb.GenerateContentRequest{},
	}, nil)
	if err != nil {
		t.Fatalf("GenerateContent with AICode fallback failed: %v", err)
	}
	if aicodeCalls.Load() != 1 || ccpaCalls.Load() != 1 {
		t.Fatalf("expected 1 AICode + 1 CCPA call, got aicode=%d ccpa=%d", aicodeCalls.Load(), ccpaCalls.Load())
	}
	if got := resp.GetResponse().GetCandidates()[0].GetContent().GetParts()[0].GetText(); got != "fallback ok" {
		t.Fatalf("unexpected fallback text: %q", got)
	}
}

func TestM4BusinessAICodeConverterAndStreaming(t *testing.T) {
	var gotPromptID, gotReqID, gotTrajID string
	var gotBody map[string]any
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		gotPromptID = r.Header.Get("X-Aicode-Prompt-Id")
		gotReqID = r.Header.Get("X-Aicode-Request-Id")
		gotTrajID = r.Header.Get("X-Aicode-Trajectory-Id")
		raw, _ := io.ReadAll(r.Body)
		_ = json.Unmarshal(raw, &gotBody)

		w.Header().Set("Content-Type", "text/event-stream")
		_, _ = fmt.Fprint(w, "data: {\"candidates\":[{\"content\":{\"role\":\"model\",\"parts\":[{\"text\":\"baic ok\"}]}}]}\n\n")
	}))
	defer srv.Close()

	t.Setenv("BAICODE_PREDICTION_ENDPOINT_URL", srv.URL)
	ap := &stubStreamAuthProvider{
		mode:         AuthModeBusinessLicensedEnterprise,
		endpointURL:  srv.URL,
		project:      "ent-proj",
		location:     "us-central1",
		entitlement:  &Entitlement{UserTier: "enterprise-tier"},
		isEnterprise: true,
		httpClient:   srv.Client(),
	}
	client := NewCodeAssistClient(ap, false)
	leg, err := client.openBusinessAICodeSSEStreamLeg(context.Background(), &predpb.GenerateContentRequest{
		Project:   "ent-proj",
		Model:     "gemini-4-carbon-high",
		RequestId: "fallback-req-id",
		Request: &aiplatformpb.GenerateContentRequest{
			Labels: map[string]string{
				"prompt_id":     "p-1",
				"trajectory_id": "t-1",
				"env":           "PROD",
			},
		},
	}, nil)
	if err != nil {
		t.Fatalf("openBusinessAICodeSSEStreamLeg: %v", err)
	}
	defer leg.Close()

	chunk, err := leg.Recv()
	if err != nil {
		t.Fatalf("leg.Recv: %v", err)
	}
	if got := chunk.GetResponse().GetCandidates()[0].GetContent().GetParts()[0].GetText(); got != "baic ok" {
		t.Fatalf("got %q, want baic ok", got)
	}
	if gotPromptID != "p-1" || gotReqID != "fallback-req-id" || gotTrajID != "t-1" {
		t.Fatalf("headers mismatch: prompt=%q req=%q traj=%q", gotPromptID, gotReqID, gotTrajID)
	}
	labels, _ := gotBody["labels"].(map[string]any)
	if labels["env"] != "prod" {
		t.Fatalf("expected lowercased label env=prod, got %v", labels)
	}
	if _, exists := labels["prompt_id"]; exists {
		t.Fatalf("prompt_id should have been stripped from labels")
	}
}

func TestM4VertexURLAndConvertersAndProbeFiltering(t *testing.T) {
	// Verify vertexURLPath & modelEndpoint across all 4 Vertex API providers.
	cases := []struct {
		provider  commonpb.APIProvider
		id        string
		streaming bool
		want      string
	}{
		{commonpb.APIProvider_API_PROVIDER_GOOGLE_VERTEX, "gemini-2.5-pro", true, "v1/projects/p1/locations/global/publishers/google/models/gemini-2.5-pro:streamGenerateContent"},
		{commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX, "claude-opus-4-6", true, "v1/projects/p1/locations/us-east5/publishers/anthropic/models/claude-opus-4-6:streamRawPredict"},
		{commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX, "claude-opus-4-6", false, "v1/projects/p1/locations/us-east5/publishers/anthropic/models/claude-opus-4-6:rawPredict"},
		{commonpb.APIProvider_API_PROVIDER_OPENAI_VERTEX, "gpt-oss-120b", true, "v1/projects/p1/locations/us-central1/endpoints/openapi/chat/completions"},
		{commonpb.APIProvider_API_PROVIDER_OPENAI_RESPONSES_VERTEX, "gpt-5", false, "v1/projects/p1/locations/us-central1/publishers/openai/v1/responses"},
	}
	for _, tc := range cases {
		loc := "us-central1"
		if tc.provider == commonpb.APIProvider_API_PROVIDER_GOOGLE_VERTEX {
			loc = "global"
		} else if tc.provider == commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX {
			loc = "us-east5"
		}
		got, err := vertexURLPath(&commonpb.ModelInfo{ApiProvider: tc.provider, VertexModelId: tc.id}, "p1", loc, tc.streaming)
		if err != nil {
			t.Fatalf("vertexURLPath(%v): %v", tc.provider, err)
		}
		if got != tc.want {
			t.Fatalf("vertexURLPath(%v): got %q, want %q", tc.provider, got, tc.want)
		}
	}

	// Verify convertToVertexV1 strips function call/response IDs and merges tools for gemini-2.5.
	v1Req, err := convertToVertexV1(&predpb.GenerateContentRequest{
		Request: &aiplatformpb.GenerateContentRequest{
			Contents: []*contentpb.Content{
				{
					Role: "model",
					Parts: []*contentpb.Part{
						{Data: &contentpb.Part_FunctionCall{FunctionCall: &toolpb.FunctionCall{Id: "call-1", Name: "fn"}}},
					},
				},
			},
			Tools: []*toolpb.Tool{
				{FunctionDeclarations: []*toolpb.FunctionDeclaration{{Name: "a"}}},
				{FunctionDeclarations: []*toolpb.FunctionDeclaration{{Name: "b"}}},
			},
		},
	}, &commonpb.ModelInfo{VertexModelId: "gemini-2.5-pro"})
	if err != nil {
		t.Fatalf("convertToVertexV1: %v", err)
	}
	if v1Req.Contents[0].Parts[0].GetFunctionCall().GetId() != "" {
		t.Fatalf("expected FunctionCall.Id cleared")
	}
	if len(v1Req.Tools) != 1 || len(v1Req.Tools[0].FunctionDeclarations) != 2 {
		t.Fatalf("expected merged single tool with 2 decls, got %d tools", len(v1Req.Tools))
	}
	if v1Req.Labels["goog-originating-service-id"] != "a153-a454-6272" {
		t.Fatalf("missing Vertex AI labels: %v", v1Req.Labels)
	}

	// Verify Anthropic block_binding + anthropic-beta header.
	adaptive := true
	lvl := contentpb.GenerationConfig_ThinkingConfig_HIGH
	aConv := &anthropicConverter{
		modelInfo: &commonpb.ModelInfo{
			VertexModelId: "claude-opus-4-6",
			ModelFeatures: &commonpb.ModelFeatures{SupportsAdaptiveThinking: &adaptive},
		},
		forStreaming: true,
		blockBinding: true,
	}
	aPayload, aHdrs, err := aConv.ToRequestPayload(context.Background(), &predpb.GenerateContentRequest{
		Request: &aiplatformpb.GenerateContentRequest{
			Contents: []*contentpb.Content{{Role: "user", Parts: []*contentpb.Part{{Data: &contentpb.Part_Text{Text: "hi"}}}}},
			GenerationConfig: &contentpb.GenerationConfig{
				ThinkingConfig: &contentpb.GenerationConfig_ThinkingConfig{ThinkingLevel: &lvl},
			},
		},
	})
	if err != nil {
		t.Fatalf("anthropicConverter.ToRequestPayload: %v", err)
	}
	if aHdrs["anthropic-beta"] != anthropicBlockBindBeta {
		t.Fatalf("expected anthropic-beta=%q, got %q", anthropicBlockBindBeta, aHdrs["anthropic-beta"])
	}
	if !strings.Contains(string(aPayload), `"prefix_mismatch_behavior":"drop_block"`) {
		t.Fatalf("expected drop_block in payload: %s", string(aPayload))
	}

	// Verify vertex3PProbeBody + cache + pruning helpers.
	if got := string(vertex3PProbeBody(&commonpb.ModelInfo{ApiProvider: commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX})); got != "{}" {
		t.Fatalf("anthropic probe body = %q", got)
	}
	if got := string(vertex3PProbeBody(&commonpb.ModelInfo{ApiProvider: commonpb.APIProvider_API_PROVIDER_OPENAI_VERTEX, VertexModelId: "m1"})); !strings.Contains(got, `"messages":[]`) {
		t.Fatalf("openai probe body = %q", got)
	}
	if got := string(vertex3PProbeBody(&commonpb.ModelInfo{ApiProvider: commonpb.APIProvider_API_PROVIDER_OPENAI_RESPONSES_VERTEX, VertexModelId: "m2"})); !strings.Contains(got, `"input":[]`) {
		t.Fatalf("openai responses probe body = %q", got)
	}

	var cache vertex3PProbeCache
	k := vertex3PProbeKey{project: "p", location: "us-east5", vertexID: "claude-opus-4-6"}
	_, ok, gen := cache.get(k)
	if ok {
		t.Fatalf("expected cache miss")
	}
	cache.set(k, false, gen)
	acc, ok, _ := cache.get(k)
	if !ok || acc {
		t.Fatalf("expected cached false, got ok=%v acc=%v", ok, acc)
	}
	cache.Clear()
	if _, ok, _ := cache.get(k); ok {
		t.Fatalf("expected cache cleared")
	}

	// Verify wrapVertexErrorToUserFacing path redaction and custom user error mapping.
	rawErr := &utils.HTTPError{
		StatusCode: http.StatusNotFound,
		Body:       `{"error":{"code":404,"message":"Publisher Model projects/my-proj/locations/us-east5/publishers/anthropic/models/claude-x not found"}}`,
	}
	wrapped := wrapVertexErrorToUserFacing(rawErr)
	if strings.Contains(wrapped.Error(), "my-proj") {
		t.Fatalf("expected project path redacted in %q", wrapped.Error())
	}
}

func TestM4GatewayStreamingAndModelDetails(t *testing.T) {
	var gotPath, gotCustomHdr string
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		gotPath = r.URL.Path
		gotCustomHdr = r.Header.Get("X-Gateway-Key")
		w.Header().Set("Content-Type", "text/event-stream")
		_, _ = fmt.Fprint(w, "data: {\"id\":\"chatcmpl-1\",\"choices\":[{\"index\":0,\"delta\":{\"role\":\"assistant\",\"content\":\"gw hello\"}}]}\n\n")
		_, _ = fmt.Fprint(w, "data: [DONE]\n\n")
	}))
	defer srv.Close()

	ap := &stubStreamAuthProvider{
		mode:         AuthModeGateway,
		endpointURL:  srv.URL,
		wireProtocol: "openai",
		extraHeaders: map[string]string{"X-Gateway-Key": "secret-hdr"},
		httpClient:   srv.Client(),
	}
	client := NewCodeAssistClient(ap, false)
	modelInfo := &commonpb.ModelInfo{
		ModelId:       commonpb.Model_MODEL_PLACEHOLDER_M18,
		ModelName:     "gpt-4o",
		VertexModelId: "gpt-4o",
	}
	client.modelCatalog = model_config.NewLegacyStaticCatalog([]*commonpb.ModelInfo{modelInfo})

	stream, err := client.GenerateStream(context.Background(), &GenerateStreamRequest{
		Model: commonpb.Model_MODEL_PLACEHOLDER_M18,
		Messages: []*chatpb.ChatMessagePrompt{
			{Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER, Prompt: "hello"},
		},
	})
	if err != nil {
		t.Fatalf("Gateway GenerateStream: %v", err)
	}
	defer stream.Close()

	var text strings.Builder
	for stream.Receive() {
		if msg := stream.Msg(); msg != nil {
			text.WriteString(msg.DeltaText)
		}
	}
	if err := stream.Err(); err != nil {
		t.Fatalf("Gateway stream.Err: %v", err)
	}
	if gotPath != "/v1/chat/completions" || gotCustomHdr != "secret-hdr" {
		t.Fatalf("unexpected gateway path=%q hdr=%q", gotPath, gotCustomHdr)
	}
	if text.String() != "gw hello" {
		t.Fatalf("got %q, want %q", text.String(), "gw hello")
	}

	details := GatewayModelDetails(admincontrols.ModelEntry{
		ModelID:     "imagen-3",
		DisplayName: "Imagen 3",
	}, "openai")
	if !details.GetSupportsImages() || details.GetApiProvider() != commonpb.APIProvider_API_PROVIDER_OPENAI_VERTEX {
		t.Fatalf("unexpected GatewayModelDetails: %+v", details)
	}
}

func TestM4InBandSSEErrorIdleTimeoutAndCaches(t *testing.T) {
	// In-band SSE error decoding
	err := checkInBandSSEError(`{"error":{"code":429,"message":"quota exceeded","status":"RESOURCE_EXHAUSTED"}}`, http.Header{
		"X-Cloudaicompanion-Trace-Id": []string{"trace-9"},
	})
	var httpErr *utils.HTTPError
	if !errors.As(err, &httpErr) || httpErr.StatusCode != 429 || httpErr.TraceID != "trace-9" {
		t.Fatalf("unexpected in-band SSE error: %v", err)
	}

	// CLIAuthProvider.HasToken & ClearCaches / ResetCaches
	cli := NewCLIAuthProvider("https://example.invalid")
	if cli.HasToken() {
		t.Fatalf("expected HasToken=false initially")
	}
	cli.SetTokenSource(oauth2.StaticTokenSource(&oauth2.Token{AccessToken: "tok"}))
	if !cli.HasToken() {
		t.Fatalf("expected HasToken=true after SetTokenSource")
	}
	// Consume initial tokenChanged flag before testing cache resets independently.
	_, _, _ = cli.GetTokenSource(context.Background())

	client := NewCodeAssistClient(cli, false)
	epBefore := client.authEpoch.Load()
	client.ResetCaches()
	if client.authEpoch.Load() != epBefore+1 {
		t.Fatalf("expected ResetCaches to bump authEpoch")
	}
	client2 := NewCodeAssistClient(NewCLIAuthProvider("https://example.invalid"), false)
	client2.ClearCaches()
	if !client2.signedOut.Load() {
		t.Fatalf("expected ClearCaches to set signedOut=true")
	}
}

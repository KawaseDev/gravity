package ccpa

import (
	"bytes"
	"context"
	"errors"
	"io"
	"net/http"
	"strings"
	"testing"

	"connectrpc.com/connect"
	"github.com/google/uuid"
	"google.golang.org/protobuf/proto"
	"google.golang.org/protobuf/types/known/structpb"

	contentpb "lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	openapipb "lsrestored/gen/google/cloud/aiplatform/master/openapi_go_proto"
	predictionpb "lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	toolpb "lsrestored/gen/google/cloud/aiplatform/master/tool_go_proto"
	creditspb "lsrestored/gen/google/internal_/cloud/code/v1internal/credits_go_proto"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	icontentpb "lsrestored/gen/learning/genai/api/interactions/proto/content_go_proto"
	chatpb "lsrestored/gen/third_party/jetski/chat_pb/chat_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	safetysignalsextpb "lsrestored/gen/third_party/jetski/cortex/modelapi/proto/safety_signals_extension_go_proto"
	"lsrestored/model_api/common/continuation"
	"lsrestored/model_api/common/toolname"
	"lsrestored/model_api/transports"
	"lsrestored/modelapiinterface"
)

func boolPtr(b bool) *bool    { return &b }
func strPtr(s string) *string { return &s }

func assertInvalidArgument(t *testing.T, err error, substr string) {
	t.Helper()
	if err == nil {
		t.Fatalf("expected error containing %q, got nil", substr)
	}
	if substr != "" && !strings.Contains(err.Error(), substr) {
		t.Fatalf("expected error containing %q, got %q", substr, err.Error())
	}
	var coded interface{ ConnectCode() connect.Code }
	if !errors.As(err, &coded) {
		t.Fatalf("expected error to carry connect code, got %T: %v", err, err)
	}
	if coded.ConnectCode() != connect.CodeInvalidArgument {
		t.Fatalf("expected connect.CodeInvalidArgument, got %v", coded.ConnectCode())
	}
}

func TestHashSessionID(t *testing.T) {
	if got := HashSessionID(""); got != "" {
		t.Fatalf("HashSessionID(\"\") = %q, want empty", got)
	}

	// Standard 64-bit FNV-1a vectors formatted as signed int64 base-10:
	// "a"          -> 0xaf63dc4c8601ec8c -> -5808556873153909620
	// "foobar"     -> 0x85944171f73967e8 -> -8821353812377114648
	// "foo"        -> 0xdcb27518fed9d577 -> -2543842089295555209
	// "123"        -> 0x456fc2181822c4db -> 5003431119771845851
	// "conv-12345" -> 0x606bd881a78c8c7d -> 6947884901522508925
	tests := []struct {
		in   string
		want string
	}{
		{"a", "-5808556873153909620"},
		{"foobar", "-8821353812377114648"},
		{"foo", "-2543842089295555209"},
		{"123", "5003431119771845851"},
		{"conv-12345", "6947884901522508925"},
	}
	for _, tc := range tests {
		if got := HashSessionID(tc.in); got != tc.want {
			t.Errorf("HashSessionID(%q) = %q, want %q", tc.in, got, tc.want)
		}
	}
}

func TestNormalizeConversationIDAndComputeRequestID(t *testing.T) {
	u := "123e4567-e89b-12d3-a456-426614174000"
	if got := normalizeConversationID("plain-id"); got != "plain-id" {
		t.Fatalf("normalizeConversationID plain = %q", got)
	}
	if got := normalizeConversationID("prefix/nested/" + u); got != u {
		t.Fatalf("normalizeConversationID uuid suffix = %q, want %q", got, u)
	}
	if got := normalizeConversationID("prefix/not-a-uuid"); got != "prefix/not-a-uuid" {
		t.Fatalf("normalizeConversationID non-uuid suffix = %q", got)
	}

	// Trajectory + normalized convID
	if got := ComputeRequestID("agent", "org/conv/"+u, 1700000000000, "traj-1", 7); got != "agent/"+u+"/1700000000000/traj-1/7" {
		t.Fatalf("ComputeRequestID with conv+traj = %q", got)
	}
	// Trajectory without convID + empty requestType defaults to "unknown"
	if got := ComputeRequestID("", "", 1700000000123, "traj-2", 0); got != "unknown/1700000000123/traj-2/0" {
		t.Fatalf("ComputeRequestID without conv = %q", got)
	}
	// Without trajectory -> "<requestType>/<uuid>"
	got := ComputeRequestID("chat", "ignored", 999, "", 3)
	parts := strings.SplitN(got, "/", 2)
	if len(parts) != 2 || parts[0] != "chat" {
		t.Fatalf("ComputeRequestID no-traj = %q", got)
	}
	if _, err := uuid.Parse(parts[1]); err != nil {
		t.Fatalf("ComputeRequestID no-traj uuid %q invalid: %v", parts[1], err)
	}
}

func TestResolveAPIProvider(t *testing.T) {
	// Explicit non-ambiguous provider is preserved even if model name suggests another.
	explicit := &commonpb.ModelInfo{
		ApiProvider:   commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ChatModelName: "gemini-2.5-pro",
	}
	if got := resolveAPIProvider(explicit); got != commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX {
		t.Fatalf("explicit provider = %v, want ANTHROPIC_VERTEX", got)
	}

	// Ambiguous provider infers from ChatModelName first, then ModelName.
	fromChat := &commonpb.ModelInfo{
		ApiProvider:   commonpb.APIProvider_API_PROVIDER_GOOGLE_VERTEX,
		ChatModelName: "claude-sonnet-4-5",
		ModelName:     "gemini-2.5-pro",
	}
	if got := resolveAPIProvider(fromChat); got != commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX {
		t.Fatalf("inferred from ChatModelName = %v, want ANTHROPIC_VERTEX", got)
	}

	fromModel := &commonpb.ModelInfo{
		ApiProvider: commonpb.APIProvider_API_PROVIDER_INTERNAL,
		ModelName:   "gpt-oss-120b",
	}
	if got := resolveAPIProvider(fromModel); got != commonpb.APIProvider_API_PROVIDER_OPENAI_VERTEX {
		t.Fatalf("inferred from ModelName = %v, want OPENAI_VERTEX", got)
	}

	// Falls back to original provider if neither name matches.
	fallback := &commonpb.ModelInfo{
		ApiProvider: commonpb.APIProvider_API_PROVIDER_GOOGLE_EVERGREEN,
		ModelName:   "custom-unknown-model",
	}
	if got := resolveAPIProvider(fallback); got != commonpb.APIProvider_API_PROVIDER_GOOGLE_EVERGREEN {
		t.Fatalf("fallback provider = %v, want GOOGLE_EVERGREEN", got)
	}
}

func TestBuildRequest_CoreMessagesMetadataAndConfig(t *testing.T) {
	_, err := BuildRequest(nil)
	assertInvalidArgument(t, err, "request params are nil")

	geminiInfo := &commonpb.ModelInfo{
		ApiProvider:    commonpb.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:      "gemini-base",
		ChatModelName:  "gemini-2.5-pro",
		ThinkingBudget: 4096,
		ModelFeatures: &commonpb.ModelFeatures{
			SupportsThinking: boolPtr(true),
		},
	}

	req, err := BuildRequest(&BuildRequestParams{
		ModelInfo:    geminiInfo,
		SystemPrompt: "be helpful",
		Messages: []*chatpb.ChatMessagePrompt{
			{Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER, Prompt: "hi"},
			{Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_CONTEXT, Prompt: "ctx"},
			{
				Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_SYSTEM,
				Prompt: "calling tools",
				ToolCalls: []*commonpb.ChatToolCall{
					{Id: "call-1", Name: "read_file", ArgumentsJson: `{"path":"a.go"}`},
					{Id: "call-2", Name: "list_dir", ArgumentsJson: ""},
				},
			},
			{Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_TOOL, ToolCallId: "call-1", Prompt: "contents"},
			{Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_TOOL, ToolCallId: "call-2", Prompt: "boom", ToolResultIsError: true},
		},
		CompletionConfig: &commonpb.CompletionConfiguration{
			MaxTokens:              2048,
			DisableSafetyFiltering: true,
		},
		ConversationID:  "123",
		RequestType:     "agent",
		EnableAICredits: true,
		CustomMetadata: map[string]string{
			"X-Aicode-Request-Id": "req-abc",
			"env":                 "test",
		},
	})
	if err != nil {
		t.Fatalf("BuildRequest error: %v", err)
	}

	if req.Model != "gemini-2.5-pro" {
		t.Fatalf("Model = %q, want gemini-2.5-pro", req.Model)
	}
	if req.RequestType != "agent" {
		t.Fatalf("RequestType = %q, want agent", req.RequestType)
	}
	if len(req.EnabledCreditTypes) != 1 || req.EnabledCreditTypes[0] != creditspb.Credits_GOOGLE_ONE_AI {
		t.Fatalf("EnabledCreditTypes = %v, want [GOOGLE_ONE_AI]", req.EnabledCreditTypes)
	}

	inner := req.GetRequest()
	if inner.SessionId != HashSessionID("123") {
		t.Fatalf("SessionId = %q, want %q", inner.SessionId, HashSessionID("123"))
	}
	if inner.SystemInstruction.GetRole() != "user" || inner.SystemInstruction.GetParts()[0].GetText() != "be helpful" {
		t.Fatalf("unexpected SystemInstruction: %+v", inner.SystemInstruction)
	}
	if inner.Labels["request_id"] != "req-abc" || inner.Labels["env"] != "test" {
		t.Fatalf("unexpected Labels: %v", inner.Labels)
	}
	if inner.GenerationConfig.GetMaxOutputTokens() != 2048 {
		t.Fatalf("MaxOutputTokens = %d", inner.GenerationConfig.GetMaxOutputTokens())
	}
	if tc := inner.GenerationConfig.GetThinkingConfig(); !tc.GetIncludeThoughts() || tc.GetThinkingBudget() != 4096 {
		t.Fatalf("ThinkingConfig = %+v", tc)
	}
	if len(inner.SafetySettings) != 1 ||
		inner.SafetySettings[0].Category != contentpb.HarmCategory_HARM_CATEGORY_DANGEROUS_CONTENT ||
		inner.SafetySettings[0].Threshold != contentpb.SafetySetting_BLOCK_NONE {
		t.Fatalf("SafetySettings = %+v", inner.SafetySettings)
	}

	// Expected contents: user, context, model, model (grouped 2 tool responses)
	if len(inner.Contents) != 4 {
		t.Fatalf("len(Contents) = %d, want 4", len(inner.Contents))
	}
	if inner.Contents[0].Role != "user" || inner.Contents[1].Role != "context" || inner.Contents[2].Role != "model" || inner.Contents[3].Role != "model" {
		t.Fatalf("roles = [%s %s %s %s]", inner.Contents[0].Role, inner.Contents[1].Role, inner.Contents[2].Role, inner.Contents[3].Role)
	}
	// Verify skip_thought_signature_validator injected on first tool call part of Gemini thinking model
	modelParts := inner.Contents[2].Parts
	if len(modelParts) != 3 {
		t.Fatalf("expected 3 parts on model turn (text + 2 calls), got %d", len(modelParts))
	}
	if string(modelParts[1].ThoughtSignature) != skipThoughtSignatureValidator {
		t.Fatalf("toolCallParts[0].ThoughtSignature = %q, want %q", modelParts[1].ThoughtSignature, skipThoughtSignatureValidator)
	}
	// Verify grouped tool responses: output vs error
	toolParts := inner.Contents[3].Parts
	if len(toolParts) != 2 {
		t.Fatalf("expected 2 grouped tool response parts, got %d", len(toolParts))
	}
	if got := toolParts[0].GetFunctionResponse().GetResponse().AsMap()["output"]; got != "contents" {
		t.Fatalf("tool 0 response = %v", got)
	}
	if got := toolParts[1].GetFunctionResponse().GetResponse().AsMap()["error"]; got != "boom" {
		t.Fatalf("tool 1 response = %v", got)
	}

	// Anthropic Vertex uses role="user" for tool response Content
	anthropicReq, err := BuildRequest(&BuildRequestParams{
		ModelInfo: &commonpb.ModelInfo{
			ApiProvider: commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
			ModelName:   "claude-sonnet-4-5",
		},
		Messages: []*chatpb.ChatMessagePrompt{
			{Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_SYSTEM, ToolCalls: []*commonpb.ChatToolCall{{Id: "t1", Name: "fn"}}},
			{Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_TOOL, ToolCallId: "t1", Prompt: "ok"},
		},
	})
	if err != nil {
		t.Fatalf("Anthropic BuildRequest error: %v", err)
	}
	if anthropicReq.GetRequest().Contents[1].Role != "user" {
		t.Fatalf("Anthropic tool role = %q, want user", anthropicReq.GetRequest().Contents[1].Role)
	}

	// Unhandled source -> InvalidArgument
	_, err = BuildRequest(&BuildRequestParams{
		ModelInfo: geminiInfo,
		Messages:  []*chatpb.ChatMessagePrompt{{Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_UNSPECIFIED}},
	})
	assertInvalidArgument(t, err, "unhandled chat message source")
}

func TestBuildRequest_ThinkingLevelBudgetAndSignatures(t *testing.T) {
	// ThinkingLevel override when SupportsThinking=true
	req, err := BuildRequest(&BuildRequestParams{
		ModelInfo: &commonpb.ModelInfo{
			ModelName:     "gemini-2.5-pro",
			ThinkingLevel: 1,
			ModelFeatures: &commonpb.ModelFeatures{
				SupportsThinking:           boolPtr(true),
				SupportsThoughtCirculation: boolPtr(true),
			},
		},
		CompletionConfig: &commonpb.CompletionConfiguration{
			ThinkingLevel: 3,
		},
		Messages: []*chatpb.ChatMessagePrompt{
			{
				Source:            commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_SYSTEM,
				RawThinking:       "raw-step",
				Thinking:          "circulated-thought",
				Prompt:            "final answer",
				ThinkingSignature: []byte("sig-msg"),
			},
		},
	})
	if err != nil {
		t.Fatalf("BuildRequest error: %v", err)
	}
	tc := req.GetRequest().GetGenerationConfig().GetThinkingConfig()
	if tc.GetThinkingLevel() != 3 || !tc.GetIncludeThoughts() || tc.ThinkingBudget != nil {
		t.Fatalf("unexpected ThinkingConfig: %+v", tc)
	}
	parts := req.GetRequest().Contents[0].Parts
	if len(parts) != 3 {
		t.Fatalf("expected 3 parts (rawThought, thought, answer), got %d", len(parts))
	}
	if !parts[0].Thought || parts[0].GetText() != "raw-step" {
		t.Fatalf("part 0 = %+v", parts[0])
	}
	if !parts[1].Thought || parts[1].GetText() != "circulated-thought" {
		t.Fatalf("part 1 = %+v", parts[1])
	}
	// attachMasterMessageThoughtSignature attaches to first non-thought, non-FunctionCall part
	if !bytes.Equal(parts[2].ThoughtSignature, []byte("sig-msg")) {
		t.Fatalf("part 2 ThoughtSignature = %q, want sig-msg", parts[2].ThoughtSignature)
	}

	// SupportsThinking=false uses MinThinkingBudget and ignores CompletionConfig.ThinkingLevel
	reqNoThink, err := BuildRequest(&BuildRequestParams{
		ModelInfo: &commonpb.ModelInfo{
			ModelName:         "gemini-2.5-flash",
			ThinkingBudget:    8192,
			MinThinkingBudget: 512,
			ModelFeatures: &commonpb.ModelFeatures{
				SupportsThinking: boolPtr(false),
			},
		},
		CompletionConfig: &commonpb.CompletionConfiguration{ThinkingLevel: 2},
	})
	if err != nil {
		t.Fatalf("BuildRequest error: %v", err)
	}
	tc2 := reqNoThink.GetRequest().GetGenerationConfig().GetThinkingConfig()
	if tc2.GetIncludeThoughts() || tc2.GetThinkingBudget() != 512 || tc2.ThinkingLevel != nil {
		t.Fatalf("unexpected non-thinking ThinkingConfig: %+v", tc2)
	}

	// Direct priority tests for attachMasterMessageThoughtSignature:
	// Case 2: only thought + function call -> attaches to first function call
	fcParts := []*contentpb.Part{
		{Data: &contentpb.Part_Text{Text: "t"}, Thought: true},
		{Data: &contentpb.Part_FunctionCall{FunctionCall: &toolpb.FunctionCall{Name: "f"}}},
	}
	attachMasterMessageThoughtSignature(fcParts, []byte("sig-fc"))
	if !bytes.Equal(fcParts[1].ThoughtSignature, []byte("sig-fc")) {
		t.Fatalf("fcParts[1].ThoughtSignature = %q, want sig-fc", fcParts[1].ThoughtSignature)
	}
	// Case 3: only thought parts -> falls back to parts[0]
	thoughtOnly := []*contentpb.Part{
		{Data: &contentpb.Part_Text{Text: "t"}, Thought: true},
	}
	attachMasterMessageThoughtSignature(thoughtOnly, []byte("sig-0"))
	if !bytes.Equal(thoughtOnly[0].ThoughtSignature, []byte("sig-0")) {
		t.Fatalf("thoughtOnly[0].ThoughtSignature = %q, want sig-0", thoughtOnly[0].ThoughtSignature)
	}
}

func TestBuildRequest_ToolsSchemasAndToolConfig(t *testing.T) {
	toolDef := &chatpb.ChatToolDefinition{
		Name:        "search",
		Description: "Search docs",
		JsonSchemaString: `{
			"title": "SearchParams",
			"description": "params",
			"nullable": true,
			"properties": {
				"query": {"type": "STRING", "minLength": 2, "maxLength": 100, "pattern": "^[a-z]+$", "format": "text"},
				"limit": {"type": "integer", "minimum": 1, "maximum": 50, "default": 10, "example": 5},
				"tags": {"items": {"type": "string"}, "minItems": 1, "maxItems": 4},
				"mode": {"type": "string", "enum": ["fast", 2, true, false]}
			},
			"propertyOrdering": ["query", "limit"],
			"required": ["query", "query", "missing_prop"],
			"minProperties": 1,
			"maxProperties": 4
		}`,
		ResponseJsonSchemaString: `{"type":"object","properties":{"ok":{"type":"boolean"}},"required":["ok","ok"]}`,
	}

	// OpenAPI schema path (forced via UseOpenAPISchema)
	reqOpenAPI, err := BuildRequest(&BuildRequestParams{
		ModelInfo: &commonpb.ModelInfo{
			ApiProvider: commonpb.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
			ModelName:   "gemini-2.5-pro",
		},
		Tools:            []*chatpb.ChatToolDefinition{toolDef},
		ToolChoice:       &chatpb.ChatToolChoice{Choice: &chatpb.ChatToolChoice_OptionName{OptionName: "auto"}},
		UseOpenAPISchema: true,
	})
	if err != nil {
		t.Fatalf("BuildRequest OpenAPI error: %v", err)
	}
	fd := reqOpenAPI.GetRequest().Tools[0].FunctionDeclarations[0]
	p := fd.Parameters
	if p == nil || p.Type != openapipb.Type_OBJECT || p.Title != "SearchParams" || !p.Nullable {
		t.Fatalf("unexpected OpenAPI schema root: %+v", p)
	}
	if len(p.Required) != 1 || p.Required[0] != "query" {
		t.Fatalf("Required = %v, want [query]", p.Required)
	}
	if p.Properties["tags"].Type != openapipb.Type_ARRAY || p.Properties["tags"].MinItems != 1 || p.Properties["tags"].MaxItems != 4 {
		t.Fatalf("tags schema = %+v", p.Properties["tags"])
	}
	wantEnum := []string{"fast", "2", "true", "false"}
	if gotEnum := p.Properties["mode"].Enum; strings.Join(gotEnum, ",") != strings.Join(wantEnum, ",") {
		t.Fatalf("enum = %v, want %v", gotEnum, wantEnum)
	}
	if p.Properties["limit"].Default.GetNumberValue() != 10 || p.Properties["limit"].Example.GetNumberValue() != 5 {
		t.Fatalf("limit default/example = %v / %v", p.Properties["limit"].Default, p.Properties["limit"].Example)
	}
	if fd.ResponseJsonSchema == nil {
		t.Fatalf("expected ResponseJsonSchema to be populated")
	}
	// Gemini "auto" -> VALIDATED
	if mode := reqOpenAPI.GetRequest().ToolConfig.GetFunctionCallingConfig().GetMode(); mode != toolpb.FunctionCallingConfig_VALIDATED {
		t.Fatalf("Gemini auto mode = %v, want VALIDATED", mode)
	}

	// JSON schema path (UseOpenAPISchema=false for Gemini)
	reqJSON, err := BuildRequest(&BuildRequestParams{
		ModelInfo: &commonpb.ModelInfo{
			ApiProvider: commonpb.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
			ModelName:   "gemini-2.5-pro",
		},
		Tools: []*chatpb.ChatToolDefinition{
			{
				Name:                     "empty_resp",
				JsonSchemaString:         `{"type":"object","required":["a","a"]}`,
				ResponseJsonSchemaString: `{}`,
			},
		},
	})
	if err != nil {
		t.Fatalf("BuildRequest JSON schema error: %v", err)
	}
	fdJSON := reqJSON.GetRequest().Tools[0].FunctionDeclarations[0]
	if fdJSON.Parameters != nil || fdJSON.ParametersJsonSchema == nil {
		t.Fatalf("expected ParametersJsonSchema, got Parameters=%v ParametersJsonSchema=%v", fdJSON.Parameters, fdJSON.ParametersJsonSchema)
	}
	if fdJSON.ResponseJsonSchema != nil {
		t.Fatalf("empty {} ResponseJsonSchemaString should not set ResponseJsonSchema")
	}

	// Gemini > 800 tools error
	manyTools := make([]*chatpb.ChatToolDefinition, maxGeminiTools+1)
	for i := range manyTools {
		manyTools[i] = &chatpb.ChatToolDefinition{Name: "t", JsonSchemaString: `{}`}
	}
	_, err = BuildRequest(&BuildRequestParams{
		ModelInfo: &commonpb.ModelInfo{ModelName: "gemini-2.5-pro"},
		Tools:     manyTools,
	})
	assertInvalidArgument(t, err, "number of tools exceeds 800")

	// ToolConfig options
	tcNone, err := buildToolConfig(&chatpb.ChatToolChoice{Choice: &chatpb.ChatToolChoice_OptionName{OptionName: "none"}}, false)
	if err != nil || tcNone.FunctionCallingConfig.Mode != toolpb.FunctionCallingConfig_NONE {
		t.Fatalf("tcNone = %+v, err=%v", tcNone, err)
	}
	tcAutoNonGem, err := buildToolConfig(&chatpb.ChatToolChoice{Choice: &chatpb.ChatToolChoice_OptionName{OptionName: "auto"}}, false)
	if err != nil || tcAutoNonGem.FunctionCallingConfig.Mode != toolpb.FunctionCallingConfig_AUTO {
		t.Fatalf("tcAutoNonGem = %+v, err=%v", tcAutoNonGem, err)
	}
	tcReq, err := buildToolConfig(&chatpb.ChatToolChoice{Choice: &chatpb.ChatToolChoice_OptionName{OptionName: "required"}}, true)
	if err != nil || tcReq.FunctionCallingConfig.Mode != toolpb.FunctionCallingConfig_ANY {
		t.Fatalf("tcReq = %+v, err=%v", tcReq, err)
	}
	tcNamed, err := buildToolConfig(&chatpb.ChatToolChoice{Choice: &chatpb.ChatToolChoice_ToolName{ToolName: "my_tool"}}, true)
	if err != nil || tcNamed.FunctionCallingConfig.Mode != toolpb.FunctionCallingConfig_ANY || len(tcNamed.FunctionCallingConfig.AllowedFunctionNames) != 1 || tcNamed.FunctionCallingConfig.AllowedFunctionNames[0] != "my_tool" {
		t.Fatalf("tcNamed = %+v, err=%v", tcNamed, err)
	}
	_, err = buildToolConfig(&chatpb.ChatToolChoice{Choice: &chatpb.ChatToolChoice_OptionName{OptionName: "bogus"}}, true)
	assertInvalidArgument(t, err, "unsupported tool choice option")
}

func TestBuildRequest_MediaAndStructuredToolOutputs(t *testing.T) {
	modelInfo := &commonpb.ModelInfo{
		ModelName: "gemini-2.5-pro",
		ModelFeatures: &commonpb.ModelFeatures{
			SupportedMimeTypes: map[string]bool{
				"image/png":       true,
				"application/pdf": true,
			},
		},
	}

	// Structured tool response with nested struct, list, primitives, text content, inline image & URI doc
	imgMime := icontentpb.ImageContent_TYPE_PNG
	docMime := icontentpb.DocumentContent_TYPE_PDF
	promptStruct := &icontentpb.Struct{
		Fields: []*icontentpb.Field{
			{Name: strPtr("null_f"), Value: &icontentpb.Value{Kind: &icontentpb.Value_NullValue{}}},
			{Name: strPtr("num_f"), Value: &icontentpb.Value{Kind: &icontentpb.Value_NumberValue{NumberValue: 42.5}}},
			{Name: strPtr("str_f"), Value: &icontentpb.Value{Kind: &icontentpb.Value_StringValue{StringValue: "ok"}}},
			{Name: strPtr("bool_f"), Value: &icontentpb.Value{Kind: &icontentpb.Value_BoolValue{BoolValue: true}}},
			{Name: strPtr("text_content"), Value: &icontentpb.Value{Kind: &icontentpb.Value_ContentValue{
				ContentValue: &icontentpb.Content{Type: &icontentpb.Content_Text{Text: &icontentpb.TextContent{Text: strPtr("hello text")}}},
			}}},
			{Name: strPtr("items"), Value: &icontentpb.Value{Kind: &icontentpb.Value_ListValue{
				ListValue: &icontentpb.ListValue{Values: []*icontentpb.Value{
					{Kind: &icontentpb.Value_ContentValue{
						ContentValue: &icontentpb.Content{Type: &icontentpb.Content_Image{
							Image: &icontentpb.ImageContent{
								MimeType:  &imgMime,
								DataOrUri: &icontentpb.ImageContent_Data{Data: []byte{0x89, 'P', 'N', 'G'}},
							},
						}},
					}},
					{Kind: &icontentpb.Value_ContentValue{
						ContentValue: &icontentpb.Content{Type: &icontentpb.Content_Document{
							Document: &icontentpb.DocumentContent{
								MimeType:  &docMime,
								Name:      strPtr("report.pdf"),
								DataOrUri: &icontentpb.DocumentContent_Uri{Uri: "gs://bucket/report.pdf"},
							},
						}},
					}},
				}},
			}}},
		},
	}

	req, err := BuildRequest(&BuildRequestParams{
		ModelInfo: modelInfo,
		Messages: []*chatpb.ChatMessagePrompt{
			{
				Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER,
				Prompt: "look at this",
				Media: []*commonpb.Media{
					{
						MimeType:        "image/png",
						Payload:         &commonpb.Media_InlineData{InlineData: []byte{1, 2, 3}},
						MediaResolution: commonpb.MediaResolution_MEDIA_RESOLUTION_HIGH,
					},
					{
						MimeType:        "application/pdf",
						Uri:             "gs://bucket/doc.pdf",
						MediaResolution: commonpb.MediaResolution_MEDIA_RESOLUTION_ULTRA_HIGH,
					},
				},
			},
			{
				Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_SYSTEM,
				ToolCalls: []*commonpb.ChatToolCall{
					{Id: "c1", Name: "fetch"},
				},
			},
			{
				Source:       commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_TOOL,
				ToolCallId:   "c1",
				PromptStruct: promptStruct,
				Media: []*commonpb.Media{
					{MimeType: "image/png", Payload: &commonpb.Media_InlineData{InlineData: []byte{9, 9}}},
				},
			},
		},
	})
	if err != nil {
		t.Fatalf("BuildRequest media/structured error: %v", err)
	}

	// Check user media resolution
	userParts := req.GetRequest().Contents[0].Parts
	if len(userParts) != 3 {
		t.Fatalf("expected 3 user parts, got %d", len(userParts))
	}
	if userParts[1].GetMediaResolution().GetLevel() != contentpb.Part_MediaResolution_MEDIA_RESOLUTION_HIGH {
		t.Fatalf("part 1 resolution = %v", userParts[1].GetMediaResolution())
	}
	if userParts[2].GetMediaResolution().GetLevel() != contentpb.Part_MediaResolution_MEDIA_RESOLUTION_ULTRA_HIGH {
		t.Fatalf("part 2 resolution = %v", userParts[2].GetMediaResolution())
	}

	// Check structured tool response parts (2 extracted from ContentValue + 1 from msg.Media)
	fr := req.GetRequest().Contents[2].Parts[0].GetFunctionResponse()
	if fr.Id != "c1" || fr.Name != "fetch" {
		t.Fatalf("unexpected FunctionResponse header: %+v", fr)
	}
	if len(fr.Parts) != 3 {
		t.Fatalf("expected 3 FunctionResponseParts, got %d", len(fr.Parts))
	}
	expectedAutoName := deterministicMediaDisplayName(0, "image/png", "", []byte{0x89, 'P', 'N', 'G'})
	if fr.Parts[0].GetInlineData().GetDisplayName() != expectedAutoName || len(expectedAutoName) != 32 {
		t.Fatalf("auto displayName = %q, want %q", fr.Parts[0].GetInlineData().GetDisplayName(), expectedAutoName)
	}
	if fr.Parts[1].GetFileData().GetDisplayName() != "report.pdf" || fr.Parts[1].GetFileData().GetFileUri() != "gs://bucket/report.pdf" {
		t.Fatalf("doc FileData = %+v", fr.Parts[1].GetFileData())
	}
	respMap := fr.Response.AsMap()
	if respMap["text_content"] != "hello text" || respMap["num_f"] != 42.5 || respMap["bool_f"] != true {
		t.Fatalf("unexpected structured response map: %v", respMap)
	}
	items := respMap["items"].([]any)
	if items[0].(map[string]any)["$ref"] != expectedAutoName || items[1].(map[string]any)["$ref"] != "report.pdf" {
		t.Fatalf("unexpected $ref items: %v", items)
	}

	// Error cases: missing toolCallID, nil media, unsupported mime
	_, err = BuildRequest(&BuildRequestParams{
		ModelInfo: modelInfo,
		Messages:  []*chatpb.ChatMessagePrompt{{Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_TOOL, ToolCallId: "missing"}},
	})
	assertInvalidArgument(t, err, "tool call id missing not found in map")

	_, err = processMediaData(&chatpb.ChatMessagePrompt{Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER, Media: []*commonpb.Media{nil}}, modelInfo)
	assertInvalidArgument(t, err, "nil media at index 0")

	_, err = processMediaData(&chatpb.ChatMessagePrompt{Media: []*commonpb.Media{{MimeType: "video/mp4"}}}, modelInfo)
	assertInvalidArgument(t, err, "unsupported mime type video/mp4")
}

func TestBuildImageGenerationRequestAndExtractGeneratedImage(t *testing.T) {
	_, err := BuildImageGenerationRequest(nil, 1000)
	assertInvalidArgument(t, err, "image generation request is nil")

	_, err = BuildImageGenerationRequest(&modelapiinterface.ImageGenerationRequest{}, 1000)
	assertInvalidArgument(t, err, "image generation request has neither a prompt nor input media")

	req, err := BuildImageGenerationRequest(&modelapiinterface.ImageGenerationRequest{
		Prompt:       "a sunset",
		TrajectoryID: "traj-img",
		StepIndex:    4,
		InputMedia: []*commonpb.Media{
			{MimeType: "image/jpeg", Payload: &commonpb.Media_InlineData{InlineData: []byte{0xff, 0xd8}}},
		},
	}, 1700000000000)
	if err != nil {
		t.Fatalf("BuildImageGenerationRequest error: %v", err)
	}
	if req.RequestType != "image_gen" {
		t.Fatalf("RequestType = %q", req.RequestType)
	}
	if req.RequestId != "image_gen/1700000000000/traj-img/4" {
		t.Fatalf("RequestId = %q", req.RequestId)
	}
	gc := req.GetRequest().GetGenerationConfig()
	if gc.GetCandidateCount() != 1 || gc.GetImageConfig().GetAspectRatio() != "1:1" {
		t.Fatalf("GenerationConfig = %+v", gc)
	}
	if len(req.GetRequest().Contents[0].Parts) != 2 {
		t.Fatalf("expected 2 parts (text+image), got %d", len(req.GetRequest().Contents[0].Parts))
	}

	// ExtractGeneratedImage
	if _, err := ExtractGeneratedImage(nil); err == nil || !strings.Contains(err.Error(), "no response in generate content result") {
		t.Fatalf("expected nil response error, got %v", err)
	}
	if _, err := ExtractGeneratedImage(&predictionpb.GenerateContentResponse{}); err == nil || !strings.Contains(err.Error(), "no image generated in response") {
		t.Fatalf("expected no image error, got %v", err)
	}
	imgResp, err := ExtractGeneratedImage(&predictionpb.GenerateContentResponse{
		ModelVersion: "imagen-3",
		Candidates: []*contentpb.Candidate{
			{
				Content: &contentpb.Content{
					Parts: []*contentpb.Part{
						{Data: &contentpb.Part_Text{Text: "here it is"}},
						{Data: &contentpb.Part_InlineData{InlineData: &contentpb.Blob{MimeType: "image/png", Data: []byte{1, 2, 3}}}},
					},
				},
			},
		},
	})
	if err != nil {
		t.Fatalf("ExtractGeneratedImage error: %v", err)
	}
	if imgResp.ModelName != "imagen-3" || imgResp.GeneratedMedia.MimeType != "image/png" || !bytes.Equal(imgResp.GeneratedMedia.GetInlineData(), []byte{1, 2, 3}) {
		t.Fatalf("unexpected ImageGenerationResponse: %+v", imgResp)
	}
}

func TestConvertResponse(t *testing.T) {
	if _, err := ConvertResponse(nil); err == nil || err.Error() != "nil CCPA response" {
		t.Fatalf("expected nil CCPA response error, got %v", err)
	}

	rawMeta, _ := structpb.NewStruct(map[string]any{"raw_thought": true})
	fcArgs, _ := structpb.NewStruct(map[string]any{"x": 1})
	signals := &v1internalpb.GenerateContentResponse_Metadata_SafetySignals{
		IntrospectionVerdicts: &v1internalpb.GenerateContentResponse_Metadata_SafetySignals_IntrospectionVerdicts{
			Results: []*v1internalpb.GenerateContentResponse_Metadata_SafetySignals_IntrospectionVerdicts_Result{{}},
		},
	}

	resp := &v1internalpb.GenerateContentResponse{
		TraceId: "trace-1",
		ConsumedCredits: []*creditspb.Credits{
			{CreditType: creditspb.Credits_GOOGLE_ONE_AI, CreditAmount: 5},
		},
		Metadata: &v1internalpb.GenerateContentResponse_Metadata{
			SafetySignals: signals,
		},
		Response: &predictionpb.GenerateContentResponse{
			ResponseId:   "resp-1",
			ModelVersion: "gemini-2.5-pro",
			Candidates: []*contentpb.Candidate{
				{
					FinishReason:  contentpb.Candidate_STOP,
					FinishMessage: strPtr("done"),
					CitationMetadata: &contentpb.CitationMetadata{
						Citations: []*contentpb.Citation{
							{StartIndex: 1, EndIndex: 5, Uri: "https://example.com", Title: "Ex", License: "MIT"},
						},
					},
					GroundingMetadata: &contentpb.GroundingMetadata{
						GroundingChunks: []*contentpb.GroundingChunk{
							{
								ChunkType: &contentpb.GroundingChunk_Web_{
									Web: &contentpb.GroundingChunk_Web{
										Uri:   strPtr("https://web.dev"),
										Title: strPtr("WebDev"),
										Text:  "snippet",
									},
								},
							},
							{
								ChunkType: &contentpb.GroundingChunk_GenericReference_{
									GenericReference: &contentpb.GroundingChunk_GenericReference{Id: "ref-9"},
								},
							},
						},
						GroundingSupports: []*contentpb.GroundingSupport{
							{
								Segment:               &contentpb.Segment{StartIndex: 0, EndIndex: 4, Text: "text"},
								GroundingChunkIndices: []int32{0},
							},
						},
					},
					Content: &contentpb.Content{
						Parts: []*contentpb.Part{
							{Data: &contentpb.Part_Text{Text: "raw1"}, RawThought: true},
							{Data: &contentpb.Part_Text{Text: "raw2"}, Metadata: &contentpb.Part_CustomMetadata{CustomMetadata: rawMeta}},
							{Data: &contentpb.Part_Text{Text: "think"}, Thought: true, ThoughtSignature: []byte("s1")},
							{Data: &contentpb.Part_Text{Text: "ans"}},
							{Data: &contentpb.Part_Text{Text: ""}, ThoughtSignature: []byte("s2")},
							{Data: &contentpb.Part_FunctionCall{FunctionCall: &toolpb.FunctionCall{Name: "my_fn", Args: fcArgs}}, ThoughtSignature: []byte("s3")},
							{Data: &contentpb.Part_FunctionCall{FunctionCall: &toolpb.FunctionCall{
								PartialArgs: []*toolpb.PartialArg{
									{Delta: &toolpb.PartialArg_StringValue{StringValue: "chunk1"}},
								},
							}}},
							{Data: &contentpb.Part_ToolCall_{ToolCall: &contentpb.Part_ToolCall{Id: "ignored"}}},
						},
					},
				},
			},
			UsageMetadata: &predictionpb.GenerateContentResponse_UsageMetadata{
				PromptTokenCount:        100,
				CachedContentTokenCount: 25,
				ThoughtsTokenCount:      10,
				CandidatesTokenCount:    30,
				PromptTokensDetails: []*contentpb.ModalityTokenCount{
					{Modality: contentpb.Modality_TEXT, TokenCount: 80},
					{Modality: contentpb.Modality_IMAGE, TokenCount: 20},
				},
			},
		},
	}

	chunk, err := ConvertResponse(resp)
	if err != nil {
		t.Fatalf("ConvertResponse error: %v", err)
	}
	if chunk.ID != "resp-1" || chunk.ProviderAssignedMessageID != "resp-1" || chunk.ResponseModel != "gemini-2.5-pro" || chunk.TraceID != "trace-1" {
		t.Fatalf("unexpected metadata fields: %+v", chunk)
	}
	if chunk.DeltaRawThinking != "raw1raw2" || chunk.DeltaThinking != "think" || chunk.DeltaText != "ans" || chunk.DeltaRawGeneration != "thinkans" {
		t.Fatalf("unexpected text deltas: raw=%q think=%q text=%q gen=%q", chunk.DeltaRawThinking, chunk.DeltaThinking, chunk.DeltaText, chunk.DeltaRawGeneration)
	}
	if !bytes.Equal(chunk.DeltaSignature, []byte("s1s2")) {
		t.Fatalf("DeltaSignature = %q, want s1s2", chunk.DeltaSignature)
	}
	if len(chunk.DeltaToolCalls) != 2 {
		t.Fatalf("len(DeltaToolCalls) = %d, want 2", len(chunk.DeltaToolCalls))
	}
	if chunk.DeltaToolCalls[0].Name != "my_fn" || chunk.DeltaToolCalls[0].ArgumentsJson != `{"x":1}` || !bytes.Equal(chunk.DeltaToolCalls[0].ThinkingSignature, []byte("s3")) {
		t.Fatalf("tool call 0 = %+v", chunk.DeltaToolCalls[0])
	}
	if _, err := uuid.Parse(chunk.DeltaToolCalls[0].Id); err != nil {
		t.Fatalf("expected auto UUID for empty fc.Id, got %q", chunk.DeltaToolCalls[0].Id)
	}
	if chunk.DeltaToolCalls[1].ArgumentsJson != "chunk1" {
		t.Fatalf("partial arg tool call = %+v", chunk.DeltaToolCalls[1])
	}
	if chunk.StopReason != commonpb.StopReason_STOP_REASON_STOP_PATTERN || chunk.StopMessage != "done" {
		t.Fatalf("StopReason=%v StopMessage=%q", chunk.StopReason, chunk.StopMessage)
	}
	if chunk.Usage.InputTokens != 75 || chunk.Usage.CacheReadTokens != 25 || chunk.Usage.ThinkingOutputTokens != 10 || chunk.Usage.ResponseOutputTokens != 30 || chunk.Usage.OutputTokens != 40 || chunk.DeltaTokens != 30 {
		t.Fatalf("Usage=%+v DeltaTokens=%d", chunk.Usage, chunk.DeltaTokens)
	}
	if chunk.Usage.MessageId != "resp-1" || chunk.Usage.ResponseId != "resp-1" {
		t.Fatalf("Usage IDs = %q / %q", chunk.Usage.MessageId, chunk.Usage.ResponseId)
	}
	if len(chunk.CitationMetadata.GetCitations()) != 1 || len(chunk.GroundingMetadata.GetSources()) != 2 || len(chunk.GroundingMetadata.GetGroundingSupports()) != 1 {
		t.Fatalf("unexpected citations/grounding: %+v %+v", chunk.CitationMetadata, chunk.GroundingMetadata)
	}
	if chunk.GroundingMetadata.Sources[0].GetWeb().GetSnippet() != "snippet" || chunk.GroundingMetadata.Sources[1].ReferenceId != "ref-9" {
		t.Fatalf("unexpected grounding sources: %+v", chunk.GroundingMetadata.Sources)
	}
	if chunk.DeltaCustomExtensions == nil || !proto.HasExtension(chunk.DeltaCustomExtensions, safetysignalsextpb.E_SafetySignals) {
		t.Fatalf("expected safety signals extension in DeltaCustomExtensions")
	}

	// FinishReason table coverage
	finishCases := []struct {
		in   contentpb.Candidate_FinishReason
		want commonpb.StopReason
	}{
		{contentpb.Candidate_STOP, commonpb.StopReason_STOP_REASON_STOP_PATTERN},
		{contentpb.Candidate_MAX_TOKENS, commonpb.StopReason_STOP_REASON_MAX_TOKENS},
		{contentpb.Candidate_CONTINUATION, commonpb.StopReason_STOP_REASON_MAX_TOKENS},
		{contentpb.Candidate_SAFETY, commonpb.StopReason_STOP_REASON_CONTENT_FILTER},
		{contentpb.Candidate_MODEL_ARMOR, commonpb.StopReason_STOP_REASON_CONTENT_FILTER},
		{contentpb.Candidate_MALFORMED_FUNCTION_CALL, commonpb.StopReason_STOP_REASON_IMPROPER_FORMAT},
		{contentpb.Candidate_UNEXPECTED_TOOL_CALL, commonpb.StopReason_STOP_REASON_IMPROPER_FORMAT},
		{contentpb.Candidate_TOO_MANY_TOOL_CALLS, commonpb.StopReason_STOP_REASON_ERROR},
		{contentpb.Candidate_OTHER, commonpb.StopReason_STOP_REASON_OTHER},
		{contentpb.Candidate_NO_IMAGE, commonpb.StopReason_STOP_REASON_OTHER},
	}
	for _, tc := range finishCases {
		c, err := ConvertResponse(&v1internalpb.GenerateContentResponse{
			Response: &predictionpb.GenerateContentResponse{
				Candidates: []*contentpb.Candidate{{FinishReason: tc.in}},
			},
		})
		if err != nil || c.StopReason != tc.want {
			t.Errorf("FinishReason %v -> StopReason=%v (err=%v), want %v", tc.in, c.StopReason, err, tc.want)
		}
	}

	// PromptFeedback block with 0 candidates
	blocked, err := ConvertResponse(&v1internalpb.GenerateContentResponse{
		Response: &predictionpb.GenerateContentResponse{
			PromptFeedback: &predictionpb.GenerateContentResponse_PromptFeedback{
				BlockReason: predictionpb.GenerateContentResponse_PromptFeedback_SAFETY,
			},
		},
	})
	if err != nil || blocked.StopReason != commonpb.StopReason_STOP_REASON_CONTENT_FILTER || blocked.StopMessage != "SAFETY" {
		t.Fatalf("blocked chunk = %+v, err=%v", blocked, err)
	}
}

type fakeReceiver struct {
	items  []*v1internalpb.GenerateContentResponse
	endErr error
	hdr    http.Header
	idx    int
	closed bool
}

func (f *fakeReceiver) Recv() (*v1internalpb.GenerateContentResponse, error) {
	if f.idx < len(f.items) {
		item := f.items[f.idx]
		f.idx++
		return item, nil
	}
	if f.endErr != nil {
		return nil, f.endErr
	}
	return nil, io.EOF
}

func (f *fakeReceiver) Header() http.Header { return f.hdr }
func (f *fakeReceiver) Close() error        { f.closed = true; return nil }

func TestResponseStream(t *testing.T) {
	mapper := toolname.NewMapper()
	sanitized, err := mapper.Sanitize("mcp.server/read-file")
	if err != nil {
		t.Fatalf("mapper.Sanitize error: %v", err)
	}

	hdr := make(http.Header)
	hdr.Set(sherlogLinkHeader, "https://sherlog/123")

	rx := &fakeReceiver{
		hdr: hdr,
		items: []*v1internalpb.GenerateContentResponse{
			{
				Response: &predictionpb.GenerateContentResponse{
					ResponseId: "r-100",
					Candidates: []*contentpb.Candidate{
						{
							Content: &contentpb.Content{
								Parts: []*contentpb.Part{
									{Data: &contentpb.Part_FunctionCall{FunctionCall: &toolpb.FunctionCall{Id: "tc1", Name: sanitized}}},
								},
							},
						},
					},
				},
			},
			{
				Response: &predictionpb.GenerateContentResponse{
					Candidates: []*contentpb.Candidate{
						{Content: &contentpb.Content{Parts: []*contentpb.Part{{Data: &contentpb.Part_Text{Text: "done"}}}}},
					},
					UsageMetadata: &predictionpb.GenerateContentResponse_UsageMetadata{
						PromptTokenCount:     10,
						CandidatesTokenCount: 5,
					},
				},
			},
		},
	}

	annotateCalls := 0
	doneCalls := 0
	var doneErr error
	stream := NewResponseStream(
		rx,
		WithToolNames(mapper),
		WithAnnotateUsage(func(u *commonpb.ModelUsageStats) {
			annotateCalls++
			u.ApiProvider = commonpb.APIProvider_API_PROVIDER_GOOGLE_GEMINI
		}),
		WithOnDone(func(err error) {
			doneCalls++
			doneErr = err
		}),
	)

	if !stream.Receive() {
		t.Fatalf("expected chunk 1, err=%v", stream.Err())
	}
	c1 := stream.Msg()
	if c1.DeltaToolCalls[0].Name != "mcp.server/read-file" {
		t.Fatalf("tool name not reverse mapped: %q", c1.DeltaToolCalls[0].Name)
	}
	if c1.SherlogLink != "https://sherlog/123" {
		t.Fatalf("chunk 1 SherlogLink = %q", c1.SherlogLink)
	}
	if c1.Usage == nil || c1.Usage.ResponseId != "r-100" || c1.Usage.MessageId != "r-100" || c1.Usage.ApiProvider != commonpb.APIProvider_API_PROVIDER_GOOGLE_GEMINI {
		t.Fatalf("chunk 1 synthetic usage = %+v", c1.Usage)
	}

	if !stream.Receive() {
		t.Fatalf("expected chunk 2, err=%v", stream.Err())
	}
	c2 := stream.Msg()
	if c2.SherlogLink != "" {
		t.Fatalf("SherlogLink should only be emitted once, got %q", c2.SherlogLink)
	}
	if c2.Usage.ResponseId != "r-100" || c2.Usage.MessageId != "r-100" || c2.Usage.ResponseOutputTokens != 5 {
		t.Fatalf("chunk 2 usage = %+v", c2.Usage)
	}

	if stream.Receive() {
		t.Fatalf("expected EOF")
	}
	if stream.Err() != nil {
		t.Fatalf("unexpected Err on EOF: %v", stream.Err())
	}
	if err := stream.Close(); err != nil {
		t.Fatalf("Close error: %v", err)
	}
	if annotateCalls != 2 || doneCalls != 1 || doneErr != nil || !rx.closed {
		t.Fatalf("annotateCalls=%d doneCalls=%d doneErr=%v closed=%v", annotateCalls, doneCalls, doneErr, rx.closed)
	}

	// Error wrapping test
	boom := errors.New("boom")
	errStream := NewResponseStream(
		&fakeReceiver{endErr: boom},
		WithWrapErr(func(err error) error { return errors.New("wrapped:" + err.Error()) }),
	)
	if errStream.Receive() {
		t.Fatalf("expected false on error")
	}
	if errStream.Err() == nil || errStream.Err().Error() != "wrapped:boom" {
		t.Fatalf("wrapped Err = %v", errStream.Err())
	}
}

type fakeTransport struct {
	legs     []*fakeReceiver
	seenReqs []*v1internalpb.GenerateContentRequest
}

func (f *fakeTransport) Stream(_ context.Context, _ transports.CallMetadata, req *v1internalpb.GenerateContentRequest) (transports.ProtoReceiver[*v1internalpb.GenerateContentResponse], error) {
	f.seenReqs = append(f.seenReqs, req)
	idx := len(f.seenReqs) - 1
	return f.legs[idx], nil
}

func (f *fakeTransport) Unary(context.Context, transports.CallMetadata, *v1internalpb.GenerateContentRequest) (*v1internalpb.GenerateContentResponse, error) {
	return nil, errors.New("unused")
}

func (f *fakeTransport) ClassifyTransportError(error) transports.ClassifyErrorResult {
	return transports.ClassifyErrorResult{}
}

func TestContinuation_CloneAndMultiLegStream(t *testing.T) {
	maxOut := int32(1000)
	baseReq := &v1internalpb.GenerateContentRequest{
		Project:     "proj-1",
		Model:       "gemini-2.5-pro",
		RequestId:   "req-leg-0",
		RequestType: "agent",
		Request: &predictionpb.GenerateContentRequest{
			SessionId: "sess-1",
			Contents:  []*contentpb.Content{{Role: "user", Parts: []*contentpb.Part{{Data: &contentpb.Part_Text{Text: "write"}}}}},
			GenerationConfig: &contentpb.GenerationConfig{
				MaxOutputTokens: &maxOut,
			},
		},
	}

	// Verify cloneCCPARequestWithContinuationToken
	cloned := cloneCCPARequestWithContinuationToken(baseReq, []byte("tok-1"), "req-leg-1")
	if cloned.RequestId != "req-leg-1" || cloned.Project != "proj-1" || cloned.Model != "gemini-2.5-pro" {
		t.Fatalf("cloned outer = %+v", cloned)
	}
	if !bytes.Equal(cloned.Request.ContinuationToken, []byte("tok-1")) || cloned.Request.SessionId != "sess-1" {
		t.Fatalf("cloned inner = %+v", cloned.Request)
	}
	if cloned.Request.GenerationConfig == baseReq.Request.GenerationConfig {
		t.Fatalf("expected GenerationConfig to be deep-cloned")
	}

	// End-to-end 2-leg continuation stream using NewContinuationWireAdapter
	ft := &fakeTransport{
		legs: []*fakeReceiver{
			{
				items: []*v1internalpb.GenerateContentResponse{
					{
						TraceId: "trace-leg-1",
						Response: &predictionpb.GenerateContentResponse{
							ModelVersion: "gemini-2.5-pro",
							Candidates: []*contentpb.Candidate{
								{
									Content:           &contentpb.Content{Role: "model", Parts: []*contentpb.Part{{Data: &contentpb.Part_Text{Text: "part1 "}}}},
									ContinuationToken: []byte("tok-leg-2"),
									FinishReason:      contentpb.Candidate_CONTINUATION,
								},
							},
							UsageMetadata: &predictionpb.GenerateContentResponse_UsageMetadata{
								PromptTokenCount:        100,
								CachedContentTokenCount: 20,
								ThoughtsTokenCount:      10,
								CandidatesTokenCount:    30,
								PromptTokensDetails:     []*contentpb.ModalityTokenCount{{Modality: contentpb.Modality_TEXT, TokenCount: 100}},
							},
						},
					},
				},
			},
			{
				items: []*v1internalpb.GenerateContentResponse{
					// Pre-candidate usage-only chunk on leg 2 should replay pinned leg-1 snapshot
					{
						Response: &predictionpb.GenerateContentResponse{
							UsageMetadata: &predictionpb.GenerateContentResponse_UsageMetadata{
								PromptTokenCount:     999,
								CandidatesTokenCount: 0,
							},
						},
					},
					{
						TraceId: "trace-leg-2",
						Response: &predictionpb.GenerateContentResponse{
							ModelVersion: "gemini-2.5-pro",
							Candidates: []*contentpb.Candidate{
								{
									Content:      &contentpb.Content{Role: "model", Parts: []*contentpb.Part{{Data: &contentpb.Part_Text{Text: "part2"}}}},
									FinishReason: contentpb.Candidate_STOP,
								},
							},
							UsageMetadata: &predictionpb.GenerateContentResponse_UsageMetadata{
								PromptTokenCount:        140,
								CachedContentTokenCount: 120,
								ThoughtsTokenCount:      5,
								CandidatesTokenCount:    15,
								PromptTokensDetails:     []*contentpb.ModalityTokenCount{{Modality: contentpb.Modality_TEXT, TokenCount: 140}},
							},
						},
					},
				},
			},
		},
	}

	contStream, err := continuation.NewStream(continuation.StreamConfig[*v1internalpb.GenerateContentRequest, *v1internalpb.GenerateContentResponse]{
		Ctx:         context.Background(),
		Transport:   ft,
		BaseRequest: baseReq,
		Adapter:     NewContinuationWireAdapter(),
		NextRequestID: func() string {
			return "req-leg-2"
		},
	})
	if err != nil {
		t.Fatalf("continuation.NewStream error: %v", err)
	}
	defer contStream.Close()

	// Chunk 1 (leg 1): FinishReason must be suppressed
	r1, err := contStream.Recv()
	if err != nil {
		t.Fatalf("Recv 1 error: %v", err)
	}
	if r1.GetResponse().Candidates[0].FinishReason != contentpb.Candidate_FINISH_REASON_UNSPECIFIED {
		t.Fatalf("leg 1 FinishReason = %v, want suppressed UNSPECIFIED", r1.GetResponse().Candidates[0].FinishReason)
	}

	// Chunk 2 (leg 2 pre-candidate usage replay): must keep pinned prompt=100, cached=20
	r2, err := contStream.Recv()
	if err != nil {
		t.Fatalf("Recv 2 error: %v", err)
	}
	if u := r2.GetResponse().UsageMetadata; u.PromptTokenCount != 100 || u.CachedContentTokenCount != 20 || u.CandidatesTokenCount != 30 {
		t.Fatalf("pre-candidate replay usage = %+v", u)
	}

	// Chunk 3 (leg 2 final candidate): cumulative thoughts=15, candidates=45, pinned prompt=100, cached=20, initial promptDetails reused
	r3, err := contStream.Recv()
	if err != nil {
		t.Fatalf("Recv 3 error: %v", err)
	}
	if r3.GetResponse().Candidates[0].FinishReason != contentpb.Candidate_STOP {
		t.Fatalf("leg 2 FinishReason = %v, want STOP", r3.GetResponse().Candidates[0].FinishReason)
	}
	u3 := r3.GetResponse().UsageMetadata
	if u3.PromptTokenCount != 100 || u3.CachedContentTokenCount != 20 || u3.ThoughtsTokenCount != 15 || u3.CandidatesTokenCount != 45 || u3.TotalTokenCount != 160 {
		t.Fatalf("leg 2 aggregated usage = %+v", u3)
	}
	if len(u3.PromptTokensDetails) != 1 || u3.PromptTokensDetails[0].TokenCount != 100 {
		t.Fatalf("leg 2 PromptTokensDetails = %+v, want reused initial [100]", u3.PromptTokensDetails)
	}

	if _, err := contStream.Recv(); !errors.Is(err, io.EOF) {
		t.Fatalf("expected EOF, got %v", err)
	}
	if len(ft.seenReqs) != 2 || ft.seenReqs[1].RequestId != "req-leg-2" || !bytes.Equal(ft.seenReqs[1].Request.ContinuationToken, []byte("tok-leg-2")) {
		t.Fatalf("unexpected continuation request: %+v", ft.seenReqs)
	}

	// Verify newSyntheticMaxTokens
	adapter := NewContinuationWireAdapter()
	var orch continuation.Orchestrator
	_ = adapter.ProcessResponse(&v1internalpb.GenerateContentResponse{
		TraceId: "t-synth",
		Response: &predictionpb.GenerateContentResponse{
			ModelVersion: "gemini-2.5-pro",
			Candidates: []*contentpb.Candidate{
				{
					Content:      &contentpb.Content{Role: "model", Parts: []*contentpb.Part{{Data: &contentpb.Part_Text{Text: "hi"}}}},
					FinishReason: contentpb.Candidate_CONTINUATION,
				},
			},
			UsageMetadata: &predictionpb.GenerateContentResponse_UsageMetadata{
				PromptTokenCount:     50,
				CandidatesTokenCount: 25,
			},
		},
	}, &orch)
	synth := adapter.NewSyntheticMaxTokens(&orch)
	if synth.TraceId != "t-synth" || synth.Response.ModelVersion != "gemini-2.5-pro" ||
		synth.Response.Candidates[0].FinishReason != contentpb.Candidate_MAX_TOKENS ||
		synth.Response.UsageMetadata.PromptTokenCount != 50 || synth.Response.UsageMetadata.CandidatesTokenCount != 25 {
		t.Fatalf("unexpected synthetic MAX_TOKENS response: %+v", synth)
	}
}

func TestStructuredConverterErrorsAndStreamConvertFailure(t *testing.T) {
	modelInfo := &commonpb.ModelInfo{
		ModelFeatures: &commonpb.ModelFeatures{
			SupportedMimeTypes: map[string]bool{"image/png": true},
		},
	}
	conv := masterStructConverter{modelInfo: modelInfo}

	// Unhandled Value.kind (unset)
	_, err := conv.fromValue(&icontentpb.Value{})
	assertInvalidArgument(t, err, "unhandled Value.kind")

	// Missing MIME type
	_, err = conv.fromContent(&icontentpb.Content{
		Type: &icontentpb.Content_Image{Image: &icontentpb.ImageContent{}},
	})
	assertInvalidArgument(t, err, "unsupported or unspecified MIME type in content value")

	// Unsupported MIME type
	mp4 := icontentpb.VideoContent_TYPE_MP4
	_, err = conv.fromContent(&icontentpb.Content{
		Type: &icontentpb.Content_Video{Video: &icontentpb.VideoContent{MimeType: &mp4, DataOrUri: &icontentpb.VideoContent_Uri{Uri: "gs://v"}}},
	})
	assertInvalidArgument(t, err, `unsupported mime type "video/mp4"`)

	// Neither URI nor inline data
	png := icontentpb.ImageContent_TYPE_PNG
	_, err = conv.fromContent(&icontentpb.Content{
		Type: &icontentpb.Content_Image{Image: &icontentpb.ImageContent{MimeType: &png}},
	})
	assertInvalidArgument(t, err, "media content value has neither URI nor inline data")

	// Invalid JSON in processToolCalls
	_, err = processToolCalls(&chatpb.ChatMessagePrompt{
		ToolCalls: []*commonpb.ChatToolCall{{Id: "1", Name: "f", ArgumentsJson: "{bad"}},
	}, map[string]string{})
	assertInvalidArgument(t, err, "failed to unmarshal tool call arguments")

	// ConvertResponse failure inside ResponseStream closes underlying receiver
	rx := &fakeReceiver{items: []*v1internalpb.GenerateContentResponse{nil}}
	rs := NewResponseStream(rx)
	if rs.Receive() {
		t.Fatalf("expected Receive to fail on nil response")
	}
	if rs.Err() == nil || rs.Err().Error() != "nil CCPA response" || !rx.closed {
		t.Fatalf("expected nil CCPA response error and closed stream, got err=%v closed=%v", rs.Err(), rx.closed)
	}
}

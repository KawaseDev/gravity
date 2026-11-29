package genaisdk

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"iter"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync/atomic"
	"testing"

	"connectrpc.com/connect"
	"google.golang.org/genai"
	"google.golang.org/protobuf/proto"
	"google.golang.org/protobuf/types/known/structpb"

	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	contentpb "lsrestored/gen/learning/genai/api/interactions/proto/content_go_proto"
	chatpb "lsrestored/gen/third_party/jetski/chat_pb/chat_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	"lsrestored/modelapiinterface"
)

type mockGenAIClient struct {
	generateContentFn       func(ctx context.Context, model string, contents []*genai.Content, config *genai.GenerateContentConfig) (*genai.GenerateContentResponse, error)
	generateContentStreamFn func(ctx context.Context, model string, contents []*genai.Content, config *genai.GenerateContentConfig) iter.Seq2[*genai.GenerateContentResponse, error]
}

func (m *mockGenAIClient) GenerateContent(ctx context.Context, model string, contents []*genai.Content, config *genai.GenerateContentConfig) (*genai.GenerateContentResponse, error) {
	if m.generateContentFn != nil {
		return m.generateContentFn(ctx, model, contents, config)
	}
	return nil, errors.New("unexpected GenerateContent call")
}

func (m *mockGenAIClient) GenerateContentStream(ctx context.Context, model string, contents []*genai.Content, config *genai.GenerateContentConfig) iter.Seq2[*genai.GenerateContentResponse, error] {
	if m.generateContentStreamFn != nil {
		return m.generateContentStreamFn(ctx, model, contents, config)
	}
	return func(yield func(*genai.GenerateContentResponse, error) bool) {}
}

type mockCodeAssistClient struct {
	modelInfos  []*commonpb.ModelInfo
	modelErr    error
	availResp   *v1internalpb.FetchAvailableModelsResponse
	availErr    error
	cascadeData *commonpb.CascadeModelConfigData
	cascadeErr  error
}

func (m *mockCodeAssistClient) GetCascadeModelConfigData(context.Context) (*commonpb.CascadeModelConfigData, error) {
	return m.cascadeData, m.cascadeErr
}

func (m *mockCodeAssistClient) GetFetchAvailableModelsResponse(context.Context, bool) (*v1internalpb.FetchAvailableModelsResponse, error) {
	return m.availResp, m.availErr
}

func (m *mockCodeAssistClient) GetModelInfos(context.Context) ([]*commonpb.ModelInfo, error) {
	return m.modelInfos, m.modelErr
}

type mockCatalog struct {
	infos map[commonpb.Model]*commonpb.ModelInfo
}

func (m *mockCatalog) GetModelInfo(modelName string, _ int32) (*commonpb.ModelInfo, error) {
	for _, info := range m.infos {
		if info.ModelName == modelName || info.ChatModelName == modelName {
			return info, nil
		}
	}
	return nil, fmt.Errorf("unknown model %q", modelName)
}

func (m *mockCatalog) GetModelInfoFromKey(model commonpb.Model) (*commonpb.ModelInfo, error) {
	if info, ok := m.infos[model]; ok {
		return info, nil
	}
	return nil, fmt.Errorf("unknown model %v", model)
}

func (m *mockCatalog) GetModelInfos() ([]*commonpb.ModelInfo, error) {
	out := make([]*commonpb.ModelInfo, 0, len(m.infos))
	for _, info := range m.infos {
		out = append(out, info)
	}
	return out, nil
}

func geminiTestModelInfo() *commonpb.ModelInfo {
	return &commonpb.ModelInfo{
		ModelId:       commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
		ModelName:     "gemini-2.5-pro",
		ChatModelName: "gemini-2.5-pro",
		ApiProvider:   commonpb.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelFeatures: &commonpb.ModelFeatures{
			SupportsThinking:           proto.Bool(true),
			SupportsThoughtCirculation: proto.Bool(true),
			SupportedMimeTypes: map[string]bool{
				"image/png":       true,
				"video/mp4":       true,
				"application/pdf": true,
			},
		},
		ThinkingBudget: 2048,
	}
}

func TestHashToSessionID(t *testing.T) {
	id1 := hashToSessionID("traj-123")
	id2 := hashToSessionID("traj-123")
	id3 := hashToSessionID("traj-456")
	if id1 != id2 {
		t.Fatalf("hashToSessionID not deterministic: %q != %q", id1, id2)
	}
	if id1 == id3 {
		t.Fatalf("hashToSessionID collision on distinct inputs: %q", id1)
	}
	// Known FNV-1a 64-bit empty string = 0xcbf29ce484222325 = -3750763034362895579 as int64.
	if got := hashToSessionID(""); got != "-3750763034362895579" {
		t.Fatalf("hashToSessionID(\"\") = %q, want -3750763034362895579", got)
	}
}

func TestIsCustomBaseURL(t *testing.T) {
	cases := []struct {
		url  string
		want bool
	}{
		{"", false},
		{"https://generativelanguage.googleapis.com", false},
		{"https://generativelanguage.googleapis.com/", false},
		{"https://generativelanguage.googleapis.com//", true},
		{"https://proxy.example.com", true},
		{"http://127.0.0.1:8080", true},
	}
	for _, tc := range cases {
		if got := isCustomBaseURL(tc.url); got != tc.want {
			t.Errorf("isCustomBaseURL(%q) = %v, want %v", tc.url, got, tc.want)
		}
	}
}

func TestResolveWireModelNameAndMergeOverride(t *testing.T) {
	if got := resolveWireModelName(nil); got != "" {
		t.Fatalf("nil ModelInfo = %q, want empty", got)
	}
	if got := resolveWireModelName(&commonpb.ModelInfo{ChatModelName: "  my-chat-model  ", ModelName: "ignored"}); got != "my-chat-model" {
		t.Fatalf("ChatModelName precedence failed: got %q", got)
	}
	if got := resolveWireModelName(&commonpb.ModelInfo{ModelName: "GEMINI"}); got != "" {
		t.Fatalf("placeholder GEMINI should resolve empty, got %q", got)
	}
	if got := resolveWireModelName(&commonpb.ModelInfo{ModelName: "Unspecified"}); got != "" {
		t.Fatalf("placeholder Unspecified should resolve empty, got %q", got)
	}
	if got := resolveWireModelName(&commonpb.ModelInfo{ModelName: "gemini-2.5-flash"}); got != "gemini-2.5-flash" {
		t.Fatalf("ModelName resolution failed: got %q", got)
	}

	base := &commonpb.ModelInfo{
		ModelId:        commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
		ModelName:      "gemini-2.5-pro",
		ThinkingBudget: 1024,
	}
	override := &commonpb.ModelInfo{
		ChatModelName: "custom-override-model",
	}
	merged := mergeModelInfoOverride(base, override)
	if merged.ChatModelName != "custom-override-model" || merged.ModelName != "gemini-2.5-pro" || merged.ThinkingBudget != 1024 {
		t.Fatalf("unexpected merged ModelInfo: %+v", merged)
	}
	if base.ChatModelName != "" {
		t.Fatalf("mergeModelInfoOverride mutated base")
	}
	if mergeModelInfoOverride(base, nil) != base {
		t.Fatalf("nil override should return base unchanged")
	}
	onlyOverride := mergeModelInfoOverride(nil, override)
	if onlyOverride == override || onlyOverride.ChatModelName != "custom-override-model" {
		t.Fatalf("nil base should clone override")
	}
}

func TestResolveModelInfoAndName(t *testing.T) {
	ctx := context.Background()
	info := geminiTestModelInfo()

	t.Run("CodeAssistClient success", func(t *testing.T) {
		c := New(Config{
			CodeAssistClient: &mockCodeAssistClient{modelInfos: []*commonpb.ModelInfo{info}},
		})
		gotInfo, wire, err := c.resolveModelInfoAndName(ctx, &modelapiinterface.ModelRequest{
			Model: info.ModelId,
		})
		if err != nil {
			t.Fatalf("unexpected err: %v", err)
		}
		if wire != "gemini-2.5-pro" || gotInfo.ModelId != info.ModelId {
			t.Fatalf("got (%v, %q)", gotInfo, wire)
		}
	})

	t.Run("CodeAssistClient error with override fallback", func(t *testing.T) {
		c := New(Config{
			CodeAssistClient: &mockCodeAssistClient{modelErr: errors.New("backend down")},
		})
		gotInfo, wire, err := c.resolveModelInfoAndName(ctx, &modelapiinterface.ModelRequest{
			CustomModelInfoOverride: &commonpb.ModelInfo{ChatModelName: "byom-gemini"},
		})
		if err != nil {
			t.Fatalf("unexpected err: %v", err)
		}
		if wire != "byom-gemini" || gotInfo.ChatModelName != "byom-gemini" {
			t.Fatalf("got (%v, %q)", gotInfo, wire)
		}
	})

	t.Run("CodeAssistClient error without override", func(t *testing.T) {
		c := New(Config{
			CodeAssistClient: &mockCodeAssistClient{modelErr: errors.New("boom")},
		})
		_, _, err := c.resolveModelInfoAndName(ctx, &modelapiinterface.ModelRequest{
			Model: info.ModelId,
		})
		if err == nil || !strings.Contains(err.Error(), "failed to get model infos for lookup") {
			t.Fatalf("unexpected err: %v", err)
		}
	})

	t.Run("ModelCatalog path", func(t *testing.T) {
		c := New(Config{
			ModelCatalog: &mockCatalog{infos: map[commonpb.Model]*commonpb.ModelInfo{info.ModelId: info}},
		})
		_, wire, err := c.resolveModelInfoAndName(ctx, &modelapiinterface.ModelRequest{
			Model: info.ModelId,
		})
		if err != nil || wire != "gemini-2.5-pro" {
			t.Fatalf("got wire=%q err=%v", wire, err)
		}
		_, _, err = c.resolveModelInfoAndName(ctx, &modelapiinterface.ModelRequest{})
		if err == nil || !strings.Contains(err.Error(), "could not find model info") {
			t.Fatalf("expected missing model info err, got %v", err)
		}
	})
}

func TestGetModelInfosAndCascadeConfig(t *testing.T) {
	ctx := context.Background()
	info := geminiTestModelInfo()

	cEmpty := New(Config{})
	if _, err := cEmpty.GetModelInfos(ctx); err == nil || err.Error() != "code assist client is required" {
		t.Fatalf("unexpected GetModelInfos err: %v", err)
	}
	if _, err := cEmpty.GetCascadeModelConfigData(ctx); err == nil || err.Error() != "code assist client is required" {
		t.Fatalf("unexpected GetCascadeModelConfigData err: %v", err)
	}

	cCat := New(Config{
		ModelCatalog: &mockCatalog{infos: map[commonpb.Model]*commonpb.ModelInfo{info.ModelId: info}},
	})
	infos, err := cCat.GetModelInfos(ctx)
	if err != nil || len(infos) != 1 {
		t.Fatalf("catalog GetModelInfos = (%v, %v)", infos, err)
	}

	wantCascade := &commonpb.CascadeModelConfigData{}
	cCA := New(Config{
		CodeAssistClient: &mockCodeAssistClient{
			modelInfos:  []*commonpb.ModelInfo{info},
			cascadeData: wantCascade,
		},
	})
	infos, err = cCA.GetModelInfos(ctx)
	if err != nil || len(infos) != 1 {
		t.Fatalf("CA GetModelInfos = (%v, %v)", infos, err)
	}
	gotCascade, err := cCA.GetCascadeModelConfigData(ctx)
	if err != nil || gotCascade != wantCascade {
		t.Fatalf("CA GetCascadeModelConfigData = (%v, %v)", gotCascade, err)
	}
}

func TestBuildGenerateContentRequestFull(t *testing.T) {
	info := geminiTestModelInfo()
	imgBytes := []byte{0x89, 'P', 'N', 'G', 0x0d, 0x0a}
	vidBytes := []byte{0x00, 0x00, 0x00, 0x18}
	promptStruct := &contentpb.Struct{
		Fields: []*contentpb.Field{
			{Name: proto.String("str"), Value: &contentpb.Value{Kind: &contentpb.Value_StringValue{StringValue: "ok"}}},
			{Name: proto.String("num"), Value: &contentpb.Value{Kind: &contentpb.Value_NumberValue{NumberValue: 42}}},
			{Name: proto.String("flag"), Value: &contentpb.Value{Kind: &contentpb.Value_BoolValue{BoolValue: true}}},
			{Name: proto.String("nil"), Value: &contentpb.Value{Kind: &contentpb.Value_NullValue{NullValue: structpb.NullValue_NULL_VALUE}}},
			{Name: proto.String("list"), Value: &contentpb.Value{Kind: &contentpb.Value_ListValue{ListValue: &contentpb.ListValue{
				Values: []*contentpb.Value{
					{Kind: &contentpb.Value_ContentValue{ContentValue: &contentpb.Content{
						Type: &contentpb.Content_Text{Text: &contentpb.TextContent{Text: proto.String("inline-text")}},
					}}},
					{Kind: &contentpb.Value_ContentValue{ContentValue: &contentpb.Content{
						Type: &contentpb.Content_Image{Image: &contentpb.ImageContent{
							MimeType:   contentpb.ImageContent_TYPE_PNG.Enum(),
							DataOrUri:  &contentpb.ImageContent_Data{Data: imgBytes},
							Resolution: contentpb.MediaResolution_HIGH.Enum(),
						}},
					}}},
				},
			}}}},
		},
	}

	messages := []*chatpb.ChatMessagePrompt{
		{
			Source:                    commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_CONTEXT,
			Prompt:                    "ctx info",
			ProviderAssignedMessageId: "msg-ctx",
		},
		{
			Source:                    commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER,
			Prompt:                    "analyze video",
			ProviderAssignedMessageId: "msg-user",
			Media: []*commonpb.Media{
				{
					MimeType:        "video/mp4; codecs=avc1",
					Payload:         &commonpb.Media_InlineData{InlineData: vidBytes},
					MediaResolution: commonpb.MediaResolution_MEDIA_RESOLUTION_ULTRA_HIGH,
				},
			},
		},
		{
			Source:                    commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_SYSTEM,
			RawThinking:               "raw thought",
			Thinking:                  "circulated thought",
			Prompt:                    "calling tools",
			ThinkingSignature:         []byte("msg-sig"),
			ProviderAssignedMessageId: "msg-model",
			ToolCalls: []*commonpb.ChatToolCall{
				{Id: "tc-1", Name: "read_file", ArgumentsJson: `{"path":"a.go"}`},
				{Id: "tc-2", Name: "screenshot", ArgumentsJson: `{"url":"https://example.com"}`},
			},
		},
		{
			Source:                    commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_TOOL,
			ToolCallId:                "tc-1",
			Prompt:                    "file contents",
			ProviderAssignedMessageId: "msg-tool-1",
		},
		{
			Source:                    commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_TOOL,
			ToolCallId:                "tc-2",
			PromptStruct:              promptStruct,
			ProviderAssignedMessageId: "msg-tool-2",
			Media: []*commonpb.Media{
				{
					MimeType:        "application/pdf",
					Uri:             "gs://bucket/doc.pdf",
					MediaResolution: commonpb.MediaResolution_MEDIA_RESOLUTION_LOW,
				},
			},
		},
	}

	tools := []*chatpb.ChatToolDefinition{
		{
			Name:                     "read_file",
			Description:              "Reads a file",
			JsonSchemaString:         `{"type":"object","properties":{"path":{"type":"string"}}}`,
			ResponseJsonSchemaString: `{}`,
		},
		{
			Name:                     "screenshot",
			Description:              "Takes a screenshot",
			JsonSchemaString:         `{"type":"object"}`,
			ResponseJsonSchemaString: `{"type":"object","properties":{"str":{"type":"string"}}}`,
		},
	}

	contents, cfg, err := buildGenerateContentRequest(
		info,
		"you are helpful",
		messages,
		&commonpb.CompletionConfiguration{
			MaxTokens:              4096,
			DisableSafetyFiltering: true,
			ThinkingLevel:          3, // HIGH
		},
		&chatpb.ChatToolChoice{Choice: &chatpb.ChatToolChoice_ToolName{ToolName: "read_file"}},
		tools,
		"session-key",
		withContentIDs("conv-99"),
	)
	if err != nil {
		t.Fatalf("buildGenerateContentRequest failed: %v", err)
	}

	// Expect 4 Content turns: context, user, model, batched tool responses (role="model").
	if len(contents) != 4 {
		t.Fatalf("len(contents) = %d, want 4", len(contents))
	}
	if contents[0].Role != "context" || contents[0].Parts[0].PartMetadata["id"] != "msg-ctx" {
		t.Fatalf("unexpected context content: %+v", contents[0])
	}
	if contents[1].Role != "user" || len(contents[1].Parts) != 2 {
		t.Fatalf("unexpected user content: %+v", contents[1])
	}
	vidPart := contents[1].Parts[1]
	if vidPart.MediaProcessing != genai.MediaProcessingStatic {
		t.Fatalf("video part MediaProcessing = %q, want STATIC", vidPart.MediaProcessing)
	}
	if vidPart.MediaResolution == nil || vidPart.MediaResolution.Level != genai.PartMediaResolutionLevelMediaResolutionUltraHigh {
		t.Fatalf("video part MediaResolution = %+v, want ULTRA_HIGH", vidPart.MediaResolution)
	}

	// Model turn: RawThinking, Thinking, Prompt (gets msg-sig), tc-1 (gets skip_thought_signature_validator), tc-2.
	modelParts := contents[2].Parts
	if contents[2].Role != "model" || len(modelParts) != 5 {
		t.Fatalf("unexpected model content: role=%q len=%d", contents[2].Role, len(modelParts))
	}
	if !modelParts[0].Thought || modelParts[0].Text != "raw thought" {
		t.Fatalf("unexpected raw thinking part: %+v", modelParts[0])
	}
	if !modelParts[1].Thought || modelParts[1].Text != "circulated thought" {
		t.Fatalf("unexpected thinking part: %+v", modelParts[1])
	}
	if string(modelParts[2].ThoughtSignature) != "msg-sig" {
		t.Fatalf("expected msg-sig attached to text part, got %q", string(modelParts[2].ThoughtSignature))
	}
	if string(modelParts[3].ThoughtSignature) != skipThoughtSignatureValidator {
		t.Fatalf("expected skip_thought_signature_validator on first tool call, got %q", string(modelParts[3].ThoughtSignature))
	}

	// Batched tool responses turn: role is literally "model" per binary @0x143250886.
	toolContent := contents[3]
	if toolContent.Role != "model" || len(toolContent.Parts) != 2 {
		t.Fatalf("unexpected tool content: role=%q len=%d", toolContent.Role, len(toolContent.Parts))
	}
	if toolContent.Parts[0].FunctionResponse.Response["output"] != "file contents" {
		t.Fatalf("unexpected string tool response: %+v", toolContent.Parts[0].FunctionResponse)
	}
	structFR := toolContent.Parts[1].FunctionResponse
	if structFR.Name != "screenshot" || len(structFR.Parts) != 2 {
		t.Fatalf("unexpected struct tool response: %+v", structFR)
	}
	expectedRef := deterministicMediaDisplayName(0, "image/png", "", imgBytes)
	listVal := structFR.Response["list"].([]any)
	if listVal[0] != "inline-text" {
		t.Fatalf("expected inline-text, got %v", listVal[0])
	}
	refMap := listVal[1].(map[string]any)
	if refMap["$ref"] != expectedRef {
		t.Fatalf("$ref = %q, want %q", refMap["$ref"], expectedRef)
	}
	if structFR.Parts[0].InlineData.DisplayName != expectedRef || structFR.Parts[0].MediaResolution.Level != genai.PartMediaResolutionLevelMediaResolutionHigh {
		t.Fatalf("unexpected extracted image part: %+v", structFR.Parts[0])
	}
	if structFR.Parts[1].FileData.FileURI != "gs://bucket/doc.pdf" {
		t.Fatalf("unexpected extra media file part: %+v", structFR.Parts[1])
	}
	if toolContent.Parts[1].MediaResolution == nil || toolContent.Parts[1].MediaResolution.Level != genai.PartMediaResolutionLevelMediaResolutionLow {
		t.Fatalf("expected outer tool part MediaResolution LOW, got %+v", toolContent.Parts[1].MediaResolution)
	}

	// Config assertions.
	if cfg.MaxOutputTokens != 4096 {
		t.Fatalf("MaxOutputTokens = %d", cfg.MaxOutputTokens)
	}
	if cfg.Labels["conversation_id"] != "conv-99" {
		t.Fatalf("Labels = %+v", cfg.Labels)
	}
	if cfg.HTTPOptions.ExtraBody["sessionId"] != hashToSessionID("session-key") {
		t.Fatalf("ExtraBody = %+v", cfg.HTTPOptions.ExtraBody)
	}
	if len(cfg.SafetySettings) != 1 || cfg.SafetySettings[0].Category != genai.HarmCategoryDangerousContent || cfg.SafetySettings[0].Threshold != genai.HarmBlockThresholdBlockNone {
		t.Fatalf("SafetySettings = %+v", cfg.SafetySettings)
	}
	if cfg.SystemInstruction == nil || cfg.SystemInstruction.Role != "user" || cfg.SystemInstruction.Parts[0].Text != "you are helpful" {
		t.Fatalf("SystemInstruction = %+v", cfg.SystemInstruction)
	}
	if len(cfg.Tools) != 1 || len(cfg.Tools[0].FunctionDeclarations) != 2 {
		t.Fatalf("Tools = %+v", cfg.Tools)
	}
	if cfg.Tools[0].FunctionDeclarations[0].ResponseJsonSchema != nil {
		t.Fatalf("empty {} ResponseJsonSchema should be cleared to nil")
	}
	if cfg.Tools[0].FunctionDeclarations[1].ResponseJsonSchema == nil {
		t.Fatalf("non-empty ResponseJsonSchema should be populated")
	}
	if cfg.ToolConfig.FunctionCallingConfig.Mode != genai.FunctionCallingConfigModeAny ||
		len(cfg.ToolConfig.FunctionCallingConfig.AllowedFunctionNames) != 1 ||
		cfg.ToolConfig.FunctionCallingConfig.AllowedFunctionNames[0] != "read_file" {
		t.Fatalf("ToolConfig = %+v", cfg.ToolConfig)
	}
	if cfg.ThinkingConfig == nil || !cfg.ThinkingConfig.IncludeThoughts || cfg.ThinkingConfig.ThinkingLevel != genai.ThinkingLevelHigh {
		t.Fatalf("ThinkingConfig = %+v", cfg.ThinkingConfig)
	}
}

func TestBuildGenerateContentRequestEdgeCasesAndErrors(t *testing.T) {
	info := geminiTestModelInfo()

	// ThinkingLevel mapping for all 8 supported codes + invalid.
	levelCases := map[int32]genai.ThinkingLevel{
		1:   genai.ThinkingLevelLow,
		2:   genai.ThinkingLevelMedium,
		3:   genai.ThinkingLevelHigh,
		4:   genai.ThinkingLevelMinimal,
		5:   genai.ThinkingLevel("EXTRA_HIGH"),
		7:   genai.ThinkingLevelXhigh,
		100: genai.ThinkingLevel("EXTRA_HIGH"),
		200: genai.ThinkingLevel("MAX"),
	}
	for k, want := range levelCases {
		got, err := toGenaiThinkingLevel(k)
		if err != nil || got != want {
			t.Errorf("toGenaiThinkingLevel(%d) = (%q, %v), want %q", k, got, err, want)
		}
	}
	if _, err := toGenaiThinkingLevel(99); err == nil {
		t.Errorf("expected error for unsupported thinking level 99")
	}

	// Non-thinking model sets ThinkingBudget = &0.
	nonThinking := &commonpb.ModelInfo{ModelName: "gemini-2.0-flash"}
	_, cfg, err := buildGenerateContentRequest(nonThinking, "", nil, nil, nil, nil, "s")
	if err != nil {
		t.Fatalf("unexpected err: %v", err)
	}
	if cfg.ThinkingConfig == nil || cfg.ThinkingConfig.ThinkingBudget == nil || *cfg.ThinkingConfig.ThinkingBudget != 0 || cfg.ThinkingConfig.IncludeThoughts {
		t.Fatalf("non-thinking ThinkingConfig = %+v", cfg.ThinkingConfig)
	}

	// Thinking model with level=0 falls back to ThinkingBudget.
	_, cfg, err = buildGenerateContentRequest(info, "", nil, nil, nil, nil, "s")
	if err != nil {
		t.Fatalf("unexpected err: %v", err)
	}
	if cfg.ThinkingConfig == nil || cfg.ThinkingConfig.ThinkingBudget == nil || *cfg.ThinkingConfig.ThinkingBudget != 2048 {
		t.Fatalf("budget fallback ThinkingConfig = %+v", cfg.ThinkingConfig)
	}

	// ToolChoice options: auto / none / required / invalid.
	for opt, wantMode := range map[string]genai.FunctionCallingConfigMode{
		"auto":     genai.FunctionCallingConfigModeAuto,
		"none":     genai.FunctionCallingConfigModeNone,
		"required": genai.FunctionCallingConfigModeAny,
	} {
		_, cfg, err := buildGenerateContentRequest(info, "", nil, nil, &chatpb.ChatToolChoice{Choice: &chatpb.ChatToolChoice_OptionName{OptionName: opt}}, nil, "s")
		if err != nil || cfg.ToolConfig.FunctionCallingConfig.Mode != wantMode {
			t.Errorf("option %q -> (%+v, %v), want %q", opt, cfg, err, wantMode)
		}
	}
	_, _, err = buildGenerateContentRequest(info, "", nil, nil, &chatpb.ChatToolChoice{Choice: &chatpb.ChatToolChoice_OptionName{OptionName: "bogus"}}, nil, "s")
	var ccErr *withConnectCodeError
	if !errors.As(err, &ccErr) || ccErr.ConnectCode() != connect.CodeInvalidArgument {
		t.Fatalf("expected InvalidArgument connect error, got %v", err)
	}

	// Unsupported MIME type returns InvalidArgument.
	_, _, err = buildGenerateContentRequest(info, "", []*chatpb.ChatMessagePrompt{
		{
			Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER,
			Media:  []*commonpb.Media{{MimeType: "application/x-unknown", Payload: &commonpb.Media_InlineData{InlineData: []byte{1}}}},
		},
	}, nil, nil, nil, "s")
	if !errors.As(err, &ccErr) || ccErr.ConnectCode() != connect.CodeInvalidArgument {
		t.Fatalf("expected InvalidArgument for unsupported MIME, got %v", err)
	}

	// Exceeding 800 tools returns InvalidArgument.
	tooMany := make([]*chatpb.ChatToolDefinition, maxToolDeclarations+1)
	for i := range tooMany {
		tooMany[i] = &chatpb.ChatToolDefinition{Name: fmt.Sprintf("t%d", i), JsonSchemaString: `{}`}
	}
	_, _, err = buildGenerateContentRequest(info, "", nil, nil, nil, tooMany, "s")
	if err == nil || !strings.Contains(err.Error(), "number of tools exceeds 800") {
		t.Fatalf("expected >800 tools error, got %v", err)
	}

	// Unhandled message source returns InvalidArgument.
	_, _, err = buildGenerateContentRequest(info, "", []*chatpb.ChatMessagePrompt{
		{Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_SYSTEM_PROMPT},
	}, nil, nil, nil, "s")
	if err == nil || !strings.Contains(err.Error(), "unhandled chat message source") {
		t.Fatalf("expected unhandled source error, got %v", err)
	}
}

func TestAttachMessageThoughtSignature(t *testing.T) {
	sig := []byte("sig-1")
	// Priority 1: first non-thought, non-call part.
	p1 := []*genai.Part{
		{Text: "thought", Thought: true},
		{FunctionCall: &genai.FunctionCall{Name: "f"}},
		{Text: "answer"},
	}
	attachMessageThoughtSignature(p1, sig)
	if string(p1[2].ThoughtSignature) != "sig-1" || len(p1[0].ThoughtSignature) != 0 || len(p1[1].ThoughtSignature) != 0 {
		t.Fatalf("priority 1 failed: %+v", p1)
	}

	// Priority 2: first FunctionCall part (if empty).
	p2 := []*genai.Part{
		{Text: "thought", Thought: true},
		{FunctionCall: &genai.FunctionCall{Name: "f"}},
	}
	attachMessageThoughtSignature(p2, sig)
	if string(p2[1].ThoughtSignature) != "sig-1" {
		t.Fatalf("priority 2 failed: %+v", p2)
	}

	// Priority 3: fallback to parts[0] when only thought parts exist.
	p3 := []*genai.Part{
		{Text: "thought", Thought: true},
	}
	attachMessageThoughtSignature(p3, sig)
	if string(p3[0].ThoughtSignature) != "sig-1" {
		t.Fatalf("priority 3 failed: %+v", p3)
	}
}

func TestConvertGeminiResponseAndUsageMetadata(t *testing.T) {
	var reported error
	origReport := ReportErrorFn
	ReportErrorFn = func(err error) { reported = err }
	defer func() { ReportErrorFn = origReport }()

	resp := &genai.GenerateContentResponse{
		ResponseID:   "resp-1",
		ModelVersion: "gemini-2.5-pro-001",
		Candidates: []*genai.Candidate{
			{
				FinishReason:  genai.FinishReasonStop,
				FinishMessage: "done",
				CitationMetadata: &genai.CitationMetadata{
					Citations: []*genai.Citation{
						{StartIndex: 0, EndIndex: 5, URI: "https://example.com", Title: "Ex", License: "MIT"},
					},
				},
				Content: &genai.Content{
					Parts: []*genai.Part{
						{Text: "thinking...", Thought: true, ThoughtSignature: []byte("s1")},
						{Text: "hello ", ThoughtSignature: []byte("s2")},
						{FunctionCall: &genai.FunctionCall{Name: "ok_tool", Args: map[string]any{"x": 1}}, ThoughtSignature: []byte("fc-sig")},
						{FunctionCall: &genai.FunctionCall{ID: "bad", Name: "bad_tool", Args: map[string]any{"ch": make(chan int)}}},
					},
				},
			},
		},
		UsageMetadata: &genai.GenerateContentResponseUsageMetadata{
			PromptTokenCount:        100,
			CachedContentTokenCount: 30,
			CandidatesTokenCount:    20,
			ThoughtsTokenCount:      10,
			PromptTokensDetails: []*genai.ModalityTokenCount{
				{Modality: genai.MediaModalityText, TokenCount: 80},
				{Modality: genai.MediaModalityImage, TokenCount: 20},
			},
			CandidatesTokensDetails: []*genai.ModalityTokenCount{
				{Modality: genai.MediaModalityText, TokenCount: -5}, // clamped to 0
			},
		},
	}

	chunk := convertGeminiResponseToModelResponseChunk(resp)
	if chunk.ID != "resp-1" || chunk.ProviderAssignedMessageID != "resp-1" || chunk.ResponseModel != "gemini-2.5-pro-001" {
		t.Fatalf("unexpected chunk header: %+v", chunk)
	}
	if chunk.DeltaThinking != "thinking..." || chunk.DeltaText != "hello " || string(chunk.DeltaSignature) != "s1s2" {
		t.Fatalf("unexpected deltas: thinking=%q text=%q sig=%q", chunk.DeltaThinking, chunk.DeltaText, string(chunk.DeltaSignature))
	}
	if len(chunk.DeltaToolCalls) != 1 || chunk.DeltaToolCalls[0].Name != "ok_tool" || chunk.DeltaToolCalls[0].Id == "" || string(chunk.DeltaToolCalls[0].ThinkingSignature) != "fc-sig" {
		t.Fatalf("unexpected tool calls: %+v", chunk.DeltaToolCalls)
	}
	if reported == nil || !strings.Contains(reported.Error(), `failed to marshal function call args for tool "bad_tool"`) {
		t.Fatalf("expected ReportErrorFn for bad tool args, got %v", reported)
	}
	if chunk.StopReason != commonpb.StopReason_STOP_REASON_STOP_PATTERN || chunk.StopMessage != "done" {
		t.Fatalf("unexpected stop: %v %q", chunk.StopReason, chunk.StopMessage)
	}
	if chunk.CitationMetadata == nil || len(chunk.CitationMetadata.Citations) != 1 || chunk.CitationMetadata.Citations[0].Uri != "https://example.com" {
		t.Fatalf("unexpected citations: %+v", chunk.CitationMetadata)
	}
	if chunk.Usage == nil || chunk.Usage.InputTokens != 70 || chunk.Usage.CacheReadTokens != 30 || chunk.Usage.ResponseOutputTokens != 20 || chunk.Usage.ThinkingOutputTokens != 10 || chunk.Usage.OutputTokens != 30 {
		t.Fatalf("unexpected usage: %+v", chunk.Usage)
	}
	if chunk.DeltaTokens != 20 || chunk.Usage.MessageId != "resp-1" || chunk.Usage.ResponseId != "resp-1" {
		t.Fatalf("unexpected usage IDs / delta tokens: %+v %d", chunk.Usage, chunk.DeltaTokens)
	}
	if chunk.Usage.CandidatesTokensDetails[0].TokenCount != 0 {
		t.Fatalf("negative token count should clamp to 0, got %d", chunk.Usage.CandidatesTokensDetails[0].TokenCount)
	}

	// PromptFeedback block when Candidates is empty.
	blocked := convertGeminiResponseToModelResponseChunk(&genai.GenerateContentResponse{
		PromptFeedback: &genai.GenerateContentResponsePromptFeedback{
			BlockReason: genai.BlockedReasonSafety,
		},
	})
	if blocked.StopReason != commonpb.StopReason_STOP_REASON_CONTENT_FILTER || blocked.StopMessage != "SAFETY" {
		t.Fatalf("unexpected blocked chunk: %+v", blocked)
	}
}

func TestGenerateStreamingAndSessionIDStripping(t *testing.T) {
	info := geminiTestModelInfo()

	t.Run("nil request", func(t *testing.T) {
		c := New(Config{})
		if _, err := c.Generate(context.Background(), nil); err == nil || err.Error() != "model request is nil" {
			t.Fatalf("unexpected err: %v", err)
		}
	})

	t.Run("streaming with TraceHook, ResponseHeader, ServiceTier, and ContentIDs", func(t *testing.T) {
		var reqHookCalled bool
		var respHookCount int
		var capturedCfg *genai.GenerateContentConfig

		mock := &mockGenAIClient{
			generateContentStreamFn: func(ctx context.Context, model string, contents []*genai.Content, config *genai.GenerateContentConfig) iter.Seq2[*genai.GenerateContentResponse, error] {
				capturedCfg = config
				return func(yield func(*genai.GenerateContentResponse, error) bool) {
					if !yield(nil, nil) {
						return
					}
					if !yield(&genai.GenerateContentResponse{
						ResponseID: "r-100",
						Candidates: []*genai.Candidate{{Content: &genai.Content{Parts: []*genai.Part{{Text: "hi"}}}}},
						UsageMetadata: &genai.GenerateContentResponseUsageMetadata{
							PromptTokenCount:     10,
							CandidatesTokenCount: 5,
							TrafficType:          genai.TrafficTypeOnDemandPriority,
						},
					}, nil) {
						return
					}
				}
			},
		}

		c := New(Config{
			ModelCatalog:      &mockCatalog{infos: map[commonpb.Model]*commonpb.ModelInfo{info.ModelId: info}},
			CustomGenAIClient: mock,
			ContentIDs:        true,
			TraceHook: &TraceHook{
				OnRequest: func(_ context.Context, sessionKey, modelName string, _ []*genai.Content, _ *genai.GenerateContentConfig) {
					reqHookCalled = sessionKey == "traj-1" && modelName == "gemini-2.5-pro"
				},
				OnResponse: func(_ context.Context, sessionKey string, _ *genai.GenerateContentResponse, _ error) {
					if sessionKey == "traj-1" {
						respHookCount++
					}
				},
			},
		})

		stream, err := c.Generate(context.Background(), &modelapiinterface.ModelRequest{
			Model:               info.ModelId,
			ConversationID:      "conv-1",
			TrajectoryReference: &cortexpb.CortexTrajectoryReference{TrajectoryId: "traj-1"},
			Messages:            []*chatpb.ChatMessagePrompt{{Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER, Prompt: "hello"}},
		})
		if err != nil {
			t.Fatalf("Generate err: %v", err)
		}
		defer stream.Close()

		if !reqHookCalled {
			t.Fatalf("OnRequest hook not called with expected args")
		}
		if capturedCfg.HTTPOptions.ExtraBody["sessionId"] != hashToSessionID("traj-1") {
			t.Fatalf("expected sessionId preserved for default Gemini URL, got %+v", capturedCfg.HTTPOptions.ExtraBody)
		}

		if !stream.Receive() {
			t.Fatalf("expected first chunk, err=%v", stream.Err())
		}
		chunk := stream.Msg()
		if chunk.DeltaText != "hi" || chunk.ProviderAssignedMessageID != "r-100" {
			t.Fatalf("unexpected chunk: %+v", chunk)
		}
		if chunk.Usage.ServiceTier != "priority" || chunk.Usage.ResponseHeader["responseId"] != "r-100" || chunk.Usage.ResponseHeader["sessionId"] != hashToSessionID("traj-1") || chunk.Usage.ResponseHeader["trafficType"] != "ON_DEMAND_PRIORITY" {
			t.Fatalf("unexpected usage headers/tier: %+v", chunk.Usage)
		}

		if stream.Receive() {
			t.Fatalf("expected EOF")
		}
		if stream.Err() != nil {
			t.Fatalf("expected nil err at EOF, got %v", stream.Err())
		}
		// 1 nil resp + 1 real resp + 1 EOF notification = 3.
		if respHookCount != 3 {
			t.Fatalf("respHookCount = %d, want 3", respHookCount)
		}
	})

	t.Run("custom BaseURL strips sessionId unless PreserveSessionIDInExtraBody is true", func(t *testing.T) {
		var seenExtraBody map[string]any
		mock := &mockGenAIClient{
			generateContentStreamFn: func(_ context.Context, _ string, _ []*genai.Content, config *genai.GenerateContentConfig) iter.Seq2[*genai.GenerateContentResponse, error] {
				seenExtraBody = config.HTTPOptions.ExtraBody
				return func(yield func(*genai.GenerateContentResponse, error) bool) {}
			},
		}

		cStrip := New(Config{
			ModelCatalog:      &mockCatalog{infos: map[commonpb.Model]*commonpb.ModelInfo{info.ModelId: info}},
			CustomGenAIClient: mock,
			BaseURL:           "https://custom-proxy.local",
		})
		st, err := cStrip.Generate(context.Background(), &modelapiinterface.ModelRequest{Model: info.ModelId, ConversationID: "c1"})
		if err != nil {
			t.Fatalf("Generate err: %v", err)
		}
		_ = st.Close()
		if _, exists := seenExtraBody["sessionId"]; exists {
			t.Fatalf("expected sessionId stripped on custom BaseURL")
		}

		cPreserve := New(Config{
			ModelCatalog:                 &mockCatalog{infos: map[commonpb.Model]*commonpb.ModelInfo{info.ModelId: info}},
			CustomGenAIClient:            mock,
			BaseURL:                      "https://custom-proxy.local",
			PreserveSessionIDInExtraBody: true,
		})
		st2, err := cPreserve.Generate(context.Background(), &modelapiinterface.ModelRequest{Model: info.ModelId, ConversationID: "c1"})
		if err != nil {
			t.Fatalf("Generate err: %v", err)
		}
		_ = st2.Close()
		if _, exists := seenExtraBody["sessionId"]; !exists {
			t.Fatalf("expected sessionId preserved when PreserveSessionIDInExtraBody=true")
		}
	})

	t.Run("internal API timeout and midStreamError wrapping", func(t *testing.T) {
		mock := &mockGenAIClient{
			generateContentStreamFn: func(_ context.Context, _ string, _ []*genai.Content, _ *genai.GenerateContentConfig) iter.Seq2[*genai.GenerateContentResponse, error] {
				return func(yield func(*genai.GenerateContentResponse, error) bool) {
					if !yield(&genai.GenerateContentResponse{
						Candidates: []*genai.Candidate{{Content: &genai.Content{Parts: []*genai.Part{{Text: "part1"}}}}},
					}, nil) {
						return
					}
					yield(nil, context.Canceled)
				}
			},
		}
		c := New(Config{
			ModelCatalog:      &mockCatalog{infos: map[commonpb.Model]*commonpb.ModelInfo{info.ModelId: info}},
			CustomGenAIClient: mock,
		})
		st, err := c.Generate(context.Background(), &modelapiinterface.ModelRequest{Model: info.ModelId})
		if err != nil {
			t.Fatalf("Generate err: %v", err)
		}
		defer st.Close()

		if !st.Receive() || st.Msg().DeltaText != "part1" {
			t.Fatalf("expected first chunk")
		}
		if st.Receive() {
			t.Fatalf("expected stream termination on error")
		}
		streamErr := st.Err()
		if !errors.Is(streamErr, context.DeadlineExceeded) {
			t.Fatalf("expected context.DeadlineExceeded wrapping internal cancel, got %v", streamErr)
		}
		var midErr midStreamError
		if !errors.As(streamErr, &midErr) {
			t.Fatalf("expected midStreamError wrapper after receiving a chunk, got %T: %v", streamErr, streamErr)
		}
		if res := c.ClassifyError(streamErr); !res.IsRetryable {
			t.Fatalf("expected retryable classification for mid-stream internal timeout")
		}
	})
}

func TestVertexAIConfigValidateAndClientConfig(t *testing.T) {
	validCases := []VertexAIConfig{
		{APIKey: "express-key"},
		{Project: "my-proj"},
		{Project: "my-proj", Location: "us-central1"},
		{Project: "my-proj", Location: "global"},
		{BaseURL: "https://vertex-proxy.local"},
		{BaseURL: "https://vertex-proxy.local", APIKey: "k", Project: "p", Location: "us"},
	}
	for _, vc := range validCases {
		if err := vc.validate(); err != nil {
			t.Errorf("validate(%+v) unexpected err: %v", vc, err)
		}
	}

	invalidCases := []struct {
		cfg  VertexAIConfig
		want string
	}{
		{VertexAIConfig{Location: "us-central1"}, "Vertex AI location requires a project"},
		{VertexAIConfig{Project: "p", Location: "US_Central1"}, "invalid Vertex AI location"},
		{VertexAIConfig{APIKey: "k", Project: "p"}, "not both"},
		{VertexAIConfig{}, "needs an API key"},
	}
	for _, tc := range invalidCases {
		err := tc.cfg.validate()
		if err == nil || !strings.Contains(err.Error(), tc.want) {
			t.Errorf("validate(%+v) = %v, want substring %q", tc.cfg, err, tc.want)
		}
	}

	// defaultVertexBaseURL cases.
	if got := defaultVertexBaseURL("global", false); got != "https://aiplatform.googleapis.com/" {
		t.Errorf("global URL = %q", got)
	}
	if got := defaultVertexBaseURL("us-central1", true); got != "https://aiplatform.googleapis.com/" {
		t.Errorf("express URL = %q", got)
	}
	if got := defaultVertexBaseURL("us", false); got != "https://aiplatform.us.rep.googleapis.com/" {
		t.Errorf("us multi-region URL = %q", got)
	}
	if got := defaultVertexBaseURL("eu", false); got != "https://aiplatform.eu.rep.googleapis.com/" {
		t.Errorf("eu multi-region URL = %q", got)
	}
	if got := defaultVertexBaseURL("us-central1", false); got != "https://us-central1-aiplatform.googleapis.com/" {
		t.Errorf("regional URL = %q", got)
	}

	// Express mode ClientConfig.
	hdrs := http.Header{"X-Test": {"1"}}
	cc, err := (VertexAIConfig{APIKey: "express-key"}).genAIClientConfig(context.Background(), hdrs)
	if err != nil {
		t.Fatalf("express genAIClientConfig err: %v", err)
	}
	if cc.Backend != genai.BackendVertexAI || cc.APIKey != "express-key" || cc.Project != "" || cc.Location != "" || cc.HTTPOptions.BaseURL != "https://aiplatform.googleapis.com/" {
		t.Fatalf("unexpected express ClientConfig: %+v", cc)
	}
	hdrs.Set("X-Test", "mutated")
	if cc.HTTPOptions.Headers.Get("X-Test") != "1" {
		t.Fatalf("headers were not cloned")
	}

	// Custom BaseURL allocates non-nil HTTPClient when none provided to skip ADC.
	ccProxy, err := (VertexAIConfig{BaseURL: "https://proxy.local/", Project: "p", Location: "us"}).genAIClientConfig(context.Background(), nil)
	if err != nil {
		t.Fatalf("custom BaseURL genAIClientConfig err: %v", err)
	}
	if ccProxy.HTTPClient == nil || ccProxy.Project != "p" || ccProxy.Location != "us" || ccProxy.HTTPOptions.BaseURL != "https://proxy.local/" {
		t.Fatalf("unexpected proxy ClientConfig: %+v", ccProxy)
	}
}

func TestGetImageGeneration(t *testing.T) {
	ctx := context.Background()

	if _, err := New(Config{}).GetImageGeneration(ctx, nil); err == nil || err.Error() != "image generation request is nil" {
		t.Fatalf("unexpected nil req err: %v", err)
	}

	var gotModel string
	var gotCfg *genai.GenerateContentConfig
	var gotContents []*genai.Content
	mock := &mockGenAIClient{
		generateContentFn: func(_ context.Context, model string, contents []*genai.Content, config *genai.GenerateContentConfig) (*genai.GenerateContentResponse, error) {
			gotModel = model
			gotCfg = config
			gotContents = contents
			return &genai.GenerateContentResponse{
				Candidates: []*genai.Candidate{
					{
						Content: &genai.Content{
							Parts: []*genai.Part{
								{InlineData: &genai.Blob{Data: []byte("PNGDATA"), MIMEType: "image/png"}},
							},
						},
					},
				},
			}, nil
		},
	}

	c := New(Config{
		CustomGenAIClient: mock,
		ImageModelName:    "custom-image-model",
	})
	resp, err := c.GetImageGeneration(ctx, &modelapiinterface.ImageGenerationRequest{
		Prompt: "draw a cat",
		InputMedia: []*commonpb.Media{
			{MimeType: "image/jpeg", Payload: &commonpb.Media_InlineData{InlineData: []byte("JPG")}},
		},
	})
	if err != nil {
		t.Fatalf("GetImageGeneration err: %v", err)
	}
	if gotModel != "custom-image-model" || resp.ModelName != "custom-image-model" {
		t.Fatalf("unexpected model: gotModel=%q resp.ModelName=%q", gotModel, resp.ModelName)
	}
	if gotCfg.ImageConfig == nil || gotCfg.ImageConfig.AspectRatio != "1:1" {
		t.Fatalf("expected default 1:1 AspectRatio when ImageModelName is set, got %+v", gotCfg.ImageConfig)
	}
	if len(gotContents) != 1 || len(gotContents[0].Parts) != 2 {
		t.Fatalf("expected prompt + 1 input media part, got %+v", gotContents)
	}
	if string(resp.GeneratedMedia.GetInlineData()) != "PNGDATA" || resp.GeneratedMedia.MimeType != "image/png" {
		t.Fatalf("unexpected generated media: %+v", resp.GeneratedMedia)
	}

	// Fallback model selection order: ImageGenerationModelIds -> TieredModelIds.Flash -> default.
	cCA := New(Config{
		CodeAssistClient: &mockCodeAssistClient{
			availResp: &v1internalpb.FetchAvailableModelsResponse{
				TieredModelIds: &v1internalpb.TieredModelConfig{Flash: []string{"flash-tier-img"}},
			},
		},
	})
	if got := cCA.imageGenerationModelName(ctx); got != "flash-tier-img" {
		t.Fatalf("flash fallback = %q", got)
	}
	if got := New(Config{}).imageGenerationModelName(ctx); got != defaultImageGenModelName {
		t.Fatalf("default image model = %q", got)
	}
}

func TestWebSearchAndCitations(t *testing.T) {
	ctx := context.Background()

	if _, err := New(Config{}).GetWebSearchResults(ctx, nil); err == nil || err.Error() != "web search request is nil" {
		t.Fatalf("unexpected nil req err: %v", err)
	}

	// CitationSources escaping & defaults.
	sources := CitationSources([]*genai.GroundingChunk{
		{Web: &genai.GroundingChunkWeb{Title: `Go [1.26] \ docs`, URI: "https://go.dev"}},
		{Web: &genai.GroundingChunkWeb{Title: "", URI: ""}},
	})
	if len(sources) != 2 {
		t.Fatalf("len(sources) = %d", len(sources))
	}
	if sources[0] != `[1] [Go \[1.26\] \\ docs](https://go.dev)` {
		t.Fatalf("sources[0] = %q", sources[0])
	}
	if sources[1] != `[2] [Untitled](No URI)` {
		t.Fatalf("sources[1] = %q", sources[1])
	}

	// SummaryWithCitations inserts in descending index order.
	cited := SummaryWithCitations("Hello world.", []*genai.GroundingSupport{
		{Segment: &genai.Segment{EndIndex: 5}, GroundingChunkIndices: []int32{0}},
		{Segment: &genai.Segment{EndIndex: 12}, GroundingChunkIndices: []int32{0, 1}},
		{Segment: &genai.Segment{EndIndex: 999}, GroundingChunkIndices: []int32{0}}, // out-of-bounds ignored
	})
	if cited != "Hello[1] world.[1][2]" {
		t.Fatalf("SummaryWithCitations = %q", cited)
	}

	var gotQuery, gotModel string
	var gotCfg *genai.GenerateContentConfig
	mock := &mockGenAIClient{
		generateContentFn: func(_ context.Context, model string, contents []*genai.Content, config *genai.GenerateContentConfig) (*genai.GenerateContentResponse, error) {
			gotModel = model
			gotQuery = contents[0].Parts[0].Text
			gotCfg = config
			return &genai.GenerateContentResponse{
				Candidates: []*genai.Candidate{
					{
						Content: &genai.Content{Parts: []*genai.Part{{Text: "Go is fast."}}},
						GroundingMetadata: &genai.GroundingMetadata{
							GroundingChunks: []*genai.GroundingChunk{
								{Web: &genai.GroundingChunkWeb{Title: "Go", URI: "https://go.dev"}},
							},
							GroundingSupports: []*genai.GroundingSupport{
								{Segment: &genai.Segment{EndIndex: 11}, GroundingChunkIndices: []int32{0}},
							},
						},
					},
				},
			}, nil
		},
	}

	c := New(Config{
		CustomGenAIClient: mock,
		CodeAssistClient: &mockCodeAssistClient{
			availResp: &v1internalpb.FetchAvailableModelsResponse{
				WebSearchModelIds: []string{"search-model-1"},
			},
		},
	})
	res, err := c.GetWebSearchResults(ctx, &modelapiinterface.WebSearchRequest{
		Query:  "golang generics",
		Domain: "go.dev",
	})
	if err != nil {
		t.Fatalf("GetWebSearchResults err: %v", err)
	}
	if gotModel != "search-model-1" || gotQuery != "golang generics site:go.dev" {
		t.Fatalf("gotModel=%q gotQuery=%q", gotModel, gotQuery)
	}
	if gotCfg.SystemInstruction == nil || gotCfg.SystemInstruction.Parts[0].Text != webSearchSystemPrompt || len(gotCfg.Tools) != 1 || gotCfg.Tools[0].GoogleSearch == nil {
		t.Fatalf("unexpected web search config: %+v", gotCfg)
	}
	if len(res.Results) != 1 || res.Results[0].Url != "https://go.dev" || res.Results[0].DocumentId != "https://go.dev" {
		t.Fatalf("unexpected results: %+v", res.Results)
	}
	wantSummary := "Go is fast.[1]\n\nSources:\n[1] [Go](https://go.dev)"
	if res.Summary != wantSummary {
		t.Fatalf("Summary = %q, want %q", res.Summary, wantSummary)
	}
}

func TestRealGenAIClientHTTPWireAndCaching(t *testing.T) {
	var hitCount atomic.Int32
	var seenAPIKey, seenCustomHeader, seenPath string
	var seenBody map[string]any

	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		hitCount.Add(1)
		seenAPIKey = r.Header.Get("x-goog-api-key")
		seenCustomHeader = r.Header.Get("X-Custom-Wire")
		seenPath = r.URL.Path
		bodyBytes, _ := io.ReadAll(r.Body)
		_ = json.Unmarshal(bodyBytes, &seenBody)

		w.Header().Set("Content-Type", "text/event-stream")
		_, _ = io.WriteString(w, "data: {\"responseId\":\"wire-1\",\"modelVersion\":\"gemini-2.5-pro\",\"candidates\":[{\"content\":{\"role\":\"model\",\"parts\":[{\"text\":\"wire-ok\"}]},\"finishReason\":\"STOP\"}],\"usageMetadata\":{\"promptTokenCount\":12,\"candidatesTokenCount\":3}}\n\n")
	}))
	defer srv.Close()

	info := geminiTestModelInfo()
	c := New(Config{
		ModelCatalog: &mockCatalog{infos: map[commonpb.Model]*commonpb.ModelInfo{info.ModelId: info}},
		APIKey:       "test-key-123",
		BaseURL:      srv.URL,
		HTTPClient:   srv.Client(),
		HTTPHeaders:  http.Header{"X-Custom-Wire": {"abc"}},
		IncludeResponseID: true,
	})

	stream, err := c.Generate(context.Background(), &modelapiinterface.ModelRequest{
		Model:          info.ModelId,
		ConversationID: "conv-wire",
		Messages:       []*chatpb.ChatMessagePrompt{{Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER, Prompt: "ping"}},
	})
	if err != nil {
		t.Fatalf("wire Generate err: %v", err)
	}
	defer stream.Close()

	if !stream.Receive() {
		t.Fatalf("expected wire chunk, err=%v", stream.Err())
	}
	if stream.Msg().DeltaText != "wire-ok" || stream.Msg().ProviderAssignedMessageID != "wire-1" {
		t.Fatalf("unexpected wire chunk: %+v", stream.Msg())
	}
	if seenAPIKey != "test-key-123" {
		t.Fatalf("x-goog-api-key = %q, want test-key-123", seenAPIKey)
	}
	if seenCustomHeader != "abc" {
		t.Fatalf("X-Custom-Wire = %q, want abc", seenCustomHeader)
	}
	if !strings.Contains(seenPath, "gemini-2.5-pro:streamGenerateContent") {
		t.Fatalf("unexpected request path: %q", seenPath)
	}
	if _, hasSessionID := seenBody["sessionId"]; hasSessionID {
		t.Fatalf("custom BaseURL should strip sessionId from wire body")
	}

	// Verify client caching reuses the same *genai.Client when APIKey/BaseURL are unchanged.
	firstClient := c.sdkClient
	if _, err := c.getGenAIClient(context.Background()); err != nil {
		t.Fatalf("second getGenAIClient err: %v", err)
	}
	if c.sdkClient != firstClient {
		t.Fatalf("expected cached *genai.Client to be reused")
	}
	if hitCount.Load() != 1 {
		t.Fatalf("expected 1 HTTP hit, got %d", hitCount.Load())
	}
}

func TestCapabilitiesAndClassifyError(t *testing.T) {
	c := New(Config{})
	_ = c.Capabilities(context.Background(), commonpb.Model_MODEL_UNSPECIFIED, nil)

	if res := c.ClassifyError(nil); res.IsRetryable {
		t.Fatalf("nil error must not be retryable")
	}
	if res := c.ClassifyError(genai.APIError{Code: http.StatusTooManyRequests}); !res.IsRetryable {
		t.Fatalf("429 APIError should be retryable")
	}
	if res := c.ClassifyError(genai.APIError{Code: http.StatusBadRequest}); res.IsRetryable {
		t.Fatalf("400 APIError should not be retryable")
	}
	if got := baseMimeType("  VIDEO/MP4; codecs=avc1 "); got != "video/mp4" {
		t.Fatalf("baseMimeType = %q, want video/mp4", got)
	}
}

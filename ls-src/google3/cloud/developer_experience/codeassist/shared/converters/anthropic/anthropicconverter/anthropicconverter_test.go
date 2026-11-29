package anthropicconverter

import (
	"context"
	"encoding/base64"
	"encoding/json"
	"errors"
	"strings"
	"testing"

	"google.golang.org/grpc/codes"
	"google.golang.org/protobuf/proto"
	"google.golang.org/protobuf/types/known/structpb"

	extra_fields_go_proto "lsrestored/gen/cloud/developer_experience/cloudcode/pkg/modelproxy/protos/extra_fields_go_proto"
	content_go_proto "lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	openapi_go_proto "lsrestored/gen/google/cloud/aiplatform/master/openapi_go_proto"
	prediction_service_go_proto "lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	tool_go_proto "lsrestored/gen/google/cloud/aiplatform/master/tool_go_proto"
	"lsrestored/internal/shim/status"
)

func TestToAnthropicRequestBasicAndGenerationConfig(t *testing.T) {
	ctx := context.Background()

	// Default max_tokens = 8192 for non-claude-sonnet-4 without adaptive thinking;
	// Temperature takes precedence over TopP when thinking is disabled.
	reqProto := &prediction_service_go_proto.GenerateContentRequest{
		Model: "claude-3-5-sonnet",
		SystemInstruction: &content_go_proto.Content{
			Parts: []*content_go_proto.Part{
				{Data: &content_go_proto.Part_Text{Text: "You are "}},
				{Data: &content_go_proto.Part_Text{Text: ""}},
				{Data: &content_go_proto.Part_Text{Text: "helpful."}},
			},
		},
		GenerationConfig: &content_go_proto.GenerationConfig{
			Temperature:   proto.Float32(0.7),
			TopP:          proto.Float32(0.9),
			TopK:          proto.Float32(40),
			StopSequences: []string{"END", "STOP"},
		},
		Contents: []*content_go_proto.Content{
			{
				Role: "user",
				Parts: []*content_go_proto.Part{
					{Data: &content_go_proto.Part_Text{Text: "Hello"}},
				},
			},
		},
	}

	got, err := ToAnthropicRequest(ctx, reqProto, true, "user-123", false)
	if err != nil {
		t.Fatalf("ToAnthropicRequest failed: %v", err)
	}
	if got.AnthropicVersion != "vertex-2023-10-16" {
		t.Errorf("AnthropicVersion = %q, want vertex-2023-10-16", got.AnthropicVersion)
	}
	if !got.Stream {
		t.Errorf("Stream = false, want true")
	}
	if got.MaxTokens != 8192 {
		t.Errorf("MaxTokens = %d, want 8192", got.MaxTokens)
	}
	if got.Metadata == nil || got.Metadata.UserID != "user-123" {
		t.Errorf("Metadata = %+v, want UserID=user-123", got.Metadata)
	}
	if got.Temperature != 0.7 {
		t.Errorf("Temperature = %v, want 0.7", got.Temperature)
	}
	if got.TopP != 0 {
		t.Errorf("TopP = %v, want 0 (Temperature should exclude TopP)", got.TopP)
	}
	if got.TopK != 40 {
		t.Errorf("TopK = %d, want 40", got.TopK)
	}
	if len(got.System) != 1 || got.System[0].Type != "text" || got.System[0].Text != "You are helpful." {
		t.Errorf("System = %+v, want single concatenated text block", got.System)
	}
	if len(got.StopSequences) != 2 || got.StopSequences[0] != "END" || got.StopSequences[1] != "STOP" {
		t.Errorf("StopSequences = %v, want [END STOP]", got.StopSequences)
	}

	// Verify wire JSON omits zero fields (e.g. top_p, tool_choice, thinking, output_config).
	raw, err := json.Marshal(got)
	if err != nil {
		t.Fatalf("json.Marshal failed: %v", err)
	}
	var m map[string]any
	if err := json.Unmarshal(raw, &m); err != nil {
		t.Fatalf("json.Unmarshal failed: %v", err)
	}
	for _, omitted := range []string{"top_p", "tool_choice", "thinking", "output_config", "tools"} {
		if _, exists := m[omitted]; exists {
			t.Errorf("expected zero field %q to be omitted from JSON: %s", omitted, string(raw))
		}
	}

	// TopP is set when Temperature is nil, and claude-sonnet-4 defaults MaxTokens to 64000.
	reqSonnet4 := &prediction_service_go_proto.GenerateContentRequest{
		Model: "projects/p/locations/l/publishers/anthropic/models/claude-sonnet-4@20250514",
		GenerationConfig: &content_go_proto.GenerationConfig{
			TopP: proto.Float32(0.95),
		},
	}
	got4, err := ToAnthropicRequest(ctx, reqSonnet4, false, "", false)
	if err != nil {
		t.Fatalf("ToAnthropicRequest sonnet-4 failed: %v", err)
	}
	if got4.MaxTokens != 64000 {
		t.Errorf("sonnet-4 MaxTokens = %d, want 64000", got4.MaxTokens)
	}
	if got4.TopP != 0.95 {
		t.Errorf("sonnet-4 TopP = %v, want 0.95", got4.TopP)
	}
	if got4.Metadata != nil {
		t.Errorf("Metadata = %+v, want nil when userID empty", got4.Metadata)
	}
}

func TestApplyGenerationConfigThinkingModes(t *testing.T) {
	ctx := context.Background()

	// Budget-based extended thinking
	budgetReq := &prediction_service_go_proto.GenerateContentRequest{
		Model: "claude-sonnet-4",
		GenerationConfig: &content_go_proto.GenerationConfig{
			MaxOutputTokens: proto.Int32(16000),
			Temperature:     proto.Float32(0.5),
			TopP:            proto.Float32(0.92),
			TopK:            proto.Float32(20),
			ThinkingConfig: &content_go_proto.GenerationConfig_ThinkingConfig{
				ThinkingBudget: proto.Int32(4096),
			},
		},
	}
	gotBudget, err := ToAnthropicRequest(ctx, budgetReq, true, "", false)
	if err != nil {
		t.Fatalf("budget thinking failed: %v", err)
	}
	if gotBudget.MaxTokens != 16000 {
		t.Errorf("MaxTokens = %d, want 16000", gotBudget.MaxTokens)
	}
	if gotBudget.Thinking == nil || gotBudget.Thinking.Type != "enabled" || gotBudget.Thinking.BudgetTokens != 4096 {
		t.Errorf("Thinking = %+v, want enabled/4096", gotBudget.Thinking)
	}
	if gotBudget.Temperature != 0 || gotBudget.TopK != 0 {
		t.Errorf("Temperature=%v TopK=%d, expected 0 when thinking enabled", gotBudget.Temperature, gotBudget.TopK)
	}
	if gotBudget.TopP != 0.92 {
		t.Errorf("TopP = %v, want 0.92", gotBudget.TopP)
	}

	// Adaptive thinking + effort mapping (including legacy numeric levels 100 and 200)
	cases := []struct {
		level      content_go_proto.GenerationConfig_ThinkingConfig_ThinkingLevel
		wantEffort string
	}{
		{content_go_proto.GenerationConfig_ThinkingConfig_THINKING_LEVEL_UNSPECIFIED, "high"},
		{content_go_proto.GenerationConfig_ThinkingConfig_LOW, "low"},
		{content_go_proto.GenerationConfig_ThinkingConfig_MINIMAL, "low"},
		{content_go_proto.GenerationConfig_ThinkingConfig_MEDIUM, "medium"},
		{content_go_proto.GenerationConfig_ThinkingConfig_HIGH, "high"},
		{content_go_proto.GenerationConfig_ThinkingConfig_EXTRA_HIGH, "xhigh"},
		{content_go_proto.GenerationConfig_ThinkingConfig_XHIGH, "xhigh"},
		{content_go_proto.GenerationConfig_ThinkingConfig_ThinkingLevel(100), "xhigh"},
		{content_go_proto.GenerationConfig_ThinkingConfig_MAX, "max"},
		{content_go_proto.GenerationConfig_ThinkingConfig_ThinkingLevel(200), "max"},
	}

	for _, tc := range cases {
		lvl := tc.level
		req := &prediction_service_go_proto.GenerateContentRequest{
			Model: "claude-opus-4-6",
			GenerationConfig: &content_go_proto.GenerationConfig{
				Temperature: proto.Float32(0.8),
				TopP:        proto.Float32(0.9),
				ThinkingConfig: &content_go_proto.GenerationConfig_ThinkingConfig{
					ThinkingLevel: &lvl,
				},
			},
		}
		got, err := ToAnthropicRequest(ctx, req, true, "", true)
		if err != nil {
			t.Fatalf("adaptive thinking level %v failed: %v", tc.level, err)
		}
		if got.MaxTokens != 64000 {
			t.Errorf("level %v: MaxTokens = %d, want 64000", tc.level, got.MaxTokens)
		}
		if got.Thinking == nil || got.Thinking.Type != "adaptive" || got.Thinking.Display != "summarized" {
			t.Errorf("level %v: Thinking = %+v, want adaptive/summarized", tc.level, got.Thinking)
		}
		if got.OutputConfig == nil || got.OutputConfig.Effort != tc.wantEffort {
			t.Errorf("level %v: OutputConfig = %+v, want effort=%q", tc.level, got.OutputConfig, tc.wantEffort)
		}
		if got.Temperature != 0 || got.TopP != 0 || got.TopK != 0 {
			t.Errorf("level %v: expected sampling params unset in adaptive mode, got T=%v P=%v K=%d",
				tc.level, got.Temperature, got.TopP, got.TopK)
		}
	}

	// Verify BlockBinding serialization (used by codeassistclient with anthropic-beta thinking-binding-controls-2026-08-01)
	adaptive := &Request{
		AnthropicVersion: "vertex-2023-10-16",
		Thinking: &ThinkingConfig{
			Type:         "adaptive",
			Display:      "summarized",
			BlockBinding: &BlockBinding{PrefixMismatchBehavior: "drop_block"},
		},
	}
	b, err := json.Marshal(adaptive)
	if err != nil {
		t.Fatalf("marshal adaptive with block_binding failed: %v", err)
	}
	if !strings.Contains(string(b), `"block_binding":{"prefix_mismatch_behavior":"drop_block"}`) {
		t.Errorf("unexpected adaptive block_binding JSON: %s", string(b))
	}
}

func TestToolDeclarationsSchemaNormalizationAndInt64Fix(t *testing.T) {
	ctx := context.Background()

	rawParams, err := structpb.NewStruct(map[string]any{
		"type": "object",
		"properties": map[string]any{
			"query": map[string]any{"type": "string"},
		},
		"required": []any{"query"},
	})
	if err != nil {
		t.Fatal(err)
	}

	req := &prediction_service_go_proto.GenerateContentRequest{
		Tools: []*tool_go_proto.Tool{
			{
				FunctionDeclarations: []*tool_go_proto.FunctionDeclaration{
					{
						Name:        "search",
						Description: "Search items",
						Parameters: &openapi_go_proto.Schema{
							Type:          openapi_go_proto.Type_OBJECT,
							MinProperties: 1,
							MaxProperties: 5,
							Properties: map[string]*openapi_go_proto.Schema{
								"tags": {
									Type:     openapi_go_proto.Type_ARRAY,
									MinItems: 1,
									MaxItems: 10,
									Items: &openapi_go_proto.Schema{
										Type:      openapi_go_proto.Type_STRING,
										MinLength: 2,
										MaxLength: 32,
									},
								},
							},
							AnyOf: []*openapi_go_proto.Schema{
								{
									Type:      openapi_go_proto.Type_STRING,
									MinLength: 1,
								},
							},
						},
					},
					{
						Name:                 "raw_json_tool",
						Description:          "Uses raw JSON schema",
						ParametersJsonSchema: structpb.NewStructValue(rawParams),
					},
					{
						Name:        "empty_params_tool",
						Description: "No schema provided",
					},
				},
			},
		},
		ToolConfig: &tool_go_proto.ToolConfig{
			FunctionCallingConfig: &tool_go_proto.FunctionCallingConfig{
				Mode: tool_go_proto.FunctionCallingConfig_ANY,
			},
		},
	}

	got, err := ToAnthropicRequest(ctx, req, false, "", false)
	if err != nil {
		t.Fatalf("ToAnthropicRequest failed: %v", err)
	}
	if got.ToolChoice != (ToolChoice{Type: "any"}) {
		t.Errorf("ToolChoice = %+v, want {Type:any}", got.ToolChoice)
	}
	if len(got.Tools) != 3 {
		t.Fatalf("len(Tools) = %d, want 3", len(got.Tools))
	}

	payload, err := json.Marshal(got)
	if err != nil {
		t.Fatalf("json.Marshal failed: %v", err)
	}

	var decoded struct {
		Tools []struct {
			Name        string         `json:"name"`
			InputSchema map[string]any `json:"input_schema"`
		} `json:"tools"`
	}
	if err := json.Unmarshal(payload, &decoded); err != nil {
		t.Fatalf("json.Unmarshal failed: %v", err)
	}

	// Tool 0: enum lowercased ("object", "array", "string") and int64 fields converted to numbers.
	s0 := decoded.Tools[0].InputSchema
	if s0["type"] != "object" {
		t.Errorf("tool[0].type = %v, want object", s0["type"])
	}
	if s0["minProperties"] != float64(1) || s0["maxProperties"] != float64(5) {
		t.Errorf("tool[0] minProperties/maxProperties = %v/%v, want numeric 1/5", s0["minProperties"], s0["maxProperties"])
	}
	props := s0["properties"].(map[string]any)
	tags := props["tags"].(map[string]any)
	if tags["type"] != "array" {
		t.Errorf("tags.type = %v, want array", tags["type"])
	}
	if tags["minItems"] != float64(1) || tags["maxItems"] != float64(10) {
		t.Errorf("tags minItems/maxItems = %v/%v, want numeric 1/10", tags["minItems"], tags["maxItems"])
	}
	items := tags["items"].(map[string]any)
	if items["type"] != "string" || items["minLength"] != float64(2) || items["maxLength"] != float64(32) {
		t.Errorf("tags.items = %+v, want string with numeric minLength=2, maxLength=32", items)
	}
	anyOf := s0["anyOf"].([]any)
	anyOf0 := anyOf[0].(map[string]any)
	if anyOf0["type"] != "string" || anyOf0["minLength"] != float64(1) {
		t.Errorf("anyOf[0] = %+v, want string with numeric minLength=1", anyOf0)
	}

	// Tool 1: RawSchema from ParametersJsonSchema
	s1 := decoded.Tools[1].InputSchema
	if s1["type"] != "object" {
		t.Errorf("tool[1].type = %v, want object", s1["type"])
	}

	// Tool 2: default empty object schema
	s2 := decoded.Tools[2].InputSchema
	if s2["type"] != "object" {
		t.Errorf("tool[2].type = %v, want object", s2["type"])
	}
	if _, ok := s2["properties"].(map[string]any); !ok {
		t.Errorf("tool[2].properties = %v, want empty object", s2["properties"])
	}

	// Verify ToolConfig AUTO and NONE modes as well.
	for mode, wantType := range map[tool_go_proto.FunctionCallingConfig_Mode]string{
		tool_go_proto.FunctionCallingConfig_AUTO: "auto",
		tool_go_proto.FunctionCallingConfig_NONE: "none",
	} {
		r := &Request{}
		applyToolConfig(&prediction_service_go_proto.GenerateContentRequest{
			ToolConfig: &tool_go_proto.ToolConfig{
				FunctionCallingConfig: &tool_go_proto.FunctionCallingConfig{Mode: mode},
			},
		}, r)
		if r.ToolChoice.Type != wantType {
			t.Errorf("mode %v: ToolChoice.Type = %q, want %q", mode, r.ToolChoice.Type, wantType)
		}
	}
}

func TestJSONModeRequestSchema(t *testing.T) {
	ctx := context.Background()

	// Object schema
	objSchema := &openapi_go_proto.Schema{
		Type: openapi_go_proto.Type_OBJECT,
		Properties: map[string]*openapi_go_proto.Schema{
			"name": {Type: openapi_go_proto.Type_STRING},
		},
	}
	gotObj, err := ToAnthropicRequest(ctx, &prediction_service_go_proto.GenerateContentRequest{
		GenerationConfig: &content_go_proto.GenerationConfig{ResponseSchema: objSchema},
	}, true, "", false)
	if err != nil {
		t.Fatalf("object response schema failed: %v", err)
	}
	if len(gotObj.Tools) != 1 || gotObj.Tools[0].Name != "json_mode" || gotObj.Tools[0].InputSchema.Schema != objSchema {
		t.Fatalf("unexpected object json_mode tool: %+v", gotObj.Tools)
	}
	if gotObj.ToolChoice != (ToolChoice{Type: "tool", Name: "json_mode"}) {
		t.Errorf("ToolChoice = %+v, want tool/json_mode", gotObj.ToolChoice)
	}

	// Array schema uses schema.Items as tool input schema
	arrSchema := &openapi_go_proto.Schema{
		Type:  openapi_go_proto.Type_ARRAY,
		Items: objSchema,
	}
	gotArr, err := ToAnthropicRequest(ctx, &prediction_service_go_proto.GenerateContentRequest{
		GenerationConfig: &content_go_proto.GenerationConfig{ResponseSchema: arrSchema},
	}, true, "", false)
	if err != nil {
		t.Fatalf("array response schema failed: %v", err)
	}
	if gotArr.Tools[0].InputSchema.Schema != objSchema {
		t.Errorf("array json_mode tool schema should be schema.Items")
	}

	// Unsupported schema type returns InvalidArgument
	_, err = ToAnthropicRequest(ctx, &prediction_service_go_proto.GenerateContentRequest{
		GenerationConfig: &content_go_proto.GenerationConfig{
			ResponseSchema: &openapi_go_proto.Schema{Type: openapi_go_proto.Type_STRING},
		},
	}, false, "", false)
	if err == nil || status.Code(err) != codes.InvalidArgument {
		t.Fatalf("expected InvalidArgument error for Type_STRING schema, got: %v", err)
	}
}

func TestConvertContentsThinkingToolsAndMedia(t *testing.T) {
	ctx := context.Background()

	callArgs, _ := structpb.NewStruct(map[string]any{"city": "Tokyo"})
	respStruct, _ := structpb.NewStruct(map[string]any{"temp": 22})

	plaintextRespPart := &content_go_proto.Part{
		Data: &content_go_proto.Part_FunctionResponse{
			FunctionResponse: &tool_go_proto.FunctionResponse{
				Id:   "call_2",
				Name: "read_file",
				Parts: []*tool_go_proto.FunctionResponsePart{
					{
						Data: &tool_go_proto.FunctionResponsePart_InlineData{
							InlineData: &tool_go_proto.FunctionResponseBlob{
								MimeType: "image/png; charset=binary",
								Data:     []byte{0x89, 0x50, 0x4e, 0x47},
							},
						},
					},
				},
			},
		},
	}
	if err := partExtraFields.Store(plaintextRespPart, &extra_fields_go_proto.ExtraFields_Part{
		ChatCompletions: &extra_fields_go_proto.ExtraFields_Part_ChatCompletions{
			PlaintextToolResponse: "raw file output",
		},
	}); err != nil {
		t.Fatalf("store extra fields: %v", err)
	}

	req := &prediction_service_go_proto.GenerateContentRequest{
		Contents: []*content_go_proto.Content{
			{
				Role: "context",
				Parts: []*content_go_proto.Part{
					{Data: &content_go_proto.Part_Text{Text: "context text"}},
					{Data: &content_go_proto.Part_FileData{FileData: &content_go_proto.FileData{FileUri: "https://example.com/a.png"}}},
					{Data: &content_go_proto.Part_InlineData{InlineData: &content_go_proto.Blob{MimeType: "application/pdf", Data: []byte("%PDF-1.4")}}},
				},
			},
			{
				Role: "user", // consecutive user role should merge with "context" -> "user"
				Parts: []*content_go_proto.Part{
					{Data: &content_go_proto.Part_Text{Text: "What's the weather?"}},
				},
			},
			{
				Role: "model",
				Parts: []*content_go_proto.Part{
					{Data: &content_go_proto.Part_Text{Text: "Let me check."}, Thought: true},
					{
						Data: &content_go_proto.Part_FunctionCall{
							FunctionCall: &tool_go_proto.FunctionCall{Id: "call_1", Name: "get_weather", Args: callArgs},
						},
						ThoughtSignature: []byte("sig-abc"), // attached to later part; must propagate to thinking block!
					},
				},
			},
			{
				Role: "model", // tool_result must override role to "user"!
				Parts: []*content_go_proto.Part{
					{
						Data: &content_go_proto.Part_FunctionResponse{
							FunctionResponse: &tool_go_proto.FunctionResponse{Id: "call_1", Name: "get_weather", Response: respStruct},
						},
					},
					plaintextRespPart,
				},
			},
		},
	}

	got, err := ToAnthropicRequest(ctx, req, false, "", false)
	if err != nil {
		t.Fatalf("ToAnthropicRequest failed: %v", err)
	}
	if len(got.Messages) != 3 {
		t.Fatalf("len(Messages) = %d, want 3 (merged user, assistant, tool_result user): %+v", len(got.Messages), got.Messages)
	}

	// Message 0: merged context + user (4 content blocks)
	m0 := got.Messages[0]
	if m0.Role != "user" || len(m0.Content) != 4 {
		t.Fatalf("Messages[0] = role:%q len:%d, want user/4", m0.Role, len(m0.Content))
	}
	if m0.Content[1].Type != "image" || m0.Content[1].Source.Type != "url" || m0.Content[1].Source.URL != "https://example.com/a.png" {
		t.Errorf("file data block = %+v", m0.Content[1])
	}
	if m0.Content[2].Type != "document" || m0.Content[2].Source.MediaType != "application/pdf" ||
		m0.Content[2].Source.Data != base64.StdEncoding.EncodeToString([]byte("%PDF-1.4")) {
		t.Errorf("pdf block = %+v", m0.Content[2])
	}

	// Message 1: assistant with thinking + propagated signature + tool_use
	m1 := got.Messages[1]
	if m1.Role != "assistant" || len(m1.Content) != 2 {
		t.Fatalf("Messages[1] = role:%q len:%d, want assistant/2", m1.Role, len(m1.Content))
	}
	if m1.Content[0].Type != "thinking" || m1.Content[0].Thinking != "Let me check." || m1.Content[0].Signature != "sig-abc" {
		t.Errorf("thinking block = %+v, want Thinking='Let me check.' Signature='sig-abc'", m1.Content[0])
	}
	if m1.Content[1].Type != "tool_use" || m1.Content[1].ID != "call_1" || m1.Content[1].Name != "get_weather" {
		t.Errorf("tool_use block = %+v", m1.Content[1])
	}

	// Message 2: tool_results forced to "user" role
	m2 := got.Messages[2]
	if m2.Role != "user" || len(m2.Content) != 2 {
		t.Fatalf("Messages[2] = role:%q len:%d, want user/2", m2.Role, len(m2.Content))
	}
	tr0 := m2.Content[0]
	if tr0.Type != "tool_result" || tr0.ToolUseID != "call_1" || len(tr0.Content) != 1 || tr0.Content[0].Text != `{"temp":22}` {
		t.Errorf("tool_result[0] = %+v", tr0)
	}
	tr1 := m2.Content[1]
	if tr1.Type != "tool_result" || tr1.ToolUseID != "call_2" || len(tr1.Content) != 2 {
		t.Fatalf("tool_result[1] = %+v", tr1)
	}
	if tr1.Content[0].Type != "text" || tr1.Content[0].Text != "raw file output" {
		t.Errorf("plaintext tool response = %+v", tr1.Content[0])
	}
	if tr1.Content[1].Type != "image" || tr1.Content[1].Source.MediaType != "image/png" {
		t.Errorf("inline image in tool response = %+v", tr1.Content[1])
	}

	// Error cases
	if _, err := mapContentRole("system"); status.Code(err) != codes.InvalidArgument {
		t.Errorf("expected InvalidArgument for unknown role, got %v", err)
	}
	if _, err := toContent(&content_go_proto.Part{
		Data: &content_go_proto.Part_InlineData{InlineData: &content_go_proto.Blob{MimeType: "video/mp4", Data: []byte{1}}},
	}); status.Code(err) != codes.InvalidArgument {
		t.Errorf("expected InvalidArgument for unsupported MIME, got %v", err)
	}
	if _, err := toContent(&content_go_proto.Part{
		Data: &content_go_proto.Part_InlineData{InlineData: &content_go_proto.Blob{MimeType: "image/png", Data: nil}},
	}); status.Code(err) != codes.InvalidArgument {
		t.Errorf("expected InvalidArgument for empty inline data, got %v", err)
	}
	if _, err := toToolResultContent(nil); status.Code(err) != codes.InvalidArgument {
		t.Errorf("expected InvalidArgument for nil FunctionResponsePart, got %v", err)
	}
}

func TestSetCacheControlForJetski(t *testing.T) {
	req := &Request{
		Tools: []Tool{
			{Name: "tool_a"},
			{Name: "tool_b"},
		},
		System: []Content{
			{Type: "text", Text: "sys1"},
			{Type: "text", Text: "sys2"},
		},
		Messages: []Message{
			{
				Role: "user",
				Content: []Content{
					{Type: "text", Text: "first user"},
				},
			},
			{
				Role: "assistant",
				Content: []Content{
					{Type: "text", Text: "assistant answer"},
					{Type: "thinking", Thinking: "cannot cache"},
					{Type: "redacted_thinking"},
					{Type: "text", Text: ""}, // empty text cannot be cached
				},
			},
			{
				Role: "user",
				Content: []Content{
					{Type: "tool_result", ToolUseID: "t1"},
					{Type: "text", Text: "very last block must be skipped"},
				},
			},
		},
	}

	SetCacheControlForJetski(req)

	if req.Tools[0].CacheControl != nil || req.Tools[1].CacheControl["type"] != "ephemeral" {
		t.Errorf("tools cache_control unexpected: %+v", req.Tools)
	}
	if req.System[0].CacheControl != nil || req.System[1].CacheControl["type"] != "ephemeral" {
		t.Errorf("system cache_control unexpected: %+v", req.System)
	}
	// Prior assistant message: skips empty text, redacted_thinking, thinking -> marks Content[0]
	if req.Messages[1].Content[0].CacheControl["type"] != "ephemeral" {
		t.Errorf("expected assistant Content[0] to have cache_control")
	}
	for _, idx := range []int{1, 2, 3} {
		if req.Messages[1].Content[idx].CacheControl != nil {
			t.Errorf("expected assistant Content[%d] NOT to have cache_control", idx)
		}
	}
	// Final user message: skips Content[1] (very last) -> marks Content[0] (tool_result)
	if req.Messages[2].Content[0].CacheControl["type"] != "ephemeral" {
		t.Errorf("expected final message Content[0] to have cache_control")
	}
	if req.Messages[2].Content[1].CacheControl != nil {
		t.Errorf("expected very last block NOT to have cache_control")
	}

	// json_mode tool as Tools[0] skips tools cache_control
	jsonModeReq := &Request{
		Tools: []Tool{{Name: "json_mode"}},
	}
	SetCacheControlForJetski(jsonModeReq)
	if jsonModeReq.Tools[0].CacheControl != nil {
		t.Errorf("expected json_mode tool NOT to get cache_control")
	}
}

func TestToVertexGenerateContentResponseAndUsage(t *testing.T) {
	ctx := context.Background()

	toolInput, _ := structpb.NewStruct(map[string]any{"x": 1})
	resp := Response{
		ID:         "msg_01ABC",
		Type:       "message",
		Model:      "claude-sonnet-4",
		StopReason: StopReasonEndTurn,
		Usage: Usage{
			InputTokens:              100,
			OutputTokens:             50,
			CacheCreationInputTokens: 20,
			CacheReadInputTokens:     30,
		},
		Content: []Content{
			{Type: "thinking", Thinking: "internal"},
			{Type: "partial_json", PartialJSON: "{}"},
			{Type: "text", Text: "Hello world"},
			{Type: "tool_use", ID: "tu_1", Name: "calc", Input: toolInput},
		},
	}

	got, err := ToVertexGenerateContentResponse(ctx, resp)
	if err != nil {
		t.Fatalf("ToVertexGenerateContentResponse failed: %v", err)
	}
	if got.ResponseId != "msg_01ABC" {
		t.Errorf("ResponseId = %q, want msg_01ABC", got.ResponseId)
	}
	if len(got.Candidates) != 1 || got.Candidates[0].FinishReason != content_go_proto.Candidate_STOP {
		t.Fatalf("unexpected candidates: %+v", got.Candidates)
	}
	parts := got.Candidates[0].Content.Parts
	if len(parts) != 2 {
		t.Fatalf("len(Parts) = %d, want 2 (thinking and partial_json skipped)", len(parts))
	}
	if parts[0].GetText() != "Hello world" {
		t.Errorf("parts[0] text = %q", parts[0].GetText())
	}
	if fc := parts[1].GetFunctionCall(); fc == nil || fc.Id != "tu_1" || fc.Name != "calc" || fc.Args.Fields["x"].GetNumberValue() != 1 {
		t.Errorf("parts[1] function call = %+v", fc)
	}

	// UsageMetadata: prompt = 100+20+30 = 150, candidates = 50, total = max(0, 200) = 200, cached = 30
	um := got.UsageMetadata
	if um.PromptTokenCount != 150 || um.CandidatesTokenCount != 50 || um.TotalTokenCount != 200 || um.CachedContentTokenCount != 30 {
		t.Errorf("UsageMetadata = %+v, want 150/50/200/30", um)
	}

	// Pointer receiver wrapper (*Usage).ToTokenUsage when TotalTokens > prompt+candidates
	uPtr := &Usage{InputTokens: 10, OutputTokens: 5, TotalTokens: 99}
	if ptrUM := uPtr.ToTokenUsage(); ptrUM.TotalTokenCount != 99 {
		t.Errorf("(*Usage).ToTokenUsage TotalTokenCount = %d, want 99", ptrUM.TotalTokenCount)
	}

	// Stop reasons in non-streaming response
	stopCases := map[StopReason]content_go_proto.Candidate_FinishReason{
		StopReasonEndTurn:      content_go_proto.Candidate_STOP,
		StopReasonStopSequence: content_go_proto.Candidate_STOP,
		StopReasonMaxTokens:    content_go_proto.Candidate_MAX_TOKENS,
		StopReasonRefusal:      content_go_proto.Candidate_SAFETY,
		"":                     content_go_proto.Candidate_FINISH_REASON_UNSPECIFIED,
		StopReasonToolUse:      content_go_proto.Candidate_OTHER,
	}
	for sr, want := range stopCases {
		r, err := ToVertexGenerateContentResponse(ctx, Response{StopReason: sr})
		if err != nil {
			t.Fatalf("StopReason %q error: %v", sr, err)
		}
		if r.Candidates[0].FinishReason != want {
			t.Errorf("StopReason %q -> %v, want %v", sr, r.Candidates[0].FinishReason, want)
		}
	}

	// API error response
	_, err = ToVertexGenerateContentResponse(ctx, Response{
		Error: &ResponseError{Type: "rate_limit_error", Message: "too many requests"},
	})
	if err == nil || !strings.Contains(err.Error(), "anthropic API error: rate_limit_error - too many requests") {
		t.Errorf("unexpected error response: %v", err)
	}

	// Unsupported content type
	_, err = ToVertexGenerateContentResponse(ctx, Response{
		Content: []Content{{Type: "unknown_block"}},
	})
	if err == nil || !strings.Contains(err.Error(), `unsupported anthropic content type to convert: "unknown_block"`) {
		t.Errorf("unexpected error for unknown content type: %v", err)
	}
}

func TestStreamDecoderThinkingTextAndBufferedToolUse(t *testing.T) {
	ctx := context.Background()
	var (
		dec    StreamDecoder
		usage  Usage
		chunks []*prediction_service_go_proto.GenerateContentResponse
	)
	yield := func(res ChunkResult) bool {
		if res.Err != nil {
			t.Errorf("unexpected stream error: %v", res.Err)
			return false
		}
		chunks = append(chunks, res.Chunk)
		return true
	}

	events := []*RawEvent{
		{Event: "ping", Data: `{}`},
		{Event: "message_start", Data: `{"type":"message_start","message":{"id":"msg_1","usage":{"input_tokens":10,"cache_read_input_tokens":5}}}`},
		{Event: "content_block_start", Data: `{"type":"content_block_start","index":0,"content_block":{"type":"thinking"}}`},
		{Event: "content_block_delta", Data: `{"type":"content_block_delta","index":0,"delta":{"type":"thinking_delta","thinking":"step 1"}}`},
		{Event: "content_block_delta", Data: `{"type":"content_block_delta","index":0,"delta":{"type":"signature_delta","signature":"sig_xyz"}}`},
		{Event: "content_block_stop", Data: `{"type":"content_block_stop","index":0}`},
		{Event: "content_block_start", Data: `{"type":"content_block_start","index":1,"content_block":{"type":"text"}}`},
		{Event: "content_block_delta", Data: `{"type":"content_block_delta","index":1,"delta":{"type":"text_delta","text":"Answer"}}`},
		{Event: "content_block_stop", Data: `{"type":"content_block_stop","index":1}`},
		{Event: "content_block_start", Data: `{"type":"content_block_start","index":2,"content_block":{"type":"tool_use","id":"call_9","name":"lookup"}}`},
		{Event: "content_block_delta", Data: `{"type":"content_block_delta","index":2,"delta":{"type":"input_json_delta","partial_json":"{\"k\":"}}`},
		{Event: "content_block_delta", Data: `{"type":"content_block_delta","index":2,"delta":{"type":"input_json_delta","partial_json":"\"v\"}"}}`},
		{Event: "content_block_stop", Data: `{"type":"content_block_stop","index":2}`},
		{Event: "message_delta", Data: `{"type":"message_delta","delta":{"stop_reason":"tool_use"},"usage":{"output_tokens":42}}`},
		{Event: "message_stop", Data: `{"type":"message_stop"}`},
	}

	for _, ev := range events {
		if !dec.DecodeEvent(ctx, nil, ev, yield, &usage, false) {
			t.Fatalf("DecodeEvent returned false on event %q", ev.Event)
		}
	}

	if usage.InputTokens != 10 || usage.CacheReadInputTokens != 5 || usage.OutputTokens != 42 {
		t.Errorf("usage = %+v, want input=10 cacheRead=5 output=42", usage)
	}
	if len(chunks) != 6 {
		t.Fatalf("len(chunks) = %d, want 6", len(chunks))
	}

	// Chunk 1: thinking delta
	p1 := chunks[1].Candidates[0].Content.Parts[0]
	if !p1.Thought || p1.GetText() != "step 1" {
		t.Errorf("chunk[1] = %+v, want Thought=true text='step 1'", p1)
	}
	// Chunk 2: signature delta
	p2 := chunks[2].Candidates[0].Content.Parts[0]
	if !p2.Thought || string(p2.ThoughtSignature) != "sig_xyz" {
		t.Errorf("chunk[2] = %+v, want Thought=true sig='sig_xyz'", p2)
	}
	// Chunk 3: text delta
	if chunks[3].Candidates[0].Content.Parts[0].GetText() != "Answer" {
		t.Errorf("chunk[3] text = %q, want Answer", chunks[3].Candidates[0].Content.Parts[0].GetText())
	}
	// Chunk 4: buffered tool_use emitted on content_block_stop
	fc := chunks[4].Candidates[0].Content.Parts[0].GetFunctionCall()
	if fc == nil || fc.Id != "call_9" || fc.Name != "lookup" || fc.Args.Fields["k"].GetStringValue() != "v" {
		t.Errorf("chunk[4] function call = %+v", fc)
	}
	// Chunk 5: message_delta with tool_use -> STOP
	if chunks[5].Candidates[0].FinishReason != content_go_proto.Candidate_STOP {
		t.Errorf("chunk[5] FinishReason = %v, want STOP", chunks[5].Candidates[0].FinishReason)
	}
}

func TestStreamDecoderAntigravityToolUseStreaming(t *testing.T) {
	ctx := context.Background()
	var (
		dec    StreamDecoder
		usage  Usage
		chunks []*prediction_service_go_proto.GenerateContentResponse
	)
	yield := func(res ChunkResult) bool {
		chunks = append(chunks, res.Chunk)
		return true
	}

	events := []*RawEvent{
		{Event: "content_block_start", Data: `{"type":"content_block_start","index":0,"content_block":{"type":"tool_use","id":"ag_1","name":"run_cmd"}}`},
		{Event: "content_block_delta", Data: `{"type":"content_block_delta","index":0,"delta":{"type":"input_json_delta","partial_json":"{\"cmd\":\"ls\"}"}}`},
		{Event: "content_block_stop", Data: `{"type":"content_block_stop","index":0}`},
		{Event: "message_delta", Data: `{"type":"message_delta","delta":{"stop_reason":"pause_turn"},"usage":{"output_tokens":7}}`},
	}

	for _, ev := range events {
		if !dec.DecodeEvent(ctx, nil, ev, yield, &usage, true) {
			t.Fatalf("DecodeEvent returned false on event %q", ev.Event)
		}
	}

	if len(chunks) != 3 {
		t.Fatalf("len(chunks) = %d, want 3", len(chunks))
	}
	fcStart := chunks[0].Candidates[0].Content.Parts[0].GetFunctionCall()
	if fcStart.Id != "ag_1" || fcStart.Name != "run_cmd" || fcStart.Args != nil {
		t.Errorf("start chunk = %+v", fcStart)
	}
	fcDelta := chunks[1].Candidates[0].Content.Parts[0].GetFunctionCall()
	if len(fcDelta.PartialArgs) != 1 || fcDelta.PartialArgs[0].GetStringValue() != `{"cmd":"ls"}` {
		t.Errorf("delta chunk = %+v", fcDelta)
	}
	if chunks[2].Candidates[0].FinishReason != content_go_proto.Candidate_OTHER {
		t.Errorf("pause_turn FinishReason = %v, want OTHER", chunks[2].Candidates[0].FinishReason)
	}
}

func TestStreamDecoderJSONModeArrayAndObject(t *testing.T) {
	ctx := context.Background()

	// Array JSON mode: emits "[", first item, ",", second item, "]" on message_stop
	arrReq := &prediction_service_go_proto.GenerateContentRequest{
		GenerationConfig: &content_go_proto.GenerationConfig{
			ResponseSchema: &openapi_go_proto.Schema{
				Type:  openapi_go_proto.Type_ARRAY,
				Items: &openapi_go_proto.Schema{Type: openapi_go_proto.Type_OBJECT},
			},
		},
	}
	var decArr StreamDecoder
	var usage Usage
	var sb strings.Builder
	yield := func(res ChunkResult) bool {
		if res.Err != nil {
			t.Fatalf("unexpected err: %v", res.Err)
		}
		sb.WriteString(res.Chunk.Candidates[0].Content.Parts[0].GetText())
		return true
	}

	arrEvents := []*RawEvent{
		{Event: "content_block_start", Data: `{"type":"content_block_start","index":0,"content_block":{"type":"tool_use","name":"json_mode"}}`},
		{Event: "content_block_delta", Data: `{"type":"content_block_delta","index":0,"delta":{"type":"input_json_delta","partial_json":"{\"a\":1}"}}`},
		{Event: "content_block_stop", Data: `{"type":"content_block_stop","index":0}`},
		{Event: "content_block_start", Data: `{"type":"content_block_start","index":1,"content_block":{"type":"tool_use","name":"json_mode"}}`},
		{Event: "content_block_delta", Data: `{"type":"content_block_delta","index":1,"delta":{"type":"input_json_delta","partial_json":"{\"a\":2}"}}`},
		{Event: "content_block_stop", Data: `{"type":"content_block_stop","index":1}`},
		{Event: "message_stop", Data: `{"type":"message_stop"}`},
	}
	for _, ev := range arrEvents {
		if !decArr.DecodeEvent(ctx, arrReq, ev, yield, &usage, true) {
			t.Fatalf("array json_mode DecodeEvent failed on %q", ev.Event)
		}
	}
	if sb.String() != `[{"a":1},{"a":2}]` {
		t.Errorf("array json_mode output = %q, want %q", sb.String(), `[{"a":1},{"a":2}]`)
	}

	// Object JSON mode: ignores index > 0 deltas and does not wrap in []
	objReq := &prediction_service_go_proto.GenerateContentRequest{
		GenerationConfig: &content_go_proto.GenerationConfig{
			ResponseSchema: &openapi_go_proto.Schema{Type: openapi_go_proto.Type_OBJECT},
		},
	}
	var decObj StreamDecoder
	sb.Reset()
	objEvents := []*RawEvent{
		{Event: "content_block_start", Data: `{"type":"content_block_start","index":0,"content_block":{"type":"tool_use","name":"json_mode"}}`},
		{Event: "content_block_delta", Data: `{"type":"content_block_delta","index":0,"delta":{"type":"input_json_delta","partial_json":"{\"ok\":true}"}}`},
		{Event: "content_block_start", Data: `{"type":"content_block_start","index":1,"content_block":{"type":"tool_use","name":"json_mode"}}`},
		{Event: "content_block_delta", Data: `{"type":"content_block_delta","index":1,"delta":{"type":"input_json_delta","partial_json":"IGNORED"}}`},
		{Event: "message_stop", Data: `{"type":"message_stop"}`},
	}
	for _, ev := range objEvents {
		if !decObj.DecodeEvent(ctx, objReq, ev, yield, &usage, false) {
			t.Fatalf("object json_mode DecodeEvent failed on %q", ev.Event)
		}
	}
	if sb.String() != `{"ok":true}` {
		t.Errorf("object json_mode output = %q, want %q", sb.String(), `{"ok":true}`)
	}

	// Malformed JSON event yields error and returns false
	var gotErr error
	ok := decObj.DecodeEvent(ctx, nil, &RawEvent{Event: "message_start", Data: `{bad`}, func(res ChunkResult) bool {
		gotErr = res.Err
		return false
	}, &usage, false)
	if ok || gotErr == nil {
		t.Errorf("expected ok=false and non-nil error for invalid JSON, got ok=%v err=%v", ok, gotErr)
	}

	// Buffered tool_use with invalid JSON returns false on stop without panicking
	var decBad StreamDecoder
	decBad.DecodeEvent(ctx, nil, &RawEvent{Event: "content_block_start", Data: `{"type":"content_block_start","index":0,"content_block":{"type":"tool_use","id":"1","name":"f"}}`}, func(ChunkResult) bool { return true }, &usage, false)
	decBad.DecodeEvent(ctx, nil, &RawEvent{Event: "content_block_delta", Data: `{"type":"content_block_delta","index":0,"delta":{"type":"input_json_delta","partial_json":"{broken"}}`}, func(ChunkResult) bool { return true }, &usage, false)
	if decBad.DecodeEvent(ctx, nil, &RawEvent{Event: "content_block_stop", Data: `{"type":"content_block_stop","index":0}`}, func(ChunkResult) bool { return true }, &usage, false) {
		t.Errorf("expected content_block_stop with broken tool JSON to return false")
	}

	// Verify parseJSONArgumentsStruct handles empty string and invalid JSON
	if s, err := parseJSONArgumentsStruct(""); err != nil || s != nil {
		t.Errorf("parseJSONArgumentsStruct('') = (%v, %v), want (nil, nil)", s, err)
	}
	if _, err := parseJSONArgumentsStruct("not-json"); err == nil || !errors.Is(err, err) || !strings.Contains(err.Error(), "failed to parse JSON arguments") {
		t.Errorf("expected parse JSON arguments error, got %v", err)
	}
}

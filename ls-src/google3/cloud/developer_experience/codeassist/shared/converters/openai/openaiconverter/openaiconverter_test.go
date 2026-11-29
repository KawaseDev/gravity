package openaiconverter

import (
	"encoding/json"
	"errors"
	"fmt"
	"strings"
	"testing"

	"google.golang.org/protobuf/types/known/structpb"
	"lsrestored/gen/cloud/developer_experience/cloudcode/pkg/modelproxy/protos/extra_fields_go_proto"
	"lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	"lsrestored/gen/google/cloud/aiplatform/master/openapi_go_proto"
	"lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	"lsrestored/gen/google/cloud/aiplatform/master/tool_go_proto"
)

func ptr[T any](v T) *T { return &v }

func mustStruct(t *testing.T, m map[string]any) *structpb.Struct {
	t.Helper()
	s, err := structpb.NewStruct(m)
	if err != nil {
		t.Fatalf("structpb.NewStruct: %v", err)
	}
	return s
}

func TestInputFilesAndMIMEHelpers(t *testing.T) {
	if got := len(mimeToExt); got != 113 {
		t.Fatalf("mimeToExt len = %d, want 113", got)
	}
	if got := len(mimeAliases); got != 7 {
		t.Fatalf("mimeAliases len = %d, want 7", got)
	}
	if got := inputMIMEType(" Application/X-JavaScript ; charset=utf-8 "); got != "text/javascript" {
		t.Fatalf("inputMIMEType(Application/X-JavaScript) = %q, want text/javascript", got)
	}
	if got := inputMIMEType("text/csv"); got != "text/plain" {
		t.Fatalf("inputMIMEType(text/csv) = %q, want text/plain", got)
	}
	if got := toDataURL([]byte("hi"), "image/png"); got != "data:image/png;base64,aGk=" {
		t.Fatalf("toDataURL = %q", got)
	}

	img, err := responsesMediaContent("image/png", []byte{1, 2, 3})
	if err != nil || img.Type != "input_image" || !strings.HasPrefix(img.ImageURL, "data:image/png;base64,") {
		t.Fatalf("responsesMediaContent(image) = %+v, %v", img, err)
	}
	pdf, err := responsesMediaContent("application/pdf", []byte("%PDF"))
	if err != nil || pdf.Type != "input_file" || pdf.Filename != "document.pdf" {
		t.Fatalf("responsesMediaContent(pdf) = %+v, %v", pdf, err)
	}
	if _, err := responsesMediaContent("image/png", nil); !errors.Is(err, errInvalidArgument) {
		t.Fatalf("empty inline data err = %v, want errInvalidArgument", err)
	}
	if _, err := responsesMediaContent("video/mp4", []byte{1}); !errors.Is(err, errInvalidArgument) {
		t.Fatalf("unsupported inline mime err = %v, want errInvalidArgument", err)
	}

	fImg, err := responsesFileContent("", "https://example.com/a.png")
	if err != nil || fImg.Type != "input_image" || fImg.ImageURL != "https://example.com/a.png" {
		t.Fatalf("responsesFileContent(empty mime) = %+v, %v", fImg, err)
	}
	fGo, err := responsesFileContent("text/x-go; charset=utf-8", "https://example.com/main.go")
	if err != nil || fGo.Type != "input_file" || fGo.FileURL != "https://example.com/main.go" {
		t.Fatalf("responsesFileContent(go) = %+v, %v", fGo, err)
	}
	if _, err := responsesFileContent("audio/ogg", "https://example.com/a.ogg"); !errors.Is(err, errInvalidArgument) {
		t.Fatalf("unsupported file mime err = %v, want errInvalidArgument", err)
	}
}

func TestChatCompletionsRequestAndSchemaLimits(t *testing.T) {
	toolPart := &content_go_proto.Part{
		Data: &content_go_proto.Part_FunctionResponse{
			FunctionResponse: &tool_go_proto.FunctionResponse{
				Id:       "call_1",
				Name:     "read_file",
				Response: mustStruct(t, map[string]any{"ignored": true}),
			},
		},
	}
	if err := storeExtraFields(toolPart, &extra_fields_go_proto.ExtraFields_Part{
		ChatCompletions: &extra_fields_go_proto.ExtraFields_Part_ChatCompletions{
			PlaintextToolResponse: "raw tool output",
		},
	}); err != nil {
		t.Fatalf("storeExtraFields(part): %v", err)
	}

	genCfg := &content_go_proto.GenerationConfig{
		Temperature:      ptr(float32(0.7)),
		TopP:             ptr(float32(0.95)),
		MaxOutputTokens:  ptr(int32(512)),
		StopSequences:    []string{"END"},
		ResponseMimeType: "application/json",
		ResponseSchema: &openapi_go_proto.Schema{
			Type: openapi_go_proto.Type_OBJECT,
			Properties: map[string]*openapi_go_proto.Schema{
				"name": {
					Type:      openapi_go_proto.Type_STRING,
					MinLength: 2,
					MaxLength: 20,
				},
			},
			Required: []string{"name"},
		},
	}
	if err := storeExtraFields(genCfg, &extra_fields_go_proto.ExtraFields_GenerationConfig{
		ChatCompletions: &extra_fields_go_proto.ExtraFields_GenerationConfig_ChatCompletions{
			ResponseFormatDetails: &extra_fields_go_proto.ExtraFields_GenerationConfig_ChatCompletions_ResponseFormatDetails{
				Name:        "user_schema",
				Description: "schema desc",
				Strict:      true,
			},
		},
	}); err != nil {
		t.Fatalf("storeExtraFields(genCfg): %v", err)
	}

	req := &prediction_service_go_proto.GenerateContentRequest{
		SystemInstruction: &content_go_proto.Content{
			Parts: []*content_go_proto.Part{
				{Data: &content_go_proto.Part_Text{Text: "Be concise."}},
			},
		},
		Contents: []*content_go_proto.Content{
			{
				Role: "user",
				Parts: []*content_go_proto.Part{
					{Data: &content_go_proto.Part_Text{Text: "Hello"}},
					{Data: &content_go_proto.Part_InlineData{
						InlineData: &content_go_proto.Blob{
							MimeType: "image/png",
							Data:     []byte{0x89, 0x50},
						},
					}},
				},
			},
			{
				Role: "model",
				Parts: []*content_go_proto.Part{
					{Thought: true, Data: &content_go_proto.Part_Text{Text: "thinking..."}},
					{Data: &content_go_proto.Part_Text{Text: "Calling tool"}},
					{Data: &content_go_proto.Part_FunctionCall{
						FunctionCall: &tool_go_proto.FunctionCall{
							Id:   "call_1",
							Name: "read_file",
							Args: mustStruct(t, map[string]any{"path": "a.txt"}),
						},
					}},
				},
			},
			{
				Role:  "user",
				Parts: []*content_go_proto.Part{toolPart},
			},
		},
		Tools: []*tool_go_proto.Tool{
			{
				FunctionDeclarations: []*tool_go_proto.FunctionDeclaration{
					{
						Name:        "read_file",
						Description: "Reads a file",
						Parameters: &openapi_go_proto.Schema{
							Type: openapi_go_proto.Type_OBJECT,
							Properties: map[string]*openapi_go_proto.Schema{
								"path": {Type: openapi_go_proto.Type_STRING, MinLength: 1},
							},
						},
					},
				},
			},
		},
		ToolConfig: &tool_go_proto.ToolConfig{
			FunctionCallingConfig: &tool_go_proto.FunctionCallingConfig{
				Mode: tool_go_proto.FunctionCallingConfig_ANY,
			},
		},
		GenerationConfig: genCfg,
	}

	params, err := ToChatCompletionsRequest(req, "openai/gpt-oss-120b-maas", &ChatCompletionsOptions{IncludeReasoningContent: true})
	if err != nil {
		t.Fatalf("ToChatCompletionsRequest: %v", err)
	}
	raw, err := json.Marshal(params)
	if err != nil {
		t.Fatalf("marshal params: %v", err)
	}
	var got map[string]any
	if err := json.Unmarshal(raw, &got); err != nil {
		t.Fatalf("unmarshal params: %v", err)
	}

	if got["tool_choice"] != "auto" {
		t.Fatalf("gpt-oss ANY tool_choice = %#v, want \"auto\"", got["tool_choice"])
	}
	msgs, _ := got["messages"].([]any)
	if len(msgs) != 4 {
		t.Fatalf("messages len = %d, want 4", len(msgs))
	}
	assistantMsg := msgs[2].(map[string]any)
	if assistantMsg["reasoning_content"] != "thinking..." {
		t.Fatalf("assistant reasoning_content = %#v, want thinking...", assistantMsg["reasoning_content"])
	}
	toolMsg := msgs[3].(map[string]any)
	if toolMsg["role"] != "tool" || toolMsg["content"] != "raw tool output" {
		t.Fatalf("tool message = %#v", toolMsg)
	}

	// Verify numeric schema limit conversion (minLength must be JSON number, not string).
	rf := got["response_format"].(map[string]any)
	js := rf["json_schema"].(map[string]any)
	schema := js["schema"].(map[string]any)
	props := schema["properties"].(map[string]any)
	nameProp := props["name"].(map[string]any)
	if v, ok := nameProp["minLength"].(float64); !ok || v != 2 {
		t.Fatalf("minLength = %#v (%T), want float64(2)", nameProp["minLength"], nameProp["minLength"])
	}
	if v, ok := nameProp["maxLength"].(float64); !ok || v != 20 {
		t.Fatalf("maxLength = %#v (%T), want float64(20)", nameProp["maxLength"], nameProp["maxLength"])
	}

	// Non gpt-oss model should get "required" for ANY mode with no allowed names.
	params2, err := ToChatCompletionsRequest(req, "gpt-5", nil)
	if err != nil {
		t.Fatalf("ToChatCompletionsRequest(gpt-5): %v", err)
	}
	raw2, _ := json.Marshal(params2)
	var got2 map[string]any
	_ = json.Unmarshal(raw2, &got2)
	if got2["tool_choice"] != "required" {
		t.Fatalf("gpt-5 ANY tool_choice = %#v, want \"required\"", got2["tool_choice"])
	}
}

func TestChatCompletionsResponseAndSSEStreaming(t *testing.T) {
	completionJSON := `{
		"id": "chatcmpl-1",
		"model": "gpt-4o",
		"created": 1700000000,
		"choices": [{
			"index": 0,
			"finish_reason": "tool_calls",
			"message": {
				"role": "assistant",
				"content": "Let me check.",
				"reasoning_content": "need weather",
				"tool_calls": [{
					"id": "call_w1",
					"type": "function",
					"function": {"name": "get_weather", "arguments": "{\"city\":\"SF\"}"}
				}]
			}
		}],
		"usage": {
			"prompt_tokens": 100,
			"completion_tokens": 50,
			"total_tokens": 150,
			"completion_tokens_details": {"reasoning_tokens": 20}
		}
	}`
	cc, err := ToOpenAIChatCompletionChunk(completionJSON)
	if err != nil {
		t.Fatalf("ToOpenAIChatCompletionChunk: %v", err)
	}
	resp, err := ChatCompletionToGenerateContentResponse(cc)
	if err != nil {
		t.Fatalf("ChatCompletionToGenerateContentResponse: %v", err)
	}
	if resp.GetResponseId() != "chatcmpl-1" || resp.GetModelVersion() != "gpt-4o" {
		t.Fatalf("unexpected header: %+v", resp)
	}
	if resp.GetUsageMetadata().GetThoughtsTokenCount() != 20 || resp.GetUsageMetadata().GetCandidatesTokenCount() != 30 {
		t.Fatalf("usage reasoning subtraction mismatch: %+v", resp.GetUsageMetadata())
	}
	parts := resp.GetCandidates()[0].GetContent().GetParts()
	if len(parts) != 3 || parts[0].GetText() != "Let me check." || !parts[1].GetThought() || parts[1].GetText() != "need weather" || parts[2].GetFunctionCall().GetName() != "get_weather" {
		t.Fatalf("unexpected parts: %+v", parts)
	}

	// Stream parallel tool calls via ProcessSSEEvents + functionCallAccumulator.
	var acc Accumulator
	chunks := []string{
		`{"id":"c1","model":"gpt-4o","choices":[{"index":0,"delta":{"role":"assistant","reasoning_content":"plan"}}]}`,
		`{"id":"c1","model":"gpt-4o","choices":[{"index":0,"delta":{"tool_calls":[{"index":0,"id":"tc1","type":"function","function":{"name":"f1","arguments":"{\"a\":"}}]}}]}`,
		`{"id":"c1","model":"gpt-4o","choices":[{"index":0,"delta":{"tool_calls":[{"index":0,"function":{"arguments":"1}"}}]}}]}`,
		`{"id":"c1","model":"gpt-4o","choices":[{"index":0,"delta":{"tool_calls":[{"index":1,"id":"tc2","type":"function","function":{"name":"f2","arguments":"{\"b\":2}"}}]}}]}`,
		`{"id":"c1","model":"gpt-4o","choices":[{"index":0,"delta":{},"finish_reason":"tool_calls"}]}`,
	}
	var collected []*prediction_service_go_proto.GenerateContentResponse
	for _, c := range chunks {
		var r *prediction_service_go_proto.GenerateContentResponse
		r, acc, err = ProcessSSEEvents(c, acc)
		if err != nil {
			t.Fatalf("ProcessSSEEvents(%s): %v", c, err)
		}
		if r != nil {
			collected = append(collected, r)
		}
	}
	if _, _, err := ProcessSSEEvents("[DONE]", nil); !errors.Is(err, errInternal) {
		t.Fatalf("ProcessSSEEvents([DONE]) err = %v, want errInternal", err)
	}
	if len(collected) != 3 {
		t.Fatalf("collected streamed responses = %d, want 3 (thought, tc1, tc2+finish)", len(collected))
	}
	if !collected[0].GetCandidates()[0].GetContent().GetParts()[0].GetThought() {
		t.Fatalf("expected thought part first")
	}
	if fc := collected[1].GetCandidates()[0].GetContent().GetParts()[0].GetFunctionCall(); fc == nil || fc.GetName() != "f1" || fc.GetArgs().GetFields()["a"].GetNumberValue() != 1 {
		t.Fatalf("unexpected first flushed tool call: %+v", fc)
	}
	if fc := collected[2].GetCandidates()[0].GetContent().GetParts()[0].GetFunctionCall(); fc == nil || fc.GetName() != "f2" || fc.GetArgs().GetFields()["b"].GetNumberValue() != 2 {
		t.Fatalf("unexpected second flushed tool call: %+v", fc)
	}
	if collected[2].GetCandidates()[0].GetFinishReason() != content_go_proto.Candidate_STOP {
		t.Fatalf("expected STOP finish reason on final chunk, got %v", collected[2].GetCandidates()[0].GetFinishReason())
	}

	if got := unescapeJSONString(`"hello\nworld"`); got != "hello\nworld" {
		t.Fatalf("unescapeJSONString = %q, want hello\\nworld", got)
	}
	if got := unescapeJSONString(`not-json`); got != "not-json" {
		t.Fatalf("unescapeJSONString fallback = %q", got)
	}
}

func TestResponsesRequestOptionsToolsCaching(t *testing.T) {
	// Empty tool name should return errInvalidArgument wrapping UserVisibleError(400).
	badReq := &prediction_service_go_proto.GenerateContentRequest{
		Tools: []*tool_go_proto.Tool{
			{FunctionDeclarations: []*tool_go_proto.FunctionDeclaration{{Name: ""}}},
		},
	}
	_, err := ToResponsesRequestWithOptions(badReq, "gpt-5", ResponsesRequestOptions{})
	if err == nil || !errors.Is(err, errInvalidArgument) {
		t.Fatalf("empty tool name err = %v, want errInvalidArgument", err)
	}
	var uve *UserVisibleError
	if !errors.As(err, &uve) || uve.HTTPStatusCode != 400 || uve.Message != "function name is required" {
		t.Fatalf("expected UserVisibleError(400), got %+v", uve)
	}

	// Build a request with >50 turns to exercise explicit prompt caching & asArray on dropped tool outputs.
	contents := make([]*content_go_proto.Content, 0, 110)
	for i := 0; i < 52; i++ {
		contents = append(contents,
			&content_go_proto.Content{
				Role:  "user",
				Parts: []*content_go_proto.Part{{Data: &content_go_proto.Part_Text{Text: fmt.Sprintf("u%d", i)}}},
			},
			&content_go_proto.Content{
				Role: "model",
				Parts: []*content_go_proto.Part{
					{Data: &content_go_proto.Part_FunctionCall{
						FunctionCall: &tool_go_proto.FunctionCall{Id: fmt.Sprintf("c%d", i), Name: "ping"},
					}},
				},
			},
			&content_go_proto.Content{
				Role: "user",
				Parts: []*content_go_proto.Part{
					{Data: &content_go_proto.Part_FunctionResponse{
						FunctionResponse: &tool_go_proto.FunctionResponse{
							Id:       fmt.Sprintf("c%d", i),
							Name:     "ping",
							Response: mustStruct(t, map[string]any{"output": fmt.Sprintf("pong%d", i)}),
						},
					}},
				},
			},
		)
	}
	contents = append(contents, &content_go_proto.Content{
		Role:  "user",
		Parts: []*content_go_proto.Part{{Data: &content_go_proto.Part_Text{Text: "final question"}}},
	})

	req := &prediction_service_go_proto.GenerateContentRequest{
		SystemInstruction: &content_go_proto.Content{
			Parts: []*content_go_proto.Part{
				{Data: &content_go_proto.Part_Text{Text: "sys1"}},
				{Data: &content_go_proto.Part_Text{Text: "sys2"}},
			},
		},
		Contents: contents,
		Tools: []*tool_go_proto.Tool{
			{
				FunctionDeclarations: []*tool_go_proto.FunctionDeclaration{
					{
						Name: "ping",
						Parameters: &openapi_go_proto.Schema{
							Type: openapi_go_proto.Type_OBJECT,
						},
					},
				},
			},
		},
		ToolConfig: &tool_go_proto.ToolConfig{
			FunctionCallingConfig: &tool_go_proto.FunctionCallingConfig{
				Mode:                 tool_go_proto.FunctionCallingConfig_ANY,
				AllowedFunctionNames: []string{"ping"},
			},
		},
		GenerationConfig: &content_go_proto.GenerationConfig{
			Temperature:     ptr(float32(0.3)),
			MaxOutputTokens: ptr(int32(2048)),
			ThinkingConfig: &content_go_proto.GenerationConfig_ThinkingConfig{
				ThinkingLevel: ptr(content_go_proto.GenerationConfig_ThinkingConfig_XHIGH),
			},
		},
	}

	raw, err := ToResponsesRequestWithOptions(req, "gpt-5", ResponsesRequestOptions{
		Stream:                true,
		ReasoningSummary:      "detailed",
		PromptCacheKey:        "cache-key-1",
		ExplicitPromptCaching: true,
		SafetyIdentifier:      "safety-1",
	})
	if err != nil {
		t.Fatalf("ToResponsesRequestWithOptions: %v", err)
	}

	var wire map[string]any
	if err := json.Unmarshal(raw, &wire); err != nil {
		t.Fatalf("unmarshal responses request: %v", err)
	}

	if wire["store"] != false || wire["stream"] != true {
		t.Fatalf("store/stream mismatch: store=%v stream=%v", wire["store"], wire["stream"])
	}
	if wire["prompt_cache_key"] != "cache-key-1" || wire["safety_identifier"] != "safety-1" {
		t.Fatalf("cache/safety mismatch: %v %v", wire["prompt_cache_key"], wire["safety_identifier"])
	}
	reasoning := wire["reasoning"].(map[string]any)
	if reasoning["effort"] != "xhigh" || reasoning["context"] != "all_turns" || reasoning["summary"] != "detailed" {
		t.Fatalf("reasoning mismatch: %+v", reasoning)
	}
	// Verify schema normalization injected empty properties map for object schema.
	tools := wire["tools"].([]any)
	tool0 := tools[0].(map[string]any)
	params := tool0["parameters"].(map[string]any)
	if _, ok := params["properties"].(map[string]any); !ok {
		t.Fatalf("expected normalized empty properties map, got %+v", params)
	}
	// Single allowed function in ANY mode becomes function tool_choice.
	tc := wire["tool_choice"].(map[string]any)
	if tc["type"] != "function" || tc["name"] != "ping" {
		t.Fatalf("tool_choice = %+v", tc)
	}

	// Verify explicit prompt caching pinned system message + at most 50 total breakpoints
	// and serialized dropped older function_call_output as array without breakpoint.
	pco := wire["prompt_cache_options"].(map[string]any)
	if pco["mode"] != "explicit" {
		t.Fatalf("prompt_cache_options = %+v", pco)
	}
	inputs := wire["input"].([]any)
	devMsg := inputs[0].(map[string]any)
	if devMsg["role"] != "developer" {
		t.Fatalf("first item role = %v, want developer", devMsg["role"])
	}
	devPart := devMsg["content"].([]any)[0].(map[string]any)
	if devPart["text"] != "sys1\n\nsys2" {
		t.Fatalf("system text = %q", devPart["text"])
	}
	if bp, ok := devPart["prompt_cache_breakpoint"].(map[string]any); !ok || bp["mode"] != "explicit" {
		t.Fatalf("developer message not pinned with explicit breakpoint: %+v", devPart)
	}

	bpCount := 0
	droppedAsArrayCount := 0
	for _, it := range inputs {
		m := it.(map[string]any)
		switch m["type"] {
		case "message":
			for _, cp := range m["content"].([]any) {
				if _, ok := cp.(map[string]any)["prompt_cache_breakpoint"]; ok {
					bpCount++
				}
			}
		case "function_call_output":
			if arr, ok := m["output"].([]any); ok {
				hasBP := false
				for _, cp := range arr {
					if _, ok := cp.(map[string]any)["prompt_cache_breakpoint"]; ok {
						hasBP = true
						bpCount++
					}
				}
				if !hasBP {
					droppedAsArrayCount++
				}
			}
		}
	}
	if bpCount > 50 {
		t.Fatalf("total breakpoints = %d, want <= 50", bpCount)
	}
	if droppedAsArrayCount == 0 {
		t.Fatalf("expected older dropped function_call_output items to serialize as array without breakpoint")
	}
}

func TestResponsesStreamingAndSignatureRoundTrip(t *testing.T) {
	var state ResponsesStreamState
	events := []string{
		`{"type":"response.created","response":{"id":"resp_1","model":"gpt-5"}}`,
		`{"type":"response.reasoning_summary_text.delta","item_id":"rs_1","summary_index":0,"delta":"step 1"}`,
		`{"type":"response.reasoning_summary_text.delta","item_id":"rs_1","summary_index":1,"delta":"step 2"}`,
		`{"type":"response.output_item.done","item":{"type":"reasoning","id":"rs_1","summary":[{"type":"summary_text","text":"step 1"},{"type":"summary_text","text":"step 2"}],"encrypted_content":"ENC_BLOB"}}`,
		`{"type":"response.output_item.added","item":{"type":"message","id":"msg_1","role":"assistant","phase":"commentary"}}`,
		`{"type":"response.output_text.delta","item_id":"msg_1","delta":"Checking..."}`,
		`{"type":"response.output_item.done","item":{"type":"message","id":"msg_1","role":"assistant","phase":"commentary","content":[{"type":"output_text","text":"Checking..."}]}}`,
		`{"type":"response.output_item.done","item":{"type":"function_call","id":"fc_1","call_id":"call_a","name":"lookup","arguments":"{\"k\":\"v\"}","status":"completed"}}`,
		`{"type":"response.completed","response":{"id":"resp_1","model":"gpt-5","created_at":1700000100,"status":"completed","output":[{"type":"reasoning","id":"rs_1","summary":[{"type":"summary_text","text":"step 1"},{"type":"summary_text","text":"step 2"}],"encrypted_content":"ENC_BLOB"},{"type":"message","id":"msg_1","role":"assistant","phase":"commentary","content":[{"type":"output_text","text":"Checking..."}]},{"type":"function_call","id":"fc_1","call_id":"call_a","name":"lookup","arguments":"{\"k\":\"v\"}","status":"completed"}],"usage":{"input_tokens":50,"input_tokens_details":{"cached_tokens":10},"output_tokens":30,"output_tokens_details":{"reasoning_tokens":12},"total_tokens":80}}}`,
	}

	var allParts []*content_go_proto.Part
	var lastResp *prediction_service_go_proto.GenerateContentResponse
	for _, ev := range events {
		var r *prediction_service_go_proto.GenerateContentResponse
		var err error
		r, state, err = ProcessResponsesSSEEvent(ev, state)
		if err != nil {
			t.Fatalf("ProcessResponsesSSEEvent(%s): %v", ev, err)
		}
		if r != nil {
			lastResp = r
			if r.GetResponseId() != "resp_1" || r.GetModelVersion() != "gpt-5" {
				t.Fatalf("backfill failed: id=%q model=%q", r.GetResponseId(), r.GetModelVersion())
			}
			for _, cand := range r.GetCandidates() {
				allParts = append(allParts, cand.GetContent().GetParts()...)
			}
		}
	}

	if lastResp == nil || lastResp.GetCandidates()[0].GetFinishReason() != content_go_proto.Candidate_STOP {
		t.Fatalf("expected final STOP response, got %+v", lastResp)
	}
	u := lastResp.GetUsageMetadata()
	if u.GetCachedContentTokenCount() != 10 || u.GetThoughtsTokenCount() != 12 || u.GetCandidatesTokenCount() != 18 {
		t.Fatalf("unexpected usage metadata: %+v", u)
	}

	// Verify function_call was emitted only once (deduped between output_item.done and response.completed).
	fcCount := 0
	for _, p := range allParts {
		if p.GetFunctionCall() != nil {
			fcCount++
		}
	}
	if fcCount != 1 {
		t.Fatalf("emitted function_call parts = %d, want 1", fcCount)
	}

	// Round-trip the accumulated model parts back into ToResponsesRequestWithOptions.
	nextReq := &prediction_service_go_proto.GenerateContentRequest{
		Contents: []*content_go_proto.Content{
			{Role: "user", Parts: []*content_go_proto.Part{{Data: &content_go_proto.Part_Text{Text: "hi"}}}},
			{Role: "model", Parts: allParts},
			{
				Role: "user",
				Parts: []*content_go_proto.Part{
					{Data: &content_go_proto.Part_FunctionResponse{
						FunctionResponse: &tool_go_proto.FunctionResponse{
							Id:       "call_a",
							Name:     "lookup",
							Response: mustStruct(t, map[string]any{"output": "found"}),
						},
					}},
				},
			},
		},
	}
	raw, err := ToResponsesRequestWithOptions(nextReq, "gpt-5", ResponsesRequestOptions{})
	if err != nil {
		t.Fatalf("round-trip ToResponsesRequestWithOptions: %v", err)
	}
	var wire map[string]any
	if err := json.Unmarshal(raw, &wire); err != nil {
		t.Fatalf("unmarshal round-trip request: %v", err)
	}
	inputs := wire["input"].([]any)
	// Expected: user, reasoning (with ENC_BLOB), message (msg_1), function_call (call_a), function_call_output (call_a)
	if len(inputs) != 5 {
		t.Fatalf("round-trip input len = %d, want 5: %s", len(inputs), string(raw))
	}
	rsItem := inputs[1].(map[string]any)
	if rsItem["type"] != "reasoning" || rsItem["id"] != "rs_1" || rsItem["encrypted_content"] != "ENC_BLOB" {
		t.Fatalf("round-trip reasoning item mismatch: %+v", rsItem)
	}
	msgItem := inputs[2].(map[string]any)
	if msgItem["type"] != "message" || msgItem["id"] != "msg_1" || msgItem["phase"] != "commentary" {
		t.Fatalf("round-trip message item mismatch: %+v", msgItem)
	}
	fcItem := inputs[3].(map[string]any)
	if fcItem["type"] != "function_call" || fcItem["call_id"] != "call_a" || fcItem["id"] != "fc_1" {
		t.Fatalf("round-trip function_call item mismatch: %+v", fcItem)
	}
	fcoItem := inputs[4].(map[string]any)
	if fcoItem["type"] != "function_call_output" || fcoItem["output"] != "found" {
		t.Fatalf("round-trip function_call_output mismatch: %+v", fcoItem)
	}
}

func TestResponsesNonStreamingAndErrors(t *testing.T) {
	// Error mapping tests.
	_, err := ResponseToGenerateContentResponse(`{"id":"r_err","status":"failed","error":{"code":"rate_limit_exceeded","message":"too fast","param":"input"}}`)
	var re *ResponsesError
	if !errors.As(err, &re) || !errors.Is(err, errResourceExhausted) {
		t.Fatalf("expected ResponsesError(ResourceExhausted), got %v", err)
	}
	if !strings.Contains(re.Error(), "openai responses error (rate_limit_exceeded, param=input, id=r_err): too fast:") {
		t.Fatalf("unexpected ResponsesError.Error(): %q", re.Error())
	}

	// Incomplete response with custom reason populates FinishMessage.
	resp, err := ResponseToGenerateContentResponse(`{
		"id": "r_inc",
		"model": "gpt-5",
		"created_at": 1700000200,
		"status": "incomplete",
		"incomplete_details": {"reason": "custom_stop"},
		"output": [
			{"type":"reasoning","id":"rs1","summary":[{"type":"summary_text","text":"r1"}],"encrypted_content":"e1"},
			{"type":"reasoning","id":"rs2","summary":[{"type":"summary_text","text":"r2"}],"encrypted_content":"e2"},
			{"type":"message","id":"m1","role":"assistant","content":[{"type":"refusal","refusal":"cannot do"}]}
		]
	}`)
	if err != nil {
		t.Fatalf("ResponseToGenerateContentResponse(incomplete): %v", err)
	}
	cand := resp.GetCandidates()[0]
	if cand.GetFinishReason() != content_go_proto.Candidate_OTHER || cand.GetFinishMessage() != "custom_stop" {
		t.Fatalf("finish = %v / %q", cand.GetFinishReason(), cand.GetFinishMessage())
	}
	parts := cand.GetContent().GetParts()
	if len(parts) != 3 || parts[0].GetText() != "r1" || parts[1].GetText() != "\n\nr2" || parts[2].GetText() != "cannot do" {
		t.Fatalf("unexpected parts: %+v", parts)
	}
}

func TestResponsesPrunedFunctionCallStripsReasoningAndIDs(t *testing.T) {
	// Recorded signatures contain reasoning rs_1 -> function_call call_1 -> message msg_1.
	// If call_1 is pruned from Content.Parts, rs_1 must be dropped and msg_1's id must be stripped.
	sig := strings.Join([]string{
		`{"type":"reasoning","id":"rs_1","summary":[{"type":"summary_text","text":"thinking"}],"encrypted_content":"enc"}`,
		`{"type":"function_call","id":"fc_1","call_id":"call_1","name":"tool_a","arguments":"{}"}`,
		`{"type":"message","id":"msg_1","role":"assistant","phase":"final_answer","content":[{"type":"output_text","text":"done"}]}`,
		`{"type":"response_output_order","ids":["rs_1","call_1","msg_1"]}`,
	}, "\n")

	content := &content_go_proto.Content{
		Role: "model",
		Parts: []*content_go_proto.Part{
			{Thought: true, ThoughtSignature: []byte(sig)},
			{Data: &content_go_proto.Part_Text{Text: "done"}},
		},
	}

	items, err := convertModelContent(content)
	if err != nil {
		t.Fatalf("convertModelContent: %v", err)
	}
	if len(items) != 1 {
		t.Fatalf("expected 1 remaining item (message), got %d: %#v", len(items), items)
	}
	msg, ok := items[0].(responsesMessageItem)
	if !ok {
		t.Fatalf("expected responsesMessageItem, got %T", items[0])
	}
	if msg.ID != "" {
		t.Fatalf("expected msg.ID to be stripped after reasoning drop, got %q", msg.ID)
	}
	if len(msg.Content) != 1 || msg.Content[0].Text != "done" {
		t.Fatalf("unexpected msg content: %+v", msg.Content)
	}
}

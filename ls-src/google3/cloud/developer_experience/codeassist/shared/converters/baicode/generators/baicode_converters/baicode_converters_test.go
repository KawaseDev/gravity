package baicode_converters

import (
	"bytes"
	"testing"

	"google.golang.org/protobuf/proto"
	"google.golang.org/protobuf/types/known/durationpb"
	"google.golang.org/protobuf/types/known/structpb"

	content_go_proto "lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	openapi_go_proto "lsrestored/gen/google/cloud/aiplatform/master/openapi_go_proto"
	prediction_service_go_proto "lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	tool_go_proto "lsrestored/gen/google/cloud/aiplatform/master/tool_go_proto"
	baicodecontent "lsrestored/gen/google/cloud/businessaicode/v1main_content_go_proto"
	baicodepb "lsrestored/gen/google/cloud/businessaicode/v1main_prediction_service_go_proto"
)

func TestRequestForwardFull(t *testing.T) {
	fnArgs, err := structpb.NewStruct(map[string]any{"query": "golang"})
	if err != nil {
		t.Fatalf("NewStruct(args): %v", err)
	}
	fnResp, err := structpb.NewStruct(map[string]any{"status": "ok"})
	if err != nil {
		t.Fatalf("NewStruct(resp): %v", err)
	}
	respJSONSchema := structpb.NewStringValue("json-schema")
	defaultVal := structpb.NewNumberValue(42)
	exampleVal := structpb.NewStringValue("example")

	blockingConf := tool_go_proto.Tool_BLOCK_HIGHER_AND_ABOVE
	personGen := content_go_proto.ImageConfig_ALLOW_ADULT
	thinkingLevel := content_go_proto.GenerationConfig_ThinkingConfig_MAX

	req := &prediction_service_go_proto.GenerateContentRequest{
		Model: "projects/p/locations/l/publishers/google/models/gemini",
		Contents: []*content_go_proto.Content{
			{
				Role: "user",
				Parts: []*content_go_proto.Part{
					{
						Data:             &content_go_proto.Part_Text{Text: "hello"},
						Thought:          true,
						ThoughtSignature: []byte{0xde, 0xad},
					},
					{
						Data: &content_go_proto.Part_InlineData{
							InlineData: &content_go_proto.Blob{
								MimeType: "image/png",
								Data:     []byte{1, 2, 3},
							},
						},
					},
					{
						Data: &content_go_proto.Part_FileData{
							FileData: &content_go_proto.FileData{
								MimeType: "video/mp4",
								FileUri:  "gs://bucket/video.mp4",
							},
						},
						Metadata: &content_go_proto.Part_VideoMetadata{
							VideoMetadata: &content_go_proto.VideoMetadata{
								StartOffset: durationpb.New(1_000_000_000),
								EndOffset:   durationpb.New(5_000_000_000),
								Fps:         24.0,
							},
						},
					},
					{
						Data: &content_go_proto.Part_FunctionCall{
							FunctionCall: &tool_go_proto.FunctionCall{
								Id:   "call-1",
								Name: "search",
								Args: fnArgs,
							},
						},
					},
					{
						Data: &content_go_proto.Part_FunctionResponse{
							FunctionResponse: &tool_go_proto.FunctionResponse{
								Id:       "call-1",
								Name:     "search",
								Response: fnResp,
								Parts: []*tool_go_proto.FunctionResponsePart{
									{
										Data: &tool_go_proto.FunctionResponsePart_InlineData{
											InlineData: &tool_go_proto.FunctionResponseBlob{
												MimeType: "text/plain",
												Data:     []byte("snippet"),
											},
										},
									},
								},
							},
						},
					},
					{
						Data: &content_go_proto.Part_ExecutableCode{
							ExecutableCode: &tool_go_proto.ExecutableCode{
								Language: tool_go_proto.ExecutableCode_PYTHON,
								Code:     "print(1)",
							},
						},
					},
					{
						Data: &content_go_proto.Part_CodeExecutionResult{
							CodeExecutionResult: &tool_go_proto.CodeExecutionResult{
								Outcome: tool_go_proto.CodeExecutionResult_OUTCOME_OK,
								Output:  "1\n",
							},
						},
					},
				},
			},
		},
		SystemInstruction: &content_go_proto.Content{
			Role:  "system",
			Parts: []*content_go_proto.Part{{Data: &content_go_proto.Part_Text{Text: "be concise"}}},
		},
		Labels: map[string]string{"env": "test"},
		SafetySettings: []*content_go_proto.SafetySetting{
			{
				Category:  content_go_proto.HarmCategory_HARM_CATEGORY_HATE_SPEECH,
				Threshold: content_go_proto.SafetySetting_BLOCK_ONLY_HIGH,
				Method:    content_go_proto.SafetySetting_SEVERITY,
			},
			{
				Category:  content_go_proto.HarmCategory_HARM_CATEGORY_DANGEROUS_CONTENT,
				Threshold: content_go_proto.SafetySetting_OFF,
				Method:    content_go_proto.SafetySetting_PROBABILITY,
			},
		},
		GenerationConfig: &content_go_proto.GenerationConfig{
			CandidateCount:     ptr(int32(2)),
			FrequencyPenalty:   ptr(float32(0.25)),
			Logprobs:           ptr(int32(5)),
			MaxOutputTokens:    ptr(int32(1024)),
			PresencePenalty:    ptr(float32(0.5)),
			ResponseJsonSchema: respJSONSchema,
			ResponseLogprobs:   ptr(true),
			ResponseMimeType:   "application/json",
			ResponseModalities: []content_go_proto.GenerationConfig_Modality{
				content_go_proto.GenerationConfig_TEXT,
				content_go_proto.GenerationConfig_IMAGE,
				content_go_proto.GenerationConfig_VIDEO, // dropped to UNSPECIFIED in BAICode
			},
			ResponseSchema: &openapi_go_proto.Schema{
				Type:             openapi_go_proto.Type_OBJECT,
				Title:            "Root",
				Description:      "root schema",
				Format:           "custom",
				Nullable:         true,
				Enum:             []string{"a", "b"},
				Default:          defaultVal,
				Example:          exampleVal,
				MinItems:         1,
				MaxItems:         10,
				MinLength:        2,
				MaxLength:        20,
				MinProperties:    1,
				MaxProperties:    5,
				Minimum:          0.5,
				Maximum:          9.5,
				Pattern:          "^[a-z]+$",
				Required:         []string{"id"},
				PropertyOrdering: []string{"id", "tags"},
				Properties: map[string]*openapi_go_proto.Schema{
					"id": {Type: openapi_go_proto.Type_INTEGER},
					"tags": {
						Type:  openapi_go_proto.Type_ARRAY,
						Items: &openapi_go_proto.Schema{Type: openapi_go_proto.Type_STRING},
					},
				},
				AnyOf: []*openapi_go_proto.Schema{
					{Type: openapi_go_proto.Type_NULL},
				},
			},
			Seed:          ptr(int32(99)),
			StopSequences: []string{"END"},
			Temperature:   ptr(float32(0.7)),
			TopK:          ptr(float32(40)),
			TopP:          ptr(float32(0.95)),
			ThinkingConfig: &content_go_proto.GenerationConfig_ThinkingConfig{
				IncludeThoughts: ptr(true),
				ThinkingBudget:  ptr(int32(2048)),
				ThinkingLevel:   &thinkingLevel,
			},
			ImageConfig: &content_go_proto.ImageConfig{
				AspectRatio:      ptr("16:9"),
				ImageSize:        ptr("2K"),
				PersonGeneration: &personGen,
				ProminentPeople:  content_go_proto.ImageConfig_BLOCK_PROMINENT_PEOPLE,
				ImageOutputOptions: &content_go_proto.ImageConfig_ImageOutputOptions{
					MimeType:           ptr("image/jpeg"),
					CompressionQuality: ptr(int32(85)),
				},
			},
		},
		ToolConfig: &tool_go_proto.ToolConfig{
			FunctionCallingConfig: &tool_go_proto.FunctionCallingConfig{
				Mode:                 tool_go_proto.FunctionCallingConfig_ANY,
				AllowedFunctionNames: []string{"search"},
			},
		},
		Tools: []*tool_go_proto.Tool{
			{
				EnterpriseWebSearch: &tool_go_proto.EnterpriseWebSearch{
					ExcludeDomains:     []string{"example.com"},
					BlockingConfidence: &blockingConf,
				},
				FunctionDeclarations: []*tool_go_proto.FunctionDeclaration{
					{
						Name:                 "search",
						Description:          "web search",
						Parameters:           &openapi_go_proto.Schema{Type: openapi_go_proto.Type_OBJECT},
						ParametersJsonSchema: structpb.NewStringValue("params-json"),
						Response:             &openapi_go_proto.Schema{Type: openapi_go_proto.Type_STRING},
						ResponseJsonSchema:   structpb.NewStringValue("resp-json"),
					},
				},
			},
		},
	}

	got, err := VertexToBAICodeGenerateContentRequestConverterWithErr.Forward(req)
	if err != nil {
		t.Fatalf("Forward returned error: %v", err)
	}

	// Verify NoError wrapper produces identical proto.
	gotNoErr := VertexToBAICodeGenerateContentRequestConverter.Forward(req)
	if !proto.Equal(got, gotNoErr) {
		t.Fatalf("NoError wrapper mismatch:\nwithErr=%v\nnoErr=%v", got, gotNoErr)
	}

	// Contents & Parts
	if len(got.GetContents()) != 1 || got.GetContents()[0].GetRole() != "user" {
		t.Fatalf("unexpected Contents: %v", got.GetContents())
	}
	parts := got.GetContents()[0].GetParts()
	if len(parts) != 7 {
		t.Fatalf("got %d parts, want 7", len(parts))
	}
	if parts[0].GetText() != "hello" || !parts[0].GetThought() || !bytes.Equal(parts[0].GetThoughtSignature(), []byte{0xde, 0xad}) {
		t.Errorf("part[0] mismatch: %v", parts[0])
	}
	if parts[1].GetInlineData().GetMimeType() != "image/png" || !bytes.Equal(parts[1].GetInlineData().GetData(), []byte{1, 2, 3}) {
		t.Errorf("part[1] mismatch: %v", parts[1])
	}
	if parts[2].GetFileData().GetFileUri() != "gs://bucket/video.mp4" || parts[2].GetVideoMetadata().GetFps() != 24.0 ||
		parts[2].GetVideoMetadata().GetStartOffset().GetSeconds() != 1 || parts[2].GetVideoMetadata().GetEndOffset().GetSeconds() != 5 {
		t.Errorf("part[2] mismatch: %v", parts[2])
	}
	if parts[3].GetFunctionCall().GetName() != "search" || parts[3].GetFunctionCall().GetArgs().GetFields()["query"].GetStringValue() != "golang" {
		t.Errorf("part[3] mismatch: %v", parts[3])
	}
	// Verify deep-clone isolation on Struct
	fnArgs.Fields["query"] = structpb.NewStringValue("mutated")
	if parts[3].GetFunctionCall().GetArgs().GetFields()["query"].GetStringValue() != "golang" {
		t.Errorf("FunctionCall.Args was not cloned")
	}
	fr := parts[4].GetFunctionResponse()
	if fr.GetId() != "call-1" || fr.GetResponse().GetFields()["status"].GetStringValue() != "ok" ||
		len(fr.GetParts()) != 1 || string(fr.GetParts()[0].GetInlineData().GetData()) != "snippet" {
		t.Errorf("part[4] mismatch: %v", parts[4])
	}
	if parts[5].GetExecutableCode().GetLanguage() != baicodecontent.ExecutableCode_PYTHON || parts[5].GetExecutableCode().GetCode() != "print(1)" {
		t.Errorf("part[5] mismatch: %v", parts[5])
	}
	if parts[6].GetCodeExecutionResult().GetOutcome() != baicodecontent.CodeExecutionResult_OUTCOME_OK || parts[6].GetCodeExecutionResult().GetOutput() != "1\n" {
		t.Errorf("part[6] mismatch: %v", parts[6])
	}

	// SystemInstruction & Labels
	if got.GetSystemInstruction().GetRole() != "system" || got.GetSystemInstruction().GetParts()[0].GetText() != "be concise" {
		t.Errorf("SystemInstruction mismatch: %v", got.GetSystemInstruction())
	}
	if got.GetLabels()["env"] != "test" {
		t.Errorf("Labels mismatch: %v", got.GetLabels())
	}

	// SafetySettings (Vertex HarmCategory 1,2 -> BAICode 8,10)
	if len(got.GetSafetySettings()) != 2 {
		t.Fatalf("SafetySettings len=%d", len(got.GetSafetySettings()))
	}
	if got.SafetySettings[0].GetCategory() != baicodecontent.HarmCategory_HARM_CATEGORY_HATE_SPEECH ||
		int32(got.SafetySettings[0].GetCategory()) != 8 ||
		got.SafetySettings[0].GetThreshold() != baicodecontent.HarmBlockThreshold_BLOCK_ONLY_HIGH ||
		got.SafetySettings[0].GetMethod() != baicodecontent.SafetySetting_SEVERITY {
		t.Errorf("SafetySettings[0] mismatch: %v", got.SafetySettings[0])
	}
	if got.SafetySettings[1].GetCategory() != baicodecontent.HarmCategory_HARM_CATEGORY_DANGEROUS_CONTENT ||
		int32(got.SafetySettings[1].GetCategory()) != 10 {
		t.Errorf("SafetySettings[1] mismatch: %v", got.SafetySettings[1])
	}

	// GenerationConfig, ImageConfig, ThinkingConfig, Schema
	gc := got.GetGenerationConfig()
	if gc.GetCandidateCount() != 2 || gc.GetMaxOutputTokens() != 1024 || gc.GetResponseMimeType() != "application/json" ||
		gc.GetSeed() != 99 || !gc.GetResponseLogprobs() || gc.GetLogprobs() != 5 {
		t.Errorf("GenerationConfig scalar mismatch: %v", gc)
	}
	if len(gc.GetResponseModalities()) != 3 ||
		gc.ResponseModalities[0] != baicodecontent.GenerationConfig_TEXT ||
		gc.ResponseModalities[1] != baicodecontent.GenerationConfig_IMAGE ||
		gc.ResponseModalities[2] != baicodecontent.GenerationConfig_MODALITY_UNSPECIFIED {
		t.Errorf("ResponseModalities mismatch: %v", gc.GetResponseModalities())
	}
	// ThinkingLevel: Vertex MAX (6) -> BAICode MAX (7)
	if gc.GetThinkingConfig().GetThinkingLevel() != baicodecontent.GenerationConfig_ThinkingConfig_MAX ||
		int32(gc.GetThinkingConfig().GetThinkingLevel()) != 7 ||
		!gc.GetThinkingConfig().GetIncludeThoughts() ||
		gc.GetThinkingConfig().GetThinkingBudget() != 2048 {
		t.Errorf("ThinkingConfig mismatch: %v", gc.GetThinkingConfig())
	}
	// ImageConfig
	ic := gc.GetImageConfig()
	if ic.GetAspectRatio() != "16:9" || ic.GetImageSize() != "2K" ||
		ic.GetPersonGeneration() != baicodecontent.ImageConfig_ALLOW_ADULT ||
		ic.GetProminentPeople() != baicodecontent.ImageConfig_BLOCK_PROMINENT_PEOPLE ||
		ic.GetImageOutputOptions().GetMimeType() != "image/jpeg" ||
		ic.GetImageOutputOptions().GetCompressionQuality() != 85 {
		t.Errorf("ImageConfig mismatch: %v", ic)
	}
	// Schema
	sc := gc.GetResponseSchema()
	if sc.GetType() != baicodecontent.Type_OBJECT || sc.GetTitle() != "Root" ||
		sc.GetPattern() != "^[a-z]+$" || sc.GetMinLength() != 2 || sc.GetMaxLength() != 20 ||
		sc.GetMinimum() != 0.5 || sc.GetMaximum() != 9.5 ||
		sc.GetProperties()["tags"].GetItems().GetType() != baicodecontent.Type_STRING ||
		len(sc.GetAnyOf()) != 1 || sc.GetAnyOf()[0].GetType() != baicodecontent.Type_NULL {
		t.Errorf("ResponseSchema mismatch: %v", sc)
	}

	// ToolConfig & Tools (EnterpriseWebSearch + FunctionDeclarations)
	if got.GetToolConfig().GetFunctionCallingConfig().GetMode() != baicodecontent.FunctionCallingConfig_ANY {
		t.Errorf("ToolConfig mismatch: %v", got.GetToolConfig())
	}
	if len(got.GetTools()) != 1 {
		t.Fatalf("Tools len=%d", len(got.GetTools()))
	}
	ews := got.Tools[0].GetEnterpriseWebSearch()
	if ews.GetBlockingConfidence() != baicodecontent.Tool_BLOCK_HIGHER_AND_ABOVE ||
		int32(ews.GetBlockingConfidence()) != 55 ||
		len(ews.GetExcludeDomains()) != 1 || ews.GetExcludeDomains()[0] != "example.com" {
		t.Errorf("EnterpriseWebSearch mismatch: %v", ews)
	}
	if len(got.Tools[0].GetFunctionDeclarations()) != 1 ||
		got.Tools[0].FunctionDeclarations[0].GetParametersJsonSchema().GetStringValue() != "params-json" ||
		got.Tools[0].FunctionDeclarations[0].GetResponseJsonSchema().GetStringValue() != "resp-json" {
		t.Errorf("FunctionDeclarations mismatch: %v", got.Tools[0].GetFunctionDeclarations())
	}
}

func TestThinkingLevelSwapAndEnumEdgeCases(t *testing.T) {
	// Verify every ThinkingLevel value, especially MAX (6 -> 7) and XHIGH (7 -> 6).
	thinkingCases := []struct {
		in   content_go_proto.GenerationConfig_ThinkingConfig_ThinkingLevel
		want baicodecontent.GenerationConfig_ThinkingConfig_ThinkingLevel
	}{
		{content_go_proto.GenerationConfig_ThinkingConfig_THINKING_LEVEL_UNSPECIFIED, baicodecontent.GenerationConfig_ThinkingConfig_THINKING_LEVEL_UNSPECIFIED},
		{content_go_proto.GenerationConfig_ThinkingConfig_LOW, baicodecontent.GenerationConfig_ThinkingConfig_LOW},
		{content_go_proto.GenerationConfig_ThinkingConfig_MEDIUM, baicodecontent.GenerationConfig_ThinkingConfig_MEDIUM},
		{content_go_proto.GenerationConfig_ThinkingConfig_HIGH, baicodecontent.GenerationConfig_ThinkingConfig_HIGH},
		{content_go_proto.GenerationConfig_ThinkingConfig_MINIMAL, baicodecontent.GenerationConfig_ThinkingConfig_MINIMAL},
		{content_go_proto.GenerationConfig_ThinkingConfig_EXTRA_HIGH, baicodecontent.GenerationConfig_ThinkingConfig_EXTRA_HIGH},
		{content_go_proto.GenerationConfig_ThinkingConfig_MAX, baicodecontent.GenerationConfig_ThinkingConfig_MAX},     // 6 -> 7
		{content_go_proto.GenerationConfig_ThinkingConfig_XHIGH, baicodecontent.GenerationConfig_ThinkingConfig_XHIGH}, // 7 -> 6
		{content_go_proto.GenerationConfig_ThinkingConfig_ThinkingLevel(99), baicodecontent.GenerationConfig_ThinkingConfig_THINKING_LEVEL_UNSPECIFIED},
	}
	for _, tc := range thinkingCases {
		lv := tc.in
		req := &prediction_service_go_proto.GenerateContentRequest{
			GenerationConfig: &content_go_proto.GenerationConfig{
				ThinkingConfig: &content_go_proto.GenerationConfig_ThinkingConfig{ThinkingLevel: &lv},
			},
		}
		got := VertexToBAICodeGenerateContentRequestConverter.Forward(req)
		if got.GetGenerationConfig().GetThinkingConfig().GetThinkingLevel() != tc.want {
			t.Errorf("ThinkingLevel(%d): got %d, want %d", tc.in, got.GetGenerationConfig().GetThinkingConfig().GetThinkingLevel(), tc.want)
		}
	}

	// Verify sparse PhishBlockThreshold values: 0, 30, 40, 50, 55, 60, 100 and unknown -> 0.
	phishCases := []struct {
		in   tool_go_proto.Tool_PhishBlockThreshold
		want baicodecontent.Tool_PhishBlockThreshold
	}{
		{tool_go_proto.Tool_PHISH_BLOCK_THRESHOLD_UNSPECIFIED, baicodecontent.Tool_PHISH_BLOCK_THRESHOLD_UNSPECIFIED},
		{tool_go_proto.Tool_BLOCK_LOW_AND_ABOVE, baicodecontent.Tool_BLOCK_LOW_AND_ABOVE},
		{tool_go_proto.Tool_BLOCK_MEDIUM_AND_ABOVE, baicodecontent.Tool_BLOCK_MEDIUM_AND_ABOVE},
		{tool_go_proto.Tool_BLOCK_HIGH_AND_ABOVE, baicodecontent.Tool_BLOCK_HIGH_AND_ABOVE},
		{tool_go_proto.Tool_BLOCK_HIGHER_AND_ABOVE, baicodecontent.Tool_BLOCK_HIGHER_AND_ABOVE},
		{tool_go_proto.Tool_BLOCK_VERY_HIGH_AND_ABOVE, baicodecontent.Tool_BLOCK_VERY_HIGH_AND_ABOVE},
		{tool_go_proto.Tool_BLOCK_ONLY_EXTREMELY_HIGH, baicodecontent.Tool_BLOCK_ONLY_EXTREMELY_HIGH},
		{tool_go_proto.Tool_PhishBlockThreshold(42), baicodecontent.Tool_PHISH_BLOCK_THRESHOLD_UNSPECIFIED},
	}
	for _, tc := range phishCases {
		bc := tc.in
		req := &prediction_service_go_proto.GenerateContentRequest{
			Tools: []*tool_go_proto.Tool{
				{EnterpriseWebSearch: &tool_go_proto.EnterpriseWebSearch{BlockingConfidence: &bc}},
			},
		}
		got := VertexToBAICodeGenerateContentRequestConverter.Forward(req)
		if got.GetTools()[0].GetEnterpriseWebSearch().GetBlockingConfidence() != tc.want {
			t.Errorf("PhishBlockThreshold(%d): got %d, want %d", tc.in, got.GetTools()[0].GetEnterpriseWebSearch().GetBlockingConfidence(), tc.want)
		}
	}

	// Verify unconditional pointer wrapping on ResponseMimeType and Schema fields even when empty/zero.
	req := &prediction_service_go_proto.GenerateContentRequest{
		GenerationConfig: &content_go_proto.GenerationConfig{
			ResponseSchema: &openapi_go_proto.Schema{},
		},
	}
	got := VertexToBAICodeGenerateContentRequestConverter.Forward(req)
	if got.GetGenerationConfig().ResponseMimeType == nil || *got.GetGenerationConfig().ResponseMimeType != "" {
		t.Errorf("expected non-nil empty ResponseMimeType ptr, got %v", got.GetGenerationConfig().ResponseMimeType)
	}
	sc := got.GetGenerationConfig().GetResponseSchema()
	if sc.MaxLength == nil || sc.MinLength == nil || sc.Maximum == nil || sc.Minimum == nil || sc.Pattern == nil {
		t.Errorf("expected unconditional non-nil pointers on Schema, got %v", sc)
	}
}

func TestResponseBackwardFull(t *testing.T) {
	fnArgs, err := structpb.NewStruct(map[string]any{"k": "v"})
	if err != nil {
		t.Fatalf("NewStruct(args): %v", err)
	}
	fnResp, err := structpb.NewStruct(map[string]any{"res": true})
	if err != nil {
		t.Fatalf("NewStruct(resp): %v", err)
	}

	resp := &baicodepb.GenerateContentResponse{
		ModelVersion: "gemini-2.5-pro",
		ResponseId:   "resp-123",
		Candidates: []*baicodecontent.Candidate{
			{
				Index:         0,
				AvgLogprobs:   -0.125,
				FinishReason:  baicodecontent.FinishReason_IMAGE_SAFETY, // 10 -> Vertex 11
				FinishMessage: ptr("filtered"),
				Content: &baicodecontent.Content{
					Role: "model",
					Parts: []*baicodecontent.Part{
						{
							Data:             &baicodecontent.Part_Text{Text: "answer"},
							Thought:          true,
							ThoughtSignature: []byte{0xca, 0xfe},
						},
						{
							Data: &baicodecontent.Part_InlineData{
								InlineData: &baicodecontent.Blob{MimeType: "image/webp", Data: []byte{9, 8}},
							},
						},
						{
							Data: &baicodecontent.Part_FileData{
								FileData: &baicodecontent.FileData{MimeType: "application/pdf", FileUri: "gs://b/doc.pdf"},
							},
							Metadata: &baicodecontent.Part_VideoMetadata{
								VideoMetadata: &baicodecontent.VideoMetadata{
									StartOffset: durationpb.New(2_000_000_000),
									EndOffset:   durationpb.New(6_000_000_000),
									Fps:         12.5,
								},
							},
						},
						{
							Data: &baicodecontent.Part_FunctionCall{
								FunctionCall: &baicodecontent.FunctionCall{Id: "fc-1", Name: "run", Args: fnArgs},
							},
						},
						{
							Data: &baicodecontent.Part_FunctionResponse{
								FunctionResponse: &baicodecontent.FunctionResponse{
									Id:       "fc-1",
									Name:     "run",
									Response: fnResp,
									Parts: []*baicodecontent.FunctionResponsePart{
										{
											Data: &baicodecontent.FunctionResponsePart_InlineData{
												InlineData: &baicodecontent.FunctionResponseBlob{
													MimeType: "application/octet-stream",
													Data:     []byte{0x42},
												},
											},
										},
									},
								},
							},
						},
						{
							Data: &baicodecontent.Part_ExecutableCode{
								ExecutableCode: &baicodecontent.ExecutableCode{
									Language: baicodecontent.ExecutableCode_PYTHON,
									Code:     "x = 2",
								},
							},
						},
						{
							Data: &baicodecontent.Part_CodeExecutionResult{
								CodeExecutionResult: &baicodecontent.CodeExecutionResult{
									Outcome: baicodecontent.CodeExecutionResult_OUTCOME_DEADLINE_EXCEEDED,
									Output:  "timeout",
								},
							},
						},
					},
				},
				CitationMetadata: &baicodecontent.CitationMetadata{
					Citations: []*baicodecontent.Citation{
						{StartIndex: 1, EndIndex: 10, Uri: "https://example.org", License: "Apache-2.0"},
					},
				},
				GroundingMetadata: &baicodecontent.GroundingMetadata{
					WebSearchQueries: []string{"test query"},
					SearchEntryPoint: &baicodecontent.GroundingMetadata_SearchEntryPoint{
						RenderedContent: "<div>search</div>",
						SdkBlob:         []byte("blob"),
					},
					RetrievalMetadata: &baicodecontent.RetrievalMetadata{
						GoogleSearchDynamicRetrievalScore: 0.875,
					},
					GroundingChunks: []*baicodecontent.GroundingMetadata_GroundingChunk{
						{
							ChunkType: &baicodecontent.GroundingMetadata_GroundingChunk_Web_{
								Web: &baicodecontent.GroundingMetadata_GroundingChunk_Web{
									Uri:   ptr("https://docs.example.org"),
									Title: ptr("Docs"),
								},
							},
						},
					},
					GroundingSupports: []*baicodecontent.GroundingMetadata_GroundingSupport{
						{
							Segment: &baicodecontent.GroundingMetadata_Segment{
								PartIndex:  0,
								StartIndex: 0,
								EndIndex:   6,
								Text:       "answer",
							},
							GroundingChunkIndices: []int32{0},
							ConfidenceScores:      []float32{0.9},
						},
					},
				},
				SafetyRatings: []*baicodecontent.SafetyRating{
					{
						Category:    baicodecontent.HarmCategory_HARM_CATEGORY_HARASSMENT, // 7 -> Vertex 3
						Probability: baicodecontent.HarmProbability_LOW,
						Blocked:     false,
					},
					{
						Category:    baicodecontent.HarmCategory_HARM_CATEGORY_SEXUALLY_EXPLICIT, // 9 -> Vertex 4
						Probability: baicodecontent.HarmProbability_HIGH,
						Blocked:     true,
					},
				},
				UrlContextMetadata: &baicodecontent.UrlContextMetadata{
					UrlMetadata: []*baicodecontent.UrlMetadata{
						{
							RetrievedUrl:       "https://fetched.example.org",
							UrlRetrievalStatus: baicodecontent.UrlMetadata_URL_RETRIEVAL_STATUS_SUCCESS,
						},
					},
				},
			},
		},
		PromptFeedback: &baicodepb.GenerateContentResponse_PromptFeedback{
			BlockReason:        baicodepb.GenerateContentResponse_PromptFeedback_IMAGE_SAFETY, // 5 -> Vertex 6
			BlockReasonMessage: "image blocked",
			SafetyRatings: []*baicodecontent.SafetyRating{
				{
					Category:    baicodecontent.HarmCategory_HARM_CATEGORY_DANGEROUS_CONTENT, // 10 -> Vertex 2
					Probability: baicodecontent.HarmProbability_MEDIUM,
					Blocked:     true,
				},
			},
		},
		UsageMetadata: &baicodepb.GenerateContentResponse_UsageMetadata{
			PromptTokenCount:        100,
			CandidatesTokenCount:    200,
			TotalTokenCount:         350,
			ThoughtsTokenCount:      50,
			CachedContentTokenCount: 25,
			PromptTokensDetails: []*baicodecontent.ModalityTokenCount{
				{Modality: baicodecontent.Modality_TEXT, TokenCount: 80},
				{Modality: baicodecontent.Modality_DOCUMENT, TokenCount: 20},
			},
			CacheTokensDetails: []*baicodecontent.ModalityTokenCount{
				{Modality: baicodecontent.Modality_IMAGE, TokenCount: 25},
			},
			CandidatesTokensDetails: []*baicodecontent.ModalityTokenCount{
				{Modality: baicodecontent.Modality_TEXT, TokenCount: 200},
			},
			ToolUsePromptTokensDetails: []*baicodecontent.ModalityTokenCount{
				{Modality: baicodecontent.Modality_AUDIO, TokenCount: 10},
			},
		},
	}

	got, err := VertexToBAICodeGenerateContentResponseConverterWithErr.Backward(resp)
	if err != nil {
		t.Fatalf("Backward returned error: %v", err)
	}
	gotNoErr := VertexToBAICodeGenerateContentResponseConverter.Backward(resp)
	if !proto.Equal(got, gotNoErr) {
		t.Fatalf("NoError wrapper mismatch")
	}

	if got.GetModelVersion() != "gemini-2.5-pro" || got.GetResponseId() != "resp-123" {
		t.Errorf("top-level scalar mismatch: %v", got)
	}
	if len(got.GetCandidates()) != 1 {
		t.Fatalf("Candidates len=%d", len(got.GetCandidates()))
	}
	cand := got.Candidates[0]
	if cand.GetFinishReason() != content_go_proto.Candidate_IMAGE_SAFETY || int32(cand.GetFinishReason()) != 11 {
		t.Errorf("FinishReason: got %v (%d), want IMAGE_SAFETY (11)", cand.GetFinishReason(), cand.GetFinishReason())
	}
	if cand.GetFinishMessage() != "filtered" || cand.GetAvgLogprobs() != -0.125 {
		t.Errorf("Candidate scalar mismatch: %v", cand)
	}
	if len(cand.GetContent().GetParts()) != 7 {
		t.Fatalf("Candidate parts len=%d", len(cand.GetContent().GetParts()))
	}
	if cand.GetContent().GetParts()[4].GetFunctionResponse().GetParts()[0].GetInlineData().GetMimeType() != "application/octet-stream" {
		t.Errorf("FunctionResponse.Parts backward mismatch: %v", cand.GetContent().GetParts()[4])
	}
	if cand.GetCitationMetadata().GetCitations()[0].GetUri() != "https://example.org" {
		t.Errorf("CitationMetadata mismatch: %v", cand.GetCitationMetadata())
	}
	gm := cand.GetGroundingMetadata()
	if gm.GetGroundingChunks()[0].GetWeb().GetTitle() != "Docs" ||
		gm.GetGroundingChunks()[0].GetWeb().GetUri() != "https://docs.example.org" ||
		gm.GetGroundingSupports()[0].GetSegment().GetText() != "answer" ||
		gm.GetRetrievalMetadata().GetGoogleSearchDynamicRetrievalScore() != 0.875 ||
		gm.GetSearchEntryPoint().GetRenderedContent() != "<div>search</div>" ||
		gm.GetWebSearchQueries()[0] != "test query" {
		t.Errorf("GroundingMetadata mismatch: %v", gm)
	}
	if cand.GetSafetyRatings()[0].GetCategory() != content_go_proto.HarmCategory_HARM_CATEGORY_HARASSMENT ||
		cand.GetSafetyRatings()[1].GetCategory() != content_go_proto.HarmCategory_HARM_CATEGORY_SEXUALLY_EXPLICIT ||
		!cand.GetSafetyRatings()[1].GetBlocked() {
		t.Errorf("SafetyRatings mismatch: %v", cand.GetSafetyRatings())
	}
	if cand.GetUrlContextMetadata().GetUrlMetadata()[0].GetUrlRetrievalStatus() != content_go_proto.UrlMetadata_URL_RETRIEVAL_STATUS_SUCCESS {
		t.Errorf("UrlContextMetadata mismatch: %v", cand.GetUrlContextMetadata())
	}

	// PromptFeedback: BAICode IMAGE_SAFETY (5) -> Vertex IMAGE_SAFETY (6)
	pf := got.GetPromptFeedback()
	if pf.GetBlockReason() != prediction_service_go_proto.GenerateContentResponse_PromptFeedback_IMAGE_SAFETY ||
		int32(pf.GetBlockReason()) != 6 ||
		pf.GetBlockReasonMessage() != "image blocked" ||
		pf.GetSafetyRatings()[0].GetCategory() != content_go_proto.HarmCategory_HARM_CATEGORY_DANGEROUS_CONTENT {
		t.Errorf("PromptFeedback mismatch: %v", pf)
	}

	// UsageMetadata
	um := got.GetUsageMetadata()
	if um.GetPromptTokenCount() != 100 || um.GetCandidatesTokenCount() != 200 || um.GetTotalTokenCount() != 350 ||
		um.GetThoughtsTokenCount() != 50 || um.GetCachedContentTokenCount() != 25 ||
		um.GetPromptTokensDetails()[1].GetModality() != content_go_proto.Modality_DOCUMENT ||
		um.GetCacheTokensDetails()[0].GetModality() != content_go_proto.Modality_IMAGE ||
		um.GetToolUsePromptTokensDetails()[0].GetModality() != content_go_proto.Modality_AUDIO {
		t.Errorf("UsageMetadata mismatch: %v", um)
	}
}

func TestFinishReasonAllValues(t *testing.T) {
	cases := []struct {
		in   baicodecontent.FinishReason
		want content_go_proto.Candidate_FinishReason
	}{
		{0, content_go_proto.Candidate_FINISH_REASON_UNSPECIFIED},
		{1, content_go_proto.Candidate_STOP},
		{2, content_go_proto.Candidate_MAX_TOKENS},
		{3, content_go_proto.Candidate_SAFETY},
		{4, content_go_proto.Candidate_RECITATION},
		{5, content_go_proto.Candidate_OTHER},
		{6, content_go_proto.Candidate_BLOCKLIST},
		{7, content_go_proto.Candidate_PROHIBITED_CONTENT},
		{8, content_go_proto.Candidate_SPII},
		{9, content_go_proto.Candidate_MALFORMED_FUNCTION_CALL},
		{10, content_go_proto.Candidate_IMAGE_SAFETY},              // 10 -> 11
		{11, content_go_proto.Candidate_IMAGE_PROHIBITED_CONTENT},  // 11 -> 12
		{12, content_go_proto.Candidate_IMAGE_RECITATION},          // 12 -> 13
		{13, content_go_proto.Candidate_IMAGE_OTHER},               // 13 -> 14
		{14, content_go_proto.Candidate_UNEXPECTED_TOOL_CALL},      // 14 -> 15
		{15, content_go_proto.Candidate_NO_IMAGE},                  // 15 -> 16
		{16, content_go_proto.Candidate_FINISH_REASON_UNSPECIFIED}, // out of range
	}
	for _, tc := range cases {
		got := FinishReasonConverter.Backward(tc.in)
		if got != tc.want {
			t.Errorf("FinishReason(%d): got %v (%d), want %v (%d)", tc.in, got, got, tc.want, tc.want)
		}
	}
}

func TestNilInputs(t *testing.T) {
	reqOut, err := VertexToBAICodeGenerateContentRequestConverterWithErr.Forward(nil)
	if err != nil || reqOut == nil {
		t.Fatalf("Forward(nil) = (%v, %v), want non-nil empty proto and nil err", reqOut, err)
	}
	respOut, err := VertexToBAICodeGenerateContentResponseConverterWithErr.Backward(nil)
	if err != nil || respOut == nil {
		t.Fatalf("Backward(nil) = (%v, %v), want non-nil empty proto and nil err", respOut, err)
	}
}

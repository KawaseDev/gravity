package openaiconverter

import (
	"encoding/json"
	"fmt"
	"math"
	"reflect"
	"slices"
	"strconv"
	"strings"
	"time"

	"google.golang.org/protobuf/types/known/structpb"
	"google.golang.org/protobuf/types/known/timestamppb"
	"lsrestored/gen/cloud/developer_experience/cloudcode/pkg/modelproxy/protos/extra_fields_go_proto"
	"lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	"lsrestored/gen/google/cloud/aiplatform/master/openapi_go_proto"
	"lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	"lsrestored/gen/google/cloud/aiplatform/master/tool_go_proto"
	"lsrestored/internal/shim/log"
)

// ChatCompletionsOptions configures optional behaviors for ToChatCompletionsRequest.
// UNCERTAIN(type and field names not retained in reflection metadata because struct does not escape to an interface)
type ChatCompletionsOptions struct {
	IncludeReasoningContent bool
}

// modelsWithoutRequiredToolChoice lists models that do not support tool_choice="required"
// and must fall back to "auto" when ANY mode is requested.
// Verified @ 0x14c781e60 (len=2).
var modelsWithoutRequiredToolChoice = []string{
	"openai/gpt-oss-120b-maas",
	"openai/gpt-oss-20b-maas",
}

// numericSchemaLimitFields lists JSON Schema numeric constraint keywords that
// protojson serializes as strings for int64 fields and must be converted back
// to JSON numbers for OpenAI schemas.
// Verified @ 0x14c781e80 (len=11).
var numericSchemaLimitFields = []string{
	"maxLength",
	"minLength",
	"maximum",
	"minimum",
	"exclusiveMaximum",
	"exclusiveMinimum",
	"maxItems",
	"minItems",
	"maxProperties",
	"minProperties",
	"multipleOf",
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.init.0 @0x142c6e240 pclntab_size=544 conf=high
func init() {
	// Mirrors apijson.RegisterUnion[openai.ChatCompletionNewParamsResponseFormatUnion]("type", ...)
	registerResponseFormatVariants(map[string]reflect.Type{
		"text":        reflect.TypeOf(ResponseFormatTextParam{}),
		"json_schema": reflect.TypeOf(ResponseFormatJSONSchemaParam{}),
		"json_object": reflect.TypeOf(ResponseFormatJSONObjectParam{}),
	})
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.oaiSchemaMap @0x142c6e460 pclntab_size=608 conf=high
func oaiSchemaMap(schema *openapi_go_proto.Schema) (map[string]any, error) {
	if schema == nil {
		return nil, nil
	}
	b, err := defaultProtoJSONNormalizer.Marshal(schema)
	if err != nil {
		return nil, fmt.Errorf("marshal schema: %w: %w", err, errInternal)
	}
	var m map[string]any
	if err := json.Unmarshal(b, &m); err != nil {
		return nil, fmt.Errorf("unmarshal schema: %w: %w", err, errInternal)
	}
	convertSchemaNumericLimits(m)
	return m, nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.convertSchemaNumericLimits @0x142c6e6c0 pclntab_size=1600 conf=high
func convertSchemaNumericLimits(v any) {
	m, ok := v.(map[string]any)
	if !ok {
		return
	}

	for _, field := range numericSchemaLimitFields {
		if s, ok := m[field].(string); ok {
			f, err := strconv.ParseFloat(s, 64)
			if err == nil && !math.IsNaN(f) && !math.IsInf(f, 0) {
				m[field] = f
			}
		}
	}

	mapOfSchemasKeys := []string{
		"properties",
		"patternProperties",
		"$defs",
		"definitions",
		"defs",
		"dependentSchemas",
	}
	for _, key := range mapOfSchemasKeys {
		if sub, ok := m[key].(map[string]any); ok {
			for _, elem := range sub {
				convertSchemaNumericLimits(elem)
			}
		}
	}

	singleSchemaKeys := []string{
		"additionalProperties",
		"additionalPropertiesSchema",
		"not",
		"if",
		"then",
		"else",
		"contains",
		"propertyNames",
		"unevaluatedProperties",
		"unevaluatedItems",
	}
	for _, key := range singleSchemaKeys {
		if sub, ok := m[key].(map[string]any); ok {
			convertSchemaNumericLimits(sub)
		}
	}

	sliceOfSchemasKeys := []string{
		"allOf",
		"anyOf",
		"oneOf",
		"prefixItems",
	}
	for _, key := range sliceOfSchemasKeys {
		if list, ok := m[key].([]any); ok {
			for _, elem := range list {
				convertSchemaNumericLimits(elem)
			}
		}
	}

	if items, ok := m["items"]; ok {
		switch iv := items.(type) {
		case map[string]any:
			convertSchemaNumericLimits(iv)
		case []any:
			for _, elem := range iv {
				convertSchemaNumericLimits(elem)
			}
		}
	}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.setConfigFromProto @0x142c6ed00 pclntab_size=2720 conf=high
func setConfigFromProto(params *ChatCompletionNewParams, cfg *content_go_proto.GenerationConfig) error {
	if params == nil || cfg == nil {
		return nil
	}

	if cfg.FrequencyPenalty != nil {
		params.FrequencyPenalty = fromProtoF32(cfg.FrequencyPenalty)
	}
	if cfg.PresencePenalty != nil {
		params.PresencePenalty = fromProtoF32(cfg.PresencePenalty)
	}
	if cfg.MaxOutputTokens != nil {
		params.MaxCompletionTokens = OptInt(int64(*cfg.MaxOutputTokens))
	}
	if cfg.Seed != nil {
		params.Seed = OptInt(int64(*cfg.Seed))
	}
	if len(cfg.StopSequences) == 1 {
		params.Stop = ChatCompletionNewParamsStopUnion{
			OfString: OptString(cfg.StopSequences[0]),
		}
	} else if len(cfg.StopSequences) > 1 {
		params.Stop = ChatCompletionNewParamsStopUnion{
			OfStringArray: cfg.StopSequences,
		}
	}
	if cfg.Temperature != nil {
		params.Temperature = fromProtoF32(cfg.Temperature)
	}
	if cfg.TopP != nil {
		params.TopP = fromProtoF32(cfg.TopP)
	}

	extra, err := loadExtraFields(cfg, func() *extra_fields_go_proto.ExtraFields_GenerationConfig {
		return &extra_fields_go_proto.ExtraFields_GenerationConfig{}
	})
	if err != nil {
		return fmt.Errorf("load response format details: %w: %w", err, errInternal)
	}

	var jsParam ResponseFormatJSONSchemaJSONSchemaParam
	rfd := extra.GetChatCompletions().GetResponseFormatDetails()
	if rfd != nil {
		jsParam.Name = rfd.GetName()
		if rfd.GetDescription() != "" {
			jsParam.Description = OptString(rfd.GetDescription())
		}
		if rfd.GetStrict() {
			jsParam.Strict = OptBool(true)
		}
	}

	var rf ChatCompletionNewParamsResponseFormatUnion
	hasRF := false
	if cfg.GetResponseMimeType() != "" {
		if cfg.GetResponseMimeType() != "application/json" {
			return fmt.Errorf("unsupported response_format.type: %q: %w", cfg.GetResponseMimeType(), errInvalidArgument)
		}
		rf.OfJSONSchema = &ResponseFormatJSONSchemaParam{
			JSONSchema: jsParam,
		}
		hasRF = true
	} else if rfd != nil {
		hasRF = true
	}

	if cfg.GetResponseSchema() != nil {
		if rf.OfJSONSchema == nil {
			rf.OfJSONSchema = &ResponseFormatJSONSchemaParam{}
		}
		schemaMap, err := oaiSchemaMap(cfg.GetResponseSchema())
		if err != nil {
			return fmt.Errorf("convert response schema to map: %w", err)
		}
		rf.OfJSONSchema.JSONSchema.Schema = schemaMap
		params.ResponseFormat = rf
	} else if hasRF {
		params.ResponseFormat = rf
	}

	if tc := cfg.GetThinkingConfig(); tc != nil {
		tcExtra, err := loadExtraFields(cfg, func() *extra_fields_go_proto.ExtraFields_GenerationConfig {
			return &extra_fields_go_proto.ExtraFields_GenerationConfig{}
		})
		if err != nil {
			return fmt.Errorf("load thinking config details: %w: %w", err, errInternal)
		}
		if tcExtra.GetChatCompletions().GetExtraBody().GetThinkingConfig() == nil {
			switch tc.GetThinkingLevel() {
			case content_go_proto.GenerationConfig_ThinkingConfig_LOW:
				params.ReasoningEffort = "low"
			case content_go_proto.GenerationConfig_ThinkingConfig_MEDIUM:
				params.ReasoningEffort = "medium"
			case content_go_proto.GenerationConfig_ThinkingConfig_HIGH:
				params.ReasoningEffort = "high"
			case content_go_proto.GenerationConfig_ThinkingConfig_MINIMAL:
				params.ReasoningEffort = "minimal"
			default:
				if tc.ThinkingBudget != nil && *tc.ThinkingBudget > 0 {
					budget := *tc.ThinkingBudget
					switch {
					case budget <= 512:
						params.ReasoningEffort = "minimal"
					case budget <= 1024:
						params.ReasoningEffort = "low"
					case budget <= 8192:
						params.ReasoningEffort = "medium"
					default:
						params.ReasoningEffort = "high"
					}
				}
			}
		}
	}

	return nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.fromProtoF32 @0x142c6f7a0 pclntab_size=192 conf=high
func fromProtoF32(v *float32) ParamOpt[float64] {
	if v == nil {
		return ParamOpt[float64]{}
	}
	return OptFloat(math.Round(float64(*v)*1e6) / 1e6)
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.ToGenerateContentResponse @0x142c6f860 pclntab_size=2016 conf=high
func ToGenerateContentResponse(chunk ChatCompletionChunk) (*prediction_service_go_proto.GenerateContentResponse, Accumulator, error) {
	resp := &prediction_service_go_proto.GenerateContentResponse{
		ResponseId:   chunk.ID,
		ModelVersion: chunk.Model,
	}
	if chunk.Created > 0 {
		resp.CreateTime = timestamppb.New(time.Unix(chunk.Created, 0))
	}

	for _, choice := range chunk.Choices {
		if len(choice.Delta.ToolCalls) > 0 {
			acc := &functionCallAccumulator{
				functionCall: &tool_go_proto.FunctionCall{},
			}
			r, _, err := acc.Accept(chunk)
			return r, acc, err
		}

		role := "model"
		if choice.Delta.Role == "user" {
			role = "user"
		}

		var finishReason content_go_proto.Candidate_FinishReason
		switch choice.FinishReason {
		case "stop", "tool_calls":
			finishReason = content_go_proto.Candidate_STOP
		case "length":
			finishReason = content_go_proto.Candidate_MAX_TOKENS
		case "content_filter":
			finishReason = content_go_proto.Candidate_SAFETY
		default:
			finishReason = content_go_proto.Candidate_FINISH_REASON_UNSPECIFIED
		}

		content := &content_go_proto.Content{
			Role: role,
		}
		cand := &content_go_proto.Candidate{
			Content:      content,
			FinishReason: finishReason,
		}

		if choice.Delta.Content != "" {
			content.Parts = append(content.Parts, &content_go_proto.Part{
				Data: &content_go_proto.Part_Text{
					Text: choice.Delta.Content,
				},
			})
		}

		if rc, ok := choice.Delta.JSON.ExtraFields["reasoning_content"]; ok && rc.Valid() && rc.Raw() != "" && rc.Raw() != "null" {
			content.Parts = append(content.Parts, &content_go_proto.Part{
				Thought: true,
				Data: &content_go_proto.Part_Text{
					Text: unescapeJSONString(rc.Raw()),
				},
			})
		}

		resp.Candidates = append(resp.Candidates, cand)
	}

	resp.UsageMetadata = oaiCompletionUsageToTokenUsage(chunk.Usage)
	return resp, nil, nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.ToChatCompletionsRequest @0x142c70040 pclntab_size=10176 conf=high
func ToChatCompletionsRequest(req *prediction_service_go_proto.GenerateContentRequest, model string, opts *ChatCompletionsOptions) (ChatCompletionNewParams, error) {
	params := ChatCompletionNewParams{
		Model: model,
		StreamOptions: ChatCompletionStreamOptionsParam{
			IncludeUsage: OptBool(true),
		},
	}

	includeReasoning := opts != nil && opts.IncludeReasoningContent

	if err := setConfigFromProto(&params, req.GetGenerationConfig()); err != nil {
		return params, err
	}

	if sys := req.GetSystemInstruction(); sys != nil {
		parts, err := toChatCompletionsContentPartUnionArray(sys)
		if err != nil {
			return params, err
		}
		textParts := make([]ChatCompletionContentPartTextParam, 0, len(parts))
		for _, p := range parts {
			if p.OfText == nil {
				return params, fmt.Errorf("system instruction content part is not text: %w", errInvalidArgument)
			}
			textParts = append(textParts, *p.OfText)
		}
		params.Messages = append(params.Messages, ChatCompletionMessageParamUnion{
			OfSystem: &ChatCompletionSystemMessageParam{
				Content: ChatCompletionSystemMessageParamContentUnion{
					OfArrayOfContent: textParts,
				},
			},
		})
	}

	for _, content := range req.GetContents() {
		var (
			msg          ChatCompletionMessageParamUnion
			toolMsgs     []ChatCompletionMessageParamUnion
			reasoningBuf strings.Builder
		)

		switch content.GetRole() {
		case "user":
			for _, part := range content.GetParts() {
				extra, err := loadExtraFields(part, func() *extra_fields_go_proto.ExtraFields_Part {
					return &extra_fields_go_proto.ExtraFields_Part{}
				})
				if err != nil {
					return params, fmt.Errorf("load extra Part fields: %w: %w", err, errInternal)
				}
				switch d := part.GetData().(type) {
				case *content_go_proto.Part_Text:
					addUserContentPart(&msg, ChatCompletionContentPartUnionParam{
						OfText: &ChatCompletionContentPartTextParam{
							Text: d.Text,
						},
					})
				case *content_go_proto.Part_FileData:
					addUserContentPart(&msg, ChatCompletionContentPartUnionParam{
						OfImageURL: &ChatCompletionContentPartImageParam{
							ImageURL: ChatCompletionContentPartImageImageURLParam{
								URL: d.FileData.GetFileUri(),
							},
						},
					})
				case *content_go_proto.Part_InlineData:
					mimeType := d.InlineData.GetMimeType()
					if !strings.HasPrefix(mimeType, "image/") {
						return params, fmt.Errorf("unsupported inline data mime type: %q: %w", mimeType, errInvalidArgument)
					}
					addUserContentPart(&msg, ChatCompletionContentPartUnionParam{
						OfImageURL: &ChatCompletionContentPartImageParam{
							ImageURL: ChatCompletionContentPartImageImageURLParam{
								URL: toDataURL(d.InlineData.GetData(), mimeType),
							},
						},
					})
				case *content_go_proto.Part_FunctionResponse:
					tm, err := toToolMessage(d.FunctionResponse, extra)
					if err != nil {
						return params, err
					}
					toolMsgs = append(toolMsgs, tm)
				default:
					return params, fmt.Errorf("unsupported content part type for user message: %w", errInvalidArgument)
				}
			}
		case "model":
			for _, part := range content.GetParts() {
				extra, err := loadExtraFields(part, func() *extra_fields_go_proto.ExtraFields_Part {
					return &extra_fields_go_proto.ExtraFields_Part{}
				})
				if err != nil {
					return params, fmt.Errorf("load extra Part fields: %w: %w", err, errInternal)
				}
				switch d := part.GetData().(type) {
				case *content_go_proto.Part_Text:
					if part.GetThought() {
						reasoningBuf.WriteString(d.Text)
					} else {
						addAssistantContentPart(&msg, ChatCompletionAssistantMessageParamContentArrayOfContentPartUnion{
							OfText: &ChatCompletionContentPartTextParam{
								Text: d.Text,
							},
						})
					}
				case *content_go_proto.Part_FunctionCall:
					fc := d.FunctionCall
					name := fc.GetName()
					if name == "" {
						log.Warning("Function call has an empty name; substituting a placeholder name")
						name = "[MISSING_NAME]"
					}
					toolCall := &ChatCompletionMessageFunctionToolCallParam{
						ID: fc.GetId(),
						Function: ChatCompletionMessageFunctionToolCallFunctionParam{
							Name: name,
						},
					}
					if fc.GetArgs() != nil {
						argsJSON, err := structArgsToJSON(fc.GetArgs())
						if err != nil {
							return params, err
						}
						toolCall.Function.Arguments = argsJSON
					}
					if msg.OfAssistant == nil {
						msg.OfAssistant = &ChatCompletionAssistantMessageParam{}
					}
					msg.OfAssistant.ToolCalls = append(msg.OfAssistant.ToolCalls, ChatCompletionMessageToolCallUnionParam{
						OfFunction: toolCall,
					})
				case *content_go_proto.Part_FunctionResponse:
					tm, err := toToolMessage(d.FunctionResponse, extra)
					if err != nil {
						return params, err
					}
					toolMsgs = append(toolMsgs, tm)
				default:
					return params, fmt.Errorf("unsupported content part type for assistant message: %v: %w", part, errInvalidArgument)
				}
			}
		default:
			return params, fmt.Errorf("unsupported role: %q: %w", content.GetRole(), errInvalidArgument)
		}

		if content.GetRole() == "model" && includeReasoning && reasoningBuf.Len() > 0 {
			if msg.OfAssistant == nil {
				msg.OfAssistant = &ChatCompletionAssistantMessageParam{}
			}
			msg.OfAssistant.SetExtraFields(map[string]any{
				"reasoning_content": reasoningBuf.String(),
			})
		}

		if len(toolMsgs) == 0 {
			params.Messages = append(params.Messages, msg)
		} else {
			hasMsg := msg.OfUser != nil || msg.OfAssistant != nil
			if content.GetRole() == "user" {
				params.Messages = append(params.Messages, toolMsgs...)
				if hasMsg {
					params.Messages = append(params.Messages, msg)
				}
			} else {
				if hasMsg {
					params.Messages = append(params.Messages, msg)
				}
				params.Messages = append(params.Messages, toolMsgs...)
			}
		}
	}

	if len(req.GetTools()) > 0 {
		var tools []ChatCompletionToolUnionParam
		for _, tool := range req.GetTools() {
			for _, fd := range tool.GetFunctionDeclarations() {
				if fd.GetName() == "" {
					return params, fmt.Errorf("%w: %w", errInvalidArgument, &UserVisibleError{
						Message:        "function name is required",
						HTTPStatusCode: 400,
					})
				}
				fnDef := FunctionDefinitionParam{
					Name: fd.GetName(),
				}
				if fd.GetDescription() != "" {
					fnDef.Description = OptString(fd.GetDescription())
				}
				if fd.GetParameters() != nil {
					schemaMap, err := oaiSchemaMap(fd.GetParameters())
					if err != nil {
						return params, err
					}
					fnDef.Parameters = schemaMap
				} else if fd.GetParametersJsonSchema() != nil {
					if m, ok := fd.GetParametersJsonSchema().AsInterface().(map[string]any); ok {
						convertSchemaNumericLimits(m)
						fnDef.Parameters = m
					}
				}
				tools = append(tools, ChatCompletionToolUnionParam{
					OfFunction: &ChatCompletionFunctionToolParam{
						Function: fnDef,
					},
				})
			}
		}
		params.Tools = tools
	}

	if tc := req.GetToolConfig(); tc != nil {
		fcc := tc.GetFunctionCallingConfig()
		switch fcc.GetMode() {
		case tool_go_proto.FunctionCallingConfig_AUTO:
			params.ToolChoice = ChatCompletionToolChoiceOptionUnionParam{
				OfAuto: OptString("auto"),
			}
		case tool_go_proto.FunctionCallingConfig_NONE:
			params.ToolChoice = ChatCompletionToolChoiceOptionUnionParam{
				OfAuto: OptString("none"),
			}
		case tool_go_proto.FunctionCallingConfig_ANY:
			if slices.Contains(modelsWithoutRequiredToolChoice, model) {
				params.ToolChoice = ChatCompletionToolChoiceOptionUnionParam{
					OfAuto: OptString("auto"),
				}
			} else {
				allowed := fcc.GetAllowedFunctionNames()
				if len(allowed) == 0 {
					params.ToolChoice = ChatCompletionToolChoiceOptionUnionParam{
						OfAuto: OptString("required"),
					}
				} else if len(allowed) == 1 {
					params.ToolChoice = ChatCompletionToolChoiceOptionUnionParam{
						OfFunctionToolChoice: &ChatCompletionNamedToolChoiceParam{
							Type: "function",
							Function: ChatCompletionNamedToolChoiceFunctionParam{
								Name: allowed[0],
							},
						},
					}
				}
			}
		}
	}

	return params, nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.addUserContentPart @0x142c72800 pclntab_size=704 conf=high
func addUserContentPart(msg *ChatCompletionMessageParamUnion, part ChatCompletionContentPartUnionParam) {
	if msg.OfUser == nil {
		msg.OfUser = &ChatCompletionUserMessageParam{}
	}
	if msg.OfUser.Content.OfString.Valid() {
		msg.OfUser.Content.OfArrayOfContentPart = []ChatCompletionContentPartUnionParam{
			{
				OfText: &ChatCompletionContentPartTextParam{
					Text: msg.OfUser.Content.OfString.Value(),
				},
			},
		}
		msg.OfUser.Content.OfString = ParamOpt[string]{}
	}
	if len(msg.OfUser.Content.OfArrayOfContentPart) == 0 && part.OfText != nil {
		msg.OfUser.Content.OfString = OptString(part.OfText.Text)
		return
	}
	msg.OfUser.Content.OfArrayOfContentPart = append(msg.OfUser.Content.OfArrayOfContentPart, part)
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.addAssistantContentPart @0x142c72ac0 pclntab_size=800 conf=high
func addAssistantContentPart(msg *ChatCompletionMessageParamUnion, part ChatCompletionAssistantMessageParamContentArrayOfContentPartUnion) {
	if msg.OfAssistant == nil {
		msg.OfAssistant = &ChatCompletionAssistantMessageParam{}
	}
	if msg.OfAssistant.Content.OfString.Valid() {
		msg.OfAssistant.Content.OfArrayOfContentPart = []ChatCompletionAssistantMessageParamContentArrayOfContentPartUnion{
			{
				OfText: &ChatCompletionContentPartTextParam{
					Text: msg.OfAssistant.Content.OfString.Value(),
				},
			},
		}
		msg.OfAssistant.Content.OfString = ParamOpt[string]{}
	}
	if len(msg.OfAssistant.Content.OfArrayOfContentPart) == 0 && part.OfText != nil {
		msg.OfAssistant.Content.OfString = OptString(part.OfText.Text)
		return
	}
	msg.OfAssistant.Content.OfArrayOfContentPart = append(msg.OfAssistant.Content.OfArrayOfContentPart, part)
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.toToolMessage @0x142c72de0 pclntab_size=640 conf=high
func toToolMessage(fr *tool_go_proto.FunctionResponse, extra *extra_fields_go_proto.ExtraFields_Part) (ChatCompletionMessageParamUnion, error) {
	content := extra.GetChatCompletions().GetPlaintextToolResponse()
	if content == "" {
		var err error
		content, err = structArgsToJSON(fr.GetResponse())
		if err != nil {
			return ChatCompletionMessageParamUnion{}, fmt.Errorf("failed to convert function response to JSON: %w", err)
		}
	}
	return ChatCompletionMessageParamUnion{
		OfTool: &ChatCompletionToolMessageParam{
			ToolCallID: fr.GetId(),
			Content: ChatCompletionToolMessageParamContentUnion{
				OfString: OptString(content),
			},
		},
	}, nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.structArgsToJSON @0x142c73060 pclntab_size=288 conf=high
func structArgsToJSON(s *structpb.Struct) (string, error) {
	b, err := json.Marshal(s.AsMap())
	if err != nil {
		return "", fmt.Errorf("failed to marshal function call arguments: %w: %w", err, errInternal)
	}
	return string(b), nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.toChatCompletionsContentPartUnionArray @0x142c73180 pclntab_size=608 conf=high
func toChatCompletionsContentPartUnionArray(content *content_go_proto.Content) ([]ChatCompletionContentPartUnionParam, error) {
	parts := content.GetParts()
	out := make([]ChatCompletionContentPartUnionParam, 0, len(parts))
	for _, p := range parts {
		cp, err := toChatCompletionsContentPartUnion(p)
		if err != nil {
			return nil, fmt.Errorf("failed to convert content part: %w", err)
		}
		out = append(out, cp)
	}
	return out, nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.toChatCompletionsContentPartUnion @0x142c733e0 pclntab_size=608 conf=high
func toChatCompletionsContentPartUnion(part *content_go_proto.Part) (ChatCompletionContentPartUnionParam, error) {
	switch d := part.GetData().(type) {
	case *content_go_proto.Part_Text:
		return ChatCompletionContentPartUnionParam{
			OfText: &ChatCompletionContentPartTextParam{
				Text: d.Text,
			},
		}, nil
	case *content_go_proto.Part_FileData:
		return ChatCompletionContentPartUnionParam{
			OfImageURL: &ChatCompletionContentPartImageParam{
				ImageURL: ChatCompletionContentPartImageImageURLParam{
					URL: d.FileData.GetFileUri(),
				},
			},
		}, nil
	default:
		return ChatCompletionContentPartUnionParam{}, fmt.Errorf("unsupported content part type: %v: %w", part, errInvalidArgument)
	}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.ToOpenAIChatCompletionChunk @0x142c73640 pclntab_size=352 conf=high
func ToOpenAIChatCompletionChunk(data string) (*ChatCompletion, error) {
	var cc ChatCompletion
	if err := json.Unmarshal([]byte(data), &cc); err != nil {
		return nil, fmt.Errorf("unmarshalling response: %w: %w", err, errInternal)
	}
	return &cc, nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.ChatCompletionToGenerateContentResponse @0x142c737a0 pclntab_size=2944 conf=high
func ChatCompletionToGenerateContentResponse(cc *ChatCompletion) (*prediction_service_go_proto.GenerateContentResponse, error) {
	resp := &prediction_service_go_proto.GenerateContentResponse{
		ResponseId:   cc.ID,
		ModelVersion: cc.Model,
	}
	if cc.Created > 0 {
		resp.CreateTime = timestamppb.New(time.Unix(cc.Created, 0))
	}

	for _, choice := range cc.Choices {
		content := &content_go_proto.Content{}
		if choice.Message.Role != "" {
			if choice.Message.Role == "user" {
				content.Role = "user"
			} else {
				content.Role = "model"
			}
		}

		var finishReason content_go_proto.Candidate_FinishReason
		switch choice.FinishReason {
		case "stop", "tool_calls":
			finishReason = content_go_proto.Candidate_STOP
		case "length":
			finishReason = content_go_proto.Candidate_MAX_TOKENS
		case "content_filter":
			finishReason = content_go_proto.Candidate_SAFETY
		default:
			finishReason = content_go_proto.Candidate_FINISH_REASON_UNSPECIFIED
		}

		cand := &content_go_proto.Candidate{
			Content:      content,
			FinishReason: finishReason,
		}

		if choice.Message.Content != "" {
			content.Parts = append(content.Parts, &content_go_proto.Part{
				Data: &content_go_proto.Part_Text{
					Text: choice.Message.Content,
				},
			})
		}

		if rc, ok := choice.Message.JSON.ExtraFields["reasoning_content"]; ok && rc.Valid() && rc.Raw() != "" && rc.Raw() != "null" {
			content.Parts = append(content.Parts, &content_go_proto.Part{
				Thought: true,
				Data: &content_go_proto.Part_Text{
					Text: unescapeJSONString(rc.Raw()),
				},
			})
		}

		for _, tc := range choice.Message.ToolCalls {
			if tc.Type != "function" {
				continue
			}
			fn := tc.AsFunction()
			var args *structpb.Struct
			if fn.Function.Arguments != "" {
				var err error
				args, err = jsonToStruct(fn.Function.Arguments)
				if err != nil {
					return nil, fmt.Errorf("failed to convert arguments from json to struct: %w", err)
				}
			}
			content.Parts = append(content.Parts, &content_go_proto.Part{
				Data: &content_go_proto.Part_FunctionCall{
					FunctionCall: &tool_go_proto.FunctionCall{
						Id:   fn.ID,
						Name: fn.Function.Name,
						Args: args,
					},
				},
			})
		}

		resp.Candidates = append(resp.Candidates, cand)
	}

	resp.UsageMetadata = oaiCompletionUsageToTokenUsage(cc.Usage)
	return resp, nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.oaiCompletionUsageToTokenUsage @0x142c74320 pclntab_size=224 conf=high
func oaiCompletionUsageToTokenUsage(u CompletionUsage) *prediction_service_go_proto.GenerateContentResponse_UsageMetadata {
	if u.PromptTokens <= 0 && u.CompletionTokens <= 0 && u.TotalTokens <= 0 {
		return nil
	}
	candidates := int32(u.CompletionTokens)
	if int32(u.TotalTokens) == int32(u.PromptTokens)+int32(u.CompletionTokens) {
		candidates = max(int32(u.CompletionTokens)-int32(u.CompletionTokensDetails.ReasoningTokens), 0)
	}
	return &prediction_service_go_proto.GenerateContentResponse_UsageMetadata{
		PromptTokenCount:        int32(u.PromptTokens),
		CandidatesTokenCount:    candidates,
		TotalTokenCount:         int32(u.TotalTokens),
		ThoughtsTokenCount:      int32(u.CompletionTokensDetails.ReasoningTokens),
		CachedContentTokenCount: int32(u.PromptTokensDetails.CachedTokens),
	}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.jsonToStruct @0x142c74400 pclntab_size=576 conf=high
func jsonToStruct(s string) (*structpb.Struct, error) {
	var m map[string]any
	if err := json.Unmarshal([]byte(s), &m); err != nil {
		return nil, fmt.Errorf("failed to unmarshal json arguments: %w: %w", err, errInternal)
	}
	st, err := structpb.NewStruct(m)
	if err != nil {
		return nil, fmt.Errorf("build struct from json arguments: %w: %w", err, errInternal)
	}
	return st, nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.ProcessSSEEvents @0x142c74640 pclntab_size=672 conf=high
func ProcessSSEEvents(data string, acc Accumulator) (*prediction_service_go_proto.GenerateContentResponse, Accumulator, error) {
	var chunk ChatCompletionChunk
	if err := json.Unmarshal([]byte(data), &chunk); err != nil {
		return nil, nil, fmt.Errorf("unmarshal SSE event: %w: %w", err, errInternal)
	}

	var merged *prediction_service_go_proto.GenerateContentResponse
	for {
		var (
			resp   *prediction_service_go_proto.GenerateContentResponse
			replay bool
			err    error
		)
		if acc != nil {
			resp, replay, err = acc.Accept(chunk)
			if err != nil {
				return nil, nil, err
			}
			if resp != nil {
				acc = nil
			}
		} else {
			resp, acc, err = ToGenerateContentResponse(chunk)
			if err != nil {
				return nil, nil, err
			}
		}
		if resp != nil {
			merged = mergeChunkResponses(merged, resp)
		}
		if !replay {
			return merged, acc, nil
		}
	}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.mergeChunkResponses @0x142c748e0 pclntab_size=864 conf=high
func mergeChunkResponses(dst, src *prediction_service_go_proto.GenerateContentResponse) *prediction_service_go_proto.GenerateContentResponse {
	if dst == nil {
		return src
	}
	if src == nil {
		return dst
	}
	for i, sc := range src.Candidates {
		if i >= len(dst.Candidates) {
			dst.Candidates = append(dst.Candidates, sc)
			continue
		}
		dc := dst.Candidates[i]
		if sc.Content != nil {
			if dc.Content == nil {
				dc.Content = sc.Content
			} else {
				dc.Content.Parts = append(dc.Content.Parts, sc.Content.Parts...)
			}
		}
		if dc.FinishReason == content_go_proto.Candidate_FINISH_REASON_UNSPECIFIED && sc.FinishReason != content_go_proto.Candidate_FINISH_REASON_UNSPECIFIED {
			dc.FinishReason = sc.FinishReason
		}
	}
	if src.UsageMetadata != nil {
		dst.UsageMetadata = src.UsageMetadata
	}
	return dst
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.unescapeJSONString @0x142c74c40 pclntab_size=448 conf=high
func unescapeJSONString(raw string) string {
	var s string
	if err := json.Unmarshal([]byte(raw), &s); err == nil {
		return s
	} else {
		log.Warningf("Failed to unmarshal reasoning content: %v", err)
	}
	return strings.TrimSuffix(strings.TrimPrefix(raw, "\""), "\"")
}

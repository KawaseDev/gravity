package ccpa

import (
	"encoding/json"
	"errors"
	"fmt"
	"strings"
	"unicode/utf8"

	"google.golang.org/protobuf/types/known/structpb"

	contentpb "lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	predictionpb "lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	toolpb "lsrestored/gen/google/cloud/aiplatform/master/tool_go_proto"
	creditspb "lsrestored/gen/google/internal_/cloud/code/v1internal/credits_go_proto"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	icontentpb "lsrestored/gen/learning/genai/api/interactions/proto/content_go_proto"
	chatpb "lsrestored/gen/third_party/jetski/chat_pb/chat_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/modelapiinterface"
	"lsrestored/models/model_config"
)

const (
	// skipThoughtSignatureValidator is injected on the first tool call part of a
	// Gemini thinking model turn when no thought signature was attached.
	// Verified at .rdata 0x14419ae03 (len 32).
	skipThoughtSignatureValidator = "skip_thought_signature_validator"

	// maxGeminiTools is the maximum number of function declarations permitted
	// for Gemini targets (0x320 = 800, verified in BuildRequest @0x1425667e0).
	maxGeminiTools = 800
)

// BuildRequestParams carries the inputs to BuildRequest.
// Layout verified from codeassistclient.(*CodeAssistClient).GenerateStream
// (@0x142d75e00) and BuildRequest (@0x142565880), struct size 144 bytes.
type BuildRequestParams struct {
	ModelInfo        *commonpb.ModelInfo
	SystemPrompt     string
	Messages         []*chatpb.ChatMessagePrompt
	CompletionConfig *commonpb.CompletionConfiguration
	Tools            []*chatpb.ChatToolDefinition
	ToolChoice       *chatpb.ChatToolChoice
	ConversationID   string
	RequestType      string
	EnableAICredits  bool
	CustomMetadata   map[string]string
	UseOpenAPISchema bool
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.resolveAPIProvider @0x1425657c0 pclntab_size=192 conf=high
func resolveAPIProvider(modelInfo *commonpb.ModelInfo) commonpb.APIProvider {
	provider := modelInfo.GetApiProvider()
	switch provider {
	case commonpb.APIProvider_API_PROVIDER_UNSPECIFIED,
		commonpb.APIProvider_API_PROVIDER_INTERNAL,
		commonpb.APIProvider_API_PROVIDER_GOOGLE_VERTEX,
		commonpb.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		commonpb.APIProvider_API_PROVIDER_GOOGLE_EVERGREEN:
		if inferred := model_config.InferAPIProviderFromModelName(modelInfo.GetChatModelName()); inferred != commonpb.APIProvider_API_PROVIDER_UNSPECIFIED {
			return inferred
		}
		if inferred := model_config.InferAPIProviderFromModelName(modelInfo.GetModelName()); inferred != commonpb.APIProvider_API_PROVIDER_UNSPECIFIED {
			return inferred
		}
	}
	return provider
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.BuildRequest @0x142565880 pclntab_size=7232 conf=high
func BuildRequest(params *BuildRequestParams) (*v1internalpb.GenerateContentRequest, error) {
	if params == nil {
		return nil, wrapInvalidArgument(errors.New("request params are nil"))
	}

	modelInfo := params.ModelInfo
	apiProvider := resolveAPIProvider(modelInfo)
	isGemini := model_config.IsGeminiTarget(modelInfo, "")

	toolCallIDToName := make(map[string]string)
	var contents []*contentpb.Content

	for i := 0; i < len(params.Messages); {
		msg := params.Messages[i]
		switch msg.GetSource() {
		case commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER,
			commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_CONTEXT:
			parts, err := processUserOrContextMessage(modelInfo, msg)
			if err != nil {
				return nil, err
			}
			if len(parts) > 0 {
				role := "user"
				if msg.GetSource() == commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_CONTEXT {
					role = "context"
				}
				contents = append(contents, &contentpb.Content{
					Role:  role,
					Parts: parts,
				})
			}
			i++

		case commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_SYSTEM:
			var parts []*contentpb.Part
			thinkingSig := msg.GetThinkingSignature()

			if strings.TrimSpace(msg.GetRawThinking()) != "" {
				parts = append(parts, &contentpb.Part{
					Data:    &contentpb.Part_Text{Text: sanitizeUTF8(msg.GetRawThinking())},
					Thought: true,
				})
			}

			if (len(thinkingSig) > 0 || modelInfo.GetModelFeatures().GetSupportsThoughtCirculation()) &&
				strings.TrimSpace(msg.GetThinking()) != "" {
				parts = append(parts, &contentpb.Part{
					Data:    &contentpb.Part_Text{Text: sanitizeUTF8(msg.GetThinking())},
					Thought: true,
				})
			}

			if strings.TrimSpace(msg.GetPrompt()) != "" {
				parts = append(parts, &contentpb.Part{
					Data: &contentpb.Part_Text{Text: sanitizeUTF8(msg.GetPrompt())},
				})
			}

			mediaParts, err := processMediaData(msg, modelInfo)
			if err != nil {
				return nil, err
			}
			parts = append(parts, mediaParts...)

			toolCallParts, err := processToolCalls(msg, toolCallIDToName)
			if err != nil {
				return nil, err
			}
			hasToolCallSig := false
			for _, p := range toolCallParts {
				if len(p.GetThoughtSignature()) > 0 {
					hasToolCallSig = true
					break
				}
			}
			parts = append(parts, toolCallParts...)

			if len(parts) > 0 {
				if modelInfo.GetModelFeatures().GetSupportsThinking() {
					if len(thinkingSig) > 0 {
						attachMasterMessageThoughtSignature(parts, thinkingSig)
					}
					if len(toolCallParts) > 0 && !hasToolCallSig && len(toolCallParts[0].GetThoughtSignature()) == 0 && isGemini {
						toolCallParts[0].ThoughtSignature = []byte(skipThoughtSignatureValidator)
					}
				}
				contents = append(contents, &contentpb.Content{
					Role:  "model",
					Parts: parts,
				})
			}
			i++

		case commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_TOOL:
			parts, nextIdx, err := processToolMessages(params.Messages, i, toolCallIDToName, modelInfo)
			if err != nil {
				return nil, err
			}
			role := "model"
			if apiProvider == commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX {
				role = "user"
			}
			contents = append(contents, &contentpb.Content{
				Role:  role,
				Parts: parts,
			})
			i = nextIdx

		default:
			return nil, wrapInvalidArgument(fmt.Errorf("unhandled chat message source %v at index %d", msg.GetSource(), i))
		}
	}

	var systemInstruction *contentpb.Content
	if params.SystemPrompt != "" {
		systemInstruction = &contentpb.Content{
			Role: "user",
			Parts: []*contentpb.Part{
				{Data: &contentpb.Part_Text{Text: sanitizeUTF8(params.SystemPrompt)}},
			},
		}
	}

	modelName := modelInfo.GetModelName()
	if chatModelName := modelInfo.GetChatModelName(); chatModelName != "" {
		modelName = chatModelName
	}

	useOpenAPISchema := params.UseOpenAPISchema ||
		apiProvider == commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX ||
		apiProvider == commonpb.APIProvider_API_PROVIDER_OPENAI_VERTEX

	decls, err := buildFunctionDeclarations(params.Tools, useOpenAPISchema)
	if err != nil {
		return nil, err
	}
	if isGemini && len(decls) > maxGeminiTools {
		return nil, wrapInvalidArgument(fmt.Errorf("number of tools exceeds %d", maxGeminiTools))
	}
	var tools []*toolpb.Tool
	if len(decls) > 0 {
		tools = []*toolpb.Tool{
			{FunctionDeclarations: decls},
		}
	}

	toolConfig, err := buildToolConfig(params.ToolChoice, isGemini)
	if err != nil {
		return nil, err
	}

	genConfig := &contentpb.GenerationConfig{}
	if maxTokens := params.CompletionConfig.GetMaxTokens(); maxTokens != 0 {
		v := int32(maxTokens)
		genConfig.MaxOutputTokens = &v
	}

	includeThoughts := modelInfo.GetModelFeatures().GetSupportsThinking()
	thinkingLevel := modelInfo.GetThinkingLevel()
	if includeThoughts && params.CompletionConfig.GetThinkingLevel() != 0 {
		thinkingLevel = params.CompletionConfig.GetThinkingLevel()
	}
	if thinkingLevel != 0 {
		lvl := contentpb.GenerationConfig_ThinkingConfig_ThinkingLevel(thinkingLevel)
		genConfig.ThinkingConfig = &contentpb.GenerationConfig_ThinkingConfig{
			IncludeThoughts: &includeThoughts,
			ThinkingLevel:   &lvl,
		}
	} else {
		budget := modelInfo.GetThinkingBudget()
		if !includeThoughts {
			budget = modelInfo.GetMinThinkingBudget()
		}
		genConfig.ThinkingConfig = &contentpb.GenerationConfig_ThinkingConfig{
			IncludeThoughts: &includeThoughts,
			ThinkingBudget:  &budget,
		}
	}

	var safetySettings []*contentpb.SafetySetting
	if params.CompletionConfig.GetDisableSafetyFiltering() {
		safetySettings = []*contentpb.SafetySetting{
			{
				Category:  contentpb.HarmCategory_HARM_CATEGORY_DANGEROUS_CONTENT,
				Threshold: contentpb.SafetySetting_BLOCK_NONE,
			},
		}
	}

	var labels map[string]string
	if len(params.CustomMetadata) > 0 {
		labels = make(map[string]string, len(params.CustomMetadata)+1)
		for k, v := range params.CustomMetadata {
			labels[k] = v
		}
		if _, ok := labels["request_id"]; !ok {
			if aicodeReqID := labels["X-Aicode-Request-Id"]; aicodeReqID != "" {
				labels["request_id"] = aicodeReqID
			}
		}
	}

	sessionID := HashSessionID(params.ConversationID)

	req := &v1internalpb.GenerateContentRequest{
		Model:       modelName,
		RequestType: params.RequestType,
		Request: &predictionpb.GenerateContentRequest{
			Contents:          contents,
			SystemInstruction: systemInstruction,
			Tools:             tools,
			ToolConfig:        toolConfig,
			Labels:            labels,
			SafetySettings:    safetySettings,
			GenerationConfig:  genConfig,
			SessionId:         sessionID,
		},
	}
	if params.EnableAICredits {
		req.EnabledCreditTypes = []creditspb.Credits_CreditType{
			creditspb.Credits_GOOGLE_ONE_AI,
		}
	}
	return req, nil
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.BuildImageGenerationRequest @0x1425674c0 pclntab_size=1984 conf=high
func BuildImageGenerationRequest(req *modelapiinterface.ImageGenerationRequest, timestampMs int64) (*v1internalpb.GenerateContentRequest, error) {
	if req == nil {
		return nil, wrapInvalidArgument(errors.New("image generation request is nil"))
	}

	var parts []*contentpb.Part
	if req.Prompt != "" {
		parts = append(parts, &contentpb.Part{
			Data: &contentpb.Part_Text{Text: req.Prompt},
		})
	}
	for _, m := range req.InputMedia {
		parts = append(parts, &contentpb.Part{
			Data: &contentpb.Part_InlineData{
				InlineData: &contentpb.Blob{
					MimeType: m.GetMimeType(),
					Data:     m.GetInlineData(),
				},
			},
		})
	}
	if len(parts) == 0 {
		return nil, wrapInvalidArgument(errors.New("image generation request has neither a prompt nor input media"))
	}

	reqID := ComputeRequestID("image_gen", "", timestampMs, req.TrajectoryID, req.StepIndex)
	candidateCount := int32(1)
	aspectRatio := req.AspectRatio
	if aspectRatio == "" {
		aspectRatio = "1:1"
	}

	return &v1internalpb.GenerateContentRequest{
		RequestId:   reqID,
		RequestType: "image_gen",
		Request: &predictionpb.GenerateContentRequest{
			Contents: []*contentpb.Content{
				{
					Role:  "user",
					Parts: parts,
				},
			},
			GenerationConfig: &contentpb.GenerationConfig{
				CandidateCount: &candidateCount,
				ImageConfig: &contentpb.ImageConfig{
					AspectRatio: &aspectRatio,
				},
			},
		},
	}, nil
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.processMediaData @0x142567c80 pclntab_size=1920 conf=high
func processMediaData(msg *chatpb.ChatMessagePrompt, modelInfo *commonpb.ModelInfo) ([]*contentpb.Part, error) {
	mediaList := msg.GetMedia()
	if len(mediaList) == 0 {
		return nil, nil
	}

	var parts []*contentpb.Part
	for idx, m := range mediaList {
		if m == nil {
			return nil, wrapInvalidArgument(fmt.Errorf("nil media at index %d of %s message", idx, msg.GetSource()))
		}
		if !model_config.IsSupportedMimeType(modelInfo, m.GetMimeType()) {
			return nil, wrapInvalidArgument(fmt.Errorf("unsupported mime type %s", m.GetMimeType()))
		}

		var part *contentpb.Part
		if inline := m.GetInlineData(); len(inline) > 0 {
			part = &contentpb.Part{
				Data: &contentpb.Part_InlineData{
					InlineData: &contentpb.Blob{
						MimeType: m.GetMimeType(),
						Data:     inline,
					},
				},
			}
		} else if uri := m.GetUri(); uri != "" {
			part = &contentpb.Part{
				Data: &contentpb.Part_FileData{
					FileData: &contentpb.FileData{
						MimeType: m.GetMimeType(),
						FileUri:  uri,
					},
				},
			}
		} else {
			continue
		}

		var res *contentpb.Part_MediaResolution
		switch m.GetMediaResolution() {
		case commonpb.MediaResolution_MEDIA_RESOLUTION_LOW:
			res = &contentpb.Part_MediaResolution{
				Value: &contentpb.Part_MediaResolution_Level_{Level: contentpb.Part_MediaResolution_MEDIA_RESOLUTION_LOW},
			}
		case commonpb.MediaResolution_MEDIA_RESOLUTION_MEDIUM:
			res = &contentpb.Part_MediaResolution{
				Value: &contentpb.Part_MediaResolution_Level_{Level: contentpb.Part_MediaResolution_MEDIA_RESOLUTION_MEDIUM},
			}
		case commonpb.MediaResolution_MEDIA_RESOLUTION_HIGH:
			res = &contentpb.Part_MediaResolution{
				Value: &contentpb.Part_MediaResolution_Level_{Level: contentpb.Part_MediaResolution_MEDIA_RESOLUTION_HIGH},
			}
		case commonpb.MediaResolution_MEDIA_RESOLUTION_ULTRA_HIGH:
			res = &contentpb.Part_MediaResolution{
				Value: &contentpb.Part_MediaResolution_Level_{Level: contentpb.Part_MediaResolution_MEDIA_RESOLUTION_ULTRA_HIGH},
			}
		}
		if res != nil {
			part.MediaResolution = res
		}
		parts = append(parts, part)
	}
	return parts, nil
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.processUserOrContextMessage @0x142568400 pclntab_size=576 conf=high
func processUserOrContextMessage(modelInfo *commonpb.ModelInfo, msg *chatpb.ChatMessagePrompt) ([]*contentpb.Part, error) {
	var parts []*contentpb.Part
	if prompt := msg.GetPrompt(); prompt != "" {
		parts = append(parts, &contentpb.Part{
			Data: &contentpb.Part_Text{Text: sanitizeUTF8(prompt)},
		})
	}
	mediaParts, err := processMediaData(msg, modelInfo)
	if err != nil {
		return nil, err
	}
	parts = append(parts, mediaParts...)
	return parts, nil
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.processToolCalls @0x142568640 pclntab_size=1312 conf=high
func processToolCalls(msg *chatpb.ChatMessagePrompt, toolCallIDToName map[string]string) ([]*contentpb.Part, error) {
	toolCalls := msg.GetToolCalls()
	if len(toolCalls) == 0 {
		return nil, nil
	}

	parts := make([]*contentpb.Part, 0, len(toolCalls))
	for _, tc := range toolCalls {
		argsStr := tc.GetArgumentsJson()
		if argsStr == "" {
			argsStr = "{}"
		}
		var args map[string]any
		if err := json.Unmarshal([]byte(argsStr), &args); err != nil {
			return nil, wrapInvalidArgument(fmt.Errorf("failed to unmarshal tool call arguments: %w", err))
		}

		toolCallIDToName[tc.GetId()] = tc.GetName()

		part, err := newPartFromFunctionCall(tc.GetName(), args)
		if err != nil {
			return nil, err
		}
		part.GetFunctionCall().Id = tc.GetId()
		if sig := tc.GetThinkingSignature(); len(sig) > 0 {
			part.ThoughtSignature = sig
		}
		parts = append(parts, part)
	}
	return parts, nil
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.attachMasterMessageThoughtSignature @0x142568b60 pclntab_size=448 conf=high
func attachMasterMessageThoughtSignature(parts []*contentpb.Part, sig []byte) {
	for _, p := range parts {
		if p == nil || p.GetThought() || p.GetFunctionCall() != nil {
			continue
		}
		if len(p.GetThoughtSignature()) == 0 {
			p.ThoughtSignature = sig
		}
		return
	}
	for _, p := range parts {
		if p == nil || p.GetFunctionCall() == nil {
			continue
		}
		if len(p.GetThoughtSignature()) == 0 {
			p.ThoughtSignature = sig
		}
		return
	}
	if len(parts) > 0 && parts[0] != nil && len(parts[0].GetThoughtSignature()) == 0 {
		parts[0].ThoughtSignature = sig
	}
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.processToolMessages @0x142568d20 pclntab_size=992 conf=high
func processToolMessages(messages []*chatpb.ChatMessagePrompt, startIdx int, toolCallIDToName map[string]string, modelInfo *commonpb.ModelInfo) ([]*contentpb.Part, int, error) {
	var parts []*contentpb.Part
	idx := startIdx
	for idx < len(messages) && messages[idx].GetSource() == commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_TOOL {
		msg := messages[idx]
		toolName, ok := toolCallIDToName[msg.GetToolCallId()]
		if !ok {
			return nil, idx, wrapInvalidArgument(fmt.Errorf("tool call id %s not found in map", msg.GetToolCallId()))
		}

		var (
			part *contentpb.Part
			err  error
		)
		if msg.GetPromptStruct() != nil {
			part, err = buildStructuredFunctionResponsePart(msg, toolName, modelInfo)
		} else {
			part, err = buildStringFunctionResponsePart(msg, toolName, modelInfo)
		}
		if err != nil {
			return nil, idx, err
		}
		parts = append(parts, part)
		idx++
	}
	return parts, idx, nil
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.appendReferenceOnlyMediaToStruct @0x142569100 pclntab_size=1120 conf=high
func appendReferenceOnlyMediaToStruct(m map[string]any, msg *chatpb.ChatMessagePrompt, modelInfo *commonpb.ModelInfo) {
	refText := appendReferenceOnlyText("", msg.GetMedia())
	if refText == "" {
		return
	}

	key := modelInfo.GetToolResponseKey()
	if key == "" {
		if msg.GetToolResultIsError() {
			key = "error"
		} else {
			key = "output"
		}
	}

	switch existing := m[key].(type) {
	case map[string]any:
		if _, hasCitable := existing["$citable"]; hasCitable && len(existing) == 2 {
			if valStr, ok := existing["value"].(string); ok {
				if valStr == "" {
					existing["value"] = refText
				} else {
					existing["value"] = valStr + "\n\n" + refText
				}
				return
			}
		}
		m["reference_only_media"] = refText
	case string:
		if existing == "" {
			m[key] = refText
		} else {
			m[key] = existing + "\n\n" + refText
		}
	default:
		if len(m) == 0 {
			m[key] = refText
		} else {
			m["reference_only_media"] = refText
		}
	}
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.mediaToFunctionResponseParts @0x142569560 pclntab_size=1824 conf=high
func mediaToFunctionResponseParts(msg *chatpb.ChatMessagePrompt, modelInfo *commonpb.ModelInfo) ([]*toolpb.FunctionResponsePart, error) {
	mediaList := msg.GetMedia()
	if len(mediaList) == 0 {
		return nil, nil
	}

	var parts []*toolpb.FunctionResponsePart
	for idx, m := range mediaList {
		if m == nil {
			return nil, wrapInvalidArgument(fmt.Errorf("nil media at index %d of %s message", idx, msg.GetSource()))
		}
		if !model_config.IsSupportedMimeType(modelInfo, m.GetMimeType()) {
			return nil, wrapInvalidArgument(fmt.Errorf("unsupported mime type %s", m.GetMimeType()))
		}

		if inline := m.GetInlineData(); len(inline) > 0 {
			parts = append(parts, &toolpb.FunctionResponsePart{
				Data: &toolpb.FunctionResponsePart_InlineData{
					InlineData: &toolpb.FunctionResponseBlob{
						MimeType: m.GetMimeType(),
						Data:     inline,
					},
				},
			})
		} else if uri := m.GetUri(); uri != "" {
			parts = append(parts, &toolpb.FunctionResponsePart{
				Data: &toolpb.FunctionResponsePart_FileData{
					FileData: &toolpb.FunctionResponseFileData{
						MimeType: m.GetMimeType(),
						FileUri:  uri,
					},
				},
			})
		}
	}
	return parts, nil
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.buildStringFunctionResponsePart @0x142569c80 pclntab_size=864 conf=high
func buildStringFunctionResponsePart(msg *chatpb.ChatMessagePrompt, toolName string, modelInfo *commonpb.ModelInfo) (*contentpb.Part, error) {
	key := modelInfo.GetToolResponseKey()
	if key == "" {
		if msg.GetToolResultIsError() {
			key = "error"
		} else {
			key = "output"
		}
	}

	text := appendReferenceOnlyText(msg.GetPrompt(), msg.GetMedia())
	frParts, err := mediaToFunctionResponseParts(msg, modelInfo)
	if err != nil {
		return nil, err
	}

	part, err := newPartFromFunctionResponse(toolName, map[string]any{key: text})
	if err != nil {
		return nil, err
	}
	fr := part.GetFunctionResponse()
	fr.Id = msg.GetToolCallId()
	if len(frParts) > 0 {
		fr.Parts = frParts
	}
	return part, nil
}

// masterStructConverter converts interactions content_go_proto.Struct values
// into plain Go maps for FunctionResponse.Response while extracting embedded
// media Content nodes into FunctionResponsePart attachments (RTTI size=32).
type masterStructConverter struct {
	modelInfo *commonpb.ModelInfo
	parts     []*toolpb.FunctionResponsePart
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.(*masterStructConverter).fromStruct @0x142569fe0 pclntab_size=384 conf=high
func (c *masterStructConverter) fromStruct(s *icontentpb.Struct) (map[string]any, error) {
	fields := s.GetFields()
	out := make(map[string]any, len(fields))
	for _, f := range fields {
		v, err := c.fromValue(f.GetValue())
		if err != nil {
			return nil, err
		}
		out[f.GetName()] = v
	}
	return out, nil
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.(*masterStructConverter).fromValue @0x14256a160 pclntab_size=1824 conf=high
func (c *masterStructConverter) fromValue(v *icontentpb.Value) (any, error) {
	switch k := v.GetKind().(type) {
	case *icontentpb.Value_NullValue:
		return nil, nil
	case *icontentpb.Value_NumberValue:
		return k.NumberValue, nil
	case *icontentpb.Value_StringValue:
		return k.StringValue, nil
	case *icontentpb.Value_BoolValue:
		return k.BoolValue, nil
	case *icontentpb.Value_StructValue:
		return c.fromStruct(k.StructValue)
	case *icontentpb.Value_ListValue:
		vals := k.ListValue.GetValues()
		list := make([]any, 0, len(vals))
		for _, elem := range vals {
			converted, err := c.fromValue(elem)
			if err != nil {
				return nil, err
			}
			list = append(list, converted)
		}
		return list, nil
	case *icontentpb.Value_ContentValue:
		return c.fromContent(k.ContentValue)
	default:
		return nil, wrapInvalidArgument(fmt.Errorf("unhandled Value.kind: %v", v.GetKind()))
	}
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.(*masterStructConverter).fromContent @0x14256a880 pclntab_size=1856 conf=high
func (c *masterStructConverter) fromContent(content *icontentpb.Content) (any, error) {
	if textContent := content.GetText(); textContent != nil {
		return textContent.GetText(), nil
	}

	details, err := extractInteractionsMedia(content)
	if err != nil {
		return nil, wrapInvalidArgument(err)
	}
	if details.MIMEType == "" {
		return nil, wrapInvalidArgument(errors.New("unsupported or unspecified MIME type in content value"))
	}
	if !model_config.IsSupportedMimeType(c.modelInfo, details.MIMEType) {
		return nil, wrapInvalidArgument(fmt.Errorf("unsupported mime type %q", details.MIMEType))
	}
	if details.URI == "" && len(details.Data) == 0 {
		return nil, wrapInvalidArgument(errors.New("media content value has neither URI nor inline data"))
	}

	displayName := details.DisplayName
	if displayName == "" {
		displayName = deterministicMediaDisplayName(len(c.parts), details.MIMEType, details.URI, details.Data)
	}

	var frPart *toolpb.FunctionResponsePart
	if details.URI != "" {
		frPart = &toolpb.FunctionResponsePart{
			Data: &toolpb.FunctionResponsePart_FileData{
				FileData: &toolpb.FunctionResponseFileData{
					MimeType:    details.MIMEType,
					FileUri:     details.URI,
					DisplayName: displayName,
				},
			},
		}
	} else {
		frPart = &toolpb.FunctionResponsePart{
			Data: &toolpb.FunctionResponsePart_InlineData{
				InlineData: &toolpb.FunctionResponseBlob{
					MimeType:    details.MIMEType,
					Data:        details.Data,
					DisplayName: displayName,
				},
			},
		}
	}

	c.parts = append(c.parts, frPart)
	return map[string]any{"$ref": displayName}, nil
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.buildStructuredFunctionResponsePart @0x14256afc0 pclntab_size=704 conf=high
func buildStructuredFunctionResponsePart(msg *chatpb.ChatMessagePrompt, toolName string, modelInfo *commonpb.ModelInfo) (*contentpb.Part, error) {
	conv := masterStructConverter{modelInfo: modelInfo}
	m, err := conv.fromStruct(msg.GetPromptStruct())
	if err != nil {
		return nil, err
	}
	appendReferenceOnlyMediaToStruct(m, msg, modelInfo)

	mediaParts, err := mediaToFunctionResponseParts(msg, modelInfo)
	if err != nil {
		return nil, err
	}

	part, err := newPartFromFunctionResponse(toolName, m)
	if err != nil {
		return nil, err
	}
	fr := part.GetFunctionResponse()
	fr.Id = msg.GetToolCallId()
	allParts := append(conv.parts, mediaParts...)
	if len(allParts) > 0 {
		fr.Parts = allParts
	}
	return part, nil
}

func sanitizeUTF8(s string) string {
	if utf8.ValidString(s) {
		return s
	}
	return strings.ToValidUTF8(s, "\uFFFD")
}

func sanitizeStructValue(v any) any {
	switch x := v.(type) {
	case string:
		return sanitizeUTF8(x)
	case map[string]any:
		return sanitizeStructMap(x)
	case []any:
		var out []any
		for i, elem := range x {
			sanitized := sanitizeStructValue(elem)
			if out == nil {
				// Avoid allocating unless an element actually changed.
				if s1, ok1 := elem.(string); ok1 {
					if s2, ok2 := sanitized.(string); ok2 && s1 == s2 {
						continue
					}
				} else if _, isMap := elem.(map[string]any); !isMap {
					if _, isSlice := elem.([]any); !isSlice {
						continue
					}
				}
				out = make([]any, len(x))
				copy(out, x[:i])
			}
			out[i] = sanitized
		}
		if out != nil {
			return out
		}
		return x
	default:
		return v
	}
}

func sanitizeStructMap(m map[string]any) map[string]any {
	if len(m) == 0 {
		return m
	}
	out := make(map[string]any, len(m))
	for k, v := range m {
		out[sanitizeUTF8(k)] = sanitizeStructValue(v)
	}
	return out
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.newPartFromFunctionCall @0x14256b280 pclntab_size=512 conf=high
func newPartFromFunctionCall(name string, args map[string]any) (*contentpb.Part, error) {
	s, err := structpb.NewStruct(sanitizeStructMap(args))
	if err != nil {
		return nil, wrapInvalidArgument(fmt.Errorf("failed to convert tool call arguments: %w", err))
	}
	return &contentpb.Part{
		Data: &contentpb.Part_FunctionCall{
			FunctionCall: &toolpb.FunctionCall{
				Name: sanitizeUTF8(name),
				Args: s,
			},
		},
	}, nil
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.newPartFromFunctionResponse @0x14256b480 pclntab_size=512 conf=high
func newPartFromFunctionResponse(name string, response map[string]any) (*contentpb.Part, error) {
	s, err := structpb.NewStruct(sanitizeStructMap(response))
	if err != nil {
		return nil, wrapInvalidArgument(fmt.Errorf("failed to convert tool response: %w", err))
	}
	return &contentpb.Part{
		Data: &contentpb.Part_FunctionResponse{
			FunctionResponse: &toolpb.FunctionResponse{
				Name:     sanitizeUTF8(name),
				Response: s,
			},
		},
	}, nil
}

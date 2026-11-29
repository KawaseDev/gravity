package genaisdk

import (
	"encoding/json"
	"errors"
	"fmt"
	"strconv"
	"strings"

	"connectrpc.com/connect"
	"google.golang.org/genai"

	contentpb "lsrestored/gen/learning/genai/api/interactions/proto/content_go_proto"
	chatpb "lsrestored/gen/third_party/jetski/chat_pb/chat_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/models/model_config"
)

const (
	maxToolDeclarations           = 800
	skipThoughtSignatureValidator = "skip_thought_signature_validator"
)

// requestOptions holds optional flags for buildGenerateContentRequest (RTTI @0x14a171ca0, size=24).
type requestOptions struct {
	contentIDs     bool
	conversationID string
}

// requestOption mutates requestOptions.
type requestOption func(*requestOptions)

// withContentIDs enables part-level message ID metadata and conversation_id request labels
// (inlined into (*Client).Generate @0x143248ae0; folds withContentIDs.func1 @0x143254640 pclntab_size=96).
func withContentIDs(conversationID string) requestOption {
	// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.withContentIDs.func1 @0x143254640 pclntab_size=96 conf=high
	return func(o *requestOptions) {
		o.contentIDs = true
		o.conversationID = conversationID
	}
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.hashToSessionID @0x14324bae0 pclntab_size=128 conf=high
func hashToSessionID(s string) string {
	var h uint64 = 14695981039346656037 // FNV-1a 64-bit offset basis (0xcbf29ce484222325)
	for i := 0; i < len(s); i++ {
		h ^= uint64(s[i])
		h *= 1099511628211 // FNV-1a 64-bit prime (0x100000001b3)
	}
	return strconv.FormatInt(int64(h), 10)
}

// toolResponseKey selects the map key for tool response payloads (inlined).
func toolResponseKey(msg *chatpb.ChatMessagePrompt, modelInfo *commonpb.ModelInfo) string {
	if key := modelInfo.GetToolResponseKey(); key != "" {
		return key
	}
	if msg.GetToolResultIsError() {
		return "error"
	}
	return "output"
}

// partMediaResolutionTable matches .rdata lookup table @0x144a141a0.
var partMediaResolutionTable = [...]genai.PartMediaResolutionLevel{
	genai.PartMediaResolutionLevelMediaResolutionLow,
	genai.PartMediaResolutionLevelMediaResolutionMedium,
	genai.PartMediaResolutionLevelMediaResolutionHigh,
	genai.PartMediaResolutionLevelMediaResolutionUltraHigh,
}

// parsePartMediaResolution maps proto MediaResolution (1..4) to *genai.PartMediaResolution (inlined).
func parsePartMediaResolution(res commonpb.MediaResolution) *genai.PartMediaResolution {
	idx := int(res) - 1
	if idx < 0 || idx >= len(partMediaResolutionTable) {
		return nil
	}
	return &genai.PartMediaResolution{
		Level: partMediaResolutionTable[idx],
	}
}

// parseInteractionsMediaResolution maps interactions contentpb.MediaResolution (1..4) to *genai.PartMediaResolution.
func parseInteractionsMediaResolution(res contentpb.MediaResolution) *genai.PartMediaResolution {
	switch res {
	case contentpb.MediaResolution_LOW:
		return parsePartMediaResolution(commonpb.MediaResolution_MEDIA_RESOLUTION_LOW)
	case contentpb.MediaResolution_MEDIUM:
		return parsePartMediaResolution(commonpb.MediaResolution_MEDIA_RESOLUTION_MEDIUM)
	case contentpb.MediaResolution_HIGH:
		return parsePartMediaResolution(commonpb.MediaResolution_MEDIA_RESOLUTION_HIGH)
	case contentpb.MediaResolution_ULTRA_HIGH:
		return parsePartMediaResolution(commonpb.MediaResolution_MEDIA_RESOLUTION_ULTRA_HIGH)
	default:
		return nil
	}
}

// applyToolMediaResolution sets part.MediaResolution from the first media item specifying a resolution (inlined).
func applyToolMediaResolution(part *genai.Part, mediaList []*commonpb.Media) {
	for _, m := range mediaList {
		if mr := parsePartMediaResolution(m.GetMediaResolution()); mr != nil {
			part.MediaResolution = mr
			return
		}
	}
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.functionResponseFromString @0x14324bb60 pclntab_size=928 conf=high
func functionResponseFromString(msg *chatpb.ChatMessagePrompt, toolName string, modelInfo *commonpb.ModelInfo) (*genai.Part, error) {
	parts, err := mediaToFunctionResponseParts(modelInfo, msg.Media)
	if err != nil {
		return nil, err
	}
	key := toolResponseKey(msg, modelInfo)
	text := appendReferenceOnlyText(msg.Prompt, msg.Media)
	part := &genai.Part{
		FunctionResponse: &genai.FunctionResponse{
			ID:       msg.ToolCallId,
			Name:     toolName,
			Response: map[string]any{key: text},
			Parts:    parts,
		},
	}
	applyToolMediaResolution(part, msg.Media)
	return part, nil
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.mediaToFunctionResponseParts @0x14324bf00 pclntab_size=1312 conf=high
func mediaToFunctionResponseParts(modelInfo *commonpb.ModelInfo, mediaList []*commonpb.Media) ([]*genai.FunctionResponsePart, error) {
	if len(mediaList) == 0 {
		return nil, nil
	}
	var parts []*genai.FunctionResponsePart
	for _, m := range mediaList {
		if m == nil {
			continue
		}
		if !model_config.IsSupportedMimeType(modelInfo, m.MimeType) {
			return nil, withConnectCode(fmt.Errorf("unsupported mime type %s", m.MimeType), connect.CodeInvalidArgument)
		}
		if inline := m.GetInlineData(); len(inline) > 0 {
			parts = append(parts, &genai.FunctionResponsePart{
				InlineData: &genai.FunctionResponseBlob{
					MIMEType: m.MimeType,
					Data:     inline,
				},
			})
		} else if m.Uri != "" {
			parts = append(parts, &genai.FunctionResponsePart{
				FileData: &genai.FunctionResponseFileData{
					FileURI:  m.Uri,
					MIMEType: m.MimeType,
				},
			})
		}
	}
	return parts, nil
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.appendReferenceOnlyMediaToStruct @0x14324c420 pclntab_size=704 conf=high
func appendReferenceOnlyMediaToStruct(m map[string]any, msg *chatpb.ChatMessagePrompt, modelInfo *commonpb.ModelInfo) {
	refText := appendReferenceOnlyText("", msg.GetMedia())
	if refText == "" {
		return
	}
	key := toolResponseKey(msg, modelInfo)
	if existing, ok := m[key].(string); ok {
		if existing == "" {
			m[key] = refText
		} else {
			m[key] = existing + "\n\n" + refText
		}
		return
	}
	if len(m) == 0 {
		m[key] = refText
		return
	}
	m["reference_only_media"] = refText
}

// structConverter converts contentpb.Struct payloads into JSON-compatible maps while
// extracting embedded media Content items into FunctionResponsePart entries.
type structConverter struct {
	modelInfo *commonpb.ModelInfo
	parts     []*genai.FunctionResponsePart
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*structConverter).fromStruct @0x14324c6e0 pclntab_size=384 conf=high
func (sc *structConverter) fromStruct(s *contentpb.Struct) (map[string]any, error) {
	fields := s.GetFields()
	out := make(map[string]any, len(fields))
	for _, f := range fields {
		val, err := sc.fromValue(f.GetValue())
		if err != nil {
			return nil, err
		}
		out[f.GetName()] = val
	}
	return out, nil
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*structConverter).fromValue @0x14324c860 pclntab_size=1280 conf=high
func (sc *structConverter) fromValue(v *contentpb.Value) (any, error) {
	if v == nil {
		return nil, nil
	}
	switch k := v.Kind.(type) {
	case *contentpb.Value_NullValue:
		return nil, nil
	case *contentpb.Value_NumberValue:
		return k.NumberValue, nil
	case *contentpb.Value_StringValue:
		return k.StringValue, nil
	case *contentpb.Value_BoolValue:
		return k.BoolValue, nil
	case *contentpb.Value_StructValue:
		return sc.fromStruct(k.StructValue)
	case *contentpb.Value_ListValue:
		return sc.fromList(k.ListValue)
	case *contentpb.Value_ContentValue:
		return sc.fromContent(k.ContentValue)
	default:
		return nil, fmt.Errorf("unhandled Value.kind: %v", v.Kind)
	}
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*structConverter).fromList @0x14324cd60 pclntab_size=448 conf=high
func (sc *structConverter) fromList(l *contentpb.ListValue) ([]any, error) {
	vals := l.GetValues()
	out := make([]any, 0, len(vals))
	for _, v := range vals {
		converted, err := sc.fromValue(v)
		if err != nil {
			return nil, err
		}
		out = append(out, converted)
	}
	return out, nil
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*structConverter).fromContent @0x14324cf20 pclntab_size=1856 conf=high
func (sc *structConverter) fromContent(c *contentpb.Content) (any, error) {
	if txt := c.GetText(); txt != nil {
		return txt.GetText(), nil
	}
	em, err := extractInteractionsMedia(c)
	if err != nil {
		return nil, err
	}
	if em.MIMEType == "" {
		return nil, errors.New("unsupported or unspecified MIME type in content value")
	}
	if !model_config.IsSupportedMimeType(sc.modelInfo, em.MIMEType) {
		return nil, withConnectCode(fmt.Errorf("unsupported mime type %q", em.MIMEType), connect.CodeInvalidArgument)
	}
	if em.URI == "" && len(em.Data) == 0 {
		return nil, withConnectCode(errors.New("media content value has neither URI nor inline data"), connect.CodeInvalidArgument)
	}

	displayName := em.DisplayName
	if displayName == "" {
		displayName = deterministicMediaDisplayName(len(sc.parts), em.MIMEType, em.URI, em.Data)
	}

	var part *genai.FunctionResponsePart
	if em.URI != "" {
		part = &genai.FunctionResponsePart{
			FileData: &genai.FunctionResponseFileData{
				FileURI:     em.URI,
				MIMEType:    em.MIMEType,
				DisplayName: displayName,
			},
		}
	} else {
		part = &genai.FunctionResponsePart{
			InlineData: &genai.FunctionResponseBlob{
				MIMEType:    em.MIMEType,
				Data:        em.Data,
				DisplayName: displayName,
			},
		}
	}
	part.MediaResolution = parseInteractionsMediaResolution(em.Resolution)
	sc.parts = append(sc.parts, part)

	return map[string]any{"$ref": displayName}, nil
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.functionResponseFromStruct @0x14324d660 pclntab_size=928 conf=high
func functionResponseFromStruct(msg *chatpb.ChatMessagePrompt, toolName string, modelInfo *commonpb.ModelInfo) (*genai.Part, error) {
	sc := &structConverter{modelInfo: modelInfo}
	respMap, err := sc.fromStruct(msg.GetPromptStruct())
	if err != nil {
		return nil, err
	}
	appendReferenceOnlyMediaToStruct(respMap, msg, modelInfo)

	extraParts, err := mediaToFunctionResponseParts(modelInfo, msg.Media)
	if err != nil {
		return nil, err
	}
	sc.parts = append(sc.parts, extraParts...)

	part := &genai.Part{
		FunctionResponse: &genai.FunctionResponse{
			ID:       msg.ToolCallId,
			Name:     toolName,
			Response: respMap,
			Parts:    sc.parts,
		},
	}
	applyToolMediaResolution(part, msg.Media)
	return part, nil
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.mediaToParts @0x14324da00 pclntab_size=1472 conf=high
func mediaToParts(modelInfo *commonpb.ModelInfo, mediaList []*commonpb.Media) ([]*genai.Part, error) {
	var parts []*genai.Part
	for _, m := range mediaList {
		if m == nil {
			continue
		}
		if !model_config.IsSupportedMimeType(modelInfo, m.MimeType) {
			return nil, withConnectCode(fmt.Errorf("unsupported mime type %s", m.MimeType), connect.CodeInvalidArgument)
		}

		var part *genai.Part
		if inline := m.GetInlineData(); len(inline) > 0 {
			part = &genai.Part{
				InlineData: &genai.Blob{
					Data:     inline,
					MIMEType: m.MimeType,
				},
			}
		} else if m.Uri != "" {
			part = &genai.Part{
				FileData: &genai.FileData{
					FileURI:  m.Uri,
					MIMEType: m.MimeType,
				},
			}
		} else {
			continue
		}

		part.MediaResolution = parsePartMediaResolution(m.MediaResolution)
		if strings.HasPrefix(baseMimeType(m.MimeType), "video/") {
			part.MediaProcessing = genai.MediaProcessingStatic
		}
		parts = append(parts, part)
	}
	return parts, nil
}

// resolveThinkingLevel picks completionConfig.ThinkingLevel if non-zero, else modelInfo.ThinkingLevel
// (inlined into buildGenerateContentRequest @0x14324dfc0).
func resolveThinkingLevel(completionConfig *commonpb.CompletionConfiguration, modelInfo *commonpb.ModelInfo) int32 {
	if level := completionConfig.GetThinkingLevel(); level != 0 {
		return level
	}
	return modelInfo.GetThinkingLevel()
}

// setContentIDMetadata attaches PartMetadata["id"] = id to every part in parts.
func setContentIDMetadata(parts []*genai.Part, id string) {
	for _, p := range parts {
		if p.PartMetadata == nil {
			p.PartMetadata = make(map[string]any)
		}
		p.PartMetadata["id"] = id
	}
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.buildGenerateContentRequest @0x14324dfc0 pclntab_size=10944 conf=high
func buildGenerateContentRequest(
	modelInfo *commonpb.ModelInfo,
	systemPrompt string,
	messages []*chatpb.ChatMessagePrompt,
	completionConfig *commonpb.CompletionConfiguration,
	toolChoice *chatpb.ChatToolChoice,
	tools []*chatpb.ChatToolDefinition,
	sessionKey string,
	opts ...requestOption,
) ([]*genai.Content, *genai.GenerateContentConfig, error) {
	var reqOpts requestOptions
	for _, opt := range opts {
		if opt != nil {
			opt(&reqOpts)
		}
	}

	toolCallIDToName := make(map[string]string)
	var contents []*genai.Content

	for i := 0; i < len(messages); {
		msg := messages[i]
		switch msg.Source {
		case commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER,
			commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_CONTEXT:
			var parts []*genai.Part
			if msg.Prompt != "" {
				parts = append(parts, &genai.Part{Text: msg.Prompt})
			}
			mediaParts, err := mediaToParts(modelInfo, msg.Media)
			if err != nil {
				return nil, nil, err
			}
			parts = append(parts, mediaParts...)
			if len(parts) > 0 {
				if reqOpts.contentIDs && msg.ProviderAssignedMessageId != "" {
					setContentIDMetadata(parts, msg.ProviderAssignedMessageId)
				}
				role := "user"
				if msg.Source == commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_CONTEXT {
					role = "context"
				}
				contents = append(contents, &genai.Content{
					Role:  role,
					Parts: parts,
				})
			}
			i++

		case commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_SYSTEM:
			var parts []*genai.Part
			if strings.TrimSpace(msg.RawThinking) != "" {
				parts = append(parts, &genai.Part{
					Text:    msg.RawThinking,
					Thought: true,
				})
			}
			if (len(msg.ThinkingSignature) > 0 || modelInfo.GetModelFeatures().GetSupportsThoughtCirculation()) &&
				strings.TrimSpace(msg.Thinking) != "" {
				parts = append(parts, &genai.Part{
					Text:    msg.Thinking,
					Thought: true,
				})
			}
			if strings.TrimSpace(msg.Prompt) != "" {
				parts = append(parts, &genai.Part{Text: msg.Prompt})
			}
			mediaParts, err := mediaToParts(modelInfo, msg.Media)
			if err != nil {
				return nil, nil, err
			}
			parts = append(parts, mediaParts...)

			var firstToolCallPart *genai.Part
			hasToolCallThoughtSignature := false
			for _, tc := range msg.ToolCalls {
				var args map[string]any
				if tc.ArgumentsJson != "" {
					if err := json.Unmarshal([]byte(tc.ArgumentsJson), &args); err != nil {
						return nil, nil, withConnectCode(fmt.Errorf("failed to unmarshal tool call arguments: %w", err), connect.CodeInvalidArgument)
					}
				}
				toolCallIDToName[tc.Id] = tc.Name
				part := &genai.Part{
					FunctionCall: &genai.FunctionCall{
						ID:   tc.Id,
						Name: tc.Name,
						Args: args,
					},
					ThoughtSignature: tc.ThinkingSignature,
				}
				if firstToolCallPart == nil {
					firstToolCallPart = part
				}
				if len(tc.ThinkingSignature) > 0 {
					hasToolCallThoughtSignature = true
				}
				parts = append(parts, part)
			}

			if len(parts) == 0 && reqOpts.contentIDs && msg.ProviderAssignedMessageId != "" {
				parts = append(parts, &genai.Part{})
			}
			if len(parts) > 0 {
				if reqOpts.contentIDs && msg.ProviderAssignedMessageId != "" {
					setContentIDMetadata(parts, msg.ProviderAssignedMessageId)
				}
				if modelInfo.GetModelFeatures().GetSupportsThinking() {
					if len(msg.ThinkingSignature) > 0 {
						attachMessageThoughtSignature(parts, msg.ThinkingSignature)
					}
					if firstToolCallPart != nil &&
						!hasToolCallThoughtSignature &&
						len(firstToolCallPart.ThoughtSignature) == 0 &&
						model_config.IsGeminiTarget(modelInfo, "") {
						firstToolCallPart.ThoughtSignature = []byte(skipThoughtSignatureValidator)
					}
				}
				contents = append(contents, &genai.Content{
					Role:  "model",
					Parts: parts,
				})
			}
			i++

		case commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_TOOL:
			var parts []*genai.Part
			for i < len(messages) && messages[i].Source == commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_TOOL {
				toolMsg := messages[i]
				toolName, ok := toolCallIDToName[toolMsg.ToolCallId]
				if !ok {
					return nil, nil, fmt.Errorf("tool call id %s not found in map", toolMsg.ToolCallId)
				}
				var part *genai.Part
				var err error
				if toolMsg.PromptStruct != nil {
					part, err = functionResponseFromStruct(toolMsg, toolName, modelInfo)
				} else {
					part, err = functionResponseFromString(toolMsg, toolName, modelInfo)
				}
				if err != nil {
					return nil, nil, err
				}
				if reqOpts.contentIDs && toolMsg.ProviderAssignedMessageId != "" {
					setContentIDMetadata([]*genai.Part{part}, toolMsg.ProviderAssignedMessageId)
				}
				parts = append(parts, part)
				i++
			}
			// Verified from binary @0x143250873..0x14325088d: Role is literally "model" (len 5)
			// for batched CHAT_MESSAGE_SOURCE_TOOL function responses.
			contents = append(contents, &genai.Content{
				Role:  "model",
				Parts: parts,
			})

		default:
			return nil, nil, withConnectCode(
				fmt.Errorf("unhandled chat message source %v at index %d", msg.Source, i),
				connect.CodeInvalidArgument,
			)
		}
	}

	config := &genai.GenerateContentConfig{
		MaxOutputTokens: int32(completionConfig.GetMaxTokens()),
		HTTPOptions: &genai.HTTPOptions{
			ExtraBody: map[string]any{
				"sessionId": hashToSessionID(sessionKey),
			},
		},
	}

	if reqOpts.contentIDs && reqOpts.conversationID != "" {
		config.Labels = map[string]string{
			"conversation_id": reqOpts.conversationID,
		}
	}

	if completionConfig.GetDisableSafetyFiltering() {
		config.SafetySettings = []*genai.SafetySetting{
			{
				Category:  genai.HarmCategoryDangerousContent,
				Threshold: genai.HarmBlockThresholdBlockNone,
			},
		}
	}

	if systemPrompt != "" {
		config.SystemInstruction = &genai.Content{
			Role:  "user",
			Parts: []*genai.Part{{Text: systemPrompt}},
		}
	}

	var decls []*genai.FunctionDeclaration
	for _, tool := range tools {
		var params map[string]any
		if err := json.Unmarshal([]byte(tool.JsonSchemaString), &params); err != nil {
			return nil, nil, withConnectCode(fmt.Errorf("failed to unmarshal tool schema: %w", err), connect.CodeInvalidArgument)
		}
		decl := &genai.FunctionDeclaration{
			Name:                 tool.Name,
			Description:          tool.Description,
			ParametersJsonSchema: params,
		}
		if strings.TrimSpace(tool.ResponseJsonSchemaString) != "" {
			var respSchema any
			if err := json.Unmarshal([]byte(tool.ResponseJsonSchemaString), &respSchema); err != nil {
				return nil, nil, withConnectCode(fmt.Errorf("failed to unmarshal tool response schema: %w", err), connect.CodeInvalidArgument)
			}
			if m, ok := respSchema.(map[string]any); ok && len(m) == 0 {
				respSchema = nil
			}
			decl.ResponseJsonSchema = respSchema
		}
		decls = append(decls, decl)
	}

	if len(decls) > maxToolDeclarations {
		return nil, nil, withConnectCode(fmt.Errorf("number of tools exceeds %d", maxToolDeclarations), connect.CodeInvalidArgument)
	}

	if len(decls) > 0 {
		config.Tools = []*genai.Tool{
			{
				FunctionDeclarations: decls,
			},
		}
	}

	if toolChoice != nil {
		if toolName := toolChoice.GetToolName(); toolName != "" {
			config.ToolConfig = &genai.ToolConfig{
				FunctionCallingConfig: &genai.FunctionCallingConfig{
					Mode:                 genai.FunctionCallingConfigModeAny,
					AllowedFunctionNames: []string{toolName},
				},
			}
		} else if optName := toolChoice.GetOptionName(); optName != "" {
			var mode genai.FunctionCallingConfigMode
			switch optName {
			case "auto":
				mode = genai.FunctionCallingConfigModeAuto
			case "none":
				mode = genai.FunctionCallingConfigModeNone
			case "required":
				mode = genai.FunctionCallingConfigModeAny
			default:
				return nil, nil, withConnectCode(
					fmt.Errorf("unsupported tool choice option: %v", optName),
					connect.CodeInvalidArgument,
				)
			}
			config.ToolConfig = &genai.ToolConfig{
				FunctionCallingConfig: &genai.FunctionCallingConfig{
					Mode: mode,
				},
			}
		}
	}

	if modelInfo.GetModelFeatures().GetSupportsThinking() {
		tc := &genai.ThinkingConfig{
			IncludeThoughts: true,
		}
		if level := resolveThinkingLevel(completionConfig, modelInfo); level != 0 {
			tl, err := toGenaiThinkingLevel(level)
			if err != nil {
				return nil, nil, withConnectCode(err, connect.CodeInvalidArgument)
			}
			tc.ThinkingLevel = tl
		} else {
			budget := modelInfo.GetThinkingBudget()
			tc.ThinkingBudget = &budget
		}
		config.ThinkingConfig = tc
	} else {
		zero := int32(0)
		config.ThinkingConfig = &genai.ThinkingConfig{
			ThinkingBudget: &zero,
		}
	}

	return contents, config, nil
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.toGenaiThinkingLevel @0x143250a80 pclntab_size=320 conf=high
func toGenaiThinkingLevel(level int32) (genai.ThinkingLevel, error) {
	switch level {
	case 1:
		return genai.ThinkingLevelLow, nil
	case 2:
		return genai.ThinkingLevelMedium, nil
	case 3:
		return genai.ThinkingLevelHigh, nil
	case 4:
		return genai.ThinkingLevelMinimal, nil
	case 5, 100:
		return genai.ThinkingLevel("EXTRA_HIGH"), nil
	case 7:
		return genai.ThinkingLevelXhigh, nil
	case 200:
		return genai.ThinkingLevel("MAX"), nil
	default:
		return "", fmt.Errorf("unsupported thinking level: %d", level)
	}
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.attachMessageThoughtSignature @0x143250bc0 pclntab_size=320 conf=high
func attachMessageThoughtSignature(parts []*genai.Part, sig []byte) {
	for _, p := range parts {
		if !p.Thought && p.FunctionCall == nil && p.ToolCall == nil && p.ToolResponse == nil && len(p.ThoughtSignature) == 0 {
			p.ThoughtSignature = sig
			return
		}
	}
	for _, p := range parts {
		if p.FunctionCall != nil {
			if len(p.ThoughtSignature) == 0 {
				p.ThoughtSignature = sig
			}
			return
		}
	}
	if len(parts) > 0 && len(parts[0].ThoughtSignature) == 0 {
		parts[0].ThoughtSignature = sig
	}
}

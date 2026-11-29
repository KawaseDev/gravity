package model_config

import (
	"context"
	"errors"
	"fmt"
	"maps"
	"math"
	"strings"
	"unicode/utf8"

	"google.golang.org/protobuf/proto"
	v1internal_prediction_service_go_proto "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	codeium_common_go_proto "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/internal/shim/log"
)

// TokenCounter mirrors google3/third_party/jetski/tokenizer/tokenizer.TokenCounter
// so model_config compiles standalone until the tokenizer package is restored.
type TokenCounter interface {
	Free()
	GetTokenCount(text string) (int, error)
	TruncateSuffixToLimit(text string, limit int) (string, error)
	TruncateToLimit(text string, limit int) (string, error)
}

// estimateTokenCounter matches tokenizer.EstimateTokenCounter (default bytesPerToken=3.0,
// verified from tokenizer.createDefaultTokenCounter @0x140f3bbe0 and EstimateTokenCounter methods).
type estimateTokenCounter struct {
	bytesPerToken float64
}

func (e *estimateTokenCounter) Free() {}

func (e *estimateTokenCounter) GetTokenCount(text string) (int, error) {
	return int(math.Ceil(float64(len(text)) / e.bytesPerToken)), nil
}

func (e *estimateTokenCounter) TruncateToLimit(text string, limit int) (string, error) {
	if limit <= 0 {
		return "", errors.New("token limit must be positive")
	}
	maxBytes := int(math.Floor(float64(limit) * e.bytesPerToken))
	if maxBytes < 0 {
		maxBytes = 0
	}
	if len(text) <= maxBytes {
		return text, nil
	}
	out := text[:maxBytes]
	for len(out) > 0 {
		r, sz := utf8.DecodeLastRuneInString(out)
		if r != utf8.RuneError || sz == 0 {
			break
		}
		out = out[:len(out)-1]
	}
	return out, nil
}

func (e *estimateTokenCounter) TruncateSuffixToLimit(text string, limit int) (string, error) {
	if limit <= 0 {
		return "", errors.New("token limit must be positive")
	}
	maxBytes := int(math.Floor(float64(limit) * e.bytesPerToken))
	if maxBytes < 0 {
		maxBytes = 0
	}
	if len(text) <= maxBytes {
		return text, nil
	}
	out := text[len(text)-maxBytes:]
	for len(out) > 0 {
		r, sz := utf8.DecodeRuneInString(out)
		if r != utf8.RuneError || sz == 0 {
			break
		}
		out = out[1:]
	}
	return out, nil
}

var defaultEstimateTokenCounter TokenCounter = &estimateTokenCounter{bytesPerToken: 3.0}

// Sibling-package hooks to wire once go_utils/errorreport and tokenizer are restored.
var (
	// ReportErrorFn hooks google3/third_party/jetski/go_utils/errorreport/errorreport.ReportError @0x140b6d360.
	ReportErrorFn = func(err error) {
		if err != nil {
			log.Warningf("model_config: %v", err)
		}
	}

	// DefaultTokenCounterFn hooks google3/third_party/jetski/tokenizer/tokenizer.GetDefaultTokenCounter @0x140f3bc60.
	DefaultTokenCounterFn = func() TokenCounter {
		return defaultEstimateTokenCounter
	}
)

// orig: google3/third_party/jetski/models/model_config/model_config.init @0x140f3bd00 pclntab_size=896 conf=high
// Initializes ErrModelNotFound (glob[0x14c870200]) and the ModelFeatures pointer/map fields on
// byomModelInfo (glob[0x14c751d58]) and imagePreviewModelInfo (glob[0x14c751d60]).
var (
	// ErrModelNotFound is wrapped when a model key or name cannot be resolved.
	ErrModelNotFound = errors.New("model not found")

	getModelInfosFunc func(context.Context) ([]*codeium_common_go_proto.ModelInfo, error)

	// glob[0x14c751d50] -> 0x14c7e2a98
	unspecifiedModelInfo = &codeium_common_go_proto.ModelInfo{
		ModelId:       codeium_common_go_proto.Model_MODEL_UNSPECIFIED,
		ModelName:     "unspecified",
		ApiProvider:   codeium_common_go_proto.APIProvider_API_PROVIDER_INTERNAL,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{},
	}

	// glob[0x14c751d58] -> 0x14c7e2b88
	byomModelInfo = &codeium_common_go_proto.ModelInfo{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_INTERNAL_BYOM,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1000000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_EVERGREEN,
		MaxOutputTokens:   65536,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    -1,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:           proto.Bool(true),
			SupportsImages:            proto.Bool(true),
			SupportsToolCalls:         proto.Bool(true),
			SupportsThinking:          proto.Bool(true),
			SupportsModelInfoOverride: proto.Bool(true),
			SupportsPdf:               proto.Bool(true),
			SupportsVideo:             proto.Bool(true),
			SupportedMimeTypes:        map[string]bool{"*/*": true},
		},
	}

	// glob[0x14c751d60] -> 0x14c7e2c78
	imagePreviewModelInfo = &codeium_common_go_proto.ModelInfo{
		ModelId:         codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M21,
		ModelType:       codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:       1000000,
		ApiProvider:     codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:       "gemini-3.1-flash-image-preview",
		MaxOutputTokens: 65536,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			SupportsImages:     proto.Bool(true),
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: map[string]bool{"*/*": true},
		},
	}
)

// orig: google3/third_party/jetski/models/model_config/model_config.SetGetModelInfosFunc (inlined; model_config.go:99) conf=high
func SetGetModelInfosFunc(fn func(context.Context) ([]*codeium_common_go_proto.ModelInfo, error)) {
	getModelInfosFunc = fn
}

// orig: google3/third_party/jetski/models/model_config/model_config.GetModelInfoMapWithContext @0x140f3df80 pclntab_size=448 conf=high
func GetModelInfoMapWithContext(ctx context.Context) map[codeium_common_go_proto.Model]*codeium_common_go_proto.ModelInfo {
	result := map[codeium_common_go_proto.Model]*codeium_common_go_proto.ModelInfo{
		codeium_common_go_proto.Model_MODEL_UNSPECIFIED:                 unspecifiedModelInfo,
		codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_INTERNAL_BYOM: byomModelInfo,
		codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M21:             imagePreviewModelInfo,
	}
	if getModelInfosFunc != nil {
		if infos, err := getModelInfosFunc(ctx); err == nil {
			for _, info := range infos {
				if id := info.GetModelId(); id != codeium_common_go_proto.Model_MODEL_UNSPECIFIED {
					result[id] = info
				}
			}
		}
	}
	return result
}

// orig: google3/third_party/jetski/models/model_config/model_config.DefaultChatModelConfig @0x140f3e140 pclntab_size=160 conf=high
func DefaultChatModelConfig() *codeium_common_go_proto.ModelConfig {
	return &codeium_common_go_proto.ModelConfig{
		GenerationModel:   GetModelInfoFromKeyWithFallback(codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH),
		ContextCheckModel: GetModelInfoFromKeyWithFallback(codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH),
	}
}

// orig: google3/third_party/jetski/models/model_config/model_config.DefaultSupercompleteModelConfig (inlined; model_config.go:152) conf=high
func DefaultSupercompleteModelConfig() *codeium_common_go_proto.ModelConfig {
	return &codeium_common_go_proto.ModelConfig{
		GenerationModel: GetModelInfoFromKeyWithFallback(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M19),
	}
}

// orig: google3/third_party/jetski/models/model_config/model_config.DefaultTabJumpModelConfig (inlined; model_config.go:158) conf=high
func DefaultTabJumpModelConfig() *codeium_common_go_proto.ModelConfig {
	return &codeium_common_go_proto.ModelConfig{
		GenerationModel: GetModelInfoFromKeyWithFallback(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M28),
	}
}

// orig: google3/third_party/jetski/models/model_config/model_config.InferAPIProviderFromModelName @0x140f3e1e0 pclntab_size=864 conf=high
func InferAPIProviderFromModelName(modelName string) codeium_common_go_proto.APIProvider {
	normalized := strings.ToLower(strings.TrimSpace(modelName))
	baseName := normalized
	if idx := strings.LastIndex(normalized, "/"); idx >= 0 {
		baseName = normalized[idx+1:]
	}

	if strings.Contains(normalized, "claude") ||
		strings.HasPrefix(baseName, "fable-") ||
		strings.HasPrefix(baseName, "opus-") ||
		strings.HasPrefix(baseName, "sonnet-") ||
		strings.HasPrefix(baseName, "haiku-") ||
		strings.HasPrefix(normalized, "anthropic/") ||
		strings.Contains(normalized, "/anthropic/") {
		return codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX
	}

	if strings.HasPrefix(baseName, "gpt-") ||
		strings.HasPrefix(baseName, "o1-") ||
		strings.HasPrefix(baseName, "o3-") ||
		strings.HasPrefix(baseName, "o4-") ||
		strings.HasPrefix(baseName, "glm-") ||
		strings.HasPrefix(baseName, "kimi-") ||
		strings.HasPrefix(normalized, "openai/") ||
		strings.Contains(normalized, "/openai/") {
		return codeium_common_go_proto.APIProvider_API_PROVIDER_OPENAI_VERTEX
	}

	return codeium_common_go_proto.APIProvider_API_PROVIDER_UNSPECIFIED
}

// orig: google3/third_party/jetski/models/model_config/model_config.IsGeminiTarget @0x140f3e540 pclntab_size=288 conf=high
func IsGeminiTarget(info *codeium_common_go_proto.ModelInfo, modelName string) bool {
	if InferAPIProviderFromModelName(modelName) != codeium_common_go_proto.APIProvider_API_PROVIDER_UNSPECIFIED ||
		InferAPIProviderFromModelName(info.GetChatModelName()) != codeium_common_go_proto.APIProvider_API_PROVIDER_UNSPECIFIED ||
		InferAPIProviderFromModelName(info.GetModelName()) != codeium_common_go_proto.APIProvider_API_PROVIDER_UNSPECIFIED {
		return false
	}

	switch info.GetModelProvider() {
	case codeium_common_go_proto.ModelProvider_MODEL_PROVIDER_UNSPECIFIED,
		codeium_common_go_proto.ModelProvider_MODEL_PROVIDER_GOOGLE,
		codeium_common_go_proto.ModelProvider_MODEL_PROVIDER_ANTIGRAVITY:
	default:
		return false
	}

	switch info.GetApiProvider() {
	case codeium_common_go_proto.APIProvider_API_PROVIDER_UNSPECIFIED,
		codeium_common_go_proto.APIProvider_API_PROVIDER_INTERNAL,
		codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_VERTEX,
		codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_EVERGREEN:
		return true
	default:
		return false
	}
}

// orig: google3/third_party/jetski/models/model_config/model_config.GetModelInfoFromName (inlined; model_config.go:230) conf=high
func GetModelInfoFromName(modelName string) (*codeium_common_go_proto.ModelInfo, error) {
	return GetModelInfoFromNameWithContext(context.Background(), modelName)
}

// orig: google3/third_party/jetski/models/model_config/model_config.GetModelInfoFromNameWithContext @0x140f3e660 pclntab_size=576 conf=high
func GetModelInfoFromNameWithContext(ctx context.Context, modelName string) (*codeium_common_go_proto.ModelInfo, error) {
	modelVal, ok := codeium_common_go_proto.Model_value[modelName]
	modelInfoMap := GetModelInfoMapWithContext(ctx)
	if ok {
		return GetModelInfoFromKeyWithContext(ctx, codeium_common_go_proto.Model(modelVal))
	}
	for _, info := range modelInfoMap {
		if info.ModelName == modelName {
			return info, nil
		}
	}
	return proto.CloneOf(modelInfoMap[codeium_common_go_proto.Model_MODEL_UNSPECIFIED]),
		fmt.Errorf("unknown model name %s: %w", modelName, ErrModelNotFound)
}

// orig: google3/third_party/jetski/models/model_config/model_config.GetModelInfoFromKey (inlined; model_config.go:255) conf=high
func GetModelInfoFromKey(model codeium_common_go_proto.Model) (*codeium_common_go_proto.ModelInfo, error) {
	return GetModelInfoFromKeyWithContext(context.Background(), model)
}

// orig: google3/third_party/jetski/models/model_config/model_config.GetModelInfoFromKeyWithContext @0x140f3e8a0 pclntab_size=384 conf=high
func GetModelInfoFromKeyWithContext(ctx context.Context, model codeium_common_go_proto.Model) (*codeium_common_go_proto.ModelInfo, error) {
	modelInfoMap := GetModelInfoMapWithContext(ctx)
	if info, ok := modelInfoMap[model]; ok {
		return proto.CloneOf(info), nil
	}
	return proto.CloneOf(modelInfoMap[codeium_common_go_proto.Model_MODEL_UNSPECIFIED]),
		fmt.Errorf("unknown model key %s: %w", model.String(), ErrModelNotFound)
}

type getModelInfoFromKeyWithFallbackOptions struct {
	allowBYOM bool
}

// GetModelInfoFromKeyWithFallbackOption configures GetModelInfoFromKeyWithFallback.
type GetModelInfoFromKeyWithFallbackOption func(*getModelInfoFromKeyWithFallbackOptions)

// orig: google3/third_party/jetski/models/model_config/model_config.WithAllowBYOM (inlined; model_config.go:299) conf=high
// Folded closure: google3/third_party/jetski/models/model_config/model_config.WithAllowBYOM.func1 @0x140f3fc40 pclntab_size=32
func WithAllowBYOM(allow bool) GetModelInfoFromKeyWithFallbackOption {
	return func(o *getModelInfoFromKeyWithFallbackOptions) {
		o.allowBYOM = allow
	}
}

// orig: google3/third_party/jetski/models/model_config/model_config.GetModelInfoFromKeyWithFallback @0x140f3ea20 pclntab_size=288 conf=high
func GetModelInfoFromKeyWithFallback(
	model codeium_common_go_proto.Model,
	opts ...GetModelInfoFromKeyWithFallbackOption,
) *codeium_common_go_proto.ModelInfo {
	options := &getModelInfoFromKeyWithFallbackOptions{}
	for _, opt := range opts {
		opt(options)
	}
	if model == codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_INTERNAL_BYOM && !options.allowBYOM {
		panic("should not use GetModelInfoFromKeyWithFallback for custom model unless explicitly allowed")
	}
	info, err := GetModelInfoFromKey(model)
	if err != nil && ReportErrorFn != nil {
		ReportErrorFn(err)
	}
	if info == nil {
		panic("unreachable")
	}
	return info
}

// orig: google3/third_party/jetski/models/model_config/model_config.GetTokenCounterForModel (inlined; model_config.go:327) conf=high
func GetTokenCounterForModel(_ codeium_common_go_proto.Model) TokenCounter {
	return DefaultTokenCounterFn()
}

// orig: google3/third_party/jetski/models/model_config/model_config.GetTokenCounterForModelInfo (inlined; model_config.go:331) conf=high
func GetTokenCounterForModelInfo(_ *codeium_common_go_proto.ModelInfo) TokenCounter {
	return DefaultTokenCounterFn()
}

// orig: google3/third_party/jetski/models/model_config/model_config.IsSupportedMimeType @0x140f3eb40 pclntab_size=800 conf=high
func IsSupportedMimeType(info *codeium_common_go_proto.ModelInfo, mimeType string) bool {
	baseType, _, _ := strings.Cut(mimeType, ";")
	baseType = strings.TrimSpace(baseType)
	if baseType == "application/octet-stream" {
		return false
	}

	features := info.GetModelFeatures()
	mimeTypes := features.GetSupportedMimeTypes()
	if mimeTypes["*/*"] || mimeTypes[mimeType] {
		return true
	}

	if len(mimeTypes) > 0 {
		if mimeTypes[baseType] {
			return true
		}
		if mainType, _, ok := strings.Cut(baseType, "/"); ok && mimeTypes[mainType+"/*"] {
			return true
		}
	}

	if features.GetSupportsImages() && strings.HasPrefix(baseType, "image/") {
		return true
	}
	if features.GetSupportsPdf() && baseType == "application/pdf" {
		return true
	}
	if features.GetSupportsVideo() && strings.HasPrefix(baseType, "video/") {
		return true
	}
	return false
}

// orig: google3/third_party/jetski/models/model_config/model_config.SupportsImages @0x140f3ee60 pclntab_size=320 conf=high
func SupportsImages(info *codeium_common_go_proto.ModelInfo) bool {
	features := info.GetModelFeatures()
	if features.GetSupportsImages() {
		return true
	}
	mimeTypes := features.GetSupportedMimeTypes()
	if len(mimeTypes) == 0 {
		return false
	}
	if mimeTypes["*/*"] {
		return true
	}
	for mime := range mimeTypes {
		if strings.HasPrefix(mime, "image/") {
			return true
		}
	}
	return false
}

// orig: google3/third_party/jetski/models/model_config/model_config.SupportsPdf (inlined; model_config.go:409) conf=high
func SupportsPdf(info *codeium_common_go_proto.ModelInfo) bool {
	features := info.GetModelFeatures()
	if features.GetSupportsPdf() {
		return true
	}
	mimeTypes := features.GetSupportedMimeTypes()
	if len(mimeTypes) == 0 {
		return false
	}
	return mimeTypes["*/*"] || mimeTypes["application/*"] || mimeTypes["application/pdf"]
}

// orig: google3/third_party/jetski/models/model_config/model_config.SupportsVideo @0x140f3efa0 pclntab_size=320 conf=high
func SupportsVideo(info *codeium_common_go_proto.ModelInfo) bool {
	features := info.GetModelFeatures()
	if features.GetSupportsVideo() {
		return true
	}
	mimeTypes := features.GetSupportedMimeTypes()
	if len(mimeTypes) == 0 {
		return false
	}
	if mimeTypes["*/*"] {
		return true
	}
	for mime := range mimeTypes {
		if strings.HasPrefix(mime, "video/") {
			return true
		}
	}
	return false
}

// orig: google3/third_party/jetski/models/model_config/model_config.SupportsAudio (inlined; model_config.go:440) conf=high
func SupportsAudio(info *codeium_common_go_proto.ModelInfo) bool {
	mimeTypes := info.GetModelFeatures().GetSupportedMimeTypes()
	if len(mimeTypes) == 0 {
		return false
	}
	if mimeTypes["*/*"] {
		return true
	}
	for mime := range mimeTypes {
		if strings.HasPrefix(mime, "audio/") {
			return true
		}
	}
	return false
}

// orig: google3/third_party/jetski/models/model_config/model_config.MergeModelInfoOverride @0x140f3f0e0 pclntab_size=928 conf=high
func MergeModelInfoOverride(dst, override *codeium_common_go_proto.ModelInfo) {
	if dst == nil || override == nil {
		return
	}

	isReplacingBYOMTarget := dst.ModelId == codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_INTERNAL_BYOM &&
		(dst.ModelName == "" ||
			dst.GetModelFeatures().GetSupportedMimeTypes()["*/*"] ||
			dst.ModelName != override.ModelName)

	proto.Merge(dst, override)

	if override.ModelFeatures == nil || dst.ModelFeatures == nil {
		return
	}
	if len(override.ModelFeatures.SupportedMimeTypes) == 0 && !(isReplacingBYOMTarget && override.ModelName != "") {
		return
	}

	if len(override.ModelFeatures.SupportedMimeTypes) > 0 {
		dst.ModelFeatures.SupportedMimeTypes = maps.Clone(override.ModelFeatures.SupportedMimeTypes)
	} else {
		dst.ModelFeatures.SupportedMimeTypes = nil
	}
	dst.ModelFeatures.SupportsImages = proto.Bool(SupportsImages(override))
	dst.ModelFeatures.SupportsPdf = proto.Bool(SupportsPdf(override))
	dst.ModelFeatures.SupportsVideo = proto.Bool(SupportsVideo(override))
}

// orig: google3/third_party/jetski/models/model_config/model_config.ModelDetailsToModelInfo @0x140f3f480 pclntab_size=1984 conf=high
func ModelDetailsToModelInfo(
	modelName string,
	details *v1internal_prediction_service_go_proto.ModelDetails,
) *codeium_common_go_proto.ModelInfo {
	return &codeium_common_go_proto.ModelInfo{
		ModelId:         details.GetModel(),
		IsInternal:      details.GetIsInternal(),
		ModelName:       modelName,
		DisplayName:     details.GetDisplayName(),
		MaxTokens:       details.GetMaxTokens(),
		MaxOutputTokens: details.GetMaxOutputTokens(),
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			SupportsImages:                               proto.Bool(details.GetSupportsImages()),
			SupportsVideo:                                proto.Bool(details.GetSupportsVideo()),
			SupportsPdf:                                  proto.Bool(details.GetSupportsPdf()),
			SupportsThinking:                             proto.Bool(details.GetSupportsThinking()),
			SupportsToolCalls:                            proto.Bool(true),
			SupportsCumulativeContext:                    proto.Bool(details.GetSupportsCumulativeContext()),
			TabJumpPrintLineRange:                        proto.Bool(details.GetTabJumpPrintLineRange()),
			SupportsEstimateTokenCounter:                 proto.Bool(details.GetSupportsEstimateTokenCounter()),
			AddCursorToFindReplaceTarget:                 proto.Bool(details.GetAddCursorToFindReplaceTarget()),
			RequiresLeadInGeneration:                     proto.Bool(details.GetRequiresLeadInGeneration()),
			RequiresNoXmlToolExamples:                    proto.Bool(details.GetRequiresNoXmlToolExamples()),
			SupportedMimeTypes:                           details.GetSupportedMimeTypes(),
			SupportsThoughtCirculation:                   proto.Bool(details.GetSupportsThoughtCirculation()),
			SupportsDeferredToolLoading:                  proto.Bool(details.GetSupportsDeferredToolLoading()),
			SupportsAdaptiveThinking:                     proto.Bool(details.GetSupportsAdaptiveThinking()),
			SupportsModelInfoOverride:                    proto.Bool(details.GetSupportsModelInfoOverride()),
			SupportsMidConversationDeveloperInstructions: proto.Bool(details.GetSupportsMidConversationDeveloperInstructions()),
		},
		ThinkingBudget:      details.GetThinkingBudget(),
		MinThinkingBudget:   details.GetMinThinkingBudget(),
		ThinkingLevel:       details.GetThinkingLevel(),
		ApiProvider:         details.GetApiProvider(),
		ModelProvider:       details.GetModelProvider(),
		ModelType:           codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		PromptTemplaterType: details.GetPromptTemplaterType(),
		ToolFormatterType:   details.GetToolFormatterType(),
		VertexModelId:       details.GetVertexModelId(),
		ModelUrl:            details.GetModelUrl(),
	}
}

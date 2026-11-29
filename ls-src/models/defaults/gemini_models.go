package defaultmodels

import (
	"fmt"

	"google.golang.org/protobuf/proto"
	codeium_common_go_proto "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
)

// ThinkingLevel represents the Gemini thinking level enum matching
// google.cloud.aiplatform.{master,v1beta1}.GenerationConfig.ThinkingConfig.ThinkingLevel.
type ThinkingLevel int32

// UNCERTAIN(const identifier names stripped in PE; numeric values verified from defaultmodels.init glob[0x14c868330], Gemini36Flash..Gemini4Neon, and aiplatform content.proto)
const (
	ThinkingLevelUnspecified ThinkingLevel = 0
	ThinkingLevelLow         ThinkingLevel = 1
	ThinkingLevelMedium      ThinkingLevel = 2
	ThinkingLevelHigh        ThinkingLevel = 3
	ThinkingLevelMinimal     ThinkingLevel = 4
	ThinkingLevelXHigh       ThinkingLevel = 7
)

// thinkingLevelNames maps ThinkingLevel values to their display-name suffix.
// Initialized in defaultmodels.init @0x142551a40..0x142551bae (glob[0x14c868330]).
var thinkingLevelNames = map[ThinkingLevel]string{
	ThinkingLevelMinimal: "Minimal",
	ThinkingLevelLow:     "Low",
	ThinkingLevelMedium:  "Medium",
	ThinkingLevelHigh:    "High",
	ThinkingLevelXHigh:   "XHigh",
}

// orig: google3/third_party/jetski/models/defaults/defaultmodels.Gemini36Flash @0x142557d40 pclntab_size=160 conf=high
func Gemini36Flash(modelName string, thinkingLevel ThinkingLevel) (*codeium_common_go_proto.ModelInfo, error) {
	var modelID codeium_common_go_proto.Model
	switch thinkingLevel {
	case ThinkingLevelLow:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M73
	case ThinkingLevelMedium:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M72
	case ThinkingLevelHigh:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M71
	default:
		return nil, unsupportedThinkingLevel("Gemini 3.6 Flash", thinkingLevel)
	}
	return GeminiModelInfo("Gemini 3.6 Flash", modelName, modelID, thinkingLevel), nil
}

// orig: google3/third_party/jetski/models/defaults/defaultmodels.Gemini37Flash @0x142557de0 pclntab_size=160 conf=high
func Gemini37Flash(modelName string, thinkingLevel ThinkingLevel) (*codeium_common_go_proto.ModelInfo, error) {
	var modelID codeium_common_go_proto.Model
	switch thinkingLevel {
	case ThinkingLevelLow:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M300
	case ThinkingLevelMedium:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M299
	case ThinkingLevelHigh:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M298
	default:
		return nil, unsupportedThinkingLevel("Gemini 3.7 Flash", thinkingLevel)
	}
	return GeminiModelInfo("Gemini 3.7 Flash", modelName, modelID, thinkingLevel), nil
}

// orig: google3/third_party/jetski/models/defaults/defaultmodels.Gemini38Flash @0x142557e80 pclntab_size=160 conf=high
func Gemini38Flash(modelName string, thinkingLevel ThinkingLevel) (*codeium_common_go_proto.ModelInfo, error) {
	var modelID codeium_common_go_proto.Model
	switch thinkingLevel {
	case ThinkingLevelLow:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M320
	case ThinkingLevelMedium:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M319
	case ThinkingLevelHigh:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M318
	default:
		return nil, unsupportedThinkingLevel("Gemini 3.8 Flash", thinkingLevel)
	}
	return GeminiModelInfo("Gemini 3.8 Flash", modelName, modelID, thinkingLevel), nil
}

// orig: google3/third_party/jetski/models/defaults/defaultmodels.Gemini4Argon @0x142557f20 pclntab_size=160 conf=high
func Gemini4Argon(modelName string, thinkingLevel ThinkingLevel) (*codeium_common_go_proto.ModelInfo, error) {
	var modelID codeium_common_go_proto.Model
	switch thinkingLevel {
	case ThinkingLevelLow:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M419
	case ThinkingLevelMedium:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M418
	case ThinkingLevelHigh:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M417
	default:
		return nil, unsupportedThinkingLevel("Gemini 4 Argon", thinkingLevel)
	}
	return GeminiModelInfo("Gemini 4 Argon", modelName, modelID, thinkingLevel), nil
}

// orig: google3/third_party/jetski/models/defaults/defaultmodels.Gemini4Carbon @0x142557fc0 pclntab_size=160 conf=high
func Gemini4Carbon(modelName string, thinkingLevel ThinkingLevel) (*codeium_common_go_proto.ModelInfo, error) {
	var modelID codeium_common_go_proto.Model
	switch thinkingLevel {
	case ThinkingLevelLow:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M438
	case ThinkingLevelMedium:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M437
	case ThinkingLevelHigh:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M427
	default:
		return nil, unsupportedThinkingLevel("Gemini 4 Carbon", thinkingLevel)
	}
	return GeminiModelInfo("Gemini 4 Carbon", modelName, modelID, thinkingLevel), nil
}

// orig: google3/third_party/jetski/models/defaults/defaultmodels.Gemini4Hydrogen @0x142558060 pclntab_size=160 conf=high
func Gemini4Hydrogen(modelName string, thinkingLevel ThinkingLevel) (*codeium_common_go_proto.ModelInfo, error) {
	var modelID codeium_common_go_proto.Model
	switch thinkingLevel {
	case ThinkingLevelLow:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M463
	case ThinkingLevelMedium:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M462
	case ThinkingLevelHigh:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M461
	case ThinkingLevelXHigh:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M464
	default:
		return nil, unsupportedThinkingLevel("Gemini 4 Hydrogen", thinkingLevel)
	}
	return GeminiModelInfo("Gemini 4 Hydrogen", modelName, modelID, thinkingLevel), nil
}

// orig: google3/third_party/jetski/models/defaults/defaultmodels.Gemini4Neon @0x142558100 pclntab_size=160 conf=high
func Gemini4Neon(modelName string, thinkingLevel ThinkingLevel) (*codeium_common_go_proto.ModelInfo, error) {
	var modelID codeium_common_go_proto.Model
	switch thinkingLevel {
	case ThinkingLevelLow:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M465
	case ThinkingLevelMedium:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M466
	case ThinkingLevelHigh:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M467
	case ThinkingLevelXHigh:
		modelID = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M468
	default:
		return nil, unsupportedThinkingLevel("Gemini 4 Neon", thinkingLevel)
	}
	return GeminiModelInfo("Gemini 4 Neon", modelName, modelID, thinkingLevel), nil
}

// orig: google3/third_party/jetski/models/defaults/defaultmodels.GeminiModelInfo @0x1425581a0 pclntab_size=864 conf=high
func GeminiModelInfo(
	displayName string,
	modelName string,
	modelID codeium_common_go_proto.Model,
	thinkingLevel ThinkingLevel,
) *codeium_common_go_proto.ModelInfo {
	fullDisplayName := displayName
	if levelName, ok := thinkingLevelNames[thinkingLevel]; ok {
		fullDisplayName = fmt.Sprintf("%s (%s)", displayName, levelName)
	}
	return &codeium_common_go_proto.ModelInfo{
		ModelId:         modelID,
		ModelType:       codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		ModelName:       modelName,
		DisplayName:     fullDisplayName,
		MaxTokens:       1048576,
		MaxOutputTokens: 65536,
		ThinkingLevel:   int32(thinkingLevel),
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsPdf:        proto.Bool(true),
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
	}
}

// orig: google3/third_party/jetski/models/defaults/defaultmodels.unsupportedThinkingLevel @0x142558500 pclntab_size=224 conf=high
func unsupportedThinkingLevel(displayName string, thinkingLevel ThinkingLevel) error {
	return fmt.Errorf("%s doesn't support thinking level %d", displayName, thinkingLevel)
}

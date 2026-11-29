package geminimodels

import (
	"fmt"

	"google.golang.org/protobuf/proto"
	codeium_common_go_proto "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
)

// ThinkingLevel mirrors google3/third_party/jetski/models/defaults/defaultmodels.ThinkingLevel.
type ThinkingLevel int32

const (
	ThinkingLevelLow     ThinkingLevel = 1
	ThinkingLevelMedium  ThinkingLevel = 2
	ThinkingLevelHigh    ThinkingLevel = 3
	ThinkingLevelMinimal ThinkingLevel = 4
	ThinkingLevelXHigh   ThinkingLevel = 7
)

var thinkingLevelDisplayNames = map[ThinkingLevel]string{
	ThinkingLevelMinimal: "Minimal",
	ThinkingLevelLow:     "Low",
	ThinkingLevelMedium:  "Medium",
	ThinkingLevelHigh:    "High",
	ThinkingLevelXHigh:   "XHigh",
}

// geminiAllSupportedMimeTypes mirrors defaultmodels glob[0x14c868328] (56 entries:
// union of image, text, audio, video, pdf, and office MIME type maps initialized in
// defaultmodels.init @0x142551700 and defaultmodels.map.init.0..3).
var geminiAllSupportedMimeTypes = map[string]bool{
	// map.init.0 (image / jpeg2000)
	"image/png":                 true,
	"image/jpeg":                true,
	"image/webp":                true,
	"image/heic":                true,
	"image/heif":                true,
	"video/jpeg2000":            true,
	"video/videoframe/jpeg2000": true,
	// map.init.1 (text / code)
	"text/plain":                true,
	"text/html":                 true,
	"text/css":                  true,
	"text/javascript":           true,
	"application/x-javascript":  true,
	"text/x-typescript":         true,
	"application/x-typescript":  true,
	"text/csv":                  true,
	"text/markdown":             true,
	"text/x-python":             true,
	"text/x-python-script":      true,
	"application/x-python-code": true,
	"application/json":          true,
	"application/x-ipynb+json":  true,
	"text/xml":                  true,
	"application/rtf":           true,
	"text/rtf":                  true,
	"video/text/timestamp":      true,
	// map.init.2 (audio)
	"audio/wav":              true,
	"audio/x-wav":            true,
	"audio/wave":             true,
	"audio/vnd.wave":         true,
	"audio/mp3":              true,
	"audio/m4a":              true,
	"audio/x-m4a":            true,
	"audio/mp4":              true,
	"audio/webm":             true,
	"audio/aac":              true,
	"audio/ogg":              true,
	"audio/flac":             true,
	"audio/opus":             true,
	"audio/mpeg":             true,
	"audio/l16":              true,
	"audio/amr":              true,
	"video/audio/s16le":      true,
	"video/audio/wav":        true,
	"audio/webm;codecs=opus": true,
	// video
	"video/webm": true,
	"video/mp4":  true,
	// pdf
	"application/pdf": true,
	// map.init.3 (office documents)
	"application/vnd.openxmlformats-officedocument.wordprocessingml.document":   true,
	"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":         true,
	"application/vnd.openxmlformats-officedocument.presentationml.presentation": true,
	"application/msword":                                  true,
	"application/vnd.ms-excel":                            true,
	"application/vnd.ms-powerpoint":                       true,
	"application/vnd.oasis.opendocument.text":             true,
	"application/vnd.oasis.opendocument.spreadsheet":      true,
	"application/vnd.oasis.opendocument.presentation":     true,
}

func standardGeminiFeatures(supportsThinking, supportsOverride bool) *codeium_common_go_proto.ModelFeatures {
	f := &codeium_common_go_proto.ModelFeatures{
		ZeroShotCapable:    proto.Bool(true),
		SupportsImages:     proto.Bool(true),
		SupportsPdf:        proto.Bool(true),
		SupportsVideo:      proto.Bool(true),
		SupportedMimeTypes: geminiAllSupportedMimeTypes,
		SupportsToolCalls:  proto.Bool(true),
	}
	if supportsThinking {
		f.SupportsThinking = proto.Bool(true)
	}
	if supportsOverride {
		f.SupportsModelInfoOverride = proto.Bool(true)
	}
	return f
}

// defaultGeminiModelInfo mirrors defaultmodels.GeminiModelInfo (@0x1425581a0).
func defaultGeminiModelInfo(
	displayName string,
	modelName string,
	modelID codeium_common_go_proto.Model,
	thinkingLevel ThinkingLevel,
) *codeium_common_go_proto.ModelInfo {
	if label, ok := thinkingLevelDisplayNames[thinkingLevel]; ok {
		displayName = fmt.Sprintf("%s (%s)", displayName, label)
	}
	return &codeium_common_go_proto.ModelInfo{
		ModelId:           modelID,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		ModelName:         modelName,
		DisplayName:       displayName,
		MaxTokens:         1048576,
		MaxOutputTokens:   65536,
		ThinkingLevel:     int32(thinkingLevel),
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ModelFeatures:     standardGeminiFeatures(true, false),
	}
}

// Sibling-package hooks for google3/third_party/jetski/models/defaults/defaultmodels
// (not yet restored in ls-src/models/defaults). Initialized with the verified Gemini
// entries from defaultmodels.ModelInfos (@0x14c77d7a0) and defaultmodels.GeminiModelInfo
// (@0x1425581a0) so geminimodels operates identically standalone and can be swapped to
// direct imports once defaultmodels is restored.
var (
	// GeminiModelInfoFn hooks defaultmodels.GeminiModelInfo (@0x1425581a0).
	GeminiModelInfoFn = defaultGeminiModelInfo

	// DefaultModelInfos hooks defaultmodels.ModelInfos (glob[0x14c77d7a0]).
	DefaultModelInfos = []*codeium_common_go_proto.ModelInfo{
		{
			ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH,
			ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
			ModelName:         "gemini-2.5-flash",
			MaxTokens:         1048576,
			MaxOutputTokens:   65535,
			ThinkingBudget:    1024,
			ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
			ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
			ModelFeatures:     standardGeminiFeatures(false, false),
		},
		{
			ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M18,
			ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
			ModelName:         "gemini-3-flash-preview",
			MaxTokens:         1048576,
			MaxOutputTokens:   65535,
			ThinkingBudget:    -1,
			ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
			ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
			ModelFeatures:     standardGeminiFeatures(true, false),
		},
		{
			ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M36,
			ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
			ModelName:         "gemini-3.1-pro-low-thinking",
			DisplayName:       "Gemini 3.1 Pro",
			MaxTokens:         1048576,
			MaxOutputTokens:   65535,
			ThinkingBudget:    1024,
			ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
			ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
			ModelFeatures:     standardGeminiFeatures(true, false),
		},
		{
			ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M37,
			ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
			ModelName:         "gemini-api:/models/snowball",
			DisplayName:       "Gemini 3.1 Pro (High)",
			MaxTokens:         1048576,
			MaxOutputTokens:   65535,
			ThinkingBudget:    -1,
			ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
			ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
			ModelFeatures:     standardGeminiFeatures(true, false),
		},
		{
			ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH_LITE,
			ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
			ModelName:         "gemini-2.5-flash-lite",
			MaxTokens:         1048576,
			MaxOutputTokens:   8192,
			ThinkingBudget:    1024,
			ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
			ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
			ModelFeatures:     standardGeminiFeatures(false, false),
		},
		{
			ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
			ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
			ModelName:         "gemini-2.5-pro-windsurf",
			MaxTokens:         1048576,
			MaxOutputTokens:   65535,
			ThinkingBudget:    1024,
			MinThinkingBudget: 128,
			ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
			ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
			ModelFeatures:     standardGeminiFeatures(true, true),
		},
		{
			ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_RIFTRUNNER,
			ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
			ModelName:         "gemini-3-pro-preview",
			MaxTokens:         1048576,
			MaxOutputTokens:   65535,
			ThinkingBudget:    1024,
			ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
			ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
			ModelFeatures:     standardGeminiFeatures(true, false),
		},
		{
			ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH_IMAGE_PREVIEW,
			ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
			ModelName:         "gemini-2.5-flash-image-preview",
			MaxTokens:         32768,
			MaxOutputTokens:   32768,
			ThinkingBudget:    1024,
			ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
			ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
			ModelFeatures: &codeium_common_go_proto.ModelFeatures{
				ZeroShotCapable: proto.Bool(true),
				SupportsImages:  proto.Bool(true),
			},
		},
		{
			ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M21,
			ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
			ModelName:         "gemini-3.1-flash-image",
			DisplayName:       "Gemini 3.1 Flash Image",
			MaxTokens:         65536,
			MaxOutputTokens:   65536,
			ThinkingBudget:    1024,
			ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
			ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
			ModelFeatures: &codeium_common_go_proto.ModelFeatures{
				ZeroShotCapable:    proto.Bool(true),
				SupportsImages:     proto.Bool(true),
				SupportedMimeTypes: geminiAllSupportedMimeTypes,
			},
		},
		{
			ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M50,
			ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
			ModelName:         "gemini-3.1-flash-lite-preview",
			DisplayName:       "Gemini 3.1 Flash Lite",
			MaxTokens:         1048576,
			MaxOutputTokens:   65536,
			ThinkingBudget:    -1,
			ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
			ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
			ModelFeatures:     standardGeminiFeatures(true, false),
		},
		{
			ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M9,
			ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
			ModelName:         "gemini-3-pro-image",
			MaxTokens:         1048576,
			MaxOutputTokens:   65535,
			ThinkingBudget:    -1,
			ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
			ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
			ModelFeatures:     standardGeminiFeatures(false, false),
		},
		{
			ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M149,
			ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
			ModelName:         "gemini-3.5-flash",
			MaxTokens:         1048576,
			MaxOutputTokens:   65536,
			ThinkingBudget:    10000,
			ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
			ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
			ModelFeatures:     standardGeminiFeatures(true, false),
		},
		{
			ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M20,
			ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
			ModelName:         "gemini-3.5-flash-low",
			DisplayName:       "Gemini 3.5 Flash",
			MaxTokens:         1048576,
			MaxOutputTokens:   65536,
			ThinkingBudget:    4000,
			ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
			ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
			ModelFeatures:     standardGeminiFeatures(true, false),
		},
		{
			ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M187,
			ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
			ModelName:         "gemini-3.5-flash-extra-low",
			MaxTokens:         1048576,
			MaxOutputTokens:   65536,
			ThinkingBudget:    1000,
			ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
			ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
			ModelFeatures:     standardGeminiFeatures(true, false),
		},
		defaultGeminiModelInfo("Gemini 3.6 Flash", "gemini-3.6-flash-high", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M71, ThinkingLevelHigh),
		defaultGeminiModelInfo("Gemini 3.6 Flash", "gemini-3.6-flash-medium", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M72, ThinkingLevelMedium),
		defaultGeminiModelInfo("Gemini 3.6 Flash", "gemini-3.6-flash-low", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M73, ThinkingLevelLow),
		{
			ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M196,
			ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
			ModelName:         "gemini-3.6-flash",
			DisplayName:       "Gemini 3.6 Flash",
			MaxTokens:         1048576,
			MaxOutputTokens:   65536,
			ThinkingLevel:     int32(ThinkingLevelHigh),
			ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
			ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
			ModelFeatures:     standardGeminiFeatures(true, false),
		},
		defaultGeminiModelInfo("Gemini 3.7 Flash", "gemini-3.7-flash-low", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M300, ThinkingLevelLow),
		defaultGeminiModelInfo("Gemini 3.7 Flash", "gemini-3.7-flash-medium", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M299, ThinkingLevelMedium),
		defaultGeminiModelInfo("Gemini 3.7 Flash", "gemini-3.7-flash-high", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M298, ThinkingLevelHigh),
		defaultGeminiModelInfo("Gemini 3.8 Flash", "gemini-3.8-flash-low", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M320, ThinkingLevelLow),
		defaultGeminiModelInfo("Gemini 3.8 Flash", "gemini-3.8-flash-medium", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M319, ThinkingLevelMedium),
		defaultGeminiModelInfo("Gemini 3.8 Flash", "gemini-3.8-flash-high", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M318, ThinkingLevelHigh),
		defaultGeminiModelInfo("Gemini 4 Argon", "gemini-4-argon-low", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M419, ThinkingLevelLow),
		defaultGeminiModelInfo("Gemini 4 Argon", "gemini-4-argon-medium", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M418, ThinkingLevelMedium),
		defaultGeminiModelInfo("Gemini 4 Argon", "gemini-4-argon-high", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M417, ThinkingLevelHigh),
		defaultGeminiModelInfo("Gemini 4 Carbon", "gemini-4-carbon-low", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M438, ThinkingLevelLow),
		defaultGeminiModelInfo("Gemini 4 Carbon", "gemini-4-carbon-medium", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M437, ThinkingLevelMedium),
		defaultGeminiModelInfo("Gemini 4 Carbon", "gemini-4-carbon-high", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M427, ThinkingLevelHigh),
		defaultGeminiModelInfo("Gemini 4 Hydrogen", "gemini-4-hydrogen-low", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M463, ThinkingLevelLow),
		defaultGeminiModelInfo("Gemini 4 Hydrogen", "gemini-4-hydrogen-medium", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M462, ThinkingLevelMedium),
		defaultGeminiModelInfo("Gemini 4 Hydrogen", "gemini-4-hydrogen-high", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M461, ThinkingLevelHigh),
		defaultGeminiModelInfo("Gemini 4 Hydrogen", "gemini-4-hydrogen-xhigh", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M464, ThinkingLevelXHigh),
		defaultGeminiModelInfo("Gemini 4 Neon", "gemini-4-neon-low", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M465, ThinkingLevelLow),
		defaultGeminiModelInfo("Gemini 4 Neon", "gemini-4-neon-medium", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M466, ThinkingLevelMedium),
		defaultGeminiModelInfo("Gemini 4 Neon", "gemini-4-neon-high", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M467, ThinkingLevelHigh),
		defaultGeminiModelInfo("Gemini 4 Neon", "gemini-4-neon-xhigh", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M468, ThinkingLevelXHigh),
		{
			ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M59,
			IsInternal:        true,
			ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
			ModelName:         "gemini-for-google-3.1-flash",
			DisplayName:       "Gemini for Google 3.1 Flash",
			MaxTokens:         1048576,
			MaxOutputTokens:   65536,
			ThinkingBudget:    -1,
			ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
			ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
			ModelFeatures:     standardGeminiFeatures(true, false),
		},
	}
)

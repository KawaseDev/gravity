package defaultmodels

import (
	"google.golang.org/protobuf/proto"
	codeium_common_go_proto "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
)

// orig: google3/third_party/jetski/models/defaults/defaultmodels.init @0x142551700 pclntab_size=22912 conf=high
// Folded compiler artifacts:
//   - google3/third_party/jetski/models/defaults/defaultmodels.map.init.0 @0x142557080 pclntab_size=320 (imageMimeTypes, glob[0x14c8682f0])
//   - google3/third_party/jetski/models/defaults/defaultmodels.map.init.1 @0x1425571c0 pclntab_size=704 (textMimeTypes, glob[0x14c8682f8])
//   - google3/third_party/jetski/models/defaults/defaultmodels.map.init.2 @0x142557480 pclntab_size=736 (audioMimeTypes, glob[0x14c868300])
//   - google3/third_party/jetski/models/defaults/defaultmodels.map.init.3 @0x142557760 pclntab_size=416 (officeDocMimeTypes, glob[0x14c868318])
var (
	// glob[0x14c8682f0] (initialized by map.init.0)
	imageMimeTypes = map[string]bool{
		"image/png":                 true,
		"image/jpeg":                true,
		"image/webp":                true,
		"image/heic":                true,
		"image/heif":                true,
		"video/jpeg2000":            true,
		"video/videoframe/jpeg2000": true,
	}

	// glob[0x14c8682f8] (initialized by map.init.1)
	textMimeTypes = map[string]bool{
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
	}

	// glob[0x14c868300] (initialized by map.init.2)
	audioMimeTypes = map[string]bool{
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
	}

	// glob[0x14c868308] (initialized inline in init)
	videoMimeTypes = map[string]bool{
		"video/webm": true,
		"video/mp4":  true,
	}

	// glob[0x14c868310] (initialized inline in init)
	pdfMimeTypes = map[string]bool{
		"application/pdf": true,
	}

	// glob[0x14c868318] (initialized by map.init.3)
	officeDocMimeTypes = map[string]bool{
		"application/vnd.openxmlformats-officedocument.wordprocessingml.document":   true,
		"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":         true,
		"application/vnd.openxmlformats-officedocument.presentationml.presentation": true,
		"application/msword":                              true,
		"application/vnd.ms-excel":                        true,
		"application/vnd.ms-powerpoint":                   true,
		"application/vnd.oasis.opendocument.text":         true,
		"application/vnd.oasis.opendocument.spreadsheet":  true,
		"application/vnd.oasis.opendocument.presentation": true,
	}

	// VertexSupportedMimeTypes contains the Gemini MIME types accepted by Vertex AI
	// (image, text, audio, video, and PDF, excluding Office document types).
	// UNCERTAIN(exported global identifier name stripped in PE; glob[0x14c868320] referenced by codeassistclient.buildDefaultAvailableModels)
	VertexSupportedMimeTypes = mergeMimeTypeMaps(
		imageMimeTypes,
		textMimeTypes,
		audioMimeTypes,
		videoMimeTypes,
		pdfMimeTypes,
	)

	// glob[0x14c868328]: full Gemini MIME type set (VertexSupportedMimeTypes + officeDocMimeTypes).
	geminiSupportedMimeTypes = mergeMimeTypeMaps(
		VertexSupportedMimeTypes,
		officeDocMimeTypes,
	)
)

// orig: google3/third_party/jetski/models/defaults/defaultmodels.mergeMimeTypeMaps (inlined into init) conf=high
func mergeMimeTypeMaps(maps ...map[string]bool) map[string]bool {
	merged := make(map[string]bool)
	for _, m := range maps {
		for k, v := range m {
			merged[k] = v
		}
	}
	return merged
}

// orig: google3/third_party/jetski/models/defaults/defaultmodels.must (inlined into init) conf=high
func must(info *codeium_common_go_proto.ModelInfo, err error) *codeium_common_go_proto.ModelInfo {
	if err != nil {
		panic(err)
	}
	return info
}

// ModelInfos is the static catalog of default model definitions (glob[0x14c77d7a0], 88 entries).
var ModelInfos = []*codeium_common_go_proto.ModelInfo{
	// [0] @ 0x14c7e2d68
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_UNSPECIFIED,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_INTERNAL,
		ModelName:         "unspecified",
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ModelFeatures:     &codeium_common_go_proto.ModelFeatures{},
	},
	// [1] @ 0x14c7e2e58
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gemini-2.5-flash",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
		},
	},
	// [2] @ 0x14c7e2f48
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M18,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gemini-3-flash-preview",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    -1,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
	},
	// [3] @ 0x14c7e3038
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M36,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gemini-3.1-pro-low-thinking",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		DisplayName:       "Gemini 3.1 Pro",
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
	},
	// [4] @ 0x14c7e3128
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M37,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gemini-api:/models/snowball",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    -1,
		DisplayName:       "Gemini 3.1 Pro (High)",
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
	},
	// [5] @ 0x14c7e3218
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH_THINKING,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gemini-2.5-flash-1p-thoughts",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
	},
	// [6] @ 0x14c7e3308
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH_THINKING_TOOLS,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gemini-2.5-flash-1p-thoughts",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
	},
	// [7] @ 0x14c7e33f8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH_LITE,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gemini-2.5-flash-lite",
		MaxOutputTokens:   8192,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
		},
	},
	// [8] @ 0x14c7e34e8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gemini-2.5-pro-windsurf",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		MinThinkingBudget: 128,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:           proto.Bool(true),
			SupportsImages:            proto.Bool(true),
			SupportsPdf:               proto.Bool(true),
			SupportsVideo:             proto.Bool(true),
			SupportedMimeTypes:        geminiSupportedMimeTypes,
			SupportsToolCalls:         proto.Bool(true),
			SupportsThinking:          proto.Bool(true),
			SupportsModelInfoOverride: proto.Bool(true),
		},
	},
	// [9] @ 0x14c7e35d8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_PRO_EVAL,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gemini-2.5-pro-windsurf-debug",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    -1,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
	},
	// [10] @ 0x14c7e36c8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_FOR_GOOGLE_2_5_PRO,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gemini-for-google-2p5-pro",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
	},
	// [11] @ 0x14c7e37b8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_NEMOSREEF,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "nemosreef",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
	},
	// [12] @ 0x14c7e38a8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_HORIZONDAWN,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         131072,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "horizondawn",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
	},
	// [13] @ 0x14c7e3998
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_PUREPRISM,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         131072,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "pureprism",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
	},
	// [14] @ 0x14c7e3a88
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_GENTLEISLAND,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gentleisland",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
	},
	// [15] @ 0x14c7e3b78
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_ORIONFIRE,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "orionfire",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
	},
	// [16] @ 0x14c7e3c68
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_COSMICFORGE,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "cosmicforge",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
	},
	// [17] @ 0x14c7e3d58
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_RIFTRUNNER_THINKING_LOW,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gemini-3-pro-preview",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    256,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:           proto.Bool(true),
			SupportsImages:            proto.Bool(true),
			SupportsPdf:               proto.Bool(true),
			SupportsVideo:             proto.Bool(true),
			SupportedMimeTypes:        geminiSupportedMimeTypes,
			SupportsToolCalls:         proto.Bool(true),
			SupportsThinking:          proto.Bool(true),
			SupportsModelInfoOverride: proto.Bool(true),
		},
	},
	// [18] @ 0x14c7e3e48
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_RIFTRUNNER_THINKING_HIGH,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gemini-3-pro-preview",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    -1,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:           proto.Bool(true),
			SupportsImages:            proto.Bool(true),
			SupportsPdf:               proto.Bool(true),
			SupportsVideo:             proto.Bool(true),
			SupportedMimeTypes:        geminiSupportedMimeTypes,
			SupportsToolCalls:         proto.Bool(true),
			SupportsThinking:          proto.Bool(true),
			SupportsModelInfoOverride: proto.Bool(true),
		},
	},
	// [19] @ 0x14c7e3f38
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_RIFTRUNNER,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gemini-3-pro-preview",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
	},
	// [20] @ 0x14c7e4028
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_INFINITYJET,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "infinityjet",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
	},
	// [21] @ 0x14c7e4118
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_INFINITYBLOOM,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "infinitybloom",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
	},
	// [22] @ 0x14c7e4208
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_TRAINING_POLICY,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1000000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "policy://gemini_default",
		MaxOutputTokens:   65536,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    -1,
		ToolResponseKey:   "result",
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:           proto.Bool(true),
			SupportsImages:            proto.Bool(true),
			SupportsToolCalls:         proto.Bool(true),
			SupportsThinking:          proto.Bool(true),
			SupportsModelInfoOverride: proto.Bool(true),
		},
	},
	// [23] @ 0x14c7e42f8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_EXAMPLE_GEMAX_SAMPLER,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1000000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "policy://gemax_sampler",
		MaxOutputTokens:   65536,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    -1,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:           proto.Bool(true),
			SupportsImages:            proto.Bool(true),
			SupportsPdf:               proto.Bool(true),
			SupportsVideo:             proto.Bool(true),
			SupportedMimeTypes:        geminiSupportedMimeTypes,
			SupportsToolCalls:         proto.Bool(true),
			SupportsThinking:          proto.Bool(true),
			SupportsModelInfoOverride: proto.Bool(true),
		},
	},
	// [24] @ 0x14c7e43e8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_INTERNAL_BYOM,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1000000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		MaxOutputTokens:   65536,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    -1,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:           proto.Bool(true),
			SupportsImages:            proto.Bool(true),
			SupportsPdf:               proto.Bool(true),
			SupportedMimeTypes:        map[string]bool{"*/*": true},
			SupportsToolCalls:         proto.Bool(true),
			SupportsThinking:          proto.Bool(true),
			SupportsModelInfoOverride: proto.Bool(true),
		},
	},
	// [25] @ 0x14c7e44d8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_INTERNAL_TAB_FLASH_LITE,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         16384,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_EVERGREEN,
		ModelName:         "evergreen://blade:gdm-aip-fastpath-agent-generate-service-prod/lmroot-v3-text-uniserve:/gdm-jetski/jetski-tab-v3xs",
		MaxOutputTokens:   2048,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_XML,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:              proto.Bool(true),
			SupportsImages:               proto.Bool(false),
			SupportsToolCalls:            proto.Bool(true),
			SupportsCumulativeContext:    proto.Bool(true),
			SupportsThinking:             proto.Bool(false),
			SupportsEstimateTokenCounter: proto.Bool(true),
			RequiresLeadInGeneration:     proto.Bool(true),
			RequiresNoXmlToolExamples:    proto.Bool(true),
		},
	},
	// [26] @ 0x14c7e45c8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_INTERNAL_TAB_JUMP_FLASH_LITE,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         16384,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_EVERGREEN,
		ModelName:         "evergreen://blade:gdm-aip-fastpath-agent-generate-service-prod/lmroot-v3-text-uniserve:/gdm-jetski/jetski-tab-jump-v3xs",
		MaxOutputTokens:   2048,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_XML,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:              proto.Bool(true),
			SupportsImages:               proto.Bool(false),
			SupportsToolCalls:            proto.Bool(true),
			SupportsCumulativeContext:    proto.Bool(true),
			TabJumpPrintLineRange:        proto.Bool(true),
			SupportsThinking:             proto.Bool(false),
			SupportsEstimateTokenCounter: proto.Bool(true),
			AddCursorToFindReplaceTarget: proto.Bool(true),
			RequiresLeadInGeneration:     proto.Bool(true),
			RequiresNoXmlToolExamples:    proto.Bool(true),
		},
	},
	// [27] @ 0x14c7e46b8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH_IMAGE_PREVIEW,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         32768,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gemini-2.5-flash-image-preview",
		MaxOutputTokens:   32768,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable: proto.Bool(true),
			SupportsImages:  proto.Bool(true),
		},
	},
	// [28] @ 0x14c7e47a8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M21,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         65536,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gemini-3.1-flash-image",
		MaxOutputTokens:   65536,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		DisplayName:       "Gemini 3.1 Flash Image",
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
		},
	},
	// [29] @ 0x14c7e4898
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_COMPUTER_USE_EXPERIMENTAL,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "rev19-uic3-1p",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:   proto.Bool(true),
			SupportsImages:    proto.Bool(true),
			SupportsPdf:       proto.Bool(true),
			SupportsToolCalls: proto.Bool(true),
			SupportsThinking:  proto.Bool(true),
		},
	},
	// [30] @ 0x14c7e4988
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_RAINSONG,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "rainsong",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:   proto.Bool(true),
			SupportsImages:    proto.Bool(true),
			SupportsVideo:     proto.Bool(true),
			SupportsToolCalls: proto.Bool(true),
		},
	},
	// [31] @ 0x14c7e4a78
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_JARVIS_PROXY,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "proxy-jarvis",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:   proto.Bool(true),
			SupportsImages:    proto.Bool(true),
			SupportsVideo:     proto.Bool(true),
			SupportsToolCalls: proto.Bool(true),
		},
	},
	// [32] @ 0x14c7e4b68
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_GOOGLE_JARVIS_V4S,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "orionfire;/aistudio/gemini-v4s-jarvis-sc",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:   proto.Bool(true),
			SupportsImages:    proto.Bool(true),
			SupportsVideo:     proto.Bool(true),
			SupportsToolCalls: proto.Bool(true),
		},
	},
	// [33] @ 0x14c7e4c58
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M50,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gemini-3.1-flash-lite-preview",
		MaxOutputTokens:   65536,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    -1,
		DisplayName:       "Gemini 3.1 Flash Lite",
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
	},
	// [34] @ 0x14c7e4d48
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M9,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gemini-3-pro-image",
		MaxOutputTokens:   65535,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    -1,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
		},
	},
	// [35] @ 0x14c7e4e38
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M149,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gemini-3.5-flash",
		MaxOutputTokens:   65536,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    10000,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
	},
	// [36] @ 0x14c7e4f28
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M20,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gemini-3.5-flash-low",
		MaxOutputTokens:   65536,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    4000,
		DisplayName:       "Gemini 3.5 Flash",
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
	},
	// [37] @ 0x14c7e5018
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M187,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gemini-3.5-flash-extra-low",
		MaxOutputTokens:   65536,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1000,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
	},
	// [38]
	must(Gemini36Flash("gemini-3.6-flash-high", ThinkingLevelHigh)),
	// [39]
	must(Gemini36Flash("gemini-3.6-flash-medium", ThinkingLevelMedium)),
	// [40]
	must(Gemini36Flash("gemini-3.6-flash-low", ThinkingLevelLow)),
	// [41] @ 0x14c7e5108
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M196,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gemini-3.6-flash",
		MaxOutputTokens:   65536,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingLevel:     3,
		DisplayName:       "Gemini 3.6 Flash",
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
	},
	// [42]
	must(Gemini37Flash("gemini-3.7-flash-low", ThinkingLevelLow)),
	// [43]
	must(Gemini37Flash("gemini-3.7-flash-medium", ThinkingLevelMedium)),
	// [44]
	must(Gemini37Flash("gemini-3.7-flash-high", ThinkingLevelHigh)),
	// [45]
	must(Gemini38Flash("gemini-3.8-flash-low", ThinkingLevelLow)),
	// [46]
	must(Gemini38Flash("gemini-3.8-flash-medium", ThinkingLevelMedium)),
	// [47]
	must(Gemini38Flash("gemini-3.8-flash-high", ThinkingLevelHigh)),
	// [48]
	must(Gemini4Argon("gemini-4-argon-low", ThinkingLevelLow)),
	// [49]
	must(Gemini4Argon("gemini-4-argon-medium", ThinkingLevelMedium)),
	// [50]
	must(Gemini4Argon("gemini-4-argon-high", ThinkingLevelHigh)),
	// [51]
	must(Gemini4Carbon("gemini-4-carbon-low", ThinkingLevelLow)),
	// [52]
	must(Gemini4Carbon("gemini-4-carbon-medium", ThinkingLevelMedium)),
	// [53]
	must(Gemini4Carbon("gemini-4-carbon-high", ThinkingLevelHigh)),
	// [54]
	must(Gemini4Hydrogen("gemini-4-hydrogen-low", ThinkingLevelLow)),
	// [55]
	must(Gemini4Hydrogen("gemini-4-hydrogen-medium", ThinkingLevelMedium)),
	// [56]
	must(Gemini4Hydrogen("gemini-4-hydrogen-high", ThinkingLevelHigh)),
	// [57]
	must(Gemini4Hydrogen("gemini-4-hydrogen-xhigh", ThinkingLevelXHigh)),
	// [58]
	must(Gemini4Neon("gemini-4-neon-low", ThinkingLevelLow)),
	// [59]
	must(Gemini4Neon("gemini-4-neon-medium", ThinkingLevelMedium)),
	// [60]
	must(Gemini4Neon("gemini-4-neon-high", ThinkingLevelHigh)),
	// [61]
	must(Gemini4Neon("gemini-4-neon-xhigh", ThinkingLevelXHigh)),
	// [62] @ 0x14c7e51f8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M59,
		IsInternal:        true,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1048576,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "gemini-for-google-3.1-flash",
		MaxOutputTokens:   65536,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    -1,
		DisplayName:       "Gemini for Google 3.1 Flash",
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:    proto.Bool(true),
			SupportsImages:     proto.Bool(true),
			SupportsPdf:        proto.Bool(true),
			SupportsVideo:      proto.Bool(true),
			SupportedMimeTypes: geminiSupportedMimeTypes,
			SupportsToolCalls:  proto.Bool(true),
			SupportsThinking:   proto.Bool(true),
		},
	},
	// [63] @ 0x14c7e52e8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_CLAUDE_4_SONNET,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         200000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-sonnet-4@20250514",
		MaxOutputTokens:   64000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:   proto.Bool(true),
			SupportsImages:    proto.Bool(true),
			SupportsToolCalls: proto.Bool(true),
		},
	},
	// [64] @ 0x14c7e53d8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_CLAUDE_4_SONNET_THINKING,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         200000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-sonnet-4@20250514",
		MaxOutputTokens:   64000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:          proto.Bool(true),
			SupportsImages:           proto.Bool(true),
			SupportsToolCalls:        proto.Bool(true),
			DoesNotSupportToolChoice: proto.Bool(true),
			SupportsThinking:         proto.Bool(true),
		},
	},
	// [65] @ 0x14c7e54c8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_CLAUDE_4_5_SONNET,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         200000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-sonnet-4-5@20250929",
		MaxOutputTokens:   64000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:   proto.Bool(true),
			SupportsImages:    proto.Bool(true),
			SupportsToolCalls: proto.Bool(true),
		},
	},
	// [66] @ 0x14c7e55b8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_CLAUDE_4_5_SONNET_THINKING,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         200000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-sonnet-4-5@20250929",
		MaxOutputTokens:   64000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:           proto.Bool(true),
			SupportsImages:            proto.Bool(true),
			SupportsToolCalls:         proto.Bool(true),
			DoesNotSupportToolChoice:  proto.Bool(true),
			SupportsThinking:          proto.Bool(true),
			SupportsModelInfoOverride: proto.Bool(true),
		},
	},
	// [67] @ 0x14c7e56a8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_CLAUDE_4_5_HAIKU,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         200000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-haiku-4-5@20251001",
		MaxOutputTokens:   64000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:   proto.Bool(true),
			SupportsImages:    proto.Bool(true),
			SupportsToolCalls: proto.Bool(true),
		},
	},
	// [68] @ 0x14c7e5798
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_CLAUDE_4_5_HAIKU_THINKING,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         200000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-haiku-4-5@20251001",
		MaxOutputTokens:   64000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:          proto.Bool(true),
			SupportsImages:           proto.Bool(true),
			SupportsToolCalls:        proto.Bool(true),
			DoesNotSupportToolChoice: proto.Bool(true),
			SupportsThinking:         proto.Bool(true),
		},
	},
	// [69] @ 0x14c7e5888
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_CLAUDE_4_OPUS,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         200000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-opus-4@20250514",
		MaxOutputTokens:   32000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:   proto.Bool(true),
			SupportsImages:    proto.Bool(true),
			SupportsToolCalls: proto.Bool(true),
		},
	},
	// [70] @ 0x14c7e5978
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_CLAUDE_4_OPUS_THINKING,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         200000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-opus-4@20250514",
		MaxOutputTokens:   32000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:          proto.Bool(true),
			SupportsImages:           proto.Bool(true),
			SupportsToolCalls:        proto.Bool(true),
			DoesNotSupportToolChoice: proto.Bool(true),
			SupportsThinking:         proto.Bool(true),
		},
	},
	// [71] @ 0x14c7e5a68
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M11,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         200000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-opus-4-5@20251101",
		MaxOutputTokens:   64000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:   proto.Bool(true),
			SupportsImages:    proto.Bool(true),
			SupportsToolCalls: proto.Bool(true),
		},
	},
	// [72] @ 0x14c7e5b58
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M12,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         200000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-opus-4-5@20251101",
		MaxOutputTokens:   64000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:          proto.Bool(true),
			SupportsImages:           proto.Bool(true),
			SupportsToolCalls:        proto.Bool(true),
			DoesNotSupportToolChoice: proto.Bool(true),
			SupportsThinking:         proto.Bool(true),
		},
	},
	// [73] @ 0x14c7e5c48
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M26,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1000000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-opus-4-6@default",
		MaxOutputTokens:   128000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:          proto.Bool(true),
			SupportsImages:           proto.Bool(true),
			SupportsPdf:              proto.Bool(true),
			SupportsToolCalls:        proto.Bool(true),
			DoesNotSupportToolChoice: proto.Bool(true),
			SupportsThinking:         proto.Bool(true),
			SupportsAdaptiveThinking: proto.Bool(true),
		},
	},
	// [74] @ 0x14c7e5d38
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M35,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1000000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-sonnet-4-6@default",
		MaxOutputTokens:   128000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:          proto.Bool(true),
			SupportsImages:           proto.Bool(true),
			SupportsToolCalls:        proto.Bool(true),
			DoesNotSupportToolChoice: proto.Bool(true),
			SupportsThinking:         proto.Bool(true),
			SupportsAdaptiveThinking: proto.Bool(true),
		},
	},
	// [75] @ 0x14c7e5e28
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M188,
		IsInternal:        true,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         131072,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelName:         "ark-v4xs",
		MaxOutputTokens:   65536,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:   proto.Bool(true),
			SupportsImages:    proto.Bool(true),
			SupportsToolCalls: proto.Bool(true),
			SupportsThinking:  proto.Bool(true),
		},
	},
	// [76] @ 0x14c7e5f18
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M254,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1000000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-opus-4-8@default",
		MaxOutputTokens:   128000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:          proto.Bool(true),
			SupportsImages:           proto.Bool(true),
			SupportsPdf:              proto.Bool(true),
			SupportsToolCalls:        proto.Bool(true),
			DoesNotSupportToolChoice: proto.Bool(true),
			SupportsThinking:         proto.Bool(true),
			SupportsAdaptiveThinking: proto.Bool(true),
		},
	},
	// [77] @ 0x14c7e6008
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M368,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1000000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-opus-5-5@default",
		MaxOutputTokens:   128000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:          proto.Bool(true),
			SupportsImages:           proto.Bool(true),
			SupportsPdf:              proto.Bool(true),
			SupportsToolCalls:        proto.Bool(true),
			DoesNotSupportToolChoice: proto.Bool(true),
			SupportsThinking:         proto.Bool(true),
			SupportsAdaptiveThinking: proto.Bool(true),
		},
	},
	// [78] @ 0x14c7e60f8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M377,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1000000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-sonnet-5-5@default",
		MaxOutputTokens:   128000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    1024,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:          proto.Bool(true),
			SupportsImages:           proto.Bool(true),
			SupportsPdf:              proto.Bool(true),
			SupportsToolCalls:        proto.Bool(true),
			DoesNotSupportToolChoice: proto.Bool(true),
			SupportsThinking:         proto.Bool(true),
			SupportsAdaptiveThinking: proto.Bool(true),
		},
	},
	// [79] @ 0x14c7e61e8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M400,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         250000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-opus-5-5-low",
		MaxOutputTokens:   64000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingLevel:     1,
		ModelProvider:     codeium_common_go_proto.ModelProvider_MODEL_PROVIDER_ANTHROPIC,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:          proto.Bool(true),
			SupportsImages:           proto.Bool(true),
			SupportedMimeTypes:       imageMimeTypes,
			SupportsToolCalls:        proto.Bool(true),
			DoesNotSupportToolChoice: proto.Bool(true),
			SupportsThinking:         proto.Bool(true),
			SupportsAdaptiveThinking: proto.Bool(true),
		},
	},
	// [80] @ 0x14c7e62d8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M401,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         250000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-opus-5-5-medium",
		MaxOutputTokens:   64000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingLevel:     2,
		ModelProvider:     codeium_common_go_proto.ModelProvider_MODEL_PROVIDER_ANTHROPIC,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:          proto.Bool(true),
			SupportsImages:           proto.Bool(true),
			SupportedMimeTypes:       imageMimeTypes,
			SupportsToolCalls:        proto.Bool(true),
			DoesNotSupportToolChoice: proto.Bool(true),
			SupportsThinking:         proto.Bool(true),
			SupportsAdaptiveThinking: proto.Bool(true),
		},
	},
	// [81] @ 0x14c7e63c8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M402,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         250000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-opus-5-5-high",
		MaxOutputTokens:   64000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingLevel:     3,
		ModelProvider:     codeium_common_go_proto.ModelProvider_MODEL_PROVIDER_ANTHROPIC,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:          proto.Bool(true),
			SupportsImages:           proto.Bool(true),
			SupportedMimeTypes:       imageMimeTypes,
			SupportsToolCalls:        proto.Bool(true),
			DoesNotSupportToolChoice: proto.Bool(true),
			SupportsThinking:         proto.Bool(true),
			SupportsAdaptiveThinking: proto.Bool(true),
		},
	},
	// [82] @ 0x14c7e64b8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M406,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         250000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-opus-5-5-max",
		MaxOutputTokens:   64000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingLevel:     200,
		ModelProvider:     codeium_common_go_proto.ModelProvider_MODEL_PROVIDER_ANTHROPIC,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:          proto.Bool(true),
			SupportsImages:           proto.Bool(true),
			SupportedMimeTypes:       imageMimeTypes,
			SupportsToolCalls:        proto.Bool(true),
			DoesNotSupportToolChoice: proto.Bool(true),
			SupportsThinking:         proto.Bool(true),
			SupportsAdaptiveThinking: proto.Bool(true),
		},
	},
	// [83] @ 0x14c7e65a8
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M403,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         250000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-sonnet-5-5-low",
		MaxOutputTokens:   64000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingLevel:     1,
		ModelProvider:     codeium_common_go_proto.ModelProvider_MODEL_PROVIDER_ANTHROPIC,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:          proto.Bool(true),
			SupportsImages:           proto.Bool(true),
			SupportedMimeTypes:       imageMimeTypes,
			SupportsToolCalls:        proto.Bool(true),
			DoesNotSupportToolChoice: proto.Bool(true),
			SupportsThinking:         proto.Bool(true),
			SupportsAdaptiveThinking: proto.Bool(true),
		},
	},
	// [84] @ 0x14c7e6698
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M404,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         250000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-sonnet-5-5-medium",
		MaxOutputTokens:   64000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingLevel:     2,
		ModelProvider:     codeium_common_go_proto.ModelProvider_MODEL_PROVIDER_ANTHROPIC,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:          proto.Bool(true),
			SupportsImages:           proto.Bool(true),
			SupportedMimeTypes:       imageMimeTypes,
			SupportsToolCalls:        proto.Bool(true),
			DoesNotSupportToolChoice: proto.Bool(true),
			SupportsThinking:         proto.Bool(true),
			SupportsAdaptiveThinking: proto.Bool(true),
		},
	},
	// [85] @ 0x14c7e6788
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M405,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         250000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-sonnet-5-5-high",
		MaxOutputTokens:   64000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingLevel:     3,
		ModelProvider:     codeium_common_go_proto.ModelProvider_MODEL_PROVIDER_ANTHROPIC,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:          proto.Bool(true),
			SupportsImages:           proto.Bool(true),
			SupportedMimeTypes:       imageMimeTypes,
			SupportsToolCalls:        proto.Bool(true),
			DoesNotSupportToolChoice: proto.Bool(true),
			SupportsThinking:         proto.Bool(true),
			SupportsAdaptiveThinking: proto.Bool(true),
		},
	},
	// [86] @ 0x14c7e6878
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M407,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         250000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:         "claude-sonnet-5-5-max",
		MaxOutputTokens:   64000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingLevel:     200,
		ModelProvider:     codeium_common_go_proto.ModelProvider_MODEL_PROVIDER_ANTHROPIC,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:          proto.Bool(true),
			SupportsImages:           proto.Bool(true),
			SupportedMimeTypes:       imageMimeTypes,
			SupportsToolCalls:        proto.Bool(true),
			DoesNotSupportToolChoice: proto.Bool(true),
			SupportsThinking:         proto.Bool(true),
			SupportsAdaptiveThinking: proto.Bool(true),
		},
	},
	// [87] @ 0x14c7e6968
	{
		ModelId:           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M250,
		ModelType:         codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT,
		MaxTokens:         1000000,
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_OPENAI_VERTEX,
		ModelName:         "glm-5.2-fp8",
		MaxOutputTokens:   64000,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		ThinkingBudget:    8192,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:   proto.Bool(true),
			SupportsToolCalls: proto.Bool(true),
			SupportsThinking:  proto.Bool(true),
		},
	},
}

// orig: google3/third_party/jetski/models/defaults/defaultmodels.GetModelInfosWithOverride @0x142557900 pclntab_size=1088 conf=high
func GetModelInfosWithOverride(overrideModelName string) []*codeium_common_go_proto.ModelInfo {
	result := append([]*codeium_common_go_proto.ModelInfo{}, ModelInfos...)
	if overrideModelName == "" {
		return result
	}
	for _, info := range result {
		if info.ModelName == overrideModelName {
			return result
		}
	}
	return append(result, &codeium_common_go_proto.ModelInfo{
		ModelId:         codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_INTERNAL_BYOM,
		ModelName:       overrideModelName,
		DisplayName:     overrideModelName,
		MaxTokens:       1000000,
		MaxOutputTokens: 65536,
		ThinkingBudget:  -1,
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			ZeroShotCapable:           proto.Bool(true),
			SupportsImages:            proto.Bool(true),
			SupportsPdf:               proto.Bool(true),
			SupportedMimeTypes:        map[string]bool{"*/*": true},
			SupportsToolCalls:         proto.Bool(true),
			SupportsThinking:          proto.Bool(true),
			SupportsModelInfoOverride: proto.Bool(true),
		},
		ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
	})
}

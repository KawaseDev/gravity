// Package geminimodels restores google3/third_party/jetski/models/geminimodels/geminimodels:
// Gemini model-ID slug normalization, chat/wire model ID mapping, canonical ModelInfo lookup,
// Beyond API URL formatting, ModelDetails conversion, and the built-in Gemini model catalog.
package geminimodels

import (
	"fmt"
	"net/url"
	"strings"

	v1internal_prediction_service_go_proto "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	codeium_common_go_proto "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
)

// Folded compiler artifacts:
//   - google3/third_party/jetski/models/geminimodels/geminimodels.map.init.0 @0x1425585e0 pclntab_size=1824 (chatModelIDs map literal)
//   - google3/third_party/jetski/models/geminimodels/geminimodels.map.init.1 @0x142558d00 pclntab_size=192 (modelSlugToEnum map literal)
//   - google3/third_party/jetski/models/geminimodels/geminimodels.init @0x14255b5c0 pclntab_size=64 (calls map.init.0, map.init.1, and runtime.mapinitnoop for a linker-elided unreferenced map at geminimodels.go:198)
var (
	// chatModelIDs maps thinking-variant catalog model IDs to their upstream wire chat model IDs.
	// Populated at glob[0x14c868838] by map.init.0 (25 entries).
	chatModelIDs = map[string]string{
		"gemini-3.1-pro-low":       "gemini-3.1-pro-preview",
		"gemini-3.1-pro-high":      "gemini-3.1-pro-preview",
		"gemini-3.6-flash-high":    "gemini-3.6-flash",
		"gemini-3.6-flash-medium":  "gemini-3.6-flash",
		"gemini-3.6-flash-low":     "gemini-3.6-flash",
		"gemini-3.7-flash-high":    "gemini-3.7-flash",
		"gemini-3.7-flash-medium":  "gemini-3.7-flash",
		"gemini-3.7-flash-low":     "gemini-3.7-flash",
		"gemini-3.8-flash-high":    "gemini-3.8-flash",
		"gemini-3.8-flash-medium":  "gemini-3.8-flash",
		"gemini-3.8-flash-low":     "gemini-3.8-flash",
		"gemini-4-argon-high":      "gemini-4-argon",
		"gemini-4-argon-medium":    "gemini-4-argon",
		"gemini-4-argon-low":       "gemini-4-argon",
		"gemini-4-carbon-high":     "gemini-4-carbon",
		"gemini-4-carbon-medium":   "gemini-4-carbon",
		"gemini-4-carbon-low":      "gemini-4-carbon",
		"gemini-4-hydrogen-xhigh":  "gemini-4-hydrogen",
		"gemini-4-hydrogen-high":   "gemini-4-hydrogen",
		"gemini-4-hydrogen-medium": "gemini-4-hydrogen",
		"gemini-4-hydrogen-low":    "gemini-4-hydrogen",
		"gemini-4-neon-xhigh":      "gemini-4-neon",
		"gemini-4-neon-high":       "gemini-4-neon",
		"gemini-4-neon-medium":     "gemini-4-neon",
		"gemini-4-neon-low":        "gemini-4-neon",
	}

	// modelSlugToEnum maps Gemini model slugs to canonical codeium_common_go_proto.Model enum IDs.
	// Populated at glob[0x14c868840] by map.init.1 (41 entries from ro_strhdr @0x144ae3770 and int32 @0x144a61020).
	modelSlugToEnum = map[string]codeium_common_go_proto.Model{
		"gemini-3.1-pro-preview":             codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M36,
		"gemini-3.1-pro":                     codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M36,
		"gemini-3.1-pro-low":                 codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M36,
		"gemini-2.5-pro":                     codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
		"gemini-2.5-flash":                   codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH,
		"gemini-3.5-flash":                   codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M20,
		"gemini-3.6-flash":                   codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M196,
		"gemini-3.7-flash-high":              codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M298,
		"gemini-3.7-flash-medium":            codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M299,
		"gemini-3.7-flash-low":               codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M300,
		"gemini-3.7-flash-tiered":            codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M301,
		"gemini-3.7-flash":                   codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M299,
		"gemini-3.8-flash-high":              codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M318,
		"gemini-3.8-flash-medium":            codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M319,
		"gemini-3.8-flash-low":               codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M320,
		"gemini-3.8-flash":                   codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M319,
		"gemini-4-argon-high":                codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M417,
		"gemini-4-argon-medium":              codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M418,
		"gemini-4-argon-low":                 codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M419,
		"gemini-4-argon":                     codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M418,
		"gemini-4-carbon-high":               codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M427,
		"gemini-4-carbon-medium":             codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M437,
		"gemini-4-carbon-low":                codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M438,
		"gemini-4-carbon":                    codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M437,
		"gemini-4-hydrogen-xhigh":            codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M464,
		"gemini-4-hydrogen-high":             codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M461,
		"gemini-4-hydrogen-medium":           codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M462,
		"gemini-4-hydrogen-low":              codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M463,
		"gemini-4-hydrogen":                  codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M462,
		"gemini-4-neon-xhigh":                codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M468,
		"gemini-4-neon-high":                 codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M467,
		"gemini-4-neon-medium":               codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M466,
		"gemini-4-neon-low":                  codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M465,
		"gemini-4-neon":                      codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M467,
		"gemini-3.1-pro-preview-customtools": codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M37,
		"gemini-3.1-flash-lite":              codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M50,
		"gemini-3.5-flash-lite":              codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M198,
		"gemini-3-flash":                     codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M18,
		"gemini-3-flash-preview":             codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M18,
		"gemini-3-pro-preview":               codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_RIFTRUNNER,
		"gemini-for-google-3.1-flash":        codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M59,
	}
)

// ChatModelID resolves a thinking-variant catalog model ID to its wire chat model ID,
// returning modelID unchanged if no alias exists.
//
// orig: google3/third_party/jetski/models/geminimodels/geminimodels.ChatModelID (inlined; geminimodels.go:129) conf=high
func ChatModelID(modelID string) string {
	if chatID, ok := chatModelIDs[modelID]; ok {
		return chatID
	}
	return modelID
}

// orig: google3/third_party/jetski/models/geminimodels/geminimodels.formatBeyondModelURL @0x142558dc0 pclntab_size=480 conf=high
func formatBeyondModelURL(team, slug, bucket string) string {
	if bucket != "" {
		return fmt.Sprintf("beyond-api://%s/%s?bucket=%s", team, slug, url.QueryEscape(bucket))
	}
	return fmt.Sprintf("beyond-api://%s/%s", team, slug)
}

// orig: google3/third_party/jetski/models/geminimodels/geminimodels.extractSlug @0x142558fa0 pclntab_size=416 conf=high
func extractSlug(name string) string {
	if strings.HasPrefix(name, "beyond-api://") {
		rest := strings.TrimPrefix(name, "beyond-api://")
		path := strings.SplitN(rest, "?", 2)[0]
		if idx := strings.LastIndex(path, "/"); idx != -1 && idx < len(path)-1 {
			return path[idx+1:]
		}
	}
	return strings.TrimPrefix(name, "models/")
}

// orig: google3/third_party/jetski/models/geminimodels/geminimodels.lookupCanonicalModelInfo (inlined; geminimodels.go:314) conf=high
func lookupCanonicalModelInfo(model codeium_common_go_proto.Model) *codeium_common_go_proto.ModelInfo {
	for _, info := range DefaultModelInfos {
		if info.GetModelId() == model {
			return info
		}
	}
	return nil
}

// orig: google3/third_party/jetski/models/geminimodels/geminimodels.LookupModelInfo @0x142559140 pclntab_size=768 conf=high
func LookupModelInfo(modelID string) *codeium_common_go_proto.ModelInfo {
	slug := strings.TrimPrefix(extractSlug(modelID), "models/")
	candidates := []string{
		slug,
		strings.TrimSuffix(slug, "-preview"),
	}
	if !strings.HasSuffix(slug, "-preview") {
		candidates = append(candidates, slug+"-preview")
	}

	for _, candidate := range candidates {
		if model, ok := modelSlugToEnum[candidate]; ok {
			if info := lookupCanonicalModelInfo(model); info != nil {
				return info
			}
		}
	}

	for _, candidate := range candidates {
		for _, info := range DefaultModelInfos {
			if info.GetModelName() == candidate {
				return info
			}
		}
	}

	return nil
}

// orig: google3/third_party/jetski/models/geminimodels/geminimodels.MapModel @0x142559440 pclntab_size=2144 conf=high
func MapModel(rawModelID, team, bucket string) *v1internal_prediction_service_go_proto.ModelDetails {
	slug := extractSlug(rawModelID)

	var modelURL string
	if team != "" {
		modelURL = formatBeyondModelURL(team, slug, bucket)
	}

	var (
		model codeium_common_go_proto.Model
		info  *codeium_common_go_proto.ModelInfo
		found bool
	)

	if enumModel, ok := modelSlugToEnum[slug]; ok {
		model = enumModel
		info = lookupCanonicalModelInfo(enumModel)
		found = true
	} else {
		for _, candidate := range DefaultModelInfos {
			if candidate.GetModelName() == slug {
				model = candidate.GetModelId()
				info = candidate
				found = true
				break
			}
		}
	}

	if !found {
		return &v1internal_prediction_service_go_proto.ModelDetails{
			Model:             codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_INTERNAL_BYOM,
			DisplayName:       slug,
			MaxTokens:         1000000,
			MaxOutputTokens:   65536,
			ThinkingBudget:    -1,
			SupportsImages:    true,
			SupportsVideo:     true,
			SupportsPdf:       true,
			SupportsThinking:  true,
			ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
			ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
			ModelUrl:          modelURL,
		}
	}

	displayName := info.GetDisplayName()
	if displayName == "" {
		displayName = slug
	}

	if info == nil {
		return &v1internal_prediction_service_go_proto.ModelDetails{
			Model:             model,
			IsInternal:        true,
			DisplayName:       displayName,
			MaxTokens:         1048576,
			MaxOutputTokens:   65536,
			ThinkingBudget:    -1,
			SupportsImages:    true,
			SupportsVideo:     true,
			SupportsPdf:       true,
			SupportsThinking:  true,
			ApiProvider:       codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
			ToolFormatterType: codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
			ModelUrl:          modelURL,
		}
	}

	features := info.GetModelFeatures()
	mimeTypes := features.GetSupportedMimeTypes()
	return &v1internal_prediction_service_go_proto.ModelDetails{
		Model:                                        model,
		IsInternal:                                   info.GetIsInternal(),
		DisplayName:                                  displayName,
		MaxTokens:                                    info.GetMaxTokens(),
		MaxOutputTokens:                              info.GetMaxOutputTokens(),
		SupportsImages:                               mimeTypes["image/jpeg"] || mimeTypes["image/png"],
		SupportsVideo:                                mimeTypes["video/mp4"],
		SupportsPdf:                                  mimeTypes["application/pdf"],
		SupportsThinking:                             features.GetSupportsThinking(),
		SupportedMimeTypes:                           mimeTypes,
		SupportsCumulativeContext:                    features.GetSupportsCumulativeContext(),
		TabJumpPrintLineRange:                        features.GetTabJumpPrintLineRange(),
		SupportsEstimateTokenCounter:                 features.GetSupportsEstimateTokenCounter(),
		AddCursorToFindReplaceTarget:                 features.GetAddCursorToFindReplaceTarget(),
		RequiresLeadInGeneration:                     features.GetRequiresLeadInGeneration(),
		RequiresNoXmlToolExamples:                    features.GetRequiresNoXmlToolExamples(),
		SupportsThoughtCirculation:                   features.GetSupportsThoughtCirculation(),
		SupportsDeferredToolLoading:                  features.GetSupportsDeferredToolLoading(),
		SupportsAdaptiveThinking:                     features.GetSupportsAdaptiveThinking(),
		SupportsMidConversationDeveloperInstructions: features.GetSupportsMidConversationDeveloperInstructions(),
		ThinkingBudget:                               info.GetThinkingBudget(),
		MinThinkingBudget:                            info.GetMinThinkingBudget(),
		ThinkingLevel:                                info.GetThinkingLevel(),
		ApiProvider:                                  codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelProvider:                                info.GetModelProvider(),
		PromptTemplaterType:                          info.GetPromptTemplaterType(),
		ToolFormatterType:                            info.GetToolFormatterType(),
		VertexModelId:                                info.GetVertexModelId(),
		ModelUrl:                                     modelURL,
	}
}

// orig: google3/third_party/jetski/models/geminimodels/geminimodels.variantDetails (inlined; geminimodels.go:541) conf=high
func variantDetails(model codeium_common_go_proto.Model, displayName string) *v1internal_prediction_service_go_proto.ModelDetails {
	d := details(model)
	d.DisplayName = displayName
	return d
}

// orig: google3/third_party/jetski/models/geminimodels/geminimodels.details @0x142559ca0 pclntab_size=192 conf=high
func details(model codeium_common_go_proto.Model) *v1internal_prediction_service_go_proto.ModelDetails {
	info := lookupCanonicalModelInfo(model)
	if info == nil {
		panic(fmt.Sprintf("geminimodels: model %v is not defined in defaultmodels.ModelInfos; add it to third_party/jetski/models/defaults/default_models.go", model))
	}
	return modelInfoDetails(info)
}

// orig: google3/third_party/jetski/models/geminimodels/geminimodels.neonDetails @0x142559d60 pclntab_size=96 conf=high
func neonDetails(model codeium_common_go_proto.Model, level ThinkingLevel) *v1internal_prediction_service_go_proto.ModelDetails {
	return modelInfoDetails(GeminiModelInfoFn("Gemini 4 Neon", "gemini-4-neon", model, level))
}

// orig: google3/third_party/jetski/models/geminimodels/geminimodels.modelInfoDetails @0x142559dc0 pclntab_size=1408 conf=high
func modelInfoDetails(info *codeium_common_go_proto.ModelInfo) *v1internal_prediction_service_go_proto.ModelDetails {
	features := info.GetModelFeatures()
	return &v1internal_prediction_service_go_proto.ModelDetails{
		Model:                                        info.GetModelId(),
		IsInternal:                                   info.GetIsInternal(),
		DisplayName:                                  info.GetDisplayName(),
		MaxTokens:                                    info.GetMaxTokens(),
		MaxOutputTokens:                              info.GetMaxOutputTokens(),
		SupportsImages:                               features.GetSupportsImages(),
		SupportsVideo:                                features.GetSupportsVideo(),
		SupportsPdf:                                  features.GetSupportsPdf(),
		SupportsThinking:                             features.GetSupportsThinking(),
		SupportedMimeTypes:                           features.GetSupportedMimeTypes(),
		SupportsCumulativeContext:                    features.GetSupportsCumulativeContext(),
		TabJumpPrintLineRange:                        features.GetTabJumpPrintLineRange(),
		SupportsEstimateTokenCounter:                 features.GetSupportsEstimateTokenCounter(),
		AddCursorToFindReplaceTarget:                 features.GetAddCursorToFindReplaceTarget(),
		RequiresLeadInGeneration:                     features.GetRequiresLeadInGeneration(),
		RequiresNoXmlToolExamples:                    features.GetRequiresNoXmlToolExamples(),
		SupportsThoughtCirculation:                   features.GetSupportsThoughtCirculation(),
		SupportsDeferredToolLoading:                  features.GetSupportsDeferredToolLoading(),
		SupportsAdaptiveThinking:                     features.GetSupportsAdaptiveThinking(),
		SupportsMidConversationDeveloperInstructions: features.GetSupportsMidConversationDeveloperInstructions(),
		ThinkingBudget:                               info.GetThinkingBudget(),
		MinThinkingBudget:                            info.GetMinThinkingBudget(),
		ThinkingLevel:                                info.GetThinkingLevel(),
		ApiProvider:                                  info.GetApiProvider(),
		ModelProvider:                                info.GetModelProvider(),
		PromptTemplaterType:                          info.GetPromptTemplaterType(),
		ToolFormatterType:                            info.GetToolFormatterType(),
		VertexModelId:                                info.GetVertexModelId(),
		ModelUrl:                                     info.GetModelUrl(),
	}
}

// orig: google3/third_party/jetski/models/geminimodels/geminimodels.Catalog @0x14255a340 pclntab_size=4736 conf=high
func Catalog() *v1internal_prediction_service_go_proto.FetchAvailableModelsResponse {
	models := map[string]*v1internal_prediction_service_go_proto.ModelDetails{
		"gemini-3.1-pro-low":                 variantDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M36, "Gemini 3.1 Pro (Low)"),
		"gemini-3.1-pro-high":                variantDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M37, "Gemini 3.1 Pro (High)"),
		"gemini-3.6-flash-low":               variantDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M73, "Gemini 3.6 Flash (Low)"),
		"gemini-3.6-flash-medium":            variantDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M72, "Gemini 3.6 Flash (Medium)"),
		"gemini-3.6-flash-high":              variantDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M71, "Gemini 3.6 Flash (High)"),
		"gemini-3.7-flash-low":               variantDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M300, "Gemini 3.7 Flash (Low)"),
		"gemini-3.7-flash-medium":            variantDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M299, "Gemini 3.7 Flash (Medium)"),
		"gemini-3.7-flash-high":              variantDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M298, "Gemini 3.7 Flash (High)"),
		"gemini-3.8-flash-low":               variantDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M320, "Gemini 3.8 Flash (Low)"),
		"gemini-3.8-flash-medium":            variantDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M319, "Gemini 3.8 Flash (Medium)"),
		"gemini-3.8-flash-high":              variantDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M318, "Gemini 3.8 Flash (High)"),
		"gemini-4-argon-low":                 variantDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M419, "Gemini 4 Argon (Low)"),
		"gemini-4-argon-medium":              variantDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M418, "Gemini 4 Argon (Medium)"),
		"gemini-4-argon-high":                variantDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M417, "Gemini 4 Argon (High)"),
		"gemini-4-carbon-low":                variantDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M438, "Gemini 4 Carbon (Low)"),
		"gemini-4-carbon-medium":             variantDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M437, "Gemini 4 Carbon (Medium)"),
		"gemini-4-carbon-high":               variantDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M427, "Gemini 4 Carbon (High)"),
		"gemini-4-hydrogen-low":              variantDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M463, "Gemini 4 Hydrogen (Low)"),
		"gemini-4-hydrogen-medium":           variantDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M462, "Gemini 4 Hydrogen (Medium)"),
		"gemini-4-hydrogen-high":             variantDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M461, "Gemini 4 Hydrogen (High)"),
		"gemini-4-hydrogen-xhigh":            variantDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M464, "Gemini 4 Hydrogen (XHigh)"),
		"gemini-4-neon-low":                  neonDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M465, ThinkingLevelLow),
		"gemini-4-neon-medium":               neonDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M466, ThinkingLevelMedium),
		"gemini-4-neon-high":                 neonDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M467, ThinkingLevelHigh),
		"gemini-4-neon-xhigh":                neonDetails(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M468, ThinkingLevelXHigh),
		"gemini-3.1-pro-preview":             details(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M36),
		"gemini-3.1-pro-preview-customtools": details(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M37),
		"gemini-3.1-flash-lite-preview":      details(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M50),
		"gemini-3.1-flash-image":             details(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M21),
	}

	return &v1internal_prediction_service_go_proto.FetchAvailableModelsResponse{
		Models:                  models,
		DefaultAgentModelId:     "gemini-3.1-pro-low",
		WebSearchModelIds:       []string{"gemini-3.1-flash-lite-preview"},
		ImageGenerationModelIds: []string{"gemini-3.1-flash-image"},
		TieredModelIds: &v1internal_prediction_service_go_proto.TieredModelConfig{
			FlashLite: []string{"gemini-3.1-flash-lite-preview"},
			Flash:     []string{"gemini-3.8-flash-medium"},
			Pro:       []string{"gemini-4-argon-high"},
		},
		AgentModelSorts: []*v1internal_prediction_service_go_proto.ModelSort{
			{
				DisplayName: "Default",
				Groups: []*v1internal_prediction_service_go_proto.ModelGroup{
					{
						DisplayName: "Gemini",
						ModelIds: []string{
							"gemini-4-neon-high",
							"gemini-4-neon-xhigh",
							"gemini-4-neon-medium",
							"gemini-4-neon-low",
							"gemini-4-carbon-high",
							"gemini-4-carbon-medium",
							"gemini-4-carbon-low",
							"gemini-4-hydrogen-high",
							"gemini-4-hydrogen-xhigh",
							"gemini-4-hydrogen-medium",
							"gemini-4-hydrogen-low",
							"gemini-4-argon-high",
							"gemini-4-argon-medium",
							"gemini-4-argon-low",
							"gemini-3.8-flash-high",
							"gemini-3.8-flash-medium",
							"gemini-3.8-flash-low",
							"gemini-3.7-flash-high",
							"gemini-3.7-flash-medium",
							"gemini-3.7-flash-low",
							"gemini-3.6-flash-high",
							"gemini-3.6-flash-medium",
							"gemini-3.6-flash-low",
							"gemini-3.1-pro-high",
							"gemini-3.1-pro-low",
						},
					},
				},
			},
		},
	}
}

package geminimodels

import (
	"slices"
	"strings"
	"testing"

	"google.golang.org/protobuf/proto"
	codeium_common_go_proto "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/models/model_config"
)

func TestChatModelID(t *testing.T) {
	if len(chatModelIDs) != 25 {
		t.Fatalf("chatModelIDs count = %d, want 25", len(chatModelIDs))
	}
	cases := []struct {
		in   string
		want string
	}{
		{"gemini-3.1-pro-low", "gemini-3.1-pro-preview"},
		{"gemini-3.1-pro-high", "gemini-3.1-pro-preview"},
		{"gemini-3.6-flash-low", "gemini-3.6-flash"},
		{"gemini-3.6-flash-medium", "gemini-3.6-flash"},
		{"gemini-3.6-flash-high", "gemini-3.6-flash"},
		{"gemini-3.7-flash-low", "gemini-3.7-flash"},
		{"gemini-3.7-flash-medium", "gemini-3.7-flash"},
		{"gemini-3.7-flash-high", "gemini-3.7-flash"},
		{"gemini-3.8-flash-low", "gemini-3.8-flash"},
		{"gemini-3.8-flash-medium", "gemini-3.8-flash"},
		{"gemini-3.8-flash-high", "gemini-3.8-flash"},
		{"gemini-4-argon-low", "gemini-4-argon"},
		{"gemini-4-argon-medium", "gemini-4-argon"},
		{"gemini-4-argon-high", "gemini-4-argon"},
		{"gemini-4-carbon-low", "gemini-4-carbon"},
		{"gemini-4-carbon-medium", "gemini-4-carbon"},
		{"gemini-4-carbon-high", "gemini-4-carbon"},
		{"gemini-4-hydrogen-low", "gemini-4-hydrogen"},
		{"gemini-4-hydrogen-medium", "gemini-4-hydrogen"},
		{"gemini-4-hydrogen-high", "gemini-4-hydrogen"},
		{"gemini-4-hydrogen-xhigh", "gemini-4-hydrogen"},
		{"gemini-4-neon-low", "gemini-4-neon"},
		{"gemini-4-neon-medium", "gemini-4-neon"},
		{"gemini-4-neon-high", "gemini-4-neon"},
		{"gemini-4-neon-xhigh", "gemini-4-neon"},
		// Unaliased pass-through
		{"gemini-3.1-pro-preview", "gemini-3.1-pro-preview"},
		{"gemini-3.1-flash-lite-preview", "gemini-3.1-flash-lite-preview"},
		{"gemini-3.1-flash-image", "gemini-3.1-flash-image"},
		{"unknown-model", "unknown-model"},
	}
	for _, tc := range cases {
		if got := ChatModelID(tc.in); got != tc.want {
			t.Errorf("ChatModelID(%q) = %q, want %q", tc.in, got, tc.want)
		}
	}
}

func TestFormatBeyondModelURL(t *testing.T) {
	if got := formatBeyondModelURL("team-a", "gemini-3.1-pro-preview", ""); got != "beyond-api://team-a/gemini-3.1-pro-preview" {
		t.Errorf("without bucket = %q", got)
	}
	if got := formatBeyondModelURL("team-a", "gemini-4-neon", "prod/bucket 1"); got != "beyond-api://team-a/gemini-4-neon?bucket=prod%2Fbucket+1" {
		t.Errorf("with bucket = %q", got)
	}
}

func TestExtractSlug(t *testing.T) {
	cases := []struct {
		in   string
		want string
	}{
		{"gemini-3.1-pro-preview", "gemini-3.1-pro-preview"},
		{"models/gemini-3.1-pro-preview", "gemini-3.1-pro-preview"},
		{"beyond-api://team-a/gemini-4-argon-high", "gemini-4-argon-high"},
		{"beyond-api://team-a/gemini-4-argon-high?bucket=default", "gemini-4-argon-high"},
		{"beyond-api://team-a/nested/gemini-4-neon?bucket=a/b", "gemini-4-neon"},
		// Edge cases where beyond-api:// lacks a valid trailing segment fall back to TrimPrefix("models/")
		{"beyond-api://team-a/", "beyond-api://team-a/"},
		{"beyond-api://noslash", "beyond-api://noslash"},
		{"beyond-api://noslash?bucket=foo/bar", "beyond-api://noslash?bucket=foo/bar"},
	}
	for _, tc := range cases {
		if got := extractSlug(tc.in); got != tc.want {
			t.Errorf("extractSlug(%q) = %q, want %q", tc.in, got, tc.want)
		}
	}
}

func TestLookupModelInfo(t *testing.T) {
	if len(modelSlugToEnum) != 41 {
		t.Fatalf("modelSlugToEnum count = %d, want 41", len(modelSlugToEnum))
	}

	cases := []struct {
		query string
		want  codeium_common_go_proto.Model
	}{
		{"gemini-3.1-pro", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M36},
		{"gemini-3.1-pro-preview", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M36},
		{"models/gemini-3.1-pro-low", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M36},
		{"beyond-api://team/gemini-3.1-pro-preview-customtools?bucket=b", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M37},
		{"gemini-3.1-flash-lite", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M50},
		// Preview suffix stripping hits "gemini-3.1-flash-lite"
		{"gemini-3.1-flash-lite-preview", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M50},
		// Appending "-preview" hits "gemini-3-pro-preview"
		{"gemini-3-pro", codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_RIFTRUNNER},
		{"gemini-3-flash", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M18},
		{"gemini-2.5-pro", codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_PRO},
		{"gemini-2.5-flash", codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH},
		{"gemini-3.5-flash", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M20},
		{"gemini-3.6-flash", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M196},
		// Resolved via ModelName fallback in DefaultModelInfos
		{"gemini-3.6-flash-low", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M73},
		{"gemini-3.6-flash-medium", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M72},
		{"gemini-3.6-flash-high", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M71},
		{"gemini-3.1-flash-image", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M21},
		// Base-family default thinking levels
		{"gemini-3.7-flash", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M299},
		{"gemini-3.8-flash", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M319},
		{"gemini-4-argon", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M418},
		{"gemini-4-carbon", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M437},
		{"gemini-4-hydrogen", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M462},
		{"gemini-4-neon", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M467},
		{"gemini-4-neon-xhigh", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M468},
		{"gemini-for-google-3.1-flash", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M59},
	}

	for _, tc := range cases {
		info := LookupModelInfo(tc.query)
		if info == nil {
			t.Errorf("LookupModelInfo(%q) = nil, want %v", tc.query, tc.want)
			continue
		}
		if info.GetModelId() != tc.want {
			t.Errorf("LookupModelInfo(%q).ModelId = %v, want %v", tc.query, info.GetModelId(), tc.want)
		}
	}

	// Slugs mapped to enums absent from DefaultModelInfos or totally unknown return nil
	for _, miss := range []string{"gemini-3.7-flash-tiered", "gemini-3.5-flash-lite", "totally-unknown-model"} {
		if info := LookupModelInfo(miss); info != nil {
			t.Errorf("LookupModelInfo(%q) = %v, want nil", miss, info.GetModelId())
		}
	}
}

func TestMapModelThreePaths(t *testing.T) {
	// Case A: Known slug with canonical ModelInfo present
	d := MapModel("models/gemini-4-argon-high", "team-x", "bucket-y")
	if d.Model != codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M417 {
		t.Errorf("Case A Model = %v, want M417", d.Model)
	}
	if d.DisplayName != "Gemini 4 Argon (High)" {
		t.Errorf("Case A DisplayName = %q, want %q", d.DisplayName, "Gemini 4 Argon (High)")
	}
	if d.ApiProvider != codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI {
		t.Errorf("Case A ApiProvider = %v, want GOOGLE_GEMINI", d.ApiProvider)
	}
	if d.ModelUrl != "beyond-api://team-x/gemini-4-argon-high?bucket=bucket-y" {
		t.Errorf("Case A ModelUrl = %q", d.ModelUrl)
	}
	if !d.SupportsImages || !d.SupportsVideo || !d.SupportsPdf || !d.SupportsThinking {
		t.Errorf("Case A capabilities = img:%v vid:%v pdf:%v think:%v, want all true",
			d.SupportsImages, d.SupportsVideo, d.SupportsPdf, d.SupportsThinking)
	}
	if d.ThinkingLevel != int32(ThinkingLevelHigh) {
		t.Errorf("Case A ThinkingLevel = %d, want 3", d.ThinkingLevel)
	}

	// Case A with empty DisplayName falls back to slug, and derives media bools from SupportedMimeTypes
	dImg := MapModel("gemini-2.5-flash-image-preview", "", "")
	if dImg.Model != codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH_IMAGE_PREVIEW {
		t.Errorf("Case A (ModelName fallback) Model = %v", dImg.Model)
	}
	if dImg.DisplayName != "gemini-2.5-flash-image-preview" {
		t.Errorf("Case A empty DisplayName fallback = %q", dImg.DisplayName)
	}
	// gemini-2.5-flash-image-preview has nil SupportedMimeTypes in defaultmodels, so MapModel sets all three media bools false
	if dImg.SupportsImages || dImg.SupportsVideo || dImg.SupportsPdf {
		t.Errorf("Case A nil mimeTypes should yield false media flags, got img:%v vid:%v pdf:%v",
			dImg.SupportsImages, dImg.SupportsVideo, dImg.SupportsPdf)
	}
	if dImg.ModelUrl != "" {
		t.Errorf("empty team should leave ModelUrl empty, got %q", dImg.ModelUrl)
	}

	// Case B: Known enum in modelSlugToEnum but absent from DefaultModelInfos
	dB := MapModel("gemini-3.7-flash-tiered", "t", "")
	if dB.Model != codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M301 {
		t.Errorf("Case B Model = %v, want M301", dB.Model)
	}
	if !dB.IsInternal {
		t.Errorf("Case B IsInternal = false, want true")
	}
	if dB.DisplayName != "gemini-3.7-flash-tiered" {
		t.Errorf("Case B DisplayName = %q", dB.DisplayName)
	}
	if dB.MaxTokens != 1048576 || dB.MaxOutputTokens != 65536 || dB.ThinkingBudget != -1 {
		t.Errorf("Case B limits = (%d, %d, %d), want (1048576, 65536, -1)", dB.MaxTokens, dB.MaxOutputTokens, dB.ThinkingBudget)
	}
	if !dB.SupportsImages || !dB.SupportsVideo || !dB.SupportsPdf || !dB.SupportsThinking {
		t.Errorf("Case B capabilities want all true")
	}
	if dB.ApiProvider != codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI ||
		dB.ToolFormatterType != codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE {
		t.Errorf("Case B provider/formatter = (%v, %v)", dB.ApiProvider, dB.ToolFormatterType)
	}
	if dB.ModelUrl != "beyond-api://t/gemini-3.7-flash-tiered" {
		t.Errorf("Case B ModelUrl = %q", dB.ModelUrl)
	}

	// Case C: Unknown model falls back to INTERNAL_BYOM with 1_000_000 MaxTokens and IsInternal=false
	dC := MapModel("beyond-api://orig/custom-gemini-x?bucket=old", "newteam", "b 1")
	if dC.Model != codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_INTERNAL_BYOM {
		t.Errorf("Case C Model = %v, want INTERNAL_BYOM", dC.Model)
	}
	if dC.IsInternal {
		t.Errorf("Case C IsInternal = true, want false")
	}
	if dC.DisplayName != "custom-gemini-x" {
		t.Errorf("Case C DisplayName = %q, want %q", dC.DisplayName, "custom-gemini-x")
	}
	if dC.MaxTokens != 1000000 || dC.MaxOutputTokens != 65536 || dC.ThinkingBudget != -1 {
		t.Errorf("Case C limits = (%d, %d, %d), want (1000000, 65536, -1)", dC.MaxTokens, dC.MaxOutputTokens, dC.ThinkingBudget)
	}
	if dC.ModelUrl != "beyond-api://newteam/custom-gemini-x?bucket=b+1" {
		t.Errorf("Case C ModelUrl = %q", dC.ModelUrl)
	}
}

func TestDetailsPanicOnMissingModel(t *testing.T) {
	defer func() {
		r := recover()
		if r == nil {
			t.Fatal("expected panic for undefined model")
		}
		msg, ok := r.(string)
		if !ok || !strings.Contains(msg, "is not defined in defaultmodels.ModelInfos") {
			t.Fatalf("unexpected panic value: %#v", r)
		}
	}()
	details(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M301)
}

func TestModelInfoDetailsFullCopyAndNilSafe(t *testing.T) {
	// Nil safety
	nilDetails := modelInfoDetails(nil)
	if nilDetails == nil || nilDetails.Model != codeium_common_go_proto.Model_MODEL_UNSPECIFIED {
		t.Fatalf("modelInfoDetails(nil) = %#v", nilDetails)
	}

	info := &codeium_common_go_proto.ModelInfo{
		ModelId:             codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M36,
		IsInternal:          true,
		DisplayName:         "Custom Display",
		MaxTokens:           123456,
		MaxOutputTokens:     7890,
		ThinkingBudget:      2048,
		MinThinkingBudget:   256,
		ThinkingLevel:       int32(ThinkingLevelMedium),
		ApiProvider:         codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_VERTEX,
		ModelProvider:       codeium_common_go_proto.ModelProvider_MODEL_PROVIDER_GOOGLE,
		PromptTemplaterType: codeium_common_go_proto.PromptTemplaterType_PROMPT_TEMPLATER_TYPE_CHATML,
		ToolFormatterType:   codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_XML,
		VertexModelId:       "vertex-id-1",
		ModelUrl:            "beyond-api://t/m",
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			SupportsImages:                               proto.Bool(true),
			SupportsVideo:                                proto.Bool(true),
			SupportsPdf:                                  proto.Bool(true),
			SupportsThinking:                             proto.Bool(true),
			SupportedMimeTypes:                           map[string]bool{"image/png": true},
			SupportsCumulativeContext:                    proto.Bool(true),
			TabJumpPrintLineRange:                        proto.Bool(true),
			SupportsEstimateTokenCounter:                 proto.Bool(true),
			AddCursorToFindReplaceTarget:                 proto.Bool(true),
			RequiresLeadInGeneration:                     proto.Bool(true),
			RequiresNoXmlToolExamples:                    proto.Bool(true),
			SupportsThoughtCirculation:                   proto.Bool(true),
			SupportsDeferredToolLoading:                  proto.Bool(true),
			SupportsAdaptiveThinking:                     proto.Bool(true),
			SupportsMidConversationDeveloperInstructions: proto.Bool(true),
		},
	}

	got := modelInfoDetails(info)
	if got.Model != info.ModelId || !got.IsInternal || got.DisplayName != "Custom Display" ||
		got.MaxTokens != 123456 || got.MaxOutputTokens != 7890 ||
		got.ThinkingBudget != 2048 || got.MinThinkingBudget != 256 || got.ThinkingLevel != 2 ||
		got.ApiProvider != info.ApiProvider || got.ModelProvider != info.ModelProvider ||
		got.PromptTemplaterType != info.PromptTemplaterType || got.ToolFormatterType != info.ToolFormatterType ||
		got.VertexModelId != "vertex-id-1" || got.ModelUrl != "beyond-api://t/m" {
		t.Fatalf("scalar fields mismatch: %+v", got)
	}
	if !got.SupportsImages || !got.SupportsVideo || !got.SupportsPdf || !got.SupportsThinking ||
		!got.SupportsCumulativeContext || !got.TabJumpPrintLineRange || !got.SupportsEstimateTokenCounter ||
		!got.AddCursorToFindReplaceTarget || !got.RequiresLeadInGeneration || !got.RequiresNoXmlToolExamples ||
		!got.SupportsThoughtCirculation || !got.SupportsDeferredToolLoading || !got.SupportsAdaptiveThinking ||
		!got.SupportsMidConversationDeveloperInstructions || !got.SupportedMimeTypes["image/png"] {
		t.Fatalf("feature flags mismatch: %+v", got)
	}

	// Verify round-trip compatibility with model_config.ModelDetailsToModelInfo
	rt := model_config.ModelDetailsToModelInfo("gemini-3.1-pro-low", got)
	if rt.GetModelId() != info.ModelId || rt.GetDisplayName() != "Custom Display" ||
		rt.GetApiProvider() != info.ApiProvider || !rt.GetModelFeatures().GetSupportsAdaptiveThinking() {
		t.Fatalf("round-trip via model_config.ModelDetailsToModelInfo mismatch: %+v", rt)
	}
}

func TestCatalog(t *testing.T) {
	cat := Catalog()
	if cat == nil {
		t.Fatal("Catalog() returned nil")
	}
	if len(cat.Models) != 29 {
		t.Fatalf("len(Catalog().Models) = %d, want 29", len(cat.Models))
	}
	if cat.DefaultAgentModelId != "gemini-3.1-pro-low" {
		t.Errorf("DefaultAgentModelId = %q, want gemini-3.1-pro-low", cat.DefaultAgentModelId)
	}
	if !slices.Equal(cat.WebSearchModelIds, []string{"gemini-3.1-flash-lite-preview"}) {
		t.Errorf("WebSearchModelIds = %v", cat.WebSearchModelIds)
	}
	if !slices.Equal(cat.ImageGenerationModelIds, []string{"gemini-3.1-flash-image"}) {
		t.Errorf("ImageGenerationModelIds = %v", cat.ImageGenerationModelIds)
	}
	if cat.TieredModelIds == nil ||
		!slices.Equal(cat.TieredModelIds.FlashLite, []string{"gemini-3.1-flash-lite-preview"}) ||
		!slices.Equal(cat.TieredModelIds.Flash, []string{"gemini-3.8-flash-medium"}) ||
		!slices.Equal(cat.TieredModelIds.Pro, []string{"gemini-4-argon-high"}) {
		t.Errorf("TieredModelIds = %+v", cat.TieredModelIds)
	}

	if len(cat.AgentModelSorts) != 1 || cat.AgentModelSorts[0].DisplayName != "Default" {
		t.Fatalf("AgentModelSorts = %+v", cat.AgentModelSorts)
	}
	groups := cat.AgentModelSorts[0].Groups
	if len(groups) != 1 || groups[0].DisplayName != "Gemini" {
		t.Fatalf("Groups = %+v", groups)
	}
	wantGroupIDs := []string{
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
	}
	if !slices.Equal(groups[0].ModelIds, wantGroupIDs) {
		t.Errorf("AgentModelSorts[0].Groups[0].ModelIds mismatch:\ngot:  %v\nwant: %v", groups[0].ModelIds, wantGroupIDs)
	}

	// Every model in the sort group must exist in Models and have a ChatModelID alias
	for _, id := range groups[0].ModelIds {
		if _, ok := cat.Models[id]; !ok {
			t.Errorf("sort group ID %q missing from Catalog().Models", id)
		}
		if ChatModelID(id) == id {
			t.Errorf("expected variant model ID %q to alias to a base chat model ID", id)
		}
	}

	// Verify Neon details generated via neonDetails + GeminiModelInfoFn
	neonCases := []struct {
		id          string
		model       codeium_common_go_proto.Model
		level       int32
		displayName string
	}{
		{"gemini-4-neon-low", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M465, 1, "Gemini 4 Neon (Low)"},
		{"gemini-4-neon-medium", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M466, 2, "Gemini 4 Neon (Medium)"},
		{"gemini-4-neon-high", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M467, 3, "Gemini 4 Neon (High)"},
		{"gemini-4-neon-xhigh", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M468, 7, "Gemini 4 Neon (XHigh)"},
	}
	for _, nc := range neonCases {
		d := cat.Models[nc.id]
		if d == nil {
			t.Fatalf("missing %q in Catalog", nc.id)
		}
		if d.Model != nc.model || d.ThinkingLevel != nc.level || d.DisplayName != nc.displayName {
			t.Errorf("%q = (Model:%v, Level:%d, Display:%q), want (%v, %d, %q)",
				nc.id, d.Model, d.ThinkingLevel, d.DisplayName, nc.model, nc.level, nc.displayName)
		}
		if len(d.SupportedMimeTypes) != 56 {
			t.Errorf("%q SupportedMimeTypes count = %d, want 56", nc.id, len(d.SupportedMimeTypes))
		}
	}

	// Verify image model has SupportsImages=true, SupportsThinking=false, SupportsVideo=false, SupportsPdf=false
	img := cat.Models["gemini-3.1-flash-image"]
	if img == nil || img.Model != codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M21 ||
		img.DisplayName != "Gemini 3.1 Flash Image" || !img.SupportsImages ||
		img.SupportsThinking || img.SupportsVideo || img.SupportsPdf ||
		img.MaxTokens != 65536 || img.MaxOutputTokens != 65536 {
		t.Errorf("gemini-3.1-flash-image mismatch: %+v", img)
	}
}

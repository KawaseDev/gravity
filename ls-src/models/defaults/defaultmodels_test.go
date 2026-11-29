package defaultmodels

import (
	"testing"

	codeium_common_go_proto "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/models/model_config"
)

func TestModelInfosCatalogInvariants(t *testing.T) {
	if got, want := len(ModelInfos), 88; got != want {
		t.Fatalf("len(ModelInfos) = %d, want %d", got, want)
	}

	seenIDs := make(map[codeium_common_go_proto.Model]int, len(ModelInfos))
	for i, info := range ModelInfos {
		if info == nil {
			t.Fatalf("ModelInfos[%d] is nil", i)
		}
		if info.ModelFeatures == nil {
			t.Fatalf("ModelInfos[%d] (%s) has nil ModelFeatures", i, info.ModelName)
		}
		if prev, dup := seenIDs[info.ModelId]; dup {
			t.Fatalf("duplicate ModelId %v at indices %d and %d", info.ModelId, prev, i)
		}
		seenIDs[info.ModelId] = i
	}

	// [0] unspecified sentinel
	if m := ModelInfos[0]; m.ModelId != codeium_common_go_proto.Model_MODEL_UNSPECIFIED ||
		m.ModelName != "unspecified" ||
		m.ApiProvider != codeium_common_go_proto.APIProvider_API_PROVIDER_INTERNAL ||
		m.ToolFormatterType != codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE {
		t.Fatalf("unexpected ModelInfos[0]: %+v", m)
	}

	// [1] gemini-2.5-flash
	if m := ModelInfos[1]; m.ModelId != codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH ||
		m.ModelName != "gemini-2.5-flash" ||
		m.MaxTokens != 1048576 ||
		m.MaxOutputTokens != 65535 ||
		m.ThinkingBudget != 1024 ||
		m.ModelFeatures.SupportsThinking != nil {
		t.Fatalf("unexpected ModelInfos[1]: %+v", m)
	}

	// [24] internal BYOM entry
	if m := ModelInfos[24]; m.ModelId != codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_INTERNAL_BYOM ||
		m.ModelName != "" ||
		m.MaxTokens != 1000000 ||
		m.MaxOutputTokens != 65536 ||
		m.ThinkingBudget != -1 ||
		!m.ModelFeatures.GetSupportsModelInfoOverride() ||
		!m.ModelFeatures.SupportedMimeTypes["*/*"] ||
		len(m.ModelFeatures.SupportedMimeTypes) != 1 {
		t.Fatalf("unexpected ModelInfos[24] (BYOM): %+v", m)
	}

	// [25] and [26] Evergreen XML tab/tab-jump flash-lite models with explicit false bools
	for _, idx := range []int{25, 26} {
		m := ModelInfos[idx]
		if m.ApiProvider != codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_EVERGREEN {
			t.Fatalf("ModelInfos[%d].ApiProvider = %v, want GOOGLE_EVERGREEN", idx, m.ApiProvider)
		}
		if m.ToolFormatterType != codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_XML {
			t.Fatalf("ModelInfos[%d].ToolFormatterType = %v, want XML", idx, m.ToolFormatterType)
		}
		if m.ModelFeatures.SupportsImages == nil || *m.ModelFeatures.SupportsImages {
			t.Fatalf("ModelInfos[%d].SupportsImages = %v, want non-nil false", idx, m.ModelFeatures.SupportsImages)
		}
		if m.ModelFeatures.SupportsThinking == nil || *m.ModelFeatures.SupportsThinking {
			t.Fatalf("ModelInfos[%d].SupportsThinking = %v, want non-nil false", idx, m.ModelFeatures.SupportsThinking)
		}
		if !m.ModelFeatures.GetRequiresLeadInGeneration() || !m.ModelFeatures.GetRequiresNoXmlToolExamples() {
			t.Fatalf("ModelInfos[%d] missing XML lead-in / no-xml-tool-examples flags", idx)
		}
	}
	if !ModelInfos[26].ModelFeatures.GetTabJumpPrintLineRange() || !ModelInfos[26].ModelFeatures.GetAddCursorToFindReplaceTarget() {
		t.Fatalf("ModelInfos[26] missing tab-jump feature flags")
	}

	// [79..86] Claude 5.5 variants use imageMimeTypes and ModelProvider=ANTHROPIC; max uses ThinkingLevel 200
	if m := ModelInfos[82]; m.ModelName != "claude-opus-5-5-max" ||
		m.ThinkingLevel != 200 ||
		m.ModelProvider != codeium_common_go_proto.ModelProvider_MODEL_PROVIDER_ANTHROPIC ||
		len(m.ModelFeatures.SupportedMimeTypes) != len(imageMimeTypes) {
		t.Fatalf("unexpected ModelInfos[82] (claude-opus-5-5-max): %+v", m)
	}
	if m := ModelInfos[86]; m.ModelName != "claude-sonnet-5-5-max" ||
		m.ThinkingLevel != 200 ||
		m.ModelProvider != codeium_common_go_proto.ModelProvider_MODEL_PROVIDER_ANTHROPIC {
		t.Fatalf("unexpected ModelInfos[86] (claude-sonnet-5-5-max): %+v", m)
	}

	// [87] glm-5.2-fp8 on OpenAI Vertex
	if m := ModelInfos[87]; m.ModelId != codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M250 ||
		m.ModelName != "glm-5.2-fp8" ||
		m.ApiProvider != codeium_common_go_proto.APIProvider_API_PROVIDER_OPENAI_VERTEX ||
		m.ThinkingBudget != 8192 {
		t.Fatalf("unexpected ModelInfos[87] (glm-5.2-fp8): %+v", m)
	}
}

func TestMimeTypeMaps(t *testing.T) {
	if got, want := len(imageMimeTypes), 7; got != want {
		t.Fatalf("len(imageMimeTypes) = %d, want %d", got, want)
	}
	if got, want := len(textMimeTypes), 18; got != want {
		t.Fatalf("len(textMimeTypes) = %d, want %d", got, want)
	}
	if got, want := len(audioMimeTypes), 19; got != want {
		t.Fatalf("len(audioMimeTypes) = %d, want %d", got, want)
	}
	if got, want := len(videoMimeTypes), 2; got != want {
		t.Fatalf("len(videoMimeTypes) = %d, want %d", got, want)
	}
	if got, want := len(pdfMimeTypes), 1; got != want {
		t.Fatalf("len(pdfMimeTypes) = %d, want %d", got, want)
	}
	if got, want := len(officeDocMimeTypes), 9; got != want {
		t.Fatalf("len(officeDocMimeTypes) = %d, want %d", got, want)
	}
	if got, want := len(VertexSupportedMimeTypes), 47; got != want {
		t.Fatalf("len(VertexSupportedMimeTypes) = %d, want %d", got, want)
	}
	if got, want := len(geminiSupportedMimeTypes), 56; got != want {
		t.Fatalf("len(geminiSupportedMimeTypes) = %d, want %d", got, want)
	}

	// VertexSupportedMimeTypes must include image/text/audio/video/pdf but NOT Office docs.
	for _, want := range []string{"image/png", "text/x-python", "audio/webm;codecs=opus", "video/mp4", "application/pdf"} {
		if !VertexSupportedMimeTypes[want] {
			t.Errorf("VertexSupportedMimeTypes missing %q", want)
		}
		if !geminiSupportedMimeTypes[want] {
			t.Errorf("geminiSupportedMimeTypes missing %q", want)
		}
	}
	docx := "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
	if VertexSupportedMimeTypes[docx] {
		t.Errorf("VertexSupportedMimeTypes unexpectedly contains Office MIME type %q", docx)
	}
	if !geminiSupportedMimeTypes[docx] {
		t.Errorf("geminiSupportedMimeTypes missing Office MIME type %q", docx)
	}
}

func TestGeminiBuilders(t *testing.T) {
	type builderCase struct {
		name        string
		displayBase string
		fn          func(string, ThinkingLevel) (*codeium_common_go_proto.ModelInfo, error)
		supported   map[ThinkingLevel]codeium_common_go_proto.Model
		unsupported []ThinkingLevel
	}

	cases := []builderCase{
		{
			name:        "Gemini36Flash",
			displayBase: "Gemini 3.6 Flash",
			fn:          Gemini36Flash,
			supported: map[ThinkingLevel]codeium_common_go_proto.Model{
				ThinkingLevelLow:    codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M73,
				ThinkingLevelMedium: codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M72,
				ThinkingLevelHigh:   codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M71,
			},
			unsupported: []ThinkingLevel{ThinkingLevelUnspecified, ThinkingLevelMinimal, ThinkingLevelXHigh, 99},
		},
		{
			name:        "Gemini37Flash",
			displayBase: "Gemini 3.7 Flash",
			fn:          Gemini37Flash,
			supported: map[ThinkingLevel]codeium_common_go_proto.Model{
				ThinkingLevelLow:    codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M300,
				ThinkingLevelMedium: codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M299,
				ThinkingLevelHigh:   codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M298,
			},
			unsupported: []ThinkingLevel{ThinkingLevelUnspecified, ThinkingLevelMinimal, ThinkingLevelXHigh},
		},
		{
			name:        "Gemini38Flash",
			displayBase: "Gemini 3.8 Flash",
			fn:          Gemini38Flash,
			supported: map[ThinkingLevel]codeium_common_go_proto.Model{
				ThinkingLevelLow:    codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M320,
				ThinkingLevelMedium: codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M319,
				ThinkingLevelHigh:   codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M318,
			},
			unsupported: []ThinkingLevel{ThinkingLevelUnspecified, ThinkingLevelMinimal, ThinkingLevelXHigh},
		},
		{
			name:        "Gemini4Argon",
			displayBase: "Gemini 4 Argon",
			fn:          Gemini4Argon,
			supported: map[ThinkingLevel]codeium_common_go_proto.Model{
				ThinkingLevelLow:    codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M419,
				ThinkingLevelMedium: codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M418,
				ThinkingLevelHigh:   codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M417,
			},
			unsupported: []ThinkingLevel{ThinkingLevelUnspecified, ThinkingLevelMinimal, ThinkingLevelXHigh},
		},
		{
			name:        "Gemini4Carbon",
			displayBase: "Gemini 4 Carbon",
			fn:          Gemini4Carbon,
			supported: map[ThinkingLevel]codeium_common_go_proto.Model{
				ThinkingLevelLow:    codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M438,
				ThinkingLevelMedium: codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M437,
				ThinkingLevelHigh:   codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M427,
			},
			unsupported: []ThinkingLevel{ThinkingLevelUnspecified, ThinkingLevelMinimal, ThinkingLevelXHigh},
		},
		{
			name:        "Gemini4Hydrogen",
			displayBase: "Gemini 4 Hydrogen",
			fn:          Gemini4Hydrogen,
			supported: map[ThinkingLevel]codeium_common_go_proto.Model{
				ThinkingLevelLow:    codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M463,
				ThinkingLevelMedium: codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M462,
				ThinkingLevelHigh:   codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M461,
				ThinkingLevelXHigh:  codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M464,
			},
			unsupported: []ThinkingLevel{ThinkingLevelUnspecified, ThinkingLevelMinimal, 5, 6, 8},
		},
		{
			name:        "Gemini4Neon",
			displayBase: "Gemini 4 Neon",
			fn:          Gemini4Neon,
			supported: map[ThinkingLevel]codeium_common_go_proto.Model{
				ThinkingLevelLow:    codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M465,
				ThinkingLevelMedium: codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M466,
				ThinkingLevelHigh:   codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M467,
				ThinkingLevelXHigh:  codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M468,
			},
			unsupported: []ThinkingLevel{ThinkingLevelUnspecified, ThinkingLevelMinimal, 5, 6, 8},
		},
	}

	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			for lvl, wantID := range tc.supported {
				info, err := tc.fn("test-slug", lvl)
				if err != nil {
					t.Fatalf("%s(level=%d) unexpected error: %v", tc.name, lvl, err)
				}
				if info.ModelId != wantID {
					t.Errorf("%s(level=%d) ModelId = %v, want %v", tc.name, lvl, info.ModelId, wantID)
				}
				if info.ModelName != "test-slug" {
					t.Errorf("%s(level=%d) ModelName = %q, want %q", tc.name, lvl, info.ModelName, "test-slug")
				}
				wantDisplay := tc.displayBase + " (" + thinkingLevelNames[lvl] + ")"
				if info.DisplayName != wantDisplay {
					t.Errorf("%s(level=%d) DisplayName = %q, want %q", tc.name, lvl, info.DisplayName, wantDisplay)
				}
				if info.ThinkingLevel != int32(lvl) {
					t.Errorf("%s(level=%d) ThinkingLevel = %d, want %d", tc.name, lvl, info.ThinkingLevel, lvl)
				}
				if info.ModelType != codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT ||
					info.MaxTokens != 1048576 ||
					info.MaxOutputTokens != 65536 ||
					info.ApiProvider != codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI ||
					info.ToolFormatterType != codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE {
					t.Errorf("%s(level=%d) unexpected model metadata: %+v", tc.name, lvl, info)
				}
				f := info.ModelFeatures
				if !f.GetZeroShotCapable() || !f.GetSupportsImages() || !f.GetSupportsVideo() ||
					!f.GetSupportsPdf() || !f.GetSupportsToolCalls() || !f.GetSupportsThinking() ||
					len(f.SupportedMimeTypes) != len(geminiSupportedMimeTypes) {
					t.Errorf("%s(level=%d) unexpected features: %+v", tc.name, lvl, f)
				}
			}

			for _, lvl := range tc.unsupported {
				info, err := tc.fn("test-slug", lvl)
				if info != nil {
					t.Errorf("%s(unsupported level=%d) returned non-nil info: %+v", tc.name, lvl, info)
				}
				if err == nil {
					t.Errorf("%s(unsupported level=%d) expected error, got nil", tc.name, lvl)
					continue
				}
				wantErr := unsupportedThinkingLevel(tc.displayBase, lvl).Error()
				if err.Error() != wantErr {
					t.Errorf("%s(unsupported level=%d) err = %q, want %q", tc.name, lvl, err.Error(), wantErr)
				}
			}
		})
	}
}

func TestGeminiModelInfoDisplayNameFormatting(t *testing.T) {
	// Known thinking level gets " (%s)" suffix.
	withSuffix := GeminiModelInfo("Gemini 4 Neon", "gemini-4-neon", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M468, ThinkingLevelMinimal)
	if got, want := withSuffix.DisplayName, "Gemini 4 Neon (Minimal)"; got != want {
		t.Fatalf("DisplayName = %q, want %q", got, want)
	}

	// Unknown/unspecified thinking level preserves displayName verbatim.
	noSuffix := GeminiModelInfo("Gemini 4 Neon", "gemini-4-neon", codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M468, ThinkingLevelUnspecified)
	if got, want := noSuffix.DisplayName, "Gemini 4 Neon"; got != want {
		t.Fatalf("DisplayName = %q, want %q", got, want)
	}
}

func TestUnsupportedThinkingLevelError(t *testing.T) {
	err := unsupportedThinkingLevel("Gemini 4 Carbon", ThinkingLevelXHigh)
	if got, want := err.Error(), "Gemini 4 Carbon doesn't support thinking level 7"; got != want {
		t.Fatalf("err = %q, want %q", got, want)
	}
}

func TestMustPanicsOnError(t *testing.T) {
	defer func() {
		if r := recover(); r == nil {
			t.Fatal("expected must to panic on non-nil error")
		}
	}()
	_ = must(Gemini4Carbon("gemini-4-carbon-xhigh", ThinkingLevelXHigh))
}

func TestGetModelInfosWithOverride(t *testing.T) {
	// Empty override returns a copy of ModelInfos with same length.
	base := GetModelInfosWithOverride("")
	if len(base) != len(ModelInfos) {
		t.Fatalf("len(GetModelInfosWithOverride(\"\")) = %d, want %d", len(base), len(ModelInfos))
	}
	base[0] = nil
	if ModelInfos[0] == nil {
		t.Fatal("mutating returned slice mutated global ModelInfos")
	}

	// Existing model name returns copy without appending.
	for _, existing := range []string{"gemini-2.5-flash", "gemini-4-carbon-high", "claude-opus-5-5-max"} {
		got := GetModelInfosWithOverride(existing)
		if len(got) != len(ModelInfos) {
			t.Fatalf("len(GetModelInfosWithOverride(%q)) = %d, want %d", existing, len(got), len(ModelInfos))
		}
	}

	// Unknown model name appends a synthetic BYOM ModelInfo.
	const customName = "custom-eval-model-v1"
	withCustom := GetModelInfosWithOverride(customName)
	if len(withCustom) != len(ModelInfos)+1 {
		t.Fatalf("len(GetModelInfosWithOverride(%q)) = %d, want %d", customName, len(withCustom), len(ModelInfos)+1)
	}
	added := withCustom[len(withCustom)-1]
	if added.ModelId != codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_INTERNAL_BYOM ||
		added.ModelType != codeium_common_go_proto.ModelType_MODEL_TYPE_UNSPECIFIED ||
		added.ModelName != customName ||
		added.DisplayName != customName ||
		added.MaxTokens != 1000000 ||
		added.MaxOutputTokens != 65536 ||
		added.ThinkingBudget != -1 ||
		added.ApiProvider != codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI ||
		added.ToolFormatterType != codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE {
		t.Fatalf("unexpected appended override ModelInfo: %+v", added)
	}
	f := added.ModelFeatures
	if !f.GetZeroShotCapable() ||
		!f.GetSupportsImages() ||
		!f.GetSupportsPdf() ||
		f.SupportsVideo != nil ||
		!f.GetSupportsToolCalls() ||
		!f.GetSupportsThinking() ||
		!f.GetSupportsModelInfoOverride() ||
		!f.SupportedMimeTypes["*/*"] ||
		len(f.SupportedMimeTypes) != 1 {
		t.Fatalf("unexpected appended override ModelFeatures: %+v", f)
	}
}

func TestModelConfigCatalogIntegration(t *testing.T) {
	cat := model_config.NewLegacyStaticCatalog(ModelInfos)

	carbonHigh, err := cat.GetModelInfoFromKey(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M427)
	if err != nil {
		t.Fatalf("GetModelInfoFromKey(M427) failed: %v", err)
	}
	if carbonHigh.ModelName != "gemini-4-carbon-high" || carbonHigh.DisplayName != "Gemini 4 Carbon (High)" {
		t.Fatalf("unexpected M427 info: %+v", carbonHigh)
	}
	if !model_config.IsSupportedMimeType(carbonHigh, "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
		t.Errorf("expected Gemini 4 Carbon to support docx MIME type")
	}

	neonXHigh, err := cat.GetModelInfo("gemini-4-neon-xhigh", int32(ThinkingLevelXHigh))
	if err != nil {
		t.Fatalf("GetModelInfo(gemini-4-neon-xhigh, 7) failed: %v", err)
	}
	if neonXHigh.ModelId != codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M468 ||
		neonXHigh.DisplayName != "Gemini 4 Neon (XHigh)" {
		t.Fatalf("unexpected neon-xhigh info: %+v", neonXHigh)
	}
}

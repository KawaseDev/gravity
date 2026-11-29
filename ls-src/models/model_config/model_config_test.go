package model_config

import (
	"context"
	"errors"
	"math"
	"testing"

	"google.golang.org/protobuf/proto"
	v1internal_prediction_service_go_proto "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	codeium_common_go_proto "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
)

func strExp(s string) *v1internal_prediction_service_go_proto.ExperimentValue {
	return &v1internal_prediction_service_go_proto.ExperimentValue{
		Value: &v1internal_prediction_service_go_proto.ExperimentValue_StringValue{
			StringValue: s,
		},
	}
}

func TestStaticAndGlobalCatalog(t *testing.T) {
	origFn := getModelInfosFunc
	t.Cleanup(func() { SetGetModelInfosFunc(origFn) })

	flashLow := &codeium_common_go_proto.ModelInfo{
		ModelId:       codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH,
		ModelName:     "gemini-2.5-flash",
		ThinkingLevel: 1,
		MaxTokens:     100000,
	}
	flashHigh := &codeium_common_go_proto.ModelInfo{
		ModelId:       codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH_THINKING,
		ModelName:     "gemini-2.5-flash",
		ThinkingLevel: 3,
		MaxTokens:     200000,
	}
	// Duplicate name/level should keep first-wins in staticCatalog.addName.
	flashLowDup := &codeium_common_go_proto.ModelInfo{
		ModelId:       codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH_LITE,
		ModelName:     "gemini-2.5-flash",
		ThinkingLevel: 1,
		MaxTokens:     999999,
	}

	cat := NewLegacyStaticCatalog([]*codeium_common_go_proto.ModelInfo{flashLow, flashHigh, flashLowDup})

	// GetModelInfos returns deep clones.
	infos, err := cat.GetModelInfos()
	if err != nil {
		t.Fatalf("GetModelInfos error: %v", err)
	}
	if len(infos) != 3 {
		t.Fatalf("expected 3 infos, got %d", len(infos))
	}
	infos[0].MaxTokens = 1
	if flashLow.MaxTokens != 100000 {
		t.Fatalf("GetModelInfos mutated original slice element")
	}

	// GetModelInfo at level 0 uses byName (first entry wins).
	got, err := cat.GetModelInfo("gemini-2.5-flash", 0)
	if err != nil || got.GetMaxTokens() != 100000 {
		t.Fatalf("GetModelInfo(level=0) = (%v, %v), want MaxTokens=100000", got, err)
	}
	// GetModelInfo at level 3 uses byNameLevel.
	got, err = cat.GetModelInfo("gemini-2.5-flash", 3)
	if err != nil || got.GetMaxTokens() != 200000 {
		t.Fatalf("GetModelInfo(level=3) = (%v, %v), want MaxTokens=200000", got, err)
	}
	// GetModelInfo at level 1 keeps first entry (not duplicate).
	got, err = cat.GetModelInfo("gemini-2.5-flash", 1)
	if err != nil || got.GetMaxTokens() != 100000 {
		t.Fatalf("GetModelInfo(level=1) = (%v, %v), want MaxTokens=100000", got, err)
	}
	// Missing level returns nil + ErrModelNotFound.
	got, err = cat.GetModelInfo("gemini-2.5-flash", 2)
	if got != nil || !errors.Is(err, ErrModelNotFound) {
		t.Fatalf("GetModelInfo(level=2) = (%v, %v), want (nil, ErrModelNotFound)", got, err)
	}

	// Default image preview model is indexed by key and name when not overridden.
	got, err = cat.GetModelInfo("gemini-3.1-flash-image-preview", 0)
	if err != nil || got.GetModelId() != codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M21 {
		t.Fatalf("expected default image preview model, got (%v, %v)", got, err)
	}

	// Unknown key returns cloned unspecifiedModelInfo + wrapped ErrModelNotFound.
	got, err = cat.GetModelInfoFromKey(codeium_common_go_proto.Model_MODEL_CLAUDE_4_OPUS)
	if !errors.Is(err, ErrModelNotFound) {
		t.Fatalf("expected ErrModelNotFound, got %v", err)
	}
	if got == nil || got.GetModelName() != "unspecified" {
		t.Fatalf("expected fallback unspecified model info, got %v", got)
	}

	// ResolveCatalog(nil) returns globalCatalog; ResolveCatalog(cat) returns cat.
	if ResolveCatalog(cat) != cat {
		t.Fatalf("ResolveCatalog(non-nil) did not return input catalog")
	}
	SetGetModelInfosFunc(func(context.Context) ([]*codeium_common_go_proto.ModelInfo, error) {
		return []*codeium_common_go_proto.ModelInfo{flashLow, flashHigh}, nil
	})
	gc := ResolveCatalog(nil)
	got, err = gc.GetModelInfo("gemini-2.5-flash", 3)
	if err != nil || got.GetMaxTokens() != 200000 {
		t.Fatalf("globalCatalog.GetModelInfo failed: (%v, %v)", got, err)
	}
	got, err = gc.GetModelInfoFromKey(codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH)
	if err != nil || got.GetModelId() != codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH {
		t.Fatalf("globalCatalog.GetModelInfoFromKey failed: (%v, %v)", got, err)
	}

	// GlobalCatalog propagates provider error.
	wantErr := errors.New("provider boom")
	SetGetModelInfosFunc(func(context.Context) ([]*codeium_common_go_proto.ModelInfo, error) {
		return nil, wantErr
	})
	if _, err := gc.GetModelInfos(); !errors.Is(err, wantErr) {
		t.Fatalf("expected %v, got %v", wantErr, err)
	}
	if _, err := gc.GetModelInfo("gemini-2.5-flash", 0); !errors.Is(err, wantErr) {
		t.Fatalf("expected %v, got %v", wantErr, err)
	}
}

func TestGetModelInfoLookupAndFallback(t *testing.T) {
	origFn := getModelInfosFunc
	origReport := ReportErrorFn
	t.Cleanup(func() {
		SetGetModelInfosFunc(origFn)
		ReportErrorFn = origReport
	})

	flash := &codeium_common_go_proto.ModelInfo{
		ModelId:   codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH,
		ModelName: "gemini-2.5-flash-custom",
	}
	SetGetModelInfosFunc(func(context.Context) ([]*codeium_common_go_proto.ModelInfo, error) {
		return []*codeium_common_go_proto.ModelInfo{flash}, nil
	})

	// Lookup by enum name via Model_value.
	info, err := GetModelInfoFromName("MODEL_GOOGLE_GEMINI_2_5_FLASH")
	if err != nil || info.GetModelName() != "gemini-2.5-flash-custom" {
		t.Fatalf("GetModelInfoFromName(enum) = (%v, %v)", info, err)
	}
	// Lookup by ModelName scan.
	info, err = GetModelInfoFromName("gemini-2.5-flash-custom")
	if err != nil || info.GetModelId() != codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH {
		t.Fatalf("GetModelInfoFromName(modelName) = (%v, %v)", info, err)
	}
	// Unknown name returns fallback unspecified + ErrModelNotFound.
	info, err = GetModelInfoFromName("no-such-model")
	if !errors.Is(err, ErrModelNotFound) || info.GetModelName() != "unspecified" {
		t.Fatalf("GetModelInfoFromName(unknown) = (%v, %v)", info, err)
	}

	// BYOM without WithAllowBYOM(true) must panic.
	func() {
		defer func() {
			r := recover()
			if r == nil {
				t.Fatalf("expected panic for BYOM without WithAllowBYOM(true)")
			}
		}()
		_ = GetModelInfoFromKeyWithFallback(codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_INTERNAL_BYOM)
	}()

	// BYOM with WithAllowBYOM(true) succeeds.
	byom := GetModelInfoFromKeyWithFallback(
		codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_INTERNAL_BYOM,
		WithAllowBYOM(true),
	)
	if byom.GetModelId() != codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_INTERNAL_BYOM ||
		byom.GetThinkingBudget() != -1 ||
		!byom.GetModelFeatures().GetSupportsModelInfoOverride() {
		t.Fatalf("unexpected BYOM ModelInfo: %v", byom)
	}

	// Unknown model triggers ReportErrorFn and falls back to unspecified.
	var reported error
	ReportErrorFn = func(err error) { reported = err }
	fallback := GetModelInfoFromKeyWithFallback(codeium_common_go_proto.Model_MODEL_CLAUDE_4_OPUS)
	if !errors.Is(reported, ErrModelNotFound) {
		t.Fatalf("expected ReportErrorFn with ErrModelNotFound, got %v", reported)
	}
	if fallback.GetModelName() != "unspecified" {
		t.Fatalf("expected unspecified fallback, got %v", fallback)
	}

	// Default*ModelConfig helpers.
	chatCfg := DefaultChatModelConfig()
	if chatCfg.GetGenerationModel().GetModelId() != codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH ||
		chatCfg.GetContextCheckModel().GetModelId() != codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH {
		t.Fatalf("unexpected DefaultChatModelConfig: %v", chatCfg)
	}
	if scCfg := DefaultSupercompleteModelConfig(); scCfg.GetGenerationModel() == nil || scCfg.GetContextCheckModel() != nil {
		t.Fatalf("unexpected DefaultSupercompleteModelConfig: %v", scCfg)
	}
	if tjCfg := DefaultTabJumpModelConfig(); tjCfg.GetGenerationModel() == nil || tjCfg.GetContextCheckModel() != nil {
		t.Fatalf("unexpected DefaultTabJumpModelConfig: %v", tjCfg)
	}
}

func TestInferAPIProviderAndIsGeminiTarget(t *testing.T) {
	cases := []struct {
		name string
		want codeium_common_go_proto.APIProvider
	}{
		{"claude-sonnet-4-5", codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX},
		{"  publishers/anthropic/models/foo  ", codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX},
		{"anthropic/custom", codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX},
		{"models/fable-1", codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX},
		{"models/opus-4", codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX},
		{"models/sonnet-4", codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX},
		{"models/haiku-4", codeium_common_go_proto.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX},
		{"gpt-5", codeium_common_go_proto.APIProvider_API_PROVIDER_OPENAI_VERTEX},
		{"models/o1-mini", codeium_common_go_proto.APIProvider_API_PROVIDER_OPENAI_VERTEX},
		{"o3-mini", codeium_common_go_proto.APIProvider_API_PROVIDER_OPENAI_VERTEX},
		{"o4-mini", codeium_common_go_proto.APIProvider_API_PROVIDER_OPENAI_VERTEX},
		{"glm-4.5", codeium_common_go_proto.APIProvider_API_PROVIDER_OPENAI_VERTEX},
		{"kimi-k2", codeium_common_go_proto.APIProvider_API_PROVIDER_OPENAI_VERTEX},
		{"openai/custom", codeium_common_go_proto.APIProvider_API_PROVIDER_OPENAI_VERTEX},
		{"foo/openai/bar", codeium_common_go_proto.APIProvider_API_PROVIDER_OPENAI_VERTEX},
		{"gemini-2.5-pro", codeium_common_go_proto.APIProvider_API_PROVIDER_UNSPECIFIED},
	}
	for _, tc := range cases {
		if got := InferAPIProviderFromModelName(tc.name); got != tc.want {
			t.Errorf("InferAPIProviderFromModelName(%q) = %v, want %v", tc.name, got, tc.want)
		}
	}

	geminiInfo := &codeium_common_go_proto.ModelInfo{
		ModelName:     "gemini-2.5-pro",
		ModelProvider: codeium_common_go_proto.ModelProvider_MODEL_PROVIDER_GOOGLE,
		ApiProvider:   codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
	}
	if !IsGeminiTarget(geminiInfo, "gemini-2.5-pro") {
		t.Fatalf("expected IsGeminiTarget true for gemini")
	}
	if IsGeminiTarget(geminiInfo, "claude-4-sonnet") {
		t.Fatalf("expected IsGeminiTarget false when modelName infers Anthropic")
	}
	anthropicInfo := &codeium_common_go_proto.ModelInfo{
		ModelName:     "gemini-looking-name",
		ModelProvider: codeium_common_go_proto.ModelProvider_MODEL_PROVIDER_ANTHROPIC,
		ApiProvider:   codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
	}
	if IsGeminiTarget(anthropicInfo, "") {
		t.Fatalf("expected IsGeminiTarget false for MODEL_PROVIDER_ANTHROPIC")
	}
	openaiAPIInfo := &codeium_common_go_proto.ModelInfo{
		ModelProvider: codeium_common_go_proto.ModelProvider_MODEL_PROVIDER_ANTIGRAVITY,
		ApiProvider:   codeium_common_go_proto.APIProvider_API_PROVIDER_OPENAI_VERTEX,
	}
	if IsGeminiTarget(openaiAPIInfo, "") {
		t.Fatalf("expected IsGeminiTarget false for API_PROVIDER_OPENAI_VERTEX")
	}
}

func TestMimeAndMediaSupportAndOverride(t *testing.T) {
	starInfo := &codeium_common_go_proto.ModelInfo{
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			SupportedMimeTypes: map[string]bool{"*/*": true},
		},
	}
	if IsSupportedMimeType(starInfo, "application/octet-stream") {
		t.Fatalf("application/octet-stream must always be rejected")
	}
	if IsSupportedMimeType(starInfo, " application/octet-stream ; charset=binary ") {
		t.Fatalf("parameterized application/octet-stream must always be rejected")
	}
	if !IsSupportedMimeType(starInfo, "image/png") ||
		!SupportsImages(starInfo) || !SupportsPdf(starInfo) ||
		!SupportsVideo(starInfo) || !SupportsAudio(starInfo) {
		t.Fatalf("*/* model should support all non-octet-stream media")
	}

	prefixInfo := &codeium_common_go_proto.ModelInfo{
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			SupportedMimeTypes: map[string]bool{
				"image/*":   true,
				"audio/mp3": true,
			},
			SupportsPdf: proto.Bool(true),
		},
	}
	if !IsSupportedMimeType(prefixInfo, "image/webp; foo=bar") {
		t.Fatalf("expected wildcard subtype match after stripping params")
	}
	if !IsSupportedMimeType(prefixInfo, "application/pdf") {
		t.Fatalf("expected fallback to SupportsPdf legacy flag")
	}
	if !SupportsAudio(prefixInfo) || SupportsVideo(prefixInfo) {
		t.Fatalf("unexpected audio/video support: audio=%v video=%v", SupportsAudio(prefixInfo), SupportsVideo(prefixInfo))
	}

	// MergeModelInfoOverride replaces wildcard BYOM mime types when override specifies new model name/types.
	dst := proto.CloneOf(byomModelInfo)
	override := &codeium_common_go_proto.ModelInfo{
		ModelName: "custom-text-only",
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			SupportsImages: proto.Bool(false),
		},
	}
	MergeModelInfoOverride(dst, override)
	if dst.GetModelFeatures().GetSupportedMimeTypes() != nil {
		t.Fatalf("expected BYOM wildcard SupportedMimeTypes to be cleared, got %v", dst.GetModelFeatures().GetSupportedMimeTypes())
	}
	if dst.GetModelFeatures().GetSupportsImages() || dst.GetModelFeatures().GetSupportsPdf() || dst.GetModelFeatures().GetSupportsVideo() {
		t.Fatalf("expected media flags to be false after override")
	}

	// MergeModelInfoOverride replaces map with cloned override map when non-empty.
	dst2 := proto.CloneOf(byomModelInfo)
	override2 := &codeium_common_go_proto.ModelInfo{
		ModelName: "custom-image-only",
		ModelFeatures: &codeium_common_go_proto.ModelFeatures{
			SupportedMimeTypes: map[string]bool{"image/png": true},
		},
	}
	MergeModelInfoOverride(dst2, override2)
	if len(dst2.GetModelFeatures().GetSupportedMimeTypes()) != 1 || !dst2.GetModelFeatures().GetSupportedMimeTypes()["image/png"] {
		t.Fatalf("expected only image/png after override, got %v", dst2.GetModelFeatures().GetSupportedMimeTypes())
	}
	if !dst2.GetModelFeatures().GetSupportsImages() || dst2.GetModelFeatures().GetSupportsPdf() || dst2.GetModelFeatures().GetSupportsVideo() {
		t.Fatalf("expected only SupportsImages=true after override")
	}
}

func TestModelDetailsToModelInfo(t *testing.T) {
	details := &v1internal_prediction_service_go_proto.ModelDetails{
		DisplayName:                  "Gemini Test",
		Model:                        codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
		IsInternal:                   true,
		MaxTokens:                    1048576,
		MaxOutputTokens:              65536,
		SupportsImages:               true,
		SupportsVideo:                true,
		SupportsPdf:                  true,
		SupportsThinking:             true,
		SupportsCumulativeContext:    true,
		TabJumpPrintLineRange:        true,
		SupportsEstimateTokenCounter: true,
		AddCursorToFindReplaceTarget: true,
		RequiresLeadInGeneration:     true,
		RequiresNoXmlToolExamples:    true,
		SupportedMimeTypes:           map[string]bool{"image/png": true},
		SupportsThoughtCirculation:   true,
		SupportsDeferredToolLoading:  true,
		SupportsAdaptiveThinking:     true,
		SupportsModelInfoOverride:    true,
		SupportsMidConversationDeveloperInstructions: true,
		ThinkingBudget:      8192,
		MinThinkingBudget:   1024,
		ThinkingLevel:       2,
		ApiProvider:         codeium_common_go_proto.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelProvider:       codeium_common_go_proto.ModelProvider_MODEL_PROVIDER_GOOGLE,
		PromptTemplaterType: codeium_common_go_proto.PromptTemplaterType_PROMPT_TEMPLATER_TYPE_CHATML,
		ToolFormatterType:   codeium_common_go_proto.ToolFormatterType_TOOL_FORMATTER_TYPE_NONE,
		VertexModelId:       "projects/p/models/m",
		ModelUrl:            "https://example.invalid/model",
	}

	info := ModelDetailsToModelInfo("gemini-test", details)
	if info.GetModelName() != "gemini-test" ||
		info.GetDisplayName() != "Gemini Test" ||
		info.GetModelId() != codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_PRO ||
		info.GetModelType() != codeium_common_go_proto.ModelType_MODEL_TYPE_CHAT ||
		!info.GetModelFeatures().GetSupportsToolCalls() ||
		!info.GetModelFeatures().GetSupportsMidConversationDeveloperInstructions() ||
		info.GetVertexModelId() != "projects/p/models/m" ||
		info.GetModelUrl() != "https://example.invalid/model" {
		t.Fatalf("unexpected ModelDetailsToModelInfo result: %v", info)
	}
}

func TestModelExperimentsAndContextWindowOptions(t *testing.T) {
	shared := map[string]*v1internal_prediction_service_go_proto.ModelExperiments{
		"base": {
			Experiments: map[string]*v1internal_prediction_service_go_proto.ExperimentValue{
				"a": strExp("from-shared"),
				"b": strExp("keep"),
				"c": strExp("ignore-me"),
			},
		},
	}
	details := &v1internal_prediction_service_go_proto.ModelDetails{
		ModelExperimentIds: []string{"base"},
		ModelExperiments: &v1internal_prediction_service_go_proto.ModelExperiments{
			Experiments: map[string]*v1internal_prediction_service_go_proto.ExperimentValue{
				"a": strExp("override"),
			},
		},
		IgnoreExperimentNames: []string{"c"},
	}

	merged := ModelExperiments(details, shared)
	if merged["a"].GetStringValue() != "override" || merged["b"].GetStringValue() != "keep" {
		t.Fatalf("unexpected merged experiments: %v", merged)
	}
	if _, exists := merged["c"]; exists {
		t.Fatalf("expected ignored experiment c to be deleted")
	}

	if ContextWindowCheckpointKey("") != "" || ContextWindowCheckpointKey("Default") != "" {
		t.Fatalf("expected empty checkpoint key for empty/Default option")
	}
	key1M := ContextWindowCheckpointKey("1M")
	if key1M != "CASCADE_USE_EXPERIMENT_CHECKPOINTER/context-window_1M" {
		t.Fatalf("unexpected checkpoint key: %q", key1M)
	}

	exps := map[string]*v1internal_prediction_service_go_proto.ExperimentValue{
		"context-window-options": strExp(`{"options":[{"name":"Default"},{"name":"1M","description":"1M ctx"},{"name":"2M"},{"name":""}],"unknownField":true}`),
		key1M:                    strExp("cfg-1m"),
	}
	opts := ContextWindowOptions(exps)
	if len(opts) != 1 || opts[0].GetName() != "1M" {
		t.Fatalf("expected only 1M option, got %v", opts)
	}

	// Unparsable JSON returns nil without panicking.
	bad := map[string]*v1internal_prediction_service_go_proto.ExperimentValue{
		"context-window-options": strExp("{not json"),
	}
	if got := ContextWindowOptions(bad); got != nil {
		t.Fatalf("expected nil on unparsable JSON, got %v", got)
	}
}

func TestModelCostsAndGroupsAndTokenCounter(t *testing.T) {
	if GetCostForUsage(nil) != 0 {
		t.Fatalf("expected 0 cost for nil usage")
	}
	usage := &codeium_common_go_proto.ModelUsageStats{
		Model:            codeium_common_go_proto.Model_MODEL_CLAUDE_4_SONNET,
		InputTokens:      1_000_000,
		OutputTokens:     1_000_000,
		CacheWriteTokens: 1_000_000,
		CacheReadTokens:  1_000_000,
	}
	gotCost := GetCostForUsage(usage)
	wantCost := float32(3.0 + 15.0 + 3.75 + 0.3)
	if math.Abs(float64(gotCost-wantCost)) > 1e-5 {
		t.Fatalf("GetCostForUsage = %v, want %v", gotCost, wantCost)
	}

	if !IsInGroup(codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, ModelGroupGemini25Pro) {
		t.Fatalf("expected GEMINI_2_5_PRO in Gemini25Pro")
	}
	if !IsInGroup(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M50, ModelGroupGemini31FlashLite) {
		t.Fatalf("expected M50 in Gemini31FlashLite")
	}
	if !IsInGroup(codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M696, ModelGroupNewGeminiCheckpoints) {
		t.Fatalf("expected M696 in NewGeminiCheckpoints")
	}
	if IsInGroup(codeium_common_go_proto.Model_MODEL_CLAUDE_4_SONNET, ModelGroupOpenAI) {
		t.Fatalf("CLAUDE_4_SONNET must not be in OpenAI")
	}
	if IsInGroup(codeium_common_go_proto.Model_MODEL_CLAUDE_4_SONNET, ModelGroup("Unknown")) {
		t.Fatalf("expected false for unknown group")
	}

	tc := GetTokenCounterForModel(codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH)
	n, err := tc.GetTokenCount("abcdefg") // ceil(7/3) = 3
	if err != nil || n != 3 {
		t.Fatalf("GetTokenCount = (%d, %v), want (3, nil)", n, err)
	}
	tc2 := GetTokenCounterForModelInfo(unspecifiedModelInfo)
	trunc, err := tc2.TruncateToLimit("abcdefg", 2) // 2*3 = 6 bytes
	if err != nil || trunc != "abcdef" {
		t.Fatalf("TruncateToLimit = (%q, %v), want (\"abcdef\", nil)", trunc, err)
	}
	suf, err := tc2.TruncateSuffixToLimit("abcdefg", 2)
	if err != nil || suf != "bcdefg" {
		t.Fatalf("TruncateSuffixToLimit = (%q, %v), want (\"bcdefg\", nil)", suf, err)
	}
}

package language_server

import (
	"context"
	"path/filepath"
	"testing"

	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
)

func TestCanonicalBaseModelGrouping(t *testing.T) {
	cases := map[string]string{
		"gemini-4-neon-low":              "gemini-4-neon",
		"gemini-4-neon-medium":           "gemini-4-neon",
		"gemini-4-neon-high":             "gemini-4-neon",
		"gemini-4-neon-xhigh":            "gemini-4-neon",
		"gemini-4-hydrogen-tiered-high":  "gemini-4-hydrogen",
		"gemini-4-hydrogen-tiered-xhigh": "gemini-4-hydrogen",
		"claude-opus-5-5-high":           "claude-opus-5-5",
		"claude-opus-5-5-low":            "claude-opus-5-5",
		"gpt-oss-120b-medium":            "gpt-oss-120b",
		"gemini-2.5-flash-thinking":      "gemini-2.5-flash",
		"gemini-2.5-flash-lite":          "gemini-2.5-flash-lite",
		"gemini-3.8-flash-tiered":        "gemini-3.8-flash-tiered",
		"gemini-4-hydrogen-sonar":        "gemini-4-hydrogen-sonar",
	}
	for in, want := range cases {
		if got := canonicalBaseModelID(in); got != want {
			t.Errorf("canonicalBaseModelID(%q) = %q, want %q", in, got, want)
		}
	}

	nameCases := map[string]string{
		"Gemini 4 Neon (High)":             "Gemini 4 Neon",
		"Gemini 4 Neon (XHigh)":            "Gemini 4 Neon",
		"Claude Opus 5.5 (Low)":            "Claude Opus 5.5",
		"GPT-OSS 120B (Medium)":            "GPT-OSS 120B",
		"Orchestrator (Neon)":              "Orchestrator (Neon)",
		"Gemini 4 Hydrogen (Orchestrator)": "Gemini 4 Hydrogen (Orchestrator)",
	}
	for in, want := range nameCases {
		if got := canonicalModelDisplayName(in); got != want {
			t.Errorf("canonicalModelDisplayName(%q) = %q, want %q", in, got, want)
		}
	}
}

func TestModelCompactionSettingsRPC_GetSetResetAndPersist(t *testing.T) {
	workDir := t.TempDir()
	sharedTmp := t.TempDir()
	csrf := "test-csrf-compaction"
	cfg := &LanguageServerConfig{
		Standalone:       true,
		DisableTelemetry: true,
		CsrfToken:        csrf,
		GeminiDir:        filepath.Join(sharedTmp, ".gemini"),
		AppDataDir:       filepath.Join(sharedTmp, ".gemini", "antigravity"),
		ConfigDir:        filepath.Join(sharedTmp, ".gemini", "config"),
		TokenFilePath:    filepath.Join(sharedTmp, ".gemini", "nonexistent-token"),
	}
	srv, err := StartServer(context.Background(), cfg, ServeOptions{DefaultWorkDir: workDir})
	if err != nil {
		t.Fatalf("StartServer 1: %v", err)
	}
	t.Cleanup(func() { _ = srv.Close() })

	baseURL := "http://" + srv.HTTPAddr()

	// 1. Initial fetch succeeds and returns empty overrides.
	got := postBypassJSON(t, baseURL, csrf, "GetModelCompactionSettings", map[string]any{})
	if overrides, ok := got["overrides"].(map[string]any); !ok || len(overrides) != 0 {
		t.Fatalf("expected empty initial overrides, got %+v", got["overrides"])
	}
	if _, ok := got["models"].([]any); !ok {
		t.Fatalf("expected models array in GetModelCompactionSettings response, got %+v", got)
	}

	// 2. Setting a threshold on a base model (or variant) canonicalizes to base model ID
	// and applies across ALL thinking levels (low, medium, high, xhigh).
	got = postBypassJSON(t, baseURL, csrf, "SetModelCompactionSettings", map[string]any{
		"modelId":   "gemini-4-neon",
		"threshold": 850000,
	})
	overrides, _ := got["overrides"].(map[string]any)
	if overrides["gemini-4-neon"] != float64(850000) {
		t.Fatalf("expected 850000 override for gemini-4-neon, got %+v", overrides)
	}
	for _, variant := range []string{"gemini-4-neon-low", "gemini-4-neon-medium", "gemini-4-neon-high", "gemini-4-neon-xhigh"} {
		if th := srv.modelCompactionThreshold(commonpb.Model_MODEL_PLACEHOLDER_M532, variant); th != 850000 {
			t.Fatalf("server modelCompactionThreshold(%q) = %d, want 850000", variant, th)
		}
	}

	got = postBypassJSON(t, baseURL, csrf, "SetModelCompactionSettings", map[string]any{
		"modelId":   "claude-opus-5-5-high",
		"threshold": 900000,
	})
	overrides, _ = got["overrides"].(map[string]any)
	if overrides["claude-opus-5-5"] != float64(900000) || overrides["gemini-4-neon"] != float64(850000) {
		t.Fatalf("expected canonical base overrides persisted, got %+v", overrides)
	}

	// 3. Restart server against the same AppDataDir and confirm persistence in jetbox_state.json.
	_ = srv.Close()
	srv2, err := StartServer(context.Background(), cfg, ServeOptions{DefaultWorkDir: workDir})
	if err != nil {
		t.Fatalf("StartServer 2: %v", err)
	}
	t.Cleanup(func() { _ = srv2.Close() })

	baseURL2 := "http://" + srv2.HTTPAddr()
	got2 := postBypassJSON(t, baseURL2, csrf, "GetModelCompactionSettings", map[string]any{})
	overrides2, _ := got2["overrides"].(map[string]any)
	if overrides2["gemini-4-neon"] != float64(850000) || overrides2["claude-opus-5-5"] != float64(900000) {
		t.Fatalf("expected persisted overrides after restart, got %+v", overrides2)
	}
	if th := srv2.modelCompactionThreshold(commonpb.Model_MODEL_PLACEHOLDER_M532, "gemini-4-neon-xhigh"); th != 850000 {
		t.Fatalf("restarted server modelCompactionThreshold(xhigh) = %d, want 850000", th)
	}

	// 4. Reset gemini-4-neon back to default (threshold: 0).
	got3 := postBypassJSON(t, baseURL2, csrf, "SetModelCompactionSettings", map[string]any{
		"modelId":   "gemini-4-neon",
		"threshold": 0,
	})
	overrides3, _ := got3["overrides"].(map[string]any)
	if _, exists := overrides3["gemini-4-neon"]; exists {
		t.Fatalf("expected gemini-4-neon override deleted on reset, got %+v", overrides3)
	}
	if overrides3["claude-opus-5-5"] != float64(900000) {
		t.Fatalf("expected claude-opus-5-5 override preserved, got %+v", overrides3)
	}
	if th := srv2.modelCompactionThreshold(commonpb.Model_MODEL_PLACEHOLDER_M532, "gemini-4-neon-high"); th != 0 {
		t.Fatalf("expected 0 after reset, got %d", th)
	}
}

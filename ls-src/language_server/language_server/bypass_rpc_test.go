package language_server

import (
	"bytes"
	"context"
	"encoding/json"
	"net/http"
	"path/filepath"
	"testing"
)

func postBypassJSON(t *testing.T, baseURL, csrf, method string, body any) map[string]any {
	t.Helper()
	raw, err := json.Marshal(body)
	if err != nil {
		t.Fatalf("marshal %s: %v", method, err)
	}
	req, err := http.NewRequest(
		http.MethodPost,
		baseURL+"/exa.language_server_pb.LanguageServerService/"+method,
		bytes.NewReader(raw),
	)
	if err != nil {
		t.Fatalf("NewRequest %s: %v", method, err)
	}
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("x-codeium-csrf-token", csrf)
	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		t.Fatalf("Do %s: %v", method, err)
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("%s HTTP status = %d", method, resp.StatusCode)
	}
	var out map[string]any
	if err := json.NewDecoder(resp.Body).Decode(&out); err != nil {
		t.Fatalf("decode %s: %v", method, err)
	}
	return out
}

func TestBypassSettingsRPC_GetSetAndPersist(t *testing.T) {
	workDir := t.TempDir()
	sharedTmp := t.TempDir()
	csrf := "test-csrf-bypass"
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

	// 1. Defaults should be false
	got := postBypassJSON(t, baseURL, csrf, "GetBypassSettings", map[string]any{})
	if got["inputClassifierBypass"] != false || got["outputClassifierBypass"] != false {
		t.Fatalf("unexpected initial GetBypassSettings: %+v", got)
	}
	if in, out, _ := srv.bypassSettings(); in || out {
		t.Fatalf("unexpected initial server bypassSettings(): in=%v out=%v", in, out)
	}

	// 2. Toggle both true
	got = postBypassJSON(t, baseURL, csrf, "SetBypassSettings", map[string]any{
		"inputClassifierBypass":  true,
		"outputClassifierBypass": true,
	})
	if got["inputClassifierBypass"] != true || got["outputClassifierBypass"] != true {
		t.Fatalf("unexpected SetBypassSettings response: %+v", got)
	}
	if in, out, _ := srv.bypassSettings(); !in || !out {
		t.Fatalf("expected both bypass flags true, got in=%v out=%v", in, out)
	}

	// 3. Shutdown and restart against same AppDataDir to verify persistence in jetbox_state.json
	_ = srv.Close()
	srv2, err := StartServer(context.Background(), cfg, ServeOptions{DefaultWorkDir: workDir})
	if err != nil {
		t.Fatalf("StartServer 2: %v", err)
	}
	t.Cleanup(func() { _ = srv2.Close() })

	got2 := postBypassJSON(t, "http://"+srv2.HTTPAddr(), csrf, "GetBypassSettings", map[string]any{})
	if got2["inputClassifierBypass"] != true || got2["outputClassifierBypass"] != true {
		t.Fatalf("expected persisted bypass settings after restart, got %+v", got2)
	}

	// 4. Toggle input off while leaving output on
	got3 := postBypassJSON(t, "http://"+srv2.HTTPAddr(), csrf, "SetBypassSettings", map[string]any{
		"inputClassifierBypass": false,
	})
	if got3["inputClassifierBypass"] != false || got3["outputClassifierBypass"] != true {
		t.Fatalf("unexpected partial SetBypassSettings response: %+v", got3)
	}
}

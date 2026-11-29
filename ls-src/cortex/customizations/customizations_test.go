package customizations

import (
	"context"
	"os"
	"path/filepath"
	"testing"
)

func TestDiscoverRulesSkillsWorkflowsAndMCPConfig(t *testing.T) {
	gemDir := t.TempDir()
	wsDir := t.TempDir()

	if err := os.MkdirAll(filepath.Join(gemDir, "rules"), 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(gemDir, "rules", "global.md"), []byte("---\ndescription: Global rule\n---\nAlways test."), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := os.MkdirAll(filepath.Join(wsDir, ".agent", "skills", "demo-skill"), 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(wsDir, ".agent", "skills", "demo-skill", "SKILL.md"), []byte("---\ndescription: Demo skill\n---\nInstructions."), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := os.MkdirAll(filepath.Join(wsDir, ".agent", "workflows"), 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(wsDir, ".agent", "workflows", "deploy.md"), []byte("---\ndescription: Deploy workflow\n---\nStep 1."), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(gemDir, "mcp_config.json"), []byte(`{"mcpServers":{"disabled-one":{"command":"echo","disabled":true}}}`), 0o644); err != nil {
		t.Fatal(err)
	}

	res := Discover(gemDir, "", []string{wsDir})
	if len(res.Rules) != 1 || res.Rules[0].Description != "Global rule" {
		t.Fatalf("unexpected rules: %+v", res.Rules)
	}
	if len(res.Skills) != 1 || res.Skills[0].Name != "demo-skill" {
		t.Fatalf("unexpected skills: %+v", res.Skills)
	}
	if len(res.Workflows) != 1 || res.Workflows[0].Name != "deploy" {
		t.Fatalf("unexpected workflows: %+v", res.Workflows)
	}

	hub := NewMCPHub()
	defer hub.Close()
	hub.LoadConfigs(context.Background(), res.MCPConfig)
	states := hub.States()
	if len(states) != 1 || states[0].Name != "disabled-one" || states[0].Status != "disabled" {
		t.Fatalf("unexpected mcp states: %+v", states)
	}
}

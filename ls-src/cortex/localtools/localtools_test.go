package localtools

import (
	"context"
	"errors"
	"path/filepath"
	"strings"
	"testing"
)

func TestDefaultToolSpecsMatchOfficialTen(t *testing.T) {
	defs := DefaultChatToolDefinitions()
	want := []string{
		"read_file", "run_command", "manage_task", "send_message", "schedule",
		"write_file", "edit_file", "generate_image", "search_web", "ask_question",
	}
	if len(defs) != len(want) {
		t.Fatalf("got %d tools, want %d", len(defs), len(want))
	}
	for i, w := range want {
		if defs[i].GetName() != w {
			t.Errorf("tool[%d] = %q, want %q", i, defs[i].GetName(), w)
		}
		if defs[i].GetJsonSchemaString() == "" {
			t.Errorf("tool %q has empty schema", w)
		}
	}
}

func TestExecutorFileCommandAndConfinement(t *testing.T) {
	ws := t.TempDir()
	ex := NewExecutor(ws)
	defer ex.Close()

	// 1. write_file -> read_file -> edit_file
	f := filepath.Join(ws, "sub", "hello.txt")
	wres := ex.ExecuteMap(context.Background(), "write_file", map[string]any{
		"Path":    f,
		"Content": "alpha\nbeta\n",
	})
	if wres.IsError || wres.FileDiff == nil || !wres.FileDiff.Created {
		t.Fatalf("write_file failed: %+v", wres)
	}

	rres := ex.ExecuteMap(context.Background(), "read_file", map[string]any{"Path": f})
	if rres.IsError || !strings.Contains(rres.Output, "Showing lines 1-2 of 2\n1: alpha\n2: beta") {
		t.Fatalf("unexpected read_file output: %q", rres.Output)
	}

	eres := ex.ExecuteMap(context.Background(), "edit_file", map[string]any{
		"Path":        f,
		"Target":      "beta",
		"Replacement": "gamma",
	})
	if eres.IsError || eres.FileDiff == nil || eres.FileDiff.NewText != "alpha\ngamma\n" {
		t.Fatalf("edit_file failed: %+v", eres)
	}

	// 2. Workspace confinement blocks escape
	escape := filepath.Join(filepath.Dir(ws), "outside.txt")
	bad := ex.ExecuteMap(context.Background(), "read_file", map[string]any{"Path": escape})
	if !bad.IsError || !strings.Contains(bad.Output, "outside allowed workspace") {
		t.Fatalf("expected confinement error, got: %+v", bad)
	}

	// 3. run_command executes synchronously and manage_task lists it
	cres := ex.ExecuteMap(context.Background(), "run_command", map[string]any{
		"CommandLine":       "echo hello-localtools",
		"toolSummary":       "Echo test",
		"WaitMsBeforeAsync": 5000,
	})
	if cres.IsError || !strings.Contains(cres.Output, "hello-localtools") {
		t.Fatalf("run_command failed: %+v", cres)
	}
	lres := ex.ExecuteMap(context.Background(), "manage_task", map[string]any{"Action": "list"})
	if lres.IsError || !strings.Contains(lres.Output, cres.TaskID) {
		t.Fatalf("manage_task list missing task: %+v", lres)
	}

	// 4. Approval hook can reject run_command
	ex.ApproveFn = func(ctx context.Context, toolName string, args map[string]any) error {
		return errors.New("denied by test")
	}
	rej := ex.ExecuteMap(context.Background(), "run_command", map[string]any{
		"CommandLine":       "echo nope",
		"toolSummary":       "Denied",
		"WaitMsBeforeAsync": 5000,
	})
	if !rej.IsError || !strings.Contains(rej.Output, "denied by test") {
		t.Fatalf("expected rejection, got: %+v", rej)
	}
}

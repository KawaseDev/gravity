package permissions

import (
	"path/filepath"
	"testing"
)

func TestTurboIsAlwaysDefault(t *testing.T) {
	if got := EffectivePreset(PresetUnspecified, PresetUnspecified, PresetUnspecified); got != PresetTurbo {
		t.Fatalf("expected default PresetTurbo, got %q", got)
	}
	// Legacy sandbox presets also normalize to unspecified -> Turbo
	if got := NormalizePreset("AGENT_PERMISSION_PRESET_DEFAULT"); got != PresetUnspecified {
		t.Fatalf("expected DEFAULT to normalize to unspecified, got %q", got)
	}
	dec := Evaluate(EvalRequest{
		Action:      "command",
		Target:      "echo hello",
		InWorkspace: false,
	})
	if dec.Outcome != OutcomeAllow {
		t.Fatalf("expected Allow on default Turbo, got %v", dec)
	}
	// Outside-workspace read/write also allowed on default Turbo
	decFile := Evaluate(EvalRequest{
		Action:      "write_file",
		Target:      filepath.Join(t.TempDir(), "outside.txt"),
		InWorkspace: false,
	})
	if decFile.Outcome != OutcomeAllow {
		t.Fatalf("expected outside-workspace write Allow on Turbo, got %v", decFile)
	}
}

func TestRequestReviewAndPrecedence(t *testing.T) {
	// Request Review asks on commands, MCP, and out-of-workspace files, allows in-workspace files
	decCmd := Evaluate(EvalRequest{
		Action:       "command",
		Target:       "git status",
		GlobalPreset: PresetRequestReview,
	})
	if decCmd.Outcome != OutcomeAsk {
		t.Fatalf("expected Ask for command in Request Review, got %v", decCmd)
	}
	if decCmd.SuggestedPattern != "git status *" {
		t.Fatalf("unexpected suggested pattern: %q", decCmd.SuggestedPattern)
	}

	decInWS := Evaluate(EvalRequest{
		Action:       "write_file",
		Target:       `C:\ws\main.go`,
		InWorkspace:  true,
		GlobalPreset: PresetRequestReview,
	})
	if decInWS.Outcome != OutcomeAllow {
		t.Fatalf("expected in-workspace write Allow in Request Review, got %v", decInWS)
	}

	decOutWS := Evaluate(EvalRequest{
		Action:       "read_file",
		Target:       `C:\other\secret.txt`,
		InWorkspace:  false,
		GlobalPreset: PresetRequestReview,
	})
	if decOutWS.Outcome != OutcomeAsk {
		t.Fatalf("expected out-of-workspace read Ask in Request Review, got %v", decOutWS)
	}

	// Conversation override Turbo beats Global Request Review
	decConvTurbo := Evaluate(EvalRequest{
		Action:             "command",
		Target:             "npm test",
		GlobalPreset:       PresetRequestReview,
		ConversationPreset: PresetTurbo,
	})
	if decConvTurbo.Outcome != OutcomeAllow {
		t.Fatalf("expected Conversation Turbo to override Global Request Review, got %v", decConvTurbo)
	}

	// Conversation override Request Review beats Global Turbo
	decConvRR := Evaluate(EvalRequest{
		Action:             "command",
		Target:             "npm test",
		GlobalPreset:       PresetTurbo,
		ConversationPreset: PresetRequestReview,
	})
	if decConvRR.Outcome != OutcomeAsk {
		t.Fatalf("expected Conversation Request Review to override Global Turbo, got %v", decConvRR)
	}
}

func TestDenyAskAllowRulesAndCompoundCommands(t *testing.T) {
	// Deny rule blocks even on Turbo, even inside a compound command!
	decDeny := Evaluate(EvalRequest{
		Action:       "command",
		Target:       "echo ok && rm -rf /tmp/x",
		GlobalPreset: PresetTurbo,
		GlobalGrants: Grants{Deny: []string{"command(rm *)"}},
	})
	if decDeny.Outcome != OutcomeDeny {
		t.Fatalf("expected Deny on compound command matching deny rule, got %v", decDeny)
	}

	// Ask rule prompts even on Turbo
	decAsk := Evaluate(EvalRequest{
		Action:       "command",
		Target:       "git push origin main",
		GlobalPreset: PresetTurbo,
		GlobalGrants: Grants{Ask: []string{"command(git push *)"}},
	})
	if decAsk.Outcome != OutcomeAsk || decAsk.TriggerType != "TYPE_EFFECTIVE_GRANT" {
		t.Fatalf("expected Ask with EFFECTIVE_GRANT, got %+v", decAsk)
	}

	// Allow rule lets command pass in Request Review ONLY if all compound subcommands are allowed
	decAllowPartial := Evaluate(EvalRequest{
		Action:       "command",
		Target:       "git status && curl https://example.com",
		GlobalPreset: PresetRequestReview,
		GlobalGrants: Grants{Allow: []string{"command(git *)"}},
	})
	if decAllowPartial.Outcome != OutcomeAsk {
		t.Fatalf("expected Ask when only 1 of 2 compound commands is allowed, got %v", decAllowPartial)
	}

	decAllowFull := Evaluate(EvalRequest{
		Action:       "command",
		Target:       "git status && git diff",
		GlobalPreset: PresetRequestReview,
		GlobalGrants: Grants{Allow: []string{"command(git *)"}},
	})
	if decAllowFull.Outcome != OutcomeAllow {
		t.Fatalf("expected Allow when all compound commands match allow rule, got %v", decAllowFull)
	}

	// Dangerous bare shell does not wildcard to `powershell *`
	sug, _ := SuggestPersistPattern("command", "powershell -Command Get-Date")
	if sug == "powershell *" {
		t.Fatalf("should not suggest broad wildcard for powershell, got %q", sug)
	}
}

package engine

import (
	"context"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"sync/atomic"
	"testing"
	"time"

	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	"lsrestored/modelapiinterface"
)

type fakeModelStream struct {
	chunks []*modelapiinterface.ModelResponseChunk
	idx    int
}

func (s *fakeModelStream) Receive() bool {
	if s.idx >= len(s.chunks) {
		return false
	}
	s.idx++
	return true
}
func (s *fakeModelStream) Msg() *modelapiinterface.ModelResponseChunk {
	if s.idx == 0 || s.idx > len(s.chunks) {
		return nil
	}
	return s.chunks[s.idx-1]
}
func (s *fakeModelStream) Err() error   { return nil }
func (s *fakeModelStream) Close() error { return nil }

type fakeModelAPI struct {
	sampleFile string
	agentTurns atomic.Int32
	lastReqs   []*modelapiinterface.ModelRequest
}

func (f *fakeModelAPI) Capabilities(context.Context, commonpb.Model, *commonpb.ModelInfo) modelapiinterface.ModelAPICapabilities {
	return modelapiinterface.ModelAPICapabilities{}
}
func (f *fakeModelAPI) ClassifyError(error) modelapiinterface.ClassifyErrorResult {
	return modelapiinterface.ClassifyErrorResult{}
}
func (f *fakeModelAPI) Generate(_ context.Context, req *modelapiinterface.ModelRequest) (modelapiinterface.ModelResponseStream, error) {
	if req.RequestType == "checkpoint" {
		return &fakeModelStream{chunks: []*modelapiinterface.ModelResponseChunk{{DeltaText: "Read Sample File"}}}, nil
	}
	turn := f.agentTurns.Add(1)
	f.lastReqs = append(f.lastReqs, req)
	if turn == 1 {
		return &fakeModelStream{chunks: []*modelapiinterface.ModelResponseChunk{
			{
				DeltaThinking:  "Let me read the file.",
				DeltaSignature: []byte("sig-1"),
				DeltaToolCalls: []*commonpb.ChatToolCall{
					{Id: "tc-1", Name: "read_file", ArgumentsJson: `{"Path":"` + strings.ReplaceAll(f.sampleFile, `\`, `\\`) + `"}`},
				},
			},
		}}, nil
	}
	return &fakeModelStream{chunks: []*modelapiinterface.ModelResponseChunk{
		{DeltaText: "The file contains hello-engine."},
	}}, nil
}

func TestCascadeMultiTurnToolExecutionAndPersistence(t *testing.T) {
	appDir := t.TempDir()
	wsDir := t.TempDir()
	sample := filepath.Join(wsDir, "note.txt")
	if err := os.WriteFile(sample, []byte("hello-engine\n"), 0o644); err != nil {
		t.Fatal(err)
	}

	api := &fakeModelAPI{sampleFile: sample}
	doneCh := make(chan struct{}, 1)
	mgr := NewManager(ManagerConfig{
		AppDataDir:     appDir,
		DefaultWorkDir: wsDir,
		ModelAPI:       api,
		OnTurnComplete: func(context.Context, *Conversation, error) {
			select {
			case doneCh <- struct{}{}:
			default:
			}
		},
	})
	defer mgr.Close()

	conv, err := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, []string{pathToFileURI(wsDir)})
	if err != nil {
		t.Fatalf("StartCascade: %v", err)
	}
	stateCh, unsub := mgr.SubscribeAgentState(conv.ID)
	defer unsub()

	if err := mgr.SendUserCascadeMessage(context.Background(), conv.ID, "Read note.txt", commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false); err != nil {
		t.Fatalf("SendUserCascadeMessage: %v", err)
	}

	select {
	case <-doneCh:
	case <-time.After(5 * time.Second):
		t.Fatal("timed out waiting for multi-turn cascade")
	}

	// Drain at least one streamed agent state update
	select {
	case msg := <-stateCh:
		if msg["update"] == nil {
			t.Fatalf("expected update payload, got %+v", msg)
		}
	default:
		t.Fatal("expected streamed agent state update")
	}

	got, ok := mgr.GetConversation(conv.ID)
	if !ok || len(got.Steps) != 4 {
		t.Fatalf("expected 4 steps (user, planner+toolcall, toolresult, planner final), got %d", len(got.Steps))
	}
	if !strings.Contains(got.Steps[2].ToolOutput, "hello-engine") {
		t.Fatalf("tool step missing file content: %q", got.Steps[2].ToolOutput)
	}
	if got.Steps[3].ResponseText != "The file contains hello-engine." {
		t.Fatalf("unexpected final response: %q", got.Steps[3].ResponseText)
	}

	// Reload from disk in a fresh Manager to verify persistence
	mgr2 := NewManager(ManagerConfig{AppDataDir: appDir, DefaultWorkDir: wsDir})
	defer mgr2.Close()
	reloaded, ok := mgr2.GetConversation(conv.ID)
	if !ok || len(reloaded.Steps) != 4 {
		t.Fatalf("reloaded conversation mismatch: ok=%v steps=%d", ok, len(reloaded.Steps))
	}
}

func TestProjectGroupingAndRecencySorting(t *testing.T) {
	wsDir := t.TempDir()
	appDir := t.TempDir()

	// Seed a legacy conversation JSON on disk with no projectId and no lastUserInputTime
	convDir := filepath.Join(appDir, "conversations")
	if err := os.MkdirAll(convDir, 0o755); err != nil {
		t.Fatal(err)
	}
	legacyJSON := `{
		"id": "legacy-chat-1",
		"trajectoryId": "traj-legacy-1",
		"source": 1,
		"workspaceUris": ["` + pathToFileURI(wsDir) + `"],
		"workspacePaths": [` + `"` + strings.ReplaceAll(wsDir, `\`, `\\`) + `"` + `],
		"summary": "Legacy Chat",
		"createdAt": "2026-01-01T00:00:00Z",
		"updatedAt": "2026-01-02T00:00:00Z",
		"status": "CASCADE_RUN_STATUS_IDLE"
	}`
	if err := os.WriteFile(filepath.Join(convDir, "legacy-chat-1.json"), []byte(legacyJSON), 0o600); err != nil {
		t.Fatal(err)
	}

	resolver := func(paths []string) (string, string) {
		for _, p := range paths {
			if strings.EqualFold(filepath.Clean(p), filepath.Clean(wsDir)) {
				return "proj-alpha", "env-local"
			}
		}
		return "", ""
	}

	mgr := NewManager(ManagerConfig{
		AppDataDir:        appDir,
		DefaultWorkDir:    wsDir,
		ProjectIDResolver: resolver,
	})
	defer mgr.Close()

	// 1. Verify legacy chat was auto-backfilled under proj-alpha and got lastUserInputTime
	summaries := mgr.GetAllSummaries()
	legSum, ok := summaries["legacy-chat-1"].(map[string]any)
	if !ok {
		t.Fatalf("missing legacy-chat-1 summary: %+v", summaries)
	}
	legMeta, _ := legSum["trajectoryMetadata"].(map[string]any)
	if legMeta["projectId"] != "proj-alpha" || legMeta["environmentId"] != "env-local" {
		t.Fatalf("legacy trajectoryMetadata mismatch: %+v", legMeta)
	}
	if legSum["lastUserInputTime"] != "2026-01-02T00:00:00Z" {
		t.Fatalf("legacy lastUserInputTime mismatch: %v", legSum["lastUserInputTime"])
	}

	// 2. Explicit project conversation
	projConv, err := mgr.StartCascadeWithProject("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, []string{pathToFileURI(wsDir)}, "proj-beta", "env-beta")
	if err != nil {
		t.Fatalf("StartCascadeWithProject: %v", err)
	}
	upd, ok := mgr.BuildAgentStateUpdateJSON(projConv.ID)
	if !ok {
		t.Fatal("missing agent state update for projConv")
	}
	mainUpd := upd["update"].(map[string]any)["mainTrajectoryUpdate"].(map[string]any)
	mainMeta := mainUpd["metadata"].(map[string]any)
	if mainMeta["projectId"] != "proj-beta" || mainMeta["environmentId"] != "env-beta" {
		t.Fatalf("mainTrajectoryUpdate.metadata mismatch: %+v", mainMeta)
	}

	// 3. Standalone (No Project) conversation stays outside-of-project
	standalone, err := mgr.StartCascadeWithProject("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, nil, "", "")
	if err != nil {
		t.Fatalf("StartCascadeWithProject standalone: %v", err)
	}
	sSum := mgr.GetAllSummaries()[standalone.ID].(map[string]any)
	sMeta := sSum["trajectoryMetadata"].(map[string]any)
	if sMeta["projectId"] != "outside-of-project" {
		t.Fatalf("expected outside-of-project for standalone chat, got %+v", sMeta)
	}
}

type multiRoundFakeAPI struct {
	sampleFile string
	toolRounds int32
	turns      atomic.Int32
}

func (f *multiRoundFakeAPI) Capabilities(context.Context, commonpb.Model, *commonpb.ModelInfo) modelapiinterface.ModelAPICapabilities {
	return modelapiinterface.ModelAPICapabilities{}
}
func (f *multiRoundFakeAPI) ClassifyError(error) modelapiinterface.ClassifyErrorResult {
	return modelapiinterface.ClassifyErrorResult{}
}
func (f *multiRoundFakeAPI) Generate(_ context.Context, req *modelapiinterface.ModelRequest) (modelapiinterface.ModelResponseStream, error) {
	if req.RequestType == "checkpoint" {
		return &fakeModelStream{chunks: []*modelapiinterface.ModelResponseChunk{{DeltaText: "Title"}}}, nil
	}
	n := f.turns.Add(1)
	if n <= f.toolRounds {
		return &fakeModelStream{chunks: []*modelapiinterface.ModelResponseChunk{{
			DeltaToolCalls: []*commonpb.ChatToolCall{{
				Id:            fmt.Sprintf("tc-%d", n),
				Name:          "read_file",
				ArgumentsJson: `{"Path":"` + strings.ReplaceAll(f.sampleFile, `\`, `\\`) + `"}`,
			}},
		}}}, nil
	}
	return &fakeModelStream{chunks: []*modelapiinterface.ModelResponseChunk{{
		DeltaText: fmt.Sprintf("Finished after %d tool rounds.", f.toolRounds),
	}}}, nil
}

func TestMaxGeneratorInvocationsMatchesOfficialUnlimitedDefault(t *testing.T) {
	wsDir := t.TempDir()
	sample := filepath.Join(wsDir, "note.txt")
	if err := os.WriteFile(sample, []byte("ok\n"), 0o644); err != nil {
		t.Fatal(err)
	}

	// 1. Default (unlimited, matching official MaxGeneratorInvocations=-1/0): must exceed 16 turns.
	api20 := &multiRoundFakeAPI{sampleFile: sample, toolRounds: 20}
	done1 := make(chan *Conversation, 1)
	mgr1 := NewManager(ManagerConfig{
		AppDataDir:     t.TempDir(),
		DefaultWorkDir: wsDir,
		ModelAPI:       api20,
		OnTurnComplete: func(_ context.Context, c *Conversation, _ error) {
			select {
			case done1 <- c:
			default:
			}
		},
	})
	defer mgr1.Close()

	conv1, err := mgr1.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, []string{pathToFileURI(wsDir)})
	if err != nil {
		t.Fatal(err)
	}
	if err := mgr1.SendUserCascadeMessage(context.Background(), conv1.ID, "go", commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false); err != nil {
		t.Fatal(err)
	}
	select {
	case <-done1:
	case <-time.After(10 * time.Second):
		t.Fatal("timed out waiting for 20-round unlimited cascade")
	}
	if got := api20.turns.Load(); got != 21 {
		t.Fatalf("expected 21 invocations (20 tool rounds + final reply), got %d", got)
	}
	mgr1.mu.RLock()
	term1 := conv1.LastTerminationReason
	mgr1.mu.RUnlock()
	if term1 != "EXECUTOR_TERMINATION_REASON_NO_TOOL_CALL" {
		t.Fatalf("expected NO_TOOL_CALL termination, got %q", term1)
	}

	// 2. Explicit positive MaxGeneratorInvocations=3 stops after 3 invocations with MAX_INVOCATIONS.
	apiCap := &multiRoundFakeAPI{sampleFile: sample, toolRounds: 20}
	done2 := make(chan *Conversation, 1)
	mgr2 := NewManager(ManagerConfig{
		AppDataDir:     t.TempDir(),
		DefaultWorkDir: wsDir,
		ModelAPI:       apiCap,
		OnTurnComplete: func(_ context.Context, c *Conversation, _ error) {
			select {
			case done2 <- c:
			default:
			}
		},
	})
	defer mgr2.Close()

	conv2, err := mgr2.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, []string{pathToFileURI(wsDir)})
	if err != nil {
		t.Fatal(err)
	}
	if err := mgr2.SendUserCascadeMessageWithOptions(context.Background(), conv2.ID, SendMessageOptions{
		UserText:                "capped",
		Model:                   commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
		MaxGeneratorInvocations: 3,
	}); err != nil {
		t.Fatal(err)
	}
	select {
	case <-done2:
	case <-time.After(10 * time.Second):
		t.Fatal("timed out waiting for capped cascade")
	}
	if got := apiCap.turns.Load(); got != 3 {
		t.Fatalf("expected exactly 3 invocations when MaxGeneratorInvocations=3, got %d", got)
	}
	mgr2.mu.RLock()
	term2 := conv2.LastTerminationReason
	mgr2.mu.RUnlock()
	if term2 != "EXECUTOR_TERMINATION_REASON_MAX_INVOCATIONS" {
		t.Fatalf("expected MAX_INVOCATIONS termination, got %q", term2)
	}
}

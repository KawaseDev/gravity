package engine

import (
	"context"
	"encoding/json"
	"strings"
	"sync"
	"testing"
	"time"

	"lsrestored/cortex/chatconverters"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	"lsrestored/modelapiinterface"
)

type swarmTestStream struct {
	chunks []*modelapiinterface.ModelResponseChunk
	idx    int
}

func (s *swarmTestStream) Receive() bool {
	if s.idx >= len(s.chunks) {
		return false
	}
	s.idx++
	return true
}
func (s *swarmTestStream) Msg() *modelapiinterface.ModelResponseChunk {
	if s.idx == 0 || s.idx > len(s.chunks) {
		return nil
	}
	return s.chunks[s.idx-1]
}
func (s *swarmTestStream) Err() error   { return nil }
func (s *swarmTestStream) Close() error { return nil }

type scriptedModelAPI struct {
	mu       sync.Mutex
	requests []*modelapiinterface.ModelRequest
	respond  func(req *modelapiinterface.ModelRequest) []*modelapiinterface.ModelResponseChunk
}

func (a *scriptedModelAPI) Capabilities(context.Context, commonpb.Model, *commonpb.ModelInfo) modelapiinterface.ModelAPICapabilities {
	return modelapiinterface.ModelAPICapabilities{}
}
func (a *scriptedModelAPI) ClassifyError(error) modelapiinterface.ClassifyErrorResult {
	return modelapiinterface.ClassifyErrorResult{}
}
func (a *scriptedModelAPI) Generate(_ context.Context, req *modelapiinterface.ModelRequest) (modelapiinterface.ModelResponseStream, error) {
	a.mu.Lock()
	a.requests = append(a.requests, req)
	a.mu.Unlock()
	if req.RequestType == "checkpoint" {
		return &swarmTestStream{chunks: []*modelapiinterface.ModelResponseChunk{{DeltaText: "Swarm Test"}}}, nil
	}
	return &swarmTestStream{chunks: a.respond(req)}, nil
}

func TestCompactStepsIfNeeded(t *testing.T) {
	now := time.Now()
	steps := []chatconverters.TrajectoryStep{
		{Index: 0, Kind: chatconverters.StepUserInput, CreatedAt: now, UserText: strings.Repeat("alpha ", 200)},
		{Index: 1, Kind: chatconverters.StepPlannerResponse, CreatedAt: now, ResponseText: strings.Repeat("beta ", 200)},
		{Index: 2, Kind: chatconverters.StepUserInput, CreatedAt: now, UserText: strings.Repeat("gamma ", 200)},
		{Index: 3, Kind: chatconverters.StepPlannerResponse, CreatedAt: now, ToolCalls: []chatconverters.ToolCallRecord{{ID: "tc1", Name: "read_file", ArgumentsJSON: `{}`}}},
		{Index: 4, Kind: chatconverters.StepToolResult, CreatedAt: now, ToolCallID: "tc1", ToolName: "read_file", ToolOutput: "recent result"},
		{Index: 5, Kind: chatconverters.StepPlannerResponse, CreatedAt: now, ResponseText: "latest answer"},
	}

	compacted, did := compactStepsIfNeeded(steps, 100)
	if !did {
		t.Fatalf("expected compaction to trigger")
	}
	if !strings.Contains(compacted[0].UserText, "<CONTEXT_SUMMARY>") {
		t.Fatalf("expected <CONTEXT_SUMMARY> in compacted[0], got %q", compacted[0].UserText)
	}
	if len(compacted) >= len(steps) {
		t.Fatalf("expected fewer steps after compaction: before=%d after=%d", len(steps), len(compacted))
	}
	if compacted[1].Kind == chatconverters.StepToolResult {
		t.Fatalf("compaction must not orphan StepToolResult at index 1")
	}
}

func TestCompactStepsWithCheckpointModelAndFallback(t *testing.T) {
	if defaultCompactionThresholdTokens != 256000 {
		t.Fatalf("defaultCompactionThresholdTokens = %d, want 256000", defaultCompactionThresholdTokens)
	}
	now := time.Now()
	steps := []chatconverters.TrajectoryStep{
		{Index: 0, Kind: chatconverters.StepUserInput, CreatedAt: now, UserText: strings.Repeat("alpha ", 200)},
		{Index: 1, Kind: chatconverters.StepPlannerResponse, CreatedAt: now, ResponseText: strings.Repeat("beta ", 200)},
		{Index: 2, Kind: chatconverters.StepUserInput, CreatedAt: now, UserText: strings.Repeat("gamma ", 200)},
		{Index: 3, Kind: chatconverters.StepPlannerResponse, CreatedAt: now, ToolCalls: []chatconverters.ToolCallRecord{{ID: "tc1", Name: "read_file", ArgumentsJSON: `{}`}}},
		{Index: 4, Kind: chatconverters.StepToolResult, CreatedAt: now, ToolCallID: "tc1", ToolName: "read_file", ToolOutput: "recent result"},
		{Index: 5, Kind: chatconverters.StepPlannerResponse, CreatedAt: now, ResponseText: "latest answer"},
	}

	var gotCheckpointReq *modelapiinterface.ModelRequest
	fakeAPI := &scriptedModelAPI{}
	mgr := NewManager(ManagerConfig{
		AppDataDir:     t.TempDir(),
		DefaultWorkDir: t.TempDir(),
		ModelAPI:       fakeAPI,
	})
	defer mgr.Close()

	compacted, did := mgr.compactStepsWithCheckpoint(context.Background(), steps, 100, commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, "cascade-compact-1")
	if !did {
		t.Fatalf("expected checkpoint compaction to trigger")
	}
	fakeAPI.mu.Lock()
	for _, r := range fakeAPI.requests {
		if r.RequestType == "checkpoint" {
			gotCheckpointReq = r
		}
	}
	fakeAPI.mu.Unlock()
	if gotCheckpointReq == nil {
		t.Fatalf("expected upstream requestType=checkpoint call during compaction")
	}
	if gotCheckpointReq.CompletionConfig.GetMaxTokens() != 16384 {
		t.Fatalf("checkpoint MaxTokens = %d, want 16384", gotCheckpointReq.CompletionConfig.GetMaxTokens())
	}
	if !strings.Contains(compacted[0].UserText, "<CONTEXT_SUMMARY>") || !strings.Contains(compacted[0].UserText, "Swarm Test") {
		t.Fatalf("expected LLM checkpoint summary wrapped in <CONTEXT_SUMMARY>, got %q", compacted[0].UserText)
	}
	if compacted[1].Kind == chatconverters.StepToolResult {
		t.Fatalf("compaction must not orphan StepToolResult at index 1")
	}

	// Offline fallback (ModelAPI == nil) must still compact cleanly.
	offlineMgr := NewManager(ManagerConfig{
		AppDataDir:     t.TempDir(),
		DefaultWorkDir: t.TempDir(),
	})
	defer offlineMgr.Close()
	fb, didFB := offlineMgr.compactStepsWithCheckpoint(context.Background(), steps, 100, commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, "cascade-compact-2")
	if !didFB || !strings.Contains(fb[0].UserText, "<CONTEXT_SUMMARY>") {
		t.Fatalf("expected offline deterministic fallback compaction, did=%v", didFB)
	}
}

func TestSwarmCoordinatorAndMultimodalEngineFlow(t *testing.T) {
	wsDir := t.TempDir()
	appDir := t.TempDir()

	var coordTurn int
	var mu sync.Mutex
	workerReplies := map[string]bool{}

	fakeAPI := &scriptedModelAPI{
		respond: func(req *modelapiinterface.ModelRequest) []*modelapiinterface.ModelResponseChunk {
			mu.Lock()
			defer mu.Unlock()
			// Identify whether this is a worker or the coordinator by SwarmContext in system prompt
			if strings.Contains(req.SystemPrompt, `swarm member "worker-1"`) {
				workerReplies["worker-1"] = true
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "@coordinator worker-1 finished slice A"}}
			}
			if strings.Contains(req.SystemPrompt, `swarm member "worker-2"`) {
				workerReplies["worker-2"] = true
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "@coordinator worker-2 finished slice B"}}
			}
			coordTurn++
			if coordTurn == 1 {
				args, _ := json.Marshal(map[string]any{
					"action":    "add",
					"name":      "worker",
					"tasks":     []string{"slice A", "slice B"},
					"brief":     "Process your slice and report back to @coordinator",
					"workspace": "share",
				})
				return []*modelapiinterface.ModelResponseChunk{{
					DeltaToolCalls: []*commonpb.ChatToolCall{{
						Id:            "call-swarm-add",
						Name:          "swarm",
						ArgumentsJson: string(args),
					}},
				}}
			}
			return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Coordinator received updates."}}
		},
	}

	mgr := NewManager(ManagerConfig{
		AppDataDir:       appDir,
		DefaultWorkDir:   wsDir,
		ModelAPI:         fakeAPI,
		EnableSwarmTools: true,
	})
	defer mgr.Close()

	conv, err := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, nil)
	if err != nil {
		t.Fatalf("StartCascade: %v", err)
	}
	pngBytes := []byte{0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a}
	err = mgr.SendUserCascadeMessageWithMedia(
		context.Background(),
		conv.ID,
		"Coordinate two workers on this image",
		[]chatconverters.MediaAttachment{{MIMEType: "image/png", Data: pngBytes}},
		commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
		false,
	)
	if err != nil {
		t.Fatalf("SendUserCascadeMessageWithMedia: %v", err)
	}

	deadline := time.Now().Add(8 * time.Second)
	for time.Now().Before(deadline) {
		mu.Lock()
		done := workerReplies["worker-1"] && workerReplies["worker-2"] && coordTurn >= 2
		mu.Unlock()
		if done && mgr.IsAllFullyIdle() {
			break
		}
		time.Sleep(50 * time.Millisecond)
	}

	mu.Lock()
	w1, w2 := workerReplies["worker-1"], workerReplies["worker-2"]
	mu.Unlock()
	if !w1 || !w2 {
		t.Fatalf("expected both sharded swarm workers to run: worker-1=%v worker-2=%v", w1, w2)
	}

	// Verify multimodal inline data arrived on the first agent ModelRequest
	fakeAPI.mu.Lock()
	var sawMedia bool
	var sawSwarmTool bool
	for _, r := range fakeAPI.requests {
		if r.RequestType != "agent" {
			continue
		}
		for _, msg := range r.Messages {
			if len(msg.GetMedia()) > 0 && msg.GetMedia()[0].GetMimeType() == "image/png" {
				sawMedia = true
			}
		}
		for _, td := range r.Tools {
			if td.GetName() == "swarm" {
				sawSwarmTool = true
			}
		}
	}
	fakeAPI.mu.Unlock()
	if !sawMedia {
		t.Errorf("expected image/png media attachment on outbound ModelRequest")
	}
	if !sawSwarmTool {
		t.Errorf("expected swarm tool schema on outbound ModelRequest")
	}

	ov := mgr.GetSwarmOverview(conv.ID)
	if ov == nil {
		t.Fatalf("expected non-nil SwarmOverview")
	}
	rawOv, _ := json.Marshal(ov)
	if !strings.Contains(string(rawOv), "worker-1 finished slice A") || !strings.Contains(string(rawOv), "worker-2 finished slice B") {
		t.Errorf("expected worker replies on swarm board: %s", rawOv)
	}
}

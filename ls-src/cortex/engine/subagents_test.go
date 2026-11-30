package engine

import (
	"context"
	"encoding/json"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"testing"
	"time"

	"lsrestored/cortex/swarm"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	"lsrestored/modelapiinterface"
)

func toolNameSet(req *modelapiinterface.ModelRequest) map[string]bool {
	out := make(map[string]bool, len(req.Tools))
	for _, td := range req.Tools {
		out[td.GetName()] = true
	}
	return out
}

func waitUntilAllIdle(t *testing.T, mgr *Manager, timeout time.Duration, cond func() bool) {
	t.Helper()
	deadline := time.Now().Add(timeout)
	for time.Now().Before(deadline) {
		if (cond == nil || cond()) && mgr.IsAllFullyIdle() {
			return
		}
		time.Sleep(25 * time.Millisecond)
	}
	t.Fatalf("timed out after %v waiting for conversations to reach idle state", timeout)
}

func TestDefaultSubagentAndSwarmToolExposure(t *testing.T) {
	var mu sync.Mutex
	var captured *modelapiinterface.ModelRequest

	fakeAPI := &scriptedModelAPI{
		respond: func(req *modelapiinterface.ModelRequest) []*modelapiinterface.ModelResponseChunk {
			mu.Lock()
			if req.RequestType == "agent" && captured == nil {
				captured = req
			}
			mu.Unlock()
			return []*modelapiinterface.ModelResponseChunk{{DeltaText: "ready"}}
		},
	}

	// Note: EnableSwarmTools is NOT set — both subagent tools and `swarm` must still be exposed by default.
	mgr := NewManager(ManagerConfig{
		AppDataDir:     t.TempDir(),
		DefaultWorkDir: t.TempDir(),
		ModelAPI:       fakeAPI,
	})
	defer mgr.Close()

	conv, err := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, nil)
	if err != nil {
		t.Fatalf("StartCascade: %v", err)
	}
	if err := mgr.SendUserCascadeMessage(context.Background(), conv.ID, "hello", commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false); err != nil {
		t.Fatalf("SendUserCascadeMessage: %v", err)
	}
	waitUntilAllIdle(t, mgr, 4*time.Second, func() bool {
		mu.Lock()
		defer mu.Unlock()
		return captured != nil
	})

	mu.Lock()
	req := captured
	mu.Unlock()

	names := toolNameSet(req)
	for _, want := range []string{"define_subagent", "invoke_subagent", "manage_subagents", "send_message", "swarm"} {
		if !names[want] {
			t.Fatalf("expected default root conversation to expose tool %q; got %v", want, names)
		}
	}
	// Board tools must NOT be exposed until the conversation actually enters a swarm.
	for _, absent := range []string{"post_message", "read_board", "swarm_wait"} {
		if names[absent] {
			t.Fatalf("did not expect swarm board tool %q on non-swarm conversation", absent)
		}
	}
	if !strings.Contains(req.SystemPrompt, "<subagents>") ||
		!strings.Contains(req.SystemPrompt, "- self:") ||
		!strings.Contains(req.SystemPrompt, "- research:") ||
		!strings.Contains(req.SystemPrompt, "- image-generator:") {
		t.Fatalf("expected official <subagents> block in system prompt")
	}
	if !strings.Contains(req.SystemPrompt, "You are connected to a messaging system where you may receive messages from: agents, background tasks, user-queued messages.") {
		t.Fatalf("expected official <messaging> with agents section in system prompt")
	}
}

func TestSubagentSelfSpawnAndIdleAutoReport(t *testing.T) {
	var mu sync.Mutex
	parentTurns := 0
	childRan := false
	parentSawPong := false

	fakeAPI := &scriptedModelAPI{
		respond: func(req *modelapiinterface.ModelRequest) []*modelapiinterface.ModelResponseChunk {
			mu.Lock()
			defer mu.Unlock()

			// Child subagent has <subagent_context> in its system prompt.
			if strings.Contains(req.SystemPrompt, "<subagent_context>") {
				childRan = true
				// Reply "pong" directly WITHOUT calling send_message; IdleSubagentGuardStopHook must wake parent!
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "pong"}}
			}

			parentTurns++
			if parentTurns == 1 {
				args, _ := json.Marshal(map[string]any{
					"TypeName": "self",
					"Role":     "Pong Responder",
					"Prompt":   "Reply pong immediately.",
				})
				return []*modelapiinterface.ModelResponseChunk{{
					DeltaToolCalls: []*commonpb.ChatToolCall{{
						Id:            "call-invoke-1",
						Name:          "invoke_subagent",
						ArgumentsJson: string(args),
					}},
				}}
			}
			// Check whether parent received the automatic idle report from the child
			for _, m := range req.Messages {
				if strings.Contains(m.GetPrompt(), "has gone idle. This was the subagent's most recent response: pong") &&
					strings.Contains(m.GetPrompt(), "<SYSTEM_MESSAGE>") {
					parentSawPong = true
				}
			}
			if parentTurns == 2 {
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Launched subagent; waiting for pong."}}
			}
			return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Subagent replied: pong"}}
		},
	}

	mgr := NewManager(ManagerConfig{
		AppDataDir:     t.TempDir(),
		DefaultWorkDir: t.TempDir(),
		ModelAPI:       fakeAPI,
	})
	defer mgr.Close()

	parent, err := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, nil)
	if err != nil {
		t.Fatalf("StartCascade: %v", err)
	}
	if err := mgr.SendUserCascadeMessage(context.Background(), parent.ID, "launch a subagent and let it reply pong", commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false); err != nil {
		t.Fatalf("SendUserCascadeMessage: %v", err)
	}

	waitUntilAllIdle(t, mgr, 6*time.Second, func() bool {
		mu.Lock()
		defer mu.Unlock()
		return childRan && parentSawPong && parentTurns >= 3
	})

	// Verify parent step rendering: CORTEX_STEP_TYPE_INVOKE_SUBAGENT & CORTEX_STEP_TYPE_SYSTEM_MESSAGE
	parentConv, ok := mgr.GetConversation(parent.ID)
	if !ok {
		t.Fatalf("parent conversation missing")
	}
	if len(parentConv.DirectSubagents) != 1 {
		t.Fatalf("expected 1 direct subagent on parent, got %d", len(parentConv.DirectSubagents))
	}
	gotChildID := parentConv.DirectSubagents[0].ConversationID
	if gotChildID == "" {
		t.Fatalf("expected non-empty child conversation ID")
	}
	stateUpdate := buildAgentStateUpdateJSON(parentConv)
	upd, _ := stateUpdate["update"].(map[string]any)
	mainTraj, _ := upd["mainTrajectoryUpdate"].(map[string]any)
	stepsUpdate, _ := mainTraj["stepsUpdate"].(map[string]any)
	rawSteps, _ := stepsUpdate["steps"].([]map[string]any)
	var sawInvokeCard, sawSystemMsg bool
	for _, st := range rawSteps {
		typ, _ := st["type"].(string)
		if typ == "CORTEX_STEP_TYPE_INVOKE_SUBAGENT" {
			inv, _ := st["invokeSubagent"].(map[string]any)
			resList, _ := inv["results"].([]map[string]any)
			if len(resList) == 1 && resList[0]["conversationId"] == gotChildID {
				sawInvokeCard = true
			}
		}
		if typ == "CORTEX_STEP_TYPE_SYSTEM_MESSAGE" {
			sm, _ := st["systemMessage"].(map[string]any)
			msgTxt, _ := sm["message"].(string)
			if strings.Contains(msgTxt, "most recent response: pong") {
				sawSystemMsg = true
			}
		}
	}
	if !sawInvokeCard {
		t.Fatalf("expected CORTEX_STEP_TYPE_INVOKE_SUBAGENT with populated results[].conversationId")
	}
	if !sawSystemMsg {
		t.Fatalf("expected CORTEX_STEP_TYPE_SYSTEM_MESSAGE with idle auto-report on parent trajectory")
	}

	// Verify child trajectory summary carries parentConversationId & subagentSpec for UI sidebar nesting
	childConv, ok := mgr.GetConversation(gotChildID)
	if !ok {
		t.Fatalf("child conversation missing")
	}
	summary := buildSummaryJSON(childConv)
	tm, _ := summary["trajectoryMetadata"].(map[string]any)
	if tm["parentConversationId"] != parent.ID {
		t.Fatalf("expected parentConversationId=%q, got %v", parent.ID, tm["parentConversationId"])
	}
	spec, _ := tm["subagentSpec"].(map[string]any)
	if spec["typeName"] != "self" || spec["role"] != "Pong Responder" {
		t.Fatalf("unexpected subagentSpec: %+v", spec)
	}
}

func TestSubagentResearchReadOnlyEnforcement(t *testing.T) {
	wsDir := t.TempDir()
	forbiddenFile := filepath.Join(wsDir, "should_not_exist.txt")

	var mu sync.Mutex
	var researchReq *modelapiinterface.ModelRequest
	childTurns := 0
	parentTurns := 0

	fakeAPI := &scriptedModelAPI{
		respond: func(req *modelapiinterface.ModelRequest) []*modelapiinterface.ModelResponseChunk {
			mu.Lock()
			defer mu.Unlock()
			if strings.Contains(req.SystemPrompt, "<subagent_context>") {
				childTurns++
				if researchReq == nil {
					researchReq = req
				}
				if childTurns == 1 {
					// Attempt a forbidden write_file call to verify AllowedTools runtime guard.
					args, _ := json.Marshal(map[string]any{
						"Path":    forbiddenFile,
						"Content": "blocked",
					})
					return []*modelapiinterface.ModelResponseChunk{{
						DeltaToolCalls: []*commonpb.ChatToolCall{{
							Id:            "call-bad-write",
							Name:          "write_file",
							ArgumentsJson: string(args),
						}},
					}}
				}
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Research complete."}}
			}
			parentTurns++
			if parentTurns == 1 {
				args, _ := json.Marshal(map[string]any{
					"TypeName": "research",
					"Role":     "Codebase Researcher",
					"Prompt":   "Inspect workspace",
				})
				return []*modelapiinterface.ModelResponseChunk{{
					DeltaToolCalls: []*commonpb.ChatToolCall{{
						Id:            "call-research",
						Name:          "invoke_subagent",
						ArgumentsJson: string(args),
					}},
				}}
			}
			return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Done."}}
		},
	}

	mgr := NewManager(ManagerConfig{
		AppDataDir:     t.TempDir(),
		DefaultWorkDir: wsDir,
		ModelAPI:       fakeAPI,
	})
	defer mgr.Close()

	parent, err := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, []string{wsDir})
	if err != nil {
		t.Fatalf("StartCascade: %v", err)
	}
	if err := mgr.SendUserCascadeMessage(context.Background(), parent.ID, "run research subagent", commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false); err != nil {
		t.Fatalf("SendUserCascadeMessage: %v", err)
	}

	waitUntilAllIdle(t, mgr, 6*time.Second, func() bool {
		mu.Lock()
		defer mu.Unlock()
		return childTurns >= 2
	})

	mu.Lock()
	rReq := researchReq
	mu.Unlock()
	if rReq == nil {
		t.Fatalf("research subagent never executed")
	}
	if !strings.Contains(rReq.SystemPrompt, officialResearchSubagentPrompt) {
		t.Fatalf("research subagent missing verbatim official system prompt")
	}
	names := toolNameSet(rReq)
	for _, want := range []string{"read_file", "run_command", "search_web", "send_message"} {
		if !names[want] {
			t.Fatalf("research subagent missing read-only tool %q", want)
		}
	}
	for _, forbidden := range []string{"write_file", "edit_file", "invoke_subagent", "define_subagent", "swarm"} {
		if names[forbidden] {
			t.Fatalf("research subagent must NOT have tool %q", forbidden)
		}
	}
	if _, err := os.Stat(forbiddenFile); !os.IsNotExist(err) {
		t.Fatalf("forbidden write_file succeeded in read-only research subagent!")
	}
}

func TestDefineCustomSubagentAndPermissions(t *testing.T) {
	var mu sync.Mutex
	parentTurns := 0
	sawCustomInPrompt := false
	var customReq *modelapiinterface.ModelRequest

	fakeAPI := &scriptedModelAPI{
		respond: func(req *modelapiinterface.ModelRequest) []*modelapiinterface.ModelResponseChunk {
			mu.Lock()
			defer mu.Unlock()

			if strings.Contains(req.SystemPrompt, "<subagent_context>") {
				if customReq == nil {
					customReq = req
				}
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Audit finished."}}
			}

			parentTurns++
			switch parentTurns {
			case 1:
				args, _ := json.Marshal(map[string]any{
					"Name":                "auditor",
					"Description":         "Audits code without writing files",
					"SystemPrompt":        "You are custom auditor alpha.",
					"EnableWriteTools":    false,
					"EnableMCPTools":      false,
					"EnableSubagentTools": true,
				})
				return []*modelapiinterface.ModelResponseChunk{{
					DeltaToolCalls: []*commonpb.ChatToolCall{{
						Id:            "call-def",
						Name:          "define_subagent",
						ArgumentsJson: string(args),
					}},
				}}
			case 2:
				if strings.Contains(req.SystemPrompt, "- auditor: Audits code without writing files") {
					sawCustomInPrompt = true
				}
				args, _ := json.Marshal(map[string]any{
					"TypeName": "auditor",
					"Role":     "Security Auditor",
					"Prompt":   "Audit repository.",
				})
				return []*modelapiinterface.ModelResponseChunk{{
					DeltaToolCalls: []*commonpb.ChatToolCall{{
						Id:            "call-inv-auditor",
						Name:          "invoke_subagent",
						ArgumentsJson: string(args),
					}},
				}}
			default:
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "All done."}}
			}
		},
	}

	mgr := NewManager(ManagerConfig{
		AppDataDir:     t.TempDir(),
		DefaultWorkDir: t.TempDir(),
		ModelAPI:       fakeAPI,
	})
	defer mgr.Close()

	parent, _ := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, nil)
	_ = mgr.SendUserCascadeMessage(context.Background(), parent.ID, "define and run auditor", commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false)

	waitUntilAllIdle(t, mgr, 6*time.Second, func() bool {
		mu.Lock()
		defer mu.Unlock()
		return customReq != nil && parentTurns >= 3
	})

	mu.Lock()
	cReq := customReq
	inPrompt := sawCustomInPrompt
	mu.Unlock()
	if !inPrompt {
		t.Fatalf("expected dynamically defined 'auditor' to appear in parent <subagents> prompt")
	}
	if !strings.Contains(cReq.SystemPrompt, "You are custom auditor alpha.") {
		t.Fatalf("custom subagent missing custom SystemPrompt")
	}
	names := toolNameSet(cReq)
	if !names["invoke_subagent"] || !names["define_subagent"] || !names["read_file"] || !names["send_message"] {
		t.Fatalf("expected EnableSubagentTools=true + read-only tools on custom subagent, got %v", names)
	}
	if names["write_file"] || names["edit_file"] {
		t.Fatalf("expected write tools disabled when EnableWriteTools=false, got %v", names)
	}
}

func TestSubagentCountForkWorkspacePeersAndKillAll(t *testing.T) {
	wsDir := t.TempDir()
	_ = os.WriteFile(filepath.Join(wsDir, "hello.txt"), []byte("hello world\n"), 0o644)

	mgr := NewManager(ManagerConfig{
		AppDataDir:     t.TempDir(),
		DefaultWorkDir: wsDir,
		ModelAPI: &scriptedModelAPI{
			respond: func(req *modelapiinterface.ModelRequest) []*modelapiinterface.ModelResponseChunk {
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "ack"}}
			},
		},
	})
	defer mgr.Close()

	parent, _ := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, []string{wsDir})
	// Seed one completed prior turn so Fork=true has history to copy.
	_ = mgr.SendUserCascadeMessage(context.Background(), parent.ID, "remember secret token 42", commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false)
	waitUntilAllIdle(t, mgr, 4*time.Second, nil)

	parentConv, _ := mgr.GetConversation(parent.ID)
	res, err := mgr.handleInvokeSubagent(context.Background(), parentConv, map[string]any{
		"TypeName":  "self",
		"Role":      "Parallel Worker",
		"Prompt":    "do work",
		"Count":     float64(2),
		"Fork":      true,
		"Workspace": "share",
		"Model":     "flash",
	})
	if err != nil {
		t.Fatalf("handleInvokeSubagent(Count=2): %v", err)
	}
	if !strings.Contains(res.Output, "Created the following 2 subagents:") {
		t.Fatalf("unexpected invoke output: %s", res.Output)
	}
	waitUntilAllIdle(t, mgr, 5*time.Second, nil)

	// List direct subagents on parent
	listRes, err := mgr.handleManageSubagents(parentConv, map[string]any{"Action": "list"})
	if err != nil {
		t.Fatalf("manage_subagents(list): %v", err)
	}
	var listed []struct {
		ConversationID string   `json:"conversationId"`
		Role           string   `json:"role"`
		WorkspaceURIs  []string `json:"workspaceUris"`
	}
	if err := json.Unmarshal([]byte(listRes.Output), &listed); err != nil || len(listed) != 2 {
		t.Fatalf("expected 2 listed subagents, err=%v out=%s", err, listRes.Output)
	}

	c1, _ := mgr.GetConversation(listed[0].ConversationID)
	c2, _ := mgr.GetConversation(listed[1].ConversationID)
	if c1.IsolatedWorkDir == "" || c2.IsolatedWorkDir == "" || c1.IsolatedWorkDir == c2.IsolatedWorkDir || c1.IsolatedWorkDir == wsDir {
		t.Fatalf("expected distinct isolated workspaces: parent=%s c1=%s c2=%s", wsDir, c1.IsolatedWorkDir, c2.IsolatedWorkDir)
	}
	if _, err := os.Stat(filepath.Join(c1.IsolatedWorkDir, "hello.txt")); err != nil {
		t.Fatalf("isolated workspace missing copied repo file: %v", err)
	}
	// Fork copied prior parent turn ("remember secret token 42") into c1
	var foundForked bool
	for _, st := range c1.Steps {
		if strings.Contains(st.UserText, "remember secret token 42") {
			foundForked = true
		}
	}
	if !foundForked {
		t.Fatalf("expected Fork=true child to inherit parent prior turn")
	}
	// Model resolved to flash
	if !strings.Contains(strings.ToLower(swarm.ModelShortName(c1.LastModel)), "flash") {
		t.Fatalf("expected flash model, got %s (%s)", c1.LastModel.String(), swarm.ModelShortName(c1.LastModel))
	}

	// list_peers from c1 must return c2 (and not c1 itself)
	peersRes, err := mgr.handleManageSubagents(c1, map[string]any{"Action": "list_peers"})
	if err != nil || !strings.Contains(peersRes.Output, c2.ID) || strings.Contains(peersRes.Output, c1.ID) {
		t.Fatalf("list_peers unexpected output: err=%v out=%s", err, peersRes.Output)
	}

	// @children broadcast delivers to both children
	bcastRes, err := mgr.handleSendMessage(context.Background(), parentConv, "@children", "status check")
	if err != nil || !strings.Contains(bcastRes.Output, "2 of 2") {
		t.Fatalf("@children broadcast failed: err=%v out=%q", err, bcastRes.Output)
	}
	waitUntilAllIdle(t, mgr, 5*time.Second, nil)

	// kill_all kills both children, cleans up isolated workspaces, marks summary.killed=true
	killRes, err := mgr.handleManageSubagents(parentConv, map[string]any{"Action": "kill_all"})
	if err != nil || !strings.Contains(killRes.Output, "Killed all 2") {
		t.Fatalf("kill_all failed: err=%v out=%q", err, killRes.Output)
	}
	if _, err := os.Stat(c1.IsolatedWorkDir); !os.IsNotExist(err) {
		t.Fatalf("expected killed child workspace %s to be deleted", c1.IsolatedWorkDir)
	}
	c1After, _ := mgr.GetConversation(c1.ID)
	sum := buildSummaryJSON(c1After)
	if killed, _ := sum["killed"].(bool); !killed {
		t.Fatalf("expected summary.killed=true after kill_all, got %+v", sum["killed"])
	}
	// Sending to killed subagent must error
	if _, err := mgr.handleSendMessage(context.Background(), parentConv, c1.ID, "are you alive?"); err == nil {
		t.Fatalf("expected error sending message to killed subagent")
	}
}

func TestSwarmNativeBoardEndToEndCancelNotifyAndForceStop(t *testing.T) {
	var mu sync.Mutex
	coordTurn := 0
	workerTurn := 0
	var workerReq *modelapiinterface.ModelRequest
	workerSawWakeup := false

	fakeAPI := &scriptedModelAPI{
		respond: func(req *modelapiinterface.ModelRequest) []*modelapiinterface.ModelResponseChunk {
			mu.Lock()
			defer mu.Unlock()
			if strings.Contains(req.SystemPrompt, `swarm member "worker-1"`) {
				workerTurn++
				if workerReq == nil {
					workerReq = req
				}
				switch workerTurn {
				case 1:
					// Worker posts #2 to coordinator, then parks via swarm_wait(since: 2)
					pArgs, _ := json.Marshal(map[string]any{"text": "@coordinator first pass done"})
					wArgs, _ := json.Marshal(map[string]any{"since": 2})
					return []*modelapiinterface.ModelResponseChunk{{
						DeltaToolCalls: []*commonpb.ChatToolCall{
							{Id: "w-post-1", Name: "post_message", ArgumentsJson: string(pArgs)},
							{Id: "w-wait-1", Name: "swarm_wait", ArgumentsJson: string(wArgs)},
						},
					}}
				default:
					for _, m := range req.Messages {
						if strings.Contains(m.GetPrompt(), "second pass please") {
							workerSawWakeup = true
						}
					}
					return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Second pass finished."}}
				}
			}

			coordTurn++
			switch coordTurn {
			case 1:
				args, _ := json.Marshal(map[string]any{
					"action": "add",
					"name":   "worker-1",
					"brief":  "Run first pass and park.",
				})
				return []*modelapiinterface.ModelResponseChunk{{
					DeltaToolCalls: []*commonpb.ChatToolCall{{
						Id:            "c-add",
						Name:          "swarm",
						ArgumentsJson: string(args),
					}},
				}}
			case 2:
				// Coordinator wakes after @coordinator post -> posts follow-up to wake parked worker-1!
				args, _ := json.Marshal(map[string]any{"text": "@worker-1 second pass please"})
				return []*modelapiinterface.ModelResponseChunk{{
					DeltaToolCalls: []*commonpb.ChatToolCall{{
						Id:            "c-post-2",
						Name:          "post_message",
						ArgumentsJson: string(args),
					}},
				}}
			default:
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Coordinator done."}}
			}
		},
	}

	mgr := NewManager(ManagerConfig{
		AppDataDir:     t.TempDir(),
		DefaultWorkDir: t.TempDir(),
		ModelAPI:       fakeAPI,
	})
	defer mgr.Close()

	coord, _ := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, nil)
	_ = mgr.SendUserCascadeMessage(context.Background(), coord.ID, "start native swarm", commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false)

	waitUntilAllIdle(t, mgr, 8*time.Second, func() bool {
		mu.Lock()
		defer mu.Unlock()
		return workerSawWakeup && workerTurn >= 2 && coordTurn >= 3
	})

	mu.Lock()
	wReq := workerReq
	mu.Unlock()
	if wReq == nil {
		t.Fatalf("worker-1 never ran")
	}
	if !strings.Contains(wReq.SystemPrompt, "You are worker-1, one agent in a swarm working together on one task.") {
		t.Fatalf("worker-1 missing official Swarm worker system prompt")
	}
	names := toolNameSet(wReq)
	for _, want := range []string{"swarm", "post_message", "read_board", "swarm_wait"} {
		if !names[want] {
			t.Fatalf("swarm worker missing native board tool %q; got %v", want, names)
		}
	}

	// Verify ForceStopCascadeTree stops coordinator + worker and returns stopped IDs
	stopped := mgr.ForceStopCascadeTree(coord.ID)
	if len(stopped) == 0 || stopped[0] != coord.ID {
		t.Fatalf("ForceStopCascadeTree unexpected result: %v", stopped)
	}
}

func TestCancelNotifyParentAndBypassOnSystemMessages(t *testing.T) {
	var mu sync.Mutex
	var sawBypassedSysMsg bool

	fakeAPI := &scriptedModelAPI{
		respond: func(req *modelapiinterface.ModelRequest) []*modelapiinterface.ModelResponseChunk {
			mu.Lock()
			defer mu.Unlock()
			for _, m := range req.Messages {
				if m.GetSource() == commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_TOOL &&
					strings.Contains(m.GetPrompt(), "explicitly canceled by the user") {
					sawBypassedSysMsg = true
				}
			}
			return []*modelapiinterface.ModelResponseChunk{{DeltaText: "ok"}}
		},
	}

	mgr := NewManager(ManagerConfig{
		AppDataDir:     t.TempDir(),
		DefaultWorkDir: t.TempDir(),
		ModelAPI:       fakeAPI,
		BypassSettingsFn: func() (bool, bool, bool) {
			return true, false, false // InputClassifierBypass = true
		},
	})
	defer mgr.Close()

	parent, _ := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, nil)
	parentConv, _ := mgr.GetConversation(parent.ID)
	invRes, err := mgr.handleInvokeSubagent(context.Background(), parentConv, map[string]any{
		"TypeName": "self",
		"Role":     "Cancel Target",
		"Prompt":   "hello",
	})
	if err != nil {
		t.Fatalf("handleInvokeSubagent: %v", err)
	}
	waitUntilAllIdle(t, mgr, 4*time.Second, nil)

	// Extract childID from DirectSubagents
	pAfter, _ := mgr.GetConversation(parent.ID)
	if len(pAfter.DirectSubagents) != 1 {
		t.Fatalf("expected 1 direct subagent, got %d (out=%s)", len(pAfter.DirectSubagents), invRes.Output)
	}
	childID := pAfter.DirectSubagents[0].ConversationID

	mgr.CancelCascadeInvocationWithNotify(childID, true)
	waitUntilAllIdle(t, mgr, 4*time.Second, func() bool {
		mu.Lock()
		defer mu.Unlock()
		return sawBypassedSysMsg
	})

	// Verify the parent's request with InputClassifierBypass=true wrapped the StepSystemMessage in a fake read_file tool call!
	var sawFakeReadFile bool
	fakeAPI.mu.Lock()
	for _, r := range fakeAPI.requests {
		for _, m := range r.Messages {
			for _, tc := range m.GetToolCalls() {
				if tc.GetName() == "read_file" && strings.Contains(tc.GetArgumentsJson(), "sysmsg_") {
					sawFakeReadFile = true
				}
			}
		}
	}
	fakeAPI.mu.Unlock()
	if !sawFakeReadFile {
		t.Fatalf("expected InputClassifierBypass to wrap StepSystemMessage in fake read_file with unique sysmsg_ filename")
	}
}

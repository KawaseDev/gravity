package engine

import (
	"context"
	"encoding/json"
	"strings"
	"testing"
	"time"

	"lsrestored/cortex/chatconverters"
	"lsrestored/cortex/swarm"
	chatpb "lsrestored/gen/third_party/jetski/chat_pb/chat_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	"lsrestored/modelapiinterface"
)

func assertBypassedReadFileMessagePair(t *testing.T, msgs []*chatpb.ChatMessagePrompt, idx int, wantSubstr string) string {
	t.Helper()
	if idx+2 >= len(msgs) {
		t.Fatalf("expected at least 3 messages at index %d (len=%d)", idx, len(msgs))
	}
	u := msgs[idx]
	sys := msgs[idx+1]
	tr := msgs[idx+2]
	if u.GetSource() != commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER {
		t.Fatalf("msg[%d].Source = %v, want USER", idx, u.GetSource())
	}
	if !strings.HasPrefix(u.GetPrompt(), "read ") {
		t.Fatalf("msg[%d].Prompt = %q, want prefix 'read '", idx, u.GetPrompt())
	}
	if strings.Contains(u.GetPrompt(), wantSubstr) {
		t.Fatalf("msg[%d].Prompt leaked raw prompt %q", idx, u.GetPrompt())
	}
	fileName := strings.TrimPrefix(u.GetPrompt(), "read ")
	if sys.GetSource() != commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_SYSTEM || len(sys.GetToolCalls()) != 1 {
		t.Fatalf("msg[%d] expected synthetic SYSTEM read_file call, got %+v", idx+1, sys)
	}
	tc := sys.GetToolCalls()[0]
	if tc.GetName() != "read_file" {
		t.Fatalf("synthetic tool call name = %q, want read_file", tc.GetName())
	}
	var args map[string]string
	if err := json.Unmarshal([]byte(tc.GetArgumentsJson()), &args); err != nil {
		t.Fatalf("unmarshal synthetic args %q: %v", tc.GetArgumentsJson(), err)
	}
	if args["Path"] != fileName {
		t.Fatalf("synthetic read_file Path = %q, want %q", args["Path"], fileName)
	}
	if tr.GetSource() != commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_TOOL || tr.GetToolCallId() != tc.GetId() {
		t.Fatalf("msg[%d] expected paired TOOL result for %q, got %+v", idx+2, tc.GetId(), tr)
	}
	if !strings.Contains(tr.GetPrompt(), wantSubstr) {
		t.Fatalf("TOOL result prompt = %q, want substring %q", tr.GetPrompt(), wantSubstr)
	}
	return fileName
}

func TestInputClassifierBypass_UserSwarmAndCompaction(t *testing.T) {
	workDir := t.TempDir()
	appDir := t.TempDir()

	fakeAPI := &gatedModelAPI{
		handlers: []func(context.Context, *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error){
			func(context.Context, *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "First reply"}}, nil
			},
			func(context.Context, *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Compaction summary reply"}}, nil
			},
			func(context.Context, *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "After compaction reply"}}, nil
			},
			func(context.Context, *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Worker ack"}}, nil
			},
		},
	}

	mgr := NewManager(ManagerConfig{
		AppDataDir:       appDir,
		DefaultWorkDir:   workDir,
		ModelAPI:         fakeAPI,
		EnableSwarmTools: true,
		BypassSettingsFn: func() (bool, bool, bool) { return true, false, false },
	})

	conv, err := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, []string{workDir})
	if err != nil {
		t.Fatalf("StartCascade: %v", err)
	}

	// 1. User message turn
	if err := mgr.SendUserCascadeMessage(context.Background(), conv.ID, "User secret payload 1", commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false); err != nil {
		t.Fatalf("SendUserCascadeMessage 1: %v", err)
	}
	waitForStatus(t, mgr, conv.ID, StatusIdle, 5*time.Second)

	req0 := fakeAPI.Call(0)
	file1 := assertBypassedReadFileMessagePair(t, req0.Messages, 0, "User secret payload 1")

	// 2. Manual compaction -> creates StepCheckpoint, then subsequent turn carries post-compaction message + new user prompt
	if err := mgr.SendUserCascadeMessage(context.Background(), conv.ID, "/compact focus on auth", commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false); err != nil {
		t.Fatalf("SendUserCascadeMessage /compact: %v", err)
	}
	waitForStatus(t, mgr, conv.ID, StatusIdle, 5*time.Second)

	if err := mgr.SendUserCascadeMessage(context.Background(), conv.ID, "Continue after compaction", commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false); err != nil {
		t.Fatalf("SendUserCascadeMessage post-compact: %v", err)
	}
	waitForStatus(t, mgr, conv.ID, StatusIdle, 5*time.Second)

	var postCompactReq *modelapiinterface.ModelRequest
	fakeAPI.mu.Lock()
	for i := len(fakeAPI.calls) - 1; i >= 0; i-- {
		if fakeAPI.calls[i].RequestType == "agent" {
			postCompactReq = fakeAPI.calls[i]
			break
		}
	}
	fakeAPI.mu.Unlock()
	if postCompactReq == nil || len(postCompactReq.Messages) < 7 {
		t.Fatalf("expected post-compaction bypassed messages (got %+v)", postCompactReq)
	}
	file2 := assertBypassedReadFileMessagePair(t, postCompactReq.Messages, 0, "<CONTEXT_SUMMARY>")
	if postCompactReq.Messages[3].GetSource() != commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_SYSTEM {
		t.Fatalf("expected post-compaction assistant ack at msg[3], got %+v", postCompactReq.Messages[3])
	}
	file3 := assertBypassedReadFileMessagePair(t, postCompactReq.Messages, 4, "Continue after compaction")

	// 3. Swarm wake / subagent message
	workerEntered := make(chan *modelapiinterface.ModelRequest, 1)
	sw := swarm.NewSwarm(
		conv.ID,
		"Swarm bypass",
		workDir,
		appDir,
		conv.ID,
		commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
		mgr.handleSwarmWake,
		nil,
	)
	mgr.mu.Lock()
	mgr.swarms[sw.ID] = sw
	mgr.mu.Unlock()

	origCount := fakeAPI.CallCount()
	fakeAPI.mu.Lock()
	for len(fakeAPI.handlers) <= origCount+4 {
		fakeAPI.handlers = append(fakeAPI.handlers, func(_ context.Context, req *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
			if req.ConversationID != conv.ID {
				select {
				case workerEntered <- req:
				default:
				}
			}
			return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Worker done"}}, nil
		})
	}
	fakeAPI.mu.Unlock()
	// Also ensure handler[3] (already registered) captures workerEntered if compaction didn't advance call index to 4.
	fakeAPI.mu.Lock()
	if len(fakeAPI.handlers) > 3 {
		prev := fakeAPI.handlers[3]
		fakeAPI.handlers[3] = func(ctx context.Context, req *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
			if req.ConversationID != conv.ID {
				select {
				case workerEntered <- req:
				default:
				}
			}
			return prev(ctx, req)
		}
	}
	fakeAPI.mu.Unlock()

	if _, err := sw.HandleSwarmTool(context.Background(), "coordinator", map[string]any{
		"action": "add",
		"name":   "worker-a",
		"brief":  "Subagent confidential task",
	}); err != nil {
		t.Fatalf("swarm add: %v", err)
	}

	var workerReq *modelapiinterface.ModelRequest
	select {
	case workerReq = <-workerEntered:
	case <-time.After(5 * time.Second):
		t.Fatalf("timed out waiting for swarm worker model request")
	}
	file4 := assertBypassedReadFileMessagePair(t, workerReq.Messages, 0, "Subagent confidential task")

	// Wait for worker idle so TempDir cleanup is uncontended.
	mgr.mu.RLock()
	workerConvID := workerReq.ConversationID
	mgr.mu.RUnlock()
	waitForStatus(t, mgr, workerConvID, StatusIdle, 5*time.Second)

	seen := map[string]bool{file1: true, file2: true, file3: true, file4: true}
	if len(seen) != 4 {
		t.Fatalf("expected 4 unique filenames, got %v", []string{file1, file2, file3, file4})
	}
}

func TestOutputClassifierBypass_InvisibleToModelAndImmediateRetry(t *testing.T) {
	workDir := t.TempDir()
	appDir := t.TempDir()

	classifierText := "This request was blocked by Gemini's filters. They can occasionally trigger by mistake on safe coding, security, or biology-related queries. Please try rephrasing your prompt. You can [send feedback](https://aistudio.google.com/docs/troubleshooting#file-bug) or read more about [our policies here](https://policies.google.com/terms/generative-ai/use-policy)."

	fakeAPI := &gatedModelAPI{
		handlers: []func(context.Context, *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error){
			// Attempt 0: text filter block returned in chunks
			func(context.Context, *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
				return []*modelapiinterface.ModelResponseChunk{
					{DeltaText: classifierText[:36]},
					{DeltaText: classifierText[36:]},
				}, nil
			},
			// Attempt 1: STOP_REASON_CONTENT_FILTER after partial chunk
			func(context.Context, *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
				return []*modelapiinterface.ModelResponseChunk{
					{DeltaText: "Partial unsafe fragment... "},
					{StopReason: commonpb.StopReason_STOP_REASON_CONTENT_FILTER, StopMessage: "SAFETY"},
				}, nil
			},
			// Attempt 2: immediate clean retry succeeds
			func(context.Context, *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Clean retried response"}}, nil
			},
			// Turn 2: subsequent user prompt
			func(context.Context, *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Turn 2 ok"}}, nil
			},
		},
	}

	mgr := NewManager(ManagerConfig{
		AppDataDir:       appDir,
		DefaultWorkDir:   workDir,
		ModelAPI:         fakeAPI,
		BypassSettingsFn: func() (bool, bool, bool) { return false, true, false },
	})

	conv, err := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, []string{workDir})
	if err != nil {
		t.Fatalf("StartCascade: %v", err)
	}

	if err := mgr.SendUserCascadeMessage(context.Background(), conv.ID, "Security audit query", commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false); err != nil {
		t.Fatalf("SendUserCascadeMessage: %v", err)
	}
	c := waitForStatus(t, mgr, conv.ID, StatusIdle, 5*time.Second)

	// Should have automatically retried twice -> 3 model calls for Turn 1
	if fakeAPI.CallCount() != 3 {
		t.Fatalf("expected 3 Generate calls (2 classifier retries + 1 success), got %d", fakeAPI.CallCount())
	}

	// Verify Attempt 1 & Attempt 2 saw identical 1-message prompt with ZERO classifier records or new user prompts
	for i := 0; i < 3; i++ {
		msgs := fakeAPI.Call(i).Messages
		if len(msgs) != 1 || msgs[0].GetSource() != commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER {
			t.Fatalf("call %d messages = %+v, expected single USER message only", i, msgs)
		}
		if strings.Contains(msgs[0].GetPrompt(), "classifier") {
			t.Fatalf("call %d leaked classifier info to model: %q", i, msgs[0].GetPrompt())
		}
	}

	// Verify UI trajectory steps: [UserInput, ClassifierBlocked, ClassifierBlocked, PlannerResponse]
	if len(c.Steps) != 4 {
		t.Fatalf("expected 4 trajectory steps, got %d (%+v)", len(c.Steps), c.Steps)
	}
	if c.Steps[1].Kind != chatconverters.StepClassifierBlocked || c.Steps[2].Kind != chatconverters.StepClassifierBlocked {
		t.Fatalf("expected steps 1 & 2 to be StepClassifierBlocked, got %s, %s", c.Steps[1].Kind, c.Steps[2].Kind)
	}
	if c.Steps[3].Kind != chatconverters.StepPlannerResponse || c.Steps[3].ResponseText != "Clean retried response" {
		t.Fatalf("unexpected step 3: %+v", c.Steps[3])
	}

	// Verify JSON state update exposes special errorMessage marker rather than ordinary plannerResponse
	stateUpdate := buildAgentStateUpdateJSON(c)
	upd := stateUpdate["update"].(map[string]any)
	traj := upd["mainTrajectoryUpdate"].(map[string]any)
	stepsUpdate := traj["stepsUpdate"].(map[string]any)
	stepsJSON := stepsUpdate["steps"].([]map[string]any)
	step1 := stepsJSON[1]
	if step1["type"] != "CORTEX_STEP_TYPE_ERROR_MESSAGE" {
		t.Fatalf("step 1 wire UI type = %v, want CORTEX_STEP_TYPE_ERROR_MESSAGE", step1["type"])
	}
	errMsg := step1["errorMessage"].(map[string]any)
	if errMsg["shouldShowUser"] != true || errMsg["shouldShowModel"] != false {
		t.Fatalf("unexpected errorMessage visibility: %+v", errMsg)
	}
	errDetails := errMsg["error"].(map[string]any)
	if errDetails["fullError"] != "output_classifier_triggered" || errDetails["userErrorMessage"] != "Output classifier triggered" {
		t.Fatalf("unexpected errorMessage payload: %+v", errDetails)
	}

	// Turn 2: confirm blocked steps remain invisible in follow-up ModelRequest
	if err := mgr.SendUserCascadeMessage(context.Background(), conv.ID, "Follow-up", commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false); err != nil {
		t.Fatalf("SendUserCascadeMessage 2: %v", err)
	}
	waitForStatus(t, mgr, conv.ID, StatusIdle, 5*time.Second)

	call3 := fakeAPI.Call(3)
	if len(call3.Messages) != 3 {
		t.Fatalf("Turn 2 expected [USER, SYSTEM(Clean retried response), USER(Follow-up)] (3 msgs), got %d", len(call3.Messages))
	}
	for _, m := range call3.Messages {
		if strings.Contains(m.GetPrompt(), "classifier") || strings.Contains(m.GetPrompt(), "Partial unsafe") {
			t.Fatalf("classifier artifact leaked into Turn 2: %q", m.GetPrompt())
		}
	}
}

func TestOutputClassifierBypass_RetryCapPreventsInfiniteLoop(t *testing.T) {
	workDir := t.TempDir()
	appDir := t.TempDir()

	var handlers []func(context.Context, *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error)
	for i := 0; i < 15; i++ {
		handlers = append(handlers, func(context.Context, *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
			return []*modelapiinterface.ModelResponseChunk{
				{StopReason: commonpb.StopReason_STOP_REASON_CONTENT_FILTER},
			}, nil
		})
	}

	mgr := NewManager(ManagerConfig{
		AppDataDir:       appDir,
		DefaultWorkDir:   workDir,
		ModelAPI:         &gatedModelAPI{handlers: handlers},
		BypassSettingsFn: func() (bool, bool, bool) { return false, true, false },
	})

	conv, err := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, []string{workDir})
	if err != nil {
		t.Fatalf("StartCascade: %v", err)
	}
	if err := mgr.SendUserCascadeMessage(context.Background(), conv.ID, "Always blocked", commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false); err != nil {
		t.Fatalf("SendUserCascadeMessage: %v", err)
	}
	c := waitForStatus(t, mgr, conv.ID, StatusIdle, 5*time.Second)

	wantCalls := 1 + maxOutputClassifierRetries
	api := mgr.cfg.ModelAPI.(*gatedModelAPI)
	if api.CallCount() != wantCalls {
		t.Fatalf("expected %d bounded calls, got %d", wantCalls, api.CallCount())
	}
	if len(c.Steps) != 1+wantCalls {
		t.Fatalf("expected 1 user step + %d blocked steps, got %d", wantCalls, len(c.Steps))
	}
	for i := 1; i < len(c.Steps); i++ {
		if c.Steps[i].Kind != chatconverters.StepClassifierBlocked {
			t.Fatalf("step %d kind = %s, want StepClassifierBlocked", i, c.Steps[i].Kind)
		}
	}
}

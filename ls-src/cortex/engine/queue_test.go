package engine

import (
	"context"
	"encoding/base64"
	"strings"
	"sync"
	"testing"
	"time"

	"google.golang.org/protobuf/proto"

	"lsrestored/cortex/chatconverters"
	geminicoderpb "lsrestored/gen/third_party/gemini_coder/proto/gemini_coder_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	"lsrestored/modelapiinterface"
)

type gatedModelAPI struct {
	mu       sync.Mutex
	calls    []*modelapiinterface.ModelRequest
	handlers []func(ctx context.Context, req *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error)
}

func (g *gatedModelAPI) Capabilities(context.Context, commonpb.Model, *commonpb.ModelInfo) modelapiinterface.ModelAPICapabilities {
	return modelapiinterface.ModelAPICapabilities{}
}

func (g *gatedModelAPI) ClassifyError(error) modelapiinterface.ClassifyErrorResult {
	return modelapiinterface.ClassifyErrorResult{}
}

func (g *gatedModelAPI) Generate(ctx context.Context, req *modelapiinterface.ModelRequest) (modelapiinterface.ModelResponseStream, error) {
	if req.RequestType == "checkpoint" {
		return &fakeModelStream{chunks: []*modelapiinterface.ModelResponseChunk{{DeltaText: "Title"}}}, nil
	}
	g.mu.Lock()
	idx := len(g.calls)
	g.calls = append(g.calls, req)
	var h func(context.Context, *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error)
	if idx < len(g.handlers) {
		h = g.handlers[idx]
	}
	g.mu.Unlock()
	if h == nil {
		return &fakeModelStream{chunks: []*modelapiinterface.ModelResponseChunk{{DeltaText: "ok"}}}, nil
	}
	chunks, err := h(ctx, req)
	if err != nil {
		return nil, err
	}
	return &fakeModelStream{chunks: chunks}, nil
}

func (g *gatedModelAPI) CallCount() int {
	g.mu.Lock()
	defer g.mu.Unlock()
	return len(g.calls)
}

func (g *gatedModelAPI) Call(i int) *modelapiinterface.ModelRequest {
	g.mu.Lock()
	defer g.mu.Unlock()
	return g.calls[i]
}

func waitForStatus(t *testing.T, mgr *Manager, cascadeID, want string, timeout time.Duration) *Conversation {
	t.Helper()
	deadline := time.Now().Add(timeout)
	for time.Now().Before(deadline) {
		if c, ok := mgr.GetConversation(cascadeID); ok && c.Status == want {
			return c
		}
		time.Sleep(10 * time.Millisecond)
	}
	c, _ := mgr.GetConversation(cascadeID)
	t.Fatalf("timed out waiting for status %q (got %+v)", want, c)
	return nil
}

func TestQueuedMessages_WhenIdleFIFO(t *testing.T) {
	workDir := t.TempDir()
	appDir := t.TempDir()

	turn1Entered := make(chan struct{})
	turn1Release := make(chan struct{})
	turn2Entered := make(chan struct{})
	turn2Release := make(chan struct{})

	api := &gatedModelAPI{
		handlers: []func(context.Context, *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error){
			// Call 0 (turn 1, invocation 0): block until test queues Q1 & Q2, then emit a tool call.
			func(ctx context.Context, req *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
				close(turn1Entered)
				<-turn1Release
				return []*modelapiinterface.ModelResponseChunk{{
					DeltaToolCalls: []*commonpb.ChatToolCall{{
						Id:            "tc-list-1",
						Name:          "list_dir",
						ArgumentsJson: `{"DirectoryPath":"` + strings.ReplaceAll(workDir, `\`, `\\`) + `"}`,
					}},
				}}, nil
			},
			// Call 1 (turn 1, invocation 1): after tool call, Q1/Q2 must STILL NOT be delivered mid-turn.
			func(ctx context.Context, req *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
				for _, m := range req.Messages {
					if strings.Contains(m.GetPrompt(), "Queued Q1") || strings.Contains(m.GetPrompt(), "Queued Q2") {
						t.Errorf("WHEN_IDLE queued message leaked mid-turn: %q", m.GetPrompt())
					}
				}
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "turn 1 done"}}, nil
			},
			// Call 2 (turn 2 for Q1): Q1 delivered FIFO, Q2 must STILL remain queued.
			func(ctx context.Context, req *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
				close(turn2Entered)
				<-turn2Release
				hasQ1 := false
				for _, m := range req.Messages {
					if strings.Contains(m.GetPrompt(), "Queued Q1") {
						hasQ1 = true
					}
					if strings.Contains(m.GetPrompt(), "Queued Q2") {
						t.Errorf("Q2 should still be queued while Q1 runs")
					}
				}
				if !hasQ1 {
					t.Errorf("expected Q1 in turn 2 prompt")
				}
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Q1 done"}}, nil
			},
			// Call 3 (turn 3 for Q2): Q2 delivered FIFO after Q1 finishes.
			func(ctx context.Context, req *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
				hasQ2 := false
				for _, m := range req.Messages {
					if strings.Contains(m.GetPrompt(), "Queued Q2") {
						hasQ2 = true
					}
				}
				if !hasQ2 {
					t.Errorf("expected Q2 in turn 3 prompt")
				}
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Q2 done"}}, nil
			},
		},
	}

	mgr := NewManager(ManagerConfig{
		AppDataDir:     appDir,
		DefaultWorkDir: workDir,
		ModelAPI:       api,
	})
	conv, _ := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, []string{workDir})

	if err := mgr.SendUserCascadeMessageWithOptions(context.Background(), conv.ID, SendMessageOptions{
		UserText:         "Initial turn",
		Model:            commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
		DeliveryStrategy: cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_WHEN_IDLE,
		ClientMessageID:  "cid-0",
	}); err != nil {
		t.Fatalf("send turn 1: %v", err)
	}
	<-turn1Entered

	// Queue Q1 and Q2 while turn 1 is running.
	if err := mgr.SendUserCascadeMessageWithOptions(context.Background(), conv.ID, SendMessageOptions{
		UserText:         "Queued Q1",
		Model:            commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
		DeliveryStrategy: cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_WHEN_IDLE,
		ClientMessageID:  "cid-q1",
	}); err != nil {
		t.Fatalf("queue Q1: %v", err)
	}
	if err := mgr.SendUserCascadeMessageWithOptions(context.Background(), conv.ID, SendMessageOptions{
		UserText:         "Queued Q2",
		Model:            commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
		DeliveryStrategy: cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_WHEN_IDLE,
		ClientMessageID:  "cid-q2",
	}); err != nil {
		t.Fatalf("queue Q2: %v", err)
	}

	// Verify pendingAgentMessagesUpdate carries both messages with valid binary Step payloads.
	updMap, ok := mgr.BuildAgentStateUpdateJSON(conv.ID)
	if !ok {
		t.Fatalf("BuildAgentStateUpdateJSON failed")
	}
	pUpd := updMap["update"].(map[string]any)["pendingAgentMessagesUpdate"].(map[string]any)
	if got := pUpd["totalLength"].(int); got != 2 {
		t.Fatalf("pendingAgentMessagesUpdate.totalLength = %d, want 2", got)
	}
	pMsgs := pUpd["pendingAgentMessages"].([]map[string]any)
	if pMsgs[0]["deliveryStrategy"] != "MESSAGE_DELIVERY_STRATEGY_WHEN_IDLE" {
		t.Fatalf("pMsgs[0].deliveryStrategy = %v", pMsgs[0]["deliveryStrategy"])
	}
	if pMsgs[0]["priority"] != "MESSAGE_PRIORITY_HIGH" {
		t.Fatalf("pMsgs[0].priority = %v, want MESSAGE_PRIORITY_HIGH", pMsgs[0]["priority"])
	}
	rawStep, err := base64.StdEncoding.DecodeString(pMsgs[0]["stepPayload"].(string))
	if err != nil {
		t.Fatalf("decode stepPayload: %v", err)
	}
	var decoded geminicoderpb.Step
	if err := proto.Unmarshal(rawStep, &decoded); err != nil {
		t.Fatalf("unmarshal Step: %v", err)
	}
	if decoded.GetStatus() != cortexpb.CortexStepStatus_CORTEX_STEP_STATUS_DONE {
		t.Fatalf("stepPayload status = %v, want DONE", decoded.GetStatus())
	}
	if decoded.GetUserInput().GetClientMessageId() != "cid-q1" {
		t.Fatalf("stepPayload clientMessageId = %q, want cid-q1", decoded.GetUserInput().GetClientMessageId())
	}
	if len(decoded.GetUserInput().GetItems()) == 0 || decoded.GetUserInput().GetItems()[0].GetText() != "Queued Q1" {
		t.Fatalf("stepPayload items = %+v, want Queued Q1", decoded.GetUserInput().GetItems())
	}

	// Release turn 1 -> wait until turn 2 (Q1) starts -> Q2 should be the only remaining pending item.
	close(turn1Release)
	<-turn2Entered

	cMid, _ := mgr.GetConversation(conv.ID)
	if len(cMid.PendingMessages) != 1 || cMid.PendingMessages[0].ClientMessageID != "cid-q2" {
		t.Fatalf("during Q1, PendingMessages = %+v, want only cid-q2", cMid.PendingMessages)
	}

	// Release turn 2 -> Q2 runs -> transitions cleanly to IDLE with 0 pending messages.
	close(turn2Release)
	finalConv := waitForStatus(t, mgr, conv.ID, StatusIdle, 5*time.Second)

	if api.CallCount() != 4 {
		t.Fatalf("model calls = %d, want 4", api.CallCount())
	}
	if len(finalConv.PendingMessages) != 0 {
		t.Fatalf("final PendingMessages = %d, want 0", len(finalConv.PendingMessages))
	}
	// None of the WHEN_IDLE turns should be marked IsInterruptingStep.
	for _, st := range finalConv.Steps {
		if st.Kind == chatconverters.StepUserInput && st.IsInterruptingStep {
			t.Errorf("WHEN_IDLE step %q unexpectedly marked IsInterruptingStep=true", st.UserText)
		}
	}
	// Verify pendingAgentMessagesUpdate explicitly clears to totalLength=0.
	finalUpd, _ := mgr.BuildAgentStateUpdateJSON(conv.ID)
	finalPUpd := finalUpd["update"].(map[string]any)["pendingAgentMessagesUpdate"].(map[string]any)
	if got := finalPUpd["totalLength"].(int); got != 0 {
		t.Fatalf("final pendingAgentMessagesUpdate.totalLength = %d, want 0", got)
	}
}

func TestSendImmediately_NextInvocationMidTurnAndContinue(t *testing.T) {
	workDir := t.TempDir()
	appDir := t.TempDir()

	call0Entered := make(chan struct{})
	call0Release := make(chan struct{})

	api := &gatedModelAPI{
		handlers: []func(context.Context, *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error){
			// Call 0: returns plain text (0 tool calls) while a NEXT_INVOCATION + a WHEN_IDLE arrive.
			func(ctx context.Context, req *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
				close(call0Entered)
				<-call0Release
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "initial answer"}}, nil
			},
			// Call 1: triggered by NewMessageContinueCheck for NEXT_INVOCATION (WHEN_IDLE must wait!).
			func(ctx context.Context, req *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
				hasImm, hasIdle := false, false
				for _, m := range req.Messages {
					if strings.Contains(m.GetPrompt(), "Steer now") {
						hasImm = true
					}
					if strings.Contains(m.GetPrompt(), "Later idle task") {
						hasIdle = true
					}
				}
				if !hasImm {
					t.Errorf("expected NEXT_INVOCATION message 'Steer now' in Call 1")
				}
				if hasIdle {
					t.Errorf("WHEN_IDLE message 'Later idle task' must NOT run before turn finishes")
				}
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "steered answer"}}, nil
			},
			// Call 2: after turn finishes, WHEN_IDLE wakes up as next turn.
			func(ctx context.Context, req *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
				hasIdle := false
				for _, m := range req.Messages {
					if strings.Contains(m.GetPrompt(), "Later idle task") {
						hasIdle = true
					}
				}
				if !hasIdle {
					t.Errorf("expected WHEN_IDLE message 'Later idle task' in Call 2")
				}
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "idle task done"}}, nil
			},
		},
	}

	mgr := NewManager(ManagerConfig{
		AppDataDir:     appDir,
		DefaultWorkDir: workDir,
		ModelAPI:       api,
	})
	conv, _ := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, []string{workDir})

	if err := mgr.SendUserCascadeMessageWithOptions(context.Background(), conv.ID, SendMessageOptions{
		UserText:        "Start",
		Model:           commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
		ClientMessageID: "cid-start",
	}); err != nil {
		t.Fatalf("send start: %v", err)
	}
	<-call0Entered

	// Queue WHEN_IDLE first, then Send Immediately (NEXT_INVOCATION) second.
	if err := mgr.SendUserCascadeMessageWithOptions(context.Background(), conv.ID, SendMessageOptions{
		UserText:         "Later idle task",
		Model:            commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
		DeliveryStrategy: cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_WHEN_IDLE,
		ClientMessageID:  "cid-idle",
	}); err != nil {
		t.Fatalf("queue idle: %v", err)
	}
	if err := mgr.SendUserCascadeMessageWithOptions(context.Background(), conv.ID, SendMessageOptions{
		UserText:         "Steer now",
		Model:            commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
		DeliveryStrategy: cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_NEXT_INVOCATION,
		ClientMessageID:  "cid-imm",
	}); err != nil {
		t.Fatalf("send immediate: %v", err)
	}

	close(call0Release)
	finalConv := waitForStatus(t, mgr, conv.ID, StatusIdle, 5*time.Second)

	if api.CallCount() != 3 {
		t.Fatalf("model calls = %d, want 3", api.CallCount())
	}

	// Verify IsInterruptingStep=true on "Steer now" (mid-turn NEXT_INVOCATION) and false on "Later idle task".
	foundImm, foundIdle := false, false
	for _, st := range finalConv.Steps {
		if st.Kind != chatconverters.StepUserInput {
			continue
		}
		if st.UserText == "Steer now" {
			foundImm = true
			if !st.IsInterruptingStep {
				t.Errorf("expected IsInterruptingStep=true on mid-turn NEXT_INVOCATION step")
			}
		}
		if st.UserText == "Later idle task" {
			foundIdle = true
			if st.IsInterruptingStep {
				t.Errorf("expected IsInterruptingStep=false on WHEN_IDLE turn step")
			}
		}
	}
	if !foundImm || !foundIdle {
		t.Fatalf("missing user steps: foundImm=%v foundIdle=%v", foundImm, foundIdle)
	}
}

func TestDeleteAgentMessage_StopPreservesQueue_SendAllQueued(t *testing.T) {
	workDir := t.TempDir()
	appDir := t.TempDir()

	entered := make(chan struct{})
	api := &gatedModelAPI{
		handlers: []func(context.Context, *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error){
			func(ctx context.Context, req *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
				close(entered)
				<-ctx.Done()
				return nil, ctx.Err()
			},
			func(ctx context.Context, req *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "ran Q2"}}, nil
			},
		},
	}

	mgr := NewManager(ManagerConfig{
		AppDataDir:     appDir,
		DefaultWorkDir: workDir,
		ModelAPI:       api,
	})
	conv, _ := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, []string{workDir})

	_ = mgr.SendUserCascadeMessageWithOptions(context.Background(), conv.ID, SendMessageOptions{
		UserText: "Long running turn",
		Model:    commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
	})
	<-entered

	_ = mgr.SendUserCascadeMessageWithOptions(context.Background(), conv.ID, SendMessageOptions{
		UserText:         "Q1 to delete",
		Model:            commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
		DeliveryStrategy: cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_WHEN_IDLE,
		ClientMessageID:  "cid-del",
	})
	_ = mgr.SendUserCascadeMessageWithOptions(context.Background(), conv.ID, SendMessageOptions{
		UserText:         "Q2 to keep",
		Model:            commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
		DeliveryStrategy: cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_WHEN_IDLE,
		ClientMessageID:  "cid-keep",
	})

	snap, _ := mgr.GetConversation(conv.ID)
	if len(snap.PendingMessages) != 2 {
		t.Fatalf("expected 2 pending messages, got %d", len(snap.PendingMessages))
	}
	if !mgr.DeleteAgentMessage(conv.ID, snap.PendingMessages[0].ID) {
		t.Fatalf("DeleteAgentMessage returned false")
	}

	// Explicit Stop cancels the running turn and MUST preserve remaining WHEN_IDLE queue (Q2) without auto-starting it.
	mgr.CancelCascadeInvocation(conv.ID)
	afterStop := waitForStatus(t, mgr, conv.ID, StatusIdle, 3*time.Second)
	time.Sleep(80 * time.Millisecond)

	if api.CallCount() != 1 {
		t.Fatalf("explicit Stop should not auto-drain WHEN_IDLE queue; calls=%d", api.CallCount())
	}
	if len(afterStop.PendingMessages) != 1 || afterStop.PendingMessages[0].UserText != "Q2 to keep" {
		t.Fatalf("expected Q2 preserved after Stop, got %+v", afterStop.PendingMessages)
	}

	// SendAllQueuedMessages wakes the idle conversation and runs Q2.
	if err := mgr.SendAllQueuedMessages(context.Background(), conv.ID, commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO); err != nil {
		t.Fatalf("SendAllQueuedMessages: %v", err)
	}
	finalConv := waitForStatus(t, mgr, conv.ID, StatusIdle, 3*time.Second)
	if api.CallCount() != 2 {
		t.Fatalf("expected Q2 to run after SendAllQueuedMessages; calls=%d", api.CallCount())
	}
	if len(finalConv.PendingMessages) != 0 {
		t.Fatalf("expected 0 pending messages after SendAllQueuedMessages, got %d", len(finalConv.PendingMessages))
	}
}

func TestPendingSystemMessageUsesContentNotUserInputStepPayload(t *testing.T) {
	now := time.Now()
	sysPM := makePendingMessage("conv-1", SendMessageOptions{
		UserText:         `Task id "conv-1/task-5" finished with result: ok`,
		Sender:           "conv-1/task-5",
		IsSystemMessage:  true,
		DeliveryStrategy: cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_NEXT_INVOCATION,
	}, commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, now)

	if len(sysPM.StepPayload) != 0 {
		t.Fatalf("system pending message must not encode a Step_UserInput StepPayload, got %d bytes", len(sysPM.StepPayload))
	}
	sysJSON := sysPM.ToAgentMessageJSON()
	if _, hasPayload := sysJSON["stepPayload"]; hasPayload {
		t.Fatalf("system pending message JSON must not contain stepPayload: %+v", sysJSON)
	}
	if got, _ := sysJSON["content"].(string); got != sysPM.UserText {
		t.Fatalf("system pending message content = %q, want %q", got, sysPM.UserText)
	}
	if hidden, _ := sysJSON["hideFromUser"].(bool); !hidden {
		t.Fatalf("expected hideFromUser=true on system pending message: %+v", sysJSON)
	}

	userPM := makePendingMessage("conv-1", SendMessageOptions{
		UserText:         "continue",
		DeliveryStrategy: cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_NEXT_INVOCATION,
	}, commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, now)
	if len(userPM.StepPayload) == 0 {
		t.Fatalf("user pending message must encode Step_UserInput StepPayload")
	}
	userJSON := userPM.ToAgentMessageJSON()
	if _, hasPayload := userJSON["stepPayload"]; !hasPayload {
		t.Fatalf("user pending message JSON missing stepPayload: %+v", userJSON)
	}
}

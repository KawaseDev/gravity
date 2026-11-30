package engine

import (
	"context"
	"encoding/json"
	"errors"
	"strings"
	"sync"
	"testing"
	"time"

	"google.golang.org/protobuf/encoding/protojson"

	"lsrestored/cortex/chatconverters"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	jetskicortexpb "lsrestored/gen/third_party/jetski/jetski_cortex_pb/jetski_cortex_go_proto"
	"lsrestored/modelapiinterface"
)

type compactionTestAPI struct {
	mu       sync.Mutex
	requests []*modelapiinterface.ModelRequest
	handler  func(req *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error)
}

func (a *compactionTestAPI) Capabilities(context.Context, commonpb.Model, *commonpb.ModelInfo) modelapiinterface.ModelAPICapabilities {
	return modelapiinterface.ModelAPICapabilities{}
}

func (a *compactionTestAPI) ClassifyError(error) modelapiinterface.ClassifyErrorResult {
	return modelapiinterface.ClassifyErrorResult{}
}

func (a *compactionTestAPI) Generate(_ context.Context, req *modelapiinterface.ModelRequest) (modelapiinterface.ModelResponseStream, error) {
	a.mu.Lock()
	a.requests = append(a.requests, req)
	a.mu.Unlock()
	chunks, err := a.handler(req)
	if err != nil {
		return nil, err
	}
	return &swarmTestStream{chunks: chunks}, nil
}

func waitIdle(t *testing.T, mgr *Manager, cascadeID string, timeout time.Duration) *Conversation {
	t.Helper()
	deadline := time.Now().Add(timeout)
	for time.Now().Before(deadline) {
		if conv, ok := mgr.GetConversation(cascadeID); ok && conv.Status == StatusIdle && len(conv.PendingMessages) == 0 {
			return conv
		}
		time.Sleep(15 * time.Millisecond)
	}
	t.Fatalf("conversation %s did not reach IDLE within %v", cascadeID, timeout)
	return nil
}

func TestCompactionPolicyPerModel(t *testing.T) {
	mgr := NewManager(ManagerConfig{AppDataDir: t.TempDir(), DefaultWorkDir: t.TempDir()})
	defer mgr.Close()

	gem := mgr.resolveCompactionPolicy(commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO)
	if gem.ThresholdTokens != 256000 {
		t.Fatalf("Gemini 2.5 Pro threshold = %d, want 256000", gem.ThresholdTokens)
	}
	if gem.CheckpointMaxOutputTokens != 16384 {
		t.Fatalf("Gemini 2.5 Pro checkpoint max output = %d, want 16384", gem.CheckpointMaxOutputTokens)
	}

	claude := mgr.resolveCompactionPolicy(commonpb.Model_MODEL_CLAUDE_4_5_SONNET)
	if claude.MaxContextTokens <= 0 {
		t.Fatalf("expected positive Claude MaxContextTokens, got %d", claude.MaxContextTokens)
	}
	if claude.ThresholdTokens >= claude.MaxContextTokens {
		t.Fatalf("Claude threshold %d must leave reserve below MaxContextTokens %d", claude.ThresholdTokens, claude.MaxContextTokens)
	}
	if claude.MaxContextTokens <= 200000 && claude.ThresholdTokens >= 200000 {
		t.Fatalf("200k Claude threshold = %d should be < 200000", claude.ThresholdTokens)
	}

	overrideMgr := NewManager(ManagerConfig{
		AppDataDir:                t.TempDir(),
		DefaultWorkDir:            t.TempDir(),
		CompactionThresholdTokens: 12345,
	})
	defer overrideMgr.Close()
	if got := overrideMgr.resolveCompactionPolicy(commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO).ThresholdTokens; got != 12345 {
		t.Fatalf("override threshold = %d, want 12345", got)
	}

	// Verify ComputeDefaultCompactionPolicy + ApplyCompactionThresholdOverride on a
	// 1M context / 262k maxOutput Gemini 4 Neon model: default is 256k, user overrides
	// up to 900k (above maxCtx-maxOut=786k) are honored verbatim, and > maxCtx clamps to maxCtx.
	neonInfo := &commonpb.ModelInfo{
		ModelId:         commonpb.Model_MODEL_PLACEHOLDER_M532,
		ModelName:       "gemini-4-neon-high",
		DisplayName:     "Gemini 4 Neon (High)",
		MaxTokens:       1048576,
		MaxOutputTokens: 262144,
	}
	neonDef := ComputeDefaultCompactionPolicy(neonInfo, commonpb.Model_MODEL_PLACEHOLDER_M532)
	if neonDef.ThresholdTokens != 256000 || neonDef.MaxContextTokens != 1048576 || neonDef.MaxOutputTokens != 262144 {
		t.Fatalf("unexpected Neon default policy: %+v", neonDef)
	}
	if got := ApplyCompactionThresholdOverride(neonDef, 900000).ThresholdTokens; got != 900000 {
		t.Fatalf("900k override = %d, want 900000", got)
	}
	if got := ApplyCompactionThresholdOverride(neonDef, 2000000).ThresholdTokens; got != 1048576 {
		t.Fatalf("clamped override = %d, want 1048576", got)
	}

	// Verify Claude 1M default (1,000,000 - 128,000 = 872,000) vs Gemini 256k cap.
	opusInfo := &commonpb.ModelInfo{
		ModelId:         commonpb.Model_MODEL_PLACEHOLDER_M37,
		ModelName:       "claude-opus-5-5-high",
		DisplayName:     "Claude Opus 5.5 (High)",
		MaxTokens:       1000000,
		MaxOutputTokens: 128000,
	}
	opusDef := ComputeDefaultCompactionPolicy(opusInfo, commonpb.Model_MODEL_PLACEHOLDER_M37)
	if opusDef.ThresholdTokens != 872000 {
		t.Fatalf("Claude 1M default threshold = %d, want 872000", opusDef.ThresholdTokens)
	}

	// Verify per-model CompactionThresholdResolver takes precedence over default and clamps at maxCtx.
	resolverMgr := NewManager(ManagerConfig{
		AppDataDir:     t.TempDir(),
		DefaultWorkDir: t.TempDir(),
		CompactionThresholdResolver: func(model commonpb.Model, modelName string) int {
			if model == commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO {
				return 850000
			}
			return 0
		},
	})
	defer resolverMgr.Close()
	if got := resolverMgr.resolveCompactionPolicy(commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO).ThresholdTokens; got != 850000 {
		t.Fatalf("per-model resolver threshold = %d, want 850000", got)
	}
	if got := resolverMgr.resolveCompactionPolicy(commonpb.Model_MODEL_CLAUDE_4_5_SONNET).ThresholdTokens; got != claude.ThresholdTokens {
		t.Fatalf("non-overridden Claude threshold = %d, want %d", got, claude.ThresholdTokens)
	}
}

func TestProactiveCompactionPersistsCheckpointAndUsesReportedUsage(t *testing.T) {
	var agentCalls, compactionCalls int
	var mu sync.Mutex
	var agentReqs []*modelapiinterface.ModelRequest
	var cpReqs []*modelapiinterface.ModelRequest

	api := &compactionTestAPI{
		handler: func(req *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
			mu.Lock()
			defer mu.Unlock()
			if req.RequestType == "checkpoint" {
				// Ignore async conversation-title checkpoint call.
				if req.SystemPrompt == chatconverters.CheckpointTitleSystemPrompt {
					return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Compaction Test"}}, nil
				}
				compactionCalls++
				cpReqs = append(cpReqs, req)
				return []*modelapiinterface.ModelResponseChunk{{
					DeltaText: "<summary>\n1. **Task Overview**: Build auth module.\n2. **Progress**: Designed token store.\n</summary>",
				}}, nil
			}
			agentCalls++
			agentReqs = append(agentReqs, req)
			switch agentCalls {
			case 1:
				// Report real model usage above the 12000-token test threshold so Turn 2 compacts proactively!
				return []*modelapiinterface.ModelResponseChunk{{
					DeltaText: "Turn 1 answer: designed token store.",
					Usage: &commonpb.ModelUsageStats{
						InputTokens:     10000,
						CacheReadTokens: 2500,
						OutputTokens:    500,
					},
				}}, nil
			case 2:
				return []*modelapiinterface.ModelResponseChunk{{
					DeltaText: "Turn 2 answer after compaction.",
					Usage: &commonpb.ModelUsageStats{
						InputTokens:  1200,
						OutputTokens: 200,
					},
				}}, nil
			default:
				return []*modelapiinterface.ModelResponseChunk{{
					DeltaText: "Turn 3 answer without re-compacting.",
					Usage: &commonpb.ModelUsageStats{
						InputTokens:  1500,
						OutputTokens: 150,
					},
				}}, nil
			}
		},
	}

	mgr := NewManager(ManagerConfig{
		AppDataDir:                t.TempDir(),
		DefaultWorkDir:            t.TempDir(),
		ModelAPI:                  api,
		CompactionThresholdTokens: 12000,
	})
	defer mgr.Close()

	conv, err := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, nil)
	if err != nil {
		t.Fatalf("StartCascade: %v", err)
	}

	// Turn 1: below threshold initially, but model reports 13,000 real context tokens.
	if err := mgr.SendUserCascadeMessageWithMedia(context.Background(), conv.ID, "Design auth module", nil, commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false); err != nil {
		t.Fatalf("Turn 1 send: %v", err)
	}
	c1 := waitIdle(t, mgr, conv.ID, 5*time.Second)
	if c1.ContextUsage == nil || c1.ContextUsage.EstimatedTokensUsed != 13000 {
		t.Fatalf("expected Turn 1 ContextUsage=13000 from real API usage, got %+v", c1.ContextUsage)
	}

	// Turn 2: model-reported 13,000 + Turn 2 delta >= 12,000 -> MUST proactively persist StepCheckpoint!
	if err := mgr.SendUserCascadeMessageWithMedia(context.Background(), conv.ID, "Now implement refresh tokens", nil, commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false); err != nil {
		t.Fatalf("Turn 2 send: %v", err)
	}
	c2 := waitIdle(t, mgr, conv.ID, 5*time.Second)

	mu.Lock()
	gotCPCalls := compactionCalls
	mu.Unlock()
	if gotCPCalls != 1 {
		t.Fatalf("expected exactly 1 compaction checkpoint call after Turn 2, got %d", gotCPCalls)
	}

	// Verify non-destructive history: original Turn 1 steps remain intact AND StepCheckpoint was persisted.
	cpCount := 0
	var cpStep *chatconverters.TrajectoryStep
	for i := range c2.Steps {
		if c2.Steps[i].Kind == chatconverters.StepCheckpoint {
			cpCount++
			cpStep = &c2.Steps[i]
		}
	}
	if cpCount != 1 || cpStep == nil || cpStep.Checkpoint == nil {
		t.Fatalf("expected 1 persisted StepCheckpoint, got %d", cpCount)
	}
	if c2.Steps[0].Kind != chatconverters.StepUserInput || c2.Steps[0].UserText != "Design auth module" {
		t.Fatalf("expected original Turn 1 user message preserved at step 0, got %+v", c2.Steps[0])
	}
	if cpStep.Checkpoint.CheckpointIndex != 1 {
		t.Fatalf("CheckpointIndex = %d, want 1", cpStep.Checkpoint.CheckpointIndex)
	}
	if strings.Contains(cpStep.Checkpoint.SessionSummary, "<summary>") {
		t.Fatalf("expected outer <summary> tags stripped from SessionSummary, got %q", cpStep.Checkpoint.SessionSummary)
	}
	if len(c2.CompactedAtStepIndices) == 0 {
		t.Fatalf("expected CompactedAtStepIndices populated")
	}

	// Verify Turn 2 outbound agent request started from <CONTEXT_SUMMARY> (not old raw Turn 1 messages).
	mu.Lock()
	turn2Req := agentReqs[1]
	firstCPReq := cpReqs[0]
	mu.Unlock()
	if firstCPReq.CompletionConfig.GetMaxTokens() != 16384 {
		t.Fatalf("checkpoint MaxTokens = %d, want 16384", firstCPReq.CompletionConfig.GetMaxTokens())
	}
	if len(firstCPReq.Tools) == 0 {
		t.Fatalf("expected Pass-1 cache-prefix checkpoint request to retain Tools schema")
	}
	if len(turn2Req.Messages) != 1 || !strings.Contains(turn2Req.Messages[0].GetPrompt(), "<CONTEXT_SUMMARY>") {
		t.Fatalf("expected Turn 2 agent request to start cleanly from single <CONTEXT_SUMMARY> message, got %d msgs", len(turn2Req.Messages))
	}
	if !strings.Contains(turn2Req.Messages[0].GetPrompt(), "Now implement refresh tokens") {
		t.Fatalf("expected Turn 2 user request preserved inside checkpoint # User Requests")
	}

	// Turn 3: post-compaction usage is 1400 (< 12000) -> MUST NOT re-compact!
	if err := mgr.SendUserCascadeMessageWithMedia(context.Background(), conv.ID, "Write unit tests", nil, commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false); err != nil {
		t.Fatalf("Turn 3 send: %v", err)
	}
	c3 := waitIdle(t, mgr, conv.ID, 5*time.Second)

	mu.Lock()
	gotCPCallsAfter3 := compactionCalls
	mu.Unlock()
	if gotCPCallsAfter3 != 1 {
		t.Fatalf("Turn 3 must NOT re-run compaction after persisted checkpoint; compactionCalls=%d", gotCPCallsAfter3)
	}

	// Verify AgentStateUpdate JSON unmarshals cleanly into official jetski_cortex_pb.AgentStateUpdate!
	stateEnvelope := buildAgentStateUpdateJSON(c3)
	rawUpdate, err := json.Marshal(stateEnvelope["update"])
	if err != nil {
		t.Fatalf("marshal AgentStateUpdate: %v", err)
	}
	var pbUpdate jetskicortexpb.AgentStateUpdate
	if err := protojson.Unmarshal(rawUpdate, &pbUpdate); err != nil {
		t.Fatalf("protojson.Unmarshal AgentStateUpdate failed: %v\nJSON: %s", err, string(rawUpdate))
	}
	if len(pbUpdate.GetCompactionInfo().GetCompactedAtStepIndices()) == 0 {
		t.Fatalf("expected proto CompactionInfo.CompactedAtStepIndices populated")
	}
	if pbUpdate.GetContextWindowUsage().GetMaxContextTokens() <= 0 || pbUpdate.GetContextWindowUsage().GetEstimatedTokensUsed() <= 0 {
		t.Fatalf("expected proto ContextWindowUsage populated, got %+v", pbUpdate.GetContextWindowUsage())
	}
	foundPBCheckpoint := false
	for _, st := range pbUpdate.GetMainTrajectoryUpdate().GetStepsUpdate().GetSteps() {
		if st.GetType() == cortexpb.CortexStepType_CORTEX_STEP_TYPE_CHECKPOINT && st.GetCheckpoint() != nil {
			foundPBCheckpoint = true
			if st.GetCheckpoint().GetCheckpointIndex() != 1 {
				t.Fatalf("proto checkpoint index = %d, want 1", st.GetCheckpoint().GetCheckpointIndex())
			}
		}
	}
	if !foundPBCheckpoint {
		t.Fatalf("expected CORTEX_STEP_TYPE_CHECKPOINT step in proto AgentStateUpdate")
	}
}

func TestReactiveContextOverflowCompactsAndRetries(t *testing.T) {
	var agentAttempt int
	var cpCalls int
	var mu sync.Mutex
	var lastAgentReq *modelapiinterface.ModelRequest

	api := &compactionTestAPI{
		handler: func(req *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
			mu.Lock()
			defer mu.Unlock()
			if req.RequestType == "checkpoint" {
				if req.SystemPrompt == chatconverters.CheckpointTitleSystemPrompt {
					return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Overflow Recovery"}}, nil
				}
				cpCalls++
				if len(req.Tools) != 0 {
					t.Errorf("reactive overflow checkpoint must use condensed tool-free pass, got %d tools", len(req.Tools))
				}
				return []*modelapiinterface.ModelResponseChunk{{
					DeltaText: "<summary>Recovered task summary after overflow.</summary>",
				}}, nil
			}
			agentAttempt++
			lastAgentReq = req
			if agentAttempt == 1 {
				// Simulate upstream Anthropic/Vertex context-length rejection!
				return nil, errors.New(`INVALID_ARGUMENT (code 400): invalid_request_error: prompt is too long: 215000 tokens > 200000 maximum`)
			}
			return []*modelapiinterface.ModelResponseChunk{{
				DeltaText: "Recovered cleanly after reactive compaction!",
				Usage:     &commonpb.ModelUsageStats{InputTokens: 900, OutputTokens: 80},
			}}, nil
		},
	}

	mgr := NewManager(ManagerConfig{
		AppDataDir:                t.TempDir(),
		DefaultWorkDir:            t.TempDir(),
		ModelAPI:                  api,
		CompactionThresholdTokens: 500000, // High threshold so proactive compaction does NOT fire
	})
	defer mgr.Close()

	conv, err := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, nil)
	if err != nil {
		t.Fatalf("StartCascade: %v", err)
	}
	if err := mgr.SendUserCascadeMessageWithMedia(context.Background(), conv.ID, "Analyze this huge repo", nil, commonpb.Model_MODEL_CLAUDE_4_5_SONNET, false); err != nil {
		t.Fatalf("Send: %v", err)
	}
	finalConv := waitIdle(t, mgr, conv.ID, 5*time.Second)

	mu.Lock()
	gotAttempts := agentAttempt
	gotCP := cpCalls
	retryReq := lastAgentReq
	mu.Unlock()

	if gotAttempts != 2 {
		t.Fatalf("expected 2 agent attempts (1 overflow + 1 compacted retry), got %d", gotAttempts)
	}
	if gotCP != 1 {
		t.Fatalf("expected 1 reactive checkpoint call, got %d", gotCP)
	}
	if retryReq == nil || len(retryReq.Messages) == 0 || !strings.Contains(retryReq.Messages[0].GetPrompt(), "Recovered task summary after overflow.") {
		t.Fatalf("expected retried agent request to carry reactive checkpoint summary")
	}
	lastStep := finalConv.Steps[len(finalConv.Steps)-1]
	if lastStep.Kind != chatconverters.StepPlannerResponse || lastStep.ResponseText != "Recovered cleanly after reactive compaction!" {
		t.Fatalf("unexpected final step: %+v", lastStep)
	}
	if len(finalConv.CompactedAtStepIndices) == 0 {
		t.Fatalf("expected CompactedAtStepIndices set on reactive recovery")
	}
}

func TestReactiveOverflowFallsBackLocallyWhenCheckpointModelFails(t *testing.T) {
	var agentAttempt int
	var mu sync.Mutex

	api := &compactionTestAPI{
		handler: func(req *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
			mu.Lock()
			defer mu.Unlock()
			if req.RequestType == "checkpoint" {
				return nil, errors.New("checkpoint model temporarily unavailable")
			}
			agentAttempt++
			if agentAttempt == 1 {
				return nil, errors.New("maximum context length exceeded")
			}
			return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Succeeded with local fallback checkpoint!"}}, nil
		},
	}

	mgr := NewManager(ManagerConfig{
		AppDataDir:                t.TempDir(),
		DefaultWorkDir:            t.TempDir(),
		ModelAPI:                  api,
		CompactionThresholdTokens: 500000,
	})
	defer mgr.Close()

	conv, _ := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, nil)
	_ = mgr.SendUserCascadeMessageWithMedia(context.Background(), conv.ID, "Huge prompt", nil, commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false)
	finalConv := waitIdle(t, mgr, conv.ID, 5*time.Second)

	var foundFallback bool
	for _, st := range finalConv.Steps {
		if st.Kind == chatconverters.StepCheckpoint && st.Checkpoint != nil &&
			st.Checkpoint.ModelSummarizationFailed && st.Checkpoint.UsedFallbackSummary {
			foundFallback = true
		}
	}
	if !foundFallback {
		t.Fatalf("expected fallback checkpoint with ModelSummarizationFailed=true and UsedFallbackSummary=true")
	}
	lastStep := finalConv.Steps[len(finalConv.Steps)-1]
	if lastStep.ResponseText != "Succeeded with local fallback checkpoint!" {
		t.Fatalf("unexpected final response: %q", lastStep.ResponseText)
	}
}

func TestManualSlashCompactStandaloneAndFocused(t *testing.T) {
	var agentCalls int
	var cpPrompts []string
	var mu sync.Mutex

	api := &compactionTestAPI{
		handler: func(req *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
			mu.Lock()
			defer mu.Unlock()
			if req.RequestType == "checkpoint" {
				if req.SystemPrompt == chatconverters.CheckpointTitleSystemPrompt {
					return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Manual Compact"}}, nil
				}
				if len(req.Messages) > 0 {
					cpPrompts = append(cpPrompts, req.Messages[len(req.Messages)-1].GetPrompt())
				}
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "<summary>Manual compact summary.</summary>"}}, nil
			}
			agentCalls++
			return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Agent reply #" + string(rune('0'+agentCalls))}}, nil
		},
	}

	mgr := NewManager(ManagerConfig{
		AppDataDir:     t.TempDir(),
		DefaultWorkDir: t.TempDir(),
		ModelAPI:       api,
	})
	defer mgr.Close()

	conv, _ := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, nil)
	_ = mgr.SendUserCascadeMessageWithMedia(context.Background(), conv.ID, "Initial work on schema", nil, commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false)
	waitIdle(t, mgr, conv.ID, 5*time.Second)

	// Standalone /compact should append checkpoint + ack WITHOUT calling agent Generate.
	_ = mgr.SendUserCascadeMessageWithMedia(context.Background(), conv.ID, "/compact", nil, commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false)
	cAfterStandalone := waitIdle(t, mgr, conv.ID, 5*time.Second)

	mu.Lock()
	callsAfterStandalone := agentCalls
	mu.Unlock()
	if callsAfterStandalone != 1 {
		t.Fatalf("standalone /compact should not trigger extra agent call; agentCalls=%d", callsAfterStandalone)
	}
	if !strings.Contains(cAfterStandalone.Steps[len(cAfterStandalone.Steps)-1].ResponseText, "Checkpoint #1") {
		t.Fatalf("expected Checkpoint #1 ack, got %q", cAfterStandalone.Steps[len(cAfterStandalone.Steps)-1].ResponseText)
	}

	// Focused /compact <focus> should pass focus to checkpoint prompt AND continue with agent reply.
	_ = mgr.SendUserCascadeMessageWithMedia(context.Background(), conv.ID, "/compact focus on database schema", nil, commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false)
	waitIdle(t, mgr, conv.ID, 5*time.Second)

	mu.Lock()
	callsAfterFocused := agentCalls
	gotPrompts := append([]string(nil), cpPrompts...)
	mu.Unlock()
	if callsAfterFocused != 2 {
		t.Fatalf("focused /compact should run agent reply after checkpoint; agentCalls=%d", callsAfterFocused)
	}
	if len(gotPrompts) < 2 || !strings.Contains(gotPrompts[1], "focus on database schema") {
		t.Fatalf("expected focus instructions in checkpoint prompt, got %v", gotPrompts)
	}
}

func TestCheckpointInvalidToolCallsRetriesToolFree(t *testing.T) {
	var cpCalls int
	var mu sync.Mutex

	api := &compactionTestAPI{
		handler: func(req *modelapiinterface.ModelRequest) ([]*modelapiinterface.ModelResponseChunk, error) {
			mu.Lock()
			defer mu.Unlock()
			if req.RequestType == "checkpoint" {
				cpCalls++
				if cpCalls == 1 {
					// Pass 1 mistakenly emits a tool call instead of summary text.
					return []*modelapiinterface.ModelResponseChunk{{
						DeltaToolCalls: []*commonpb.ChatToolCall{{Id: "bad-tc", Name: "read_file", ArgumentsJson: `{}`}},
					}}, nil
				}
				if len(req.Tools) != 0 {
					t.Errorf("Pass 2 retry must have Tools == nil, got %d", len(req.Tools))
				}
				return []*modelapiinterface.ModelResponseChunk{{
					DeltaText: "<summary>Clean tool-free summary.</summary>",
				}}, nil
			}
			return []*modelapiinterface.ModelResponseChunk{{DeltaText: "ok"}}, nil
		},
	}

	mgr := NewManager(ManagerConfig{
		AppDataDir:     t.TempDir(),
		DefaultWorkDir: t.TempDir(),
		ModelAPI:       api,
	})
	defer mgr.Close()

	now := time.Now()
	steps := []chatconverters.TrajectoryStep{
		{Index: 0, Kind: chatconverters.StepUserInput, CreatedAt: now, UserText: "hello"},
		{Index: 1, Kind: chatconverters.StepPlannerResponse, CreatedAt: now, ResponseText: "hi"},
	}
	policy := mgr.resolveCompactionPolicy(commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO)
	cp := mgr.createCheckpointStep(
		context.Background(), steps,
		chatconverters.AgentPromptConfig{CascadeID: "c1", Model: commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO},
		commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, policy, 1000, "auto", "", false, false,
	)
	if cpCalls != 2 {
		t.Fatalf("expected Pass 1 -> Pass 2 retry when checkpoint emitted tool calls, got %d calls", cpCalls)
	}
	if cp.UsedFallbackSummary || cp.SessionSummary != "Clean tool-free summary." {
		t.Fatalf("unexpected checkpoint result: %+v", cp)
	}
}

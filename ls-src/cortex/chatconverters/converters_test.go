package chatconverters

import (
	"strings"
	"testing"
	"time"

	"google.golang.org/protobuf/proto"

	chatpb "lsrestored/gen/third_party/jetski/chat_pb/chat_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	"lsrestored/model_api/codecs/ccpa"
	"lsrestored/models/model_config"
)

func TestBuildAgentAndCheckpointPayloadsMatchOfficialWireShape(t *testing.T) {
	modelInfo := &commonpb.ModelInfo{
		ModelId:         commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
		ModelName:       "gemini-2.5-pro",
		ApiProvider:     commonpb.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		ModelProvider:   commonpb.ModelProvider_MODEL_PROVIDER_GOOGLE,
		ThinkingBudget:  8192,
		MaxOutputTokens: 65536,
		ModelFeatures: &commonpb.ModelFeatures{
			SupportsThinking:           proto.Bool(true),
			SupportsThoughtCirculation: proto.Bool(true),
			SupportedMimeTypes:         map[string]bool{"image/png": true},
		},
	}

	now := time.Date(2026, 11, 28, 22, 0, 25, 0, time.FixedZone("CST", 8*3600))
	sig := []byte("signature-turn-1")
	steps := []TrajectoryStep{
		{
			Index:     0,
			Kind:      StepUserInput,
			CreatedAt: now,
			UserText:  "Read hello.txt",
			Media:     []MediaAttachment{{MIMEType: "image/png", Data: []byte{0x89, 'P', 'N', 'G'}}},
		},
		{
			Index:             1,
			Kind:              StepPlannerResponse,
			CreatedAt:         now,
			Thinking:          "Let me read hello.txt first.",
			ThinkingSignature: sig,
			ToolCalls: []ToolCallRecord{
				{ID: "call-1", Name: "read_file", ArgumentsJSON: `{"Path":"C:\\ws\\hello.txt"}`},
			},
		},
		{
			Index:      2,
			Kind:       StepToolResult,
			CreatedAt:  now,
			ToolCallID: "call-1",
			ToolName:   "read_file",
			ToolOutput: "Showing lines 1-1 of 1\n1: hi",
		},
	}

	cfg := AgentPromptConfig{
		CascadeID:        "af04fbc0-a61f-43e1-bcae-7edadc0b003e",
		TrajectoryID:     "9685dd49-1c2a-4f12-9a70-3c2134fabdea",
		TrajectorySource: cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE,
		Model:            commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
		AppDataDir:       `C:\temp\antigravity`,
		Workspaces:       []string{`C:\ws`},
		TurnIndex:        1,
		NextStepIndex:    3,
		LastStepIndex:    2,
		Now:              now,
	}

	mreq := BuildAgentModelRequest(cfg, steps)
	wire, err := ccpa.BuildRequest(&ccpa.BuildRequestParams{
		ModelInfo:        modelInfo,
		SystemPrompt:     mreq.SystemPrompt,
		Messages:         mreq.Messages,
		CompletionConfig: mreq.CompletionConfig,
		Tools:            mreq.Tools,
		ConversationID:   mreq.ConversationID,
		RequestType:      string(mreq.RequestType),
		CustomMetadata:   mreq.CustomMetadata,
		UseOpenAPISchema: true,
	})
	if err != nil {
		t.Fatalf("ccpa.BuildRequest(agent): %v", err)
	}
	if wire.GetRequestType() != "agent" || wire.GetModel() != "gemini-2.5-pro" {
		t.Fatalf("unexpected top fields: type=%q model=%q", wire.GetRequestType(), wire.GetModel())
	}
	inner := wire.GetRequest()
	if inner.GetSystemInstruction().GetRole() != "user" {
		t.Fatalf("systemInstruction role=%q want user", inner.GetSystemInstruction().GetRole())
	}
	if siText := inner.GetSystemInstruction().GetParts()[0].GetText(); len(siText) < 7500 {
		t.Fatalf("expected full system prompt, got %d bytes", len(siText))
	}
	if len(inner.GetContents()[0].GetParts()) < 2 {
		t.Fatalf("expected multimodal InlineData part alongside user text, got %d parts", len(inner.GetContents()[0].GetParts()))
	}
	if len(inner.GetContents()) != 3 {
		t.Fatalf("expected 3 content turns (user, model+call, model+funcResp), got %d", len(inner.GetContents()))
	}
	if inner.GetContents()[0].GetRole() != "user" || inner.GetContents()[1].GetRole() != "model" || inner.GetContents()[2].GetRole() != "model" {
		t.Fatalf("unexpected roles: %q, %q, %q", inner.GetContents()[0].GetRole(), inner.GetContents()[1].GetRole(), inner.GetContents()[2].GetRole())
	}
	if len(inner.GetTools()) != 1 || len(inner.GetTools()[0].GetFunctionDeclarations()) != 10 {
		t.Fatalf("expected 10 function declarations, got %+v", inner.GetTools())
	}
	if len(inner.GetLabels()) != 10 {
		t.Fatalf("expected 10 labels, got %d: %+v", len(inner.GetLabels()), inner.GetLabels())
	}
	if inner.GetLabels()["request_id"] != "9685dd49-1c2a-4f12-9a70-3c2134fabdea-1" {
		t.Fatalf("unexpected request_id label: %q", inner.GetLabels()["request_id"])
	}
	if inner.GetGenerationConfig().GetMaxOutputTokens() != 65536 {
		t.Fatalf("unexpected maxOutputTokens=%d", inner.GetGenerationConfig().GetMaxOutputTokens())
	}
	if inner.GetGenerationConfig().GetThinkingConfig().GetThinkingBudget() != 8192 {
		t.Fatalf("unexpected thinkingBudget=%d", inner.GetGenerationConfig().GetThinkingConfig().GetThinkingBudget())
	}

	// Checkpoint title request
	creq := BuildCheckpointModelRequest(cfg.CascadeID, cfg.Model, "Read hello.txt")
	cwire, err := ccpa.BuildRequest(&ccpa.BuildRequestParams{
		ModelInfo:      modelInfo,
		SystemPrompt:   creq.SystemPrompt,
		Messages:       creq.Messages,
		ConversationID: creq.ConversationID,
		RequestType:    string(creq.RequestType),
	})
	if err != nil {
		t.Fatalf("ccpa.BuildRequest(checkpoint): %v", err)
	}
	if cwire.GetRequestType() != "checkpoint" || len(cwire.GetRequest().GetTools()) != 0 {
		t.Fatalf("unexpected checkpoint wire request: type=%q tools=%d", cwire.GetRequestType(), len(cwire.GetRequest().GetTools()))
	}
}

func TestStepsToChatMessagesWithOptions_InputBypassAndInvisibleClassifier(t *testing.T) {
	now := time.Now()
	steps := []TrajectoryStep{
		{
			Index:          0,
			Kind:           StepCheckpoint,
			CreatedAt:      now,
			BypassFileName: ".gravity_input_cp_0_aaa111.txt",
			Checkpoint: &CheckpointData{
				CheckpointIndex: 1,
				SessionSummary:  "Compacted context summary payload",
			},
		},
		{
			Index:          1,
			Kind:           StepUserInput,
			CreatedAt:      now,
			UserText:       "first sensitive user prompt",
			BypassFileName: ".gravity_input_msg_1_bbb222.txt",
		},
		{
			Index:        2,
			Kind:         StepClassifierBlocked,
			CreatedAt:    now,
			ResponseText: "Output classifier triggered",
		},
		{
			Index:        3,
			Kind:         StepPlannerResponse,
			CreatedAt:    now,
			ResponseText: "Clean assistant reply",
		},
		{
			Index:     4,
			Kind:      StepUserInput,
			CreatedAt: now,
			UserText:  "first sensitive user prompt", // identical prompt, different index & no explicit BypassFileName
		},
	}

	// 1. Gemini target
	geminiMsgs := StepsToChatMessagesWithOptions(steps, false, true)
	seenPaths := make(map[string]bool)
	for _, msg := range geminiMsgs {
		txt := msg.GetPrompt()
		if strings.Contains(txt, "Output classifier triggered") {
			t.Fatalf("StepClassifierBlocked leaked into wire messages: %+v", msg)
		}
		if msg.GetSource() == commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER {
			if strings.Contains(txt, "first sensitive user prompt") || strings.Contains(txt, "Compacted context summary payload") {
				t.Fatalf("raw prompt leaked into USER message when input bypass enabled: %q", txt)
			}
			if !strings.HasPrefix(txt, "read ") {
				t.Fatalf("expected USER prompt to start with 'read ', got %q", txt)
			}
			p := strings.TrimPrefix(txt, "read ")
			if seenPaths[p] {
				t.Fatalf("duplicate bypass filename generated: %q", p)
			}
			seenPaths[p] = true
		}
	}
	if len(seenPaths) != 3 {
		t.Fatalf("expected 3 unique bypass filenames (checkpoint + 2 user turns), got %d (%v)", len(seenPaths), seenPaths)
	}

	// Verify wire build succeeds cleanly for Gemini and Claude
	geminiInfo, _ := model_config.GetModelInfoFromKey(commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO)
	if _, err := ccpa.BuildRequest(&ccpa.BuildRequestParams{
		ModelInfo:      geminiInfo,
		SystemPrompt:   "system",
		Messages:       geminiMsgs,
		ConversationID: "conv-bypass",
		RequestType:    "agent",
	}); err != nil {
		t.Fatalf("ccpa.BuildRequest(Gemini input bypass) failed: %v", err)
	}

	claudeMsgs := StepsToChatMessagesWithOptions(steps, true, true)
	claudeInfo := &commonpb.ModelInfo{
		ApiProvider: commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX,
		ModelName:   "claude-sonnet-4-5",
	}
	if _, err := ccpa.BuildRequest(&ccpa.BuildRequestParams{
		ModelInfo:      claudeInfo,
		SystemPrompt:   "system",
		Messages:       claudeMsgs,
		ConversationID: "conv-bypass-claude",
		RequestType:    "agent",
	}); err != nil {
		t.Fatalf("ccpa.BuildRequest(Claude input bypass) failed: %v", err)
	}
}

func TestInvalidUTF8ToolResponseSanitized(t *testing.T) {
	now := time.Now()
	rawBinary := "Command exited with code 0.\n\nCommand output:\n-W\x00\x00\x00\fNovember 8th\x00\x00\x01\xad_\xacs%\r\n"
	steps := []TrajectoryStep{
		{Index: 0, Kind: StepUserInput, UserText: "inspect binary", CreatedAt: now},
		{
			Index:     1,
			Kind:      StepPlannerResponse,
			ToolCalls: []ToolCallRecord{{ID: "call-bin-1", Name: "run_command", ArgumentsJSON: `{"CommandLine":"cat sessions.dat"}`}},
			CreatedAt: now,
		},
		{
			Index:      2,
			Kind:       StepToolResult,
			ToolCallID: "call-bin-1",
			ToolName:   "run_command",
			ToolOutput: rawBinary,
			CreatedAt:  now,
		},
	}

	msgs := StepsToChatMessages(steps, false)
	info, _ := model_config.GetModelInfoFromKey(commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO)
	wire, err := ccpa.BuildRequest(&ccpa.BuildRequestParams{
		ModelInfo:      info,
		SystemPrompt:   "system",
		Messages:       msgs,
		ConversationID: "conv-utf8",
		RequestType:    "agent",
	})
	if err != nil {
		t.Fatalf("ccpa.BuildRequest failed on binary tool output: %v", err)
	}
	if wire == nil || len(wire.GetRequest().GetContents()) < 3 {
		t.Fatalf("expected 3 content turns, got %+v", wire)
	}
	if _, err := proto.Marshal(wire); err != nil {
		t.Fatalf("proto.Marshal(wire) failed after UTF-8 sanitization: %v", err)
	}

	// Also verify direct ccpa.BuildRequest defense-in-depth when unsanitized ChatMessagePrompt is passed directly.
	directMsgs := []*chatpb.ChatMessagePrompt{
		{Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER, Prompt: "hi \xff\xfe"},
		{
			Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_SYSTEM,
			ToolCalls: []*commonpb.ChatToolCall{
				{Id: "call-2", Name: "run_command", ArgumentsJson: `{"CommandLine":"echo"}`},
			},
		},
		{
			Source:     commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_TOOL,
			ToolCallId: "call-2",
			Prompt:     rawBinary,
		},
	}
	if _, err := ccpa.BuildRequest(&ccpa.BuildRequestParams{
		ModelInfo:      info,
		SystemPrompt:   "sys \x80\x81",
		Messages:       directMsgs,
		ConversationID: "conv-utf8-direct",
		RequestType:    "agent",
	}); err != nil {
		t.Fatalf("direct ccpa.BuildRequest failed on raw invalid UTF-8: %v", err)
	}
}

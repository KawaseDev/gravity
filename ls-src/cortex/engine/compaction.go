package engine

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"strconv"
	"strings"
	"time"

	"lsrestored/cortex/chatconverters"
	"lsrestored/cortex/localtools"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/modelapiinterface"
	"lsrestored/models/model_config"
)

// Matches official utils.GetCheckpointConfig (@0x1419c6f80):
//   - maxTokenLimit = min(256000, max(0, maxTokens - max(40000, maxOutputTokens))) for Gemini/OpenAI
//   - maxTokenLimit = max(0, maxTokens - max(40000, maxOutputTokens)) for Claude/other models
//   - maxOutputTokens = min(16384, modelInfo.MaxOutputTokens)
//   - maxUserRequests = 10, maxUserRequestBytes = 1024
const (
	defaultCompactionThresholdTokens = 256000
	defaultCheckpointMaxOutputTokens = 16384
	defaultCheckpointReserveTokens   = 40000
	defaultCheckpointMaxUserRequests = 10
	defaultCheckpointMaxUserReqBytes = 1024
	maxReactiveOverflowRetries       = 2
)

// ConversationTokenUsage tracks the latest real API-reported (or post-compaction estimated)
// context window usage for a conversation, emitted in AgentStateUpdate.contextWindowUsage.
type ConversationTokenUsage struct {
	GeneratorMetadataIndex   uint32         `json:"generatorMetadataIndex,omitempty"`
	LastUsageStepIndex       int            `json:"lastUsageStepIndex"`
	Model                    commonpb.Model `json:"model,omitempty"`
	InputTokens              uint64         `json:"inputTokens,omitempty"`
	CacheReadTokens          uint64         `json:"cacheReadTokens,omitempty"`
	CacheWriteTokens         uint64         `json:"cacheWriteTokens,omitempty"`
	OutputTokens             uint64         `json:"outputTokens,omitempty"`
	EstimatedTokensUsed      int32          `json:"estimatedTokensUsed"`
	MaxContextTokens         int32          `json:"maxContextTokens"`
	SystemPromptTokens       int32          `json:"systemPromptTokens,omitempty"`
	ToolsTokens              int32          `json:"toolsTokens,omitempty"`
	ChatMessagesTokens       int32          `json:"chatMessagesTokens,omitempty"`
	EstimatedAfterCompaction bool           `json:"estimatedAfterCompaction,omitempty"`
}

// CompactionPolicy holds model-resolved context window limits and checkpoint parameters
// matching official utils.GetCheckpointConfigForModelInfo (@0x1419c74c0).
type CompactionPolicy struct {
	MaxContextTokens          int
	MaxOutputTokens           int
	ThresholdTokens           int
	CheckpointMaxOutputTokens int
	MaxUserRequests           int
	MaxUserRequestBytes       int
}

// byteApproxTokens mirrors oneharness/internal/core/serializers.ByteApproximationTokenCounter.Count
// (@0x141e2f120): ceiling division by 3 bytes per token.
func byteApproxTokens(byteLen int) int {
	if byteLen <= 0 {
		return 0
	}
	return (byteLen + 2) / 3
}

// ComputeDefaultCompactionPolicy computes the default context window limits and
// auto-compaction threshold for a model without user overrides, mirroring
// official utils.GetCheckpointConfig (@0x1419c6f80), GetDefaultCheckpointConfigForModel
// (@0x1419c6c00), and ClampCheckpointConfigForModelInfo (@0x1419c7980).
func ComputeDefaultCompactionPolicy(info *commonpb.ModelInfo, model commonpb.Model) CompactionPolicy {
	if info == nil && model != commonpb.Model_MODEL_UNSPECIFIED {
		info, _ = model_config.GetModelInfoFromKey(model)
	}
	maxCtx := int(info.GetMaxTokens())
	maxOut := int(info.GetMaxOutputTokens())

	enumName := model.String()
	wireName := info.GetModelName()
	upperEnum := strings.ToUpper(enumName)
	upperWire := strings.ToUpper(wireName)

	isClaude := model_config.InferAPIProviderFromModelName(enumName) == commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX ||
		model_config.InferAPIProviderFromModelName(wireName) == commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX ||
		info.GetApiProvider() == commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX ||
		strings.Contains(upperEnum, "CLAUDE") ||
		strings.Contains(upperWire, "CLAUDE")
	isGeminiOrOpenAI := !isClaude && (model_config.IsGeminiTarget(info, enumName) ||
		model_config.InferAPIProviderFromModelName(wireName) == commonpb.APIProvider_API_PROVIDER_OPENAI_VERTEX ||
		info.GetApiProvider() == commonpb.APIProvider_API_PROVIDER_OPENAI_VERTEX ||
		strings.Contains(upperEnum, "GEMINI") ||
		strings.Contains(upperWire, "GEMINI") ||
		strings.Contains(upperEnum, "GPT") ||
		strings.Contains(upperWire, "GPT"))

	if maxCtx <= 0 {
		switch {
		case isClaude:
			maxCtx = 200000
		case isGeminiOrOpenAI:
			maxCtx = 1048576
		default:
			maxCtx = defaultCompactionThresholdTokens
		}
	}
	if maxOut <= 0 {
		switch {
		case isClaude:
			maxOut = 64000
		case isGeminiOrOpenAI:
			maxOut = 65536
		default:
			maxOut = defaultCheckpointMaxOutputTokens
		}
	}

	reserve := defaultCheckpointReserveTokens
	if maxOut > reserve {
		reserve = maxOut
	}
	available := maxCtx - reserve
	if available < 0 {
		available = 0
	}

	threshold := available
	if isGeminiOrOpenAI && threshold > defaultCompactionThresholdTokens {
		threshold = defaultCompactionThresholdTokens
	}
	if threshold <= 0 && maxCtx > 0 {
		threshold = maxCtx * 3 / 4
	}
	if threshold <= 0 {
		threshold = defaultCompactionThresholdTokens
	}

	cpMaxOut := defaultCheckpointMaxOutputTokens
	if maxOut > 0 && maxOut < cpMaxOut {
		cpMaxOut = maxOut
	}

	return CompactionPolicy{
		MaxContextTokens:          maxCtx,
		MaxOutputTokens:           maxOut,
		ThresholdTokens:           threshold,
		CheckpointMaxOutputTokens: cpMaxOut,
		MaxUserRequests:           defaultCheckpointMaxUserRequests,
		MaxUserRequestBytes:       defaultCheckpointMaxUserReqBytes,
	}
}

// ApplyCompactionThresholdOverride applies a user-configured auto-compaction
// threshold override (when > 0) to a base CompactionPolicy, clamping only to
// the model's maximum context window so users can configure high thresholds
// (e.g. 800k-900k on 1M models) regardless of maxOutputTokens reserve.
func ApplyCompactionThresholdOverride(policy CompactionPolicy, overrideTokens int) CompactionPolicy {
	if overrideTokens <= 0 {
		return policy
	}
	if policy.MaxContextTokens > 0 && overrideTokens > policy.MaxContextTokens {
		overrideTokens = policy.MaxContextTokens
	}
	policy.ThresholdTokens = overrideTokens
	return policy
}

// resolveCompactionPolicy computes the effective context window and compaction threshold
// for model, applying per-model overrides, ManagerConfig, or environment overrides in order.
func (m *Manager) resolveCompactionPolicy(model commonpb.Model) CompactionPolicy {
	info, _ := model_config.GetModelInfoFromKey(model)
	policy := ComputeDefaultCompactionPolicy(info, model)

	// Precedence:
	// 1. Per-model user override (Settings -> Models)
	// 2. Explicit ManagerConfig.CompactionThresholdTokens
	// 3. AGY_COMPACTION_THRESHOLD_TOKENS environment variable
	// 4. Computed model default
	if m != nil && m.cfg.CompactionThresholdResolver != nil {
		if custom := m.cfg.CompactionThresholdResolver(model, info.GetModelName()); custom > 0 {
			return ApplyCompactionThresholdOverride(policy, custom)
		}
	}
	if m != nil && m.cfg.CompactionThresholdTokens > 0 {
		policy.ThresholdTokens = m.cfg.CompactionThresholdTokens
	} else if raw := strings.TrimSpace(os.Getenv("AGY_COMPACTION_THRESHOLD_TOKENS")); raw != "" {
		if n, err := strconv.Atoi(raw); err == nil && n > 0 {
			policy.ThresholdTokens = n
		}
	}
	return policy
}

func (m *Manager) compactionThresholdTokens() int {
	if m != nil && m.cfg.CompactionThresholdTokens > 0 {
		return m.cfg.CompactionThresholdTokens
	}
	if raw := strings.TrimSpace(os.Getenv("AGY_COMPACTION_THRESHOLD_TOKENS")); raw != "" {
		if n, err := strconv.Atoi(raw); err == nil && n > 0 {
			return n
		}
	}
	return defaultCompactionThresholdTokens
}

func estimateSingleStepTokens(st chatconverters.TrajectoryStep) int {
	totalChars := 0
	switch st.Kind {
	case chatconverters.StepCheckpoint:
		if st.Checkpoint != nil {
			totalChars += len(chatconverters.FormatCheckpointMessage(st.Checkpoint, st.CreatedAt))
		}
	case chatconverters.StepUserInput:
		if st.ModelPrompt != "" {
			totalChars += len(st.ModelPrompt)
		} else {
			totalChars += len(st.UserText)
		}
	case chatconverters.StepSystemMessage:
		if st.ModelPrompt != "" {
			totalChars += len(st.ModelPrompt)
		} else {
			totalChars += len(chatconverters.FormatSystemMessage(st.UserText))
		}
	case chatconverters.StepPlannerResponse:
		totalChars += len(st.Thinking) + len(st.ResponseText)
		for _, tc := range st.ToolCalls {
			totalChars += len(tc.Name) + len(tc.ArgumentsJSON)
		}
	case chatconverters.StepToolResult:
		totalChars += len(st.ToolName) + len(st.ToolOutput)
	}
	tokens := byteApproxTokens(totalChars)
	for _, media := range st.Media {
		// Base ~300 tokens per image/media attachment, scaling modestly for large inline PDFs/media.
		mTok := 300
		if len(media.Data) > 100_000 {
			extra := len(media.Data) / 1000
			if extra > 4000 {
				extra = 4000
			}
			mTok += extra
		}
		tokens += mTok
	}
	return tokens
}

// estimateStepsTokens provides a fast, deterministic token estimate matching official
// ByteApproximationTokenCounter (~3 bytes/token plus media allowance).
func estimateStepsTokens(steps []chatconverters.TrajectoryStep) int {
	total := 0
	for _, st := range steps {
		total += estimateSingleStepTokens(st)
	}
	return total
}

func estimatePromptOverheadTokens(cfg chatconverters.AgentPromptConfig) (sysTokens, toolTokens int) {
	sysTokens = byteApproxTokens(len(chatconverters.BuildSystemPrompt(cfg)))
	tools := localtools.DefaultChatToolDefinitions(cfg.ExtraTools...)
	if len(cfg.OverrideTools) > 0 {
		tools = localtools.ChatToolDefinitionsFromSpecs(cfg.OverrideTools)
	}
	toolBytes := 0
	for _, td := range tools {
		toolBytes += len(td.GetName()) + len(td.GetDescription()) + len(td.GetJsonSchemaString()) + 16
	}
	toolTokens = byteApproxTokens(toolBytes)
	return sysTokens, toolTokens
}

// estimateActiveContextTokens mirrors DefaultSerializer.resolvePrefix (@0x141e30e40) +
// DefaultSerializer.serialize (@0x141e2fa00): when real API usage metadata is available
// after the latest checkpoint on the same model, starts from the model-reported token
// count and adds incremental byte-approximation tokens for steps appended since then.
func estimateActiveContextTokens(
	usage *ConversationTokenUsage,
	cfg chatconverters.AgentPromptConfig,
	steps []chatconverters.TrajectoryStep,
	model commonpb.Model,
) (totalTokens, sysTokens, toolTokens, chatTokens int) {
	sysTokens, toolTokens = estimatePromptOverheadTokens(cfg)
	lastCPIdx := chatconverters.LastCheckpointIndex(steps)

	if usage != nil &&
		!usage.EstimatedAfterCompaction &&
		usage.EstimatedTokensUsed > 0 &&
		(usage.Model == commonpb.Model_MODEL_UNSPECIFIED || usage.Model == model) &&
		usage.LastUsageStepIndex > lastCPIdx &&
		usage.LastUsageStepIndex < len(steps) {
		delta := estimateStepsTokens(steps[usage.LastUsageStepIndex+1:])
		totalTokens = int(usage.EstimatedTokensUsed) + delta
		chatTokens = totalTokens - sysTokens - toolTokens
		if chatTokens < 0 {
			chatTokens = delta
		}
		return totalTokens, sysTokens, toolTokens, chatTokens
	}

	activeStart := 0
	if lastCPIdx >= 0 {
		activeStart = lastCPIdx
	}
	chatTokens = estimateStepsTokens(steps[activeStart:])
	totalTokens = sysTokens + toolTokens + chatTokens
	return totalTokens, sysTokens, toolTokens, chatTokens
}

// isContextOverflowError classifies upstream Gemini, Vertex, Anthropic, OpenAI, and CCPA
// context-window / prompt-too-long errors so runAgentLoop can reactively compact and retry.
func isContextOverflowError(err error) bool {
	if err == nil {
		return false
	}
	if errors.Is(err, context.Canceled) || errors.Is(err, context.DeadlineExceeded) {
		return false
	}
	msg := strings.ToLower(err.Error())
	// Never misclassify auth or rate-limit/quota capacity errors as context overflow.
	if strings.Contains(msg, "unauthenticated") ||
		strings.Contains(msg, "permission_denied") ||
		strings.Contains(msg, "rate limit") ||
		strings.Contains(msg, "quota") ||
		strings.Contains(msg, "capacity exhausted") ||
		strings.Contains(msg, "overloaded") {
		return false
	}
	exactPhrases := []string{
		"context length exceeded",
		"maximum context length",
		"context_length_exceeded",
		"prompt is too long",
		"prompt_too_long",
		"input is too long",
		"input token count",
		"token count exceeds",
		"exceeds the maximum number of tokens",
		"exceeds maximum number of tokens",
		"exceeds the context window",
		"exceeds model's context",
		"context window exceeded",
		"too many tokens",
		"maximum token limit",
		"request exceeds the maximum",
		"request_too_large",
		"payload too large",
		"reduce the length of the messages",
		"reduce the length of your prompt",
	}
	for _, phrase := range exactPhrases {
		if strings.Contains(msg, phrase) {
			return true
		}
	}
	if strings.Contains(msg, "tokens") &&
		(strings.Contains(msg, "exceed") || strings.Contains(msg, "too long") || strings.Contains(msg, " > ")) {
		return true
	}
	return false
}

// parseManualCompactRequest mirrors oneharness/internal/hooks.manualCompactionRequested
// (@0x141e47ee0) and cortex/shared.ParseCompactRequest (@0x14147d9c0):
//   - returns (0, "") if no uncompacted /compact request is pending
//   - returns (1, "") for standalone `/compact`
//   - returns (2, focus) for `/compact <additional instructions>`
func parseManualCompactRequest(steps []chatconverters.TrajectoryStep) (mode int, focus string) {
	for i := len(steps) - 1; i >= 0; i-- {
		st := steps[i]
		if st.Kind == chatconverters.StepCheckpoint {
			// Already compacted at or after the latest user message.
			return 0, ""
		}
		if st.Kind != chatconverters.StepUserInput {
			continue
		}
		return parseCompactCommandText(st.UserText, st.UserItemsJSON)
	}
	return 0, ""
}

func parseCompactCommandText(userText string, itemsJSON json.RawMessage) (mode int, focus string) {
	// Check structured TextOrScopeItem list first (matching ParseCompactRequest @0x14147d9c0).
	if len(itemsJSON) > 0 {
		var items []map[string]any
		if err := json.Unmarshal(itemsJSON, &items); err == nil && len(items) > 0 {
			sawCompactCmd := false
			var extraParts []string
			for _, it := range items {
				if itemObj, ok := it["item"].(map[string]any); ok {
					if sc, ok := itemObj["slashCommand"].(map[string]any); ok {
						name, _ := sc["name"].(string)
						if strings.EqualFold(strings.TrimPrefix(strings.TrimSpace(name), "/"), "compact") {
							sawCompactCmd = true
							continue
						}
					}
				}
				if txt, ok := it["text"].(string); ok {
					t := strings.TrimSpace(txt)
					if t != "" && !strings.EqualFold(t, "/compact") {
						extraParts = append(extraParts, t)
					} else if strings.EqualFold(t, "/compact") {
						sawCompactCmd = true
					}
				}
			}
			if sawCompactCmd {
				if len(extraParts) == 0 {
					return 1, ""
				}
				return 2, strings.Join(extraParts, " ")
			}
		}
	}

	trimmed := strings.TrimSpace(userText)
	if trimmed == "" {
		return 0, ""
	}
	lower := strings.ToLower(trimmed)
	if lower == "/compact" {
		return 1, ""
	}
	if strings.HasPrefix(lower, "/compact ") || strings.HasPrefix(lower, "/compact\n") || strings.HasPrefix(lower, "/compact\t") {
		rest := strings.TrimSpace(trimmed[len("/compact"):])
		if rest == "" {
			return 1, ""
		}
		return 2, rest
	}
	return 0, ""
}

// nextCheckpointIndex mirrors oneharness/internal/hooks.NextCheckpointIndex (@0x141e49960).
func nextCheckpointIndex(steps []chatconverters.TrajectoryStep) uint32 {
	var maxIdx uint32
	for _, st := range steps {
		if st.Kind == chatconverters.StepCheckpoint && st.Checkpoint != nil {
			if st.Checkpoint.CheckpointIndex > maxIdx {
				maxIdx = st.Checkpoint.CheckpointIndex
			}
		}
	}
	return maxIdx + 1
}

// captureRecentUserRequests mirrors cortex/utils.CaptureUserRequests (@0x1419c3fa0),
// collecting up to maxRequests chronological user requests (each bounded to maxBytes),
// carrying forward prior checkpoint requests if needed and excluding standalone /compact.
func captureRecentUserRequests(steps []chatconverters.TrajectoryStep, maxRequests, maxBytes int) []string {
	if maxRequests <= 0 {
		maxRequests = defaultCheckpointMaxUserRequests
	}
	if maxBytes <= 0 {
		maxBytes = defaultCheckpointMaxUserReqBytes
	}
	var all []string
	lastCPIdx := chatconverters.LastCheckpointIndex(steps)
	if lastCPIdx >= 0 && steps[lastCPIdx].Checkpoint != nil {
		all = append(all, steps[lastCPIdx].Checkpoint.CapturedUserRequests...)
	}
	start := 0
	if lastCPIdx >= 0 {
		start = lastCPIdx + 1
	}
	for i := start; i < len(steps); i++ {
		st := steps[i]
		if st.Kind != chatconverters.StepUserInput {
			continue
		}
		txt := strings.TrimSpace(st.UserText)
		if txt == "" {
			continue
		}
		if mode, focus := parseCompactCommandText(txt, st.UserItemsJSON); mode == 1 {
			continue
		} else if mode == 2 && focus != "" {
			txt = focus
		}
		if len(txt) > maxBytes {
			txt = truncateStr(txt, maxBytes)
		}
		all = append(all, txt)
	}
	if len(all) > maxRequests {
		all = all[len(all)-maxRequests:]
	}
	return all
}

func summarizeCodeChangesSince(steps []chatconverters.TrajectoryStep, startIdx int) string {
	if startIdx < 0 {
		startIdx = 0
	}
	seen := make(map[string]string)
	var order []string
	for i := startIdx; i < len(steps); i++ {
		st := steps[i]
		if st.Kind != chatconverters.StepToolResult {
			continue
		}
		if st.ToolDiff != nil && st.ToolDiff.Path != "" {
			action := "modified"
			if st.ToolDiff.Created {
				action = "created"
			}
			if _, ok := seen[st.ToolDiff.Path]; !ok {
				order = append(order, st.ToolDiff.Path)
			}
			seen[st.ToolDiff.Path] = action
		}
	}
	if len(order) == 0 {
		return ""
	}
	var sb strings.Builder
	for _, p := range order {
		fmt.Fprintf(&sb, "- `%s` (%s)\n", p, seen[p])
	}
	return strings.TrimRight(sb.String(), "\n")
}

// runCheckpointModelCall executes a single checkpoint summarization ModelRequest and
// returns (summaryText, gotToolCalls, err).
func (m *Manager) runCheckpointModelCall(
	ctx context.Context,
	req *modelapiinterface.ModelRequest,
) (string, bool, error) {
	if m == nil || m.cfg.ModelAPI == nil {
		return "", false, errors.New("ModelAPI not configured")
	}
	cctx, cancel := context.WithTimeout(ctx, 45*time.Second)
	defer cancel()

	stream, err := m.cfg.ModelAPI.Generate(cctx, req)
	if err != nil {
		return "", false, err
	}
	if stream == nil {
		return "", false, errors.New("nil checkpoint response stream")
	}
	var sb strings.Builder
	gotToolCalls := false
	for stream.Receive() {
		msg := stream.Msg()
		if msg == nil {
			continue
		}
		if msg.DeltaText != "" {
			sb.WriteString(msg.DeltaText)
		}
		if len(msg.DeltaToolCalls) > 0 {
			gotToolCalls = true
		}
	}
	streamErr := stream.Err()
	_ = stream.Close()
	if streamErr != nil {
		return "", gotToolCalls, streamErr
	}
	return strings.TrimSpace(sb.String()), gotToolCalls, nil
}

// buildFallbackCheckpointSummary mirrors handlers/checkpoint.(*CheckpointHandler).generateFallbackSummary
// (@0x14392f760) when the model summarization call is offline, fails, or produces invalid output.
func buildFallbackCheckpointSummary(
	steps []chatconverters.TrajectoryStep,
	startIdx int,
	capturedReqs []string,
	codeChanges string,
	maxBytes int,
) string {
	if maxBytes <= 0 {
		maxBytes = 24000
	}
	if startIdx < 0 {
		startIdx = 0
	}
	var sb strings.Builder
	sb.WriteString("## 1. Task Overview\n")
	if len(capturedReqs) > 0 {
		for _, r := range capturedReqs {
			fmt.Fprintf(&sb, "- %s\n", truncateStr(r, 300))
		}
	} else {
		sb.WriteString("- Continue assisting the user with the active conversation.\n")
	}

	if codeChanges != "" {
		sb.WriteString("\n## 2. Modified Files\n")
		sb.WriteString(codeChanges)
		sb.WriteByte('\n')
	}

	sb.WriteString("\n## 3. Session Activity (Fallback Summary)\n")
	var errorLines []string
	for i := startIdx; i < len(steps); i++ {
		if sb.Len() >= maxBytes-2048 {
			sb.WriteString("- ... [earlier activity truncated to fit context window]\n")
			break
		}
		st := steps[i]
		switch st.Kind {
		case chatconverters.StepCheckpoint:
			if st.Checkpoint != nil && st.Checkpoint.SessionSummary != "" {
				fmt.Fprintf(&sb, "- Prior checkpoint #%d: %s\n", st.Checkpoint.CheckpointIndex, truncateStr(st.Checkpoint.SessionSummary, 1200))
			}
		case chatconverters.StepUserInput:
			if txt := strings.TrimSpace(st.UserText); txt != "" {
				fmt.Fprintf(&sb, "- User: %s\n", truncateStr(txt, 260))
			}
		case chatconverters.StepSystemMessage:
			if txt := strings.TrimSpace(st.UserText); txt != "" {
				fmt.Fprintf(&sb, "- System/Agent (%s): %s\n", st.SystemSenderID, truncateStr(txt, 260))
			}
		case chatconverters.StepPlannerResponse:
			if txt := strings.TrimSpace(st.ResponseText); txt != "" {
				fmt.Fprintf(&sb, "- Assistant: %s\n", truncateStr(txt, 280))
			}
			for _, tc := range st.ToolCalls {
				fmt.Fprintf(&sb, "  - Called tool `%s`(%s)\n", tc.Name, truncateStr(tc.ArgumentsJSON, 180))
			}
		case chatconverters.StepToolResult:
			out := truncateStr(strings.TrimSpace(st.ToolOutput), 200)
			if st.ToolIsError {
				line := fmt.Sprintf("- Tool `%s` error: %s", st.ToolName, out)
				errorLines = append(errorLines, line)
			}
			fmt.Fprintf(&sb, "  - Tool `%s` (err=%v): %s\n", st.ToolName, st.ToolIsError, out)
		}
	}
	if len(errorLines) > 0 {
		sb.WriteString("\n## 4. Errors Encountered\n")
		for _, el := range errorLines {
			if sb.Len() >= maxBytes {
				break
			}
			sb.WriteString(el)
			sb.WriteByte('\n')
		}
	}
	return strings.TrimSpace(sb.String())
}

// createCheckpointStep generates a non-destructive CheckpointData covering steps[lastCPIdx..len(steps)),
// using official 3-stage generation:
//  1. Prompt-cache-preserving full-conversation checkpoint call (when it fits the context window),
//  2. Condensed-transcript tool-free checkpoint call (on overflow or invalid tool-call output, with shrink retry),
//  3. Deterministic local fallback summary (marking ModelSummarizationFailed & UsedFallbackSummary).
func (m *Manager) createCheckpointStep(
	ctx context.Context,
	steps []chatconverters.TrajectoryStep,
	promptCfg chatconverters.AgentPromptConfig,
	model commonpb.Model,
	policy CompactionPolicy,
	promptTokensBefore int,
	trigger string,
	extraFocus string,
	forceCondensed bool,
	aggressiveShrink bool,
) *chatconverters.CheckpointData {
	lastCPIdx := chatconverters.LastCheckpointIndex(steps)
	startIdx := 0
	if lastCPIdx >= 0 {
		startIdx = lastCPIdx
	}

	cpIdx := nextCheckpointIndex(steps)
	capturedReqs := captureRecentUserRequests(steps, policy.MaxUserRequests, policy.MaxUserRequestBytes)
	userIntent := ""
	if len(capturedReqs) > 0 {
		userIntent = truncateStr(capturedReqs[0], 500)
	}
	codeChanges := summarizeCodeChangesSince(steps, startIdx)

	cpMaxOut := uint64(policy.CheckpointMaxOutputTokens)
	if cpMaxOut == 0 {
		cpMaxOut = defaultCheckpointMaxOutputTokens
	}

	var summary string
	modelFailed := false
	usedFallback := false

	if m != nil && m.cfg.ModelAPI != nil {
		// Pass 1: Official cache-prefix pass (same SystemPrompt + Tools + serialized Messages + OfficialCheckpointSummaryPrompt).
		summaryPromptTokens := byteApproxTokens(len(chatconverters.OfficialCheckpointSummaryPrompt) + len(extraFocus))
		canUseCachePrefix := !forceCondensed &&
			!aggressiveShrink &&
			promptTokensBefore+summaryPromptTokens+int(cpMaxOut) < policy.MaxContextTokens

		if m != nil {
			inBypass, outBypass, jailbreak := m.bypassSettings()
			promptCfg.InputClassifierBypass = inBypass
			promptCfg.Jailbreak = jailbreak
			promptCfg.OutputClassifierBypass = outBypass
		}
		if canUseCachePrefix {
			req := chatconverters.BuildConversationCheckpointRequest(promptCfg, steps, extraFocus, cpMaxOut)
			raw, gotTools, err := m.runCheckpointModelCall(ctx, req)
			if err == nil && !gotTools && strings.TrimSpace(raw) != "" {
				summary = chatconverters.StripSummaryTags(raw)
			} else if err != nil {
				log.Warningf("compaction pass-1 (cache prefix) failed for %s: %v", promptCfg.CascadeID, err)
			} else if gotTools {
				log.Warningf("compaction pass-1 emitted tool calls for %s; retrying tool-free transcript pass", promptCfg.CascadeID)
			}
		}

		// Pass 2: Condensed transcript tool-free pass (for reactive overflow, very large contexts, or pass-1 failure).
		if summary == "" {
			availTokens := policy.MaxContextTokens - int(cpMaxOut) - 8000
			if availTokens < 8000 {
				availTokens = 8000
			}
			maxTranscriptBytes := availTokens * 3 / 2
			if maxTranscriptBytes > 120000 {
				maxTranscriptBytes = 120000
			}
			if aggressiveShrink && maxTranscriptBytes > 36000 {
				maxTranscriptBytes = 36000
			}

			for attempt := 0; attempt < 2 && summary == ""; attempt++ {
				transcript := formatStepsForCheckpointSummaryWithLimit(steps[startIdx:], maxTranscriptBytes)
				req := chatconverters.BuildCompactionCheckpointRequestWithFocus(
					promptCfg.CascadeID, model, transcript, extraFocus, cpMaxOut,
				)
				raw, gotTools, err := m.runCheckpointModelCall(ctx, req)
				if err == nil && !gotTools && strings.TrimSpace(raw) != "" {
					summary = chatconverters.StripSummaryTags(raw)
					break
				}
				if err != nil {
					log.Warningf("compaction pass-2 (attempt %d, bytes=%d) failed for %s: %v", attempt+1, maxTranscriptBytes, promptCfg.CascadeID, err)
					if isContextOverflowError(err) && maxTranscriptBytes > 8000 {
						maxTranscriptBytes = maxTranscriptBytes / 3
						if maxTranscriptBytes < 8000 {
							maxTranscriptBytes = 8000
						}
						continue
					}
				}
				break
			}
		}

		if summary == "" {
			modelFailed = true
		}
	}

	// Pass 3: Deterministic local fallback (guarantees compaction NEVER leaves a conversation stuck).
	if summary == "" {
		maxFB := 24000
		if aggressiveShrink {
			maxFB = 6000
		}
		summary = buildFallbackCheckpointSummary(steps, startIdx, capturedReqs, codeChanges, maxFB)
		usedFallback = true
	}

	return &chatconverters.CheckpointData{
		CheckpointIndex:          cpIdx,
		IncludedStepIndexStart:   uint32(startIdx),
		IncludedStepIndexEnd:     uint32(len(steps)),
		UserIntent:               userIntent,
		SessionSummary:           summary,
		CodeChangeSummary:        codeChanges,
		CapturedUserRequests:     capturedReqs,
		ModelSummarizationFailed: modelFailed,
		UsedFallbackSummary:      usedFallback,
		Trigger:                  trigger,
		PromptTokensBefore:       int32(promptTokensBefore),
	}
}

// appendCheckpointStepLocked appends a non-destructive StepCheckpoint onto conv.Steps and
// updates conv.ContextUsage to reflect post-compaction estimated usage (mirroring
// agent_state_component.estimateUsageAfterCompaction @0x141f24ac0).
func appendCheckpointStepLocked(
	conv *Conversation,
	cp *chatconverters.CheckpointData,
	model commonpb.Model,
	sysTokens, toolTokens, maxContextTokens int,
) int {
	now := time.Now()
	idx := len(conv.Steps)
	step := chatconverters.TrajectoryStep{
		Index:          idx,
		Kind:           chatconverters.StepCheckpoint,
		CreatedAt:      now,
		ViewableAt:     now,
		CompletedAt:    now,
		BypassFileName: chatconverters.NewBypassFileName("cp", idx),
		Checkpoint:     cp,
	}
	chatTok := estimateSingleStepTokens(step)
	estAfter := sysTokens + toolTokens + chatTok
	cp.EstimatedTokensAfter = int32(estAfter)

	conv.Steps = append(conv.Steps, step)
	conv.UpdatedAt = now.UTC().Format(time.RFC3339)

	var genMetaIdx uint32
	if conv.ContextUsage != nil {
		genMetaIdx = conv.ContextUsage.GeneratorMetadataIndex
	}
	conv.ContextUsage = &ConversationTokenUsage{
		GeneratorMetadataIndex:   genMetaIdx,
		LastUsageStepIndex:       idx,
		Model:                    model,
		EstimatedTokensUsed:      int32(estAfter),
		MaxContextTokens:         int32(maxContextTokens),
		SystemPromptTokens:       int32(sysTokens),
		ToolsTokens:              int32(toolTokens),
		ChatMessagesTokens:       int32(chatTok),
		EstimatedAfterCompaction: true,
	}
	return idx
}

func recordCompactedAtStepIndexLocked(conv *Conversation, stepIdx int32) {
	for _, existing := range conv.CompactedAtStepIndices {
		if existing == stepIdx {
			return
		}
	}
	conv.CompactedAtStepIndices = append(conv.CompactedAtStepIndices, stepIdx)
}

// CompactConversation explicitly compacts older trajectory steps of cascadeID by appending
// a non-destructive CORTEX_STEP_TYPE_CHECKPOINT step (preserving visible user history while
// resetting the model context window to the checkpoint summary).
func (m *Manager) CompactConversation(cascadeID string) bool {
	m.mu.RLock()
	conv, ok := m.convs[cascadeID]
	if !ok || len(conv.Steps) == 0 {
		m.mu.RUnlock()
		return false
	}
	// Avoid duplicating a checkpoint if the trajectory already ends with one.
	if conv.Steps[len(conv.Steps)-1].Kind == chatconverters.StepCheckpoint {
		m.mu.RUnlock()
		return false
	}
	stepsCopy := append([]chatconverters.TrajectoryStep(nil), conv.Steps...)
	model := conv.LastModel
	wsCopy := append([]string(nil), conv.WorkspacePaths...)
	trajID := conv.TrajectoryID
	src := conv.Source
	rootID := conv.ID
	if conv.ParentCascadeID != "" {
		rootID = conv.ParentCascadeID
	}
	var usageCopy *ConversationTokenUsage
	if conv.ContextUsage != nil {
		u := *conv.ContextUsage
		usageCopy = &u
	}
	m.mu.RUnlock()

	if model == commonpb.Model_MODEL_UNSPECIFIED {
		model = m.resolveDefaultModel(context.Background())
	}
	policy := m.resolveCompactionPolicy(model)
	promptCfg := chatconverters.AgentPromptConfig{
		CascadeID:        cascadeID,
		RootCascadeID:    rootID,
		TrajectoryID:     trajID,
		TrajectorySource: src,
		Model:            model,
		MaxOutputTokens:  uint64(policy.MaxOutputTokens),
		AppDataDir:       m.cfg.AppDataDir,
		Workspaces:       wsCopy,
		NextStepIndex:    int32(len(stepsCopy)),
		LastStepIndex:    len(stepsCopy) - 1,
		Now:              time.Now(),
	}
	beforeTok, sysTok, toolTok, _ := estimateActiveContextTokens(usageCopy, promptCfg, stepsCopy, model)

	cp := m.createCheckpointStep(
		context.Background(),
		stepsCopy,
		promptCfg,
		model,
		policy,
		beforeTok,
		"manual",
		"",
		false,
		false,
	)

	m.mu.Lock()
	conv, ok = m.convs[cascadeID]
	if !ok {
		m.mu.Unlock()
		return false
	}
	cpStepIdx := appendCheckpointStepLocked(conv, cp, model, sysTok, toolTok, policy.MaxContextTokens)
	recordCompactedAtStepIndexLocked(conv, int32(cpStepIdx))
	m.mu.Unlock()
	m.saveConversation(conv)
	m.broadcastConversation(conv)
	return true
}

func formatStepsForCheckpointSummary(older []chatconverters.TrajectoryStep) string {
	return formatStepsForCheckpointSummaryWithLimit(older, 120000)
}

func formatStepsForCheckpointSummaryWithLimit(older []chatconverters.TrajectoryStep, maxTranscriptBytes int) string {
	if maxTranscriptBytes <= 0 {
		maxTranscriptBytes = 120000
	}
	var sb strings.Builder
	for _, st := range older {
		if sb.Len() >= maxTranscriptBytes {
			sb.WriteString("\n... [earlier transcript truncated]\n")
			break
		}
		switch st.Kind {
		case chatconverters.StepCheckpoint:
			if st.Checkpoint != nil {
				fmt.Fprintf(&sb, "PREVIOUS_CHECKPOINT #%d:\n%s\n\n",
					st.Checkpoint.CheckpointIndex,
					truncateStr(strings.TrimSpace(st.Checkpoint.SessionSummary), 4000))
			}
		case chatconverters.StepUserInput:
			fmt.Fprintf(&sb, "USER: %s\n\n", truncateStr(strings.TrimSpace(st.UserText), 2000))
		case chatconverters.StepSystemMessage:
			fmt.Fprintf(&sb, "SYSTEM_MESSAGE (from=%s): %s\n\n", st.SystemSenderID, truncateStr(strings.TrimSpace(st.UserText), 2000))
		case chatconverters.StepPlannerResponse:
			if txt := strings.TrimSpace(st.ResponseText); txt != "" {
				fmt.Fprintf(&sb, "ASSISTANT: %s\n", truncateStr(txt, 2000))
			}
			for _, tc := range st.ToolCalls {
				fmt.Fprintf(&sb, "TOOL_CALL %s(%s)\n", tc.Name, truncateStr(tc.ArgumentsJSON, 600))
			}
			sb.WriteByte('\n')
		case chatconverters.StepToolResult:
			fmt.Fprintf(&sb, "TOOL_RESULT %s (err=%v): %s\n\n", st.ToolName, st.ToolIsError, truncateStr(strings.TrimSpace(st.ToolOutput), 1000))
		}
	}
	return sb.String()
}

// compactStepsWithCheckpoint provides standalone slice-based compaction (kept for
// backwards-compatible callers and unit tests); the live agent loop uses non-destructive
// StepCheckpoint compaction via createCheckpointStep.
func (m *Manager) compactStepsWithCheckpoint(
	ctx context.Context,
	steps []chatconverters.TrajectoryStep,
	thresholdTokens int,
	model commonpb.Model,
	cascadeID string,
) ([]chatconverters.TrajectoryStep, bool) {
	if thresholdTokens <= 0 || len(steps) <= 4 {
		return steps, false
	}
	if estimateStepsTokens(steps) <= thresholdTokens {
		return steps, false
	}
	split := compactionSplitIndex(steps)
	if split <= 0 {
		return steps, false
	}
	older := steps[:split]
	recent := steps[split:]

	summaryBody := ""
	if m != nil && m.cfg.ModelAPI != nil {
		transcript := formatStepsForCheckpointSummary(older)
		creq := chatconverters.BuildCompactionCheckpointRequest(cascadeID, model, transcript)
		raw, gotTools, err := m.runCheckpointModelCall(ctx, creq)
		if err == nil && !gotTools && strings.TrimSpace(raw) != "" {
			summaryBody = chatconverters.StripSummaryTags(raw)
		}
	}

	if summaryBody == "" {
		return compactStepsIfNeeded(steps, thresholdTokens)
	}
	if !strings.Contains(summaryBody, "<CONTEXT_SUMMARY>") {
		summaryBody = "<CONTEXT_SUMMARY>\nThe following is a summary of the conversation history that has been truncated to fit within the context window:\n\n" +
			summaryBody + "\n</CONTEXT_SUMMARY>"
	}

	compacted := make([]chatconverters.TrajectoryStep, 0, 1+len(recent))
	compacted = append(compacted, chatconverters.TrajectoryStep{
		Index:     0,
		Kind:      chatconverters.StepUserInput,
		CreatedAt: older[0].CreatedAt,
		UserText:  summaryBody,
	})
	compacted = append(compacted, recent...)
	return compacted, true
}

func compactionSplitIndex(steps []chatconverters.TrajectoryStep) int {
	// Keep the last 4 steps, walking backward if needed so we start on a user_input or
	// planner_response (never an orphaned tool_result).
	split := len(steps) - 4
	for split > 0 && steps[split].Kind == chatconverters.StepToolResult {
		split--
	}
	return split
}

// compactStepsIfNeeded compresses older trajectory turns into a structured
// <CONTEXT_SUMMARY> step when total estimated tokens exceed thresholdTokens,
// while preserving the most recent turns and never orphaning tool results.
func compactStepsIfNeeded(steps []chatconverters.TrajectoryStep, thresholdTokens int) ([]chatconverters.TrajectoryStep, bool) {
	if thresholdTokens <= 0 || len(steps) <= 4 {
		return steps, false
	}
	if estimateStepsTokens(steps) <= thresholdTokens {
		return steps, false
	}

	split := compactionSplitIndex(steps)
	if split <= 0 {
		return steps, false
	}

	older := steps[:split]
	recent := steps[split:]

	var summary strings.Builder
	summary.WriteString("<CONTEXT_SUMMARY>\nEarlier conversation steps were automatically compacted to fit the context window.\n\n")
	for _, st := range older {
		switch st.Kind {
		case chatconverters.StepUserInput:
			fmt.Fprintf(&summary, "- User: %s\n", truncateStr(strings.TrimSpace(st.UserText), 240))
		case chatconverters.StepSystemMessage:
			fmt.Fprintf(&summary, "- System/Agent: %s\n", truncateStr(strings.TrimSpace(st.UserText), 240))
		case chatconverters.StepPlannerResponse:
			if txt := strings.TrimSpace(st.ResponseText); txt != "" {
				fmt.Fprintf(&summary, "- Assistant: %s\n", truncateStr(txt, 240))
			}
			for _, tc := range st.ToolCalls {
				fmt.Fprintf(&summary, "  - Called tool %s\n", tc.Name)
			}
		case chatconverters.StepToolResult:
			fmt.Fprintf(&summary, "  - Tool %s result (err=%v): %s\n", st.ToolName, st.ToolIsError, truncateStr(strings.TrimSpace(st.ToolOutput), 160))
		}
	}
	summary.WriteString("</CONTEXT_SUMMARY>")

	compacted := make([]chatconverters.TrajectoryStep, 0, 1+len(recent))
	compacted = append(compacted, chatconverters.TrajectoryStep{
		Index:     0,
		Kind:      chatconverters.StepUserInput,
		CreatedAt: older[0].CreatedAt,
		UserText:  summary.String(),
	})
	compacted = append(compacted, recent...)
	return compacted, true
}

func truncateStr(s string, maxLen int) string {
	if maxLen <= 0 || len(s) <= maxLen {
		return s
	}
	if maxLen <= 3 {
		return s[:maxLen]
	}
	return s[:maxLen-3] + "..."
}

package engine

import (
	"context"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"strings"
	"time"

	"github.com/google/uuid"
	"google.golang.org/protobuf/proto"
	"google.golang.org/protobuf/types/known/timestamppb"

	"lsrestored/cortex/chatconverters"
	geminicoderpb "lsrestored/gen/third_party/gemini_coder/proto/gemini_coder_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
)

// PendingMessage mirrors official language-server.exe's cortex/messages AgentMessage
// queued via AgentExecutor.queueStep (@0x1424f72e0) and messages.(*Client).SendStep (@0x140e72ea0).
type PendingMessage struct {
	ID                   string                           `json:"id"`
	Recipient            string                           `json:"recipient"`
	Sender               string                           `json:"sender"`
	Priority             cortexpb.MessagePriority         `json:"priority,omitempty"`
	DeliveryStrategy     cortexpb.MessageDeliveryStrategy `json:"deliveryStrategy"`
	ClientMessageID      string                           `json:"clientMessageId,omitempty"`
	UserText             string                           `json:"userText"`
	ModelPrompt          string                           `json:"modelPrompt,omitempty"`
	UserItemsJSON        json.RawMessage                  `json:"userItemsJson,omitempty"`
	Media                []chatconverters.MediaAttachment `json:"media,omitempty"`
	Tags                 []string                         `json:"tags,omitempty"`
	Model                commonpb.Model                   `json:"model,omitempty"`
	RequireApproval      bool                             `json:"requireApproval,omitempty"`
	IsSystemMessage      bool                             `json:"isSystemMessage,omitempty"`
	SystemSenderTitle    string                           `json:"systemSenderTitle,omitempty"`
	SystemSenderSubtitle string                           `json:"systemSenderSubtitle,omitempty"`
	SystemDisplayTitle   string                           `json:"systemDisplayTitle,omitempty"`
	CreatedAt            time.Time                        `json:"createdAt"`
	StepPayload          []byte                           `json:"stepPayload,omitempty"`
}

// SendMessageOptions carries full SendUserCascadeMessage / SendAgentMessage metadata
// matching official AgentExecutor.scheduleUserCascadeMessageRequest (@0x1424f6320).
type SendMessageOptions struct {
	UserText             string
	ModelPrompt          string
	Items                []*commonpb.TextOrScopeItem
	ItemsJSON            json.RawMessage
	Media                []chatconverters.MediaAttachment
	ProtoMedia           []*commonpb.Media
	ArtifactComments     []*commonpb.ArtifactComment
	FileDiffComments     []*commonpb.FileDiffComment
	FileComments         []*commonpb.FileComment
	Tags                    []string
	Model                   commonpb.Model
	MaxGeneratorInvocations int32
	RequireApproval         bool
	DeliveryStrategy     cortexpb.MessageDeliveryStrategy
	ClientMessageID      string
	Sender               string
	IsSystemMessage      bool
	SystemSenderTitle    string
	SystemSenderSubtitle string
	SystemDisplayTitle   string
}

// ToAgentMessageJSON encodes a PendingMessage as the exact proto3 JSON shape of
// exa.cortex_pb.AgentMessage expected by AgentStateUpdate.pendingAgentMessagesUpdate.
func (pm PendingMessage) ToAgentMessageJSON() map[string]any {
	strategy := pm.DeliveryStrategy
	if strategy == cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_UNSPECIFIED {
		strategy = cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_NEXT_INVOCATION
	}
	priority := pm.Priority
	if priority == cortexpb.MessagePriority_MESSAGE_PRIORITY_UNSPECIFIED {
		// Official queueStep (@0x1424f72e0) passes MessagePriority_HIGH (3) to SendStep.
		priority = cortexpb.MessagePriority_MESSAGE_PRIORITY_HIGH
	}
	sender := pm.Sender
	if sender == "" {
		sender = "user"
	}
	created := pm.CreatedAt
	if created.IsZero() {
		created = time.Now()
	}
	msg := map[string]any{
		"id":               pm.ID,
		"recipient":        pm.Recipient,
		"sender":           sender,
		"priority":         priority.String(),
		"timestamp":        created.UTC().Format(time.RFC3339Nano),
		"deliveryStrategy": strategy.String(),
	}
	if pm.IsSystemMessage {
		// System / background-task / subagent / swarm notifications use AgentMessage.content
		// (never a Step_UserInput stepPayload) so the UI does not render them as queued user bubbles.
		msg["content"] = pm.UserText
		msg["hideFromUser"] = true
		return msg
	}
	payload := pm.StepPayload
	if len(payload) == 0 {
		payload = buildPendingStepPayload(SendMessageOptions{
			UserText:        pm.UserText,
			Tags:            pm.Tags,
			ClientMessageID: pm.ClientMessageID,
		}, created)
	}
	msg["stepPayload"] = base64.StdEncoding.EncodeToString(payload)
	return msg
}

// buildPendingStepPayload builds the binary-marshaled gemini_coder.Step matching
// official generateInputStep (@0x1424f6c20):
//   - Type:   CORTEX_STEP_TYPE_USER_INPUT (14)
//   - Status: CORTEX_STEP_STATUS_DONE (3)
//   - Metadata.CreatedAt: createdAt
//   - Metadata.Source:    CORTEX_STEP_SOURCE_USER (4)
func buildPendingStepPayload(opts SendMessageOptions, createdAt time.Time) []byte {
	if opts.IsSystemMessage {
		return nil
	}
	items := opts.Items
	if len(items) == 0 && opts.UserText != "" {
		items = []*commonpb.TextOrScopeItem{
			{Chunk: &commonpb.TextOrScopeItem_Text{Text: opts.UserText}},
		}
	}
	protoMedia := opts.ProtoMedia
	if len(protoMedia) == 0 && len(opts.Media) > 0 {
		protoMedia = make([]*commonpb.Media, 0, len(opts.Media))
		for _, ma := range opts.Media {
			m := &commonpb.Media{
				MimeType:    ma.MIMEType,
				Description: ma.DisplayName,
				DisplayName: ma.DisplayName,
				Uri:         ma.URI,
			}
			if len(ma.Data) > 0 {
				m.Payload = &commonpb.Media_InlineData{InlineData: ma.Data}
			}
			protoMedia = append(protoMedia, m)
		}
	}
	step := &geminicoderpb.Step{
		Type:   cortexpb.CortexStepType_CORTEX_STEP_TYPE_USER_INPUT,
		Status: cortexpb.CortexStepStatus_CORTEX_STEP_STATUS_DONE,
		Metadata: &cortexpb.CortexStepMetadata{
			CreatedAt: timestamppb.New(createdAt),
			Source:    cortexpb.CortexStepSource_CORTEX_STEP_SOURCE_USER_EXPLICIT,
		},
		Step: &geminicoderpb.Step_UserInput{
			UserInput: &cortexpb.CortexStepUserInput{
				Items:            items,
				UserResponse:     opts.UserText,
				Media:            protoMedia,
				ArtifactComments: opts.ArtifactComments,
				FileDiffComments: opts.FileDiffComments,
				FileComments:     opts.FileComments,
				Tags:             append([]string(nil), opts.Tags...),
				ClientMessageId:  opts.ClientMessageID,
			},
		},
	}
	raw, err := proto.Marshal(step)
	if err != nil {
		return nil
	}
	return raw
}

// nextMonotonicMessageTimeLocked matches messages.(*Hub).nextTimestamp (@0x140e743e0),
// ensuring strictly monotonic timestamps so frontend getPendingNextInvocationInputs
// (createdAt > latestUserStepCreatedAt) always includes newly queued messages.
func nextMonotonicMessageTimeLocked(conv *Conversation) time.Time {
	now := time.Now()
	var latest time.Time
	for i := len(conv.Steps) - 1; i >= 0; i-- {
		if conv.Steps[i].Kind == chatconverters.StepUserInput && !conv.Steps[i].CreatedAt.IsZero() {
			latest = conv.Steps[i].CreatedAt
			break
		}
	}
	for _, pm := range conv.PendingMessages {
		if pm.CreatedAt.After(latest) {
			latest = pm.CreatedAt
		}
	}
	if !latest.IsZero() && !now.After(latest) {
		now = latest.Add(time.Millisecond)
	}
	return now
}

func appendSystemMessageStepLocked(
	conv *Conversation,
	now time.Time,
	body string,
	modelPrompt string,
	senderID string,
	senderTitle string,
	senderSubtitle string,
	displayTitle string,
	isInterruptingStep bool,
) {
	nowStr := now.UTC().Format(time.RFC3339)
	stepIdx := len(conv.Steps)
	conv.Steps = append(conv.Steps, chatconverters.TrajectoryStep{
		Index:                stepIdx,
		Kind:                 chatconverters.StepSystemMessage,
		CreatedAt:            now,
		ViewableAt:           now,
		CompletedAt:          now,
		UserText:             body,
		ModelPrompt:          modelPrompt,
		BypassFileName:       chatconverters.NewBypassFileName("sysmsg", stepIdx),
		IsInterruptingStep:   isInterruptingStep,
		SystemSenderID:       senderID,
		SystemSenderTitle:    senderTitle,
		SystemSenderSubtitle: senderSubtitle,
		SystemDisplayTitle:   displayTitle,
	})
	conv.UpdatedAt = nowStr
}

func appendUserInputStepLocked(
	conv *Conversation,
	now time.Time,
	userText string,
	modelPrompt string,
	itemsJSON json.RawMessage,
	media []chatconverters.MediaAttachment,
	tags []string,
	clientMessageID string,
	isInterruptingStep bool,
) (isFirstMessage bool) {
	nowStr := now.UTC().Format(time.RFC3339)
	stepIdx := len(conv.Steps)
	isFirstMessage = stepIdx == 0
	if isFirstMessage && strings.TrimSpace(userText) != "" {
		s := strings.TrimSpace(userText)
		if len(s) > 64 {
			s = s[:64]
		}
		conv.Summary = s
	}
	conv.Turns = append(conv.Turns, TurnInfo{
		Index:          len(conv.Turns),
		StartStepIndex: stepIdx,
		StartTime:      nowStr,
	})
	var itemsCopy json.RawMessage
	if len(itemsJSON) > 0 {
		itemsCopy = append(json.RawMessage(nil), itemsJSON...)
	}
	conv.Steps = append(conv.Steps, chatconverters.TrajectoryStep{
		Index:              stepIdx,
		Kind:               chatconverters.StepUserInput,
		CreatedAt:          now,
		UserText:           userText,
		ModelPrompt:        modelPrompt,
		BypassFileName:     chatconverters.NewBypassFileName("msg", stepIdx),
		UserItemsJSON:      itemsCopy,
		ClientMessageID:    clientMessageID,
		IsInterruptingStep: isInterruptingStep,
		Tags:               append([]string(nil), tags...),
		Media:              append([]chatconverters.MediaAttachment(nil), media...),
	})
	conv.UpdatedAt = nowStr
	conv.LastUserInputTime = nowStr
	return isFirstMessage
}

func effectiveStrategy(s cortexpb.MessageDeliveryStrategy) cortexpb.MessageDeliveryStrategy {
	if s == cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_WHEN_IDLE {
		return cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_WHEN_IDLE
	}
	return cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_NEXT_INVOCATION
}

func effectivePriority(p cortexpb.MessagePriority) cortexpb.MessagePriority {
	if p == cortexpb.MessagePriority_MESSAGE_PRIORITY_UNSPECIFIED {
		return cortexpb.MessagePriority_MESSAGE_PRIORITY_HIGH
	}
	return p
}

// hasUndeliveredLocked mirrors messages.(*Client).HasUndelivered(WithMinPriority, WithDeliveryStrategies).
func hasUndeliveredLocked(
	conv *Conversation,
	minPriority cortexpb.MessagePriority,
	filterStrategy cortexpb.MessageDeliveryStrategy,
) bool {
	for _, pm := range conv.PendingMessages {
		if effectivePriority(pm.Priority) < minPriority {
			continue
		}
		if filterStrategy != cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_UNSPECIFIED &&
			effectiveStrategy(pm.DeliveryStrategy) != filterStrategy {
			continue
		}
		return true
	}
	return false
}

// deliverMessagesLocked mirrors official cortex/utils.receiveMessages (@0x1419d71a0) +
// cortex/utils.DeliverMessages (@0x1419d5940):
//   - When invocationIndex > 0 (mid-turn pre-invocation hook):
//       Receives ONLY NEXT_INVOCATION messages (leaves WHEN_IDLE queued) and marks
//       each delivered step with Metadata.IsInterruptingStep = true.
//   - When invocationIndex == 0 (start of a turn):
//       1. If HasUndelivered(NEXT_INVOCATION, MinPriority=NORMAL): receives ALL
//          NEXT_INVOCATION messages (leaving WHEN_IDLE queued).
//       2. Otherwise: receives any remaining NEXT_INVOCATION messages PLUS at most
//          ONE (WithLimit(1)) WHEN_IDLE message in FIFO order.
func deliverMessagesLocked(conv *Conversation, invocationIndex int) (delivered []PendingMessage, firstMessage bool) {
	if len(conv.PendingMessages) == 0 {
		return nil, false
	}

	var kept []PendingMessage
	if invocationIndex > 0 {
		for _, pm := range conv.PendingMessages {
			if effectiveStrategy(pm.DeliveryStrategy) == cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_NEXT_INVOCATION {
				delivered = append(delivered, pm)
			} else {
				kept = append(kept, pm)
			}
		}
	} else if hasUndeliveredLocked(conv, cortexpb.MessagePriority_MESSAGE_PRIORITY_NORMAL, cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_NEXT_INVOCATION) {
		for _, pm := range conv.PendingMessages {
			if effectiveStrategy(pm.DeliveryStrategy) == cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_NEXT_INVOCATION {
				delivered = append(delivered, pm)
			} else {
				kept = append(kept, pm)
			}
		}
	} else {
		// invocationIndex == 0 and no normal/high NEXT_INVOCATION messages:
		// drain any low-priority NEXT_INVOCATION plus at most 1 WHEN_IDLE message (FIFO).
		tookWhenIdle := false
		for _, pm := range conv.PendingMessages {
			strat := effectiveStrategy(pm.DeliveryStrategy)
			if strat == cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_NEXT_INVOCATION {
				delivered = append(delivered, pm)
			} else if !tookWhenIdle {
				delivered = append(delivered, pm)
				tookWhenIdle = true
			} else {
				kept = append(kept, pm)
			}
		}
	}

	if len(delivered) == 0 {
		return nil, false
	}
	conv.PendingMessages = kept
	isInterrupting := invocationIndex > 0
	for _, pm := range delivered {
		if pm.Model != commonpb.Model_MODEL_UNSPECIFIED {
			conv.LastModel = pm.Model
		}
		if invocationIndex == 0 {
			conv.RequireApproval = pm.RequireApproval
		} else if pm.RequireApproval {
			conv.RequireApproval = true
		}
		ts := pm.CreatedAt
		if ts.IsZero() {
			ts = nextMonotonicMessageTimeLocked(conv)
		}
		if pm.IsSystemMessage {
			appendSystemMessageStepLocked(
				conv,
				ts,
				pm.UserText,
				pm.ModelPrompt,
				pm.Sender,
				pm.SystemSenderTitle,
				pm.SystemSenderSubtitle,
				pm.SystemDisplayTitle,
				isInterrupting,
			)
		} else if appendUserInputStepLocked(
			conv,
			ts,
			pm.UserText,
			pm.ModelPrompt,
			pm.UserItemsJSON,
			pm.Media,
			pm.Tags,
			pm.ClientMessageID,
			isInterrupting,
		) {
			firstMessage = true
		}
	}
	conv.Status = StatusRunning
	conv.LastTerminationReason = ""
	return delivered, firstMessage
}

func makePendingMessage(convID string, opts SendMessageOptions, model commonpb.Model, now time.Time) PendingMessage {
	strategy := effectiveStrategy(opts.DeliveryStrategy)
	sender := opts.Sender
	if sender == "" {
		sender = "user"
	}
	var itemsCopy json.RawMessage
	if len(opts.ItemsJSON) > 0 {
		itemsCopy = append(json.RawMessage(nil), opts.ItemsJSON...)
	}
	return PendingMessage{
		ID:                   "msg-" + uuid.NewString(),
		Recipient:            convID,
		Sender:               sender,
		Priority:             cortexpb.MessagePriority_MESSAGE_PRIORITY_HIGH,
		DeliveryStrategy:     strategy,
		ClientMessageID:      opts.ClientMessageID,
		UserText:             opts.UserText,
		ModelPrompt:          opts.ModelPrompt,
		UserItemsJSON:        itemsCopy,
		Media:                append([]chatconverters.MediaAttachment(nil), opts.Media...),
		Tags:                 append([]string(nil), opts.Tags...),
		Model:                model,
		RequireApproval:      opts.RequireApproval,
		IsSystemMessage:      opts.IsSystemMessage,
		SystemSenderTitle:    opts.SystemSenderTitle,
		SystemSenderSubtitle: opts.SystemSenderSubtitle,
		SystemDisplayTitle:   opts.SystemDisplayTitle,
		CreatedAt:            now,
		StepPayload:          buildPendingStepPayload(opts, now),
	}
}

// SendUserCascadeMessageWithOptions mirrors official
// AgentExecutor.scheduleUserCascadeMessageRequest (@0x1424f6320):
//   - If executor loop is RUNNING (or deliveryStrategy == WHEN_IDLE && !fullyIdle):
//       Enqueues the message via queueStep (Priority=HIGH, DeliveryStrategy=opts.DeliveryStrategy)
//       into PendingMessages and syncs AgentStateUpdate.pendingAgentMessagesUpdate.
//       * NEXT_INVOCATION ("Send Immediately") is delivered by the pre-invocation hook
//         before the next model invocation (with Metadata.IsInterruptingStep = true), and
//         post-invocation NewMessageContinueCheck keeps the loop running if the model
//         emitted no tool calls.
//       * WHEN_IDLE ("Queue") waits until the current turn finishes naturally, then
//         wakes up as a new turn (invocationIndex=0, FIFO WithLimit(1)).
//   - If executor loop is IDLE:
//       * If undelivered messages already exist (e.g., leftover queue after Stop),
//         enqueues the new message first so official priority/FIFO ordering applies
//         (NEXT_INVOCATION runs ahead of WHEN_IDLE; WHEN_IDLE runs FIFO), then starts
//         execution from invocationIndex=0.
//       * Otherwise appends the user step directly and starts execution immediately.
func (m *Manager) SendUserCascadeMessageWithOptions(
	ctx context.Context,
	cascadeID string,
	opts SendMessageOptions,
) error {
	if reviewText := processUserReviewComments(opts.ArtifactComments, opts.FileDiffComments, opts.FileComments); reviewText != "" {
		if strings.TrimSpace(opts.UserText) == "" {
			opts.UserText = reviewText
		} else {
			base := opts.ModelPrompt
			if base == "" {
				base = opts.UserText
			}
			opts.ModelPrompt = base + "\n\n" + reviewText
		}
	}

	model := opts.Model
	var fallbackModel commonpb.Model
	if model == commonpb.Model_MODEL_UNSPECIFIED {
		m.mu.RLock()
		if conv, ok := m.convs[cascadeID]; ok && conv.LastModel != commonpb.Model_MODEL_UNSPECIFIED {
			fallbackModel = conv.LastModel
		}
		m.mu.RUnlock()
		if fallbackModel == commonpb.Model_MODEL_UNSPECIFIED {
			fallbackModel = m.resolveDefaultModel(ctx)
		}
	}

	m.mu.Lock()
	conv, ok := m.convs[cascadeID]
	if !ok {
		m.mu.Unlock()
		return fmt.Errorf("cascade %q not found", cascadeID)
	}
	if model == commonpb.Model_MODEL_UNSPECIFIED {
		if conv.LastModel != commonpb.Model_MODEL_UNSPECIFIED {
			model = conv.LastModel
		} else {
			model = fallbackModel
		}
	}
	if opts.MaxGeneratorInvocations != 0 {
		conv.MaxGeneratorInvocations = opts.MaxGeneratorInvocations
	}

	now := nextMonotonicMessageTimeLocked(conv)
	strategy := effectiveStrategy(opts.DeliveryStrategy)

	// Case 1: Executor loop is currently RUNNING (or waiting on interaction).
	// Matches `if ExecutorLoopStatus == 2 || (deliveryStrategy == WHEN_IDLE && !IsFullyIdle)`.
	if conv.loopActive {
		pm := makePendingMessage(conv.ID, opts, model, now)
		conv.PendingMessages = append(conv.PendingMessages, pm)
		conv.UpdatedAt = now.UTC().Format(time.RFC3339)

		var waitingInteraction *PendingInteraction
		if !opts.IsSystemMessage && strategy == cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_NEXT_INVOCATION {
			waitingInteraction = conv.PendingInteraction
		}
		m.mu.Unlock()

		m.saveConversation(conv)
		m.broadcastConversation(conv)

		// If the agent was blocked on a permission/question prompt when a NEXT_INVOCATION
		// follow-up arrives, unblock it so the next invocation hook can deliver immediately.
		if waitingInteraction != nil && waitingInteraction.ch != nil {
			select {
			case waitingInteraction.ch <- InteractionDecision{
				Approved:            false,
				UserDenyInstruction: "Interrupted by user follow-up message.",
			}:
			default:
			}
		}
		return nil
	}

	// Case 2: Executor loop is IDLE.
	hasExistingPending := hasUndeliveredLocked(conv, cortexpb.MessagePriority_MESSAGE_PRIORITY_NORMAL, cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_UNSPECIFIED)
	var isFirstMessage bool
	firstText := opts.UserText

	if hasExistingPending {
		// Official `if (v39)` path: queue the new step into the mailbox first, then
		// immediately run receiveMessages(invocationIndex=0) so NEXT_INVOCATION goes
		// ahead of WHEN_IDLE and WHEN_IDLE preserves strict FIFO order.
		pm := makePendingMessage(conv.ID, opts, model, now)
		conv.PendingMessages = append(conv.PendingMessages, pm)
		delivered, first := deliverMessagesLocked(conv, 0)
		isFirstMessage = first
		if len(delivered) > 0 {
			firstText = delivered[0].UserText
			if conv.LastModel != commonpb.Model_MODEL_UNSPECIFIED {
				model = conv.LastModel
			}
		}
	} else if opts.IsSystemMessage {
		conv.LastModel = model
		appendSystemMessageStepLocked(
			conv,
			now,
			opts.UserText,
			opts.ModelPrompt,
			opts.Sender,
			opts.SystemSenderTitle,
			opts.SystemSenderSubtitle,
			opts.SystemDisplayTitle,
			false,
		)
	} else {
		conv.LastModel = model
		conv.RequireApproval = opts.RequireApproval
		isFirstMessage = appendUserInputStepLocked(
			conv,
			now,
			opts.UserText,
			opts.ModelPrompt,
			opts.ItemsJSON,
			opts.Media,
			opts.Tags,
			opts.ClientMessageID,
			false,
		)
	}

	conv.Status = StatusRunning
	conv.LastTerminationReason = ""
	conv.loopActive = true
	conv.runGen++
	runGen := conv.runGen

	turnCtx, cancel := context.WithCancel(context.Background())
	conv.cancelMu.Lock()
	if conv.cancelFn != nil {
		conv.cancelFn()
	}
	conv.cancelFn = cancel
	conv.cancelMu.Unlock()
	m.mu.Unlock()

	m.saveConversation(conv)
	m.broadcastConversation(conv)

	go m.runAgentLoop(turnCtx, conv, runGen, model, firstText, isFirstMessage)
	return nil
}

// DeleteAgentMessage mirrors official local.(*Backend).DeleteAgentMessage (@0x1437482e0)
// and messages.(*Hub).DeleteMessage (@0x140e74940).
func (m *Manager) DeleteAgentMessage(cascadeID, messageID string) bool {
	if cascadeID == "" || messageID == "" {
		return false
	}
	m.mu.Lock()
	conv, ok := m.convs[cascadeID]
	if !ok {
		m.mu.Unlock()
		return false
	}
	removed := false
	for i, pm := range conv.PendingMessages {
		if pm.ID == messageID || (pm.ClientMessageID != "" && pm.ClientMessageID == messageID) {
			conv.PendingMessages = append(conv.PendingMessages[:i], conv.PendingMessages[i+1:]...)
			conv.UpdatedAt = time.Now().UTC().Format(time.RFC3339)
			removed = true
			break
		}
	}
	m.mu.Unlock()
	if removed {
		m.saveConversation(conv)
		m.broadcastConversation(conv)
	}
	return removed
}

// DeleteQueuedUserInputStep removes the index-th WHEN_IDLE pending message (legacy RPC).
func (m *Manager) DeleteQueuedUserInputStep(cascadeID string, queuedIdx int) bool {
	if cascadeID == "" || queuedIdx < 0 {
		return false
	}
	m.mu.Lock()
	conv, ok := m.convs[cascadeID]
	if !ok {
		m.mu.Unlock()
		return false
	}
	removed := false
	seen := 0
	for i, pm := range conv.PendingMessages {
		if pm.IsSystemMessage {
			continue
		}
		if effectiveStrategy(pm.DeliveryStrategy) == cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_WHEN_IDLE {
			if seen == queuedIdx {
				conv.PendingMessages = append(conv.PendingMessages[:i], conv.PendingMessages[i+1:]...)
				conv.UpdatedAt = time.Now().UTC().Format(time.RFC3339)
				removed = true
				break
			}
			seen++
		}
	}
	m.mu.Unlock()
	if removed {
		m.saveConversation(conv)
		m.broadcastConversation(conv)
	}
	return removed
}

// SendAllQueuedMessages promotes all WHEN_IDLE queued messages on cascadeID to
// NEXT_INVOCATION (and starts the executor if currently idle).
func (m *Manager) SendAllQueuedMessages(ctx context.Context, cascadeID string, overrideModel commonpb.Model) error {
	m.mu.Lock()
	conv, ok := m.convs[cascadeID]
	if !ok {
		m.mu.Unlock()
		return fmt.Errorf("cascade %q not found", cascadeID)
	}
	if len(conv.PendingMessages) == 0 {
		m.mu.Unlock()
		return nil
	}
	for i := range conv.PendingMessages {
		if effectiveStrategy(conv.PendingMessages[i].DeliveryStrategy) == cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_WHEN_IDLE {
			conv.PendingMessages[i].DeliveryStrategy = cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_NEXT_INVOCATION
			if overrideModel != commonpb.Model_MODEL_UNSPECIFIED {
				conv.PendingMessages[i].Model = overrideModel
			}
		}
	}

	if conv.loopActive {
		waiting := conv.PendingInteraction
		conv.UpdatedAt = time.Now().UTC().Format(time.RFC3339)
		m.mu.Unlock()
		m.saveConversation(conv)
		m.broadcastConversation(conv)
		if waiting != nil && waiting.ch != nil {
			select {
			case waiting.ch <- InteractionDecision{
				Approved:            false,
				UserDenyInstruction: "Interrupted by queued messages sent immediately.",
			}:
			default:
			}
		}
		return nil
	}

	delivered, isFirst := deliverMessagesLocked(conv, 0)
	if len(delivered) == 0 {
		m.mu.Unlock()
		return nil
	}
	model := overrideModel
	if model == commonpb.Model_MODEL_UNSPECIFIED {
		model = conv.LastModel
	}
	conv.loopActive = true
	conv.runGen++
	runGen := conv.runGen
	turnCtx, cancel := context.WithCancel(context.Background())
	conv.cancelMu.Lock()
	if conv.cancelFn != nil {
		conv.cancelFn()
	}
	conv.cancelFn = cancel
	conv.cancelMu.Unlock()
	firstText := delivered[0].UserText
	m.mu.Unlock()

	if model == commonpb.Model_MODEL_UNSPECIFIED {
		model = m.resolveDefaultModel(ctx)
		m.mu.Lock()
		conv.LastModel = model
		m.mu.Unlock()
	}

	m.saveConversation(conv)
	m.broadcastConversation(conv)
	go m.runAgentLoop(turnCtx, conv, runGen, model, firstText, isFirst)
	return nil
}

// SendAgentMessage delivers an agent/system message to recipient cascadeID via
// NEXT_INVOCATION (matching official (*Server).SendAgentMessage @0x143a212c0).
func (m *Manager) SendAgentMessage(ctx context.Context, recipient, sender, content string) error {
	if strings.TrimSpace(recipient) == "" {
		return fmt.Errorf("recipient is required")
	}
	if sender == "" {
		sender = "agent"
	}
	return m.SendUserCascadeMessageWithOptions(ctx, recipient, SendMessageOptions{
		UserText:         content,
		Sender:           sender,
		DeliveryStrategy: cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_NEXT_INVOCATION,
	})
}

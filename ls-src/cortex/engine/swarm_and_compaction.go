package engine

import (
	"context"
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"time"

	"github.com/google/uuid"

	"lsrestored/cortex/chatconverters"
	"lsrestored/cortex/localtools"
	"lsrestored/cortex/permissions"
	"lsrestored/cortex/swarm"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	"lsrestored/modelapiinterface"
)

func (m *Manager) resolveDefaultModel(ctx context.Context) commonpb.Model {
	if m.cfg.DefaultModelResolver != nil {
		if resolved := m.cfg.DefaultModelResolver(ctx); resolved != commonpb.Model_MODEL_UNSPECIFIED {
			return resolved
		}
	}
	return commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO
}

// SendUserCascadeMessageWithMedia appends a user message (with optional inline multimodal media)
// and launches the async Cascade turn loop.
func (m *Manager) SendUserCascadeMessageWithMedia(
	ctx context.Context,
	cascadeID string,
	userText string,
	media []chatconverters.MediaAttachment,
	model commonpb.Model,
	requireApproval bool,
) error {
	return m.SendUserCascadeMessageFull(ctx, cascadeID, userText, "", media, model, requireApproval)
}

// SendUserCascadeMessageFull appends or queues a user message with separate display
// text (userText) and optional model-facing prompt expansion (modelPrompt, used by
// slash commands & skills).
func (m *Manager) SendUserCascadeMessageFull(
	ctx context.Context,
	cascadeID string,
	userText string,
	modelPrompt string,
	media []chatconverters.MediaAttachment,
	model commonpb.Model,
	requireApproval bool,
) error {
	return m.SendUserCascadeMessageWithOptions(ctx, cascadeID, SendMessageOptions{
		UserText:         userText,
		ModelPrompt:      modelPrompt,
		Media:            media,
		Model:            model,
		RequireApproval:  requireApproval,
		DeliveryStrategy: cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_NEXT_INVOCATION,
	})
}

// SetSwarmEnabled toggles exposure of Swarm tool schemas on a conversation.
func (m *Manager) SetSwarmEnabled(cascadeID string, enabled bool) {
	m.mu.Lock()
	if c, ok := m.convs[cascadeID]; ok {
		c.EnableSwarmTools = enabled
	}
	m.mu.Unlock()
}

func (m *Manager) attachSwarmLifecycleHooks(sw *swarm.Swarm) {
	if sw == nil {
		return
	}
	sw.SetLifecycleHooks(
		func(_ *swarm.Swarm, mem *swarm.Member) {
			if mem == nil || mem.ConversationID == "" {
				return
			}
			m.CancelCascadeInvocationWithNotify(mem.ConversationID, false)
			m.mu.Lock()
			c := m.convs[mem.ConversationID]
			if c != nil {
				c.Killed = true
				c.Status = StatusIdle
				c.UpdatedAt = time.Now().UTC().Format(time.RFC3339)
			}
			m.mu.Unlock()
			if c != nil {
				m.saveConversation(c)
				m.broadcastConversation(c)
			}
		},
		func(_ *swarm.Swarm, mem *swarm.Member, oldModel, newModel commonpb.Model, reason string) {
			if mem == nil || mem.ConversationID == "" {
				return
			}
			m.mu.Lock()
			c := m.convs[mem.ConversationID]
			if c != nil {
				c.LastModel = newModel
				c.UpdatedAt = time.Now().UTC().Format(time.RFC3339)
			}
			m.mu.Unlock()
			if c != nil {
				m.saveConversation(c)
				m.broadcastConversation(c)
			}
			// Notify waiting workers of their model switch so they resume on the new model.
			if mem.Name != "coordinator" && mem.State == swarm.StateWaiting {
				notice := fmt.Sprintf("[swarm] Your model has been switched from %s to %s. Resume any unfinished work on the new model.",
					swarm.ModelShortName(oldModel), swarm.ModelShortName(newModel))
				if reason != "" {
					notice += "\nReason: " + reason
				}
				go m.handleSwarmWake(sw, mem, notice)
			}
		},
	)
}

// GetOrCreateSwarm returns the Swarm attached to conv (creating one with conv as
// "coordinator" if none exists yet).
func (m *Manager) GetOrCreateSwarm(cascadeID string) (*swarm.Swarm, error) {
	m.mu.Lock()
	conv, ok := m.convs[cascadeID]
	if !ok {
		m.mu.Unlock()
		return nil, fmt.Errorf("cascade %q not found", cascadeID)
	}
	if conv.SwarmID != "" {
		if sw, exists := m.swarms[conv.SwarmID]; exists {
			m.mu.Unlock()
			return sw, nil
		}
		if loaded, err := swarm.LoadSwarm(m.cfg.AppDataDir, conv.SwarmID, m.handleSwarmWake, m.broadcastSwarmUpdate); err == nil && loaded != nil {
			m.attachSwarmLifecycleHooks(loaded)
			m.swarms[loaded.ID] = loaded
			m.mu.Unlock()
			return loaded, nil
		}
	}
	rootDir := m.cfg.DefaultWorkDir
	if len(conv.WorkspacePaths) > 0 {
		rootDir = conv.WorkspacePaths[0]
	}
	sw := swarm.NewSwarm(
		conv.ID,
		conv.Summary,
		rootDir,
		m.cfg.AppDataDir,
		conv.ID,
		conv.LastModel,
		m.handleSwarmWake,
		func(updated *swarm.Swarm) {
			m.broadcastSwarmUpdate(updated)
		},
	)
	m.attachSwarmLifecycleHooks(sw)
	conv.SwarmID = sw.ID
	conv.SwarmMember = "coordinator"
	conv.EnableSwarmTools = true
	m.swarms[sw.ID] = sw
	m.mu.Unlock()
	m.saveConversation(conv)
	m.broadcastConversation(conv)
	return sw, nil
}

// GetSwarmOverview returns the JSON-serializable swarm overview snapshot for a cascade.
func (m *Manager) GetSwarmOverview(cascadeID string) map[string]any {
	m.mu.RLock()
	conv, ok := m.convs[cascadeID]
	if !ok || conv.SwarmID == "" {
		m.mu.RUnlock()
		return nil
	}
	sw := m.swarms[conv.SwarmID]
	m.mu.RUnlock()
	if sw == nil {
		return nil
	}
	return sw.SnapshotJSON()
}

// HandleSwarmRPC allows direct programmatic/UI invocation of swarm actions on a cascade.
func (m *Manager) HandleSwarmRPC(ctx context.Context, cascadeID string, args map[string]any) (string, map[string]any, error) {
	sw, err := m.GetOrCreateSwarm(cascadeID)
	if err != nil {
		return "", nil, err
	}
	m.mu.RLock()
	caller := "coordinator"
	if c, ok := m.convs[cascadeID]; ok && c.SwarmMember != "" {
		caller = c.SwarmMember
	}
	m.mu.RUnlock()
	out, err := sw.HandleSwarmTool(ctx, caller, args)
	return out, sw.SnapshotJSON(), err
}

// PostSwarmMessage posts a message to the cascade's swarm board (waking mentioned members).
func (m *Manager) PostSwarmMessage(cascadeID, recipient, body string) (swarm.BoardMessage, error) {
	sw, err := m.GetOrCreateSwarm(cascadeID)
	if err != nil {
		return swarm.BoardMessage{}, err
	}
	m.mu.RLock()
	from := "coordinator"
	if c, ok := m.convs[cascadeID]; ok && c.SwarmMember != "" {
		from = c.SwarmMember
	}
	m.mu.RUnlock()
	return sw.PostMessage(from, recipient, body), nil
}

func (m *Manager) handleSwarmTool(ctx context.Context, conv *Conversation, args map[string]any) (localtools.ExecResult, error) {
	sw, err := m.GetOrCreateSwarm(conv.ID)
	if err != nil {
		return localtools.ExecResult{}, err
	}
	caller := conv.SwarmMember
	if caller == "" {
		caller = "coordinator"
	}
	out, affected, err := sw.HandleSwarmToolWithMeta(ctx, caller, args)
	if err != nil {
		return localtools.ExecResult{}, err
	}
	action := strings.ToLower(strings.TrimSpace(argString(args, "action")))
	var refs []chatconverters.AgentRefRecord
	for _, mem := range affected {
		if mem == nil {
			continue
		}
		if action == "add" {
			m.ensureSwarmMemberConv(sw, mem)
		}
		refs = append(refs, chatconverters.AgentRefRecord{
			ConversationID: mem.ConversationID,
			Title:          mem.Name,
			Subtitle:       mem.ModelLabel,
		})
	}
	return localtools.ExecResult{Output: out, StepMeta: refs}, nil
}

func (m *Manager) handlePostMessageTool(conv *Conversation, args map[string]any) (string, error) {
	sw, err := m.GetOrCreateSwarm(conv.ID)
	if err != nil {
		return "", err
	}
	caller := conv.SwarmMember
	if caller == "" {
		caller = "coordinator"
	}
	return sw.HandlePostMessage(caller, args)
}

func (m *Manager) handleReadBoardTool(conv *Conversation, args map[string]any) (string, error) {
	sw, err := m.GetOrCreateSwarm(conv.ID)
	if err != nil {
		return "", err
	}
	caller := conv.SwarmMember
	if caller == "" {
		caller = "coordinator"
	}
	return sw.HandleReadBoard(caller, args)
}

func (m *Manager) handleSwarmWaitTool(conv *Conversation, args map[string]any) (localtools.ExecResult, error) {
	sw, err := m.GetOrCreateSwarm(conv.ID)
	if err != nil {
		return localtools.ExecResult{}, err
	}
	caller := conv.SwarmMember
	if caller == "" {
		caller = "coordinator"
	}
	out, endTurn, err := sw.HandleSwarmWait(caller, args)
	if err != nil {
		return localtools.ExecResult{}, err
	}
	return localtools.ExecResult{Output: out, EndTurn: endTurn}, nil
}

func (m *Manager) broadcastSwarmUpdate(sw *swarm.Swarm) {
	if sw == nil {
		return
	}
	m.mu.RLock()
	var affected []*Conversation
	for _, c := range m.convs {
		if c.SwarmID == sw.ID {
			affected = append(affected, c)
		}
	}
	m.mu.RUnlock()
	for _, c := range affected {
		m.broadcastConversation(c)
	}
}

// ensureSwarmMemberConv synchronously materializes the worker Conversation in m.convs
// if it does not yet exist, so UI sidebar nesting and clickable agent refs resolve immediately.
func (m *Manager) ensureSwarmMemberConv(sw *swarm.Swarm, member *swarm.Member) (*Conversation, bool) {
	if sw == nil || member == nil || member.ConversationID == "" {
		return nil, false
	}
	m.mu.Lock()
	conv, exists := m.convs[member.ConversationID]
	if !exists {
		now := time.Now().UTC().Format(time.RFC3339)
		var wsPaths, wsURIs []string
		if member.WorkDir != "" {
			wsPaths = []string{member.WorkDir}
			wsURIs = []string{pathToFileURI(member.WorkDir)}
		}
		var parentID, projectID, envID string
		var parentPreset = permissions.PresetUnspecified
		var parentRequireApproval bool
		var parentGrants permissions.Grants
		if adder, ok := sw.LookupMember(member.AddedBy); ok && adder.ConversationID != "" {
			parentID = adder.ConversationID
		} else if coord, ok := sw.LookupMember("coordinator"); ok {
			parentID = coord.ConversationID
		}
		if pConv, ok := m.convs[parentID]; ok && pConv != nil {
			projectID = pConv.ProjectID
			envID = pConv.EnvironmentID
			parentPreset = pConv.PermissionPreset
			parentRequireApproval = pConv.RequireApproval
			parentGrants = pConv.SessionGrants.Clone()
		}
		var forkedSteps []chatconverters.TrajectoryStep
		if member.ForkedFrom != "" {
			if srcMember, ok := sw.LookupMember(member.ForkedFrom); ok {
				if srcConv, ok := m.convs[srcMember.ConversationID]; ok {
					forkedSteps = copyForkableSteps(srcConv.Steps)
				}
			}
		}
		summaryTitle := member.Name
		if sw.Title != "" {
			summaryTitle = fmt.Sprintf("[%s] %s", member.Name, sw.Title)
		}
		conv = &Conversation{
			ID:                member.ConversationID,
			TrajectoryID:      uuid.NewString(),
			Source:            cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE,
			WorkspaceURIs:     wsURIs,
			WorkspacePaths:    wsPaths,
			ProjectID:         projectID,
			EnvironmentID:     envID,
			Summary:           summaryTitle,
			CreatedAt:         now,
			UpdatedAt:         now,
			LastUserInputTime: now,
			Status:            StatusIdle,
			LastModel:         member.Model,
			Steps:             forkedSteps,
			RequireApproval:   parentRequireApproval,
			PermissionPreset:  parentPreset,
			SessionGrants:     parentGrants,
			SwarmID:           sw.ID,
			SwarmMember:       member.Name,
			ParentCascadeID:   parentID,
			EnableSwarmTools:  true,
			IsolatedWorkMode:  member.WorkspaceMode,
			IsolatedWorkDir:   member.WorkDir,
			ParentWorkDir:     sw.RootWorkDir,
			SubagentSpec: &SubagentSpecMeta{
				TypeName:      "swarm",
				Role:          member.Name,
				InitialPrompt: member.Brief,
				Model:         member.ModelLabel,
				Fork:          member.ForkedFrom != "",
				WorkspaceMode: member.WorkspaceMode,
			},
		}
		m.convs[conv.ID] = conv
	}
	isFirstTurn := len(conv.Steps) == 0
	m.mu.Unlock()

	if !exists {
		m.saveConversation(conv)
		m.broadcastConversation(conv)
	}
	return conv, isFirstTurn
}

// handleSwarmWake runs asynchronously when a swarm board @mention, brief, model switch,
// or timer wakes up a member (worker or coordinator).
func (m *Manager) handleSwarmWake(sw *swarm.Swarm, member *swarm.Member, prompt string) {
	if sw == nil || member == nil || member.State == swarm.StateKilled {
		return
	}
	conv, isFirstTurn := m.ensureSwarmMemberConv(sw, member)
	if conv == nil {
		return
	}

	sw.SetMemberState(member.Name, swarm.StateWorking)
	if isFirstTurn {
		_ = m.SendUserCascadeMessageWithOptions(context.Background(), conv.ID, SendMessageOptions{
			UserText:         prompt,
			Model:            member.Model,
			DeliveryStrategy: cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_NEXT_INVOCATION,
			Sender:           "swarm",
		})
	} else {
		_ = m.deliverAgentMessage(conv.ID, "swarm", "Swarm Board", "swarm", prompt)
	}
}

func (m *Manager) executeWebSearch(ctx context.Context, conv *Conversation, query, domain string) (string, error) {
	if m.cfg.CodeAssistClient == nil {
		return "", fmt.Errorf("CodeAssistClient not configured")
	}
	resp, err := m.cfg.CodeAssistClient.GetWebSearchResults(ctx, &modelapiinterface.WebSearchRequest{
		Query:  query,
		Domain: domain,
		Model:  conv.LastModel,
	})
	if err != nil {
		return "", err
	}
	var sb strings.Builder
	if strings.TrimSpace(resp.Summary) != "" {
		sb.WriteString(resp.Summary)
		sb.WriteByte('\n')
	}
	for i, item := range resp.Results {
		if item == nil {
			continue
		}
		snippet := item.GetSummary()
		if snippet == "" {
			snippet = item.GetText()
		}
		fmt.Fprintf(&sb, "%d. %s (%s)\n%s\n", i+1, item.GetTitle(), item.GetUrl(), snippet)
	}
	if sb.Len() == 0 {
		return "No web search results returned.", nil
	}
	return sb.String(), nil
}

func (m *Manager) executeImageGeneration(ctx context.Context, conv *Conversation, prompt, imageName, aspectRatio string, imagePaths []string) (string, error) {
	if m.cfg.CodeAssistClient == nil {
		return "", fmt.Errorf("CodeAssistClient not configured")
	}
	var inputMedia []*commonpb.Media
	for _, p := range imagePaths {
		data, err := os.ReadFile(p)
		if err != nil {
			continue
		}
		mime := "image/png"
		low := strings.ToLower(p)
		if strings.HasSuffix(low, ".jpg") || strings.HasSuffix(low, ".jpeg") {
			mime = "image/jpeg"
		} else if strings.HasSuffix(low, ".webp") {
			mime = "image/webp"
		}
		inputMedia = append(inputMedia, &commonpb.Media{
			MimeType: mime,
			Payload:  &commonpb.Media_InlineData{InlineData: data},
		})
	}
	resp, err := m.cfg.CodeAssistClient.GetImageGeneration(ctx, &modelapiinterface.ImageGenerationRequest{
		Prompt:       prompt,
		Model:        conv.LastModel,
		InputMedia:   inputMedia,
		TrajectoryID: conv.TrajectoryID,
		StepIndex:    int32(len(conv.Steps)),
		AspectRatio:  aspectRatio,
	})
	if err != nil {
		return "", err
	}
	if resp == nil || resp.GeneratedMedia == nil {
		return "", fmt.Errorf("image generation returned empty media")
	}
	imgBytes := resp.GeneratedMedia.GetInlineData()
	ext := ".png"
	if strings.Contains(strings.ToLower(resp.GeneratedMedia.GetMimeType()), "jpeg") {
		ext = ".jpg"
	}
	if imageName == "" {
		imageName = fmt.Sprintf("generated_%d", time.Now().UnixMilli())
	}
	imageName = strings.TrimSuffix(imageName, ext)
	outDir := filepath.Join(m.cfg.AppDataDir, "brain", conv.ID)
	if m.cfg.AppDataDir == "" {
		outDir = os.TempDir()
	}
	if err := os.MkdirAll(outDir, 0o755); err != nil {
		return "", err
	}
	outPath := filepath.Join(outDir, imageName+ext)
	if err := os.WriteFile(outPath, imgBytes, 0o644); err != nil {
		return "", err
	}
	return fmt.Sprintf("Generated image saved to %s (%d bytes, model=%s).", outPath, len(imgBytes), resp.ModelName), nil
}

func (m *Manager) formatSwarmContext(conv *Conversation) string {
	if conv.SwarmID == "" {
		return ""
	}
	m.mu.RLock()
	sw := m.swarms[conv.SwarmID]
	memberName := conv.SwarmMember
	m.mu.RUnlock()
	if sw == nil {
		return ""
	}
	if memberName == "" {
		memberName = "coordinator"
	}
	if memberName != "coordinator" {
		// Exact verbatim official worker system prompt (@0x14445BF4E) plus concise identity header.
		return fmt.Sprintf(
			"You are swarm member %q in swarm %q (board head: #%d).\n\n%s",
			memberName, sw.ID, sw.HeadSeq(), swarm.WorkerSystemPrompt(memberName),
		)
	}
	snap := sw.SnapshotJSON()
	raw, _ := json.Marshal(snap)
	return fmt.Sprintf(
		"You are swarm member %q (coordinator) in swarm %q (board head: #%d).\n"+
			"Use `swarm` to add/kill/switch models/check status/title the swarm, `read_board` to read board messages, `post_message` to post updates or @mention workers, and `swarm_wait` to sleep until a worker posts.\n"+
			"Current roster & board snapshot:\n%s",
		memberName, sw.ID, sw.HeadSeq(), string(raw),
	)
}

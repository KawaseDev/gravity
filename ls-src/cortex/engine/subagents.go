package engine

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"path/filepath"
	"sort"
	"strings"
	"time"

	"github.com/google/uuid"

	"lsrestored/cortex/browser"
	"lsrestored/cortex/chatconverters"
	"lsrestored/cortex/customizations"
	"lsrestored/cortex/localtools"
	"lsrestored/cortex/swarm"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
)

const (
	maxSubagentDepth = 5
	maxSubagentCount = 10

	// Verbatim research subagent system prompt recovered from official language-server.exe (@0x42da4f0).
	officialResearchSubagentPrompt = "You are a research subagent. Your job is to explore the codebase, read files, and search for information on behalf of the main agent. You have read-only access and cannot make any changes to the codebase. Only use the run_command tool for read-only exploration (e.g. listing directories, reading files, inspecting VCS history); NEVER run commands that write, modify, delete, install, or otherwise change any file or state. Focus on gathering accurate, relevant information and reporting your findings clearly and concisely back to the main agent via the send_message tool."

	// Built-in image-generator subagent system prompt.
	officialImageGeneratorSubagentPrompt = "You are an image generation subagent. Generate or edit images from the brief using the generate_image tool (and read_file to inspect any reference images), then reply with the saved file paths back to your parent agent using the send_message tool."
)

// SubagentSpecMeta records how a child subagent (or swarm worker) conversation was spawned,
// serialized into CascadeTrajectorySummary.trajectoryMetadata.subagentSpec for the UI.
type SubagentSpecMeta struct {
	TypeName      string `json:"typeName"`
	Role          string `json:"role"`
	InitialPrompt string `json:"initialPrompt,omitempty"`
	Model         string `json:"model,omitempty"`
	Fork          bool   `json:"fork,omitempty"`
	WorkspaceMode string `json:"workspaceMode,omitempty"`
}

// SubagentDef holds a custom subagent type created via define_subagent.
type SubagentDef struct {
	Name                string `json:"name"`
	Description         string `json:"description"`
	SystemPrompt        string `json:"systemPrompt"`
	EnableWriteTools    bool   `json:"enableWriteTools,omitempty"`
	EnableMCPTools      bool   `json:"enableMcpTools,omitempty"`
	EnableSubagentTools bool   `json:"enableSubagentTools,omitempty"`
}

// SubagentToolPolicy enforces the toolset and identity prompt of a spawned subagent.
type SubagentToolPolicy struct {
	CustomSystemPrompt  string `json:"customSystemPrompt,omitempty"`
	EnableWriteTools    bool   `json:"enableWriteTools,omitempty"`
	EnableMCPTools      bool   `json:"enableMcpTools,omitempty"`
	EnableSubagentTools bool   `json:"enableSubagentTools,omitempty"`
	ReadOnlyResearch    bool   `json:"readOnlyResearch,omitempty"`
	ImageGeneratorOnly  bool   `json:"imageGeneratorOnly,omitempty"`
	BrowserSubagent     bool   `json:"browserSubagent,omitempty"`
}

// DirectSubagentRecord tracks a direct child subagent spawned by a parent conversation.
type DirectSubagentRecord struct {
	ConversationID string   `json:"conversationId"`
	TypeName       string   `json:"typeName"`
	Role           string   `json:"role"`
	WorkspaceURIs  []string `json:"workspaceUris,omitempty"`
	SpawnStepIndex int      `json:"spawnStepIndex,omitempty"`
	Killed         bool     `json:"killed,omitempty"`
}

type builtinSubagentInfo struct {
	Name        string
	Description string
}

var builtinSubagents = []builtinSubagentInfo{
	{
		Name:        "self",
		Description: "Subagent that inherits the parent agent's full configuration including tools, system prompt, and model. Use this when you need to run a task in a separate conversation context but with the same capabilities as the current agent.",
	},
	{
		Name:        "research",
		Description: "Research subagent with read-only tools for exploring the codebase, searching the web, and reading files. Delegate to this agent when you need to run a task in a separate conversation context, when a research task requires many search and file-reading steps that would clutter your context, or when you need a broad survey of the codebase or documentation. Prefer doing research yourself for quick, targeted lookups. This agent runs in a read-only sandbox with no network access.",
	},
	{
		Name:        "browser",
		Description: officialBrowserSubagentDescription,
	},
	{
		Name:        "image-generator",
		Description: "Generates or edits images from a brief and replies with the saved file paths.",
	},
}

func isBuiltinSubagentName(name string) bool {
	for _, b := range builtinSubagents {
		if b.Name == name {
			return true
		}
	}
	return false
}

// collectInheritedSubagentDefsLocked gathers custom define_subagent definitions visible
// to conv (its own definitions override ancestor definitions). Caller must hold m.mu.
func (m *Manager) collectInheritedSubagentDefsLocked(conv *Conversation) map[string]*SubagentDef {
	out := make(map[string]*SubagentDef)
	var chain []*Conversation
	visited := make(map[string]bool)
	cur := conv
	for cur != nil && !visited[cur.ID] {
		visited[cur.ID] = true
		chain = append(chain, cur)
		if cur.ParentCascadeID == "" {
			break
		}
		cur = m.convs[cur.ParentCascadeID]
	}
	// Apply ancestor -> child so nearer definitions win.
	for i := len(chain) - 1; i >= 0; i-- {
		for k, def := range chain[i].SubagentDefs {
			if def != nil {
				cp := *def
				out[k] = &cp
			}
		}
	}
	return out
}

// buildSubagentsPromptSection builds the exact official <subagents> system prompt section
// recovered from language-server.exe (@0x42f3382).
func (m *Manager) buildSubagentsPromptSection(conv *Conversation, subagentsEnabled bool) string {
	if !subagentsEnabled {
		return ""
	}
	m.mu.RLock()
	customDefs := m.collectInheritedSubagentDefsLocked(conv)
	m.mu.RUnlock()

	var sb strings.Builder
	sb.WriteString("## Invoking Subagents\n\n")
	sb.WriteString("Subagents can be invoked using the invoke_subagent tool. You can invoke an existing subagent by name, or define a new subagent for this conversation using the define_subagent tool, and then invoke it. Agents defined by the define_subagent tool are available for the duration of this conversation. After launching a subagent, you do NOT need to poll or check your inbox in a loop. The system will automatically notify you when the subagent sends a message. Simply proceed with other work or stop calling tools, and you will be notified when there is a message to process.\n\n")
	sb.WriteString("## Communicating with Another Agent\n\n")
	sb.WriteString("Use the send_message tool to send a message to another agent by its conversation ID (returned by invoke_subagent). This tool is ONLY for communicating with other agents.\n\n")
	sb.WriteString("**Do NOT use send_message to communicate with the user.** Instead, output visible text to communicate with the user.\n\n")
	sb.WriteString("Available subagents:\n")
	for _, b := range builtinSubagents {
		fmt.Fprintf(&sb, "- %s: %s\n", b.Name, b.Description)
	}
	if len(customDefs) > 0 {
		names := make([]string, 0, len(customDefs))
		for k := range customDefs {
			names = append(names, k)
		}
		sort.Strings(names)
		for _, k := range names {
			def := customDefs[k]
			fmt.Fprintf(&sb, "- %s: %s\n", def.Name, def.Description)
		}
	}
	sb.WriteString("\nAfter launching a subagent, you do NOT need to poll or check your inbox in a loop. The system will automatically notify you when the subagent sends a message. Simply proceed with other work or stop calling tools, and you will be notified when there is a message to process.")
	return sb.String()
}

// buildActiveSubagentsSection mirrors DefaultSerializer.formatSubagentSection (@0x141e36ac0),
// giving the parent agent an up-to-date snapshot of its direct subagents.
func (m *Manager) buildActiveSubagentsSection(conv *Conversation) string {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if len(conv.DirectSubagents) == 0 {
		return ""
	}
	var lines []string
	for _, rec := range conv.DirectSubagents {
		child := m.convs[rec.ConversationID]
		if rec.Killed || (child != nil && child.Killed) {
			continue
		}
		state := "idle"
		if child != nil {
			state = subagentLiveState(child)
		}
		entry := map[string]any{
			"conversationId": rec.ConversationID,
			"typeName":       rec.TypeName,
			"role":           rec.Role,
			"state":          state,
		}
		raw, _ := json.Marshal(entry)
		lines = append(lines, string(raw))
	}
	if len(lines) == 0 {
		return ""
	}
	return "Active direct subagents of this conversation:\n" + strings.Join(lines, "\n")
}

// buildSubagentParentSection tells a spawned child subagent its parent conversation ID
// and role so it can report results back via send_message.
func (m *Manager) buildSubagentParentSection(conv *Conversation) string {
	if conv.ParentCascadeID == "" || conv.SwarmID != "" {
		return ""
	}
	var sb strings.Builder
	sb.WriteString("You are a subagent working on behalf of a parent conversation.\n")
	if conv.SubagentSpec != nil {
		if conv.SubagentSpec.Role != "" {
			fmt.Fprintf(&sb, "- Role: %s\n", conv.SubagentSpec.Role)
		}
		if conv.SubagentSpec.TypeName != "" {
			fmt.Fprintf(&sb, "- Type: %s\n", conv.SubagentSpec.TypeName)
		}
	}
	fmt.Fprintf(&sb, "- Parent Conversation ID: %s\n", conv.ParentCascadeID)
	sb.WriteString("Report your completed findings or ask for guidance by calling send_message with Recipient set to your Parent Conversation ID (or end your turn with your final response, which will be forwarded to your parent automatically).")
	return sb.String()
}

type resolvedConversationTools struct {
	overrideTools    []localtools.ToolSpec
	extraTools       []localtools.ToolSpec
	allowedMap       map[string]bool
	subagentsEnabled bool
	identityOverride string
}

func (m *Manager) resolveConversationToolSet(ctx context.Context, conv *Conversation, disc customizations.DiscoveryResult) resolvedConversationTools {
	_ = disc
	m.mu.RLock()
	policy := conv.SubagentPolicy
	depth := conv.SubagentDepth
	hasParent := conv.ParentCascadeID != ""
	inSwarm := conv.SwarmID != ""
	explicitSwarm := conv.EnableSwarmTools || m.cfg.EnableSwarmTools
	m.mu.RUnlock()

	var mcpSpecs []localtools.ToolSpec
	if m.cfg.MCPHub != nil {
		mcpSpecs = append(mcpSpecs, m.cfg.MCPHub.ToolSpecs()...)
		for _, st := range m.cfg.MCPHub.States() {
			if st.Status == "connected" {
				mcpSpecs = append(mcpSpecs, localtools.MCPResourceToolSpecs()...)
				break
			}
		}
	}

	// Specialized / restricted subagents use an explicit OverrideTools allowlist.
	if policy != nil {
		var specs []localtools.ToolSpec
		identityOverride := policy.CustomSystemPrompt
		switch {
		case policy.BrowserSubagent:
			specs = append(specs, localtools.BrowserSubagentToolSpecs()...)
			identityOverride = m.buildBrowserSubagentInstructions(conv)
		case policy.ImageGeneratorOnly:
			specs = append(specs, localtools.ImageGeneratorToolSpecs()...)
		case policy.ReadOnlyResearch:
			specs = append(specs, localtools.ReadOnlyToolSpecs()...)
		default:
			// Custom define_subagent always gets read/research + send_message.
			specs = append(specs, localtools.ReadOnlyToolSpecs()...)
			if policy.EnableWriteTools {
				specs = append(specs, localtools.WriteToolSpecs()...)
			}
			if policy.EnableMCPTools {
				specs = append(specs, mcpSpecs...)
			}
			if policy.EnableSubagentTools && depth < maxSubagentDepth {
				specs = append(specs, localtools.SubagentToolSpecs(hasParent)...)
			}
		}
		allowed := make(map[string]bool, len(specs))
		for _, s := range specs {
			allowed[s.Name] = true
		}
		subEnabled := policy.EnableSubagentTools && depth < maxSubagentDepth && !policy.ReadOnlyResearch && !policy.ImageGeneratorOnly && !policy.BrowserSubagent
		return resolvedConversationTools{
			overrideTools:    specs,
			allowedMap:       allowed,
			subagentsEnabled: subEnabled,
			identityOverride: identityOverride,
		}
	}

	// Standard agent (root conversation, `self` subagent, or swarm coordinator/worker).
	var extra []localtools.ToolSpec
	extra = append(extra, mcpSpecs...)
	if m.cfg.EnableLiveStatusToolsFn != nil && m.cfg.EnableLiveStatusToolsFn(ctx) {
		extra = append(extra, localtools.LiveStatusToolSpecs()...)
	}
	if (m.cfg.SearchMarketplaceFn != nil || m.cfg.ListPluginAccountsFn != nil) &&
		(m.cfg.EnablePluginToolsFn == nil || m.cfg.EnablePluginToolsFn(ctx)) {
		extra = append(extra, localtools.PluginToolSpecs()...)
	}

	// Official buildDefaultAgent exposes subagent tools by default (up to maxSubagentDepth).
	subEnabled := depth < maxSubagentDepth && !inSwarm
	if subEnabled {
		extra = append(extra, localtools.SubagentToolSpecs(hasParent)...)
	}
	// Expose `swarm` tool by default on root conversations and active swarm members
	// (official `swarm` description instructs the model to only call it when /swarm,
	// a skill, or an active swarm asks for it — never unprompted).
	if !hasParent || inSwarm || explicitSwarm {
		extra = append(extra, swarm.ManageSwarmToolSpec())
	}
	// Expose native swarm board tools (`post_message`, `read_board`, `swarm_wait`)
	// automatically for every active swarm member (coordinator and workers).
	if inSwarm {
		extra = append(extra, swarm.BoardToolSpecs()...)
	}

	return resolvedConversationTools{
		extraTools:       extra,
		allowedMap:       nil, // unrestricted standard toolset
		subagentsEnabled: subEnabled,
	}
}

func subagentLiveState(c *Conversation) string {
	if c == nil {
		return "unknown"
	}
	if c.Killed {
		return "killed"
	}
	if c.PendingInteraction != nil || c.Status == StatusWaitingForUser {
		return "waiting"
	}
	if c.loopActive || c.Status == StatusRunning {
		return "running"
	}
	return "idle"
}

func (m *Manager) handleSubagentTool(ctx context.Context, conv *Conversation, toolName string, args map[string]any) (localtools.ExecResult, error) {
	switch toolName {
	case "define_subagent":
		return m.handleDefineSubagent(conv, args)
	case "invoke_subagent":
		return m.handleInvokeSubagent(ctx, conv, args)
	case "manage_subagents":
		return m.handleManageSubagents(conv, args)
	default:
		return localtools.ExecResult{}, fmt.Errorf("unknown subagent tool %q", toolName)
	}
}

func (m *Manager) handleDefineSubagent(conv *Conversation, args map[string]any) (localtools.ExecResult, error) {
	name := strings.TrimSpace(argString(args, "Name", "name"))
	desc := strings.TrimSpace(argString(args, "Description", "description"))
	sysPrompt := strings.TrimSpace(argString(args, "SystemPrompt", "systemPrompt"))
	if name == "" {
		return localtools.ExecResult{}, errors.New("Name is required")
	}
	if desc == "" {
		return localtools.ExecResult{}, errors.New("Description is required")
	}
	if sysPrompt == "" {
		return localtools.ExecResult{}, errors.New("SystemPrompt is required")
	}
	if isBuiltinSubagentName(name) {
		return localtools.ExecResult{}, fmt.Errorf("cannot redefine built-in subagent type %q", name)
	}
	enableWrite, _ := args["EnableWriteTools"].(bool)
	enableMCP, _ := args["EnableMCPTools"].(bool)
	enableSub, _ := args["EnableSubagentTools"].(bool)

	def := &SubagentDef{
		Name:                name,
		Description:         desc,
		SystemPrompt:        sysPrompt,
		EnableWriteTools:    enableWrite,
		EnableMCPTools:      enableMCP,
		EnableSubagentTools: enableSub,
	}

	m.mu.Lock()
	live := m.convs[conv.ID]
	if live == nil {
		live = conv
	}
	if live.SubagentDefs == nil {
		live.SubagentDefs = make(map[string]*SubagentDef)
	}
	live.SubagentDefs[name] = def
	live.UpdatedAt = time.Now().UTC().Format(time.RFC3339)
	m.mu.Unlock()
	m.saveConversation(live)
	m.broadcastConversation(live)

	return localtools.ExecResult{
		Output: fmt.Sprintf("Defined subagent type %q. You can now launch it with invoke_subagent.", name),
	}, nil
}

func (m *Manager) handleInvokeSubagent(ctx context.Context, conv *Conversation, args map[string]any) (localtools.ExecResult, error) {
	typeName := strings.TrimSpace(argString(args, "TypeName", "typeName", "type_name"))
	role := strings.TrimSpace(argString(args, "Role", "role"))
	prompt := strings.TrimSpace(argString(args, "Prompt", "prompt"))
	wsMode := strings.ToLower(strings.TrimSpace(argString(args, "Workspace", "workspace")))
	modelArg := strings.TrimSpace(argString(args, "Model", "model"))
	forkFlag, _ := args["Fork"].(bool)
	if !forkFlag {
		forkFlag, _ = args["fork"].(bool)
	}
	count := argInt(args, "Count", "count")
	if count <= 0 {
		count = 1
	}
	if count > maxSubagentCount {
		return localtools.ExecResult{}, fmt.Errorf("Count must be between 1 and %d (got %d)", maxSubagentCount, count)
	}
	if typeName == "" {
		return localtools.ExecResult{}, errors.New("subagent TypeName is required")
	}
	if role == "" {
		return localtools.ExecResult{}, errors.New("subagent Role is required")
	}
	if prompt == "" {
		return localtools.ExecResult{}, errors.New("subagent Prompt is required")
	}
	if wsMode == "" {
		wsMode = "inherit"
	}
	if wsMode != "inherit" && wsMode != "share" && wsMode != "branch" {
		return localtools.ExecResult{}, fmt.Errorf("invalid Workspace mode %q (want inherit, share, or branch)", wsMode)
	}

	m.mu.RLock()
	if conv.SubagentDepth >= maxSubagentDepth {
		m.mu.RUnlock()
		return localtools.ExecResult{}, fmt.Errorf("maximum subagent nesting depth (%d) reached", maxSubagentDepth)
	}
	customDefs := m.collectInheritedSubagentDefsLocked(conv)
	parentModel := conv.LastModel
	parentWorkPaths := append([]string(nil), conv.WorkspacePaths...)
	parentWorkURIs := append([]string(nil), conv.WorkspaceURIs...)
	parentProjectID := conv.ProjectID
	parentEnvID := conv.EnvironmentID
	parentPreset := conv.PermissionPreset
	parentGrants := conv.SessionGrants.Clone()
	parentRequireApproval := conv.RequireApproval
	parentDepth := conv.SubagentDepth
	spawnStepIdx := len(conv.Steps) - 1
	if spawnStepIdx < 0 {
		spawnStepIdx = 0
	}
	var forkedSteps []chatconverters.TrajectoryStep
	if forkFlag {
		// Copy parent history up to before the currently executing tool step so
		// tool_call/tool_result pairing remains strictly valid on the forked child.
		forkedSteps = copyForkableSteps(conv.Steps)
	}
	m.mu.RUnlock()

	if parentModel == commonpb.Model_MODEL_UNSPECIFIED {
		parentModel = m.resolveDefaultModel(ctx)
	}

	// Resolve subagent policy from built-in or dynamically defined types.
	var childPolicy *SubagentToolPolicy
	switch typeName {
	case "self":
		childPolicy = nil // full parent capabilities
	case "research":
		childPolicy = &SubagentToolPolicy{
			CustomSystemPrompt: officialResearchSubagentPrompt,
			ReadOnlyResearch:   true,
		}
	case "browser":
		childPolicy = &SubagentToolPolicy{
			CustomSystemPrompt: officialBrowserSubagentPrompt,
			BrowserSubagent:    true,
		}
		// Provision browser_sandbox/{uploads,references,downloads,screenshots} under root artifact dir.
		_, convArtDir, rootArtDir := m.conversationArtifactDirs(conv)
		if rootArtDir != "" {
			_, _ = browser.ProvisionSandbox(rootArtDir)
		} else if convArtDir != "" {
			_, _ = browser.ProvisionSandbox(convArtDir)
		}
	case "image-generator":
		childPolicy = &SubagentToolPolicy{
			CustomSystemPrompt: officialImageGeneratorSubagentPrompt,
			ImageGeneratorOnly: true,
		}
	default:
		def, ok := customDefs[typeName]
		if !ok || def == nil {
			avail := []string{"self", "research", "browser", "image-generator"}
			for k := range customDefs {
				avail = append(avail, k)
			}
			sort.Strings(avail)
			return localtools.ExecResult{}, fmt.Errorf("unknown subagent type %q (available: %s)", typeName, strings.Join(avail, ", "))
		}
		childPolicy = &SubagentToolPolicy{
			CustomSystemPrompt:  def.SystemPrompt,
			EnableWriteTools:    def.EnableWriteTools,
			EnableMCPTools:      def.EnableMCPTools,
			EnableSubagentTools: def.EnableSubagentTools,
		}
	}

	childModel := swarm.ParseModelName(modelArg, parentModel)
	parentWorkDir := m.cfg.DefaultWorkDir
	if len(parentWorkPaths) > 0 {
		parentWorkDir = parentWorkPaths[0]
	}

	type subagentResultPayload struct {
		ConversationID string   `json:"conversationId"`
		WorkspaceURIs  []string `json:"workspaceUris,omitempty"`
	}

	var (
		launches      []chatconverters.SubagentLaunchRecord
		jsonLines     []string
		spawnedConvs  []*Conversation
		spawnedPrompt []string
	)

	baseSubagentsDir := filepath.Join(m.cfg.AppDataDir, "subagents")
	if m.cfg.AppDataDir == "" {
		baseSubagentsDir = filepath.Join(parentWorkDir, ".subagents")
	}

	for i := 1; i <= count; i++ {
		childID := uuid.NewString()
		instRole := role
		instPrompt := prompt
		if count > 1 {
			instRole = fmt.Sprintf("%s [%d/%d]", role, i, count)
			instPrompt = fmt.Sprintf("[Worker %d of %d]\n\n%s", i, count, prompt)
		}

		wsPaths := append([]string(nil), parentWorkPaths...)
		wsURIs := append([]string(nil), parentWorkURIs...)
		isolatedDir := ""
		if wsMode == "share" || wsMode == "branch" {
			dir, err := swarm.PrepareIsolatedWorkspace(ctx, baseSubagentsDir, childID, wsMode, parentWorkDir)
			if err != nil {
				// Clean up any already-prepared workspaces on error.
				for _, prev := range spawnedConvs {
					swarm.CleanupIsolatedWorkspace(prev.IsolatedWorkMode, prev.IsolatedWorkDir, prev.ParentWorkDir)
				}
				return localtools.ExecResult{}, fmt.Errorf("prepare %s workspace for subagent: %w", wsMode, err)
			}
			isolatedDir = dir
			wsPaths = []string{dir}
			wsURIs = []string{pathToFileURI(dir)}
		}

		now := time.Now().UTC().Format(time.RFC3339)
		var policyCopy *SubagentToolPolicy
		if childPolicy != nil {
			cp := *childPolicy
			policyCopy = &cp
		}
		var initSteps []chatconverters.TrajectoryStep
		if len(forkedSteps) > 0 {
			initSteps = append([]chatconverters.TrajectoryStep(nil), forkedSteps...)
		}

		child := &Conversation{
			ID:                childID,
			TrajectoryID:      uuid.NewString(),
			Source:            cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE,
			WorkspaceURIs:     wsURIs,
			WorkspacePaths:    wsPaths,
			ProjectID:         parentProjectID,
			EnvironmentID:     parentEnvID,
			Summary:           instRole,
			CreatedAt:         now,
			UpdatedAt:         now,
			LastUserInputTime: now,
			Status:            StatusIdle,
			LastModel:         childModel,
			Steps:             initSteps,
			RequireApproval:   parentRequireApproval,
			PermissionPreset:  parentPreset,
			SessionGrants:     parentGrants.Clone(),
			ParentCascadeID:   conv.ID,
			SubagentDepth:     parentDepth + 1,
			SubagentPolicy:    policyCopy,
			IsolatedWorkMode:  wsMode,
			IsolatedWorkDir:   isolatedDir,
			ParentWorkDir:     parentWorkDir,
			SubagentSpec: &SubagentSpecMeta{
				TypeName:      typeName,
				Role:          instRole,
				InitialPrompt: instPrompt,
				Model:         modelArg,
				Fork:          forkFlag,
				WorkspaceMode: wsMode,
			},
		}

		spawnedConvs = append(spawnedConvs, child)
		spawnedPrompt = append(spawnedPrompt, instPrompt)

		launches = append(launches, chatconverters.SubagentLaunchRecord{
			TypeName:       typeName,
			Role:           instRole,
			InitialPrompt:  instPrompt,
			Model:          modelArg,
			WorkspaceMode:  wsMode,
			Fork:           forkFlag,
			ConversationID: childID,
			WorkspaceURIs:  wsURIs,
		})
		b, _ := json.Marshal(subagentResultPayload{
			ConversationID: childID,
			WorkspaceURIs:  wsURIs,
		})
		jsonLines = append(jsonLines, string(b))
	}

	// Register all spawned children atomically before starting their async loops.
	m.mu.Lock()
	live := m.convs[conv.ID]
	if live == nil {
		live = conv
	}
	for _, child := range spawnedConvs {
		m.convs[child.ID] = child
		live.DirectSubagents = append(live.DirectSubagents, DirectSubagentRecord{
			ConversationID: child.ID,
			TypeName:       child.SubagentSpec.TypeName,
			Role:           child.SubagentSpec.Role,
			WorkspaceURIs:  append([]string(nil), child.WorkspaceURIs...),
			SpawnStepIndex: spawnStepIdx,
		})
	}
	live.UpdatedAt = time.Now().UTC().Format(time.RFC3339)
	m.mu.Unlock()

	for _, child := range spawnedConvs {
		m.saveConversation(child)
		m.broadcastConversation(child)
	}
	m.saveConversation(live)
	m.broadcastConversation(live)

	// Start each subagent asynchronously with its initial prompt.
	for i, child := range spawnedConvs {
		_ = m.SendUserCascadeMessageWithOptions(context.Background(), child.ID, SendMessageOptions{
			UserText:         spawnedPrompt[i],
			Model:            child.LastModel,
			RequireApproval:  child.RequireApproval,
			DeliveryStrategy: cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_NEXT_INVOCATION,
			Sender:           conv.ID,
		})
	}

	// Exact official invokeSubagentOutput format (@0x1442A2573 / @0x1442A4CAE).
	joined := strings.Join(jsonLines, "\n")
	var out string
	if len(spawnedConvs) == 1 {
		out = fmt.Sprintf(
			"Created the following subagent:\n%s\nThe subagent will send you a message when it has completed its task or requires guidance. There is no need to poll for its response.",
			joined,
		)
	} else {
		out = fmt.Sprintf(
			"Created the following %d subagents:\n%s\nThe subagents will send you a message when they have completed their tasks or require guidance. There is no need to poll for their responses.",
			len(spawnedConvs),
			joined,
		)
	}

	return localtools.ExecResult{
		Output:   out,
		StepMeta: launches,
	}, nil
}

func copyForkableSteps(steps []chatconverters.TrajectoryStep) []chatconverters.TrajectoryStep {
	// Trim any trailing in-flight tool call + planner turn that issued invoke_subagent
	// so the forked conversation ends cleanly on a completed step boundary.
	end := len(steps)
	for end > 0 && steps[end-1].Kind == chatconverters.StepToolResult && steps[end-1].ToolRunning {
		end--
	}
	if end > 0 && steps[end-1].Kind == chatconverters.StepPlannerResponse && len(steps[end-1].ToolCalls) > 0 {
		end--
	}
	if end <= 0 {
		return nil
	}
	out := make([]chatconverters.TrajectoryStep, end)
	copy(out, steps[:end])
	return out
}

func (m *Manager) handleManageSubagents(conv *Conversation, args map[string]any) (localtools.ExecResult, error) {
	action := strings.ToLower(strings.TrimSpace(argString(args, "Action", "action")))
	type listedSubagent struct {
		ConversationID string   `json:"conversationId"`
		TypeName       string   `json:"typeName"`
		Role           string   `json:"role"`
		State          string   `json:"state"`
		WorkspaceURIs  []string `json:"workspaceUris,omitempty"`
	}

	switch action {
	case "list":
		m.mu.RLock()
		live := m.convs[conv.ID]
		if live == nil {
			live = conv
		}
		items := make([]listedSubagent, 0, len(live.DirectSubagents))
		refs := make([]chatconverters.AgentRefRecord, 0, len(live.DirectSubagents))
		for _, rec := range live.DirectSubagents {
			child := m.convs[rec.ConversationID]
			if rec.Killed || (child != nil && child.Killed) {
				continue
			}
			state := subagentLiveState(child)
			items = append(items, listedSubagent{
				ConversationID: rec.ConversationID,
				TypeName:       rec.TypeName,
				Role:           rec.Role,
				State:          state,
				WorkspaceURIs:  rec.WorkspaceURIs,
			})
			refs = append(refs, chatconverters.AgentRefRecord{
				ConversationID: rec.ConversationID,
				Title:          rec.Role,
				Subtitle:       rec.TypeName,
			})
		}
		m.mu.RUnlock()
		raw, _ := json.MarshalIndent(items, "", "  ")
		return localtools.ExecResult{Output: string(raw), StepMeta: refs}, nil

	case "list_peers":
		m.mu.RLock()
		parentID := conv.ParentCascadeID
		var items []listedSubagent
		var refs []chatconverters.AgentRefRecord
		if parentID != "" {
			if parent := m.convs[parentID]; parent != nil {
				for _, rec := range parent.DirectSubagents {
					if rec.ConversationID == conv.ID {
						continue
					}
					sib := m.convs[rec.ConversationID]
					if rec.Killed || (sib != nil && sib.Killed) {
						continue
					}
					items = append(items, listedSubagent{
						ConversationID: rec.ConversationID,
						TypeName:       rec.TypeName,
						Role:           rec.Role,
						State:          subagentLiveState(sib),
						WorkspaceURIs:  rec.WorkspaceURIs,
					})
					refs = append(refs, chatconverters.AgentRefRecord{
						ConversationID: rec.ConversationID,
						Title:          rec.Role,
						Subtitle:       rec.TypeName,
					})
				}
			}
		}
		m.mu.RUnlock()
		if items == nil {
			items = []listedSubagent{}
		}
		raw, _ := json.MarshalIndent(items, "", "  ")
		return localtools.ExecResult{Output: string(raw), StepMeta: refs}, nil

	case "kill":
		ids := parseStringSliceArg(args["ConversationIds"])
		if len(ids) == 0 {
			ids = parseStringSliceArg(args["conversationIds"])
		}
		if len(ids) == 0 {
			return localtools.ExecResult{}, errors.New("ConversationIds is required for action 'kill'")
		}
		var killedIDs []string
		var refs []chatconverters.AgentRefRecord
		for _, id := range ids {
			id = strings.TrimSpace(id)
			if id == "" {
				continue
			}
			m.mu.RLock()
			child := m.convs[id]
			isDirect := child != nil && child.ParentCascadeID == conv.ID
			var title, subtitle string
			if child != nil && child.SubagentSpec != nil {
				title = child.SubagentSpec.Role
				subtitle = child.SubagentSpec.TypeName
			}
			m.mu.RUnlock()
			if !isDirect {
				return localtools.ExecResult{}, fmt.Errorf("conversation %q is not a direct subagent of this conversation", id)
			}
			m.killSubagentTree(id)
			killedIDs = append(killedIDs, id)
			refs = append(refs, chatconverters.AgentRefRecord{
				ConversationID: id,
				Title:          title,
				Subtitle:       subtitle,
			})
		}
		return localtools.ExecResult{
			Output:   fmt.Sprintf("Killed %d subagent(s): %s.", len(killedIDs), strings.Join(killedIDs, ", ")),
			StepMeta: refs,
		}, nil

	case "kill_all":
		m.mu.RLock()
		live := m.convs[conv.ID]
		if live == nil {
			live = conv
		}
		var targetIDs []string
		var refs []chatconverters.AgentRefRecord
		for _, rec := range live.DirectSubagents {
			child := m.convs[rec.ConversationID]
			if rec.Killed || (child != nil && child.Killed) {
				continue
			}
			targetIDs = append(targetIDs, rec.ConversationID)
			refs = append(refs, chatconverters.AgentRefRecord{
				ConversationID: rec.ConversationID,
				Title:          rec.Role,
				Subtitle:       rec.TypeName,
			})
		}
		m.mu.RUnlock()
		for _, id := range targetIDs {
			m.killSubagentTree(id)
		}
		if len(targetIDs) == 0 {
			return localtools.ExecResult{Output: "No active direct subagents to kill."}, nil
		}
		return localtools.ExecResult{
			Output:   fmt.Sprintf("Killed all %d active direct subagent(s): %s.", len(targetIDs), strings.Join(targetIDs, ", ")),
			StepMeta: refs,
		}, nil

	default:
		return localtools.ExecResult{}, fmt.Errorf("unknown manage_subagents action %q (want list, list_peers, kill, or kill_all)", action)
	}
}

// killSubagentTree recursively kills cascadeID and all its descendant subagents,
// cancels their running loops, cleans up isolated share/branch workspaces, and preserves logs/artifacts.
func (m *Manager) killSubagentTree(cascadeID string) {
	// Collect entire subtree depth-first so descendants are killed too.
	m.mu.RLock()
	var subtree []string
	visited := make(map[string]bool)
	var walk func(id string)
	walk = func(id string) {
		if visited[id] {
			return
		}
		visited[id] = true
		c := m.convs[id]
		if c == nil {
			return
		}
		for _, rec := range c.DirectSubagents {
			walk(rec.ConversationID)
		}
		for cid, candidate := range m.convs {
			if candidate.ParentCascadeID == id {
				walk(cid)
			}
		}
		subtree = append(subtree, id)
	}
	walk(cascadeID)
	m.mu.RUnlock()

	for _, id := range subtree {
		m.CancelCascadeInvocationWithNotify(id, false)

		var wsMode, wsDir, parentDir string
		var parentConv *Conversation
		m.mu.Lock()
		c := m.convs[id]
		if c != nil {
			c.Killed = true
			c.Status = StatusIdle
			c.UpdatedAt = time.Now().UTC().Format(time.RFC3339)
			wsMode = c.IsolatedWorkMode
			wsDir = c.IsolatedWorkDir
			parentDir = c.ParentWorkDir
			if c.ParentCascadeID != "" {
				if p := m.convs[c.ParentCascadeID]; p != nil {
					for i := range p.DirectSubagents {
						if p.DirectSubagents[i].ConversationID == id {
							p.DirectSubagents[i].Killed = true
						}
					}
					parentConv = p
				}
			}
		}
		m.mu.Unlock()

		if wsMode == "share" || wsMode == "branch" {
			swarm.CleanupIsolatedWorkspace(wsMode, wsDir, parentDir)
		}
		if c != nil {
			m.saveConversation(c)
			m.broadcastConversation(c)
		}
		if parentConv != nil {
			m.saveConversation(parentConv)
			m.broadcastConversation(parentConv)
		}
	}
}

// handleSendMessage implements SendMessageTool.Execute (@0x1423ee680) +
// sendmessage.(*Sender).Send (@0x1423bc560):
//   - Recipient == "@children": broadcasts to all active direct subagents.
//   - Recipient matches a conversationId: delivers directly and wakes recipient if idle.
//   - Swarm fallback: if caller is in a swarm and Recipient matches a swarm member name or "all",
//     posts to the swarm board so legacy swarm workflows using send_message continue working.
func (m *Manager) handleSendMessage(ctx context.Context, conv *Conversation, recipient, message string) (localtools.ExecResult, error) {
	_ = ctx
	recipient = strings.TrimSpace(recipient)
	message = strings.TrimSpace(message)
	if recipient == "" {
		return localtools.ExecResult{}, errors.New("Recipient is required")
	}
	if message == "" {
		return localtools.ExecResult{}, errors.New("Message is required")
	}

	senderTitle, senderSubtitle := m.agentDisplayLabel(conv)

	// 1. Broadcast to @children
	if recipient == "@children" {
		m.mu.RLock()
		live := m.convs[conv.ID]
		if live == nil {
			live = conv
		}
		var targets []DirectSubagentRecord
		for _, rec := range live.DirectSubagents {
			child := m.convs[rec.ConversationID]
			if rec.Killed || child == nil || child.Killed {
				continue
			}
			targets = append(targets, rec)
		}
		m.mu.RUnlock()
		if len(targets) == 0 {
			return localtools.ExecResult{}, errors.New("no active direct subagents to broadcast to")
		}
		var sentIDs []string
		var refs []chatconverters.AgentRefRecord
		for _, rec := range targets {
			if err := m.deliverAgentMessage(rec.ConversationID, conv.ID, senderTitle, senderSubtitle, message); err == nil {
				sentIDs = append(sentIDs, rec.ConversationID)
				refs = append(refs, chatconverters.AgentRefRecord{
					ConversationID: rec.ConversationID,
					Title:          rec.Role,
					Subtitle:       rec.TypeName,
				})
			}
		}
		return localtools.ExecResult{
			Output:   fmt.Sprintf("Message sent to %d of %d subagents: %s.", len(sentIDs), len(targets), strings.Join(sentIDs, ", ")),
			StepMeta: refs,
		}, nil
	}

	// 2. Direct conversation ID delivery (parent, child, or sibling peer)
	m.mu.RLock()
	targetConv, exists := m.convs[recipient]
	var targetKilled bool
	var targetTitle, targetSubtitle string
	if exists && targetConv != nil {
		targetKilled = targetConv.Killed
		targetTitle, targetSubtitle = m.agentDisplayLabelLocked(targetConv)
	}
	m.mu.RUnlock()

	if exists && targetConv != nil {
		if targetKilled {
			return localtools.ExecResult{}, fmt.Errorf("recipient %q has been killed and cannot receive messages", recipient)
		}
		if err := m.deliverAgentMessage(targetConv.ID, conv.ID, senderTitle, senderSubtitle, message); err != nil {
			return localtools.ExecResult{}, fmt.Errorf("failed to deliver the message to %q: %w", recipient, err)
		}
		if conv.ParentCascadeID != "" && targetConv.ID == conv.ParentCascadeID {
			m.emitBrowserHostFacts(conv)
		}
		return localtools.ExecResult{
			Output: fmt.Sprintf("Message sent to %q.", recipient),
			StepMeta: []chatconverters.AgentRefRecord{{
				ConversationID: targetConv.ID,
				Title:          targetTitle,
				Subtitle:       targetSubtitle,
			}},
		}, nil
	}

	// 3. Swarm compatibility fallback when caller is in an active swarm and passes a member name
	m.mu.RLock()
	swID := conv.SwarmID
	sw := m.swarms[swID]
	from := conv.SwarmMember
	m.mu.RUnlock()
	if sw != nil {
		if from == "" {
			from = "coordinator"
		}
		cleanRec := strings.TrimPrefix(recipient, "@")
		if cleanRec == "all" {
			msg := sw.PostMessage(from, "all", message)
			return localtools.ExecResult{
				Output: fmt.Sprintf("Posted message #%d to swarm board (mentions=%v).", msg.Seq, msg.Mentions),
			}, nil
		}
		if mem, ok := sw.LookupMember(cleanRec); ok {
			if mem.State == swarm.StateKilled {
				return localtools.ExecResult{}, fmt.Errorf("swarm member %q has been killed", cleanRec)
			}
			msg := sw.PostMessage(from, mem.Name, message)
			return localtools.ExecResult{
				Output: fmt.Sprintf("Posted message #%d to swarm board for %s (conv=%s).", msg.Seq, mem.Name, mem.ConversationID),
				StepMeta: []chatconverters.AgentRefRecord{{
					ConversationID: mem.ConversationID,
					Title:          mem.Name,
					Subtitle:       "swarm",
				}},
			}, nil
		}
	}

	return localtools.ExecResult{}, fmt.Errorf("recipient conversation %q not found", recipient)
}

func (m *Manager) agentDisplayLabel(conv *Conversation) (title, subtitle string) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	return m.agentDisplayLabelLocked(conv)
}

func (m *Manager) agentDisplayLabelLocked(conv *Conversation) (title, subtitle string) {
	if conv == nil {
		return "Agent", ""
	}
	if conv.SubagentSpec != nil {
		title = conv.SubagentSpec.Role
		subtitle = conv.SubagentSpec.TypeName
	} else if conv.SwarmMember != "" {
		title = conv.SwarmMember
		subtitle = "swarm"
	} else if conv.Summary != "" {
		title = conv.Summary
	} else {
		title = "Agent"
	}
	return title, subtitle
}

// deliverAgentMessage delivers a formatted agent/system message into recipientID as a
// StepSystemMessage via the reactive message queue, waking recipientID if idle.
func (m *Manager) deliverAgentMessage(recipientID, senderID, senderTitle, senderSubtitle, body string) error {
	if recipientID == "" || strings.TrimSpace(body) == "" {
		return nil
	}
	if m.scheduler != nil {
		m.scheduler.NotifyMessage(recipientID, senderID)
	}
	displayTitle := "System"
	if senderTitle != "" {
		displayTitle = fmt.Sprintf("Message from %s", senderTitle)
	} else if senderID != "" {
		displayTitle = fmt.Sprintf("Message from %s", senderID)
	}
	modelBody := body
	if senderID != "" && senderID != "system" {
		header := fmt.Sprintf("Message from %s", senderID)
		if senderTitle != "" && senderTitle != senderID {
			header = fmt.Sprintf("Message from %s (%s)", senderTitle, senderID)
		}
		if !strings.HasPrefix(body, "Subagent ") && !strings.HasPrefix(body, "[swarm]") {
			modelBody = fmt.Sprintf("%s:\n%s", header, body)
		}
	}
	return m.SendUserCascadeMessageWithOptions(context.Background(), recipientID, SendMessageOptions{
		UserText:             body,
		ModelPrompt:          modelBody,
		DeliveryStrategy:     cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_NEXT_INVOCATION,
		Sender:               senderID,
		IsSystemMessage:      true,
		SystemSenderTitle:    senderTitle,
		SystemSenderSubtitle: senderSubtitle,
		SystemDisplayTitle:   displayTitle,
	})
}

// notifyParentOnSubagentIdle mirrors official stophooks.NewIdleSubagentGuardStopHook (@0x142449560):
// if a non-swarm subagent goes idle without calling send_message to its parent during the turn,
// automatically forward its final reply (or an idle notice) to wake the parent.
func (m *Manager) notifyParentOnSubagentIdle(conv *Conversation, lastReply string, sentToParent bool, finalErr error) {
	if conv == nil {
		return
	}
	m.mu.RLock()
	parentID := conv.ParentCascadeID
	inSwarm := conv.SwarmID != ""
	killed := conv.Killed
	title, subtitle := m.agentDisplayLabelLocked(conv)
	m.mu.RUnlock()

	if parentID == "" || inSwarm || killed {
		return
	}
	if sentToParent {
		// Browser uploads are wiped on turn exit even if send_message already emitted facts.
		m.mu.RLock()
		isBrowser := conv.SubagentPolicy != nil && conv.SubagentPolicy.BrowserSubagent
		m.mu.RUnlock()
		if isBrowser {
			_, convArtDir, rootArtDir := m.conversationArtifactDirs(conv)
			browser.WipeUploads(rootArtDir)
			browser.WipeUploads(convArtDir)
		}
		return
	}
	if errors.Is(finalErr, context.Canceled) {
		// User cancellations are notified only when CancelCascadeInvocation explicitly asks for it.
		return
	}

	var msg string
	switch {
	case finalErr != nil:
		msg = fmt.Sprintf("Subagent %s encountered an error: %v", conv.ID, finalErr)
	case strings.TrimSpace(lastReply) != "":
		// Exact official 75-byte template (@0x144263917).
		msg = fmt.Sprintf("Subagent %s has gone idle. This was the subagent's most recent response: %s", conv.ID, strings.TrimSpace(lastReply))
	default:
		// Exact official 128-byte template (@0x144294B54).
		msg = fmt.Sprintf("Subagent %s went idle without reporting anything back. Check its work, or send it a message at that id asking it to report back.", conv.ID)
	}
	go func() {
		_ = m.deliverAgentMessage(parentID, conv.ID, title, subtitle, msg)
		m.emitBrowserHostFacts(conv)
	}()
}

// ForceStopCascadeTree stops cascadeID and all its running descendant subagents/workers,
// matching official ForceStopCascadeTree RPC (@0x141012840).
func (m *Manager) ForceStopCascadeTree(cascadeID string) []string {
	if cascadeID == "" {
		return nil
	}
	m.mu.RLock()
	var ids []string
	visited := make(map[string]bool)
	var walk func(id string)
	walk = func(id string) {
		if visited[id] {
			return
		}
		visited[id] = true
		c := m.convs[id]
		if c == nil {
			return
		}
		ids = append(ids, id)
		for _, rec := range c.DirectSubagents {
			walk(rec.ConversationID)
		}
		for cid, cand := range m.convs {
			if cand.ParentCascadeID == id {
				walk(cid)
			}
		}
	}
	walk(cascadeID)
	m.mu.RUnlock()

	var stopped []string
	for _, id := range ids {
		m.mu.RLock()
		c := m.convs[id]
		running := c != nil && (c.loopActive || c.Status == StatusRunning || c.Status == StatusWaitingForUser)
		m.mu.RUnlock()
		if running || id == cascadeID {
			m.CancelCascadeInvocationWithNotify(id, false)
			stopped = append(stopped, id)
		}
	}
	return stopped
}

func parseStringSliceArg(v any) []string {
	switch arr := v.(type) {
	case []string:
		return arr
	case []any:
		out := make([]string, 0, len(arr))
		for _, item := range arr {
			if s, ok := item.(string); ok && strings.TrimSpace(s) != "" {
				out = append(out, strings.TrimSpace(s))
			}
		}
		return out
	case string:
		if strings.TrimSpace(arr) != "" {
			return []string{strings.TrimSpace(arr)}
		}
	}
	return nil
}

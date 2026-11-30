// Package engine implements the clean-room local Cascade agent orchestrator,
// trajectory persistence, live reactive state streaming, local/MCP tool execution,
// and Layer 4/5 outbound CloudCode + analytics wiring.
package engine

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"net/url"
	"os"
	"path/filepath"
	"runtime"
	"sort"
	"strings"
	"sync"
	"time"

	"github.com/google/uuid"

	"lsrestored/cortex/browser"
	"lsrestored/cortex/chatconverters"
	"lsrestored/cortex/customizations"
	"lsrestored/cortex/localtools"
	"lsrestored/cortex/permissions"
	"lsrestored/cortex/swarm"
	geminicoderpb "lsrestored/gen/third_party/gemini_coder/proto/gemini_coder_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/code_assist_client/codeassistclient"
	"lsrestored/modelapiinterface"
)

const (
	StatusIdle           = "CASCADE_RUN_STATUS_IDLE"
	StatusRunning        = "CASCADE_RUN_STATUS_RUNNING"
	StatusWaitingForUser = "CASCADE_RUN_STATUS_WAITING_FOR_USER"

	maxOutputClassifierRetries = 8
	outputClassifierRetryDelay = 150 * time.Millisecond
	outputClassifierTextMarker = "blocked by gemini's filters"
)

func (m *Manager) bypassSettings() (inputBypass, outputBypass, jailbreak bool) {
	if m == nil || m.cfg.BypassSettingsFn == nil {
		return false, false, false
	}
	return m.cfg.BypassSettingsFn()
}

func isOutputClassifierTriggered(text string, stopReason commonpb.StopReason, stopMsg string, err error) bool {
	if stopReason == commonpb.StopReason_STOP_REASON_CONTENT_FILTER {
		return true
	}
	check := func(s string) bool {
		if s == "" {
			return false
		}
		ls := strings.ToLower(s)
		return strings.Contains(ls, outputClassifierTextMarker) ||
			strings.Contains(ls, "stop_reason_content_filter") ||
			strings.Contains(ls, "prohibited_content") ||
			strings.Contains(ls, "model_armor")
	}
	if check(text) || check(stopMsg) {
		return true
	}
	if err != nil && check(err.Error()) {
		return true
	}
	return false
}

func couldBeOutputClassifierPrefix(accumulated string) bool {
	trimmed := strings.ToLower(strings.TrimSpace(accumulated))
	if trimmed == "" || len(trimmed) >= 60 {
		return false
	}
	const fullPrefix = "this request was blocked by gemini's filters."
	return strings.HasPrefix(fullPrefix, trimmed)
}

func sleepWithContext(ctx context.Context, d time.Duration) bool {
	if d <= 0 {
		return ctx.Err() == nil
	}
	timer := time.NewTimer(d)
	defer timer.Stop()
	select {
	case <-ctx.Done():
		return false
	case <-timer.C:
		return true
	}
}

func (m *Manager) markOutputClassifierBlocked(conv *Conversation, replyStepIdx int) {
	nowBlocked := time.Now()
	m.mu.Lock()
	if replyStepIdx < len(conv.Steps) {
		conv.Steps[replyStepIdx].Kind = chatconverters.StepClassifierBlocked
		conv.Steps[replyStepIdx].Thinking = ""
		conv.Steps[replyStepIdx].ThinkingSignature = nil
		conv.Steps[replyStepIdx].ThinkingDurationMs = 0
		conv.Steps[replyStepIdx].ResponseText = "Output classifier triggered"
		conv.Steps[replyStepIdx].ToolCalls = nil
		conv.Steps[replyStepIdx].CompletedAt = nowBlocked
		conv.UpdatedAt = nowBlocked.UTC().Format(time.RFC3339)
	}
	m.mu.Unlock()
	m.saveConversation(conv)
	m.broadcastConversation(conv)
}

// TurnInfo tracks each user turn's starting step index (matching frontend turnsUpdate).
type TurnInfo struct {
	Index          int    `json:"index"`
	StartStepIndex int    `json:"startStepIndex"`
	StartTime      string `json:"startTime"`
}

// PendingInteraction holds an awaiting user approval or ask_question prompt.
type PendingInteraction struct {
	ID       string         `json:"id"`
	Kind     string         `json:"kind"` // "approval" or "question"
	ToolName string         `json:"toolName,omitempty"`
	Args     map[string]any `json:"args,omitempty"`
	ch       chan InteractionDecision
}

// InteractionDecision carries the user's answer from HandleCascadeUserInteraction.
type InteractionDecision struct {
	Approved            bool
	Response            string
	EditedTarget        string
	Scope               cortexpb.PermissionScope
	PersistGrants       permissions.Grants
	UserDenyInstruction string
}

// Conversation is the persisted + live state of one Cascade trajectory.
type Conversation struct {
	ID                 string                          `json:"id"`
	TrajectoryID       string                          `json:"trajectoryId"`
	Source             cortexpb.CortexTrajectorySource `json:"source"`
	WorkspaceURIs      []string                        `json:"workspaceUris,omitempty"`
	WorkspacePaths     []string                        `json:"workspacePaths,omitempty"`
	ProjectID          string                          `json:"projectId,omitempty"`
	EnvironmentID      string                          `json:"environmentId,omitempty"`
	Summary            string                          `json:"summary"`
	CreatedAt          string                          `json:"createdAt"`
	UpdatedAt          string                          `json:"updatedAt"`
	LastUserInputTime  string                          `json:"lastUserInputTime,omitempty"`
	Status                string                          `json:"status"`
	LastTerminationReason string                          `json:"lastTerminationReason,omitempty"`
	LastModel             commonpb.Model                  `json:"lastModel,omitempty"`
	Turns              []TurnInfo                      `json:"turns,omitempty"`
	Steps              []chatconverters.TrajectoryStep `json:"steps,omitempty"`
	FileDiffs          []localtools.FileDiff           `json:"fileDiffs,omitempty"`
	ACLsWritten        bool                            `json:"aclsWritten,omitempty"`
	TurnCounter             int                             `json:"turnCounter,omitempty"`
	MaxGeneratorInvocations int32                           `json:"maxGeneratorInvocations,omitempty"`
	RequireApproval         bool                            `json:"requireApproval,omitempty"`
	PermissionPreset   permissions.Preset              `json:"permissionPreset,omitempty"`
	Annotations        ConversationAnnotations         `json:"annotations,omitempty"`
	SessionGrants      permissions.Grants              `json:"sessionGrants,omitempty"`
	PendingInteraction     *PendingInteraction             `json:"pendingInteraction,omitempty"`
	PendingMessages        []PendingMessage                `json:"pendingMessages,omitempty"`
	CompactedAtStepIndices []int32                         `json:"compactedAtStepIndices,omitempty"`
	ContextUsage           *ConversationTokenUsage         `json:"contextUsage,omitempty"`
	SwarmID          string                  `json:"swarmId,omitempty"`
	SwarmMember      string                  `json:"swarmMember,omitempty"`
	ParentCascadeID  string                  `json:"parentCascadeId,omitempty"`
	EnableSwarmTools bool                    `json:"enableSwarmTools,omitempty"`
	SubagentSpec     *SubagentSpecMeta       `json:"subagentSpec,omitempty"`
	SubagentDefs     map[string]*SubagentDef `json:"subagentDefs,omitempty"`
	DirectSubagents  []DirectSubagentRecord  `json:"directSubagents,omitempty"`
	SubagentDepth    int                     `json:"subagentDepth,omitempty"`
	Killed           bool                    `json:"killed,omitempty"`
	IsolatedWorkMode string                  `json:"isolatedWorkMode,omitempty"`
	IsolatedWorkDir  string                  `json:"isolatedWorkDir,omitempty"`
	ParentWorkDir    string                  `json:"parentWorkDir,omitempty"`
	SubagentPolicy   *SubagentToolPolicy     `json:"subagentPolicy,omitempty"`

	loopActive bool
	runGen     uint64
	cancelMu   sync.Mutex
	cancelFn   context.CancelFunc
	executor   *localtools.Executor
}

// ManagerConfig configures the Cascade engine manager.
type ManagerConfig struct {
	AppDataDir                string
	GeminiDir                 string
	ConfigDir                 string
	DefaultWorkDir            string
	ModelAPI                  modelapiinterface.ModelAPI
	CodeAssistClient          *codeassistclient.CodeAssistClient
	MCPHub                    *customizations.MCPHub
	BrowserBroker             *browser.Broker
	EnableSwarmTools          bool
	CompactionThresholdTokens int
	// CompactionThresholdResolver returns an optional per-model auto-compaction
	// threshold override in tokens (<= 0 means use the computed model default).
	CompactionThresholdResolver func(model commonpb.Model, modelName string) int
	// MaxGeneratorInvocations caps generator invocations per turn when > 0.
	// Values <= 0 mean unlimited, matching official defaultConversationalCascadeConfig
	// (@0x141a348b7: -1) and NewMaxGeneratorInvocationsHook.func1 (@0x1423a7600).
	MaxGeneratorInvocations   int
	DefaultModelResolver      func(ctx context.Context) commonpb.Model
	ProjectIDResolver         func(workspacePaths []string) (projectID, environmentID string)
	DiscoverCustomizationsFn  func(ctx context.Context, workspaces []string) customizations.DiscoveryResult
	EnablePluginToolsFn       func(ctx context.Context) bool
	EnableLiveStatusToolsFn   func(ctx context.Context) bool
	FeaturedPluginsBlockFn    func(ctx context.Context) string
	SearchMarketplaceFn       func(ctx context.Context, queries []string, kind string, limit int) (string, error)
	ListPluginAccountsFn      func(ctx context.Context) (string, error)
	GetEffectivePermissionsFn func(projectID string) (globalPreset, projectPreset permissions.Preset, globalGrants, projectGrants permissions.Grants)
	PersistPermissionGrantsFn func(scope cortexpb.PermissionScope, projectID string, grants permissions.Grants)
	BypassSettingsFn          func() (inputBypass, outputBypass, jailbreak bool)
	OnTurnComplete            func(ctx context.Context, conv *Conversation, err error)
}

// Manager orchestrates all active and persisted Cascade conversations.
type Manager struct {
	cfg ManagerConfig

	mu          sync.RWMutex
	convs       map[string]*Conversation
	swarms      map[string]*swarm.Swarm
	scheduler   *taskScheduler
	summarySubs map[chan map[string]any]struct{}
	stateSubs   map[string]map[chan map[string]any]struct{}
}

// NewManager creates a Cascade Manager and loads any persisted conversations from disk.
func NewManager(cfg ManagerConfig) *Manager {
	m := &Manager{
		cfg:         cfg,
		convs:       make(map[string]*Conversation),
		swarms:      make(map[string]*swarm.Swarm),
		summarySubs: make(map[chan map[string]any]struct{}),
		stateSubs:   make(map[string]map[chan map[string]any]struct{}),
	}
	m.loadFromDisk()
	m.scheduler = newTaskScheduler(cfg.AppDataDir,
		func(task *ScheduledTask, iteration int) {
			if task == nil || task.ConversationID == "" {
				return
			}
			label := "Scheduled timer"
			if task.CronExpression != "" {
				label = fmt.Sprintf("Scheduled cron (%s, #%d)", task.CronExpression, iteration)
			}
			body := fmt.Sprintf("Scheduled task %q fired:\n%s", task.ID, task.Prompt)
			_ = m.deliverAgentMessage(task.ConversationID, task.ID, label, "schedule", body)
		},
		func(convID string) {
			if convID == "" {
				return
			}
			m.mu.RLock()
			c := m.convs[convID]
			m.mu.RUnlock()
			if c != nil {
				m.broadcastConversation(c)
			}
		},
	)
	return m
}

func (m *Manager) conversationsDir() string {
	if m.cfg.AppDataDir == "" {
		return ""
	}
	return filepath.Join(m.cfg.AppDataDir, "conversations")
}

func (m *Manager) loadFromDisk() {
	dir := m.conversationsDir()
	if dir == "" {
		return
	}
	entries, err := os.ReadDir(dir)
	if err != nil {
		return
	}
	for _, e := range entries {
		if e.IsDir() || !strings.HasSuffix(e.Name(), ".json") {
			continue
		}
		raw, err := os.ReadFile(filepath.Join(dir, e.Name()))
		if err != nil {
			continue
		}
		var conv Conversation
		if err := json.Unmarshal(raw, &conv); err != nil || conv.ID == "" {
			continue
		}
		if conv.Status == StatusRunning || conv.Status == StatusWaitingForUser {
			conv.Status = StatusIdle
		}
		conv.PendingInteraction = nil
		if len(conv.PendingMessages) > 0 {
			var kept []PendingMessage
			for _, pm := range conv.PendingMessages {
				if pm.DeliveryStrategy == cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_WHEN_IDLE {
					kept = append(kept, pm)
				}
			}
			conv.PendingMessages = kept
		}
		if conv.LastUserInputTime == "" {
			for i := len(conv.Steps) - 1; i >= 0; i-- {
				if conv.Steps[i].Kind == chatconverters.StepUserInput && !conv.Steps[i].CreatedAt.IsZero() {
					conv.LastUserInputTime = conv.Steps[i].CreatedAt.UTC().Format(time.RFC3339)
					break
				}
			}
			if conv.LastUserInputTime == "" {
				if conv.UpdatedAt != "" {
					conv.LastUserInputTime = conv.UpdatedAt
				} else {
					conv.LastUserInputTime = conv.CreatedAt
				}
			}
		}
		if conv.ProjectID == "" && len(conv.WorkspacePaths) > 0 && m.cfg.ProjectIDResolver != nil {
			if pid, eid := m.cfg.ProjectIDResolver(conv.WorkspacePaths); pid != "" {
				conv.ProjectID = pid
				if conv.EnvironmentID == "" {
					conv.EnvironmentID = eid
				}
			}
		}
		m.convs[conv.ID] = &conv
		if conv.SwarmID != "" {
			if _, exists := m.swarms[conv.SwarmID]; !exists {
				if sw, err := swarm.LoadSwarm(m.cfg.AppDataDir, conv.SwarmID, m.handleSwarmWake, m.broadcastSwarmUpdate); err == nil && sw != nil {
					m.attachSwarmLifecycleHooks(sw)
					m.swarms[sw.ID] = sw
				}
			}
		}
	}
}

// BackfillConversationProjects matches any unattached conversations whose workspace paths
// belong to a known project and broadcasts updated summaries to the sidebar.
func (m *Manager) BackfillConversationProjects() {
	if m.cfg.ProjectIDResolver == nil {
		return
	}
	var updated []*Conversation
	m.mu.Lock()
	for _, conv := range m.convs {
		if conv.ProjectID != "" || len(conv.WorkspacePaths) == 0 {
			continue
		}
		if pid, eid := m.cfg.ProjectIDResolver(conv.WorkspacePaths); pid != "" {
			conv.ProjectID = pid
			if conv.EnvironmentID == "" {
				conv.EnvironmentID = eid
			}
			updated = append(updated, conv)
		}
	}
	m.mu.Unlock()
	for _, conv := range updated {
		m.saveConversation(conv)
		m.broadcastConversation(conv)
	}
}

func (m *Manager) saveConversation(conv *Conversation) {
	dir := m.conversationsDir()
	if dir == "" || conv == nil {
		return
	}
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return
	}
	raw, err := json.MarshalIndent(conv, "", "  ")
	if err != nil {
		return
	}
	dst := filepath.Join(dir, conv.ID+".json")
	tmp := dst + ".tmp"
	if err := os.WriteFile(tmp, raw, 0o600); err == nil {
		_ = os.Rename(tmp, dst)
	}
}

// Close cancels all running cascades, swarms, and local tool executors.
func (m *Manager) Close() {
	m.mu.Lock()
	convs := make([]*Conversation, 0, len(m.convs))
	for _, c := range m.convs {
		convs = append(convs, c)
	}
	swarms := make([]*swarm.Swarm, 0, len(m.swarms))
	for _, sw := range m.swarms {
		swarms = append(swarms, sw)
	}
	sched := m.scheduler
	m.mu.Unlock()
	if sched != nil {
		sched.Close()
	}
	for _, sw := range swarms {
		sw.Close()
	}
	for _, c := range convs {
		c.cancelMu.Lock()
		if c.cancelFn != nil {
			c.cancelFn()
		}
		if c.executor != nil {
			c.executor.Close()
		}
		c.cancelMu.Unlock()
	}
}

// IsAllFullyIdle implements language_server.cascadeIdleChecker.
func (m *Manager) IsAllFullyIdle() bool {
	m.mu.RLock()
	defer m.mu.RUnlock()
	for _, c := range m.convs {
		if c.Status == StatusRunning || c.Status == StatusWaitingForUser {
			return false
		}
	}
	return true
}

// StartCascade creates and persists a new conversation and broadcasts its summary.
func (m *Manager) StartCascade(
	cascadeID string,
	source cortexpb.CortexTrajectorySource,
	workspaceURIs []string,
) (*Conversation, error) {
	return m.StartCascadeWithProject(cascadeID, source, workspaceURIs, "", "")
}

// StartCascadeWithProject creates and persists a new conversation associated with an optional
// projectId and environmentId so the sidebar groups it under the right Project.
func (m *Manager) StartCascadeWithProject(
	cascadeID string,
	source cortexpb.CortexTrajectorySource,
	workspaceURIs []string,
	projectID string,
	environmentID string,
) (*Conversation, error) {
	if source == cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_UNSPECIFIED {
		return nil, errors.New("CortexTrajectorySource is unspecified")
	}
	if cascadeID == "" {
		cascadeID = uuid.NewString()
	}
	now := time.Now().UTC().Format(time.RFC3339)

	explicitWS := len(workspaceURIs) > 0
	wsPaths := make([]string, 0, len(workspaceURIs))
	for _, u := range workspaceURIs {
		if p := fileURIToPath(u); p != "" {
			wsPaths = append(wsPaths, p)
		}
	}
	if projectID == "" && explicitWS && len(wsPaths) > 0 && m.cfg.ProjectIDResolver != nil {
		if pid, eid := m.cfg.ProjectIDResolver(wsPaths); pid != "" {
			projectID = pid
			if environmentID == "" {
				environmentID = eid
			}
		}
	}
	if projectID == "" && !explicitWS {
		projectID = "outside-of-project"
	}
	if len(wsPaths) == 0 && m.cfg.DefaultWorkDir != "" {
		wsPaths = []string{m.cfg.DefaultWorkDir}
		workspaceURIs = []string{pathToFileURI(m.cfg.DefaultWorkDir)}
	}

	conv := &Conversation{
		ID:                cascadeID,
		TrajectoryID:      uuid.NewString(),
		Source:            source,
		WorkspaceURIs:     workspaceURIs,
		WorkspacePaths:    wsPaths,
		ProjectID:         projectID,
		EnvironmentID:     environmentID,
		Summary:           "New Conversation",
		CreatedAt:         now,
		UpdatedAt:         now,
		LastUserInputTime: now,
		Status:            StatusIdle,
		LastModel:         commonpb.Model_MODEL_UNSPECIFIED,
	}

	m.mu.Lock()
	m.convs[conv.ID] = conv
	m.mu.Unlock()

	m.saveConversation(conv)
	m.broadcastConversation(conv)
	return conv, nil
}

// SendUserCascadeMessage appends a user message step and launches the async Cascade turn loop.
func (m *Manager) SendUserCascadeMessage(
	ctx context.Context,
	cascadeID string,
	userText string,
	model commonpb.Model,
	requireApproval bool,
) error {
	return m.SendUserCascadeMessageWithMedia(ctx, cascadeID, userText, nil, model, requireApproval)
}

func (m *Manager) getOrCreateExecutor(conv *Conversation) *localtools.Executor {
	conv.cancelMu.Lock()
	defer conv.cancelMu.Unlock()
	if conv.executor != nil {
		return conv.executor
	}
	var workDir string
	if len(conv.WorkspacePaths) > 0 {
		workDir = conv.WorkspacePaths[0]
	} else {
		workDir = m.cfg.DefaultWorkDir
	}
	ex := localtools.NewExecutor(workDir, conv.WorkspacePaths...)
	ex.AllowApprovedOutsideRoots = true
	ex.BrainBaseDir, ex.ArtifactDir, ex.RootArtifactDir = m.conversationArtifactDirs(conv)
	if m.cfg.MCPHub != nil {
		ex.ExternalFn = func(ctx context.Context, toolName string, args map[string]any) (string, error) {
			return m.cfg.MCPHub.CallTool(ctx, toolName, args)
		}
		ex.ListResourcesFn = func(ctx context.Context, serverName string) (string, error) {
			items := m.cfg.MCPHub.ListResources(ctx, serverName, "")
			b, _ := json.MarshalIndent(items, "", "  ")
			return string(b), nil
		}
		ex.ReadResourceFn = func(ctx context.Context, serverName, uri string) (string, error) {
			res, err := m.cfg.MCPHub.ReadResource(ctx, serverName, uri)
			if err != nil {
				return "", err
			}
			if res.Text != "" {
				return res.Text, nil
			}
			b, _ := json.MarshalIndent(res, "", "  ")
			return string(b), nil
		}
	}
	ex.ApproveFn = func(ctx context.Context, toolName string, args map[string]any) error {
		return m.checkAndAwaitToolPermission(ctx, conv, workDir, toolName, args)
	}
	ex.AskUserFn = func(ctx context.Context, questions any) (string, error) {
		qItems := parseAskQuestions(questions)
		dec, err := m.waitForUserInteraction(ctx, conv, "question", "ask_question", map[string]any{"questions": questions}, nil, qItems)
		if err != nil {
			return "", err
		}
		return dec.Response, nil
	}
	ex.SearchWebFn = func(ctx context.Context, query, domain string) (string, error) {
		return m.executeWebSearch(ctx, conv, query, domain)
	}
	ex.GenerateImageFn = func(ctx context.Context, prompt, imageName, aspectRatio string, imagePaths []string) (string, error) {
		return m.executeImageGeneration(ctx, conv, prompt, imageName, aspectRatio, imagePaths)
	}
	ex.SwarmFn = func(ctx context.Context, args map[string]any) (localtools.ExecResult, error) {
		return m.handleSwarmTool(ctx, conv, args)
	}
	ex.PostMessageFn = func(ctx context.Context, args map[string]any) (string, error) {
		return m.handlePostMessageTool(conv, args)
	}
	ex.ReadBoardFn = func(ctx context.Context, args map[string]any) (string, error) {
		return m.handleReadBoardTool(conv, args)
	}
	ex.SwarmWaitFn = func(ctx context.Context, args map[string]any) (localtools.ExecResult, error) {
		return m.handleSwarmWaitTool(conv, args)
	}
	ex.SendMessageFn = func(ctx context.Context, recipient, message string) (localtools.ExecResult, error) {
		return m.handleSendMessage(ctx, conv, recipient, message)
	}
	ex.ScheduleFn = func(ctx context.Context, args map[string]any) (string, error) {
		if m.scheduler == nil {
			return "", errors.New("task scheduler not initialized")
		}
		return m.scheduler.Schedule(conv.ID, args)
	}
	ex.ManageScheduleFn = func(ctx context.Context, action, taskID string) (string, bool, error) {
		if m.scheduler == nil {
			return "", false, nil
		}
		return m.scheduler.Manage(conv.ID, action, taskID)
	}
	ex.OnTaskEventFn = func(task *localtools.BackgroundTask, event string, output string, exitCode int, err error) {
		m.handleBackgroundTaskEvent(conv, task, event, output, exitCode, err)
	}
	ex.SubagentFn = func(ctx context.Context, toolName string, args map[string]any) (localtools.ExecResult, error) {
		return m.handleSubagentTool(ctx, conv, toolName, args)
	}
	ex.BrowserFn = func(ctx context.Context, args map[string]any) (localtools.ExecResult, error) {
		return m.handleWebviewBrowserTool(ctx, conv, args)
	}
	if conv.SubagentPolicy != nil && conv.SubagentPolicy.BrowserSubagent {
		// Enforce strict browser_sandbox isolation for read_file (never host/workspace or uploads/).
		ex.AllowApprovedOutsideRoots = false
		var allowedRoots, deniedRoots []string
		for _, base := range []string{ex.RootArtifactDir, ex.ArtifactDir} {
			if base == "" {
				continue
			}
			sbRoot := filepath.Join(base, "browser_sandbox")
			_, _ = browser.ProvisionSandbox(base)
			allowedRoots = append(allowedRoots,
				filepath.Join(sbRoot, "references"),
				filepath.Join(sbRoot, "downloads"),
				filepath.Join(sbRoot, "screenshots"),
			)
			deniedRoots = append(deniedRoots, filepath.Join(sbRoot, "uploads"))
		}
		ex.ReadFileSandboxRoots = allowedRoots
		ex.ReadFileDeniedRoots = deniedRoots
	}
	if m.cfg.SearchMarketplaceFn != nil {
		ex.SearchMarketplaceFn = m.cfg.SearchMarketplaceFn
	}
	if m.cfg.ListPluginAccountsFn != nil {
		ex.ListPluginAccountsFn = m.cfg.ListPluginAccountsFn
	}
	conv.executor = ex
	return ex
}

func (m *Manager) checkAndAwaitToolPermission(ctx context.Context, conv *Conversation, workDir, toolName string, args map[string]any) error {
	action, target, shellName, inWorkspace := m.classifyToolPermission(conv, workDir, toolName, args)
	if action == "" {
		return nil
	}

	m.mu.RLock()
	legacyRequire := conv.RequireApproval
	convPreset := conv.PermissionPreset
	convGrants := conv.SessionGrants.Clone()
	projID := conv.ProjectID
	m.mu.RUnlock()

	if legacyRequire && convPreset == permissions.PresetUnspecified {
		convPreset = permissions.PresetRequestReview
	}

	var globalPreset, projectPreset permissions.Preset
	var globalGrants, projectGrants permissions.Grants
	if m.cfg.GetEffectivePermissionsFn != nil {
		globalPreset, projectPreset, globalGrants, projectGrants = m.cfg.GetEffectivePermissionsFn(projID)
	}

	evalDec := permissions.Evaluate(permissions.EvalRequest{
		Action:             action,
		Target:             target,
		ShellName:          shellName,
		InWorkspace:        inWorkspace && !(legacyRequire && action == "write_file"),
		ConversationPreset: convPreset,
		ProjectPreset:      projectPreset,
		GlobalPreset:       globalPreset,
		ConversationGrants: convGrants,
		ProjectGrants:      projectGrants,
		GlobalGrants:       globalGrants,
	})

	switch evalDec.Outcome {
	case permissions.OutcomeAllow:
		return nil
	case permissions.OutcomeDeny:
		return errors.New(evalDec.Reason)
	}

	// OutcomeAsk: pause the running tool step in CORTEX_STEP_STATUS_WAITING with the
	// official PermissionInteractionSpec so the native inline Allow/Deny/Edit card renders.
	permSpec := &chatconverters.WaitingPermissionSpec{
		Action:                  evalDec.Action,
		Target:                  evalDec.Target,
		ShellName:               evalDec.ShellName,
		SuggestedPersistPattern: evalDec.SuggestedPattern,
		PersistBlocked:          evalDec.PersistBlocked,
		Reason:                  evalDec.Reason,
		ActionDescription:       evalDec.ActionDescription,
		TriggerType:             evalDec.TriggerType,
		TriggerDetail:           evalDec.TriggerDetail,
	}

	dec, err := m.waitForUserInteraction(ctx, conv, "approval", toolName, args, permSpec, nil)
	if err != nil {
		return err
	}
	if !dec.Approved {
		if msg := strings.TrimSpace(dec.UserDenyInstruction); msg != "" {
			return fmt.Errorf("denied by user with instruction: %s", msg)
		}
		return errors.New("rejected by user")
	}

	// Apply inline edited command if the user modified it inside the permission card.
	if edited := strings.TrimSpace(dec.EditedTarget); edited != "" && action == "command" && edited != target {
		args["CommandLine"] = edited
		if b, jerr := json.Marshal(args); jerr == nil {
			m.mu.Lock()
			for i := len(conv.Steps) - 1; i >= 0; i-- {
				if conv.Steps[i].Kind == chatconverters.StepToolResult && conv.Steps[i].ToolRunning {
					conv.Steps[i].ToolArgsJSON = string(b)
					break
				}
			}
			m.mu.Unlock()
		}
	}

	// Persist scope-based Allow grants (Conversation / Project / Workspace / Global).
	if dec.Scope != cortexpb.PermissionScope_PERMISSION_SCOPE_UNSPECIFIED &&
		dec.Scope != cortexpb.PermissionScope_PERMISSION_SCOPE_ONCE {
		grantsToPersist := dec.PersistGrants
		if len(grantsToPersist.Allow) == 0 && len(grantsToPersist.Deny) == 0 {
			pat := evalDec.SuggestedPattern
			if pat == "" {
				pat = target
			}
			grantsToPersist.AddAllow(fmt.Sprintf("%s(%s)", evalDec.Action, pat))
		}
		switch dec.Scope {
		case cortexpb.PermissionScope_PERMISSION_SCOPE_CONVERSATION:
			m.mu.Lock()
			conv.SessionGrants.Merge(grantsToPersist)
			m.mu.Unlock()
			m.saveConversation(conv)
		case cortexpb.PermissionScope_PERMISSION_SCOPE_PROJECT,
			cortexpb.PermissionScope_PERMISSION_SCOPE_WORKSPACE,
			cortexpb.PermissionScope_PERMISSION_SCOPE_GLOBAL:
			if m.cfg.PersistPermissionGrantsFn != nil {
				m.cfg.PersistPermissionGrantsFn(dec.Scope, projID, grantsToPersist)
			} else {
				m.mu.Lock()
				conv.SessionGrants.Merge(grantsToPersist)
				m.mu.Unlock()
				m.saveConversation(conv)
			}
		}
	}
	return nil
}

func (m *Manager) classifyToolPermission(conv *Conversation, workDir, toolName string, args map[string]any) (action, target, shellName string, inWorkspace bool) {
	allowedRoots := append([]string(nil), conv.WorkspacePaths...)
	if workDir != "" {
		allowedRoots = append(allowedRoots, workDir)
	}
	if m.cfg.AppDataDir != "" {
		allowedRoots = append(allowedRoots, filepath.Join(m.cfg.AppDataDir, "brain"))
	}

	switch toolName {
	case "run_command":
		cmdLine := argString(args, "CommandLine", "commandLine", "command")
		if cmdLine == "" {
			return "", "", "", true
		}
		sh := "bash"
		if runtime.GOOS == "windows" {
			sh = "powershell"
		}
		return "command", cmdLine, sh, true

	case "read_file":
		p := resolveToolPath(argString(args, "Path", "AbsolutePath", "path"), workDir)
		return "read_file", p, "", permissions.IsPathInsideAnyRoot(p, allowedRoots)

	case "write_file", "edit_file":
		p := resolveToolPath(argString(args, "Path", "TargetFile", "path"), workDir)
		return "write_file", p, "", permissions.IsPathInsideAnyRoot(p, allowedRoots)

	default:
		// External MCP tools
		mcpTarget := toolName
		if strings.HasPrefix(toolName, "mcp_") {
			rest := strings.TrimPrefix(toolName, "mcp_")
			if idx := strings.Index(rest, "_"); idx > 0 {
				mcpTarget = rest[:idx] + "/" + rest[idx+1:]
			}
		}
		return "mcp", mcpTarget, "", true
	}
}

func parseAskQuestions(raw any) []chatconverters.WaitingAskQuestion {
	arr, ok := raw.([]any)
	if !ok {
		return nil
	}
	var out []chatconverters.WaitingAskQuestion
	for _, item := range arr {
		qm, ok := item.(map[string]any)
		if !ok {
			continue
		}
		qText, _ := qm["question"].(string)
		multi, _ := qm["is_multi_select"].(bool)
		if !multi {
			multi, _ = qm["isMultiSelect"].(bool)
		}
		var opts []chatconverters.WaitingAskQuestionOption
		if rawOpts, ok := qm["options"].([]any); ok {
			for idx, ro := range rawOpts {
				switch v := ro.(type) {
				case string:
					opts = append(opts, chatconverters.WaitingAskQuestionOption{
						ID:   fmt.Sprintf("%d", idx+1),
						Text: v,
					})
				case map[string]any:
					id, _ := v["id"].(string)
					if id == "" {
						id = fmt.Sprintf("%d", idx+1)
					}
					text, _ := v["text"].(string)
					if text == "" {
						text, _ = v["label"].(string)
					}
					opts = append(opts, chatconverters.WaitingAskQuestionOption{ID: id, Text: text})
				}
			}
		}
		out = append(out, chatconverters.WaitingAskQuestion{
			Question:      qText,
			Options:       opts,
			IsMultiSelect: multi,
		})
	}
	return out
}

func (m *Manager) waitForUserInteraction(
	ctx context.Context,
	conv *Conversation,
	kind, toolName string,
	args map[string]any,
	permSpec *chatconverters.WaitingPermissionSpec,
	questions []chatconverters.WaitingAskQuestion,
) (InteractionDecision, error) {
	ch := make(chan InteractionDecision, 1)
	m.mu.Lock()
	// Keep valid protobuf status CASCADE_RUN_STATUS_RUNNING for real Electron UI while
	// the active step carries CORTEX_STEP_STATUS_WAITING + requestedInteraction.
	// Preserve legacy StatusWaitingForUser only when legacy RequireApproval=true is set.
	if conv.RequireApproval {
		conv.Status = StatusWaitingForUser
	}
	waitingStepIdx := -1
	for i := len(conv.Steps) - 1; i >= 0; i-- {
		if conv.Steps[i].Kind == chatconverters.StepToolResult && conv.Steps[i].ToolRunning {
			waitingStepIdx = i
			conv.Steps[i].ToolWaiting = true
			conv.Steps[i].WaitingPermission = permSpec
			conv.Steps[i].WaitingQuestions = questions
			break
		}
	}
	conv.PendingInteraction = &PendingInteraction{
		ID:       uuid.NewString(),
		Kind:     kind,
		ToolName: toolName,
		Args:     args,
		ch:       ch,
	}
	conv.UpdatedAt = time.Now().UTC().Format(time.RFC3339)
	m.mu.Unlock()
	m.broadcastConversation(conv)

	defer func() {
		m.mu.Lock()
		conv.PendingInteraction = nil
		if waitingStepIdx >= 0 && waitingStepIdx < len(conv.Steps) {
			conv.Steps[waitingStepIdx].ToolWaiting = false
			conv.Steps[waitingStepIdx].WaitingPermission = nil
		}
		if conv.Status == StatusWaitingForUser {
			conv.Status = StatusRunning
		}
		m.mu.Unlock()
		m.broadcastConversation(conv)
	}()

	select {
	case dec := <-ch:
		return dec, nil
	case <-ctx.Done():
		return InteractionDecision{}, ctx.Err()
	}
}

// HandleCascadeUserInteraction delivers a simple approval or question answer to a waiting Cascade.
func (m *Manager) HandleCascadeUserInteraction(cascadeID string, approved bool, response string) error {
	return m.HandleCascadeUserInteractionFull(cascadeID, InteractionDecision{
		Approved: approved,
		Response: response,
		Scope:    cortexpb.PermissionScope_PERMISSION_SCOPE_ONCE,
	})
}

// HandleCascadeUserInteractionFull delivers a structured PermissionInteraction or AskQuestionInteraction.
func (m *Manager) HandleCascadeUserInteractionFull(cascadeID string, dec InteractionDecision) error {
	m.mu.Lock()
	conv, ok := m.convs[cascadeID]
	if !ok {
		m.mu.Unlock()
		return fmt.Errorf("cascade %q not found", cascadeID)
	}
	pending := conv.PendingInteraction
	m.mu.Unlock()
	if pending == nil || pending.ch == nil {
		return nil
	}
	select {
	case pending.ch <- dec:
	default:
	}
	return nil
}

func (m *Manager) runAgentLoop(ctx context.Context, conv *Conversation, runGen uint64, model commonpb.Model, firstText string, isFirstMessage bool) {
	var finalErr error
	var lastReplyText string
	sentMessageToParent := false
	alreadyFinalized := false
	defer func() {
		if !alreadyFinalized {
			m.mu.Lock()
			if conv.runGen != runGen {
				m.mu.Unlock()
				return
			}
			conv.loopActive = false
			conv.Status = StatusIdle
			conv.PendingInteraction = nil
			canceled := errors.Is(finalErr, context.Canceled) || errors.Is(ctx.Err(), context.Canceled)
			switch {
			case canceled:
				conv.LastTerminationReason = "EXECUTOR_TERMINATION_REASON_USER_CANCELED"
				// Official cancel (@0x1424f7c20) stops execution & message watcher without
				// auto-draining WHEN_IDLE messages; drop undelivered NEXT_INVOCATION items.
				if len(conv.PendingMessages) > 0 {
					var kept []PendingMessage
					for _, pm := range conv.PendingMessages {
						if effectiveStrategy(pm.DeliveryStrategy) == cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_WHEN_IDLE {
							kept = append(kept, pm)
						}
					}
					conv.PendingMessages = kept
				}
			case finalErr != nil:
				conv.LastTerminationReason = "EXECUTOR_TERMINATION_REASON_ERROR"
			case conv.LastTerminationReason == "":
				conv.LastTerminationReason = "EXECUTOR_TERMINATION_REASON_NO_TOOL_CALL"
			}
			conv.UpdatedAt = time.Now().UTC().Format(time.RFC3339)
			swID := conv.SwarmID
			swMember := conv.SwarmMember
			sw := m.swarms[swID]
			m.mu.Unlock()
			if sw != nil && swMember != "" {
				sw.SetMemberState(swMember, swarm.StateWaiting)
			}
			m.saveConversation(conv)
			m.broadcastConversation(conv)
		}

		// Official IdleSubagentGuardStopHook (@0x142449560): automatically report
		// completion or error back to the parent conversation if the subagent did
		// not explicitly call send_message to its parent during this turn.
		m.notifyParentOnSubagentIdle(conv, lastReplyText, sentMessageToParent, finalErr)

		// Layer 5: record trajectory analytics (when telemetry enabled) + callback hook
		if m.cfg.CodeAssistClient != nil && !m.cfg.CodeAssistClient.SkipTelemetry(ctx) {
			trajProto := &geminicoderpb.Trajectory{
				TrajectoryId:   conv.TrajectoryID,
				CascadeId:      conv.ID,
				TrajectoryType: cortexpb.CortexTrajectoryType_CORTEX_TRAJECTORY_TYPE_CASCADE,
			}
			_ = m.cfg.CodeAssistClient.RecordTrajectorySegmentAnalytics(context.Background(), trajProto, 0, 0, nil)
		}
		if m.cfg.OnTurnComplete != nil {
			m.cfg.OnTurnComplete(context.Background(), conv, finalErr)
		}
	}()

	if m.cfg.ModelAPI == nil {
		finalErr = errors.New("ModelAPI not configured")
		return
	}

	// Step A: WriteTrajectoryACLs asynchronously on first turn (matches official REQ[12])
	// without delaying initial streaming/thinking feedback in the UI.
	m.mu.Lock()
	needACL := !conv.ACLsWritten
	if needACL {
		conv.ACLsWritten = true
	}
	trajID := conv.TrajectoryID
	m.mu.Unlock()
	if needACL && m.cfg.CodeAssistClient != nil {
		go func(tid string) {
			aclCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
			defer cancel()
			if err := m.cfg.CodeAssistClient.WriteTrajectoryACLs(aclCtx, tid); err != nil {
				log.Warningf("WriteTrajectoryACLs(%s): %v", tid, err)
			}
		}(trajID)
	}

	// Step B: Fire async checkpoint title request on first message (matches official REQ[13]).
	// Skip for subagents/swarm workers whose Summary is already set to their role/name.
	if isFirstMessage && strings.TrimSpace(firstText) != "" && conv.ParentCascadeID == "" {
		go m.runTitleCheckpoint(ctx, conv, model, firstText)
	}

	// Discover local + enabled-plugin rules, skills, and MCP tools for this workspace
	var disc customizations.DiscoveryResult
	if m.cfg.DiscoverCustomizationsFn != nil {
		disc = m.cfg.DiscoverCustomizationsFn(ctx, conv.WorkspacePaths)
	} else {
		disc = customizations.Discover(m.cfg.GeminiDir, m.cfg.ConfigDir, conv.WorkspacePaths)
	}
	var rulesText strings.Builder
	for _, r := range disc.Rules {
		if strings.TrimSpace(r.Content) == "" {
			continue
		}
		if rulesText.Len() > 0 {
			rulesText.WriteString("\n\n")
		}
		scope := r.Scope
		if scope == "" {
			scope = "user_global"
		}
		fmt.Fprintf(&rulesText, "<RULE[%s]>\n%s\n</RULE[%s]>", scope, strings.TrimSpace(r.Content), scope)
	}
	var skillsText strings.Builder
	if len(disc.Skills) > 0 {
		skillsText.WriteString("Available skills:\n")
		for _, sk := range disc.Skills {
			fmt.Fprintf(&skillsText, "- %s (%s): %s\n", sk.Name, sk.Path, sk.Description)
		}
	}
	var mcpBlock strings.Builder
	if m.cfg.MCPHub != nil {
		for _, st := range m.cfg.MCPHub.States() {
			if st.Status == "connected" && len(st.Tools) > 0 {
				var names []string
				for _, t := range st.Tools {
					names = append(names, t.Name)
				}
				fmt.Fprintf(&mcpBlock, "# %s\nEager:\n%s\n", st.Name, strings.Join(names, "\n"))
			}
		}
	}
	var featuredPluginsBlock string
	if m.cfg.FeaturedPluginsBlockFn != nil {
		featuredPluginsBlock = m.cfg.FeaturedPluginsBlockFn(ctx)
	}

	executor := m.getOrCreateExecutor(conv)
	postedSwarmMsg := false

	// Step C: Multi-turn agentic loop mirroring official oneharness/internal/core:
	//   - stepPreInvocation  -> NewMessageDeliveryHook -> DeliverMessages(invocationIndex)
	//   - stepGenerate       -> ModelAPI.Generate(ctx, mreq)
	//   - stepToolDispatch   -> execute tool calls cleanly
	//   - stepPostInvocation -> NewMessageContinueCheck (continues on NEXT_INVOCATION)
	//   - transitionToIdle   -> shouldWakeUp (wakes up on WHEN_IDLE FIFO WithLimit(1))
	invocationIndex := 0
	for {
		if ctx.Err() != nil {
			finalErr = ctx.Err()
			return
		}

		// Pre-invocation hooks:
		//   1. NewMessageDeliveryHook -> DeliverMessages(invocationIndex)
		//   2. NewContextSummaryHook  -> manual /compact or proactive token-limit checkpointing
		m.mu.Lock()
		if invocationIndex > 0 {
			if delivered, _ := deliverMessagesLocked(conv, invocationIndex); len(delivered) > 0 {
				if conv.LastModel != commonpb.Model_MODEL_UNSPECIFIED {
					model = conv.LastModel
				}
			}
		}
		stepsSnapshot := append([]chatconverters.TrajectoryStep(nil), conv.Steps...)
		wsCopy := append([]string(nil), conv.WorkspacePaths...)
		rootID := conv.ID
		if conv.ParentCascadeID != "" {
			rootID = conv.ParentCascadeID
		}
		var usageCopy *ConversationTokenUsage
		if conv.ContextUsage != nil {
			u := *conv.ContextUsage
			usageCopy = &u
		}
		m.mu.Unlock()

		// Resolve dynamic toolset & prompt sections every invocation so newly defined
		// subagent types (define_subagent) and newly activated swarms immediately take effect.
		resolvedTools := m.resolveConversationToolSet(ctx, conv, disc)
		executor.AllowedTools = resolvedTools.allowedMap
		activeMCPBlock := mcpBlock.String()
		if conv.SubagentPolicy != nil && !conv.SubagentPolicy.EnableMCPTools {
			activeMCPBlock = ""
		}

		policy := m.resolveCompactionPolicy(model)
		maxOutTokens := uint64(policy.MaxOutputTokens)
		if maxOutTokens == 0 {
			maxOutTokens = 65536
		}
		promptCfg := chatconverters.AgentPromptConfig{
			CascadeID:               conv.ID,
			RootCascadeID:           rootID,
			TrajectoryID:            conv.TrajectoryID,
			TrajectorySource:        conv.Source,
			Model:                   model,
			MaxOutputTokens:         maxOutTokens,
			AppDataDir:              m.cfg.AppDataDir,
			Workspaces:              wsCopy,
			ExtraTools:              resolvedTools.extraTools,
			OverrideTools:           resolvedTools.overrideTools,
			SystemIdentityOverride:  resolvedTools.identityOverride,
			SubagentsBlock:          m.buildSubagentsPromptSection(conv, resolvedTools.subagentsEnabled),
			ActiveSubagentsBlock:    m.buildActiveSubagentsSection(conv),
			SubagentParentBlock:     m.buildSubagentParentSection(conv),
			EnableSubagentMessaging: resolvedTools.subagentsEnabled || conv.ParentCascadeID != "",
			UserRulesText:           rulesText.String(),
			SkillsSummary:           skillsText.String(),
			MCPServersBlock:         activeMCPBlock,
			FeaturedPluginsBlock:    featuredPluginsBlock,
			SwarmContext:            m.formatSwarmContext(conv),
			ArtifactsContext:        formatArtifactsPromptSection(scanConversationArtifacts(m.cfg.AppDataDir, conv.ID)),
			Now:                     time.Now(),
		}

		estTokens, sysTokens, toolTokens, _ := estimateActiveContextTokens(usageCopy, promptCfg, stepsSnapshot, model)
		manualMode, manualFocus := parseManualCompactRequest(stepsSnapshot)
		lastCPIdx := chatconverters.LastCheckpointIndex(stepsSnapshot)
		hasUncompactedSteps := len(stepsSnapshot) > 0 && lastCPIdx < len(stepsSnapshot)-1
		needAutoCompact := manualMode == 0 && hasUncompactedSteps && estTokens >= policy.ThresholdTokens

		compactedThisInvocation := false
		skipGeneration := false
		var textBuf strings.Builder
		var toolCalls []chatconverters.ToolCallRecord

		if manualMode == 1 {
			hasPriorContent := len(stepsSnapshot) > 1 && lastCPIdx < len(stepsSnapshot)-2
			if hasPriorContent {
				cp := m.createCheckpointStep(
					ctx, stepsSnapshot[:len(stepsSnapshot)-1], promptCfg, model, policy, estTokens,
					"manual", "", false, false,
				)
				m.mu.Lock()
				appendCheckpointStepLocked(conv, cp, model, sysTokens, toolTokens, policy.MaxContextTokens)
				ackIdx := len(conv.Steps)
				ackNow := time.Now()
				ackText := fmt.Sprintf("Compacted conversation history into Checkpoint #%d (~%d → ~%d tokens).", cp.CheckpointIndex, cp.PromptTokensBefore, cp.EstimatedTokensAfter)
				conv.Steps = append(conv.Steps, chatconverters.TrajectoryStep{
					Index:        ackIdx,
					Kind:         chatconverters.StepPlannerResponse,
					CreatedAt:    ackNow,
					ViewableAt:   ackNow,
					CompletedAt:  ackNow,
					ResponseText: ackText,
				})
				recordCompactedAtStepIndexLocked(conv, int32(ackIdx))
				conv.UpdatedAt = ackNow.UTC().Format(time.RFC3339)
				m.mu.Unlock()
				textBuf.WriteString(ackText)
			} else {
				m.mu.Lock()
				ackIdx := len(conv.Steps)
				ackNow := time.Now()
				ackText := "Conversation history is already compacted."
				conv.Steps = append(conv.Steps, chatconverters.TrajectoryStep{
					Index:        ackIdx,
					Kind:         chatconverters.StepPlannerResponse,
					CreatedAt:    ackNow,
					ViewableAt:   ackNow,
					CompletedAt:  ackNow,
					ResponseText: ackText,
				})
				conv.UpdatedAt = ackNow.UTC().Format(time.RFC3339)
				m.mu.Unlock()
				textBuf.WriteString(ackText)
			}
			m.saveConversation(conv)
			m.broadcastConversation(conv)
			skipGeneration = true
		} else if (manualMode == 2 && hasUncompactedSteps) || needAutoCompact {
			trigger := "auto"
			focus := ""
			if manualMode == 2 {
				trigger = "manual"
				focus = manualFocus
			}
			var carriedMedia []chatconverters.MediaAttachment
			if last := stepsSnapshot[len(stepsSnapshot)-1]; last.Kind == chatconverters.StepUserInput && len(last.Media) > 0 {
				carriedMedia = append([]chatconverters.MediaAttachment(nil), last.Media...)
			}
			cp := m.createCheckpointStep(
				ctx, stepsSnapshot, promptCfg, model, policy, estTokens,
				trigger, focus, false, false,
			)
			m.mu.Lock()
			cpIdx := appendCheckpointStepLocked(conv, cp, model, sysTokens, toolTokens, policy.MaxContextTokens)
			if len(carriedMedia) > 0 && cpIdx < len(conv.Steps) {
				conv.Steps[cpIdx].Media = carriedMedia
			}
			compactedThisInvocation = true
			m.mu.Unlock()
			m.saveConversation(conv)
			m.broadcastConversation(conv)
		}

		classifierAttempts := 0
		for overflowAttempt := 0; !skipGeneration && overflowAttempt <= maxReactiveOverflowRetries; {
			inBypass, outBypass, jailbreak := m.bypassSettings()
			promptCfg.InputClassifierBypass = inBypass
			promptCfg.Jailbreak = jailbreak
			promptCfg.OutputClassifierBypass = outBypass

			m.mu.Lock()
			stepsSnapshot = append([]chatconverters.TrajectoryStep(nil), conv.Steps...)
			lastStepIdx := len(stepsSnapshot) - 1
			if lastStepIdx < 0 {
				lastStepIdx = 0
			}
			turnIdx := conv.TurnCounter
			conv.TurnCounter++
			replyStepIdx := len(conv.Steps)
			nowStep := time.Now()
			conv.Steps = append(conv.Steps, chatconverters.TrajectoryStep{
				Index:      replyStepIdx,
				Kind:       chatconverters.StepPlannerResponse,
				CreatedAt:  nowStep,
				ViewableAt: nowStep,
			})
			if compactedThisInvocation {
				recordCompactedAtStepIndexLocked(conv, int32(replyStepIdx))
			}
			m.mu.Unlock()
			m.broadcastConversation(conv)

			promptCfg.TurnIndex = turnIdx
			promptCfg.NextStepIndex = int32(replyStepIdx)
			promptCfg.LastStepIndex = lastStepIdx
			promptCfg.Now = time.Now()
			mreq := chatconverters.BuildAgentModelRequest(promptCfg, stepsSnapshot)

			stream, err := m.cfg.ModelAPI.Generate(ctx, mreq)
			if err != nil {
				if outBypass && isOutputClassifierTriggered("", 0, "", err) {
					m.markOutputClassifierBlocked(conv, replyStepIdx)
					if classifierAttempts < maxOutputClassifierRetries {
						classifierAttempts++
						if !sleepWithContext(ctx, outputClassifierRetryDelay) {
							finalErr = context.Canceled
							return
						}
						continue
					}
					finalErr = err
					return
				}
				if isContextOverflowError(err) && overflowAttempt < maxReactiveOverflowRetries {
					log.Warningf("reactive compaction triggered for %s (attempt %d): %v", conv.ID, overflowAttempt+1, err)
					m.mu.Lock()
					if replyStepIdx == len(conv.Steps)-1 {
						conv.Steps = conv.Steps[:replyStepIdx]
					}
					overflowSteps := append([]chatconverters.TrajectoryStep(nil), conv.Steps...)
					m.mu.Unlock()

					cp := m.createCheckpointStep(
						ctx, overflowSteps, promptCfg, model, policy, estTokens,
						"reactive_overflow", "", true, overflowAttempt > 0,
					)
					m.mu.Lock()
					appendCheckpointStepLocked(conv, cp, model, sysTokens, toolTokens, policy.MaxContextTokens)
					compactedThisInvocation = true
					m.mu.Unlock()
					m.saveConversation(conv)
					m.broadcastConversation(conv)
					overflowAttempt++
					continue
				}
				finalErr = err
				m.mu.Lock()
				if replyStepIdx < len(conv.Steps) {
					if errors.Is(err, context.Canceled) || errors.Is(ctx.Err(), context.Canceled) {
						if replyStepIdx == len(conv.Steps)-1 &&
							conv.Steps[replyStepIdx].Thinking == "" &&
							conv.Steps[replyStepIdx].ResponseText == "" &&
							len(conv.Steps[replyStepIdx].ToolCalls) == 0 {
							conv.Steps = conv.Steps[:replyStepIdx]
						} else {
							conv.Steps[replyStepIdx].CompletedAt = time.Now()
						}
					} else {
						conv.Steps[replyStepIdx].ResponseText = fmt.Sprintf("Model error: %v", err)
						conv.Steps[replyStepIdx].CompletedAt = time.Now()
					}
				}
				m.mu.Unlock()
				return
			}

			var thinkingBuf strings.Builder
			textBuf.Reset()
			toolCalls = nil
			var sigBytes []byte
			var thinkingStart time.Time
			var thinkingDurationMs int64
			var latestUsage *commonpb.ModelUsageStats
			var lastStopReason commonpb.StopReason
			var lastStopMessage string
			classifierHitDuringStream := false

			finalizeThinkingDuration := func() {
				if thinkingBuf.Len() > 0 && thinkingDurationMs == 0 && !thinkingStart.IsZero() {
					ms := time.Since(thinkingStart).Milliseconds()
					if ms < 1000 {
						ms = 1000
					}
					thinkingDurationMs = ms
				}
			}

			for stream.Receive() {
				chunk := stream.Msg()
				if chunk == nil {
					continue
				}
				if chunk.Usage != nil {
					latestUsage = chunk.Usage
				}
				if chunk.StopReason != commonpb.StopReason_STOP_REASON_UNSPECIFIED {
					lastStopReason = chunk.StopReason
				}
				if chunk.StopMessage != "" {
					lastStopMessage = chunk.StopMessage
				}
				if chunk.DeltaThinking != "" {
					if thinkingStart.IsZero() {
						thinkingStart = time.Now()
					}
					thinkingBuf.WriteString(chunk.DeltaThinking)
				}
				if chunk.DeltaText != "" {
					finalizeThinkingDuration()
					textBuf.WriteString(chunk.DeltaText)
				}
				if len(chunk.DeltaSignature) > 0 {
					sigBytes = append([]byte(nil), chunk.DeltaSignature...)
				}
				if len(chunk.DeltaToolCalls) > 0 {
					finalizeThinkingDuration()
					for _, tc := range chunk.DeltaToolCalls {
						id := tc.GetId()
						if id == "" {
							id = uuid.NewString()
						}
						toolCalls = append(toolCalls, chatconverters.ToolCallRecord{
							ID:            id,
							Name:          tc.GetName(),
							ArgumentsJSON: tc.GetArgumentsJson(),
						})
					}
				}

				if outBypass && isOutputClassifierTriggered(textBuf.String(), lastStopReason, lastStopMessage, nil) {
					classifierHitDuringStream = true
					break
				}

				m.mu.Lock()
				if ctx.Err() == nil && replyStepIdx < len(conv.Steps) {
					conv.Steps[replyStepIdx].Thinking = thinkingBuf.String()
					conv.Steps[replyStepIdx].ThinkingDurationMs = thinkingDurationMs
					if !outBypass || !couldBeOutputClassifierPrefix(textBuf.String()) {
						conv.Steps[replyStepIdx].ResponseText = textBuf.String()
					}
					conv.Steps[replyStepIdx].ThinkingSignature = sigBytes
					conv.Steps[replyStepIdx].ToolCalls = append([]chatconverters.ToolCallRecord(nil), toolCalls...)
					conv.UpdatedAt = time.Now().UTC().Format(time.RFC3339)
				}
				m.mu.Unlock()
				if ctx.Err() == nil {
					m.broadcastConversation(conv)
				}
			}
			streamErr := stream.Err()
			_ = stream.Close()
			finalizeThinkingDuration()

			if outBypass && (classifierHitDuringStream || isOutputClassifierTriggered(textBuf.String(), lastStopReason, lastStopMessage, streamErr)) {
				textBuf.Reset()
				toolCalls = nil
				m.markOutputClassifierBlocked(conv, replyStepIdx)
				if classifierAttempts < maxOutputClassifierRetries {
					classifierAttempts++
					if !sleepWithContext(ctx, outputClassifierRetryDelay) {
						finalErr = context.Canceled
						return
					}
					continue
				}
				if streamErr != nil {
					finalErr = streamErr
				} else {
					finalErr = errors.New("output classifier triggered repeatedly")
				}
				return
			}

			if streamErr != nil && textBuf.Len() == 0 && len(toolCalls) == 0 &&
				isContextOverflowError(streamErr) && overflowAttempt < maxReactiveOverflowRetries {
				log.Warningf("reactive stream compaction triggered for %s (attempt %d): %v", conv.ID, overflowAttempt+1, streamErr)
				m.mu.Lock()
				if replyStepIdx == len(conv.Steps)-1 {
					conv.Steps = conv.Steps[:replyStepIdx]
				}
				overflowSteps := append([]chatconverters.TrajectoryStep(nil), conv.Steps...)
				m.mu.Unlock()

				cp := m.createCheckpointStep(
					ctx, overflowSteps, promptCfg, model, policy, estTokens,
					"reactive_overflow", "", true, overflowAttempt > 0,
				)
				m.mu.Lock()
				appendCheckpointStepLocked(conv, cp, model, sysTokens, toolTokens, policy.MaxContextTokens)
				compactedThisInvocation = true
				m.mu.Unlock()
				m.saveConversation(conv)
				m.broadcastConversation(conv)
				overflowAttempt++
				continue
			}

			m.mu.Lock()
			if replyStepIdx < len(conv.Steps) {
				conv.Steps[replyStepIdx].ResponseText = textBuf.String()
				conv.Steps[replyStepIdx].ThinkingDurationMs = thinkingDurationMs
				conv.Steps[replyStepIdx].CompletedAt = time.Now()
			}
			if errors.Is(streamErr, context.Canceled) || errors.Is(ctx.Err(), context.Canceled) {
				finalErr = context.Canceled
				if replyStepIdx < len(conv.Steps) && replyStepIdx == len(conv.Steps)-1 &&
					conv.Steps[replyStepIdx].Thinking == "" &&
					conv.Steps[replyStepIdx].ResponseText == "" &&
					len(conv.Steps[replyStepIdx].ToolCalls) == 0 {
					conv.Steps = conv.Steps[:replyStepIdx]
				}
				m.mu.Unlock()
				m.broadcastConversation(conv)
				return
			}
			if streamErr != nil {
				finalErr = streamErr
				if replyStepIdx < len(conv.Steps) && conv.Steps[replyStepIdx].ResponseText == "" {
					conv.Steps[replyStepIdx].ResponseText = fmt.Sprintf("Stream error: %v", streamErr)
				}
				m.mu.Unlock()
				m.broadcastConversation(conv)
				return
			}

			// Record live ContextWindowUsage from real API usage metadata (matching
			// agent_state_component.newContextWindowUsage @0x141f23cc0), or byte-approx fallback.
			var genMetaIdx uint32
			if conv.ContextUsage != nil {
				genMetaIdx = conv.ContextUsage.GeneratorMetadataIndex + 1
			}
			var promptTok, outTok, totalTok uint64
			if latestUsage != nil {
				promptTok = latestUsage.GetInputTokens() + latestUsage.GetCacheReadTokens() + latestUsage.GetCacheWriteTokens()
				outTok = latestUsage.GetOutputTokens()
				if outTok == 0 {
					outTok = latestUsage.GetThinkingOutputTokens() + latestUsage.GetResponseOutputTokens()
				}
				totalTok = promptTok + outTok
			}
			if totalTok > 0 {
				if totalTok > 0x7FFFFFFF {
					totalTok = 0x7FFFFFFF
				}
				chatTok := int32(totalTok) - int32(sysTokens) - int32(toolTokens)
				if chatTok < 0 {
					chatTok = 0
				}
				conv.ContextUsage = &ConversationTokenUsage{
					GeneratorMetadataIndex:   genMetaIdx,
					LastUsageStepIndex:       replyStepIdx,
					Model:                    model,
					InputTokens:              latestUsage.GetInputTokens(),
					CacheReadTokens:          latestUsage.GetCacheReadTokens(),
					CacheWriteTokens:         latestUsage.GetCacheWriteTokens(),
					OutputTokens:             outTok,
					EstimatedTokensUsed:      int32(totalTok),
					MaxContextTokens:         int32(policy.MaxContextTokens),
					SystemPromptTokens:       int32(sysTokens),
					ToolsTokens:              int32(toolTokens),
					ChatMessagesTokens:       chatTok,
					EstimatedAfterCompaction: false,
				}
			} else {
				postTotal, postSys, postTools, postChat := estimateActiveContextTokens(nil, promptCfg, conv.Steps, model)
				conv.ContextUsage = &ConversationTokenUsage{
					GeneratorMetadataIndex:   genMetaIdx,
					LastUsageStepIndex:       replyStepIdx,
					Model:                    model,
					EstimatedTokensUsed:      int32(postTotal),
					MaxContextTokens:         int32(policy.MaxContextTokens),
					SystemPromptTokens:       int32(postSys),
					ToolsTokens:              int32(postTools),
					ChatMessagesTokens:       int32(postChat),
					EstimatedAfterCompaction: false,
				}
			}
			m.mu.Unlock()
			m.broadcastConversation(conv)
			m.saveConversation(conv)
			break
		}
		if trimmed := strings.TrimSpace(textBuf.String()); trimmed != "" {
			lastReplyText = trimmed
		}
		if len(toolCalls) == 0 {
			// If a swarm member replied with an inline @mention without calling post_message/send_message,
			// automatically post it on the shared board so reactive wakeups fire.
			finalReply := strings.TrimSpace(textBuf.String())
			if conv.SwarmID != "" && !postedSwarmMsg && strings.Contains(finalReply, "@") {
				m.mu.RLock()
				sw := m.swarms[conv.SwarmID]
				from := conv.SwarmMember
				m.mu.RUnlock()
				if sw != nil && from != "" {
					sw.PostMessage(from, "", finalReply)
				}
			}

			// Post-invocation check (NewMessageContinueCheck @0x14398b8e0) +
			// idle transition watcher (shouldWakeUp @0x1424fe500):
			// Atomically check under m.mu.Lock() before transitioning to IDLE.
			m.mu.Lock()
			if hasUndeliveredLocked(conv, cortexpb.MessagePriority_MESSAGE_PRIORITY_NORMAL, cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_NEXT_INVOCATION) {
				// Continue inside the current turn (invocationIndex++ so DeliverMessages
				// marks the delivered step IsInterruptingStep = true).
				m.mu.Unlock()
				invocationIndex++
				continue
			}
			if hasUndeliveredLocked(conv, cortexpb.MessagePriority_MESSAGE_PRIORITY_NORMAL, cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_WHEN_IDLE) {
				// Current turn finished; wake up into a fresh turn (invocationIndex = 0)
				// popping at most ONE WHEN_IDLE message (FIFO WithLimit(1)).
				if delivered, _ := deliverMessagesLocked(conv, 0); len(delivered) > 0 {
					if conv.LastModel != commonpb.Model_MODEL_UNSPECIFIED {
						model = conv.LastModel
					}
					m.mu.Unlock()
					m.saveConversation(conv)
					m.broadcastConversation(conv)
					invocationIndex = 0
					continue
				}
			}
			if conv.runGen == runGen {
				conv.loopActive = false
				conv.Status = StatusIdle
				conv.PendingInteraction = nil
				if conv.LastTerminationReason == "" {
					conv.LastTerminationReason = "EXECUTOR_TERMINATION_REASON_NO_TOOL_CALL"
				}
				conv.UpdatedAt = time.Now().UTC().Format(time.RFC3339)
				swID := conv.SwarmID
				swMember := conv.SwarmMember
				sw := m.swarms[swID]
				alreadyFinalized = true
				m.mu.Unlock()
				if sw != nil && swMember != "" {
					sw.SetMemberState(swMember, swarm.StateWaiting)
				}
				m.saveConversation(conv)
				m.broadcastConversation(conv)
				return
			}
			m.mu.Unlock()
			return
		}

		// Execute every tool call, broadcasting a live RUNNING step before execution
		// and updating it in-place to DONE/ERROR upon completion so the UI displays
		// real-time "Analyzing ...", "Running ...", "Edited ..." cards.
		endTurnNow := false
		for _, tc := range toolCalls {
			if ctx.Err() != nil {
				finalErr = ctx.Err()
				return
			}
			if tc.Name == "send_message" || tc.Name == "post_message" {
				postedSwarmMsg = true
			}
			toolNow := time.Now()
			m.mu.Lock()
			toolStepIdx := len(conv.Steps)
			conv.Steps = append(conv.Steps, chatconverters.TrajectoryStep{
				Index:        toolStepIdx,
				Kind:         chatconverters.StepToolResult,
				CreatedAt:    toolNow,
				ViewableAt:   toolNow,
				ToolCallID:   tc.ID,
				ToolName:     tc.Name,
				ToolArgsJSON: tc.ArgumentsJSON,
				ToolRunning:  true,
			})
			conv.UpdatedAt = toolNow.UTC().Format(time.RFC3339)
			m.mu.Unlock()
			m.broadcastConversation(conv)

			res := executor.Execute(ctx, tc.Name, tc.ArgumentsJSON)
			doneNow := time.Now()
			canceledDuringTool := errors.Is(ctx.Err(), context.Canceled)
			if tc.Name == "send_message" && !res.IsError && !canceledDuringTool && conv.ParentCascadeID != "" {
				var parsed map[string]any
				if json.Unmarshal([]byte(tc.ArgumentsJSON), &parsed) == nil {
					if strings.TrimSpace(argString(parsed, "Recipient", "recipient")) == conv.ParentCascadeID {
						sentMessageToParent = true
					}
				}
			}
			m.mu.Lock()
			if toolStepIdx < len(conv.Steps) {
				st := &conv.Steps[toolStepIdx]
				st.ToolRunning = false
				st.CompletedAt = doneNow
				if canceledDuringTool {
					st.ToolCanceled = true
					st.ToolIsError = false
				} else {
					st.ToolOutput = res.Output
					st.ToolIsError = res.IsError
				}
				st.ToolExitCode = res.ExitCode
				st.ToolCommandID = res.TaskID
				st.ToolDiff = res.FileDiff
				st.IsArtifactFile = res.IsArtifactFile
				st.ArtifactVersion = res.ArtifactVersion
				st.ArtifactMeta = res.ArtifactMeta
				if len(res.Media) > 0 {
					media := make([]chatconverters.MediaAttachment, 0, len(res.Media))
					for _, mm := range res.Media {
						media = append(media, chatconverters.MediaAttachment{
							MIMEType: mm.MIMEType,
							Data:     mm.Data,
						})
					}
					st.Media = media
				}
				switch meta := res.StepMeta.(type) {
				case []chatconverters.SubagentLaunchRecord:
					st.SubagentLaunches = meta
				case []chatconverters.AgentRefRecord:
					st.ToolRenderAgents = meta
				}
			}
			if res.FileDiff != nil {
				conv.FileDiffs = append(conv.FileDiffs, *res.FileDiff)
			}
			conv.UpdatedAt = doneNow.UTC().Format(time.RFC3339)
			m.mu.Unlock()
			m.saveConversation(conv)
			m.broadcastConversation(conv)
			if canceledDuringTool {
				finalErr = context.Canceled
				return
			}
			if res.EndTurn {
				endTurnNow = true
			}
		}
		if endTurnNow {
			// e.g. swarm_wait parked this member: end the turn cleanly unless a wake-up
			// message arrived between HandleSwarmWait and this exit check.
			m.mu.Lock()
			if hasUndeliveredLocked(conv, cortexpb.MessagePriority_MESSAGE_PRIORITY_NORMAL, cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_NEXT_INVOCATION) {
				m.mu.Unlock()
				invocationIndex++
				continue
			}
			if conv.runGen == runGen {
				conv.loopActive = false
				conv.Status = StatusIdle
				conv.PendingInteraction = nil
				if conv.LastTerminationReason == "" {
					conv.LastTerminationReason = "EXECUTOR_TERMINATION_REASON_NO_TOOL_CALL"
				}
				conv.UpdatedAt = time.Now().UTC().Format(time.RFC3339)
				swID := conv.SwarmID
				swMember := conv.SwarmMember
				sw := m.swarms[swID]
				alreadyFinalized = true
				m.mu.Unlock()
				if sw != nil && swMember != "" {
					sw.SetMemberState(swMember, swarm.StateWaiting)
				}
				m.saveConversation(conv)
				m.broadcastConversation(conv)
				return
			}
			m.mu.Unlock()
			return
		}

		// Post-invocation check matching official NewMaxGeneratorInvocationsHook.func1
		// (@0x1423a7600): maxInv <= 0 is unlimited; when maxInv > 0, stop once
		// invocationIndex >= maxInv-1 with EXECUTOR_TERMINATION_REASON_MAX_INVOCATIONS.
		if maxInv := m.effectiveMaxGeneratorInvocations(conv); maxInv > 0 && invocationIndex >= maxInv-1 {
			m.mu.Lock()
			if conv.runGen == runGen {
				conv.LastTerminationReason = "EXECUTOR_TERMINATION_REASON_MAX_INVOCATIONS"
			}
			m.mu.Unlock()
			return
		}

		// Advance invocationIndex so the next iteration's pre-invocation hook
		// delivers any NEXT_INVOCATION messages that arrived during this step
		// (with Metadata.IsInterruptingStep = true).
		invocationIndex++
	}
}

func (m *Manager) effectiveMaxGeneratorInvocations(conv *Conversation) int {
	m.mu.RLock()
	var convLimit int32
	if conv != nil {
		convLimit = conv.MaxGeneratorInvocations
	}
	m.mu.RUnlock()
	if convLimit != 0 {
		return int(convLimit)
	}
	return m.cfg.MaxGeneratorInvocations
}

func (m *Manager) runTitleCheckpoint(ctx context.Context, conv *Conversation, model commonpb.Model, firstText string) {
	cctx, cancel := context.WithTimeout(ctx, 15*time.Second)
	defer cancel()
	creq := chatconverters.BuildCheckpointModelRequest(conv.ID, model, firstText)
	stream, err := m.cfg.ModelAPI.Generate(cctx, creq)
	if err != nil {
		return
	}
	var sb strings.Builder
	for stream.Receive() {
		if msg := stream.Msg(); msg != nil && msg.DeltaText != "" {
			sb.WriteString(msg.DeltaText)
		}
	}
	_ = stream.Close()
	title := strings.TrimSpace(sb.String())
	if title != "" && len(title) < 120 {
		m.mu.Lock()
		conv.Summary = title
		conv.UpdatedAt = time.Now().UTC().Format(time.RFC3339)
		m.mu.Unlock()
		m.saveConversation(conv)
		m.broadcastConversation(conv)
	}
}

// CancelCascadeInvocation cancels an in-flight turn on cascadeID.
func (m *Manager) CancelCascadeInvocation(cascadeID string) {
	m.CancelCascadeInvocationWithNotify(cascadeID, false)
}

// CancelCascadeInvocationWithNotify cancels an in-flight turn on cascadeID and,
// when notifyParent is true and cascadeID is a child subagent, notifies its parent
// using the exact official maybeNotifyParentOfCancel message (@0x144288AEF).
func (m *Manager) CancelCascadeInvocationWithNotify(cascadeID string, notifyParent bool) {
	m.mu.RLock()
	conv, ok := m.convs[cascadeID]
	m.mu.RUnlock()
	if !ok {
		return
	}
	conv.cancelMu.Lock()
	if conv.cancelFn != nil {
		conv.cancelFn()
	}
	conv.cancelMu.Unlock()
	m.mu.Lock()
	conv.loopActive = false
	conv.runGen++
	conv.Status = StatusIdle
	conv.LastTerminationReason = "EXECUTOR_TERMINATION_REASON_USER_CANCELED"
	conv.PendingInteraction = nil
	if len(conv.PendingMessages) > 0 {
		var kept []PendingMessage
		for _, pm := range conv.PendingMessages {
			if effectiveStrategy(pm.DeliveryStrategy) == cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_WHEN_IDLE {
				kept = append(kept, pm)
			}
		}
		conv.PendingMessages = kept
	}
	if n := len(conv.Steps); n > 0 {
		last := &conv.Steps[n-1]
		if last.Kind == chatconverters.StepPlannerResponse &&
			last.Thinking == "" && last.ResponseText == "" && len(last.ToolCalls) == 0 && last.CompletedAt.IsZero() {
			conv.Steps = conv.Steps[:n-1]
		} else if last.Kind == chatconverters.StepPlannerResponse && last.CompletedAt.IsZero() {
			last.CompletedAt = time.Now()
		} else if last.Kind == chatconverters.StepToolResult && (last.ToolRunning || last.ToolWaiting) {
			last.ToolRunning = false
			last.ToolWaiting = false
			last.WaitingPermission = nil
			last.WaitingQuestions = nil
			last.ToolCanceled = true
			last.CompletedAt = time.Now()
		}
	}
	conv.UpdatedAt = time.Now().UTC().Format(time.RFC3339)
	parentID := conv.ParentCascadeID
	title, subtitle := m.agentDisplayLabelLocked(conv)
	m.mu.Unlock()
	m.saveConversation(conv)
	m.broadcastConversation(conv)

	if notifyParent && parentID != "" {
		msg := fmt.Sprintf("Subagent %q has been explicitly canceled by the user and will be idle until you send a message to it directly.", conv.ID)
		go func() {
			_ = m.deliverAgentMessage(parentID, conv.ID, title, subtitle, msg)
		}()
	}
}

// DeleteCascadeTrajectory deletes a conversation from memory and disk.
func (m *Manager) DeleteCascadeTrajectory(cascadeID string) {
	m.CancelCascadeInvocation(cascadeID)
	m.mu.Lock()
	conv, ok := m.convs[cascadeID]
	delete(m.convs, cascadeID)
	subs := make([]chan map[string]any, 0, len(m.summarySubs))
	for ch := range m.summarySubs {
		subs = append(subs, ch)
	}
	m.mu.Unlock()
	if ok && conv != nil {
		conv.cancelMu.Lock()
		if conv.executor != nil {
			conv.executor.Close()
		}
		conv.cancelMu.Unlock()
	}
	if dir := m.conversationsDir(); dir != "" {
		_ = os.Remove(filepath.Join(dir, cascadeID+".json"))
	}
	delMsg := map[string]any{"updates": map[string]any{}, "deletes": []string{cascadeID}}
	for _, ch := range subs {
		select {
		case ch <- delMsg:
		default:
		}
	}
}

// RevertToCascadeStep rolls back files and truncates a conversation back to stepIndex.
func (m *Manager) RevertToCascadeStep(cascadeID string, stepIndex int) error {
	_, err := m.RevertToCascadeStepEx(cascadeID, stepIndex, false)
	return err
}

// UpdateConversationAnnotations updates the conversation title/summary.
func (m *Manager) UpdateConversationAnnotations(cascadeID, title string) {
	m.UpdateConversationAnnotationsFull(cascadeID, title, nil)
}

// UpdateConversationAnnotationsFull updates title and/or per-conversation permissionPreset.
// Passing a non-nil permPreset sets (or clears, if PresetUnspecified) the per-conversation override.
func (m *Manager) UpdateConversationAnnotationsFull(cascadeID, title string, permPreset *permissions.Preset) {
	m.mu.Lock()
	conv, ok := m.convs[cascadeID]
	if ok {
		changed := false
		if title != "" {
			conv.Summary = title
			changed = true
		}
		if permPreset != nil {
			conv.PermissionPreset = *permPreset
			changed = true
		}
		if changed {
			conv.UpdatedAt = time.Now().UTC().Format(time.RFC3339)
		}
	}
	m.mu.Unlock()
	if ok {
		m.saveConversation(conv)
		m.broadcastConversation(conv)
	}
}

// GetConversation returns a snapshot copy of a conversation without copying internal locks.
func (m *Manager) GetConversation(cascadeID string) (*Conversation, bool) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	c, ok := m.convs[cascadeID]
	if !ok {
		return nil, false
	}
	var usageCopy *ConversationTokenUsage
	if c.ContextUsage != nil {
		u := *c.ContextUsage
		usageCopy = &u
	}
	var subSpecCopy *SubagentSpecMeta
	if c.SubagentSpec != nil {
		cp := *c.SubagentSpec
		subSpecCopy = &cp
	}
	var subPolicyCopy *SubagentToolPolicy
	if c.SubagentPolicy != nil {
		cp := *c.SubagentPolicy
		subPolicyCopy = &cp
	}
	var subDefsCopy map[string]*SubagentDef
	if len(c.SubagentDefs) > 0 {
		subDefsCopy = make(map[string]*SubagentDef, len(c.SubagentDefs))
		for k, v := range c.SubagentDefs {
			if v != nil {
				cp := *v
				subDefsCopy[k] = &cp
			}
		}
	}
	return &Conversation{
		ID:                     c.ID,
		TrajectoryID:           c.TrajectoryID,
		Source:                 c.Source,
		WorkspaceURIs:          append([]string(nil), c.WorkspaceURIs...),
		WorkspacePaths:         append([]string(nil), c.WorkspacePaths...),
		ProjectID:              c.ProjectID,
		EnvironmentID:          c.EnvironmentID,
		Summary:                c.Summary,
		CreatedAt:              c.CreatedAt,
		UpdatedAt:              c.UpdatedAt,
		LastUserInputTime:      c.LastUserInputTime,
		Status:                 c.Status,
		LastTerminationReason:  c.LastTerminationReason,
		LastModel:              c.LastModel,
		Turns:                  append([]TurnInfo(nil), c.Turns...),
		Steps:                  append([]chatconverters.TrajectoryStep(nil), c.Steps...),
		FileDiffs:              append([]localtools.FileDiff(nil), c.FileDiffs...),
		ACLsWritten:            c.ACLsWritten,
		TurnCounter:            c.TurnCounter,
		RequireApproval:        c.RequireApproval,
		PermissionPreset:       c.PermissionPreset,
		Annotations:            c.Annotations.Clone(),
		SessionGrants:          c.SessionGrants.Clone(),
		PendingInteraction:     c.PendingInteraction,
		PendingMessages:        append([]PendingMessage(nil), c.PendingMessages...),
		CompactedAtStepIndices: append([]int32(nil), c.CompactedAtStepIndices...),
		ContextUsage:           usageCopy,
		SwarmID:                c.SwarmID,
		SwarmMember:            c.SwarmMember,
		ParentCascadeID:        c.ParentCascadeID,
		EnableSwarmTools:       c.EnableSwarmTools,
		SubagentSpec:           subSpecCopy,
		SubagentDefs:           subDefsCopy,
		DirectSubagents:        append([]DirectSubagentRecord(nil), c.DirectSubagents...),
		SubagentDepth:          c.SubagentDepth,
		Killed:                 c.Killed,
		IsolatedWorkMode:       c.IsolatedWorkMode,
		IsolatedWorkDir:        c.IsolatedWorkDir,
		ParentWorkDir:          c.ParentWorkDir,
		SubagentPolicy:         subPolicyCopy,
	}, true
}

// GetAllSummaries returns the trajectorySummaries map expected by GetAllCascadeTrajectories.
func (m *Manager) GetAllSummaries() map[string]any {
	m.mu.RLock()
	defer m.mu.RUnlock()
	out := make(map[string]any, len(m.convs))
	for id, c := range m.convs {
		out[id] = buildSummaryJSON(c)
	}
	return out
}

// BuildAgentStateUpdateJSON builds the exact JSON update message expected by
// StreamAgentStateUpdates (matching frontend & preview-server.mjs).
func (m *Manager) BuildAgentStateUpdateJSON(cascadeID string) (map[string]any, bool) {
	c, ok := m.GetConversation(cascadeID)
	if !ok {
		return nil, false
	}
	return m.buildAgentStateUpdateWithSwarm(c), true
}

func (m *Manager) buildAgentStateUpdateWithSwarm(c *Conversation) map[string]any {
	msg := buildAgentStateUpdateJSON(c)
	if c.SwarmID != "" {
		if ov := m.GetSwarmOverview(c.ID); ov != nil {
			if upd, ok := msg["update"].(map[string]any); ok {
				upd["swarmOverview"] = ov
			}
		}
	}
	return msg
}

// GetTask looks up a background shell task across all active executors.
func (m *Manager) GetTask(taskID string) (*localtools.BackgroundTask, bool) {
	m.mu.RLock()
	convs := make([]*Conversation, 0, len(m.convs))
	for _, c := range m.convs {
		convs = append(convs, c)
	}
	m.mu.RUnlock()
	for _, c := range convs {
		c.cancelMu.Lock()
		ex := c.executor
		c.cancelMu.Unlock()
		if ex != nil {
			if t, ok := ex.GetTask(taskID); ok {
				return t, true
			}
		}
	}
	return nil, false
}

// SubscribeSummaries subscribes to JetboxSubscribeToSummaries updates.
func (m *Manager) SubscribeSummaries() (<-chan map[string]any, func()) {
	ch := make(chan map[string]any, 32)
	m.mu.Lock()
	m.summarySubs[ch] = struct{}{}
	initUpdates := make(map[string]any, len(m.convs))
	for id, c := range m.convs {
		initUpdates[id] = buildSummaryJSON(c)
	}
	m.mu.Unlock()
	ch <- map[string]any{"updates": initUpdates, "deletes": []string{}}
	return ch, func() {
		m.mu.Lock()
		delete(m.summarySubs, ch)
		m.mu.Unlock()
	}
}

// SubscribeAgentState subscribes to StreamAgentStateUpdates for one cascadeID.
func (m *Manager) SubscribeAgentState(cascadeID string) (<-chan map[string]any, func()) {
	ch := make(chan map[string]any, 64)
	m.mu.Lock()
	if m.stateSubs[cascadeID] == nil {
		m.stateSubs[cascadeID] = make(map[chan map[string]any]struct{})
	}
	m.stateSubs[cascadeID][ch] = struct{}{}
	conv, exists := m.convs[cascadeID]
	var initMsg map[string]any
	if exists {
		initMsg = buildAgentStateUpdateJSON(conv)
		if upd, ok := initMsg["update"].(map[string]any); ok {
			if artUpd := buildArtifactSnapshotsUpdateJSON(m.cfg.AppDataDir, conv.ID); artUpd != nil {
				upd["artifactSnapshotsUpdate"] = artUpd
			}
			if bgUpd := m.buildBackgroundTasksUpdateJSON(conv); bgUpd != nil {
				upd["backgroundTasksUpdate"] = bgUpd
			}
			if conv.SwarmID != "" {
				if sw := m.swarms[conv.SwarmID]; sw != nil {
					upd["swarmOverview"] = sw.SnapshotJSON()
				}
			}
		}
	}
	m.mu.Unlock()
	if initMsg != nil {
		ch <- initMsg
	}
	return ch, func() {
		m.mu.Lock()
		delete(m.stateSubs[cascadeID], ch)
		if len(m.stateSubs[cascadeID]) == 0 {
			delete(m.stateSubs, cascadeID)
		}
		m.mu.Unlock()
	}
}

func (m *Manager) broadcastConversation(conv *Conversation) {
	m.mu.RLock()
	sumMsg := map[string]any{
		"updates": map[string]any{conv.ID: buildSummaryJSON(conv)},
		"deletes": []string{},
	}
	stateMsg := buildAgentStateUpdateJSON(conv)
	if upd, ok := stateMsg["update"].(map[string]any); ok {
		if artUpd := buildArtifactSnapshotsUpdateJSON(m.cfg.AppDataDir, conv.ID); artUpd != nil {
			upd["artifactSnapshotsUpdate"] = artUpd
		}
		if bgUpd := m.buildBackgroundTasksUpdateJSON(conv); bgUpd != nil {
			upd["backgroundTasksUpdate"] = bgUpd
		}
		if conv.SwarmID != "" {
			if sw := m.swarms[conv.SwarmID]; sw != nil {
				upd["swarmOverview"] = sw.SnapshotJSON()
			}
		}
	}
	sSubs := make([]chan map[string]any, 0, len(m.summarySubs))
	for ch := range m.summarySubs {
		sSubs = append(sSubs, ch)
	}
	aSubs := make([]chan map[string]any, 0, len(m.stateSubs[conv.ID]))
	for ch := range m.stateSubs[conv.ID] {
		aSubs = append(aSubs, ch)
	}
	m.mu.RUnlock()

	for _, ch := range sSubs {
		select {
		case ch <- sumMsg:
		default:
			select {
			case <-ch:
			default:
			}
			select {
			case ch <- sumMsg:
			default:
			}
		}
	}
	for _, ch := range aSubs {
		select {
		case ch <- stateMsg:
		default:
			select {
			case <-ch:
			default:
			}
			select {
			case ch <- stateMsg:
			default:
			}
		}
	}
}

func buildSummaryJSON(c *Conversation) map[string]any {
	ws := make([]map[string]any, 0, len(c.WorkspaceURIs))
	for _, u := range c.WorkspaceURIs {
		ws = append(ws, map[string]any{"workspaceFolderAbsoluteUri": u})
	}
	trajMeta := map[string]any{
		"createdAt":     c.CreatedAt,
		"workspaceUris": c.WorkspaceURIs,
	}
	if c.ProjectID != "" {
		trajMeta["projectId"] = c.ProjectID
	}
	if c.EnvironmentID != "" {
		trajMeta["environmentId"] = c.EnvironmentID
	}
	if c.ParentCascadeID != "" {
		trajMeta["parentConversationId"] = c.ParentCascadeID
	}
	if c.SubagentSpec != nil {
		trajMeta["subagentSpec"] = map[string]any{
			"typeName": c.SubagentSpec.TypeName,
			"role":     c.SubagentSpec.Role,
		}
	}

	lastUserTime := c.LastUserInputTime
	lastUserIdx := -1
	for i := len(c.Steps) - 1; i >= 0; i-- {
		if c.Steps[i].Kind == chatconverters.StepUserInput {
			lastUserIdx = i
			if lastUserTime == "" && !c.Steps[i].CreatedAt.IsZero() {
				lastUserTime = c.Steps[i].CreatedAt.UTC().Format(time.RFC3339)
			}
			break
		}
	}
	if lastUserTime == "" {
		lastUserTime = c.CreatedAt
	}

	summarySource := c.Source
	if summarySource != cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_JETBOX &&
		summarySource != cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_CIDER {
		summarySource = cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_JETBOX
	}

	out := map[string]any{
		"summary":            c.Summary,
		"stepCount":          len(c.Steps),
		"lastModifiedTime":   c.UpdatedAt,
		"trajectoryId":       c.TrajectoryID,
		"status":             c.Status,
		"createdTime":        c.CreatedAt,
		"lastUserInputTime":  lastUserTime,
		"workspaces":         ws,
		"trajectoryMetadata": trajMeta,
		"source":             summarySource.String(),
		"notFullyIdle":       c.Status != StatusIdle,
		"trajectoryType":     "CORTEX_TRAJECTORY_TYPE_CASCADE",
	}
	if lastUserIdx >= 0 {
		out["lastUserInputStepIndex"] = lastUserIdx
	}
	if ann := buildAnnotationsJSON(c); len(ann) > 0 {
		out["annotations"] = ann
	}
	if waiting := buildWaitingStepsSummary(c); len(waiting) > 0 {
		out["waitingSteps"] = waiting
	}
	if c.LastTerminationReason != "" {
		out["latestExecutorTerminationReason"] = c.LastTerminationReason
	}
	if c.Killed {
		out["killed"] = true
	}
	return out
}

// ListIDs returns sorted conversation IDs.
func (m *Manager) ListIDs() []string {
	m.mu.RLock()
	defer m.mu.RUnlock()
	out := make([]string, 0, len(m.convs))
	for id := range m.convs {
		out = append(out, id)
	}
	sort.Strings(out)
	return out
}

func fileURIToPath(raw string) string {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return ""
	}
	if !strings.HasPrefix(strings.ToLower(raw), "file://") {
		return filepath.Clean(raw)
	}
	if idx := strings.IndexAny(raw, "?#"); idx >= 0 {
		raw = raw[:idx]
	}
	u, err := url.Parse(strings.ReplaceAll(raw, "\\", "/"))
	if err != nil {
		return ""
	}
	p := u.Path
	if unesc, uerr := url.PathUnescape(p); uerr == nil {
		p = unesc
	}
	if runtime.GOOS == "windows" && u.Host != "" && !strings.EqualFold(u.Host, "localhost") {
		if len(u.Host) == 2 && u.Host[1] == ':' {
			return filepath.Clean(filepath.FromSlash(u.Host + p))
		}
		return filepath.Clean(`\\` + u.Host + filepath.FromSlash(p))
	}
	if runtime.GOOS == "windows" && len(p) >= 3 && p[0] == '/' && p[2] == ':' {
		p = p[1:]
	}
	return filepath.Clean(filepath.FromSlash(p))
}

func pathToFileURI(p string) string {
	abs, err := filepath.Abs(p)
	if err != nil {
		abs = p
	}
	s := filepath.ToSlash(abs)
	if !strings.HasPrefix(s, "/") {
		s = "/" + s
	}
	return "file://" + s
}

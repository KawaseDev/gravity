// Package swarm implements Antigravity's clean-room native Swarm engine matching
// official language-server.exe's nativeswarm package (@0x142377020..@0x1423a1b40):
// shared sequenced message board (board.jsonl + board.json), @mention & prefix
// reactive wakeups, swarm_wait parking, git worktree/branch workspace isolation,
// ownership enforcement, model switching, and timer/cron schedules.
package swarm

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
	"sort"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"github.com/google/uuid"

	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/models/model_config"
)

// MemberState reflects a swarm member's execution lifecycle.
type MemberState string

const (
	StateWaiting MemberState = "waiting"
	StateWorking MemberState = "working"
	StateStopped MemberState = "stopped"
	StateKilled  MemberState = "killed"
)

var (
	validWorkerNameRe = regexp.MustCompile(`^[a-z0-9][a-z0-9_-]{0,23}$`)
	mentionRe         = regexp.MustCompile(`@([a-z0-9][a-z0-9_-]{0,23})\b`)
)

// Member describes one coordinator or worker on the swarm roster.
type Member struct {
	Name           string         `json:"name"`
	Role           string         `json:"role,omitempty"`
	Model          commonpb.Model `json:"model"`
	ModelLabel     string         `json:"modelLabel"`
	State          MemberState    `json:"state"`
	WorkspaceMode  string         `json:"workspaceMode"` // inherit | share | branch
	WorkDir        string         `json:"workDir"`
	ConversationID string         `json:"conversationId"`
	AddedBy        string         `json:"addedBy"`
	ForkedFrom     string         `json:"forkedFrom,omitempty"`
	Brief          string         `json:"brief,omitempty"`
	CreatedAt      string         `json:"createdAt"`
	Parked         bool           `json:"parked,omitempty"`
	WaitSince      int64          `json:"waitSince,omitempty"`
	MentionsOnly   bool           `json:"mentionsOnly,omitempty"`
	LastReadSeq    int64          `json:"lastReadSeq,omitempty"`
	LastPostSeq    int64          `json:"lastPostSeq,omitempty"`
	LastPostTime   string         `json:"lastPostTime,omitempty"`
}

// BoardMessage is a single public message on the swarm's shared sequenced board.
type BoardMessage struct {
	Seq       int64    `json:"seq"`
	ID        string   `json:"id"`
	Timestamp string   `json:"timestamp"`
	From      string   `json:"from"`
	Mentions  []string `json:"mentions,omitempty"`
	Body      string   `json:"body"`
}

// SubagentType holds a dynamically defined subagent template (kept for compatibility).
type SubagentType struct {
	Name         string `json:"name"`
	Description  string `json:"description"`
	SystemPrompt string `json:"systemPrompt"`
}

// ScheduledJob represents an active one-shot timer or recurring schedule.
type ScheduledJob struct {
	ID              string `json:"id"`
	Owner           string `json:"owner"`
	Prompt          string `json:"prompt"`
	DurationSeconds int    `json:"durationSeconds,omitempty"`
	CronExpression  string `json:"cronExpression,omitempty"`
	TimerCondition  string `json:"timerCondition,omitempty"`
	MaxIterations   int    `json:"maxIterations,omitempty"`
	cancel          context.CancelFunc
}

// WakeFunc is invoked asynchronously when a worker or coordinator should process
// a new board message, brief, model switch, or timer notification.
type WakeFunc func(swarm *Swarm, member *Member, prompt string)

// KillFunc is invoked synchronously when a worker is permanently killed.
type KillFunc func(swarm *Swarm, member *Member)

// ModelSwitchFunc is invoked when a member's model is changed via swarm{action:"model"}.
type ModelSwitchFunc func(swarm *Swarm, member *Member, oldModel, newModel commonpb.Model, reason string)

// Swarm represents one coordinator + worker group sharing a sequenced message board.
type Swarm struct {
	ID          string                   `json:"id"`
	Title       string                   `json:"title"`
	RootWorkDir string                   `json:"rootWorkDir"`
	DataDir     string                   `json:"dataDir"`
	Members     map[string]*Member       `json:"members"`
	Messages    []BoardMessage           `json:"messages"`
	Subagents   map[string]*SubagentType `json:"subagents,omitempty"`
	NextSeq     int64                    `json:"nextSeq,omitempty"`

	mu            sync.RWMutex
	schedules     map[string]*ScheduledJob
	schedSeq      atomic.Uint64
	onWake        WakeFunc
	onUpdate      func(*Swarm)
	onKill        KillFunc
	onModelSwitch ModelSwitchFunc
}

// NewSwarm initializes a Swarm with a "coordinator" member rooted at rootWorkDir.
func NewSwarm(id, title, rootWorkDir, dataDir, coordinatorConvID string, coordModel commonpb.Model, onWake WakeFunc, onUpdate func(*Swarm)) *Swarm {
	if id == "" {
		id = uuid.NewString()
	}
	if coordModel == commonpb.Model_MODEL_UNSPECIFIED {
		coordModel = commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO
	}
	now := time.Now().UTC().Format(time.RFC3339)
	s := &Swarm{
		ID:          id,
		Title:       title,
		RootWorkDir: rootWorkDir,
		DataDir:     dataDir,
		Members: map[string]*Member{
			"coordinator": {
				Name:           "coordinator",
				Role:           "Coordinator",
				Model:          coordModel,
				ModelLabel:     ModelShortName(coordModel),
				State:          StateWorking,
				WorkspaceMode:  "inherit",
				WorkDir:        rootWorkDir,
				ConversationID: coordinatorConvID,
				AddedBy:        "system",
				CreatedAt:      now,
				MentionsOnly:   true,
			},
		},
		Subagents: make(map[string]*SubagentType),
		schedules: make(map[string]*ScheduledJob),
		onWake:    onWake,
		onUpdate:  onUpdate,
	}
	s.save()
	return s
}

// SetLifecycleHooks attaches optional callbacks for worker kill and model switch events.
func (s *Swarm) SetLifecycleHooks(onKill KillFunc, onModelSwitch ModelSwitchFunc) {
	s.mu.Lock()
	s.onKill = onKill
	s.onModelSwitch = onModelSwitch
	s.mu.Unlock()
}

// LoadSwarm restores a persisted swarm board from disk (if present).
func LoadSwarm(dataDir, id string, onWake WakeFunc, onUpdate func(*Swarm)) (*Swarm, error) {
	if dataDir == "" || id == "" {
		return nil, errors.New("dataDir and id are required")
	}
	raw, err := os.ReadFile(filepath.Join(dataDir, "swarms", id, "board.json"))
	if err != nil {
		return nil, err
	}
	var s Swarm
	if err := json.Unmarshal(raw, &s); err != nil {
		return nil, err
	}
	if s.Members == nil {
		s.Members = make(map[string]*Member)
	}
	if s.Subagents == nil {
		s.Subagents = make(map[string]*SubagentType)
	}
	s.schedules = make(map[string]*ScheduledJob)
	s.onWake = onWake
	s.onUpdate = onUpdate
	var maxSeq int64
	for i := range s.Messages {
		if s.Messages[i].Seq == 0 {
			s.Messages[i].Seq = int64(i + 1)
		}
		if s.Messages[i].Seq > maxSeq {
			maxSeq = s.Messages[i].Seq
		}
	}
	if s.NextSeq < maxSeq {
		s.NextSeq = maxSeq
	}
	// After restart, non-killed members become stopped until revived by a post.
	for _, m := range s.Members {
		if m.State == StateWorking || m.State == StateWaiting {
			m.State = StateStopped
		}
		m.Parked = false
	}
	return &s, nil
}

func (s *Swarm) save() {
	if s.DataDir == "" {
		return
	}
	dir := filepath.Join(s.DataDir, "swarms", s.ID)
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return
	}
	s.mu.RLock()
	raw, err := json.MarshalIndent(s, "", "  ")
	s.mu.RUnlock()
	if err != nil {
		return
	}
	dst := filepath.Join(dir, "board.json")
	tmp := dst + ".tmp"
	if os.WriteFile(tmp, raw, 0o600) == nil {
		_ = os.Rename(tmp, dst)
	}
}

func (s *Swarm) appendBoardJSONL(msg BoardMessage) {
	if s.DataDir == "" {
		return
	}
	dir := filepath.Join(s.DataDir, "swarms", s.ID)
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return
	}
	line, err := json.Marshal(msg)
	if err != nil {
		return
	}
	f, err := os.OpenFile(filepath.Join(dir, "board.jsonl"), os.O_CREATE|os.O_WRONLY|os.O_APPEND, 0o600)
	if err != nil {
		return
	}
	_, _ = f.Write(append(line, '\n'))
	_ = f.Close()
}

func (s *Swarm) notifyUpdate() {
	s.save()
	if s.onUpdate != nil {
		s.onUpdate(s)
	}
}

// HeadSeq returns the latest sequence number posted to the board (0 if empty).
func (s *Swarm) HeadSeq() int64 {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.NextSeq
}

// LookupMember returns a copy of the named member if present.
func (s *Swarm) LookupMember(name string) (*Member, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	m, ok := s.Members[name]
	if !ok {
		return nil, false
	}
	cp := *m
	return &cp, true
}

// SetMemberState updates a member's state (waiting / working / stopped / killed).
func (s *Swarm) SetMemberState(name string, state MemberState) {
	s.mu.Lock()
	if m, ok := s.Members[name]; ok && m.State != StateKilled {
		m.State = state
		if state == StateWorking {
			m.Parked = false
		}
	}
	s.mu.Unlock()
	s.notifyUpdate()
}

// SnapshotJSON returns a UI-friendly overview map for Swarm Overview rendering.
func (s *Swarm) SnapshotJSON() map[string]any {
	s.mu.RLock()
	defer s.mu.RUnlock()
	names := make([]string, 0, len(s.Members))
	for k := range s.Members {
		names = append(names, k)
	}
	sort.Strings(names)
	roster := make([]*Member, 0, len(names))
	for _, n := range names {
		cp := *s.Members[n]
		roster = append(roster, &cp)
	}
	msgs := append([]BoardMessage(nil), s.Messages...)
	return map[string]any{
		"swarmId":     s.ID,
		"title":       s.Title,
		"rootWorkDir": s.RootWorkDir,
		"head":        s.NextSeq,
		"members":     roster,
		"messages":    msgs,
	}
}

// Close cancels all active timers/schedules on shutdown.
func (s *Swarm) Close() {
	s.mu.Lock()
	for _, j := range s.schedules {
		if j.cancel != nil {
			j.cancel()
		}
	}
	s.schedules = make(map[string]*ScheduledJob)
	s.mu.Unlock()
}

// HandleSwarmTool executes the official Antigravity `swarm` tool actions:
// title, models, status, add, model, kill.
func (s *Swarm) HandleSwarmTool(ctx context.Context, caller string, args map[string]any) (string, error) {
	out, _, err := s.HandleSwarmToolWithMeta(ctx, caller, args)
	return out, err
}

// HandleSwarmToolWithMeta executes a `swarm` tool action and also returns any
// affected members (spawned, killed, or model-switched) for rich UI step rendering.
func (s *Swarm) HandleSwarmToolWithMeta(ctx context.Context, caller string, args map[string]any) (string, []*Member, error) {
	if caller == "" {
		caller = "coordinator"
	}
	action := strings.ToLower(strings.TrimSpace(strVal(args, "action")))
	switch action {
	case "title":
		if caller != "coordinator" {
			return "", nil, errors.New("only the coordinator may set the swarm title")
		}
		title := strings.TrimSpace(strVal(args, "title"))
		if title == "" {
			return "", nil, errors.New("swarm title requires non-empty title")
		}
		s.mu.Lock()
		s.Title = title
		s.mu.Unlock()
		s.notifyUpdate()
		return fmt.Sprintf("Swarm title set to %q.", title), nil, nil

	case "models":
		showAll, _ := args["all"].(bool)
		return formatAvailableModels(ctx, showAll), nil, nil

	case "status":
		return s.formatStatus(), nil, nil

	case "add":
		return s.handleAdd(ctx, caller, args)

	case "model":
		return s.handleModelSwitch(caller, args)

	case "kill":
		return s.handleKill(caller, args)

	default:
		return "", nil, fmt.Errorf("unknown swarm action %q", action)
	}
}

// HandlePostMessage implements the official `post_message` board tool (@0x1423923a0).
func (s *Swarm) HandlePostMessage(caller string, args map[string]any) (string, error) {
	if caller == "" {
		caller = "coordinator"
	}
	text := strings.TrimSpace(strVal(args, "text"))
	if text == "" {
		text = strings.TrimSpace(strVal(args, "message"))
	}
	if text == "" {
		return "", errors.New("post_message requires non-empty text")
	}
	msg := s.PostMessage(caller, "", text)
	return fmt.Sprintf("Posted #%d.", msg.Seq), nil
}

// HandleReadBoard implements the official `read_board` board tool (@0x142394740).
func (s *Swarm) HandleReadBoard(caller string, args map[string]any) (string, error) {
	if caller == "" {
		caller = "coordinator"
	}
	if wantStatus, _ := args["status"].(bool); wantStatus {
		return s.FormatStatusTable(), nil
	}

	limit := intVal(args, "limit", 20)
	if limit <= 0 {
		limit = 20
	}
	if limit > 200 {
		limit = 200
	}

	// Explicit seqs mode ignores since & limit (exact official behavior @0x142394660).
	if rawSeqs, hasSeqs := args["seqs"]; hasSeqs && rawSeqs != nil {
		wanted := parseInt64Slice(rawSeqs)
		s.mu.RLock()
		bySeq := make(map[int64]BoardMessage, len(s.Messages))
		for _, msg := range s.Messages {
			bySeq[msg.Seq] = msg
		}
		head := s.NextSeq
		s.mu.RUnlock()

		var selected []BoardMessage
		for _, seq := range wanted {
			if msg, ok := bySeq[seq]; ok {
				selected = append(selected, msg)
			}
		}
		if selected == nil {
			selected = []BoardMessage{}
		}
		raw, _ := json.Marshal(map[string]any{
			"messages": selected,
			"head":     head,
		})
		return string(raw), nil
	}

	_, hasSince := args["since"]
	since := int64(intVal(args, "since", 0))

	s.mu.Lock()
	head := s.NextSeq
	var selected []BoardMessage
	if hasSince {
		for _, msg := range s.Messages {
			if msg.Seq > since {
				selected = append(selected, msg)
				if len(selected) >= limit {
					break
				}
			}
		}
	} else {
		start := len(s.Messages) - limit
		if start < 0 {
			start = 0
		}
		selected = append(selected, s.Messages[start:]...)
	}
	// Mark read watermark on caller.
	var markSeq int64
	if hasSince {
		if len(selected) == limit && len(selected) > 0 {
			markSeq = selected[len(selected)-1].Seq
		} else if since < head {
			markSeq = head
		}
	} else {
		markSeq = head
	}
	if m, ok := s.Members[caller]; ok && markSeq > m.LastReadSeq {
		m.LastReadSeq = markSeq
	}
	s.mu.Unlock()

	if selected == nil {
		selected = []BoardMessage{}
	}
	raw, _ := json.Marshal(map[string]any{
		"messages": selected,
		"head":     head,
	})
	return string(raw), nil
}

// HandleSwarmWait implements the official `swarm_wait` tool (@0x14239c6a0).
// If unread matching messages already exist after `since`, returns them immediately
// with shouldEndTurn=false so the agent never sleeps through a message.
// Otherwise parks the member and returns shouldEndTurn=true.
func (s *Swarm) HandleSwarmWait(caller string, args map[string]any) (output string, shouldEndTurn bool, err error) {
	if caller == "" {
		caller = "coordinator"
	}
	if _, ok := args["since"]; !ok {
		return "", false, errors.New("swarm_wait requires `since` (highest sequence number you have seen)")
	}
	since := int64(intVal(args, "since", 0))
	if since < 0 {
		since = 0
	}
	mentionsOnly := true
	if rawMO, ok := args["mentions_only"].(bool); ok {
		mentionsOnly = rawMO
	}

	s.mu.Lock()
	member := s.Members[caller]
	if member == nil {
		s.mu.Unlock()
		return "", false, fmt.Errorf("swarm member %q not found", caller)
	}
	if member.State == StateKilled {
		s.mu.Unlock()
		return "", false, fmt.Errorf("swarm member %q has been killed", caller)
	}
	head := s.NextSeq

	// Check if a matching message already arrived after `since`.
	hasTrigger := false
	var unread []BoardMessage
	for _, msg := range s.Messages {
		if msg.Seq <= since {
			continue
		}
		unread = append(unread, msg)
		if msg.From == caller {
			continue
		}
		if !mentionsOnly || memberMatchesMentions(member, msg.Mentions) {
			hasTrigger = true
		}
	}
	if hasTrigger {
		if head > member.LastReadSeq {
			member.LastReadSeq = head
		}
		member.Parked = false
		s.mu.Unlock()
		raw, _ := json.Marshal(map[string]any{
			"woke_immediately": true,
			"messages":         unread,
			"head":             head,
		})
		return string(raw), false, nil
	}

	// Park member until a matching message arrives.
	member.Parked = true
	member.WaitSince = since
	member.MentionsOnly = mentionsOnly
	member.State = StateWaiting
	s.mu.Unlock()
	s.notifyUpdate()
	return fmt.Sprintf("Waiting for new board messages after #%d (mentions_only=%v).", since, mentionsOnly), true, nil
}

// FormatStatusTable formats the markdown roster table returned by read_board{status:true}
// (matching nativeswarm.statusTable @0x142396f60).
func (s *Swarm) FormatStatusTable() string {
	s.mu.RLock()
	defer s.mu.RUnlock()
	names := make([]string, 0, len(s.Members))
	for n := range s.Members {
		names = append(names, n)
	}
	sort.Strings(names)
	var sb strings.Builder
	sb.WriteString("| member | state | parked | last post |\n")
	sb.WriteString("| --- | --- | --- | --- |\n")
	for _, n := range names {
		m := s.Members[n]
		parked := "-"
		if m.Parked {
			mode := "mentions"
			if !m.MentionsOnly {
				mode = "all"
			}
			parked = fmt.Sprintf("%s > #%d", mode, m.WaitSince)
		}
		lastPost := "-"
		if m.LastPostSeq > 0 {
			lastPost = fmt.Sprintf("#%d", m.LastPostSeq)
			if m.LastPostTime != "" {
				lastPost += " " + m.LastPostTime
			}
		}
		fmt.Fprintf(&sb, "| %s | %s | %s | %s |\n", m.Name, m.State, parked, lastPost)
	}
	return sb.String()
}

func (s *Swarm) formatStatus() string {
	s.mu.RLock()
	defer s.mu.RUnlock()
	names := make([]string, 0, len(s.Members))
	for n := range s.Members {
		names = append(names, n)
	}
	sort.Strings(names)
	var sb strings.Builder
	if s.Title != "" {
		fmt.Fprintf(&sb, "Swarm: %s (%s)\n", s.Title, s.ID)
	} else {
		fmt.Fprintf(&sb, "Swarm: %s\n", s.ID)
	}
	activeCount := 0
	waitingCount := 0
	stoppedCount := 0
	for _, n := range names {
		m := s.Members[n]
		if m.State != StateKilled {
			activeCount++
			if m.State == StateWaiting {
				waitingCount++
			} else if m.State == StateStopped {
				stoppedCount++
			}
		}
		line := fmt.Sprintf("- **%s**: `%s` (%s) | workspace=%s (%s) | conv=%s",
			m.Name, m.State, m.ModelLabel, m.WorkspaceMode, m.WorkDir, m.ConversationID)
		if m.Parked {
			line += fmt.Sprintf(" | parked > #%d", m.WaitSince)
		}
		if m.LastPostSeq > 0 {
			line += fmt.Sprintf(" | last=#%d", m.LastPostSeq)
		}
		sb.WriteString(line)
		sb.WriteByte('\n')
	}
	fmt.Fprintf(&sb, "\n%d active (%d waiting, head=#%d)", activeCount, waitingCount, s.NextSeq)
	if stoppedCount > 0 {
		fmt.Fprintf(&sb, ", %d stopped", stoppedCount)
	}
	return sb.String()
}

func (s *Swarm) handleAdd(ctx context.Context, caller string, args map[string]any) (string, []*Member, error) {
	baseName := strings.TrimSpace(strVal(args, "name"))
	brief := strings.TrimSpace(strVal(args, "brief"))
	if baseName == "" || brief == "" {
		return "", nil, errors.New("swarm add requires name and brief")
	}
	wsMode := strings.ToLower(strings.TrimSpace(strVal(args, "workspace")))
	if wsMode == "" {
		wsMode = "inherit"
	}
	if wsMode != "inherit" && wsMode != "share" && wsMode != "branch" {
		return "", nil, fmt.Errorf("invalid workspace mode %q (want inherit, share, or branch)", wsMode)
	}
	forkFrom := strings.TrimSpace(strVal(args, "fork"))

	s.mu.RLock()
	callerMember := s.Members[caller]
	parentWorkDir := s.RootWorkDir
	defaultModel := commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO
	if callerMember != nil {
		if callerMember.WorkDir != "" {
			parentWorkDir = callerMember.WorkDir
		}
		if callerMember.Model != commonpb.Model_MODEL_UNSPECIFIED {
			defaultModel = callerMember.Model
		}
	}
	if forkFrom != "" {
		if _, ok := s.Members[forkFrom]; !ok {
			s.mu.RUnlock()
			return "", nil, fmt.Errorf("fork source member %q not found in swarm", forkFrom)
		}
	}
	s.mu.RUnlock()

	model := ParseModelName(strVal(args, "model"), defaultModel)

	// Determine target worker specs (single, homogeneous n, or sharded tasks slice).
	type spawnSpec struct {
		name  string
		brief string
	}
	var specs []spawnSpec
	tasksRaw, hasTasks := toStringSlice(args["tasks"])
	nVal := intVal(args, "n", 0)
	if hasTasks && len(tasksRaw) > 0 && nVal > 1 {
		return "", nil, errors.New("swarm add: `tasks` and `n` are mutually exclusive")
	}
	if hasTasks && len(tasksRaw) > 0 {
		for i, t := range tasksRaw {
			wname := fmt.Sprintf("%s-%d", baseName, i+1)
			specs = append(specs, spawnSpec{
				name:  wname,
				brief: fmt.Sprintf("%s\n\nTarget slice: %s", brief, t),
			})
		}
	} else if nVal > 1 {
		for i := 1; i <= nVal; i++ {
			specs = append(specs, spawnSpec{
				name:  fmt.Sprintf("%s-%d", baseName, i),
				brief: brief,
			})
		}
	} else {
		specs = append(specs, spawnSpec{name: baseName, brief: brief})
	}

	// Validate all names and collisions upfront before creating workspaces.
	s.mu.RLock()
	for _, sp := range specs {
		if err := validateWorkerName(sp.name); err != nil {
			s.mu.RUnlock()
			return "", nil, err
		}
		if existing, exists := s.Members[sp.name]; exists && existing.State != StateKilled {
			s.mu.RUnlock()
			return "", nil, fmt.Errorf("worker %q already exists", sp.name)
		}
	}
	s.mu.RUnlock()

	var spawned []*Member
	for _, sp := range specs {
		workDir, err := s.prepareWorkspace(ctx, sp.name, wsMode, parentWorkDir)
		if err != nil {
			return "", nil, fmt.Errorf("prepare %s workspace for %s: %w", wsMode, sp.name, err)
		}
		m := &Member{
			Name:           sp.name,
			Role:           sp.name,
			Model:          model,
			ModelLabel:     ModelShortName(model),
			State:          StateWaiting,
			WorkspaceMode:  wsMode,
			WorkDir:        workDir,
			ConversationID: uuid.NewString(),
			AddedBy:        caller,
			ForkedFrom:     forkFrom,
			Brief:          sp.brief,
			CreatedAt:      time.Now().UTC().Format(time.RFC3339),
			MentionsOnly:   true,
		}
		s.mu.Lock()
		s.Members[sp.name] = m
		s.mu.Unlock()
		cp := *m
		spawned = append(spawned, &cp)
	}

	var sb strings.Builder
	for _, m := range spawned {
		post := m.Brief
		prefix := "@" + m.Name
		if !strings.HasPrefix(strings.ToLower(strings.TrimSpace(post)), strings.ToLower(prefix)) {
			post = fmt.Sprintf("%s %s", prefix, m.Brief)
		}
		bm := s.PostMessage(caller, m.Name, post)
		fmt.Fprintf(&sb, "Spawned %s (post=#%d, model=%s, workspace=%s at %s, conv=%s)\n",
			m.Name, bm.Seq, m.ModelLabel, m.WorkspaceMode, m.WorkDir, m.ConversationID)
	}
	return sb.String(), spawned, nil
}

func (s *Swarm) handleModelSwitch(caller string, args map[string]any) (string, []*Member, error) {
	target := strings.TrimSpace(strVal(args, "name"))
	if target == "" {
		target = caller
	}
	rawModel := strings.TrimSpace(strVal(args, "model"))

	s.mu.Lock()
	m, ok := s.Members[target]
	if !ok || m.State == StateKilled {
		s.mu.Unlock()
		return "", nil, fmt.Errorf("member %q not found or killed", target)
	}
	if caller != "coordinator" && target != caller && m.AddedBy != caller {
		s.mu.Unlock()
		return "", nil, fmt.Errorf("%s cannot switch model of %s", caller, target)
	}
	if target != caller && m.State == StateWorking {
		s.mu.Unlock()
		return "", nil, fmt.Errorf("cannot switch model of %s while working", target)
	}

	var fallbackModel commonpb.Model
	if rawModel == "" && target != caller {
		if callerMem, ok := s.Members[caller]; ok && callerMem.Model != commonpb.Model_MODEL_UNSPECIFIED {
			fallbackModel = callerMem.Model
		}
	}
	newModel := ParseModelName(rawModel, fallbackModel)
	if newModel == commonpb.Model_MODEL_UNSPECIFIED {
		s.mu.Unlock()
		return "", nil, errors.New("swarm model requires a valid model name")
	}

	oldModel := m.Model
	m.Model = newModel
	m.ModelLabel = ModelShortName(newModel)
	cp := *m
	switchFn := s.onModelSwitch
	wakeFn := s.onWake
	s.mu.Unlock()

	s.notifyUpdate()
	reason := strings.TrimSpace(strVal(args, "brief"))
	if switchFn != nil {
		switchFn(s, &cp, oldModel, newModel, reason)
	} else if target != caller && wakeFn != nil {
		notice := fmt.Sprintf("[swarm] Your model has been switched to %s by %s. Resume any unfinished work on the new model.", cp.ModelLabel, caller)
		if reason != "" {
			notice += "\nReason: " + reason
		}
		go wakeFn(s, &cp, notice)
	}
	return fmt.Sprintf("Switched %s to model %s.", target, cp.ModelLabel), []*Member{&cp}, nil
}

func (s *Swarm) handleKill(caller string, args map[string]any) (string, []*Member, error) {
	target := strings.TrimSpace(strVal(args, "name"))
	if target == "" || target == "coordinator" {
		return "", nil, errors.New("swarm kill requires a worker name")
	}
	s.mu.Lock()
	m, ok := s.Members[target]
	if !ok {
		s.mu.Unlock()
		return "", nil, fmt.Errorf("worker %q not found", target)
	}
	if caller != "coordinator" && m.AddedBy != caller {
		s.mu.Unlock()
		return "", nil, fmt.Errorf("%s may only kill workers it added", caller)
	}
	wsMode := m.WorkspaceMode
	workDir := m.WorkDir
	m.State = StateKilled
	m.Parked = false
	cp := *m
	killFn := s.onKill
	s.mu.Unlock()

	if killFn != nil {
		killFn(s, &cp)
	}
	s.cleanupWorkspace(wsMode, workDir)
	s.notifyUpdate()
	return fmt.Sprintf("Killed %s and cleaned up %s workspace.", target, wsMode), []*Member{&cp}, nil
}

// PostMessage appends a sequenced message to the shared board, notifies subscribers,
// cancels any matching timer conditions, and wakes targeted or hunting members asynchronously.
func (s *Swarm) PostMessage(from, explicitRecipient, body string) BoardMessage {
	mentions := extractMentions(body)
	if explicitRecipient != "" && !containsStr(mentions, explicitRecipient) {
		mentions = append(mentions, explicitRecipient)
	}
	nowStr := time.Now().UTC().Format(time.RFC3339)

	s.mu.Lock()
	s.NextSeq++
	seq := s.NextSeq
	msg := BoardMessage{
		Seq:       seq,
		ID:        uuid.NewString(),
		Timestamp: nowStr,
		From:      from,
		Mentions:  mentions,
		Body:      body,
	}
	s.Messages = append(s.Messages, msg)
	if sender, ok := s.Members[from]; ok {
		sender.LastPostSeq = seq
		sender.LastPostTime = nowStr
		if seq > sender.LastReadSeq {
			sender.LastReadSeq = seq
		}
	}
	// Cancel timers with matching TimerCondition.
	for id, job := range s.schedules {
		if job.TimerCondition == "any" || (job.TimerCondition != "" && job.TimerCondition != "never" && job.TimerCondition == from) {
			if job.cancel != nil {
				job.cancel()
			}
			delete(s.schedules, id)
		}
	}

	var targets []*Member
	for _, m := range s.Members {
		if m.State == StateKilled || m.Name == from {
			continue
		}
		mentioned := memberMatchesMentions(m, mentions)
		hunting := m.Parked && !m.MentionsOnly && seq > m.WaitSince
		if mentioned || hunting {
			m.Parked = false
			cp := *m
			targets = append(targets, &cp)
		}
	}
	wakeFn := s.onWake
	s.mu.Unlock()

	s.appendBoardJSONL(msg)
	s.notifyUpdate()

	if wakeFn != nil {
		for _, t := range targets {
			member := t
			prompt := fmt.Sprintf("[swarm] new board message #%d from %s:\n%s", msg.Seq, from, body)
			go wakeFn(s, member, prompt)
		}
	}
	return msg
}

func memberMatchesMentions(m *Member, mentions []string) bool {
	if m == nil || len(mentions) == 0 {
		return false
	}
	if containsStr(mentions, "all") || containsStr(mentions, m.Name) || containsStr(mentions, m.ConversationID) {
		return true
	}
	// Group prefix match: e.g., @worker wakes worker-1, worker-2 (matching workerSection.Content).
	if idx := strings.LastIndex(m.Name, "-"); idx > 0 {
		suffix := m.Name[idx+1:]
		if _, err := strconv.Atoi(suffix); err == nil {
			prefix := m.Name[:idx]
			if containsStr(mentions, prefix) {
				return true
			}
		}
	}
	return false
}

// Schedule registers a one-shot timer (DurationSeconds) or recurring interval schedule.
func (s *Swarm) Schedule(owner string, args map[string]any) (string, error) {
	prompt := strings.TrimSpace(strVal(args, "Prompt"))
	if prompt == "" {
		return "", errors.New("schedule requires Prompt")
	}
	durSec := intVal(args, "DurationSeconds", 0)
	cronExpr := strings.TrimSpace(strVal(args, "CronExpression"))
	if durSec <= 0 && cronExpr == "" {
		durSec = 1
	}
	cond := strings.TrimSpace(strVal(args, "TimerCondition"))
	maxIter := intVal(args, "MaxIterations", 1)
	if cronExpr != "" && maxIter <= 0 {
		maxIter = 100
	}

	jctx, cancel := context.WithCancel(context.Background())
	id := fmt.Sprintf("sched-%d", s.schedSeq.Add(1))
	job := &ScheduledJob{
		ID:              id,
		Owner:           owner,
		Prompt:          prompt,
		DurationSeconds: durSec,
		CronExpression:  cronExpr,
		TimerCondition:  cond,
		MaxIterations:   maxIter,
		cancel:          cancel,
	}
	s.mu.Lock()
	s.schedules[id] = job
	s.mu.Unlock()

	go func() {
		defer func() {
			s.mu.Lock()
			delete(s.schedules, id)
			s.mu.Unlock()
		}()
		wait := time.Duration(durSec) * time.Second
		if wait <= 0 {
			wait = 60 * time.Second
		}
		for iter := 0; iter < maxIter; iter++ {
			t := time.NewTimer(wait)
			select {
			case <-jctx.Done():
				t.Stop()
				return
			case <-t.C:
				s.mu.RLock()
				m := s.Members[owner]
				wakeFn := s.onWake
				s.mu.RUnlock()
				if m != nil && m.State != StateKilled && wakeFn != nil {
					cp := *m
					wakeFn(s, &cp, fmt.Sprintf("[Scheduled wakeup %s]\n%s", id, prompt))
				}
				if cronExpr == "" {
					return
				}
			}
		}
	}()
	return fmt.Sprintf("Scheduled task %s (owner=%s, wait=%ds).", id, owner, durSec), nil
}

// DefineSubagent registers a reusable subagent type (kept for backwards compatibility).
func (s *Swarm) DefineSubagent(name, desc, sysPrompt string) error {
	if strings.TrimSpace(name) == "" {
		return errors.New("subagent Name is required")
	}
	s.mu.Lock()
	s.Subagents[name] = &SubagentType{Name: name, Description: desc, SystemPrompt: sysPrompt}
	s.mu.Unlock()
	s.save()
	return nil
}

func (s *Swarm) prepareWorkspace(ctx context.Context, name, mode, parentDir string) (string, error) {
	base := s.DataDir
	if base == "" {
		base = os.TempDir()
	}
	return PrepareIsolatedWorkspace(ctx, filepath.Join(base, "swarms", s.ID), name, mode, parentDir)
}

func (s *Swarm) cleanupWorkspace(mode, dir string) {
	CleanupIsolatedWorkspace(mode, dir, s.RootWorkDir)
}

// PrepareIsolatedWorkspace prepares an inherit, share (git worktree), or branch (git clone)
// workspace directory under baseDir/<mode>/<name>, falling back cleanly to a lightweight
// directory copy when parentDir is not a git repo or has no commits yet.
func PrepareIsolatedWorkspace(ctx context.Context, baseDir, name, mode, parentDir string) (string, error) {
	if mode == "" || mode == "inherit" || parentDir == "" {
		return parentDir, nil
	}
	if baseDir == "" {
		baseDir = os.TempDir()
	}
	dst := filepath.Join(baseDir, mode, name)
	_ = os.RemoveAll(dst)
	if err := os.MkdirAll(filepath.Dir(dst), 0o755); err != nil {
		return "", err
	}

	isGit := isGitRepo(ctx, parentDir)
	if mode == "share" && isGit {
		cmd := exec.CommandContext(ctx, "git", "-C", parentDir, "worktree", "add", "--detach", dst, "HEAD")
		if _, err := cmd.CombinedOutput(); err == nil {
			return dst, nil
		}
	}
	if mode == "branch" && isGit {
		cmd := exec.CommandContext(ctx, "git", "clone", "--no-hardlinks", parentDir, dst)
		if _, err := cmd.CombinedOutput(); err == nil {
			return dst, nil
		}
	}
	if err := copyDirLite(parentDir, dst); err != nil {
		return "", err
	}
	return dst, nil
}

// CleanupIsolatedWorkspace deletes a previously created share/branch workspace.
func CleanupIsolatedWorkspace(mode, dir, parentDir string) {
	if mode == "" || mode == "inherit" || dir == "" || dir == parentDir {
		return
	}
	if mode == "share" && parentDir != "" {
		_ = exec.Command("git", "-C", parentDir, "worktree", "remove", "--force", dir).Run()
	}
	_ = os.RemoveAll(dir)
}

func isGitRepo(ctx context.Context, dir string) bool {
	cmd := exec.CommandContext(ctx, "git", "-C", dir, "rev-parse", "--is-inside-work-tree")
	out, err := cmd.Output()
	return err == nil && strings.TrimSpace(string(out)) == "true"
}

func copyDirLite(src, dst string) error {
	return filepath.WalkDir(src, func(path string, d os.DirEntry, err error) error {
		if err != nil {
			return nil
		}
		rel, err := filepath.Rel(src, path)
		if err != nil {
			return nil
		}
		if d.IsDir() && (d.Name() == ".git" || d.Name() == "node_modules") {
			return filepath.SkipDir
		}
		target := filepath.Join(dst, rel)
		if d.IsDir() {
			return os.MkdirAll(target, 0o755)
		}
		in, err := os.Open(path)
		if err != nil {
			return nil
		}
		defer in.Close()
		out, err := os.Create(target)
		if err != nil {
			return err
		}
		defer out.Close()
		_, err = io.Copy(out, in)
		return err
	})
}

func validateWorkerName(name string) error {
	if name == "all" || name == "coordinator" || strings.HasPrefix(name, "coordinator-") {
		return fmt.Errorf("reserved worker name %q", name)
	}
	if !validWorkerNameRe.MatchString(name) {
		return fmt.Errorf("invalid worker name %q (must match ^[a-z0-9][a-z0-9_-]{0,23}$)", name)
	}
	return nil
}

func extractMentions(s string) []string {
	matches := mentionRe.FindAllStringSubmatch(s, -1)
	seen := map[string]struct{}{}
	var out []string
	for _, m := range matches {
		if _, ok := seen[m[1]]; !ok {
			seen[m[1]] = struct{}{}
			out = append(out, m[1])
		}
	}
	return out
}

func containsStr(slice []string, want string) bool {
	for _, s := range slice {
		if s == want {
			return true
		}
	}
	return false
}

func formatAvailableModels(ctx context.Context, showAll bool) string {
	infoMap := model_config.GetModelInfoMapWithContext(ctx)
	var entries []*commonpb.ModelInfo
	for id, info := range infoMap {
		if id == commonpb.Model_MODEL_UNSPECIFIED ||
			id == commonpb.Model_MODEL_GOOGLE_GEMINI_INTERNAL_BYOM ||
			id == commonpb.Model_MODEL_PLACEHOLDER_M21 ||
			info == nil || info.GetIsInternal() {
			continue
		}
		entries = append(entries, info)
	}
	if len(entries) == 0 {
		return "- gemini-2.5-pro (MODEL_GOOGLE_GEMINI_2_5_PRO)\n- gemini-2.5-flash (MODEL_GOOGLE_GEMINI_2_5_FLASH)\n- gemini-2.5-flash-thinking (MODEL_GOOGLE_GEMINI_2_5_FLASH_THINKING)\n- claude-sonnet (MODEL_CLAUDE_4_SONNET)"
	}
	sort.Slice(entries, func(i, j int) bool {
		return entries[i].GetDisplayName() < entries[j].GetDisplayName()
	})
	if !showAll && len(entries) > 8 {
		entries = entries[:8]
	}
	var sb strings.Builder
	for _, info := range entries {
		label := info.GetDisplayName()
		if label == "" {
			label = info.GetModelName()
		}
		fmt.Fprintf(&sb, "- `%s` (%s)\n", label, info.GetModelId().String())
	}
	return strings.TrimRight(sb.String(), "\n")
}

// ParseModelName resolves a user/agent model alias, display name, or enum name.
func ParseModelName(raw string, fallback commonpb.Model) commonpb.Model {
	trimmed := strings.TrimSpace(raw)
	low := strings.ToLower(trimmed)
	if low == "" || low == "inherit" {
		return fallback
	}
	if v, ok := commonpb.Model_value[strings.ToUpper(trimmed)]; ok {
		return commonpb.Model(v)
	}
	infoMap := model_config.GetModelInfoMapWithContext(context.Background())
	for id, info := range infoMap {
		if info == nil || id == commonpb.Model_MODEL_UNSPECIFIED {
			continue
		}
		if strings.EqualFold(info.GetModelName(), trimmed) || strings.EqualFold(info.GetDisplayName(), trimmed) {
			return id
		}
	}
	// Handle official subagent shorthand aliases: flash_lite, flash, pro.
	switch low {
	case "flash_lite", "flash-lite":
		for id, info := range infoMap {
			if info == nil || id == commonpb.Model_MODEL_UNSPECIFIED || info.GetIsInternal() {
				continue
			}
			nm := strings.ToLower(info.GetModelName() + " " + info.GetDisplayName())
			if strings.Contains(nm, "flash") && strings.Contains(nm, "lite") {
				return id
			}
		}
		return commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH_LITE
	case "flash":
		for id, info := range infoMap {
			if info == nil || id == commonpb.Model_MODEL_UNSPECIFIED || info.GetIsInternal() {
				continue
			}
			nm := strings.ToLower(info.GetModelName() + " " + info.GetDisplayName())
			if strings.Contains(nm, "flash") && !strings.Contains(nm, "lite") {
				return id
			}
		}
		return commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH
	case "pro":
		for id, info := range infoMap {
			if info == nil || id == commonpb.Model_MODEL_UNSPECIFIED || info.GetIsInternal() {
				continue
			}
			nm := strings.ToLower(info.GetModelName() + " " + info.GetDisplayName())
			if strings.Contains(nm, "gemini") && strings.Contains(nm, "pro") {
				return id
			}
		}
		return commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO
	}
	for id, info := range infoMap {
		if info == nil || id == commonpb.Model_MODEL_UNSPECIFIED || info.GetIsInternal() {
			continue
		}
		if strings.Contains(strings.ToLower(info.GetDisplayName()), low) || strings.Contains(strings.ToLower(info.GetModelName()), low) {
			return id
		}
	}
	switch {
	case strings.Contains(low, "flash-lite") || strings.Contains(low, "flash_lite"):
		return commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH_LITE
	case strings.Contains(low, "flash-thinking") || strings.Contains(low, "flash_thinking"):
		return commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH_THINKING
	case strings.Contains(low, "flash"):
		return commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH
	case strings.Contains(low, "pro"):
		return commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO
	default:
		return fallback
	}
}

// ModelShortName returns a concise human-readable label for a commonpb.Model.
func ModelShortName(m commonpb.Model) string {
	if info, err := model_config.GetModelInfoFromKey(m); err == nil && info != nil {
		if dn := info.GetDisplayName(); dn != "" {
			return dn
		}
		if mn := info.GetModelName(); mn != "" {
			return mn
		}
	}
	switch m {
	case commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH_LITE:
		return "gemini-2.5-flash-lite"
	case commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH:
		return "gemini-2.5-flash"
	case commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH_THINKING:
		return "gemini-2.5-flash-thinking"
	case commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO:
		return "gemini-2.5-pro"
	default:
		if m != commonpb.Model_MODEL_UNSPECIFIED {
			return m.String()
		}
		return "gemini-2.5-pro"
	}
}

func parseInt64Slice(v any) []int64 {
	var out []int64
	switch arr := v.(type) {
	case []any:
		for _, item := range arr {
			switch n := item.(type) {
			case float64:
				out = append(out, int64(n))
			case int:
				out = append(out, int64(n))
			case int64:
				out = append(out, n)
			}
		}
	case []int:
		for _, n := range arr {
			out = append(out, int64(n))
		}
	case []int64:
		out = append(out, arr...)
	}
	return out
}

func toStringSlice(v any) ([]string, bool) {
	switch arr := v.(type) {
	case []string:
		return arr, true
	case []any:
		out := make([]string, 0, len(arr))
		for _, item := range arr {
			out = append(out, fmt.Sprint(item))
		}
		return out, true
	default:
		return nil, false
	}
}

func strVal(m map[string]any, k string) string {
	if v, ok := m[k]; ok && v != nil {
		if s, ok := v.(string); ok {
			return s
		}
		return fmt.Sprint(v)
	}
	return ""
}

func intVal(m map[string]any, k string, def int) int {
	if v, ok := m[k]; ok && v != nil {
		switch n := v.(type) {
		case float64:
			return int(n)
		case int:
			return n
		case int64:
			return int(n)
		}
	}
	return def
}

package engine

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"hash/fnv"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"google.golang.org/protobuf/types/known/timestamppb"

	"lsrestored/cortex/localtools"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
)

// CronSchedule parses a standard 5-field cron expression (minute, hour, dom, month, dow)
// supporting *, */N, a-b, a-b/N, and comma lists (with dow 0 and 7 both representing Sunday).
type CronSchedule struct {
	Raw    string
	Minute [60]bool
	Hour   [24]bool
	DOM    [32]bool // 1..31
	Month  [13]bool // 1..12
	DOW    [7]bool  // 0..6 (Sun=0)
	DOMAny bool
	DOWAny bool
}

// ParseCron parses a 5-field standard cron expression.
func ParseCron(expr string) (*CronSchedule, error) {
	fields := strings.Fields(strings.TrimSpace(expr))
	if len(fields) != 5 {
		return nil, fmt.Errorf("invalid cron expression %q: expected 5 fields (minute hour dom month dow), got %d", expr, len(fields))
	}
	cs := &CronSchedule{
		Raw:    strings.TrimSpace(expr),
		DOMAny: fields[2] == "*",
		DOWAny: fields[4] == "*",
	}
	if err := parseCronField(fields[0], 0, 59, func(v int) { cs.Minute[v] = true }); err != nil {
		return nil, fmt.Errorf("cron minute %q: %w", fields[0], err)
	}
	if err := parseCronField(fields[1], 0, 23, func(v int) { cs.Hour[v] = true }); err != nil {
		return nil, fmt.Errorf("cron hour %q: %w", fields[1], err)
	}
	if err := parseCronField(fields[2], 1, 31, func(v int) { cs.DOM[v] = true }); err != nil {
		return nil, fmt.Errorf("cron day-of-month %q: %w", fields[2], err)
	}
	if err := parseCronField(fields[3], 1, 12, func(v int) { cs.Month[v] = true }); err != nil {
		return nil, fmt.Errorf("cron month %q: %w", fields[3], err)
	}
	if err := parseCronField(fields[4], 0, 7, func(v int) { cs.DOW[v%7] = true }); err != nil {
		return nil, fmt.Errorf("cron day-of-week %q: %w", fields[4], err)
	}
	return cs, nil
}

func parseCronField(spec string, minV, maxV int, set func(int)) error {
	for _, part := range strings.Split(spec, ",") {
		part = strings.TrimSpace(part)
		if part == "" {
			return errors.New("empty list item")
		}
		step := 1
		rangeSpec := part
		if idx := strings.IndexByte(part, '/'); idx >= 0 {
			rangeSpec = part[:idx]
			s, err := strconv.Atoi(part[idx+1:])
			if err != nil || s <= 0 {
				return fmt.Errorf("invalid step %q", part[idx+1:])
			}
			step = s
		}
		var lo, hi int
		switch {
		case rangeSpec == "*" || rangeSpec == "":
			lo, hi = minV, maxV
		case strings.Contains(rangeSpec, "-"):
			bounds := strings.SplitN(rangeSpec, "-", 2)
			a, err1 := strconv.Atoi(bounds[0])
			b, err2 := strconv.Atoi(bounds[1])
			if err1 != nil || err2 != nil || a < minV || b > maxV || a > b {
				return fmt.Errorf("invalid range %q (bounds %d..%d)", rangeSpec, minV, maxV)
			}
			lo, hi = a, b
		default:
			v, err := strconv.Atoi(rangeSpec)
			if err != nil || v < minV || v > maxV {
				return fmt.Errorf("value %q out of bounds (%d..%d)", rangeSpec, minV, maxV)
			}
			lo = v
			if strings.Contains(part, "/") {
				hi = maxV
			} else {
				hi = v
			}
		}
		for v := lo; v <= hi; v += step {
			set(v)
		}
	}
	return nil
}

// Next returns the earliest wall-clock time strictly after from matching the cron schedule.
func (c *CronSchedule) Next(from time.Time) (time.Time, bool) {
	t := from.Truncate(time.Minute).Add(time.Minute)
	limit := t.Add(4 * 366 * 24 * time.Hour)
	for !t.After(limit) {
		if !c.Month[int(t.Month())] {
			t = time.Date(t.Year(), t.Month()+1, 1, 0, 0, 0, 0, t.Location())
			continue
		}
		domMatch := c.DOM[t.Day()]
		dowMatch := c.DOW[int(t.Weekday())]
		var dayOK bool
		switch {
		case c.DOMAny && c.DOWAny:
			dayOK = true
		case c.DOMAny:
			dayOK = dowMatch
		case c.DOWAny:
			dayOK = domMatch
		default:
			// Standard Vixie cron semantics: match either DOM or DOW when both are constrained.
			dayOK = domMatch || dowMatch
		}
		if !dayOK {
			t = time.Date(t.Year(), t.Month(), t.Day()+1, 0, 0, 0, 0, t.Location())
			continue
		}
		if !c.Hour[t.Hour()] {
			t = time.Date(t.Year(), t.Month(), t.Day(), t.Hour()+1, 0, 0, 0, t.Location())
			continue
		}
		if !c.Minute[t.Minute()] {
			t = t.Add(time.Minute)
			continue
		}
		return t, true
	}
	return time.Time{}, false
}

// ScheduledTask represents one active one-shot timer or recurring cron schedule
// created via the `schedule` tool (mirroring oneharness/internal/tools.ScheduleTool @0x1423e8680).
type ScheduledTask struct {
	ID              string    `json:"id"`
	ConversationID  string    `json:"conversationId"`
	Prompt          string    `json:"prompt"`
	DurationSeconds int       `json:"durationSeconds,omitempty"`
	CronExpression  string    `json:"cronExpression,omitempty"`
	TimerCondition  string    `json:"timerCondition,omitempty"` // "never", "any", or sender conversationId
	MaxIterations   int       `json:"maxIterations,omitempty"`  // 0 = unlimited for cron
	ExactTiming     bool      `json:"exactTiming,omitempty"`
	IsDaemon        bool      `json:"isDaemon,omitempty"`
	StartedAt       time.Time `json:"startedAt"`
	NextFireAt      time.Time `json:"nextFireAt,omitempty"`
	Iterations      int       `json:"iterations"`

	cron   *CronSchedule
	cancel context.CancelFunc
}

type taskScheduler struct {
	mu        sync.Mutex
	storePath string
	seq       atomic.Uint64
	tasks     map[string]*ScheduledTask // key: task.ID (e.g. "<convID>/sched-1")
	onFire    func(task *ScheduledTask, iteration int)
	onChange  func(conversationID string)
}

func newTaskScheduler(appDataDir string, onFire func(*ScheduledTask, int), onChange func(string)) *taskScheduler {
	storePath := ""
	if appDataDir != "" {
		storePath = filepath.Join(appDataDir, "schedules.json")
	}
	ts := &taskScheduler{
		storePath: storePath,
		tasks:     make(map[string]*ScheduledTask),
		onFire:    onFire,
		onChange:  onChange,
	}
	ts.loadPersistedDaemons()
	return ts
}

func (s *taskScheduler) Close() {
	s.mu.Lock()
	cancels := make([]context.CancelFunc, 0, len(s.tasks))
	for _, t := range s.tasks {
		if t.cancel != nil {
			cancels = append(cancels, t.cancel)
		}
	}
	s.tasks = make(map[string]*ScheduledTask)
	s.mu.Unlock()
	for _, c := range cancels {
		c()
	}
}

func (s *taskScheduler) saveDaemonsLocked() {
	if s.storePath == "" {
		return
	}
	var daemons []*ScheduledTask
	for _, t := range s.tasks {
		if t.IsDaemon && t.CronExpression != "" {
			cp := *t
			cp.cancel = nil
			cp.cron = nil
			daemons = append(daemons, &cp)
		}
	}
	sort.Slice(daemons, func(i, j int) bool { return daemons[i].ID < daemons[j].ID })
	_ = os.MkdirAll(filepath.Dir(s.storePath), 0o755)
	raw, err := json.MarshalIndent(daemons, "", "  ")
	if err == nil {
		_ = os.WriteFile(s.storePath, raw, 0o644)
	}
}

func (s *taskScheduler) loadPersistedDaemons() {
	if s.storePath == "" {
		return
	}
	raw, err := os.ReadFile(s.storePath)
	if err != nil {
		return
	}
	var daemons []*ScheduledTask
	if json.Unmarshal(raw, &daemons) != nil {
		return
	}
	for _, d := range daemons {
		if d == nil || d.ID == "" || d.ConversationID == "" || d.CronExpression == "" || d.Prompt == "" {
			continue
		}
		parsed, err := ParseCron(d.CronExpression)
		if err != nil {
			continue
		}
		d.cron = parsed
		ctx, cancel := context.WithCancel(context.Background())
		d.cancel = cancel
		s.tasks[d.ID] = d
		go s.runCronLoop(ctx, d)
	}
}

// Schedule validates arguments (matching ScheduleArgs.Validate @0x14148c800) and starts
// either a one-shot timer or a 5-field cron schedule.
func (s *taskScheduler) Schedule(conversationID string, args map[string]any) (string, error) {
	prompt := strings.TrimSpace(argString(args, "Prompt", "prompt"))
	if prompt == "" {
		return "", errors.New("Prompt is required")
	}
	durSec := argInt(args, "DurationSeconds", "durationSeconds")
	cronExpr := strings.TrimSpace(argString(args, "CronExpression", "cronExpression"))
	if durSec > 0 && cronExpr != "" {
		return "", errors.New("DurationSeconds and CronExpression are mutually exclusive")
	}
	if durSec <= 0 && cronExpr == "" {
		return "", errors.New("either DurationSeconds (> 0) or CronExpression is required")
	}
	timerCond := strings.TrimSpace(argString(args, "TimerCondition", "timerCondition"))
	if timerCond == "" {
		timerCond = "never"
	}
	maxIter := argInt(args, "MaxIterations", "maxIterations")
	exactTiming, _ := args["ExactTiming"].(bool)
	isDaemon, _ := args["IsDaemon"].(bool)

	var parsedCron *CronSchedule
	if cronExpr != "" {
		var err error
		parsedCron, err = ParseCron(cronExpr)
		if err != nil {
			return "", err
		}
	} else {
		if isDaemon {
			return "", errors.New("IsDaemon is only valid with CronExpression")
		}
		if exactTiming {
			return "", errors.New("ExactTiming is only valid with CronExpression")
		}
	}

	shortID := fmt.Sprintf("sched-%d", s.seq.Add(1))
	fullID := shortID
	if conversationID != "" {
		fullID = conversationID + "/" + shortID
	}
	now := time.Now()
	ctx, cancel := context.WithCancel(context.Background())
	task := &ScheduledTask{
		ID:              fullID,
		ConversationID:  conversationID,
		Prompt:          prompt,
		DurationSeconds: durSec,
		CronExpression:  cronExpr,
		TimerCondition:  timerCond,
		MaxIterations:   maxIter,
		ExactTiming:     exactTiming,
		IsDaemon:        isDaemon,
		StartedAt:       now,
		cron:            parsedCron,
		cancel:          cancel,
	}

	s.mu.Lock()
	s.tasks[fullID] = task
	if isDaemon {
		s.saveDaemonsLocked()
	}
	s.mu.Unlock()

	if parsedCron != nil {
		if nextAt, ok := parsedCron.Next(now); ok {
			s.mu.Lock()
			task.NextFireAt = nextAt
			s.mu.Unlock()
		}
		go s.runCronLoop(ctx, task)
		if s.onChange != nil {
			s.onChange(conversationID)
		}
		return fmt.Sprintf("Scheduled recurring cron task %s (%q, next=%s, isDaemon=%v).",
			fullID, cronExpr, task.NextFireAt.Format(time.RFC3339), isDaemon), nil
	}

	s.mu.Lock()
	task.NextFireAt = now.Add(time.Duration(durSec) * time.Second)
	s.mu.Unlock()
	go s.runTimer(ctx, task)
	if s.onChange != nil {
		s.onChange(conversationID)
	}
	return fmt.Sprintf("Scheduled one-shot timer %s (duration=%ds, condition=%q).", fullID, durSec, timerCond), nil
}

func (s *taskScheduler) runTimer(ctx context.Context, task *ScheduledTask) {
	defer func() {
		s.removeTask(task.ID, task.ConversationID)
	}()
	timer := time.NewTimer(time.Duration(task.DurationSeconds) * time.Second)
	defer timer.Stop()
	select {
	case <-ctx.Done():
		return
	case <-timer.C:
		s.mu.Lock()
		task.Iterations++
		iter := task.Iterations
		s.mu.Unlock()
		if s.onFire != nil {
			s.onFire(task, iter)
		}
	}
}

// cronJitter mirrors ScheduleTool.cronJitter (@0x1423eb180): returns deterministic small
// jitter up to 10% of interval (capped at 30s) when ExactTiming is false.
func cronJitter(taskID string, interval time.Duration, exact bool) time.Duration {
	if exact || interval <= 0 {
		return 0
	}
	maxJitter := interval / 10
	if maxJitter > 30*time.Second {
		maxJitter = 30 * time.Second
	}
	if maxJitter < time.Second {
		return 0
	}
	h := fnv.New64a()
	_, _ = h.Write([]byte(taskID))
	return time.Duration(h.Sum64() % uint64(maxJitter))
}

func (s *taskScheduler) runCronLoop(ctx context.Context, task *ScheduledTask) {
	defer func() {
		s.removeTask(task.ID, task.ConversationID)
	}()
	for {
		now := time.Now()
		nextAt, ok := task.cron.Next(now)
		if !ok {
			return
		}
		interval := nextAt.Sub(now)
		jitter := cronJitter(task.ID, interval, task.ExactTiming)
		fireAt := nextAt.Add(jitter)
		wait := time.Until(fireAt)
		if wait < 0 {
			wait = 0
		}
		s.mu.Lock()
		task.NextFireAt = fireAt
		s.mu.Unlock()

		timer := time.NewTimer(wait)
		select {
		case <-ctx.Done():
			timer.Stop()
			return
		case <-timer.C:
			s.mu.Lock()
			task.Iterations++
			iter := task.Iterations
			maxIter := task.MaxIterations
			s.mu.Unlock()
			if s.onFire != nil {
				s.onFire(task, iter)
			}
			if maxIter > 0 && iter >= maxIter {
				return
			}
		}
	}
}

func (s *taskScheduler) removeTask(id, convID string) {
	s.mu.Lock()
	t, existed := s.tasks[id]
	if existed {
		delete(s.tasks, id)
		if t.IsDaemon {
			s.saveDaemonsLocked()
		}
	}
	s.mu.Unlock()
	if existed && s.onChange != nil {
		s.onChange(convID)
	}
}

// NotifyMessage cancels any active one-shot timers on recipientID whose TimerCondition
// matches senderID ("any" or exact senderID).
func (s *taskScheduler) NotifyMessage(recipientID, senderID string) {
	if recipientID == "" {
		return
	}
	s.mu.Lock()
	var toCancel []*ScheduledTask
	for _, t := range s.tasks {
		if t.ConversationID != recipientID || t.CronExpression != "" {
			continue
		}
		cond := t.TimerCondition
		if cond == "any" || (cond != "" && cond != "never" && cond == senderID) {
			toCancel = append(toCancel, t)
		}
	}
	s.mu.Unlock()
	for _, t := range toCancel {
		if t.cancel != nil {
			t.cancel()
		}
	}
}

// CancelConversation cancels all non-daemon schedules belonging to conversationID.
func (s *taskScheduler) CancelConversation(conversationID string, includeDaemons bool) {
	s.mu.Lock()
	var toCancel []*ScheduledTask
	for _, t := range s.tasks {
		if t.ConversationID == conversationID && (includeDaemons || !t.IsDaemon) {
			toCancel = append(toCancel, t)
		}
	}
	s.mu.Unlock()
	for _, t := range toCancel {
		if t.cancel != nil {
			t.cancel()
		}
	}
}

func (s *taskScheduler) lookupLocked(convID, rawID string) (*ScheduledTask, bool) {
	if t, ok := s.tasks[rawID]; ok && (convID == "" || t.ConversationID == convID) {
		return t, true
	}
	if convID != "" {
		if t, ok := s.tasks[convID+"/"+rawID]; ok {
			return t, true
		}
	}
	return nil, false
}

// Manage handles manage_task actions ("list", "status", "kill") for active schedules.
func (s *taskScheduler) Manage(convID, action, taskID string) (string, bool, error) {
	switch strings.ToLower(strings.TrimSpace(action)) {
	case "list":
		s.mu.Lock()
		var list []*ScheduledTask
		for _, t := range s.tasks {
			if convID == "" || t.ConversationID == convID {
				cp := *t
				list = append(list, &cp)
			}
		}
		s.mu.Unlock()
		sort.Slice(list, func(i, j int) bool { return list[i].StartedAt.Before(list[j].StartedAt) })
		if len(list) == 0 {
			return "", true, nil
		}
		var sb strings.Builder
		for _, t := range list {
			kind := fmt.Sprintf("timer(%ds)", t.DurationSeconds)
			if t.CronExpression != "" {
				kind = fmt.Sprintf("cron(%q)", t.CronExpression)
			}
			daemonTag := ""
			if t.IsDaemon {
				daemonTag = " [daemon]"
			}
			fmt.Fprintf(&sb, "%s | SCHEDULED %s%s | next=%s | %s\n",
				t.ID, kind, daemonTag, t.NextFireAt.Format(time.RFC3339), truncateStr(t.Prompt, 80))
		}
		return strings.TrimRight(sb.String(), "\n"), true, nil

	case "status":
		s.mu.Lock()
		t, ok := s.lookupLocked(convID, taskID)
		var cp ScheduledTask
		if ok {
			cp = *t
		}
		s.mu.Unlock()
		if !ok {
			return "", false, nil
		}
		return fmt.Sprintf("Task: %s\nStatus: SCHEDULED\nCron: %q\nDurationSeconds: %d\nIsDaemon: %v\nIterations: %d\nNextFireAt: %s\nPrompt: %s",
			cp.ID, cp.CronExpression, cp.DurationSeconds, cp.IsDaemon, cp.Iterations, cp.NextFireAt.Format(time.RFC3339), cp.Prompt), true, nil

	case "kill":
		s.mu.Lock()
		t, ok := s.lookupLocked(convID, taskID)
		var cancelFn context.CancelFunc
		var id string
		if ok {
			cancelFn = t.cancel
			id = t.ID
		}
		s.mu.Unlock()
		if !ok {
			return "", false, nil
		}
		if cancelFn != nil {
			cancelFn()
		}
		s.removeTask(id, convID)
		return fmt.Sprintf("Schedule %s cancelled.", id), true, nil
	}
	return "", false, nil
}

func (s *taskScheduler) Snapshots(convID string) []*lspb.RunningBackgroundTask {
	s.mu.Lock()
	defer s.mu.Unlock()
	var out []*lspb.RunningBackgroundTask
	for _, t := range s.tasks {
		if convID != "" && t.ConversationID != convID {
			continue
		}
		summary := fmt.Sprintf("Timer (%ds)", t.DurationSeconds)
		if t.CronExpression != "" {
			summary = fmt.Sprintf("Cron (%s)", t.CronExpression)
		}
		out = append(out, &lspb.RunningBackgroundTask{
			ConversationId: t.ConversationID,
			Task: &cortexpb.TaskSnapshot{
				TaskId:      t.ID,
				ToolName:    "schedule",
				ToolSummary: summary,
				Description: truncateStr(t.Prompt, 200),
				StartTime:   timestamppb.New(t.StartedAt),
				IsDaemon:    t.IsDaemon,
			},
		})
	}
	return out
}

// ListRunningBackgroundTasks aggregates all active background shell tasks and schedules
// across all conversations (mirroring Server.ListBackgroundTasks @0x143a3ac40).
func (m *Manager) ListRunningBackgroundTasks() []*lspb.RunningBackgroundTask {
	var out []*lspb.RunningBackgroundTask
	m.mu.RLock()
	convs := make([]*Conversation, 0, len(m.convs))
	for _, c := range m.convs {
		convs = append(convs, c)
	}
	sched := m.scheduler
	m.mu.RUnlock()

	for _, c := range convs {
		out = append(out, m.conversationShellTasks(c)...)
	}
	if sched != nil {
		out = append(out, sched.Snapshots("")...)
	}
	sort.Slice(out, func(i, j int) bool {
		ti := out[i].GetTask().GetStartTime().AsTime()
		tj := out[j].GetTask().GetStartTime().AsTime()
		return ti.Before(tj)
	})
	return out
}

func (m *Manager) conversationShellTasks(c *Conversation) []*lspb.RunningBackgroundTask {
	if c == nil {
		return nil
	}
	c.cancelMu.Lock()
	ex := c.executor
	c.cancelMu.Unlock()
	if ex == nil {
		return nil
	}
	active := ex.ActiveTasks()
	out := make([]*lspb.RunningBackgroundTask, 0, len(active))
	for _, t := range active {
		logURI := ""
		if t.LogPath != "" {
			logURI = pathToFileURI(t.LogPath)
		}
		summary := t.Summary
		if summary == "" {
			summary = truncateStr(t.CommandLine, 60)
		}
		out = append(out, &lspb.RunningBackgroundTask{
			ConversationId: c.ID,
			Task: &cortexpb.TaskSnapshot{
				TaskId:      c.ID + "/" + t.ID,
				ToolName:    "run_command",
				ToolSummary: summary,
				Description: t.CommandLine,
				StartTime:   timestamppb.New(t.StartedAt),
				LogUri:      logURI,
				IsDaemon:    t.IsDaemon,
			},
		})
	}
	return out
}

// buildBackgroundTasksUpdateJSON builds AgentStateUpdate.backgroundTasksUpdate for one conversation.
func (m *Manager) buildBackgroundTasksUpdateJSON(c *Conversation) map[string]any {
	if c == nil {
		return nil
	}
	tasks := m.conversationShellTasks(c)
	if m.scheduler != nil {
		tasks = append(tasks, m.scheduler.Snapshots(c.ID)...)
	}
	indices := make([]int, len(tasks))
	items := make([]map[string]any, len(tasks))
	for i, rt := range tasks {
		indices[i] = i
		ts := rt.GetTask()
		item := map[string]any{
			"taskId":      ts.GetTaskId(),
			"toolName":    ts.GetToolName(),
			"toolSummary": ts.GetToolSummary(),
			"description": ts.GetDescription(),
			"startTime":   ts.GetStartTime().AsTime().UTC().Format(time.RFC3339Nano),
			"isDaemon":    ts.GetIsDaemon(),
		}
		if ts.GetLogUri() != "" {
			item["logUri"] = ts.GetLogUri()
		}
		items[i] = item
	}
	return map[string]any{
		"indices":         indices,
		"backgroundTasks": items,
		"totalLength":     len(items),
	}
}

func (m *Manager) handleBackgroundTaskEvent(conv *Conversation, task *localtools.BackgroundTask, event, output string, exitCode int, err error) {
	if conv == nil || task == nil {
		return
	}
	m.broadcastConversation(conv)
	fullTaskID := conv.ID + "/" + task.ID
	logLine := ""
	if task.LogPath != "" {
		logLine = fmt.Sprintf("\n\nLog: %s", pathToFileURI(task.LogPath))
	}
	tail := output
	if len(tail) > 8192 {
		tail = "...<truncated>\n" + tail[len(tail)-8192:]
	}

	switch event {
	case "completed":
		body := fmt.Sprintf("Task id %q finished with result:\nCommand exited with code %d.\n\nCommand output:\n%s%s",
			fullTaskID, exitCode, tail, logLine)
		if err != nil && exitCode == 0 {
			body = fmt.Sprintf("Task id %q finished with error: %v\n\nCommand output:\n%s%s",
				fullTaskID, err, tail, logLine)
		}
		go func() {
			_ = m.deliverAgentMessage(conv.ID, fullTaskID, task.Summary, "background_task", body)
		}()
	case "timeout":
		body := fmt.Sprintf("Task id %q is still running after %ds (NotificationTimeoutSeconds).\nRecent output:\n%s%s",
			fullTaskID, task.NotificationTimeoutSeconds, tail, logLine)
		go func() {
			_ = m.deliverAgentMessage(conv.ID, fullTaskID, task.Summary, "background_task", body)
		}()
	}
}

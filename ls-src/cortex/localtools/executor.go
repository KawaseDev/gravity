package localtools

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"os"
	"os/exec"
	"path/filepath"
	"sort"
	"strings"
	"sync"
	"sync/atomic"
	"time"
	"unicode/utf8"
)

func sanitizeUTF8(s string) string {
	if utf8.ValidString(s) {
		return s
	}
	return strings.ToValidUTF8(s, "\uFFFD")
}

const (
	maxReadLines = 800
	maxReadBytes = 46080
)

// FileDiff records a file modification performed by write_file or edit_file.
type FileDiff struct {
	Path           string `json:"path"`
	OldText        string `json:"oldText"`
	NewText        string `json:"newText"`
	Created        bool   `json:"created,omitempty"`
	IsArtifactFile bool   `json:"isArtifactFile,omitempty"`
	Timestamp      string `json:"timestamp"`
}

// ExecResult holds the output and side effects of executing a single tool call.
type ExecResult struct {
	Output          string
	IsError         bool
	FileDiff        *FileDiff
	Media           []MediaAttachment
	IsArtifactFile  bool
	ArtifactVersion int32
	ArtifactMeta    *ArtifactMetadata
	TaskID          string
	ExitCode        int
	Background      bool
	EndTurn         bool // true when tool (e.g. swarm_wait) parks the agent and ends the turn immediately
	StepMeta        any  // optional structured metadata for typed UI step rendering
}

// ApprovalFunc optionally gates dangerous tools (e.g., run_command or writes outside workspace).
// Returning nil approves the call; returning a non-nil error rejects it.
type ApprovalFunc func(ctx context.Context, toolName string, args map[string]any) error

// ExternalToolHandler handles dynamically registered tools (such as MCP tools).
type ExternalToolHandler func(ctx context.Context, toolName string, args map[string]any) (string, error)

// BackgroundTask represents a running or completed shell command started by run_command.
type BackgroundTask struct {
	ID                         string
	CommandLine                string
	Summary                    string
	StartedAt                  time.Time
	IsDaemon                   bool
	NotificationTimeoutSeconds int
	LogPath                    string
	cmd                        *exec.Cmd
	stdin                      io.WriteCloser

	mu           sync.Mutex
	buf          bytes.Buffer
	logFile      *os.File
	done         chan struct{}
	exitCode     int
	err          error
	finished     bool
	backgrounded bool
	timeoutTimer *time.Timer
	subs         map[chan string]struct{}
}

func (t *BackgroundTask) appendOutput(chunk string) {
	t.mu.Lock()
	t.buf.WriteString(chunk)
	if t.logFile != nil {
		_, _ = t.logFile.WriteString(chunk)
	}
	for ch := range t.subs {
		select {
		case ch <- chunk:
		default:
		}
	}
	t.mu.Unlock()
}

// Subscribe returns a channel receiving live output chunks and an unsubscribe func.
func (t *BackgroundTask) Subscribe() (<-chan string, func()) {
	ch := make(chan string, 64)
	t.mu.Lock()
	if t.subs == nil {
		t.subs = make(map[chan string]struct{})
	}
	if t.buf.Len() > 0 {
		ch <- t.buf.String()
	}
	t.subs[ch] = struct{}{}
	t.mu.Unlock()
	return ch, func() {
		t.mu.Lock()
		delete(t.subs, ch)
		t.mu.Unlock()
	}
}

// Snapshot returns the current accumulated output, completion state, and exit code.
func (t *BackgroundTask) Snapshot() (output string, finished bool, exitCode int, err error) {
	t.mu.Lock()
	defer t.mu.Unlock()
	return t.buf.String(), t.finished, t.exitCode, t.err
}

// Kill terminates the background task process tree if still running.
func (t *BackgroundTask) Kill() error {
	t.mu.Lock()
	finished := t.finished
	cmd := t.cmd
	t.mu.Unlock()
	if finished || cmd == nil || cmd.Process == nil {
		return nil
	}
	return killProcessTree(cmd)
}

type taskOutputWriter struct {
	task *BackgroundTask
}

func (w taskOutputWriter) Write(p []byte) (int, error) {
	w.task.appendOutput(string(p))
	return len(p), nil
}

// Executor runs Antigravity's local workspace tools (Turbo-first, multi-OS, zero OS sandboxing).
type Executor struct {
	AllowedRoots              []string
	ReadFileSandboxRoots      []string // when non-empty, read_file is restricted strictly to these dirs (e.g. browser_sandbox)
	ReadFileDeniedRoots       []string // directories explicitly denied from read_file (e.g. browser_sandbox/uploads)
	WorkDir                   string
	AllowApprovedOutsideRoots bool
	AllowedTools              map[string]bool // when non-nil, only tools present with true may execute
	BrainBaseDir              string          // <appDataDir>/brain
	ArtifactDir               string          // <appDataDir>/brain/<conversationID>
	RootArtifactDir           string          // <appDataDir>/brain/<rootConversationID>
	ApproveFn                 ApprovalFunc
	ExternalFn                ExternalToolHandler
	AskUserFn                 func(ctx context.Context, questions any) (string, error)
	SearchWebFn               func(ctx context.Context, query, domain string) (string, error)
	GenerateImageFn           func(ctx context.Context, prompt, imageName, aspectRatio string, imagePaths []string) (string, error)
	SwarmFn                   func(ctx context.Context, args map[string]any) (ExecResult, error)
	PostMessageFn             func(ctx context.Context, args map[string]any) (string, error)
	ReadBoardFn               func(ctx context.Context, args map[string]any) (string, error)
	SwarmWaitFn               func(ctx context.Context, args map[string]any) (ExecResult, error)
	SendMessageFn             func(ctx context.Context, recipient, message string) (ExecResult, error)
	ScheduleFn                func(ctx context.Context, args map[string]any) (string, error)
	ManageScheduleFn          func(ctx context.Context, action, taskID string) (string, bool, error)
	OnTaskEventFn             func(task *BackgroundTask, event string, output string, exitCode int, err error)
	BrowserFn                 func(ctx context.Context, args map[string]any) (ExecResult, error)
	SubagentFn                func(ctx context.Context, toolName string, args map[string]any) (ExecResult, error)
	SearchMarketplaceFn       func(ctx context.Context, queries []string, kind string, limit int) (string, error)
	ListPluginAccountsFn      func(ctx context.Context) (string, error)
	ListResourcesFn           func(ctx context.Context, serverName string) (string, error)
	ReadResourceFn            func(ctx context.Context, serverName, uri string) (string, error)
	UpdateFocusFn             func(ctx context.Context, focus string) (string, error)
	UpdateStepsFn             func(ctx context.Context, steps any) (string, error)

	taskSeq atomic.Uint64
	mu      sync.Mutex
	tasks   map[string]*BackgroundTask
}

// NewExecutor creates a clean-room workspace tool executor rooted at workDir.
func NewExecutor(workDir string, allowedRoots ...string) *Executor {
	roots := make([]string, 0, len(allowedRoots)+1)
	if workDir != "" {
		if abs, err := filepath.Abs(workDir); err == nil {
			workDir = abs
			roots = append(roots, abs)
		}
	}
	for _, r := range allowedRoots {
		if r == "" {
			continue
		}
		if abs, err := filepath.Abs(r); err == nil {
			roots = append(roots, abs)
		}
	}
	return &Executor{
		AllowedRoots: roots,
		WorkDir:      workDir,
		tasks:        make(map[string]*BackgroundTask),
	}
}

// GetTask looks up a background task by ID (used by StreamTerminalShellCommand).
func (e *Executor) GetTask(id string) (*BackgroundTask, bool) {
	e.mu.Lock()
	defer e.mu.Unlock()
	t, ok := e.tasks[id]
	return t, ok
}

// ActiveTasks returns all currently running background shell tasks owned by this executor.
func (e *Executor) ActiveTasks() []*BackgroundTask {
	e.mu.Lock()
	defer e.mu.Unlock()
	var out []*BackgroundTask
	for _, t := range e.tasks {
		t.mu.Lock()
		running := !t.finished
		t.mu.Unlock()
		if running {
			out = append(out, t)
		}
	}
	sort.Slice(out, func(i, j int) bool { return out[i].StartedAt.Before(out[j].StartedAt) })
	return out
}

// Close kills any still-running background tasks owned by this executor.
func (e *Executor) Close() {
	e.mu.Lock()
	tasks := make([]*BackgroundTask, 0, len(e.tasks))
	for _, t := range e.tasks {
		tasks = append(tasks, t)
	}
	e.mu.Unlock()
	for _, t := range tasks {
		_ = t.Kill()
	}
}

// Execute dispatches a tool call by name and JSON arguments string.
func (e *Executor) Execute(ctx context.Context, toolName string, argsJSON string) ExecResult {
	var args map[string]any
	if strings.TrimSpace(argsJSON) != "" {
		if err := json.Unmarshal([]byte(argsJSON), &args); err != nil {
			return ExecResult{
				Output:  fmt.Sprintf("Error parsing arguments for %s: %v", toolName, err),
				IsError: true,
			}
		}
	}
	if args == nil {
		args = map[string]any{}
	}
	return e.ExecuteMap(ctx, toolName, args)
}

// ExecuteMap dispatches a tool call with pre-parsed argument map.
func (e *Executor) ExecuteMap(ctx context.Context, toolName string, args map[string]any) ExecResult {
	res := e.executeMap(ctx, toolName, args)
	res.Output = sanitizeUTF8(res.Output)
	return res
}

func (e *Executor) executeMap(ctx context.Context, toolName string, args map[string]any) ExecResult {
	if e.AllowedTools != nil && !e.AllowedTools[toolName] {
		return ExecResult{
			Output:  fmt.Sprintf("Tool %q is not enabled for this agent.", toolName),
			IsError: true,
		}
	}
	isExternalMCP := toolName != "read_file" && toolName != "write_file" && toolName != "edit_file" &&
		toolName != "run_command" && toolName != "manage_task" && toolName != "ask_question" &&
		toolName != "send_message" && toolName != "schedule" && toolName != "swarm" &&
		toolName != "post_message" && toolName != "read_board" && toolName != "swarm_wait" &&
		toolName != "define_subagent" && toolName != "invoke_subagent" && toolName != "manage_subagents" &&
		toolName != "webview_browser" &&
		toolName != "search_web" && toolName != "generate_image" &&
		toolName != "search_marketplace" && toolName != "list_plugin_accounts" &&
		toolName != "list_resources" && toolName != "read_resource" &&
		toolName != "update_focus" && toolName != "update_steps" && e.ExternalFn != nil
	if e.ApproveFn != nil && (toolName == "run_command" || toolName == "read_file" || toolName == "write_file" || toolName == "edit_file" || isExternalMCP) {
		if err := e.ApproveFn(ctx, toolName, args); err != nil {
			return ExecResult{Output: fmt.Sprintf("Rejected by user/policy: %v", err), IsError: true}
		}
	}

	switch toolName {
	case "read_file":
		return e.execReadFile(args)
	case "write_file":
		return e.execWriteFile(args)
	case "edit_file":
		return e.execEditFile(args)
	case "run_command":
		return e.execRunCommand(ctx, args)
	case "manage_task":
		return e.execManageTask(ctx, args)
	case "ask_question":
		if e.AskUserFn != nil {
			ans, err := e.AskUserFn(ctx, args["questions"])
			if err != nil {
				return ExecResult{Output: fmt.Sprintf("ask_question error: %v", err), IsError: true}
			}
			return ExecResult{Output: ans}
		}
		return ExecResult{Output: "No interactive user responder configured."}
	case "send_message":
		if e.SendMessageFn != nil {
			res, err := e.SendMessageFn(ctx, strArg(args, "Recipient"), strArg(args, "Message"))
			if err != nil {
				return ExecResult{Output: fmt.Sprintf("send_message error: %v", err), IsError: true}
			}
			return res
		}
		return ExecResult{Output: fmt.Sprintf("Message queued for recipient %q.", strArg(args, "Recipient"))}
	case "schedule":
		if e.ScheduleFn != nil {
			out, err := e.ScheduleFn(ctx, args)
			if err != nil {
				return ExecResult{Output: fmt.Sprintf("schedule error: %v", err), IsError: true}
			}
			return ExecResult{Output: out}
		}
		return ExecResult{Output: fmt.Sprintf("Schedule registered for prompt %q.", strArg(args, "Prompt"))}
	case "swarm":
		if e.SwarmFn != nil {
			res, err := e.SwarmFn(ctx, args)
			if err != nil {
				return ExecResult{Output: fmt.Sprintf("swarm error: %v", err), IsError: true}
			}
			return res
		}
		return ExecResult{Output: "Swarm manager not configured.", IsError: true}
	case "post_message":
		if e.PostMessageFn != nil {
			out, err := e.PostMessageFn(ctx, args)
			if err != nil {
				return ExecResult{Output: fmt.Sprintf("post_message error: %v", err), IsError: true}
			}
			return ExecResult{Output: out}
		}
		return ExecResult{Output: "Swarm message board not configured.", IsError: true}
	case "read_board":
		if e.ReadBoardFn != nil {
			out, err := e.ReadBoardFn(ctx, args)
			if err != nil {
				return ExecResult{Output: fmt.Sprintf("read_board error: %v", err), IsError: true}
			}
			return ExecResult{Output: out}
		}
		return ExecResult{Output: "Swarm message board not configured.", IsError: true}
	case "swarm_wait":
		if e.SwarmWaitFn != nil {
			res, err := e.SwarmWaitFn(ctx, args)
			if err != nil {
				return ExecResult{Output: fmt.Sprintf("swarm_wait error: %v", err), IsError: true}
			}
			return res
		}
		return ExecResult{Output: "Swarm wait not configured.", IsError: true}
	case "define_subagent", "invoke_subagent", "manage_subagents":
		if e.SubagentFn != nil {
			res, err := e.SubagentFn(ctx, toolName, args)
			if err != nil {
				return ExecResult{Output: fmt.Sprintf("%s error: %v", toolName, err), IsError: true}
			}
			return res
		}
		return ExecResult{Output: "Subagent manager not configured.", IsError: true}
	case "webview_browser":
		if e.BrowserFn != nil {
			res, err := e.BrowserFn(ctx, args)
			if err != nil {
				return ExecResult{Output: fmt.Sprintf("webview_browser error: %v", err), IsError: true}
			}
			return res
		}
		return ExecResult{Output: "Built-in webview browser broker not configured.", IsError: true}
	case "search_web":
		if e.SearchWebFn != nil {
			out, err := e.SearchWebFn(ctx, strArg(args, "query"), strArg(args, "domain"))
			if err != nil {
				return ExecResult{Output: fmt.Sprintf("search_web error: %v", err), IsError: true}
			}
			return ExecResult{Output: out}
		}
		return ExecResult{Output: fmt.Sprintf("Offline mode: web search unavailable for query %q.", strArg(args, "query"))}
	case "generate_image":
		if e.GenerateImageFn != nil {
			var paths []string
			if raw, ok := args["ImagePaths"].([]any); ok {
				for _, p := range raw {
					if s, ok := p.(string); ok {
						paths = append(paths, s)
					}
				}
			}
			out, err := e.GenerateImageFn(ctx, strArg(args, "Prompt"), strArg(args, "ImageName"), strArg(args, "AspectRatio"), paths)
			if err != nil {
				return ExecResult{Output: fmt.Sprintf("generate_image error: %v", err), IsError: true}
			}
			return ExecResult{Output: out}
		}
		return ExecResult{Output: fmt.Sprintf("Offline mode: image generation unavailable for %q.", strArg(args, "ImageName"))}
	case "search_marketplace":
		if e.SearchMarketplaceFn != nil {
			var queries []string
			if raw, ok := args["queries"].([]any); ok {
				for _, q := range raw {
					if s, ok := q.(string); ok && strings.TrimSpace(s) != "" {
						queries = append(queries, strings.TrimSpace(s))
					}
				}
			}
			kind := strArg(args, "kind")
			limit := intArg(args, "limit", 5)
			out, err := e.SearchMarketplaceFn(ctx, queries, kind, limit)
			if err != nil {
				return ExecResult{Output: fmt.Sprintf("search_marketplace error: %v", err), IsError: true}
			}
			return ExecResult{Output: out}
		}
		return ExecResult{Output: "Marketplace search not configured.", IsError: true}
	case "list_plugin_accounts":
		if e.ListPluginAccountsFn != nil {
			out, err := e.ListPluginAccountsFn(ctx)
			if err != nil {
				return ExecResult{Output: fmt.Sprintf("list_plugin_accounts error: %v", err), IsError: true}
			}
			return ExecResult{Output: out}
		}
		return ExecResult{Output: `{"providers":[]}`}
	case "list_resources":
		if e.ListResourcesFn != nil {
			out, err := e.ListResourcesFn(ctx, strArg(args, "ServerName"))
			if err != nil {
				return ExecResult{Output: fmt.Sprintf("list_resources error: %v", err), IsError: true}
			}
			return ExecResult{Output: out}
		}
		return ExecResult{Output: "[]"}
	case "read_resource":
		if e.ReadResourceFn != nil {
			out, err := e.ReadResourceFn(ctx, strArg(args, "ServerName"), strArg(args, "Uri"))
			if err != nil {
				return ExecResult{Output: fmt.Sprintf("read_resource error: %v", err), IsError: true}
			}
			return ExecResult{Output: out}
		}
		return ExecResult{Output: "MCP resource reader not configured.", IsError: true}
	case "update_focus":
		if e.UpdateFocusFn != nil {
			out, err := e.UpdateFocusFn(ctx, strArg(args, "focus"))
			if err != nil {
				return ExecResult{Output: fmt.Sprintf("update_focus error: %v", err), IsError: true}
			}
			return ExecResult{Output: out}
		}
		return ExecResult{Output: "OK"}
	case "update_steps":
		if e.UpdateStepsFn != nil {
			out, err := e.UpdateStepsFn(ctx, args["steps"])
			if err != nil {
				return ExecResult{Output: fmt.Sprintf("update_steps error: %v", err), IsError: true}
			}
			return ExecResult{Output: out}
		}
		return ExecResult{Output: "OK"}
	default:
		if e.ExternalFn != nil {
			out, err := e.ExternalFn(ctx, toolName, args)
			if err != nil {
				return ExecResult{Output: fmt.Sprintf("Tool %s error: %v", toolName, err), IsError: true}
			}
			return ExecResult{Output: out}
		}
		return ExecResult{Output: fmt.Sprintf("Unknown tool: %s", toolName), IsError: true}
	}
}

func (e *Executor) resolvePath(raw string) (string, error) {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return "", errors.New("Path is required")
	}
	abs := raw
	if !filepath.IsAbs(abs) && e.WorkDir != "" {
		abs = filepath.Join(e.WorkDir, abs)
	}
	abs, err := filepath.Abs(abs)
	if err != nil {
		return "", err
	}
	if e.AllowApprovedOutsideRoots || len(e.AllowedRoots) == 0 {
		return filepath.Clean(abs), nil
	}
	cleanTarget := filepath.Clean(abs)
	if pathWithinDir(cleanTarget, e.ArtifactDir) || (e.RootArtifactDir != "" && pathWithinDir(cleanTarget, e.RootArtifactDir)) {
		return cleanTarget, nil
	}
	for _, root := range e.AllowedRoots {
		cleanRoot := filepath.Clean(root)
		rel, err := filepath.Rel(cleanRoot, cleanTarget)
		if err == nil && rel != ".." && !strings.HasPrefix(rel, ".."+string(filepath.Separator)) {
			return cleanTarget, nil
		}
	}
	return "", fmt.Errorf("path %q is outside allowed workspace roots", abs)
}

func (e *Executor) execReadFile(args map[string]any) ExecResult {
	created := time.Now().Format(time.RFC3339)
	rawPath := strArg(args, "Path")
	var path string
	var err error
	if len(e.ReadFileSandboxRoots) > 0 {
		if rawPath == "" {
			return ExecResult{Output: "Error: Path is required", IsError: true}
		}
		abs, aerr := filepath.Abs(rawPath)
		if aerr != nil {
			return ExecResult{Output: fmt.Sprintf("Error: %v", aerr), IsError: true}
		}
		clean := filepath.Clean(abs)
		for _, denied := range e.ReadFileDeniedRoots {
			if pathWithinDir(clean, denied) {
				return ExecResult{Output: fmt.Sprintf("Error: path %q cannot be read via read_file (uploads directory is write-only for browser upload staging)", clean), IsError: true}
			}
		}
		allowed := false
		for _, root := range e.ReadFileSandboxRoots {
			if pathWithinDir(clean, root) {
				allowed = true
				break
			}
		}
		if !allowed {
			return ExecResult{Output: fmt.Sprintf("Error: path %q is outside allowed browser_sandbox read directories", clean), IsError: true}
		}
		path = clean
	} else {
		path, err = e.resolvePath(rawPath)
		if err != nil {
			return ExecResult{Output: fmt.Sprintf("Error: %v", err), IsError: true}
		}
	}
	data, err := os.ReadFile(path)
	if err != nil {
		return ExecResult{Output: fmt.Sprintf("Error reading %s: %v", path, err), IsError: true}
	}
	completed := time.Now().Format(time.RFC3339)

	if mime, isBin := detectMediaMIMEType(path, data); isBin {
		if !isSupportedMultimodalMIME(mime) {
			return ExecResult{
				Output:  fmt.Sprintf("file %q appears to be a binary file (%s, %d bytes) and cannot be read as text", path, mime, len(data)),
				IsError: true,
			}
		}
		if err := ValidateBinaryMedia(mime, data); err != nil {
			return ExecResult{
				Output:  fmt.Sprintf("file %q (%s, %d bytes) cannot be read: %v", path, mime, len(data), err),
				IsError: true,
			}
		}
		return ExecResult{
			Output: fmt.Sprintf("Created At: %s\nCompleted At: %s\nAttached %s file %s (%d bytes).", created, completed, mime, path, len(data)),
			Media: []MediaAttachment{{
				MIMEType: mime,
				Data:     data,
			}},
		}
	}

	text := strings.ReplaceAll(string(data), "\r\n", "\n")
	lines := strings.Split(text, "\n")
	// Drop trailing empty line from final newline (matching official read_file line counting).
	if len(lines) > 0 && lines[len(lines)-1] == "" {
		lines = lines[:len(lines)-1]
	}
	totalLines := len(lines)
	if totalLines == 0 {
		return ExecResult{
			Output: fmt.Sprintf("Created At: %s\nCompleted At: %s\nShowing lines 0-0 of 0", created, completed),
		}
	}

	startLine := intArg(args, "StartLine", 1)
	if startLine < 1 {
		startLine = 1
	}
	if startLine > totalLines {
		startLine = totalLines
	}
	endLine := intArg(args, "EndLine", totalLines)
	if endLine < startLine {
		endLine = startLine
	}
	if endLine > totalLines {
		endLine = totalLines
	}
	if endLine-startLine+1 > maxReadLines {
		endLine = startLine + maxReadLines - 1
	}

	var body strings.Builder
	actualEnd := startLine - 1
	byteOffset := intArg(args, "ByteOffset", 0)
	var rawBuf strings.Builder
	for i := startLine; i <= endLine; i++ {
		if rawBuf.Len() > 0 {
			rawBuf.WriteByte('\n')
		}
		fmt.Fprintf(&rawBuf, "%d: %s", i, lines[i-1])
		actualEnd = i
	}
	rendered := rawBuf.String()
	if byteOffset > 0 {
		if byteOffset >= len(rendered) {
			rendered = ""
		} else {
			rendered = rendered[byteOffset:]
		}
	}
	if len(rendered) > maxReadBytes {
		rendered = rendered[:maxReadBytes]
	}

	fmt.Fprintf(&body, "Created At: %s\nCompleted At: %s\nShowing lines %d-%d of %d",
		created, completed, startLine, actualEnd, totalLines)
	if rendered != "" {
		body.WriteByte('\n')
		body.WriteString(rendered)
	}
	return ExecResult{Output: body.String()}
}

func (e *Executor) execWriteFile(args map[string]any) ExecResult {
	path, err := e.resolvePath(strArg(args, "Path"))
	if err != nil {
		return ExecResult{Output: fmt.Sprintf("Error: %v", err), IsError: true}
	}
	reqMeta, _ := ParseArtifactMetadataArg(args)
	isArtifact, artErr := ValidateArtifactEdit(path, reqMeta, e.BrainBaseDir, e.ArtifactDir, e.RootArtifactDir)
	if artErr != nil {
		return ExecResult{Output: artErr.Error(), IsError: true}
	}

	content := strArg(args, "Content")
	overwrite := boolArg(args, "Overwrite")
	appendMode := boolArg(args, "Append")
	if overwrite && appendMode {
		return ExecResult{Output: "Error: Append and Overwrite cannot both be true", IsError: true}
	}

	var oldText string
	created := true
	if existing, err := os.ReadFile(path); err == nil {
		created = false
		oldText = string(existing)
		if !overwrite && !appendMode {
			return ExecResult{Output: fmt.Sprintf("Error: file %s already exists (set Overwrite=true or Append=true)", path), IsError: true}
		}
	}

	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		return ExecResult{Output: fmt.Sprintf("Error creating parent dir: %v", err), IsError: true}
	}
	newText := content
	if appendMode {
		newText = oldText + content
	}
	if err := os.WriteFile(path, []byte(newText), 0o644); err != nil {
		return ExecResult{Output: fmt.Sprintf("Error writing %s: %v", path, err), IsError: true}
	}

	var savedMeta *ArtifactMetadata
	var artVer int32
	if isArtifact && !IsSkippedArtifactSubpath(path) {
		if m, merr := UpdateArtifactMetadataFile(path, reqMeta, created); merr == nil && m != nil {
			savedMeta = m
			artVer = int32(m.Version)
		}
	}

	outMsg := fmt.Sprintf("Wrote %d bytes to %s.", len(newText), path)
	if savedMeta != nil {
		outMsg = fmt.Sprintf("Wrote artifact %s (%d bytes, version %d).", path, len(newText), savedMeta.Version)
	}
	return ExecResult{
		Output:          outMsg,
		IsArtifactFile:  isArtifact && !IsSkippedArtifactSubpath(path),
		ArtifactVersion: artVer,
		ArtifactMeta:    savedMeta,
		FileDiff: &FileDiff{
			Path:           path,
			OldText:        oldText,
			NewText:        newText,
			Created:        created,
			IsArtifactFile: isArtifact && !IsSkippedArtifactSubpath(path),
			Timestamp:      time.Now().Format(time.RFC3339),
		},
	}
}

func (e *Executor) execEditFile(args map[string]any) ExecResult {
	path, err := e.resolvePath(strArg(args, "Path"))
	if err != nil {
		return ExecResult{Output: fmt.Sprintf("Error: %v", err), IsError: true}
	}
	reqMeta, _ := ParseArtifactMetadataArg(args)
	isArtifact, artErr := ValidateArtifactEdit(path, reqMeta, e.BrainBaseDir, e.ArtifactDir, e.RootArtifactDir)
	if artErr != nil {
		return ExecResult{Output: artErr.Error(), IsError: true}
	}

	target := strArg(args, "Target")
	replacement := strArg(args, "Replacement")
	if target == "" {
		return ExecResult{Output: "Error: Target is required", IsError: true}
	}
	data, err := os.ReadFile(path)
	if err != nil {
		return ExecResult{Output: fmt.Sprintf("Error reading %s: %v", path, err), IsError: true}
	}
	oldText := string(data)
	count := strings.Count(oldText, target)
	if count == 0 {
		return ExecResult{Output: fmt.Sprintf("Error: target not found in %s", path), IsError: true}
	}
	newText := strings.ReplaceAll(oldText, target, replacement)
	if err := os.WriteFile(path, []byte(newText), 0o644); err != nil {
		return ExecResult{Output: fmt.Sprintf("Error writing %s: %v", path, err), IsError: true}
	}

	var savedMeta *ArtifactMetadata
	var artVer int32
	if isArtifact && !IsSkippedArtifactSubpath(path) {
		if m, merr := UpdateArtifactMetadataFile(path, reqMeta, false); merr == nil && m != nil {
			savedMeta = m
			artVer = int32(m.Version)
		}
	}

	return ExecResult{
		Output:          fmt.Sprintf("Replaced %d occurrence(s) in %s.", count, path),
		IsArtifactFile:  isArtifact && !IsSkippedArtifactSubpath(path),
		ArtifactVersion: artVer,
		ArtifactMeta:    savedMeta,
		FileDiff: &FileDiff{
			Path:           path,
			OldText:        oldText,
			NewText:        newText,
			IsArtifactFile: isArtifact && !IsSkippedArtifactSubpath(path),
			Timestamp:      time.Now().Format(time.RFC3339),
		},
	}
}

func (e *Executor) execRunCommand(ctx context.Context, args map[string]any) ExecResult {
	cmdLine := strings.TrimSpace(strArg(args, "CommandLine"))
	if cmdLine == "" {
		return ExecResult{Output: "Error: CommandLine is required", IsError: true}
	}
	waitMs := intArg(args, "WaitMsBeforeAsync", 5000)
	if waitMs < 100 {
		waitMs = 100
	}
	if waitMs > 30000 {
		waitMs = 30000
	}
	isDaemon := boolArg(args, "IsDaemon")
	notifyTimeoutSec := intArg(args, "NotificationTimeoutSeconds", 0)

	cmd := buildShellCommand(cmdLine)
	if e.WorkDir != "" {
		cmd.Dir = e.WorkDir
	}

	id := fmt.Sprintf("task-%d", e.taskSeq.Add(1))
	logPath := ""
	var logFile *os.File
	if e.ArtifactDir != "" {
		tasksDir := filepath.Join(e.ArtifactDir, ".system_generated", "tasks")
		if os.MkdirAll(tasksDir, 0o755) == nil {
			lp := filepath.Join(tasksDir, id+".log")
			if f, err := os.Create(lp); err == nil {
				logPath = lp
				logFile = f
			}
		}
	}
	task := &BackgroundTask{
		ID:                         id,
		CommandLine:                cmdLine,
		Summary:                    strArg(args, "toolSummary"),
		StartedAt:                  time.Now(),
		IsDaemon:                   isDaemon,
		NotificationTimeoutSeconds: notifyTimeoutSec,
		LogPath:                    logPath,
		logFile:                    logFile,
		cmd:                        cmd,
		done:                       make(chan struct{}),
	}
	w := taskOutputWriter{task: task}
	cmd.Stdout = w
	cmd.Stderr = w
	stdinPipe, _ := cmd.StdinPipe()
	task.stdin = stdinPipe

	if err := cmd.Start(); err != nil {
		if logFile != nil {
			_ = logFile.Close()
		}
		return ExecResult{Output: fmt.Sprintf("Failed to start command: %v", err), IsError: true}
	}

	e.mu.Lock()
	e.tasks[id] = task
	e.mu.Unlock()

	go func() {
		err := cmd.Wait()
		code := 0
		if err != nil {
			var ee *exec.ExitError
			if errors.As(err, &ee) {
				code = ee.ExitCode()
			} else {
				code = 1
			}
		}
		task.mu.Lock()
		task.finished = true
		task.exitCode = code
		task.err = err
		bg := task.backgrounded
		outStr := task.buf.String()
		if task.timeoutTimer != nil {
			task.timeoutTimer.Stop()
			task.timeoutTimer = nil
		}
		if task.logFile != nil {
			_ = task.logFile.Close()
			task.logFile = nil
		}
		task.mu.Unlock()
		close(task.done)
		if bg && e.OnTaskEventFn != nil {
			e.OnTaskEventFn(task, "completed", sanitizeUTF8(outStr), code, err)
		}
	}()

	timer := time.NewTimer(time.Duration(waitMs) * time.Millisecond)
	defer timer.Stop()

	select {
	case <-task.done:
		out, _, code, _ := task.Snapshot()
		if len(out) > maxReadBytes {
			out = out[:maxReadBytes] + "\n...<truncated>"
		}
		return ExecResult{
			Output:   fmt.Sprintf("Command exited with code %d.\n\nCommand output:\n%s", code, sanitizeUTF8(out)),
			IsError:  code != 0,
			TaskID:   id,
			ExitCode: code,
		}
	case <-timer.C:
		task.mu.Lock()
		alreadyFinished := task.finished
		if !alreadyFinished {
			task.backgrounded = true
			if notifyTimeoutSec > 0 && !isDaemon && e.OnTaskEventFn != nil {
				task.timeoutTimer = time.AfterFunc(time.Duration(notifyTimeoutSec)*time.Second, func() {
					outNow, fin, _, _ := task.Snapshot()
					if !fin && e.OnTaskEventFn != nil {
						e.OnTaskEventFn(task, "timeout", sanitizeUTF8(outNow), 0, nil)
					}
				})
			}
		}
		out := task.buf.String()
		code := task.exitCode
		task.mu.Unlock()
		if alreadyFinished {
			if len(out) > maxReadBytes {
				out = out[:maxReadBytes] + "\n...<truncated>"
			}
			return ExecResult{
				Output:   fmt.Sprintf("Command exited with code %d.\n\nCommand output:\n%s", code, sanitizeUTF8(out)),
				IsError:  code != 0,
				TaskID:   id,
				ExitCode: code,
			}
		}
		if e.OnTaskEventFn != nil {
			e.OnTaskEventFn(task, "started", sanitizeUTF8(out), 0, nil)
		}
		var msg strings.Builder
		fmt.Fprintf(&msg, "Tool is running as a background task with task id: %s", id)
		if logPath != "" {
			fmt.Fprintf(&msg, "\nTask logs are available at: file:///%s", strings.TrimPrefix(filepath.ToSlash(logPath), "/"))
		}
		if strings.TrimSpace(out) != "" {
			if len(out) > 4096 {
				out = out[len(out)-4096:]
			}
			fmt.Fprintf(&msg, "\nLog output:\n%s", out)
		}
		return ExecResult{
			Output:     msg.String(),
			TaskID:     id,
			Background: true,
		}
	case <-ctx.Done():
		_ = task.Kill()
		return ExecResult{Output: fmt.Sprintf("Command canceled: %v", ctx.Err()), IsError: true, TaskID: id}
	}
}

func (e *Executor) execManageTask(ctx context.Context, args map[string]any) ExecResult {
	action := strings.ToLower(strings.TrimSpace(strArg(args, "Action")))
	taskID := strings.TrimSpace(strArg(args, "TaskId"))
	// Accept either bare "task-1" / "sched-1" or "<conversationId>/task-1" format.
	shortTaskID := taskID
	if idx := strings.LastIndex(taskID, "/"); idx >= 0 && idx+1 < len(taskID) {
		shortTaskID = taskID[idx+1:]
	}

	e.mu.Lock()
	if action == "list" {
		ids := make([]string, 0, len(e.tasks))
		for id := range e.tasks {
			ids = append(ids, id)
		}
		sort.Strings(ids)
		var sb strings.Builder
		for _, id := range ids {
			t := e.tasks[id]
			_, fin, code, _ := t.Snapshot()
			state := "RUNNING"
			if fin {
				state = fmt.Sprintf("DONE (exit %d)", code)
			}
			daemonTag := ""
			if t.IsDaemon {
				daemonTag = " [daemon]"
			}
			fmt.Fprintf(&sb, "%s | %s%s | %s\n", id, state, daemonTag, t.Summary)
		}
		e.mu.Unlock()
		if e.ManageScheduleFn != nil {
			if schedOut, handled, err := e.ManageScheduleFn(ctx, "list", ""); err == nil && handled && strings.TrimSpace(schedOut) != "" {
				sb.WriteString(schedOut)
				if !strings.HasSuffix(schedOut, "\n") {
					sb.WriteByte('\n')
				}
			}
		}
		if sb.Len() == 0 {
			return ExecResult{Output: "No tasks."}
		}
		return ExecResult{Output: strings.TrimRight(sb.String(), "\n")}
	}
	task, ok := e.tasks[shortTaskID]
	if !ok {
		task, ok = e.tasks[taskID]
	}
	e.mu.Unlock()
	if !ok {
		if e.ManageScheduleFn != nil {
			if out, handled, err := e.ManageScheduleFn(ctx, action, taskID); handled {
				if err != nil {
					return ExecResult{Output: err.Error(), IsError: true}
				}
				return ExecResult{Output: out}
			}
		}
		return ExecResult{Output: fmt.Sprintf("Task %q not found.", taskID), IsError: true}
	}

	switch action {
	case "status":
		out, fin, code, _ := task.Snapshot()
		state := "RUNNING"
		if fin {
			state = fmt.Sprintf("DONE (exit %d)", code)
		}
		return ExecResult{Output: fmt.Sprintf("Task: %s\nStatus: %s\nOutput:\n%s", taskID, state, out)}
	case "send_input":
		if task.stdin == nil {
			return ExecResult{Output: "Task stdin is unavailable.", IsError: true}
		}
		input := strArg(args, "Input")
		if _, err := io.WriteString(task.stdin, input); err != nil {
			return ExecResult{Output: fmt.Sprintf("Failed to write stdin: %v", err), IsError: true}
		}
		return ExecResult{Output: fmt.Sprintf("Delivered %d bytes to %s.", len(input), taskID)}
	case "kill":
		if err := task.Kill(); err != nil {
			return ExecResult{Output: fmt.Sprintf("Failed to kill %s: %v", taskID, err), IsError: true}
		}
		return ExecResult{Output: fmt.Sprintf("Task %s terminated.", taskID)}
	default:
		return ExecResult{Output: fmt.Sprintf("Unsupported manage_task action %q", action), IsError: true}
	}
}

func strArg(m map[string]any, key string) string {
	v, ok := m[key]
	if !ok || v == nil {
		return ""
	}
	if s, ok := v.(string); ok {
		return s
	}
	return fmt.Sprint(v)
}

func boolArg(m map[string]any, key string) bool {
	v, ok := m[key]
	if !ok || v == nil {
		return false
	}
	b, _ := v.(bool)
	return b
}

func intArg(m map[string]any, key string, def int) int {
	v, ok := m[key]
	if !ok || v == nil {
		return def
	}
	switch n := v.(type) {
	case float64:
		return int(n)
	case int:
		return n
	case int64:
		return int(n)
	case json.Number:
		i, err := n.Int64()
		if err == nil {
			return int(i)
		}
	}
	return def
}

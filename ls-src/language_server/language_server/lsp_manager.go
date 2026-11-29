package language_server

import (
	"bufio"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"os"
	"os/exec"
	"path/filepath"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
)

const (
	lspIdleTimeout    = 10 * time.Minute
	lspRequestTimeout = 4 * time.Second
)

type lspServerSpec struct {
	key      string
	langID   string
	commands [][]string // ordered candidate [binary, args...]
}

func lspSpecForFile(filePath string) (lspServerSpec, bool) {
	ext := strings.ToLower(filepath.Ext(filePath))
	switch ext {
	case ".go":
		return lspServerSpec{
			key:      "go",
			langID:   "go",
			commands: [][]string{{"gopls", "serve"}},
		}, true
	case ".ts", ".tsx", ".mts", ".cts":
		lang := "typescript"
		if ext == ".tsx" {
			lang = "typescriptreact"
		}
		return lspServerSpec{
			key:    "typescript",
			langID: lang,
			commands: [][]string{
				{"typescript-language-server", "--stdio"},
				{"vtsls", "--stdio"},
			},
		}, true
	case ".js", ".jsx", ".mjs", ".cjs":
		lang := "javascript"
		if ext == ".jsx" {
			lang = "javascriptreact"
		}
		return lspServerSpec{
			key:    "typescript",
			langID: lang,
			commands: [][]string{
				{"typescript-language-server", "--stdio"},
				{"vtsls", "--stdio"},
			},
		}, true
	case ".py", ".pyi":
		return lspServerSpec{
			key:    "python",
			langID: "python",
			commands: [][]string{
				{"basedpyright-langserver", "--stdio"},
				{"pyright-langserver", "--stdio"},
				{"pylsp"},
			},
		}, true
	case ".rs":
		return lspServerSpec{
			key:      "rust",
			langID:   "rust",
			commands: [][]string{{"rust-analyzer"}},
		}, true
	case ".c", ".h", ".cc", ".cpp", ".cxx", ".hpp", ".hh":
		lang := "cpp"
		if ext == ".c" {
			lang = "c"
		}
		return lspServerSpec{
			key:      "cpp",
			langID:   lang,
			commands: [][]string{{"clangd", "--background-index=false"}},
		}, true
	case ".java":
		return lspServerSpec{
			key:      "java",
			langID:   "java",
			commands: [][]string{{"jdtls"}},
		}, true
	case ".json", ".jsonc":
		return lspServerSpec{
			key:      "json",
			langID:   "json",
			commands: [][]string{{"vscode-json-language-server", "--stdio"}},
		}, true
	}
	return lspServerSpec{}, false
}

func resolveLSPCommand(candidates [][]string) (string, []string, bool) {
	for _, cand := range candidates {
		if len(cand) == 0 {
			continue
		}
		if path, err := exec.LookPath(cand[0]); err == nil {
			return path, cand[1:], true
		}
	}
	return "", nil, false
}

type lspOpenDoc struct {
	version int
	modTime time.Time
	size    int64
}

type lspRPCMessage struct {
	JSONRPC string          `json:"jsonrpc"`
	ID      json.RawMessage `json:"id,omitempty"`
	Method  string          `json:"method,omitempty"`
	Params  json.RawMessage `json:"params,omitempty"`
	Result  json.RawMessage `json:"result,omitempty"`
	Error   *lspRPCError    `json:"error,omitempty"`
}

type lspRPCError struct {
	Code    int    `json:"code"`
	Message string `json:"message"`
}

// lspClient speaks standard JSON-RPC 2.0 over stdio (Content-Length framing) to a real
// language server process (matching official lsp/ciderlsp.Client @0x143725e80).
type lspClient struct {
	key      string
	rootDir  string
	rootURI  string
	cmd      *exec.Cmd
	stdin    io.WriteCloser
	stdout   io.ReadCloser
	writeMu  sync.Mutex
	nextID   atomic.Int64
	pendMu   sync.Mutex
	pending  map[int64]chan lspRPCMessage
	docMu    sync.Mutex
	openDocs map[string]lspOpenDoc
	activeMu sync.Mutex
	lastUsed time.Time
	closed   atomic.Bool
}

func newLSPClient(ctx context.Context, key, rootDir, binPath string, args []string) (*lspClient, error) {
	cmd := exec.Command(binPath, args...)
	cmd.Dir = rootDir
	// Scrub proxy env vars just like ciderlsp.scrubProxyEnv (@0x1437269a0).
	var env []string
	for _, kv := range os.Environ() {
		upper := strings.ToUpper(kv)
		if strings.HasPrefix(upper, "HTTP_PROXY=") || strings.HasPrefix(upper, "HTTPS_PROXY=") || strings.HasPrefix(upper, "ALL_PROXY=") {
			continue
		}
		env = append(env, kv)
	}
	cmd.Env = env

	stdin, err := cmd.StdinPipe()
	if err != nil {
		return nil, err
	}
	stdout, err := cmd.StdoutPipe()
	if err != nil {
		_ = stdin.Close()
		return nil, err
	}
	cmd.Stderr = io.Discard

	if err := cmd.Start(); err != nil {
		_ = stdin.Close()
		_ = stdout.Close()
		return nil, err
	}

	c := &lspClient{
		key:      key,
		rootDir:  rootDir,
		rootURI:  pathToFileURI(rootDir),
		cmd:      cmd,
		stdin:    stdin,
		stdout:   stdout,
		pending:  make(map[int64]chan lspRPCMessage),
		openDocs: make(map[string]lspOpenDoc),
		lastUsed: time.Now(),
	}
	go c.readLoop()

	initCtx, cancel := context.WithTimeout(ctx, 8*time.Second)
	defer cancel()
	if err := c.initialize(initCtx); err != nil {
		c.Close()
		return nil, err
	}
	return c, nil
}

func (c *lspClient) touch() {
	c.activeMu.Lock()
	c.lastUsed = time.Now()
	c.activeMu.Unlock()
}

func (c *lspClient) LastActive() time.Time {
	c.activeMu.Lock()
	defer c.activeMu.Unlock()
	return c.lastUsed
}

func (c *lspClient) writeFrame(payload any) error {
	if c.closed.Load() {
		return errors.New("lsp client closed")
	}
	body, err := json.Marshal(payload)
	if err != nil {
		return err
	}
	header := fmt.Sprintf("Content-Length: %d\r\n\r\n", len(body))
	c.writeMu.Lock()
	defer c.writeMu.Unlock()
	if _, err := io.WriteString(c.stdin, header); err != nil {
		return err
	}
	_, err = c.stdin.Write(body)
	return err
}

func (c *lspClient) notify(method string, params any) error {
	return c.writeFrame(map[string]any{
		"jsonrpc": "2.0",
		"method":  method,
		"params":  params,
	})
}

func (c *lspClient) call(ctx context.Context, method string, params any) (json.RawMessage, error) {
	c.touch()
	id := c.nextID.Add(1)
	ch := make(chan lspRPCMessage, 1)
	c.pendMu.Lock()
	if c.closed.Load() {
		c.pendMu.Unlock()
		return nil, errors.New("lsp client closed")
	}
	c.pending[id] = ch
	c.pendMu.Unlock()

	defer func() {
		c.pendMu.Lock()
		delete(c.pending, id)
		c.pendMu.Unlock()
	}()

	if err := c.writeFrame(map[string]any{
		"jsonrpc": "2.0",
		"id":      id,
		"method":  method,
		"params":  params,
	}); err != nil {
		return nil, err
	}

	select {
	case <-ctx.Done():
		return nil, ctx.Err()
	case msg, ok := <-ch:
		if !ok {
			return nil, errors.New("lsp connection closed")
		}
		if msg.Error != nil {
			return nil, fmt.Errorf("lsp error %d: %s", msg.Error.Code, msg.Error.Message)
		}
		return msg.Result, nil
	}
}

func (c *lspClient) readLoop() {
	defer func() {
		c.closed.Store(true)
		c.pendMu.Lock()
		for id, ch := range c.pending {
			close(ch)
			delete(c.pending, id)
		}
		c.pendMu.Unlock()
	}()

	br := bufio.NewReaderSize(c.stdout, 64*1024)
	for {
		contentLen := -1
		for {
			line, err := br.ReadString('\n')
			if err != nil {
				return
			}
			line = strings.TrimRight(line, "\r\n")
			if line == "" {
				break
			}
			if strings.HasPrefix(strings.ToLower(line), "content-length:") {
				val := strings.TrimSpace(line[len("content-length:"):])
				if n, nerr := strconv.Atoi(val); nerr == nil {
					contentLen = n
				}
			}
		}
		if contentLen <= 0 || contentLen > 32*1024*1024 {
			continue
		}
		body := make([]byte, contentLen)
		if _, err := io.ReadFull(br, body); err != nil {
			return
		}
		var msg lspRPCMessage
		if json.Unmarshal(body, &msg) != nil {
			continue
		}
		// Server-to-client request (has both ID and Method): reply cleanly so server doesn't block.
		if len(msg.ID) > 0 && msg.Method != "" {
			var replyResult any = nil
			switch msg.Method {
			case "workspace/configuration":
				var p struct {
					Items []any `json:"items"`
				}
				_ = json.Unmarshal(msg.Params, &p)
				arr := make([]any, len(p.Items))
				for i := range arr {
					arr[i] = map[string]any{}
				}
				replyResult = arr
			case "workspace/workspaceFolders":
				replyResult = []map[string]any{{
					"uri":  c.rootURI,
					"name": filepath.Base(c.rootDir),
				}}
			case "workspace/applyEdit":
				replyResult = map[string]any{"applied": false}
			}
			_ = c.writeFrame(map[string]any{
				"jsonrpc": "2.0",
				"id":      msg.ID,
				"result":  replyResult,
			})
			continue
		}
		// Response to our outbound request.
		if len(msg.ID) > 0 && msg.Method == "" {
			var id int64
			if json.Unmarshal(msg.ID, &id) == nil {
				c.pendMu.Lock()
				ch := c.pending[id]
				c.pendMu.Unlock()
				if ch != nil {
					select {
					case ch <- msg:
					default:
					}
				}
			}
		}
	}
}

func (c *lspClient) initialize(ctx context.Context) error {
	params := map[string]any{
		"processId": os.Getpid(),
		"rootUri":   c.rootURI,
		"workspaceFolders": []map[string]any{{
			"uri":  c.rootURI,
			"name": filepath.Base(c.rootDir),
		}},
		"capabilities": map[string]any{
			"workspace": map[string]any{
				"workspaceFolders": true,
				"configuration":    true,
			},
			"textDocument": map[string]any{
				"synchronization": map[string]any{
					"didSave": true,
				},
				"hover": map[string]any{
					"contentFormat": []string{"markdown", "plaintext"},
				},
				"definition": map[string]any{
					"linkSupport": true,
				},
				"references": map[string]any{},
			},
		},
	}
	if _, err := c.call(ctx, "initialize", params); err != nil {
		return err
	}
	return c.notify("initialized", map[string]any{})
}

func (c *lspClient) ensureOpen(filePath, fileURI, langID string) error {
	info, err := os.Stat(filePath)
	if err != nil {
		return err
	}
	c.docMu.Lock()
	prev, opened := c.openDocs[fileURI]
	if opened && prev.modTime.Equal(info.ModTime()) && prev.size == info.Size() {
		c.docMu.Unlock()
		return nil
	}
	raw, err := os.ReadFile(filePath)
	if err != nil {
		c.docMu.Unlock()
		return err
	}
	text := string(raw)
	if !opened {
		c.openDocs[fileURI] = lspOpenDoc{version: 1, modTime: info.ModTime(), size: info.Size()}
		c.docMu.Unlock()
		return c.notify("textDocument/didOpen", map[string]any{
			"textDocument": map[string]any{
				"uri":        fileURI,
				"languageId": langID,
				"version":    1,
				"text":       text,
			},
		})
	}
	nextVer := prev.version + 1
	c.openDocs[fileURI] = lspOpenDoc{version: nextVer, modTime: info.ModTime(), size: info.Size()}
	c.docMu.Unlock()
	return c.notify("textDocument/didChange", map[string]any{
		"textDocument": map[string]any{
			"uri":     fileURI,
			"version": nextVer,
		},
		"contentChanges": []map[string]any{
			{"text": text},
		},
	})
}

type lspPosition struct {
	Line      int `json:"line"`
	Character int `json:"character"`
}

type lspRangeJSON struct {
	Start lspPosition `json:"start"`
	End   lspPosition `json:"end"`
}

type lspLocationJSON struct {
	URI            string        `json:"uri"`
	Range          lspRangeJSON  `json:"range"`
	TargetURI      string        `json:"targetUri"`
	TargetRange    *lspRangeJSON `json:"targetSelectionRange"`
	TargetFullRng  *lspRangeJSON `json:"targetRange"`
}

func (c *lspClient) Hover(ctx context.Context, filePath, fileURI, langID string, line, col int) (*lspb.GetHoverResponse, error) {
	if err := c.ensureOpen(filePath, fileURI, langID); err != nil {
		return nil, err
	}
	res, err := c.call(ctx, "textDocument/hover", map[string]any{
		"textDocument": map[string]any{"uri": fileURI},
		"position":     map[string]any{"line": line, "character": col},
	})
	if err != nil || len(res) == 0 || string(res) == "null" {
		return nil, err
	}
	var payload struct {
		Contents json.RawMessage `json:"contents"`
		Range    *lspRangeJSON   `json:"range"`
	}
	if err := json.Unmarshal(res, &payload); err != nil {
		return nil, err
	}
	contents := extractLSPHoverText(payload.Contents)
	if strings.TrimSpace(contents) == "" {
		return nil, nil
	}
	resp := &lspb.GetHoverResponse{Contents: contents}
	if payload.Range != nil {
		resp.Range = makeLspRange(payload.Range.Start.Line, payload.Range.Start.Character, payload.Range.End.Line, payload.Range.End.Character)
	}
	return resp, nil
}

func extractLSPHoverText(raw json.RawMessage) string {
	raw = json.RawMessage(strings.TrimSpace(string(raw)))
	if len(raw) == 0 || string(raw) == "null" {
		return ""
	}
	var plain string
	if json.Unmarshal(raw, &plain) == nil {
		return plain
	}
	var markup struct {
		Kind     string `json:"kind"`
		Value    string `json:"value"`
		Language string `json:"language"`
	}
	if json.Unmarshal(raw, &markup) == nil && markup.Value != "" {
		if markup.Language != "" {
			return fmt.Sprintf("```%s\n%s\n```", markup.Language, markup.Value)
		}
		return markup.Value
	}
	var arr []json.RawMessage
	if json.Unmarshal(raw, &arr) == nil && len(arr) > 0 {
		var parts []string
		for _, item := range arr {
			if s := extractLSPHoverText(item); strings.TrimSpace(s) != "" {
				parts = append(parts, s)
			}
		}
		return strings.Join(parts, "\n\n")
	}
	return ""
}

func (c *lspClient) Definition(ctx context.Context, filePath, fileURI, langID string, line, col int) ([]*lspb.LspLocation, error) {
	if err := c.ensureOpen(filePath, fileURI, langID); err != nil {
		return nil, err
	}
	res, err := c.call(ctx, "textDocument/definition", map[string]any{
		"textDocument": map[string]any{"uri": fileURI},
		"position":     map[string]any{"line": line, "character": col},
	})
	if err != nil || len(res) == 0 || string(res) == "null" {
		return nil, err
	}
	return decodeLSPLocations(res), nil
}

func (c *lspClient) References(ctx context.Context, filePath, fileURI, langID string, line, col int, includeDecl bool) ([]*lspb.LspLocation, error) {
	if err := c.ensureOpen(filePath, fileURI, langID); err != nil {
		return nil, err
	}
	res, err := c.call(ctx, "textDocument/references", map[string]any{
		"textDocument": map[string]any{"uri": fileURI},
		"position":     map[string]any{"line": line, "character": col},
		"context":      map[string]any{"includeDeclaration": includeDecl},
	})
	if err != nil || len(res) == 0 || string(res) == "null" {
		return nil, err
	}
	return decodeLSPLocations(res), nil
}

func decodeLSPLocations(raw json.RawMessage) []*lspb.LspLocation {
	var list []lspLocationJSON
	if json.Unmarshal(raw, &list) != nil {
		var single lspLocationJSON
		if json.Unmarshal(raw, &single) == nil && (single.URI != "" || single.TargetURI != "") {
			list = []lspLocationJSON{single}
		}
	}
	out := make([]*lspb.LspLocation, 0, len(list))
	for _, loc := range list {
		uri := loc.URI
		rng := loc.Range
		if uri == "" && loc.TargetURI != "" {
			uri = loc.TargetURI
			if loc.TargetRange != nil {
				rng = *loc.TargetRange
			} else if loc.TargetFullRng != nil {
				rng = *loc.TargetFullRng
			}
		}
		if uri == "" {
			continue
		}
		preview := readFileLinePreview(fileURIToPath(uri), rng.Start.Line)
		out = append(out, &lspb.LspLocation{
			Uri:         uri,
			Range:       makeLspRange(rng.Start.Line, rng.Start.Character, rng.End.Line, rng.End.Character),
			LinePreview: preview,
		})
	}
	return out
}

func readFileLinePreview(p string, line0 int) string {
	if p == "" || line0 < 0 {
		return ""
	}
	raw, err := os.ReadFile(p)
	if err != nil {
		return ""
	}
	lines := strings.Split(strings.ReplaceAll(string(raw), "\r\n", "\n"), "\n")
	if line0 >= len(lines) {
		return ""
	}
	return strings.TrimSpace(lines[line0])
}

func (c *lspClient) Close() {
	if c.closed.Swap(true) {
		return
	}
	ctx, cancel := context.WithTimeout(context.Background(), 500*time.Millisecond)
	_, _ = c.call(ctx, "shutdown", nil)
	cancel()
	_ = c.notify("exit", nil)
	_ = c.stdin.Close()
	_ = c.stdout.Close()
	if c.cmd != nil && c.cmd.Process != nil {
		_ = c.cmd.Process.Kill()
		_ = c.cmd.Wait()
	}
}

// lspManager pools live language server processes per (languageKey, workspaceRoot)
// with automatic idle reaping (mirroring ciderlsp.Manager @0x143728540).
type lspManager struct {
	mu          sync.Mutex
	clients     map[string]*lspClient
	unavailable map[string]bool // languageKey -> no binary found in PATH
	stopCh      chan struct{}
	stopOnce    sync.Once
}

func newLSPManager() *lspManager {
	m := &lspManager{
		clients:     make(map[string]*lspClient),
		unavailable: make(map[string]bool),
		stopCh:      make(chan struct{}),
	}
	go m.runIdleReaper()
	return m
}

func (m *lspManager) runIdleReaper() {
	ticker := time.NewTicker(time.Minute)
	defer ticker.Stop()
	for {
		select {
		case <-m.stopCh:
			return
		case <-ticker.C:
			m.mu.Lock()
			var expired []*lspClient
			for k, cli := range m.clients {
				if cli.closed.Load() || time.Since(cli.LastActive()) > lspIdleTimeout {
					expired = append(expired, cli)
					delete(m.clients, k)
				}
			}
			m.mu.Unlock()
			for _, cli := range expired {
				cli.Close()
			}
		}
	}
}

func (m *lspManager) ClientForFile(ctx context.Context, filePath, wsRoot string) (*lspClient, string, bool) {
	if m == nil || filePath == "" {
		return nil, "", false
	}
	spec, ok := lspSpecForFile(filePath)
	if !ok {
		return nil, "", false
	}
	if wsRoot == "" {
		wsRoot = findProjectRootForLSP(filePath, spec.key)
	}
	poolKey := spec.key + "|" + strings.ToLower(filepath.Clean(wsRoot))

	m.mu.Lock()
	if m.unavailable[spec.key] {
		m.mu.Unlock()
		return nil, "", false
	}
	if existing, found := m.clients[poolKey]; found && !existing.closed.Load() {
		existing.touch()
		m.mu.Unlock()
		return existing, spec.langID, true
	}
	binPath, args, hasBin := resolveLSPCommand(spec.commands)
	if !hasBin {
		m.unavailable[spec.key] = true
		m.mu.Unlock()
		return nil, "", false
	}
	m.mu.Unlock()

	cli, err := newLSPClient(ctx, spec.key, wsRoot, binPath, args)
	if err != nil {
		return nil, "", false
	}

	m.mu.Lock()
	if existing, found := m.clients[poolKey]; found && !existing.closed.Load() {
		m.mu.Unlock()
		cli.Close()
		return existing, spec.langID, true
	}
	m.clients[poolKey] = cli
	m.mu.Unlock()
	return cli, spec.langID, true
}

func findProjectRootForLSP(filePath, langKey string) string {
	markers := []string{".git"}
	switch langKey {
	case "go":
		markers = []string{"go.work", "go.mod", ".git"}
	case "typescript":
		markers = []string{"tsconfig.json", "jsconfig.json", "package.json", ".git"}
	case "python":
		markers = []string{"pyproject.toml", "pyrightconfig.json", "setup.py", ".git"}
	case "rust":
		markers = []string{"Cargo.toml", ".git"}
	case "cpp":
		markers = []string{"compile_commands.json", "CMakeLists.txt", ".git"}
	}
	dir := filepath.Dir(filePath)
	for {
		for _, mk := range markers {
			if _, err := os.Stat(filepath.Join(dir, mk)); err == nil {
				return dir
			}
		}
		parent := filepath.Dir(dir)
		if parent == dir {
			break
		}
		dir = parent
	}
	return filepath.Dir(filePath)
}

func (m *lspManager) Close() {
	if m == nil {
		return
	}
	m.stopOnce.Do(func() { close(m.stopCh) })
	m.mu.Lock()
	list := make([]*lspClient, 0, len(m.clients))
	for _, cli := range m.clients {
		list = append(list, cli)
	}
	m.clients = make(map[string]*lspClient)
	m.mu.Unlock()
	for _, cli := range list {
		cli.Close()
	}
}

func (s *Server) ensureLSPManager() *lspManager {
	if s == nil || s.rt == nil {
		return nil
	}
	s.rt.mu.Lock()
	defer s.rt.mu.Unlock()
	if s.rt.lsp == nil {
		s.rt.lsp = newLSPManager()
	}
	return s.rt.lsp
}

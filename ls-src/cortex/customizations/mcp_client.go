package customizations

import (
	"bufio"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"os"
	"os/exec"
	"sort"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"lsrestored/cortex/localtools"
	chatpb "lsrestored/gen/third_party/jetski/chat_pb/chat_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	"lsrestored/language_server/metadata_provider"
)

func mcpClientVersion() string {
	if meta := metadata_provider.SafeGetMetadata(); meta != nil {
		if v := strings.TrimSpace(meta.GetIdeVersion()); v != "" {
			return v
		}
	}
	return "2.34.0"
}

// MCPTool describes a tool exposed by a connected MCP server.
type MCPTool struct {
	ServerName  string          `json:"serverName"`
	Name        string          `json:"name"`
	Qualified   string          `json:"qualifiedName"`
	Description string          `json:"description,omitempty"`
	InputSchema json.RawMessage `json:"inputSchema,omitempty"`
	UIMeta      *MCPToolUIMeta  `json:"uiMeta,omitempty"`
}

// MCPServerState summarizes the live connection state and tools of one MCP server.
type MCPServerState struct {
	Name         string          `json:"name"`
	Status       string          `json:"status"` // "connected", "pending", "error", "disabled", "disconnected"
	Error        string          `json:"error,omitempty"`
	Tools        []MCPTool       `json:"tools,omitempty"`
	AuthURL      string          `json:"authUrl,omitempty"`
	HasAuthToken bool            `json:"hasAuthToken,omitempty"`
	Config       MCPServerConfig `json:"-"`
}

type jsonRPCReq struct {
	JSONRPC string `json:"jsonrpc"`
	ID      int64  `json:"id,omitempty"`
	Method  string `json:"method"`
	Params  any    `json:"params,omitempty"`
}

type jsonRPCResp struct {
	JSONRPC string          `json:"jsonrpc"`
	ID      int64           `json:"id"`
	Result  json.RawMessage `json:"result,omitempty"`
	Error   *struct {
		Code    int    `json:"code"`
		Message string `json:"message"`
	} `json:"error,omitempty"`
}

func decodeToolsList(serverName string, rawTools json.RawMessage) ([]MCPTool, error) {
	var listRes struct {
		Tools []struct {
			Name        string          `json:"name"`
			Description string          `json:"description"`
			InputSchema json.RawMessage `json:"inputSchema"`
			Meta        map[string]any  `json:"_meta"`
		} `json:"tools"`
	}
	if err := json.Unmarshal(rawTools, &listRes); err != nil {
		return nil, err
	}
	tools := make([]MCPTool, 0, len(listRes.Tools))
	for _, t := range listRes.Tools {
		schema := t.InputSchema
		if len(schema) == 0 {
			schema = json.RawMessage(`{"type":"object","properties":{}}`)
		}
		var uiMeta *MCPToolUIMeta
		if len(t.Meta) > 0 {
			if rawUI, ok := t.Meta["ui"].(map[string]any); ok {
				resURI, _ := rawUI["resourceUri"].(string)
				if resURI == "" {
					resURI, _ = rawUI["resource_uri"].(string)
				}
				var vis []string
				if rawVis, ok := rawUI["visibility"].([]any); ok {
					for _, v := range rawVis {
						if s, ok := v.(string); ok {
							vis = append(vis, s)
						}
					}
				}
				if resURI != "" || len(vis) > 0 {
					uiMeta = &MCPToolUIMeta{ResourceURI: resURI, Visibility: vis}
				}
			} else if resURI, ok := t.Meta["ui/resourceUri"].(string); ok && resURI != "" {
				uiMeta = &MCPToolUIMeta{ResourceURI: resURI}
			}
		}
		tools = append(tools, MCPTool{
			ServerName:  serverName,
			Name:        t.Name,
			Qualified:   "mcp_" + sanitizeIdent(serverName) + "_" + sanitizeIdent(t.Name),
			Description: t.Description,
			InputSchema: schema,
			UIMeta:      uiMeta,
		})
	}
	return tools, nil
}

func decodeToolCallText(raw json.RawMessage) (string, error) {
	var res struct {
		Content []struct {
			Type string `json:"type"`
			Text string `json:"text"`
		} `json:"content"`
		IsError bool `json:"isError"`
	}
	if err := json.Unmarshal(raw, &res); err != nil {
		return string(raw), nil
	}
	var sb strings.Builder
	for _, item := range res.Content {
		if item.Text != "" {
			if sb.Len() > 0 {
				sb.WriteByte('\n')
			}
			sb.WriteString(item.Text)
		}
	}
	if res.IsError {
		return sb.String(), errors.New(sb.String())
	}
	return sb.String(), nil
}

func decodePromptsList(serverName string, raw json.RawMessage) ([]MCPPrompt, error) {
	var res struct {
		Prompts []struct {
			Name        string              `json:"name"`
			Title       string              `json:"title"`
			Description string              `json:"description"`
			Arguments   []MCPPromptArgument `json:"arguments"`
		} `json:"prompts"`
	}
	if err := json.Unmarshal(raw, &res); err != nil {
		return nil, err
	}
	out := make([]MCPPrompt, 0, len(res.Prompts))
	for _, p := range res.Prompts {
		if p.Name == "" {
			continue
		}
		out = append(out, MCPPrompt{
			ServerName:  serverName,
			Name:        p.Name,
			Title:       p.Title,
			Description: p.Description,
			Arguments:   p.Arguments,
		})
	}
	return out, nil
}

func decodePromptGet(raw json.RawMessage) (*MCPPromptResult, error) {
	var res struct {
		Description string `json:"description"`
		Messages    []struct {
			Role    string `json:"role"`
			Content struct {
				Type     string `json:"type"`
				Text     string `json:"text"`
				Data     string `json:"data"`
				MimeType string `json:"mimeType"`
				Resource *struct {
					URI      string `json:"uri"`
					Text     string `json:"text"`
					Blob     string `json:"blob"`
					MimeType string `json:"mimeType"`
				} `json:"resource"`
			} `json:"content"`
		} `json:"messages"`
	}
	if err := json.Unmarshal(raw, &res); err != nil {
		return nil, err
	}
	out := &MCPPromptResult{Description: res.Description}
	for _, m := range res.Messages {
		pm := MCPPromptMessage{
			Role:        m.Role,
			ContentType: m.Content.Type,
			Text:        m.Content.Text,
			MimeType:    m.Content.MimeType,
			DataBase64:  m.Content.Data,
		}
		if m.Content.Resource != nil {
			pm.ContentType = "resource"
			pm.ResourceURI = m.Content.Resource.URI
			pm.Text = m.Content.Resource.Text
			pm.DataBase64 = m.Content.Resource.Blob
			pm.MimeType = m.Content.Resource.MimeType
		}
		if pm.ContentType == "" {
			pm.ContentType = "text"
		}
		out.Messages = append(out.Messages, pm)
	}
	return out, nil
}

func decodeResourcesList(serverName string, raw json.RawMessage) ([]MCPResource, error) {
	var res struct {
		Resources []struct {
			URI         string `json:"uri"`
			Name        string `json:"name"`
			Description string `json:"description"`
			MimeType    string `json:"mimeType"`
		} `json:"resources"`
	}
	if err := json.Unmarshal(raw, &res); err != nil {
		return nil, err
	}
	out := make([]MCPResource, 0, len(res.Resources))
	for _, r := range res.Resources {
		if r.URI == "" {
			continue
		}
		name := r.Name
		if name == "" {
			name = r.URI
		}
		out = append(out, MCPResource{
			ServerName:  serverName,
			URI:         r.URI,
			Name:        name,
			Description: r.Description,
			MimeType:    r.MimeType,
		})
	}
	return out, nil
}

func decodeResourceRead(uri string, raw json.RawMessage) (*MCPResourceReadResult, error) {
	var res struct {
		Contents []struct {
			URI      string          `json:"uri"`
			Text     string          `json:"text"`
			Blob     string          `json:"blob"`
			MimeType string          `json:"mimeType"`
			Meta     json.RawMessage `json:"_meta"`
		} `json:"contents"`
		Meta json.RawMessage `json:"_meta"`
	}
	if err := json.Unmarshal(raw, &res); err != nil {
		return nil, err
	}
	out := &MCPResourceReadResult{URI: uri}
	if len(res.Contents) > 0 {
		first := res.Contents[0]
		if first.URI != "" {
			out.URI = first.URI
		}
		out.Text = first.Text
		out.BlobBase64 = first.Blob
		out.MimeType = first.MimeType
		if len(first.Meta) > 0 {
			out.MetaJSON = string(first.Meta)
		}
	}
	if out.MetaJSON == "" && len(res.Meta) > 0 {
		out.MetaJSON = string(res.Meta)
	}
	return out, nil
}

// StdioMCPClient connects to a local stdio JSON-RPC 2.0 MCP server process.
type StdioMCPClient struct {
	Name   string
	cmd    *exec.Cmd
	stdin  io.WriteCloser
	reader *bufio.Reader
	mu     sync.Mutex
	nextID atomic.Int64
	tools  []MCPTool
}

// ConnectStdioMCP starts a stdio MCP subprocess, performs initialize + tools/list,
// and returns the live client.
func ConnectStdioMCP(ctx context.Context, name string, cfg MCPServerConfig) (*StdioMCPClient, error) {
	if strings.TrimSpace(cfg.Command) == "" {
		return nil, errors.New("mcp server command is empty")
	}
	cmd := exec.Command(cfg.Command, cfg.Args...)
	if strings.TrimSpace(cfg.Cwd) != "" {
		cmd.Dir = cfg.Cwd
	}
	if len(cfg.Env) > 0 {
		cmd.Env = append([]string{}, os.Environ()...)
		for k, v := range cfg.Env {
			cmd.Env = append(cmd.Env, k+"="+v)
		}
	}
	stdin, err := cmd.StdinPipe()
	if err != nil {
		return nil, err
	}
	stdout, err := cmd.StdoutPipe()
	if err != nil {
		return nil, err
	}
	if err := cmd.Start(); err != nil {
		return nil, err
	}
	c := &StdioMCPClient{
		Name:   name,
		cmd:    cmd,
		stdin:  stdin,
		reader: bufio.NewReader(stdout),
	}

	initCtx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()

	if _, err := c.call(initCtx, "initialize", map[string]any{
		"protocolVersion": "2024-11-05",
		"capabilities":    map[string]any{},
		"clientInfo":      map[string]any{"name": "antigravity", "version": mcpClientVersion()},
	}); err != nil {
		_ = c.Close()
		return nil, fmt.Errorf("mcp initialize: %w", err)
	}
	_ = c.notify("notifications/initialized", map[string]any{})

	rawTools, err := c.call(initCtx, "tools/list", map[string]any{})
	if err != nil {
		_ = c.Close()
		return nil, fmt.Errorf("mcp tools/list: %w", err)
	}
	tools, err := decodeToolsList(name, rawTools)
	if err != nil {
		_ = c.Close()
		return nil, fmt.Errorf("decode tools/list: %w", err)
	}
	c.tools = tools
	return c, nil
}

func (c *StdioMCPClient) notify(method string, params any) error {
	c.mu.Lock()
	defer c.mu.Unlock()
	b, err := json.Marshal(jsonRPCReq{JSONRPC: "2.0", Method: method, Params: params})
	if err != nil {
		return err
	}
	_, err = c.stdin.Write(append(b, '\n'))
	return err
}

func (c *StdioMCPClient) call(ctx context.Context, method string, params any) (json.RawMessage, error) {
	c.mu.Lock()
	defer c.mu.Unlock()

	id := c.nextID.Add(1)
	b, err := json.Marshal(jsonRPCReq{JSONRPC: "2.0", ID: id, Method: method, Params: params})
	if err != nil {
		return nil, err
	}
	if _, err := c.stdin.Write(append(b, '\n')); err != nil {
		return nil, err
	}

	type readRes struct {
		line []byte
		err  error
	}
	ch := make(chan readRes, 1)
	go func() {
		for {
			line, err := c.reader.ReadBytes('\n')
			if err != nil {
				ch <- readRes{err: err}
				return
			}
			trimmed := strings.TrimSpace(string(line))
			if trimmed == "" {
				continue
			}
			var probe jsonRPCResp
			if json.Unmarshal([]byte(trimmed), &probe) == nil && probe.ID == id {
				ch <- readRes{line: []byte(trimmed)}
				return
			}
		}
	}()

	select {
	case <-ctx.Done():
		return nil, ctx.Err()
	case rr := <-ch:
		if rr.err != nil {
			return nil, rr.err
		}
		var resp jsonRPCResp
		if err := json.Unmarshal(rr.line, &resp); err != nil {
			return nil, err
		}
		if resp.Error != nil {
			return nil, fmt.Errorf("rpc error %d: %s", resp.Error.Code, resp.Error.Message)
		}
		return resp.Result, nil
	}
}

// CallToolRaw invokes a named tool and returns its raw JSON result payload.
func (c *StdioMCPClient) CallToolRaw(ctx context.Context, toolName string, args map[string]any) (json.RawMessage, error) {
	if args == nil {
		args = map[string]any{}
	}
	return c.call(ctx, "tools/call", map[string]any{
		"name":      toolName,
		"arguments": args,
	})
}

// CallTool invokes a named tool on the MCP server and returns text output.
func (c *StdioMCPClient) CallTool(ctx context.Context, toolName string, args map[string]any) (string, error) {
	raw, err := c.CallToolRaw(ctx, toolName, args)
	if err != nil {
		return "", err
	}
	return decodeToolCallText(raw)
}

func (c *StdioMCPClient) ListPrompts(ctx context.Context) ([]MCPPrompt, error) {
	raw, err := c.call(ctx, "prompts/list", map[string]any{})
	if err != nil {
		return nil, err
	}
	return decodePromptsList(c.Name, raw)
}

func (c *StdioMCPClient) GetPrompt(ctx context.Context, name string, args map[string]string) (*MCPPromptResult, error) {
	params := map[string]any{"name": name}
	if len(args) > 0 {
		params["arguments"] = args
	}
	raw, err := c.call(ctx, "prompts/get", params)
	if err != nil {
		return nil, err
	}
	return decodePromptGet(raw)
}

func (c *StdioMCPClient) ListResources(ctx context.Context) ([]MCPResource, error) {
	raw, err := c.call(ctx, "resources/list", map[string]any{})
	if err != nil {
		return nil, err
	}
	return decodeResourcesList(c.Name, raw)
}

func (c *StdioMCPClient) ReadResource(ctx context.Context, uri string) (*MCPResourceReadResult, error) {
	raw, err := c.call(ctx, "resources/read", map[string]any{"uri": uri})
	if err != nil {
		return nil, err
	}
	return decodeResourceRead(uri, raw)
}

// Tools returns the discovered MCP tools.
func (c *StdioMCPClient) Tools() []MCPTool {
	out := make([]MCPTool, len(c.tools))
	copy(out, c.tools)
	return out
}

// Close terminates the stdio MCP subprocess.
func (c *StdioMCPClient) Close() error {
	if c.stdin != nil {
		_ = c.stdin.Close()
	}
	if c.cmd != nil && c.cmd.Process != nil {
		_ = c.cmd.Process.Kill()
		_, _ = c.cmd.Process.Wait()
	}
	return nil
}

// MCPHub manages configured stdio and Streamable HTTP MCP servers, states, tool declarations,
// prompts, resources, apps, OAuth bearer tokens, and invocation.
type MCPHub struct {
	mu      sync.RWMutex
	clients map[string]MCPToolCaller
	states  map[string]MCPServerState
	configs map[string]MCPServerConfig
	byQual  map[string]MCPTool
	loading atomic.Bool
	subs    map[chan struct{}]struct{}

	// Optional OAuth & HTTP client hooks for HTTP MCP servers.
	TokenProvider     func(serverName, serverURL string) string
	OnAuthChallenge   func(ctx context.Context, serverName, serverURL, wwwAuth string) string
	HTTPClientFactory func(endpointURL string) *http.Client
}

// NewMCPHub creates an empty MCPHub.
func NewMCPHub() *MCPHub {
	return &MCPHub{
		clients: make(map[string]MCPToolCaller),
		states:  make(map[string]MCPServerState),
		configs: make(map[string]MCPServerConfig),
		byQual:  make(map[string]MCPTool),
		subs:    make(map[chan struct{}]struct{}),
	}
}

// IsLoading reports whether the MCP hub is currently connecting or reloading servers.
func (h *MCPHub) IsLoading() bool {
	return h.loading.Load()
}

// Subscribe registers a listener notified whenever MCP server states change.
func (h *MCPHub) Subscribe() (<-chan struct{}, func()) {
	ch := make(chan struct{}, 8)
	h.mu.Lock()
	if h.subs == nil {
		h.subs = make(map[chan struct{}]struct{})
	}
	h.subs[ch] = struct{}{}
	h.mu.Unlock()
	return ch, func() {
		h.mu.Lock()
		delete(h.subs, ch)
		h.mu.Unlock()
	}
}

func (h *MCPHub) notifySubs() {
	h.mu.RLock()
	subs := make([]chan struct{}, 0, len(h.subs))
	for ch := range h.subs {
		subs = append(subs, ch)
	}
	h.mu.RUnlock()
	for _, ch := range subs {
		select {
		case ch <- struct{}{}:
		default:
		}
	}
}

func (h *MCPHub) rebuildByQualLocked() {
	byQual := make(map[string]MCPTool)
	for name, st := range h.states {
		if st.Status != "connected" || st.Config.Disabled {
			continue
		}
		if _, ok := h.clients[name]; !ok {
			continue
		}
		for _, t := range st.Tools {
			byQual[t.Qualified] = t
		}
	}
	h.byQual = byQual
}

func (h *MCPHub) connectOne(ctx context.Context, name string, cfg MCPServerConfig) {
	if cfg.Disabled {
		var prev MCPToolCaller
		h.mu.Lock()
		prev = h.clients[name]
		delete(h.clients, name)
		h.configs[name] = cfg
		h.states[name] = MCPServerState{Name: name, Status: "disabled", Config: cfg}
		h.rebuildByQualLocked()
		h.mu.Unlock()
		if prev != nil {
			_ = prev.Close()
		}
		h.notifySubs()
		return
	}

	h.mu.Lock()
	h.configs[name] = cfg
	h.states[name] = MCPServerState{Name: name, Status: "pending", Config: cfg}
	tokenFn := h.TokenProvider
	challengeFn := h.OnAuthChallenge
	httpClientFactory := h.HTTPClientFactory
	h.mu.Unlock()
	h.notifySubs()

	var (
		client   MCPToolCaller
		err      error
		hasToken bool
		authURL  string
	)
	switch {
	case cfg.Command != "":
		client, err = ConnectStdioMCP(ctx, name, cfg)
	case cfg.EffectiveURL() != "":
		effCfg := cfg
		if tokenFn != nil {
			if tok := tokenFn(name, cfg.EffectiveURL()); tok != "" {
				hasToken = true
				hdrs := make(map[string]string, len(cfg.Headers)+1)
				for k, v := range cfg.Headers {
					hdrs[k] = v
				}
				if _, exists := hdrs["Authorization"]; !exists {
					hdrs["Authorization"] = "Bearer " + tok
				}
				effCfg.Headers = hdrs
			}
		}
		var httpCli *http.Client
		if httpClientFactory != nil {
			httpCli = httpClientFactory(effCfg.EffectiveURL())
		}
		client, err = ConnectHTTPMCP(ctx, name, effCfg, httpCli)
		if err != nil {
			var authErr *HTTPAuthRequiredError
			if errors.As(err, &authErr) && challengeFn != nil {
				authURL = challengeFn(ctx, name, cfg.EffectiveURL(), authErr.WWWAuthenticate)
			}
		}
	default:
		h.mu.Lock()
		h.states[name] = MCPServerState{Name: name, Status: "disconnected", Config: cfg}
		h.rebuildByQualLocked()
		h.mu.Unlock()
		h.notifySubs()
		return
	}

	var prev MCPToolCaller
	h.mu.Lock()
	if err != nil {
		prev = h.clients[name]
		delete(h.clients, name)
		h.states[name] = MCPServerState{
			Name:         name,
			Status:       "error",
			Error:        err.Error(),
			AuthURL:      authURL,
			HasAuthToken: hasToken,
			Config:       cfg,
		}
	} else {
		prev = h.clients[name]
		h.clients[name] = client
		tools := client.Tools()
		h.states[name] = MCPServerState{
			Name:         name,
			Status:       "connected",
			Tools:        tools,
			HasAuthToken: hasToken,
			Config:       cfg,
		}
	}
	h.rebuildByQualLocked()
	h.mu.Unlock()
	if prev != nil {
		_ = prev.Close()
	}
	h.notifySubs()
}

// ServerConfig returns the latest known MCPServerConfig for serverName.
func (h *MCPHub) ServerConfig(name string) (MCPServerConfig, bool) {
	h.mu.RLock()
	defer h.mu.RUnlock()
	cfg, ok := h.configs[name]
	return cfg, ok
}

// LoadConfigs connects to all configured non-disabled stdio and Streamable HTTP MCP servers.
func (h *MCPHub) LoadConfigs(ctx context.Context, cfgs map[string]MCPServerConfig) {
	h.ReloadConfigs(ctx, cfgs)
}

// ReloadConfigs reconciles the live MCP server set against cfgs: closes removed servers,
// connects/reloads configured servers in parallel, and notifies all subscribers.
func (h *MCPHub) ReloadConfigs(ctx context.Context, cfgs map[string]MCPServerConfig) {
	h.loading.Store(true)
	h.notifySubs()
	defer func() {
		h.loading.Store(false)
		h.notifySubs()
	}()

	var removed []MCPToolCaller
	h.mu.Lock()
	for name, cli := range h.clients {
		if _, ok := cfgs[name]; !ok {
			removed = append(removed, cli)
			delete(h.clients, name)
		}
	}
	for name := range h.states {
		if _, ok := cfgs[name]; !ok {
			delete(h.states, name)
			delete(h.configs, name)
		}
	}
	h.rebuildByQualLocked()
	h.mu.Unlock()
	for _, cli := range removed {
		_ = cli.Close()
	}

	if len(cfgs) == 0 {
		h.notifySubs()
		return
	}

	var wg sync.WaitGroup
	for name, cfg := range cfgs {
		name, cfg := name, cfg
		wg.Add(1)
		go func() {
			defer wg.Done()
			h.connectOne(ctx, name, cfg)
		}()
	}
	wg.Wait()
}

// ReloadServer reloads or removes a single named MCP server without disrupting others.
func (h *MCPHub) ReloadServer(ctx context.Context, name string, cfg MCPServerConfig, exists bool) {
	if !exists {
		var prev MCPToolCaller
		h.mu.Lock()
		prev = h.clients[name]
		delete(h.clients, name)
		delete(h.states, name)
		delete(h.configs, name)
		h.rebuildByQualLocked()
		h.mu.Unlock()
		if prev != nil {
			_ = prev.Close()
		}
		h.notifySubs()
		return
	}
	h.connectOne(ctx, name, cfg)
}

// SetServerDisabled toggles a single MCP server's disabled state and reconnects/disconnects it live.
func (h *MCPHub) SetServerDisabled(ctx context.Context, name string, disabled bool) bool {
	h.mu.RLock()
	cfg, ok := h.configs[name]
	h.mu.RUnlock()
	if !ok {
		return false
	}
	cfg.Disabled = disabled
	h.connectOne(ctx, name, cfg)
	return true
}

// ProtoStates converts live MCP server states into official cortex_pb.McpServerState protos.
func (h *MCPHub) ProtoStates() []*cortexpb.McpServerState {
	states := h.States()
	out := make([]*cortexpb.McpServerState, 0, len(states))
	for _, st := range states {
		status := cortexpb.McpServerStatus_MCP_SERVER_STATUS_UNSPECIFIED
		switch st.Status {
		case "connected":
			status = cortexpb.McpServerStatus_MCP_SERVER_STATUS_READY
		case "pending":
			status = cortexpb.McpServerStatus_MCP_SERVER_STATUS_PENDING
		case "error":
			status = cortexpb.McpServerStatus_MCP_SERVER_STATUS_ERROR
		}
		spec := &cortexpb.McpServerSpec{
			ServerName:         st.Name,
			Command:            st.Config.Command,
			Args:               append([]string(nil), st.Config.Args...),
			Env:                st.Config.Env,
			ServerUrl:          st.Config.EffectiveURL(),
			Disabled:           st.Config.Disabled || st.Status == "disabled",
			DisabledTools:      append([]string(nil), st.Config.DisabledTools...),
			EnabledTools:       append([]string(nil), st.Config.EnabledTools...),
			Headers:            st.Config.Headers,
			Cwd:                st.Config.Cwd,
			PluginName:         st.Config.PluginName,
			PluginRoot:         st.Config.PluginRoot,
			PluginVersion:      st.Config.PluginVersion,
			ConfigPath:         st.Config.ConfigPath,
			IsGlobal:           st.Config.IsGlobal,
			OriginalServerName: st.Config.OriginalServerName,
		}
		tools := make([]*chatpb.ChatToolDefinition, 0, len(st.Tools))
		var uiMeta map[string]*cortexpb.McpToolUiMeta
		for _, t := range st.Tools {
			tools = append(tools, &chatpb.ChatToolDefinition{
				Name:             t.Name,
				OriginalName:     t.Name,
				ServerName:       st.Name,
				Description:      t.Description,
				JsonSchemaString: string(t.InputSchema),
			})
			if t.UIMeta != nil && t.UIMeta.ResourceURI != "" {
				if uiMeta == nil {
					uiMeta = make(map[string]*cortexpb.McpToolUiMeta)
				}
				uiMeta[t.Name] = &cortexpb.McpToolUiMeta{
					ResourceUri: t.UIMeta.ResourceURI,
					Visibility:  append([]string(nil), t.UIMeta.Visibility...),
				}
			}
		}
		out = append(out, &cortexpb.McpServerState{
			Spec:         spec,
			Status:       status,
			Error:        st.Error,
			Tools:        tools,
			AuthUrl:      st.AuthURL,
			HasAuthToken: st.HasAuthToken,
			ToolUiMeta:   uiMeta,
			ServerInfo: &cortexpb.McpServerInfo{
				Name: st.Name,
			},
		})
	}
	return out
}

// States returns a deterministic snapshot of all MCP server states.
func (h *MCPHub) States() []MCPServerState {
	h.mu.RLock()
	defer h.mu.RUnlock()
	out := make([]MCPServerState, 0, len(h.states))
	for _, st := range h.states {
		out = append(out, st)
	}
	sort.Slice(out, func(i, j int) bool { return out[i].Name < out[j].Name })
	return out
}

// ToolSpecs returns all connected MCP tools as localtools.ToolSpec entries ready
// to attach to Layer 4 streamGenerateContent requests.
func (h *MCPHub) ToolSpecs() []localtools.ToolSpec {
	h.mu.RLock()
	defer h.mu.RUnlock()
	keys := make([]string, 0, len(h.byQual))
	for k := range h.byQual {
		keys = append(keys, k)
	}
	sort.Strings(keys)
	out := make([]localtools.ToolSpec, 0, len(keys))
	for _, k := range keys {
		t := h.byQual[k]
		out = append(out, localtools.ToolSpec{
			Name:        t.Qualified,
			Description: t.Description,
			JSONSchema:  string(t.InputSchema),
		})
	}
	return out
}

// CallTool invokes an MCP tool by its qualified name (mcp_<server>_<tool>).
func (h *MCPHub) CallTool(ctx context.Context, qualifiedName string, args map[string]any) (string, error) {
	h.mu.RLock()
	tool, ok := h.byQual[qualifiedName]
	var client MCPToolCaller
	if ok {
		client = h.clients[tool.ServerName]
	}
	h.mu.RUnlock()
	if !ok || client == nil {
		return "", fmt.Errorf("unknown MCP tool %q", qualifiedName)
	}
	return client.CallTool(ctx, tool.Name, args)
}

// CallToolRawByServer invokes toolName on serverName with JSON arguments and returns the raw JSON result.
func (h *MCPHub) CallToolRawByServer(ctx context.Context, serverName, toolName, argsJSON string) (string, error) {
	h.mu.RLock()
	client := h.clients[serverName]
	h.mu.RUnlock()
	if client == nil {
		return "", fmt.Errorf("MCP server %q is not connected", serverName)
	}
	args := map[string]any{}
	if strings.TrimSpace(argsJSON) != "" {
		if err := json.Unmarshal([]byte(argsJSON), &args); err != nil {
			return "", fmt.Errorf("invalid arguments_json: %w", err)
		}
	}
	raw, err := client.CallToolRaw(ctx, toolName, args)
	if err != nil {
		return "", err
	}
	return string(raw), nil
}

// ListPrompts queries prompts/list across all connected MCP servers.
func (h *MCPHub) ListPrompts(ctx context.Context) []MCPPrompt {
	h.mu.RLock()
	clients := make(map[string]MCPToolCaller, len(h.clients))
	for name, cli := range h.clients {
		clients[name] = cli
	}
	h.mu.RUnlock()

	var all []MCPPrompt
	for name, cli := range clients {
		pctx, cancel := context.WithTimeout(ctx, 5*time.Second)
		prompts, err := cli.ListPrompts(pctx)
		cancel()
		if err != nil {
			continue
		}
		for i := range prompts {
			if prompts[i].ServerName == "" {
				prompts[i].ServerName = name
			}
		}
		all = append(all, prompts...)
	}
	sort.Slice(all, func(i, j int) bool {
		if all[i].ServerName != all[j].ServerName {
			return all[i].ServerName < all[j].ServerName
		}
		return all[i].Name < all[j].Name
	})
	return all
}

// GetPrompt fetches a specific prompt from a connected MCP server via prompts/get.
func (h *MCPHub) GetPrompt(ctx context.Context, serverName, name string, args map[string]string) (*MCPPromptResult, error) {
	h.mu.RLock()
	client := h.clients[serverName]
	h.mu.RUnlock()
	if client == nil {
		return nil, fmt.Errorf("MCP server %q is not connected", serverName)
	}
	pctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()
	return client.GetPrompt(pctx, name, args)
}

// ListResources queries resources/list across all (or one named) connected MCP servers.
func (h *MCPHub) ListResources(ctx context.Context, serverName, query string) []MCPResource {
	h.mu.RLock()
	clients := make(map[string]MCPToolCaller, len(h.clients))
	for name, cli := range h.clients {
		if serverName == "" || name == serverName {
			clients[name] = cli
		}
	}
	h.mu.RUnlock()

	qLower := strings.ToLower(strings.TrimSpace(query))
	var all []MCPResource
	for name, cli := range clients {
		rctx, cancel := context.WithTimeout(ctx, 5*time.Second)
		resources, err := cli.ListResources(rctx)
		cancel()
		if err != nil {
			continue
		}
		for _, r := range resources {
			if r.ServerName == "" {
				r.ServerName = name
			}
			if qLower != "" &&
				!strings.Contains(strings.ToLower(r.Name), qLower) &&
				!strings.Contains(strings.ToLower(r.URI), qLower) &&
				!strings.Contains(strings.ToLower(r.Description), qLower) {
				continue
			}
			all = append(all, r)
		}
	}
	sort.Slice(all, func(i, j int) bool {
		if all[i].ServerName != all[j].ServerName {
			return all[i].ServerName < all[j].ServerName
		}
		return all[i].URI < all[j].URI
	})
	return all
}

// ReadResource invokes resources/read on a connected MCP server.
func (h *MCPHub) ReadResource(ctx context.Context, serverName, uri string) (*MCPResourceReadResult, error) {
	h.mu.RLock()
	client := h.clients[serverName]
	h.mu.RUnlock()
	if client == nil {
		return nil, fmt.Errorf("MCP server %q is not connected", serverName)
	}
	rctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()
	return client.ReadResource(rctx, uri)
}

// Close shuts down all running MCP subprocesses.
func (h *MCPHub) Close() {
	h.mu.Lock()
	clients := make([]MCPToolCaller, 0, len(h.clients))
	for _, c := range h.clients {
		clients = append(clients, c)
	}
	h.clients = make(map[string]MCPToolCaller)
	h.mu.Unlock()
	for _, c := range clients {
		_ = c.Close()
	}
}

func sanitizeIdent(s string) string {
	var sb strings.Builder
	for _, r := range s {
		if (r >= 'a' && r <= 'z') || (r >= 'A' && r <= 'Z') || (r >= '0' && r <= '9') || r == '_' {
			sb.WriteRune(r)
		} else {
			sb.WriteByte('_')
		}
	}
	return sb.String()
}

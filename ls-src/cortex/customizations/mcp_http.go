package customizations

import (
	"bufio"
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"strings"
	"sync/atomic"
	"time"
)

// MCPToolUIMeta captures MCP App UI metadata from a tool's `_meta.ui` block.
type MCPToolUIMeta struct {
	ResourceURI string   `json:"resourceUri,omitempty"`
	Visibility  []string `json:"visibility,omitempty"`
}

// MCPPromptArgument describes a single argument of an MCP prompt.
type MCPPromptArgument struct {
	Name        string `json:"name"`
	Description string `json:"description,omitempty"`
	Required    bool   `json:"required,omitempty"`
}

// MCPPrompt describes a prompt exposed by an MCP server via prompts/list.
type MCPPrompt struct {
	ServerName  string              `json:"serverName"`
	Name        string              `json:"name"`
	Title       string              `json:"title,omitempty"`
	Description string              `json:"description,omitempty"`
	Arguments   []MCPPromptArgument `json:"arguments,omitempty"`
}

// MCPPromptMessage represents one message returned by prompts/get.
type MCPPromptMessage struct {
	Role        string `json:"role"`
	ContentType string `json:"contentType"` // "text", "image", "resource"
	Text        string `json:"text,omitempty"`
	MimeType    string `json:"mimeType,omitempty"`
	DataBase64  string `json:"data,omitempty"`
	ResourceURI string `json:"resourceUri,omitempty"`
}

// MCPPromptResult represents the response from prompts/get.
type MCPPromptResult struct {
	Description string             `json:"description,omitempty"`
	Messages    []MCPPromptMessage `json:"messages,omitempty"`
}

// MCPResource describes a resource exposed by an MCP server via resources/list.
type MCPResource struct {
	ServerName  string `json:"serverName"`
	URI         string `json:"uri"`
	Name        string `json:"name"`
	Description string `json:"description,omitempty"`
	MimeType    string `json:"mimeType,omitempty"`
}

// MCPResourceReadResult holds the decoded body of resources/read.
type MCPResourceReadResult struct {
	URI        string `json:"uri"`
	Text       string `json:"text,omitempty"`
	BlobBase64 string `json:"blob,omitempty"`
	MimeType   string `json:"mimeType,omitempty"`
	MetaJSON   string `json:"metaJson,omitempty"`
}

// HTTPAuthRequiredError is returned when an HTTP MCP endpoint responds 401 Unauthorized.
type HTTPAuthRequiredError struct {
	StatusCode      int
	WWWAuthenticate string
	Body            string
}

func (e *HTTPAuthRequiredError) Error() string {
	return fmt.Sprintf("http mcp auth required (status %d): %s", e.StatusCode, e.Body)
}

// MCPToolCaller is implemented by both StdioMCPClient and HTTPMCPClient.
type MCPToolCaller interface {
	Tools() []MCPTool
	CallTool(ctx context.Context, toolName string, args map[string]any) (string, error)
	CallToolRaw(ctx context.Context, toolName string, args map[string]any) (json.RawMessage, error)
	ListPrompts(ctx context.Context) ([]MCPPrompt, error)
	GetPrompt(ctx context.Context, name string, args map[string]string) (*MCPPromptResult, error)
	ListResources(ctx context.Context) ([]MCPResource, error)
	ReadResource(ctx context.Context, uri string) (*MCPResourceReadResult, error)
	Close() error
}

// HTTPMCPClient speaks Streamable HTTP JSON-RPC 2.0 (application/json and text/event-stream)
// to remote MCP servers, attaching configured headers or OAuth bearer tokens.
type HTTPMCPClient struct {
	Name       string
	Endpoint   string
	Headers    map[string]string
	HTTPClient *http.Client
	SessionID  string
	nextID     atomic.Int64
	tools      []MCPTool
}

// ConnectHTTPMCP connects to a Streamable HTTP MCP server, performs initialize + tools/list,
// and returns the live client.
func ConnectHTTPMCP(ctx context.Context, name string, cfg MCPServerConfig, httpClient *http.Client) (*HTTPMCPClient, error) {
	endpoint := cfg.EffectiveURL()
	if endpoint == "" {
		return nil, errors.New("mcp server URL is empty")
	}
	if httpClient == nil {
		httpClient = &http.Client{Timeout: 30 * time.Second}
	}
	hdrs := make(map[string]string, len(cfg.Headers))
	for k, v := range cfg.Headers {
		hdrs[k] = v
	}
	c := &HTTPMCPClient{
		Name:       name,
		Endpoint:   endpoint,
		Headers:    hdrs,
		HTTPClient: httpClient,
	}

	initCtx, cancel := context.WithTimeout(ctx, 15*time.Second)
	defer cancel()

	if _, err := c.call(initCtx, "initialize", map[string]any{
		"protocolVersion": "2024-11-05",
		"capabilities":    map[string]any{},
		"clientInfo":      map[string]any{"name": "antigravity", "version": mcpClientVersion()},
	}); err != nil {
		return nil, fmt.Errorf("http mcp initialize: %w", err)
	}

	rawTools, err := c.call(initCtx, "tools/list", map[string]any{})
	if err != nil {
		return nil, fmt.Errorf("http mcp tools/list: %w", err)
	}
	tools, err := decodeToolsList(name, rawTools)
	if err != nil {
		return nil, fmt.Errorf("decode http mcp tools/list: %w", err)
	}
	c.tools = tools
	return c, nil
}

func (c *HTTPMCPClient) call(ctx context.Context, method string, params any) (json.RawMessage, error) {
	id := c.nextID.Add(1)
	payload, err := json.Marshal(jsonRPCReq{JSONRPC: "2.0", ID: id, Method: method, Params: params})
	if err != nil {
		return nil, err
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, c.Endpoint, bytes.NewReader(payload))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Accept", "application/json, text/event-stream")
	if c.SessionID != "" {
		req.Header.Set("Mcp-Session-Id", c.SessionID)
	}
	for k, v := range c.Headers {
		req.Header.Set(k, v)
	}

	resp, err := c.HTTPClient.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if sid := resp.Header.Get("Mcp-Session-Id"); sid != "" {
		c.SessionID = sid
	}
	if resp.StatusCode == http.StatusUnauthorized {
		b, _ := io.ReadAll(io.LimitReader(resp.Body, 4096))
		return nil, &HTTPAuthRequiredError{
			StatusCode:      resp.StatusCode,
			WWWAuthenticate: resp.Header.Get("WWW-Authenticate"),
			Body:            strings.TrimSpace(string(b)),
		}
	}
	if resp.StatusCode >= 400 {
		b, _ := io.ReadAll(io.LimitReader(resp.Body, 4096))
		return nil, fmt.Errorf("http mcp status %d: %s", resp.StatusCode, strings.TrimSpace(string(b)))
	}

	ct := strings.ToLower(resp.Header.Get("Content-Type"))
	var rawResp []byte
	if strings.Contains(ct, "text/event-stream") {
		sc := bufio.NewScanner(resp.Body)
		sc.Buffer(make([]byte, 0, 64*1024), 4<<20)
		for sc.Scan() {
			line := strings.TrimSpace(sc.Text())
			if strings.HasPrefix(line, "data:") {
				data := strings.TrimSpace(strings.TrimPrefix(line, "data:"))
				if data != "" && data != "[DONE]" {
					rawResp = []byte(data)
					var probe jsonRPCResp
					if json.Unmarshal(rawResp, &probe) == nil && probe.ID == id {
						break
					}
				}
			}
		}
	} else {
		rawResp, err = io.ReadAll(io.LimitReader(resp.Body, 4<<20))
		if err != nil {
			return nil, err
		}
	}

	var rpcResp jsonRPCResp
	if err := json.Unmarshal(rawResp, &rpcResp); err != nil {
		return nil, err
	}
	if rpcResp.Error != nil {
		return nil, fmt.Errorf("rpc error %d: %s", rpcResp.Error.Code, rpcResp.Error.Message)
	}
	return rpcResp.Result, nil
}

func (c *HTTPMCPClient) Tools() []MCPTool {
	out := make([]MCPTool, len(c.tools))
	copy(out, c.tools)
	return out
}

func (c *HTTPMCPClient) CallToolRaw(ctx context.Context, toolName string, args map[string]any) (json.RawMessage, error) {
	if args == nil {
		args = map[string]any{}
	}
	return c.call(ctx, "tools/call", map[string]any{
		"name":      toolName,
		"arguments": args,
	})
}

func (c *HTTPMCPClient) CallTool(ctx context.Context, toolName string, args map[string]any) (string, error) {
	raw, err := c.CallToolRaw(ctx, toolName, args)
	if err != nil {
		return "", err
	}
	return decodeToolCallText(raw)
}

func (c *HTTPMCPClient) ListPrompts(ctx context.Context) ([]MCPPrompt, error) {
	raw, err := c.call(ctx, "prompts/list", map[string]any{})
	if err != nil {
		return nil, err
	}
	return decodePromptsList(c.Name, raw)
}

func (c *HTTPMCPClient) GetPrompt(ctx context.Context, name string, args map[string]string) (*MCPPromptResult, error) {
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

func (c *HTTPMCPClient) ListResources(ctx context.Context) ([]MCPResource, error) {
	raw, err := c.call(ctx, "resources/list", map[string]any{})
	if err != nil {
		return nil, err
	}
	return decodeResourcesList(c.Name, raw)
}

func (c *HTTPMCPClient) ReadResource(ctx context.Context, uri string) (*MCPResourceReadResult, error) {
	raw, err := c.call(ctx, "resources/read", map[string]any{"uri": uri})
	if err != nil {
		return nil, err
	}
	return decodeResourceRead(uri, raw)
}

func (c *HTTPMCPClient) Close() error { return nil }

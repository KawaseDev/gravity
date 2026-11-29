package client

import (
	"bufio"
	"bytes"
	"context"
	"crypto/tls"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"maps"
	"net"
	"net/http"
	"net/url"
	"strings"
	"time"

	"golang.org/x/oauth2"
	"google.golang.org/protobuf/encoding/protojson"
	"google.golang.org/protobuf/proto"

	api_go_proto "lsrestored/gen/devtools/jetski/boq/api/proto/api_go_proto"
)

const (
	defaultUnaryTimeout = 30 * time.Second
	defaultProxyTimeout = 10 * time.Minute
	maxResponseBytes    = 32 * 1024 * 1024 // 32 MiB (0x2000000)
	maxErrorBodyBytes   = 64 * 1024        // 64 KiB (0x10000)
	maxErrorDrainBytes  = 4 * 1024         // 4 KiB (0x1000)
)

// orig: global @0x14c7b14c0 (DiscardUnknown: true)
var protojsonUnmarshalOpts = protojson.UnmarshalOptions{
	DiscardUnknown: true,
}

// HTTPDoer executes HTTP requests. *http.Client satisfies this interface.
type HTTPDoer interface {
	Do(*http.Request) (*http.Response, error)
}

// AuthProvider supplies dynamic OAuth token sources and custom HTTP headers for APIClient requests.
type AuthProvider interface {
	GetTokenSource(context.Context) (oauth2.TokenSource, bool, error)
	SetHTTPHeaders(*http.Request)
}

// APIClientConfig configures NewAPIClient.
// UNCERTAIN(struct name and field names not present in RTTI since passed by value; field offsets and types verified from NewAPIClient @0x1430fbba0 and APIClient RTTI)
type APIClientConfig struct {
	BaseURL      string
	HTTPClient   HTTPDoer
	TokenSource  oauth2.TokenSource
	QuotaProject string
	AuthProvider AuthProvider
	ExtraHeaders map[string]string
	Timeout      time.Duration
}

// APIClient invokes Jetski Remote Control HTTP/JSON v1internal endpoints.
type APIClient struct {
	baseURL      string
	httpClient   HTTPDoer
	tokenSource  oauth2.TokenSource
	quotaProject string
	authProvider AuthProvider
	extraHeaders map[string]string
	unaryTimeout time.Duration
	proxyTimeout time.Duration
	nowFn        func() time.Time
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.NewAPIClient @0x1430fbba0 pclntab_size=544 conf=high
func NewAPIClient(cfg APIClientConfig) (*APIClient, error) {
	baseURL, err := normalizeBaseURL(cfg.BaseURL)
	if err != nil {
		return nil, err
	}

	httpClient := cfg.HTTPClient
	if httpClient == nil {
		httpClient = newDefaultHTTPClient(baseURL)
	}

	unaryTimeout := cfg.Timeout
	proxyTimeout := cfg.Timeout
	if unaryTimeout == 0 {
		unaryTimeout = defaultUnaryTimeout
		proxyTimeout = defaultProxyTimeout
	}

	var extraHeaders map[string]string
	if len(cfg.ExtraHeaders) > 0 {
		extraHeaders = maps.Clone(cfg.ExtraHeaders)
	}

	return &APIClient{
		baseURL:      baseURL,
		httpClient:   httpClient,
		tokenSource:  cfg.TokenSource,
		quotaProject: cfg.QuotaProject,
		authProvider: cfg.AuthProvider,
		extraHeaders: extraHeaders,
		unaryTimeout: unaryTimeout,
		proxyTimeout: proxyTimeout,
		nowFn:        time.Now,
	}, nil
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*APIClient).ListInstances @0x1430fbdc0 pclntab_size=960 conf=high
func (c *APIClient) ListInstances(ctx context.Context, req *api_go_proto.ListInstancesRequest) (*api_go_proto.ListInstancesResponse, error) {
	ctx, cancel := withDefaultTimeout(ctx, c.unaryTimeout)
	defer cancel()

	endpointURL := c.endpoint("ListInstances")
	if project := req.GetProject(); project != "" {
		endpointURL = endpointURL + "?project=" + url.QueryEscape(project)
	}

	httpReq, err := http.NewRequestWithContext(ctx, http.MethodGet, endpointURL, nil)
	if err != nil {
		return nil, fmt.Errorf("ListInstances: building request: %v", err)
	}
	httpReq.Header.Set("Accept", "application/json")

	resp := &api_go_proto.ListInstancesResponse{}
	if err := c.doUnary(ctx, "ListInstances", httpReq, resp); err != nil {
		return nil, err
	}
	return resp, nil
}

// validateProxyCommandRequest validates required fields of ProxyCommandRequest.
// Inlined into ProxyCommand and StreamProxyCommand in the binary.
func validateProxyCommandRequest(req *api_go_proto.ProxyCommandRequest) error {
	if req.GetTargetInstanceUuid() == "" {
		return errors.New("target_instance_uuid is required")
	}
	if req.GetRpcPath() == "" {
		return errors.New("rpc_path is required")
	}
	return nil
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*APIClient).ProxyCommand @0x1430fc180 pclntab_size=1056 conf=high
func (c *APIClient) ProxyCommand(ctx context.Context, req *api_go_proto.ProxyCommandRequest) (*api_go_proto.ProxyCommandResponse, error) {
	if err := validateProxyCommandRequest(req); err != nil {
		return nil, fmt.Errorf("ProxyCommand: %w", err)
	}

	ctx, cancel := withDefaultTimeout(ctx, c.proxyTimeout)
	defer cancel()

	httpReq, err := c.newJSONPostRequest(ctx, c.endpoint("ProxyCommand"), req)
	if err != nil {
		return nil, fmt.Errorf("ProxyCommand: building request: %v", err)
	}

	resp := &api_go_proto.ProxyCommandResponse{}
	if err := c.doUnary(ctx, "ProxyCommand", httpReq, resp); err != nil {
		return nil, err
	}
	return resp, nil
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*APIClient).StreamProxyCommand @0x1430fc5a0 pclntab_size=1664 conf=high
// Folded compiler artifact: (*APIClient).StreamProxyCommand.deferwrap1 @0x1431082a0 pclntab_size=64
func (c *APIClient) StreamProxyCommand(ctx context.Context, req *api_go_proto.ProxyCommandRequest, onChunk func(*api_go_proto.ProxyCommandResponse) error) error {
	if err := validateProxyCommandRequest(req); err != nil {
		return fmt.Errorf("StreamProxyCommand: %w", err)
	}
	if onChunk == nil {
		return errors.New("StreamProxyCommand: onChunk callback is required")
	}

	httpReq, err := c.newJSONPostRequest(ctx, c.endpoint("StreamProxyCommand"), req)
	if err != nil {
		return fmt.Errorf("StreamProxyCommand: building request: %v", err)
	}
	if err := c.applyAuth(ctx, httpReq); err != nil {
		return fmt.Errorf("StreamProxyCommand: %w", err)
	}

	resp, err := c.httpClient.Do(httpReq)
	if err != nil {
		if ctx.Err() != nil {
			return ctx.Err()
		}
		return fmt.Errorf("StreamProxyCommand: executing request: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return c.readAndClassifyError("StreamProxyCommand", resp)
	}

	return c.readJSONStream(ctx, "StreamProxyCommand", resp.Body, resp.Header, onChunk)
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*APIClient).InitiateMeshSession @0x1430fcc20 pclntab_size=832 conf=high
func (c *APIClient) InitiateMeshSession(ctx context.Context, req *api_go_proto.InitiateMeshSessionRequest) (*api_go_proto.InitiateMeshSessionResponse, error) {
	if req.GetTargetInstanceId() == "" || req.GetClientInstanceId() == "" || req.GetWebCryptoPubKey() == "" {
		return nil, errors.New("InitiateMeshSession: target_instance_id, client_instance_id, and web_crypto_pub_key are required")
	}

	ctx, cancel := withDefaultTimeout(ctx, c.unaryTimeout)
	defer cancel()

	httpReq, err := c.newJSONPostRequest(ctx, c.endpoint("InitiateMeshSession"), req)
	if err != nil {
		return nil, fmt.Errorf("InitiateMeshSession: building request: %v", err)
	}

	resp := &api_go_proto.InitiateMeshSessionResponse{}
	if err := c.doUnary(ctx, "InitiateMeshSession", httpReq, resp); err != nil {
		return nil, err
	}
	return resp, nil
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*APIClient).SendSignalingMessage @0x1430fcf60 pclntab_size=800 conf=high
func (c *APIClient) SendSignalingMessage(ctx context.Context, req *api_go_proto.SendSignalingMessageRequest) (*api_go_proto.SendSignalingMessageResponse, error) {
	if req.GetSessionId() == "" || req.GetPayload() == "" {
		return nil, errors.New("SendSignalingMessage: session_id and payload are required")
	}

	ctx, cancel := withDefaultTimeout(ctx, c.unaryTimeout)
	defer cancel()

	httpReq, err := c.newJSONPostRequest(ctx, c.endpoint("SendSignalingMessage"), req)
	if err != nil {
		return nil, fmt.Errorf("SendSignalingMessage: building request: %v", err)
	}

	resp := &api_go_proto.SendSignalingMessageResponse{}
	if err := c.doUnary(ctx, "SendSignalingMessage", httpReq, resp); err != nil {
		return nil, err
	}
	return resp, nil
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*APIClient).PollSignalingMessages @0x1430fd280 pclntab_size=832 conf=high
func (c *APIClient) PollSignalingMessages(ctx context.Context, req *api_go_proto.PollSignalingMessagesRequest) (*api_go_proto.PollSignalingMessagesResponse, error) {
	if req.GetSessionId() == "" && req.GetInstanceId() == "" {
		return nil, errors.New("PollSignalingMessages: session_id or instance_id is required")
	}

	ctx, cancel := withDefaultTimeout(ctx, c.unaryTimeout)
	defer cancel()

	httpReq, err := c.newJSONPostRequest(ctx, c.endpoint("PollSignalingMessages"), req)
	if err != nil {
		return nil, fmt.Errorf("PollSignalingMessages: building request: %v", err)
	}

	resp := &api_go_proto.PollSignalingMessagesResponse{}
	if err := c.doUnary(ctx, "PollSignalingMessages", httpReq, resp); err != nil {
		return nil, err
	}
	return resp, nil
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.withDefaultTimeout @0x1430fd5c0 pclntab_size=160 conf=high
// Folded compiler artifacts: withDefaultTimeout.func1 @0x143108d00 pclntab_size=32, withDefaultTimeout.func2 @0x143108d20 pclntab_size=32
func withDefaultTimeout(ctx context.Context, timeout time.Duration) (context.Context, context.CancelFunc) {
	if timeout <= 0 {
		return ctx, func() {}
	}
	if _, ok := ctx.Deadline(); ok {
		return ctx, func() {}
	}
	return context.WithTimeout(ctx, timeout)
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*APIClient).endpoint @0x1430fd660 pclntab_size=224 conf=high
func (c *APIClient) endpoint(method string) string {
	if method != "" {
		method = strings.ToLower(method[:1]) + method[1:]
	}
	return c.baseURL + "/v1internal:" + method
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*APIClient).newJSONPostRequest @0x1430fd740 pclntab_size=864 conf=high
func (c *APIClient) newJSONPostRequest(ctx context.Context, endpointURL string, msg proto.Message) (*http.Request, error) {
	body, err := protojson.Marshal(msg)
	if err != nil {
		return nil, fmt.Errorf("marshaling request: %v", err)
	}
	httpReq, err := http.NewRequestWithContext(ctx, http.MethodPost, endpointURL, bytes.NewReader(body))
	if err != nil {
		return nil, err
	}
	httpReq.Header.Set("Content-Type", "application/json")
	httpReq.Header.Set("Accept", "application/json")
	return httpReq, nil
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*APIClient).resolveTokenSource @0x1430fdaa0 pclntab_size=288 conf=high
func (c *APIClient) resolveTokenSource(ctx context.Context) (oauth2.TokenSource, error) {
	if c.tokenSource != nil {
		return c.tokenSource, nil
	}
	if c.authProvider == nil {
		return nil, nil
	}
	ts, _, err := c.authProvider.GetTokenSource(ctx)
	if err != nil {
		return nil, fmt.Errorf("resolving token source: %w", err)
	}
	return ts, nil
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*APIClient).applyAuth @0x1430fdbc0 pclntab_size=1184 conf=high
func (c *APIClient) applyAuth(ctx context.Context, req *http.Request) error {
	for k, v := range c.extraHeaders {
		req.Header.Set(k, v)
	}
	if c.authProvider != nil {
		c.authProvider.SetHTTPHeaders(req)
	}
	ts, err := c.resolveTokenSource(ctx)
	if err != nil {
		return err
	}
	if ts != nil {
		tok, err := ts.Token()
		if err != nil {
			return fmt.Errorf("fetching auth token: %w", err)
		}
		if tok != nil && tok.AccessToken != "" {
			req.Header.Set("Authorization", "Bearer "+tok.AccessToken)
		}
	}
	if c.quotaProject != "" {
		req.Header.Set("x-goog-user-project", c.quotaProject)
	}
	return nil
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*APIClient).doUnary @0x1430fe060 pclntab_size=2304 conf=high
// Folded compiler artifact: (*APIClient).doUnary.deferwrap1 @0x1431082e0 pclntab_size=64
func (c *APIClient) doUnary(ctx context.Context, op string, req *http.Request, out proto.Message) error {
	if err := c.applyAuth(ctx, req); err != nil {
		return fmt.Errorf("%s: %w", op, err)
	}

	resp, err := c.httpClient.Do(req)
	if err != nil {
		if ctx.Err() != nil {
			return ctx.Err()
		}
		return fmt.Errorf("%s: executing request: %w", op, err)
	}
	defer resp.Body.Close()

	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return c.readAndClassifyError(op, resp)
	}

	body, err := io.ReadAll(io.LimitReader(resp.Body, maxResponseBytes+1))
	if err != nil {
		if ctx.Err() != nil {
			return ctx.Err()
		}
		return fmt.Errorf("%s: reading response body: %w", op, err)
	}
	if len(body) > maxResponseBytes {
		return fmt.Errorf("%s: response body exceeded %d bytes", op, maxResponseBytes)
	}
	if len(bytes.TrimSpace(body)) == 0 {
		return nil
	}
	if err := protojsonUnmarshalOpts.Unmarshal(body, out); err != nil {
		return fmt.Errorf("%s: unmarshaling response: %v", op, err)
	}
	return nil
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*APIClient).readJSONStream @0x1430fe960 pclntab_size=2336 conf=high
func (c *APIClient) readJSONStream(ctx context.Context, op string, body io.Reader, headers http.Header, onChunk func(*api_go_proto.ProxyCommandResponse) error) error {
	br := bufio.NewReader(body)
	first, err := peekFirstNonSpace(br)
	if errors.Is(err, io.EOF) {
		return nil
	}
	if err != nil {
		if ctx.Err() != nil {
			return ctx.Err()
		}
		return fmt.Errorf("%s: reading stream: %w", op, err)
	}

	dec := json.NewDecoder(br)
	if first == '[' {
		tok, err := dec.Token()
		if err != nil {
			if ctx.Err() != nil {
				return ctx.Err()
			}
			return fmt.Errorf("%s: reading stream opening token: %w", op, err)
		}
		delim, ok := tok.(json.Delim)
		if !ok || delim != '[' {
			return fmt.Errorf("%s: unexpected stream opening token %v", op, tok)
		}

		for dec.More() {
			var raw json.RawMessage
			if err := dec.Decode(&raw); err != nil {
				if ctx.Err() != nil {
					return ctx.Err()
				}
				return wrapStreamDecodeError(op, "decoding stream chunk", err)
			}
			if err := c.dispatchJSONStreamElement(op, raw, headers, onChunk); err != nil {
				return err
			}
		}

		tok, err = dec.Token()
		if err != nil {
			if ctx.Err() != nil {
				return ctx.Err()
			}
			return wrapStreamDecodeError(op, "reading stream closing token", err)
		}
		delim, ok = tok.(json.Delim)
		if !ok || delim != ']' {
			return fmt.Errorf("%s: unexpected stream closing token %v", op, tok)
		}
		return nil
	}

	for {
		var raw json.RawMessage
		if err := dec.Decode(&raw); err != nil {
			if errors.Is(err, io.EOF) {
				return nil
			}
			if ctx.Err() != nil {
				return ctx.Err()
			}
			return wrapStreamDecodeError(op, "decoding stream chunk", err)
		}
		if err := c.dispatchJSONStreamElement(op, raw, headers, onChunk); err != nil {
			return err
		}
	}
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.wrapStreamDecodeError @0x1430ff280 pclntab_size=1120 conf=high
func wrapStreamDecodeError(op, step string, err error) error {
	if errors.Is(err, io.ErrUnexpectedEOF) {
		return fmt.Errorf("%s: %s: %w", op, step, err)
	}
	var syntaxErr *json.SyntaxError
	if errors.Is(err, io.EOF) || (errors.As(err, &syntaxErr) && syntaxErr.Error() == "unexpected end of JSON input") {
		return fmt.Errorf("%s: %s: %w: %v", op, step, io.ErrUnexpectedEOF, err)
	}
	return fmt.Errorf("%s: %s: %w", op, step, err)
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*APIClient).dispatchJSONStreamElement @0x1430ff6e0 pclntab_size=640 conf=high
func (c *APIClient) dispatchJSONStreamElement(op string, raw json.RawMessage, headers http.Header, onChunk func(*api_go_proto.ProxyCommandResponse) error) error {
	if isStreamErrorEnvelope(raw) {
		return classifyErrorBody(op, http.StatusOK, headers, raw, c.nowFn())
	}
	chunk := &api_go_proto.ProxyCommandResponse{}
	if err := protojsonUnmarshalOpts.Unmarshal(raw, chunk); err != nil {
		return fmt.Errorf("%s: unmarshaling stream chunk: %v", op, err)
	}
	return onChunk(chunk)
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.peekFirstNonSpace @0x1430ff960 pclntab_size=256 conf=high
func peekFirstNonSpace(br *bufio.Reader) (byte, error) {
	for {
		b, err := br.ReadByte()
		if err != nil {
			return 0, err
		}
		switch b {
		case ' ', '\t', '\r', '\n':
			continue
		default:
			if err := br.UnreadByte(); err != nil {
				return 0, err
			}
			return b, nil
		}
	}
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.isStreamErrorEnvelope @0x1430ffa60 pclntab_size=224 conf=high
func isStreamErrorEnvelope(raw json.RawMessage) bool {
	var env struct {
		Error json.RawMessage `json:"error"`
	}
	if err := json.Unmarshal(raw, &env); err != nil {
		return false
	}
	trimmed := bytes.TrimSpace(env.Error)
	return len(trimmed) > 0 && trimmed[0] == '{'
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*APIClient).readAndClassifyError @0x1430ffb40 pclntab_size=640 conf=high
func (c *APIClient) readAndClassifyError(op string, resp *http.Response) error {
	body, _ := io.ReadAll(io.LimitReader(resp.Body, maxErrorBodyBytes))
	_, _ = io.Copy(io.Discard, io.LimitReader(resp.Body, maxErrorDrainBytes))
	return classifyErrorBody(op, resp.StatusCode, resp.Header, body, c.nowFn())
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.normalizeBaseURL @0x1431012c0 pclntab_size=448 conf=high
func normalizeBaseURL(raw string) (string, error) {
	trimmed := strings.TrimSpace(raw)
	if trimmed == "" {
		return "", errors.New("base URL is required")
	}
	if !strings.HasPrefix(trimmed, "http://") && !strings.HasPrefix(trimmed, "https://") {
		trimmed = "https://" + trimmed
	}
	u, err := url.Parse(trimmed)
	if err != nil || u.Host == "" {
		return "", fmt.Errorf("invalid base URL %q", raw)
	}
	return strings.TrimRight(trimmed, "/"), nil
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.newDefaultHTTPClient @0x143101480 pclntab_size=416 conf=high
func newDefaultHTTPClient(baseURL string) *http.Client {
	dialer := &net.Dialer{
		Timeout:   30 * time.Second,
		KeepAlive: 30 * time.Second,
	}
	skipVerify := shouldSkipTLSVerify(baseURL)
	transport := &http.Transport{
		Proxy:               http.ProxyFromEnvironment,
		DialContext:         dialer.DialContext,
		TLSClientConfig:     &tls.Config{InsecureSkipVerify: skipVerify},
		ForceAttemptHTTP2:   true,
		MaxIdleConns:        100,
		MaxIdleConnsPerHost: 20,
		IdleConnTimeout:     90 * time.Second,
	}
	return &http.Client{Transport: transport}
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.shouldSkipTLSVerify @0x143101620 pclntab_size=160 conf=high
func shouldSkipTLSVerify(baseURL string) bool {
	u, err := url.Parse(baseURL)
	if err != nil {
		return false
	}
	host := u.Hostname()
	return host == "localhost" || strings.HasSuffix(host, ".borg.google.com")
}

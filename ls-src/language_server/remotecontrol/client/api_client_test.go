package client

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"golang.org/x/oauth2"
	"google.golang.org/protobuf/encoding/protojson"
	"google.golang.org/protobuf/proto"

	api_go_proto "lsrestored/gen/devtools/jetski/boq/api/proto/api_go_proto"
)

type stubAuthProvider struct {
	headers map[string]string
	ts      oauth2.TokenSource
	tsErr   error
	called  int
}

func (p *stubAuthProvider) GetTokenSource(ctx context.Context) (oauth2.TokenSource, bool, error) {
	p.called++
	return p.ts, p.ts != nil, p.tsErr
}

func (p *stubAuthProvider) SetHTTPHeaders(req *http.Request) {
	for k, v := range p.headers {
		req.Header.Set(k, v)
	}
}

type failingTokenSource struct {
	err error
}

func (f failingTokenSource) Token() (*oauth2.Token, error) {
	return nil, f.err
}

type roundTripFunc func(*http.Request) (*http.Response, error)

func (f roundTripFunc) Do(req *http.Request) (*http.Response, error) {
	return f(req)
}

func TestNormalizeBaseURL(t *testing.T) {
	tests := []struct {
		raw     string
		want    string
		wantErr string
	}{
		{raw: "https://example.googleapis.com///", want: "https://example.googleapis.com"},
		{raw: "  http://localhost:8080/  ", want: "http://localhost:8080"},
		{raw: "cloudcode-pa.googleapis.com/", want: "https://cloudcode-pa.googleapis.com"},
		{raw: "   ", wantErr: "base URL is required"},
		{raw: "https://", wantErr: `invalid base URL "https://"`},
		{raw: "http://[::1", wantErr: `invalid base URL "http://[::1"`},
	}

	for _, tc := range tests {
		got, err := normalizeBaseURL(tc.raw)
		if tc.wantErr != "" {
			if err == nil || err.Error() != tc.wantErr {
				t.Errorf("normalizeBaseURL(%q) err = %v, want %q", tc.raw, err, tc.wantErr)
			}
			continue
		}
		if err != nil {
			t.Errorf("normalizeBaseURL(%q) unexpected err: %v", tc.raw, err)
		}
		if got != tc.want {
			t.Errorf("normalizeBaseURL(%q) = %q, want %q", tc.raw, got, tc.want)
		}
	}
}

func TestShouldSkipTLSVerifyAndDefaultHTTPClient(t *testing.T) {
	cases := []struct {
		url  string
		want bool
	}{
		{"https://localhost:8443", true},
		{"http://localhost", true},
		{"https://my-job.borg.google.com:443", true},
		{"https://a.b.borg.google.com", true},
		{"https://borg.google.com", false},
		{"https://cloudcode-pa.googleapis.com", false},
		{"https://notlocalhost:8443", false},
		{"://bad", false},
	}
	for _, tc := range cases {
		if got := shouldSkipTLSVerify(tc.url); got != tc.want {
			t.Errorf("shouldSkipTLSVerify(%q) = %v, want %v", tc.url, got, tc.want)
		}
	}

	cLocal := newDefaultHTTPClient("https://localhost:8443")
	trLocal, ok := cLocal.Transport.(*http.Transport)
	if !ok {
		t.Fatalf("expected *http.Transport")
	}
	if trLocal.TLSClientConfig == nil || !trLocal.TLSClientConfig.InsecureSkipVerify {
		t.Fatalf("expected InsecureSkipVerify=true for localhost")
	}
	if !trLocal.ForceAttemptHTTP2 || trLocal.MaxIdleConns != 100 || trLocal.MaxIdleConnsPerHost != 20 || trLocal.IdleConnTimeout != 90*time.Second {
		t.Fatalf("unexpected transport defaults: %+v", trLocal)
	}

	cProd := newDefaultHTTPClient("https://cloudcode-pa.googleapis.com")
	trProd := cProd.Transport.(*http.Transport)
	if trProd.TLSClientConfig == nil || trProd.TLSClientConfig.InsecureSkipVerify {
		t.Fatalf("expected InsecureSkipVerify=false for prod host")
	}
}

func TestNewAPIClientDefaultsAndExtraHeadersClone(t *testing.T) {
	extra := map[string]string{"X-Test": "v1"}
	c, err := NewAPIClient(APIClientConfig{
		BaseURL:      "https://example.test",
		ExtraHeaders: extra,
	})
	if err != nil {
		t.Fatalf("NewAPIClient: %v", err)
	}
	extra["X-Test"] = "mutated"
	if c.extraHeaders["X-Test"] != "v1" {
		t.Fatalf("expected ExtraHeaders to be cloned")
	}
	if c.unaryTimeout != 30*time.Second || c.proxyTimeout != 10*time.Minute {
		t.Fatalf("unexpected default timeouts: unary=%v proxy=%v", c.unaryTimeout, c.proxyTimeout)
	}

	c2, err := NewAPIClient(APIClientConfig{
		BaseURL: "https://example.test",
		Timeout: 7 * time.Second,
	})
	if err != nil {
		t.Fatalf("NewAPIClient custom timeout: %v", err)
	}
	if c2.unaryTimeout != 7*time.Second || c2.proxyTimeout != 7*time.Second {
		t.Fatalf("expected custom Timeout to set both unary & proxy timeouts, got unary=%v proxy=%v", c2.unaryTimeout, c2.proxyTimeout)
	}
	if got := c2.endpoint("ListInstances"); got != "https://example.test/v1internal:listInstances" {
		t.Fatalf("endpoint = %q", got)
	}
	if got := c2.endpoint(""); got != "https://example.test/v1internal:" {
		t.Fatalf("empty endpoint = %q", got)
	}
}

func TestAPIClient_AuthHeaderAndTokenResolution(t *testing.T) {
	t.Run("static token source beats authProvider and preserves header precedence", func(t *testing.T) {
		var captured http.Header
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			captured = r.Header.Clone()
			w.WriteHeader(http.StatusOK)
			_, _ = w.Write([]byte(`{}`))
		}))
		defer srv.Close()

		ap := &stubAuthProvider{
			headers: map[string]string{
				"X-Shared":   "from-provider",
				"X-Provider": "yes",
			},
			ts: oauth2.StaticTokenSource(&oauth2.Token{AccessToken: "provider-token"}),
		}
		c, err := NewAPIClient(APIClientConfig{
			BaseURL:      srv.URL,
			HTTPClient:   srv.Client(),
			TokenSource:  oauth2.StaticTokenSource(&oauth2.Token{AccessToken: "static-token"}),
			QuotaProject: "my-quota-proj",
			AuthProvider: ap,
			ExtraHeaders: map[string]string{
				"X-Shared": "from-extra",
				"X-Extra":  "ok",
			},
		})
		if err != nil {
			t.Fatalf("NewAPIClient: %v", err)
		}

		if _, err := c.ListInstances(context.Background(), nil); err != nil {
			t.Fatalf("ListInstances: %v", err)
		}
		if ap.called != 0 {
			t.Fatalf("expected AuthProvider.GetTokenSource not called when static TokenSource set, got %d", ap.called)
		}
		if captured.Get("X-Extra") != "ok" {
			t.Errorf("X-Extra = %q", captured.Get("X-Extra"))
		}
		if captured.Get("X-Shared") != "from-provider" {
			t.Errorf("X-Shared = %q, want from-provider", captured.Get("X-Shared"))
		}
		if captured.Get("X-Provider") != "yes" {
			t.Errorf("X-Provider = %q", captured.Get("X-Provider"))
		}
		if captured.Get("Authorization") != "Bearer static-token" {
			t.Errorf("Authorization = %q", captured.Get("Authorization"))
		}
		if captured.Get("x-goog-user-project") != "my-quota-proj" {
			t.Errorf("x-goog-user-project = %q", captured.Get("x-goog-user-project"))
		}
	})

	t.Run("authProvider token source resolution and error wrapping", func(t *testing.T) {
		wantErr := errors.New("no creds")
		c, _ := NewAPIClient(APIClientConfig{
			BaseURL:      "https://example.test",
			AuthProvider: &stubAuthProvider{tsErr: wantErr},
		})
		_, err := c.ListInstances(context.Background(), nil)
		if !errors.Is(err, wantErr) || !strings.Contains(err.Error(), "ListInstances: resolving token source:") {
			t.Fatalf("unexpected error: %v", err)
		}

		tokErr := errors.New("token expired")
		c2, _ := NewAPIClient(APIClientConfig{
			BaseURL:     "https://example.test",
			TokenSource: failingTokenSource{err: tokErr},
		})
		_, err = c2.ListInstances(context.Background(), nil)
		if !errors.Is(err, tokErr) || !strings.Contains(err.Error(), "ListInstances: fetching auth token:") {
			t.Fatalf("unexpected error: %v", err)
		}
	})
}

func TestAPIClient_UnaryRPCs(t *testing.T) {
	mux := http.NewServeMux()
	mux.HandleFunc("/v1internal:listInstances", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet {
			t.Errorf("ListInstances method = %s, want GET", r.Method)
		}
		if r.Header.Get("Accept") != "application/json" {
			t.Errorf("Accept = %q", r.Header.Get("Accept"))
		}
		if r.URL.Query().Get("project") != "proj/a b" {
			t.Errorf("project query = %q", r.URL.Query().Get("project"))
		}
		_, _ = w.Write([]byte(`{"instances":[{"uuid":"u1","status":"INSTANCE_STATUS_CONNECTED"}],"maxConnectedInstances":5,"unknownFutureField":true}`))
	})
	mux.HandleFunc("/v1internal:proxyCommand", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			t.Errorf("ProxyCommand method = %s", r.Method)
		}
		if r.Header.Get("Content-Type") != "application/json" {
			t.Errorf("Content-Type = %q", r.Header.Get("Content-Type"))
		}
		body, _ := io.ReadAll(r.Body)
		var req api_go_proto.ProxyCommandRequest
		if err := protojson.Unmarshal(body, &req); err != nil {
			t.Errorf("unmarshal ProxyCommandRequest: %v", err)
		}
		if req.GetTargetInstanceUuid() != "u1" || req.GetRpcPath() != "/svc/Method" {
			t.Errorf("unexpected req: %+v", &req)
		}
		resp := &api_go_proto.ProxyCommandResponse{
			Payload: []byte(`{"ok":true}`),
			Headers: map[string]string{"X-Resp": "1"},
		}
		b, _ := protojson.Marshal(resp)
		_, _ = w.Write(b)
	})
	mux.HandleFunc("/v1internal:initiateMeshSession", func(w http.ResponseWriter, r *http.Request) {
		_, _ = w.Write([]byte(`{"sessionId":"sess-1","stunServers":["stun:a"],"signalingTimeoutMs":"5000"}`))
	})
	mux.HandleFunc("/v1internal:sendSignalingMessage", func(w http.ResponseWriter, r *http.Request) {
		// Empty 200 body must succeed cleanly.
		w.WriteHeader(http.StatusOK)
	})
	mux.HandleFunc("/v1internal:pollSignalingMessages", func(w http.ResponseWriter, r *http.Request) {
		_, _ = w.Write([]byte(`{"messages":[{"sessionId":"sess-1","payload":"hello"}]}`))
	})

	srv := httptest.NewServer(mux)
	defer srv.Close()

	c, err := NewAPIClient(APIClientConfig{BaseURL: srv.URL, HTTPClient: srv.Client()})
	if err != nil {
		t.Fatalf("NewAPIClient: %v", err)
	}
	ctx := context.Background()

	listResp, err := c.ListInstances(ctx, &api_go_proto.ListInstancesRequest{Project: proto.String("proj/a b")})
	if err != nil {
		t.Fatalf("ListInstances: %v", err)
	}
	if len(listResp.GetInstances()) != 1 || listResp.GetMaxConnectedInstances() != 5 {
		t.Fatalf("unexpected ListInstancesResponse: %+v", listResp)
	}

	proxyResp, err := c.ProxyCommand(ctx, &api_go_proto.ProxyCommandRequest{
		TargetInstanceUuid: proto.String("u1"),
		RpcPath:            proto.String("/svc/Method"),
		Payload:            []byte(`{}`),
	})
	if err != nil {
		t.Fatalf("ProxyCommand: %v", err)
	}
	if string(proxyResp.GetPayload()) != `{"ok":true}` || proxyResp.GetHeaders()["X-Resp"] != "1" {
		t.Fatalf("unexpected ProxyCommandResponse: %+v", proxyResp)
	}

	meshResp, err := c.InitiateMeshSession(ctx, &api_go_proto.InitiateMeshSessionRequest{
		TargetInstanceId: proto.String("target-1"),
		ClientInstanceId: proto.String("client-1"),
		WebCryptoPubKey:  proto.String("pubkey"),
	})
	if err != nil {
		t.Fatalf("InitiateMeshSession: %v", err)
	}
	if meshResp.GetSessionId() != "sess-1" || meshResp.GetSignalingTimeoutMs() != 5000 {
		t.Fatalf("unexpected InitiateMeshSessionResponse: %+v", meshResp)
	}

	if _, err := c.SendSignalingMessage(ctx, &api_go_proto.SendSignalingMessageRequest{
		SessionId: proto.String("sess-1"),
		Payload:   proto.String("offer"),
	}); err != nil {
		t.Fatalf("SendSignalingMessage: %v", err)
	}

	pollResp, err := c.PollSignalingMessages(ctx, &api_go_proto.PollSignalingMessagesRequest{
		PollTarget: &api_go_proto.PollSignalingMessagesRequest_SessionId{SessionId: "sess-1"},
	})
	if err != nil {
		t.Fatalf("PollSignalingMessages: %v", err)
	}
	if len(pollResp.GetMessages()) != 1 {
		t.Fatalf("unexpected PollSignalingMessagesResponse: %+v", pollResp)
	}
}

func TestAPIClient_ValidationErrors(t *testing.T) {
	c, _ := NewAPIClient(APIClientConfig{BaseURL: "https://example.test"})
	ctx := context.Background()

	if _, err := c.ProxyCommand(ctx, &api_go_proto.ProxyCommandRequest{}); err == nil || !strings.Contains(err.Error(), "target_instance_uuid is required") {
		t.Errorf("ProxyCommand missing uuid err = %v", err)
	}
	if _, err := c.ProxyCommand(ctx, &api_go_proto.ProxyCommandRequest{TargetInstanceUuid: proto.String("u1")}); err == nil || !strings.Contains(err.Error(), "rpc_path is required") {
		t.Errorf("ProxyCommand missing rpc_path err = %v", err)
	}
	if err := c.StreamProxyCommand(ctx, &api_go_proto.ProxyCommandRequest{TargetInstanceUuid: proto.String("u1"), RpcPath: proto.String("/a")}, nil); err == nil || err.Error() != "StreamProxyCommand: onChunk callback is required" {
		t.Errorf("StreamProxyCommand nil onChunk err = %v", err)
	}
	if _, err := c.InitiateMeshSession(ctx, &api_go_proto.InitiateMeshSessionRequest{TargetInstanceId: proto.String("t")}); err == nil || !strings.Contains(err.Error(), "web_crypto_pub_key are required") {
		t.Errorf("InitiateMeshSession validation err = %v", err)
	}
	if _, err := c.SendSignalingMessage(ctx, &api_go_proto.SendSignalingMessageRequest{SessionId: proto.String("s")}); err == nil || !strings.Contains(err.Error(), "session_id and payload are required") {
		t.Errorf("SendSignalingMessage validation err = %v", err)
	}
	if _, err := c.PollSignalingMessages(ctx, &api_go_proto.PollSignalingMessagesRequest{}); err == nil || !strings.Contains(err.Error(), "session_id or instance_id is required") {
		t.Errorf("PollSignalingMessages validation err = %v", err)
	}
}

func TestAPIClient_DoUnary_OversizedAndCanceled(t *testing.T) {
	oversized := strings.Repeat("a", maxResponseBytes+1)
	c, _ := NewAPIClient(APIClientConfig{
		BaseURL: "https://example.test",
		HTTPClient: roundTripFunc(func(req *http.Request) (*http.Response, error) {
			return &http.Response{
				StatusCode: http.StatusOK,
				Body:       io.NopCloser(strings.NewReader(oversized)),
				Header:     make(http.Header),
			}, nil
		}),
	})
	_, err := c.ListInstances(context.Background(), nil)
	if err == nil || !strings.Contains(err.Error(), "response body exceeded") {
		t.Fatalf("expected oversized body error, got %v", err)
	}

	ctx, cancel := context.WithCancel(context.Background())
	cancel()
	c2, _ := NewAPIClient(APIClientConfig{
		BaseURL: "https://example.test",
		HTTPClient: roundTripFunc(func(req *http.Request) (*http.Response, error) {
			return nil, errors.New("transport failed after cancel")
		}),
	})
	_, err = c2.ListInstances(ctx, nil)
	if !errors.Is(err, context.Canceled) {
		t.Fatalf("expected context.Canceled directly, got %v", err)
	}
}

func TestAPIClient_StreamProxyCommand(t *testing.T) {
	req := &api_go_proto.ProxyCommandRequest{
		TargetInstanceUuid: proto.String("u1"),
		RpcPath:            proto.String("/svc/Stream"),
	}

	t.Run("JSON array stream", func(t *testing.T) {
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			if r.URL.Path != "/v1internal:streamProxyCommand" {
				t.Errorf("unexpected path %s", r.URL.Path)
			}
			// base64("one") = "b25l", base64("two") = "dHdv"
			_, _ = w.Write([]byte("  \n [ {\"payload\":\"b25l\"}, {\"payload\":\"dHdv\",\"extraIgnored\":123} ] "))
		}))
		defer srv.Close()

		c, _ := NewAPIClient(APIClientConfig{BaseURL: srv.URL, HTTPClient: srv.Client()})
		var got []string
		err := c.StreamProxyCommand(context.Background(), req, func(chunk *api_go_proto.ProxyCommandResponse) error {
			got = append(got, string(chunk.GetPayload()))
			return nil
		})
		if err != nil {
			t.Fatalf("StreamProxyCommand: %v", err)
		}
		if len(got) != 2 || got[0] != "one" || got[1] != "two" {
			t.Fatalf("chunks = %v, want [one two]", got)
		}
	})

	t.Run("NDJSON concatenated objects stream", func(t *testing.T) {
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			_, _ = w.Write([]byte("{\"payload\":\"b25l\"}\n{\"payload\":\"dHdv\"}\n"))
		}))
		defer srv.Close()

		c, _ := NewAPIClient(APIClientConfig{BaseURL: srv.URL, HTTPClient: srv.Client()})
		var got []string
		err := c.StreamProxyCommand(context.Background(), req, func(chunk *api_go_proto.ProxyCommandResponse) error {
			got = append(got, string(chunk.GetPayload()))
			return nil
		})
		if err != nil {
			t.Fatalf("StreamProxyCommand NDJSON: %v", err)
		}
		if len(got) != 2 || got[0] != "one" || got[1] != "two" {
			t.Fatalf("chunks = %v, want [one two]", got)
		}
	})

	t.Run("empty stream returns nil", func(t *testing.T) {
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			_, _ = w.Write([]byte("  \r\n\t "))
		}))
		defer srv.Close()

		c, _ := NewAPIClient(APIClientConfig{BaseURL: srv.URL, HTTPClient: srv.Client()})
		called := 0
		err := c.StreamProxyCommand(context.Background(), req, func(*api_go_proto.ProxyCommandResponse) error {
			called++
			return nil
		})
		if err != nil || called != 0 {
			t.Fatalf("err=%v called=%d", err, called)
		}
	})

	t.Run("mid-stream error envelope classified", func(t *testing.T) {
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.Header().Set("Retry-After", "15")
			_, _ = w.Write([]byte(`[
				{"payload":"b25l"},
				{"error":{"status":"UNAVAILABLE","message":"tunnel dropped","details":[{"@type":"type.googleapis.com/google.rpc.ErrorInfo","reason":"TUNNEL_UNAVAILABLE"}]}},
				{"payload":"dHdv"}
			]`))
		}))
		defer srv.Close()

		c, _ := NewAPIClient(APIClientConfig{BaseURL: srv.URL, HTTPClient: srv.Client()})
		var got []string
		err := c.StreamProxyCommand(context.Background(), req, func(chunk *api_go_proto.ProxyCommandResponse) error {
			got = append(got, string(chunk.GetPayload()))
			return nil
		})
		if !errors.Is(err, ErrTunnelUnavailable) {
			t.Fatalf("expected ErrTunnelUnavailable, got %v", err)
		}
		var apiErr *APIError
		if !errors.As(err, &apiErr) || apiErr.HTTPStatus != http.StatusOK || apiErr.RetryDelay != 15*time.Second {
			t.Fatalf("unexpected APIError: %+v", apiErr)
		}
		if len(got) != 1 || got[0] != "one" {
			t.Fatalf("expected stop after first chunk, got %v", got)
		}
	})

	t.Run("truncated array stream wraps io.ErrUnexpectedEOF", func(t *testing.T) {
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			_, _ = w.Write([]byte(`[{"payload":"b25l"}`))
		}))
		defer srv.Close()

		c, _ := NewAPIClient(APIClientConfig{BaseURL: srv.URL, HTTPClient: srv.Client()})
		err := c.StreamProxyCommand(context.Background(), req, func(*api_go_proto.ProxyCommandResponse) error {
			return nil
		})
		if !errors.Is(err, io.ErrUnexpectedEOF) {
			t.Fatalf("expected io.ErrUnexpectedEOF, got %v", err)
		}
	})

	t.Run("truncated NDJSON element wraps io.ErrUnexpectedEOF", func(t *testing.T) {
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			_, _ = w.Write([]byte(`{"payload":"b25l"} {"payload":`))
		}))
		defer srv.Close()

		c, _ := NewAPIClient(APIClientConfig{BaseURL: srv.URL, HTTPClient: srv.Client()})
		err := c.StreamProxyCommand(context.Background(), req, func(*api_go_proto.ProxyCommandResponse) error {
			return nil
		})
		if !errors.Is(err, io.ErrUnexpectedEOF) {
			t.Fatalf("expected io.ErrUnexpectedEOF, got %v", err)
		}
	})

	t.Run("non-2xx HTTP status classified", func(t *testing.T) {
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.WriteHeader(http.StatusNotFound)
			_, _ = w.Write([]byte(`{"error":{"status":"NOT_FOUND","message":"gone"}}`))
		}))
		defer srv.Close()

		c, _ := NewAPIClient(APIClientConfig{BaseURL: srv.URL, HTTPClient: srv.Client()})
		err := c.StreamProxyCommand(context.Background(), req, func(*api_go_proto.ProxyCommandResponse) error {
			return nil
		})
		if !errors.Is(err, ErrNotFound) {
			t.Fatalf("expected ErrNotFound, got %v", err)
		}
	})

	t.Run("isStreamErrorEnvelope cases", func(t *testing.T) {
		if !isStreamErrorEnvelope(json.RawMessage(`{"error": {"code": 500}}`)) {
			t.Errorf("expected true for object error envelope")
		}
		if isStreamErrorEnvelope(json.RawMessage(`{"error": null}`)) {
			t.Errorf("expected false for null error")
		}
		if isStreamErrorEnvelope(json.RawMessage(`{"error": "string"}`)) {
			t.Errorf("expected false for string error")
		}
		if isStreamErrorEnvelope(json.RawMessage(`{"payload": "e30="}`)) {
			t.Errorf("expected false for normal chunk")
		}
	})
}

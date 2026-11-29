package remotecontrol

import (
	"context"
	"crypto/tls"
	"encoding/json"
	"errors"
	"io"
	"net"
	"net/http"
	"net/http/httptest"
	"net/url"
	"strings"
	"testing"
	"time"

	"golang.org/x/oauth2"
	"google.golang.org/protobuf/encoding/protojson"
	"google.golang.org/protobuf/proto"

	apipb "lsrestored/gen/devtools/jetski/boq/api/proto/api_go_proto"
	"lsrestored/language_server/code_assist_client/codeassistclient"
)

type stubTokenSource struct {
	tok *oauth2.Token
	err error
}

func (s *stubTokenSource) Token() (*oauth2.Token, error) {
	return s.tok, s.err
}

type roundTripFunc func(*http.Request) (*http.Response, error)

func (f roundTripFunc) RoundTrip(r *http.Request) (*http.Response, error) {
	return f(r)
}

type stubAuthProvider struct {
	codeassistclient.AuthProvider
	ts         oauth2.TokenSource
	tsErr      error
	project    string
	projectErr error
	httpClient *http.Client
	clientErr  error
	setHeaders func(*http.Request)
}

func (s *stubAuthProvider) GetTokenSource(ctx context.Context) (oauth2.TokenSource, bool, error) {
	return s.ts, false, s.tsErr
}

func (s *stubAuthProvider) GetCAICProject(ctx context.Context) (string, error) {
	return s.project, s.projectErr
}

func (s *stubAuthProvider) GetHTTPClient(ctx context.Context, onTokenChanged func()) (*http.Client, error) {
	return s.httpClient, s.clientErr
}

func (s *stubAuthProvider) SetHTTPHeaders(req *http.Request) {
	if s.setHeaders != nil {
		s.setHeaders(req)
	}
}

func TestAuthTransportRoundTrip(t *testing.T) {
	t.Run("injects bearer token, quota project, and duplicates webchannel response headers", func(t *testing.T) {
		var gotAuth, gotQuota string
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			gotAuth = r.Header.Get("Authorization")
			gotQuota = r.Header.Get("X-Goog-User-Project")
			w.Header().Set("X-Http-Session-Id", "sess-123")
			w.Header().Set("X-Http-Initial-Response", "init-456")
			w.WriteHeader(http.StatusOK)
		}))
		defer srv.Close()

		tr := &authTransport{
			instanceID:   "inst-1",
			tokenSource:  &stubTokenSource{tok: &oauth2.Token{AccessToken: "tok-abc"}},
			quotaProject: "proj-xyz",
			base:         srv.Client().Transport,
		}
		req, err := http.NewRequestWithContext(context.Background(), http.MethodGet, srv.URL, nil)
		if err != nil {
			t.Fatalf("NewRequest: %v", err)
		}
		resp, err := tr.RoundTrip(req)
		if err != nil {
			t.Fatalf("RoundTrip: %v", err)
		}
		defer resp.Body.Close()

		if gotAuth != "Bearer tok-abc" {
			t.Errorf("Authorization = %q, want %q", gotAuth, "Bearer tok-abc")
		}
		if gotQuota != "proj-xyz" {
			t.Errorf("X-Goog-User-Project = %q, want %q", gotQuota, "proj-xyz")
		}
		if got := resp.Header["X-HTTP-Session-Id"]; len(got) != 1 || got[0] != "sess-123" {
			t.Errorf("resp.Header[\"X-HTTP-Session-Id\"] = %v, want [sess-123]", got)
		}
		if got := resp.Header["X-HTTP-Initial-Response"]; len(got) != 1 || got[0] != "init-456" {
			t.Errorf("resp.Header[\"X-HTTP-Initial-Response\"] = %v, want [init-456]", got)
		}
	})

	t.Run("continues on token error without setting Authorization", func(t *testing.T) {
		var gotAuth, gotQuota string
		tr := &authTransport{
			instanceID:   "",
			tokenSource:  &stubTokenSource{err: errors.New("token expired")},
			quotaProject: "proj-fallback",
			base: roundTripFunc(func(r *http.Request) (*http.Response, error) {
				gotAuth = r.Header.Get("Authorization")
				gotQuota = r.Header.Get("X-Goog-User-Project")
				return &http.Response{StatusCode: http.StatusOK, Header: make(http.Header)}, nil
			}),
		}
		req, _ := http.NewRequest(http.MethodGet, "http://example.invalid/", nil)
		resp, err := tr.RoundTrip(req)
		if err != nil {
			t.Fatalf("RoundTrip error = %v, want nil", err)
		}
		if resp.StatusCode != http.StatusOK {
			t.Errorf("status = %d, want 200", resp.StatusCode)
		}
		if gotAuth != "" {
			t.Errorf("Authorization = %q, want empty", gotAuth)
		}
		if gotQuota != "proj-fallback" {
			t.Errorf("X-Goog-User-Project = %q, want proj-fallback", gotQuota)
		}
	})

	t.Run("skips empty token and propagates base error", func(t *testing.T) {
		baseErr := errors.New("dial failed")
		var gotAuth string
		tr := &authTransport{
			tokenSource: &stubTokenSource{tok: &oauth2.Token{AccessToken: ""}},
			base: roundTripFunc(func(r *http.Request) (*http.Response, error) {
				gotAuth = r.Header.Get("Authorization")
				return nil, baseErr
			}),
		}
		req, _ := http.NewRequest(http.MethodGet, "http://example.invalid/", nil)
		resp, err := tr.RoundTrip(req)
		if !errors.Is(err, baseErr) {
			t.Errorf("err = %v, want %v", err, baseErr)
		}
		if resp != nil {
			t.Errorf("resp = %v, want nil", resp)
		}
		if gotAuth != "" {
			t.Errorf("Authorization = %q, want empty", gotAuth)
		}
	})
}

func TestResolveAuth(t *testing.T) {
	ctx := context.Background()

	if ts, qp := resolveAuth(ctx, "inst-1", nil); ts != nil || qp != "" {
		t.Errorf("nil provider = (%v, %q), want (nil, \"\")", ts, qp)
	}

	wantTS := &stubTokenSource{tok: &oauth2.Token{AccessToken: "ok"}}
	ts, qp := resolveAuth(ctx, "inst-1", &stubAuthProvider{ts: wantTS, project: "my-proj"})
	if ts != wantTS || qp != "my-proj" {
		t.Errorf("both ok = (%v, %q), want (%v, my-proj)", ts, qp, wantTS)
	}

	ts, qp = resolveAuth(ctx, "", &stubAuthProvider{tsErr: errors.New("no token"), project: "my-proj"})
	if ts != nil || qp != "my-proj" {
		t.Errorf("ts err = (%v, %q), want (nil, my-proj)", ts, qp)
	}

	ts, qp = resolveAuth(ctx, "inst-2", &stubAuthProvider{ts: wantTS, projectErr: errors.New("no project")})
	if ts != wantTS || qp != "" {
		t.Errorf("proj err = (%v, %q), want (%v, \"\")", ts, qp, wantTS)
	}
}

func TestNewV2HTTPClient(t *testing.T) {
	t.Setenv(fastpushEnvVar, "")

	ts := &stubTokenSource{tok: &oauth2.Token{AccessToken: "v2-tok"}}
	cProd := newV2HTTPClient(context.Background(), "https://daily-cloudcode-pa.googleapis.com", "inst-v2", ts, "qp-1")
	if cProd.Timeout != 0 {
		t.Errorf("client.Timeout = %v, want 0", cProd.Timeout)
	}
	at, ok := cProd.Transport.(*authTransport)
	if !ok {
		t.Fatalf("client.Transport = %T, want *authTransport", cProd.Transport)
	}
	if at.instanceID != "inst-v2" || at.tokenSource != ts || at.quotaProject != "qp-1" {
		t.Errorf("authTransport fields = %+v", at)
	}
	tr, ok := at.base.(*http.Transport)
	if !ok {
		t.Fatalf("authTransport.base = %T, want *http.Transport", at.base)
	}
	if tr.Proxy == nil {
		t.Error("tr.Proxy is nil, want http.ProxyFromEnvironment")
	}
	if tr.DialContext == nil {
		t.Error("tr.DialContext is nil")
	}
	if tr.TLSClientConfig == nil || tr.TLSClientConfig.InsecureSkipVerify {
		t.Errorf("prod TLSClientConfig = %+v, want InsecureSkipVerify=false", tr.TLSClientConfig)
	}
	if !tr.ForceAttemptHTTP2 {
		t.Error("ForceAttemptHTTP2 = false, want true")
	}
	if tr.MaxIdleConns != 100 || tr.MaxIdleConnsPerHost != 20 || tr.IdleConnTimeout != 90*time.Second {
		t.Errorf("pool settings = (%d, %d, %v), want (100, 20, 90s)", tr.MaxIdleConns, tr.MaxIdleConnsPerHost, tr.IdleConnTimeout)
	}

	// Self-signed TLS loopback via localhost should succeed because shouldSkipTLSVerifyV2 is true for localhost.
	tlsSrv := httptest.NewTLSServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Header.Get("Authorization") != "Bearer v2-tok" {
			http.Error(w, "missing auth", http.StatusUnauthorized)
			return
		}
		if r.Header.Get("X-Goog-User-Project") != "qp-1" {
			http.Error(w, "missing quota project", http.StatusBadRequest)
			return
		}
		w.WriteHeader(http.StatusOK)
	}))
	defer tlsSrv.Close()

	u, err := url.Parse(tlsSrv.URL)
	if err != nil {
		t.Fatalf("url.Parse: %v", err)
	}
	localhostURL := "https://localhost:" + u.Port()
	cLocal := newV2HTTPClient(context.Background(), localhostURL, "inst-local", ts, "qp-1")
	localTR := cLocal.Transport.(*authTransport).base.(*http.Transport)
	if !localTR.TLSClientConfig.InsecureSkipVerify {
		t.Error("localhost InsecureSkipVerify = false, want true")
	}
	resp, err := cLocal.Get(localhostURL + "/health")
	if err != nil {
		t.Fatalf("GET localhost TLS failed: %v", err)
	}
	resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		t.Errorf("status = %d, want 200", resp.StatusCode)
	}
}

func TestApplyFastpushDialer(t *testing.T) {
	origLookup := fastpushLookupIPAddr
	t.Cleanup(func() { fastpushLookupIPAddr = origLookup })

	makeClient := func() (*http.Client, *net.Dialer, *http.Transport) {
		d := &net.Dialer{Timeout: 5 * time.Second, KeepAlive: 30 * time.Second}
		tr := &http.Transport{DialContext: d.DialContext}
		c := &http.Client{Transport: &authTransport{instanceID: "inst-fp", base: tr}}
		return c, d, tr
	}

	t.Run("skipped when env var is not true", func(t *testing.T) {
		t.Setenv(fastpushEnvVar, "false")
		called := false
		fastpushLookupIPAddr = func(ctx context.Context, host string) ([]net.IPAddr, error) {
			called = true
			return nil, nil
		}
		c, d, _ := makeClient()
		applyFastpushDialer(context.Background(), c, d, "https://daily-cloudcode-pa.googleapis.com", "inst-fp")
		if called {
			t.Error("DNS lookup was called when env != true")
		}
	})

	t.Run("skipped for excluded host substrings", func(t *testing.T) {
		t.Setenv(fastpushEnvVar, "true")
		called := false
		fastpushLookupIPAddr = func(ctx context.Context, host string) ([]net.IPAddr, error) {
			called = true
			return nil, nil
		}
		for _, u := range []string{
			"https://foo.proxy.googlers.com/v1",
			"https://bar.proxy.googleprod.com/v1",
			"https://localhost:8443",
		} {
			c, d, _ := makeClient()
			applyFastpushDialer(context.Background(), c, d, u, "inst-fp")
			if called {
				t.Errorf("DNS lookup called for excluded URL %q", u)
			}
		}
	})

	t.Run("handles lookup error, empty result, and unexpected transport types", func(t *testing.T) {
		t.Setenv(fastpushEnvVar, "true")

		fastpushLookupIPAddr = func(ctx context.Context, host string) ([]net.IPAddr, error) {
			if host != fastpushHostname {
				t.Errorf("lookup host = %q, want %q", host, fastpushHostname)
			}
			return nil, errors.New("dns failure")
		}
		c, d, _ := makeClient()
		applyFastpushDialer(context.Background(), c, d, "https://cloudcode-pa.googleapis.com", "inst-fp")

		fastpushLookupIPAddr = func(ctx context.Context, host string) ([]net.IPAddr, error) {
			return nil, nil
		}
		c, d, _ = makeClient()
		applyFastpushDialer(context.Background(), c, d, "https://cloudcode-pa.googleapis.com", "")

		fastpushLookupIPAddr = func(ctx context.Context, host string) ([]net.IPAddr, error) {
			return []net.IPAddr{{IP: net.ParseIP("127.0.0.1")}}, nil
		}
		// Non-*authTransport client
		cBad1 := &http.Client{Transport: roundTripFunc(func(r *http.Request) (*http.Response, error) { return nil, nil })}
		applyFastpushDialer(context.Background(), cBad1, d, "https://cloudcode-pa.googleapis.com", "inst-fp")
		// Non-*http.Transport base
		cBad2 := &http.Client{Transport: &authTransport{base: roundTripFunc(func(r *http.Request) (*http.Response, error) { return nil, nil })}}
		applyFastpushDialer(context.Background(), cBad2, d, "https://cloudcode-pa.googleapis.com", "inst-fp")
	})

	t.Run("redirects TCP dial to resolved IP while preserving Host header", func(t *testing.T) {
		t.Setenv(fastpushEnvVar, "true")

		var gotHost string
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			gotHost = r.Host
			w.WriteHeader(http.StatusOK)
			_, _ = w.Write([]byte("fastpush-ok"))
		}))
		defer srv.Close()

		srvURL, err := url.Parse(srv.URL)
		if err != nil {
			t.Fatalf("url.Parse: %v", err)
		}
		srvHost, srvPort, err := net.SplitHostPort(srvURL.Host)
		if err != nil {
			t.Fatalf("SplitHostPort: %v", err)
		}

		fastpushLookupIPAddr = func(ctx context.Context, host string) ([]net.IPAddr, error) {
			return []net.IPAddr{{IP: net.ParseIP(srvHost)}}, nil
		}

		c, d, tr := makeClient()
		applyFastpushDialer(context.Background(), c, d, "https://cloudcode-pa.googleapis.com", "inst-fp")

		targetURL := "http://unresolvable.example.invalid:" + srvPort + "/ping"
		resp, err := c.Get(targetURL)
		if err != nil {
			t.Fatalf("GET via fastpush dialer failed: %v", err)
		}
		body, _ := io.ReadAll(resp.Body)
		resp.Body.Close()

		if string(body) != "fastpush-ok" {
			t.Errorf("body = %q, want fastpush-ok", string(body))
		}
		if gotHost != "unresolvable.example.invalid:"+srvPort {
			t.Errorf("Host = %q, want %q", gotHost, "unresolvable.example.invalid:"+srvPort)
		}

		// Non-"missing port" SplitHostPort error should be returned directly.
		if _, err := tr.DialContext(context.Background(), "tcp", "[::1"); err == nil {
			t.Error("expected SplitHostPort error for malformed addr \"[::1\"")
		}
	})

	t.Run("defaults missing port to 443 and brackets IPv6 addresses", func(t *testing.T) {
		t.Setenv(fastpushEnvVar, "true")
		fastpushLookupIPAddr = func(ctx context.Context, host string) ([]net.IPAddr, error) {
			return []net.IPAddr{{IP: net.ParseIP("::1")}}, nil
		}

		// Use a canceled context so DialContext fails immediately after building target "[::1]:443".
		c, d, tr := makeClient()
		applyFastpushDialer(context.Background(), c, d, "https://cloudcode-pa.googleapis.com", "inst-v6")

		ctx, cancel := context.WithCancel(context.Background())
		cancel()
		_, err := tr.DialContext(ctx, "tcp", "cloudcode-pa.googleapis.com")
		if err == nil {
			t.Fatal("expected error with canceled context")
		}
		if !strings.Contains(err.Error(), "[::1]:443") {
			t.Errorf("dial error = %v, want target address [::1]:443", err)
		}
	})
}

func TestExtractHostname(t *testing.T) {
	tests := []struct {
		in   string
		want string
	}{
		{"https://LocalHost:8443/v1?x=1", "localhost"},
		{"http://127.0.0.1:8080/test", "127.0.0.1"},
		{"https://[::1]:8443/test", "::1"},
		{"https://FOO.BORG.GOOGLE.COM/a", "foo.borg.google.com"},
		{"http://[::1", ""},
		{"LOCALHOST:9000/path", "localhost"},
		{"foo.borg.google.com?query=1", "foo.borg.google.com"},
		{"foo.borg.google.com#frag", "foo.borg.google.com"},
		{"[::1]:8443/path", "::1"},
		{"[::1", ""},
		{"127.0.0.1:443", "127.0.0.1"},
		{"::1:8443", "::1"},
		{"::1", "::1"},
		{"2001:db8::1:443", "2001:db8::1"},
		{"::1:70000", "::1:70000"},
		{"::1:0", "::1:0"},
		{"::ffff:127.0.0.1:8080", "::ffff:127.0.0.1:8080"},
		{"", ""},
	}
	for _, tc := range tests {
		if got := extractHostname(tc.in); got != tc.want {
			t.Errorf("extractHostname(%q) = %q, want %q", tc.in, got, tc.want)
		}
	}
}

func TestShouldSkipTLSVerifyAndV2(t *testing.T) {
	tests := []struct {
		url    string
		wantV1 bool
		wantV2 bool
	}{
		{"https://localhost:8443", true, true},
		{"https://LOCALHOST:8443", true, false},
		{"https://127.0.0.1:8443", true, false},
		{"https://[::1]:8443", true, false},
		{"https://localhost.corp.google.com/v1", true, false},
		{"https://svc.borg.google.com", true, true},
		{"https://borg.google.com", true, false},
		{"https://evilborg.google.com", false, false},
		{"https://cloudcode-pa.googleapis.com", false, false},
		{"localhost:8443", true, false},
		{"127.0.0.1:8443", true, false},
		{"::1:8443", true, false},
		{"", false, false},
		{"://bad", false, false},
	}
	for _, tc := range tests {
		if got := shouldSkipTLSVerify(tc.url); got != tc.wantV1 {
			t.Errorf("shouldSkipTLSVerify(%q) = %v, want %v", tc.url, got, tc.wantV1)
		}
		if got := shouldSkipTLSVerifyV2(tc.url); got != tc.wantV2 {
			t.Errorf("shouldSkipTLSVerifyV2(%q) = %v, want %v", tc.url, got, tc.wantV2)
		}
	}
}

func TestProxyRequestHelpers(t *testing.T) {
	t.Run("ResponseTransport.String", func(t *testing.T) {
		if got := ResponseTransportWebChannel.String(); got != "webchannel" {
			t.Errorf("webchannel = %q", got)
		}
		if got := ResponseTransportDataChannel.String(); got != "datachannel" {
			t.Errorf("datachannel = %q", got)
		}
		if got := ResponseTransport(7).String(); got != "ResponseTransport(7)" {
			t.Errorf("unknown = %q", got)
		}
		ptr := ResponseTransportDataChannel
		if got := (&ptr).String(); got != "datachannel" {
			t.Errorf("ptr = %q", got)
		}
	})

	t.Run("proxyRequestBodyReader", func(t *testing.T) {
		r1 := proxyRequestBodyReader(&apipb.ProxyRequestV2{
			Body: &apipb.ProxyRequestV2_PayloadText{PayloadText: `{"hello":"world"}`},
		})
		if _, ok := r1.(*strings.Reader); !ok {
			t.Errorf("PayloadText reader type = %T, want *strings.Reader", r1)
		}
		b1, _ := io.ReadAll(r1)
		if string(b1) != `{"hello":"world"}` {
			t.Errorf("PayloadText = %q", string(b1))
		}

		// Empty PayloadText still takes the strings.Reader branch.
		rEmptyText := proxyRequestBodyReader(&apipb.ProxyRequestV2{
			Body: &apipb.ProxyRequestV2_PayloadText{PayloadText: ""},
		})
		if _, ok := rEmptyText.(*strings.Reader); !ok {
			t.Errorf("empty PayloadText reader type = %T, want *strings.Reader", rEmptyText)
		}

		r2 := proxyRequestBodyReader(&apipb.ProxyRequestV2{
			Body: &apipb.ProxyRequestV2_Payload{Payload: []byte{0x01, 0x02, 0x03}},
		})
		b2, _ := io.ReadAll(r2)
		if len(b2) != 3 || b2[0] != 1 || b2[2] != 3 {
			t.Errorf("Payload = %v", b2)
		}

		rNil := proxyRequestBodyReader(nil)
		bNil, _ := io.ReadAll(rNil)
		if len(bNil) != 0 {
			t.Errorf("nil req body len = %d, want 0", len(bNil))
		}
	})

	t.Run("proxyHeader and isStreamingHeaders", func(t *testing.T) {
		req := &apipb.ProxyRequestV2{
			Headers: map[string]string{
				"X-Custom-Key":   "val-1",
				"X-Is-Streaming": "true",
			},
		}
		if got := proxyHeader(req, "x-custom-key"); got != "val-1" {
			t.Errorf("proxyHeader = %q, want val-1", got)
		}
		if got := proxyHeader(req, "missing"); got != "" {
			t.Errorf("missing proxyHeader = %q, want empty", got)
		}
		if got := proxyHeader(nil, "x-custom-key"); got != "" {
			t.Errorf("nil req proxyHeader = %q, want empty", got)
		}

		if !isStreamingHeaders(req.Headers) {
			t.Error("expected streaming=true")
		}
		if isStreamingHeaders(map[string]string{"x-is-streaming": "TRUE"}) {
			t.Error("expected case-sensitive value check to return false for TRUE")
		}
		if isStreamingHeaders(map[string]string{"x-is-streaming": "false"}) {
			t.Error("expected streaming=false")
		}
		if isStreamingHeaders(nil) {
			t.Error("expected nil headers streaming=false")
		}
	})

	t.Run("newProxiedHTTPRequest", func(t *testing.T) {
		ctx := context.Background()

		// Non-streaming webchannel request without leading slash or explicit Content-Type/Connect-Protocol-Version.
		req1, err := newProxiedHTTPRequest(ctx, &apipb.ProxyRequestV2{
			RpcPath: proto.String("exa.language_server_pb.LanguageServerService/Heartbeat"),
			Headers: map[string]string{"x-custom": "abc"},
			Body:    &apipb.ProxyRequestV2_PayloadText{PayloadText: "{}"},
		}, ResponseTransportWebChannel)
		if err != nil {
			t.Fatalf("newProxiedHTTPRequest(1): %v", err)
		}
		if req1.Method != http.MethodPost {
			t.Errorf("Method = %q, want POST", req1.Method)
		}
		if req1.URL.Path != "/exa.language_server_pb.LanguageServerService/Heartbeat" {
			t.Errorf("URL.Path = %q", req1.URL.Path)
		}
		if req1.Header.Get("X-Custom") != "abc" {
			t.Errorf("X-Custom = %q", req1.Header.Get("X-Custom"))
		}
		if req1.Header.Get("X-Jetski-Via-Remote-Control") != "true" {
			t.Errorf("X-Jetski-Via-Remote-Control = %q", req1.Header.Get("X-Jetski-Via-Remote-Control"))
		}
		if req1.Header.Get("X-Jetski-Remote-Control-Transport") != "webchannel" {
			t.Errorf("transport header = %q, want webchannel", req1.Header.Get("X-Jetski-Remote-Control-Transport"))
		}
		if req1.Header.Get("Content-Type") != "application/json" {
			t.Errorf("Content-Type = %q, want application/json", req1.Header.Get("Content-Type"))
		}
		if req1.Header.Get("Connect-Protocol-Version") != "1" {
			t.Errorf("Connect-Protocol-Version = %q, want 1", req1.Header.Get("Connect-Protocol-Version"))
		}

		// Streaming datachannel request defaults Content-Type to application/connect+proto.
		req2, err := newProxiedHTTPRequest(ctx, &apipb.ProxyRequestV2{
			RpcPath: proto.String("/exa.language_server_pb.LanguageServerService/Stream"),
			Headers: map[string]string{"X-Is-Streaming": "true"},
			Body:    &apipb.ProxyRequestV2_Payload{Payload: []byte("frame")},
		}, ResponseTransportDataChannel)
		if err != nil {
			t.Fatalf("newProxiedHTTPRequest(2): %v", err)
		}
		if req2.Header.Get("X-Jetski-Remote-Control-Transport") != "datachannel" {
			t.Errorf("transport header = %q, want datachannel", req2.Header.Get("X-Jetski-Remote-Control-Transport"))
		}
		if req2.Header.Get("Content-Type") != "application/connect+proto" {
			t.Errorf("Content-Type = %q, want application/connect+proto", req2.Header.Get("Content-Type"))
		}
		body2, _ := io.ReadAll(req2.Body)
		if string(body2) != "frame" {
			t.Errorf("body2 = %q, want frame", string(body2))
		}

		// Explicit Content-Type and Connect-Protocol-Version are preserved.
		req3, err := newProxiedHTTPRequest(ctx, &apipb.ProxyRequestV2{
			RpcPath: proto.String(""),
			Headers: map[string]string{
				"content-type":             "application/proto",
				"connect-protocol-version": "2",
			},
		}, ResponseTransportWebChannel)
		if err != nil {
			t.Fatalf("newProxiedHTTPRequest(3): %v", err)
		}
		if req3.URL.Path != "" {
			t.Errorf("empty RpcPath got URL.Path = %q, want empty", req3.URL.Path)
		}
		if req3.Header.Get("Content-Type") != "application/proto" {
			t.Errorf("Content-Type = %q, want application/proto", req3.Header.Get("Content-Type"))
		}
		if req3.Header.Get("Connect-Protocol-Version") != "2" {
			t.Errorf("Connect-Protocol-Version = %q, want 2", req3.Header.Get("Connect-Protocol-Version"))
		}
	})
}

func TestRouteAllowlistFilter(t *testing.T) {
	if got := cleanRoutePath("/a/b/"); got != "/a/b/" {
		t.Errorf("cleanRoutePath(/a/b/) = %q", got)
	}
	if got := cleanRoutePath("/"); got != "/" {
		t.Errorf("cleanRoutePath(/) = %q", got)
	}
	if got := cleanRoutePath("/a/b/../c/"); got != "/a/c/" {
		t.Errorf("cleanRoutePath(/a/b/../c/) = %q", got)
	}
	if got := cleanRoutePath("/a//b"); got != "/a/b" {
		t.Errorf("cleanRoutePath(/a//b) = %q", got)
	}

	prefixes := []string{"/exa.browser_viewer_pb.BrowserViewerService/"}
	var seenPath, seenRawPath string
	var seenPtr *http.Request
	inner := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		seenPath = r.URL.Path
		seenRawPath = r.URL.RawPath
		seenPtr = r
		w.WriteHeader(http.StatusOK)
	})
	filtered := WrapWithRouteAllowlist(inner, prefixes)
	// Mutating original slice must not affect the filter.
	prefixes[0] = "/mutated/"

	// Allowed clean route is passed directly without cloning.
	reqClean := httptest.NewRequest(http.MethodPost, "http://localhost/exa.browser_viewer_pb.BrowserViewerService/ListBrowserTabs", nil)
	recClean := httptest.NewRecorder()
	filtered.ServeHTTP(recClean, reqClean)
	if recClean.Code != http.StatusOK {
		t.Fatalf("clean allowed status = %d, want 200", recClean.Code)
	}
	if seenPtr != reqClean {
		t.Error("expected uncloned request when path already clean")
	}

	// Allowed dirty route is cloned with cleaned Path and empty RawPath.
	reqDirty := httptest.NewRequest(http.MethodPost, "http://localhost/exa.browser_viewer_pb.BrowserViewerService/sub/../ListBrowserTabs", nil)
	reqDirty.URL.RawPath = "/exa.browser_viewer_pb.BrowserViewerService/sub/../ListBrowserTabs"
	recDirty := httptest.NewRecorder()
	filtered.ServeHTTP(recDirty, reqDirty)
	if recDirty.Code != http.StatusOK {
		t.Fatalf("dirty allowed status = %d, want 200", recDirty.Code)
	}
	if seenPtr == reqDirty {
		t.Error("expected cloned request when path changed")
	}
	if seenPath != "/exa.browser_viewer_pb.BrowserViewerService/ListBrowserTabs" {
		t.Errorf("seenPath = %q", seenPath)
	}
	if seenRawPath != "" {
		t.Errorf("seenRawPath = %q, want empty", seenRawPath)
	}

	// Traversal outside allowlist is rejected with 403.
	reqTraversal := httptest.NewRequest(http.MethodPost, "http://localhost/exa.browser_viewer_pb.BrowserViewerService/../secret", nil)
	recTraversal := httptest.NewRecorder()
	filtered.ServeHTTP(recTraversal, reqTraversal)
	if recTraversal.Code != http.StatusForbidden {
		t.Errorf("traversal status = %d, want 403", recTraversal.Code)
	}
	if !strings.Contains(recTraversal.Body.String(), "route not permitted on reverse tunnel") {
		t.Errorf("traversal body = %q", recTraversal.Body.String())
	}
}

func TestUpdateInstanceMetadataAndDeleteInstance(t *testing.T) {
	ctx := context.Background()

	// Validation errors.
	if err := UpdateInstanceMetadata(ctx, "https://localhost", "inst-1", "   ", nil); err == nil || !strings.Contains(err.Error(), "newName is empty") {
		t.Errorf("empty newName err = %v", err)
	}
	if err := UpdateInstanceMetadata(ctx, "", "inst-1", "box", nil); err == nil || !strings.Contains(err.Error(), "proxyURL is empty") {
		t.Errorf("empty proxyURL err = %v", err)
	}
	if err := DeleteInstance(ctx, "", "inst-1", nil); err == nil || !strings.Contains(err.Error(), "proxyURL is empty") {
		t.Errorf("delete empty proxyURL err = %v", err)
	}
	if err := DeleteInstance(ctx, "https://localhost", "", nil); err == nil || !strings.Contains(err.Error(), "instanceID is empty") {
		t.Errorf("delete empty instanceID err = %v", err)
	}

	// Successful UpdateInstanceMetadata via AuthProvider.
	var gotPath, gotMethod, gotCT, gotCustom string
	var gotBody []byte
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		gotPath = r.URL.Path
		gotMethod = r.Method
		gotCT = r.Header.Get("Content-Type")
		gotCustom = r.Header.Get("X-Test-Auth")
		gotBody, _ = io.ReadAll(r.Body)
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte(`{}`))
	}))
	defer srv.Close()

	ap := &stubAuthProvider{
		httpClient: srv.Client(),
		setHeaders: func(r *http.Request) {
			r.Header.Set("X-Test-Auth", "ok-hdr")
		},
	}

	if err := UpdateInstanceMetadata(ctx, srv.URL, "inst-42", "my-host", ap); err != nil {
		t.Fatalf("UpdateInstanceMetadata: %v", err)
	}
	if gotMethod != http.MethodPost || gotPath != "/v1internal:updateInstance" || gotCT != "application/json" || gotCustom != "ok-hdr" {
		t.Errorf("update req = (%s %s CT=%s custom=%s)", gotMethod, gotPath, gotCT, gotCustom)
	}
	var updReq apipb.UpdateInstanceRequest
	if err := protojson.Unmarshal(gotBody, &updReq); err != nil {
		t.Fatalf("protojson.Unmarshal update body %q: %v", string(gotBody), err)
	}
	if updReq.GetInstanceId() != "inst-42" || updReq.GetMetadata().GetName() != "my-host" {
		t.Errorf("updReq = %+v", &updReq)
	}
	if paths := updReq.GetUpdateMask().GetPaths(); len(paths) != 1 || paths[0] != "metadata.name" {
		t.Errorf("updateMask paths = %v, want [metadata.name]", paths)
	}

	// Successful DeleteInstance via AuthProvider.
	if err := DeleteInstance(ctx, srv.URL, "inst-42", ap); err != nil {
		t.Fatalf("DeleteInstance: %v", err)
	}
	if gotMethod != http.MethodPost || gotPath != "/v1internal:deleteInstance" || gotCT != "application/json" || gotCustom != "ok-hdr" {
		t.Errorf("delete req = (%s %s CT=%s custom=%s)", gotMethod, gotPath, gotCT, gotCustom)
	}
	var delReq map[string]any
	if err := json.Unmarshal(gotBody, &delReq); err != nil {
		t.Fatalf("json.Unmarshal delete body: %v", err)
	}
	if delReq["instanceId"] != "inst-42" {
		t.Errorf("delete body = %v, want instanceId=inst-42", delReq)
	}

	// Fallback TLS client (scheme-less 127.0.0.1:<port> auto-prepends https:// and skips TLS verify).
	tlsSrv := httptest.NewTLSServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path == "/v1internal:deleteInstance" {
			w.WriteHeader(http.StatusInternalServerError)
			_, _ = w.Write([]byte("boom"))
			return
		}
		w.WriteHeader(http.StatusOK)
	}))
	defer tlsSrv.Close()
	if tlsSrv.TLS == nil {
		tlsSrv.TLS = &tls.Config{}
	}
	u, _ := url.Parse(tlsSrv.URL)
	bareAddr := u.Host // e.g. 127.0.0.1:<port> without scheme

	failingAP := &stubAuthProvider{clientErr: errors.New("no client")}
	if err := UpdateInstanceMetadata(ctx, bareAddr, "inst-tls", "name", failingAP); err != nil {
		t.Fatalf("UpdateInstanceMetadata fallback TLS failed: %v", err)
	}
	err := DeleteInstance(ctx, bareAddr, "inst-tls", nil)
	if err == nil || !strings.Contains(err.Error(), "request failed with status 500: boom") {
		t.Errorf("DeleteInstance 500 err = %v", err)
	}
}

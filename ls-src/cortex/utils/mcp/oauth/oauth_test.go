package oauth

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net"
	"net/http"
	"net/http/httptest"
	"reflect"
	"strings"
	"sync"
	"syscall"
	"testing"
	"time"
)

func noRedirectClient() *http.Client {
	return &http.Client{
		CheckRedirect: func(*http.Request, []*http.Request) error {
			return http.ErrUseLastResponse
		},
	}
}

func TestNormalizeURL(t *testing.T) {
	tests := []struct {
		in   string
		want string
	}{
		{"https://example.com:443/mcp/", "https://example.com/mcp"},
		{"https://example.com:443///", "https://example.com"},
		{"https://example.com:8443/mcp/", "https://example.com:8443/mcp"},
		{"http://example.com:443/mcp/", "http://example.com:443/mcp"},
		{"https://example.com/a/b", "https://example.com/a/b"},
		{"http://127.0.0.1:8080/", "http://127.0.0.1:8080"},
		{"://bad-url///", "://bad-url"},
	}
	for _, tc := range tests {
		if got := NormalizeURL(tc.in); got != tc.want {
			t.Errorf("NormalizeURL(%q) = %q, want %q", tc.in, got, tc.want)
		}
	}
}

func TestCanonicalResourceURI(t *testing.T) {
	tests := []struct {
		in   string
		want string
	}{
		{"https://example.com/mcp/", "https://example.com/mcp"},
		{"https://example.com/mcp///#section", "https://example.com/mcp"},
		{"https://example.com/mcp/?foo=bar#frag", "https://example.com/mcp?foo=bar"},
		{"https://example.com:8443/#frag", "https://example.com:8443"},
		{"https://example.com/v1/sse", "https://example.com/v1/sse"},
		{"://bad-url#frag", "://bad-url#frag"},
	}
	for _, tc := range tests {
		if got := CanonicalResourceURI(tc.in); got != tc.want {
			t.Errorf("CanonicalResourceURI(%q) = %q, want %q", tc.in, got, tc.want)
		}
	}
}

func TestSelectScopes(t *testing.T) {
	t.Run("nil requested stays nil", func(t *testing.T) {
		got := SelectScopes(nil, []string{"read", "offline_access"})
		if got != nil {
			t.Fatalf("got %#v, want nil", got)
		}
	})

	t.Run("empty non-nil requested stays empty", func(t *testing.T) {
		got := SelectScopes([]string{}, []string{"offline_access"})
		if got == nil || len(got) != 0 {
			t.Fatalf("got %#v, want non-nil empty slice", got)
		}
	})

	t.Run("appends offline_access when supported and missing", func(t *testing.T) {
		req := []string{"mcp:read", "mcp:write"}
		got := SelectScopes(req, []string{"mcp:read", "offline_access"})
		want := []string{"mcp:read", "mcp:write", "offline_access"}
		if !reflect.DeepEqual(got, want) {
			t.Fatalf("got %v, want %v", got, want)
		}
		// Must not mutate input slice.
		if len(req) != 2 {
			t.Fatalf("input slice mutated: %v", req)
		}
	})

	t.Run("does not duplicate offline_access", func(t *testing.T) {
		got := SelectScopes([]string{"mcp:read", "offline_access"}, []string{"offline_access"})
		want := []string{"mcp:read", "offline_access"}
		if !reflect.DeepEqual(got, want) {
			t.Fatalf("got %v, want %v", got, want)
		}
	})

	t.Run("omits offline_access when unsupported", func(t *testing.T) {
		got := SelectScopes([]string{"mcp:read"}, []string{"mcp:read", "mcp:write"})
		want := []string{"mcp:read"}
		if !reflect.DeepEqual(got, want) {
			t.Fatalf("got %v, want %v", got, want)
		}
	})
}

func TestExtractChallengeParam(t *testing.T) {
	header := `Bearer realm="example", Resource_Metadata="https://mcp.example.com/.well-known/oauth-protected-resource", scope="read write"`
	if got := ExtractChallengeParam(header, "resource_metadata"); got != "https://mcp.example.com/.well-known/oauth-protected-resource" {
		t.Errorf("resource_metadata = %q", got)
	}
	if got := ExtractChallengeParam(header, "SCOPE"); got != "read write" {
		t.Errorf("scope = %q", got)
	}
	if got := ExtractChallengeParam(header, "realm"); got != "example" {
		t.Errorf("realm = %q", got)
	}
	if got := ExtractChallengeParam(header, "missing"); got != "" {
		t.Errorf("missing = %q, want empty", got)
	}
}

func TestDiscoverProtectedResourceMetadata(t *testing.T) {
	t.Run("challenge resource_metadata and scope override", func(t *testing.T) {
		var requestedPaths []string
		var ts *httptest.Server
		ts = httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			requestedPaths = append(requestedPaths, r.URL.Path)
			if r.URL.Path == "/custom-prm" {
				_ = json.NewEncoder(w).Encode(ProtectedResourceMetadata{
					Resource:             ts.URL + "/mcp/",
					AuthorizationServers: []string{"https://auth.example.com"},
					ScopesSupported:      []string{"prm_scope"},
				})
				return
			}
			http.NotFound(w, r)
		}))
		defer ts.Close()

		wwwAuth := fmt.Sprintf(`Bearer resource_metadata="%s/custom-prm", scope="challenge:read challenge:write"`, ts.URL)
		prm := DiscoverProtectedResourceMetadata(context.Background(), ts.Client(), ts.URL+"/mcp", wwwAuth)
		if prm == nil {
			t.Fatal("expected PRM, got nil")
		}
		if !reflect.DeepEqual(requestedPaths, []string{"/custom-prm"}) {
			t.Errorf("requestedPaths = %v, want [/custom-prm]", requestedPaths)
		}
		if !reflect.DeepEqual(prm.AuthorizationServers, []string{"https://auth.example.com"}) {
			t.Errorf("AuthorizationServers = %v", prm.AuthorizationServers)
		}
		if !reflect.DeepEqual(prm.ScopesSupported, []string{"challenge:read", "challenge:write"}) {
			t.Errorf("ScopesSupported = %v, want challenge scope override", prm.ScopesSupported)
		}
	})

	t.Run("path-scoped fallback to root well-known", func(t *testing.T) {
		var requestedPaths []string
		var ts *httptest.Server
		ts = httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			requestedPaths = append(requestedPaths, r.URL.Path)
			switch r.URL.Path {
			case "/.well-known/oauth-protected-resource/api/mcp":
				http.NotFound(w, r)
			case "/.well-known/oauth-protected-resource":
				_ = json.NewEncoder(w).Encode(ProtectedResourceMetadata{
					Resource:             ts.URL + "/api/mcp",
					AuthorizationServers: []string{"https://auth.example.com"},
					ScopesSupported:      []string{"mcp:tools"},
				})
			default:
				http.NotFound(w, r)
			}
		}))
		defer ts.Close()

		prm := DiscoverProtectedResourceMetadata(context.Background(), ts.Client(), ts.URL+"/api/mcp", "")
		if prm == nil {
			t.Fatal("expected PRM, got nil")
		}
		wantPaths := []string{
			"/.well-known/oauth-protected-resource/api/mcp",
			"/.well-known/oauth-protected-resource",
		}
		if !reflect.DeepEqual(requestedPaths, wantPaths) {
			t.Errorf("requestedPaths = %v, want %v", requestedPaths, wantPaths)
		}
		if !reflect.DeepEqual(prm.ScopesSupported, []string{"mcp:tools"}) {
			t.Errorf("ScopesSupported = %v", prm.ScopesSupported)
		}
	})

	t.Run("rejects mismatched resource", func(t *testing.T) {
		ts := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			_ = json.NewEncoder(w).Encode(ProtectedResourceMetadata{
				Resource:             "https://other.example.com/mcp",
				AuthorizationServers: []string{"https://auth.example.com"},
			})
		}))
		defer ts.Close()

		prm := DiscoverProtectedResourceMetadata(context.Background(), ts.Client(), ts.URL+"/mcp", "")
		if prm != nil {
			t.Fatalf("expected nil for mismatched resource, got %+v", prm)
		}
	})
}

func TestDiscoverAuthServerMetadata(t *testing.T) {
	t.Run("root issuer tries RFC8414 then OIDC", func(t *testing.T) {
		var requestedPaths []string
		var ts *httptest.Server
		ts = httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			requestedPaths = append(requestedPaths, r.URL.Path)
			if r.URL.Path == "/.well-known/openid-configuration" {
				_ = json.NewEncoder(w).Encode(AuthServerMetadata{
					Issuer:                        ts.URL,
					AuthorizationEndpoint:         ts.URL + "/authorize",
					TokenEndpoint:                 ts.URL + "/token",
					RegistrationEndpoint:          ts.URL + "/register",
					CodeChallengeMethodsSupported: []string{"S256"},
				})
				return
			}
			http.NotFound(w, r)
		}))
		defer ts.Close()

		meta, err := DiscoverAuthServerMetadata(context.Background(), ts.Client(), ts.URL+"/")
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		wantPaths := []string{
			"/.well-known/oauth-authorization-server",
			"/.well-known/openid-configuration",
		}
		if !reflect.DeepEqual(requestedPaths, wantPaths) {
			t.Errorf("requestedPaths = %v, want %v", requestedPaths, wantPaths)
		}
		if meta.TokenEndpoint != ts.URL+"/token" {
			t.Errorf("TokenEndpoint = %q", meta.TokenEndpoint)
		}
	})

	t.Run("path issuer tries 3 URLs in exact order", func(t *testing.T) {
		var requestedPaths []string
		var ts *httptest.Server
		ts = httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			requestedPaths = append(requestedPaths, r.URL.Path)
			if r.URL.Path == "/tenant/a/.well-known/openid-configuration" {
				_ = json.NewEncoder(w).Encode(AuthServerMetadata{
					Issuer:                        ts.URL + "/tenant/a",
					AuthorizationEndpoint:         ts.URL + "/tenant/a/auth",
					TokenEndpoint:                 ts.URL + "/tenant/a/token",
					CodeChallengeMethodsSupported: []string{"S256"},
				})
				return
			}
			http.NotFound(w, r)
		}))
		defer ts.Close()

		meta, err := DiscoverAuthServerMetadata(context.Background(), ts.Client(), ts.URL+"/tenant/a/")
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		wantPaths := []string{
			"/.well-known/oauth-authorization-server/tenant/a",
			"/.well-known/openid-configuration/tenant/a",
			"/tenant/a/.well-known/openid-configuration",
		}
		if !reflect.DeepEqual(requestedPaths, wantPaths) {
			t.Errorf("requestedPaths = %v, want %v", requestedPaths, wantPaths)
		}
		if meta.Issuer != ts.URL+"/tenant/a" {
			t.Errorf("Issuer = %q", meta.Issuer)
		}
	})

	t.Run("fails immediately when PKCE not supported", func(t *testing.T) {
		calls := 0
		var ts *httptest.Server
		ts = httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			calls++
			_ = json.NewEncoder(w).Encode(AuthServerMetadata{
				Issuer:                ts.URL,
				AuthorizationEndpoint: ts.URL + "/auth",
				TokenEndpoint:         ts.URL + "/token",
			})
		}))
		defer ts.Close()

		_, err := DiscoverAuthServerMetadata(context.Background(), ts.Client(), ts.URL)
		if err == nil || !strings.Contains(err.Error(), "does not implement PKCE") {
			t.Fatalf("err = %v, want PKCE error", err)
		}
		if calls != 1 {
			t.Errorf("calls = %d, want 1 (should not fall through)", calls)
		}
	})

	t.Run("not found error", func(t *testing.T) {
		ts := httptest.NewServer(http.NotFoundHandler())
		defer ts.Close()

		_, err := DiscoverAuthServerMetadata(context.Background(), ts.Client(), ts.URL)
		if err == nil || !strings.Contains(err.Error(), "no authorization server metadata found for") {
			t.Fatalf("err = %v, want not-found error", err)
		}
	})
}

func TestRegisterClient(t *testing.T) {
	t.Run("success 201 Created and headers", func(t *testing.T) {
		var gotMethod, gotCT, gotAccept string
		var gotReq ClientRegistrationMetadata
		ts := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			gotMethod = r.Method
			gotCT = r.Header.Get("Content-Type")
			gotAccept = r.Header.Get("Accept")
			_ = json.NewDecoder(r.Body).Decode(&gotReq)
			w.WriteHeader(http.StatusCreated)
			_ = json.NewEncoder(w).Encode(ClientRegistrationResponse{
				ClientRegistrationMetadata: gotReq,
				ClientID:                   "cid-123",
				ClientSecret:               "sec-456",
			})
		}))
		defer ts.Close()

		reqMeta := &ClientRegistrationMetadata{
			RedirectURIs:            []string{"http://127.0.0.1:12345/callback"},
			TokenEndpointAuthMethod: "none",
			GrantTypes:              []string{"authorization_code", "refresh_token"},
			ResponseTypes:           []string{"code"},
			ClientName:              "Test Client",
			ApplicationType:         "native",
		}
		resp, err := RegisterClient(context.Background(), ts.Client(), ts.URL+"/register", reqMeta)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if gotMethod != http.MethodPost || gotCT != "application/json" || gotAccept != "application/json" {
			t.Errorf("method=%q ct=%q accept=%q", gotMethod, gotCT, gotAccept)
		}
		if resp.ClientID != "cid-123" || resp.ClientSecret != "sec-456" {
			t.Errorf("unexpected resp: %+v", resp)
		}
	})

	t.Run("success 200 OK", func(t *testing.T) {
		ts := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.WriteHeader(http.StatusOK)
			_, _ = w.Write([]byte(`{"client_id":"cid-200"}`))
		}))
		defer ts.Close()

		resp, err := RegisterClient(context.Background(), ts.Client(), ts.URL, &ClientRegistrationMetadata{
			RedirectURIs: []string{"http://127.0.0.1/callback"},
		})
		if err != nil || resp.ClientID != "cid-200" {
			t.Fatalf("resp=%+v err=%v", resp, err)
		}
	})

	t.Run("missing client_id", func(t *testing.T) {
		ts := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.WriteHeader(http.StatusCreated)
			_, _ = w.Write([]byte(`{"client_name":"no-id"}`))
		}))
		defer ts.Close()

		_, err := RegisterClient(context.Background(), ts.Client(), ts.URL, &ClientRegistrationMetadata{})
		if err == nil || err.Error() != "registration response missing required client_id" {
			t.Fatalf("err = %v", err)
		}
	})

	t.Run("400 OAuth registration error JSON", func(t *testing.T) {
		ts := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.WriteHeader(http.StatusBadRequest)
			_, _ = w.Write([]byte(`{"error":"invalid_redirect_uri","error_description":"loopback required"}`))
		}))
		defer ts.Close()

		_, err := RegisterClient(context.Background(), ts.Client(), ts.URL, &ClientRegistrationMetadata{})
		var regErr *RegistrationError
		if !errors.As(err, &regErr) {
			t.Fatalf("expected *RegistrationError, got %T: %v", err, err)
		}
		if regErr.StatusCode != 400 || regErr.Code != "invalid_redirect_uri" || regErr.Description != "loopback required" {
			t.Errorf("regErr = %+v", regErr)
		}
		if got, want := regErr.Error(), "registration failed: invalid_redirect_uri (loopback required)"; got != want {
			t.Errorf("Error() = %q, want %q", got, want)
		}
	})

	t.Run("non-400 or plain error body", func(t *testing.T) {
		ts := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.WriteHeader(http.StatusInternalServerError)
			_, _ = w.Write([]byte("internal boom"))
		}))
		defer ts.Close()

		_, err := RegisterClient(context.Background(), ts.Client(), ts.URL, &ClientRegistrationMetadata{})
		var regErr *RegistrationError
		if !errors.As(err, &regErr) {
			t.Fatalf("expected *RegistrationError, got %T: %v", err, err)
		}
		if got, want := regErr.Error(), "registration failed with status 500: internal boom"; got != want {
			t.Errorf("Error() = %q, want %q", got, want)
		}
	})
}

func TestLoopbackServerEndToEnd(t *testing.T) {
	t.Setenv("ANTIGRAVITY_AUTH_SUCCESS_APP", "my app")

	srv := &LoopbackServer{}
	// Closing before start is a no-op.
	if err := srv.Close(); err != nil {
		t.Fatalf("Close before start: %v", err)
	}

	cbURL, err := srv.CallbackURL()
	if err != nil {
		t.Fatalf("CallbackURL: %v", err)
	}
	defer srv.Close()

	if !strings.HasPrefix(cbURL, "http://") || !strings.HasSuffix(cbURL, "/callback") {
		t.Fatalf("unexpected cbURL: %q", cbURL)
	}
	// Idempotent second call returns identical URL.
	cbURL2, err := srv.CallbackURL()
	if err != nil || cbURL2 != cbURL {
		t.Fatalf("second CallbackURL = %q, %v; want %q", cbURL2, err, cbURL)
	}

	client := noRedirectClient()

	t.Run("valid flow succeeds and redirects", func(t *testing.T) {
		var gotCode string
		var gotDeadline time.Time
		var hasDeadline bool
		var doneErr error
		var doneCalled bool
		var mu sync.Mutex

		// Adding two flows with the same Key evicts the older one.
		srv.Add("stale-state", &LoopbackFlow{
			Key:     "server-1",
			Expires: time.Now().Add(time.Minute),
			Complete: func(context.Context, string) error {
				return errors.New("should not be called")
			},
		})
		srv.Add("valid-state", &LoopbackFlow{
			Key:     "server-1",
			Expires: time.Now().Add(time.Minute),
			Complete: func(ctx context.Context, code string) error {
				mu.Lock()
				gotCode = code
				gotDeadline, hasDeadline = ctx.Deadline()
				mu.Unlock()
				return nil
			},
			Done: func(err error) {
				mu.Lock()
				doneCalled = true
				doneErr = err
				mu.Unlock()
			},
		})

		// Evicted state returns 400.
		respStale, err := client.Get(cbURL + "?state=stale-state&code=abc")
		if err != nil {
			t.Fatalf("stale GET: %v", err)
		}
		_ = respStale.Body.Close()
		if respStale.StatusCode != http.StatusBadRequest {
			t.Errorf("stale status = %d, want 400", respStale.StatusCode)
		}

		// Valid state succeeds and redirects to successURL.
		resp, err := client.Get(cbURL + "?state=valid-state&code=auth-code-1")
		if err != nil {
			t.Fatalf("valid GET: %v", err)
		}
		_ = resp.Body.Close()
		if resp.StatusCode != http.StatusFound {
			t.Fatalf("status = %d, want 302", resp.StatusCode)
		}
		if loc := resp.Header.Get("Location"); loc != "https://antigravity.google/auth-success?app=my+app" {
			t.Errorf("Location = %q", loc)
		}

		mu.Lock()
		defer mu.Unlock()
		if gotCode != "auth-code-1" || !doneCalled || doneErr != nil {
			t.Errorf("gotCode=%q doneCalled=%v doneErr=%v", gotCode, doneCalled, doneErr)
		}
		if !hasDeadline || time.Until(gotDeadline) <= 0 || time.Until(gotDeadline) > 31*time.Second {
			t.Errorf("unexpected exchange deadline: has=%v remaining=%v", hasDeadline, time.Until(gotDeadline))
		}

		// Replaying the same state is rejected (single-use claim).
		respReplay, err := client.Get(cbURL + "?state=valid-state&code=auth-code-1")
		if err != nil {
			t.Fatalf("replay GET: %v", err)
		}
		body, _ := io.ReadAll(respReplay.Body)
		_ = respReplay.Body.Close()
		if respReplay.StatusCode != http.StatusBadRequest || !strings.Contains(string(body), "This sign-in link is no longer valid.") {
			t.Errorf("replay status=%d body=%q", respReplay.StatusCode, string(body))
		}
	})

	t.Run("OAuth error query param and missing code", func(t *testing.T) {
		var doneErr error
		srv.Add("err-state", &LoopbackFlow{
			Expires: time.Now().Add(time.Minute),
			Complete: func(context.Context, string) error {
				return errors.New("should not run")
			},
			Done: func(err error) { doneErr = err },
		})

		resp, err := client.Get(cbURL + "?state=err-state&error=access_denied")
		if err != nil {
			t.Fatalf("GET: %v", err)
		}
		body, _ := io.ReadAll(resp.Body)
		_ = resp.Body.Close()
		if resp.StatusCode != http.StatusBadRequest {
			t.Errorf("status = %d, want 400", resp.StatusCode)
		}
		if !strings.Contains(string(body), "Sign-in failed: OAuth error: access_denied") {
			t.Errorf("body = %q", string(body))
		}
		if doneErr == nil || doneErr.Error() != "OAuth error: access_denied" {
			t.Errorf("doneErr = %v", doneErr)
		}

		// Missing both code and error.
		srv.Add("nocode-state", &LoopbackFlow{
			Expires: time.Now().Add(time.Minute),
			Done:    func(err error) { doneErr = err },
		})
		resp2, err := client.Get(cbURL + "?state=nocode-state")
		if err != nil {
			t.Fatalf("GET: %v", err)
		}
		body2, _ := io.ReadAll(resp2.Body)
		_ = resp2.Body.Close()
		if resp2.StatusCode != http.StatusBadRequest || !strings.Contains(string(body2), "OAuth error: no authorization code received") {
			t.Errorf("status=%d body=%q", resp2.StatusCode, string(body2))
		}
	})

	t.Run("expired flow is swept", func(t *testing.T) {
		srv.Add("expired-state", &LoopbackFlow{
			Expires: time.Now().Add(-time.Second),
		})
		resp, err := client.Get(cbURL + "?state=expired-state&code=xyz")
		if err != nil {
			t.Fatalf("GET: %v", err)
		}
		_ = resp.Body.Close()
		if resp.StatusCode != http.StatusBadRequest {
			t.Errorf("status = %d, want 400", resp.StatusCode)
		}
	})

	t.Run("default successURL app", func(t *testing.T) {
		t.Setenv("ANTIGRAVITY_AUTH_SUCCESS_APP", "")
		if got, want := successURL(), "https://antigravity.google/auth-success?app=antigravity"; got != want {
			t.Errorf("successURL() = %q, want %q", got, want)
		}
	})
}

func TestListenLoopbackFallbackAndAddrInUse(t *testing.T) {
	origListen := listenFunc
	t.Cleanup(func() { listenFunc = origListen })

	t.Run("non-zero port EADDRINUSE does not fall back to IPv6", func(t *testing.T) {
		var addrs []string
		listenFunc = func(network, address string) (net.Listener, error) {
			addrs = append(addrs, address)
			return nil, syscall.EADDRINUSE
		}
		_, err := listenLoopback("12345")
		if !errors.Is(err, syscall.EADDRINUSE) {
			t.Fatalf("err = %v, want EADDRINUSE", err)
		}
		if !reflect.DeepEqual(addrs, []string{"127.0.0.1:12345"}) {
			t.Errorf("addrs = %v, want only IPv4 attempt", addrs)
		}
	})

	t.Run("non-zero port WSAEADDRINUSE does not fall back to IPv6", func(t *testing.T) {
		var addrs []string
		listenFunc = func(network, address string) (net.Listener, error) {
			addrs = append(addrs, address)
			return nil, wsaeaddrinuse
		}
		_, err := listenLoopback("12345")
		if !errors.Is(err, wsaeaddrinuse) {
			t.Fatalf("err = %v, want WSAEADDRINUSE", err)
		}
		if !reflect.DeepEqual(addrs, []string{"127.0.0.1:12345"}) {
			t.Errorf("addrs = %v", addrs)
		}
	})

	t.Run("port 0 falls back to IPv6 and joins errors if both fail", func(t *testing.T) {
		var addrs []string
		err4 := errors.New("ipv4 disabled")
		err6 := errors.New("ipv6 disabled")
		listenFunc = func(network, address string) (net.Listener, error) {
			addrs = append(addrs, address)
			if strings.HasPrefix(address, "127.0.0.1:") {
				return nil, err4
			}
			return nil, err6
		}
		_, err := listenLoopback("0")
		if !errors.Is(err, err4) || !errors.Is(err, err6) {
			t.Fatalf("expected joined error containing err4 and err6, got: %v", err)
		}
		if !reflect.DeepEqual(addrs, []string{"127.0.0.1:0", "[::1]:0"}) {
			t.Errorf("addrs = %v", addrs)
		}
	})
}

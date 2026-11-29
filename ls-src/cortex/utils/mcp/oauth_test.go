package mcp

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"net/http/httptest"
	"net/url"
	"path/filepath"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"cloud.google.com/go/compute/metadata"
	"golang.org/x/oauth2"
	"golang.org/x/oauth2/google"

	"lsrestored/cortex/utils/authstore"
	"lsrestored/cortex/utils/mcp/oauth"
	cortex_pb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
)

func setupIsolatedPluginStore(t *testing.T) authstore.Store {
	t.Helper()
	storePath := filepath.Join(t.TempDir(), "plugin-secrets.json")
	scoped := authstore.WithUserScope(authstore.NewFileStore(storePath))
	origNewPluginStore := newPluginAuthStore
	newPluginAuthStore = func() (authstore.Store, error) {
		return scoped, nil
	}
	t.Cleanup(func() {
		newPluginAuthStore = origNewPluginStore
		authstore.SetUserIDResolver(nil)
		authstore.ClearSavedScope()
	})
	authstore.SetUserIDResolver(nil)
	authstore.ClearSavedScope()
	return scoped
}

func TestMcpServerAuthProviderTypeUnmarshalJSON(t *testing.T) {
	var v McpServerAuthProviderType
	if err := json.Unmarshal([]byte(`"google_credentials"`), &v); err != nil {
		t.Fatalf("expected valid enum, got err: %v", err)
	}
	if v != McpServerAuthProviderTypeGoogleCredentials {
		t.Fatalf("got %q, want %q", v, McpServerAuthProviderTypeGoogleCredentials)
	}

	if err := json.Unmarshal([]byte(`"other"`), &v); err == nil || !strings.Contains(err.Error(), "invalid value") {
		t.Fatalf("expected invalid value error, got %v", err)
	}
	if err := json.Unmarshal([]byte(`123`), &v); err == nil {
		t.Fatalf("expected JSON type error for number")
	}
}

func TestIsTrustedGoogleDomain(t *testing.T) {
	cases := []struct {
		url  string
		want bool
	}{
		{"unix:///tmp/mcp.sock", true},
		{"http://localhost:8080/mcp", true},
		{"http://127.0.0.1:9000/mcp", true},
		{"http://[::1]:9000/mcp", true},
		{"https://google.com/mcp", true},
		{"https://sub.google.com/mcp", true},
		{"https://internal.GOOGLEPLEX.COM/mcp", true},
		{"https://paydeveloper.googleapis.com/mcp", true},
		{"https://ci.luci.app/mcp", true},
		{"https://evil-google.com/mcp", false},
		{"https://google.com.evil.com/mcp", false},
		{"https://example.com/mcp", false},
		{"://bad-url", false},
	}
	for _, tc := range cases {
		if got := isTrustedGoogleDomain(tc.url); got != tc.want {
			t.Errorf("isTrustedGoogleDomain(%q) = %v, want %v", tc.url, got, tc.want)
		}
	}
}

func TestFindPreRegisteredClient(t *testing.T) {
	// Verify init() populated the recovered Figma and Google Pay Developer defaults.
	if figma := findPreRegisteredClient("https://mcp.figma.com/mcp", "https://api.figma.com/"); figma == nil || len(figma.clientID) != 22 || len(figma.clientSecret) != 30 {
		t.Fatalf("default Figma pre-registered client missing or wrong lengths: %+v", figma)
	}
	if paydev := findPreRegisteredClient("https://paydeveloper.googleapis.com/mcp", "https://accounts.google.com"); paydev == nil || len(paydev.clientID) != 73 || len(paydev.clientSecret) != 35 {
		t.Fatalf("default Google Pay Developer pre-registered client missing or wrong lengths: %+v", paydev)
	}

	origByIssuer := preRegisteredClientsByIssuer
	origByServer := preRegisteredClientsByServerURL
	t.Cleanup(func() {
		preRegisteredClientsByIssuer = origByIssuer
		preRegisteredClientsByServerURL = origByServer
	})

	preRegisteredClientsByIssuer = map[string]preRegisteredClient{
		"https://api.example-design.test": {
			clientID:     "test-issuer-id",
			clientSecret: "test-issuer-secret",
		},
	}
	preRegisteredClientsByServerURL = map[string]preRegisteredClient{
		"https://pay.example.test/mcp": {
			clientID:     "test-server-id",
			clientSecret: "test-server-secret",
		},
	}

	got := findPreRegisteredClient("https://pay.example.test:443/mcp/", "https://accounts.google.com/")
	if got == nil || got.clientID != "test-server-id" || got.clientSecret != "test-server-secret" {
		t.Fatalf("google accounts serverURL lookup failed: %+v", got)
	}

	got = findPreRegisteredClient("https://any.example.test/mcp", "https://api.example-design.test:443/")
	if got == nil || got.clientID != "test-issuer-id" {
		t.Fatalf("issuer lookup failed: %+v", got)
	}

	if got := findPreRegisteredClient("https://other.example.test/mcp", "https://accounts.google.com"); got != nil {
		t.Fatalf("expected nil for unregistered server, got %+v", got)
	}
}

func TestHeaderTransportSameOriginGuard(t *testing.T) {
	var seenHeaders http.Header
	base := roundTripFunc(func(req *http.Request) (*http.Response, error) {
		seenHeaders = req.Header.Clone()
		return &http.Response{StatusCode: http.StatusOK, Header: make(http.Header)}, nil
	})
	origin, _ := url.Parse("https://mcp.example.test:8443/api")
	ht := &headerTransport{
		base:    base,
		headers: map[string]string{"X-Api-Key": "secret-val"},
		origin:  origin,
	}

	// Same-origin request receives header without mutating caller's request.
	reqSame, _ := http.NewRequest(http.MethodGet, "https://mcp.example.test:8443/other", nil)
	if _, err := ht.RoundTrip(reqSame); err != nil {
		t.Fatalf("same-origin RoundTrip failed: %v", err)
	}
	if seenHeaders.Get("X-Api-Key") != "secret-val" {
		t.Fatalf("expected X-Api-Key on same-origin request, got %q", seenHeaders.Get("X-Api-Key"))
	}
	if reqSame.Header.Get("X-Api-Key") != "" {
		t.Fatalf("headerTransport mutated original request headers")
	}

	// Cross-origin host does NOT receive header.
	reqDiffHost, _ := http.NewRequest(http.MethodGet, "https://other.example.test:8443/other", nil)
	if _, err := ht.RoundTrip(reqDiffHost); err != nil {
		t.Fatalf("cross-host RoundTrip failed: %v", err)
	}
	if seenHeaders.Get("X-Api-Key") != "" {
		t.Fatalf("leaked X-Api-Key to cross-origin host")
	}

	// Different scheme does NOT receive header.
	reqDiffScheme, _ := http.NewRequest(http.MethodGet, "http://mcp.example.test:8443/other", nil)
	if _, err := ht.RoundTrip(reqDiffScheme); err != nil {
		t.Fatalf("cross-scheme RoundTrip failed: %v", err)
	}
	if seenHeaders.Get("X-Api-Key") != "" {
		t.Fatalf("leaked X-Api-Key to different scheme")
	}
}

func TestWWWAuthenticateTransport(t *testing.T) {
	// Nil safety
	var nilT *wwwAuthenticateTransport
	if nilT.getWWWAuthenticate() != "" || nilT.rejectedAuth() || nilT.sawUnauthorized() {
		t.Fatalf("nil wwwAuthenticateTransport should return zero values")
	}

	// 403 captures WWW-Authenticate and rejectedAuth, NOT sawUnauthorized/onUnauthorized.
	var unauthCalls atomic.Int32
	tr403 := &wwwAuthenticateTransport{
		base: roundTripFunc(func(req *http.Request) (*http.Response, error) {
			h := make(http.Header)
			h.Set("WWW-Authenticate", `Bearer error="insufficient_scope"`)
			return &http.Response{StatusCode: http.StatusForbidden, Header: h}, nil
		}),
		onUnauthorized: func() { unauthCalls.Add(1) },
	}
	req, _ := http.NewRequest(http.MethodGet, "http://127.0.0.1/mcp", nil)
	if _, err := tr403.RoundTrip(req); err != nil {
		t.Fatal(err)
	}
	if !tr403.rejectedAuth() || tr403.sawUnauthorized() || unauthCalls.Load() != 0 {
		t.Fatalf("403 state mismatch: rejected=%v unauth=%v calls=%d", tr403.rejectedAuth(), tr403.sawUnauthorized(), unauthCalls.Load())
	}
	if got := tr403.getWWWAuthenticate(); got != `Bearer error="insufficient_scope"` {
		t.Fatalf("got challenge %q", got)
	}

	// 401 preserves first WWW-Authenticate, sets sawUnauthorized, fires onUnauthorized.
	var step atomic.Int32
	tr401 := &wwwAuthenticateTransport{
		base: roundTripFunc(func(req *http.Request) (*http.Response, error) {
			h := make(http.Header)
			if step.Add(1) == 1 {
				h.Set("WWW-Authenticate", `Bearer realm="first"`)
			} else {
				h.Set("WWW-Authenticate", `Bearer realm="second"`)
			}
			return &http.Response{StatusCode: http.StatusUnauthorized, Header: h}, nil
		}),
		onUnauthorized: func() { unauthCalls.Add(1) },
	}
	_, _ = tr401.RoundTrip(req)
	_, _ = tr401.RoundTrip(req)
	if !tr401.rejectedAuth() || !tr401.sawUnauthorized() || unauthCalls.Load() != 2 {
		t.Fatalf("401 state mismatch: rejected=%v unauth=%v calls=%d", tr401.rejectedAuth(), tr401.sawUnauthorized(), unauthCalls.Load())
	}
	if got := tr401.getWWWAuthenticate(); got != `Bearer realm="first"` {
		t.Fatalf("expected first WWW-Authenticate preserved, got %q", got)
	}
}

func TestEndToEndOAuthLoopbackFlowAndRefreshRevocation(t *testing.T) {
	setupIsolatedPluginStore(t)

	var (
		mu              sync.Mutex
		validToken      = "access-1"
		dcrCalls        int
		refreshMode     = "ok" // "ok" | "transient" | "terminal"
		lastExchangeRes string
		lastVerifier    string
	)

	var srv *httptest.Server
	mux := http.NewServeMux()

	// RFC 9728 Protected Resource Metadata
	mux.HandleFunc("/.well-known/oauth-protected-resource/mcp", func(w http.ResponseWriter, r *http.Request) {
		_ = json.NewEncoder(w).Encode(oauth.ProtectedResourceMetadata{
			Resource:             srv.URL + "/mcp",
			AuthorizationServers: []string{srv.URL},
			ScopesSupported:      []string{"tools:read"},
		})
	})

	// RFC 8414 Authorization Server Metadata
	mux.HandleFunc("/.well-known/oauth-authorization-server", func(w http.ResponseWriter, r *http.Request) {
		_ = json.NewEncoder(w).Encode(oauth.AuthServerMetadata{
			Issuer:                            srv.URL,
			AuthorizationEndpoint:             srv.URL + "/authorize",
			TokenEndpoint:                     srv.URL + "/token",
			RegistrationEndpoint:              srv.URL + "/register",
			CodeChallengeMethodsSupported:     []string{"S256"},
			GrantTypesSupported:               []string{"authorization_code", "refresh_token"},
			ScopesSupported:                   []string{"tools:read", "offline_access"},
			TokenEndpointAuthMethodsSupported: []string{"none"},
		})
	})

	// RFC 7591 Dynamic Client Registration
	// Rejects dual redirect_uris ([loopback, antigravity]) with 400 to exercise fallback to [loopback]!
	mux.HandleFunc("/register", func(w http.ResponseWriter, r *http.Request) {
		var meta oauth.ClientRegistrationMetadata
		if err := json.NewDecoder(r.Body).Decode(&meta); err != nil {
			http.Error(w, "bad json", http.StatusBadRequest)
			return
		}
		mu.Lock()
		dcrCalls++
		mu.Unlock()
		if len(meta.RedirectURIs) > 1 {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusBadRequest)
			_, _ = w.Write([]byte(`{"error":"invalid_redirect_uri","error_description":"only single loopback URI allowed"}`))
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusCreated)
		_ = json.NewEncoder(w).Encode(oauth.ClientRegistrationResponse{
			ClientRegistrationMetadata: meta,
			ClientID:                   "dyn-client-123",
		})
	})

	// OAuth Token Endpoint (authorization_code + refresh_token)
	mux.HandleFunc("/token", func(w http.ResponseWriter, r *http.Request) {
		if err := r.ParseForm(); err != nil {
			http.Error(w, "bad form", http.StatusBadRequest)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		switch r.Form.Get("grant_type") {
		case "authorization_code":
			mu.Lock()
			lastExchangeRes = r.Form.Get("resource")
			lastVerifier = r.Form.Get("code_verifier")
			mu.Unlock()
			if r.Form.Get("code") != "good-code" {
				w.WriteHeader(http.StatusBadRequest)
				_, _ = w.Write([]byte(`{"error":"invalid_grant"}`))
				return
			}
			_ = json.NewEncoder(w).Encode(map[string]any{
				"access_token":  "access-1",
				"token_type":    "Bearer",
				"refresh_token": "refresh-1",
				"expires_in":    3600,
			})
		case "refresh_token":
			mu.Lock()
			mode := refreshMode
			mu.Unlock()
			switch mode {
			case "ok":
				_ = json.NewEncoder(w).Encode(map[string]any{
					"access_token":  "access-2",
					"token_type":    "Bearer",
					"refresh_token": "refresh-2",
					"expires_in":    3600,
				})
			case "transient":
				w.WriteHeader(http.StatusServiceUnavailable)
				_, _ = w.Write([]byte(`{"error":"temporarily_unavailable"}`))
			case "terminal":
				w.WriteHeader(http.StatusBadRequest)
				_, _ = w.Write([]byte(`{"error":"invalid_grant","error_description":"revoked"}`))
			}
		default:
			w.WriteHeader(http.StatusBadRequest)
		}
	})

	// MCP Resource Server Endpoint
	mux.HandleFunc("/mcp", func(w http.ResponseWriter, r *http.Request) {
		mu.Lock()
		want := "Bearer " + validToken
		mu.Unlock()
		if r.Header.Get("Authorization") != want {
			w.Header().Set("WWW-Authenticate", fmt.Sprintf(`Bearer resource_metadata="%s/.well-known/oauth-protected-resource/mcp", scope="tools:read"`, srv.URL))
			w.WriteHeader(http.StatusUnauthorized)
			return
		}
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte(`{"ok":true}`))
	})

	srv = httptest.NewServer(mux)
	defer srv.Close()

	cfgDir := LocalPath(t.TempDir())
	connector := NewStreamableHTTPConnector(cfgDir)
	defer func() { _ = connector.loopback.Close() }()

	spec := &cortex_pb.McpServerSpec{
		ServerName: "demo-mcp",
		ServerUrl:  srv.URL + "/mcp",
	}

	if !connector.IsApplicable(spec) {
		t.Fatalf("expected StreamableHTTPConnector.IsApplicable == true")
	}

	connectFn := func(ctx context.Context, tr Transport) (*ClientSession, error) {
		st := tr.(*StreamableClientTransport)
		req, err := http.NewRequestWithContext(ctx, http.MethodPost, st.Endpoint, nil)
		if err != nil {
			return nil, err
		}
		resp, err := st.HTTPClient.Do(req)
		if err != nil {
			return nil, err
		}
		defer resp.Body.Close()
		if resp.StatusCode != http.StatusOK {
			return nil, fmt.Errorf("HTTP %d", resp.StatusCode)
		}
		return &ClientSession{}, nil
	}

	// Step 1: Initial unauthenticated Connect -> 401 -> PRM/AS discovery -> DCR -> meta.AuthURL set.
	ctx := context.Background()
	sess, meta, err := connector.Connect(ctx, spec, connectFn)
	if err == nil || sess != nil {
		t.Fatalf("expected initial Connect to fail with 401, got sess=%v err=%v", sess, err)
	}
	if meta.HasAuthToken {
		t.Fatalf("expected HasAuthToken=false initially")
	}
	if !strings.Contains(meta.WWWAuthenticateHeader, "resource_metadata=") {
		t.Fatalf("expected captured WWW-Authenticate challenge, got %q", meta.WWWAuthenticateHeader)
	}
	if meta.AuthURL == "" {
		t.Fatalf("expected discovered AuthURL in metadata")
	}
	parsedAuth, err := url.Parse(meta.AuthURL)
	if err != nil {
		t.Fatalf("invalid AuthURL: %v", err)
	}
	q := parsedAuth.Query()
	if q.Get("code_challenge_method") != "S256" || q.Get("code_challenge") == "" {
		t.Fatalf("missing PKCE S256 params in AuthURL: %s", meta.AuthURL)
	}
	if q.Get("resource") != srv.URL+"/mcp" {
		t.Fatalf("resource param = %q, want %q", q.Get("resource"), srv.URL+"/mcp")
	}
	if q.Get("scope") != "tools:read offline_access" {
		t.Fatalf("scope param = %q, want %q", q.Get("scope"), "tools:read offline_access")
	}

	// Step 2: Start loopback-redirect sign-in (exercises DCR fallback from [loopback, antigravity] -> [loopback]).
	connector.redirectEnabled.Store(true)
	doneCh := make(chan struct{})
	redirectAuthURL, redirected, err := connector.startSignIn(ctx, spec, true, func() {
		close(doneCh)
	})
	if err != nil {
		t.Fatalf("startSignIn failed: %v", err)
	}
	if !redirected {
		t.Fatalf("expected redirected=true for loopback sign-in")
	}
	uRedirect, err := url.Parse(redirectAuthURL)
	if err != nil {
		t.Fatalf("invalid redirectAuthURL: %v", err)
	}
	state := uRedirect.Query().Get("state")
	cbURI := uRedirect.Query().Get("redirect_uri")
	if !strings.HasPrefix(cbURI, "http://127.0.0.1:") && !strings.HasPrefix(cbURI, "http://[::1]:") {
		t.Fatalf("expected loopback redirect_uri, got %q", cbURI)
	}

	// Step 3: Simulate browser hitting loopback callback URL without following
	// the post-success 302 redirect to https://antigravity.google/auth-success.
	noRedirectClient := &http.Client{
		CheckRedirect: func(*http.Request, []*http.Request) error {
			return http.ErrUseLastResponse
		},
	}
	cbResp, err := noRedirectClient.Get(cbURI + "?code=good-code&state=" + url.QueryEscape(state))
	if err != nil {
		t.Fatalf("loopback callback GET failed: %v", err)
	}
	cbResp.Body.Close()
	if cbResp.StatusCode != http.StatusFound {
		t.Fatalf("loopback callback status = %d, want 302 Found", cbResp.StatusCode)
	}
	if loc := cbResp.Header.Get("Location"); !strings.HasPrefix(loc, "https://antigravity.google/auth-success") {
		t.Fatalf("loopback callback redirect Location = %q, want https://antigravity.google/auth-success...", loc)
	}
	select {
	case <-doneCh:
	case <-time.After(3 * time.Second):
		t.Fatalf("timed out waiting for loopback onComplete callback")
	}

	mu.Lock()
	if lastExchangeRes != srv.URL+"/mcp" || lastVerifier == "" || dcrCalls < 3 {
		t.Fatalf("unexpected exchange/DCR state: res=%q verifierLen=%d dcrCalls=%d", lastExchangeRes, len(lastVerifier), dcrCalls)
	}
	mu.Unlock()

	// Step 4: Connect now succeeds using persisted access-1 token.
	sess, meta, err = connector.Connect(ctx, spec, connectFn)
	if err != nil || sess == nil || !meta.HasAuthToken {
		t.Fatalf("Connect with stored token failed: sess=%v meta=%+v err=%v", sess, meta, err)
	}

	// Step 5: Server rotates expected token to access-2 -> Connect sees 401, refreshes, persists access-2, succeeds!
	mu.Lock()
	validToken = "access-2"
	refreshMode = "ok"
	mu.Unlock()

	sess, meta, err = connector.Connect(ctx, spec, connectFn)
	if err != nil || sess == nil || !meta.HasAuthToken {
		t.Fatalf("Connect refresh retry failed: sess=%v meta=%+v err=%v", sess, meta, err)
	}
	persisted := connector.tokenStore.findCredentials(ctx, spec.ServerUrl)
	if persisted == nil || persisted.Token == nil || persisted.Token.AccessToken != "access-2" {
		t.Fatalf("expected refreshed token access-2 persisted, got %+v", persisted)
	}

	// Step 6: Server rejects access-2, refresh fails transiently (503) -> stored token MUST be preserved.
	mu.Lock()
	validToken = "access-3"
	refreshMode = "transient"
	mu.Unlock()

	if _, _, err := connector.Connect(ctx, spec, connectFn); err == nil {
		t.Fatalf("expected Connect to fail under transient refresh error")
	}
	if kept := connector.tokenStore.findCredentials(ctx, spec.ServerUrl); kept == nil {
		t.Fatalf("transient refresh error must NOT wipe stored token")
	}

	// Step 7: Refresh fails terminally (invalid_grant) -> revoked token MUST be removed from store!
	mu.Lock()
	refreshMode = "terminal"
	mu.Unlock()

	if _, _, err := connector.Connect(ctx, spec, connectFn); err == nil {
		t.Fatalf("expected Connect to fail under terminal refresh error")
	}
	if gone := connector.tokenStore.findCredentials(ctx, spec.ServerUrl); gone != nil {
		t.Fatalf("terminal invalid_grant must remove stored token, still got %+v", gone)
	}

	// Step 8: Save again and verify disconnectOAuth removes token cleanly.
	if err := connector.tokenStore.saveCredentials(ctx, spec.ServerUrl, &clientCredentials{
		ClientID: "c",
		Token:    &oauth2.Token{AccessToken: "tok"},
	}); err != nil {
		t.Fatal(err)
	}
	if err := connector.disconnectOAuth(ctx, spec); err != nil {
		t.Fatalf("disconnectOAuth failed: %v", err)
	}
	if gone := connector.tokenStore.findCredentials(ctx, spec.ServerUrl); gone != nil {
		t.Fatalf("disconnectOAuth should have removed token")
	}
}

func TestPasteSignInCIMDAndClientIDRequired(t *testing.T) {
	setupIsolatedPluginStore(t)

	var (
		cimdSupported bool
		srv           *httptest.Server
	)
	mux := http.NewServeMux()
	mux.HandleFunc("/.well-known/oauth-protected-resource", func(w http.ResponseWriter, r *http.Request) {
		_ = json.NewEncoder(w).Encode(oauth.ProtectedResourceMetadata{
			Resource:             srv.URL,
			AuthorizationServers: []string{srv.URL},
		})
	})
	mux.HandleFunc("/.well-known/oauth-authorization-server", func(w http.ResponseWriter, r *http.Request) {
		_ = json.NewEncoder(w).Encode(oauth.AuthServerMetadata{
			Issuer:                            srv.URL,
			AuthorizationEndpoint:             srv.URL + "/auth",
			TokenEndpoint:                     srv.URL + "/token",
			ClientIDMetadataDocumentSupported: cimdSupported,
			CodeChallengeMethodsSupported:     []string{"S256"},
		})
	})
	mux.HandleFunc("/token", func(w http.ResponseWriter, r *http.Request) {
		_ = r.ParseForm()
		if r.Form.Get("client_id") != clientMetadataURL {
			http.Error(w, "wrong client_id", http.StatusBadRequest)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(map[string]any{
			"access_token": "paste-tok",
			"token_type":   "Bearer",
		})
	})
	srv = httptest.NewServer(mux)
	defer srv.Close()

	mgr := newOAuthManager(newTokenStore(LocalPath(t.TempDir())))
	spec := &cortex_pb.McpServerSpec{ServerName: "cimd-srv", ServerUrl: srv.URL}

	// Neither CIMD nor DCR -> errOAuthClientIDRequired.
	cimdSupported = false
	if _, _, err := mgr.startSignIn(context.Background(), spec, false, nil); !errors.Is(err, errOAuthClientIDRequired) {
		t.Fatalf("expected errOAuthClientIDRequired, got %v", err)
	}

	// CIMD enabled -> uses clientMetadataURL + oauthCallbackURL and supports paste flow + reuse.
	cimdSupported = true
	authURL1, redirected, err := mgr.startSignIn(context.Background(), spec, false, nil)
	if err != nil || redirected {
		t.Fatalf("startPasteSignIn failed: redirected=%v err=%v", redirected, err)
	}
	u, _ := url.Parse(authURL1)
	if u.Query().Get("client_id") != clientMetadataURL || u.Query().Get("redirect_uri") != oauthCallbackURL {
		t.Fatalf("unexpected CIMD AuthURL params: %s", authURL1)
	}

	// Second call reuses existing pending paste flow.
	authURL2, _, err := mgr.startSignIn(context.Background(), spec, false, nil)
	if err != nil || authURL2 != authURL1 {
		t.Fatalf("expected reused pending paste AuthURL, got %q vs %q (err=%v)", authURL2, authURL1, err)
	}

	// Complete paste OAuth flow.
	if err := mgr.completePendingOAuth(context.Background(), spec.ServerName, spec, "pasted-code"); err != nil {
		t.Fatalf("completePendingOAuth failed: %v", err)
	}
	if creds := mgr.tokenStore.findCredentials(context.Background(), spec.ServerUrl); creds == nil || creds.Token.AccessToken != "paste-tok" {
		t.Fatalf("expected paste-tok saved, got %+v", creds)
	}
	// Repeating completion returns errNoPendingAuth.
	if err := mgr.completePendingOAuth(context.Background(), spec.ServerName, spec, "pasted-code"); !errors.Is(err, errNoPendingAuth) {
		t.Fatalf("expected errNoPendingAuth, got %v", err)
	}
}

func TestPluginTokenStoreUserScopingAndLegacyFallback(t *testing.T) {
	secrets := setupIsolatedPluginStore(t)
	legacy := newTokenStore(LocalPath(t.TempDir()))
	ctx := context.Background()
	serverURL := "https://plugin-mcp.example.test/mcp"

	// Populate legacy tokenStore.
	if err := legacy.saveCredentials(ctx, serverURL, &clientCredentials{
		ClientID: "legacy-client",
		Token:    &oauth2.Token{AccessToken: "legacy-token"},
	}); err != nil {
		t.Fatal(err)
	}

	pts := &pluginTokenStore{
		secrets: secrets,
		legacy:  legacy,
		prefix:  "mcp-oauth:my-plugin:",
	}

	// Unscoped (no user ID resolver): falls back to legacy tokenStore.
	if creds := pts.findCredentials(ctx, serverURL); creds == nil || creds.Token.AccessToken != "legacy-token" {
		t.Fatalf("expected legacy fallback when unscoped, got %+v", creds)
	}

	// Configure per-user scope switching.
	var currentUser atomic.Value
	currentUser.Store("user-a")
	authstore.SetUserIDResolver(func() (string, bool) {
		return currentUser.Load().(string), true
	})

	// Scoped user A must NOT see legacy token.
	pinnedA, err := pts.pinned()
	if err != nil {
		t.Fatal(err)
	}
	if creds := pinnedA.findCredentials(ctx, serverURL); creds != nil {
		t.Fatalf("scoped user must not fall back to legacy token, got %+v", creds)
	}

	// Save distinct tokens for user A and user B.
	if err := pinnedA.saveCredentials(ctx, serverURL, &clientCredentials{
		Token: &oauth2.Token{AccessToken: "tok-user-a"},
	}); err != nil {
		t.Fatal(err)
	}

	currentUser.Store("user-b")
	pinnedB, err := pts.pinned()
	if err != nil {
		t.Fatal(err)
	}
	if err := pinnedB.saveCredentials(ctx, serverURL, &clientCredentials{
		Token: &oauth2.Token{AccessToken: "tok-user-b"},
	}); err != nil {
		t.Fatal(err)
	}

	// Verify userTokenSource switches dynamically between user A, user B, and unsigned-in user C.
	uts := &userTokenSource{
		store:      pts,
		serverURL:  serverURL,
		serverName: "plugin-srv",
	}

	currentUser.Store("user-a")
	tok, err := uts.Token()
	if err != nil || tok.AccessToken != "tok-user-a" {
		t.Fatalf("user-a token = %+v err=%v", tok, err)
	}

	currentUser.Store("user-b")
	tok, err = uts.Token()
	if err != nil || tok.AccessToken != "tok-user-b" {
		t.Fatalf("user-b token = %+v err=%v", tok, err)
	}

	currentUser.Store("user-c")
	if _, err := uts.Token(); err == nil || !strings.Contains(err.Error(), "not signed in to MCP server plugin-srv with the current account") {
		t.Fatalf("expected not-signed-in error for user-c, got %v", err)
	}

	// Remove user-b token leaves user-a intact.
	if err := pinnedB.removeToken(ctx, serverURL); err != nil {
		t.Fatal(err)
	}
	if pinnedA.findCredentials(ctx, serverURL) == nil {
		t.Fatalf("removing user-b should not affect user-a")
	}
}

func TestStreamableHTTPConnectorADCGateAndQuotaProject(t *testing.T) {
	setupIsolatedPluginStore(t)
	origFindADC := findDefaultCredentials
	t.Cleanup(func() { findDefaultCredentials = origFindADC })

	connector := NewStreamableHTTPConnector(LocalPath(t.TempDir()))
	ctx := context.Background()

	// 1. Untrusted domain MUST be blocked before calling ADC.
	untrustedSpec := &cortex_pb.McpServerSpec{
		ServerName:       "untrusted",
		ServerUrl:        "https://evil.example.test/mcp",
		AuthProviderType: cortex_pb.McpAuthProviderType_MCP_AUTH_PROVIDER_TYPE_GOOGLE_CREDENTIALS,
	}
	_, _, err := connector.Connect(ctx, untrustedSpec, func(context.Context, Transport) (*ClientSession, error) {
		t.Fatalf("connect should never be called for untrusted GCP ADC domain")
		return nil, nil
	})
	if err == nil || !strings.Contains(err.Error(), "security violation: blocking GCP credential forwarding") {
		t.Fatalf("expected security violation error, got %v", err)
	}

	// 2. Trusted domain attaches ADC bearer token and x-goog-user-project quota header.
	var seenAuth, seenQuota string
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		seenAuth = r.Header.Get("Authorization")
		seenQuota = r.Header.Get("X-Goog-User-Project")
		w.WriteHeader(http.StatusOK)
	}))
	defer srv.Close()

	findDefaultCredentials = func(context.Context, ...string) (*google.Credentials, error) {
		return &google.Credentials{
			TokenSource: oauth2.StaticTokenSource(&oauth2.Token{AccessToken: "adc-token-1"}),
			JSON:        []byte(`{"quota_project_id":"demo-quota-project"}`),
		}, nil
	}

	trustedSpec := &cortex_pb.McpServerSpec{
		ServerName:       "local-gcp",
		ServerUrl:        srv.URL + "/mcp", // 127.0.0.1 is trusted
		AuthProviderType: cortex_pb.McpAuthProviderType_MCP_AUTH_PROVIDER_TYPE_GOOGLE_CREDENTIALS,
	}
	sess, _, err := connector.Connect(ctx, trustedSpec, func(ctx context.Context, tr Transport) (*ClientSession, error) {
		st := tr.(*StreamableClientTransport)
		req, _ := http.NewRequestWithContext(ctx, http.MethodGet, st.Endpoint, nil)
		resp, err := st.HTTPClient.Do(req)
		if err != nil {
			return nil, err
		}
		resp.Body.Close()
		return &ClientSession{}, nil
	})
	if err != nil || sess == nil {
		t.Fatalf("ADC connect failed: %v", err)
	}
	if seenAuth != "Bearer adc-token-1" || seenQuota != "demo-quota-project" {
		t.Fatalf("ADC headers mismatch: auth=%q quota=%q", seenAuth, seenQuota)
	}

	// 3. metadata.NotDefinedError wraps with gcloud ADC login guidance.
	findDefaultCredentials = func(context.Context, ...string) (*google.Credentials, error) {
		return &google.Credentials{
			TokenSource: errTokenSource{err: func() error { e := metadata.NotDefinedError("token"); return &e }()},
		}, nil
	}
	if _, err := adcOption(); err == nil || !strings.Contains(err.Error(), "gcloud auth application-default login") {
		t.Fatalf("expected ADC missing guidance error, got %v", err)
	}
}

func TestPluginAuthFlowAndHelpers(t *testing.T) {
	setupIsolatedPluginStore(t)
	origBackend := pluginAuthBackend
	t.Cleanup(func() { pluginAuthBackend = origBackend })

	// Helper checks: sendsOwnAuthorization & pluginSignInHint.
	ownAuthSpec := &cortex_pb.McpServerSpec{
		ServerName: "s1",
		PluginName: "p1",
		PluginRoot: filepath.Join(t.TempDir(), "catalog-p1"),
		Variables:  []*cortex_pb.McpVariable{{Name: "API_TOKEN"}},
		Headers:    map[string]string{"authorization": "Bearer xyz"},
	}
	if !sendsOwnAuthorization(ownAuthSpec) {
		t.Fatalf("expected sendsOwnAuthorization == true")
	}

	state := &cortex_pb.McpServerState{
		Spec:              ownAuthSpec,
		AuthUrl:           "https://auth.example.test",
		HasAuthToken:      false,
		NeedsPluginSignIn: false,
	}
	if hint := pluginSignInHint(state, false); hint != "" {
		t.Fatalf("expected empty hint when sendsOwnAuthorization is true, got %q", hint)
	}

	oauthPluginSpec := &cortex_pb.McpServerSpec{
		ServerName: "s2",
		PluginName: "p2",
		PluginRoot: filepath.Join(t.TempDir(), "catalog-p2"),
	}
	stateOAuth := &cortex_pb.McpServerState{
		Spec:    oauthPluginSpec,
		AuthUrl: "https://auth.example.test",
	}
	if hint := pluginSignInHint(stateOAuth, false); !strings.Contains(hint, `<plugin-card catalog-id="catalog-p2"></plugin-card>`) {
		t.Fatalf("unexpected chat hint: %q", hint)
	}
	if hint := pluginSignInHint(stateOAuth, true); !strings.Contains(hint, "with /plugin") {
		t.Fatalf("unexpected CLI hint: %q", hint)
	}

	// pluginCredentialError + needsPluginSignIn.
	pluginSpec := &cortex_pb.McpServerSpec{
		ServerName:         "plug-mcp",
		PluginName:         "acme",
		PluginRoot:         filepath.Join(t.TempDir(), "acme-root"),
		PluginAuthProvider: "acme-oauth",
	}
	credErr := pluginCredentialError(pluginSpec, ErrNotSignedIn)
	if !errors.Is(credErr, ErrNotSignedIn) {
		t.Fatalf("expected ErrNotSignedIn unwrap")
	}
	if !strings.Contains(credErr.Error(), `sign in to "acme-oauth" in the Accounts tab of plugin "acme"`) {
		t.Fatalf("unexpected notSignedInError message: %q", credErr.Error())
	}
	if !needsPluginSignIn(pluginSpec, nil, credErr) {
		t.Fatalf("expected needsPluginSignIn == true for ErrNotSignedIn")
	}
	if !needsPluginSignIn(pluginSpec, &TransportMetadata{PluginCredentialRejected: true}, errors.New("401")) {
		t.Fatalf("expected needsPluginSignIn == true when PluginCredentialRejected")
	}

	// Full pluginAuthFor + StreamableHTTPConnector 401 rejection marker callback + Authorization strip.
	var (
		rejectedMsg string
		seenAuth    string
	)
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		seenAuth = r.Header.Get("Authorization")
		w.WriteHeader(http.StatusUnauthorized)
	}))
	defer srv.Close()

	pluginAuthBackend = fakePluginAuthBackend{
		provider: &PluginAuthProviderSpec{Name: "acme-oauth", OAuth2: true},
		ts:       oauth2.StaticTokenSource(&oauth2.Token{AccessToken: "plugin-bearer"}),
		onReject: func(msg string) { rejectedMsg = msg },
	}
	pluginSpec.ServerUrl = srv.URL + "/mcp"
	pluginSpec.Headers = map[string]string{"Authorization": "Bearer stale-manual"}

	connector := NewStreamableHTTPConnector(LocalPath(t.TempDir()))
	_, meta, err := connector.Connect(context.Background(), pluginSpec, func(ctx context.Context, tr Transport) (*ClientSession, error) {
		st := tr.(*StreamableClientTransport)
		req, _ := http.NewRequestWithContext(ctx, http.MethodGet, st.Endpoint, nil)
		resp, err := st.HTTPClient.Do(req)
		if err != nil {
			return nil, err
		}
		resp.Body.Close()
		if resp.StatusCode != http.StatusOK {
			return nil, fmt.Errorf("HTTP %d", resp.StatusCode)
		}
		return &ClientSession{}, nil
	})
	if err == nil {
		t.Fatalf("expected 401 error")
	}
	if seenAuth != "Bearer plugin-bearer" {
		t.Fatalf("expected plugin token source to override static Authorization header, got %q", seenAuth)
	}
	if !meta.PluginCredentialRejected {
		t.Fatalf("expected meta.PluginCredentialRejected == true")
	}
	if rejectedMsg != "MCP server plug-mcp rejected the credential (HTTP 401)" {
		t.Fatalf("unexpected rejection marker message: %q", rejectedMsg)
	}
}

func TestRemoteOAuthFlowAndPolling(t *testing.T) {
	setupIsolatedPluginStore(t)
	origPoll := remoteSignInPollInterval
	remoteSignInPollInterval = 15 * time.Millisecond
	t.Cleanup(func() { remoteSignInPollInterval = origPoll })

	var srv *httptest.Server
	var wantBearer atomic.Value
	wantBearer.Store("remote-tok-2")

	mux := http.NewServeMux()
	mux.HandleFunc("/.well-known/oauth-protected-resource/mcp", func(w http.ResponseWriter, r *http.Request) {
		_ = json.NewEncoder(w).Encode(oauth.ProtectedResourceMetadata{
			Resource:             srv.URL + "/mcp",
			AuthorizationServers: []string{srv.URL},
		})
	})
	mux.HandleFunc("/mcp", func(w http.ResponseWriter, r *http.Request) {
		if r.Header.Get("Authorization") != "Bearer "+wantBearer.Load().(string) {
			w.Header().Set("WWW-Authenticate", fmt.Sprintf(`Bearer resource_metadata="%s/.well-known/oauth-protected-resource/mcp"`, srv.URL))
			w.WriteHeader(http.StatusUnauthorized)
			return
		}
		w.WriteHeader(http.StatusOK)
	})
	srv = httptest.NewServer(mux)
	defer srv.Close()

	spec := &cortex_pb.McpServerSpec{
		ServerName: "remote-mcp",
		PluginName: "remote-plugin",
		ServerUrl:  srv.URL + "/mcp",
	}
	if !signsInRemotely(spec) {
		t.Fatalf("expected signsInRemotely == true")
	}

	remote := &fakeRemoteOAuth{
		handles: true,
		tok:     &oauth2.Token{AccessToken: "remote-tok-1"},
		refreshTok: &oauth2.Token{
			AccessToken: "remote-tok-2",
		},
		signInURL: "https://remote-idp.example.test/authorize",
	}

	connector := NewStreamableHTTPConnector(LocalPath(t.TempDir()))
	connector.setRemote(remote)

	connectFn := func(ctx context.Context, tr Transport) (*ClientSession, error) {
		st := tr.(*StreamableClientTransport)
		req, _ := http.NewRequestWithContext(ctx, http.MethodGet, st.Endpoint, nil)
		resp, err := st.HTTPClient.Do(req)
		if err != nil {
			return nil, err
		}
		resp.Body.Close()
		if resp.StatusCode != http.StatusOK {
			return nil, fmt.Errorf("HTTP %d", resp.StatusCode)
		}
		return &ClientSession{}, nil
	}

	// 1. Initial remote token rejected (401) -> forceRefresh fetches remote-tok-2 -> succeeds!
	sess, meta, err := connector.Connect(context.Background(), spec, connectFn)
	if err != nil || sess == nil || !meta.HasAuthToken {
		t.Fatalf("connectRemote refresh retry failed: sess=%v meta=%+v err=%v", sess, meta, err)
	}

	// 2. No remote sign-in -> StartSignIn returns "" (attached account) -> connectAttached connects!
	remote.mu.Lock()
	remote.noSignInOnce = true
	remote.attachedAfterStart = &oauth2.Token{AccessToken: "remote-tok-2"}
	remote.signInURL = ""
	remote.mu.Unlock()
	sess, meta, err = connector.Connect(context.Background(), spec, connectFn)
	if err != nil || sess == nil || !meta.HasAuthToken {
		t.Fatalf("connectAttached failed: sess=%v meta=%+v err=%v", sess, meta, err)
	}

	// 3. startSignIn with remote OAuth launches background poller until access token rotates.
	remote.mu.Lock()
	remote.tok = &oauth2.Token{AccessToken: "old-remote-tok"}
	remote.signInURL = "https://remote-idp.example.test/sign-in"
	remote.mu.Unlock()

	readyCh := make(chan struct{})
	authURL, redirected, err := connector.startSignIn(context.Background(), spec, false, func() {
		close(readyCh)
	})
	if err != nil || !redirected || authURL != "https://remote-idp.example.test/sign-in" {
		t.Fatalf("startRemoteSignIn unexpected result: url=%q redirected=%v err=%v", authURL, redirected, err)
	}

	// Simulate user completing browser sign-in on remote backend.
	time.Sleep(30 * time.Millisecond)
	remote.mu.Lock()
	remote.tok = &oauth2.Token{AccessToken: "new-remote-tok"}
	remote.mu.Unlock()

	select {
	case <-readyCh:
	case <-time.After(2 * time.Second):
		t.Fatalf("timed out waiting for awaitRemoteSignIn onReady callback")
	}

	// 4. disconnectOAuth calls remote.SignOut.
	if err := connector.disconnectOAuth(context.Background(), spec); err != nil {
		t.Fatalf("disconnectOAuth failed: %v", err)
	}
	if !remote.signedOut.Load() {
		t.Fatalf("expected remote.SignOut to be called")
	}
}

// --- Test helpers ---

type roundTripFunc func(*http.Request) (*http.Response, error)

func (f roundTripFunc) RoundTrip(r *http.Request) (*http.Response, error) { return f(r) }

type errTokenSource struct{ err error }

func (e errTokenSource) Token() (*oauth2.Token, error) { return nil, e.err }

type fakePluginAuthBackend struct {
	provider *PluginAuthProviderSpec
	ts       oauth2.TokenSource
	hdrs     http.Header
	env      map[string]string
	onReject func(string)
}

func (f fakePluginAuthBackend) LookupProvider(context.Context, string, string, string) (*PluginAuthProviderSpec, error) {
	return f.provider, nil
}
func (f fakePluginAuthBackend) DefaultAccountRejectionMarker(*PluginAuthProviderSpec, string, bool, authstore.Store) (func(string), error) {
	return f.onReject, nil
}
func (f fakePluginAuthBackend) DefaultAccountTokenSource(*PluginAuthProviderSpec, string, bool, authstore.Store) (oauth2.TokenSource, error) {
	return f.ts, nil
}
func (f fakePluginAuthBackend) DefaultAccountHeader(*PluginAuthProviderSpec, authstore.Store) (http.Header, error) {
	return f.hdrs, nil
}
func (f fakePluginAuthBackend) EnvCredential(*PluginAuthProviderSpec, authstore.Store) (map[string]string, error) {
	return f.env, nil
}

type fakeRemoteOAuth struct {
	mu                 sync.Mutex
	handles            bool
	tok                *oauth2.Token
	refreshTok         *oauth2.Token
	noSignInOnce       bool
	attachedAfterStart *oauth2.Token
	signInURL          string
	signedOut          atomic.Bool
}

func (f *fakeRemoteOAuth) Handles(context.Context, *cortex_pb.McpServerSpec) bool {
	return f.handles
}

func (f *fakeRemoteOAuth) AccessToken(_ context.Context, _ *cortex_pb.McpServerSpec, forceRefresh bool) (*oauth2.Token, error) {
	f.mu.Lock()
	defer f.mu.Unlock()
	if f.noSignInOnce {
		return nil, errNoRemoteSignIn
	}
	if forceRefresh && f.refreshTok != nil {
		return f.refreshTok, nil
	}
	if f.tok == nil {
		return nil, errNoRemoteSignIn
	}
	return f.tok, nil
}

func (f *fakeRemoteOAuth) StartSignIn(_ context.Context, _ *cortex_pb.McpServerSpec, _ bool) (string, error) {
	f.mu.Lock()
	defer f.mu.Unlock()
	if f.noSignInOnce && f.attachedAfterStart != nil {
		f.noSignInOnce = false
		f.tok = f.attachedAfterStart
	}
	return f.signInURL, nil
}

func (f *fakeRemoteOAuth) SignOut(context.Context, *cortex_pb.McpServerSpec) error {
	f.signedOut.Store(true)
	return nil
}

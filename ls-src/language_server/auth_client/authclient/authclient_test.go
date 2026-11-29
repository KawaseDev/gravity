package authclient

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"net"
	"net/http"
	"net/http/httptest"
	"net/url"
	"path/filepath"
	"slices"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"golang.org/x/oauth2"
	"golang.org/x/oauth2/google"
	"google.golang.org/protobuf/types/known/timestamppb"

	"lsrestored/admin_controls/admincontrols"
	"lsrestored/cortex/utils"
	baicmgmtpb "lsrestored/gen/google/cloud/businessaicode/v1beta_management_service_go_proto"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/language_server/code_assist_client/codeassistclient"
)

// fakeCodeAssistBackend implements CodeAssistBackend strictly in-memory for offline unit tests.
type fakeCodeAssistBackend struct {
	mu                sync.Mutex
	tokenChangedCalls int
	resetCachesCalls  int
	clearCachesCalls  int
	onboardCalls      int

	userStatusResp   *lspb.GetUserStatusResponse
	userStatusErr    error
	loadResp         *v1internalpb.LoadCodeAssistResponse
	loadErr          error
	onboardResp      *v1internalpb.OnboardUserResponse
	onboardErr       error
	baicControlsResp *baicmgmtpb.AdminControls
	baicControlsErr  error
	fetchLicResp     *baicmgmtpb.FetchLicensesResponse
	fetchLicErr      error
	selfAssignResp   *baicmgmtpb.SelfAssignLicenseResponse
	selfAssignErr    error
}

func (f *fakeCodeAssistBackend) TokenChanged() {
	f.mu.Lock()
	f.tokenChangedCalls++
	f.mu.Unlock()
}

func (f *fakeCodeAssistBackend) ResetCaches(bool) {
	f.mu.Lock()
	f.resetCachesCalls++
	f.mu.Unlock()
}

func (f *fakeCodeAssistBackend) ClearCaches() {
	f.mu.Lock()
	f.clearCachesCalls++
	f.mu.Unlock()
}

func (f *fakeCodeAssistBackend) GetUserStatus(context.Context, bool) (*lspb.GetUserStatusResponse, error) {
	return f.userStatusResp, f.userStatusErr
}

func (f *fakeCodeAssistBackend) FetchLoadCodeAssistResponse(context.Context) (*v1internalpb.LoadCodeAssistResponse, error) {
	return f.loadResp, f.loadErr
}

func (f *fakeCodeAssistBackend) OnboardUser(context.Context, string, string) (*v1internalpb.OnboardUserResponse, error) {
	f.mu.Lock()
	f.onboardCalls++
	f.mu.Unlock()
	return f.onboardResp, f.onboardErr
}

func (f *fakeCodeAssistBackend) RefreshBAICAdminControls(context.Context) (*baicmgmtpb.AdminControls, error) {
	return f.baicControlsResp, f.baicControlsErr
}

func (f *fakeCodeAssistBackend) FetchLicenses(context.Context) (*baicmgmtpb.FetchLicensesResponse, error) {
	return f.fetchLicResp, f.fetchLicErr
}

func (f *fakeCodeAssistBackend) SelfAssignLicense(context.Context, string, string) (*baicmgmtpb.SelfAssignLicenseResponse, error) {
	return f.selfAssignResp, f.selfAssignErr
}

type fakeValidator struct {
	fn func(ctx context.Context, info *lspb.OAuthTokenInfo, scopes []string) (*lspb.AuthResult, error)
}

func (v *fakeValidator) Validate(ctx context.Context, info *lspb.OAuthTokenInfo, scopes []string) (*lspb.AuthResult, error) {
	return v.fn(ctx, info, scopes)
}

type fakeFS struct {
	files map[string][]byte
}

func (f *fakeFS) ReadFile(_ context.Context, path string) ([]byte, error) {
	if b, ok := f.files[path]; ok {
		return b, nil
	}
	return nil, errors.New("file not found")
}

// startFakeOAuthTokenServer starts an offline loopback OAuth2 token endpoint.
func startFakeOAuthTokenServer(t *testing.T, handler func(r *http.Request) (int, map[string]any)) *httptest.Server {
	t.Helper()
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if err := r.ParseForm(); err != nil {
			http.Error(w, err.Error(), http.StatusBadRequest)
			return
		}
		code, payload := handler(r)
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(code)
		_ = json.NewEncoder(w).Encode(payload)
	}))
	t.Cleanup(srv.Close)
	return srv
}

// newTestAuthClient constructs an offline AuthClient backed by a t.TempDir() fileTokenStorage
// and isolated fakeCodeAssistBackend so tests never touch OS keyrings, ~/.gemini, or real hosts.
func newTestAuthClient(
	t *testing.T,
	policy admincontrols.AuthPolicy,
	backend *fakeCodeAssistBackend,
	validator AuthValidator,
) (*AuthClient, *codeassistclient.AntigravityHubAuthProvider, codeassistclient.TokenStorage) {
	t.Helper()
	tokenPath := filepath.Join(t.TempDir(), "token.json")
	storage := codeassistclient.NewFileTokenStorageWithPath(tokenPath)
	provider := codeassistclient.NewAntigravityHubAuthProvider("http://127.0.0.1:1", false, "")
	if backend == nil {
		backend = &fakeCodeAssistBackend{}
	}

	c := &AuthClient{
		doneInitializing:    make(chan *lspb.AuthResult, 1),
		authProvider:        provider,
		codeAssistClient:    backend,
		tokenStorage:        storage,
		adminSettings:       policy.Settings(),
		adminPolicyErr:      policy.BlockErr(),
		validatorForTesting: validator,
		writerID:            generateState(),
	}
	provider.SetWIFProviderLock(c.adminSettings.EffectiveWIFProvider())
	provider.OnTokenRefreshed = c.onTokenRefreshed
	provider.OnLicenseInvalidated = func(_ string) {
		c.handleLicenseInvalidated(context.Background())
	}
	close(c.doneInitializing)
	return c, provider, storage
}

func withOfflineOAuthEndpoint(t *testing.T, tokenSrv *httptest.Server) {
	t.Helper()
	t.Setenv("ANTIGRAVITY_OAUTH_CLIENT_SECRET", "fake-test-consumer-secret")
	t.Setenv("ANTIGRAVITY_BUSINESS_OAUTH_CLIENT_SECRET", "fake-test-business-secret")
	prevEndpoint := oauthEndpointOverride
	prevFactory := cloudCodeHTTPClientFactory
	oauthEndpointOverride = &oauth2.Endpoint{
		AuthURL:   tokenSrv.URL + "/authorize",
		TokenURL:  tokenSrv.URL + "/token",
		AuthStyle: oauth2.AuthStyleInParams,
	}
	cloudCodeHTTPClientFactory = func(string) *http.Client { return tokenSrv.Client() }
	t.Cleanup(func() {
		oauthEndpointOverride = prevEndpoint
		cloudCodeHTTPClientFactory = prevFactory
	})
}

func withBrowserHook(t *testing.T, fn func(string) bool) {
	t.Helper()
	prev := openBrowserHook
	openBrowserHook = fn
	t.Cleanup(func() { openBrowserHook = prev })
}

// =============================================================================
// 1. Loopback Callback Server & Dual-Stack Bind Tests
// =============================================================================

func TestListenLoopbackDualStackWith(t *testing.T) {
	t.Run("dual_stack_or_ipv4_real_loopback", func(t *testing.T) {
		listeners, port, mode, err := listenLoopbackDualStackWith(net.Listen)
		if err != nil {
			t.Fatalf("listenLoopbackDualStackWith failed: %v", err)
		}
		defer closeListeners(listeners)
		if port <= 0 {
			t.Fatalf("expected positive port, got %d", port)
		}
		if mode != "dual_stack" && mode != "ipv4_only" {
			t.Fatalf("unexpected mode %q", mode)
		}
	})

	t.Run("ipv4_only_after_three_v6_failures", func(t *testing.T) {
		v4Calls := 0
		v6Calls := 0
		listeners, port, mode, err := listenLoopbackDualStackWith(func(network, address string) (net.Listener, error) {
			if network == "tcp4" {
				v4Calls++
				return net.Listen("tcp4", "127.0.0.1:0")
			}
			if network == "tcp6" {
				v6Calls++
				return nil, errors.New("ipv6 disabled")
			}
			return nil, fmt.Errorf("unexpected network %s", network)
		})
		if err != nil {
			t.Fatalf("expected ipv4_only fallback, got err: %v", err)
		}
		defer closeListeners(listeners)
		if mode != "ipv4_only" || len(listeners) != 1 || port <= 0 {
			t.Fatalf("got mode=%q listeners=%d port=%d", mode, len(listeners), port)
		}
		if v4Calls != 3 || v6Calls != 3 {
			t.Fatalf("expected 3 retry attempts, got v4=%d v6=%d", v4Calls, v6Calls)
		}
	})

	t.Run("localhost_fallback_when_tcp4_fails", func(t *testing.T) {
		listeners, port, mode, err := listenLoopbackDualStackWith(func(network, address string) (net.Listener, error) {
			if network == "tcp4" {
				return nil, errors.New("tcp4 unavailable")
			}
			return net.Listen("tcp", "127.0.0.1:0")
		})
		if err != nil {
			t.Fatalf("expected localhost_fallback, got err: %v", err)
		}
		defer closeListeners(listeners)
		if mode != "localhost_fallback" || len(listeners) != 1 || port <= 0 {
			t.Fatalf("got mode=%q listeners=%d port=%d", mode, len(listeners), port)
		}
	})
}

func TestLoopbackCallbackHandler(t *testing.T) {
	t.Run("state_mismatch_returns_400", func(t *testing.T) {
		resCh := make(chan callbackResult, 1)
		h := createAuthCallbackHandler("expected-state", resCh, func(string) (*oauth2.Token, error) {
			t.Fatal("exchange must not be called on state mismatch")
			return nil, nil
		})
		rr := httptest.NewRecorder()
		req := httptest.NewRequest(http.MethodGet, "/auth/callback?state=wrong&code=abc", nil)
		h.ServeHTTP(rr, req)

		if rr.Code != http.StatusBadRequest {
			t.Fatalf("status=%d want 400", rr.Code)
		}
		res := <-resCh
		if res.failure != callbackFailureStateMismatch || res.err == nil {
			t.Fatalf("unexpected callbackResult: %+v", res)
		}

		// Second request after failure must return 409 Conflict.
		rr2 := httptest.NewRecorder()
		req2 := httptest.NewRequest(http.MethodGet, "/auth/callback?state=expected-state&code=abc", nil)
		h.ServeHTTP(rr2, req2)
		if rr2.Code != http.StatusConflict {
			t.Fatalf("duplicate after failure status=%d want 409", rr2.Code)
		}
	})

	t.Run("oauth_error_redirect_returns_400", func(t *testing.T) {
		resCh := make(chan callbackResult, 1)
		h := createAuthCallbackHandler("st1", resCh, nil)
		rr := httptest.NewRecorder()
		req := httptest.NewRequest(http.MethodGet, "/auth/callback?state=st1&error=access_denied&error_description=user+declined", nil)
		h.ServeHTTP(rr, req)

		if rr.Code != http.StatusBadRequest {
			t.Fatalf("status=%d want 400", rr.Code)
		}
		res := <-resCh
		if res.failure != callbackFailureOAuthError || res.oauthError != "access_denied" {
			t.Fatalf("unexpected result: %+v", res)
		}
		if !strings.Contains(res.err.Error(), "Google sign-in was canceled or access was denied: user declined") {
			t.Fatalf("unexpected formatted err: %v", res.err)
		}
	})

	t.Run("missing_code_returns_400", func(t *testing.T) {
		resCh := make(chan callbackResult, 1)
		h := createAuthCallbackHandler("st1", resCh, nil)
		rr := httptest.NewRecorder()
		req := httptest.NewRequest(http.MethodGet, "/auth/callback?state=st1", nil)
		h.ServeHTTP(rr, req)

		if rr.Code != http.StatusBadRequest {
			t.Fatalf("status=%d want 400", rr.Code)
		}
		res := <-resCh
		if res.failure != callbackFailureNoCode {
			t.Fatalf("unexpected result: %+v", res)
		}
	})

	t.Run("exchange_error_returns_502_and_wraps_loopbackExchangeError", func(t *testing.T) {
		resCh := make(chan callbackResult, 1)
		rootErr := errors.New("token endpoint 500")
		h := createAuthCallbackHandler("st1", resCh, func(string) (*oauth2.Token, error) {
			return nil, rootErr
		})
		rr := httptest.NewRecorder()
		req := httptest.NewRequest(http.MethodGet, "/auth/callback?state=st1&code=bad-code", nil)
		h.ServeHTTP(rr, req)

		if rr.Code != http.StatusBadGateway {
			t.Fatalf("status=%d want 502", rr.Code)
		}
		res := <-resCh
		if res.failure != callbackFailureExchangeError {
			t.Fatalf("unexpected failure %q", res.failure)
		}
		var exchErr loopbackExchangeError
		if !errors.As(res.err, &exchErr) || !errors.Is(res.err, rootErr) {
			t.Fatalf("expected loopbackExchangeError wrapping rootErr, got %v", res.err)
		}
	})

	t.Run("success_redirect_returns_302_with_app_name", func(t *testing.T) {
		t.Setenv("ANTIGRAVITY_AUTH_SUCCESS_APP", "antigravity-test")
		resCh := make(chan callbackResult, 1)
		wantTok := &oauth2.Token{AccessToken: "at-ok", RefreshToken: "rt-ok"}
		var calls atomic.Int32
		h := createAuthCallbackHandler("st-good", resCh, func(code string) (*oauth2.Token, error) {
			calls.Add(1)
			if code != "code-123" {
				return nil, fmt.Errorf("bad code %s", code)
			}
			return wantTok, nil
		})

		rr := httptest.NewRecorder()
		req := httptest.NewRequest(http.MethodGet, "/auth/callback?state=st-good&code=code-123", nil)
		h.ServeHTTP(rr, req)

		if rr.Code != http.StatusFound {
			t.Fatalf("status=%d want 302", rr.Code)
		}
		loc := rr.Header().Get("Location")
		if loc != "https://antigravity.google/auth-success?app=antigravity-test" {
			t.Fatalf("Location=%q", loc)
		}
		res := <-resCh
		if res.err != nil || res.token == nil || res.token.AccessToken != "at-ok" {
			t.Fatalf("unexpected result: %+v", res)
		}

		// Duplicate callback after success also gets 302 without re-exchanging.
		rr2 := httptest.NewRecorder()
		h.ServeHTTP(rr2, httptest.NewRequest(http.MethodGet, "/auth/callback?state=st-good&code=code-123", nil))
		if rr2.Code != http.StatusFound || calls.Load() != 1 {
			t.Fatalf("duplicate status=%d calls=%d", rr2.Code, calls.Load())
		}
	})
}

func TestBrowserTokenAcquirerEndToEndLoopback(t *testing.T) {
	t.Setenv("ANTIGRAVITY_VSCODE_HOST", "")
	t.Setenv("ANTIGRAVITY_ECLIPSE_HOST", "")

	tokenSrv := startFakeOAuthTokenServer(t, func(r *http.Request) (int, map[string]any) {
		if r.FormValue("code") != "loopback-code-42" || r.FormValue("code_verifier") == "" {
			return http.StatusBadRequest, map[string]any{"error": "invalid_grant"}
		}
		return http.StatusOK, map[string]any{
			"access_token":  "fake-loopback-access",
			"refresh_token": "fake-loopback-refresh",
			"token_type":    "Bearer",
			"expires_in":    3600,
		}
	})
	withOfflineOAuthEndpoint(t, tokenSrv)

	browserURLCh := make(chan string, 1)
	withBrowserHook(t, func(rawURL string) bool {
		browserURLCh <- rawURL
		return true
	})

	acq := &BrowserTokenAcquirer{}
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	go func() {
		rawAuthURL := <-browserURLCh
		parsed, err := url.Parse(rawAuthURL)
		if err != nil {
			return
		}
		q := parsed.Query()
		redirectURI := q.Get("redirect_uri")
		state := q.Get("state")

		noRedirectClient := &http.Client{
			CheckRedirect: func(*http.Request, []*http.Request) error {
				return http.ErrUseLastResponse
			},
		}
		cbURL := fmt.Sprintf("%s?state=%s&code=loopback-code-42", redirectURI, url.QueryEscape(state))
		resp, err := noRedirectClient.Get(cbURL)
		if err == nil {
			_ = resp.Body.Close()
		}
	}()

	tok, err := acq.AcquireToken(ctx, false, nil, nil)
	if err != nil {
		t.Fatalf("BrowserTokenAcquirer.AcquireToken failed: %v", err)
	}
	if tok.AccessToken != "fake-loopback-access" || tok.RefreshToken != "fake-loopback-refresh" {
		t.Fatalf("unexpected token: %+v", tok)
	}
}

// =============================================================================
// 2. OOB Code Extraction & Mid-Login Switch Tests
// =============================================================================

func TestExtractSubmittedAuthCode(t *testing.T) {
	if res, msg := extractSubmittedAuthCode("   ", "st"); res.failure != callbackFailureNoCode || msg == "" {
		t.Fatalf("empty input: res=%+v msg=%q", res, msg)
	}
	if res, msg := extractSubmittedAuthCode("  raw-auth-code-99  ", "st"); res.code != "raw-auth-code-99" || msg != "" {
		t.Fatalf("raw code: res=%+v msg=%q", res, msg)
	}
	if res, msg := extractSubmittedAuthCode("https://antigravity.google/oauth-callback?error=access_denied&error_description=nope", "st"); res.failure != callbackFailureOAuthError || res.oauthError != "access_denied" || !strings.Contains(msg, "nope") {
		t.Fatalf("oauth error url: res=%+v msg=%q", res, msg)
	}
	if res, msg := extractSubmittedAuthCode("https://antigravity.google/oauth-callback?state=wrong&code=abc", "expected"); res.failure != callbackFailureStateMismatch || msg == "" {
		t.Fatalf("state mismatch: res=%+v msg=%q", res, msg)
	}
	if res, msg := extractSubmittedAuthCode("https://antigravity.google/oauth-callback?state=expected", "expected"); res.failure != callbackFailureNoCode || msg == "" {
		t.Fatalf("missing code: res=%+v msg=%q", res, msg)
	}
	if res, msg := extractSubmittedAuthCode("https://antigravity.google/oauth-callback?state=expected&code=xyz-789", "expected"); res.code != "xyz-789" || msg != "" {
		t.Fatalf("valid callback url: res=%+v msg=%q", res, msg)
	}
}

func TestMidLoginSwitchToAuthCode(t *testing.T) {
	t.Setenv("ANTIGRAVITY_VSCODE_HOST", "")
	t.Setenv("ANTIGRAVITY_ECLIPSE_HOST", "")
	t.Setenv("ANTIGRAVITY_REMOTE_OOB_AUTH", "")

	tokenSrv := startFakeOAuthTokenServer(t, func(r *http.Request) (int, map[string]any) {
		if r.FormValue("code") != "oob-code-777" {
			return http.StatusBadRequest, map[string]any{"error": "invalid_grant"}
		}
		return http.StatusOK, map[string]any{
			"access_token":  "oob-access-tok",
			"refresh_token": "oob-refresh-tok",
			"token_type":    "Bearer",
			"expires_in":    3600,
			"scope":         "openid email",
		}
	})
	withOfflineOAuthEndpoint(t, tokenSrv)

	browserOpened := make(chan string, 4)
	withBrowserHook(t, func(u string) bool {
		browserOpened <- u
		return true
	})

	validator := &fakeValidator{
		fn: func(_ context.Context, info *lspb.OAuthTokenInfo, scopes []string) (*lspb.AuthResult, error) {
			return &lspb.AuthResult{HasValidAuth: true, GrantedScopes: scopes}, nil
		},
	}
	client, _, storage := newTestAuthClient(t, admincontrols.UnmanagedAuthPolicy, nil, validator)

	loginDone := make(chan *lspb.AuthResult, 1)
	go func() {
		loginDone <- client.Login(context.Background(), false, nil, false, nil)
	}()

	// Wait for loopback browser URL to open.
	select {
	case <-browserOpened:
	case <-time.After(5 * time.Second):
		t.Fatal("timed out waiting for loopback login to start")
	}

	sess := client.GetLoginSession(context.Background())
	if !sess.GetActive() || sess.GetMode() != lspb.LoginSessionMode_LOGIN_SESSION_MODE_LOOPBACK {
		t.Fatalf("expected active loopback session, got %+v", sess)
	}

	// Switch mid-login to OOB auth code mode.
	swResp := client.SwitchLoginToAuthCode(context.Background(), false)
	if !swResp.GetActive() || swResp.GetMode() != lspb.LoginSessionMode_LOGIN_SESSION_MODE_AUTH_CODE || !strings.Contains(swResp.GetAuthUrl(), url.QueryEscape(oobRedirectURL)) {
		t.Fatalf("unexpected SwitchLoginToAuthCode response: %+v", swResp)
	}

	parsedOOB, err := url.Parse(swResp.GetAuthUrl())
	if err != nil {
		t.Fatalf("parse OOB url: %v", err)
	}
	oobState := parsedOOB.Query().Get("state")

	// Submit bad state first -> rejected with retry error, login stays active.
	badSub := client.SubmitLoginAuthCode(context.Background(), "https://antigravity.google/oauth-callback?state=bad&code=oob-code-777")
	if badSub.GetAccepted() || badSub.GetRetryError() == "" {
		t.Fatalf("expected bad state rejection, got %+v", badSub)
	}

	// Submit matching state + code -> accepted and Login completes.
	goodSub := client.SubmitLoginAuthCode(context.Background(), fmt.Sprintf("https://antigravity.google/oauth-callback?state=%s&code=oob-code-777", url.QueryEscape(oobState)))
	if !goodSub.GetAccepted() || goodSub.GetRetryError() != "" {
		t.Fatalf("expected good submission accepted, got %+v", goodSub)
	}

	res := <-loginDone
	if !res.GetHasValidAuth() {
		t.Fatalf("expected valid login result, got %+v", res)
	}
	stored, err := storage.LoadStoredToken()
	if err != nil || stored == nil || stored.Token == nil || stored.Token.AccessToken != "oob-access-tok" {
		t.Fatalf("expected persisted OOB token, got stored=%+v err=%v", stored, err)
	}
}

// =============================================================================
// 3. Cancel & Supersede Mid-Login Tests
// =============================================================================

func TestCancelAndSupersedeMidLogin(t *testing.T) {
	t.Setenv("ANTIGRAVITY_VSCODE_HOST", "")
	t.Setenv("ANTIGRAVITY_ECLIPSE_HOST", "")

	tokenSrv := startFakeOAuthTokenServer(t, func(r *http.Request) (int, map[string]any) {
		return http.StatusOK, map[string]any{
			"access_token":  "tok-2",
			"refresh_token": "ref-2",
			"expires_in":    3600,
		}
	})
	withOfflineOAuthEndpoint(t, tokenSrv)

	opened := make(chan string, 4)
	withBrowserHook(t, func(u string) bool {
		opened <- u
		return true
	})

	validator := &fakeValidator{
		fn: func(context.Context, *lspb.OAuthTokenInfo, []string) (*lspb.AuthResult, error) {
			return &lspb.AuthResult{HasValidAuth: true}, nil
		},
	}
	client, _, _ := newTestAuthClient(t, admincontrols.UnmanagedAuthPolicy, nil, validator)

	// Part A: CancelLogin mid-login.
	res1Ch := make(chan *lspb.AuthResult, 1)
	go func() {
		res1Ch <- client.Login(context.Background(), false, nil, true, nil)
	}()
	<-opened
	client.CancelLogin(context.Background())
	res1 := <-res1Ch
	if res1.GetHasValidAuth() || !strings.Contains(res1.GetUiMessage(), "login canceled") {
		t.Fatalf("expected canceled login error, got %+v", res1)
	}

	// Part B: Second Login supersedes first Login.
	firstDone := make(chan *lspb.AuthResult, 1)
	go func() {
		firstDone <- client.Login(context.Background(), false, nil, true, nil)
	}()
	<-opened

	secondDone := make(chan *lspb.AuthResult, 1)
	go func() {
		secondDone <- client.Login(context.Background(), false, nil, true, nil)
	}()

	firstRes := <-firstDone
	if firstRes.GetHasValidAuth() || !strings.Contains(firstRes.GetUiMessage(), "login superseded") {
		t.Fatalf("expected superseded login error, got %+v", firstRes)
	}

	<-opened
	// Desktop login must default to automatic loopback mode even when enableBusinessLogin=true.
	if sess := client.GetLoginSession(context.Background()); sess.GetMode() != lspb.LoginSessionMode_LOGIN_SESSION_MODE_LOOPBACK {
		t.Fatalf("expected desktop login to start in LOOPBACK mode, got %v (url=%q)", sess.GetMode(), sess.GetAuthUrl())
	}
	if sw := client.SwitchLoginToAuthCode(context.Background(), false); !sw.GetActive() {
		t.Fatalf("expected SwitchLoginToAuthCode active, got %+v", sw)
	}
	sub := client.SubmitLoginAuthCode(context.Background(), "second-login-code")
	if !sub.GetAccepted() {
		t.Fatalf("expected second login code accepted, got %+v", sub)
	}
	secondRes := <-secondDone
	if !secondRes.GetHasValidAuth() {
		t.Fatalf("expected second login valid, got %+v", secondRes)
	}
}

// =============================================================================
// 4. Candidate Token Stage / Remediation / Commit / Discard Tests
// =============================================================================

func TestCandidateTokenStageCommitAndDiscard(t *testing.T) {
	t.Setenv("ANTIGRAVITY_VSCODE_HOST", "")
	t.Setenv("ANTIGRAVITY_ECLIPSE_HOST", "")

	tokenSrv := startFakeOAuthTokenServer(t, func(r *http.Request) (int, map[string]any) {
		return http.StatusOK, map[string]any{
			"access_token":  "candidate-access",
			"refresh_token": "candidate-refresh",
			"expires_in":    3600,
		}
	})
	withOfflineOAuthEndpoint(t, tokenSrv)
	opened := make(chan string, 4)
	withBrowserHook(t, func(u string) bool { opened <- u; return true })

	// Pre-populate storage with an older consumer token so we can verify rollback/restore.
	validator := &fakeValidator{
		fn: func(_ context.Context, _ *lspb.OAuthTokenInfo, _ []string) (*lspb.AuthResult, error) {
			return &lspb.AuthResult{
				HasValidAuth: false,
				IsGcpTos:     true,
				FailureDetails: &lspb.AuthResult_LicenseRequired{
					LicenseRequired: &lspb.LicenseRequiredInfo{},
				},
			}, nil
		},
	}
	client, provider, storage := newTestAuthClient(t, admincontrols.UnmanagedAuthPolicy, nil, validator)

	oldTok := &oauth2.Token{AccessToken: "old-access", RefreshToken: "old-refresh", Expiry: time.Now().Add(time.Hour)}
	if err := storage.SaveToken(oldTok, "consumer"); err != nil {
		t.Fatalf("seed storage: %v", err)
	}
	client.tryRestoreStoredToken(context.Background())

	// Login (enterprise) -> validator returns LicenseRequired -> candidate retained in memory, NOT persisted yet.
	done := make(chan *lspb.AuthResult, 1)
	go func() {
		done <- client.Login(context.Background(), true, nil, true, nil)
	}()
	<-opened
	if sw := client.SwitchLoginToAuthCode(context.Background(), false); !sw.GetActive() {
		t.Fatalf("switch to auth code failed: %+v", sw)
	}
	if resp := client.SubmitLoginAuthCode(context.Background(), "cand-code"); !resp.GetAccepted() {
		t.Fatalf("submit failed: %+v", resp)
	}
	res := <-done
	if res.GetHasValidAuth() || res.GetLicenseRequired() == nil {
		t.Fatalf("expected LicenseRequired, got %+v", res)
	}
	if client.getUncommittedCandidateTokenKey() != "r:candidate-refresh" {
		t.Fatalf("expected uncommitted candidate key, got %q", client.getUncommittedCandidateTokenKey())
	}
	storedBeforeCommit, _ := storage.LoadStoredToken()
	if storedBeforeCommit.Token.RefreshToken != "old-refresh" {
		t.Fatalf("storage must still hold old token before commit, got %+v", storedBeforeCommit.Token)
	}

	// Logout while uncommitted candidate is present discards candidate & restores old token (does NOT wipe storage!).
	if err := client.Logout(context.Background()); err != nil {
		t.Fatalf("Logout during uncommitted candidate: %v", err)
	}
	if client.getUncommittedCandidateTokenKey() != "" {
		t.Fatalf("candidate key should be cleared after discard")
	}
	if provider.OAuthTokenInfo().GetRefreshToken() != "old-refresh" {
		t.Fatalf("expected old token restored in memory, got %+v", provider.OAuthTokenInfo())
	}

	// Repeat login and now COMMIT via SelectLicense.
	done2 := make(chan *lspb.AuthResult, 1)
	go func() {
		done2 <- client.Login(context.Background(), true, nil, true, nil)
	}()
	<-opened
	if sw := client.SwitchLoginToAuthCode(context.Background(), false); !sw.GetActive() {
		t.Fatalf("second switch to auth code failed: %+v", sw)
	}
	_ = client.SubmitLoginAuthCode(context.Background(), "cand-code-2")
	<-done2

	selRes, err := client.SelectLicense(context.Background(), "enterprise-pro", "Enterprise Pro", "proj-ent-1", "us")
	if err != nil || !selRes.GetHasValidAuth() || selRes.GetProjectId() != "proj-ent-1" {
		t.Fatalf("SelectLicense failed: res=%+v err=%v", selRes, err)
	}
	if client.getUncommittedCandidateTokenKey() != "" {
		t.Fatalf("candidate key should be cleared after SelectLicense commit")
	}
	storedAfterCommit, _ := storage.LoadStoredToken()
	if storedAfterCommit.Token.RefreshToken != "candidate-refresh" || storedAfterCommit.ProjectID != "proj-ent-1" || storedAfterCommit.UserTier != "enterprise-pro" {
		t.Fatalf("unexpected persisted token after commit: %+v", storedAfterCommit)
	}
}

// =============================================================================
// 5. Logout & KeptOnSignOut Preservation Test
// =============================================================================

func TestLogoutPreservesKeptSignOutState(t *testing.T) {
	client, provider, storage := newTestAuthClient(t, admincontrols.UnmanagedAuthPolicy, nil, nil)

	const wif = "locations/global/workforcePools/pool-1/providers/okta"
	tok := &oauth2.Token{AccessToken: "wif-at", RefreshToken: "wif-rt", Expiry: time.Now().Add(time.Hour)}
	if err := storage.SaveToken(
		tok,
		"gcp",
		codeassistclient.WithWIFProvider(wif),
		codeassistclient.WithEnterpriseMetadata(codeassistclient.EnterpriseMetadata{
			ProjectID: "corp-proj",
			Region:    "us",
			UserTier:  "enterprise",
		}),
	); err != nil {
		t.Fatalf("SaveToken: %v", err)
	}
	client.tryRestoreStoredToken(context.Background())

	if err := client.Logout(context.Background()); err != nil {
		t.Fatalf("Logout: %v", err)
	}
	if provider.OAuthTokenInfo() != nil {
		t.Fatal("expected in-memory token cleared after Logout")
	}

	// Verify StoredToken.KeptOnSignOut preserved SavedWIFProvider while clearing token & metadata.
	after, err := storage.LoadStoredToken()
	if err != nil || after == nil {
		t.Fatalf("expected KeptOnSignOut entry to remain, got after=%+v err=%v", after, err)
	}
	if after.Token != nil || after.ProjectID != "" || after.UserTier != "" || after.WIFProvider != "" {
		t.Fatalf("expected credentials and metadata wiped on sign-out, got %+v", after)
	}
	if after.SavedWIFProvider != wif {
		t.Fatalf("SavedWIFProvider=%q want %q", after.SavedWIFProvider, wif)
	}

	hasTok, isGCP, proj, loc, savedWIF := client.HasAuthToken(context.Background())
	if hasTok || isGCP || proj != "" || loc != "" || savedWIF != wif {
		t.Fatalf("HasAuthToken=(%v,%v,%q,%q,%q) want (false,false,'','',%q)", hasTok, isGCP, proj, loc, savedWIF, wif)
	}
}

// =============================================================================
// 6. Cross-Process Storage Sync & WriterID Coordination Tests
// =============================================================================

func TestStorageSyncAndWriterID(t *testing.T) {
	backend := &fakeCodeAssistBackend{}
	client, provider, storage := newTestAuthClient(t, admincontrols.UnmanagedAuthPolicy, backend, nil)

	// Persist initial token owned by ANOTHER process writerID.
	tok1 := &oauth2.Token{AccessToken: "at-1", RefreshToken: "rt-1", Expiry: time.Now().Add(time.Hour)}
	if err := storage.SaveToken(tok1, "consumer", codeassistclient.WithWriterID("other-process-writer")); err != nil {
		t.Fatalf("SaveToken: %v", err)
	}
	client.tryRestoreStoredToken(context.Background())

	// Refresh in this process: because WriterID belongs to another process, storage must NOT be overwritten,
	// while in-memory tokenInfo updates to at-1-refreshed.
	client.onTokenRefreshed(&oauth2.Token{
		AccessToken:  "at-1-refreshed",
		RefreshToken: "rt-1",
		Expiry:       time.Now().Add(2 * time.Hour),
	})
	if provider.OAuthTokenInfo().GetAccessToken() != "at-1-refreshed" {
		t.Fatalf("expected in-memory access token updated, got %q", provider.OAuthTokenInfo().GetAccessToken())
	}
	stored, _ := storage.LoadStoredToken()
	if stored.Token.AccessToken != "at-1" || stored.WriterID != "other-process-writer" {
		t.Fatalf("expected storage untouched due to foreign writerID, got %+v", stored)
	}

	// Now take ownership with our own WriterID and verify onTokenRefreshed writes through.
	if err := storage.SaveToken(tok1, "consumer", codeassistclient.WithWriterID(client.getWriterID())); err != nil {
		t.Fatalf("SaveToken self writer: %v", err)
	}
	client.setLastSyncedTokenKey("r:rt-1")
	client.onTokenRefreshed(&oauth2.Token{
		AccessToken:  "at-1-owned-refresh",
		RefreshToken: "rt-1",
		Expiry:       time.Now().Add(3 * time.Hour),
	})
	stored, _ = storage.LoadStoredToken()
	if stored.Token.AccessToken != "at-1-owned-refresh" {
		t.Fatalf("expected owned refresh written to storage, got %+v", stored.Token)
	}

	// Sibling process switches account in storage -> syncWithStoredToken hydrates new token & resets caches.
	tok2 := &oauth2.Token{AccessToken: "at-2", RefreshToken: "rt-2", Expiry: time.Now().Add(time.Hour)}
	if err := storage.SaveToken(tok2, "gcp", codeassistclient.WithEnterpriseMetadata(codeassistclient.EnterpriseMetadata{
		ProjectID: "proj-sync",
		Region:    "eu",
		UserTier:  "enterprise",
	})); err != nil {
		t.Fatalf("sibling SaveToken: %v", err)
	}
	client.syncWithStoredToken(context.Background())
	if provider.OAuthTokenInfo().GetRefreshToken() != "rt-2" || !provider.OAuthTokenInfo().GetIsGcpTos() {
		t.Fatalf("expected external token hydrated, got %+v", provider.OAuthTokenInfo())
	}
	if p, _ := provider.GetCAICProject(context.Background()); p != "proj-sync" {
		t.Fatalf("project=%q want proj-sync", p)
	}

	// Sibling process removes token -> syncWithStoredToken evicts in-memory auth.
	if err := storage.RemoveToken(); err != nil {
		t.Fatalf("RemoveToken: %v", err)
	}
	client.syncWithStoredToken(context.Background())
	if provider.OAuthTokenInfo() != nil {
		t.Fatalf("expected in-memory auth evicted on external removal")
	}
}

// =============================================================================
// 7. Admin Policy Blocking & MDM Resolution Tests
// =============================================================================

func TestAdminPolicyBlockingAndMDM(t *testing.T) {
	t.Run("unwired_and_invalid_policy_fail_closed", func(t *testing.T) {
		for _, tc := range []struct {
			name   string
			policy admincontrols.AuthPolicy
		}{
			{"unwired_zero_value", admincontrols.AuthPolicy{}},
			{"invalid_mdm", admincontrols.AuthPolicyFromLoad(nil, fmt.Errorf("%w: bad json", admincontrols.ErrInvalidMDMSettings))},
		} {
			t.Run(tc.name, func(t *testing.T) {
				client, _, _ := newTestAuthClient(t, tc.policy, nil, nil)
				if res := client.Login(context.Background(), false, nil, false, nil); res.GetHasValidAuth() || !strings.Contains(res.GetUiMessage(), "Sign-in is blocked") {
					t.Fatalf("Login not blocked: %+v", res)
				}
				if res := client.GetAuthStatus(context.Background()); res.GetHasValidAuth() || !strings.Contains(res.GetUiMessage(), "Sign-in is blocked") {
					t.Fatalf("GetAuthStatus not blocked: %+v", res)
				}
				if res := client.ValidateProject(context.Background(), "p", "global"); res.GetHasValidAuth() || !strings.Contains(res.GetUiMessage(), "Sign-in is blocked") {
					t.Fatalf("ValidateProject not blocked: %+v", res)
				}
				if res, err := client.SelectLicense(context.Background(), "t", "T", "p", "global"); err != nil || res.GetHasValidAuth() || !strings.Contains(res.GetUiMessage(), "Sign-in is blocked") {
					t.Fatalf("SelectLicense not blocked: res=%+v err=%v", res, err)
				}
				if has, _, _, _, _ := client.HasAuthToken(context.Background()); has {
					t.Fatal("HasAuthToken must be false when blocked")
				}
			})
		}
	})

	t.Run("consumer_disabled_and_wif_lock", func(t *testing.T) {
		disableConsumer := true
		settings := &admincontrols.AdminSettings{
			AuthControls: &admincontrols.AuthControlsConfig{
				DisableConsumerLogin: &disableConsumer,
				WIFProvider:          "//iam.googleapis.com/locations/global/workforcePools/p1/providers/idp1",
				GCPProjectID:         "locked-proj",
				GCPLocation:          "us",
				LicenseType:          admincontrols.LicenseTypeEnterprise,
			},
		}
		policy := admincontrols.AuthPolicyFromLoad(settings, nil)
		backend := &fakeCodeAssistBackend{
			fetchLicResp: &baicmgmtpb.FetchLicensesResponse{
				Licenses: []*baicmgmtpb.License{
					{
						UserTier:        "enterprise-seat",
						TierDisplayName: "Enterprise Seat",
						ProjectId:       "locked-proj",
						Location:        "us",
					},
				},
			},
		}
		client, _, storage := newTestAuthClient(t, policy, backend, nil)

		// Consumer login blocked.
		res := client.Login(context.Background(), false, nil, false, nil)
		if res.GetHasValidAuth() || !strings.Contains(res.GetUiMessage(), "consumer account sign-in is disabled") {
			t.Fatalf("expected consumer login blocked, got %+v", res)
		}

		// Wrong WIF provider blocked.
		resWIF := client.Login(context.Background(), true, nil, false, &lspb.WifLoginInfo{
			ProviderName: "locations/global/workforcePools/other/providers/idp",
		})
		if resWIF.GetHasValidAuth() || !strings.Contains(resWIF.GetUiMessage(), "not permitted by administrator policy") {
			t.Fatalf("expected mismatched WIF blocked, got %+v", resWIF)
		}

		// Consumer stored token ignored during hydrateStoredToken.
		_ = storage.SaveToken(&oauth2.Token{AccessToken: "c-at", RefreshToken: "c-rt"}, "consumer")
		client.tryRestoreStoredToken(context.Background())
		if client.authProvider.OAuthTokenInfo() != nil {
			t.Fatal("consumer stored token must be ignored under MDM disableConsumerLogin")
		}

		// MDM locked seat resolves single matching license.
		choice, ok := client.resolveMDMLicenseAndProject(context.Background())
		if !ok || choice.userTier != "enterprise-seat" || choice.projectID != "locked-proj" || choice.location != "us" {
			t.Fatalf("unexpected MDM choice: %+v ok=%v", choice, ok)
		}
	})
}

// =============================================================================
// 8. Validators, Error Parsing, TokenInfo Redaction, ADC & Gateway Tests
// =============================================================================

func TestBuildErrorRespAndValidators(t *testing.T) {
	t.Run("verification_required_and_tos_violation", func(t *testing.T) {
		verErr := &utils.HTTPError{
			StatusCode: 403,
			Body: `{
				"error": {
					"message": "Verification needed",
					"details": [{
						"@type": "type.googleapis.com/google.rpc.ErrorInfo",
						"reason": "VALIDATION_REQUIRED",
						"metadata": {"validation_url": "https://example.invalid/verify"}
					}]
				}
			}`,
		}
		res := buildErrorResp(verErr)
		if res.GetVerificationRequired().GetVerificationUrl() != "https://example.invalid/verify" || res.GetUiMessage() != "Verification needed" {
			t.Fatalf("unexpected verification result: %+v", res)
		}

		tosErr := &utils.HTTPError{
			StatusCode: 403,
			Body: `{
				"error": {
					"message": "Account suspended",
					"details": [{
						"@type": "type.googleapis.com/google.rpc.ErrorInfo",
						"metadata": {
							"uiMessage": "true",
							"appeal_url": "https://example.invalid/appeal"
						}
					}]
				}
			}`,
		}
		resTos := buildErrorResp(tosErr)
		if resTos.GetTosViolation().GetAppealUrl() != "https://example.invalid/appeal" || resTos.GetTosViolation().GetAppealLinkText() != "Submit Appeal" {
			t.Fatalf("unexpected ToS result: %+v", resTos)
		}
	})

	t.Run("vscode_tls_hint_appended", func(t *testing.T) {
		t.Setenv("ANTIGRAVITY_VSCODE_HOST", "1")
		res := buildErrorResp(errors.New("x509: certificate signed by unknown authority"))
		if !strings.Contains(res.GetUiMessage(), `antigravity.caCertificates`) {
			t.Fatalf("expected VS Code CA hint, got %q", res.GetUiMessage())
		}
	})

	t.Run("validate_and_onboard_account", func(t *testing.T) {
		backend := &fakeCodeAssistBackend{
			loadResp: &v1internalpb.LoadCodeAssistResponse{
				AllowedTiers: []*v1internalpb.UserTier{{Id: "free-tier"}},
			},
			onboardResp:    &v1internalpb.OnboardUserResponse{},
			userStatusResp: &lspb.GetUserStatusResponse{},
		}
		provider := codeassistclient.NewAntigravityHubAuthProvider("http://127.0.0.1:1", false, "")
		beforeCalled := false
		res, err := ValidateAndOnboardAccount(context.Background(), backend, provider, false, func() { beforeCalled = true })
		if err != nil || !res.GetHasValidAuth() || !beforeCalled || backend.onboardCalls != 1 {
			t.Fatalf("unexpected onboard result: res=%+v err=%v before=%v calls=%d", res, err, beforeCalled, backend.onboardCalls)
		}
	})

	t.Run("enterprise_validator_invalidates_rejected_license", func(t *testing.T) {
		backend := &fakeCodeAssistBackend{
			baicControlsErr: &utils.HTTPError{
				StatusCode: http.StatusForbidden,
				Body:       "GEMINI_ENTERPRISE_LICENSE_NOT_VALID",
			},
		}
		provider := codeassistclient.NewAntigravityHubAuthProvider("http://127.0.0.1:1", false, "")
		provider.SetProjectID("p1")
		provider.SetLocation("us")
		provider.SetUserTier("ent-tier", "Enterprise")
		v := &EnterpriseAuthValidator{
			authProvider:     provider,
			codeAssistClient: backend,
		}
		tok := &lspb.OAuthTokenInfo{AccessToken: "at", IsGcpTos: true}
		res, err := v.Validate(context.Background(), tok, nil)
		if err != nil || res.GetHasValidAuth() || res.GetLicenseRequired() == nil {
			t.Fatalf("expected LicenseRequired on rejected enterprise license, got res=%+v err=%v", res, err)
		}
		if tier, _ := provider.GetUserTier(); tier != "" {
			t.Fatalf("expected userTier invalidated, got %q", tier)
		}
	})
}

func TestGetGrantedScopesAndSanitize(t *testing.T) {
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Query().Get("access_token") != "secret+tok/123" {
			http.Error(w, "bad token", http.StatusBadRequest)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		_, _ = w.Write([]byte(`{"scope":"https://www.googleapis.com/auth/cloud-platform https://www.googleapis.com/auth/aicode"}`))
	}))
	defer srv.Close()

	prevURL := tokenInfoEndpoint
	prevFactory := cloudCodeHTTPClientFactory
	tokenInfoEndpoint = srv.URL
	cloudCodeHTTPClientFactory = func(string) *http.Client { return srv.Client() }
	defer func() {
		tokenInfoEndpoint = prevURL
		cloudCodeHTTPClientFactory = prevFactory
	}()

	client, provider, _ := newTestAuthClient(t, admincontrols.UnmanagedAuthPolicy, nil, nil)
	provider.SetTokenInfo(&lspb.OAuthTokenInfo{
		AccessToken: "secret+tok/123",
		Expiry:      timestamppb.New(time.Now().Add(time.Hour)),
	})

	scopes, err := client.GetGrantedScopes(context.Background(), false)
	if err != nil {
		t.Fatalf("GetGrantedScopes: %v", err)
	}
	want := []string{"https://www.googleapis.com/auth/cloud-platform", "https://www.googleapis.com/auth/aicode"}
	if !slices.Equal(scopes, want) {
		t.Fatalf("scopes=%v want %v", scopes, want)
	}

	// Verify sanitizeTokenInfoError redacts both raw and query-escaped access tokens.
	leaked := &url.Error{
		Op:  "Get",
		URL: "https://example.invalid/tokeninfo?access_token=" + url.QueryEscape("secret+tok/123"),
		Err: errors.New("dial error with secret+tok/123"),
	}
	sanitized := sanitizeTokenInfoError(leaked, "secret+tok/123")
	if strings.Contains(sanitized.Error(), "secret+tok/123") || strings.Contains(sanitized.Error(), url.QueryEscape("secret+tok/123")) {
		t.Fatalf("token leaked in sanitized error: %v", sanitized)
	}
	if !strings.Contains(sanitized.Error(), "[REDACTED]") {
		t.Fatalf("expected [REDACTED] placeholder, got %v", sanitized)
	}
}

func TestRestoreAdcTokenOfflineAndGateway(t *testing.T) {
	t.Run("adc_restore_enforces_wif_lock", func(t *testing.T) {
		t.Setenv("AGY_ADC_AUTH", "true")
		t.Setenv("GOOGLE_APPLICATION_CREDENTIALS", "/fake/adc.json")

		prevFind := findDefaultCredentials
		findDefaultCredentials = func(context.Context, google.CredentialsParams) (*google.Credentials, error) {
			return &google.Credentials{
				ProjectID:   "adc-proj",
				TokenSource: oauth2.StaticTokenSource(&oauth2.Token{AccessToken: "adc-tok"}),
				JSON:        []byte(`{"type":"authorized_user","quota_project_id":"adc-proj"}`),
			}, nil
		}
		defer func() { findDefaultCredentials = prevFind }()

		// With WIF lock active, authorized_user ADC must be ignored.
		lockedPolicy := admincontrols.AuthPolicyFromLoad(&admincontrols.AdminSettings{
			AuthControls: &admincontrols.AuthControlsConfig{
				WIFProvider: "locations/global/workforcePools/p/providers/idp",
			},
		}, nil)
		cLocked, _, _ := newTestAuthClient(t, lockedPolicy, nil, nil)
		if cLocked.tryRestoreAdcToken(context.Background()) {
			t.Fatal("authorized_user ADC must be rejected when WIF lock is active")
		}

		// With open policy, ADC restores project + location from FileSystem.
		cOpen, provider, _ := newTestAuthClient(t, admincontrols.UnmanagedAuthPolicy, nil, nil)
		cOpen.fileSystem = &fakeFS{
			files: map[string][]byte{
				"/fake/adc.json": []byte(`{"quota_project_id":"adc-proj","location":"us-central1"}`),
			},
		}
		if !cOpen.tryRestoreAdcToken(context.Background()) {
			t.Fatal("expected ADC restore to succeed under open policy")
		}
		if provider.GetAuthMethod() != "adc" {
			t.Fatalf("authMethod=%q want adc", provider.GetAuthMethod())
		}
		if loc, _ := provider.GetGCPLocation(context.Background()); loc != "us-central1" {
			t.Fatalf("location=%q want us-central1", loc)
		}
	})

	t.Run("gateway_auth_client", func(t *testing.T) {
		var gw GatewayAuthClient
		if res := gw.GetAuthStatus(context.Background()); !res.GetHasValidAuth() || res.GetAuthMode() != lspb.AuthResult_AUTH_MODE_ENTERPRISE_GATEWAY {
			t.Fatalf("unexpected GetAuthStatus: %+v", res)
		}
		if err := gw.Logout(context.Background()); err == nil || err.Error() != "logout is disabled in enterprise gateway mode" {
			t.Fatalf("unexpected Logout err: %v", err)
		}
		if has, gcp, _, _, _ := gw.HasAuthToken(context.Background()); !has || !gcp {
			t.Fatalf("unexpected HasAuthToken: %v %v", has, gcp)
		}
		if scopes, err := gw.GetGrantedScopes(context.Background(), false); err != nil || len(scopes) != 0 {
			t.Fatalf("unexpected GetGrantedScopes: %v %v", scopes, err)
		}
	})

	t.Run("terminal_acquirer_reads_code_from_reader", func(t *testing.T) {
		tokenSrv := startFakeOAuthTokenServer(t, func(r *http.Request) (int, map[string]any) {
			return http.StatusOK, map[string]any{
				"access_token":  "term-at",
				"refresh_token": "term-rt",
				"expires_in":    3600,
			}
		})
		withOfflineOAuthEndpoint(t, tokenSrv)
		var out bytes.Buffer
		acq := &TerminalTokenAcquirer{
			out: &out,
			in:  strings.NewReader("term-code-1\n"),
		}
		tok, err := acq.AcquireToken(context.Background(), false, nil, nil)
		if err != nil || tok.AccessToken != "term-at" {
			t.Fatalf("TerminalTokenAcquirer failed: tok=%+v err=%v", tok, err)
		}
		if !strings.Contains(out.String(), "Please visit the following URL") {
			t.Fatalf("unexpected prompt output: %q", out.String())
		}
	})
}

func TestOAuthClientSecretDefaultsAndOverrides(t *testing.T) {
	origConsumer := codeassistclient.OverrideOAuthClientSecret
	origBusiness := codeassistclient.OverrideBusinessOAuthClientSecret
	t.Cleanup(func() {
		codeassistclient.OverrideOAuthClientSecret = origConsumer
		codeassistclient.OverrideBusinessOAuthClientSecret = origBusiness
	})

	codeassistclient.OverrideOAuthClientSecret = ""
	codeassistclient.OverrideBusinessOAuthClientSecret = ""
	t.Setenv("ANTIGRAVITY_OAUTH_CLIENT_SECRET", "")
	t.Setenv("ANTIGRAVITY_BUSINESS_OAUTH_CLIENT_SECRET", "")

	cCfg := getOAuthConfig(false, nil, nil)
	if len(cCfg.ClientSecret) != 35 || !strings.HasPrefix(cCfg.ClientSecret, "GOCSPX-") {
		t.Fatalf("default consumer ClientSecret unexpected len=%d", len(cCfg.ClientSecret))
	}
	bCfg := getOAuthConfig(true, nil, nil)
	if len(bCfg.ClientSecret) != 35 || !strings.HasPrefix(bCfg.ClientSecret, "GOCSPX-") || bCfg.ClientSecret == cCfg.ClientSecret {
		t.Fatalf("default business ClientSecret unexpected len=%d", len(bCfg.ClientSecret))
	}

	t.Setenv("ANTIGRAVITY_OAUTH_CLIENT_SECRET", "env-consumer-secret")
	t.Setenv("ANTIGRAVITY_BUSINESS_OAUTH_CLIENT_SECRET", "env-business-secret")
	if got := getOAuthConfig(false, nil, nil).ClientSecret; got != "env-consumer-secret" {
		t.Fatalf("env consumer ClientSecret=%q want env-consumer-secret", got)
	}
	if got := getOAuthConfig(true, nil, nil).ClientSecret; got != "env-business-secret" {
		t.Fatalf("env business ClientSecret=%q want env-business-secret", got)
	}

	codeassistclient.OverrideOAuthClientSecret = "override-consumer-secret"
	codeassistclient.OverrideBusinessOAuthClientSecret = "override-business-secret"
	if got := getOAuthConfig(false, nil, nil).ClientSecret; got != "override-consumer-secret" {
		t.Fatalf("override consumer ClientSecret=%q want override-consumer-secret", got)
	}
	if got := getOAuthConfig(true, nil, nil).ClientSecret; got != "override-business-secret" {
		t.Fatalf("override business ClientSecret=%q want override-business-secret", got)
	}
}

func TestWindowsOpenBrowserUsesRundll32AndPreservesOAuthParams(t *testing.T) {
	cfg := getOAuthConfig(false, nil, nil)
	cfg.RedirectURL = "http://localhost:54321/auth/callback"
	authURL := buildAuthCodeURL(cfg, "state-abc-123", oauth2.GenerateVerifier(), nil)

	parsed, err := url.Parse(authURL)
	if err != nil {
		t.Fatalf("parse authURL: %v", err)
	}
	q := parsed.Query()
	for k, want := range map[string]string{
		"response_type":         "code",
		"access_type":           "offline",
		"prompt":                "consent",
		"code_challenge_method": "S256",
		"client_id":             defaultConsumerOAuthClientID,
		"redirect_uri":          "http://localhost:54321/auth/callback",
		"state":                 "state-abc-123",
	} {
		if got := q.Get(k); got != want {
			t.Errorf("OAuth param %q = %q, want %q", k, got, want)
		}
	}
	if q.Get("code_challenge") == "" || !strings.Contains(q.Get("scope"), aicodeScopeURL) {
		t.Errorf("OAuth URL missing PKCE challenge or aicode scope: %s", authURL)
	}

	cmd := buildOpenBrowserCommand("windows", authURL)
	if strings.Contains(strings.ToLower(cmd.Path), "cmd") {
		t.Fatalf("Windows browser launch must NOT use cmd.exe (breaks '&' in OAuth URLs): %v", cmd.Args)
	}
	if !strings.HasSuffix(strings.ToLower(cmd.Args[0]), "rundll32.exe") {
		t.Fatalf("expected rundll32.exe matching official osappopen/open.Start, got %v", cmd.Args)
	}
	if len(cmd.Args) != 3 || cmd.Args[1] != "url.dll,FileProtocolHandler" || cmd.Args[2] != authURL {
		t.Fatalf("unexpected rundll32 args: %v", cmd.Args)
	}
}

package sandboxproxy

import (
	"context"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"golang.org/x/oauth2"

	"lsrestored/cortex/utils/authstore"
	netboxpb "lsrestored/gen/third_party/jetski/project_pb/netbox_config_go_proto"
)

func isolateTestEnv(t *testing.T) string {
	t.Helper()
	dir := t.TempDir()
	t.Setenv("APPDATA", dir)
	t.Setenv("XDG_CONFIG_HOME", dir)
	t.Setenv("HOME", dir)
	t.Setenv("USERPROFILE", dir)
	t.Setenv("ANTIGRAVITY_CREDENTIAL_SCOPE", "")
	t.Cleanup(func() {
		SetRemoteCredentialSource(nil)
		tokenSourceCache.Range(func(k, _ any) bool {
			tokenSourceCache.Delete(k)
			return true
		})
	})
	return dir
}

func newMemStore() *memAuthStore {
	return &memAuthStore{data: make(map[string]string)}
}

func newHeaderAuthProto(host, header, prefix string) *netboxpb.NetboxAuth {
	return &netboxpb.NetboxAuth{
		Rules: []*netboxpb.NetboxRule{{Host: host}},
		Auth: &netboxpb.NetboxAuth_HeaderAuth{
			HeaderAuth: &netboxpb.HeaderAuthConfig{
				Header:      header,
				ValuePrefix: prefix,
			},
		},
	}
}

func newCustomOAuthProto(host, clientID, authURL, tokenURL string, scopes ...string) *netboxpb.NetboxAuth {
	return &netboxpb.NetboxAuth{
		Rules: []*netboxpb.NetboxRule{{Host: host}},
		Auth: &netboxpb.NetboxAuth_Oauth2{
			Oauth2: &netboxpb.OAuth2Config{
				Provider:     netboxpb.OAuth2Config_CUSTOM,
				ClientId:     clientID,
				ClientSecret: "test-secret",
				Scopes:       scopes,
				AuthUrl:      authURL,
				TokenUrl:     tokenURL,
			},
		},
	}
}

func mustMarshalToken(t *testing.T, tok *oauth2.Token) string {
	t.Helper()
	b, err := json.Marshal(tok)
	if err != nil {
		t.Fatalf("marshal token: %v", err)
	}
	return string(b)
}

func TestAccountsLifecycleAndHintMatching(t *testing.T) {
	isolateTestEnv(t)
	store := newMemStore()
	auth := newHeaderAuthProto("api.example.com", "Authorization", "Bearer ")
	base := credentialKey(auth)

	id1, err := NewAccountID(auth, store)
	if err != nil || id1 == "" {
		t.Fatalf("expected non-empty account ID, got (%q, %v)", id1, err)
	}
	if err := store.Set(base+"@"+id1, "secret-1"); err != nil {
		t.Fatal(err)
	}
	if err := store.Set(base+"@"+id1+"_IDENTITY", "alice@example.com"); err != nil {
		t.Fatal(err)
	}
	finalID1, err := commitAccount(base, id1, store)
	if err != nil || finalID1 != id1 {
		t.Fatalf("commitAccount 1: got (%q, %v)", finalID1, err)
	}

	// Set label and validate rejection cases.
	if err := setAccountLabel(base, id1, "Work", store); err != nil {
		t.Fatalf("setAccountLabel valid: %v", err)
	}
	if err := setAccountLabel(base, id1, strings.Repeat("a", 41), store); !errors.Is(err, ErrInvalidAccountLabel) {
		t.Fatalf("expected ErrInvalidAccountLabel for >40 runes, got %v", err)
	}
	if err := setAccountLabel(base, id1, "bad\nlabel", store); !errors.Is(err, ErrInvalidAccountLabel) {
		t.Fatalf("expected ErrInvalidAccountLabel for control char, got %v", err)
	}
	if err := setAccountLabel(base, "nonexistent", "Ok", store); !errors.Is(err, ErrAccountNotFound) {
		t.Fatalf("expected ErrAccountNotFound, got %v", err)
	}

	// Re-signing in a second slot with the same identity adopts slot 1, preserving its label.
	id2 := newAccountID(base, store)
	_ = store.Set(base+"@"+id2, "secret-1-refreshed")
	_ = store.Set(base+"@"+id2+"_IDENTITY", "ALICE@example.com")
	adoptedID, err := commitAccount(base, id2, store)
	if err != nil {
		t.Fatalf("commitAccount adopt: %v", err)
	}
	if adoptedID != id1 {
		t.Fatalf("expected adoption to keep %q, got %q", id1, adoptedID)
	}
	if got, _ := store.Get(base + "@" + id1); got != "secret-1-refreshed" {
		t.Fatalf("expected refreshed secret in %q, got %q", id1, got)
	}
	if got, _ := store.Get(base + "@" + id1 + "_LABEL"); got != "Work" {
		t.Fatalf("expected preserved label Work, got %q", got)
	}

	// Add a distinct second account and switch default.
	id3 := newAccountID(base, store)
	_ = store.Set(base+"@"+id3, "secret-2")
	_ = store.Set(base+"@"+id3+"_IDENTITY", "bob@example.com")
	if _, err := commitAccount(base, id3, store); err != nil {
		t.Fatalf("commitAccount bob: %v", err)
	}
	if err := setDefaultAccount(base, id3, store); err != nil {
		t.Fatalf("setDefaultAccount: %v", err)
	}

	accts, err := ListAccounts(auth, store)
	if err != nil || len(accts) != 2 {
		t.Fatalf("ListAccounts: got %d accounts, err=%v", len(accts), err)
	}
	if !accts[1].Default || accts[0].Default {
		t.Fatalf("expected account 2 to be default: %+v", accts)
	}
	if accts[0].Alias != "ALICE@example.com" || accts[0].Label != "Work" {
		t.Fatalf("expected Alias='ALICE@example.com' Label='Work', got (%q, %q)", accts[0].Alias, accts[0].Label)
	}

	// accountMatches checks Alias, Identity, ID (and NOT Label).
	if !accountMatches(accts[0], "alice@example.com") || !accountMatches(accts[0], "ALICE@EXAMPLE.COM") || !accountMatches(accts[0], id1) {
		t.Fatalf("accountMatches failed for expected matches: %+v", accts[0])
	}
	if accountMatches(accts[0], "Work") || accountMatches(accts[0], "unknown-hint") {
		t.Fatal("accountMatches unexpectedly matched label or unknown hint")
	}

	// resolveAccountsWithHostFilter with matching and non-matching hints.
	rulesMatch := []AuthRule{{Name: "example", StorageKey: base, Host: "api.example.com", Config: convertAuthConfig(auth)}}
	if err := resolveAccountsWithHostFilter(rulesMatch, "bob@example.com", "", store, false); err != nil || rulesMatch[0].StorageKey != base+"@"+id3 {
		t.Fatalf("resolveAccountsWithHostFilter bob: got (%q, %v)", rulesMatch[0].StorageKey, err)
	}
	rulesNoMatch := []AuthRule{{Name: "example", StorageKey: base, Host: "api.example.com", Config: convertAuthConfig(auth)}}
	if err := resolveAccountsWithHostFilter(rulesNoMatch, "nobody", "", store, false); !errors.Is(err, ErrAccountHintNoMatch) {
		t.Fatalf("expected ErrAccountHintNoMatch, got %v", err)
	}

	// splitAccountKey
	b, id := splitAccountKey(base + "@" + id1)
	if b != base || id != id1 {
		t.Fatalf("splitAccountKey mismatch: (%q, %q)", b, id)
	}
}

func TestAuthInjectionAndMatching(t *testing.T) {
	isolateTestEnv(t)
	store := newMemStore()

	// HeaderAuthConfig
	_ = store.Set("hdr-key", "tok-123")
	req := httptest.NewRequest(http.MethodGet, "https://api.example.com/v1/items", nil)
	if err := (HeaderAuthConfig{}).Inject(req, "hdr-key", store, nil); err == nil {
		t.Fatal("expected error for empty HeaderAuthConfig.Header")
	}
	if err := (HeaderAuthConfig{Header: "X-Api-Key", ValuePrefix: "Key "}).Inject(req, "hdr-key", store, nil); err != nil {
		t.Fatalf("HeaderAuthConfig.Inject: %v", err)
	}
	if got := req.Header.Get("X-Api-Key"); got != "Key tok-123" {
		t.Fatalf("got header %q", got)
	}

	// BasicAuthConfig (user:pass and secret-only)
	_ = store.Set("basic-up", "alice:s3cr3t")
	reqBasic := httptest.NewRequest(http.MethodGet, "https://api.example.com/", nil)
	if err := (BasicAuthConfig{}).Inject(reqBasic, "basic-up", store, nil); err != nil {
		t.Fatalf("BasicAuthConfig.Inject: %v", err)
	}
	u, p, ok := reqBasic.BasicAuth()
	if !ok || u != "alice" || p != "s3cr3t" {
		t.Fatalf("BasicAuth mismatch: (%q, %q, %v)", u, p, ok)
	}

	// IsGoogle / IsGoogleAuth (custom requires BOTH auth and token URLs to be Google)
	if !(OAuth2Config{Provider: OAuth2ProviderGoogle}).IsGoogle() {
		t.Fatal("expected google provider to be Google")
	}
	if !(OAuth2Config{
		Provider: OAuth2ProviderCustom,
		AuthURL:  "https://accounts.google.com/o/oauth2/auth",
		TokenURL: "https://oauth2.googleapis.com/token",
	}).IsGoogle() {
		t.Fatal("expected custom config with both Google auth and token URLs to be Google")
	}
	if (OAuth2Config{
		Provider: OAuth2ProviderCustom,
		AuthURL:  "https://accounts.google.com/o/oauth2/auth",
		TokenURL: "https://evil.example.com/token",
	}).IsGoogle() {
		t.Fatal("expected custom config with non-Google token URL NOT to be Google")
	}
	if (OAuth2Config{Provider: OAuth2ProviderGitHub}).IsGoogle() {
		t.Fatal("github should not be Google")
	}
	if !IsGoogleAuth(&netboxpb.NetboxAuth{
		Auth: &netboxpb.NetboxAuth_Oauth2{Oauth2: &netboxpb.OAuth2Config{Provider: netboxpb.OAuth2Config_GOOGLE}},
	}) {
		t.Fatal("IsGoogleAuth should be true for GOOGLE")
	}

	// clientSuppliedCredential ignores agy-h- handles
	h := http.Header{"Authorization": {"Bearer " + newEnvHandle()}}
	if clientSuppliedCredential(h, OAuth2Config{}) {
		t.Fatal("env handle should not count as client-supplied credential")
	}
	h.Set("Authorization", "Bearer real-user-token")
	if !clientSuppliedCredential(h, OAuth2Config{}) {
		t.Fatal("expected real token to count as client-supplied credential")
	}

	// sentStoredCredential
	rule := AuthRule{StorageKey: "hdr-key", Config: HeaderAuthConfig{Header: "X-Api-Key", ValuePrefix: "Key "}}
	if !sentStoredCredential(req.Header, rule, store) {
		t.Fatal("expected sentStoredCredential to be true")
	}

	// hostMatches & compareAuthRuleSpecificity & ConfigHasAuthForHost
	if !hostMatches("API.EXAMPLE.COM:443", "api.example.com") || !hostMatches("sub.example.com", "*.example.com") || hostMatches("example.com", "*.example.com") {
		t.Fatal("hostMatches behavior mismatch")
	}
	exactRule := AuthRule{Host: "api.example.com", Path: "/v1/items"}
	wildRule := AuthRule{Host: "*.example.com", Path: "/v1"}
	if compareAuthRuleSpecificity(exactRule, wildRule) >= 0 {
		t.Fatal("expected exact rule to sort more specific than wildcard rule")
	}
	cfg := &netboxpb.NetboxConfig{
		Auth: map[string]*netboxpb.NetboxAuth{
			"svc": newHeaderAuthProto("*.example.com", "Authorization", "Bearer "),
		},
	}
	if !ConfigHasAuthForHost(cfg, "api.example.com") || ConfigHasAuthForHost(cfg, "other.org") {
		t.Fatal("ConfigHasAuthForHost mismatch")
	}

	// overlayAuthStore + PinnedScope
	ov := &overlayAuthStore{
		base:    store,
		overlay: map[string]string{"hdr-key": "override-val"},
	}
	if v, err := ov.Get("hdr-key"); err != nil || v != "override-val" {
		t.Fatalf("overlayAuthStore.Get: got (%q, %v)", v, err)
	}
	if pinned, err := ov.PinnedScope(); err != nil || pinned == nil {
		t.Fatalf("overlayAuthStore.PinnedScope: %v", err)
	}
}

func TestEnvFileAuthStoreAndHelpers(t *testing.T) {
	isolateTestEnv(t)
	tmp := t.TempDir()
	envPath := filepath.Join(tmp, ".env")

	// Test parseLine edge cases
	k, v, ok := parseLine([]byte(`  export MY_TOKEN = "hello world"  `))
	if !ok || k != "MY_TOKEN" || v != "hello world" {
		t.Fatalf("parseLine export: (%q, %q, %v)", k, v, ok)
	}
	if _, _, ok := parseLine([]byte("# comment=1")); ok {
		t.Fatal("comment should not parse")
	}

	// envFileAuthStore Get/Set/Delete
	es := &envFileAuthStore{path: envPath}
	if _, err := es.Get("MISSING"); !errors.Is(err, authstore.ErrNotFound) {
		t.Fatalf("expected ErrNotFound on missing file, got %v", err)
	}
	if err := es.Set("FOO", "bar"); err != nil {
		t.Fatalf("Set FOO: %v", err)
	}
	if err := es.Set("BAZ", "qux"); err != nil {
		t.Fatalf("Set BAZ: %v", err)
	}
	if err := es.Set("FOO", "bar2"); err != nil {
		t.Fatalf("Update FOO: %v", err)
	}
	if got, err := es.Get("FOO"); err != nil || got != "bar2" {
		t.Fatalf("Get FOO: (%q, %v)", got, err)
	}
	if got, err := es.Get("BAZ"); err != nil || got != "qux" {
		t.Fatalf("Get BAZ: (%q, %v)", got, err)
	}
	if err := es.Delete("FOO"); err != nil {
		t.Fatalf("Delete FOO: %v", err)
	}
	if _, err := es.Get("FOO"); !errors.Is(err, authstore.ErrNotFound) {
		t.Fatalf("expected ErrNotFound after delete, got %v", err)
	}

	// LoadEnvValues from subdir walking up to .env
	sub := filepath.Join(tmp, "a", "b")
	if err := os.MkdirAll(sub, 0o755); err != nil {
		t.Fatal(err)
	}
	origWD, err := os.Getwd()
	if err != nil {
		t.Fatal(err)
	}
	if err := os.Chdir(sub); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = os.Chdir(origWD) })

	vals, err := LoadEnvValues([]string{"BAZ", "NOPE"})
	if err != nil {
		t.Fatalf("LoadEnvValues: %v", err)
	}
	if vals["BAZ"] != "qux" || len(vals) != 1 {
		t.Fatalf("LoadEnvValues unexpected: %v", vals)
	}

	// buildEnvVarHandles and headersContain
	rules := []AuthRule{
		{StorageKey: "k1", Delivery: "env", Env: map[string]string{"GH_TOKEN": "{key}"}},
		{StorageKey: "k2", Delivery: "header", Env: map[string]string{"IGNORED": "{key}"}},
	}
	handles := buildEnvVarHandles(rules)
	hval, ok := handles["k1\x00GH_TOKEN"]
	if !ok || !strings.HasPrefix(hval, envHandlePrefix) || len(handles) != 1 {
		t.Fatalf("buildEnvVarHandles unexpected: %v", handles)
	}
	hdr := http.Header{"X-Other": {hval}}
	if headersContain(hdr, hval, true) {
		t.Fatal("authOnly=true should ignore non-Authorization header")
	}
	if !headersContain(hdr, hval, false) {
		t.Fatal("authOnly=false should find handle in X-Other")
	}

	// NewAuthStore with InMemoryStorage and EnvStorage
	sMem, err := NewAuthStore(&netboxpb.NetboxConfig{
		SecretStorage: &netboxpb.NetboxConfig_InMemoryStorage{InMemoryStorage: &netboxpb.InMemorySecretStorage{}},
	})
	if err != nil || sMem == nil {
		t.Fatalf("NewAuthStore in-memory: (%v, %v)", sMem, err)
	}
	sEnv, err := NewAuthStore(&netboxpb.NetboxConfig{
		SecretStorage: &netboxpb.NetboxConfig_EnvStorage{EnvStorage: &netboxpb.EnvSecretStorage{}},
	})
	if err != nil || sEnv == nil {
		t.Fatalf("NewAuthStore env: (%v, %v)", sEnv, err)
	}
}

func TestNeedsAuthCacheAndErrorFormatting(t *testing.T) {
	isolateTestEnv(t)

	// Error formatting all 3 modes
	e1 := &needsAuthError{name: "github/plugin (git)", reason: "token expired", reconnect: true}
	if !strings.Contains(e1.Error(), `<plugin-card catalog-id="github"></plugin-card>`) ||
		!strings.Contains(e1.Error(), "needs to be reconnected (token expired)") {
		t.Fatalf("unexpected reconnect error: %s", e1.Error())
	}
	e2 := &needsAuthError{name: "linear (git)", reason: "not signed in", signInURL: "https://auth.local/go"}
	if !strings.Contains(e2.Error(), `<plugin-card catalog-id="linear"></plugin-card>`) ||
		!strings.Contains(e2.Error(), "https://auth.local/go") {
		t.Fatalf("unexpected signInURL error: %s", e2.Error())
	}
	e3 := &needsAuthError{name: "slack", reason: "not signed in"}
	if !strings.Contains(e3.Error(), "Plugins Manager") {
		t.Fatalf("unexpected fallback error: %s", e3.Error())
	}

	// Disk persistence, FirstSeen preservation, NeedsAuthState fingerprint matching
	store := newMemStore()
	_ = store.Set("slot-a", "old-cred")
	c := newDefaultNeedsAuthCache()
	c.Mark("slot-a", "revoked", credFingerprint("old-cred"))
	entry1, ok := c.Blocked("slot-a")
	if !ok || entry1.Reason != "revoked" {
		t.Fatalf("expected blocked entry, got (%+v, %v)", entry1, ok)
	}
	time.Sleep(5 * time.Millisecond)
	c.Mark("slot-a", "revoked again", credFingerprint("old-cred"))
	entry2, _ := c.Blocked("slot-a")
	if !entry2.FirstSeen.Equal(entry1.FirstSeen) {
		t.Fatalf("expected FirstSeen preserved: %v vs %v", entry1.FirstSeen, entry2.FirstSeen)
	}

	reason, blocked := NeedsAuthState("slot-a", store)
	if !blocked || reason != "revoked again" {
		t.Fatalf("NeedsAuthState matching cred: got (%q, %v)", reason, blocked)
	}
	// Updating credential invalidates NeedsAuthState
	_ = store.Set("slot-a", "new-cred")
	if _, blocked := NeedsAuthState("slot-a", store); blocked {
		t.Fatal("NeedsAuthState should be false after credential fingerprint changed")
	}

	// Expired entry pruned on Blocked
	cExp := &needsAuthCache{
		path: filepath.Join(t.TempDir(), "cache.json"),
		ttl:  -time.Second,
		entries: map[string]needsAuthEntry{
			"old": {Reason: "x", ExpiresAt: time.Now().Add(-time.Minute)},
		},
	}
	if _, ok := cExp.Blocked("old"); ok {
		t.Fatal("expired entry should not be blocked")
	}
}

func TestIdentityProbeAndJSONPath(t *testing.T) {
	isolateTestEnv(t)

	// jsonPathValue tests
	val, err := jsonPathValue([]byte(`{"user":{"email":"u@example.com","id":42}}`), "user.email")
	if err != nil || val != "u@example.com" {
		t.Fatalf("jsonPathValue string: (%q, %v)", val, err)
	}
	num, err := jsonPathValue([]byte(`{"user":{"id":42}}`), "user.id")
	if err != nil || num != "42" {
		t.Fatalf("jsonPathValue number: (%q, %v)", num, err)
	}
	if _, err := jsonPathValue([]byte(`{"user":{"email":""}}`), "user.email"); err == nil {
		t.Fatal("expected error for empty string field")
	}
	if _, err := jsonPathValue([]byte(`{"user":123}`), "user.email"); err == nil {
		t.Fatal("expected error for non-object intermediate")
	}
	if _, err := jsonPathValue([]byte(`{"user":{}}`), "user.missing"); err == nil {
		t.Fatal("expected error for missing field")
	}

	// Local identity probe server (200 + redirect rejection)
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.URL.Path {
		case "/me":
			if r.Header.Get("Authorization") != "Bearer good-tok" {
				http.Error(w, "unauthorized", http.StatusUnauthorized)
				return
			}
			w.Header().Set("Content-Type", "application/json")
			_, _ = w.Write([]byte(`{"account":{"login":"octocat"}}`))
		case "/redirect":
			http.Redirect(w, r, "/me", http.StatusFound)
		}
	}))
	defer srv.Close()

	store := newMemStore()
	idCfg := &netboxpb.IdentityProbeConfig{Url: srv.URL + "/me", JsonPath: "account.login"}
	if err := storeIdentityWithBearer(idCfg, "good-tok", "k@1", store); err != nil {
		t.Fatalf("storeIdentityWithBearer: %v", err)
	}
	if got, _ := store.Get("k@1_IDENTITY"); got != "octocat" {
		t.Fatalf("stored identity mismatch: %q", got)
	}

	// Redirect must NOT be followed
	redirCfg := &netboxpb.IdentityProbeConfig{Url: srv.URL + "/redirect", JsonPath: "account.login"}
	if err := storeIdentityWithBearer(redirCfg, "good-tok", "k@2", store); err == nil {
		t.Fatal("expected redirect to fail identity probe")
	}

	// credentialStillValid
	_ = store.Set("k@1", "good-tok")
	rule := AuthRule{
		StorageKey: "k@1",
		Config:     HeaderAuthConfig{Header: "Authorization", ValuePrefix: "Bearer "},
		Identity:   idCfg,
	}
	if !credentialStillValid(context.Background(), rule, store) {
		t.Fatal("expected credentialStillValid=true")
	}
	// Legacy rule with non-covering host returns false
	rule.usingLegacy = true
	rule.legacyHosts = []string{"other.example.com"}
	if credentialStillValid(context.Background(), rule, store) {
		t.Fatal("expected credentialStillValid=false when legacyHosts does not cover probe host")
	}
}

func TestCLIEnvAndForceRefreshAndOAuth2Caching(t *testing.T) {
	isolateTestEnv(t)

	var refreshCalls atomic.Int32
	var failMode atomic.Int32 // 0=ok, 1=400 invalid_grant, 2=503 server_error
	tokenSrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		refreshCalls.Add(1)
		w.Header().Set("Content-Type", "application/json")
		switch failMode.Load() {
		case 1:
			w.WriteHeader(http.StatusBadRequest)
			_, _ = w.Write([]byte(`{"error":"invalid_grant"}`))
		case 2:
			w.WriteHeader(http.StatusServiceUnavailable)
			_, _ = w.Write([]byte(`{"error":"server_error"}`))
		default:
			n := refreshCalls.Load()
			_, _ = fmt.Fprintf(w, `{"access_token":"access-%d","refresh_token":"refresh-%d","token_type":"Bearer","expires_in":3600}`, n, n)
		}
	}))
	defer tokenSrv.Close()

	store := newMemStore()
	auth := newCustomOAuthProto("api.example.com", "cid-1", tokenSrv.URL+"/auth", tokenSrv.URL+"/token", "read")
	auth.Delivery = "env"
	auth.Env = map[string]string{"MY_ACCESS": "{access_token}"}
	auth.Clis = []string{"mycli"}

	cfg := &netboxpb.NetboxConfig{
		SecretStorage: &netboxpb.NetboxConfig_InMemoryStorage{InMemoryStorage: &netboxpb.InMemorySecretStorage{}},
		Auth:          map[string]*netboxpb.NetboxAuth{"svc": auth},
	}

	rules, err := MatchingCLIRules(cfg, "mycli")
	if err != nil || len(rules) != 1 {
		t.Fatalf("MatchingCLIRules: got %d, err=%v", len(rules), err)
	}

	// Not signed in -> cliNotSignedInError + SignInTarget + WithSignInURL + AuthErrorReason
	_, err = CLIEnv(context.Background(), cfg, store, "mycli", "")
	if err == nil {
		t.Fatal("expected CLIEnv error when not signed in")
	}
	name, acctID, ok := SignInTarget(err)
	if !ok || name != "svc" || acctID != "" {
		t.Fatalf("SignInTarget mismatch: (%q, %q, %v)", name, acctID, ok)
	}
	withURL := WithSignInURL(err, "http://127.0.0.1:9999/go")
	if !strings.Contains(withURL.Error(), "http://127.0.0.1:9999/go") {
		t.Fatalf("WithSignInURL did not inject URL: %v", withURL)
	}
	if reason := AuthErrorReason(err); !strings.Contains(reason, "not signed in") {
		t.Fatalf("AuthErrorReason mismatch: %q", reason)
	}

	// Sign in an initial expired token with refresh token
	base := credentialKey(auth)
	id := newAccountID(base, store)
	slotKey := base + "@" + id
	initialTok := &oauth2.Token{
		AccessToken:  "stale-access",
		RefreshToken: "init-refresh",
		TokenType:    "Bearer",
		Expiry:       time.Now().Add(-time.Minute),
	}
	_ = store.Set(slotKey, mustMarshalToken(t, initialTok))
	if _, err := commitAccount(base, id, store); err != nil {
		t.Fatal(err)
	}

	// CLIEnv triggers persistingTokenSource refresh & persists new token
	envMap, err := CLIEnv(context.Background(), cfg, store, "mycli", "")
	if err != nil {
		t.Fatalf("CLIEnv signed in: %v", err)
	}
	if envMap["MY_ACCESS"] != "access-1" {
		t.Fatalf("expected refreshed access-1, got %q", envMap["MY_ACCESS"])
	}

	// Subsequent call hits cachedTokenSource without another refresh
	envMap2, err := CLIEnvForRules(context.Background(), rules, store, "mycli", "")
	if err != nil || envMap2["MY_ACCESS"] != "access-1" || refreshCalls.Load() != 1 {
		t.Fatalf("expected cached access-1 with 1 refresh call, got (%v, calls=%d, err=%v)", envMap2, refreshCalls.Load(), err)
	}

	// RefreshCLIEnvForRules forces a second refresh even though token is still valid
	envMap3, err := RefreshCLIEnvForRules(context.Background(), rules, store, "mycli", "")
	if err != nil || envMap3["MY_ACCESS"] != "access-2" || refreshCalls.Load() != 2 {
		t.Fatalf("expected forced access-2 with 2 refresh calls, got (%v, calls=%d, err=%v)", envMap3, refreshCalls.Load(), err)
	}

	// DefaultAccountHeader (rejects OAuth; succeeds for header auth) & defaultAccountTokenSource
	if _, err := DefaultAccountHeader(auth, store); err == nil {
		t.Fatal("DefaultAccountHeader should reject OAuth provider")
	}
	ts, err := defaultAccountTokenSource(auth, "", false, store)
	if err != nil {
		t.Fatalf("defaultAccountTokenSource: %v", err)
	}
	if tok, err := ts.Token(); err != nil || tok.AccessToken != "access-2" {
		t.Fatalf("accountTokenSource.Token: got (%v, %v)", tok, err)
	}
	if _, err := EnvCredential(auth, store); err == nil {
		t.Fatal("EnvCredential should reject OAuth provider")
	}
	apiEnvAuth := newHeaderAuthProto("api.key.test", "X-Key", "Key ")
	apiEnvAuth.Delivery = "env"
	apiEnvAuth.Env = map[string]string{"API_KEY": "prefix-{key}"}
	if _, err := signIn(apiEnvAuth, "k-999", "", nil, store); err != nil {
		t.Fatalf("signIn apiEnvAuth: %v", err)
	}
	hdr, err := DefaultAccountHeader(apiEnvAuth, store)
	if err != nil || hdr.Get("X-Key") != "Key k-999" {
		t.Fatalf("DefaultAccountHeader api key: got (%v, %v)", hdr, err)
	}
	envCred, err := EnvCredential(apiEnvAuth, store)
	if err != nil || envCred["API_KEY"] != "prefix-k-999" {
		t.Fatalf("EnvCredential api key: got (%v, %v)", envCred, err)
	}
	markReject, err := defaultAccountRejectionMarker(apiEnvAuth, "", false, store)
	if err != nil {
		t.Fatalf("defaultAccountRejectionMarker: %v", err)
	}
	markReject("401 unauthorized")
	apiKeySlot, _, _ := defaultAccountKeyForHost(apiEnvAuth, "", false, store)
	if reason, blocked := NeedsAuthState(apiKeySlot, store); !blocked || reason != "401 unauthorized" {
		t.Fatalf("expected NeedsAuthState after rejection marker, got (%q, %v)", reason, blocked)
	}

	// Permanent vs transient refresh failure classification
	failMode.Store(2) // 503 transient
	oauthCfg := convertAuthConfig(auth).(OAuth2Config)
	_, errTransient := oauthCfg.forceRefresh(context.Background(), slotKey, store)
	if errTransient == nil || isPermanentRefreshFailure(errTransient) {
		t.Fatalf("expected transient error for 503, got %v (perm=%v)", errTransient, isPermanentRefreshFailure(errTransient))
	}

	failMode.Store(1) // 400 invalid_grant permanent
	_, errPerm := oauthCfg.forceRefresh(context.Background(), slotKey, store)
	if errPerm == nil || !isPermanentRefreshFailure(errPerm) {
		t.Fatalf("expected permanent error for 400 invalid_grant, got %v (perm=%v)", errPerm, isPermanentRefreshFailure(errPerm))
	}
	if isPermanentRefreshFailure(context.Canceled) || isPermanentRefreshFailure(authstore.ErrUnknownUser) {
		t.Fatal("context.Canceled and ErrUnknownUser must not be permanent")
	}
}

func TestSignInBrokerLoopbackAndPasteFlows(t *testing.T) {
	isolateTestEnv(t)

	var seenVerifier string
	var mu sync.Mutex
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		switch r.URL.Path {
		case "/token":
			_ = r.ParseForm()
			mu.Lock()
			seenVerifier = r.FormValue("code_verifier")
			mu.Unlock()
			_, _ = w.Write([]byte(`{"access_token":"broker-access","refresh_token":"broker-refresh","token_type":"Bearer","expires_in":3600}`))
		case "/me":
			if r.Header.Get("Authorization") != "Bearer broker-access" {
				http.Error(w, "bad token", http.StatusUnauthorized)
				return
			}
			_, _ = w.Write([]byte(`{"email":"broker@example.com"}`))
		}
	}))
	defer srv.Close()

	broker := &signInBroker{}
	t.Cleanup(func() { _ = broker.loopback.Close() })

	store := newMemStore()
	oauthCfg := OAuth2Config{
		Provider:      OAuth2ProviderCustom,
		ClientID:      "cid-broker",
		ClientSecret:  "csec-broker",
		Scopes:        []string{"openid"},
		AuthURL:       "https://accounts.google.com/o/oauth2/auth", // triggers IsGoogle -> login_hint
		TokenURL:      srv.URL + "/token",
		ExpectedEmail: "broker@example.com",
	}
	idCfg := &netboxpb.IdentityProbeConfig{Url: srv.URL + "/me", JsonPath: "email"}

	// Seed a legacy key that should be retired on completion
	legacyBase := "oauth2:legacy0000000000"
	_ = store.Set(legacyBase+"@1", "old-legacy")
	_ = registerAccountID(legacyBase, "1", store)

	authURL, done, err := broker.begin("oauth2:primary1234567890", "1", oauthCfg, idCfg, []string{legacyBase}, store)
	if err != nil {
		t.Fatalf("broker.begin: %v", err)
	}
	u, err := url.Parse(authURL)
	if err != nil {
		t.Fatalf("parse authURL: %v", err)
	}
	q := u.Query()
	if q.Get("code_challenge_method") != "S256" || q.Get("code_challenge") == "" {
		t.Fatalf("missing PKCE challenge in authURL: %s", authURL)
	}
	// Verify Google provider emits login_hint via newPKCEFlow
	_, _, googleAuthURL, _, err := newPKCEFlow(OAuth2Config{
		Provider: OAuth2ProviderGoogle,
		ClientID: "cid-g",
	}, "http://127.0.0.1:1234/callback", "broker@example.com")
	if err != nil {
		t.Fatalf("newPKCEFlow google: %v", err)
	}
	gu, _ := url.Parse(googleAuthURL)
	if gu.Query().Get("login_hint") != "broker@example.com" {
		t.Fatalf("expected login_hint for Google provider, got %q", gu.Query().Get("login_hint"))
	}

	// Custom provider with non-Google token URL does NOT emit login_hint
	if q.Get("login_hint") != "" {
		t.Fatalf("expected no login_hint for non-Google token URL, got %q", q.Get("login_hint"))
	}

	// Deduplication: same email returns exact same URL
	authURL2, done2, err := broker.begin("oauth2:primary1234567890", "1", oauthCfg, idCfg, nil, store)
	if err != nil || authURL2 != authURL || done2 != done {
		t.Fatalf("expected deduped URL, got %q vs %q", authURL2, authURL)
	}

	// pendingBases reports active base
	pb := broker.pendingBases(store)
	if !pb["oauth2:primary1234567890"] {
		t.Fatalf("expected pending base to be tracked: %v", pb)
	}

	// Trigger loopback callback locally
	cbURL := q.Get("redirect_uri") + "?state=" + url.QueryEscape(q.Get("state")) + "&code=auth-code-42"
	resp, err := http.Get(cbURL)
	if err != nil {
		t.Fatalf("GET callback: %v", err)
	}
	_ = resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("callback status: %d", resp.StatusCode)
	}

	select {
	case err := <-done:
		if err != nil {
			t.Fatalf("sign-in completion error: %v", err)
		}
	case <-time.After(5 * time.Second):
		t.Fatal("timed out waiting for sign-in completion")
	}

	// Verify PKCE verifier matched challenge
	mu.Lock()
	v := seenVerifier
	mu.Unlock()
	sum := sha256.Sum256([]byte(v))
	if got := base64.RawURLEncoding.EncodeToString(sum[:]); got != q.Get("code_challenge") {
		t.Fatalf("PKCE verifier hash mismatch: got %q want %q", got, q.Get("code_challenge"))
	}
	// Verify identity stored and legacy key retired
	if got, _ := store.Get("oauth2:primary1234567890@1_IDENTITY"); got != "broker@example.com" {
		t.Fatalf("identity not stored: %q", got)
	}
	if _, err := store.Get(legacyBase + "@1"); !errors.Is(err, authstore.ErrNotFound) {
		t.Fatalf("expected legacy key retired, err=%v", err)
	}

	// Supersede test: different expectedEmail supersedes prior flow
	cfgA := oauthCfg
	cfgA.ExpectedEmail = "a@example.com"
	_, doneA, err := broker.begin("oauth2:sup", "1", cfgA, nil, nil, store)
	if err != nil {
		t.Fatal(err)
	}
	cfgB := oauthCfg
	cfgB.ExpectedEmail = "b@example.com"
	_, _, err = broker.begin("oauth2:sup", "1", cfgB, nil, nil, store)
	if err != nil {
		t.Fatal(err)
	}
	select {
	case err := <-doneA:
		if err == nil || !strings.Contains(err.Error(), "superseded") {
			t.Fatalf("expected superseded error on doneA, got %v", err)
		}
	case <-time.After(time.Second):
		t.Fatal("expected doneA to receive superseded error immediately")
	}

	// Paste flow: beginPaste -> completePaste
	pasteURL, err := broker.beginPaste("oauth2:paste@1", oauthCfg, store)
	if err != nil {
		t.Fatalf("beginPaste: %v", err)
	}
	if !strings.Contains(pasteURL, url.QueryEscape(pasteRedirectURL)) {
		t.Fatalf("expected paste redirect URI in %s", pasteURL)
	}
	if err := broker.completePaste(context.Background(), "oauth2:paste@1", "   ", store); err == nil {
		t.Fatal("expected error for blank code")
	}
	if err := broker.completePaste(context.Background(), "oauth2:paste@1", "pasted-code", store); err != nil {
		t.Fatalf("completePaste: %v", err)
	}
	raw, err := store.Get("oauth2:paste@1")
	if err != nil || !strings.Contains(raw, "broker-access") {
		t.Fatalf("expected persisted token from paste flow, got (%q, %v)", raw, err)
	}
}

type mockRemoteSource struct {
	mu    sync.Mutex
	calls []RemoteCredential
	tok   *oauth2.Token
	err   error
}

func (m *mockRemoteSource) AccessToken(_ context.Context, cred RemoteCredential, _ bool) (*oauth2.Token, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.calls = append(m.calls, cred)
	return m.tok, m.err
}

func TestRemoteAccountsAndSignInSignOut(t *testing.T) {
	isolateTestEnv(t)
	store := newMemStore()

	auth := newCustomOAuthProto("api.remote.test", "cid-r", "https://auth.remote.test/a", "https://auth.remote.test/t")

	// Rejects empty pluginID when accounts non-empty
	if _, err := SyncRemoteAccounts(context.Background(), auth, "", []string{"u1@test"}, store); err == nil {
		t.Fatal("expected error when remotePluginID is empty")
	}
	// Rejects non-OAuth provider
	hdrAuth := newHeaderAuthProto("api.hdr.test", "X-Key", "")
	if _, err := SyncRemoteAccounts(context.Background(), hdrAuth, "plug-1", []string{"u1"}, store); err == nil {
		t.Fatal("expected error for non-OAuth SyncRemoteAccounts")
	}

	// Add two remote accounts
	changed, err := SyncRemoteAccounts(context.Background(), auth, "plug-1", []string{"u1@test", "u2@test"}, store)
	if err != nil || !changed {
		t.Fatalf("SyncRemoteAccounts add: (%v, %v)", changed, err)
	}
	accts, err := ListAccounts(auth, store)
	if err != nil || len(accts) != 2 {
		t.Fatalf("ListAccounts after sync: %d, err=%v", len(accts), err)
	}
	rc, ok := AccountRemoteCredential(accts[0].StorageKey, store)
	if !ok || rc.PluginID != "plug-1" || rc.Account != "u1@test" {
		t.Fatalf("AccountRemoteCredential: (%+v, %v)", rc, ok)
	}

	// Fetching without registered source returns ErrRemoteUnavailable
	oauthCfg := convertAuthConfig(auth).(OAuth2Config)
	_, err = oauthCfg.getToken(context.Background(), accts[0].StorageKey, store)
	if !errors.Is(err, ErrRemoteUnavailable) {
		t.Fatalf("expected ErrRemoteUnavailable with nil source, got %v", err)
	}

	// Register mock remote source and fetch token
	mockSrc := &mockRemoteSource{
		tok: &oauth2.Token{
			AccessToken: "remote-tok-1",
			TokenType:   "Bearer",
			Expiry:      time.Now().Add(time.Hour),
		},
	}
	SetRemoteCredentialSource(mockSrc)
	gotTok, err := oauthCfg.getToken(context.Background(), accts[0].StorageKey, store)
	if err != nil || gotTok != "remote-tok-1" {
		t.Fatalf("remote getToken: got (%q, %v)", gotTok, err)
	}

	// Sync removing u2@test leaves only u1@test
	changed, err = SyncRemoteAccounts(context.Background(), auth, "plug-1", []string{"u1@test"}, store)
	if err != nil || !changed {
		t.Fatalf("SyncRemoteAccounts prune: (%v, %v)", changed, err)
	}
	accts, _ = ListAccounts(auth, store)
	if len(accts) != 1 || accts[0].Identity != "u1@test" {
		t.Fatalf("expected only u1@test remaining: %+v", accts)
	}

	// Non-OAuth signIn / signOut
	if _, err := signIn(hdrAuth, "", "", nil, store); err == nil {
		t.Fatal("expected error for empty secret on non-OAuth signIn")
	}
	aid, err := signIn(hdrAuth, "my-api-secret", "", nil, store)
	if err != nil || aid == "" {
		t.Fatalf("non-OAuth signIn: (%q, %v)", aid, err)
	}
	if err := signOut(hdrAuth, "", store); err != nil {
		t.Fatalf("non-OAuth signOut: %v", err)
	}
	after, _ := ListAccounts(hdrAuth, store)
	if len(after) != 0 {
		t.Fatalf("expected 0 accounts after signOut, got %+v", after)
	}
}

func TestLegacyFallbackAndHostIntersection(t *testing.T) {
	isolateTestEnv(t)
	store := newMemStore()

	auth := newCustomOAuthProto("api.new.example.com", "new-client", "https://auth/a", "https://auth/t")
	auth.LegacyOauth2Credentials = []*netboxpb.LegacyOAuth2Credential{
		{
			Oauth2: &netboxpb.OAuth2Config{
				Provider: netboxpb.OAuth2Config_CUSTOM,
				ClientId: "old-client",
			},
			Hosts: []string{"api.new.example.com"},
		},
	}

	if !LegacyHostsIntersectPrimary([]string{"api.new.example.com"}, ruleHosts(auth.GetRules())) {
		t.Fatal("expected LegacyHostsIntersectPrimary=true")
	}
	lcreds := legacyCredentials(auth)
	if len(lcreds) != 1 {
		t.Fatalf("expected 1 legacy credential, got %d", len(lcreds))
	}

	// Store an account only under the legacy slot
	lbase := lcreds[0].storageKey
	_ = store.Set(lbase+"@1", mustMarshalToken(t, &oauth2.Token{AccessToken: "legacy-tok", Expiry: time.Now().Add(time.Hour)}))
	_ = registerAccountID(lbase, "1", store)

	// activeAccountOAuth falls back to legacy slot for covered host, rejects uncovered host
	key, cfg, err := activeAccountOAuth(auth, "api.new.example.com", true, store)
	if err != nil || key != lbase+"@1" || cfg.ClientID != "old-client" {
		t.Fatalf("activeAccountOAuth legacy fallback: (%q, %q, %v)", key, cfg.ClientID, err)
	}
	keyUncov, _, err := activeAccountOAuth(auth, "other.example.com", true, store)
	if err != nil || keyUncov != "" {
		t.Fatalf("expected no match for uncovered host, got (%q, %v)", keyUncov, err)
	}

	// Signing out cleans up the legacy account
	if err := signOut(auth, "", store); err != nil {
		t.Fatalf("signOut legacy: %v", err)
	}
	if accts, _ := ListAccounts(auth, store); len(accts) != 0 {
		t.Fatalf("expected 0 accounts after legacy signOut, got %+v", accts)
	}
}

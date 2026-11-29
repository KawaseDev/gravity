package remoteplugin

import (
	"context"
	"errors"
	"io/fs"
	"net/http"
	"os"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"google.golang.org/protobuf/types/known/timestamppb"

	"lsrestored/cortex/utils"
	"lsrestored/cortex/utils/authstore"
	v1mainpb "lsrestored/gen/google/gca/aicode/v1main_remote_agent_proxy_go_proto"
	configpb "lsrestored/gen/third_party/jetski/config_pb/config_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	netboxpb "lsrestored/gen/third_party/jetski/project_pb/netbox_config_go_proto"
	rapb "lsrestored/gen/third_party/jetski/remote_agent_proxy_pb/remote_agent_proxy_go_proto"
)

// --- Fakes for offline unit tests ---

type fakeFS struct{}

func (fakeFS) AppDataDir() (FSPath, error)                                  { return FSPath{}, nil }
func (fakeFS) GeminiDir() (FSPath, error)                                   { return FSPath{}, nil }
func (fakeFS) MkdirAll(context.Context, string, fs.FileMode) error          { return nil }
func (fakeFS) ReadDir(context.Context, string) ([]fs.DirEntry, error)       { return nil, nil }
func (fakeFS) ReadFile(context.Context, string) ([]byte, error)             { return nil, nil }
func (fakeFS) Remove(context.Context, string) error                         { return nil }
func (fakeFS) RemoveAll(context.Context, string) error                      { return nil }
func (fakeFS) Rename(context.Context, string, string) error                 { return nil }
func (fakeFS) Stat(context.Context, string) (fs.FileInfo, error)            { return nil, nil }
func (fakeFS) URISchemePrefix() string                                      { return "file://" }
func (fakeFS) WriteFile(context.Context, string, []byte, fs.FileMode) error { return nil }

type fakeClient struct {
	disconnectFn   func(ctx context.Context, pluginID, account string) error
	accessTokenFn  func(ctx context.Context, pluginID, account string, forceRefresh bool) (*v1mainpb.GeneratePluginAccessTokenResponse, error)
	listInstallsFn func(ctx context.Context) ([]*v1mainpb.PluginInstallation, error)
	listPluginsFn  func(ctx context.Context, returnToApp string) ([]*rapb.PluginInfo, error)
	startSignInFn  func(ctx context.Context, req *v1mainpb.StartLocalPluginSignInRequest) (*v1mainpb.StartLocalPluginSignInResponse, error)
}

func (f *fakeClient) DisconnectRemoteAgentPlugin(ctx context.Context, pluginID, account string) error {
	if f.disconnectFn != nil {
		return f.disconnectFn(ctx, pluginID, account)
	}
	return nil
}

func (f *fakeClient) GenerateRemoteAgentPluginAccessToken(ctx context.Context, pluginID, account string, forceRefresh bool) (*v1mainpb.GeneratePluginAccessTokenResponse, error) {
	if f.accessTokenFn != nil {
		return f.accessTokenFn(ctx, pluginID, account, forceRefresh)
	}
	return &v1mainpb.GeneratePluginAccessTokenResponse{}, nil
}

func (f *fakeClient) ListRemoteAgentPluginInstallations(ctx context.Context) ([]*v1mainpb.PluginInstallation, error) {
	if f.listInstallsFn != nil {
		return f.listInstallsFn(ctx)
	}
	return nil, nil
}

func (f *fakeClient) ListRemoteAgentPlugins(ctx context.Context, returnToApp string) ([]*rapb.PluginInfo, error) {
	if f.listPluginsFn != nil {
		return f.listPluginsFn(ctx, returnToApp)
	}
	return nil, nil
}

func (f *fakeClient) StartRemoteAgentLocalPluginSignIn(ctx context.Context, req *v1mainpb.StartLocalPluginSignInRequest) (*v1mainpb.StartLocalPluginSignInResponse, error) {
	if f.startSignInFn != nil {
		return f.startSignInFn(ctx, req)
	}
	return &v1mainpb.StartLocalPluginSignInResponse{PluginId: req.GetCatalogPluginId()}, nil
}

type syncCall struct {
	auth     *netboxpb.NetboxAuth
	pluginID string
	accounts []string
}

type fakeSandboxProxy struct {
	syncCalls    []syncCall
	syncFn       func(ctx context.Context, auth *netboxpb.NetboxAuth, pluginID string, accounts []string, store authstore.Store) (bool, error)
	listFn       func(auth *netboxpb.NetboxAuth, store authstore.Store) ([]Account, error)
	remoteCredFn func(storageKey string, store authstore.Store) (RemoteCredential, bool)
}

func (f *fakeSandboxProxy) SyncRemoteAccounts(ctx context.Context, auth *netboxpb.NetboxAuth, pluginID string, accounts []string, store authstore.Store) (bool, error) {
	f.syncCalls = append(f.syncCalls, syncCall{auth: auth, pluginID: pluginID, accounts: accounts})
	if f.syncFn != nil {
		return f.syncFn(ctx, auth, pluginID, accounts, store)
	}
	return true, nil
}

func (f *fakeSandboxProxy) ListAccounts(auth *netboxpb.NetboxAuth, store authstore.Store) ([]Account, error) {
	if f.listFn != nil {
		return f.listFn(auth, store)
	}
	return nil, nil
}

func (f *fakeSandboxProxy) AccountRemoteCredential(storageKey string, store authstore.Store) (RemoteCredential, bool) {
	if f.remoteCredFn != nil {
		return f.remoteCredFn(storageKey, store)
	}
	return RemoteCredential{}, false
}

type fakeNetError struct {
	timeout bool
}

func (e fakeNetError) Error() string   { return "fake net error" }
func (e fakeNetError) Timeout() bool   { return e.timeout }
func (e fakeNetError) Temporary() bool { return true }

func customOAuthAuth(clientID string, legacy ...*netboxpb.LegacyOAuth2Credential) *netboxpb.NetboxAuth {
	return &netboxpb.NetboxAuth{
		Auth: &netboxpb.NetboxAuth_Oauth2{
			Oauth2: &netboxpb.OAuth2Config{
				Provider: netboxpb.OAuth2Config_CUSTOM,
				ClientId: clientID,
				AuthUrl:  "https://auth.example.com/authorize",
				TokenUrl: "https://auth.example.com/token",
			},
		},
		LegacyOauth2Credentials: legacy,
	}
}

func defaultTrustedInstall(cfg *configpb.UserConfig, plugin string) (*configpb.PluginUserConfig, *cortexpb.MarketplaceInstall, bool) {
	if plugin == "" || cfg == nil {
		return nil, nil, false
	}
	pc := cfg.GetPlugins()[plugin]
	inst := pc.GetInstalledFrom()
	if inst == nil || !isTrustedCatalogID(plugin, inst.GetMarketplace(), inst.GetId()) {
		return nil, nil, false
	}
	return pc, inst, true
}

// --- Unit tests ---

func TestTrustedMarketplacesAndIDHelpers(t *testing.T) {
	for _, mp := range []string{
		"antigravity-plugins-official",
		"antigravity-plugins-partners",
		"antigravity-plugins-staging",
	} {
		if !trustedMarketplaces[mp] {
			t.Fatalf("expected %q in trustedMarketplaces", mp)
		}
		if !isTrustedCatalogID("github", mp, mp+"/plugin/github") {
			t.Fatalf("expected trusted catalog ID for %q", mp)
		}
		// Empty marketplace inferred from catalogID prefix.
		if !isTrustedCatalogID("github", "", mp+"/plugin/github") {
			t.Fatalf("expected inferred trusted catalog ID for %q", mp)
		}
	}
	if isTrustedCatalogID("github", "untrusted-mp", "untrusted-mp/plugin/github") {
		t.Fatal("untrusted marketplace should be rejected")
	}
	if isTrustedCatalogID("github", "antigravity-plugins-official", "antigravity-plugins-official/plugin/other") {
		t.Fatal("mismatched plugin suffix should be rejected")
	}
	if isTrustedCatalogID("github", "", "noslash") {
		t.Fatal("catalogID without slash should be rejected")
	}

	validIDs := []string{"a", "0", "foo-bar_123", strings.Repeat("a", 128)}
	for _, id := range validIDs {
		if !isValidPluginID(id) {
			t.Errorf("expected isValidPluginID(%q) == true", id)
		}
	}
	invalidIDs := []string{"", "-foo", "_foo", "Foo", "foo.bar", "foo/bar", strings.Repeat("a", 129)}
	for _, id := range invalidIDs {
		if isValidPluginID(id) {
			t.Errorf("expected isValidPluginID(%q) == false", id)
		}
	}
}

func TestLoadUserConfig(t *testing.T) {
	ctx := context.Background()

	// nil fsys returns (nil, nil) without calling loader.
	mNilFS := NewManager(&fakeClient{}, nil, "antigravity")
	if cfg, err := mNilFS.loadUserConfig(ctx); cfg != nil || err != nil {
		t.Fatalf("nil fsys: got (%v, %v), want (nil, nil)", cfg, err)
	}

	// ErrFSNotExist and os.ErrNotExist return (nil, nil).
	for _, notFoundErr := range []error{ErrFSNotExist, os.ErrNotExist} {
		m := NewManager(&fakeClient{}, fakeFS{}, "antigravity", WithDeps(Deps{
			LoadUserConfig: func(context.Context, FileSystem) (*configpb.UserConfig, error) {
				return nil, notFoundErr
			},
		}))
		if cfg, err := m.loadUserConfig(ctx); cfg != nil || err != nil {
			t.Fatalf("err=%v: got (%v, %v), want (nil, nil)", notFoundErr, cfg, err)
		}
	}

	// Other errors are wrapped with provenance message.
	boom := errors.New("disk I/O")
	mErr := NewManager(&fakeClient{}, fakeFS{}, "antigravity", WithDeps(Deps{
		LoadUserConfig: func(context.Context, FileSystem) (*configpb.UserConfig, error) {
			return nil, boom
		},
	}))
	_, err := mErr.loadUserConfig(ctx)
	if !errors.Is(err, boom) || !strings.Contains(err.Error(), "reading user config for remote plugin provenance:") {
		t.Fatalf("unexpected error: %v", err)
	}
}

func TestAccessTokenAndTransientErrors(t *testing.T) {
	ctx := context.Background()
	exp := time.Date(2026, 12, 1, 10, 0, 0, 0, time.UTC)

	var gotPlugin, gotAccount string
	var gotForce bool
	client := &fakeClient{
		accessTokenFn: func(_ context.Context, pluginID, account string, force bool) (*v1mainpb.GeneratePluginAccessTokenResponse, error) {
			gotPlugin, gotAccount, gotForce = pluginID, account, force
			return &v1mainpb.GeneratePluginAccessTokenResponse{
				AccessToken: "tok-123",
				ExpireTime:  timestamppb.New(exp),
			}, nil
		},
	}
	m := NewManager(client, fakeFS{}, "antigravity")

	tok, err := m.AccessToken(ctx, RemoteCredential{PluginID: "slack", Account: "alice@example.com"}, true)
	if err != nil {
		t.Fatalf("AccessToken failed: %v", err)
	}
	if gotPlugin != "slack" || gotAccount != "alice@example.com" || !gotForce {
		t.Fatalf("unexpected RPC args: plugin=%q account=%q force=%v", gotPlugin, gotAccount, gotForce)
	}
	if tok.AccessToken != "tok-123" || tok.TokenType != "Bearer" || !tok.Expiry.Equal(exp) {
		t.Fatalf("unexpected token: %+v", tok)
	}

	// Transient errors wrap ErrRemoteUnavailable.
	transientCases := []error{
		&utils.HTTPError{StatusCode: http.StatusRequestTimeout},
		&utils.HTTPError{StatusCode: http.StatusTooManyRequests},
		&utils.HTTPError{StatusCode: http.StatusInternalServerError},
		&utils.HTTPError{StatusCode: http.StatusServiceUnavailable},
		fakeNetError{timeout: true},
		context.DeadlineExceeded,
		context.Canceled,
	}
	for _, tc := range transientCases {
		client.accessTokenFn = func(context.Context, string, string, bool) (*v1mainpb.GeneratePluginAccessTokenResponse, error) {
			return nil, tc
		}
		_, err := m.AccessToken(ctx, RemoteCredential{PluginID: "slack"}, false)
		if !errors.Is(err, ErrRemoteUnavailable) || !errors.Is(err, tc) {
			t.Errorf("transient case %v: got %v, want wrapped ErrRemoteUnavailable", tc, err)
		}
	}

	// Non-transient errors are returned unwrapped.
	nonTransientCases := []error{
		&utils.HTTPError{StatusCode: http.StatusUnauthorized},
		&utils.HTTPError{StatusCode: http.StatusForbidden},
		errors.New("permission denied"),
	}
	for _, tc := range nonTransientCases {
		client.accessTokenFn = func(context.Context, string, string, bool) (*v1mainpb.GeneratePluginAccessTokenResponse, error) {
			return nil, tc
		}
		_, err := m.AccessToken(ctx, RemoteCredential{PluginID: "slack"}, false)
		if errors.Is(err, ErrRemoteUnavailable) || !errors.Is(err, tc) {
			t.Errorf("non-transient case %v: got %v, want unwrapped error", tc, err)
		}
	}
}

func TestClaimsCatalogPlugin(t *testing.T) {
	authCustom := customOAuthAuth("cid-1")
	authGoogle := &netboxpb.NetboxAuth{
		Auth: &netboxpb.NetboxAuth_Oauth2{
			Oauth2: &netboxpb.OAuth2Config{Provider: netboxpb.OAuth2Config_GOOGLE},
		},
	}
	key := defaultCredentialKey(authCustom)
	claims := Claims{key: "linear"}

	if p, ok := claims.CatalogPlugin(authCustom); !ok || p != "linear" {
		t.Fatalf("value receiver: got (%q, %v), want (linear, true)", p, ok)
	}
	if p, ok := (&claims).CatalogPlugin(authCustom); !ok || p != "linear" {
		t.Fatalf("pointer receiver: got (%q, %v), want (linear, true)", p, ok)
	}
	if _, ok := claims.CatalogPlugin(authGoogle); ok {
		t.Fatal("non-CUSTOM provider must not match")
	}
	if _, ok := claims.CatalogPlugin(nil); ok {
		t.Fatal("nil auth must not match")
	}
	if _, ok := claims.CatalogPlugin(customOAuthAuth("cid-missing")); ok {
		t.Fatal("unclaimed key must not match")
	}
}

func TestStartSignInAndStartCatalogSignIn(t *testing.T) {
	ctx := context.Background()
	var gotReq *v1mainpb.StartLocalPluginSignInRequest
	client := &fakeClient{
		startSignInFn: func(_ context.Context, req *v1mainpb.StartLocalPluginSignInRequest) (*v1mainpb.StartLocalPluginSignInResponse, error) {
			gotReq = req
			return &v1mainpb.StartLocalPluginSignInResponse{
				PluginId:     "github",
				AuthorizeUri: "https://accounts.example.com/oauth",
			}, nil
		},
	}
	m := NewManager(client, fakeFS{}, "antigravity-app")

	uri, err := m.StartSignIn(ctx, "github")
	if err != nil {
		t.Fatalf("StartSignIn failed: %v", err)
	}
	if uri != "https://accounts.example.com/oauth" {
		t.Fatalf("got uri=%q", uri)
	}
	if gotReq.GetCatalogPluginId() != "github" ||
		gotReq.GetSignInMode() != v1mainpb.StartLocalPluginSignInRequest_SIGN_IN_ALWAYS ||
		gotReq.GetReturnToApp() != "antigravity-app" {
		t.Fatalf("unexpected request: %+v", gotReq)
	}

	// Server returns mismatched plugin ID.
	client.startSignInFn = func(context.Context, *v1mainpb.StartLocalPluginSignInRequest) (*v1mainpb.StartLocalPluginSignInResponse, error) {
		return &v1mainpb.StartLocalPluginSignInResponse{PluginId: "evil-plugin", AuthorizeUri: "https://evil"}, nil
	}
	_, err = m.StartSignIn(ctx, "github")
	if err == nil || !strings.Contains(err.Error(), "the server connects to evil-plugin, not to catalog plugin github") {
		t.Fatalf("expected plugin mismatch error, got %v", err)
	}

	// Empty AuthorizeUri returns "the server has no sign-in for %s".
	client.startSignInFn = func(context.Context, *v1mainpb.StartLocalPluginSignInRequest) (*v1mainpb.StartLocalPluginSignInResponse, error) {
		return &v1mainpb.StartLocalPluginSignInResponse{PluginId: "github"}, nil
	}
	_, err = m.StartSignIn(ctx, "github")
	if err == nil || err.Error() != "the server has no sign-in for github" {
		t.Fatalf("expected no sign-in error, got %v", err)
	}
}

func TestCatalogKeysSingleflightCancelAndStaleFallback(t *testing.T) {
	nowVal := time.Date(2026, 11, 28, 12, 0, 0, 0, time.UTC)
	var nowMu sync.Mutex
	now := func() time.Time {
		nowMu.Lock()
		defer nowMu.Unlock()
		return nowVal
	}
	advance := func(d time.Duration) {
		nowMu.Lock()
		nowVal = nowVal.Add(d)
		nowMu.Unlock()
	}

	var calls atomic.Int32
	gate := make(chan struct{})
	started := make(chan struct{}, 2)

	client := &fakeClient{
		listPluginsFn: func(ctx context.Context, returnToApp string) ([]*rapb.PluginInfo, error) {
			calls.Add(1)
			started <- struct{}{}
			select {
			case <-gate:
			case <-ctx.Done():
				return nil, ctx.Err()
			}
			return []*rapb.PluginInfo{
				{PluginId: "github", CredentialKey: "oauth2:gh", CatalogId: "antigravity-plugins-official/plugin/github"},
				{PluginId: "ignored-no-key", CredentialKey: ""},
			}, nil
		},
	}

	m := NewManager(client, fakeFS{}, "antigravity", WithNow(now))

	// Two concurrent callers coalesce into a single ListRemoteAgentPlugins RPC;
	// cancelling one caller does NOT cancel the shared RPC.
	ctx1, cancel1 := context.WithCancel(context.Background())
	ctx2 := context.Background()

	var wg sync.WaitGroup
	var err1, err2 error
	var res2 map[string]catalogEntry
	wg.Add(2)
	go func() {
		defer wg.Done()
		_, err1 = m.catalogKeys(ctx1)
	}()
	<-started
	go func() {
		defer wg.Done()
		res2, err2 = m.catalogKeys(ctx2)
	}()
	// Wait until waiter 2 registers on listing.
	for {
		m.catalogMu.Lock()
		w := 0
		if m.catalogListing != nil {
			w = m.catalogListing.waiters
		}
		m.catalogMu.Unlock()
		if w == 2 {
			break
		}
		time.Sleep(time.Millisecond)
	}
	cancel1()
	close(gate)
	wg.Wait()

	if !errors.Is(err1, context.Canceled) {
		t.Fatalf("caller 1 expected context.Canceled, got %v", err1)
	}
	if err2 != nil {
		t.Fatalf("caller 2 failed: %v", err2)
	}
	if calls.Load() != 1 {
		t.Fatalf("expected 1 RPC call, got %d", calls.Load())
	}
	if len(res2) != 1 || res2["github"].credentialKey != "oauth2:gh" {
		t.Fatalf("unexpected catalog result: %+v", res2)
	}

	// Within 10m TTL, warmCatalog and catalogKeys hit cache without RPC.
	advance(5 * time.Minute)
	if w := m.warmCatalog(); w == nil || w["github"].credentialKey != "oauth2:gh" {
		t.Fatalf("expected warm catalog hit, got %+v", w)
	}
	if _, err := m.catalogKeys(context.Background()); err != nil || calls.Load() != 1 {
		t.Fatalf("expected cached catalogKeys hit, err=%v calls=%d", err, calls.Load())
	}

	// After 10m TTL expires, a failing RPC falls back to stale cache!
	advance(6 * time.Minute)
	if w := m.warmCatalog(); w != nil {
		t.Fatalf("expected nil warmCatalog after TTL, got %+v", w)
	}
	client.listPluginsFn = func(context.Context, string) ([]*rapb.PluginInfo, error) {
		calls.Add(1)
		return nil, errors.New("backend 503")
	}
	stale, err := m.catalogKeys(context.Background())
	if err != nil {
		t.Fatalf("expected stale fallback without error, got %v", err)
	}
	if stale["github"].credentialKey != "oauth2:gh" {
		t.Fatalf("unexpected stale fallback content: %+v", stale)
	}

	// Pre-canceled context returns ctx.Err() without launching RPC.
	cCtx, cCancel := context.WithCancel(context.Background())
	cCancel()
	before := calls.Load()
	if _, err := m.catalogKeys(cCtx); !errors.Is(err, context.Canceled) || calls.Load() != before {
		t.Fatalf("pre-canceled ctx: err=%v calls=%d (before=%d)", err, calls.Load(), before)
	}
}

func TestRemotePluginIDsAndStagingOverride(t *testing.T) {
	ctx := context.Background()
	cfg := &configpb.UserConfig{
		Plugins: map[string]*configpb.PluginUserConfig{
			"linear": {
				InstalledFrom: &cortexpb.MarketplaceInstall{
					Marketplace: "antigravity-plugins-official",
					Id:          "antigravity-plugins-official/plugin/linear",
				},
			},
			"beta": {
				InstalledFrom: &cortexpb.MarketplaceInstall{
					Marketplace: "antigravity-plugins-staging",
					Id:          "antigravity-plugins-staging/plugin/beta",
				},
			},
			"untrusted": {
				InstalledFrom: &cortexpb.MarketplaceInstall{
					Marketplace: "third-party",
					Id:          "third-party/plugin/untrusted",
				},
			},
		},
	}

	var provChecks atomic.Int32
	client := &fakeClient{
		listPluginsFn: func(context.Context, string) ([]*rapb.PluginInfo, error) {
			return []*rapb.PluginInfo{
				{PluginId: "linear", CredentialKey: "oauth2:linear", CatalogId: "antigravity-plugins-official/plugin/linear"},
				// Staging install matches even when server CatalogId differs!
				{PluginId: "beta", CredentialKey: "oauth2:beta", CatalogId: "antigravity-plugins-official/plugin/beta"},
			}, nil
		},
	}
	m := NewManager(client, fakeFS{}, "antigravity", WithDeps(Deps{
		LoadUserConfig: func(context.Context, FileSystem) (*configpb.UserConfig, error) { return cfg, nil },
		TrustedInstall: defaultTrustedInstall,
		PluginLiveDir: func(fsys FileSystem, plugin string, _ *configpb.PluginUserConfig) (FSPath, bool) {
			return FSPath{FS: fsys, Path: "/plugins/" + plugin}, true
		},
		VerifyBundleProvenance: func(context.Context, FileSystem, string, FSPath, *cortexpb.MarketplaceInstall) (bool, error) {
			provChecks.Add(1)
			return true, nil
		},
	}))

	// Fast path: no oauth2 providers returns nil, nil without calling LoadUserConfig.
	ids, err := m.RemotePluginIDs(ctx, []PluginAuthProviderInfo{{Plugin: "linear", Type: "api_key"}})
	if err != nil || ids != nil {
		t.Fatalf("non-oauth2 fast path: got (%v, %v)", ids, err)
	}

	// Duplicate providers for same plugin only run VerifyBundleProvenance once per plugin.
	ids, err = m.RemotePluginIDs(ctx, []PluginAuthProviderInfo{
		{Plugin: "linear", Type: "oauth2", StorageKey: "oauth2:linear"},
		{Plugin: "linear", Type: "oauth2", StorageKey: "oauth2:wrong"},
		{Plugin: "beta", Type: "oauth2", StorageKey: "oauth2:beta"},
		{Plugin: "untrusted", Type: "oauth2", StorageKey: "oauth2:untrusted"},
	})
	if err != nil {
		t.Fatalf("RemotePluginIDs failed: %v", err)
	}
	if len(ids) != 2 || ids["linear"] != "linear" || ids["beta"] != "beta" {
		t.Fatalf("unexpected RemotePluginIDs: %+v", ids)
	}
	if provChecks.Load() != 2 {
		t.Fatalf("expected 2 cached provenance checks (linear + beta), got %d", provChecks.Load())
	}
}

func TestClaimsTieBreakerAndSyncAndForget(t *testing.T) {
	ctx := context.Background()
	sharedAuth1 := customOAuthAuth("shared-cid", &netboxpb.LegacyOAuth2Credential{Oauth2: &netboxpb.OAuth2Config{ClientId: "leg-1"}, Hosts: []string{"api1.example.com"}})
	sharedAuth2 := customOAuthAuth("shared-cid", &netboxpb.LegacyOAuth2Credential{Oauth2: &netboxpb.OAuth2Config{ClientId: "leg-2"}, Hosts: []string{"api2.example.com"}})
	sharedKey := defaultCredentialKey(sharedAuth1)

	cfg := &configpb.UserConfig{
		Plugins: map[string]*configpb.PluginUserConfig{
			"zeta": {
				InstalledFrom: &cortexpb.MarketplaceInstall{
					Marketplace: "antigravity-plugins-official",
					Id:          "antigravity-plugins-official/plugin/zeta",
				},
			},
			"alpha": {
				InstalledFrom: &cortexpb.MarketplaceInstall{
					Marketplace: "antigravity-plugins-official",
					Id:          "antigravity-plugins-official/plugin/alpha",
				},
			},
		},
	}

	var listInstallCalls atomic.Int32
	client := &fakeClient{
		listPluginsFn: func(context.Context, string) ([]*rapb.PluginInfo, error) {
			return []*rapb.PluginInfo{
				{PluginId: "zeta", CredentialKey: sharedKey, CatalogId: "antigravity-plugins-official/plugin/zeta"},
				{PluginId: "alpha", CredentialKey: sharedKey, CatalogId: "antigravity-plugins-official/plugin/alpha"},
			}, nil
		},
		listInstallsFn: func(context.Context) ([]*v1mainpb.PluginInstallation, error) {
			listInstallCalls.Add(1)
			return []*v1mainpb.PluginInstallation{
				{
					PluginId:      "alpha",
					Target:        v1mainpb.PluginInstallation_BOTH,
					CredentialKey: sharedKey,
					Connections: []*rapb.PluginConnection{
						{Account: "alice@example.com", State: rapb.PluginConnection_CONNECTED},
						{Account: "expired@example.com", State: rapb.PluginConnection_EXPIRED},
					},
				},
				{
					// REMOTE-only target must be filtered out by localInstallations.
					PluginId:      "remote-only",
					Target:        v1mainpb.PluginInstallation_REMOTE,
					CredentialKey: "oauth2:remote",
				},
			}, nil
		},
	}

	proxy := &fakeSandboxProxy{}
	installedProviders := []InstalledPluginAuthProvider{
		{Plugin: "zeta", Recipe: PluginAuthProvider{Type: "oauth2"}, Auth: sharedAuth1},
		{Plugin: "alpha", Recipe: PluginAuthProvider{Type: "oauth2"}, Auth: sharedAuth2},
		{Plugin: "ignored", Recipe: PluginAuthProvider{Type: "api_key"}, Auth: sharedAuth1},
	}

	m := NewManager(client, fakeFS{}, "antigravity", WithDeps(Deps{
		LoadUserConfig: func(context.Context, FileSystem) (*configpb.UserConfig, error) { return cfg, nil },
		InstalledPluginAuthProviders: func(context.Context, FileSystem, string) ([]InstalledPluginAuthProvider, error) {
			return installedProviders, nil
		},
		TrustedInstall: defaultTrustedInstall,
		VerifyBundleProvenance: func(context.Context, FileSystem, string, FSPath, *cortexpb.MarketplaceInstall) (bool, error) {
			return true, nil
		},
		InstallClaimedCatalogPlugins: func(context.Context, *Manager, Claims, map[string]*v1mainpb.PluginInstallation) bool {
			return true // triggers second localInstallations call
		},
		SandboxProxy: proxy,
	}))

	// Claims: lexicographically smaller "alpha" wins over "zeta".
	claims, err := m.Claims(ctx)
	if err != nil {
		t.Fatalf("Claims failed: %v", err)
	}
	if got := claims[sharedKey]; got != "alpha" {
		t.Fatalf("expected alpha to win tie-break, got %q", got)
	}

	// Sync merges legacy OAuth2 credentials without mutating sharedAuth1, and syncs only CONNECTED accounts.
	changed, err := m.Sync(ctx)
	if err != nil {
		t.Fatalf("Sync failed: %v", err)
	}
	if len(changed) != 1 || changed[0] != sharedKey {
		t.Fatalf("unexpected changed keys: %+v", changed)
	}
	if listInstallCalls.Load() != 2 {
		t.Fatalf("expected 2 localInstallations calls after InstallClaimedCatalogPlugins returned true, got %d", listInstallCalls.Load())
	}
	if len(proxy.syncCalls) != 1 {
		t.Fatalf("expected 1 SyncRemoteAccounts call, got %d", len(proxy.syncCalls))
	}
	sc := proxy.syncCalls[0]
	if sc.pluginID != "alpha" || len(sc.accounts) != 1 || sc.accounts[0] != "alice@example.com" {
		t.Fatalf("unexpected sync call: pluginID=%q accounts=%v", sc.pluginID, sc.accounts)
	}
	if len(sc.auth.GetLegacyOauth2Credentials()) != 2 {
		t.Fatalf("expected 2 merged legacy credentials, got %d", len(sc.auth.GetLegacyOauth2Credentials()))
	}
	if len(sharedAuth1.GetLegacyOauth2Credentials()) != 1 {
		t.Fatal("mergeLegacyOAuth2 mutated original auth")
	}

	// Forget: sharedKey is still active via installedProviders -> should NOT call SyncRemoteAccounts.
	proxy.syncCalls = nil
	otherAuth := customOAuthAuth("removed-cid")
	if err := m.Forget(ctx, []*netboxpb.NetboxAuth{sharedAuth1, otherAuth}); err != nil {
		t.Fatalf("Forget failed: %v", err)
	}
	if len(proxy.syncCalls) != 1 || proxy.syncCalls[0].pluginID != "" || proxy.syncCalls[0].accounts != nil {
		t.Fatalf("expected 1 forget sync call for removed-cid only, got %+v", proxy.syncCalls)
	}
	if proxy.syncCalls[0].auth.GetOauth2().GetClientId() != "removed-cid" {
		t.Fatalf("wrong forgotten auth: %+v", proxy.syncCalls[0].auth)
	}
}

func TestSignOut(t *testing.T) {
	ctx := context.Background()
	auth := customOAuthAuth("cid-signout")

	var disconnectedPlugin, disconnectedAccount string
	client := &fakeClient{
		disconnectFn: func(_ context.Context, pluginID, account string) error {
			disconnectedPlugin, disconnectedAccount = pluginID, account
			return nil
		},
	}
	proxy := &fakeSandboxProxy{
		listFn: func(*netboxpb.NetboxAuth, authstore.Store) ([]Account, error) {
			return []Account{
				{ID: "local-1", StorageKey: "sk-local", Default: false},
				{ID: "remote-1", StorageKey: "sk-remote", Default: true},
			}, nil
		},
		remoteCredFn: func(storageKey string, _ authstore.Store) (RemoteCredential, bool) {
			if storageKey == "sk-remote" {
				return RemoteCredential{PluginID: "slack", Account: "bob@example.com"}, true
			}
			return RemoteCredential{}, false
		},
	}
	m := NewManager(client, fakeFS{}, "antigravity", WithDeps(Deps{
		SandboxProxy: proxy,
		InstalledPluginAuthProviders: func(context.Context, FileSystem, string) ([]InstalledPluginAuthProvider, error) {
			return nil, nil // syncLocked no-ops cleanly
		},
	}))

	// Local account -> (false, nil, nil).
	wasRemote, _, err := m.SignOut(ctx, "slack", auth, "local-1")
	if wasRemote || err != nil {
		t.Fatalf("local SignOut: got (%v, %v), want (false, nil)", wasRemote, err)
	}

	// Empty accountID picks Default account ("remote-1") and disconnects on server.
	wasRemote, _, err = m.SignOut(ctx, "slack", auth, "")
	if !wasRemote || err != nil {
		t.Fatalf("remote SignOut: got (%v, %v), want (true, nil)", wasRemote, err)
	}
	if disconnectedPlugin != "slack" || disconnectedAccount != "bob@example.com" {
		t.Fatalf("unexpected disconnect call: plugin=%q account=%q", disconnectedPlugin, disconnectedAccount)
	}

	// Disconnect error still returns wasRemote=true.
	client.disconnectFn = func(context.Context, string, string) error { return errors.New("rpc fail") }
	wasRemote, _, err = m.SignOut(ctx, "slack", auth, "remote-1")
	if !wasRemote || err == nil || !strings.Contains(err.Error(), "signing slack out on the server:") {
		t.Fatalf("remote SignOut err: got (%v, %v)", wasRemote, err)
	}
}

func TestMCPFlows(t *testing.T) {
	ctx := context.Background()
	serverURL := "https://mcp.example.com:443/api/#frag"
	mcpKey := DefaultMCPOAuthKey(serverURL)
	if !strings.HasPrefix(mcpKey, "mcpoauth:") || len(mcpKey) != len("mcpoauth:")+16 {
		t.Fatalf("unexpected DefaultMCPOAuthKey format: %q", mcpKey)
	}

	cfg := &configpb.UserConfig{
		Plugins: map[string]*configpb.PluginUserConfig{
			"notion": {
				InstalledFrom: &cortexpb.MarketplaceInstall{
					Marketplace: "antigravity-plugins-official",
					Id:          "antigravity-plugins-official/plugin/notion",
				},
			},
		},
	}

	var installs []*v1mainpb.PluginInstallation
	var startModes []v1mainpb.StartLocalPluginSignInRequest_SignInMode
	var disconnects []string

	client := &fakeClient{
		listPluginsFn: func(context.Context, string) ([]*rapb.PluginInfo, error) {
			return []*rapb.PluginInfo{
				{PluginId: "notion", CredentialKey: mcpKey, CatalogId: "antigravity-plugins-official/plugin/notion"},
			}, nil
		},
		listInstallsFn: func(context.Context) ([]*v1mainpb.PluginInstallation, error) {
			return installs, nil
		},
		startSignInFn: func(_ context.Context, req *v1mainpb.StartLocalPluginSignInRequest) (*v1mainpb.StartLocalPluginSignInResponse, error) {
			startModes = append(startModes, req.GetSignInMode())
			if req.GetSignInMode() == v1mainpb.StartLocalPluginSignInRequest_SIGN_IN_NEVER {
				// Simulate server installing plugin on first SIGN_IN_NEVER probe!
				installs = []*v1mainpb.PluginInstallation{
					{
						PluginId:      "notion",
						Target:        v1mainpb.PluginInstallation_LOCAL,
						CredentialKey: mcpKey,
						Connections: []*rapb.PluginConnection{
							{Account: "user@example.com", State: rapb.PluginConnection_CONNECTED},
							{Account: "user@example.com", State: rapb.PluginConnection_EXPIRED},
							{Account: "second@example.com", State: rapb.PluginConnection_EXPIRED},
						},
					},
				}
				return &v1mainpb.StartLocalPluginSignInResponse{PluginId: "notion", Connected: true}, nil
			}
			if req.GetSignInMode() == v1mainpb.StartLocalPluginSignInRequest_SIGN_IN_IF_NOT_YET {
				return &v1mainpb.StartLocalPluginSignInResponse{PluginId: "notion", Connected: true}, nil
			}
			return &v1mainpb.StartLocalPluginSignInResponse{
				PluginId:     "notion",
				AuthorizeUri: "https://mcp.example.com/login",
			}, nil
		},
		accessTokenFn: func(_ context.Context, pluginID, account string, force bool) (*v1mainpb.GeneratePluginAccessTokenResponse, error) {
			if pluginID != "notion" || account != "user@example.com" || !force {
				t.Errorf("unexpected MCPAccessToken RPC args: %q %q %v", pluginID, account, force)
			}
			return &v1mainpb.GeneratePluginAccessTokenResponse{AccessToken: "mcp-tok"}, nil
		},
		disconnectFn: func(_ context.Context, pluginID, account string) error {
			disconnects = append(disconnects, pluginID+":"+account)
			return nil
		},
	}

	m := NewManager(client, fakeFS{}, "antigravity", WithDeps(Deps{
		LoadUserConfig: func(context.Context, FileSystem) (*configpb.UserConfig, error) { return cfg, nil },
		TrustedInstall: defaultTrustedInstall,
		PluginLiveDir: func(fsys FileSystem, plugin string, _ *configpb.PluginUserConfig) (FSPath, bool) {
			return FSPath{FS: fsys, Path: "/plugins/" + plugin}, true
		},
		VerifyBundleProvenance: func(context.Context, FileSystem, string, FSPath, *cortexpb.MarketplaceInstall) (bool, error) {
			return true, nil
		},
	}))

	// 1. MCPCatalogPlugin matches canonicalized URL key.
	pid, ok, err := m.MCPCatalogPlugin(ctx, "notion", "https://mcp.example.com/api")
	if err != nil || !ok || pid != "notion" {
		t.Fatalf("MCPCatalogPlugin: got (%q, %v, %v), want (notion, true, nil)", pid, ok, err)
	}

	// 2. MCPAccountsAll triggers SIGN_IN_NEVER probe, discovers installation & account.
	accts, err := m.MCPAccountsAll(ctx, map[string]string{"notion": serverURL})
	if err != nil {
		t.Fatalf("MCPAccountsAll failed: %v", err)
	}
	if got := accts["notion"]; !got.SignedIn || got.Account != "user@example.com" {
		t.Fatalf("unexpected MCPAccountsAll result: %+v", accts)
	}
	if len(startModes) != 1 || startModes[0] != v1mainpb.StartLocalPluginSignInRequest_SIGN_IN_NEVER {
		t.Fatalf("expected SIGN_IN_NEVER probe, got %v", startModes)
	}

	// 3. MCPAccessToken uses mcpAccount -> AccessToken.
	tok, err := m.MCPAccessToken(ctx, "notion", serverURL, true)
	if err != nil || tok.AccessToken != "mcp-tok" {
		t.Fatalf("MCPAccessToken: got (%+v, %v)", tok, err)
	}

	// 4. StartMCPSignIn: force=false + Connected=true + empty AuthorizeUri returns ("", nil).
	uri, err := m.StartMCPSignIn(ctx, "notion", false)
	if err != nil || uri != "" {
		t.Fatalf("StartMCPSignIn(force=false, connected): got (%q, %v), want ('', nil)", uri, err)
	}
	// force=true uses SIGN_IN_ALWAYS and returns AuthorizeUri.
	uri, err = m.StartMCPSignIn(ctx, "notion", true)
	if err != nil || uri != "https://mcp.example.com/login" {
		t.Fatalf("StartMCPSignIn(force=true): got (%q, %v)", uri, err)
	}

	// 5. SignOutCatalogPlugin deduplicates accounts across all connections (connected + expired).
	if err := m.SignOutCatalogPlugin(ctx, "notion"); err != nil {
		t.Fatalf("SignOutCatalogPlugin failed: %v", err)
	}
	if len(disconnects) != 2 || disconnects[0] != "notion:user@example.com" || disconnects[1] != "notion:second@example.com" {
		t.Fatalf("unexpected disconnects: %v", disconnects)
	}

	// 6. When a previously seenInstalled plugin disappears from server installations,
	// missing() marks it removed -> MCPCatalogPlugin returns false and StartMCPSignIn errors.
	installs = nil
	_, err = m.MCPAccessToken(ctx, "notion", serverURL, false)
	if !errors.Is(err, ErrNotSignedIn) {
		t.Fatalf("expected ErrNotSignedIn after removal, got %v", err)
	}
	if _, ok, err := m.MCPCatalogPlugin(ctx, "notion", serverURL); err != nil || ok {
		t.Fatalf("expected MCPCatalogPlugin=false after removal, got ok=%v err=%v", ok, err)
	}
	if _, err := m.StartMCPSignIn(ctx, "notion", true); err == nil || !strings.Contains(err.Error(), "was removed for local clients on the server") {
		t.Fatalf("expected removed error from StartMCPSignIn, got %v", err)
	}
}

func TestLocalInstallationTransientFailureDoesNotMarkAsked(t *testing.T) {
	ctx := context.Background()
	client := &fakeClient{
		listInstallsFn: func(context.Context) ([]*v1mainpb.PluginInstallation, error) { return nil, nil },
		startSignInFn: func(context.Context, *v1mainpb.StartLocalPluginSignInRequest) (*v1mainpb.StartLocalPluginSignInResponse, error) {
			return nil, &utils.HTTPError{StatusCode: http.StatusServiceUnavailable}
		},
	}
	m := NewManager(client, fakeFS{}, "antigravity")

	_, err := m.localInstallation(ctx, "slack")
	if !errors.Is(err, ErrRemoteUnavailable) {
		t.Fatalf("expected ErrRemoteUnavailable, got %v", err)
	}
	if _, asked := m.installState("slack"); asked {
		t.Fatal("transient error on SIGN_IN_NEVER must not mark plugin as asked")
	}
}

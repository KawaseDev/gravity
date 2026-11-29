// Package remoteplugin restores the M3.f sign-in, access token, sign-out, and
// MCP/catalog account claim subset of
// google3/third_party/jetski/language_server/remote_plugin/remoteplugin from
// language-server.exe.
//
// Out-of-scope components per M3.f (Reconciler and bundle provenance /
// filesystem comparison) are excluded and isolated behind clean hooks in Deps.
package remoteplugin

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"io/fs"

	"lsrestored/cortex/utils/authstore"
	mcpoauth "lsrestored/cortex/utils/mcp/oauth"
	v1mainpb "lsrestored/gen/google/gca/aicode/v1main_remote_agent_proxy_go_proto"
	configpb "lsrestored/gen/third_party/jetski/config_pb/config_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	netboxpb "lsrestored/gen/third_party/jetski/project_pb/netbox_config_go_proto"
	rapb "lsrestored/gen/third_party/jetski/remote_agent_proxy_pb/remote_agent_proxy_go_proto"
)

// Sentinel errors mirrored from the binary.
var (
	// ErrRemoteUnavailable mirrors the sandboxproxy transient-remote sentinel
	// global @0x14c7555d0 ("the server is temporarily unavailable").
	// UNCERTAIN(exact exported identifier name in google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy is stripped; string literal @0x14c755640 is exact)
	ErrRemoteUnavailable = errors.New("the server is temporarily unavailable")

	// ErrNotSignedIn mirrors the remoteplugin sentinel global @0x14c756e30
	// ("the catalog plugin has no account signed in on the server"), also
	// matched via errors.Is in language_server.remoteMcpOAuth.AccessToken @0x143a0f41b.
	// UNCERTAIN(exact exported identifier name in remoteplugin is stripped; string literal @0x14c756e80 is exact)
	ErrNotSignedIn = errors.New("the catalog plugin has no account signed in on the server")

	// ErrFSNotExist mirrors google3/third_party/jetski/fs/fs.ErrNotExist (@0x14c86fc80).
	ErrFSNotExist = errors.New("file does not exist")
)

// Client is the remote agent plugin RPC backend interface.
// Original interface: remoteplugin.Client @0x14a0df7a8 (implemented by
// *codeassistclient.CodeAssistClient via itab @0x14aa4a390).
type Client interface {
	DisconnectRemoteAgentPlugin(ctx context.Context, pluginID, account string) error
	GenerateRemoteAgentPluginAccessToken(ctx context.Context, pluginID, account string, forceRefresh bool) (*v1mainpb.GeneratePluginAccessTokenResponse, error)
	ListRemoteAgentPluginInstallations(ctx context.Context) ([]*v1mainpb.PluginInstallation, error)
	ListRemoteAgentPlugins(ctx context.Context, returnToApp string) ([]*rapb.PluginInfo, error)
	StartRemoteAgentLocalPluginSignIn(ctx context.Context, req *v1mainpb.StartLocalPluginSignInRequest) (*v1mainpb.StartLocalPluginSignInResponse, error)
}

// FileSystem mirrors google3/third_party/oneharness/internal/fs/fs.FileSystem (@0x14a463a98).
type FileSystem interface {
	AppDataDir() (FSPath, error)
	GeminiDir() (FSPath, error)
	MkdirAll(ctx context.Context, path string, perm fs.FileMode) error
	ReadDir(ctx context.Context, name string) ([]fs.DirEntry, error)
	ReadFile(ctx context.Context, name string) ([]byte, error)
	Remove(ctx context.Context, name string) error
	RemoveAll(ctx context.Context, path string) error
	Rename(ctx context.Context, oldpath, newpath string) error
	Stat(ctx context.Context, name string) (fs.FileInfo, error)
	URISchemePrefix() string
	WriteFile(ctx context.Context, name string, data []byte, perm fs.FileMode) error
}

// FSPath mirrors google3/third_party/oneharness/internal/fs/fs.Path (@0x14a98fbc0).
type FSPath struct {
	FS   FileSystem
	Path string
}

// RemoteCredential mirrors sandboxproxy.RemoteCredential (@0x14a14cbc0, size=32).
type RemoteCredential struct {
	PluginID string
	Account  string
}

// Account mirrors sandboxproxy.Account (size=88).
type Account struct {
	ID         string
	Alias      string
	Identity   string
	Label      string
	StorageKey string
	Default    bool
}

// PluginAuthProviderInfo mirrors utils.PluginAuthProviderInfo (@0x14a8a3160, size=224).
type PluginAuthProviderInfo struct {
	Plugin            string
	Provider          string
	Type              string
	Domains           []string
	Scopes            []string
	StorageKey        string
	Connected         bool
	CLIs              []string
	Accounts          []Account
	Optional          bool
	Description       string
	SetupInstructions string
	SetupURL          string
}

// PluginAuthProvider mirrors the subset of utils.PluginAuthProvider (size=248)
// inspected by remoteplugin.
type PluginAuthProvider struct {
	Type string
}

// InstalledPluginAuthProvider mirrors utils.InstalledPluginAuthProvider (size=320).
type InstalledPluginAuthProvider struct {
	Plugin   string
	Dir      FSPath
	Provider string
	Recipe   PluginAuthProvider
	Auth     *netboxpb.NetboxAuth
}

// SandboxProxyAdapter hooks the calls remoteplugin makes into
// google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy (pending restoration).
type SandboxProxyAdapter interface {
	SyncRemoteAccounts(ctx context.Context, auth *netboxpb.NetboxAuth, pluginID string, accounts []string, store authstore.Store) (bool, error)
	ListAccounts(auth *netboxpb.NetboxAuth, store authstore.Store) ([]Account, error)
	AccountRemoteCredential(storageKey string, store authstore.Store) (RemoteCredential, bool)
}

// Deps holds injectable hooks for un-restored sibling packages and OUT-per-M3.f
// bundle provenance / server-install callbacks so remote_plugin builds and
// tests 100% standalone.
type Deps struct {
	// LoadUserConfig mirrors google3/third_party/jetski/cortex/config/config.LoadUserConfig.
	LoadUserConfig func(ctx context.Context, fsys FileSystem) (*configpb.UserConfig, error)

	// InstalledPluginAuthProviders mirrors utils.InstalledPluginAuthProviders.
	InstalledPluginAuthProviders func(ctx context.Context, fsys FileSystem, pluginFilter string) ([]InstalledPluginAuthProvider, error)

	// CredentialKey mirrors credentialkey.Key(@0x1411de320).
	CredentialKey func(auth *netboxpb.NetboxAuth) string

	// MCPOAuthKey mirrors credentialkey.MCPOAuthKey(@0x1411dea60).
	// Defaults to DefaultMCPOAuthKey when nil.
	MCPOAuthKey func(serverURL string) string

	// SandboxProxy mirrors sandboxproxy.{SyncRemoteAccounts,ListAccounts,AccountRemoteCredential}.
	SandboxProxy SandboxProxyAdapter

	// OUT-per-M3.f hooks (bundle provenance & claimed-plugin auto-install):
	// TrustedInstall mirrors remoteplugin.trustedInstall (@0x14322acc0).
	TrustedInstall func(cfg *configpb.UserConfig, plugin string) (*configpb.PluginUserConfig, *cortexpb.MarketplaceInstall, bool)
	// PluginLiveDir mirrors (*Manager).pluginLiveDir (@0x14322ae80).
	PluginLiveDir func(fsys FileSystem, plugin string, cfg *configpb.PluginUserConfig) (FSPath, bool)
	// VerifyBundleProvenance mirrors (*Manager).verifyBundleProvenance (@0x14322afc0).
	VerifyBundleProvenance func(ctx context.Context, fsys FileSystem, plugin string, dir FSPath, installedFrom *cortexpb.MarketplaceInstall) (bool, error)
	// InstallClaimedCatalogPlugins mirrors (*Manager).installClaimedCatalogPlugins (@0x143240740).
	InstallClaimedCatalogPlugins func(ctx context.Context, m *Manager, claims Claims, installs map[string]*v1mainpb.PluginInstallation) bool
}

// ErrDependencyUnwired is returned when a required un-restored dependency hook
// in Deps has not been wired.
var ErrDependencyUnwired = errors.New("remoteplugin dependency not wired")

// DefaultMCPOAuthKey computes the canonical MCP OAuth credential key for
// serverURL, matching credentialkey.MCPOAuthKey (@0x1411dea60):
// "mcpoauth:" + hex(sha256("mcpoauth\n" + NormalizeURL(CanonicalResourceURI(serverURL))))[:16].
func DefaultMCPOAuthKey(serverURL string) string {
	normalized := mcpoauth.NormalizeURL(mcpoauth.CanonicalResourceURI(serverURL))
	sum := sha256.Sum256([]byte("mcpoauth\n" + normalized))
	return "mcpoauth:" + hex.EncodeToString(sum[:])[:16]
}

func (m *Manager) loadUserConfigDep(ctx context.Context) (*configpb.UserConfig, error) {
	if m.deps.LoadUserConfig == nil {
		return nil, ErrDependencyUnwired
	}
	return m.deps.LoadUserConfig(ctx, m.fsys)
}

func (m *Manager) installedPluginAuthProvidersDep(ctx context.Context) ([]InstalledPluginAuthProvider, error) {
	if m.deps.InstalledPluginAuthProviders == nil {
		return nil, ErrDependencyUnwired
	}
	return m.deps.InstalledPluginAuthProviders(ctx, m.fsys, "")
}

func (m *Manager) credentialKeyDep(auth *netboxpb.NetboxAuth) string {
	if m.deps.CredentialKey != nil {
		return m.deps.CredentialKey(auth)
	}
	return credentialKeyFn(auth)
}

func (m *Manager) mcpOAuthKeyDep(serverURL string) string {
	if m.deps.MCPOAuthKey != nil {
		return m.deps.MCPOAuthKey(serverURL)
	}
	return DefaultMCPOAuthKey(serverURL)
}

func (m *Manager) trustedInstallDep(cfg *configpb.UserConfig, plugin string) (*configpb.PluginUserConfig, *cortexpb.MarketplaceInstall, bool) {
	if m.deps.TrustedInstall == nil {
		return nil, nil, false
	}
	return m.deps.TrustedInstall(cfg, plugin)
}

func (m *Manager) pluginLiveDirDep(plugin string, cfg *configpb.PluginUserConfig) (FSPath, bool) {
	if m.deps.PluginLiveDir == nil {
		return FSPath{}, false
	}
	return m.deps.PluginLiveDir(m.fsys, plugin, cfg)
}

func (m *Manager) verifyBundleProvenanceDep(ctx context.Context, plugin string, dir FSPath, installedFrom *cortexpb.MarketplaceInstall) (bool, error) {
	if m.deps.VerifyBundleProvenance == nil {
		return false, nil
	}
	return m.deps.VerifyBundleProvenance(ctx, m.fsys, plugin, dir, installedFrom)
}

func (m *Manager) installClaimedCatalogPluginsDep(ctx context.Context, claims Claims, installs map[string]*v1mainpb.PluginInstallation) bool {
	if m.deps.InstallClaimedCatalogPlugins == nil {
		return false
	}
	return m.deps.InstallClaimedCatalogPlugins(ctx, m, claims, installs)
}

func (m *Manager) syncRemoteAccountsDep(ctx context.Context, auth *netboxpb.NetboxAuth, pluginID string, accounts []string) (bool, error) {
	if m.deps.SandboxProxy == nil {
		return false, ErrDependencyUnwired
	}
	return m.deps.SandboxProxy.SyncRemoteAccounts(ctx, auth, pluginID, accounts, m.store)
}

func (m *Manager) listAccountsDep(auth *netboxpb.NetboxAuth) ([]Account, error) {
	if m.deps.SandboxProxy == nil {
		return nil, ErrDependencyUnwired
	}
	return m.deps.SandboxProxy.ListAccounts(auth, m.store)
}

func (m *Manager) accountRemoteCredentialDep(storageKey string) (RemoteCredential, bool) {
	if m.deps.SandboxProxy == nil {
		return RemoteCredential{}, false
	}
	return m.deps.SandboxProxy.AccountRemoteCredential(storageKey, m.store)
}

// Package-level credentialKeyFn used by the value-receiver Claims.CatalogPlugin,
// which has no *Manager receiver. Override via SetCredentialKeyFunc if needed.
var credentialKeyFn func(*netboxpb.NetboxAuth) string = defaultCredentialKey

// SetCredentialKeyFunc overrides the credential key function used by
// Claims.CatalogPlugin (and as fallback when Deps.CredentialKey is nil).
// Passing nil restores the built-in fallback.
func SetCredentialKeyFunc(fn func(*netboxpb.NetboxAuth) string) {
	if fn == nil {
		credentialKeyFn = defaultCredentialKey
		return
	}
	credentialKeyFn = fn
}

func defaultCredentialKey(auth *netboxpb.NetboxAuth) string {
	// Minimal deterministic fallback when credentialkey.Key (@0x1411de320) is not wired.
	// Real wiring should supply credentialkey.Key via Deps.CredentialKey / SetCredentialKeyFunc.
	if auth == nil {
		return ""
	}
	if o := auth.GetOauth2(); o != nil {
		return "oauth2:" + o.GetClientId() + ":" + o.GetAuthUrl() + ":" + o.GetTokenUrl()
	}
	return ""
}

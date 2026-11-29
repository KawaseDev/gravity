package remoteplugin

import (
	"context"
	"errors"
	"fmt"
	"net"
	"net/http"
	"os"
	"strings"
	"sync"
	"time"

	"golang.org/x/oauth2"
	"google.golang.org/protobuf/proto"

	"lsrestored/cortex/utils"
	"lsrestored/cortex/utils/authstore"
	v1mainpb "lsrestored/gen/google/gca/aicode/v1main_remote_agent_proxy_go_proto"
	configpb "lsrestored/gen/third_party/jetski/config_pb/config_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	netboxpb "lsrestored/gen/third_party/jetski/project_pb/netbox_config_go_proto"
	rapb "lsrestored/gen/third_party/jetski/remote_agent_proxy_pb/remote_agent_proxy_go_proto"
	"lsrestored/internal/shim/log"
)

const (
	stagingMarketplace = "antigravity-plugins-staging"
	catalogCacheTTL    = 10 * time.Minute // 0x8bb2c97000 ns in warmCatalog / catalogKeys
	catalogListTimeout = 15 * time.Second // 0x37e11d600 ns in catalogKeys
)

// trustedMarketplaces holds the allowlist of marketplace IDs trusted for remote
// catalog plugin credentials. Populated by init @0x14322aa80 into global @0x14c867798.
var trustedMarketplaces map[string]bool

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.init @0x14322aa80 pclntab_size=192 conf=high
func init() {
	trustedMarketplaces = map[string]bool{
		"antigravity-plugins-official": true,
		"antigravity-plugins-partners": true,
		"antigravity-plugins-staging":  true,
	}
}

// Claims maps a canonical credential key to the claiming catalog plugin ID.
// Original type: remoteplugin.Claims @0x14a37d198.
type Claims map[string]string

// MCPSignIn reports the remote sign-in state for a catalog MCP plugin.
// Original type: remoteplugin.MCPSignIn @0x14a152380 (size=24).
type MCPSignIn struct {
	SignedIn bool
	Account  string
}

// catalogEntry holds the cached server catalog metadata for a plugin ID.
// Original type: remoteplugin.catalogEntry @0x14a1525c0 (size=32).
type catalogEntry struct {
	credentialKey string
	catalogID     string
}

// catalogListing coordinates concurrent callers waiting on a single in-flight
// ListRemoteAgentPlugins RPC.
// Original type: remoteplugin.catalogListing @0x14a592320 (size=48).
type catalogListing struct {
	done    chan struct{}
	cancel  context.CancelFunc
	waiters int
	catalog map[string]catalogEntry
	err     error
}

// remoteTarget pairs a locally installed custom-OAuth2 plugin provider with its
// plugin directory and NetboxAuth config.
// Original type: remoteplugin.remoteTarget @0x14a37d438 (size=56).
type remoteTarget struct {
	plugin string
	dir    FSPath
	auth   *netboxpb.NetboxAuth
}

// syncGroup aggregates all remoteTargets sharing a canonical credential key.
// Original type: remoteplugin.syncGroup @0x14a4a6e88 (size=64).
type syncGroup struct {
	key    string
	plugin string
	auth   *netboxpb.NetboxAuth
	extra  []*netboxpb.NetboxAuth
}

// forgetGroup aggregates NetboxAuth configs sharing a canonical credential key
// during Forget.
// Original type: remoteplugin.forgetGroup @0x14a37d390 (size=48).
type forgetGroup struct {
	key   string
	auth  *netboxpb.NetboxAuth
	extra []*netboxpb.NetboxAuth
}

// providerCandidate mirrors remoteplugin.candidate @0x14a1524a0 (size=232).
type providerCandidate struct {
	info          PluginAuthProviderInfo
	installedFrom *cortexpb.MarketplaceInstall
}

// claimCandidate mirrors remoteplugin.candidate @0x14a152530 (size=64).
type claimCandidate struct {
	target        remoteTarget
	installedFrom *cortexpb.MarketplaceInstall
}

// Manager coordinates remote catalog plugin sign-in, access token minting,
// remote account syncing, sign-out, and MCP catalog account lookup.
// Original type: remoteplugin.Manager @0x14a8bfca8 (size=160).
type Manager struct {
	client         Client
	fsys           FileSystem
	returnToApp    string
	store          authstore.Store
	now            func() time.Time
	mu             sync.Mutex
	syncMu         sync.Mutex
	asked          map[string]bool
	seenInstalled  map[string]bool
	removed        map[string]bool
	catalogMu      sync.Mutex
	catalog        map[string]catalogEntry
	catalogAt      time.Time
	catalogListing *catalogListing

	// deps holds injectable hooks for un-restored packages and OUT-per-M3.f
	// bundle provenance callbacks.
	deps Deps
}

// Option configures a Manager created by NewManager.
type Option func(*Manager)

// WithStore sets the authstore.Store passed to sandboxproxy operations.
func WithStore(store authstore.Store) Option {
	return func(m *Manager) { m.store = store }
}

// WithNow overrides the clock used for catalog cache TTL checks.
func WithNow(now func() time.Time) Option {
	return func(m *Manager) {
		if now != nil {
			m.now = now
		}
	}
}

// WithDeps configures dependency hooks for standalone wiring and unit testing.
func WithDeps(deps Deps) Option {
	return func(m *Manager) { m.deps = deps }
}

// NewManager constructs a Manager matching the inlined constructor observed in
// language_server.(*Server).remotePluginManager.func1 @0x143ada4a0.
func NewManager(client Client, fsys FileSystem, returnToApp string, opts ...Option) *Manager {
	m := &Manager{
		client:      client,
		fsys:        fsys,
		returnToApp: returnToApp,
		now:         time.Now,
	}
	for _, opt := range opts {
		if opt != nil {
			opt(m)
		}
	}
	return m
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).loadUserConfig @0x14322ab40 pclntab_size=384 conf=high
func (m *Manager) loadUserConfig(ctx context.Context) (*configpb.UserConfig, error) {
	if m.fsys == nil {
		return nil, nil
	}
	cfg, err := m.loadUserConfigDep(ctx)
	if err == nil {
		return cfg, nil
	}
	if errors.Is(err, ErrFSNotExist) || errors.Is(err, os.ErrNotExist) {
		return nil, nil
	}
	return nil, fmt.Errorf("reading user config for remote plugin provenance: %w", err)
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.isTrustedCatalogID @0x14323d6e0 pclntab_size=416 conf=high
func isTrustedCatalogID(pluginID, marketplace, catalogID string) bool {
	if marketplace == "" && catalogID != "" {
		if idx := strings.Index(catalogID, "/"); idx > 0 {
			marketplace = catalogID[:idx]
		}
	}
	if !trustedMarketplaces[marketplace] {
		return false
	}
	return catalogID == marketplace+"/plugin/"+pluginID
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.isValidPluginID @0x14323d880 pclntab_size=128 conf=high
func isValidPluginID(id string) bool {
	if len(id) == 0 || len(id) > 128 {
		return false
	}
	for i := 0; i < len(id); i++ {
		c := id[i]
		isLower := c >= 'a' && c <= 'z'
		isDigit := c >= '0' && c <= '9'
		if i == 0 {
			if !isLower && !isDigit {
				return false
			}
			continue
		}
		if !isLower && !isDigit && c != '-' && c != '_' {
			return false
		}
	}
	return true
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).AccessToken @0x14323d9c0 pclntab_size=640 conf=high
func (m *Manager) AccessToken(ctx context.Context, cred RemoteCredential, forceRefresh bool) (*oauth2.Token, error) {
	resp, err := m.client.GenerateRemoteAgentPluginAccessToken(ctx, cred.PluginID, cred.Account, forceRefresh)
	if err != nil {
		if transientProxyError(err) {
			return nil, fmt.Errorf("%w: %w", ErrRemoteUnavailable, err)
		}
		return nil, err
	}
	tok := &oauth2.Token{
		AccessToken: resp.GetAccessToken(),
		TokenType:   "Bearer",
	}
	if exp := resp.GetExpireTime(); exp != nil {
		tok.Expiry = exp.AsTime()
	}
	return tok, nil
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.transientProxyError @0x14323dc40 pclntab_size=320 conf=high
func transientProxyError(err error) bool {
	var httpErr *utils.HTTPError
	if errors.As(err, &httpErr) {
		return httpErr.StatusCode == http.StatusRequestTimeout ||
			httpErr.StatusCode == http.StatusTooManyRequests ||
			httpErr.StatusCode >= http.StatusInternalServerError
	}
	var netErr net.Error
	if errors.As(err, &netErr) {
		return true
	}
	return errors.Is(err, context.DeadlineExceeded) || errors.Is(err, context.Canceled)
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.remoteErr @0x1432433e0 pclntab_size=256 conf=high
func remoteErr(err error) error {
	if transientProxyError(err) {
		return fmt.Errorf("%w: %w", ErrRemoteUnavailable, err)
	}
	return err
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.Claims.CatalogPlugin @0x14323dd80 pclntab_size=192 conf=high
func (c Claims) CatalogPlugin(auth *netboxpb.NetboxAuth) (string, bool) {
	if auth.GetOauth2().GetProvider() != netboxpb.OAuth2Config_CUSTOM {
		return "", false
	}
	plugin := c[credentialKeyFn(auth)]
	return plugin, plugin != ""
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).Claims @0x14323de40 pclntab_size=128 conf=high
func (m *Manager) Claims(ctx context.Context) (Claims, error) {
	targets, err := m.remoteTargets(ctx)
	if err != nil {
		return nil, err
	}
	return m.catalogClaims(ctx, targets)
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).StartSignIn @0x14323dec0 pclntab_size=320 conf=high
func (m *Manager) StartSignIn(ctx context.Context, catalogPluginID string) (string, error) {
	resp, err := m.startCatalogSignIn(ctx, catalogPluginID, v1mainpb.StartLocalPluginSignInRequest_SIGN_IN_ALWAYS)
	if err != nil {
		return "", err
	}
	if resp.GetAuthorizeUri() == "" {
		return "", fmt.Errorf("the server has no sign-in for %s", catalogPluginID)
	}
	return resp.GetAuthorizeUri(), nil
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).startCatalogSignIn @0x14323e000 pclntab_size=800 conf=high
func (m *Manager) startCatalogSignIn(ctx context.Context, catalogPluginID string, mode v1mainpb.StartLocalPluginSignInRequest_SignInMode) (*v1mainpb.StartLocalPluginSignInResponse, error) {
	req := &v1mainpb.StartLocalPluginSignInRequest{
		CatalogPluginId: catalogPluginID,
		SignInMode:      mode,
		ReturnToApp:     m.returnToApp,
	}
	resp, err := m.client.StartRemoteAgentLocalPluginSignIn(ctx, req)
	if err != nil {
		return nil, fmt.Errorf("connecting to catalog plugin %s on the server: %w", catalogPluginID, err)
	}
	if resp.GetPluginId() != catalogPluginID {
		return nil, fmt.Errorf("the server connects to %s, not to catalog plugin %s", resp.GetPluginId(), catalogPluginID)
	}
	return resp, nil
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).remoteTargets @0x14323e320 pclntab_size=800 conf=high
func (m *Manager) remoteTargets(ctx context.Context) ([]remoteTarget, error) {
	providers, err := m.installedPluginAuthProvidersDep(ctx)
	if err != nil {
		return nil, err
	}
	var targets []remoteTarget
	for _, p := range providers {
		if p.Recipe.Type != "oauth2" {
			continue
		}
		if p.Auth.GetOauth2().GetProvider() != netboxpb.OAuth2Config_CUSTOM {
			continue
		}
		targets = append(targets, remoteTarget{
			plugin: p.Plugin,
			dir:    p.Dir,
			auth:   p.Auth,
		})
	}
	return targets, nil
}

// catalogEntryMatchesInstall mirrors the inlined catalog-entry matching predicate
// observed in RemotePluginIDs, catalogClaims, and MCPCatalogPlugin.
func catalogEntryMatchesInstall(entry catalogEntry, installedFrom *cortexpb.MarketplaceInstall) bool {
	return entry.catalogID == "" ||
		entry.catalogID == installedFrom.GetId() ||
		installedFrom.GetMarketplace() == stagingMarketplace
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).RemotePluginIDs @0x14323e640 pclntab_size=2432 conf=high
func (m *Manager) RemotePluginIDs(ctx context.Context, providers []PluginAuthProviderInfo) (map[string]string, error) {
	hasOAuth2 := false
	for _, p := range providers {
		if p.Type == "oauth2" {
			hasOAuth2 = true
			break
		}
	}
	if !hasOAuth2 {
		return nil, nil
	}

	cfg, err := m.loadUserConfig(ctx)
	if err != nil {
		return nil, err
	}
	catalog := m.warmCatalog()
	verified := make(map[string]bool)
	var candidates []providerCandidate

	for _, p := range providers {
		if p.Type != "oauth2" {
			continue
		}
		pluginCfg, installedFrom, ok := m.trustedInstallDep(cfg, p.Plugin)
		if !ok {
			continue
		}
		if catalog != nil {
			entry, found := catalog[p.Plugin]
			if !found || entry.credentialKey != p.StorageKey || !catalogEntryMatchesInstall(entry, installedFrom) {
				continue
			}
		}
		ok, checked := verified[p.Plugin]
		if !checked {
			if dir, hasDir := m.pluginLiveDirDep(p.Plugin, pluginCfg); hasDir {
				ok, err = m.verifyBundleProvenanceDep(ctx, p.Plugin, dir, installedFrom)
				if err != nil {
					return nil, err
				}
			}
			verified[p.Plugin] = ok
		}
		if !ok {
			continue
		}
		candidates = append(candidates, providerCandidate{
			info:          p,
			installedFrom: installedFrom,
		})
	}

	if len(candidates) == 0 {
		return nil, nil
	}
	if catalog == nil {
		catalog, err = m.catalogKeys(ctx)
		if err != nil {
			return nil, err
		}
	}

	ids := make(map[string]string)
	for _, c := range candidates {
		entry, found := catalog[c.info.Plugin]
		if !found || entry.credentialKey != c.info.StorageKey {
			continue
		}
		if !catalogEntryMatchesInstall(entry, c.installedFrom) {
			continue
		}
		ids[c.info.Plugin] = c.info.Plugin
	}
	return ids, nil
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).warmCatalog @0x14323efc0 pclntab_size=320 conf=high
func (m *Manager) warmCatalog() map[string]catalogEntry {
	m.catalogMu.Lock()
	defer m.catalogMu.Unlock()

	if m.catalog != nil && m.now().Sub(m.catalogAt) < catalogCacheTTL {
		return m.catalog
	}
	return nil
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).catalogKeys @0x14323f100 pclntab_size=2112 conf=high
func (m *Manager) catalogKeys(ctx context.Context) (map[string]catalogEntry, error) {
	m.catalogMu.Lock()
	if m.catalog != nil && m.now().Sub(m.catalogAt) < catalogCacheTTL {
		defer m.catalogMu.Unlock()
		return m.catalog, nil
	}
	if err := ctx.Err(); err != nil {
		m.catalogMu.Unlock()
		return nil, err
	}

	listing := m.catalogListing
	if listing == nil {
		listCtx, cancel := context.WithTimeout(context.WithoutCancel(ctx), catalogListTimeout)
		listing = &catalogListing{
			done:   make(chan struct{}),
			cancel: cancel,
		}
		m.catalogListing = listing
		go m.listCatalog(listCtx, listing)
	}
	listing.waiters++
	m.catalogMu.Unlock()

	select {
	case <-ctx.Done():
		m.catalogMu.Lock()
		listing.waiters--
		last := listing.waiters == 0
		if last {
			if m.catalogListing == listing {
				m.catalogListing = nil
			}
			listing.cancel()
		}
		m.catalogMu.Unlock()
		if last {
			<-listing.done
		}
		return nil, ctx.Err()

	case <-listing.done:
		m.catalogMu.Lock()
		listing.waiters--
		m.catalogMu.Unlock()

		if listing.err != nil {
			m.catalogMu.Lock()
			stale := m.catalog
			m.catalogMu.Unlock()
			if stale != nil {
				log.WarningContextf(ctx, "Listing the server's catalog plugins failed, so the last list is used: %v", listing.err)
				return stale, nil
			}
			return nil, fmt.Errorf("listing the server's catalog plugins: %w", listing.err)
		}
		return listing.catalog, nil
	}
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).listCatalog @0x14323f940 pclntab_size=928 conf=high
func (m *Manager) listCatalog(ctx context.Context, listing *catalogListing) {
	defer listing.cancel()

	plugins, err := m.client.ListRemoteAgentPlugins(ctx, m.returnToApp)
	var catalog map[string]catalogEntry
	if err == nil {
		catalog = make(map[string]catalogEntry)
		for _, p := range plugins {
			credKey := p.GetCredentialKey()
			if credKey == "" {
				continue
			}
			catalog[p.GetPluginId()] = catalogEntry{
				credentialKey: credKey,
				catalogID:     p.GetCatalogId(),
			}
		}
	}

	m.catalogMu.Lock()
	if err == nil {
		m.catalog = catalog
		m.catalogAt = m.now()
	}
	if m.catalogListing == listing {
		m.catalogListing = nil
	}
	listing.catalog = catalog
	listing.err = err
	m.catalogMu.Unlock()

	close(listing.done)
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).catalogClaims @0x14323fce0 pclntab_size=2208 conf=high
func (m *Manager) catalogClaims(ctx context.Context, targets []remoteTarget) (Claims, error) {
	claims := make(Claims)
	if len(targets) == 0 {
		return claims, nil
	}

	cfg, err := m.loadUserConfig(ctx)
	if err != nil {
		return nil, err
	}
	catalog := m.warmCatalog()
	verified := make(map[string]bool)
	var candidates []claimCandidate

	for _, t := range targets {
		_, installedFrom, ok := m.trustedInstallDep(cfg, t.plugin)
		if !ok {
			continue
		}
		if catalog != nil {
			key := m.credentialKeyDep(t.auth)
			entry, found := catalog[t.plugin]
			if !found || entry.credentialKey != key || !catalogEntryMatchesInstall(entry, installedFrom) {
				continue
			}
		}
		ok, checked := verified[t.plugin]
		if !checked {
			ok, err = m.verifyBundleProvenanceDep(ctx, t.plugin, t.dir, installedFrom)
			if err != nil {
				return nil, err
			}
			verified[t.plugin] = ok
		}
		if !ok {
			continue
		}
		candidates = append(candidates, claimCandidate{
			target:        t,
			installedFrom: installedFrom,
		})
	}

	if len(candidates) == 0 {
		return claims, nil
	}
	if catalog == nil {
		catalog, err = m.catalogKeys(ctx)
		if err != nil {
			return nil, err
		}
	}

	for _, c := range candidates {
		key := m.credentialKeyDep(c.target.auth)
		entry, found := catalog[c.target.plugin]
		if !found || entry.credentialKey != key {
			continue
		}
		if !catalogEntryMatchesInstall(entry, c.installedFrom) {
			continue
		}
		if existing, exists := claims[key]; !exists || c.target.plugin < existing {
			claims[key] = c.target.plugin
		}
	}
	return claims, nil
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).localInstallations @0x143240580 pclntab_size=448 conf=high
func (m *Manager) localInstallations(ctx context.Context) (map[string]*v1mainpb.PluginInstallation, error) {
	installs, err := m.client.ListRemoteAgentPluginInstallations(ctx)
	if err != nil {
		return nil, fmt.Errorf("listing the server's plugin installations: %w", err)
	}
	out := make(map[string]*v1mainpb.PluginInstallation)
	for _, inst := range installs {
		// Bit 0 distinguishes LOCAL (1) and BOTH (3) from TARGET_UNSPECIFIED (0) and REMOTE (2).
		if inst.GetTarget()&v1mainpb.PluginInstallation_LOCAL == 0 {
			continue
		}
		if inst.GetCredentialKey() == "" {
			continue
		}
		out[inst.GetPluginId()] = inst
	}
	return out, nil
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).Sync @0x143240da0 pclntab_size=352 conf=high
func (m *Manager) Sync(ctx context.Context) ([]string, error) {
	m.syncMu.Lock()
	defer m.syncMu.Unlock()
	return m.syncLocked(ctx)
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).syncLocked @0x143240f00 pclntab_size=3616 conf=high
func (m *Manager) syncLocked(ctx context.Context) ([]string, error) {
	targets, err := m.remoteTargets(ctx)
	if err != nil {
		return nil, err
	}
	if len(targets) == 0 {
		return nil, nil
	}

	claims, err := m.catalogClaims(ctx, targets)
	if err != nil {
		return nil, err
	}

	var installs map[string]*v1mainpb.PluginInstallation
	if len(claims) > 0 {
		installs, err = m.localInstallations(ctx)
		if err != nil {
			return nil, err
		}
		if m.installClaimedCatalogPluginsDep(ctx, claims, installs) {
			installs, err = m.localInstallations(ctx)
			if err != nil {
				return nil, err
			}
		}
	}

	byKey := make(map[string]*syncGroup)
	var groups []*syncGroup
	for _, t := range targets {
		key := m.credentialKeyDep(t.auth)
		if g, ok := byKey[key]; ok {
			g.extra = append(g.extra, t.auth)
			continue
		}
		g := &syncGroup{
			key:    key,
			plugin: t.plugin,
			auth:   t.auth,
		}
		byKey[key] = g
		groups = append(groups, g)
	}

	var changed []string
	var errs []error
	for _, g := range groups {
		inst := installs[claims[g.key]]
		var pluginID string
		var accounts []string
		if inst.GetCredentialKey() == g.key {
			pluginID = inst.GetPluginId()
			for _, conn := range inst.GetConnections() {
				if conn.GetState() == rapb.PluginConnection_CONNECTED {
					accounts = append(accounts, conn.GetAccount())
				}
			}
		}

		auth := mergeLegacyOAuth2(g.auth, g.extra)
		didChange, err := m.syncRemoteAccountsDep(ctx, auth, pluginID, accounts)
		if err != nil {
			errs = append(errs, fmt.Errorf("syncing the server accounts of %s: %w", g.plugin, err))
			continue
		}
		if didChange {
			changed = append(changed, g.key)
		}
	}

	return changed, errors.Join(errs...)
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.mergeLegacyOAuth2 @0x143241d20 pclntab_size=576 conf=high
func mergeLegacyOAuth2(auth *netboxpb.NetboxAuth, extra []*netboxpb.NetboxAuth) *netboxpb.NetboxAuth {
	var cloned *netboxpb.NetboxAuth
	for _, e := range extra {
		if len(e.GetLegacyOauth2Credentials()) == 0 {
			continue
		}
		if cloned == nil {
			cloned = proto.Clone(auth).(*netboxpb.NetboxAuth)
		}
		eClone := proto.Clone(e).(*netboxpb.NetboxAuth)
		cloned.LegacyOauth2Credentials = append(cloned.LegacyOauth2Credentials, eClone.GetLegacyOauth2Credentials()...)
	}
	if cloned != nil {
		return cloned
	}
	return auth
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).SignOut @0x143241f60 pclntab_size=1280 conf=high
func (m *Manager) SignOut(ctx context.Context, plugin string, auth *netboxpb.NetboxAuth, accountID string) (bool, []string, error) {
	m.syncMu.Lock()
	defer m.syncMu.Unlock()

	accounts, err := m.listAccountsDep(auth)
	if err != nil || len(accounts) == 0 {
		return false, nil, err
	}

	idx := -1
	for i, acc := range accounts {
		var match bool
		if accountID == "" {
			match = acc.Default
		} else {
			match = acc.ID == accountID
		}
		if match {
			idx = i
			break
		}
	}
	if idx < 0 {
		return false, nil, nil
	}

	cred, ok := m.accountRemoteCredentialDep(accounts[idx].StorageKey)
	if !ok {
		return false, nil, nil
	}
	if err := m.client.DisconnectRemoteAgentPlugin(ctx, cred.PluginID, cred.Account); err != nil {
		return true, nil, fmt.Errorf("signing %s out on the server: %w", plugin, err)
	}
	changed, err := m.syncLocked(ctx)
	return true, changed, err
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).Forget @0x143242460 pclntab_size=3968 conf=high
func (m *Manager) Forget(ctx context.Context, auths []*netboxpb.NetboxAuth) error {
	if len(auths) == 0 {
		return nil
	}

	wanted := make(map[string]bool, len(auths))
	for _, a := range auths {
		wanted[m.credentialKeyDep(a)] = true
	}

	m.syncMu.Lock()
	defer m.syncMu.Unlock()

	targets, err := m.remoteTargets(ctx)
	if err != nil {
		return err
	}
	var matching []remoteTarget
	for _, t := range targets {
		if wanted[m.credentialKeyDep(t.auth)] {
			matching = append(matching, t)
		}
	}

	stillActive := make(map[string]bool)
	if len(matching) > 0 {
		cfg, err := m.loadUserConfig(ctx)
		if err != nil {
			return err
		}
		verified := make(map[string]bool)
		for _, t := range matching {
			key := m.credentialKeyDep(t.auth)
			if stillActive[key] {
				continue
			}
			_, installedFrom, ok := m.trustedInstallDep(cfg, t.plugin)
			if !ok {
				continue
			}
			ok, checked := verified[t.plugin]
			if !checked {
				ok, err = m.verifyBundleProvenanceDep(ctx, t.plugin, t.dir, installedFrom)
				if err != nil {
					return err
				}
				verified[t.plugin] = ok
			}
			if !ok {
				continue
			}
			stillActive[key] = true
		}
	}

	byKey := make(map[string]*forgetGroup)
	var groups []*forgetGroup
	for _, a := range auths {
		key := m.credentialKeyDep(a)
		if stillActive[key] {
			continue
		}
		if g, ok := byKey[key]; ok {
			g.extra = append(g.extra, a)
			continue
		}
		g := &forgetGroup{
			key:  key,
			auth: a,
		}
		byKey[key] = g
		groups = append(groups, g)
	}

	var errs []error
	for _, g := range groups {
		auth := mergeLegacyOAuth2(g.auth, g.extra)
		if _, err := m.syncRemoteAccountsDep(ctx, auth, "", nil); err != nil {
			errs = append(errs, fmt.Errorf("signing out the server accounts of %s: %w", g.key, err))
		}
	}
	return errors.Join(errs...)
}

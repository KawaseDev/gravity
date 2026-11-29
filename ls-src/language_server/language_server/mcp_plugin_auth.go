package language_server

import (
	"context"
	"errors"
	"fmt"
	"maps"
	"strings"
	"time"

	"connectrpc.com/connect"
	"golang.org/x/oauth2"

	"lsrestored/cortex/command/sandboxproxy"
	"lsrestored/cortex/utils/authstore"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	netboxpb "lsrestored/gen/third_party/jetski/project_pb/netbox_config_go_proto"
	"lsrestored/internal/shim/log"
	remoteplugin "lsrestored/language_server/remote_plugin"
)

const (
	remoteSignInPollInterval    = 3 * time.Second
	remoteSignInDefaultTimeout  = 10 * time.Minute
	contextProviderSessionTTL   = 5 * time.Minute
)

var (
	errRemoteMCPNotSignedIn = errors.New("remote MCP server not signed in")
	credentialKeyFunc       = defaultCredentialKey
)

func defaultCredentialKey(auth *netboxpb.NetboxAuth) string {
	if auth == nil {
		return ""
	}
	if auth.GetOauth2() != nil {
		return "oauth2:" + auth.GetOauth2().GetClientId()
	}
	if auth.GetHeaderAuth() != nil {
		return "header:" + auth.GetHeaderAuth().GetHeader()
	}
	if auth.GetTokenAuth() != nil {
		return "token:" + auth.GetDelivery()
	}
	if auth.GetBasicAuth() != nil {
		return "basic:" + auth.GetDelivery()
	}
	return auth.GetDelivery()
}

// pluginMcpAuthEnabled checks both feature flags gating plugin-managed MCP OAuth.
// orig: google3/third_party/jetski/language_server/language_server.pluginMcpAuthEnabled @0x143a06fa0 pclntab_size=160 conf=high
func pluginMcpAuthEnabled(fp interface{ IsEnabled(string) bool }) bool {
	if fp == nil {
		return false
	}
	return fp.IsEnabled("enable-plugin-auth") && fp.IsEnabled("enable-mcp-plugin-auth")
}

// watchPluginMcpAuthFlags registers a Mendel update listener (once) to reconcile global plugin MCP servers.
// Folded closures:
//   - (*Server).watchPluginMcpAuthFlags.func1 @0x143ad9f80 (size 64)
//   - (*Server).watchPluginMcpAuthFlags.func2 @0x143ad9ea0 (size 160)
//   - (*Server).watchPluginMcpAuthFlags.func2.1 @0x143ad9f40 (size 64)
//
// orig: google3/third_party/jetski/language_server/language_server.(*Server).watchPluginMcpAuthFlags @0x143a07040 pclntab_size=256 conf=high
func (s *Server) watchPluginMcpAuthFlags() {
	s.pluginMcpAuthWatchOnce.Do(func() {
		if s.mendelStateCache != nil {
			s.mendelStateCache.AddUpdateListener(func() {
				s.checkPluginMcpAuthFlags()
			})
		}
		s.checkPluginMcpAuthFlags()
	})
}

// checkPluginMcpAuthFlags reads the current plugin MCP auth feature gate and syncs if toggled.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).checkPluginMcpAuthFlags @0x143a07140 pclntab_size=224 conf=high
func (s *Server) checkPluginMcpAuthFlags() {
	ctx := s.ctx
	if ctx == nil {
		ctx = context.Background()
	}
	var enabled bool
	if s.featureProviderFactory != nil {
		enabled = pluginMcpAuthEnabled(s.featureProviderFactory.NewProvider(ctx, 0))
	}
	s.syncPluginMcpAuthGate(ctx, enabled)
}

// syncPluginMcpAuthGate triggers global plugin MCP server reconciliation whenever the gate changes.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).syncPluginMcpAuthGate @0x143a07220 pclntab_size=320 conf=high
func (s *Server) syncPluginMcpAuthGate(ctx context.Context, enabled bool) {
	s.pluginMcpAuthMu.Lock()
	changed := !s.pluginMcpAuthSeen || s.pluginMcpAuthOn != enabled
	s.pluginMcpAuthSeen = true
	s.pluginMcpAuthOn = enabled
	s.pluginMcpAuthMu.Unlock()
	if changed && s.reconcileGlobalPluginMcpServersFn != nil {
		s.reconcileGlobalPluginMcpServersFn(ctx)
	}
}

// CompleteMcpOAuth completes a manual/paste MCP OAuth sign-in flow.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).CompleteMcpOAuth @0x143a48c80 pclntab_size=288 conf=high
func (s *Server) CompleteMcpOAuth(ctx context.Context, req *connect.Request[lspb.CompleteMcpOAuthRequest]) (*connect.Response[lspb.CompleteMcpOAuthResponse], error) {
	if s.mcpManager == nil {
		return nil, errors.New("mcp manager not initialized")
	}
	if err := s.mcpManager.CompleteMcpOAuth(ctx, req.Msg.GetServerName(), req.Msg.GetAuthorizationCode()); err != nil {
		return nil, err
	}
	return connect.NewResponse(&lspb.CompleteMcpOAuthResponse{}), nil
}

// DisconnectMcpOAuth disconnects an MCP server's stored OAuth credentials and forgets remote reload state.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).DisconnectMcpOAuth @0x143a48da0 pclntab_size=320 conf=high
func (s *Server) DisconnectMcpOAuth(ctx context.Context, req *connect.Request[lspb.DisconnectMcpOAuthRequest]) (*connect.Response[lspb.DisconnectMcpOAuthResponse], error) {
	if s.mcpManager == nil {
		return nil, errors.New("mcp manager not initialized")
	}
	serverName := req.Msg.GetServerName()
	if err := s.mcpManager.DisconnectMcpOAuth(ctx, serverName, req.Msg.GetAccount()); err != nil {
		return nil, err
	}
	s.forgetRemoteMcpReload(serverName)
	return connect.NewResponse(&lspb.DisconnectMcpOAuthResponse{}), nil
}

// StartMcpOAuthSignIn starts an OAuth sign-in flow for an MCP server.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).StartMcpOAuthSignIn @0x143a48ee0 pclntab_size=352 conf=high
func (s *Server) StartMcpOAuthSignIn(ctx context.Context, req *connect.Request[lspb.StartMcpOAuthSignInRequest]) (*connect.Response[lspb.StartMcpOAuthSignInResponse], error) {
	if s.mcpManager == nil {
		return nil, errors.New("mcp manager not initialized")
	}
	authURL, mode, err := s.startMcpOAuthSignIn(ctx, req.Msg.GetServerName(), req.Msg.GetMode())
	if err != nil {
		return nil, err
	}
	return connect.NewResponse(&lspb.StartMcpOAuthSignInResponse{
		AuthUrl: authURL,
		Mode:    mode,
	}), nil
}

// startMcpOAuthSignIn delegates to mcpManager and schedules background server reload on sign-in completion.
// Folded closure: (*Server).startMcpOAuthSignIn.func1 @0x143adf7c0 (size 160).
// orig: google3/third_party/jetski/language_server/language_server.(*Server).startMcpOAuthSignIn @0x143a49040 pclntab_size=416 conf=high
func (s *Server) startMcpOAuthSignIn(ctx context.Context, serverName string, mode lspb.PluginAuthSignInMode) (string, lspb.PluginAuthSignInMode, error) {
	return s.mcpManager.StartMcpOAuthSignIn(ctx, serverName, mode, func() {
		if s.reloadMcpServerInBackgroundFn != nil {
			s.reloadMcpServerInBackgroundFn(serverName)
		}
	})
}

// JetboxSubscribeToOAuthState is unsupported in external builds.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).JetboxSubscribeToOAuthState @0x143a76760 pclntab_size=96 conf=high
func (s *Server) JetboxSubscribeToOAuthState(_ context.Context, _ *connect.Request[lspb.JetboxSubscribeToOAuthStateRequest], _ *connect.ServerStream[lspb.JetboxSubscribeToOAuthStateResponse]) error {
	return errors.New("JetboxSubscribeToOAuthState not supported in external builds")
}

func (s *Server) forgetRemoteMcpReload(serverName string) {
	s.remoteMcpReloadMu.Lock()
	delete(s.remoteMcpReloadedFor, serverName)
	s.remoteMcpReloadGen++
	s.remoteMcpReloadMu.Unlock()
}

// beginRemoteSignIn registers a pending sign-in channel for baseKey, returning the channel.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).beginRemoteSignIn @0x143a0e1a0 pclntab_size=384 conf=high
func (s *Server) beginRemoteSignIn(baseKey string) chan struct{} {
	ch := make(chan struct{})
	s.remotePluginSignInMu.Lock()
	defer s.remotePluginSignInMu.Unlock()
	if s.remotePluginSignInPending == nil {
		s.remotePluginSignInPending = make(map[string]chan struct{})
	}
	s.remotePluginSignInPending[baseKey] = ch
	return ch
}

// finishRemoteSignIn closes and removes any pending remote sign-in channels for the given baseKeys.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).finishRemoteSignIn @0x143a0e320 pclntab_size=288 conf=high
func (s *Server) finishRemoteSignIn(baseKeys []string) {
	s.remotePluginSignInMu.Lock()
	defer s.remotePluginSignInMu.Unlock()
	for _, key := range baseKeys {
		if ch, ok := s.remotePluginSignInPending[key]; ok {
			delete(s.remotePluginSignInPending, key)
			close(ch)
		}
	}
}

// clearRemoteSignIn removes baseKey's pending channel only if it matches ch.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).clearRemoteSignIn @0x143a0e440 pclntab_size=288 conf=high
func (s *Server) clearRemoteSignIn(baseKey string, ch chan struct{}) {
	s.remotePluginSignInMu.Lock()
	defer s.remotePluginSignInMu.Unlock()
	if cur, ok := s.remotePluginSignInPending[baseKey]; ok && cur == ch {
		delete(s.remotePluginSignInPending, baseKey)
	}
}

// isCurrentRemoteSignIn reports whether ch is still the active pending sign-in channel for baseKey.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).isCurrentRemoteSignIn @0x143a0e560 pclntab_size=256 conf=high
func (s *Server) isCurrentRemoteSignIn(baseKey string, ch chan struct{}) bool {
	s.remotePluginSignInMu.Lock()
	defer s.remotePluginSignInMu.Unlock()
	cur, ok := s.remotePluginSignInPending[baseKey]
	return ok && cur == ch
}

// pluginSignInsPending returns the set of storage base keys with pending local or remote sign-ins.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).pluginSignInsPending @0x143a0e660 pclntab_size=320 conf=high
func (s *Server) pluginSignInsPending() map[string]bool {
	out := make(map[string]bool)
	s.remotePluginSignInMu.Lock()
	for k := range s.remotePluginSignInPending {
		out[k] = true
	}
	s.remotePluginSignInMu.Unlock()
	return out
}

// clearPluginSignInError clears cached sign-in error state for a plugin credential storage key.
// orig: google3/third_party/jetski/language_server/language_server.clearPluginSignInError @0x143a0e7a0 pclntab_size=192 conf=high
func clearPluginSignInError(_ string) {
	// Delegates to sandboxproxy signInBroker.clearLastError when exposed; no-op if no error recorded.
}

// waitForRemoteSignIn polls remote plugin credentials every 3s until ch closes, timeout elapses, or ctx cancels.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).waitForRemoteSignIn @0x143a0e860 pclntab_size=800 conf=high
func (s *Server) waitForRemoteSignIn(ctx context.Context, baseKey string, ch chan struct{}, timeout time.Duration) bool {
	defer s.clearRemoteSignIn(baseKey, ch)
	if timeout <= 0 {
		timeout = remoteSignInDefaultTimeout
	}
	timer := time.NewTimer(timeout)
	defer timer.Stop()
	ticker := time.NewTicker(remoteSignInPollInterval)
	defer ticker.Stop()

	for {
		select {
		case <-ch:
			return true
		case <-ctx.Done():
			return false
		case <-timer.C:
			return false
		case <-ticker.C:
			if !s.isCurrentRemoteSignIn(baseKey, ch) {
				select {
				case <-ch:
					return true
				default:
					return false
				}
			}
			s.syncRemotePluginCredentials(ctx)
			select {
			case <-ch:
				return true
			default:
			}
		}
	}
}

func (s *Server) syncRemotePluginCredentials(ctx context.Context) {
	mgr := s.remotePluginCreds
	if mgr == nil {
		return
	}
	changed, err := mgr.Sync(ctx)
	if err != nil {
		return
	}
	if len(changed) > 0 {
		s.finishRemoteSignIn(changed)
	}
}

// syncRemoteSignInsOf synchronizes remote plugin credentials for a plugin (deduplicated via singleflight).
// Folded closure: (*Server).syncRemoteSignInsOf.func3 @0x143ada620 (size 128).
// orig: google3/third_party/jetski/language_server/language_server.(*Server).syncRemoteSignInsOf @0x143a0da60 pclntab_size=800 conf=high
func (s *Server) syncRemoteSignInsOf(ctx context.Context, plugin string) {
	if s.remotePluginCreds == nil {
		return
	}
	ch := s.remotePluginListSync.DoChan(plugin, func() (any, error) {
		s.syncRemotePluginCredentials(ctx)
		return nil, nil
	})
	select {
	case <-ctx.Done():
	case <-ch:
	}
}

// remotePluginAuths returns the auth configs of plugin that are claimed by the remote plugin manager.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).remotePluginAuths @0x143a0eb80 pclntab_size=1344 conf=high
func (s *Server) remotePluginAuths(ctx context.Context, plugin string) []*netboxpb.NetboxAuth {
	if s.remotePluginCreds == nil || s.describePluginAuthFn == nil {
		return nil
	}
	claims, err := s.remotePluginCreds.Claims(ctx)
	if err != nil || len(claims) == 0 {
		return nil
	}
	entries, err := s.describePluginAuthFn(ctx, plugin)
	if err != nil {
		log.WarningContextf(ctx, "Listing the auth providers of plugin %s failed: %v", plugin, err)
		return nil
	}
	var out []*netboxpb.NetboxAuth
	for _, e := range entries {
		if e.Auth != nil {
			if _, ok := claims.CatalogPlugin(e.Auth); ok {
				out = append(out, e.Auth)
			}
		}
	}
	return out
}

// syncRemoteMcpSignIns runs a deduplicated remote MCP sign-in check.
// Folded closure: (*Server).syncRemoteMcpSignIns.func1 @0x143ada820 (size 128).
// orig: google3/third_party/jetski/language_server/language_server.(*Server).syncRemoteMcpSignIns @0x143a10200 pclntab_size=384 conf=high
func (s *Server) syncRemoteMcpSignIns(ctx context.Context) {
	if s.remotePluginCreds == nil {
		return
	}
	ch := s.remotePluginListSync.DoChan("mcp", func() (any, error) {
		if s.catalogMcpServersFn == nil {
			return nil, nil
		}
		servers := s.catalogMcpServersFn(ctx, "")
		plugins := make(map[string]string, len(servers))
		for _, srv := range servers {
			if srv.GetRemotePluginId() != "" {
				plugins[srv.GetServerName()] = srv.GetRemotePluginId()
			}
		}
		if len(plugins) == 0 {
			return nil, nil
		}
		accounts, err := s.remotePluginCreds.MCPAccountsAll(ctx, plugins)
		if err != nil {
			return nil, err
		}
		for serverName, signIn := range accounts {
			if signIn.Account != "" && s.reloadMcpServerInBackgroundFn != nil {
				s.remoteMcpReloadMu.Lock()
				if s.remoteMcpReloadedFor == nil {
					s.remoteMcpReloadedFor = make(map[string]string)
				}
				prev := s.remoteMcpReloadedFor[serverName]
				if prev != signIn.Account {
					s.remoteMcpReloadedFor[serverName] = signIn.Account
					s.remoteMcpReloadMu.Unlock()
					s.reloadMcpServerInBackgroundFn(serverName)
					continue
				}
				s.remoteMcpReloadMu.Unlock()
			}
		}
		return nil, nil
	})
	select {
	case <-ctx.Done():
	case <-ch:
	}
}

// initRemoteMcpOAuth registers remoteMcpOAuth on mcpManager and triggers initial catalog MCP reload.
// Folded closures: (*Server).initRemoteMcpOAuth.func1 @0x143adabc0 (size 448).
// orig: google3/third_party/jetski/language_server/language_server.(*Server).initRemoteMcpOAuth @0x143a110a0 pclntab_size=544 conf=high
func (s *Server) initRemoteMcpOAuth() {
	if s.mcpManager == nil {
		return
	}
	s.mcpManager.SetRemoteOAuth(remoteMcpOAuth{s: s})
	if s.remotePluginCreds == nil {
		return
	}

	s.remoteMcpInitMu.Lock()
	if s.remoteMcpInitStopped {
		s.remoteMcpInitMu.Unlock()
		return
	}
	baseCtx := s.ctx
	if baseCtx == nil {
		baseCtx = context.Background()
	}
	ctx, cancel := context.WithTimeout(baseCtx, 30*time.Second)
	s.remoteMcpInitCancel = cancel
	s.remoteMcpInitWG.Add(1)
	s.remoteMcpInitMu.Unlock()

	go func() {
		defer s.remoteMcpInitWG.Done()
		defer cancel()
		if s.catalogMcpServersFn == nil || s.reloadMcpServerInBackgroundFn == nil {
			return
		}
		for _, srv := range s.catalogMcpServersFn(ctx, "") {
			if srv.GetKeptOnServer() && srv.GetServerName() != "" {
				s.reloadMcpServerInBackgroundFn(srv.GetServerName())
			}
		}
	}()
}

// catalogPlugin resolves the catalog plugin ID and server URL for an MCP server if backed by remote_plugin.
// orig: google3/third_party/jetski/language_server/language_server.remoteMcpOAuth.catalogPlugin @0x143a0f240 pclntab_size=224 conf=high
func (r remoteMcpOAuth) catalogPlugin(ctx context.Context, spec *cortexpb.McpServerSpec) (catalogPluginID, serverURL string, ok bool) {
	if r.s == nil || r.s.remotePluginCreds == nil || spec == nil || r.s.mcpServerPluginFn == nil {
		return "", "", false
	}
	plugin, srvURL, found := r.s.mcpServerPluginFn(ctx, spec.GetServerName())
	if !found {
		return "", "", false
	}
	if srvURL == "" {
		srvURL = spec.GetServerUrl()
	}
	catID, ok, err := r.s.remotePluginCreds.MCPCatalogPlugin(ctx, plugin, srvURL)
	if err != nil || !ok {
		return "", "", false
	}
	return catID, srvURL, true
}

// Handles reports whether spec is managed via remote MCP OAuth.
// orig: google3/third_party/jetski/language_server/language_server.remoteMcpOAuth.Handles @0x143a0f320 pclntab_size=96 conf=high
func (r remoteMcpOAuth) Handles(ctx context.Context, spec *cortexpb.McpServerSpec) bool {
	_, _, ok := r.catalogPlugin(ctx, spec)
	return ok
}

// AccessToken retrieves an OAuth access token for a remote-managed MCP server.
// orig: google3/third_party/jetski/language_server/language_server.remoteMcpOAuth.AccessToken @0x143a0f380 pclntab_size=480 conf=high
func (r remoteMcpOAuth) AccessToken(ctx context.Context, spec *cortexpb.McpServerSpec, forceRefresh bool) (*oauth2.Token, error) {
	catID, srvURL, ok := r.catalogPlugin(ctx, spec)
	if !ok {
		return nil, errRemoteMCPNotSignedIn
	}
	tok, err := r.s.remotePluginCreds.MCPAccessToken(ctx, catID, srvURL, forceRefresh)
	if err != nil {
		if errors.Is(err, authstore.ErrNotFound) {
			return nil, fmt.Errorf("%w: %w", errRemoteMCPNotSignedIn, err)
		}
		return nil, err
	}
	return tok, nil
}

// StartSignIn begins remote OAuth sign-in for a catalog MCP server.
// orig: google3/third_party/jetski/language_server/language_server.remoteMcpOAuth.StartSignIn @0x143a0f560 pclntab_size=320 conf=high
func (r remoteMcpOAuth) StartSignIn(ctx context.Context, spec *cortexpb.McpServerSpec, force bool) (string, error) {
	catID, _, ok := r.catalogPlugin(ctx, spec)
	if !ok {
		return "", fmt.Errorf("MCP server %s doesn't sign in through the server", spec.GetServerName())
	}
	return r.s.remotePluginCreds.StartMCPSignIn(ctx, catID, force)
}

// SignOut disconnects remote OAuth credentials for a catalog MCP server.
// orig: google3/third_party/jetski/language_server/language_server.remoteMcpOAuth.SignOut @0x143a0f6a0 pclntab_size=288 conf=high
func (r remoteMcpOAuth) SignOut(ctx context.Context, spec *cortexpb.McpServerSpec) error {
	catID, _, ok := r.catalogPlugin(ctx, spec)
	if !ok {
		return fmt.Errorf("MCP server %s doesn't sign in through the server", spec.GetServerName())
	}
	return r.s.remotePluginCreds.SignOutCatalogPlugin(ctx, catID)
}

// ListPluginAuthProviders lists auth providers and account connection states for installed plugins.
// Folded goroutine wrapper: (*Server).ListPluginAuthProviders.gowrap1 @0x143ae63e0 (size 64).
// orig: google3/third_party/jetski/language_server/language_server.(*Server).ListPluginAuthProviders @0x143a8e6c0 pclntab_size=3328 conf=high
func (s *Server) ListPluginAuthProviders(ctx context.Context, req *connect.Request[lspb.ListPluginAuthProvidersRequest]) (*connect.Response[lspb.ListPluginAuthProvidersResponse], error) {
	plugin := req.Msg.GetPlugin()
	if req.Msg.GetSyncRemoteSignIns() {
		s.syncRemoteSignInsOf(ctx, plugin)
		go s.syncRemoteMcpSignIns(s.postAuthContext(ctx))
	}

	var entries []PluginAuthCatalogEntry
	if s.describePluginAuthFn != nil {
		var err error
		entries, err = s.describePluginAuthFn(ctx, plugin)
		if err != nil {
			return nil, err
		}
	}

	var claims remoteplugin.Claims
	if s.remotePluginCreds != nil {
		claims, _ = s.remotePluginCreds.Claims(ctx)
	}
	pending := s.pluginSignInsPending()
	store, _ := authstore.NewPluginAuthStore()
	if store != nil {
		if pinned, err := authstore.PinnedScope(store); err == nil {
			store = pinned
		}
	}

	providers := make([]*lspb.PluginAuthProvider, 0, len(entries))
	for _, e := range entries {
		p := &lspb.PluginAuthProvider{
			Plugin:            e.Plugin,
			Provider:          e.Provider,
			Type:              e.Type,
			Domains:           e.Domains,
			Scopes:            e.Scopes,
			StorageKey:        e.StorageKey,
			Clis:              e.CLIs,
			Optional:          e.Optional,
			Description:       e.Description,
			SetupInstructions: e.SetupInstructions,
			SetupUrl:          e.SetupURL,
			SignInPending:     pending[e.StorageKey],
		}
		if e.Auth != nil && claims != nil {
			if catID, ok := claims.CatalogPlugin(e.Auth); ok {
				p.KeptOnServer = true
				p.RemotePluginId = catID
			}
		}
		if e.Auth != nil && store != nil {
			if accounts, err := sandboxproxy.ListAccounts(e.Auth, store); err == nil && len(accounts) > 0 {
				p.Connected = true
				for _, acc := range accounts {
					reason, blocked := sandboxproxy.NeedsAuthState(acc.StorageKey, store)
					p.Accounts = append(p.Accounts, &lspb.PluginAuthAccount{
						AccountId:       acc.ID,
						Alias:           acc.Alias,
						Identity:        acc.Identity,
						NeedsAuth:       blocked,
						NeedsAuthReason: reason,
						IsDefault:       acc.Default,
						Label:           acc.Label,
					})
					if acc.Default {
						p.Identity = acc.Identity
						p.NeedsAuth = blocked
						p.NeedsAuthReason = reason
					}
				}
			}
		}
		providers = append(providers, p)
	}

	var catalogMcp []*lspb.CatalogPluginMcpServer
	if s.catalogMcpServersFn != nil {
		catalogMcp = s.catalogMcpServersFn(ctx, plugin)
	}
	return connect.NewResponse(&lspb.ListPluginAuthProvidersResponse{
		Providers:         providers,
		CatalogMcpServers: catalogMcp,
	}), nil
}

// SignInPluginAuthProvider completes sign-in for a plugin auth provider (local secret/OAuth, unbound MCP, or remote proxy).
// Folded goroutine wrapper: (*Server).SignInPluginAuthProvider.gowrap1 @0x143ae6420 (size 64).
// orig: google3/third_party/jetski/language_server/language_server.(*Server).SignInPluginAuthProvider @0x143a8f3c0 pclntab_size=1728 conf=high
func (s *Server) SignInPluginAuthProvider(ctx context.Context, req *connect.Request[lspb.SignInPluginAuthProviderRequest]) (*connect.Response[lspb.SignInPluginAuthProviderResponse], error) {
	plugin := req.Msg.GetPlugin()
	provider := req.Msg.GetProvider()

	if s.unboundPluginMcpServerFn != nil {
		if serverName, ok := s.unboundPluginMcpServerFn(ctx, plugin, provider); ok {
			return s.signInUnboundPluginMcpServer(ctx, serverName, req.Msg.GetSecret())
		}
	}

	if s.lookupPluginAuthProviderFn == nil {
		return nil, connect.NewError(connect.CodeNotFound, fmt.Errorf("plugin auth provider %s/%s not found", plugin, provider))
	}
	authCfg, err := s.lookupPluginAuthProviderFn(ctx, plugin, provider)
	if err != nil {
		return nil, err
	}

	if s.remotePluginCreds != nil {
		if claims, err := s.remotePluginCreds.Claims(ctx); err == nil {
			if catID, ok := claims.CatalogPlugin(authCfg); ok {
				if req.Msg.GetSecret() != "" {
					return nil, fmt.Errorf("%s/%s signs in through the remote agent proxy, which completes the sign-in itself; start the sign-in again instead of pasting a code", plugin, provider)
				}
				return s.signInPluginThroughRemote(ctx, plugin, provider, catID, authCfg)
			}
		}
	}

	accountID := req.Msg.GetAccountId()
	if req.Msg.GetAddAccount() && accountID == "" {
		store, err := authstore.NewPluginAuthStore()
		if err != nil {
			return nil, err
		}
		accountID, err = sandboxproxy.NewAccountID(authCfg, store)
		if err != nil {
			return nil, err
		}
	}

	resolvedAccount, err := sandboxproxy.SignIn(authCfg, req.Msg.GetSecret(), accountID, nil)
	if err != nil {
		return nil, err
	}
	key := credentialKeyFunc(authCfg)
	if s.resetContextProvidersWithCredFn != nil {
		s.resetContextProvidersWithCredFn(key)
	}
	if s.reloadPluginMcpServersWithCredFn != nil {
		go s.reloadPluginMcpServersWithCredFn(key)
	}
	return connect.NewResponse(&lspb.SignInPluginAuthProviderResponse{
		Connected: true,
		AccountId: resolvedAccount,
	}), nil
}

// SignOutPluginAuthProvider disconnects a plugin auth provider account (unbound MCP, remote, and/or local store).
// Folded goroutine wrapper: (*Server).SignOutPluginAuthProvider.gowrap1 @0x143ae6460 (size 64).
// orig: google3/third_party/jetski/language_server/language_server.(*Server).SignOutPluginAuthProvider @0x143a8fa80 pclntab_size=1664 conf=high
func (s *Server) SignOutPluginAuthProvider(ctx context.Context, req *connect.Request[lspb.SignOutPluginAuthProviderRequest]) (*connect.Response[lspb.SignOutPluginAuthProviderResponse], error) {
	plugin := req.Msg.GetPlugin()
	provider := req.Msg.GetProvider()

	if s.unboundPluginMcpServerFn != nil {
		if serverName, ok := s.unboundPluginMcpServerFn(ctx, plugin, provider); ok {
			if s.mcpManager != nil {
				if err := s.mcpManager.DisconnectMcpOAuth(ctx, serverName, req.Msg.GetAccountId()); err != nil {
					return nil, err
				}
			}
			s.forgetRemoteMcpReload(serverName)
			if s.reloadMcpServerInBackgroundFn != nil {
				s.reloadMcpServerInBackgroundFn(serverName)
			}
			return connect.NewResponse(&lspb.SignOutPluginAuthProviderResponse{}), nil
		}
	}

	if s.lookupPluginAuthProviderFn == nil {
		return nil, connect.NewError(connect.CodeNotFound, fmt.Errorf("plugin auth provider %s/%s not found", plugin, provider))
	}
	authCfg, err := s.lookupPluginAuthProviderFn(ctx, plugin, provider)
	if err != nil {
		return nil, err
	}

	if s.remotePluginCreds != nil {
		handled, changed, err := s.remotePluginCreds.SignOut(ctx, plugin, authCfg, req.Msg.GetAccountId())
		if err != nil {
			return nil, err
		}
		if handled {
			s.finishRemoteSignIn(changed)
			return connect.NewResponse(&lspb.SignOutPluginAuthProviderResponse{}), nil
		}
	}

	key := credentialKeyFunc(authCfg)
	clearPluginSignInError(key)
	if err := sandboxproxy.SignOut(authCfg, req.Msg.GetAccountId()); err != nil {
		return nil, err
	}
	if s.resetContextProvidersWithCredFn != nil {
		s.resetContextProvidersWithCredFn(key)
	}
	if s.reloadPluginMcpServersWithCredFn != nil {
		go s.reloadPluginMcpServersWithCredFn(key)
	}
	return connect.NewResponse(&lspb.SignOutPluginAuthProviderResponse{}), nil
}

// SetDefaultPluginAuthAccount updates the default account slot for a plugin auth provider.
// Folded goroutine wrapper: (*Server).SetDefaultPluginAuthAccount.gowrap1 @0x143ae64a0 (size 64).
// orig: google3/third_party/jetski/language_server/language_server.(*Server).SetDefaultPluginAuthAccount @0x143a90100 pclntab_size=1088 conf=high
func (s *Server) SetDefaultPluginAuthAccount(ctx context.Context, req *connect.Request[lspb.SetDefaultPluginAuthAccountRequest]) (*connect.Response[lspb.SetDefaultPluginAuthAccountResponse], error) {
	if s.lookupPluginAuthProviderFn == nil {
		return nil, connect.NewError(connect.CodeNotFound, fmt.Errorf("plugin auth provider %s/%s not found", req.Msg.GetPlugin(), req.Msg.GetProvider()))
	}
	authCfg, err := s.lookupPluginAuthProviderFn(ctx, req.Msg.GetPlugin(), req.Msg.GetProvider())
	if err != nil {
		return nil, err
	}
	if err := sandboxproxy.SetDefaultAccount(authCfg, req.Msg.GetAccountId()); err != nil {
		if errors.Is(err, authstore.ErrNotFound) {
			return nil, connect.NewError(connect.CodeNotFound, err)
		}
		return nil, err
	}
	key := credentialKeyFunc(authCfg)
	if s.resetContextProvidersWithCredFn != nil {
		s.resetContextProvidersWithCredFn(key)
	}
	if s.reloadPluginMcpServersWithCredFn != nil {
		go s.reloadPluginMcpServersWithCredFn(key)
	}
	return connect.NewResponse(&lspb.SetDefaultPluginAuthAccountResponse{}), nil
}

// SetPluginAuthAccountLabel updates the human-readable label (e.g. "work", "personal") on an account slot.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).SetPluginAuthAccountLabel @0x143a90540 pclntab_size=896 conf=high
func (s *Server) SetPluginAuthAccountLabel(ctx context.Context, req *connect.Request[lspb.SetPluginAuthAccountLabelRequest]) (*connect.Response[lspb.SetPluginAuthAccountLabelResponse], error) {
	if s.lookupPluginAuthProviderFn == nil {
		return nil, connect.NewError(connect.CodeNotFound, fmt.Errorf("plugin auth provider %s/%s not found", req.Msg.GetPlugin(), req.Msg.GetProvider()))
	}
	authCfg, err := s.lookupPluginAuthProviderFn(ctx, req.Msg.GetPlugin(), req.Msg.GetProvider())
	if err != nil {
		return nil, err
	}
	if err := sandboxproxy.SetAccountLabel(authCfg, req.Msg.GetAccountId(), req.Msg.GetLabel()); err != nil {
		if errors.Is(err, authstore.ErrNotFound) {
			return nil, connect.NewError(connect.CodeNotFound, err)
		}
		return nil, err
	}
	return connect.NewResponse(&lspb.SetPluginAuthAccountLabelResponse{}), nil
}

// StartPluginAuthSignIn starts an OAuth sign-in flow for a plugin auth provider and returns the authorization URL.
// Folded goroutine wrapper: (*Server).StartPluginAuthSignIn.gowrap1 @0x143ae64e0 (size 64).
// orig: google3/third_party/jetski/language_server/language_server.(*Server).StartPluginAuthSignIn @0x143a908c0 pclntab_size=2592 conf=high
func (s *Server) StartPluginAuthSignIn(ctx context.Context, req *connect.Request[lspb.StartPluginAuthSignInRequest]) (*connect.Response[lspb.StartPluginAuthSignInResponse], error) {
	plugin := req.Msg.GetPlugin()
	provider := req.Msg.GetProvider()

	if s.unboundPluginMcpServerFn != nil {
		if serverName, ok := s.unboundPluginMcpServerFn(ctx, plugin, provider); ok {
			authURL, mode, err := s.startMcpOAuthSignIn(ctx, serverName, req.Msg.GetMode())
			if err != nil {
				return nil, err
			}
			return connect.NewResponse(&lspb.StartPluginAuthSignInResponse{
				AuthUrl: authURL,
				Mode:    mode,
			}), nil
		}
	}

	if s.lookupPluginAuthProviderFn == nil {
		return nil, connect.NewError(connect.CodeNotFound, fmt.Errorf("plugin auth provider %s/%s not found", plugin, provider))
	}
	authCfg, err := s.lookupPluginAuthProviderFn(ctx, plugin, provider)
	if err != nil {
		return nil, err
	}

	if s.remotePluginCreds != nil {
		if claims, err := s.remotePluginCreds.Claims(ctx); err == nil {
			if catID, ok := claims.CatalogPlugin(authCfg); ok {
				authURL, err := s.startRemoteSignInAndSync(ctx, catID, authCfg)
				if err != nil {
					return nil, err
				}
				return connect.NewResponse(&lspb.StartPluginAuthSignInResponse{
					AuthUrl: authURL,
					Mode:    lspb.PluginAuthSignInMode_PLUGIN_AUTH_SIGN_IN_MODE_REDIRECT,
				}), nil
			}
		}
	}

	accountID := req.Msg.GetAccountId()
	store, _ := authstore.NewPluginAuthStore()
	if req.Msg.GetAddAccount() && accountID == "" && store != nil {
		accountID, err = sandboxproxy.NewAccountID(authCfg, store)
		if err != nil {
			return nil, err
		}
	}

	var opts []sandboxproxy.SignInOption
	if sandboxproxy.IsGoogleAuth(authCfg) && s.activeUserEmailFn != nil {
		if email := s.activeUserEmailFn(ctx); email != "" {
			if store == nil {
				opts = append(opts, sandboxproxy.WithExpectedEmail(email))
			} else if accounts, err := sandboxproxy.ListAccounts(authCfg, store); err != nil || len(accounts) == 0 {
				opts = append(opts, sandboxproxy.WithExpectedEmail(email))
			}
		}
	}

	authURL, resolvedAccount, doneCh, err := sandboxproxy.StartOAuthSignIn(authCfg, accountID, req.Msg.GetMode(), opts...)
	if err != nil {
		return nil, err
	}
	key := credentialKeyFunc(authCfg)
	if s.reloadPluginMcpServersWhenDoneFn != nil {
		go s.reloadPluginMcpServersWhenDoneFn(key, doneCh)
	}
	resolvedMode := req.Msg.GetMode()
	if doneCh != nil {
		resolvedMode = lspb.PluginAuthSignInMode_PLUGIN_AUTH_SIGN_IN_MODE_REDIRECT
	} else if resolvedMode == lspb.PluginAuthSignInMode_PLUGIN_AUTH_SIGN_IN_MODE_UNSPECIFIED {
		resolvedMode = lspb.PluginAuthSignInMode_PLUGIN_AUTH_SIGN_IN_MODE_PASTE
	}
	return connect.NewResponse(&lspb.StartPluginAuthSignInResponse{
		AuthUrl:   authURL,
		AccountId: resolvedAccount,
		Mode:      resolvedMode,
	}), nil
}

// signInUnboundPluginMcpServer completes OAuth for a plugin-contributed MCP server not bound to a NetboxAuth rule.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).signInUnboundPluginMcpServer @0x143a914a0 pclntab_size=480 conf=high
func (s *Server) signInUnboundPluginMcpServer(ctx context.Context, serverName, authCode string) (*connect.Response[lspb.SignInPluginAuthProviderResponse], error) {
	if s.mcpManager == nil {
		return nil, errors.New("mcp manager not initialized")
	}
	if err := s.mcpManager.CompleteMcpOAuth(ctx, serverName, authCode); err != nil {
		return nil, err
	}
	if s.reloadMcpServerInBackgroundFn != nil {
		s.reloadMcpServerInBackgroundFn(serverName)
	}
	return connect.NewResponse(&lspb.SignInPluginAuthProviderResponse{Connected: true}), nil
}

// startRemoteSignIn initiates a remote plugin OAuth sign-in and registers its pending completion channel.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).startRemoteSignIn @0x143a91680 pclntab_size=352 conf=high
func (s *Server) startRemoteSignIn(ctx context.Context, catalogPluginID string, authCfg *netboxpb.NetboxAuth) (string, chan struct{}, error) {
	baseKey := credentialKeyFunc(authCfg)
	if s.remotePluginCreds == nil {
		return "", nil, remoteplugin.ErrDependencyUnwired
	}
	authURL, err := s.remotePluginCreds.StartSignIn(ctx, catalogPluginID)
	if err != nil {
		return "", nil, err
	}
	clearPluginSignInError(baseKey)
	ch := s.beginRemoteSignIn(baseKey)
	return authURL, ch, nil
}

// startRemoteSignInAndSync starts a remote plugin sign-in and spawns waitForRemoteSignIn in the background.
// Folded goroutine wrapper: (*Server).startRemoteSignInAndSync.gowrap1 @0x143ae6520 (size 64).
// orig: google3/third_party/jetski/language_server/language_server.(*Server).startRemoteSignInAndSync @0x143a917e0 pclntab_size=448 conf=high
func (s *Server) startRemoteSignInAndSync(ctx context.Context, catalogPluginID string, authCfg *netboxpb.NetboxAuth) (string, error) {
	authURL, ch, err := s.startRemoteSignIn(ctx, catalogPluginID, authCfg)
	if err != nil {
		return "", err
	}
	baseKey := credentialKeyFunc(authCfg)
	go s.waitForRemoteSignIn(s.postAuthContext(ctx), baseKey, ch, remoteSignInDefaultTimeout)
	return authURL, nil
}

// signInPluginThroughRemote starts remote sign-in, opens the browser, and blocks until synced or timed out.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).signInPluginThroughRemote @0x143a919a0 pclntab_size=960 conf=high
func (s *Server) signInPluginThroughRemote(ctx context.Context, plugin, provider, catalogPluginID string, authCfg *netboxpb.NetboxAuth) (*connect.Response[lspb.SignInPluginAuthProviderResponse], error) {
	authURL, ch, err := s.startRemoteSignIn(ctx, catalogPluginID, authCfg)
	if err != nil {
		return nil, err
	}
	baseKey := credentialKeyFunc(authCfg)
	label := plugin + "/" + provider
	if s.openBrowserFn != nil {
		if err := s.openBrowserFn(authURL); err != nil {
			log.WarningContextf(ctx, "Could not open the browser to sign in to %s: %v; visit %s", label, err, authURL)
		}
	}
	if !s.waitForRemoteSignIn(ctx, baseKey, ch, remoteSignInDefaultTimeout) {
		return nil, fmt.Errorf("the sign-in to %s did not complete", label)
	}
	return connect.NewResponse(&lspb.SignInPluginAuthProviderResponse{Connected: true}), nil
}

// ---- Context Provider Auth Resolution & Caching (M3.f) ----

// contextProviderAuthSpecKey produces the cache key "<pluginDir>\x00<cmd0>".
// orig: google3/third_party/jetski/language_server/language_server.contextProviderAuthSpecKey @0x1439f4840 pclntab_size=192 conf=high
func contextProviderAuthSpecKey(p *DiscoveredContextProvider) string {
	if p == nil {
		return ""
	}
	var dir, cmd0 string
	if p.PluginDir != nil {
		dir = p.PluginDir.RawPath()
	}
	if len(p.Command) > 0 {
		cmd0 = p.Command[0]
	}
	return dir + "\x00" + cmd0
}

// pluginAuthProviderFromRuleName strips a leading "<plugin>/" prefix from ruleName using
// the plugin's logical name, directory basename, or pre-'@' basename.
// orig: google3/third_party/jetski/language_server/language_server.pluginAuthProviderFromRuleName @0x1439f4b40 pclntab_size=512 conf=high
func pluginAuthProviderFromRuleName(p *DiscoveredContextProvider, ruleName string) string {
	if ruleName == "" {
		return ""
	}
	var dirBase, dirBaseNoVer string
	if p != nil && p.PluginDir != nil {
		dirBase = p.PluginDir.Name()
		if idx := strings.LastIndex(dirBase, "@"); idx > 0 {
			dirBaseNoVer = dirBase[:idx]
		}
	}
	var pluginName string
	if p != nil {
		pluginName = p.PluginName
	}
	prefixes := [3]string{pluginName, dirBase, dirBaseNoVer}
	for _, pfx := range prefixes {
		if pfx == "" {
			continue
		}
		if strings.HasPrefix(ruleName, pfx+"/") {
			return ruleName[len(pfx)+1:]
		}
	}
	return ruleName
}

// buildContextProviderAuthSpec builds a contextProviderAuthSpec from a loaded NetboxConfig.
// orig: google3/third_party/jetski/language_server/language_server.buildContextProviderAuthSpec @0x1439f4d40 pclntab_size=448 conf=high
func buildContextProviderAuthSpec(p *DiscoveredContextProvider, cfg *netboxpb.NetboxConfig, loadErr error) contextProviderAuthSpec {
	if loadErr != nil {
		return contextProviderAuthSpec{loadErr: loadErr}
	}
	if cfg == nil || p == nil || len(p.Command) == 0 {
		return contextProviderAuthSpec{}
	}
	cli := p.Command[0]
	rules, err := sandboxproxy.MatchingCLIRules(cfg, cli)
	if err != nil {
		return contextProviderAuthSpec{loadErr: err}
	}
	if cli == "" || len(rules) == 0 {
		return contextProviderAuthSpec{}
	}
	provider := pluginAuthProviderFromRuleName(p, rules[0].Name)
	return contextProviderAuthSpec{
		cfg:      cfg,
		cli:      cli,
		rules:    rules,
		provider: provider,
	}
}

// contextProviderAuthSpec resolves and caches the plugin auth spec for a discovered context provider.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).contextProviderAuthSpec @0x1439f4f00 pclntab_size=1024 conf=high
func (s *Server) contextProviderAuthSpec(ctx context.Context, gen uint64, p *DiscoveredContextProvider) contextProviderAuthSpec {
	if p == nil || p.PluginDir == nil || p.PluginDir.IsZero() {
		return contextProviderAuthSpec{}
	}
	specKey := contextProviderAuthSpecKey(p)
	if spec, ok := s.contextProviders.lookupAuthSpec(gen, specKey); ok {
		return spec
	}
	dirKey := p.PluginDir.RawPath()
	cfg, loadErr, ok := s.contextProviders.lookupPluginAuth(gen, dirKey)
	if !ok {
		if s.loadPluginAuthConfigFn != nil {
			cfg, loadErr = s.loadPluginAuthConfigFn(ctx, p.PluginDir)
		}
		if ctx.Err() == nil {
			s.contextProviders.cachePluginAuth(gen, dirKey, cfg, loadErr)
		}
	}
	spec := buildContextProviderAuthSpec(p, cfg, loadErr)
	if ctx.Err() == nil {
		s.contextProviders.cacheAuthSpec(gen, specKey, spec)
	}
	return spec
}

// resolveContextProviderAuth resolves CLI auth environment variables for a context provider,
// using the 5m per-user-scope session cache when available.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).resolveContextProviderAuth @0x1439f5300 pclntab_size=2496 conf=high
func (s *Server) resolveContextProviderAuth(ctx context.Context, p *DiscoveredContextProvider) (resolvedContextProviderAuth, *contextProviderAuthFailure) {
	if s.featureProviderFactory == nil || !s.featureProviderFactory.NewProvider(ctx, 0).IsEnabled("enable-plugin-auth") {
		return resolvedContextProviderAuth{}, nil
	}
	gen := s.contextProviders.generation()
	spec := s.contextProviderAuthSpec(ctx, gen, p)
	if spec.loadErr != nil {
		return resolvedContextProviderAuth{}, &contextProviderAuthFailure{reason: spec.loadErr.Error()}
	}
	if spec.cli == "" || len(spec.rules) == 0 {
		return resolvedContextProviderAuth{}, nil
	}

	userScope, hasScope := authstore.UserScope()
	var dirPath string
	if p != nil && p.PluginDir != nil {
		dirPath = p.PluginDir.RawPath()
	}
	sessionKey := userScope + "\x00" + dirPath + "\x00" + spec.cli
	res := resolvedContextProviderAuth{
		gen:          gen,
		userScope:    userScope,
		hasUserScope: hasScope,
		sessionKey:   sessionKey,
		provider:     spec.provider,
		spec:         spec,
	}

	if hasScope {
		if prov, env, ok := s.contextProviders.lookupAuthSession(gen, sessionKey); ok {
			res.authenticated = true
			res.provider = prov
			res.env = env
			return res, nil
		}
	}

	store, err := s.contextProviders.openAuthStore(spec.cfg)
	if err != nil {
		return res, &contextProviderAuthFailure{reason: err.Error()}
	}
	env, err := sandboxproxy.CLIEnvForRules(ctx, spec.rules, store, spec.cli, "")
	if err != nil {
		if name, _, ok := sandboxproxy.SignInTarget(err); ok && name != "" {
			res.provider = pluginAuthProviderFromRuleName(p, name)
		}
		return res, &contextProviderAuthFailure{reason: sandboxproxy.AuthErrorReason(err)}
	}
	if len(env) == 0 {
		return resolvedContextProviderAuth{}, nil
	}

	res.authenticated = true
	res.env = env
	if hasScope && ctx.Err() == nil {
		if curScope, curHas := authstore.UserScope(); curHas && curScope == userScope {
			s.contextProviders.putAuthSession(gen, sessionKey, res.provider, env)
		}
	}
	return res, nil
}

func (r *contextProviderRegistry) generation() uint64 {
	r.mu.Lock()
	defer r.mu.Unlock()
	return r.gen
}

func (r *contextProviderRegistry) nowTime() time.Time {
	if r.now != nil {
		return r.now()
	}
	return time.Now()
}

func (r *contextProviderRegistry) openAuthStore(cfg *netboxpb.NetboxConfig) (authstore.Store, error) {
	if r.newAuthStore != nil {
		return r.newAuthStore(cfg)
	}
	return sandboxproxy.NewAuthStore(cfg)
}

// lookupPluginAuth returns a cached NetboxConfig for dirKey if generation matches.
// orig: google3/third_party/jetski/language_server/language_server.(*contextProviderRegistry).lookupPluginAuth @0x1439f8740 pclntab_size=416 conf=high
func (r *contextProviderRegistry) lookupPluginAuth(gen uint64, dirKey string) (*netboxpb.NetboxConfig, error, bool) {
	r.mu.Lock()
	defer r.mu.Unlock()
	if r.closed || r.gen != gen || r.authCacheGen != gen {
		return nil, nil, false
	}
	e, ok := r.pluginAuth[dirKey]
	return e.cfg, e.err, ok
}

// cachePluginAuth stores a loaded NetboxConfig for dirKey under generation gen.
// orig: google3/third_party/jetski/language_server/language_server.(*contextProviderRegistry).cachePluginAuth @0x1439f88e0 pclntab_size=544 conf=high
func (r *contextProviderRegistry) cachePluginAuth(gen uint64, dirKey string, cfg *netboxpb.NetboxConfig, err error) {
	r.mu.Lock()
	defer r.mu.Unlock()
	if r.closed || r.gen != gen {
		return
	}
	if r.authCacheGen != gen {
		r.authCacheGen = gen
		r.pluginAuth = nil
		r.authSpecs = nil
	}
	if r.pluginAuth == nil {
		r.pluginAuth = make(map[string]cachedPluginAuthConfig)
	}
	r.pluginAuth[dirKey] = cachedPluginAuthConfig{cfg: cfg, err: err}
}

// lookupAuthSpec returns a cached contextProviderAuthSpec if generation matches.
// orig: google3/third_party/jetski/language_server/language_server.(*contextProviderRegistry).lookupAuthSpec @0x1439f8b00 pclntab_size=544 conf=high
func (r *contextProviderRegistry) lookupAuthSpec(gen uint64, specKey string) (contextProviderAuthSpec, bool) {
	r.mu.Lock()
	defer r.mu.Unlock()
	if r.closed || r.gen != gen || r.authCacheGen != gen {
		return contextProviderAuthSpec{}, false
	}
	spec, ok := r.authSpecs[specKey]
	return spec, ok
}

// cacheAuthSpec stores a contextProviderAuthSpec under generation gen.
// orig: google3/third_party/jetski/language_server/language_server.(*contextProviderRegistry).cacheAuthSpec @0x1439f8d20 pclntab_size=512 conf=high
func (r *contextProviderRegistry) cacheAuthSpec(gen uint64, specKey string, spec contextProviderAuthSpec) {
	r.mu.Lock()
	defer r.mu.Unlock()
	if r.closed || r.gen != gen {
		return
	}
	if r.authCacheGen != gen {
		r.authCacheGen = gen
		r.pluginAuth = nil
		r.authSpecs = nil
	}
	if r.authSpecs == nil {
		r.authSpecs = make(map[string]contextProviderAuthSpec)
	}
	r.authSpecs[specKey] = spec
}

// lookupAuthSession returns a cloned cached auth env map if present and unexpired.
// orig: google3/third_party/jetski/language_server/language_server.(*contextProviderRegistry).lookupAuthSession @0x1439f9080 pclntab_size=864 conf=high
func (r *contextProviderRegistry) lookupAuthSession(gen uint64, sessionKey string) (string, map[string]string, bool) {
	now := r.nowTime()
	r.mu.Lock()
	defer r.mu.Unlock()
	if r.closed || r.gen != gen || r.authSessionsGen != gen {
		return "", nil, false
	}
	sess, ok := r.authSessions[sessionKey]
	if !ok {
		return "", nil, false
	}
	if !now.Before(sess.expiresAt) {
		delete(r.authSessions, sessionKey)
		return "", nil, false
	}
	return sess.provider, maps.Clone(sess.env), true
}

// putAuthSession caches a cloned auth env map with a 5-minute TTL.
// orig: google3/third_party/jetski/language_server/language_server.(*contextProviderRegistry).putAuthSession @0x1439f93e0 pclntab_size=768 conf=high
func (r *contextProviderRegistry) putAuthSession(gen uint64, sessionKey, provider string, env map[string]string) {
	now := r.nowTime()
	r.mu.Lock()
	defer r.mu.Unlock()
	if r.closed || r.gen != gen {
		return
	}
	if r.authSessionsGen != gen {
		r.authSessionsGen = gen
		r.authSessions = nil
	}
	if r.authSessions == nil {
		r.authSessions = make(map[string]cachedContextProviderAuthSession)
	}
	r.authSessions[sessionKey] = cachedContextProviderAuthSession{
		provider:  provider,
		env:       maps.Clone(env),
		expiresAt: now.Add(contextProviderSessionTTL),
	}
}

// evictAuthSession removes a cached auth session for sessionKey if generation matches.
// orig: google3/third_party/jetski/language_server/language_server.(*contextProviderRegistry).evictAuthSession @0x1439f96e0 pclntab_size=288 conf=high
func (r *contextProviderRegistry) evictAuthSession(gen uint64, sessionKey string) {
	r.mu.Lock()
	defer r.mu.Unlock()
	if r.closed || r.gen != gen || r.authSessionsGen != gen {
		return
	}
	delete(r.authSessions, sessionKey)
}

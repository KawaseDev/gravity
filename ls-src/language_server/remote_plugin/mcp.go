package remoteplugin

import (
	"context"
	"errors"
	"fmt"

	"golang.org/x/oauth2"

	v1mainpb "lsrestored/gen/google/gca/aicode/v1main_remote_agent_proxy_go_proto"
	rapb "lsrestored/gen/third_party/jetski/remote_agent_proxy_pb/remote_agent_proxy_go_proto"
	"lsrestored/internal/shim/log"
)

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).MCPCatalogPlugin @0x1432434e0 pclntab_size=1408 conf=high
func (m *Manager) MCPCatalogPlugin(ctx context.Context, plugin, serverURL string) (string, bool, error) {
	if plugin == "" || serverURL == "" {
		return "", false, nil
	}

	m.mu.Lock()
	isRemoved := m.removed[plugin]
	m.mu.Unlock()
	if isRemoved {
		return "", false, nil
	}

	cfg, err := m.loadUserConfig(ctx)
	if err != nil {
		return "", false, err
	}
	pluginCfg, installedFrom, ok := m.trustedInstallDep(cfg, plugin)
	if !ok {
		return "", false, nil
	}
	dir, hasDir := m.pluginLiveDirDep(plugin, pluginCfg)
	if !hasDir {
		return "", false, nil
	}

	catalog := m.warmCatalog()
	if catalog != nil {
		entry, found := catalog[plugin]
		if !found || entry.credentialKey != m.mcpOAuthKeyDep(serverURL) || !catalogEntryMatchesInstall(entry, installedFrom) {
			return "", false, nil
		}
	}

	ok, err = m.verifyBundleProvenanceDep(ctx, plugin, dir, installedFrom)
	if err != nil || !ok {
		return "", false, err
	}

	if catalog == nil {
		catalog, err = m.catalogKeys(ctx)
		if err != nil {
			return "", false, err
		}
	}

	entry, found := catalog[plugin]
	if !found || entry.credentialKey != m.mcpOAuthKeyDep(serverURL) || !catalogEntryMatchesInstall(entry, installedFrom) {
		return "", false, nil
	}
	return plugin, true, nil
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).MCPAccessToken @0x143243a60 pclntab_size=224 conf=high
func (m *Manager) MCPAccessToken(ctx context.Context, catalogPluginID, serverURL string, forceRefresh bool) (*oauth2.Token, error) {
	account, err := m.mcpAccount(ctx, catalogPluginID, serverURL)
	if err != nil {
		return nil, err
	}
	return m.AccessToken(ctx, RemoteCredential{
		PluginID: catalogPluginID,
		Account:  account,
	}, forceRefresh)
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).MCPAccountsAll @0x143243b40 pclntab_size=1952 conf=high
func (m *Manager) MCPAccountsAll(ctx context.Context, plugins map[string]string) (map[string]MCPSignIn, error) {
	seenBefore := make(map[string]bool)
	askedBefore := make(map[string]bool)
	for plugin := range plugins {
		seen, asked := m.installState(plugin)
		seenBefore[plugin] = seen
		askedBefore[plugin] = asked
	}

	installs, err := m.localInstallations(ctx)
	if err != nil {
		return nil, remoteErr(err)
	}

	out := make(map[string]MCPSignIn)
	for plugin, serverURL := range plugins {
		var inst *v1mainpb.PluginInstallation
		var err error
		if found, ok := installs[plugin]; ok {
			m.sawInstalled(plugin)
			inst = found
		} else {
			if m.missing(plugin, seenBefore[plugin]) && askedBefore[plugin] {
				out[plugin] = MCPSignIn{}
				continue
			}
			inst, err = m.localInstallation(ctx, plugin)
		}

		if errors.Is(err, ErrNotSignedIn) {
			out[plugin] = MCPSignIn{}
			continue
		}
		if err != nil {
			continue
		}

		out[plugin] = MCPSignIn{}
		var connected []string
		for _, conn := range inst.GetConnections() {
			if conn.GetState() == rapb.PluginConnection_CONNECTED {
				connected = append(connected, conn.GetAccount())
			}
		}
		if len(connected) == 0 {
			continue
		}
		if inst.GetCredentialKey() != m.mcpOAuthKeyDep(serverURL) {
			continue
		}
		out[plugin] = MCPSignIn{
			SignedIn: true,
			Account:  connected[0],
		}
	}
	return out, nil
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).mcpAccount @0x1432442e0 pclntab_size=672 conf=high
func (m *Manager) mcpAccount(ctx context.Context, catalogPluginID, serverURL string) (string, error) {
	inst, err := m.localInstallation(ctx, catalogPluginID)
	if err != nil {
		return "", err
	}
	var connected []string
	for _, conn := range inst.GetConnections() {
		if conn.GetState() == rapb.PluginConnection_CONNECTED {
			connected = append(connected, conn.GetAccount())
		}
	}
	if len(connected) == 0 || inst.GetCredentialKey() != m.mcpOAuthKeyDep(serverURL) {
		return "", ErrNotSignedIn
	}
	return connected[0], nil
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).localInstallation @0x143244580 pclntab_size=1280 conf=high
func (m *Manager) localInstallation(ctx context.Context, catalogPluginID string) (*v1mainpb.PluginInstallation, error) {
	seen, asked := m.installState(catalogPluginID)

	installs, err := m.localInstallations(ctx)
	if err != nil {
		return nil, remoteErr(err)
	}
	if inst, ok := installs[catalogPluginID]; ok {
		m.sawInstalled(catalogPluginID)
		return inst, nil
	}

	if m.missing(catalogPluginID, seen) {
		if asked {
			return nil, ErrNotSignedIn
		}
		installs, err = m.localInstallations(ctx)
		if err != nil {
			return nil, remoteErr(err)
		}
		if inst, ok := installs[catalogPluginID]; ok {
			m.sawInstalled(catalogPluginID)
			return inst, nil
		}
		return nil, ErrNotSignedIn
	}

	if _, err := m.startCatalogSignIn(ctx, catalogPluginID, v1mainpb.StartLocalPluginSignInRequest_SIGN_IN_NEVER); err != nil {
		log.WarningContextf(ctx, "Installing catalog plugin %s for local clients on the server failed: %v", catalogPluginID, err)
		if transientProxyError(err) {
			return nil, remoteErr(err)
		}
	}

	m.mu.Lock()
	if m.asked == nil {
		m.asked = make(map[string]bool)
	}
	m.asked[catalogPluginID] = true
	m.mu.Unlock()

	installs, err = m.localInstallations(ctx)
	if err != nil {
		return nil, remoteErr(err)
	}
	if inst, ok := installs[catalogPluginID]; ok {
		m.sawInstalled(catalogPluginID)
		return inst, nil
	}
	return nil, ErrNotSignedIn
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).installState @0x143244a80 pclntab_size=320 conf=high
func (m *Manager) installState(plugin string) (seen, asked bool) {
	m.mu.Lock()
	defer m.mu.Unlock()
	asked = m.asked[plugin]
	seen = m.seenInstalled[plugin]
	return seen, asked
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).missing @0x143244bc0 pclntab_size=384 conf=high
func (m *Manager) missing(plugin string, seenBefore bool) bool {
	m.mu.Lock()
	defer m.mu.Unlock()
	if seenBefore {
		if m.removed == nil {
			m.removed = make(map[string]bool)
		}
		m.removed[plugin] = true
	}
	return m.asked[plugin]
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).sawInstalled @0x143244d40 pclntab_size=384 conf=high
func (m *Manager) sawInstalled(plugin string) {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.asked == nil {
		m.asked = make(map[string]bool)
	}
	if m.seenInstalled == nil {
		m.seenInstalled = make(map[string]bool)
	}
	m.asked[plugin] = true
	m.seenInstalled[plugin] = true
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).StartMCPSignIn @0x143244ec0 pclntab_size=768 conf=high
func (m *Manager) StartMCPSignIn(ctx context.Context, catalogPluginID string, force bool) (string, error) {
	m.mu.Lock()
	isRemoved := m.removed[catalogPluginID]
	m.mu.Unlock()
	if isRemoved {
		return "", fmt.Errorf("%s was removed for local clients on the server", catalogPluginID)
	}

	mode := v1mainpb.StartLocalPluginSignInRequest_SIGN_IN_IF_NOT_YET
	if force {
		mode = v1mainpb.StartLocalPluginSignInRequest_SIGN_IN_ALWAYS
	}
	resp, err := m.startCatalogSignIn(ctx, catalogPluginID, mode)
	if err != nil {
		return "", remoteErr(err)
	}
	if resp.GetAuthorizeUri() == "" {
		if !force && resp.GetConnected() {
			return "", nil
		}
		return "", fmt.Errorf("the server has no sign-in for %s", catalogPluginID)
	}
	return resp.GetAuthorizeUri(), nil
}

// orig: google3/third_party/jetski/language_server/remote_plugin/remoteplugin.(*Manager).SignOutCatalogPlugin @0x1432451c0 pclntab_size=1600 conf=high
func (m *Manager) SignOutCatalogPlugin(ctx context.Context, catalogPluginID string) error {
	installs, err := m.localInstallations(ctx)
	if err != nil {
		return remoteErr(err)
	}
	inst, ok := installs[catalogPluginID]
	if !ok {
		return nil
	}

	seen := make(map[string]bool)
	var errs []error
	for _, conn := range inst.GetConnections() {
		account := conn.GetAccount()
		if seen[account] {
			continue
		}
		seen[account] = true
		if err := m.client.DisconnectRemoteAgentPlugin(ctx, catalogPluginID, account); err != nil {
			errs = append(errs, fmt.Errorf("signing %s out of %s on the server: %w", account, catalogPluginID, remoteErr(err)))
		}
	}
	return errors.Join(errs...)
}

package mcp

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"slices"
	"sync"
	"sync/atomic"
	"time"

	"cloud.google.com/go/compute/metadata"
	"golang.org/x/oauth2"
	"golang.org/x/oauth2/google"

	"lsrestored/cortex/utils/authstore"
	"lsrestored/cortex/utils/mcp/oauth"
	cortex_pb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	"lsrestored/internal/shim/log"
)

const (
	oauthCallbackURL  = "https://antigravity.google/oauth-callback"
	clientMetadataURL = "https://antigravity.google/oauth/client-metadata.json"
	oauthClientName   = "Google Antigravity"
	cloudPlatformScope = "https://www.googleapis.com/auth/cloud-platform"

	remoteCallTimeout        = 30 * time.Second
	signInFlowTimeout        = 10 * time.Minute
)

var (
	// findDefaultCredentials matches funcval global @0x14c7511a8 -> google.FindDefaultCredentials.
	findDefaultCredentials = google.FindDefaultCredentials
	// remoteSignInPollInterval matches duration global @0x14abe9940 (3s).
	remoteSignInPollInterval = 3 * time.Second
)

// sessionConfig holds auth token source and extra HTTP headers applied to an MCP session.
// Original type size=24: tokenSource +0x00, extraHeaders +0x10.
type sessionConfig struct {
	tokenSource  oauth2.TokenSource
	extraHeaders map[string]string
}

type sessionOption func(*sessionConfig)

// pendingOAuth tracks an in-progress OAuth authorization code + PKCE flow for an MCP server.
// Original type size=136: ServerURL +0x00, AuthURL +0x10, CodeVerifier +0x20, State +0x30,
// TokenURL +0x40, ClientID +0x50, ClientSecret +0x60, RedirectURL +0x70, AuthStyle +0x80.
type pendingOAuth struct {
	ServerURL    string
	AuthURL      string
	CodeVerifier string
	State        string
	TokenURL     string
	ClientID     string
	ClientSecret string
	RedirectURL  string
	AuthStyle    oauth2.AuthStyle
}

// remoteSignInWait tracks an in-flight background poller for a remote OAuth sign-in.
// Original type size=8: cancel +0x00.
type remoteSignInWait struct {
	cancel context.CancelFunc
}

// remoteTokenSource fetches fresh access tokens from a RemoteOAuth provider.
// Original type size=24: remote +0x00, spec +0x10.
type remoteTokenSource struct {
	remote RemoteOAuth
	spec   *cortex_pb.McpServerSpec
}

// oauthManager coordinates local, loopback-redirect, paste, and remote OAuth flows
// as well as credential stores for MCP servers.
// Original type size=144: mu +0x00, tokenStore +0x08, pluginAuthStore +0x10,
// pendingOAuth +0x20, challenges +0x28, loopback +0x30, redirectEnabled +0x70,
// remote +0x78, awaitingRemote +0x88.
type oauthManager struct {
	mu              sync.Mutex
	tokenStore      *tokenStore
	pluginAuthStore authstore.Store
	pendingOAuth    map[string]*pendingOAuth
	challenges      map[string]string
	loopback        oauth.LoopbackServer
	redirectEnabled atomic.Bool
	remote          RemoteOAuth
	awaitingRemote  map[string]*remoteSignInWait
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.discoverOAuthConfig @0x141b41a40 pclntab_size=1408 conf=high
func discoverOAuthConfig(
	ctx context.Context,
	serverURL string,
	prm *oauth.ProtectedResourceMetadata,
	clientID, clientSecret string,
	loopbackCallbackURL string,
) (*oauth2.Config, string, error) {
	if len(prm.AuthorizationServers) == 0 {
		return nil, "", fmt.Errorf("PRM for %s has no authorization servers", serverURL)
	}

	issuer := prm.AuthorizationServers[0]
	asMeta, err := oauth.DiscoverAuthServerMetadata(ctx, oauthHTTPClient, issuer)
	if err != nil {
		return nil, "", fmt.Errorf("auth server metadata discovery failed: %w", err)
	}

	var redirectURL string
	if clientID != "" {
		redirectURL = oauthCallbackURL
	} else if pre := findPreRegisteredClient(serverURL, issuer); pre != nil {
		clientID = pre.clientID
		clientSecret = pre.clientSecret
		redirectURL = oauthCallbackURL
	} else if asMeta.ClientIDMetadataDocumentSupported {
		clientID = clientMetadataURL
		redirectURL = oauthCallbackURL
	} else if asMeta.RegistrationEndpoint != "" {
		regResp, regRedirect, err := registerDynamicClient(ctx, asMeta, loopbackCallbackURL)
		if err != nil {
			return nil, "", fmt.Errorf("dynamic client registration failed: %w", err)
		}
		clientID = regResp.ClientID
		clientSecret = regResp.ClientSecret
		redirectURL = regRedirect
	} else {
		return nil, "", errOAuthClientIDRequired
	}

	authStyle := oauth2.AuthStyleInParams
	if clientSecret != "" {
		for _, method := range asMeta.TokenEndpointAuthMethodsSupported {
			if method == "client_secret_basic" {
				authStyle = oauth2.AuthStyleInHeader
				break
			}
			if method == "client_secret_post" {
				authStyle = oauth2.AuthStyleInParams
				break
			}
		}
	}

	scopes := oauth.SelectScopes(prm.ScopesSupported, asMeta.ScopesSupported)
	cfg := &oauth2.Config{
		ClientID:     clientID,
		ClientSecret: clientSecret,
		Endpoint: oauth2.Endpoint{
			AuthURL:   asMeta.AuthorizationEndpoint,
			TokenURL:  asMeta.TokenEndpoint,
			AuthStyle: authStyle,
		},
		RedirectURL: redirectURL,
		Scopes:      scopes,
	}
	return cfg, issuer, nil
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.registerDynamicClient @0x141b41fc0 pclntab_size=2432 conf=high
func registerDynamicClient(
	ctx context.Context,
	asMeta *oauth.AuthServerMetadata,
	loopbackCallbackURL string,
) (*oauth.ClientRegistrationResponse, string, error) {
	buildGrantTypes := func() []string {
		grantTypes := []string{"authorization_code"}
		if slices.Contains(asMeta.GrantTypesSupported, "refresh_token") {
			grantTypes = append(grantTypes, "refresh_token")
		}
		return grantTypes
	}

	if loopbackCallbackURL != "" {
		attempts := [][]string{
			{loopbackCallbackURL, oauthCallbackURL},
			{loopbackCallbackURL},
		}
		for _, redirectURIs := range attempts {
			meta := &oauth.ClientRegistrationMetadata{
				RedirectURIs:            redirectURIs,
				TokenEndpointAuthMethod: "none",
				GrantTypes:              buildGrantTypes(),
				ResponseTypes:           []string{"code"},
				ClientName:              oauthClientName,
				ApplicationType:         "native",
			}
			regResp, err := oauth.RegisterClient(ctx, oauthHTTPClient, asMeta.RegistrationEndpoint, meta)
			if err == nil {
				return regResp, loopbackCallbackURL, nil
			}
			var regErr *oauth.RegistrationError
			if !errors.As(err, &regErr) || regErr.StatusCode != http.StatusBadRequest {
				return nil, "", err
			}
			log.InfoContextf(ctx, "Registration with redirect URIs %v was rejected: %v", redirectURIs, err)
		}
	}

	meta := &oauth.ClientRegistrationMetadata{
		RedirectURIs:            []string{oauthCallbackURL},
		TokenEndpointAuthMethod: "none",
		GrantTypes:              buildGrantTypes(),
		ResponseTypes:           []string{"code"},
		ClientName:              oauthClientName,
	}
	regResp, err := oauth.RegisterClient(ctx, oauthHTTPClient, asMeta.RegistrationEndpoint, meta)
	if err != nil {
		return nil, "", err
	}
	return regResp, oauthCallbackURL, nil
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.newPendingOAuth @0x141b42940 pclntab_size=1504 conf=high
func newPendingOAuth(
	ctx context.Context,
	serverURL string,
	prm *oauth.ProtectedResourceMetadata,
	clientID, clientSecret string,
	loopbackCallbackURL string,
) (*pendingOAuth, error) {
	cfg, issuer, err := discoverOAuthConfig(ctx, serverURL, prm, clientID, clientSecret, loopbackCallbackURL)
	if err != nil {
		return nil, err
	}

	verifier := oauth2.GenerateVerifier()
	var stateBytes [16]byte
	if _, err := rand.Read(stateBytes[:]); err != nil {
		return nil, fmt.Errorf("failed to generate state: %w", err)
	}
	state := hex.EncodeToString(stateBytes[:])

	opts := []oauth2.AuthCodeOption{
		oauth2.S256ChallengeOption(verifier),
		oauth2.SetAuthURLParam("resource", oauth.CanonicalResourceURI(serverURL)),
	}
	if oauth.NormalizeURL(issuer) == googleAccountsIssuer {
		opts = append(opts,
			oauth2.SetAuthURLParam("access_type", "offline"),
			oauth2.SetAuthURLParam("prompt", "consent"),
		)
	}
	authURL := cfg.AuthCodeURL(state, opts...)

	return &pendingOAuth{
		ServerURL:    serverURL,
		AuthURL:      authURL,
		CodeVerifier: verifier,
		State:        state,
		TokenURL:     cfg.Endpoint.TokenURL,
		ClientID:     cfg.ClientID,
		ClientSecret: cfg.ClientSecret,
		RedirectURL:  cfg.RedirectURL,
		AuthStyle:    cfg.Endpoint.AuthStyle,
	}, nil
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.exchangeCodeForToken @0x141b42f20 pclntab_size=576 conf=high
func exchangeCodeForToken(ctx context.Context, pending *pendingOAuth, code string) (*oauth2.Token, error) {
	cfg := &oauth2.Config{
		ClientID:     pending.ClientID,
		ClientSecret: pending.ClientSecret,
		Endpoint: oauth2.Endpoint{
			TokenURL:  pending.TokenURL,
			AuthStyle: pending.AuthStyle,
		},
		RedirectURL: pending.RedirectURL,
	}
	resource := oauth.CanonicalResourceURI(pending.ServerURL)
	return cfg.Exchange(
		ctx,
		code,
		oauth2.VerifierOption(pending.CodeVerifier),
		oauth2.SetAuthURLParam("resource", resource),
	)
}

// Folded artifacts: adcOption.func1 @0x141b5c1c0 (256).
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.adcOption @0x141b43160 pclntab_size=544 conf=high
func adcOption() (sessionOption, error) {
	creds, err := findDefaultCredentials(context.Background(), cloudPlatformScope)
	if err != nil {
		return nil, err
	}
	if _, err := creds.TokenSource.Token(); err != nil {
		var notDefined *metadata.NotDefinedError
		if errors.As(err, &notDefined) {
			return nil, fmt.Errorf("GCE metadata token not defined. This usually means Application Default Credentials (ADC) are missing. Please run 'gcloud auth application-default login' on your workstation.: %w", err)
		}
		return nil, err
	}

	var quotaProject string
	if len(creds.JSON) > 0 {
		var parsed struct {
			QuotaProjectID string `json:"quota_project_id"`
		}
		if err := json.Unmarshal(creds.JSON, &parsed); err == nil {
			quotaProject = parsed.QuotaProjectID
		}
	}

	return func(cfg *sessionConfig) {
		cfg.tokenSource = creds.TokenSource
		if quotaProject != "" {
			if cfg.extraHeaders == nil {
				cfg.extraHeaders = make(map[string]string)
			}
			cfg.extraHeaders["x-goog-user-project"] = quotaProject
		}
	}, nil
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*oauthManager).storeFor @0x141b437e0 pclntab_size=256 conf=high
func (m *oauthManager) storeFor(spec *cortex_pb.McpServerSpec) (credentialStore, error) {
	if pluginName := spec.GetPluginName(); pluginName != "" {
		pts := &pluginTokenStore{
			secrets: m.pluginAuthStore,
			legacy:  m.tokenStore,
			prefix:  "mcp-oauth:" + pluginName + ":",
		}
		pinned, err := pts.pinned()
		if err != nil {
			return nil, err
		}
		return pinned, nil
	}
	return m.tokenStore, nil
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.newOAuthManager @0x141b438e0 pclntab_size=448 conf=high
func newOAuthManager(ts *tokenStore) *oauthManager {
	pluginStore, err := newPluginAuthStore()
	if err != nil {
		log.Warningf("Plugin auth credentials will not be available: %v", err)
	}
	return &oauthManager{
		tokenStore:      ts,
		pluginAuthStore: pluginStore,
		pendingOAuth:    make(map[string]*pendingOAuth),
		challenges:      make(map[string]string),
	}
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*oauthManager).discoverAndSetPendingOAuth @0x141b43aa0 pclntab_size=1248 conf=high
func (m *oauthManager) discoverAndSetPendingOAuth(ctx context.Context, spec *cortex_pb.McpServerSpec, wwwAuth string) string {
	var clientID, clientSecret string
	if oauthCfg := spec.GetOauth(); oauthCfg != nil {
		clientID = oauthCfg.GetClientId()
		clientSecret = oauthCfg.GetClientSecret()
	}

	m.setChallenge(spec.GetServerName(), wwwAuth)
	if authURL := m.reusablePendingAuthURL(spec.GetServerName(), spec.GetServerUrl(), clientID); authURL != "" {
		return authURL
	}

	prm := oauth.DiscoverProtectedResourceMetadata(ctx, oauthHTTPClient, spec.GetServerUrl(), wwwAuth)
	if prm == nil {
		return ""
	}

	pending, err := newPendingOAuth(ctx, spec.GetServerUrl(), prm, clientID, clientSecret, "")
	var regErr *oauth.RegistrationError
	if errors.As(err, &regErr) && regErr.StatusCode == http.StatusBadRequest && m.redirectEnabled.Load() {
		if cbURL, cbErr := m.loopback.CallbackURL(); cbErr == nil {
			pending, err = newPendingOAuth(ctx, spec.GetServerUrl(), prm, clientID, clientSecret, cbURL)
		}
	}
	if err != nil {
		log.WarningContextf(ctx, "OAuth setup failed for %s: %v", spec.GetServerName(), err)
		return ""
	}
	if pending == nil {
		return ""
	}

	m.mu.Lock()
	m.pendingOAuth[spec.GetServerName()] = pending
	m.mu.Unlock()
	return pending.AuthURL
}

// Folded artifacts: (*oauthManager).reusablePendingAuthURL.deferwrap1 @0x141b5c380 (64).
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*oauthManager).reusablePendingAuthURL @0x141b43f80 pclntab_size=576 conf=high
func (m *oauthManager) reusablePendingAuthURL(serverName, serverURL, clientID string) string {
	m.mu.Lock()
	defer m.mu.Unlock()

	pending := m.pendingOAuth[serverName]
	if pending == nil || pending.ServerURL != serverURL {
		return ""
	}
	if clientID != "" && pending.ClientID != clientID {
		return ""
	}
	return pending.AuthURL
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*oauthManager).startSignIn @0x141b441c0 pclntab_size=800 conf=high
func (m *oauthManager) startSignIn(
	ctx context.Context,
	spec *cortex_pb.McpServerSpec,
	allowRedirect bool,
	onComplete func(),
) (string, bool, error) {
	if remote := m.remoteFor(ctx, spec); remote != nil {
		authURL, err := m.startRemoteSignIn(ctx, spec, remote, onComplete)
		if err == nil {
			return authURL, true, nil
		}
		if errors.Is(err, ErrServerUnavailable) {
			return "", false, fmt.Errorf("starting the sign-in to MCP server %s on the server: %w", spec.GetServerName(), err)
		}
		log.Warningf("MCP server %s can't sign in through the server, so it signs in on this machine: %v", spec.GetServerName(), err)
	}

	if allowRedirect && m.redirectEnabled.Load() {
		return m.startRedirectSignIn(ctx, spec, onComplete)
	}
	authURL, err := m.startPasteSignIn(ctx, spec)
	return authURL, false, err
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*oauthManager).startPasteSignIn @0x141b444e0 pclntab_size=320 conf=high
func (m *oauthManager) startPasteSignIn(ctx context.Context, spec *cortex_pb.McpServerSpec) (string, error) {
	if pending := m.pendingFlowTo(spec.GetServerName(), oauthCallbackURL); pending != nil {
		return pending.AuthURL, nil
	}
	if _, err := m.storeFor(spec); err != nil {
		return "", fmt.Errorf("cannot sign in: %w", err)
	}
	pending, err := m.newSignInFlow(ctx, spec, "")
	if err != nil {
		return "", err
	}
	m.setPendingFlow(spec.GetServerName(), pending)
	return pending.AuthURL, nil
}

// Folded artifacts: (*oauthManager).startRedirectSignIn.func1 @0x141b5c520 (128),
// (*oauthManager).startRedirectSignIn.func2 @0x141b5c3c0 (352).
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*oauthManager).startRedirectSignIn @0x141b44620 pclntab_size=928 conf=high
func (m *oauthManager) startRedirectSignIn(
	ctx context.Context,
	spec *cortex_pb.McpServerSpec,
	onComplete func(),
) (string, bool, error) {
	store, err := m.storeFor(spec)
	if err != nil {
		return "", false, fmt.Errorf("cannot sign in: %w", err)
	}

	cbURL, err := m.loopback.CallbackURL()
	if err != nil {
		return "", false, err
	}

	pending := m.takePendingFlowTo(spec.GetServerName(), cbURL)
	if pending == nil {
		pending, err = m.newSignInFlow(ctx, spec, cbURL)
		if err != nil {
			return "", false, err
		}
	}

	if pending.RedirectURL != cbURL {
		m.setPendingFlow(spec.GetServerName(), pending)
		return pending.AuthURL, false, nil
	}

	flow := &oauth.LoopbackFlow{
		Key:     spec.GetServerName(),
		Expires: time.Now().Add(signInFlowTimeout),
		Complete: func(exchangeCtx context.Context, code string) error {
			return saveSignIn(exchangeCtx, store, spec, pending, code)
		},
		Done: func(err error) {
			if err != nil {
				log.Warningf("OAuth sign-in to MCP server %s failed: %v", spec.GetServerName(), err)
				return
			}
			if onComplete != nil {
				onComplete()
			}
		},
	}
	m.loopback.Add(pending.State, flow)
	return pending.AuthURL, true, nil
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*oauthManager).newSignInFlow @0x141b449c0 pclntab_size=672 conf=high
func (m *oauthManager) newSignInFlow(
	ctx context.Context,
	spec *cortex_pb.McpServerSpec,
	loopbackCallbackURL string,
) (*pendingOAuth, error) {
	m.mu.Lock()
	wwwAuth := m.challenges[spec.GetServerName()]
	m.mu.Unlock()

	prm := oauth.DiscoverProtectedResourceMetadata(ctx, oauthHTTPClient, spec.GetServerUrl(), wwwAuth)
	if prm == nil {
		return nil, fmt.Errorf("MCP server %s does not support OAuth sign-in", spec.GetServerName())
	}

	var clientID, clientSecret string
	if oauthCfg := spec.GetOauth(); oauthCfg != nil {
		clientID = oauthCfg.GetClientId()
		clientSecret = oauthCfg.GetClientSecret()
	}

	pending, err := newPendingOAuth(ctx, spec.GetServerUrl(), prm, clientID, clientSecret, loopbackCallbackURL)
	if err != nil {
		return nil, fmt.Errorf("OAuth setup failed for %s: %w", spec.GetServerName(), err)
	}
	return pending, nil
}

// Folded artifacts: (*oauthManager).pendingFlowTo.deferwrap1 @0x141b5c5a0 (64).
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*oauthManager).pendingFlowTo @0x141b44c60 pclntab_size=384 conf=high
func (m *oauthManager) pendingFlowTo(serverName, redirectURL string) *pendingOAuth {
	m.mu.Lock()
	defer m.mu.Unlock()

	pending := m.pendingOAuth[serverName]
	if pending != nil && pending.RedirectURL == redirectURL {
		return pending
	}
	return nil
}

// Folded artifacts: (*oauthManager).takePendingFlowTo.deferwrap1 @0x141b5c5e0 (64).
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*oauthManager).takePendingFlowTo @0x141b44de0 pclntab_size=416 conf=high
func (m *oauthManager) takePendingFlowTo(serverName, redirectURL string) *pendingOAuth {
	m.mu.Lock()
	defer m.mu.Unlock()

	pending := m.pendingOAuth[serverName]
	if pending == nil || pending.RedirectURL != redirectURL {
		return nil
	}
	delete(m.pendingOAuth, serverName)
	return pending
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*oauthManager).setPendingFlow @0x141b44f80 pclntab_size=256 conf=high
func (m *oauthManager) setPendingFlow(serverName string, pending *pendingOAuth) {
	m.mu.Lock()
	m.pendingOAuth[serverName] = pending
	m.mu.Unlock()
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*oauthManager).completePendingOAuth @0x141b45080 pclntab_size=800 conf=high
func (m *oauthManager) completePendingOAuth(
	ctx context.Context,
	serverName string,
	spec *cortex_pb.McpServerSpec,
	code string,
) error {
	m.mu.Lock()
	pending, ok := m.pendingOAuth[serverName]
	m.mu.Unlock()

	if !ok || pending == nil {
		if m.remoteFor(ctx, spec) != nil {
			return fmt.Errorf("MCP server %s signs in through the server: finish the sign-in in the browser", serverName)
		}
		return errNoPendingAuth
	}

	store, err := m.storeFor(spec)
	if err != nil {
		return fmt.Errorf("failed to save token: %w", err)
	}

	tok, err := exchangeCodeForToken(ctx, pending, code)
	if err != nil {
		return fmt.Errorf("failed to exchange code for token: %w", err)
	}

	m.mu.Lock()
	delete(m.pendingOAuth, serverName)
	m.mu.Unlock()

	return saveToken(ctx, store, spec, pending, tok)
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.saveSignIn @0x141b453a0 pclntab_size=256 conf=high
func saveSignIn(
	ctx context.Context,
	store credentialStore,
	spec *cortex_pb.McpServerSpec,
	pending *pendingOAuth,
	code string,
) error {
	tok, err := exchangeCodeForToken(ctx, pending, code)
	if err != nil {
		return fmt.Errorf("failed to exchange code for token: %w", err)
	}
	return saveToken(ctx, store, spec, pending, tok)
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.saveToken @0x141b454a0 pclntab_size=384 conf=high
func saveToken(
	ctx context.Context,
	store credentialStore,
	spec *cortex_pb.McpServerSpec,
	pending *pendingOAuth,
	tok *oauth2.Token,
) error {
	creds := &clientCredentials{
		ClientID:     pending.ClientID,
		ClientSecret: pending.ClientSecret,
		Token:        tok,
		TokenURL:     pending.TokenURL,
		AuthStyle:    pending.AuthStyle,
	}
	if err := store.saveCredentials(ctx, spec.GetServerUrl(), creds); err != nil {
		return fmt.Errorf("failed to save token: %w", err)
	}
	return nil
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*oauthManager).disconnectOAuth @0x141b45620 pclntab_size=416 conf=high
func (m *oauthManager) disconnectOAuth(ctx context.Context, spec *cortex_pb.McpServerSpec) error {
	m.stopAwaitingRemoteSignIn(spec.GetServerName())
	if remote := m.remoteFor(ctx, spec); remote != nil {
		tctx, cancel := context.WithTimeout(ctx, remoteCallTimeout)
		defer cancel()
		return remote.SignOut(tctx, spec)
	}
	store, err := m.storeFor(spec)
	if err != nil {
		return err
	}
	return store.removeToken(ctx, spec.GetServerUrl())
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*oauthManager).removePendingOAuth @0x141b457c0 pclntab_size=224 conf=high
func (m *oauthManager) removePendingOAuth(serverName string) {
	m.mu.Lock()
	delete(m.pendingOAuth, serverName)
	m.mu.Unlock()
	m.stopAwaitingRemoteSignIn(serverName)
}

// Folded artifacts: (*oauthManager).setChallenge.deferwrap1 @0x141b5c620 (64).
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*oauthManager).setChallenge @0x141b458a0 pclntab_size=384 conf=high
func (m *oauthManager) setChallenge(serverName, challenge string) {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.challenges == nil {
		m.challenges = make(map[string]string)
	}
	m.challenges[serverName] = challenge
}

// Folded artifacts: (*oauthManager).setRemote.deferwrap1 @0x141b5dda0 (64).
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*oauthManager).setRemote @0x141b55f60 pclntab_size=256 conf=high
func (m *oauthManager) setRemote(remote RemoteOAuth) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.remote = remote
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*oauthManager).remoteFor @0x141b56060 pclntab_size=352 conf=high
func (m *oauthManager) remoteFor(ctx context.Context, spec *cortex_pb.McpServerSpec) RemoteOAuth {
	m.mu.Lock()
	remote := m.remote
	m.mu.Unlock()

	if remote == nil || !signsInRemotely(spec) {
		return nil
	}
	store, err := m.storeFor(spec)
	if err != nil || store.findCredentials(ctx, spec.GetServerUrl()) != nil {
		return nil
	}
	if !remote.Handles(ctx, spec) {
		return nil
	}
	return remote
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.signsInRemotely @0x141b561c0 pclntab_size=320 conf=high
func signsInRemotely(spec *cortex_pb.McpServerSpec) bool {
	if spec.GetPluginName() == "" || spec.GetServerUrl() == "" {
		return false
	}
	if spec.GetPluginAuthProvider() != "" {
		return false
	}
	if spec.GetAuthProviderType() == cortex_pb.McpAuthProviderType_MCP_AUTH_PROVIDER_TYPE_GOOGLE_CREDENTIALS {
		return false
	}
	if spec.GetOauth().GetClientId() != "" {
		return false
	}
	for k := range spec.GetHeaders() {
		if equalFoldAuthorization(k) {
			return false
		}
	}
	return true
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.remoteAccessToken @0x141b56300 pclntab_size=288 conf=high
func remoteAccessToken(
	ctx context.Context,
	remote RemoteOAuth,
	spec *cortex_pb.McpServerSpec,
	forceRefresh bool,
) (*oauth2.Token, error) {
	tctx, cancel := context.WithTimeout(ctx, remoteCallTimeout)
	defer cancel()
	return remote.AccessToken(tctx, spec, forceRefresh)
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*remoteTokenSource).Token @0x141b56420 pclntab_size=96 conf=high
func (s *remoteTokenSource) Token() (*oauth2.Token, error) {
	return remoteAccessToken(context.Background(), s.remote, s.spec, false)
}

// Folded artifacts: (*oauthManager).startRemoteSignIn.gowrap1 @0x141b5dde0 (96).
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*oauthManager).startRemoteSignIn @0x141b577a0 pclntab_size=1280 conf=high
func (m *oauthManager) startRemoteSignIn(
	ctx context.Context,
	spec *cortex_pb.McpServerSpec,
	remote RemoteOAuth,
	onReady func(),
) (string, error) {
	var prevToken string
	if tok, err := remoteAccessToken(ctx, remote, spec, false); err == nil && tok != nil {
		prevToken = tok.AccessToken
	}

	tctx, cancel := context.WithTimeout(ctx, remoteCallTimeout)
	authURL, err := remote.StartSignIn(tctx, spec, true)
	cancel()
	if err != nil {
		return "", err
	}
	if authURL == "" {
		return "", fmt.Errorf("the server returned no sign-in for MCP server %s", spec.GetServerName())
	}

	waitCtx, waitCancel := context.WithTimeout(context.WithoutCancel(ctx), signInFlowTimeout)
	wait := &remoteSignInWait{cancel: waitCancel}

	m.mu.Lock()
	if m.awaitingRemote == nil {
		m.awaitingRemote = make(map[string]*remoteSignInWait)
	}
	serverName := spec.GetServerName()
	if prev := m.awaitingRemote[serverName]; prev != nil {
		prev.cancel()
	}
	m.awaitingRemote[serverName] = wait
	m.mu.Unlock()

	go m.awaitRemoteSignIn(waitCtx, wait, remoteSignInPollInterval, remote, spec, prevToken, onReady)
	return authURL, nil
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*oauthManager).stopAwaitingRemoteSignIn @0x141b57ca0 pclntab_size=256 conf=high
func (m *oauthManager) stopAwaitingRemoteSignIn(serverName string) {
	m.mu.Lock()
	wait := m.awaitingRemote[serverName]
	delete(m.awaitingRemote, serverName)
	m.mu.Unlock()
	if wait != nil {
		wait.cancel()
	}
}

// Folded artifacts: (*oauthManager).awaitRemoteSignIn.deferwrap1 @0x141b5de40 (64),
// (*oauthManager).awaitRemoteSignIn.func1 @0x141b5de80 (256).
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*oauthManager).awaitRemoteSignIn @0x141b57da0 pclntab_size=896 conf=high
func (m *oauthManager) awaitRemoteSignIn(
	ctx context.Context,
	wait *remoteSignInWait,
	interval time.Duration,
	remote RemoteOAuth,
	spec *cortex_pb.McpServerSpec,
	prevToken string,
	onReady func(),
) {
	defer func() {
		m.mu.Lock()
		if m.awaitingRemote[spec.GetServerName()] == wait {
			delete(m.awaitingRemote, spec.GetServerName())
		}
		m.mu.Unlock()
		wait.cancel()
	}()

	ticker := time.NewTicker(interval)
	defer ticker.Stop()

	for {
		select {
		case <-ticker.C:
			tok, err := remoteAccessToken(ctx, remote, spec, false)
			if err == nil && tok != nil && tok.AccessToken != prevToken {
				if ctx.Err() == nil && onReady != nil {
					onReady()
				}
				return
			}
		case <-ctx.Done():
			if errors.Is(ctx.Err(), context.DeadlineExceeded) {
				log.Infof("MCP server %s: stopped waiting for its sign-in on the server", spec.GetServerName())
			}
			return
		}
	}
}

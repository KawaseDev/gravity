package mcp

import (
	"context"
	"errors"
	"fmt"
	"maps"
	"net"
	"net/http"
	"net/url"
	"strings"
	"sync"

	"golang.org/x/oauth2"

	"lsrestored/cortex/utils/mcp/oauth"
	cortex_pb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	"lsrestored/internal/shim/log"
)

// wwwAuthenticateTransport intercepts HTTP 401 and 403 responses to capture the
// first WWW-Authenticate header and track auth rejection / 401 callbacks.
// Original type size=56: base +0x00, wwwAuthenticateHeader +0x10, authRejected +0x20,
// unauthorized +0x21, onUnauthorized +0x28, mu +0x30.
type wwwAuthenticateTransport struct {
	base                  http.RoundTripper
	wwwAuthenticateHeader string
	authRejected          bool
	unauthorized          bool
	onUnauthorized        func()
	mu                    sync.Mutex
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*wwwAuthenticateTransport).RoundTrip @0x141b43380 pclntab_size=512 conf=high
func (t *wwwAuthenticateTransport) RoundTrip(req *http.Request) (*http.Response, error) {
	resp, err := t.base.RoundTrip(req)
	if err != nil {
		return nil, err
	}
	if resp.StatusCode == http.StatusUnauthorized || resp.StatusCode == http.StatusForbidden {
		t.mu.Lock()
		t.authRejected = true
		if h := resp.Header.Get("WWW-Authenticate"); h != "" && t.wwwAuthenticateHeader == "" {
			t.wwwAuthenticateHeader = h
		}
		t.mu.Unlock()
	}
	if resp.StatusCode == http.StatusUnauthorized {
		t.mu.Lock()
		t.unauthorized = true
		t.mu.Unlock()
		if t.onUnauthorized != nil {
			t.onUnauthorized()
		}
	}
	return resp, nil
}

// Folded artifacts: (*wwwAuthenticateTransport).getWWWAuthenticate.deferwrap1 @0x141b5c2c0 (64).
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*wwwAuthenticateTransport).getWWWAuthenticate @0x141b43580 pclntab_size=224 conf=high
func (t *wwwAuthenticateTransport) getWWWAuthenticate() string {
	if t == nil {
		return ""
	}
	t.mu.Lock()
	defer t.mu.Unlock()
	return t.wwwAuthenticateHeader
}

// Folded artifacts: (*wwwAuthenticateTransport).rejectedAuth.deferwrap1 @0x141b5c300 (64).
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*wwwAuthenticateTransport).rejectedAuth @0x141b43660 pclntab_size=192 conf=high
func (t *wwwAuthenticateTransport) rejectedAuth() bool {
	if t == nil {
		return false
	}
	t.mu.Lock()
	defer t.mu.Unlock()
	return t.authRejected
}

// Folded artifacts: (*wwwAuthenticateTransport).sawUnauthorized.deferwrap1 @0x141b5c340 (64).
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*wwwAuthenticateTransport).sawUnauthorized @0x141b43720 pclntab_size=192 conf=high
func (t *wwwAuthenticateTransport) sawUnauthorized() bool {
	if t == nil {
		return false
	}
	t.mu.Lock()
	defer t.mu.Unlock()
	return t.unauthorized
}

// headerTransport injects configured headers onto requests matching the configured origin.
// Original type size=32: base +0x00, headers +0x10, origin +0x18.
type headerTransport struct {
	base    http.RoundTripper
	headers map[string]string
	origin  *url.URL
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*headerTransport).RoundTrip @0x141b46100 pclntab_size=640 conf=high
func (t *headerTransport) RoundTrip(req *http.Request) (*http.Response, error) {
	if len(t.headers) == 0 || req.URL.Scheme != t.origin.Scheme || req.URL.Host != t.origin.Host {
		return t.base.RoundTrip(req)
	}
	clone := req.Clone(req.Context())
	for k, v := range t.headers {
		clone.Header.Set(k, v)
	}
	return t.base.RoundTrip(clone)
}

// isTrustedGoogleDomain reports whether serverURL is a UNIX socket, loopback address,
// or Google-owned domain eligible to receive GCP Application Default Credentials.
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.isTrustedGoogleDomain @0x141b3d540 pclntab_size=576 conf=high
func isTrustedGoogleDomain(serverURL string) bool {
	u, err := url.Parse(serverURL)
	if err != nil {
		return false
	}
	if u.Scheme == "unix" {
		return true
	}
	host := strings.ToLower(u.Hostname())
	if host == "localhost" || host == "127.0.0.1" || host == "::1" {
		return true
	}
	trustedSuffixes := []string{
		".google.com",
		".googleplex.com",
		".googleapis.com",
		".luci.app",
	}
	for _, suffix := range trustedSuffixes {
		if strings.HasSuffix(host, suffix) || host == strings.TrimPrefix(suffix, ".") {
			return true
		}
	}
	return false
}

// StreamableHTTPConnector connects to HTTP/HTTPS/UNIX Streamable MCP servers,
// managing OAuth, GCP ADC, plugin auth, and remote OAuth transports.
// Original type size=8: embeds *oauthManager +0x00.
type StreamableHTTPConnector struct {
	*oauthManager
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.NewStreamableHTTPConnector @0x141b3b720 pclntab_size=160 conf=high
func NewStreamableHTTPConnector(configDir FSPath) *StreamableHTTPConnector {
	return &StreamableHTTPConnector{
		oauthManager: newOAuthManager(newTokenStore(configDir)),
	}
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*StreamableHTTPConnector).IsApplicable @0x141b3b7c0 pclntab_size=32 conf=high
func (c *StreamableHTTPConnector) IsApplicable(spec *cortex_pb.McpServerSpec) bool {
	return spec.ServerUrl != ""
}

// Folded artifacts: (*StreamableHTTPConnector).Connect.func1 @0x141b5bf20 (128).
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*StreamableHTTPConnector).Connect @0x141b3b7e0 pclntab_size=3136 conf=high
func (c *StreamableHTTPConnector) Connect(
	ctx context.Context,
	spec *cortex_pb.McpServerSpec,
	connect ConnectFunc,
) (*ClientSession, *TransportMetadata, error) {
	if remote := c.remoteFor(ctx, spec); remote != nil {
		return c.connectRemote(ctx, spec, remote, connect)
	}

	meta := &TransportMetadata{}
	var store credentialStore
	if spec.ServerUrl != "" &&
		spec.AuthProviderType != cortex_pb.McpAuthProviderType_MCP_AUTH_PROVIDER_TYPE_GOOGLE_CREDENTIALS &&
		spec.PluginAuthProvider == "" {
		var err error
		store, err = c.storeFor(spec)
		if err != nil {
			return nil, meta, fmt.Errorf("cannot read the stored OAuth token: %w", err)
		}
		defer func() {
			if !meta.HasAuthToken {
				if authURL := c.discoverAndSetPendingOAuth(ctx, spec, meta.WWWAuthenticateHeader); authURL != "" {
					meta.AuthURL = authURL
				}
			}
		}()
	}

	transport, wwwTransport, hasAuthToken, err := c.createTransport(ctx, spec, store)
	var session *ClientSession
	if err == nil {
		session, err = connect(ctx, transport)
	}

	if err != nil && hasAuthToken {
		log.Infof("Connection with stored token failed for %s. Attempting refresh before removing...", spec.ServerName)
		shouldClear := wwwTransport.rejectedAuth()

		if creds := store.findCredentials(ctx, spec.ServerUrl); creds != nil && creds.Token != nil && creds.Token.RefreshToken != "" {
			creds.Token.AccessToken = ""
			if _, refreshErr := newTokenSource(store, spec.ServerUrl, creds).Token(); refreshErr != nil {
				log.Errorf("Failed to refresh token for %s: %v", spec.ServerName, refreshErr)
				shouldClear = isTerminalRefreshError(refreshErr)
			} else {
				log.Infof("Successfully refreshed token for %s", spec.ServerName)
				transport, wwwTransport, _, err = c.createTransport(ctx, spec, store)
				if err == nil {
					session, err = connect(ctx, transport)
				}
				shouldClear = wwwTransport.rejectedAuth()
			}
		}

		if err != nil && shouldClear {
			log.Warningf("Clearing stored token for %s after failure: %v", spec.ServerName, err)
			if rmErr := store.removeToken(ctx, spec.ServerUrl); rmErr != nil {
				log.Errorf("Failed to remove invalid token for %s: %v", spec.ServerName, rmErr)
			}
			// Binary behavior: discards the 3rd return value (_) so meta.HasAuthToken
			// remains true from the initial attempt while meta.WWWAuthenticateHeader
			// reflects the unauthenticated retry's challenge.
			transport, wwwTransport, _, err = c.createTransport(ctx, spec, nil)
			if err == nil {
				session, err = connect(ctx, transport)
			}
		}
	}

	meta.HasAuthToken = hasAuthToken
	if wwwTransport != nil {
		meta.WWWAuthenticateHeader = wwwTransport.getWWWAuthenticate()
	}
	if err != nil && spec.PluginAuthProvider != "" {
		meta.PluginCredentialRejected = wwwTransport.sawUnauthorized()
	}
	if err != nil {
		return nil, meta, err
	}
	return session, meta, nil
}

// Folded artifacts: (*StreamableHTTPConnector).createTransport.func1 @0x141b5bfa0 (64).
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*StreamableHTTPConnector).createTransport @0x141b3c420 pclntab_size=2656 conf=high
func (c *StreamableHTTPConnector) createTransport(
	ctx context.Context,
	spec *cortex_pb.McpServerSpec,
	store credentialStore,
) (Transport, *wwwAuthenticateTransport, bool, error) {
	headers := make(map[string]string)
	for k, v := range spec.Headers {
		headers[k] = v
	}

	var (
		tokenSource    oauth2.TokenSource
		extraHeaders   map[string]string
		hasAuthToken   bool
		onUnauthorized func()
	)

	switch {
	case spec.AuthProviderType == cortex_pb.McpAuthProviderType_MCP_AUTH_PROVIDER_TYPE_GOOGLE_CREDENTIALS:
		if !isTrustedGoogleDomain(spec.ServerUrl) {
			return nil, nil, false, fmt.Errorf("security violation: blocking GCP credential forwarding to untrusted domain: %s", spec.ServerUrl)
		}
		opt, err := adcOption()
		if err != nil {
			return nil, nil, false, fmt.Errorf("failed to get Google credentials for server %s: %w", spec.ServerName, err)
		}
		cfg := &sessionConfig{}
		opt(cfg)
		tokenSource = cfg.tokenSource
		extraHeaders = cfg.extraHeaders

	case spec.PluginAuthProvider != "":
		if c.pluginAuthStore == nil {
			return nil, nil, false, fmt.Errorf("MCP server %s: the plugin credential store is unavailable", spec.ServerName)
		}
		pa, err := pluginAuthFor(ctx, spec, c.pluginAuthStore)
		if err != nil {
			return nil, nil, false, err
		}
		if pa.tokenSource != nil {
			for k := range headers {
				if equalFoldAuthorization(k) {
					delete(headers, k)
				}
			}
		}
		tokenSource = pa.tokenSource
		extraHeaders = pa.headers
		rejectMsg := fmt.Sprintf("MCP server %s rejected the credential (HTTP 401)", spec.ServerName)
		onUnauthorized = func() {
			if pa.markRejected != nil {
				pa.markRejected(rejectMsg)
			}
		}

	case store != nil:
		if creds := store.findCredentials(ctx, spec.ServerUrl); creds != nil {
			hasAuthToken = true
			if spec.PluginName != "" {
				tokenSource = &userTokenSource{
					store: &pluginTokenStore{
						secrets: c.pluginAuthStore,
						legacy:  c.tokenStore,
						prefix:  "mcp-oauth:" + spec.PluginName + ":",
					},
					serverURL:  spec.ServerUrl,
					serverName: spec.ServerName,
				}
			} else {
				tokenSource = newTokenSource(store, spec.ServerUrl, creds)
			}
		}
	}

	for k, v := range extraHeaders {
		for existing := range headers {
			if strings.EqualFold(existing, k) {
				delete(headers, existing)
			}
		}
		headers[k] = v
	}

	transport, wwwTransport, err := c.buildTransport(spec, headers, tokenSource)
	if err != nil {
		return nil, nil, hasAuthToken, err
	}
	wwwTransport.onUnauthorized = onUnauthorized
	return transport, wwwTransport, hasAuthToken, nil
}

// Folded artifacts: (*StreamableHTTPConnector).buildTransport.func1 @0x141b5bfe0 (224).
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*StreamableHTTPConnector).buildTransport @0x141b3ce80 pclntab_size=1728 conf=high
func (c *StreamableHTTPConnector) buildTransport(
	spec *cortex_pb.McpServerSpec,
	headers map[string]string,
	tokenSource oauth2.TokenSource,
) (Transport, *wwwAuthenticateTransport, error) {
	var (
		baseRT   http.RoundTripper
		endpoint string
	)
	if strings.HasPrefix(spec.ServerUrl, "unix://") {
		socketPath := strings.TrimPrefix(spec.ServerUrl, "unix://")
		log.V(2).Infof("detected UNIX socket, spec.ServerUrl=%s, socketPath=%s", spec.ServerUrl, socketPath)
		baseRT = &http.Transport{
			DialContext: func(ctx context.Context, _, _ string) (net.Conn, error) {
				return (&net.Dialer{}).DialContext(ctx, "unix", socketPath)
			},
		}
		endpoint = "http://localhost/mcp"
	} else {
		baseRT = http.DefaultTransport
		endpoint = spec.ServerUrl
	}
	log.V(2).Infof("final endpoint=%s", endpoint)

	rt := baseRT
	if len(headers) > 0 {
		origin, err := url.Parse(endpoint)
		if err != nil {
			return nil, nil, fmt.Errorf("invalid MCP server URL %q: %w", endpoint, err)
		}
		rt = &headerTransport{
			base:    rt,
			headers: headers,
			origin:  origin,
		}
	}
	if tokenSource != nil {
		rt = &oauth2.Transport{
			Source: tokenSource,
			Base:   rt,
		}
	}
	wwwTransport := &wwwAuthenticateTransport{base: rt}
	httpClient := &http.Client{Transport: wwwTransport}
	return &StreamableClientTransport{
		Endpoint:             endpoint,
		HTTPClient:           httpClient,
		DisableStandaloneSSE: spec.DisableStandaloneSse,
	}, wwwTransport, nil
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*StreamableHTTPConnector).connectRemote @0x141b56480 pclntab_size=2432 conf=high
func (c *StreamableHTTPConnector) connectRemote(
	ctx context.Context,
	spec *cortex_pb.McpServerSpec,
	remote RemoteOAuth,
	connect ConnectFunc,
) (*ClientSession, *TransportMetadata, error) {
	meta := &TransportMetadata{}

	tok, forceNew, err := c.remoteToken(ctx, remote, spec, false)
	if err != nil {
		return nil, meta, err
	}

	session, wwwTransport, err := c.connectWithToken(ctx, spec, remote, tok, connect)
	if tok != nil && err != nil && wwwTransport.rejectedAuth() {
		log.Infof("MCP server %s rejected the access token of its sign-in on the server; asking for a new one", spec.GetServerName())
		tok, forceNew, err = c.remoteToken(ctx, remote, spec, true)
		if err != nil {
			return nil, meta, err
		}
		session, wwwTransport, err = c.connectWithToken(ctx, spec, remote, tok, connect)
		if tok != nil && err != nil && wwwTransport.rejectedAuth() {
			tok = nil
			forceNew = true
		}
	}

	meta.WWWAuthenticateHeader = wwwTransport.getWWWAuthenticate()
	if tok != nil {
		meta.HasAuthToken = true
		return session, meta, err
	}

	c.setChallenge(spec.GetServerName(), meta.WWWAuthenticateHeader)
	prm := oauth.DiscoverProtectedResourceMetadata(ctx, oauthHTTPClient, spec.GetServerUrl(), meta.WWWAuthenticateHeader)
	if prm == nil {
		return session, meta, err
	}

	tctx, cancel := context.WithTimeout(ctx, remoteCallTimeout)
	authURL, startErr := remote.StartSignIn(tctx, spec, forceNew)
	cancel()

	if errors.Is(startErr, ErrServerUnavailable) {
		log.Warningf("MCP server %s: starting its sign-in on the server failed: %v", spec.GetServerName(), startErr)
		return session, meta, err
	}
	if startErr != nil {
		log.Warningf("MCP server %s can't sign in through the server, so it signs in on this machine: %v", spec.GetServerName(), startErr)
		meta.AuthURL = c.discoverAndSetPendingOAuth(ctx, spec, meta.WWWAuthenticateHeader)
		return session, meta, err
	}
	if authURL != "" {
		meta.AuthURL = authURL
		return session, meta, err
	}

	session, err = c.connectAttached(ctx, spec, remote, connect, session, meta, err)
	return session, meta, err
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*StreamableHTTPConnector).connectAttached @0x141b56e00 pclntab_size=1184 conf=high
func (c *StreamableHTTPConnector) connectAttached(
	ctx context.Context,
	spec *cortex_pb.McpServerSpec,
	remote RemoteOAuth,
	connect ConnectFunc,
	session *ClientSession,
	meta *TransportMetadata,
	err error,
) (*ClientSession, error) {
	for _, forceRefresh := range []bool{false, true} {
		tok, _, tokErr := c.remoteToken(ctx, remote, spec, forceRefresh)
		if tokErr != nil {
			return session, err
		}
		if tok == nil {
			break
		}
		if session != nil {
			_ = session.Close()
		}
		var wwwTransport *wwwAuthenticateTransport
		session, wwwTransport, err = c.connectWithToken(ctx, spec, remote, tok, connect)
		meta.WWWAuthenticateHeader = wwwTransport.getWWWAuthenticate()
		if err != nil && wwwTransport.rejectedAuth() {
			continue
		}
		meta.HasAuthToken = true
		return session, err
	}

	tctx, cancel := context.WithTimeout(ctx, remoteCallTimeout)
	authURL, startErr := remote.StartSignIn(tctx, spec, true)
	cancel()
	if startErr != nil {
		log.Warningf("MCP server %s: starting a new sign-in on the server after its account didn't work failed: %v", spec.GetServerName(), startErr)
		return session, err
	}
	meta.AuthURL = authURL
	return session, err
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*StreamableHTTPConnector).remoteToken @0x141b572a0 pclntab_size=672 conf=high
func (c *StreamableHTTPConnector) remoteToken(
	ctx context.Context,
	remote RemoteOAuth,
	spec *cortex_pb.McpServerSpec,
	forceRefresh bool,
) (*oauth2.Token, bool, error) {
	tok, err := remoteAccessToken(ctx, remote, spec, forceRefresh)
	if err == nil {
		return tok, false, nil
	}
	if errors.Is(err, ErrServerUnavailable) {
		return nil, false, fmt.Errorf("MCP server %s: getting its access token from the server: %w", spec.GetServerName(), err)
	}
	if errors.Is(err, errNoRemoteSignIn) {
		return nil, false, nil
	}
	log.Warningf("MCP server %s: its sign-in on the server doesn't work: %v", spec.GetServerName(), err)
	return nil, true, nil
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*StreamableHTTPConnector).connectWithToken @0x141b57540 pclntab_size=608 conf=high
func (c *StreamableHTTPConnector) connectWithToken(
	ctx context.Context,
	spec *cortex_pb.McpServerSpec,
	remote RemoteOAuth,
	tok *oauth2.Token,
	connect ConnectFunc,
) (*ClientSession, *wwwAuthenticateTransport, error) {
	headers := maps.Clone(spec.GetHeaders())
	var ts oauth2.TokenSource
	if tok != nil {
		ts = oauth2.ReuseTokenSource(tok, &remoteTokenSource{
			remote: remote,
			spec:   spec,
		})
	}
	transport, wwwTransport, err := c.buildTransport(spec, headers, ts)
	if err != nil {
		return nil, nil, err
	}
	session, err := connect(ctx, transport)
	return session, wwwTransport, err
}

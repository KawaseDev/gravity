package mcp

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io/fs"
	"sync"

	"golang.org/x/oauth2"

	"lsrestored/cortex/utils/authstore"
	"lsrestored/cortex/utils/mcp/oauth"
	"lsrestored/internal/shim/log"
)

const (
	googleAccountsIssuer = "https://accounts.google.com"
	tokenStoreFileName   = "mcp_oauth_tokens.json"
)

// preRegisteredClient holds an OAuth client ID and optional secret.
// Original type size=32: clientID +0x00, clientSecret +0x10.
type preRegisteredClient struct {
	clientID     string
	clientSecret string
}

var (
	// glob @0x14c867520
	preRegisteredClientsByIssuer map[string]preRegisteredClient
	// glob @0x14c867528
	preRegisteredClientsByServerURL map[string]preRegisteredClient
)

// LookupPreRegisteredClient looks up an official pre-registered OAuth client
// (e.g., Figma, Google Pay Developer MCP) by serverURL or authorization server issuer.
func LookupPreRegisteredClient(serverURL, issuer string) (clientID, clientSecret string, ok bool) {
	c := findPreRegisteredClient(serverURL, issuer)
	if c == nil {
		return "", "", false
	}
	return c.clientID, c.clientSecret, true
}

// findPreRegisteredClient looks up a pre-registered OAuth client first by
// serverURL (when issuer normalizes to https://accounts.google.com) and then
// by normalized issuer.
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.findPreRegisteredClient @0x141b3f920 pclntab_size=448 conf=high
func findPreRegisteredClient(serverURL, issuer string) *preRegisteredClient {
	normIssuer := oauth.NormalizeURL(issuer)
	if normIssuer == googleAccountsIssuer {
		if c, ok := preRegisteredClientsByServerURL[oauth.NormalizeURL(serverURL)]; ok {
			return &c
		}
	}
	if c, ok := preRegisteredClientsByIssuer[normIssuer]; ok {
		return &c
	}
	return nil
}

// clientCredentials stores the OAuth client metadata and token persisted for an MCP server.
// Original type size=64: ClientID +0x00, ClientSecret +0x10, Token +0x20, TokenURL +0x28, AuthStyle +0x38.
type clientCredentials struct {
	ClientID     string           `json:"client_id,omitempty"`
	ClientSecret string           `json:"client_secret,omitempty"`
	Token        *oauth2.Token    `json:"token"`
	TokenURL     string           `json:"token_url,omitempty"`
	AuthStyle    oauth2.AuthStyle `json:"auth_style,omitempty"`
}

// credentialStore persists OAuth credentials keyed by normalized MCP server URL.
type credentialStore interface {
	findCredentials(ctx context.Context, serverURL string) *clientCredentials
	saveCredentials(ctx context.Context, serverURL string, creds *clientCredentials) error
	removeToken(ctx context.Context, serverURL string) error
}

// tokenStore persists OAuth credentials in a JSON file on disk.
// Original type size=40: mu sync.Mutex +0x00, path fs.Path +0x08.
type tokenStore struct {
	mu   sync.Mutex
	path FSPath
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.newTokenStore @0x141b3fae0 pclntab_size=320 conf=high
func newTokenStore(configDir FSPath) *tokenStore {
	if configDir.IsZero() {
		return nil
	}
	return &tokenStore{
		path: configDir.Join(tokenStoreFileName),
	}
}

// Folded artifacts: (*tokenStore).findCredentials.deferwrap1 @0x141b5c0c0 (64).
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*tokenStore).findCredentials @0x141b3fc20 pclntab_size=480 conf=high
func (s *tokenStore) findCredentials(ctx context.Context, serverURL string) *clientCredentials {
	if s == nil {
		return nil
	}
	s.mu.Lock()
	defer s.mu.Unlock()

	credsMap, err := s.loadCredentials(ctx)
	if err != nil {
		return nil
	}
	creds, ok := credsMap[oauth.NormalizeURL(serverURL)]
	if !ok || creds == nil || creds.Token == nil || creds.Token.AccessToken == "" {
		return nil
	}
	return creds
}

// Folded artifacts: (*tokenStore).saveCredentials.deferwrap1 @0x141b5c100 (64).
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*tokenStore).saveCredentials @0x141b3fe00 pclntab_size=576 conf=high
func (s *tokenStore) saveCredentials(ctx context.Context, serverURL string, creds *clientCredentials) error {
	if s == nil {
		return nil
	}
	s.mu.Lock()
	defer s.mu.Unlock()

	key := oauth.NormalizeURL(serverURL)
	credsMap, err := s.loadCredentials(ctx)
	if err != nil {
		return err
	}
	if credsMap == nil {
		credsMap = make(map[string]*clientCredentials)
	}
	credsMap[key] = creds
	return s.writeCredentials(ctx, credsMap)
}

// Folded artifacts: (*tokenStore).removeToken.deferwrap1 @0x141b5c140 (64).
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*tokenStore).removeToken @0x141b40040 pclntab_size=544 conf=high
func (s *tokenStore) removeToken(ctx context.Context, serverURL string) error {
	if s == nil {
		return nil
	}
	s.mu.Lock()
	defer s.mu.Unlock()

	key := oauth.NormalizeURL(serverURL)
	credsMap, err := s.loadCredentials(ctx)
	if err != nil {
		return err
	}
	if len(credsMap) == 0 {
		return nil
	}
	delete(credsMap, key)
	return s.writeCredentials(ctx, credsMap)
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*tokenStore).loadCredentials @0x141b40260 pclntab_size=416 conf=high
func (s *tokenStore) loadCredentials(ctx context.Context) (map[string]*clientCredentials, error) {
	data, err := s.path.ReadFile(ctx)
	if err != nil {
		if errors.Is(err, fs.ErrNotExist) {
			return nil, nil
		}
		return nil, fmt.Errorf("failed to read token store: %w", err)
	}
	var credsMap map[string]*clientCredentials
	if err := json.Unmarshal(data, &credsMap); err != nil {
		return nil, fmt.Errorf("failed to unmarshal token store: %w", err)
	}
	return credsMap, nil
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*tokenStore).writeCredentials @0x141b40400 pclntab_size=320 conf=high
func (s *tokenStore) writeCredentials(ctx context.Context, credsMap map[string]*clientCredentials) error {
	data, err := json.MarshalIndent(credsMap, "", "  ")
	if err != nil {
		return fmt.Errorf("failed to marshal tokens: %w", err)
	}
	if err := maybeMakeFile(ctx, s.path, 0o600); err != nil {
		return fmt.Errorf("failed to create token store file: %w", err)
	}
	return s.path.WriteFile(ctx, data, 0o600)
}

// pluginTokenStore stores plugin MCP OAuth credentials in authstore.Store
// with user-scoping and optional fallback to legacy file-based tokenStore when unscoped.
// Original type size=40: secrets authstore.Store +0x00, legacy *tokenStore +0x10, prefix string +0x18.
type pluginTokenStore struct {
	secrets authstore.Store
	legacy  *tokenStore
	prefix  string
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*pluginTokenStore).pinned @0x141b40540 pclntab_size=224 conf=high
func (p *pluginTokenStore) pinned() (*pluginTokenStore, error) {
	pinnedSecrets, err := authstore.PinnedScope(p.secrets)
	if err != nil {
		return nil, err
	}
	return &pluginTokenStore{
		secrets: pinnedSecrets,
		legacy:  p.legacy,
		prefix:  p.prefix,
	}, nil
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*pluginTokenStore).scopedKey @0x141b40620 pclntab_size=288 conf=high
func (p *pluginTokenStore) scopedKey(serverURL string) string {
	return authstore.ScopedKey(p.secrets, p.prefix+oauth.NormalizeURL(serverURL))
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*pluginTokenStore).usesLegacy @0x141b40740 pclntab_size=192 conf=high
func (p *pluginTokenStore) usesLegacy(serverURL string) bool {
	return p.scopedKey(serverURL) == p.prefix+oauth.NormalizeURL(serverURL)
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*pluginTokenStore).findCredentials @0x141b40800 pclntab_size=192 conf=high
func (p *pluginTokenStore) findCredentials(ctx context.Context, serverURL string) *clientCredentials {
	if creds := p.findOwnCredentials(serverURL); creds != nil {
		return creds
	}
	if p.usesLegacy(serverURL) {
		return p.legacy.findCredentials(ctx, serverURL)
	}
	return nil
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*pluginTokenStore).findOwnCredentials @0x141b408c0 pclntab_size=1056 conf=high
func (p *pluginTokenStore) findOwnCredentials(serverURL string) *clientCredentials {
	if p.secrets == nil {
		return nil
	}
	normURL := oauth.NormalizeURL(serverURL)
	raw, err := p.secrets.Get(p.prefix + normURL)
	if err != nil {
		if !errors.Is(err, authstore.ErrNotFound) {
			log.Warningf("Failed to read MCP OAuth credentials for %s: %v", normURL, err)
		}
		return nil
	}
	var creds clientCredentials
	if err := json.Unmarshal([]byte(raw), &creds); err != nil {
		log.Warningf("Corrupted MCP OAuth credentials for %s: %v", normURL, err)
		return nil
	}
	if creds.Token == nil || creds.Token.AccessToken == "" {
		return nil
	}
	return &creds
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*pluginTokenStore).saveCredentials @0x141b40ce0 pclntab_size=352 conf=high
func (p *pluginTokenStore) saveCredentials(_ context.Context, serverURL string, creds *clientCredentials) error {
	if p.secrets == nil {
		return nil
	}
	data, err := json.Marshal(creds)
	if err != nil {
		return fmt.Errorf("failed to marshal credentials: %w", err)
	}
	return p.secrets.Set(p.prefix+oauth.NormalizeURL(serverURL), string(data))
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*pluginTokenStore).removeToken @0x141b40e40 pclntab_size=640 conf=high
func (p *pluginTokenStore) removeToken(ctx context.Context, serverURL string) error {
	var err1 error
	if p.secrets != nil {
		err1 = p.secrets.Delete(p.prefix + oauth.NormalizeURL(serverURL))
		if errors.Is(err1, authstore.ErrNotFound) {
			err1 = nil
		}
	}
	var err2 error
	if p.usesLegacy(serverURL) {
		err2 = p.legacy.removeToken(ctx, serverURL)
	}
	return errors.Join(err1, err2)
}

// isTerminalRefreshError reports whether err is an oauth2.RetrieveError with a
// terminal OAuth error code indicating the grant/client is permanently invalid.
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.isTerminalRefreshError @0x141b410c0 pclntab_size=288 conf=high
func isTerminalRefreshError(err error) bool {
	var retrieveErr *oauth2.RetrieveError
	if !errors.As(err, &retrieveErr) {
		return false
	}
	switch retrieveErr.ErrorCode {
	case "invalid_grant", "invalid_client", "unauthorized_client":
		return true
	default:
		return false
	}
}

// persistingTokenSource wraps a refreshing oauth2.TokenSource and persists
// rotated tokens back to credentialStore (or removes revoked tokens on terminal errors).
// Original type size=120: mu +0x00, base +0x08, store +0x18, serverURL +0x28, creds +0x38.
type persistingTokenSource struct {
	mu        sync.Mutex
	base      oauth2.TokenSource
	store     credentialStore
	serverURL string
	creds     clientCredentials
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*persistingTokenSource).Token @0x141b411e0 pclntab_size=1152 conf=high
func (p *persistingTokenSource) Token() (*oauth2.Token, error) {
	tok, err := p.base.Token()
	if err != nil {
		if isTerminalRefreshError(err) {
			if rmErr := p.store.removeToken(context.Background(), p.serverURL); rmErr != nil {
				log.Errorf("Failed to remove revoked token for %s: %v", p.serverURL, rmErr)
			}
		}
		return nil, err
	}

	p.mu.Lock()
	changed := p.creds.Token == nil || p.creds.Token.AccessToken != tok.AccessToken
	var snapshot clientCredentials
	if changed {
		p.creds.Token = tok
		snapshot = p.creds
	}
	p.mu.Unlock()

	if changed {
		if saveErr := p.store.saveCredentials(context.Background(), p.serverURL, &snapshot); saveErr != nil {
			log.Errorf("Failed to persist refreshed token for %s: %v", p.serverURL, saveErr)
		}
	}
	return tok, nil
}

// userTokenSource resolves a per-user-scoped TokenSource dynamically as the
// active user identity in authstore changes.
// Original type size=80: store +0x00, serverURL +0x08, serverName +0x18, mu +0x28, key +0x30, src +0x40.
type userTokenSource struct {
	store      *pluginTokenStore
	serverURL  string
	serverName string
	mu         sync.Mutex
	key        string
	src        oauth2.TokenSource
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*userTokenSource).Token @0x141b41660 pclntab_size=64 conf=high
func (u *userTokenSource) Token() (*oauth2.Token, error) {
	src, err := u.source()
	if err != nil {
		return nil, err
	}
	return src.Token()
}

// Folded artifacts: (*userTokenSource).source.deferwrap1 @0x141b5c180 (64).
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*userTokenSource).source @0x141b416a0 pclntab_size=928 conf=high
func (u *userTokenSource) source() (oauth2.TokenSource, error) {
	pinned, err := u.store.pinned()
	if err != nil {
		return nil, fmt.Errorf("cannot read the OAuth token of MCP server %s: %w", u.serverName, err)
	}
	key := pinned.scopedKey(u.serverURL)

	u.mu.Lock()
	defer u.mu.Unlock()

	if u.src != nil && u.key == key {
		return u.src, nil
	}
	creds := pinned.findCredentials(context.Background(), u.serverURL)
	if creds == nil {
		return nil, fmt.Errorf("not signed in to MCP server %s with the current account", u.serverName)
	}
	src := newTokenSource(pinned, u.serverURL, creds)
	u.key = key
	u.src = src
	return src, nil
}

// newTokenSource builds a static or auto-refreshing persisting oauth2.TokenSource
// from persisted clientCredentials.
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.newTokenSource @0x141b45a20 pclntab_size=896 conf=high
func newTokenSource(store credentialStore, serverURL string, creds *clientCredentials) oauth2.TokenSource {
	if creds.Token.RefreshToken == "" {
		return oauth2.StaticTokenSource(creds.Token)
	}

	var authStyle oauth2.AuthStyle
	if creds.ClientSecret == "" {
		authStyle = oauth2.AuthStyleInParams
	} else if creds.AuthStyle == oauth2.AuthStyleInParams || creds.AuthStyle == oauth2.AuthStyleInHeader {
		authStyle = creds.AuthStyle
	} else {
		authStyle = oauth2.AuthStyleAutoDetect
	}

	cfg := &oauth2.Config{
		ClientID:     creds.ClientID,
		ClientSecret: creds.ClientSecret,
		Endpoint: oauth2.Endpoint{
			TokenURL:  creds.TokenURL,
			AuthStyle: authStyle,
		},
	}
	base := cfg.TokenSource(context.Background(), creds.Token)
	return &persistingTokenSource{
		base:      base,
		store:     store,
		serverURL: serverURL,
		creds:     *creds,
	}
}

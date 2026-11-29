package codeassistclient

import (
	"context"
	"crypto/rand"
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net"
	"net/http"
	"net/url"
	"os"
	"strings"
	"time"

	"golang.org/x/oauth2"

	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/constants"
)

// AuthMode values returned by AuthProvider.ResolveAuthMode.
const (
	AuthModeUnspecified                AuthMode = ""
	AuthModePersonalConsumer           AuthMode = "personal_consumer"
	AuthModeBusinessAgentPlatformPayGo AuthMode = "business_agent_platform_paygo"
	AuthModeBusinessLicensedEnterprise AuthMode = "business_licensed_enterprise"
	AuthModeGeminiAPIKey               AuthMode = "gemini_api_key"
	AuthModeGateway                    AuthMode = "gateway"
)

const (
	// Default endpoints switched by UpdateEndpointURL.
	defaultProdCloudCodeURL  = "https://cloudcode-pa.googleapis.com"
	defaultDailyCloudCodeURL = "https://daily-cloudcode-pa.googleapis.com"

	// Embedded OAuth2 client IDs and secrets (overridable via Override* vars or env).
	// secret: .rdata 0x14425d54c len 73
	defaultConsumerOAuthClientID = "1071006060591-tmhssin2h21lcre235vtolojh4g403ep.apps.googleusercontent.com"
	// secret: .rdata 0x1441b1594 len 35
	defaultConsumerOAuthClientSecret = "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"
	// secret: .rdata 0x14425acc4 len 72
	defaultBusinessOAuthClientID = "884354919052-36trc1jjb3tguiac32ov6cod268c5blh.apps.googleusercontent.com"
	// secret: .rdata 0x1441b1508 len 35
	defaultBusinessOAuthClientSecret = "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"
	// secret: .rdata 0x1441c0463 len 37
	defaultWIFOAuthClientID = "a2a6f0e3e-3ff0-462b-869a-47277df4c806"

	// OAuth2 scopes and token endpoints.
	aicodeScopeURL        = "https://www.googleapis.com/auth/aicode"
	googleAuthURL         = "https://accounts.google.com/o/oauth2/auth"
	googleDeviceAuthURL   = "https://oauth2.googleapis.com/device/code"
	googleTokenURL        = "https://oauth2.googleapis.com/token"
	stagingGaiaAuthURL    = "https://gaiastaging.corp.google.com/o/oauth2/auth"
	stagingGaiaTokenURL   = "https://gaiastaging.corp.google.com/o/oauth2/token"
	wifAuthURL            = "https://auth.cloud.google/authorize"
	wifTokenURL           = "https://sts.googleapis.com/v1/oauthtoken"

	defaultEarlyExpiry          = 5 * time.Minute
	defaultRefreshTimeout       = 30 * time.Second
	defaultTokenExchangeTimeout = 30 * time.Second
	maxTokenExchangeBodyBytes   = 64 * 1024
)

var (
	// UseStagingGaia switches Google OAuth2 AuthURL/TokenURL to gaiastaging.corp.google.com.
	// orig .bss global: 0x14c8d408e (set by CreateLanguageServerAndServe).
	UseStagingGaia bool

	// baseOAuthScopes matches global slice @0x14c763bd0 (used by Business/GCP-TOS config directly,
	// and extended with aicodeScopeURL in getOAuth2Config).
	baseOAuthScopes = []string{
		"https://www.googleapis.com/auth/cloud-platform",
		"https://www.googleapis.com/auth/userinfo.email",
		"https://www.googleapis.com/auth/userinfo.profile",
		"https://www.googleapis.com/auth/cclog",
		"https://www.googleapis.com/auth/experimentsandconfigs",
	}

	// wifOAuthScopes matches global slice @0x14c763bf0.
	wifOAuthScopes = []string{
		"https://www.googleapis.com/auth/cloud-platform",
		"openid",
		"email",
		"profile",
		"offline_access",
	}
)

func googleOAuth2Endpoint() oauth2.Endpoint {
	if UseStagingGaia {
		return oauth2.Endpoint{
			AuthURL:   stagingGaiaAuthURL,
			TokenURL:  stagingGaiaTokenURL,
			AuthStyle: oauth2.AuthStyleInParams,
		}
	}
	return oauth2.Endpoint{
		AuthURL:       googleAuthURL,
		DeviceAuthURL: googleDeviceAuthURL,
		TokenURL:      googleTokenURL,
		AuthStyle:     oauth2.AuthStyleInParams,
	}
}

func consumerOAuthClientID() string {
	if OverrideOAuthClientID != "" {
		return OverrideOAuthClientID
	}
	return defaultConsumerOAuthClientID
}

func consumerOAuthClientSecret() string {
	if OverrideOAuthClientSecret != "" {
		return OverrideOAuthClientSecret
	}
	if v := os.Getenv("ANTIGRAVITY_OAUTH_CLIENT_SECRET"); v != "" {
		return v
	}
	// secret: .rdata 0x1441b1594 len 35
	return defaultConsumerOAuthClientSecret
}

func businessOAuthClientID() string {
	if OverrideBusinessOAuthClientID != "" {
		return OverrideBusinessOAuthClientID
	}
	return defaultBusinessOAuthClientID
}

func businessOAuthClientSecret() string {
	if OverrideBusinessOAuthClientSecret != "" {
		return OverrideBusinessOAuthClientSecret
	}
	if v := os.Getenv("ANTIGRAVITY_BUSINESS_OAUTH_CLIENT_SECRET"); v != "" {
		return v
	}
	// secret: .rdata 0x1441b1508 len 35
	return defaultBusinessOAuthClientSecret
}

// getOAuth2Config returns the Consumer OAuth2 config (including auth/aicode scope).
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.getOAuth2Config @0x142d79da0 pclntab_size=1184 conf=high
func getOAuth2Config() *oauth2.Config {
	scopes := make([]string, 0, len(baseOAuthScopes)+1)
	scopes = append(scopes, baseOAuthScopes...)
	scopes = append(scopes, aicodeScopeURL)
	return &oauth2.Config{
		ClientID:     consumerOAuthClientID(),
		ClientSecret: consumerOAuthClientSecret(),
		Scopes:       scopes,
		Endpoint:     googleOAuth2Endpoint(),
	}
}

// getBusinessOAuth2Config returns the Business / GCP-TOS OAuth2 config (without auth/aicode).
// Inlined into HostAuthProvider.GetTokenSource and AntigravityHubAuthProvider.GetTokenSource.
func getBusinessOAuth2Config() *oauth2.Config {
	scopes := make([]string, len(baseOAuthScopes))
	copy(scopes, baseOAuthScopes)
	return &oauth2.Config{
		ClientID:     businessOAuthClientID(),
		ClientSecret: businessOAuthClientSecret(),
		Scopes:       scopes,
		Endpoint:     googleOAuth2Endpoint(),
	}
}

// getWIFOAuth2Config returns the Workforce Identity Federation (WIF) OAuth2 config.
// Inlined into AntigravityHubAuthProvider.GetTokenSource.
func getWIFOAuth2Config() *oauth2.Config {
	scopes := make([]string, len(wifOAuthScopes))
	copy(scopes, wifOAuthScopes)
	return &oauth2.Config{
		ClientID: defaultWIFOAuthClientID,
		Scopes:   scopes,
		Endpoint: oauth2.Endpoint{
			AuthURL:   wifAuthURL,
			TokenURL:  wifTokenURL,
			AuthStyle: oauth2.AuthStyleInParams,
		},
	}
}

// generateState returns a 16-byte cryptographically random state encoded with RawURLEncoding.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.generateState @0x142da2dc0 pclntab_size=96 conf=high
func generateState() string {
	b := make([]byte, 16)
	_, _ = rand.Read(b)
	return base64.RawURLEncoding.EncodeToString(b)
}

// =============================================================================
// CodeAssistClient.GetOAuthToken
// =============================================================================

// GetOAuthToken acquires the active OAuth2 token from AuthProvider, notifying caches if the
// underlying TokenSource changed.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GetOAuthToken @0x142d68500 pclntab_size=576 conf=high
func (c *CodeAssistClient) GetOAuthToken(ctx context.Context) (*oauth2.Token, error) {
	c.getOAuthTokenMu.Lock()
	defer c.getOAuthTokenMu.Unlock()

	ts, changed, err := c.AuthProvider.GetTokenSource(ctx)
	if err != nil {
		return nil, fmt.Errorf("error getting token source from auth provider: %w", err)
	}
	if ts == nil {
		return nil, nil
	}
	if changed {
		c.onTokenChangedAtEpoch()
	}
	tok, err := ts.Token()
	if err != nil {
		return nil, fmt.Errorf("failed to compute token: %w", err)
	}
	return tok, nil
}

// =============================================================================
// HostAuthProvider
// =============================================================================

// NewHostAuthProvider constructs a HostAuthProvider backed by Electron's HostBridge.
func NewHostAuthProvider(hostBridge HostBridgeOAuthTokenProvider, endpointURL, configCloudCodeURL string) *HostAuthProvider {
	return &HostAuthProvider{
		hostBridge:         hostBridge,
		configCloudCodeURL: configCloudCodeURL,
		endpointURL:        endpointURL,
		baseHttpClient:     CreateCloudCodeHTTPClient(endpointURL),
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*HostAuthProvider).GetTokenSource @0x142d553e0 pclntab_size=2528 conf=high
func (p *HostAuthProvider) GetTokenSource(ctx context.Context) (oauth2.TokenSource, bool, error) {
	if p.hostBridge == nil {
		return nil, false, constants.ErrNotLoggedIn
	}
	info, err := p.hostBridge.GetOAuthToken(ctx)
	if err != nil {
		return nil, false, fmt.Errorf("host bridge error: %w", err)
	}
	if info == nil || info.GetAccessToken() == "" {
		return nil, false, constants.ErrNotLoggedIn
	}

	var expiry time.Time
	if ts := info.GetExpiry(); ts != nil {
		expiry = ts.AsTime()
	}
	isGcpTos := info.GetIsGcpTos()
	p.lastTokenIsGcpTos.Store(isGcpTos)

	key := hostTokenSourceKey{
		accessToken:    info.GetAccessToken(),
		refreshToken:   info.GetRefreshToken(),
		expiryUnixNano: expiry.UnixNano(),
		isGcpTos:       isGcpTos,
	}

	p.tokenSourceMu.Lock()
	defer p.tokenSourceMu.Unlock()

	changed := false
	if p.cachedTokenSource == nil || p.cachedTokenSourceKey != key {
		changed = p.cachedTokenSourceKey.accessToken != key.accessToken ||
			p.cachedTokenSourceKey.isGcpTos != key.isGcpTos
		if p.cachedTokenSourceKey.accessToken != key.accessToken {
			p.UpdateEndpointURL(isGcpTos, false, nil)
		}
		var cfg *oauth2.Config
		if isGcpTos {
			cfg = getBusinessOAuth2Config()
		} else {
			cfg = getOAuth2Config()
		}
		tok := &oauth2.Token{
			AccessToken:  info.GetAccessToken(),
			TokenType:    info.GetTokenType(),
			RefreshToken: info.GetRefreshToken(),
			Expiry:       expiry,
		}
		p.cachedTokenSource = newRefreshingTokenSource(context.Background(), cfg, tok, defaultEarlyExpiry, defaultRefreshTimeout)
		p.cachedTokenSourceKey = key
	}

	return &contextTokenSource{base: p.cachedTokenSource, ctx: ctx}, changed, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*HostAuthProvider).GetOAuthTokenInfo @0x142d55dc0 pclntab_size=480 conf=high
func (p *HostAuthProvider) GetOAuthTokenInfo(ctx context.Context) (*lspb.OAuthTokenInfo, error) {
	if p.hostBridge == nil {
		return nil, constants.ErrNotLoggedIn
	}
	info, err := p.hostBridge.GetOAuthToken(ctx)
	if err != nil {
		return nil, err
	}
	if info == nil {
		return nil, nil
	}
	return &lspb.OAuthTokenInfo{
		AccessToken:  info.GetAccessToken(),
		TokenType:    info.GetTokenType(),
		RefreshToken: info.GetRefreshToken(),
		Expiry:       info.GetExpiry(),
		IsGcpTos:     info.GetIsGcpTos(),
	}, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*HostAuthProvider).GetCAICProject @0x142d55fa0 pclntab_size=32 conf=high
func (*HostAuthProvider) GetCAICProject(context.Context) (string, error) { return "", nil }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*HostAuthProvider).GetGCPLocation @0x142d55fc0 pclntab_size=32 conf=high
func (*HostAuthProvider) GetGCPLocation(context.Context) (string, error) { return "", nil }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*HostAuthProvider).IsBusinessPayGo @0x142d55fe0 pclntab_size=32 conf=high
func (*HostAuthProvider) IsBusinessPayGo(context.Context) (bool, error) { return false, nil }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*HostAuthProvider).IsBusinessEnterprise @0x142d56000 pclntab_size=32 conf=high
func (*HostAuthProvider) IsBusinessEnterprise(context.Context) bool { return false }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*HostAuthProvider).GetUserTier @0x142d56020 pclntab_size=32 conf=high
func (*HostAuthProvider) GetUserTier() (string, string) { return "", "" }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*HostAuthProvider).SetUserTier @0x142d56040 pclntab_size=32 conf=high
func (*HostAuthProvider) SetUserTier(string, string) {}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*HostAuthProvider).ResolveAuthMode @0x142d56060 pclntab_size=32 conf=high
func (*HostAuthProvider) ResolveAuthMode(context.Context) (AuthMode, error) {
	return AuthModePersonalConsumer, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*HostAuthProvider).isLastTokenGCPTOS @0x142d56080 pclntab_size=32 conf=high
func (p *HostAuthProvider) isLastTokenGCPTOS() bool { return p.lastTokenIsGcpTos.Load() }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*HostAuthProvider).GetHTTPClient @0x142d560a0 pclntab_size=480 conf=high
func (p *HostAuthProvider) GetHTTPClient(ctx context.Context, onTokenChanged func()) (*http.Client, error) {
	ts, changed, err := p.GetTokenSource(ctx)
	if err != nil {
		return nil, fmt.Errorf("error getting token source: %w", err)
	}
	if changed && onTokenChanged != nil {
		onTokenChanged()
	}
	return wrapHTTPClientWithTokenSource(p.baseHttpClient, ts), nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*HostAuthProvider).GetAuthMethod @0x142d562c0 pclntab_size=32 conf=high
func (*HostAuthProvider) GetAuthMethod() string { return "consumer" }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*HostAuthProvider).GetWIFProvider @0x142d562e0 pclntab_size=32 conf=high
func (*HostAuthProvider) GetWIFProvider() string { return "" }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*HostAuthProvider).GetEndpointURL @0x142d56300 pclntab_size=224 conf=high
func (p *HostAuthProvider) GetEndpointURL(context.Context) string {
	p.urlMu.RLock()
	defer p.urlMu.RUnlock()
	return p.endpointURL
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*HostAuthProvider).SetEndpointURL @0x142d563e0 pclntab_size=224 conf=high
func (p *HostAuthProvider) SetEndpointURL(endpointURL string) {
	p.urlMu.Lock()
	defer p.urlMu.Unlock()
	p.endpointURL = endpointURL
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*HostAuthProvider).UpdateEndpointURL @0x142d564c0 pclntab_size=352 conf=high
func (p *HostAuthProvider) UpdateEndpointURL(isGcpTos bool, _ bool, loadResp *v1internalpb.LoadCodeAssistResponse) {
	if envURL := os.Getenv("CLOUD_CODE_URL"); envURL != "" {
		p.SetEndpointURL(envURL)
		return
	}
	if p.configCloudCodeURL != "" &&
		p.configCloudCodeURL != defaultDailyCloudCodeURL &&
		p.configCloudCodeURL != defaultProdCloudCodeURL {
		return
	}
	if isGcpTos || loadResp.GetPaidTier().GetUsesGcpTos() {
		p.SetEndpointURL(defaultProdCloudCodeURL)
		return
	}
	p.SetEndpointURL(defaultDailyCloudCodeURL)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*HostAuthProvider).IsEval @0x142d56620 pclntab_size=32 conf=high
func (*HostAuthProvider) IsEval() bool { return false }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*HostAuthProvider).ShouldUseCAICProjectAsOverride @0x142d56640 pclntab_size=32 conf=high
func (*HostAuthProvider) ShouldUseCAICProjectAsOverride() bool { return false }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*HostAuthProvider).SetHTTPHeaders @0x142d56660 pclntab_size=32 conf=high
func (*HostAuthProvider) SetHTTPHeaders(*http.Request) {}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*HostAuthProvider).GetEntitlement @0x142d56680 pclntab_size=32 conf=high
func (*HostAuthProvider) GetEntitlement(context.Context) (*Entitlement, error) { return nil, nil }

// =============================================================================
// StandaloneAuthProvider
// =============================================================================

// NewStandaloneAuthProvider initializes a StandaloneAuthProvider using JETSKI_OAUTH_TOKEN /
// JETSKI_TEST_GAIA_TOKEN if set, otherwise executing DoStandaloneAuth.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.NewStandaloneAuthProvider @0x142d566a0 pclntab_size=512 conf=high
func NewStandaloneAuthProvider(ctx context.Context, endpointURL string) (*StandaloneAuthProvider, error) {
	p := &StandaloneAuthProvider{
		baseHTTPClient: CreateCloudCodeHTTPClient(endpointURL),
		endpointURL:    endpointURL,
	}
	envTok := os.Getenv("JETSKI_OAUTH_TOKEN")
	if envTok == "" {
		envTok = os.Getenv("JETSKI_TEST_GAIA_TOKEN")
	}
	if envTok != "" {
		log.InfoContextf(ctx, "Using OAuth token from environment variable")
		p.tokenSource = oauth2.StaticTokenSource(&oauth2.Token{AccessToken: envTok})
		return p, nil
	}
	if err := p.DoStandaloneAuth(ctx); err != nil {
		return nil, err
	}
	return p, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StandaloneAuthProvider).GetTokenSource @0x142d568a0 pclntab_size=288 conf=high
func (p *StandaloneAuthProvider) GetTokenSource(ctx context.Context) (oauth2.TokenSource, bool, error) {
	p.tokenMu.Lock()
	defer p.tokenMu.Unlock()
	if p.tokenSource == nil {
		return nil, false, constants.ErrNotLoggedIn
	}
	return p.tokenSource, false, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StandaloneAuthProvider).GetCAICProject @0x142d569c0 pclntab_size=32 conf=high
func (*StandaloneAuthProvider) GetCAICProject(context.Context) (string, error) { return "", nil }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StandaloneAuthProvider).GetGCPLocation @0x142d569e0 pclntab_size=32 conf=high
func (*StandaloneAuthProvider) GetGCPLocation(context.Context) (string, error) { return "", nil }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StandaloneAuthProvider).IsBusinessPayGo @0x142d56a00 pclntab_size=32 conf=high
func (*StandaloneAuthProvider) IsBusinessPayGo(context.Context) (bool, error) { return false, nil }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StandaloneAuthProvider).IsBusinessEnterprise @0x142d56a20 pclntab_size=32 conf=high
func (*StandaloneAuthProvider) IsBusinessEnterprise(context.Context) bool { return false }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StandaloneAuthProvider).ResolveAuthMode @0x142d56a40 pclntab_size=32 conf=high
func (*StandaloneAuthProvider) ResolveAuthMode(context.Context) (AuthMode, error) {
	return AuthModePersonalConsumer, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StandaloneAuthProvider).GetHTTPClient @0x142d56a60 pclntab_size=480 conf=high
func (p *StandaloneAuthProvider) GetHTTPClient(ctx context.Context, onTokenChanged func()) (*http.Client, error) {
	ts, changed, err := p.GetTokenSource(ctx)
	if err != nil {
		return nil, fmt.Errorf("error getting token source: %w", err)
	}
	if changed && onTokenChanged != nil {
		onTokenChanged()
	}
	return wrapHTTPClientWithTokenSource(p.baseHTTPClient, ts), nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StandaloneAuthProvider).GetAuthMethod @0x142d56c80 pclntab_size=32 conf=high
func (*StandaloneAuthProvider) GetAuthMethod() string { return "standalone" }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StandaloneAuthProvider).GetWIFProvider @0x142d56ca0 pclntab_size=32 conf=high
func (*StandaloneAuthProvider) GetWIFProvider() string { return "" }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StandaloneAuthProvider).GetUserTier @0x142d56cc0 pclntab_size=32 conf=high
func (*StandaloneAuthProvider) GetUserTier() (string, string) { return "", "" }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StandaloneAuthProvider).SetUserTier @0x142d56ce0 pclntab_size=32 conf=high
func (*StandaloneAuthProvider) SetUserTier(string, string) {}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StandaloneAuthProvider).GetEndpointURL @0x142d56d00 pclntab_size=224 conf=high
func (p *StandaloneAuthProvider) GetEndpointURL(context.Context) string {
	p.urlMu.RLock()
	defer p.urlMu.RUnlock()
	return p.endpointURL
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StandaloneAuthProvider).SetEndpointURL @0x142d56de0 pclntab_size=224 conf=high
func (p *StandaloneAuthProvider) SetEndpointURL(endpointURL string) {
	p.urlMu.Lock()
	defer p.urlMu.Unlock()
	p.endpointURL = endpointURL
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StandaloneAuthProvider).IsEval @0x142d56ec0 pclntab_size=32 conf=high
func (*StandaloneAuthProvider) IsEval() bool { return false }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StandaloneAuthProvider).ShouldUseCAICProjectAsOverride @0x142d56ee0 pclntab_size=32 conf=high
func (*StandaloneAuthProvider) ShouldUseCAICProjectAsOverride() bool { return false }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StandaloneAuthProvider).SetHTTPHeaders @0x142d56f00 pclntab_size=32 conf=high
func (*StandaloneAuthProvider) SetHTTPHeaders(*http.Request) {}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StandaloneAuthProvider).GetEntitlement @0x142d56f20 pclntab_size=32 conf=high
func (*StandaloneAuthProvider) GetEntitlement(context.Context) (*Entitlement, error) { return nil, nil }

// DoStandaloneAuth loads or interactively acquires a standalone OAuth2 token in ~/.gemini/jetski-standalone-oauth-token.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StandaloneAuthProvider).DoStandaloneAuth @0x142da1280 pclntab_size=224 conf=high
func (p *StandaloneAuthProvider) DoStandaloneAuth(ctx context.Context) error {
	storage, err := NewFileTokenStorage()
	if err != nil {
		return err
	}
	return p.ensureValidToken(ctx, storage)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StandaloneAuthProvider).ensureValidToken @0x142da1360 pclntab_size=2912 conf=high
func (p *StandaloneAuthProvider) ensureValidToken(ctx context.Context, storage TokenStorage) error {
	p.tokenMu.Lock()
	defer p.tokenMu.Unlock()

	cfg := getOAuth2Config()
	if p.tokenSource != nil {
		if _, err := p.tokenSource.Token(); err == nil {
			return nil
		}
	}

	tok, _, _, _, _, err := storage.LoadToken()
	if err == nil && tok != nil {
		base := newRefreshingTokenSource(context.Background(), cfg, tok, defaultEarlyExpiry, defaultRefreshTimeout)
		sts := &savingTokenSource{
			base:         base,
			tokenStorage: storage,
			lastToken:    tok,
			authMethod:   "standalone",
		}
		if _, err := sts.Token(); err == nil {
			p.tokenSource = sts
			return nil
		}
		log.Warningf("Saved token invalid or refresh failed; re-authenticating")
	}

	newTok, err := p.performAuthFlow(ctx, cfg)
	if err != nil {
		return err
	}
	if err := storage.SaveToken(newTok, "standalone"); err != nil {
		log.Warningf("Failed to save standalone OAuth token: %v", err)
	}
	base := newRefreshingTokenSource(context.Background(), cfg, newTok, defaultEarlyExpiry, defaultRefreshTimeout)
	p.tokenSource = &savingTokenSource{
		base:         base,
		tokenStorage: storage,
		lastToken:    newTok,
		authMethod:   "standalone",
	}
	return nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StandaloneAuthProvider).performAuthFlow @0x142da22e0 pclntab_size=2784 conf=high
// Closures func1 @0x142db9720, func2 @0x142db9600, func3 @0x142db93e0 folded inline.
func (p *StandaloneAuthProvider) performAuthFlow(ctx context.Context, cfg *oauth2.Config) (*oauth2.Token, error) {
	ln, err := net.Listen("tcp", "localhost:0")
	if err != nil {
		return nil, fmt.Errorf("failed to listen on localhost: %w", err)
	}
	defer ln.Close()

	addr := ln.Addr().(*net.TCPAddr)
	cfgCopy := *cfg
	cfgCopy.RedirectURL = fmt.Sprintf("http://localhost:%d/auth/callback", addr.Port)

	state := generateState()
	verifier := oauth2.GenerateVerifier()
	authURL := cfgCopy.AuthCodeURL(
		state,
		oauth2.AccessTypeOffline,
		oauth2.S256ChallengeOption(verifier),
	)

	codeCh := make(chan string, 1)
	errCh := make(chan error, 1)

	mux := http.NewServeMux()
	mux.HandleFunc("/auth/callback", func(w http.ResponseWriter, r *http.Request) {
		if r.FormValue("state") != state {
			http.Error(w, "Invalid state parameter", http.StatusBadRequest)
			select {
			case errCh <- fmt.Errorf("invalid state parameter"):
			default:
			}
			return
		}
		code := r.FormValue("code")
		if code == "" {
			http.Error(w, "No code in callback", http.StatusBadRequest)
			select {
			case errCh <- fmt.Errorf("no code in callback"):
			default:
			}
			return
		}
		_, _ = fmt.Fprintf(w, "Authentication successful! You can close this window.")
		select {
		case codeCh <- code:
		default:
		}
	})

	srv := &http.Server{Handler: mux}
	go func() {
		if err := srv.Serve(ln); err != nil && !errors.Is(err, http.ErrServerClosed) {
			log.Errorf("HTTP server error: %v", err)
		}
	}()

	log.Infof("Please visit this URL to authenticate:\n%s", authURL)

	go func() {
		log.Infof("Enter the redirect URL (if redirect failed):")
		var raw string
		if _, err := fmt.Fscan(os.Stdin, &raw); err != nil {
			select {
			case errCh <- fmt.Errorf("failed to read input: %w", err):
			default:
			}
			return
		}
		u, err := url.Parse(raw)
		if err != nil {
			return
		}
		if code := u.Query().Get("code"); code != "" {
			select {
			case codeCh <- code:
			default:
			}
		}
	}()

	var code string
	select {
	case code = <-codeCh:
	case err := <-errCh:
		_ = srv.Shutdown(context.Background())
		return nil, err
	case <-ctx.Done():
		_ = srv.Shutdown(context.Background())
		return nil, ctx.Err()
	}

	_ = srv.Shutdown(context.Background())

	exchCtx := ctx
	if p.baseHTTPClient != nil {
		exchCtx = context.WithValue(exchCtx, oauth2.HTTPClient, p.baseHTTPClient)
	}
	tok, err := cfgCopy.Exchange(exchCtx, code, oauth2.VerifierOption(verifier))
	if err != nil {
		return nil, fmt.Errorf("failed to exchange code for token: %w", err)
	}
	log.Infof("Successfully authenticated.")
	return tok, nil
}

// =============================================================================
// CLIAuthProvider
// =============================================================================

// NewCLIAuthProvider creates a CLIAuthProvider configured with the given endpoint URL.
func NewCLIAuthProvider(endpointURL string) *CLIAuthProvider {
	return &CLIAuthProvider{
		baseHTTPClient: CreateCloudCodeHTTPClient(endpointURL),
		endpointURL:    endpointURL,
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).SetTokenSource @0x142d56f40 pclntab_size=256 conf=high
func (p *CLIAuthProvider) SetTokenSource(ts oauth2.TokenSource) {
	p.tokenMu.Lock()
	defer p.tokenMu.Unlock()
	p.tokenSource = ts
	p.tokenChanged = true
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).SetQuotaProject @0x142d57040 pclntab_size=256 conf=high
func (p *CLIAuthProvider) SetQuotaProject(project string) {
	p.tokenMu.Lock()
	defer p.tokenMu.Unlock()
	p.quotaProject = project
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).SetProjectID @0x142d57140 pclntab_size=64 conf=high
func (p *CLIAuthProvider) SetProjectID(projectID string) {
	p.SetQuotaProject(projectID)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).SetLocation @0x142d57180 pclntab_size=256 conf=high
func (p *CLIAuthProvider) SetLocation(location string) {
	p.tokenMu.Lock()
	defer p.tokenMu.Unlock()
	p.location = location
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).SetUserTier @0x142d57280 pclntab_size=320 conf=high
func (p *CLIAuthProvider) SetUserTier(tier, displayName string) {
	p.tokenMu.Lock()
	defer p.tokenMu.Unlock()
	p.userTier = tier
	p.tierDisplayName = displayName
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).SetTokenStorage @0x142d573c0 pclntab_size=256 conf=high
func (p *CLIAuthProvider) SetTokenStorage(storage TokenStorage) {
	p.tokenMu.Lock()
	defer p.tokenMu.Unlock()
	p.tokenStorage = storage
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).SaveProjectAndRegion @0x142d574c0 pclntab_size=288 conf=high
func (p *CLIAuthProvider) SaveProjectAndRegion(projectID, region string) error {
	p.tokenMu.Lock()
	storage := p.tokenStorage
	p.tokenMu.Unlock()
	if storage == nil {
		return nil
	}
	return storage.SaveProjectAndRegion(projectID, region)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).SaveUserTier @0x142d575e0 pclntab_size=288 conf=high
func (p *CLIAuthProvider) SaveUserTier(tier, displayName string) error {
	p.tokenMu.Lock()
	storage := p.tokenStorage
	p.tokenMu.Unlock()
	if storage == nil {
		return nil
	}
	return storage.SaveUserTier(tier, displayName)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).SetAuthMethod @0x142d57700 pclntab_size=256 conf=high
func (p *CLIAuthProvider) SetAuthMethod(method string) {
	p.tokenMu.Lock()
	defer p.tokenMu.Unlock()
	p.authMethod = method
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).GetAuthMethod @0x142d57800 pclntab_size=224 conf=high
func (p *CLIAuthProvider) GetAuthMethod() string {
	p.tokenMu.Lock()
	defer p.tokenMu.Unlock()
	return p.authMethod
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).SetWIFProvider @0x142d578e0 pclntab_size=256 conf=high
func (p *CLIAuthProvider) SetWIFProvider(provider string) {
	p.tokenMu.Lock()
	defer p.tokenMu.Unlock()
	p.wifProvider = provider
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).GetWIFProvider @0x142d579e0 pclntab_size=224 conf=high
func (p *CLIAuthProvider) GetWIFProvider() string {
	p.tokenMu.Lock()
	defer p.tokenMu.Unlock()
	return p.wifProvider
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).GetUserTier @0x142d57ac0 pclntab_size=256 conf=high
func (p *CLIAuthProvider) GetUserTier() (string, string) {
	p.tokenMu.Lock()
	defer p.tokenMu.Unlock()
	return p.userTier, p.tierDisplayName
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).SetQuotaProjectFetcher @0x142d57fa0 pclntab_size=224 conf=high
func (p *CLIAuthProvider) SetQuotaProjectFetcher(fn func(context.Context) string) {
	p.tokenMu.Lock()
	defer p.tokenMu.Unlock()
	p.getQuotaProject = fn
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).SetGCPLocationFetcher @0x142d58080 pclntab_size=224 conf=high
func (p *CLIAuthProvider) SetGCPLocationFetcher(fn func(context.Context) string) {
	p.tokenMu.Lock()
	defer p.tokenMu.Unlock()
	p.getGCPLocation = fn
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).SetUserTierFetcher @0x142d58160 pclntab_size=224 conf=high
func (p *CLIAuthProvider) SetUserTierFetcher(fn func(context.Context) string) {
	p.tokenMu.Lock()
	defer p.tokenMu.Unlock()
	p.getUserTier = fn
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).SetIsBusinessAuthFetcher @0x142d58240 pclntab_size=224 conf=high
func (p *CLIAuthProvider) SetIsBusinessAuthFetcher(fn func(context.Context) bool) {
	p.tokenMu.Lock()
	defer p.tokenMu.Unlock()
	p.getIsBusinessAuth = fn
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).SetIsADCFetcher @0x142d58320 pclntab_size=224 conf=high
func (p *CLIAuthProvider) SetIsADCFetcher(fn func(context.Context) bool) {
	p.tokenMu.Lock()
	defer p.tokenMu.Unlock()
	p.getIsADC = fn
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).SetEnableBusinessLogin @0x142d58400 pclntab_size=320 conf=high
func (p *CLIAuthProvider) SetEnableBusinessLogin(enable bool) {
	p.tokenMu.Lock()
	defer p.tokenMu.Unlock()
	p.enableBusinessLogin = enable
	log.Infof("[AuthProvider] SetEnableBusinessLogin called with enable: %v", enable)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).IsBusinessLoginEnabled @0x142d58540 pclntab_size=192 conf=high
func (p *CLIAuthProvider) IsBusinessLoginEnabled() bool {
	p.tokenMu.Lock()
	defer p.tokenMu.Unlock()
	return p.enableBusinessLogin
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).GetTokenSource @0x142d58600 pclntab_size=384 conf=high
func (p *CLIAuthProvider) GetTokenSource(ctx context.Context) (oauth2.TokenSource, bool, error) {
	p.tokenMu.Lock()
	defer p.tokenMu.Unlock()
	if p.tokenSource == nil {
		return nil, false, constants.ErrNotLoggedIn
	}
	changed := p.tokenChanged
	p.tokenChanged = false
	return p.tokenSource, changed, nil
}

// HasToken reports whether CLIAuthProvider currently holds a non-nil TokenSource.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).HasToken @0x142d58780 pclntab_size=192 conf=high
// deferwrap1 @0x142db4ec0 folded inline.
func (p *CLIAuthProvider) HasToken() bool {
	p.tokenMu.Lock()
	defer p.tokenMu.Unlock()
	return p.tokenSource != nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).GetCAICProject @0x142d58840 pclntab_size=288 conf=high
func (p *CLIAuthProvider) GetCAICProject(ctx context.Context) (string, error) {
	p.tokenMu.Lock()
	proj := p.quotaProject
	fetcher := p.getQuotaProject
	p.tokenMu.Unlock()
	if proj != "" {
		return proj, nil
	}
	if fetcher != nil {
		return fetcher(ctx), nil
	}
	return "", nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).GetGCPLocation @0x142d58960 pclntab_size=288 conf=high
func (p *CLIAuthProvider) GetGCPLocation(ctx context.Context) (string, error) {
	p.tokenMu.Lock()
	loc := p.location
	fetcher := p.getGCPLocation
	p.tokenMu.Unlock()
	if loc != "" {
		return loc, nil
	}
	if fetcher != nil {
		return fetcher(ctx), nil
	}
	return "", nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).IsBusinessPayGo @0x142d58a80 pclntab_size=128 conf=high
func (p *CLIAuthProvider) IsBusinessPayGo(ctx context.Context) (bool, error) {
	mode, err := p.ResolveAuthMode(ctx)
	if err != nil {
		return false, err
	}
	return mode == AuthModeBusinessAgentPlatformPayGo, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).IsBusinessEnterprise @0x142d58b00 pclntab_size=128 conf=high
func (p *CLIAuthProvider) IsBusinessEnterprise(ctx context.Context) bool {
	mode, err := p.ResolveAuthMode(ctx)
	return err == nil && mode == AuthModeBusinessLicensedEnterprise
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).isBusinessAuth @0x142d591e0 pclntab_size=224 conf=high
func (p *CLIAuthProvider) isBusinessAuth(ctx context.Context) bool {
	p.tokenMu.Lock()
	fetcher := p.getIsBusinessAuth
	p.tokenMu.Unlock()
	if fetcher != nil {
		return fetcher(ctx)
	}
	return false
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).isADC @0x142d59100 pclntab_size=224 conf=high
func (p *CLIAuthProvider) isADC(ctx context.Context) bool {
	p.tokenMu.Lock()
	fetcher := p.getIsADC
	p.tokenMu.Unlock()
	if fetcher != nil {
		return fetcher(ctx)
	}
	return false
}

// UsesADC reports whether the active CLI credentials come from Application Default Credentials (inlined helper).
func (p *CLIAuthProvider) UsesADC(ctx context.Context) bool {
	return p.isADC(ctx)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).ResolveAuthMode @0x142d58b80 pclntab_size=1408 conf=high
func (p *CLIAuthProvider) ResolveAuthMode(ctx context.Context) (AuthMode, error) {
	p.tokenMu.Lock()
	ts := p.tokenSource
	p.tokenMu.Unlock()
	if ts == nil {
		return AuthModeUnspecified, nil
	}
	if p.isBusinessAuth(ctx) {
		if p.IsBusinessLoginEnabled() {
			ent, err := p.GetEntitlement(ctx)
			if err != nil {
				log.Warningf("[AuthProvider] ResolveAuthMode: error getting entitlement: %v", err)
			}
			if ent != nil && ent.UserTier != "" {
				return AuthModeBusinessLicensedEnterprise, nil
			}
		}
		proj, err := p.GetCAICProject(ctx)
		if err != nil {
			log.Warningf("[AuthProvider] ResolveAuthMode: error getting CAIC project: %v", err)
		}
		if proj != "" {
			return AuthModeBusinessAgentPlatformPayGo, nil
		}
		return AuthModeUnspecified, nil
	}
	return AuthModePersonalConsumer, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).GetHTTPClient @0x142d592c0 pclntab_size=480 conf=high
func (p *CLIAuthProvider) GetHTTPClient(ctx context.Context, onTokenChanged func()) (*http.Client, error) {
	ts, changed, err := p.GetTokenSource(ctx)
	if err != nil {
		return nil, fmt.Errorf("error getting token source: %w", err)
	}
	if changed && onTokenChanged != nil {
		onTokenChanged()
	}
	return wrapHTTPClientWithTokenSource(p.baseHTTPClient, ts), nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).GetEndpointURL @0x142d594e0 pclntab_size=224 conf=high
func (p *CLIAuthProvider) GetEndpointURL(context.Context) string {
	p.urlMu.RLock()
	defer p.urlMu.RUnlock()
	return p.endpointURL
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).SetEndpointURL @0x142d595c0 pclntab_size=224 conf=high
func (p *CLIAuthProvider) SetEndpointURL(endpointURL string) {
	p.urlMu.Lock()
	defer p.urlMu.Unlock()
	p.endpointURL = endpointURL
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).UpdateEndpointURL @0x142d596a0 pclntab_size=992 conf=high
func (p *CLIAuthProvider) UpdateEndpointURL(isGcpTos bool, preserveCustom bool, loadResp *v1internalpb.LoadCodeAssistResponse) {
	p.urlMu.RLock()
	cur := p.endpointURL
	p.urlMu.RUnlock()

	if preserveCustom && cur != "" && cur != defaultProdCloudCodeURL && cur != defaultDailyCloudCodeURL {
		log.V(2).Infof("[CLIAuthProvider] UpdateEndpointURL: preserving custom endpoint %q", cur)
		return
	}
	if envURL := os.Getenv("CLOUD_CODE_URL"); envURL != "" {
		log.V(2).Infof("[CLIAuthProvider] UpdateEndpointURL called with CLOUD_CODE_URL: %q", envURL)
		p.SetEndpointURL(envURL)
		return
	}
	if isGcpTos || p.GetAuthMethod() == "gcp" {
		p.SetEndpointURL(defaultProdCloudCodeURL)
		return
	}
	if p.GetAuthMethod() == "consumer" {
		p.SetEndpointURL(defaultDailyCloudCodeURL)
		return
	}
	if loadResp == nil || loadResp.GetPaidTier().GetUsesGcpTos() {
		p.SetEndpointURL(defaultProdCloudCodeURL)
		return
	}
	p.SetEndpointURL(defaultDailyCloudCodeURL)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).IsEval @0x142d59a80 pclntab_size=32 conf=high
func (*CLIAuthProvider) IsEval() bool { return false }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).ShouldUseCAICProjectAsOverride @0x142d59aa0 pclntab_size=160 conf=high
func (p *CLIAuthProvider) ShouldUseCAICProjectAsOverride() bool {
	p.tokenMu.Lock()
	defer p.tokenMu.Unlock()
	return p.quotaProject != ""
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).SetHTTPHeaders @0x142d59b40 pclntab_size=576 conf=high
func (p *CLIAuthProvider) SetHTTPHeaders(req *http.Request) {
	ctx := req.Context()
	mode, _ := p.ResolveAuthMode(ctx)
	if (mode == AuthModeBusinessAgentPlatformPayGo || mode == AuthModeBusinessLicensedEnterprise) && !p.isADC(ctx) {
		return
	}
	proj, err := p.GetCAICProject(ctx)
	if err == nil && proj != "" {
		req.Header.Set("X-Goog-User-Project", proj)
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).GetEntitlement @0x142d59d80 pclntab_size=512 conf=high
func (p *CLIAuthProvider) GetEntitlement(ctx context.Context) (*Entitlement, error) {
	if tier := os.Getenv("BAICODE_USER_TIER"); tier != "" {
		return &Entitlement{UserTier: tier}, nil
	}
	p.tokenMu.Lock()
	tier := p.userTier
	fetcher := p.getUserTier
	p.tokenMu.Unlock()
	if tier != "" {
		return &Entitlement{UserTier: tier}, nil
	}
	if fetcher != nil {
		if fetched := fetcher(ctx); fetched != "" {
			return &Entitlement{UserTier: fetched}, nil
		}
	}
	return nil, nil
}

// =============================================================================
// AntigravityHubAuthProvider
// =============================================================================

// NewAntigravityHubAuthProvider constructs an AntigravityHubAuthProvider with a cloud-code HTTP client.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.NewAntigravityHubAuthProvider @0x142d59f80 pclntab_size=256 conf=high
func NewAntigravityHubAuthProvider(endpointURL string, devMode bool, configCloudCodeURL string) *AntigravityHubAuthProvider {
	return &AntigravityHubAuthProvider{
		endpointURL:        endpointURL,
		baseHTTPClient:     CreateCloudCodeHTTPClient(endpointURL),
		devMode:            devMode,
		configCloudCodeURL: configCloudCodeURL,
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).SetProjectID @0x142d5a080 pclntab_size=416 conf=high
func (p *AntigravityHubAuthProvider) SetProjectID(projectID string) {
	p.mu.Lock()
	defer p.mu.Unlock()
	log.V(2).Infof("[AuthProvider] SetProjectID called with projectID: %q", projectID)
	p.projectID = projectID
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).SetLocation @0x142d5a220 pclntab_size=448 conf=high
func (p *AntigravityHubAuthProvider) SetLocation(location string) {
	p.mu.Lock()
	defer p.mu.Unlock()
	log.V(2).Infof("[AuthProvider] SetLocation called with location: %q", location)
	p.location = location
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).SetUserTier @0x142d5a3e0 pclntab_size=608 conf=high
func (p *AntigravityHubAuthProvider) SetUserTier(tier, displayName string) {
	p.mu.Lock()
	defer p.mu.Unlock()
	log.Infof("[AuthProvider] SetUserTier called with userTier: %q, tierDisplayName: %q", tier, displayName)
	p.userTier = tier
	p.tierDisplayName = displayName
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).GetUserTier @0x142d5a640 pclntab_size=256 conf=high
func (p *AntigravityHubAuthProvider) GetUserTier() (string, string) {
	p.mu.Lock()
	defer p.mu.Unlock()
	return p.userTier, p.tierDisplayName
}

// InvalidateEnterpriseLicense clears projectID, location, userTier, and tierDisplayName if the
// currently cached userTier matches expectedTier, and invokes OnLicenseInvalidated.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).InvalidateEnterpriseLicense @0x142d5a740 pclntab_size=512 conf=high
func (p *AntigravityHubAuthProvider) InvalidateEnterpriseLicense(expectedTier string) bool {
	if expectedTier == "" {
		return false
	}
	p.mu.Lock()
	if p.userTier != expectedTier {
		p.mu.Unlock()
		return false
	}
	p.projectID = ""
	p.location = ""
	p.userTier = ""
	p.tierDisplayName = ""
	onInvalidated := p.OnLicenseInvalidated
	p.mu.Unlock()

	log.Infof("[AuthProvider] Invalidated enterprise license tier %q", expectedTier)
	if onInvalidated != nil {
		onInvalidated(expectedTier)
	}
	return true
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).SetWIFProvider @0x142d5a940 pclntab_size=672 conf=high
func (p *AntigravityHubAuthProvider) SetWIFProvider(wifProvider string) {
	p.mu.Lock()
	defer p.mu.Unlock()
	log.Infof("[AuthProvider] SetWIFProvider called with wifProvider: %q", wifProvider)
	if p.wifProvider != wifProvider {
		p.cachedTokenSource = nil
		p.lastAppliedEmittedSeq = 0
	}
	p.wifProvider = wifProvider
	if wifProvider != "" {
		p.savedWIFProvider = wifProvider
		p.tokenGen++
		p.downscopedRefreshToken = ""
		p.downscopedToken = nil
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).GetWIFProvider @0x142d5abe0 pclntab_size=224 conf=high
func (p *AntigravityHubAuthProvider) GetWIFProvider() string {
	p.mu.Lock()
	defer p.mu.Unlock()
	if p.lockedWIFProvider != "" {
		return p.lockedWIFProvider
	}
	return p.wifProvider
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).SetWIFProviderLock @0x142d5acc0 pclntab_size=608 conf=high
func (p *AntigravityHubAuthProvider) SetWIFProviderLock(provider string) {
	p.mu.Lock()
	defer p.mu.Unlock()
	if p.lockedWIFProvider == provider {
		return
	}
	log.Infof("[AuthProvider] SetWIFProviderLock called with provider: %q", provider)
	p.lockedWIFProvider = provider
	p.cachedTokenSource = nil
	p.lastAppliedEmittedSeq = 0
	p.tokenGen++
	p.downscopedRefreshToken = ""
	p.downscopedToken = nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).SetSavedWIFProvider @0x142d5af20 pclntab_size=480 conf=high
func (p *AntigravityHubAuthProvider) SetSavedWIFProvider(wifProvider string) {
	p.mu.Lock()
	defer p.mu.Unlock()
	log.V(2).Infof("[AuthProvider] SetSavedWIFProvider called with wifProvider: %q", wifProvider)
	p.savedWIFProvider = wifProvider
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).GetSavedWIFProvider @0x142d5b100 pclntab_size=320 conf=high
func (p *AntigravityHubAuthProvider) GetSavedWIFProvider() string {
	p.mu.Lock()
	defer p.mu.Unlock()
	if p.lockedWIFProvider != "" {
		return p.lockedWIFProvider
	}
	if p.savedWIFProvider != "" {
		return p.savedWIFProvider
	}
	return p.wifProvider
}

func (p *AntigravityHubAuthProvider) effectiveWIFProviderLocked() string {
	if p.lockedWIFProvider != "" {
		return p.lockedWIFProvider
	}
	return p.wifProvider
}

// SetTokenInfo replaces the active hub OAuthTokenInfo, guarding against stale out-of-order
// updates produced by earlier refresh notifications via cachedTokenSource.emittedSeqFor.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).SetTokenInfo @0x142d5b240 pclntab_size=800 conf=high
func (p *AntigravityHubAuthProvider) SetTokenInfo(info *lspb.OAuthTokenInfo) {
	p.mu.Lock()
	defer p.mu.Unlock()

	p.tokenSource = nil

	sameDownscopedRefresh := info != nil &&
		!info.GetIsGcpTos() &&
		p.effectiveWIFProviderLocked() == "" &&
		info.GetRefreshToken() != "" &&
		info.GetRefreshToken() == p.downscopedRefreshToken

	if info != nil && p.cachedTokenSource != nil && info.GetIsGcpTos() == p.cachedTokenIsGcpTos {
		var expiry time.Time
		if ts := info.GetExpiry(); ts != nil {
			expiry = ts.AsTime()
		}
		if seq, ok := p.cachedTokenSource.emittedSeqFor(info.GetAccessToken(), info.GetRefreshToken(), expiry); ok {
			if seq < p.lastAppliedEmittedSeq {
				return
			}
			p.tokenInfo = info
			p.lastAppliedEmittedSeq = seq
			p.lastNotifiedAccessToken = info.GetAccessToken()
			if !sameDownscopedRefresh {
				p.tokenGen++
				p.downscopedRefreshToken = ""
				p.downscopedToken = nil
			}
			return
		}
	}

	p.tokenInfo = info
	p.cachedTokenSource = nil
	p.cachedTokenIsGcpTos = false
	p.lastAppliedEmittedSeq = 0
	if info != nil {
		p.lastNotifiedAccessToken = info.GetAccessToken()
	} else {
		p.lastNotifiedAccessToken = ""
	}
	if !sameDownscopedRefresh {
		p.tokenGen++
		p.downscopedRefreshToken = ""
		p.downscopedToken = nil
	}
}

// SetTokenSource installs an explicit oauth2.TokenSource (e.g. ADC), clearing cached tokenInfo state.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).SetTokenSource @0x142d5b560 pclntab_size=352 conf=high
func (p *AntigravityHubAuthProvider) SetTokenSource(ts oauth2.TokenSource) {
	p.mu.Lock()
	defer p.mu.Unlock()
	p.tokenSource = ts
	p.cachedTokenSource = nil
	p.cachedTokenIsGcpTos = false
	p.lastAppliedEmittedSeq = 0
	p.tokenGen++
	p.downscopedRefreshToken = ""
	p.downscopedToken = nil
}

// MintAICodeAccessToken exchanges the consumer refresh token for a downscoped access token carrying
// strictly the auth/aicode scope, caching it until 5 minutes before expiry.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).MintAICodeAccessToken @0x142d5b6c0 pclntab_size=2432 conf=high
func (p *AntigravityHubAuthProvider) MintAICodeAccessToken(ctx context.Context) (*oauth2.Token, error) {
	p.downscopedMintMu.Lock()
	defer p.downscopedMintMu.Unlock()

	for attempt := 0; attempt < 2; attempt++ {
		p.mu.Lock()
		info := p.tokenInfo
		extTS := p.tokenSource
		wif := p.effectiveWIFProviderLocked()
		gen := p.tokenGen
		cachedTok := p.downscopedToken
		cachedRefresh := p.downscopedRefreshToken
		p.mu.Unlock()

		if extTS != nil {
			return nil, errCannotDownscopeAICode
		}
		if info == nil || info.GetAccessToken() == "" {
			return nil, constants.ErrNotLoggedIn
		}
		if info.GetIsGcpTos() || wif != "" || info.GetRefreshToken() == "" {
			return nil, errCannotDownscopeAICode
		}

		refreshToken := info.GetRefreshToken()
		if cachedTok != nil && cachedRefresh == refreshToken && time.Until(cachedTok.Expiry) > defaultEarlyExpiry {
			cp := *cachedTok
			return &cp, nil
		}

		tok, err := p.exchangeAICodeAccessToken(ctx, refreshToken)
		if err != nil {
			return nil, err
		}

		p.mu.Lock()
		if p.tokenGen == gen {
			p.downscopedRefreshToken = refreshToken
			p.downscopedToken = tok
			p.mu.Unlock()
			cp := *tok
			return &cp, nil
		}
		p.mu.Unlock()
	}

	return nil, errStaleAICodeRequest
}

type tokenExchangeResponse struct {
	AccessToken string `json:"access_token"`
	TokenType   string `json:"token_type"`
	ExpiresIn   int64  `json:"expires_in"`
	Scope       string `json:"scope"`
}

type tokenExchangeErrorResponse struct {
	Error            string `json:"error"`
	ErrorDescription string `json:"error_description"`
}

// exchangeAICodeAccessToken performs a refresh_token grant specifically scoped to auth/aicode and
// rejects responses whose granted scope list is not strictly [auth/aicode].
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).exchangeAICodeAccessToken @0x142d5c040 pclntab_size=3616 conf=high
func (p *AntigravityHubAuthProvider) exchangeAICodeAccessToken(ctx context.Context, refreshToken string) (*oauth2.Token, error) {
	cfg := getOAuth2Config()
	tokenURL := p.tokenURLOverride
	if tokenURL == "" {
		tokenURL = cfg.Endpoint.TokenURL
	}
	timeout := p.tokenExchangeTimeout
	if timeout <= 0 {
		timeout = defaultTokenExchangeTimeout
	}
	if ctx == nil {
		ctx = context.Background()
	}
	reqCtx, cancel := context.WithTimeout(ctx, timeout)
	defer cancel()

	form := url.Values{
		"grant_type":    {"refresh_token"},
		"refresh_token": {refreshToken},
		"client_id":     {cfg.ClientID},
		"client_secret": {cfg.ClientSecret},
		"scope":         {aicodeScopeURL},
	}

	req, err := http.NewRequestWithContext(reqCtx, http.MethodPost, tokenURL, strings.NewReader(form.Encode()))
	if err != nil {
		return nil, fmt.Errorf("failed to create AI Code token exchange request: %w", err)
	}
	req.Header.Set("Content-Type", "application/x-www-form-urlencoded")

	client := p.baseHTTPClient
	if client == nil {
		client = http.DefaultClient
	}
	resp, err := client.Do(req)
	if err != nil {
		return nil, fmt.Errorf("AI Code token exchange request failed: %w", err)
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(io.LimitReader(resp.Body, maxTokenExchangeBodyBytes))
	if err != nil {
		return nil, fmt.Errorf("failed to read AI Code token exchange response: %w", err)
	}

	if resp.StatusCode != http.StatusOK {
		var errResp tokenExchangeErrorResponse
		_ = json.Unmarshal(body, &errResp)
		switch errResp.Error {
		case "invalid_grant":
			return nil, constants.ErrNotLoggedIn
		case "invalid_scope":
			return nil, errCannotDownscopeAICode
		}
		if resp.StatusCode == http.StatusUnauthorized {
			return nil, constants.ErrNotLoggedIn
		}
		return nil, fmt.Errorf("AI Code token exchange failed (status %d, error %q): %s", resp.StatusCode, errResp.Error, errResp.ErrorDescription)
	}

	var parsed tokenExchangeResponse
	if err := json.Unmarshal(body, &parsed); err != nil {
		return nil, fmt.Errorf("failed to decode AI Code token exchange response: %w", err)
	}
	if parsed.AccessToken == "" {
		return nil, fmt.Errorf("AI Code token exchange returned empty access token")
	}

	scopes := strings.Fields(parsed.Scope)
	if len(scopes) != 1 || scopes[0] != aicodeScopeURL {
		return nil, errCannotDownscopeAICode
	}

	tokenType := parsed.TokenType
	if tokenType == "" {
		tokenType = "Bearer"
	}
	var expiry time.Time
	if parsed.ExpiresIn > 0 {
		expiry = time.Now().Add(time.Duration(parsed.ExpiresIn) * time.Second)
	}
	return &oauth2.Token{
		AccessToken: parsed.AccessToken,
		TokenType:   tokenType,
		Expiry:      expiry,
	}, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).GetTokenSource @0x142d5ce60 pclntab_size=2656 conf=high
func (p *AntigravityHubAuthProvider) GetTokenSource(ctx context.Context) (oauth2.TokenSource, bool, error) {
	p.mu.Lock()
	defer p.mu.Unlock()

	if p.tokenSource != nil {
		return p.tokenSource, false, nil
	}
	if p.tokenInfo == nil || p.tokenInfo.GetAccessToken() == "" {
		return nil, false, constants.ErrNotLoggedIn
	}

	if p.cachedTokenSource == nil {
		var expiry time.Time
		if ts := p.tokenInfo.GetExpiry(); ts != nil {
			expiry = ts.AsTime()
		}
		tok := &oauth2.Token{
			AccessToken:  p.tokenInfo.GetAccessToken(),
			TokenType:    p.tokenInfo.GetTokenType(),
			RefreshToken: p.tokenInfo.GetRefreshToken(),
			Expiry:       expiry,
		}

		isGcpTos := p.tokenInfo.GetIsGcpTos()
		var cfg *oauth2.Config
		if isGcpTos && p.effectiveWIFProviderLocked() != "" {
			cfg = getWIFOAuth2Config()
		} else if isGcpTos {
			cfg = getBusinessOAuth2Config()
		} else {
			cfg = getOAuth2Config()
		}

		p.cachedTokenSource = newRefreshingTokenSource(context.Background(), cfg, tok, defaultEarlyExpiry, defaultRefreshTimeout)
		p.cachedTokenIsGcpTos = isGcpTos
		p.lastAppliedEmittedSeq = 0
	}

	var ts oauth2.TokenSource = &contextTokenSource{base: p.cachedTokenSource, ctx: ctx}
	if p.OnTokenRefreshed != nil {
		ts = &callbackTokenSource{
			base:             ts,
			onTokenRefreshed: p.notifyTokenRefreshed,
		}
	}
	return ts, false, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).notifyTokenRefreshed @0x142d5d8c0 pclntab_size=288 conf=high
func (p *AntigravityHubAuthProvider) notifyTokenRefreshed(tok *oauth2.Token) {
	if tok == nil || tok.AccessToken == "" {
		return
	}
	p.mu.Lock()
	if p.lastNotifiedAccessToken == tok.AccessToken {
		p.mu.Unlock()
		return
	}
	p.lastNotifiedAccessToken = tok.AccessToken
	cb := p.OnTokenRefreshed
	p.mu.Unlock()

	if cb != nil {
		cb(tok)
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).OAuthTokenInfo @0x142d5d9e0 pclntab_size=192 conf=high
func (p *AntigravityHubAuthProvider) OAuthTokenInfo() *lspb.OAuthTokenInfo {
	p.mu.Lock()
	defer p.mu.Unlock()
	return p.tokenInfo
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).GetCAICProject @0x142d5daa0 pclntab_size=256 conf=high
func (p *AntigravityHubAuthProvider) GetCAICProject(context.Context) (string, error) {
	p.mu.Lock()
	defer p.mu.Unlock()
	return p.projectID, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).GetGCPLocation @0x142d5dba0 pclntab_size=256 conf=high
func (p *AntigravityHubAuthProvider) GetGCPLocation(context.Context) (string, error) {
	p.mu.Lock()
	defer p.mu.Unlock()
	return p.location, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).IsBusinessPayGo @0x142d5dca0 pclntab_size=128 conf=high
func (p *AntigravityHubAuthProvider) IsBusinessPayGo(ctx context.Context) (bool, error) {
	mode, _ := p.ResolveAuthMode(ctx)
	return mode == AuthModeBusinessAgentPlatformPayGo, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).IsBusinessEnterprise @0x142d5dd20 pclntab_size=128 conf=high
func (p *AntigravityHubAuthProvider) IsBusinessEnterprise(ctx context.Context) bool {
	mode, _ := p.ResolveAuthMode(ctx)
	return mode == AuthModeBusinessLicensedEnterprise
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).ResolveAuthMode @0x142d5dda0 pclntab_size=352 conf=high
func (p *AntigravityHubAuthProvider) ResolveAuthMode(ctx context.Context) (AuthMode, error) {
	info := p.OAuthTokenInfo()
	if info == nil {
		return AuthModeUnspecified, nil
	}
	if !info.GetIsGcpTos() {
		return AuthModePersonalConsumer, nil
	}
	ent, err := p.GetEntitlement(ctx)
	if err != nil {
		return AuthModeUnspecified, err
	}
	p.mu.Lock()
	hasProject := p.projectID != ""
	p.mu.Unlock()

	if ent != nil && ent.UserTier != "" {
		return AuthModeBusinessLicensedEnterprise, nil
	}
	if hasProject {
		return AuthModeBusinessAgentPlatformPayGo, nil
	}
	return AuthModeUnspecified, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).GetHTTPClient @0x142d5df00 pclntab_size=480 conf=high
func (p *AntigravityHubAuthProvider) GetHTTPClient(ctx context.Context, onTokenChanged func()) (*http.Client, error) {
	ts, changed, err := p.GetTokenSource(ctx)
	if err != nil {
		return nil, fmt.Errorf("error getting token source: %w", err)
	}
	if changed && onTokenChanged != nil {
		onTokenChanged()
	}
	return wrapHTTPClientWithTokenSource(p.baseHTTPClient, ts), nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).SetAuthMethod @0x142d5e120 pclntab_size=256 conf=high
func (p *AntigravityHubAuthProvider) SetAuthMethod(method string) {
	p.mu.Lock()
	defer p.mu.Unlock()
	p.authMethod = method
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).GetAuthMethod @0x142d5e220 pclntab_size=224 conf=high
func (p *AntigravityHubAuthProvider) GetAuthMethod() string {
	p.mu.Lock()
	defer p.mu.Unlock()
	return p.authMethod
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).GetEndpointURL @0x142d5e300 pclntab_size=288 conf=high
func (p *AntigravityHubAuthProvider) GetEndpointURL(context.Context) string {
	p.mu.Lock()
	defer p.mu.Unlock()
	return p.endpointURL
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).SetEndpointURL @0x142d5e420 pclntab_size=224 conf=high
func (p *AntigravityHubAuthProvider) SetEndpointURL(endpointURL string) {
	p.mu.Lock()
	defer p.mu.Unlock()
	p.endpointURL = endpointURL
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).IsEval @0x142d5e500 pclntab_size=32 conf=high
func (*AntigravityHubAuthProvider) IsEval() bool { return false }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).ShouldUseCAICProjectAsOverride @0x142d5e520 pclntab_size=192 conf=high
func (p *AntigravityHubAuthProvider) ShouldUseCAICProjectAsOverride() bool {
	p.mu.Lock()
	defer p.mu.Unlock()
	return p.projectID != ""
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).SetHTTPHeaders @0x142d5e5e0 pclntab_size=576 conf=high
func (p *AntigravityHubAuthProvider) SetHTTPHeaders(req *http.Request) {
	ctx := req.Context()
	if ctx == nil {
		ctx = context.Background()
	}
	if mode, _ := p.ResolveAuthMode(ctx); mode == AuthModeBusinessAgentPlatformPayGo {
		return
	}
	if mode, _ := p.ResolveAuthMode(ctx); mode == AuthModeBusinessLicensedEnterprise &&
		req.URL != nil && strings.Contains(req.URL.Host, "cloudcode-pa") {
		return
	}
	p.mu.Lock()
	proj := p.projectID
	p.mu.Unlock()
	if proj != "" {
		req.Header.Set("X-Goog-User-Project", proj)
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).GetEntitlement @0x142d5e820 pclntab_size=352 conf=high
func (p *AntigravityHubAuthProvider) GetEntitlement(context.Context) (*Entitlement, error) {
	p.mu.Lock()
	tier := p.userTier
	p.mu.Unlock()
	if tier != "" {
		return &Entitlement{UserTier: tier}, nil
	}
	if envTier := os.Getenv("BAICODE_USER_TIER"); envTier != "" {
		return &Entitlement{UserTier: envTier}, nil
	}
	return nil, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).UpdateEndpointURL @0x142d5e980 pclntab_size=896 conf=high
func (p *AntigravityHubAuthProvider) UpdateEndpointURL(isGcpTos bool, _ bool, loadResp *v1internalpb.LoadCodeAssistResponse) {
	if envURL := os.Getenv("CLOUD_CODE_URL"); envURL != "" {
		log.Infof("[AuthProvider] UpdateEndpointURL called with CLOUD_CODE_URL: %q", envURL)
		p.SetEndpointURL(envURL)
		return
	}
	if p.devMode {
		log.Infof("[AuthProvider] UpdateEndpointURL skipping update because devMode=%v", p.devMode)
		return
	}
	if p.configCloudCodeURL != "" &&
		p.configCloudCodeURL != defaultDailyCloudCodeURL &&
		p.configCloudCodeURL != defaultProdCloudCodeURL {
		return
	}
	p.mu.Lock()
	tokenIsGcpTos := p.tokenInfo != nil && p.tokenInfo.GetIsGcpTos()
	p.mu.Unlock()

	if isGcpTos || tokenIsGcpTos || loadResp.GetPaidTier().GetUsesGcpTos() {
		p.SetEndpointURL(defaultProdCloudCodeURL)
		return
	}
	p.SetEndpointURL(defaultDailyCloudCodeURL)
}

// =============================================================================
// StubbyAuthProvider
// =============================================================================

// NewStubbyAuthProvider constructs a StubbyAuthProvider with a fixed endpoint URL.
func NewStubbyAuthProvider(endpointURL string) *StubbyAuthProvider {
	return &StubbyAuthProvider{endpointURL: endpointURL}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StubbyAuthProvider).GetTokenSource @0x142d5f020 pclntab_size=32 conf=high
func (*StubbyAuthProvider) GetTokenSource(context.Context) (oauth2.TokenSource, bool, error) {
	return nil, false, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StubbyAuthProvider).GetCAICProject @0x142d5f040 pclntab_size=32 conf=high
func (*StubbyAuthProvider) GetCAICProject(context.Context) (string, error) { return "", nil }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StubbyAuthProvider).GetGCPLocation @0x142d5f060 pclntab_size=32 conf=high
func (*StubbyAuthProvider) GetGCPLocation(context.Context) (string, error) { return "", nil }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StubbyAuthProvider).IsBusinessPayGo @0x142d5f080 pclntab_size=32 conf=high
func (*StubbyAuthProvider) IsBusinessPayGo(context.Context) (bool, error) { return false, nil }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StubbyAuthProvider).IsBusinessEnterprise @0x142d5f0a0 pclntab_size=32 conf=high
func (*StubbyAuthProvider) IsBusinessEnterprise(context.Context) bool { return false }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StubbyAuthProvider).ResolveAuthMode @0x142d5f0c0 pclntab_size=32 conf=high
func (*StubbyAuthProvider) ResolveAuthMode(context.Context) (AuthMode, error) {
	return AuthModePersonalConsumer, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StubbyAuthProvider).GetHTTPClient @0x142d5f0e0 pclntab_size=32 conf=high
func (*StubbyAuthProvider) GetHTTPClient(context.Context, func()) (*http.Client, error) {
	return http.DefaultClient, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StubbyAuthProvider).GetAuthMethod @0x142d5f120 pclntab_size=32 conf=high
func (*StubbyAuthProvider) GetAuthMethod() string { return "" }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StubbyAuthProvider).GetWIFProvider @0x142d5f140 pclntab_size=32 conf=high
func (*StubbyAuthProvider) GetWIFProvider() string { return "" }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StubbyAuthProvider).GetUserTier @0x142d5f160 pclntab_size=32 conf=high
func (*StubbyAuthProvider) GetUserTier() (string, string) { return "", "" }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StubbyAuthProvider).SetUserTier @0x142d5f180 pclntab_size=32 conf=high
func (*StubbyAuthProvider) SetUserTier(string, string) {}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StubbyAuthProvider).GetEndpointURL @0x142d5f1a0 pclntab_size=32 conf=high
func (p *StubbyAuthProvider) GetEndpointURL(context.Context) string { return p.endpointURL }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StubbyAuthProvider).IsEval @0x142d5f1c0 pclntab_size=32 conf=high
func (*StubbyAuthProvider) IsEval() bool { return false }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StubbyAuthProvider).ShouldUseCAICProjectAsOverride @0x142d5f1e0 pclntab_size=32 conf=high
func (*StubbyAuthProvider) ShouldUseCAICProjectAsOverride() bool { return false }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StubbyAuthProvider).SetHTTPHeaders @0x142d5f200 pclntab_size=32 conf=high
func (*StubbyAuthProvider) SetHTTPHeaders(*http.Request) {}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StubbyAuthProvider).GetEntitlement @0x142d5f220 pclntab_size=32 conf=high
func (*StubbyAuthProvider) GetEntitlement(context.Context) (*Entitlement, error) { return nil, nil }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StubbyAuthProvider).SetEndpointURL @0x142d5f240 pclntab_size=32 conf=high
func (*StubbyAuthProvider) SetEndpointURL(string) {}

// =============================================================================
// GeminiAPIKeyAuthProvider
// =============================================================================

// NewGeminiAPIKeyAuthProvider constructs a GeminiAPIKeyAuthProvider.
func NewGeminiAPIKeyAuthProvider(endpointURL string) *GeminiAPIKeyAuthProvider {
	return &GeminiAPIKeyAuthProvider{endpointURL: endpointURL}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*GeminiAPIKeyAuthProvider).GetTokenSource @0x142d75a20 pclntab_size=32 conf=high
func (*GeminiAPIKeyAuthProvider) GetTokenSource(context.Context) (oauth2.TokenSource, bool, error) {
	return nil, false, constants.ErrNotLoggedIn
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*GeminiAPIKeyAuthProvider).GetCAICProject @0x142d75a40 pclntab_size=32 conf=high
func (*GeminiAPIKeyAuthProvider) GetCAICProject(context.Context) (string, error) { return "", nil }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*GeminiAPIKeyAuthProvider).GetGCPLocation @0x142d75a60 pclntab_size=32 conf=high
func (*GeminiAPIKeyAuthProvider) GetGCPLocation(context.Context) (string, error) { return "", nil }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*GeminiAPIKeyAuthProvider).IsBusinessPayGo @0x142d75a80 pclntab_size=32 conf=high
func (*GeminiAPIKeyAuthProvider) IsBusinessPayGo(context.Context) (bool, error) { return false, nil }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*GeminiAPIKeyAuthProvider).IsBusinessEnterprise @0x142d75aa0 pclntab_size=32 conf=high
func (*GeminiAPIKeyAuthProvider) IsBusinessEnterprise(context.Context) bool { return false }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*GeminiAPIKeyAuthProvider).ResolveAuthMode @0x142d75ac0 pclntab_size=32 conf=high
func (*GeminiAPIKeyAuthProvider) ResolveAuthMode(context.Context) (AuthMode, error) {
	return AuthModeGeminiAPIKey, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*GeminiAPIKeyAuthProvider).GetHTTPClient @0x142d75ae0 pclntab_size=32 conf=high
func (*GeminiAPIKeyAuthProvider) GetHTTPClient(context.Context, func()) (*http.Client, error) {
	return nil, constants.ErrNotLoggedIn
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*GeminiAPIKeyAuthProvider).GetAuthMethod @0x142d75b40 pclntab_size=32 conf=high
func (*GeminiAPIKeyAuthProvider) GetAuthMethod() string { return "gemini_api_key" }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*GeminiAPIKeyAuthProvider).GetWIFProvider @0x142d75b60 pclntab_size=32 conf=high
func (*GeminiAPIKeyAuthProvider) GetWIFProvider() string { return "" }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*GeminiAPIKeyAuthProvider).GetUserTier @0x142d75b80 pclntab_size=32 conf=high
func (*GeminiAPIKeyAuthProvider) GetUserTier() (string, string) { return "", "" }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*GeminiAPIKeyAuthProvider).SetUserTier @0x142d75ba0 pclntab_size=32 conf=high
func (*GeminiAPIKeyAuthProvider) SetUserTier(string, string) {}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*GeminiAPIKeyAuthProvider).GetEndpointURL @0x142d75bc0 pclntab_size=224 conf=high
func (p *GeminiAPIKeyAuthProvider) GetEndpointURL(context.Context) string {
	p.urlMu.RLock()
	defer p.urlMu.RUnlock()
	return p.endpointURL
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*GeminiAPIKeyAuthProvider).SetEndpointURL @0x142d75ca0 pclntab_size=224 conf=high
func (p *GeminiAPIKeyAuthProvider) SetEndpointURL(endpointURL string) {
	p.urlMu.Lock()
	defer p.urlMu.Unlock()
	p.endpointURL = endpointURL
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*GeminiAPIKeyAuthProvider).IsEval @0x142d75d80 pclntab_size=32 conf=high
func (*GeminiAPIKeyAuthProvider) IsEval() bool { return false }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*GeminiAPIKeyAuthProvider).ShouldUseCAICProjectAsOverride @0x142d75da0 pclntab_size=32 conf=high
func (*GeminiAPIKeyAuthProvider) ShouldUseCAICProjectAsOverride() bool { return false }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*GeminiAPIKeyAuthProvider).SetHTTPHeaders @0x142d75dc0 pclntab_size=32 conf=high
func (*GeminiAPIKeyAuthProvider) SetHTTPHeaders(*http.Request) {}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*GeminiAPIKeyAuthProvider).GetEntitlement @0x142d75de0 pclntab_size=32 conf=high
func (*GeminiAPIKeyAuthProvider) GetEntitlement(context.Context) (*Entitlement, error) { return nil, nil }

// =============================================================================
// Shared helpers & compile-time interface assertions
// =============================================================================

func wrapHTTPClientWithTokenSource(base *http.Client, ts oauth2.TokenSource) *http.Client {
	if base == nil {
		base = http.DefaultClient
	}
	if ts == nil {
		return base
	}
	return &http.Client{
		Transport: &oauthTransport{
			base: base.Transport,
			src:  ts,
		},
		CheckRedirect: base.CheckRedirect,
		Jar:           base.Jar,
		Timeout:       base.Timeout,
	}
}

var (
	_ AuthProvider        = (*HostAuthProvider)(nil)
	_ AuthProvider        = (*StandaloneAuthProvider)(nil)
	_ AuthProvider        = (*CLIAuthProvider)(nil)
	_ AuthProvider        = (*AntigravityHubAuthProvider)(nil)
	_ AuthProvider        = (*StubbyAuthProvider)(nil)
	_ AuthProvider        = (*GeminiAPIKeyAuthProvider)(nil)
	_ gcpTOSTokenProvider = (*HostAuthProvider)(nil)
)

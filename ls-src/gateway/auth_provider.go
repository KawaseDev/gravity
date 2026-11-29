package gateway

import (
	"context"
	"net/http"
	"sync"

	"golang.org/x/oauth2"

	v1internal_prediction_service_go_proto "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/constants"
)

// AuthProvider implements codeassistclient.AuthProvider for enterprise LLM
// gateway mode, pinning the gateway endpoint URL and attaching custom/mTLS
// credentials. Struct layout matches gateway.AuthProvider (size=88).
type AuthProvider struct {
	urlMu                 sync.RWMutex
	endpointURL           string
	wireProtocol          string
	customHeaders         map[string]string
	httpClient            *http.Client
	adminSettings         *AdminSettings
	lastDiscoveredCatalog *v1internal_prediction_service_go_proto.FetchAvailableModelsResponse
}

// orig: google3/third_party/jetski/gateway/gateway.NewAuthProviderWithOptions @0x1439950a0 pclntab_size=896 conf=high
func NewAuthProviderWithOptions(endpointURL, wireProtocol, apiKey string, customHeaders map[string]string, caCertPath, proxyURLStr string) *AuthProvider {
	caCertPool, err := LoadCACertPool(caCertPath)
	if err != nil {
		log.Warningf("Failed to load custom CA certificate pool: %v", err)
	}

	proxyURL, err := LoadProxyURL(proxyURLStr)
	if err != nil {
		log.Warningf("Failed to load custom proxy URL: %v", err)
	}

	headers := CanonicalGatewayHeadersFn(apiKey, customHeaders, "gateway auth provider")
	transport := NewHTTPTransportWithOptions(caCertPool, proxyURL, 0, 0)
	client := &http.Client{
		Transport: transport,
	}

	return &AuthProvider{
		endpointURL:   NormalizeGatewayBaseURLFn(endpointURL),
		wireProtocol:  wireProtocol,
		customHeaders: headers,
		httpClient:    client,
	}
}

// orig: google3/third_party/jetski/gateway/gateway.NewAuthProviderFromSettings @0x143995420 pclntab_size=320 conf=high
func NewAuthProviderFromSettings(settings *AdminSettings) *AuthProvider {
	if settings == nil {
		return NewAuthProviderWithOptions("", "", "", nil, "", "")
	}

	var (
		endpointURL   string
		wireProtocol  string
		apiKey        string
		customHeaders map[string]string
		proxyAddr     string
	)
	if settings.Gateway != nil {
		endpointURL = settings.Gateway.URL
		wireProtocol = settings.Gateway.WireProtocol
		apiKey = settings.Gateway.APIKey
		customHeaders = settings.Gateway.CustomHeaders
	}
	if settings.Proxy != nil {
		proxyAddr = settings.Proxy.Address
	}

	p := NewAuthProviderWithOptions(endpointURL, wireProtocol, apiKey, customHeaders, settings.CACertPath, proxyAddr)
	p.adminSettings = settings

	if settings.Gateway != nil && (settings.Gateway.ClientCertPath != "" || settings.Gateway.ClientKeyPath != "") {
		p.configureClientCertificate(settings.Gateway.ClientCertPath, settings.Gateway.ClientKeyPath)
	}
	return p
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).configureClientCertificate @0x143995560 pclntab_size=1088 conf=high
func (p *AuthProvider) configureClientCertificate(certPath, keyPath string) {
	cert, err := LoadGatewayClientCertificateFn(certPath, keyPath)
	if err != nil {
		log.Warningf("Gateway client certificate not configured: %v", err)
		return
	}

	p.urlMu.Lock()
	// Folded deferwrap: google3/third_party/jetski/gateway/gateway.(*AuthProvider).configureClientCertificate.deferwrap1 @0x14399d1a0 pclntab_size=64
	defer p.urlMu.Unlock()

	baseTransport, ok := p.httpClient.Transport.(*http.Transport)
	if !ok {
		log.Warningf("Gateway client certificate not configured: unexpected transport %T", p.httpClient.Transport)
		return
	}

	// Folded closure: google3/third_party/jetski/gateway/gateway.(*AuthProvider).configureClientCertificate.func1 @0x14399d160 pclntab_size=64
	p.httpClient.Transport = newGatewayScopedTransport(baseTransport, func() string {
		return p.GetEndpointURL(context.Background())
	}, cert)
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).AdminSettings @0x1439959a0 pclntab_size=224 conf=high
func (p *AuthProvider) AdminSettings() *AdminSettings {
	if p == nil {
		return nil
	}
	p.urlMu.RLock()
	// Folded deferwrap: google3/third_party/jetski/gateway/gateway.(*AuthProvider).AdminSettings.deferwrap1 @0x14399d1e0 pclntab_size=64
	defer p.urlMu.RUnlock()
	return p.adminSettings
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).AdminFileSetsModels @0x143998b20 pclntab_size=64 conf=high
func (p *AuthProvider) AdminFileSetsModels() bool {
	settings := p.AdminSettings()
	if settings == nil {
		return false
	}
	return settings.AdminFileSetsModels()
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).setLastDiscoveredCatalog @0x143995a80 pclntab_size=192 conf=high
func (p *AuthProvider) setLastDiscoveredCatalog(catalog *v1internal_prediction_service_go_proto.FetchAvailableModelsResponse) {
	if p == nil || catalog == nil {
		return
	}
	p.urlMu.Lock()
	// Folded deferwrap: google3/third_party/jetski/gateway/gateway.(*AuthProvider).setLastDiscoveredCatalog.deferwrap1 @0x14399d220 pclntab_size=64
	defer p.urlMu.Unlock()
	p.lastDiscoveredCatalog = catalog
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).getLastDiscoveredCatalog @0x143995b40 pclntab_size=224 conf=high
func (p *AuthProvider) getLastDiscoveredCatalog() *v1internal_prediction_service_go_proto.FetchAvailableModelsResponse {
	if p == nil {
		return nil
	}
	p.urlMu.RLock()
	// Folded deferwrap: google3/third_party/jetski/gateway/gateway.(*AuthProvider).getLastDiscoveredCatalog.deferwrap1 @0x14399d260 pclntab_size=64
	defer p.urlMu.RUnlock()
	return p.lastDiscoveredCatalog
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).GetTokenSource @0x143995c20 pclntab_size=32 conf=high
func (p *AuthProvider) GetTokenSource(ctx context.Context) (oauth2.TokenSource, bool, error) {
	return nil, false, constants.ErrNotLoggedIn
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).GetCAICProject @0x143995c40 pclntab_size=32 conf=high
func (p *AuthProvider) GetCAICProject(ctx context.Context) (string, error) {
	return "", nil
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).GetGCPLocation @0x143995c60 pclntab_size=32 conf=high
func (p *AuthProvider) GetGCPLocation(ctx context.Context) (string, error) {
	return "", nil
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).IsBusinessPayGo @0x143995c80 pclntab_size=32 conf=high
func (p *AuthProvider) IsBusinessPayGo(ctx context.Context) (bool, error) {
	return false, nil
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).IsBusinessEnterprise @0x143995ca0 pclntab_size=32 conf=high
func (p *AuthProvider) IsBusinessEnterprise(ctx context.Context) bool {
	return false
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).ResolveAuthMode @0x143995cc0 pclntab_size=32 conf=high
func (p *AuthProvider) ResolveAuthMode(ctx context.Context) (AuthMode, error) {
	return AuthModeGateway, nil
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).GetHTTPClient @0x143995ce0 pclntab_size=288 conf=high
func (p *AuthProvider) GetHTTPClient(ctx context.Context, onRefresh func()) (*http.Client, error) {
	if p == nil {
		return http.DefaultClient, nil
	}
	p.urlMu.RLock()
	// Folded deferwrap: google3/third_party/jetski/gateway/gateway.(*AuthProvider).GetHTTPClient.deferwrap1 @0x14399d2a0 pclntab_size=64
	defer p.urlMu.RUnlock()
	return p.httpClient, nil
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).GetUserAgentName @0x143995e00 pclntab_size=64 conf=high
func (p *AuthProvider) GetUserAgentName() string {
	return defaultUserAgentName()
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).GetAuthMethod @0x143995e40 pclntab_size=32 conf=high
func (p *AuthProvider) GetAuthMethod() string {
	return "gateway"
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).GetWIFProvider @0x143995e60 pclntab_size=32 conf=high
func (p *AuthProvider) GetWIFProvider() string {
	return ""
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).GetUserTier @0x143995e80 pclntab_size=32 conf=high
func (p *AuthProvider) GetUserTier() (string, string) {
	return "", ""
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).SetUserTier @0x143995ea0 pclntab_size=32 conf=high
func (p *AuthProvider) SetUserTier(tierID, tierName string) {}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).GetEndpointURL @0x143995ec0 pclntab_size=256 conf=high
func (p *AuthProvider) GetEndpointURL(ctx context.Context) string {
	if p == nil {
		return ""
	}
	p.urlMu.RLock()
	// Folded deferwrap: google3/third_party/jetski/gateway/gateway.(*AuthProvider).GetEndpointURL.deferwrap1 @0x14399d2e0 pclntab_size=64
	defer p.urlMu.RUnlock()
	return p.endpointURL
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).SetEndpointURL @0x143995fc0 pclntab_size=512 conf=high
func (p *AuthProvider) SetEndpointURL(rawURL string) {
	if p == nil {
		return
	}
	normalized := NormalizeGatewayBaseURLFn(rawURL)

	p.urlMu.RLock()
	current := p.endpointURL
	p.urlMu.RUnlock()

	if normalized == current {
		return
	}
	log.Warningf("Ignoring request to change the gateway endpoint URL from %q to %q; the endpoint is pinned by the gateway settings", current, rawURL)
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).GetWireProtocol @0x1439961c0 pclntab_size=192 conf=high
func (p *AuthProvider) GetWireProtocol() string {
	p.urlMu.RLock()
	// Folded deferwrap: google3/third_party/jetski/gateway/gateway.(*AuthProvider).GetWireProtocol.deferwrap1 @0x14399d320 pclntab_size=64
	defer p.urlMu.RUnlock()
	return p.wireProtocol
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).IsEval @0x143996280 pclntab_size=32 conf=high
func (p *AuthProvider) IsEval() bool {
	return false
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).ShouldUseCAICProjectAsOverride @0x1439962a0 pclntab_size=32 conf=high
func (p *AuthProvider) ShouldUseCAICProjectAsOverride() bool {
	return true
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).SetHTTPHeaders @0x1439962c0 pclntab_size=960 conf=high
func (p *AuthProvider) SetHTTPHeaders(req *http.Request) {
	if p == nil || req == nil {
		return
	}
	p.urlMu.RLock()
	// Folded deferwrap: google3/third_party/jetski/gateway/gateway.(*AuthProvider).SetHTTPHeaders.deferwrap1 @0x14399d360 pclntab_size=64
	defer p.urlMu.RUnlock()

	if req.Header.Get("User-Agent") == "" {
		ua := BuildUserAgentFn(req.Context(), p.GetUserAgentName(), p.GetAuthMethod(), p.IsEval())
		req.Header.Set("User-Agent", ua)
	}

	SetGatewayStreamIDHeaderFn(req, p.endpointURL)

	for k, v := range p.customHeaders {
		req.Header.Set(k, v)
	}
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).GetEntitlement @0x143996680 pclntab_size=32 conf=high
func (p *AuthProvider) GetEntitlement(ctx context.Context) (*Entitlement, error) {
	return nil, nil
}

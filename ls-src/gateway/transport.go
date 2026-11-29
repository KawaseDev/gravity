package gateway

import (
	"crypto/tls"
	"crypto/x509"
	"fmt"
	"net"
	"net/http"
	"net/url"
	"os"
	"strings"
	"time"

	"golang.org/x/net/http/httpproxy"
)

const (
	defaultDialTimeout           = 15 * time.Second
	defaultDialKeepAlive         = 30 * time.Second
	defaultResponseHeaderTimeout = 60 * time.Second
)

// gatewayScopedTransport routes requests destined for the configured gateway
// origin through an mTLS-enabled RoundTripper, while sending all other requests
// through the non-mTLS base RoundTripper.
type gatewayScopedTransport struct {
	gatewayURL func() string
	mtls       http.RoundTripper
	base       http.RoundTripper
}

// orig: google3/third_party/jetski/gateway/gateway.LoadCACertPool @0x1439966a0 pclntab_size=704 conf=high
func LoadCACertPool(caCertPath string) (*x509.CertPool, error) {
	path := strings.TrimSpace(caCertPath)
	if path == "" {
		path = strings.TrimSpace(os.Getenv("AGY_LLM_GATEWAY_CA_CERT"))
	}
	if path == "" {
		path = strings.TrimSpace(os.Getenv("SSL_CERT_FILE"))
	}
	if path == "" {
		return nil, nil
	}

	pemData, err := os.ReadFile(path)
	if err != nil {
		return nil, fmt.Errorf("failed to read CA certificate file %q: %w", path, err)
	}

	pool, err := x509.SystemCertPool()
	if err != nil || pool == nil {
		pool = x509.NewCertPool()
	}
	if !pool.AppendCertsFromPEM(pemData) {
		return nil, fmt.Errorf("failed to parse any valid PEM certificates from %q", path)
	}
	return pool, nil
}

// orig: google3/third_party/jetski/gateway/gateway.LoadProxyURL @0x143996960 pclntab_size=608 conf=high
func LoadProxyURL(proxyURL string) (*url.URL, error) {
	raw := strings.TrimSpace(proxyURL)
	if raw == "" {
		raw = strings.TrimSpace(os.Getenv("AGY_LLM_GATEWAY_PROXY_URL"))
	}
	if raw == "" {
		return nil, nil
	}

	parsed, err := url.Parse(raw)
	if err != nil {
		return nil, fmt.Errorf("failed to parse proxy URL %q: %w", raw, err)
	}

	switch parsed.Scheme {
	case "http", "https", "socks5":
		return parsed, nil
	default:
		return nil, fmt.Errorf("unsupported proxy URL scheme %q in %q: expected http, https, or socks5", parsed.Scheme, raw)
	}
}

// orig: google3/third_party/jetski/gateway/gateway.NewHTTPTransportWithOptions @0x143996bc0 pclntab_size=672 conf=high
func NewHTTPTransportWithOptions(caCertPool *x509.CertPool, proxyURL *url.URL, dialTimeout time.Duration, responseHeaderTimeout time.Duration) *http.Transport {
	var transport *http.Transport
	if base, ok := http.DefaultTransport.(*http.Transport); ok {
		transport = base.Clone()
	} else {
		transport = &http.Transport{
			Proxy: http.ProxyFromEnvironment,
		}
	}

	if dialTimeout == 0 {
		dialTimeout = defaultDialTimeout
	}
	transport.DialContext = (&net.Dialer{
		Timeout:   dialTimeout,
		KeepAlive: defaultDialKeepAlive,
	}).DialContext

	if responseHeaderTimeout == 0 {
		responseHeaderTimeout = defaultResponseHeaderTimeout
	}
	transport.ResponseHeaderTimeout = responseHeaderTimeout

	if proxyURL != nil {
		transport.Proxy = http.ProxyURL(proxyURL)
	} else {
		// Folded closure: google3/third_party/jetski/gateway/gateway.NewHTTPTransportWithOptions.func1 @0x14399d3e0 pclntab_size=320
		transport.Proxy = func(req *http.Request) (*url.URL, error) {
			host := req.URL.Hostname()
			if host == "localhost" || host == "127.0.0.1" || host == "::1" {
				return nil, nil
			}
			return httpproxy.FromEnvironment().ProxyFunc()(req.URL)
		}
	}

	if caCertPool != nil {
		if transport.TLSClientConfig == nil {
			transport.TLSClientConfig = &tls.Config{}
		}
		transport.TLSClientConfig.RootCAs = caCertPool
	}

	return transport
}

// orig: google3/third_party/jetski/gateway/gateway.ConfigureDefaultTransport @0x143996e60 pclntab_size=224 conf=high
func ConfigureDefaultTransport(caCertPath, proxyURLStr string) (*http.Transport, error) {
	caCertPool, err := LoadCACertPool(caCertPath)
	if err != nil {
		return nil, err
	}
	proxyURL, err := LoadProxyURL(proxyURLStr)
	if err != nil {
		return nil, err
	}
	if caCertPool == nil && proxyURL == nil {
		return nil, nil
	}

	transport := NewHTTPTransportWithOptions(caCertPool, proxyURL, 0, 0)
	http.DefaultTransport = transport
	return transport, nil
}

// orig: google3/third_party/jetski/gateway/gateway.newGatewayScopedTransport @0x143996f40 pclntab_size=480 conf=high
func newGatewayScopedTransport(base *http.Transport, gatewayURL func() string, clientCert tls.Certificate) *gatewayScopedTransport {
	mtlsTransport := base.Clone()
	if mtlsTransport.TLSClientConfig == nil {
		mtlsTransport.TLSClientConfig = &tls.Config{}
	}
	mtlsTransport.TLSClientConfig.Certificates = []tls.Certificate{clientCert}
	return &gatewayScopedTransport{
		gatewayURL: gatewayURL,
		mtls:       mtlsTransport,
		base:       base,
	}
}

// orig: google3/third_party/jetski/gateway/gateway.(*gatewayScopedTransport).RoundTrip @0x143997120 pclntab_size=192 conf=high
func (t *gatewayScopedTransport) RoundTrip(req *http.Request) (*http.Response, error) {
	if req.URL != nil && shouldAttachGatewayHeaders(req.URL.String(), t.gatewayURL()) {
		return t.mtls.RoundTrip(req)
	}
	return t.base.RoundTrip(req)
}

// orig: google3/third_party/jetski/gateway/gateway.(*gatewayScopedTransport).CloseIdleConnections @0x1439971e0 pclntab_size=256 conf=high
func (t *gatewayScopedTransport) CloseIdleConnections() {
	for _, rt := range []http.RoundTripper{t.mtls, t.base} {
		if closer, ok := rt.(interface{ CloseIdleConnections() }); ok {
			closer.CloseIdleConnections()
		}
	}
}

// orig: google3/third_party/jetski/gateway/gateway.redactURL @0x1439972e0 pclntab_size=160 conf=high
func redactURL(rawURL string) string {
	u, err := url.Parse(rawURL)
	if err != nil || u.Host == "" {
		return rawURL
	}
	return u.Scheme + "://" + u.Host + u.Path
}

// orig: google3/third_party/jetski/gateway/gateway.effectivePort @0x14399a3a0 pclntab_size=192 conf=high
func effectivePort(u *url.URL) string {
	if p := u.Port(); p != "" {
		return p
	}
	switch {
	case strings.EqualFold(u.Scheme, "https"):
		return "443"
	case strings.EqualFold(u.Scheme, "http"):
		return "80"
	default:
		return ""
	}
}

// orig: google3/third_party/jetski/gateway/gateway.shouldAttachGatewayHeaders @0x14399a460 pclntab_size=448 conf=high
func shouldAttachGatewayHeaders(requestURL, gatewayURL string) bool {
	if gatewayURL == "" || requestURL == "" {
		return false
	}
	reqParsed, err := url.Parse(requestURL)
	if err != nil {
		return false
	}
	gwParsed, err := url.Parse(gatewayURL)
	if err != nil {
		return false
	}
	if reqParsed.Hostname() == "" || gwParsed.Hostname() == "" {
		return false
	}
	if !strings.EqualFold(reqParsed.Scheme, gwParsed.Scheme) {
		return false
	}
	if !strings.EqualFold(reqParsed.Hostname(), gwParsed.Hostname()) {
		return false
	}
	return effectivePort(reqParsed) == effectivePort(gwParsed)
}

package codeassistclient

import (
	"context"
	"crypto/tls"
	"crypto/x509"
	"net/http"
	"net/url"
	"os"
	"slices"
	"strings"
	"sync/atomic"
)

// transportCacheKey keys sharedCloudCodeTransport's bounded (max 8) transport cache.
// Layout verified in typedump (size=224).
type transportCacheKey struct {
	baseTransport      *http.Transport
	baseRootCAs        *x509.CertPool
	insecureSkipVerify bool
	caState            customCAFileState
	proxyState         proxyEnvState
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.isHTTP2NextProto @0x142d7b4e0 pclntab_size=96 conf=high
func isHTTP2NextProto(proto string) bool {
	return strings.EqualFold(proto, "h2")
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.stripHTTP2NextProto @0x142d7b540 pclntab_size=256 conf=high
func stripHTTP2NextProto(nextProtos []string) []string {
	if len(nextProtos) == 0 {
		return nil
	}
	cloned := slices.Clone(nextProtos)
	return slices.DeleteFunc(cloned, isHTTP2NextProto)
}

// cloudCodeProxyFunc returns the proxy selector for newCloudCodeTransport.
// Inlined into newCloudCodeTransport (@0x142d7b640); closure cloudCodeProxyFunc.func1 @0x142db8000 (size=96).
func cloudCodeProxyFunc(base *http.Transport) func(*http.Request) (*url.URL, error) {
	if base != nil && base != defaultBaseTransport && base.Proxy != nil {
		baseProxy := base.Proxy
		return func(req *http.Request) (*url.URL, error) {
			u, err := baseProxy(req)
			if err != nil || u != nil {
				return u, err
			}
			return dynamicEnvProxy(req)
		}
	}
	return dynamicEnvProxy
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.newCloudCodeTransport @0x142d7b640 pclntab_size=704 conf=high
func newCloudCodeTransport(base *http.Transport, insecureSkipVerify bool, caState customCAFileState) *http.Transport {
	var tr *http.Transport
	if base != nil {
		tr = base.Clone()
	} else {
		tr = &http.Transport{}
	}

	var protocols http.Protocols
	protocols.SetHTTP1(true)
	tr.Protocols = &protocols

	// Explicitly disable HTTP/2 upgrade on TLS connections.
	tr.TLSNextProto = make(map[string]func(authority string, c *tls.Conn) http.RoundTripper)
	tr.MaxIdleConnsPerHost = 100
	tr.ResponseHeaderTimeout = 0
	tr.Proxy = cloudCodeProxyFunc(base)

	if tr.TLSClientConfig == nil {
		tr.TLSClientConfig = &tls.Config{}
	}
	tr.TLSClientConfig.NextProtos = stripHTTP2NextProto(tr.TLSClientConfig.NextProtos)
	tr.TLSClientConfig.InsecureSkipVerify = insecureSkipVerify

	if pool := loadCustomRootCAs(caState); pool != nil {
		tr.TLSClientConfig.RootCAs = pool
	}
	return tr
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.sharedCloudCodeTransport @0x142d7b900 pclntab_size=1216 conf=high
func sharedCloudCodeTransport(base *http.Transport, insecureSkipVerify bool) *http.Transport {
	var baseRootCAs *x509.CertPool
	if base != nil && base.TLSClientConfig != nil {
		baseRootCAs = base.TLSClientConfig.RootCAs
	}
	caState := resolveCustomCAFileState()
	proxyState := resolveProxyEnvState()

	key := transportCacheKey{
		baseTransport:      base,
		baseRootCAs:        baseRootCAs,
		insecureSkipVerify: insecureSkipVerify,
		caState:            caState,
		proxyState:         proxyState,
	}

	cloudCodeTransportMu.Lock()
	if tr, ok := cloudCodeTransports[key]; ok {
		cloudCodeTransportMu.Unlock()
		return tr
	}
	cloudCodeTransportMu.Unlock()

	tr := newCloudCodeTransport(base, insecureSkipVerify, caState)

	cloudCodeTransportMu.Lock()
	defer cloudCodeTransportMu.Unlock()
	if existing, ok := cloudCodeTransports[key]; ok {
		return existing
	}
	if len(cloudCodeTransports) >= 8 {
		clear(cloudCodeTransports)
	}
	cloudCodeTransports[key] = tr
	return tr
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.CreateCloudCodeHTTPClient @0x142d7bdc0 pclntab_size=288 conf=high
func CreateCloudCodeHTTPClient(endpointURL string) *http.Client {
	var base *http.Transport
	if http.DefaultTransport != nil {
		tr, ok := http.DefaultTransport.(*http.Transport)
		if !ok {
			return &http.Client{Transport: http.DefaultTransport}
		}
		base = tr
	}
	insecure := localhostHTTPSOverride(endpointURL) || isProxyStrictSSLDisabled()
	return &http.Client{
		Transport: sharedCloudCodeTransport(base, insecure),
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.recordRequestAuthEpoch @0x142d66a60 pclntab_size=160 conf=high
func recordRequestAuthEpoch(ctx context.Context, epoch uint64) {
	if slot, ok := ctx.Value(requestAuthEpochKey{}).(*atomic.Uint64); ok && slot != nil {
		slot.Store(epoch)
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).acquireHTTPClientAtEpoch @0x142d4b700 pclntab_size=352 conf=high
func (c *CodeAssistClient) acquireHTTPClientAtEpoch(
	ctx context.Context,
	acquire func(onTokenChanged func()) (*http.Client, error),
) (*http.Client, uint64, error) {
	var credEpoch atomic.Uint64
	credEpoch.Store(c.credentialEpoch.Load())
	var authEp atomic.Uint64
	authEp.Store(c.authEpoch.Load())

	httpClient, err := acquire(func() {
		newCredEpoch, newAuthEpoch := c.onTokenChangedAtEpoch()
		credEpoch.Store(newCredEpoch)
		authEp.Store(newAuthEpoch)
	})
	if err != nil {
		return nil, 0, err
	}
	recordRequestAuthEpoch(ctx, authEp.Load())
	return httpClient, credEpoch.Load(), nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).nextAICodeLocationTokenAtEpoch @0x142d4b920 pclntab_size=288 conf=high
func (c *CodeAssistClient) nextAICodeLocationTokenAtEpoch(credEpoch uint64) aicodeLocationToken {
	c.aicodeScopeMu.Lock()
	defer c.aicodeScopeMu.Unlock()
	if c.credentialEpoch.Load() != credEpoch {
		return aicodeLocationToken{}
	}
	c.aicodeLocationNextSeq++
	return aicodeLocationToken{
		epoch: credEpoch,
		seq:   c.aicodeLocationNextSeq,
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).getAICodeHTTPClient @0x142d4b860 pclntab_size=192 conf=high
func (c *CodeAssistClient) getAICodeHTTPClient(ctx context.Context) (*http.Client, aicodeLocationToken, error) {
	httpClient, credEpoch, err := c.acquireHTTPClientAtEpoch(ctx, func(onTokenChanged func()) (*http.Client, error) {
		return c.AuthProvider.GetHTTPClient(ctx, onTokenChanged)
	})
	if err != nil {
		return nil, aicodeLocationToken{}, err
	}
	tok := c.nextAICodeLocationTokenAtEpoch(credEpoch)
	if tok.seq == 0 {
		return nil, aicodeLocationToken{}, errStaleAICodeRequest
	}
	return httpClient, tok, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).remoteAgentHTTPClientWithCallback @0x142d89de0 pclntab_size=224 conf=high
func (c *CodeAssistClient) remoteAgentHTTPClientWithCallback(ctx context.Context, targetURL string, onTokenChanged func()) (*http.Client, error) {
	if isRemoteAgentURL(targetURL) && isCorpGoogleHost(targetURL) {
		// In the binary, corp-host check falls through to the same AuthProvider.GetHTTPClient path
		// on Windows (Stubby/LOAS corp transport is stubbed out on non-Linux builds).
		return c.AuthProvider.GetHTTPClient(ctx, onTokenChanged)
	}
	return c.AuthProvider.GetHTTPClient(ctx, onTokenChanged)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.isRemoteAgentRequestURL @0x142d89940 pclntab_size=160 conf=high
func isRemoteAgentRequestURL(u *url.URL) bool {
	if u == nil {
		return false
	}
	return strings.Contains(u.Path, "/v1alpha/remote:") ||
		strings.Contains(u.Path, "/v1alpha/operations/agents/")
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.isRemoteAgentURL @0x142d899e0 pclntab_size=96 conf=high
func isRemoteAgentURL(rawURL string) bool {
	u, err := url.Parse(rawURL)
	if err != nil {
		return false
	}
	return isRemoteAgentRequestURL(u)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.isCorpGoogleHost @0x142d89a40 pclntab_size=192 conf=high
func isCorpGoogleHost(rawURL string) bool {
	u, err := url.Parse(rawURL)
	if err != nil {
		return false
	}
	host := strings.ToLower(u.Hostname())
	return host == "corp.google.com" || strings.HasSuffix(host, ".corp.google.com")
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.isNonAICodeGoogleHost @0x142d7dca0 pclntab_size=768 conf=high
func isNonAICodeGoogleHost(host string) bool {
	nonAICodeHosts := [...]string{
		"cloudcode-pa.googleapis.com",
		"cloudcode-pa.sandbox.googleapis.com",
		"businessaicode.googleapis.com",
		"businessaicode.sandbox.googleapis.com",
		"aiplatform.googleapis.com",
		"aiplatform.sandbox.googleapis.com",
	}
	for _, base := range nonAICodeHosts {
		if host == base || strings.HasSuffix(host, "."+base) || strings.HasSuffix(host, "-"+base) {
			return true
		}
	}
	if strings.HasSuffix(host, ".rep.googleapis.com") {
		return strings.HasPrefix(host, "aiplatform.") || strings.HasPrefix(host, "businessaicode.")
	}
	return false
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.matchesEndpointBaseURL @0x142d7dfa0 pclntab_size=480 conf=high
func matchesEndpointBaseURL(u *url.URL, rawBase string) bool {
	trimmed := strings.TrimRight(strings.TrimSpace(rawBase), "/")
	if trimmed == "" {
		return false
	}
	base, err := url.Parse(trimmed)
	if err != nil || base.Scheme == "" || base.Host == "" || u.Scheme == "" {
		return false
	}
	if !strings.EqualFold(u.Scheme, base.Scheme) || !strings.EqualFold(u.Host, base.Host) {
		return false
	}
	basePath := strings.TrimRight(base.Path, "/")
	if basePath == "" {
		return true
	}
	return u.Path == basePath || strings.HasPrefix(u.Path, basePath+"/")
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.isAICodeRequestURL @0x142d7db20 pclntab_size=384 conf=high
func isAICodeRequestURL(u *url.URL) bool {
	if u == nil {
		return false
	}
	host := strings.ToLower(strings.TrimSuffix(u.Hostname(), "."))
	if host == "" {
		return false
	}
	if host == "aicode.googleapis.com" || strings.HasSuffix(host, "-aicode.sandbox.googleapis.com") {
		return true
	}
	if isNonAICodeGoogleHost(host) {
		return false
	}
	envVars := [...]string{
		"AICODE_ENDPOINT_URL",
		"JETSKI_SERVICE_ENDPOINT_URL",
	}
	for _, key := range envVars {
		if matchesEndpointBaseURL(u, os.Getenv(key)) {
			return true
		}
	}
	return false
}

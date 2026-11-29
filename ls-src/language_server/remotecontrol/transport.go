// Package remotecontrol restores the P2 outbound HTTP transport, proxy request,
// TLS, fastpush dialer, auth, and instance metadata/delete RPC subset of
// google3/third_party/jetski/language_server/remotecontrol/remotecontrol.
//
// MeshDaemon, WebRTC ICE/DTLS/SCTP, WebChannel v1/v2 framing/mux, signaling
// loops, notifyProducer, and reconnect loops are intentionally out of scope
// per COVERAGE.csv.
package remotecontrol

import (
	"context"
	"crypto/tls"
	"fmt"
	"net"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"
	"time"

	"golang.org/x/oauth2"

	"lsrestored/internal/shim/log"
	"lsrestored/language_server/code_assist_client/codeassistclient"
)

const (
	fastpushEnvVar   = "JETSKI_REMOTE_CONTROL_USE_FASTPUSH"
	fastpushHostname = "prod-blue-layer1-no-cloudpath-wd.l.google.com"
)

// fastpushLookupIPAddr wraps net.DefaultResolver.LookupIPAddr so offline unit
// tests can substitute a deterministic resolver without external DNS queries.
var fastpushLookupIPAddr = func(ctx context.Context, host string) ([]net.IPAddr, error) {
	return net.DefaultResolver.LookupIPAddr(ctx, host)
}

// logTag formats the per-instance log prefix.
// orig: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.logTag (inlined across package) conf=high
func logTag(instanceID string) string {
	if instanceID == "" {
		return "[remote-control]"
	}
	return fmt.Sprintf("[remote-control-%s]", instanceID)
}

// authTransport injects OAuth2 bearer tokens and the Google quota-project
// header onto outbound HTTP requests, and duplicates canonicalized WebChannel
// session response headers under their non-canonical uppercase keys expected
// by the google3 webchannel client.
type authTransport struct {
	instanceID   string
	tokenSource  oauth2.TokenSource
	quotaProject string
	base         http.RoundTripper
}

// orig: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.(*authTransport).RoundTrip @0x1430b3d00 pclntab_size=1632 conf=high
func (t *authTransport) RoundTrip(req *http.Request) (*http.Response, error) {
	if t.tokenSource != nil {
		tok, err := t.tokenSource.Token()
		if err != nil {
			log.Errorf("%s Failed to get token from token source: %v", logTag(t.instanceID), err)
		} else if tok != nil && tok.AccessToken != "" {
			req.Header.Set("Authorization", "Bearer "+tok.AccessToken)
		}
	}
	if t.quotaProject != "" {
		req.Header.Set("x-goog-user-project", t.quotaProject)
	}
	resp, err := t.base.RoundTrip(req)
	if err == nil && resp != nil && resp.Header != nil {
		if v := resp.Header.Get("X-Http-Session-Id"); v != "" {
			resp.Header["X-HTTP-Session-Id"] = []string{v}
		}
		if v := resp.Header.Get("X-Http-Initial-Response"); v != "" {
			resp.Header["X-HTTP-Initial-Response"] = []string{v}
		}
	}
	return resp, err
}

// orig: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.resolveAuth @0x1430c1960 pclntab_size=1088 conf=high
func resolveAuth(ctx context.Context, instanceID string, authProvider codeassistclient.AuthProvider) (oauth2.TokenSource, string) {
	if authProvider == nil {
		return nil, ""
	}
	tokenSource, _, err := authProvider.GetTokenSource(ctx)
	if err != nil {
		log.ErrorContextf(ctx, "%s Failed to get token source: %v", logTag(instanceID), err)
		tokenSource = nil
	}
	quotaProject, err := authProvider.GetCAICProject(ctx)
	if err != nil {
		log.ErrorContextf(ctx, "%s Failed to get the quota project: %v", logTag(instanceID), err)
		quotaProject = ""
	}
	return tokenSource, quotaProject
}

// orig: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.newV2HTTPClient @0x1430c1da0 pclntab_size=800 conf=high
func newV2HTTPClient(ctx context.Context, serverURL, instanceID string, tokenSource oauth2.TokenSource, quotaProject string) *http.Client {
	dialer := &net.Dialer{
		Timeout:   30 * time.Second,
		KeepAlive: 30 * time.Second,
	}
	skipVerify := shouldSkipTLSVerifyV2(serverURL)
	baseTransport := &http.Transport{
		Proxy:               http.ProxyFromEnvironment,
		DialContext:         dialer.DialContext,
		TLSClientConfig:     &tls.Config{InsecureSkipVerify: skipVerify},
		ForceAttemptHTTP2:   true,
		MaxIdleConns:        100,
		MaxIdleConnsPerHost: 20,
		IdleConnTimeout:     90 * time.Second,
	}
	client := &http.Client{
		Transport: &authTransport{
			instanceID:   instanceID,
			tokenSource:  tokenSource,
			quotaProject: quotaProject,
			base:         baseTransport,
		},
	}
	applyFastpushDialer(ctx, client, dialer, serverURL, instanceID)
	return client
}

// orig: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.applyFastpushDialer @0x1430c20c0 pclntab_size=2496 conf=high
// folds: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.applyFastpushDialer.func1 @0x1430ce140 pclntab_size=1056
func applyFastpushDialer(ctx context.Context, client *http.Client, dialer *net.Dialer, serverURL, instanceID string) {
	if os.Getenv(fastpushEnvVar) != "true" ||
		strings.Contains(serverURL, "proxy.googlers.com") ||
		strings.Contains(serverURL, "proxy.googleprod.com") ||
		strings.Contains(serverURL, "localhost:") {
		return
	}

	ips, err := fastpushLookupIPAddr(ctx, fastpushHostname)
	if err != nil {
		log.ErrorContextf(ctx, "%s Fastpush DNS lookup failed: %v", logTag(instanceID), err)
		return
	}
	if len(ips) == 0 {
		log.ErrorContextf(ctx, "%s Fastpush DNS lookup returned 0 addresses", logTag(instanceID))
		return
	}

	resolvedIP := ips[0].IP.String()
	at, ok := client.Transport.(*authTransport)
	if !ok {
		log.ErrorContextf(ctx, "%s Fastpush dialer not installed: HTTP client transport is %T, want *authTransport", logTag(instanceID), client.Transport)
		return
	}
	tr, ok := at.base.(*http.Transport)
	if !ok {
		log.ErrorContextf(ctx, "%s Fastpush dialer not installed: auth transport base is %T, want *http.Transport", logTag(instanceID), at.base)
		return
	}

	log.InfoContextf(ctx, "%s Fastpush DNS resolved to %s (using direct IP dialer)", logTag(instanceID), resolvedIP)
	tr.DialContext = func(dialCtx context.Context, network, addr string) (net.Conn, error) {
		_, port, err := net.SplitHostPort(addr)
		if err != nil {
			if !strings.Contains(err.Error(), "missing port") {
				return nil, err
			}
			port = "443"
		}
		target := net.JoinHostPort(resolvedIP, port)
		log.InfoContextf(dialCtx, "%s Custom dialer: redirecting %s -> %s", logTag(instanceID), addr, target)
		return dialer.DialContext(dialCtx, network, target)
	}
}

// orig: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.extractHostname @0x1430b7980 pclntab_size=736 conf=high
func extractHostname(rawURL string) string {
	if strings.Contains(rawURL, "://") {
		u, err := url.Parse(rawURL)
		if err != nil {
			return ""
		}
		return strings.ToLower(u.Hostname())
	}

	host := rawURL
	if i := strings.IndexAny(host, "/?#"); i != -1 {
		host = host[:i]
	}

	if strings.HasPrefix(host, "[") {
		end := strings.Index(host, "]")
		if end == -1 {
			return ""
		}
		return strings.ToLower(host[1:end])
	}

	if h, _, err := net.SplitHostPort(host); err == nil {
		return strings.ToLower(h)
	}

	if strings.Count(host, ":") > 1 {
		if idx := strings.LastIndex(host, ":"); idx != -1 {
			if port, err := strconv.Atoi(host[idx+1:]); err == nil && port >= 1 && port <= 65535 {
				candidate := host[:idx]
				if ip := net.ParseIP(candidate); ip != nil && ip.To4() == nil {
					return strings.ToLower(candidate)
				}
			}
		}
	}

	return strings.ToLower(host)
}

// orig: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.shouldSkipTLSVerify @0x1430b7c60 pclntab_size=384 conf=high
func shouldSkipTLSVerify(rawURL string) bool {
	host := extractHostname(rawURL)
	if host == "" {
		return false
	}
	return host == "localhost" ||
		host == "127.0.0.1" ||
		host == "::1" ||
		host == "localhost.corp.google.com" ||
		strings.HasSuffix(host, ".borg.google.com") ||
		host == "borg.google.com"
}

// orig: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.shouldSkipTLSVerifyV2 @0x1430c7aa0 pclntab_size=160 conf=high
func shouldSkipTLSVerifyV2(serverURL string) bool {
	u, err := url.Parse(serverURL)
	if err != nil {
		return false
	}
	host := u.Hostname()
	return host == "localhost" || strings.HasSuffix(host, ".borg.google.com")
}

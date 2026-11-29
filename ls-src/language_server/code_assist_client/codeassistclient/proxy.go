package codeassistclient

import (
	"bufio"
	"cmp"
	"context"
	"encoding/base64"
	"errors"
	"net"
	"net/http"
	"net/url"
	"os"
	"strings"
	"time"

	"golang.org/x/net/http/httpproxy"
)

// proxyEnvState snapshots all environment variables affecting proxy resolution
// so sharedCloudCodeTransport can cache per-environment transports.
// Layout verified in typedump (size=160).
type proxyEnvState struct {
	agyProxyURL     string
	httpsProxy      string
	httpsProxyLower string
	httpProxy       string
	httpProxyLower  string
	allProxy        string
	allProxyLower   string
	noProxy         string
	noProxyLower    string
	requestMethod   string
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.localhostHTTPSOverride @0x142d7a240 pclntab_size=384 conf=high
func localhostHTTPSOverride(endpointURL string) bool {
	if strings.Contains(endpointURL, "https://localhost") {
		return true
	}
	envVars := [...]string{
		"CLOUD_CODE_URL",
		"BAICODE_ENDPOINT_URL",
		"BAICODE_PREDICTION_ENDPOINT_URL",
		"BAICODE_MANAGEMENT_ENDPOINT_URL",
		"BAICODE_TELEMETRY_ENDPOINT_URL",
		"AICODE_ENDPOINT_URL",
		"JETSKI_SERVICE_ENDPOINT_URL",
		"CRM_ENDPOINT_URL",
	}
	for _, key := range envVars {
		if strings.Contains(os.Getenv(key), "https://localhost") {
			return true
		}
	}
	return false
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.hasConfiguredProxyEnv @0x142d7a3c0 pclntab_size=288 conf=high
func hasConfiguredProxyEnv() bool {
	proxyVars := [...]string{
		"HTTPS_PROXY",
		"https_proxy",
		"HTTP_PROXY",
		"http_proxy",
		"ALL_PROXY",
		"all_proxy",
		"AGY_LLM_GATEWAY_PROXY_URL",
	}
	for _, key := range proxyVars {
		if strings.TrimSpace(os.Getenv(key)) != "" {
			return true
		}
	}
	return false
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.isProxyStrictSSLDisabled @0x142d7a4e0 pclntab_size=128 conf=high
func isProxyStrictSSLDisabled() bool {
	if !hasConfiguredProxyEnv() {
		return false
	}
	v := strings.TrimSpace(os.Getenv("AGY_PROXY_STRICT_SSL"))
	return strings.EqualFold(v, "false") || v == "0"
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.resolveProxyEnvState @0x142d7af80 pclntab_size=672 conf=high
func resolveProxyEnvState() proxyEnvState {
	return proxyEnvState{
		agyProxyURL:     strings.TrimSpace(os.Getenv("AGY_LLM_GATEWAY_PROXY_URL")),
		httpsProxy:      os.Getenv("HTTPS_PROXY"),
		httpsProxyLower: os.Getenv("https_proxy"),
		httpProxy:       os.Getenv("HTTP_PROXY"),
		httpProxyLower:  os.Getenv("http_proxy"),
		allProxy:        os.Getenv("ALL_PROXY"),
		allProxyLower:   os.Getenv("all_proxy"),
		noProxy:         os.Getenv("NO_PROXY"),
		noProxyLower:    os.Getenv("no_proxy"),
		requestMethod:   os.Getenv("REQUEST_METHOD"),
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.dynamicEnvProxy @0x142d7b220 pclntab_size=704 conf=high
func dynamicEnvProxy(req *http.Request) (*url.URL, error) {
	if agyProxy := strings.TrimSpace(os.Getenv("AGY_LLM_GATEWAY_PROXY_URL")); agyProxy != "" {
		noProxy := cmp.Or(os.Getenv("NO_PROXY"), os.Getenv("no_proxy"))
		cfg := httpproxy.Config{
			HTTPProxy:  agyProxy,
			HTTPSProxy: agyProxy,
			NoProxy:    noProxy,
		}
		return cfg.ProxyFunc()(req.URL)
	}
	return httpproxy.FromEnvironment().ProxyFunc()(req.URL)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.preTLSDial @0x142d74240 pclntab_size=416 conf=high
func preTLSDial(ctx context.Context, addr string, proxyFunc func(*http.Request) (*url.URL, error)) string {
	dialCtx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()

	conn, err := dialThroughProxy(dialCtx, addr, proxyFunc)
	if err != nil {
		if errors.Is(err, errProxyConnectRefused) {
			return "proxy_connect_failed"
		}
		return errKind(err)
	}
	_ = conn.Close()
	return "ok"
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.dialThroughProxy @0x142d743e0 pclntab_size=1664 conf=high
func dialThroughProxy(ctx context.Context, addr string, proxyFunc func(*http.Request) (*url.URL, error)) (net.Conn, error) {
	probeReq := &http.Request{
		URL: &url.URL{
			Scheme: "https",
			Host:   addr,
		},
	}
	proxyURL, err := proxyFunc(probeReq)
	if err != nil {
		return nil, err
	}
	if proxyURL == nil {
		return preTLSDialFunc(ctx, "tcp", addr)
	}

	proxyHost := proxyURL.Hostname()
	proxyPort := cmp.Or(proxyURL.Port(), "80")
	proxyAddr := net.JoinHostPort(proxyHost, proxyPort)

	conn, err := preTLSDialFunc(ctx, "tcp", proxyAddr)
	if err != nil {
		return nil, err
	}
	if deadline, ok := ctx.Deadline(); ok {
		_ = conn.SetDeadline(deadline)
	}

	connectReq := &http.Request{
		Method: "CONNECT",
		URL:    &url.URL{Opaque: addr},
		Host:   addr,
		Header: make(http.Header),
	}
	if proxyURL.User != nil {
		pass, _ := proxyURL.User.Password()
		cred := proxyURL.User.Username() + ":" + pass
		connectReq.Header.Set("Proxy-Authorization", "Basic "+base64.StdEncoding.EncodeToString([]byte(cred)))
	}

	resp, err := connect(conn, connectReq)
	if err == nil && resp.StatusCode != http.StatusOK {
		err = errProxyConnectRefused
	}
	if err != nil {
		_ = conn.Close()
		return nil, err
	}
	return conn, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.connect @0x142d74a60 pclntab_size=704 conf=high
func connect(conn net.Conn, req *http.Request) (*http.Response, error) {
	if err := req.Write(conn); err != nil {
		return nil, err
	}
	br := bufio.NewReader(conn)
	resp, err := http.ReadResponse(br, req)
	if err != nil {
		return nil, err
	}
	_ = resp.Body.Close()
	return resp, nil
}

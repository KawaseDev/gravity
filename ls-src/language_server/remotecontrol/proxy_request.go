package remotecontrol

import (
	"bytes"
	"context"
	"fmt"
	"io"
	"net/http"
	"path"
	"strings"

	apipb "lsrestored/gen/devtools/jetski/boq/api/proto/api_go_proto"
)

// ResponseTransport identifies which reverse-control transport delivered a
// proxied RPC request and should carry its response.
type ResponseTransport int

const (
	ResponseTransportWebChannel  ResponseTransport = 0
	ResponseTransportDataChannel ResponseTransport = 1
)

// orig: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.ResponseTransport.String @0x1430c7e00 pclntab_size=160 conf=high
// folds: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.(*ResponseTransport).String @0x1430d0060 pclntab_size=160
func (t ResponseTransport) String() string {
	switch t {
	case ResponseTransportWebChannel:
		return "webchannel"
	case ResponseTransportDataChannel:
		return "datachannel"
	default:
		return fmt.Sprintf("ResponseTransport(%d)", t)
	}
}

// orig: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.proxyRequestBodyReader @0x1430b80a0 pclntab_size=352 conf=high
func proxyRequestBodyReader(req *apipb.ProxyRequestV2) io.Reader {
	if req != nil {
		if pt, ok := req.GetBody().(*apipb.ProxyRequestV2_PayloadText); ok {
			return strings.NewReader(pt.PayloadText)
		}
	}
	return bytes.NewReader(req.GetPayload())
}

// orig: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.proxyHeader @0x1430bd1c0 pclntab_size=256 conf=high
func proxyHeader(req *apipb.ProxyRequestV2, name string) string {
	for k, v := range req.GetHeaders() {
		if strings.EqualFold(k, name) {
			return v
		}
	}
	return ""
}

// orig: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.isStreamingHeaders @0x1430bd2c0 pclntab_size=224 conf=high
func isStreamingHeaders(headers map[string]string) bool {
	for k, v := range headers {
		if strings.EqualFold(k, "x-is-streaming") {
			return v == "true"
		}
	}
	return false
}

// orig: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.newProxiedHTTPRequest @0x1430bd460 pclntab_size=1952 conf=high
func newProxiedHTTPRequest(ctx context.Context, proxyReq *apipb.ProxyRequestV2, transport ResponseTransport) (*http.Request, error) {
	rpcPath := proxyReq.GetRpcPath()
	if rpcPath != "" && !strings.HasPrefix(rpcPath, "/") {
		rpcPath = "/" + rpcPath
	}

	httpReq, err := http.NewRequestWithContext(ctx, http.MethodPost, rpcPath, proxyRequestBodyReader(proxyReq))
	if err != nil {
		return nil, err
	}

	for k, v := range proxyReq.GetHeaders() {
		httpReq.Header.Set(k, v)
	}

	httpReq.Header.Set("X-Jetski-Via-Remote-Control", "true")
	if transport == ResponseTransportDataChannel {
		httpReq.Header.Set("X-Jetski-Remote-Control-Transport", "datachannel")
	} else {
		httpReq.Header.Set("X-Jetski-Remote-Control-Transport", "webchannel")
	}

	if httpReq.Header.Get("Content-Type") == "" {
		if isStreamingHeaders(proxyReq.GetHeaders()) {
			httpReq.Header.Set("Content-Type", "application/connect+proto")
		} else {
			httpReq.Header.Set("Content-Type", "application/json")
		}
	}

	if httpReq.Header.Get("Connect-Protocol-Version") == "" {
		httpReq.Header.Set("Connect-Protocol-Version", "1")
	}

	return httpReq, nil
}

// orig: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.cleanRoutePath @0x1430b7de0 pclntab_size=160 conf=high
func cleanRoutePath(p string) string {
	cleaned := path.Clean(p)
	if strings.HasSuffix(p, "/") && !strings.HasSuffix(cleaned, "/") {
		cleaned += "/"
	}
	return cleaned
}

// isRouteAllowed checks whether a cleaned route path matches any allowed prefix.
// orig: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.isRouteAllowed (inlined in (*routeAllowlistFilter).ServeHTTP @0x1430b7e80) conf=high
func isRouteAllowed(cleanedPath string, allowedPrefixes []string) bool {
	for _, prefix := range allowedPrefixes {
		if strings.HasPrefix(cleanedPath, prefix) {
			return true
		}
	}
	return false
}

// routeAllowlistFilter restricts incoming reverse-tunnel HTTP requests to a
// configured allowlist of path prefixes after canonicalizing the route path.
type routeAllowlistFilter struct {
	handler         http.Handler
	allowedPrefixes []string
}

// WrapWithRouteAllowlist wraps handler so only requests whose cleaned URL path
// matches at least one prefix in allowedPrefixes are forwarded.
// orig: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.WrapWithRouteAllowlist (inlined in language_server.CreateLanguageServerAndServe @0x143ac3f43) conf=high
func WrapWithRouteAllowlist(handler http.Handler, allowedPrefixes []string) http.Handler {
	copied := make([]string, len(allowedPrefixes))
	copy(copied, allowedPrefixes)
	return &routeAllowlistFilter{
		handler:         handler,
		allowedPrefixes: copied,
	}
}

// orig: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.(*routeAllowlistFilter).ServeHTTP @0x1430b7e80 pclntab_size=544 conf=high
func (f *routeAllowlistFilter) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	cleaned := cleanRoutePath(r.URL.Path)
	if !isRouteAllowed(cleaned, f.allowedPrefixes) {
		http.Error(w, "route not permitted on reverse tunnel", http.StatusForbidden)
		return
	}
	if cleaned != r.URL.Path {
		cloned := r.Clone(r.Context())
		cloned.URL.Path = cleaned
		cloned.URL.RawPath = ""
		f.handler.ServeHTTP(w, cloned)
		return
	}
	f.handler.ServeHTTP(w, r)
}

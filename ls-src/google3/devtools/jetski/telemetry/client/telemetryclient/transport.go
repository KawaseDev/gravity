// Package telemetryclient implements the Clearcut telemetry client, auth/gzip
// HTTP transport, metadata stamping, and opt-out detection restored from
// google3/devtools/jetski/telemetry/client/telemetryclient (M6 wire/identity subset).
package telemetryclient

import (
	"bytes"
	"compress/gzip"
	"io"
	"net/http"
	"strings"
	"sync/atomic"

	"golang.org/x/oauth2"
)

const (
	clearcutServerURL    = "https://play.googleapis.com/log"
	clearcutHost         = "play.googleapis.com"
	clearcutGzipMinBytes = 1024 // 0x400
)

// clearcutUploadGzipDisabled is the inverted atomic flag at .bss 0x14c8d4af0.
// Zero value (false) means Clearcut upload gzip compression is enabled by default.
var clearcutUploadGzipDisabled atomic.Bool

// clearcutAuthTransport wraps a base http.RoundTripper to attach OAuth bearer
// credentials and optionally gzip-compress outbound Clearcut log requests.
// Layout verified in typedump: size=24 (base @ +0x00, getOAuthTokenFunc @ +0x10).
type clearcutAuthTransport struct {
	base              http.RoundTripper
	getOAuthTokenFunc func() *oauth2.Token
}

// isClearcutTarget reports whether req targets the Google Clearcut log endpoint.
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.isClearcutTarget @0x1436a6a20 pclntab_size=192 conf=high
func isClearcutTarget(req *http.Request) bool {
	if req == nil || req.URL == nil {
		return false
	}
	if strings.HasPrefix(req.URL.String(), clearcutServerURL) {
		return true
	}
	return req.URL.Hostname() == clearcutHost
}

// SetClearcutUploadGzipEnabled enables or disables gzip compression of outbound
// Clearcut POST payloads (>= 1024 bytes). Enabled by default.
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.SetClearcutUploadGzipEnabled @0x1436a6ae0 pclntab_size=32 conf=high
func SetClearcutUploadGzipEnabled(enabled bool) {
	clearcutUploadGzipDisabled.Store(!enabled)
}

// gzipRequestWithBytes returns a shallow clone of req whose body, Content-Length,
// GetBody, and Content-Encoding header are populated from the gzip-compressed bytes.
// Folded compiler artifact: gzipRequestWithBytes.func1 @0x1436b15c0 (pclntab_size=352).
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.gzipRequestWithBytes @0x1436a6b00 pclntab_size=768 conf=high
func gzipRequestWithBytes(req *http.Request, compressed []byte) *http.Request {
	cloned := req.Clone(req.Context())
	cloned.Header.Set("Content-Encoding", "gzip")
	cloned.Body = io.NopCloser(bytes.NewReader(compressed))
	cloned.ContentLength = int64(len(compressed))
	cloned.GetBody = func() (io.ReadCloser, error) {
		return io.NopCloser(bytes.NewReader(compressed)), nil
	}
	return cloned
}

// maybeGzipClearcutRequest compresses a Clearcut POST request body with gzip
// (default compression level) when upload gzip is enabled, Content-Encoding is
// unset, and ContentLength >= 1024 bytes.
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.maybeGzipClearcutRequest @0x1436a6e00 pclntab_size=512 conf=high
func maybeGzipClearcutRequest(req *http.Request) (*http.Request, error) {
	if clearcutUploadGzipDisabled.Load() {
		return req, nil
	}
	if req.Method != http.MethodPost {
		return req, nil
	}
	if req.Body == nil {
		return req, nil
	}
	if req.Header.Get("Content-Encoding") != "" {
		return req, nil
	}
	if req.ContentLength < clearcutGzipMinBytes {
		return req, nil
	}

	var buf bytes.Buffer
	gw := gzip.NewWriter(&buf)
	_, copyErr := io.Copy(gw, req.Body)
	_ = req.Body.Close()
	if copyErr != nil {
		return nil, copyErr
	}
	if err := gw.Close(); err != nil {
		return nil, err
	}
	return gzipRequestWithBytes(req, buf.Bytes()), nil
}

// RoundTrip attaches an OAuth Authorization header (if a valid token is available)
// and applies Clearcut gzip compression for requests targeting play.googleapis.com,
// before delegating to the base RoundTripper (or http.DefaultTransport).
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.(*clearcutAuthTransport).RoundTrip @0x1436a7000 pclntab_size=320 conf=high
func (t *clearcutAuthTransport) RoundTrip(req *http.Request) (*http.Response, error) {
	if isClearcutTarget(req) {
		if t.getOAuthTokenFunc != nil {
			if tok := t.getOAuthTokenFunc(); tok != nil && tok.Valid() {
				req = req.Clone(req.Context())
				tok.SetAuthHeader(req)
			}
		}
		var err error
		req, err = maybeGzipClearcutRequest(req)
		if err != nil {
			return nil, err
		}
	}

	base := t.base
	if base == nil {
		base = http.DefaultTransport
	}
	return base.RoundTrip(req)
}

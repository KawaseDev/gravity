package codeassistclient

import (
	"cmp"
	"context"
	"crypto/tls"
	"crypto/x509"
	"errors"
	"io"
	"net"
	"os"
	"strconv"
	"sync"
	"syscall"

	"golang.org/x/oauth2"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/credentials"
	"google.golang.org/grpc/status"
)

// DialProbe records TLS handshake diagnostics for gRPC connections (e.g. voice stream).
// Layout verified in typedump (size=64).
type DialProbe struct {
	mu         sync.Mutex
	inFlight   bool
	done       bool
	err        error
	verified   bool
	alpn       string
	googleRoot bool
}

// probeCreds wraps grpc credentials.TransportCredentials to observe ClientHandshake outcomes.
// Layout verified in typedump (size=24).
type probeCreds struct {
	credentials.TransportCredentials
	p *DialProbe
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*DialProbe).Credentials @0x142d73000 pclntab_size=256 conf=high
func (p *DialProbe) Credentials(cfg *tls.Config) credentials.TransportCredentials {
	var c *tls.Config
	if cfg != nil {
		c = cfg.Clone()
	} else {
		c = &tls.Config{}
	}
	c.VerifyConnection = func(cs tls.ConnectionState) error {
		p.mu.Lock()
		defer p.mu.Unlock()
		rooted := googleRooted(cs)
		p.verified = true
		p.alpn = cs.NegotiatedProtocol
		p.googleRoot = rooted
		return nil
	}
	return probeCreds{
		TransportCredentials: credentials.NewTLS(c),
		p:                    p,
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*DialProbe).Attrs @0x142d73100 pclntab_size=1056 conf=high
func (p *DialProbe) Attrs() map[string]string {
	p.mu.Lock()
	defer p.mu.Unlock()

	attrs := map[string]string{
		"tls_handshake":   "none",
		"tls_alpn":        "unknown",
		"tls_google_root": "unknown",
	}
	if p.inFlight {
		attrs["tls_handshake"] = "in_progress"
		return attrs
	}
	if !p.done {
		return attrs
	}
	attrs["tls_handshake"] = handshakeKind(p.err, p.verified, p.alpn)
	if !p.verified {
		return attrs
	}
	attrs["tls_alpn"] = cmp.Or(p.alpn, "none")
	attrs["tls_google_root"] = strconv.FormatBool(p.googleRoot)
	return attrs
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.probeCreds.ClientHandshake @0x142d73520 pclntab_size=704 conf=high
func (c probeCreds) ClientHandshake(ctx context.Context, authority string, rawConn net.Conn) (net.Conn, credentials.AuthInfo, error) {
	c.p.mu.Lock()
	c.p.inFlight = true
	c.p.verified = false
	c.p.alpn = ""
	c.p.googleRoot = false
	c.p.mu.Unlock()

	conn, authInfo, err := c.TransportCredentials.ClientHandshake(ctx, authority, rawConn)

	c.p.mu.Lock()
	c.p.inFlight = false
	c.p.done = true
	c.p.err = err
	c.p.mu.Unlock()

	return conn, authInfo, err
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.probeCreds.Clone @0x142d737e0 pclntab_size=160 conf=high
func (c probeCreds) Clone() credentials.TransportCredentials {
	return probeCreds{
		TransportCredentials: c.TransportCredentials.Clone(),
		p:                    c.p,
	}
}

// Note: probeCreds.Info (@0x142dc9a00), probeCreds.OverrideServerName (@0x142dc9b60),
// and probeCreds.ServerHandshake (@0x142dc9c00) are Go-synthesized promoted methods
// from embedded credentials.TransportCredentials.

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.handshakeKind @0x142d73880 pclntab_size=512 conf=high
func handshakeKind(err error, verified bool, alpn string) string {
	if err == nil {
		return "ok"
	}
	if verified && alpn == "" {
		return "alpn_missing"
	}
	var unknownAuth x509.UnknownAuthorityError
	if errors.As(err, &unknownAuth) {
		return "x509_unknown_authority"
	}
	var certInvalid x509.CertificateInvalidError
	if errors.As(err, &certInvalid) {
		return "x509_invalid"
	}
	var hostErr x509.HostnameError
	if errors.As(err, &hostErr) {
		return "x509_hostname"
	}
	var recErr tls.RecordHeaderError
	if errors.As(err, &recErr) {
		return "not_tls"
	}
	return errKind(err)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.googleRooted @0x142d73a80 pclntab_size=448 conf=high
func googleRooted(cs tls.ConnectionState) bool {
	if len(cs.PeerCertificates) == 0 {
		return false
	}
	intermediates := x509.NewCertPool()
	for _, cert := range cs.PeerCertificates[1:] {
		intermediates.AddCert(cert)
	}
	_, err := cs.PeerCertificates[0].Verify(x509.VerifyOptions{
		Roots:         googleRootCerts(),
		Intermediates: intermediates,
	})
	return err == nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.DialFailureAttrs @0x142d73c40 pclntab_size=672 conf=high
func DialFailureAttrs(err error) map[string]string {
	proxyVars := [...]string{
		"HTTPS_PROXY",
		"https_proxy",
		"HTTP_PROXY",
		"http_proxy",
		"ALL_PROXY",
		"all_proxy",
	}
	hasProxy := false
	for _, key := range proxyVars {
		if !hasProxy && os.Getenv(key) != "" {
			hasProxy = true
		}
	}
	return map[string]string{
		"grpc_code": status.Code(err).String(),
		"err_kind":  errKind(err),
		"proxy_env": strconv.FormatBool(hasProxy),
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.errKind @0x142d73ee0 pclntab_size=608 conf=high
func errKind(err error) string {
	if err == nil {
		return "none"
	}
	if errors.Is(err, context.DeadlineExceeded) || errors.Is(err, os.ErrDeadlineExceeded) {
		return "timeout"
	}
	if errors.Is(err, context.Canceled) {
		return "canceled"
	}
	var dnsErr *net.DNSError
	if errors.As(err, &dnsErr) {
		return "dns"
	}
	if errors.Is(err, syscall.ECONNREFUSED) {
		return "conn_refused"
	}
	if errors.Is(err, syscall.ECONNRESET) {
		return "conn_reset"
	}
	if errors.Is(err, io.EOF) || errors.Is(err, io.ErrUnexpectedEOF) {
		return "eof"
	}
	var retrieveErr *oauth2.RetrieveError
	if errors.As(err, &retrieveErr) {
		return "oauth_refresh"
	}
	if status.Code(err) != codes.Unknown {
		return "grpc_status"
	}
	return "other"
}

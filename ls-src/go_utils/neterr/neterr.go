// Package neterr classifies TLS certificate, proxy authentication, and transient network errors
// to drive outbound retry and error-reporting decisions.
package neterr

import (
	"context"
	"crypto/tls"
	"crypto/x509"
	"errors"
	"io"
	"net"
	"net/url"
	"strings"
	"syscall"

	"golang.org/x/net/http2"
)

// orig: google3/third_party/jetski/go_utils/neterr/neterr.IsTLSCertError @0x140b83f80 pclntab_size=992 conf=high
func IsTLSCertError(err error) bool {
	if err == nil {
		return false
	}
	var certVerifErr *tls.CertificateVerificationError
	var unknownAuthErr x509.UnknownAuthorityError
	var certInvalidErr x509.CertificateInvalidError
	var hostnameErr x509.HostnameError
	var recordHdrErr tls.RecordHeaderError
	var alertErr tls.AlertError
	if errors.As(err, &certVerifErr) ||
		errors.As(err, &unknownAuthErr) ||
		errors.As(err, &certInvalidErr) ||
		errors.As(err, &hostnameErr) ||
		errors.As(err, &recordHdrErr) {
		return true
	}
	if errors.As(err, &alertErr) {
		// TLS alert codes: 42..46 (bad/unsupported/revoked/expired/unknown cert),
		// 48 (unknown_ca), 113..114 (bad_certificate_status_response/hash_value),
		// 116 (certificate_required).
		switch uint8(alertErr) {
		case 42, 43, 44, 45, 46, 48, 113, 114, 116:
			return true
		}
	}
	lower := strings.ToLower(err.Error())
	return strings.Contains(lower, "x509:") ||
		strings.Contains(lower, "unknown authority") ||
		strings.Contains(lower, "tls: failed to verify certificate") ||
		strings.Contains(lower, "tls: first record does not look like a tls handshake") ||
		strings.Contains(lower, "tls: bad certificate") ||
		strings.Contains(lower, "tls: unsupported certificate") ||
		strings.Contains(lower, "tls: revoked certificate") ||
		strings.Contains(lower, "tls: expired certificate") ||
		strings.Contains(lower, "tls: unknown certificate") ||
		strings.Contains(lower, "tls: certificate required")
}

// orig: google3/third_party/jetski/go_utils/neterr/neterr.IsNetworkErrno @0x140b84360 pclntab_size=416 conf=high
func IsNetworkErrno(err error) bool {
	return errors.Is(err, syscall.EPIPE) ||
		errors.Is(err, syscall.ECONNRESET) ||
		errors.Is(err, syscall.ECONNREFUSED) ||
		errors.Is(err, syscall.ECONNABORTED) ||
		errors.Is(err, syscall.ENETDOWN) ||
		errors.Is(err, syscall.ENETUNREACH) ||
		errors.Is(err, syscall.EHOSTUNREACH) ||
		errors.Is(err, syscall.ETIMEDOUT) ||
		errors.Is(err, syscall.EADDRNOTAVAIL)
}

// orig: google3/third_party/jetski/go_utils/neterr/neterr.isNonTransientStdlibNetError @0x140b84500 pclntab_size=320 conf=high
func isNonTransientStdlibNetError(err error) bool {
	var addrErr *net.AddrError
	var parseErr *net.ParseError
	var unknownNetErr net.UnknownNetworkError
	var invalidAddrErr net.InvalidAddrError
	return errors.As(err, &addrErr) ||
		errors.As(err, &parseErr) ||
		errors.As(err, &unknownNetErr) ||
		errors.As(err, &invalidAddrErr)
}

// orig: google3/third_party/jetski/go_utils/neterr/neterr.isStdlibNetError @0x140b84640 pclntab_size=288 conf=high
func isStdlibNetError(err error) bool {
	if errors.Is(err, net.ErrClosed) {
		return true
	}
	var opErr *net.OpError
	var dnsErr *net.DNSError
	var dnsCfgErr *net.DNSConfigError
	return errors.As(err, &opErr) ||
		errors.As(err, &dnsErr) ||
		errors.As(err, &dnsCfgErr)
}

// orig: google3/third_party/jetski/go_utils/neterr/neterr.isTransientNetError @0x140b84760 pclntab_size=480 conf=high
func isTransientNetError(ne net.Error) bool {
	if ne == nil {
		return false
	}
	if _, ok := ne.(syscall.Errno); ok {
		return false
	}
	if ne == context.DeadlineExceeded {
		return false
	}
	if ne.Timeout() {
		return true
	}
	if temp, ok := ne.(interface{ Temporary() bool }); ok && temp.Temporary() {
		return true
	}
	return false
}

// orig: google3/third_party/jetski/go_utils/neterr/neterr.hasTransientNetError @0x140b84940 pclntab_size=704 conf=high
func hasTransientNetError(err error) bool {
	for err != nil {
		if ne, ok := err.(net.Error); ok && isTransientNetError(ne) {
			return true
		}
		if asErr, ok := err.(interface{ As(any) bool }); ok {
			var ne net.Error
			if asErr.As(&ne) && isTransientNetError(ne) {
				return true
			}
		}
		switch u := err.(type) {
		case interface{ Unwrap() error }:
			err = u.Unwrap()
		case interface{ Unwrap() []error }:
			for _, child := range u.Unwrap() {
				if hasTransientNetError(child) {
					return true
				}
			}
			return false
		default:
			return false
		}
	}
	return false
}

// orig: google3/third_party/jetski/go_utils/neterr/neterr.isProxyAuthError @0x140b84c00 pclntab_size=352 conf=high
func isProxyAuthError(err error) bool {
	if err == nil {
		return false
	}
	lower := strings.ToLower(err.Error())
	if strings.Contains(lower, "proxy authentication required") ||
		strings.Contains(lower, "407 proxy authentication") {
		return true
	}
	var opErr *net.OpError
	if errors.As(err, &opErr) && opErr.Op == "proxyconnect" && strings.Contains(lower, "407") {
		return true
	}
	return false
}

// orig: google3/third_party/jetski/go_utils/neterr/neterr.IsNetworkError @0x140b84d60 pclntab_size=992 conf=high
func IsNetworkError(err error) bool {
	if err == nil ||
		errors.Is(err, context.Canceled) ||
		IsTLSCertError(err) ||
		isProxyAuthError(err) ||
		isNonTransientStdlibNetError(err) {
		return false
	}
	cur := err
	var urlErr *url.Error
	for errors.As(cur, &urlErr) {
		if urlErr.Err == nil {
			return false
		}
		cur = urlErr.Err
	}
	if IsNetworkErrno(cur) || errors.Is(cur, io.EOF) || errors.Is(cur, io.ErrUnexpectedEOF) {
		return true
	}
	var streamErr http2.StreamError
	if errors.As(cur, &streamErr) {
		return streamErr.Code != http2.ErrCodeInadequateSecurity &&
			streamErr.Code != http2.ErrCodeHTTP11Required
	}
	var streamErrPtr *http2.StreamError
	if errors.As(cur, &streamErrPtr) && streamErrPtr != nil {
		return streamErrPtr.Code != http2.ErrCodeInadequateSecurity &&
			streamErrPtr.Code != http2.ErrCodeHTTP11Required
	}
	if isStdlibNetError(cur) || hasTransientNetError(cur) {
		return true
	}
	lower := strings.ToLower(cur.Error())
	if strings.Contains(lower, "inadequate_security") || strings.Contains(lower, "http_1_1_required") {
		return false
	}
	transientSubstrings := [30]string{
		"operation timed out",
		"connection reset by peer",
		"broken pipe",
		"software caused connection abort",
		"network is down",
		"no route to host",
		"connection refused",
		"network is unreachable",
		"i/o timeout",
		"connection timed out",
		"tls: handshake timeout",
		"tls handshake timeout",
		"http2: client connection lost",
		"http2: client connection force closed",
		"http2: timeout awaiting response headers",
		"http2: server sent goaway",
		"stream error: stream id ",
		"http: server closed idle connection",
		"http: idle connection timeout",
		"cannot rewind body after connection loss",
		"can't assign requested address",
		"cannot assign requested address",
		"bad record mac",
		"wsasend",
		"wsarecv",
		"no such host",
		"use of closed network connection",
		"dial tcp",
		"unexpected eof",
		": eof",
	}
	for _, sub := range transientSubstrings {
		if strings.Contains(lower, sub) {
			return true
		}
	}
	return false
}

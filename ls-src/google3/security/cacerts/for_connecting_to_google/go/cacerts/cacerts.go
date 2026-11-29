// Package cacerts provides the trust-store loader for connecting to Google endpoints.
// Per TASK.md Section 4.1 M1, the embedded PEM certificate data is NOT pasted into source;
// instead its exact binary location, length, certificate count, and SHA-256 are recorded below
// and the loader reads PEM bytes from an optional configured source or system roots.
package cacerts

import (
	"crypto/x509"
	"os"
)

// Embedded PEM root bundle recorded from language-server.exe:
//   slice header: .data 0x14c781cc0 {ptr=0x14ac9ed3c, len=38766, cap=38766}
//   data VA:      .data 0x14ac9ed3c (len 38766 bytes, 21 PEM certificates, starting with GTS Root R1)
//   SHA-256:      ec989df46c8f4419ef2ee2517cad7619d555e4973f3307be697662aa2497e480
const (
	EmbeddedRootCertsVA     = 0x14ac9ed3c
	EmbeddedRootCertsLen    = 38766
	EmbeddedRootCertsSHA256 = "ec989df46c8f4419ef2ee2517cad7619d555e4973f3307be697662aa2497e480"
	EmbeddedRootCertsCount  = 21
)

// rootCertsPEM can be populated by tests or callers (e.g. from LSRESTORED_GOOGLE_CACERTS_FILE)
// to supply the Google root CA PEM bundle without pasting certificates into source.
var rootCertsPEM []byte

// SetRootCertsPEMForTesting sets the PEM bytes used by GetRootCerts.
func SetRootCertsPEMForTesting(pem []byte) {
	rootCertsPEM = pem
}

// orig: google3/security/cacerts/for_connecting_to_google/go/cacerts.GetRootCerts @0x141d5c920 pclntab_size=192 conf=high
func GetRootCerts() *x509.CertPool {
	pem := rootCertsPEM
	if len(pem) == 0 {
		if path := os.Getenv("LSRESTORED_GOOGLE_CACERTS_FILE"); path != "" {
			if data, err := os.ReadFile(path); err == nil {
				pem = data
			}
		}
	}
	if len(pem) == 0 {
		// Fall back to system cert pool when embedded PEM is omitted per TASK.md Sec 4.1 M1.
		if pool, err := x509.SystemCertPool(); err == nil && pool != nil {
			return pool
		}
		return x509.NewCertPool()
	}
	pool := x509.NewCertPool()
	if !pool.AppendCertsFromPEM(pem) {
		panic("failed to parse root certificates")
	}
	return pool
}

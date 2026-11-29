package codeassistclient

import (
	"crypto/x509"
	"os"
	"path/filepath"
	"strings"

	"lsrestored/internal/shim/log"
)

// customCAFileState captures path + stat fingerprint for custom root CA reload detection.
// Layout verified in typedump (size=40).
type customCAFileState struct {
	path        string
	modTimeNano int64
	size        int64
	statFailed  bool
}

// customRootCACacheEntry caches the parsed CertPool for the last seen customCAFileState.
// Layout verified in typedump (size=48).
type customRootCACacheEntry struct {
	state customCAFileState
	pool  *x509.CertPool
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.expandHomePath @0x142d7a560 pclntab_size=256 conf=high
func expandHomePath(p string) string {
	p = strings.TrimSpace(p)
	if strings.HasPrefix(p, "~/") || strings.HasPrefix(p, `~\`) {
		home, err := os.UserHomeDir()
		if err != nil || home == "" {
			return p
		}
		return filepath.Join(home, p[2:])
	}
	return p
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.resolveCustomCAFileState @0x142d7a660 pclntab_size=448 conf=high
func resolveCustomCAFileState() customCAFileState {
	p := strings.TrimSpace(os.Getenv("AGY_CA_CERT"))
	if p == "" {
		p = strings.TrimSpace(os.Getenv("AGY_LLM_GATEWAY_CA_CERT"))
	}
	p = expandHomePath(p)
	if p == "" {
		return customCAFileState{}
	}
	info, err := os.Stat(p)
	if err != nil || info.IsDir() {
		return customCAFileState{
			path:       p,
			statFailed: true,
		}
	}
	return customCAFileState{
		path:        p,
		modTimeNano: info.ModTime().UnixNano(),
		size:        info.Size(),
		statFailed:  false,
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.loadCustomRootCAs @0x142d7a820 pclntab_size=1888 conf=high
func loadCustomRootCAs(state customCAFileState) *x509.CertPool {
	if state.path == "" {
		return nil
	}
	customRootCAMu.Lock()
	defer customRootCAMu.Unlock()

	if customRootCACache.state == state {
		return customRootCACache.pool
	}

	if state.statFailed {
		log.Warningf("Custom CA certificate file %q is missing or unreadable; using default root CAs", state.path)
		customRootCACache = customRootCACacheEntry{state: state, pool: nil}
		return nil
	}

	pemBytes, err := os.ReadFile(state.path)
	if err != nil {
		log.Warningf("Failed to read custom CA certificate file %q: %v", state.path, err)
		customRootCACache = customRootCACacheEntry{state: state, pool: nil}
		return nil
	}

	pool, err := x509.SystemCertPool()
	if err != nil || pool == nil {
		pool = x509.NewCertPool()
	}
	if !pool.AppendCertsFromPEM(pemBytes) {
		log.Warningf("No valid PEM certificates found in %q; using default root CAs", state.path)
		customRootCACache = customRootCACacheEntry{state: state, pool: nil}
		return nil
	}

	customRootCACache = customRootCACacheEntry{state: state, pool: pool}
	return pool
}

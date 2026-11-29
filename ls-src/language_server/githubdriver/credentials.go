package githubdriver

import (
	"bytes"
	"context"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"io"
	"os/exec"
	"strings"
	"sync"
	"time"

	"golang.org/x/sync/singleflight"
)

const (
	credentialCacheTTL      = 5 * time.Minute
	credentialShortCacheTTL = 15 * time.Second
	maxTokenLen             = 4096
)

var (
	// ghCLITimeout bounds `gh auth token` subprocess execution (.data @0x14abe9ac0 = 10s).
	ghCLITimeout = 10 * time.Second
	// ghLookPath resolves the `gh` executable (.data @0x14c751d88 = exec.LookPath).
	ghLookPath = exec.LookPath
)

// sourceCacheKey indexes cached per-host credential source results (@0x14a1577e0, size=24).
type sourceCacheKey struct {
	host      string
	sourceIdx int
}

// cachedSourceResult holds a cached token or PullRequestError from a credential source (@0x14a3830c0, size=48).
type cachedSourceResult struct {
	token     string
	prErr     *PullRequestError
	expiresAt time.Time
}

// sourceSingleflightResult is the payload returned from credentialManager.sf (@0x14a3832b8, size=32).
type sourceSingleflightResult struct {
	token     string
	prErr     *PullRequestError
	fromCache bool
}

// resolvedCredential represents a validated token with its host-scoped fingerprint (@0x14a383210, size=40).
type resolvedCredential struct {
	token       string
	fingerprint string
	source      CredentialSource
}

// credentialManager resolves, validates, deduplicates, and caches host credentials (@0x14a59e458, size=48).
type credentialManager struct {
	mu         sync.Mutex
	cache      map[sourceCacheKey]cachedSourceResult
	sf         singleflight.Group
	now        func() time.Time
	isRejected func(host, fingerprint string) bool
}

// boundedBuffer captures up to limit bytes and tracks overflow (@0x14a383018, size=56).
type boundedBuffer struct {
	buf      bytes.Buffer
	limit    int
	overflow bool
}

// sanitizeToken trims surrounding whitespace and verifies the token is non-empty,
// at most maxTokenLen bytes, and consists strictly of printable non-space ASCII (0x21..0x7e).
func sanitizeToken(raw string) (string, bool) {
	token := strings.TrimSpace(raw)
	if len(token) == 0 || len(token) > maxTokenLen {
		return "", false
	}
	for i := 0; i < len(token); i++ {
		if token[i] <= 0x20 || token[i] >= 0x7f {
			return "", false
		}
	}
	return token, true
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.tokenFingerprint @0x1438a3700 pclntab_size=352 conf=high
func tokenFingerprint(host, token string) string {
	sum := sha256.Sum256([]byte(ghgraphqlNormalizeHost(host) + "\x00" + token))
	return hex.EncodeToString(sum[:16])
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.(*credentialManager).invalidate @0x1438a3860 pclntab_size=384 conf=high
func (m *credentialManager) invalidate(host string) {
	normHost := ghgraphqlNormalizeHost(host)
	m.mu.Lock()
	for k := range m.cache {
		if k.host == normHost {
			delete(m.cache, k)
		}
	}
	m.mu.Unlock()
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.(*credentialManager).capTTL @0x1438a39e0 pclntab_size=864 conf=high
func (m *credentialManager) capTTL(host string, maxTTL time.Duration) {
	normHost := ghgraphqlNormalizeHost(host)
	capAt := m.now().Add(maxTTL)
	m.mu.Lock()
	for k, entry := range m.cache {
		if k.host != normHost || !entry.expiresAt.After(capAt) {
			continue
		}
		if entry.token != "" && m.isRejected != nil && !m.isRejected(normHost, tokenFingerprint(normHost, entry.token)) {
			continue
		}
		entry.expiresAt = capAt
		m.cache[k] = entry
	}
	m.mu.Unlock()
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.(*credentialManager).resolveSource @0x1438a3d40 pclntab_size=2784 conf=high
// Folded closure: (*credentialManager).resolveSource.func1 @0x1438ae840 pclntab_size=1664
func (m *credentialManager) resolveSource(ctx context.Context, cfg HostConfig, sourceIdx int) (resolvedCredential, bool, *PullRequestError, error) {
	normHost := ghgraphqlNormalizeHost(cfg.Host)
	src := cfg.CredentialSources[sourceIdx]
	kind := cfg.sourceKind(sourceIdx)

	if kind == CredentialSourceEnv {
		rawToken, prErr, err := src(ctx, normHost)
		if err != nil {
			return resolvedCredential{}, false, nil, err
		}
		if prErr != nil {
			return resolvedCredential{}, false, clonePRError(prErr), nil
		}
		token, ok := sanitizeToken(rawToken)
		if !ok {
			return resolvedCredential{}, false, nil, nil
		}
		return resolvedCredential{
			token:       token,
			fingerprint: tokenFingerprint(normHost, token),
			source:      CredentialSourceEnv,
		}, false, nil, nil
	}

	now := m.now()
	cacheKey := sourceCacheKey{host: normHost, sourceIdx: sourceIdx}
	m.mu.Lock()
	entry, ok := m.cache[cacheKey]
	if ok && now.Before(entry.expiresAt) {
		m.mu.Unlock()
		if entry.prErr != nil {
			return resolvedCredential{}, true, clonePRError(entry.prErr), nil
		}
		if entry.token == "" {
			return resolvedCredential{}, true, nil, nil
		}
		return resolvedCredential{
			token:       entry.token,
			fingerprint: tokenFingerprint(normHost, entry.token),
			source:      kind,
		}, true, nil, nil
	}
	m.mu.Unlock()

	sfKey := fmt.Sprintf("src|%s|%d", normHost, sourceIdx)
	ch := m.sf.DoChan(sfKey, func() (any, error) {
		m.mu.Lock()
		cached, hit := m.cache[cacheKey]
		if hit && m.now().Before(cached.expiresAt) {
			m.mu.Unlock()
			return sourceSingleflightResult{
				token:     cached.token,
				prErr:     clonePRError(cached.prErr),
				fromCache: true,
			}, nil
		}
		m.mu.Unlock()

		rawToken, prErr, err := src(context.WithoutCancel(ctx), normHost)
		if err != nil {
			return sourceSingleflightResult{}, err
		}

		ttl := credentialShortCacheTTL
		token := ""
		if prErr == nil {
			if cleaned, valid := sanitizeToken(rawToken); valid {
				token = cleaned
				fp := tokenFingerprint(normHost, token)
				if m.isRejected != nil && m.isRejected(normHost, fp) {
					ttl = credentialShortCacheTTL
				} else {
					ttl = credentialCacheTTL
				}
			}
		}

		m.mu.Lock()
		m.cache[cacheKey] = cachedSourceResult{
			token:     token,
			prErr:     clonePRError(prErr),
			expiresAt: m.now().Add(ttl),
		}
		m.mu.Unlock()

		return sourceSingleflightResult{
			token:     token,
			prErr:     clonePRError(prErr),
			fromCache: false,
		}, nil
	})

	select {
	case res := <-ch:
		if res.Err != nil {
			return resolvedCredential{}, false, nil, res.Err
		}
		sfRes := res.Val.(sourceSingleflightResult)
		if sfRes.prErr != nil {
			return resolvedCredential{}, sfRes.fromCache, clonePRError(sfRes.prErr), nil
		}
		if sfRes.token == "" {
			return resolvedCredential{}, sfRes.fromCache, nil, nil
		}
		return resolvedCredential{
			token:       sfRes.token,
			fingerprint: tokenFingerprint(normHost, sfRes.token),
			source:      kind,
		}, sfRes.fromCache, nil, nil
	case <-ctx.Done():
		return resolvedCredential{}, false, nil, ctx.Err()
	}
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.(*credentialManager).resolve @0x1438a4820 pclntab_size=1376 conf=high
func (m *credentialManager) resolve(ctx context.Context, cfg HostConfig) (resolvedCredential, bool, *PullRequestError, error) {
	normHost := ghgraphqlNormalizeHost(cfg.Host)
	if !isAllowedHost(normHost) {
		return resolvedCredential{}, false, &PullRequestError{
			Code:    ErrorCodeHostNotAllowed,
			Message: "Host is not allowed.",
		}, nil
	}
	if err := ctx.Err(); err != nil {
		return resolvedCredential{}, false, nil, err
	}

	anyFromCache := false
	for i := range cfg.CredentialSources {
		cred, fromCache, prErr, err := m.resolveSource(ctx, cfg, i)
		if err != nil {
			return resolvedCredential{}, false, nil, err
		}
		anyFromCache = anyFromCache || fromCache
		if prErr != nil {
			return resolvedCredential{}, fromCache, prErr, nil
		}
		if cred.token != "" {
			return cred, fromCache, nil, nil
		}
	}

	msg := cfg.NotSignedInMessage
	if msg == "" {
		msg = fmt.Sprintf("Not signed in to %s.", normHost)
	}
	return resolvedCredential{}, anyFromCache, &PullRequestError{
		Code:    ErrorCodeNotSignedIn,
		Message: msg,
		Remedy:  defaultNotSignedInRemedy(cfg),
	}, nil
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.runGHAuthToken @0x1438a4d80 pclntab_size=1216 conf=high
func runGHAuthToken(ctx context.Context, args []string, extraEnv []string) (string, error) {
	if err := ctx.Err(); err != nil {
		return "", err
	}
	ghPath, loginPATH, ok := shellenvLookPathWithLoginFallback("gh", ghLookPath)
	if !ok {
		return "", nil
	}

	cmdCtx, cancel := context.WithTimeout(ctx, ghCLITimeout)
	defer cancel()

	cmd := jexecCommandHost(cmdCtx, ghPath, args...)
	cmd.Env = buildSanitizedGHCLIEnv(shellenvEnvWithLoginPATH(osEnviron(), loginPATH), extraEnv)
	stdout := &boundedBuffer{limit: maxTokenLen}
	cmd.Stdout = stdout
	cmd.Stderr = io.Discard

	if err := cmd.Run(); err != nil {
		if cmdCtx.Err() != nil {
			return "", cmdCtx.Err()
		}
		return "", nil
	}
	if stdout.overflow {
		return "", nil
	}
	token, valid := sanitizeToken(stdout.buf.String())
	if !valid {
		return "", nil
	}
	return token, nil
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.buildSanitizedGHCLIEnv @0x1438a5240 pclntab_size=1440 conf=high
func buildSanitizedGHCLIEnv(baseEnv, extraEnv []string) []string {
	blocked := map[string]struct{}{
		"GH_DEBUG":                {},
		"GH_PROMPT_DISABLED":      {},
		"GH_TOKEN":                {},
		"GITHUB_TOKEN":            {},
		"GH_ENTERPRISE_TOKEN":     {},
		"GITHUB_ENTERPRISE_TOKEN": {},
		"GH_HOST":                 {},
	}
	for _, entry := range extraEnv {
		if idx := strings.IndexByte(entry, '='); idx > 0 {
			blocked[strings.ToUpper(entry[:idx])] = struct{}{}
		}
	}

	out := make([]string, 0, len(baseEnv)+len(extraEnv)+1)
	for _, entry := range baseEnv {
		idx := strings.IndexByte(entry, '=')
		if idx <= 0 {
			continue
		}
		if _, skip := blocked[strings.ToUpper(entry[:idx])]; skip {
			continue
		}
		out = append(out, entry)
	}
	out = append(out, "GH_PROMPT_DISABLED=1")
	out = append(out, extraEnv...)
	return out
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.(*boundedBuffer).Write @0x1438a57e0 pclntab_size=192 conf=high
func (b *boundedBuffer) Write(p []byte) (int, error) {
	rem := b.limit - b.buf.Len()
	if rem <= 0 {
		b.overflow = true
		return len(p), nil
	}
	if len(p) > rem {
		_, _ = b.buf.Write(p[:rem])
		b.overflow = true
		return len(p), nil
	}
	_, _ = b.buf.Write(p)
	return len(p), nil
}

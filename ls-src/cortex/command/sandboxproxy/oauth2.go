package sandboxproxy

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"net"
	"net/http"
	"sync"
	"time"

	"golang.org/x/oauth2"

	"lsrestored/cortex/utils/authstore"
	"lsrestored/internal/shim/log"
)

// cachedTokenEntry holds a reusable oauth2.TokenSource alongside the
// persistingTokenSource fingerprint tracker used to detect out-of-band updates.
// Original type @0x14964e420 (size=24).
type cachedTokenEntry struct {
	ts         oauth2.TokenSource
	persisting *persistingTokenSource
}

// persistingTokenSource wraps an oauth2.TokenSource and persists refreshed tokens
// back to the authstore while tracking the last two stored credential hashes.
// Original type @0x14a4a6e70 (size=112).
type persistingTokenSource struct {
	key      string
	store    authstore.Store
	base     oauth2.TokenSource
	last     *oauth2.Token
	hashMu   sync.RWMutex
	prevHash string
	currHash string
}

// permanentRefreshError marks an OAuth2 refresh error as non-retryable without user action.
// Original type @0x14964ed40 (size=16).
type permanentRefreshError struct {
	err error
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.userScopedKey @0x141458f20 pclntab_size=288 conf=high
func userScopedKey(store authstore.Store, key string) string {
	for {
		ov, ok := store.(*overlayAuthStore)
		if !ok {
			break
		}
		store = ov.base
	}
	return authstore.ScopedKey(store, key)
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.deleteCachedTokenSource @0x141459040 pclntab_size=160 conf=high
func deleteCachedTokenSource(key string, store authstore.Store) {
	tokenSourceCache.LoadAndDelete(userScopedKey(store, key))
}

// Folded artifacts:
//   - OAuth2Config.performOAuthFlow.func1 @0x141472f60 (pclntab_size=1024)
//   - OAuth2Config.performOAuthFlow.func2 @0x141472e60 (pclntab_size=256)
//   - OAuth2Config.performOAuthFlow.func3 @0x141472c80 (pclntab_size=480)
//   - OAuth2Config.performOAuthFlow.deferwrap1 @0x141473360 (pclntab_size=64)
//
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.OAuth2Config.performOAuthFlow @0x1414590e0 pclntab_size=4352 conf=high
func (c OAuth2Config) performOAuthFlow(key string, store authstore.Store, ui UI) error {
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		return fmt.Errorf("failed to start callback listener: %w", err)
	}
	defer ln.Close()

	redirectURL := fmt.Sprintf("http://%s/callback", ln.Addr().String())
	conf := newOAuth2Config(c, redirectURL)
	if c.endpoint().AuthURL == "" {
		return fmt.Errorf("unsupported OAuth provider: %q", c.Provider)
	}

	state := rand.Text()
	var verifierBytes [32]byte
	if _, err := rand.Read(verifierBytes[:]); err != nil {
		return fmt.Errorf("failed to generate code verifier: %w", err)
	}
	verifier := base64.RawURLEncoding.EncodeToString(verifierBytes[:])
	sum := sha256.Sum256([]byte(verifier))
	challenge := base64.RawURLEncoding.EncodeToString(sum[:])

	authURL := conf.AuthCodeURL(
		state,
		oauth2.AccessTypeOffline,
		oauth2.SetAuthURLParam("prompt", "consent"),
		oauth2.SetAuthURLParam("code_challenge", challenge),
		oauth2.SetAuthURLParam("code_challenge_method", "S256"),
	)

	log.Infof("Opening browser to authenticate with %s...\n", c.Provider)
	if ui != nil {
		if err := ui.OpenBrowser(authURL); err != nil {
			log.Warningf("Could not open browser automatically: %v", err)
		}
	}

	codeCh := make(chan string, 1)
	errCh := make(chan error, 1)

	mux := http.NewServeMux()
	mux.HandleFunc("/callback", func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Query().Get("state") != state {
			errCh <- fmt.Errorf("invalid state parameter")
			http.Error(w, "Error: Invalid state parameter", http.StatusBadRequest)
			return
		}
		code := r.URL.Query().Get("code")
		if code == "" {
			errMsg := r.URL.Query().Get("error")
			if errMsg == "" {
				errMsg = "no authorization code received"
			}
			errCh <- fmt.Errorf("OAuth error: %s", errMsg)
			http.Error(w, "Error: "+errMsg, http.StatusBadRequest)
			return
		}
		_, _ = fmt.Fprintln(w, "Authentication successful! You can close this window.")
		codeCh <- code
	})

	srv := &http.Server{Handler: mux}
	go func() {
		if err := srv.Serve(ln); err != nil && err != http.ErrServerClosed {
			errCh <- fmt.Errorf("callback server failed: %w", err)
		}
	}()

	type callbackResult struct {
		code string
		err  error
	}
	resultCh := make(chan callbackResult, 1)
	go func() {
		timer := time.NewTimer(5 * time.Minute)
		defer timer.Stop()
		select {
		case <-timer.C:
			resultCh <- callbackResult{err: fmt.Errorf("OAuth flow timed out")}
		case err := <-errCh:
			resultCh <- callbackResult{err: err}
		case code := <-codeCh:
			resultCh <- callbackResult{code: code}
		}
	}()

	log.Infof("If your browser didn't open, visit:\n%s\n", authURL)
	log.Infof("Waiting for authentication...")

	res := <-resultCh
	_ = srv.Shutdown(context.Background())
	if res.err != nil {
		return res.err
	}
	if res.code == "" {
		return fmt.Errorf("no authorization code received")
	}

	tok, err := conf.Exchange(context.Background(), res.code, oauth2.SetAuthURLParam("code_verifier", verifier))
	if err != nil {
		return fmt.Errorf("OAuth token exchange failed: %w", err)
	}
	data, err := json.Marshal(tok)
	if err != nil {
		return fmt.Errorf("failed to marshal OAuth token: %w", err)
	}
	deleteCachedTokenSource(key, store)
	return store.Set(key, string(data))
}

// Folded artifact: (*persistingTokenSource).matchesStored.deferwrap1 @0x1414733a0 (pclntab_size=64).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*persistingTokenSource).matchesStored @0x14145a1e0 pclntab_size=320 conf=high
func (p *persistingTokenSource) matchesStored(fp string) bool {
	p.hashMu.RLock()
	defer p.hashMu.RUnlock()
	if fp == "" {
		return false
	}
	return fp == p.currHash || fp == p.prevHash
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*persistingTokenSource).recordStored @0x14145a320 pclntab_size=192 conf=high
func (p *persistingTokenSource) recordStored(fp string) {
	p.hashMu.Lock()
	p.prevHash = p.currHash
	p.currHash = fp
	p.hashMu.Unlock()
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*persistingTokenSource).Token @0x14145a3e0 pclntab_size=992 conf=high
func (p *persistingTokenSource) Token() (*oauth2.Token, error) {
	tok, err := p.base.Token()
	if err != nil {
		return nil, err
	}
	if p.last == nil || tok.AccessToken != p.last.AccessToken {
		p.last = tok
		data, err := json.Marshal(tok)
		if err != nil {
			log.Warningf("Failed to marshal refreshed token for key %s: %v", p.key, err)
			return tok, nil
		}
		raw := string(data)
		p.recordStored(credFingerprint(raw))
		if err := p.store.Set(p.key, raw); err != nil {
			log.Warningf("Failed to persist refreshed token for key %s: %v", p.key, err)
		}
	}
	return tok, nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.OAuth2Config.getToken @0x14145a7c0 pclntab_size=576 conf=high
func (c OAuth2Config) getToken(ctx context.Context, key string, store authstore.Store) (string, error) {
	ts, err := c.cachedTokenSource(ctx, key, store)
	if err != nil {
		return "", err
	}
	tok, err := ts.Token()
	if err != nil {
		return "", fmt.Errorf("failed to get/refresh OAuth token for %s: %w", key, err)
	}
	return tok.AccessToken, nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.OAuth2Config.cachedTokenSource @0x14145aa00 pclntab_size=4288 conf=high
func (c OAuth2Config) cachedTokenSource(ctx context.Context, key string, store authstore.Store) (oauth2.TokenSource, error) {
	pinned, err := authstore.PinnedScope(store)
	if err != nil {
		return nil, fmt.Errorf("cannot read the OAuth token for %s: %w", key, err)
	}
	cacheKey := userScopedKey(pinned, key)
	if v, ok := tokenSourceCache.Load(cacheKey); ok {
		entry := v.(*cachedTokenEntry)
		if entry.persisting.matchesStored(storedFingerprint(pinned, key)) {
			return entry.ts, nil
		}
		tokenSourceCache.CompareAndDelete(cacheKey, entry)
	}

	raw, err := pinned.Get(key)
	if err != nil {
		return nil, fmt.Errorf("no OAuth token found for %s: %w", key, err)
	}
	if raw == "" {
		return nil, fmt.Errorf("empty OAuth token for %s", key)
	}

	if slot, ok := parseRemoteSlot(raw); ok {
		rts := &remoteTokenSource{
			key:   key,
			store: pinned,
			cred: RemoteCredential{
				PluginID: slot.RemotePluginID,
				Account:  slot.RemoteAccount,
			},
		}
		fp := credFingerprint(raw)
		initial := &oauth2.Token{
			AccessToken: slot.AccessToken,
			TokenType:   slot.TokenType,
			Expiry:      slot.Expiry,
		}
		reuseTS := oauth2.ReuseTokenSource(initial, rts)
		pts := &persistingTokenSource{
			prevHash: fp,
			currHash: fp,
		}
		entry := &cachedTokenEntry{
			ts:         reuseTS,
			persisting: pts,
		}
		actual, _ := tokenSourceCache.LoadOrStore(cacheKey, entry)
		return actual.(*cachedTokenEntry).ts, nil
	}

	var tok oauth2.Token
	if err := json.Unmarshal([]byte(raw), &tok); err != nil {
		return nil, fmt.Errorf("corrupted OAuth token for %s: %w", key, err)
	}
	conf := c.oauth2Config("")
	fp := credFingerprint(raw)
	baseTS := conf.TokenSource(context.WithoutCancel(ctx), &tok)
	pts := &persistingTokenSource{
		key:      key,
		store:    pinned,
		base:     baseTS,
		last:     &tok,
		prevHash: fp,
		currHash: fp,
	}
	reuseTS := oauth2.ReuseTokenSource(&tok, pts)
	entry := &cachedTokenEntry{
		ts:         reuseTS,
		persisting: pts,
	}
	actual, _ := tokenSourceCache.LoadOrStore(cacheKey, entry)
	return actual.(*cachedTokenEntry).ts, nil
}

// Folded autogenerated pointer-receiver wrapper: (*permanentRefreshError).Error @0x14147b100 (pclntab_size=64).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.permanentRefreshError.Error @0x14145bac0 pclntab_size=64 conf=high
func (e permanentRefreshError) Error() string {
	return e.err.Error()
}

// Folded autogenerated pointer-receiver wrapper: (*permanentRefreshError).Unwrap @0x14147b140 (pclntab_size=32).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.permanentRefreshError.Unwrap @0x14145bb00 pclntab_size=32 conf=high
func (e permanentRefreshError) Unwrap() error {
	return e.err
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.isPermanentRefreshFailure @0x14145bb20 pclntab_size=480 conf=high
func isPermanentRefreshFailure(err error) bool {
	if err == nil ||
		errors.Is(err, authstore.ErrUnknownUser) ||
		errors.Is(err, context.Canceled) ||
		errors.Is(err, context.DeadlineExceeded) {
		return false
	}
	var perm permanentRefreshError
	if errors.As(err, &perm) {
		return true
	}
	var retrieveErr *oauth2.RetrieveError
	if !errors.As(err, &retrieveErr) {
		return false
	}
	if retrieveErr.Response != nil {
		code := retrieveErr.Response.StatusCode
		if code == http.StatusRequestTimeout || code == http.StatusTooManyRequests || code >= http.StatusInternalServerError {
			return false
		}
		if code >= http.StatusBadRequest {
			return true
		}
	}
	if retrieveErr.ErrorCode == "" {
		return false
	}
	if retrieveErr.ErrorCode == "server_error" || retrieveErr.ErrorCode == "temporarily_unavailable" {
		return false
	}
	return true
}

// Folded artifact: OAuth2Config.forceRefresh.func1 @0x1414733e0 (pclntab_size=576).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.OAuth2Config.forceRefresh @0x14145bd00 pclntab_size=1504 conf=high
func (c OAuth2Config) forceRefresh(ctx context.Context, key string, store authstore.Store) (string, error) {
	if err := ctx.Err(); err != nil {
		return "", fmt.Errorf("OAuth refresh failed for %s: %w", key, err)
	}
	pinned, err := authstore.PinnedScope(store)
	if err != nil {
		return "", fmt.Errorf("cannot refresh the OAuth token for %s: %w", key, err)
	}
	cacheKey := userScopedKey(pinned, key)
	ch := refreshGroup.DoChan(cacheKey, func() (any, error) {
		refreshCtx, cancel := context.WithTimeout(context.WithoutCancel(ctx), 30*time.Second)
		defer cancel()
		return c.doForceRefresh(refreshCtx, key, pinned)
	})
	select {
	case <-ctx.Done():
		return "", fmt.Errorf("OAuth refresh failed for %s: %w", key, ctx.Err())
	case res := <-ch:
		fp, _ := res.Val.(string)
		return fp, res.Err
	}
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.OAuth2Config.doForceRefresh @0x14145c2e0 pclntab_size=3872 conf=high
func (c OAuth2Config) doForceRefresh(ctx context.Context, key string, store authstore.Store) (string, error) {
	deleteCachedTokenSource(key, store)
	raw, err := store.Get(key)
	if err != nil {
		wrapped := fmt.Errorf("no OAuth token to refresh for %s: %w", key, err)
		if errors.Is(err, authstore.ErrNotFound) {
			return "", permanentRefreshError{err: wrapped}
		}
		return "", wrapped
	}
	fp := credFingerprint(raw)
	if raw == "" {
		return fp, permanentRefreshError{err: fmt.Errorf("empty OAuth token for %s", key)}
	}
	if slot, ok := parseRemoteSlot(raw); ok {
		cred := RemoteCredential{
			PluginID: slot.RemotePluginID,
			Account:  slot.RemoteAccount,
		}
		_ = saveRemoteSlot(store, key, cred, nil)
		fp = storedFingerprint(store, key)
		_, err := fetchRemoteToken(ctx, store, key, cred, true)
		deleteCachedTokenSource(key, store)
		if err == nil {
			return storedFingerprint(store, key), nil
		}
		if !errors.Is(err, ErrRemoteUnavailable) {
			return fp, permanentRefreshError{err: err}
		}
		return fp, err
	}

	var tok oauth2.Token
	if err := json.Unmarshal([]byte(raw), &tok); err != nil {
		return fp, permanentRefreshError{err: fmt.Errorf("corrupted OAuth token for %s: %w", key, err)}
	}
	if tok.RefreshToken == "" {
		return fp, permanentRefreshError{err: fmt.Errorf("no refresh token available for %s", key)}
	}
	tok.AccessToken = ""
	tok.Expiry = time.Now().Add(-time.Hour)

	conf := c.oauth2Config("")
	newTok, err := conf.TokenSource(ctx, &tok).Token()
	if err != nil {
		return fp, fmt.Errorf("OAuth refresh failed for %s: %w", key, err)
	}
	data, err := json.Marshal(newTok)
	if err != nil {
		return fp, fmt.Errorf("failed to marshal refreshed OAuth token: %w", err)
	}
	if err := store.Set(key, string(data)); err != nil {
		return fp, err
	}
	deleteCachedTokenSource(key, store)
	return credFingerprint(string(data)), nil
}

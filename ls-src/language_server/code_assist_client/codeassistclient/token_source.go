package codeassistclient

import (
	"context"
	"errors"
	"net/http"
	"sync"
	"time"

	"golang.org/x/oauth2"

	"lsrestored/internal/shim/log"
)

// newRefreshingTokenSource constructs a refreshingTokenSource backed by cfg.TokenSource.
// When the caller's context does not carry oauth2.HTTPClient, it lazily constructs a
// CreateCloudCodeHTTPClient("") client once and attaches it.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.newRefreshingTokenSource.func1 @0x142db45a0 pclntab_size=640 conf=high
func newRefreshingTokenSource(
	defaultCtx context.Context,
	cfg *oauth2.Config,
	initialToken *oauth2.Token,
	earlyExpiry time.Duration,
	refreshTimeout time.Duration,
) *refreshingTokenSource {
	if defaultCtx == nil {
		defaultCtx = context.Background()
	}
	var (
		clientOnce    sync.Once
		defaultClient *http.Client
	)
	var tokCopy *oauth2.Token
	if initialToken != nil {
		cp := *initialToken
		tokCopy = &cp
	}
	return &refreshingTokenSource{
		defaultCtx:  defaultCtx,
		earlyExpiry: earlyExpiry,
		now:         time.Now,
		tok:         tokCopy,
		refresh: func(ctx context.Context, refreshToken string) (*oauth2.Token, error) {
			if cfg == nil {
				return nil, errors.New("oauth2: config is nil")
			}
			if ctx == nil {
				ctx = defaultCtx
			}
			if ctx.Value(oauth2.HTTPClient) == nil {
				clientOnce.Do(func() {
					defaultClient = CreateCloudCodeHTTPClient("")
				})
				ctx = context.WithValue(ctx, oauth2.HTTPClient, defaultClient)
			}
			if refreshTimeout > 0 {
				var cancel context.CancelFunc
				ctx, cancel = context.WithTimeout(ctx, refreshTimeout)
				defer cancel()
			}
			return cfg.TokenSource(ctx, &oauth2.Token{RefreshToken: refreshToken}).Token()
		},
	}
}

// Token returns a valid OAuth2 token using the default context.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*refreshingTokenSource).Token @0x142d53ca0 pclntab_size=64 conf=high
func (r *refreshingTokenSource) Token() (*oauth2.Token, error) {
	return r.tokenWithContext(r.defaultCtx)
}

// tokenWithContext returns a valid token or deduplicates concurrent refresh flights.
// If the leader's context is canceled while a follower's context is still active, the follower
// loops around and starts a fresh refresh flight.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*refreshingTokenSource).tokenWithContext @0x142d53ce0 pclntab_size=1248 conf=high
func (r *refreshingTokenSource) tokenWithContext(ctx context.Context) (*oauth2.Token, error) {
	if ctx == nil {
		ctx = r.defaultCtx
	}
	for {
		r.mu.Lock()
		if r.validLocked() {
			var out *oauth2.Token
			if r.tok != nil {
				cp := *r.tok
				out = &cp
			}
			r.mu.Unlock()
			return out, nil
		}
		if r.flight != nil {
			f := r.flight
			r.mu.Unlock()
			select {
			case <-ctx.Done():
				return nil, ctx.Err()
			case <-f.done:
			}
			if f.err != nil {
				if f.leaderCanceled && ctx.Err() == nil {
					continue
				}
				return nil, f.err
			}
			if f.tok == nil {
				return nil, nil
			}
			cp := *f.tok
			return &cp, nil
		}

		var refreshToken string
		if r.tok != nil {
			refreshToken = r.tok.RefreshToken
		}
		if refreshToken == "" {
			r.mu.Unlock()
			return nil, errors.New("oauth2: token expired and refresh token is not set")
		}
		if err := ctx.Err(); err != nil {
			r.mu.Unlock()
			return nil, err
		}
		f := &refreshFlight{done: make(chan struct{})}
		r.flight = f
		r.mu.Unlock()
		return r.doRefresh(ctx, refreshToken, f)
	}
}

// doRefresh executes a single refresh flight and broadcasts the outcome to waiting callers.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*refreshingTokenSource).doRefresh @0x142d541c0 pclntab_size=1344 conf=high
func (r *refreshingTokenSource) doRefresh(ctx context.Context, refreshToken string, f *refreshFlight) (*oauth2.Token, error) {
	completed := false
	defer func() {
		if !completed {
			r.mu.Lock()
			f.err = errors.New("oauth2: token refresh panicked")
			r.flight = nil
			close(f.done)
			r.mu.Unlock()
		}
	}()

	tok, err := r.refresh(ctx, refreshToken)

	r.mu.Lock()
	if err == nil && tok != nil {
		if tok.RefreshToken == "" {
			tok.RefreshToken = refreshToken
		}
		r.tok = tok
		r.invalidated = false
		r.emittedSeq++
		if r.emitted == nil {
			r.emitted = make(map[emittedTokenKey]uint64)
		}
		key := emittedTokenKey{
			accessToken:  tok.AccessToken,
			refreshToken: tok.RefreshToken,
			expiryNano:   tok.Expiry.UnixNano(),
		}
		r.emitted[key] = r.emittedSeq
		f.tok = tok
	} else {
		if err == nil {
			err = errors.New("oauth2: token refresh returned nil token")
		}
		f.err = err
		f.leaderCanceled = ctx.Err() != nil
	}
	r.flight = nil
	close(f.done)
	completed = true
	r.mu.Unlock()

	if err != nil {
		return nil, err
	}
	if tok == nil {
		return nil, nil
	}
	cp := *tok
	return &cp, nil
}

// emittedSeqFor looks up the monotonic sequence number recorded when a refreshed token was emitted.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*refreshingTokenSource).emittedSeqFor @0x142d54700 pclntab_size=512 conf=high
func (r *refreshingTokenSource) emittedSeqFor(accessToken, refreshToken string, expiry time.Time) (uint64, bool) {
	r.mu.Lock()
	defer r.mu.Unlock()
	seq, ok := r.emitted[emittedTokenKey{
		accessToken:  accessToken,
		refreshToken: refreshToken,
		expiryNano:   expiry.UnixNano(),
	}]
	return seq, ok
}

// validLocked reports whether r.tok is non-empty, not invalidated, and outside the earlyExpiry window.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*refreshingTokenSource).validLocked @0x142d54900 pclntab_size=256 conf=high
func (r *refreshingTokenSource) validLocked() bool {
	if r.invalidated || r.tok == nil || r.tok.AccessToken == "" {
		return false
	}
	if r.tok.Expiry.IsZero() {
		return true
	}
	nowFn := r.now
	if nowFn == nil {
		nowFn = time.Now
	}
	return !r.tok.Expiry.Round(0).Add(-r.earlyExpiry).Before(nowFn())
}

// InvalidateToken marks the cached token invalid if it matches accessToken and has a refresh token.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*refreshingTokenSource).InvalidateToken @0x142d54a00 pclntab_size=288 conf=high
func (r *refreshingTokenSource) InvalidateToken(accessToken string) {
	r.mu.Lock()
	defer r.mu.Unlock()
	if r.tok != nil && r.tok.AccessToken == accessToken && r.tok.RefreshToken != "" {
		r.invalidated = true
	}
}

// ---- contextTokenSource ----

type contextTokenSource struct {
	base *refreshingTokenSource
	ctx  context.Context
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*contextTokenSource).Token @0x142d54b20 pclntab_size=64 conf=high
func (c *contextTokenSource) Token() (*oauth2.Token, error) {
	return c.base.tokenWithContext(c.ctx)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*contextTokenSource).InvalidateToken @0x142d54b60 pclntab_size=96 conf=high
func (c *contextTokenSource) InvalidateToken(accessToken string) {
	c.base.InvalidateToken(accessToken)
}

// ---- callbackTokenSource ----

type callbackTokenSource struct {
	base             oauth2.TokenSource
	mu               sync.Mutex
	lastToken        *oauth2.Token
	onTokenRefreshed func(*oauth2.Token)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*callbackTokenSource).Token @0x142d5ed00 pclntab_size=576 conf=high
func (c *callbackTokenSource) Token() (*oauth2.Token, error) {
	tok, err := c.base.Token()
	if err != nil {
		return nil, err
	}
	if tok == nil {
		return nil, nil
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.lastToken == nil || c.lastToken.AccessToken != tok.AccessToken {
		if c.onTokenRefreshed != nil {
			c.onTokenRefreshed(tok)
		}
		c.lastToken = tok
	}
	cp := *tok
	return &cp, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*callbackTokenSource).InvalidateToken @0x142d5ef40 pclntab_size=224 conf=high
func (c *callbackTokenSource) InvalidateToken(accessToken string) {
	if inv, ok := c.base.(TokenInvalidator); ok {
		inv.InvalidateToken(accessToken)
	}
}

// ---- savingTokenSource ----

type savingTokenSource struct {
	base         oauth2.TokenSource
	tokenStorage TokenStorage
	mu           sync.Mutex
	lastToken    *oauth2.Token
	authMethod   string
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*savingTokenSource).Token @0x142da1ec0 pclntab_size=832 conf=high
func (s *savingTokenSource) Token() (*oauth2.Token, error) {
	tok, err := s.base.Token()
	if err != nil {
		return nil, err
	}
	if tok == nil {
		return nil, nil
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.lastToken == nil || s.lastToken.AccessToken != tok.AccessToken {
		if err := s.tokenStorage.SaveToken(tok, s.authMethod); err != nil {
			log.Warningf("Failed to save refreshed token: %v", err)
		}
		s.lastToken = tok
	}
	cp := *tok
	return &cp, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*savingTokenSource).InvalidateToken @0x142da2200 pclntab_size=224 conf=high
func (s *savingTokenSource) InvalidateToken(accessToken string) {
	if inv, ok := s.base.(TokenInvalidator); ok {
		inv.InvalidateToken(accessToken)
	}
}

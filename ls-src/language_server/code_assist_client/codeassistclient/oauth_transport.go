package codeassistclient

import (
	"errors"
	"io"
	"net/http"

	"golang.org/x/oauth2"

	"lsrestored/internal/shim/log"
)

// oauthTransport attaches an OAuth2 bearer token and performs a single retry after
// token invalidation/refresh on HTTP 401 when the request body is replayable.
// Layout verified in typedump (size=32).
type oauthTransport struct {
	base http.RoundTripper
	src  oauth2.TokenSource
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*oauthTransport).RoundTrip @0x142d54bc0 pclntab_size=2080 conf=high
func (t *oauthTransport) RoundTrip(req *http.Request) (*http.Response, error) {
	reqBodyClosed := false
	if req.Body != nil {
		defer func() {
			if !reqBodyClosed {
				_ = req.Body.Close()
			}
		}()
	}

	if t.src == nil {
		return nil, errors.New("oauth2: Transport's Source is nil")
	}

	tok, err := t.src.Token()
	if err != nil {
		return nil, err
	}

	base := t.base
	if base == nil {
		base = http.DefaultTransport
	}

	req1 := req.Clone(req.Context())
	tok.SetAuthHeader(req1)

	reqBodyClosed = true
	resp, err := base.RoundTrip(req1)
	if err != nil || resp.StatusCode != http.StatusUnauthorized {
		return resp, err
	}

	// Only retry on 401 if context is still active and body is replayable.
	if req.Context().Err() != nil {
		return resp, nil
	}
	replayable := req.Body == nil || req.Body == http.NoBody || req.GetBody != nil
	if !replayable {
		return resp, nil
	}

	if invalidator, ok := t.src.(TokenInvalidator); ok {
		invalidator.InvalidateToken(tok.AccessToken)
	}

	newTok, err := t.src.Token()
	if err != nil {
		log.Warningf("oauthTransport: token refresh after HTTP 401 failed: %v", err)
		return resp, nil
	}
	if newTok == nil || newTok.AccessToken == "" || newTok.AccessToken == tok.AccessToken {
		return resp, nil
	}

	req2 := req.Clone(req.Context())
	if req.Body != nil && req.Body != http.NoBody {
		newBody, err := req.GetBody()
		if err != nil {
			return resp, nil
		}
		req2.Body = newBody
	}
	newTok.SetAuthHeader(req2)

	// Drain up to 4 KiB and close the 401 response body so the underlying connection can be reused.
	if resp.Body != nil {
		_, _ = io.Copy(io.Discard, io.LimitReader(resp.Body, 4096))
		_ = resp.Body.Close()
	}

	return base.RoundTrip(req2)
}

package ghgraphql

import (
	"bytes"
	"context"
	"errors"
	"fmt"
	"io"
	"net/http"
	"strconv"
	"strings"
	"time"
)

const (
	maxGraphQLResponseBytes = 4 << 20 // 4 MiB (0x400000)
	defaultRateLimitBackoff = time.Minute
	minRateLimitBackoff     = time.Second
	maxRateLimitBackoff     = 15 * time.Minute
)

// PostOptions carries the per-request parameters passed by value to PostGraphQL.
// UNCERTAIN(struct type name not emitted in rtype; 80-byte layout and field offsets 0x00..0x48 verified from PostGraphQL and githubdriver.doHostGraphQLHTTP)
type PostOptions struct {
	Host      string
	Endpoint  string
	Token     string
	UserAgent string
	Transport http.RoundTripper
}

// orig: google3/third_party/jetski/language_server/githubdriver/ghgraphql/ghgraphql.PostGraphQL @0x1438a17a0 pclntab_size=2944 conf=high
// Folded compiler artifacts:
//   - PostGraphQL.func1 @0x1438a2f00 pclntab_size=32 (CheckRedirect closure returning http.ErrUseLastResponse)
//   - PostGraphQL.deferwrap1 @0x1438a2ec0 pclntab_size=64 (defer resp.Body.Close())
//
// UNCERTAIN(parameter order of opts vs body: (ctx, opts, body) and (ctx, body, opts) produce identical amd64 Go register ABI because the 80-byte opts struct exceeds remaining integer registers and is stack-passed while body fits in rcx/rdi/rsi; order matches sibling githubdriver.doHostGraphQLHTTP(ctx, cfg, token, body))
func PostGraphQL(ctx context.Context, opts PostOptions, body []byte) (int, http.Header, []byte, error) {
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, opts.Endpoint, bytes.NewReader(body))
	if err != nil {
		return 0, nil, nil, &PullRequestError{
			Code:    ErrorCodeFailed,
			Message: fmt.Sprintf("Failed to prepare GraphQL request for %s.", opts.Host),
		}
	}

	req.Header.Set("Authorization", "Bearer "+opts.Token)
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Accept", "application/json")
	if opts.UserAgent != "" {
		req.Header.Set("User-Agent", opts.UserAgent)
	}

	transport := opts.Transport
	if transport == nil {
		transport = http.DefaultTransport
	}

	client := &http.Client{
		Transport: transport,
		CheckRedirect: func(*http.Request, []*http.Request) error {
			return http.ErrUseLastResponse
		},
	}

	resp, err := client.Do(req)
	if err != nil {
		var prErr *PullRequestError
		if errors.As(err, &prErr) && prErr != nil {
			return 0, nil, nil, prErr
		}
		return 0, nil, nil, err
	}
	defer resp.Body.Close()

	respBody, err := io.ReadAll(io.LimitReader(resp.Body, maxGraphQLResponseBytes+1))
	if err != nil {
		return 0, nil, nil, err
	}
	if len(respBody) > maxGraphQLResponseBytes {
		return 0, nil, nil, &PullRequestError{
			Code:    ErrorCodeFailed,
			Message: fmt.Sprintf("GraphQL response from %s exceeded maximum size.", opts.Host),
		}
	}

	return resp.StatusCode, resp.Header, respBody, nil
}

// orig: google3/third_party/jetski/language_server/githubdriver/ghgraphql/ghgraphql.IsHTTPForbiddenRateLimited @0x1438a2320 pclntab_size=352 conf=high
func IsHTTPForbiddenRateLimited(headers http.Header, body []byte) bool {
	if headers != nil {
		if strings.TrimSpace(headers.Get("Retry-After")) != "" {
			return true
		}
		if strings.TrimSpace(headers.Get("X-RateLimit-Remaining")) == "0" {
			return true
		}
	}
	lower := strings.ToLower(string(body))
	return strings.Contains(lower, "rate limit") ||
		strings.Contains(lower, "secondary rate limit") ||
		strings.Contains(lower, "abuse detection")
}

// orig: google3/third_party/jetski/language_server/githubdriver/ghgraphql/ghgraphql.ParseRateLimitWait @0x1438a2480 pclntab_size=640 conf=high
func ParseRateLimitWait(headers http.Header, now time.Time) time.Duration {
	if headers == nil {
		return defaultRateLimitBackoff
	}

	if retryAfter := strings.TrimSpace(headers.Get("Retry-After")); retryAfter != "" {
		if secs, err := strconv.ParseInt(retryAfter, 10, 64); err == nil && secs > 0 {
			return ClampBackoff(time.Duration(secs) * time.Second)
		}
		if retryAt, err := http.ParseTime(retryAfter); err == nil {
			if wait := retryAt.Sub(now); wait > 0 {
				return ClampBackoff(wait)
			}
		}
	}

	if strings.TrimSpace(headers.Get("X-RateLimit-Remaining")) == "0" {
		if resetRaw := strings.TrimSpace(headers.Get("X-RateLimit-Reset")); resetRaw != "" {
			if resetUnix, err := strconv.ParseInt(resetRaw, 10, 64); err == nil && resetUnix > 0 {
				if wait := time.Unix(resetUnix, 0).Sub(now); wait > 0 {
					return ClampBackoff(wait)
				}
			}
		}
	}

	return defaultRateLimitBackoff
}

// ClampBackoff clamps a rate-limit backoff duration to [1s, 15m].
// Inlined into ParseRateLimitWait and githubdriver.(*driver).recordBackoff; exact exported name
// recovered from pclntab (google3/third_party/jetski/language_server/githubdriver/ghgraphql/ghgraphql.ClampBackoff).
func ClampBackoff(d time.Duration) time.Duration {
	if d < minRateLimitBackoff {
		return minRateLimitBackoff
	}
	if d > maxRateLimitBackoff {
		return maxRateLimitBackoff
	}
	return d
}

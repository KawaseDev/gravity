package ghgraphql

import (
	"bytes"
	"context"
	"errors"
	"io"
	"net/http"
	"net/http/httptest"
	"testing"
	"time"
)

type roundTripFunc func(*http.Request) (*http.Response, error)

func (f roundTripFunc) RoundTrip(r *http.Request) (*http.Response, error) {
	return f(r)
}

type errReadCloser struct {
	err error
}

func (e errReadCloser) Read([]byte) (int, error) { return 0, e.err }
func (e errReadCloser) Close() error             { return nil }

func TestPostGraphQL_SuccessAndHeaders(t *testing.T) {
	var gotMethod, gotAuth, gotCT, gotAccept, gotUA string
	var gotBody []byte

	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		gotMethod = r.Method
		gotAuth = r.Header.Get("Authorization")
		gotCT = r.Header.Get("Content-Type")
		gotAccept = r.Header.Get("Accept")
		gotUA = r.Header.Get("User-Agent")
		gotBody, _ = io.ReadAll(r.Body)
		w.Header().Set("X-Test-Header", "ok")
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte(`{"data":{}}`))
	}))
	defer srv.Close()

	status, hdrs, body, err := PostGraphQL(context.Background(), PostOptions{
		Host:      "github.com",
		Endpoint:  srv.URL,
		Token:     "test-placeholder-token",
		UserAgent: "jetski-language-server",
		Transport: srv.Client().Transport,
	}, []byte(`{"query":"{ viewer { login } }"}`))
	if err != nil {
		t.Fatalf("PostGraphQL error: %v", err)
	}
	if status != http.StatusOK {
		t.Fatalf("status = %d, want 200", status)
	}
	if hdrs.Get("X-Test-Header") != "ok" {
		t.Errorf("X-Test-Header = %q, want ok", hdrs.Get("X-Test-Header"))
	}
	if string(body) != `{"data":{}}` {
		t.Errorf("body = %q, want %q", body, `{"data":{}}`)
	}
	if gotMethod != http.MethodPost || gotAuth != "Bearer test-placeholder-token" ||
		gotCT != "application/json" || gotAccept != "application/json" || gotUA != "jetski-language-server" {
		t.Errorf("headers mismatch: method=%q auth=%q ct=%q accept=%q ua=%q", gotMethod, gotAuth, gotCT, gotAccept, gotUA)
	}
	if string(gotBody) != `{"query":"{ viewer { login } }"}` {
		t.Errorf("request body = %q", gotBody)
	}
}

func TestPostGraphQL_OmitsUserAgentWhenEmpty(t *testing.T) {
	var seenUAHeader bool
	rt := roundTripFunc(func(r *http.Request) (*http.Response, error) {
		_, seenUAHeader = r.Header["User-Agent"]
		return &http.Response{
			StatusCode: http.StatusOK,
			Header:     make(http.Header),
			Body:       io.NopCloser(bytes.NewReader([]byte("{}"))),
		}, nil
	})

	_, _, _, err := PostGraphQL(context.Background(), PostOptions{
		Host:      "github.com",
		Endpoint:  "https://api.github.com/graphql",
		Token:     "test-token",
		UserAgent: "",
		Transport: rt,
	}, []byte(`{}`))
	if err != nil {
		t.Fatalf("PostGraphQL error: %v", err)
	}
	if seenUAHeader {
		t.Fatalf("User-Agent header should not be set when opts.UserAgent is empty")
	}
}

func TestPostGraphQL_DoesNotFollowRedirects(t *testing.T) {
	redirectHit := false
	target := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		redirectHit = true
		w.WriteHeader(http.StatusOK)
	}))
	defer target.Close()

	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Location", target.URL)
		w.WriteHeader(http.StatusFound)
		_, _ = w.Write([]byte("redirected"))
	}))
	defer srv.Close()

	status, _, body, err := PostGraphQL(context.Background(), PostOptions{
		Host:     "github.com",
		Endpoint: srv.URL,
		Token:    "test-token",
	}, []byte(`{}`))
	if err != nil {
		t.Fatalf("PostGraphQL error: %v", err)
	}
	if redirectHit {
		t.Fatalf("redirect target should not have been contacted")
	}
	if status != http.StatusFound || string(body) != "redirected" {
		t.Fatalf("got (%d, %q), want (302, redirected)", status, body)
	}
}

func TestPostGraphQL_ErrorsAndSizeLimit(t *testing.T) {
	t.Run("invalid endpoint", func(t *testing.T) {
		_, _, _, err := PostGraphQL(context.Background(), PostOptions{
			Host:     "github.com",
			Endpoint: "://bad",
		}, []byte(`{}`))
		var prErr *PullRequestError
		if !errors.As(err, &prErr) || prErr.Code != ErrorCodeFailed ||
			prErr.Message != "Failed to prepare GraphQL request for github.com." {
			t.Fatalf("unexpected err: %v", err)
		}
	})

	t.Run("unwraps PullRequestError from transport", func(t *testing.T) {
		sentinel := &PullRequestError{Code: ErrorCodeHostNotAllowed, Message: "Host is not allowed."}
		rt := roundTripFunc(func(r *http.Request) (*http.Response, error) {
			return nil, sentinel
		})
		_, _, _, err := PostGraphQL(context.Background(), PostOptions{
			Host:      "github.com",
			Endpoint:  "https://api.github.com/graphql",
			Transport: rt,
		}, []byte(`{}`))
		if err != sentinel {
			t.Fatalf("err = %#v, want exact sentinel %#v", err, sentinel)
		}
	})

	t.Run("propagates non-PullRequestError transport error", func(t *testing.T) {
		sentinel := errors.New("dial tcp refused")
		rt := roundTripFunc(func(r *http.Request) (*http.Response, error) {
			return nil, sentinel
		})
		_, _, _, err := PostGraphQL(context.Background(), PostOptions{
			Host:      "github.com",
			Endpoint:  "https://api.github.com/graphql",
			Transport: rt,
		}, []byte(`{}`))
		if !errors.Is(err, sentinel) {
			t.Fatalf("err = %v, want wrapping %v", err, sentinel)
		}
	})

	t.Run("body read error", func(t *testing.T) {
		readErr := errors.New("unexpected EOF")
		rt := roundTripFunc(func(r *http.Request) (*http.Response, error) {
			return &http.Response{
				StatusCode: http.StatusOK,
				Header:     make(http.Header),
				Body:       errReadCloser{err: readErr},
			}, nil
		})
		_, _, _, err := PostGraphQL(context.Background(), PostOptions{
			Host:      "github.com",
			Endpoint:  "https://api.github.com/graphql",
			Transport: rt,
		}, []byte(`{}`))
		if !errors.Is(err, readErr) {
			t.Fatalf("err = %v, want %v", err, readErr)
		}
	})

	t.Run("exact 4 MiB succeeds", func(t *testing.T) {
		payload := bytes.Repeat([]byte("a"), maxGraphQLResponseBytes)
		rt := roundTripFunc(func(r *http.Request) (*http.Response, error) {
			return &http.Response{
				StatusCode: http.StatusOK,
				Header:     make(http.Header),
				Body:       io.NopCloser(bytes.NewReader(payload)),
			}, nil
		})
		_, _, body, err := PostGraphQL(context.Background(), PostOptions{
			Host:      "github.com",
			Endpoint:  "https://api.github.com/graphql",
			Transport: rt,
		}, []byte(`{}`))
		if err != nil || len(body) != maxGraphQLResponseBytes {
			t.Fatalf("got (len=%d, err=%v), want (len=%d, nil)", len(body), err, maxGraphQLResponseBytes)
		}
	})

	t.Run("over 4 MiB fails", func(t *testing.T) {
		payload := bytes.Repeat([]byte("a"), maxGraphQLResponseBytes+1)
		rt := roundTripFunc(func(r *http.Request) (*http.Response, error) {
			return &http.Response{
				StatusCode: http.StatusOK,
				Header:     make(http.Header),
				Body:       io.NopCloser(bytes.NewReader(payload)),
			}, nil
		})
		_, _, _, err := PostGraphQL(context.Background(), PostOptions{
			Host:      "github.com",
			Endpoint:  "https://api.github.com/graphql",
			Transport: rt,
		}, []byte(`{}`))
		var prErr *PullRequestError
		if !errors.As(err, &prErr) || prErr.Code != ErrorCodeFailed ||
			prErr.Message != "GraphQL response from github.com exceeded maximum size." {
			t.Fatalf("unexpected err: %v", err)
		}
	})
}

func TestIsHTTPForbiddenRateLimited(t *testing.T) {
	cases := []struct {
		name    string
		headers http.Header
		body    string
		want    bool
	}{
		{
			name:    "Retry-After header",
			headers: http.Header{"Retry-After": []string{" 30 "}},
			want:    true,
		},
		{
			name:    "X-RateLimit-Remaining zero",
			headers: http.Header{"X-Ratelimit-Remaining": []string{" 0 "}},
			want:    true,
		},
		{
			name:    "X-RateLimit-Remaining non-zero clean body",
			headers: http.Header{"X-Ratelimit-Remaining": []string{"5"}},
			body:    "Forbidden",
			want:    false,
		},
		{
			name: "body rate limit",
			body: "API Rate Limit exceeded for user",
			want: true,
		},
		{
			name: "body secondary rate limit",
			body: "You have exceeded a secondary rate limit",
			want: true,
		},
		{
			name: "body abuse detection",
			body: "You have triggered an Abuse Detection mechanism",
			want: true,
		},
		{
			name: "nil headers non-rate-limit body",
			body: "Resource not accessible by integration",
			want: false,
		},
	}

	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			if got := IsHTTPForbiddenRateLimited(tc.headers, []byte(tc.body)); got != tc.want {
				t.Errorf("IsHTTPForbiddenRateLimited() = %v, want %v", got, tc.want)
			}
		})
	}
}

func TestParseRateLimitWaitAndClampBackoff(t *testing.T) {
	now := time.Date(2026, 11, 28, 12, 0, 0, 0, time.UTC)

	t.Run("nil headers defaults to 1m", func(t *testing.T) {
		if got := ParseRateLimitWait(nil, now); got != time.Minute {
			t.Fatalf("got %v, want 1m", got)
		}
	})

	t.Run("Retry-After integer seconds", func(t *testing.T) {
		h := http.Header{"Retry-After": []string{" 45 "}}
		if got := ParseRateLimitWait(h, now); got != 45*time.Second {
			t.Fatalf("got %v, want 45s", got)
		}
	})

	t.Run("Retry-After integer clamped to 15m", func(t *testing.T) {
		h := http.Header{"Retry-After": []string{"3600"}}
		if got := ParseRateLimitWait(h, now); got != 15*time.Minute {
			t.Fatalf("got %v, want 15m", got)
		}
	})

	t.Run("Retry-After HTTP-date RFC1123", func(t *testing.T) {
		retryAt := now.Add(2 * time.Minute)
		h := http.Header{"Retry-After": []string{retryAt.Format(http.TimeFormat)}}
		if got := ParseRateLimitWait(h, now); got != 2*time.Minute {
			t.Fatalf("got %v, want 2m", got)
		}
	})

	t.Run("Retry-After HTTP-date sub-second clamped to 1s", func(t *testing.T) {
		nowFrac := now.Add(500 * time.Millisecond)
		retryAt := now.Add(time.Second)
		h := http.Header{"Retry-After": []string{retryAt.Format(http.TimeFormat)}}
		if got := ParseRateLimitWait(h, nowFrac); got != time.Second {
			t.Fatalf("got %v, want 1s", got)
		}
	})

	t.Run("Retry-After in past falls through to X-RateLimit-Reset", func(t *testing.T) {
		h := http.Header{
			"Retry-After":           []string{now.Add(-10 * time.Second).Format(http.TimeFormat)},
			"X-Ratelimit-Remaining": []string{"0"},
			"X-Ratelimit-Reset":     []string{"1795867290"}, // now + 90s
		}
		want := time.Unix(1795867290, 0).Sub(now)
		if got := ParseRateLimitWait(h, now); got != want {
			t.Fatalf("got %v, want %v", got, want)
		}
	})

	t.Run("X-RateLimit-Reset clamped to 15m", func(t *testing.T) {
		h := http.Header{
			"X-Ratelimit-Remaining": []string{"0"},
			"X-Ratelimit-Reset":     []string{"1795870800"}, // now + 1h
		}
		if got := ParseRateLimitWait(h, now); got != 15*time.Minute {
			t.Fatalf("got %v, want 15m", got)
		}
	})

	t.Run("X-RateLimit-Remaining non-zero ignores reset", func(t *testing.T) {
		h := http.Header{
			"X-Ratelimit-Remaining": []string{"1"},
			"X-Ratelimit-Reset":     []string{"1795867290"},
		}
		if got := ParseRateLimitWait(h, now); got != time.Minute {
			t.Fatalf("got %v, want 1m", got)
		}
	})

	t.Run("ClampBackoff bounds", func(t *testing.T) {
		if got := ClampBackoff(-time.Second); got != time.Second {
			t.Errorf("ClampBackoff(-1s) = %v, want 1s", got)
		}
		if got := ClampBackoff(500 * time.Millisecond); got != time.Second {
			t.Errorf("ClampBackoff(500ms) = %v, want 1s", got)
		}
		if got := ClampBackoff(3 * time.Minute); got != 3*time.Minute {
			t.Errorf("ClampBackoff(3m) = %v, want 3m", got)
		}
		if got := ClampBackoff(time.Hour); got != 15*time.Minute {
			t.Errorf("ClampBackoff(1h) = %v, want 15m", got)
		}
	})
}

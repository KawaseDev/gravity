package client

import (
	"encoding/json"
	"errors"
	"net/http"
	"testing"
	"time"
)

func TestAPIErrorFormattingAndUnwrap(t *testing.T) {
	tests := []struct {
		name string
		err  *APIError
		want string
	}{
		{
			name: "full fields",
			err: &APIError{
				Op:         "ProxyCommand",
				HTTPStatus: 503,
				Code:       "UNAVAILABLE",
				Reason:     "TUNNEL_UNAVAILABLE",
				Message:    "tunnel disconnected",
				RetryDelay: 5 * time.Second,
				Kind:       ErrTunnelUnavailable,
			},
			want: "ProxyCommand: UNAVAILABLE (TUNNEL_UNAVAILABLE): tunnel disconnected (retry after 5s)",
		},
		{
			name: "http status fallback without code",
			err: &APIError{
				Op:         "ListInstances",
				HTTPStatus: 418,
				Message:    "teapot",
			},
			want: "ListInstances: HTTP 418: teapot",
		},
		{
			name: "api error fallback without code or status",
			err: &APIError{
				Message: "something failed",
			},
			want: "api error: something failed",
		},
		{
			name: "op and code only",
			err: &APIError{
				Op:   "SendSignalingMessage",
				Code: "NOT_FOUND",
			},
			want: "SendSignalingMessage: NOT_FOUND",
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			if got := tc.err.Error(); got != tc.want {
				t.Fatalf("Error() = %q, want %q", got, tc.want)
			}
		})
	}

	e := &APIError{Kind: ErrRateLimited}
	if !errors.Is(e, ErrRateLimited) {
		t.Fatalf("expected errors.Is(e, ErrRateLimited) to be true")
	}
	if errors.Is(e, ErrNotFound) {
		t.Fatalf("expected errors.Is(e, ErrNotFound) to be false")
	}
}

func TestClassifyErrorBody_GoogleEnvelopeAndDetails(t *testing.T) {
	now := time.Date(2026, 3, 15, 12, 0, 0, 0, time.UTC)

	t.Run("tunnel unavailable default domain", func(t *testing.T) {
		body := `{
			"error": {
				"code": 503,
				"message": "no active tunnel",
				"status": "UNAVAILABLE",
				"details": [
					{
						"@type": "type.googleapis.com/google.rpc.ErrorInfo",
						"reason": "TUNNEL_UNAVAILABLE",
						"domain": "cloudcode-pa.googleapis.com",
						"metadata": {"instance": "inst-1"}
					},
					{
						"@type": "type.googleapis.com/google.rpc.RetryInfo",
						"retryDelay": "7.5s"
					}
				]
			}
		}`
		err := classifyErrorBody("ProxyCommand", http.StatusServiceUnavailable, nil, []byte(body), now)
		if !errors.Is(err, ErrTunnelUnavailable) {
			t.Fatalf("expected ErrTunnelUnavailable, got %v", err)
		}
		var apiErr *APIError
		if !errors.As(err, &apiErr) {
			t.Fatalf("expected *APIError")
		}
		if apiErr.Code != "UNAVAILABLE" || apiErr.Reason != "TUNNEL_UNAVAILABLE" || apiErr.Domain != "cloudcode-pa.googleapis.com" {
			t.Fatalf("unexpected error fields: %+v", apiErr)
		}
		if apiErr.Metadata["instance"] != "inst-1" {
			t.Fatalf("unexpected metadata: %+v", apiErr.Metadata)
		}
		if apiErr.RetryDelay != 7500*time.Millisecond {
			t.Fatalf("RetryDelay = %v, want 7.5s", apiErr.RetryDelay)
		}
	})

	t.Run("tunnel unavailable empty domain matches", func(t *testing.T) {
		body := `{"error":{"status":"UNAVAILABLE","message":"offline","details":[{"@type":"google.rpc.ErrorInfo","reason":"TUNNEL_UNAVAILABLE"}]}}`
		err := classifyErrorBody("ProxyCommand", http.StatusServiceUnavailable, nil, []byte(body), now)
		if !errors.Is(err, ErrTunnelUnavailable) {
			t.Fatalf("expected ErrTunnelUnavailable, got %v", err)
		}
	})

	t.Run("tunnel unavailable foreign domain does not match sentinel", func(t *testing.T) {
		body := `{"error":{"status":"UNAVAILABLE","message":"offline","details":[{"@type":"type.googleapis.com/google.rpc.ErrorInfo","reason":"TUNNEL_UNAVAILABLE","domain":"other.example.com"}]}}`
		err := classifyErrorBody("ProxyCommand", http.StatusServiceUnavailable, nil, []byte(body), now)
		if errors.Is(err, ErrTunnelUnavailable) {
			t.Fatalf("did not expect ErrTunnelUnavailable for foreign domain")
		}
	})

	t.Run("array wrapped error envelope", func(t *testing.T) {
		body := `[{"error":{"code":429,"message":"quota exceeded","status":"RESOURCE_EXHAUSTED","details":[{"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":{"seconds":12,"nanos":500000000}}]}}]`
		err := classifyErrorBody("ListInstances", http.StatusTooManyRequests, nil, []byte(body), now)
		if !errors.Is(err, ErrRateLimited) {
			t.Fatalf("expected ErrRateLimited, got %v", err)
		}
		var apiErr *APIError
		if !errors.As(err, &apiErr) {
			t.Fatalf("expected *APIError")
		}
		if apiErr.RetryDelay != 12500*time.Millisecond {
			t.Fatalf("RetryDelay = %v, want 12.5s", apiErr.RetryDelay)
		}
	})

	t.Run("credential revoked only on InitiateMeshSession", func(t *testing.T) {
		body := `{"error":{"status":"FAILED_PRECONDITION","message":"revoked"}}`
		err1 := classifyErrorBody("InitiateMeshSession", http.StatusBadRequest, nil, []byte(body), now)
		if !errors.Is(err1, ErrCredentialRevoked) {
			t.Fatalf("expected ErrCredentialRevoked for InitiateMeshSession, got %v", err1)
		}
		err2 := classifyErrorBody("ProxyCommand", http.StatusBadRequest, nil, []byte(body), now)
		if errors.Is(err2, ErrCredentialRevoked) {
			t.Fatalf("did not expect ErrCredentialRevoked for ProxyCommand")
		}
	})

	t.Run("not found and policy disabled sentinels", func(t *testing.T) {
		errNF := classifyErrorBody("ProxyCommand", http.StatusNotFound, nil, []byte(`{"error":{"code":5,"message":"missing"}}`), now)
		if !errors.Is(errNF, ErrNotFound) {
			t.Fatalf("expected ErrNotFound, got %v", errNF)
		}
		errPD := classifyErrorBody("ListInstances", http.StatusForbidden, nil, []byte(`{"error":{"code":"permission_denied","message":"disabled"}}`), now)
		if !errors.Is(errPD, ErrPolicyDisabled) {
			t.Fatalf("expected ErrPolicyDisabled, got %v", errPD)
		}
	})

	t.Run("cancelled normalized to CANCELED", func(t *testing.T) {
		err := classifyErrorBody("ProxyCommand", 499, nil, []byte(`{"error":{"status":"  cancelled ","message":"client canceled"}}`), now)
		var apiErr *APIError
		if !errors.As(err, &apiErr) || apiErr.Code != "CANCELED" {
			t.Fatalf("Code = %q, want CANCELED", apiErr.Code)
		}
	})
}

func TestClassifyErrorBody_HeadersAndFallbacks(t *testing.T) {
	now := time.Date(2026, 3, 15, 12, 0, 0, 0, time.UTC)

	t.Run("grpc headers and retry-after seconds", func(t *testing.T) {
		h := http.Header{}
		h.Set("Grpc-Status", "8")
		h.Set("Grpc-Message", "rate+limit+hit%21")
		h.Set("Retry-After", "45")

		err := classifyErrorBody("ListInstances", http.StatusOK, h, nil, now)
		if !errors.Is(err, ErrRateLimited) {
			t.Fatalf("expected ErrRateLimited, got %v", err)
		}
		var apiErr *APIError
		_ = errors.As(err, &apiErr)
		if apiErr.Code != "RESOURCE_EXHAUSTED" {
			t.Fatalf("Code = %q, want RESOURCE_EXHAUSTED", apiErr.Code)
		}
		if apiErr.Message != "rate limit hit!" {
			t.Fatalf("Message = %q, want %q", apiErr.Message, "rate limit hit!")
		}
		if apiErr.RetryDelay != 45*time.Second {
			t.Fatalf("RetryDelay = %v, want 45s", apiErr.RetryDelay)
		}
	})

	t.Run("grpc message invalid escape keeps raw", func(t *testing.T) {
		h := http.Header{}
		h.Set("Grpc-Message", "bad%ZZescape")
		err := classifyErrorBody("ListInstances", http.StatusInternalServerError, h, nil, now)
		var apiErr *APIError
		_ = errors.As(err, &apiErr)
		if apiErr.Message != "bad%ZZescape" {
			t.Fatalf("Message = %q, want raw", apiErr.Message)
		}
		if apiErr.Code != "INTERNAL" {
			t.Fatalf("Code = %q, want INTERNAL", apiErr.Code)
		}
	})

	t.Run("retry-after HTTP date", func(t *testing.T) {
		h := http.Header{}
		h.Set("Retry-After", now.Add(90*time.Second).UTC().Format(http.TimeFormat))
		err := classifyErrorBody("ListInstances", http.StatusTooManyRequests, h, []byte("slow down"), now)
		var apiErr *APIError
		_ = errors.As(err, &apiErr)
		if apiErr.RetryDelay != 90*time.Second {
			t.Fatalf("RetryDelay = %v, want 90s", apiErr.RetryDelay)
		}
		if apiErr.Message != "slow down" {
			t.Fatalf("Message = %q, want 'slow down'", apiErr.Message)
		}
	})

	t.Run("retry-after past date or non-positive seconds ignored", func(t *testing.T) {
		if d := parseRetryAfterHeader("0", now); d != 0 {
			t.Fatalf("expected 0 for '0', got %v", d)
		}
		if d := parseRetryAfterHeader("-5", now); d != 0 {
			t.Fatalf("expected 0 for '-5', got %v", d)
		}
		past := now.Add(-10 * time.Second).UTC().Format(http.TimeFormat)
		if d := parseRetryAfterHeader(past, now); d != 0 {
			t.Fatalf("expected 0 for past date, got %v", d)
		}
		if d := parseRetryAfterHeader("not-a-date", now); d != 0 {
			t.Fatalf("expected 0 for invalid date, got %v", d)
		}
	})
}

func TestCodeConversionsAndProtoDuration(t *testing.T) {
	grpcCases := map[int]string{
		1:  "CANCELED",
		2:  "UNKNOWN",
		3:  "INVALID_ARGUMENT",
		4:  "DEADLINE_EXCEEDED",
		5:  "NOT_FOUND",
		6:  "ALREADY_EXISTS",
		7:  "PERMISSION_DENIED",
		8:  "RESOURCE_EXHAUSTED",
		9:  "FAILED_PRECONDITION",
		10: "ABORTED",
		11: "OUT_OF_RANGE",
		12: "UNIMPLEMENTED",
		13: "INTERNAL",
		14: "UNAVAILABLE",
		15: "DATA_LOSS",
		16: "UNAUTHENTICATED",
		0:  "",
		17: "",
	}
	for n, want := range grpcCases {
		if got := canonicalCodeFromHTTPOrGRPCInt(n); got != want {
			t.Errorf("canonicalCodeFromHTTPOrGRPCInt(%d) = %q, want %q", n, got, want)
		}
	}

	httpCases := map[int]string{
		400: "INVALID_ARGUMENT",
		401: "UNAUTHENTICATED",
		403: "PERMISSION_DENIED",
		404: "NOT_FOUND",
		409: "ABORTED",
		429: "RESOURCE_EXHAUSTED",
		500: "INTERNAL",
		501: "UNIMPLEMENTED",
		502: "INTERNAL",
		503: "UNAVAILABLE",
		504: "DEADLINE_EXCEEDED",
		599: "INTERNAL",
		418: "",
	}
	for status, want := range httpCases {
		if got := canonicalCodeFromHTTPOrGRPCInt(status); got != want {
			t.Errorf("canonicalCodeFromHTTPOrGRPCInt(%d) = %q, want %q", status, got, want)
		}
	}

	if got := canonicalCodeFromGRPCInt(" 14 "); got != "UNAVAILABLE" {
		t.Fatalf("canonicalCodeFromGRPCInt(' 14 ') = %q, want UNAVAILABLE", got)
	}
	if got := canonicalCodeFromGRPCInt("abc"); got != "" {
		t.Fatalf("canonicalCodeFromGRPCInt('abc') = %q, want empty", got)
	}

	if d, ok := parseProtoDuration(json.RawMessage(`"3s"`)); !ok || d != 3*time.Second {
		t.Fatalf("parseProtoDuration('3s') = (%v, %v)", d, ok)
	}
	if d, ok := parseProtoDuration(json.RawMessage(`"-1s"`)); ok || d != 0 {
		t.Fatalf("expected negative duration rejected, got (%v, %v)", d, ok)
	}
	if d, ok := parseProtoDuration(json.RawMessage(`{"seconds":2,"nanos":250000000}`)); !ok || d != 2250*time.Millisecond {
		t.Fatalf("parseProtoDuration object = (%v, %v)", d, ok)
	}
	if d, ok := parseProtoDuration(json.RawMessage(`{"seconds":-1,"nanos":0}`)); ok || d != 0 {
		t.Fatalf("expected negative object duration rejected, got (%v, %v)", d, ok)
	}
}

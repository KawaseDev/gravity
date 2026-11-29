package utils

import (
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"strings"

	"golang.org/x/oauth2"

	"lsrestored/language_server/constants"
)

// HTTPError represents a non-2xx HTTP response from an upstream backend service.
// Field layout verified in types_google3.json (size=72).
type HTTPError struct {
	StatusCode  int
	Body        string
	Response    *http.Response
	SherlogLink string
	TraceID     string
	IsMidStream bool
}

func (e *HTTPError) Error() string {
	if e == nil {
		return "<nil>"
	}
	if e.Body != "" {
		return fmt.Sprintf("HTTP %d: %s", e.StatusCode, e.Body)
	}
	return fmt.Sprintf("HTTP %d", e.StatusCode)
}

// extractErrorInfoReasonFromHTTPError parses google.rpc.ErrorInfo reason from an HTTP error body.
// orig: google3/third_party/jetski/cortex/utils/utils.extractErrorInfoReasonFromHTTPError @0x1419cdbe0 conf=high
func extractErrorInfoReasonFromHTTPError(body string) string {
	trimmed := strings.TrimSpace(body)
	if trimmed == "" {
		return ""
	}
	type detail struct {
		Type   string `json:"@type"`
		Reason string `json:"reason"`
	}
	type envelope struct {
		Error struct {
			Details []detail `json:"details"`
		} `json:"error"`
	}
	var envs []envelope
	if strings.HasPrefix(trimmed, "[") {
		if json.Unmarshal([]byte(trimmed), &envs) != nil {
			return ""
		}
	} else {
		var single envelope
		if json.Unmarshal([]byte(trimmed), &single) != nil {
			return ""
		}
		envs = []envelope{single}
	}
	for _, env := range envs {
		for _, d := range env.Error.Details {
			if d.Type == "type.googleapis.com/google.rpc.ErrorInfo" && d.Reason != "" {
				return d.Reason
			}
		}
	}
	return ""
}

// isNetworkErrorForHTTPStatus reports whether statusCode indicates a transient upstream/network error.
// orig: google3/third_party/jetski/cortex/utils/utils.isNetworkErrorForHTTPStatus @0x1419cd2a0 conf=high
func isNetworkErrorForHTTPStatus(statusCode int) bool {
	switch statusCode {
	case http.StatusRequestTimeout,
		http.StatusBadGateway,
		http.StatusServiceUnavailable,
		http.StatusGatewayTimeout:
		return true
	default:
		return false
	}
}

// CustomUserErrorMessageFromHTTPError maps well-known Google RPC ErrorInfo reasons and transient
// HTTP statuses into user-facing error messages.
// orig: google3/third_party/jetski/cortex/utils/utils.CustomUserErrorMessageFromHTTPError @0x1419cc540 pclntab_size=480 conf=high
func CustomUserErrorMessageFromHTTPError(httpErr *HTTPError) string {
	if httpErr == nil {
		return ""
	}
	switch extractErrorInfoReasonFromHTTPError(httpErr.Body) {
	case "QUOTA_EXHAUSTED":
		return "You have exhausted your quota on this model."
	case "VALIDATION_REQUIRED":
		return "Verification Required"
	case "INSUFFICIENT_G1_CREDITS_BALANCE":
		return "Your AI credits balance is too low to continue."
	case "PREPAID_BALANCE_EXHAUSTED":
		return "Your organization's prepaid balance is insufficient. Contact your administrator to add funds."
	case "RATE_LIMIT_EXCEEDED", "MODEL_CAPACITY_EXHAUSTED":
		return "Our servers are experiencing high traffic right now, please try again in a minute."
	}
	if isNetworkErrorForHTTPStatus(httpErr.StatusCode) {
		return "There was a network issue connecting to the server, please try again."
	}
	return ""
}

// UserFacingError wraps an underlying error with a sanitized user-visible message.
type UserFacingError struct {
	Err              error
	Message          string
	ShortMessage     string
	IsUserFacingOnly bool
}

func (e *UserFacingError) Error() string {
	if e == nil {
		return "<nil>"
	}
	if e.Message != "" {
		return e.Message
	}
	if e.Err != nil {
		return e.Err.Error()
	}
	return ""
}

func (e *UserFacingError) Unwrap() error {
	if e == nil {
		return nil
	}
	return e.Err
}

// IsTerminalCredentialRejection reports whether err is an OAuth2 RetrieveError indicating a
// terminal credential rejection (invalid_grant or non-retryable 4xx response).
// orig: google3/third_party/jetski/cortex/utils/utils.IsTerminalCredentialRejection @0x1419cd120 pclntab_size=256 conf=high
func IsTerminalCredentialRejection(err error) bool {
	if err == nil {
		return false
	}
	var retrieveErr *oauth2.RetrieveError
	if !errors.As(err, &retrieveErr) {
		return false
	}
	if retrieveErr.ErrorCode == "invalid_grant" {
		return true
	}
	if retrieveErr.Response == nil {
		return false
	}
	code := retrieveErr.Response.StatusCode
	return code >= http.StatusBadRequest && code < http.StatusInternalServerError &&
		code != http.StatusTooManyRequests && code != http.StatusRequestTimeout
}

// IsUnauthenticatedError reports whether err represents a missing or terminals-rejected OAuth session.
// orig: google3/third_party/jetski/cortex/utils/utils.IsUnauthenticatedError @0x1419cd220 pclntab_size=128 conf=high
func IsUnauthenticatedError(err error) bool {
	if errors.Is(err, constants.ErrNotLoggedIn) {
		return true
	}
	return IsTerminalCredentialRejection(err)
}

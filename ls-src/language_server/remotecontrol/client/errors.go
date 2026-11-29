package client

import (
	"bytes"
	"encoding/json"
	"errors"
	"fmt"
	"maps"
	"net/http"
	"net/url"
	"strconv"
	"strings"
	"time"
)

// Sentinel error kinds classified by classifyErrorBody and exposed via (*APIError).Unwrap.
var (
	// orig: global @0x14c756800
	ErrCredentialRevoked = errors.New("credential revoked")
	// orig: global @0x14c756810
	ErrPolicyDisabled = errors.New("policy disabled")
	// orig: global @0x14c756820
	ErrRateLimited = errors.New("rate limited")
	// orig: global @0x14c756830
	ErrNotFound = errors.New("not found")
	// orig: global @0x14c756840
	ErrTunnelUnavailable = errors.New("tunnel unavailable")
)

const cloudCodeErrorDomain = "cloudcode-pa.googleapis.com"

// APIError represents a classified HTTP/Google API error returned by APIClient.
type APIError struct {
	Op         string
	HTTPStatus int
	Code       string
	Message    string
	Reason     string
	Domain     string
	Metadata   map[string]string
	RetryDelay time.Duration
	Kind       error
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*APIError).Error @0x1430fb4a0 pclntab_size=1760 conf=high
func (e *APIError) Error() string {
	var b strings.Builder
	if e.Op != "" {
		b.WriteString(e.Op)
		b.WriteString(": ")
	}
	switch {
	case e.Code != "":
		b.WriteString(e.Code)
	case e.HTTPStatus > 0:
		fmt.Fprintf(&b, "HTTP %d", e.HTTPStatus)
	default:
		b.WriteString("api error")
	}
	if e.Reason != "" {
		fmt.Fprintf(&b, " (%s)", e.Reason)
	}
	if e.Message != "" {
		b.WriteString(": ")
		b.WriteString(e.Message)
	}
	if e.RetryDelay > 0 {
		fmt.Fprintf(&b, " (retry after %v)", e.RetryDelay)
	}
	return b.String()
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*APIError).Unwrap @0x1430fbb80 pclntab_size=32 conf=high
func (e *APIError) Unwrap() error {
	return e.Kind
}

type googleErrorEnvelope struct {
	Error *googleErrorBody `json:"error"`
}

type googleErrorBody struct {
	Code    json.RawMessage   `json:"code"`
	Message string            `json:"message"`
	Status  string            `json:"status"`
	Details []json.RawMessage `json:"details"`
}

type googleErrorDetail struct {
	AtType     string            `json:"@type"`
	Reason     string            `json:"reason"`
	Domain     string            `json:"domain"`
	Metadata   map[string]string `json:"metadata"`
	RetryDelay json.RawMessage   `json:"retryDelay"`
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.classifyErrorBody @0x1430ffdc0 pclntab_size=1888 conf=high
func classifyErrorBody(op string, httpStatus int, headers http.Header, body []byte, now time.Time) error {
	apiErr := &APIError{
		Op:         op,
		HTTPStatus: httpStatus,
	}

	trimmed := bytes.TrimSpace(body)
	if len(trimmed) > 0 && trimmed[0] == '[' {
		var arr []json.RawMessage
		if json.Unmarshal(trimmed, &arr) == nil && len(arr) > 0 {
			trimmed = bytes.TrimSpace(arr[0])
		}
	}

	if len(trimmed) > 0 && trimmed[0] == '{' {
		parseErrorJSON(trimmed, apiErr)
	}

	if apiErr.Message == "" && len(trimmed) > 0 {
		apiErr.Message = string(trimmed)
	}

	if headers != nil {
		if apiErr.Code == "" {
			if grpcStatus := headers.Get("Grpc-Status"); grpcStatus != "" {
				apiErr.Code = canonicalCodeFromGRPCInt(grpcStatus)
			}
		}
		if apiErr.Message == "" {
			if grpcMsg := headers.Get("Grpc-Message"); grpcMsg != "" {
				if unescaped, err := url.QueryUnescape(grpcMsg); err == nil {
					apiErr.Message = unescaped
				} else {
					apiErr.Message = grpcMsg
				}
			}
		}
		if apiErr.RetryDelay == 0 {
			apiErr.RetryDelay = parseRetryAfterHeader(headers.Get("Retry-After"), now)
		}
	}

	if apiErr.Code == "" {
		apiErr.Code = canonicalCodeFromHTTPStatus(httpStatus)
	}

	apiErr.Code = normalizeCanonicalCode(apiErr.Code)

	switch {
	case apiErr.Reason == "TUNNEL_UNAVAILABLE" && (apiErr.Domain == "" || apiErr.Domain == cloudCodeErrorDomain):
		apiErr.Kind = ErrTunnelUnavailable
	case apiErr.Code == "NOT_FOUND":
		apiErr.Kind = ErrNotFound
	case apiErr.Code == "PERMISSION_DENIED":
		apiErr.Kind = ErrPolicyDisabled
	case apiErr.Code == "RESOURCE_EXHAUSTED":
		apiErr.Kind = ErrRateLimited
	case apiErr.Code == "FAILED_PRECONDITION" && apiErr.Op == "InitiateMeshSession":
		apiErr.Kind = ErrCredentialRevoked
	}

	return apiErr
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.parseErrorJSON @0x143100520 pclntab_size=416 conf=high
func parseErrorJSON(body []byte, apiErr *APIError) {
	var env googleErrorEnvelope
	if err := json.Unmarshal(body, &env); err != nil || env.Error == nil {
		return
	}
	apiErr.Message = env.Error.Message
	if env.Error.Status != "" {
		apiErr.Code = env.Error.Status
	} else if len(env.Error.Code) > 0 {
		apiErr.Code = parseErrorCodeField(env.Error.Code)
	}
	parseErrorDetails(env.Error.Details, apiErr)
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.parseErrorCodeField @0x1431006c0 pclntab_size=320 conf=high
func parseErrorCodeField(raw json.RawMessage) string {
	var s string
	if err := json.Unmarshal(raw, &s); err == nil {
		return s
	}
	var n int
	if err := json.Unmarshal(raw, &n); err != nil {
		return ""
	}
	return canonicalCodeFromHTTPOrGRPCInt(n)
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.parseErrorDetails @0x143100800 pclntab_size=608 conf=high
func parseErrorDetails(details []json.RawMessage, apiErr *APIError) {
	for _, raw := range details {
		var d googleErrorDetail
		if err := json.Unmarshal(raw, &d); err != nil {
			continue
		}
		typeName := strings.TrimPrefix(d.AtType, "type.googleapis.com/")
		switch typeName {
		case "google.rpc.ErrorInfo":
			if d.Reason != "" || d.Domain != "" {
				applyErrorInfo(apiErr, d.Reason, d.Domain, d.Metadata)
			}
		case "google.rpc.RetryInfo":
			if len(d.RetryDelay) > 0 {
				if dur, ok := parseProtoDuration(d.RetryDelay); ok && dur > 0 {
					apiErr.RetryDelay = dur
				}
			}
		}
	}
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.applyErrorInfo @0x143100a60 pclntab_size=320 conf=high
func applyErrorInfo(apiErr *APIError, reason, domain string, metadata map[string]string) {
	if apiErr.Reason == "" {
		apiErr.Reason = reason
	}
	if apiErr.Domain == "" {
		apiErr.Domain = domain
	}
	if len(metadata) > 0 && len(apiErr.Metadata) == 0 {
		apiErr.Metadata = maps.Clone(metadata)
	}
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.parseProtoDuration @0x143100ba0 pclntab_size=384 conf=high
func parseProtoDuration(raw json.RawMessage) (time.Duration, bool) {
	var s string
	if err := json.Unmarshal(raw, &s); err == nil {
		d, err := time.ParseDuration(s)
		if err != nil || d < 0 {
			return 0, false
		}
		return d, true
	}
	var obj struct {
		Seconds int64 `json:"seconds"`
		Nanos   int64 `json:"nanos"`
	}
	if err := json.Unmarshal(raw, &obj); err != nil {
		return 0, false
	}
	d := time.Duration(obj.Seconds)*time.Second + time.Duration(obj.Nanos)
	if d < 0 {
		return 0, false
	}
	return d, true
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.parseRetryAfterHeader @0x143100d20 pclntab_size=320 conf=high
func parseRetryAfterHeader(val string, now time.Time) time.Duration {
	val = strings.TrimSpace(val)
	if val == "" {
		return 0
	}
	if secs, err := strconv.Atoi(val); err == nil {
		if secs <= 0 {
			return 0
		}
		return time.Duration(secs) * time.Second
	}
	t, err := http.ParseTime(val)
	if err != nil {
		return 0
	}
	d := t.Sub(now)
	if d <= 0 {
		return 0
	}
	return d
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.normalizeCanonicalCode @0x143100e60 pclntab_size=128 conf=high
func normalizeCanonicalCode(code string) string {
	code = strings.ToUpper(strings.TrimSpace(code))
	if code == "CANCELLED" {
		return "CANCELED"
	}
	return code
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.canonicalCodeFromGRPCInt @0x143100ee0 pclntab_size=384 conf=high
func canonicalCodeFromGRPCInt(s string) string {
	n, err := strconv.Atoi(strings.TrimSpace(s))
	if err != nil {
		return ""
	}
	switch n {
	case 1:
		return "CANCELED"
	case 2:
		return "UNKNOWN"
	case 3:
		return "INVALID_ARGUMENT"
	case 4:
		return "DEADLINE_EXCEEDED"
	case 5:
		return "NOT_FOUND"
	case 6:
		return "ALREADY_EXISTS"
	case 7:
		return "PERMISSION_DENIED"
	case 8:
		return "RESOURCE_EXHAUSTED"
	case 9:
		return "FAILED_PRECONDITION"
	case 10:
		return "ABORTED"
	case 11:
		return "OUT_OF_RANGE"
	case 12:
		return "UNIMPLEMENTED"
	case 13:
		return "INTERNAL"
	case 14:
		return "UNAVAILABLE"
	case 15:
		return "DATA_LOSS"
	case 16:
		return "UNAUTHENTICATED"
	default:
		return ""
	}
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.canonicalCodeFromHTTPOrGRPCInt @0x143101060 pclntab_size=608 conf=high
func canonicalCodeFromHTTPOrGRPCInt(code int) string {
	switch code {
	case 1:
		return "CANCELED"
	case 2:
		return "UNKNOWN"
	case 3:
		return "INVALID_ARGUMENT"
	case 4:
		return "DEADLINE_EXCEEDED"
	case 5:
		return "NOT_FOUND"
	case 6:
		return "ALREADY_EXISTS"
	case 7:
		return "PERMISSION_DENIED"
	case 8:
		return "RESOURCE_EXHAUSTED"
	case 9:
		return "FAILED_PRECONDITION"
	case 10:
		return "ABORTED"
	case 11:
		return "OUT_OF_RANGE"
	case 12:
		return "UNIMPLEMENTED"
	case 13:
		return "INTERNAL"
	case 14:
		return "UNAVAILABLE"
	case 15:
		return "DATA_LOSS"
	case 16:
		return "UNAUTHENTICATED"
	default:
		return canonicalCodeFromHTTPStatus(code)
	}
}

// canonicalCodeFromHTTPStatus maps HTTP status codes to canonical Google RPC status names.
// Inlined in classifyErrorBody and canonicalCodeFromHTTPOrGRPCInt in the binary.
func canonicalCodeFromHTTPStatus(status int) string {
	switch status {
	case http.StatusBadRequest:
		return "INVALID_ARGUMENT"
	case http.StatusUnauthorized:
		return "UNAUTHENTICATED"
	case http.StatusForbidden:
		return "PERMISSION_DENIED"
	case http.StatusNotFound:
		return "NOT_FOUND"
	case http.StatusConflict:
		return "ABORTED"
	case http.StatusTooManyRequests:
		return "RESOURCE_EXHAUSTED"
	case http.StatusNotImplemented:
		return "UNIMPLEMENTED"
	case http.StatusServiceUnavailable:
		return "UNAVAILABLE"
	case http.StatusGatewayTimeout:
		return "DEADLINE_EXCEEDED"
	default:
		if status >= 500 && status < 600 {
			return "INTERNAL"
		}
		return ""
	}
}

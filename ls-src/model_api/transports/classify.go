package transports

import (
	"errors"
	"net/http"
	"strings"
	"time"

	"google.golang.org/genproto/googleapis/rpc/errdetails"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

const (
	// maxRetryDelay is the maximum server-suggested retry delay tolerated before treating
	// an otherwise retryable error as non-retryable (0x37e11d6000 ns = 240s = 4 minutes).
	maxRetryDelay = 4 * time.Minute

	midStreamInterruptedMessage = "The stream was interrupted. Please continue the task you were working on."
	deadlineExceededMessage     = "Shorten your output to avoid hitting the context deadline timeout again. If you've failed multiple times, generate an even shorter output."
	resourceExhaustedMessage    = "The model API is currently overloaded and may experience intermittent errors."
	internalErrorMessage        = "The model encountered an internal error."
	unavailableMessage          = "The model is currently unreachable."
)

// geminiAPIQuotaMarkers matches glob[0x14c781dc0] (12 entries) read by hasGeminiAPIQuotaMarker.
var geminiAPIQuotaMarkers = []string{
	"generate_content_tokens_per_model_per_user",
	"https://one.google.com/ai",
	"individual quota reached",
	"https://aistudio.google.com/docs/billing#project-spend-caps",
	"https://aistudio.google.com/docs/billing#tier-spend-caps",
	"https://aistudio.google.com/docs/billing#prepay",
	"https://ai.google.dev/gemini-api/docs/billing#project-spend-caps",
	"https://ai.google.dev/gemini-api/docs/billing#tier-spend-caps",
	"https://ai.google.dev/gemini-api/docs/billing#prepay",
	"https://ai.studio/spend",
	"https://ai.studio/billing",
	"https://ai.studio/projects",
}

// CapacityRetryPolicy signals whether an error carrying MODEL_CAPACITY_EXHAUSTED may be retried.
// Exact interface from binary type table (@0x149ee6d38).
type CapacityRetryPolicy interface {
	ShouldRetryModelCapacityExhausted() bool
}

type capacityRetryAllowedError struct {
	err error
}

// orig: google3/third_party/jetski/model_api/transports/transports.(*capacityRetryAllowedError).Error @0x141685120 pclntab_size=64 conf=high
func (e *capacityRetryAllowedError) Error() string {
	return e.err.Error()
}

// orig: google3/third_party/jetski/model_api/transports/transports.(*capacityRetryAllowedError).Unwrap @0x141685160 pclntab_size=32 conf=high
func (e *capacityRetryAllowedError) Unwrap() error {
	return e.err
}

// orig: google3/third_party/jetski/model_api/transports/transports.(*capacityRetryAllowedError).ShouldRetryModelCapacityExhausted @0x141685180 pclntab_size=32 conf=high
func (e *capacityRetryAllowedError) ShouldRetryModelCapacityExhausted() bool {
	return true
}

// orig: google3/third_party/jetski/model_api/transports/transports.WithCapacityRetryAllowed @0x1416851a0 pclntab_size=256 conf=high
func WithCapacityRetryAllowed(err error) error {
	if err == nil {
		return nil
	}
	var policy CapacityRetryPolicy
	if errors.As(err, &policy) {
		return err
	}
	return &capacityRetryAllowedError{err: err}
}

// orig: google3/third_party/jetski/model_api/transports/transports.IsResourceExhaustedError @0x1416852a0 pclntab_size=416 conf=high
func IsResourceExhaustedError(err error) bool {
	if err == nil {
		return false
	}
	if te, ok := AsTransportError(err); ok {
		for cur := te; cur != nil; {
			if cur.Code == codes.ResourceExhausted || cur.HTTPStatus == http.StatusTooManyRequests {
				return true
			}
			cur, _ = AsTransportError(cur.Cause)
		}
		if te.CanonicalCode() == codes.ResourceExhausted {
			return true
		}
	}
	if st, ok := status.FromError(err); ok && st.Code() == codes.ResourceExhausted {
		return true
	}
	return false
}

// orig: google3/third_party/jetski/model_api/transports/transports.ExtractRetryDelay @0x141685440 pclntab_size=224 conf=high
func ExtractRetryDelay(err error) (time.Duration, bool) {
	if err == nil {
		return 0, false
	}
	if te, ok := AsTransportError(err); ok {
		return te.RetryDelay()
	}
	_, retryInfo := extractStatusDetails(err)
	if retryInfo != nil && retryInfo.GetRetryDelay() != nil {
		return retryInfo.GetRetryDelay().AsDuration(), true
	}
	return 0, false
}

// orig: google3/third_party/jetski/model_api/transports/transports.AllowsRateLimitExceededRetry @inlined(classify.go:160) pclntab_size=0 conf=high
func AllowsRateLimitExceededRetry(code codes.Code, evalMode bool) bool {
	if isPermanentNonRetryableCode(code) {
		return false
	}
	if evalMode && code == codes.Internal {
		return false
	}
	return true
}

// orig: google3/third_party/jetski/model_api/transports/transports.AllowsRateLimitExceededHTTPStatus @0x141685520 pclntab_size=352 conf=high
func AllowsRateLimitExceededHTTPStatus(httpStatus int, evalMode bool) bool {
	if httpStatus < http.StatusBadRequest {
		return true
	}
	code := httpStatusToCanonicalCode(httpStatus)
	if code == codes.Unknown {
		return false
	}
	return AllowsRateLimitExceededRetry(code, evalMode)
}

// orig: google3/third_party/jetski/model_api/transports/transports.ClassifyTransportStatus @0x141685680 pclntab_size=800 conf=high
func ClassifyTransportStatus(err error, evalMode, strictMidStream, isMidStream bool) (ClassifyErrorResult, bool) {
	res, handled := classifyTransportStatus(err, evalMode, strictMidStream, isMidStream)
	if !handled || !res.IsRetryable {
		return res, handled
	}
	if isMidStream || IsMidStreamError(err) {
		return classifyMidStreamRetry(err), true
	}
	return applyRetryDelay(err, res), true
}

// orig: google3/third_party/jetski/model_api/transports/transports.classifyTransportStatus @0x1416859a0 pclntab_size=1056 conf=high
func classifyTransportStatus(err error, evalMode, strictMidStream, isMidStream bool) (ClassifyErrorResult, bool) {
	te, ok := AsTransportError(err)
	if !ok {
		return ClassifyErrorResult{}, false
	}
	httpStatus := te.HTTPStatusCode()
	if isNonRetryableClientHTTPStatus(httpStatus) {
		return ClassifyErrorResult{}, true
	}
	code := te.CanonicalCode()
	if AllowsRateLimitExceededRetry(code, evalMode) &&
		AllowsRateLimitExceededHTTPStatus(httpStatus, evalMode) &&
		hasErrorInfoReason(err, "RATE_LIMIT_EXCEEDED") {
		return ClassifyErrorResult{
			IsRetryable:          true,
			ModelGuidanceMessage: resourceExhaustedMessage,
		}, true
	}
	if code == codes.OK || code == codes.Unknown {
		if httpStatus >= http.StatusBadRequest {
			return ClassifyErrorResult{}, true
		}
		return ClassifyErrorResult{}, false
	}
	if !strictMidStream && (isMidStream || te.IsMidStreamError()) {
		switch code {
		case codes.Unavailable, codes.DeadlineExceeded, codes.ResourceExhausted, codes.Internal:
			return ClassifyErrorResult{
				IsRetryable:          true,
				ModelGuidanceMessage: midStreamInterruptedMessage,
			}, true
		}
	}
	msg, retryable := ErrorCodeToMessageAndRetryable(code, evalMode)
	return ClassifyErrorResult{
		IsRetryable:          retryable,
		ModelGuidanceMessage: msg,
	}, true
}

// orig: google3/third_party/jetski/model_api/transports/transports.isNonRetryableClientHTTPStatus @inlined(classify.go:249) pclntab_size=0 conf=high
func isNonRetryableClientHTTPStatus(statusCode int) bool {
	return statusCode >= http.StatusBadRequest &&
		statusCode < http.StatusInternalServerError &&
		statusCode != http.StatusRequestTimeout &&
		statusCode != http.StatusTooManyRequests
}

// orig: google3/third_party/jetski/model_api/transports/transports.isPermanentNonRetryableCode @inlined(classify.go:253) pclntab_size=0 conf=high
func isPermanentNonRetryableCode(code codes.Code) bool {
	switch code {
	case codes.Canceled,
		codes.InvalidArgument,
		codes.NotFound,
		codes.AlreadyExists,
		codes.PermissionDenied,
		codes.FailedPrecondition,
		codes.Aborted,
		codes.OutOfRange,
		codes.Unimplemented,
		codes.DataLoss,
		codes.Unauthenticated:
		return true
	default:
		return false
	}
}

// orig: google3/third_party/jetski/model_api/transports/transports.classifyMidStreamRetry @inlined(classify.go:272) pclntab_size=0 conf=high
func classifyMidStreamRetry(err error) ClassifyErrorResult {
	return applyRetryDelay(err, ClassifyErrorResult{
		IsRetryable:          true,
		ModelGuidanceMessage: midStreamInterruptedMessage,
	})
}

// orig: google3/third_party/jetski/model_api/transports/transports.applyRetryDelay @0x141685dc0 pclntab_size=352 conf=high
func applyRetryDelay(err error, res ClassifyErrorResult) ClassifyErrorResult {
	delay, ok := ExtractRetryDelay(err)
	if !ok {
		return res
	}
	if delay > maxRetryDelay {
		return ClassifyErrorResult{}
	}
	if delay > res.MinimumSleepDuration {
		res.MinimumSleepDuration = delay
	}
	return res
}

// orig: google3/third_party/jetski/model_api/transports/transports.ErrorCodeToMessageAndRetryable @inlined(classify.go:293) pclntab_size=0 conf=high
func ErrorCodeToMessageAndRetryable(code codes.Code, evalMode bool) (string, bool) {
	switch code {
	case codes.DeadlineExceeded:
		return deadlineExceededMessage, true
	case codes.ResourceExhausted:
		return resourceExhaustedMessage, true
	case codes.Internal:
		if evalMode {
			return "", false
		}
		return internalErrorMessage, true
	case codes.Unavailable:
		return unavailableMessage, true
	default:
		return "", false
	}
}

// orig: google3/third_party/jetski/model_api/transports/transports.HTTPStatusCodeToMessageAndRetryable @inlined(classify.go:313) pclntab_size=0 conf=high
func HTTPStatusCodeToMessageAndRetryable(statusCode int) (string, bool) {
	switch statusCode {
	case http.StatusRequestTimeout, http.StatusGatewayTimeout: // 408, 504
		return deadlineExceededMessage, true
	case http.StatusTooManyRequests: // 429
		return resourceExhaustedMessage, true
	case http.StatusInternalServerError: // 500
		return internalErrorMessage, false
	case http.StatusBadGateway, http.StatusServiceUnavailable: // 502, 503
		return unavailableMessage, true
	default:
		return "", false
	}
}

// orig: google3/third_party/jetski/model_api/transports/transports.IsHardBillingOrSpendCapReason @inlined(classify.go:332) pclntab_size=0 conf=high
func IsHardBillingOrSpendCapReason(reason string) bool {
	switch reason {
	case "MONETIZATION_DENIED",
		"USER_SPEND_CAP_EXCEEDED",
		"PREPAID_BALANCE_EXHAUSTED",
		"PROJECT_SPEND_CAP_EXCEEDED",
		"INSUFFICIENT_G1_CREDITS_BALANCE",
		"BILLING_ACCOUNT_SPEND_LIMIT_EXCEEDED",
		"GEMINI_ENTERPRISE_USER_QUOTA_EXHAUSTED":
		return true
	default:
		return false
	}
}

// orig: google3/third_party/jetski/model_api/transports/transports.IsHardQuotaExhaustedMessage @0x141685f20 pclntab_size=224 conf=high
func IsHardQuotaExhaustedMessage(msg string) bool {
	lower := strings.ToLower(msg)
	return strings.Contains(lower, "per day") ||
		strings.Contains(lower, "daily") ||
		strings.Contains(lower, "billing account") ||
		strings.Contains(lower, "individual quota reached")
}

// orig: google3/third_party/jetski/model_api/transports/transports.IsHardQuotaStatus @inlined(classify.go:359) pclntab_size=0 conf=high
func IsHardQuotaStatus(statusCode int, message string) bool {
	if statusCode == http.StatusPaymentRequired {
		return true
	}
	if statusCode == http.StatusTooManyRequests {
		return IsHardQuotaExhaustedMessage(message)
	}
	return false
}

// orig: google3/third_party/jetski/model_api/transports/transports.HasTransportHardQuotaStatus @0x141686000 pclntab_size=416 conf=high
func HasTransportHardQuotaStatus(err error) bool {
	te, ok := AsTransportError(err)
	if !ok {
		return false
	}
	var errMsg string
	for cur := te; cur != nil; {
		switch cur.HTTPStatus {
		case http.StatusPaymentRequired:
			return true
		case http.StatusTooManyRequests:
			if errMsg == "" {
				errMsg = err.Error()
			}
			if IsHardQuotaExhaustedMessage(errMsg) {
				return true
			}
		}
		cur, _ = AsTransportError(cur.Cause)
	}
	return false
}

// orig: google3/third_party/jetski/model_api/transports/transports.IsGeminiAPIHardQuotaError @inlined(classify.go:398) pclntab_size=0 conf=high
func IsGeminiAPIHardQuotaError(err error) bool {
	return isGeminiAPIQuotaError(err, false)
}

// orig: google3/third_party/jetski/model_api/transports/transports.isGeminiAPIQuotaError @0x1416861a0 pclntab_size=256 conf=high
func isGeminiAPIQuotaError(err error, includeRateLimitDocs bool) bool {
	if err == nil {
		return false
	}
	lower := strings.ToLower(err.Error())
	if !hasGeminiAPIQuotaMarker(lower, includeRateLimitDocs) {
		return false
	}
	if strings.Contains(lower, "resource_exhausted") || strings.Contains(lower, "resourceexhausted") {
		return true
	}
	return IsResourceExhaustedError(err)
}

// orig: google3/third_party/jetski/model_api/transports/transports.hasGeminiAPIQuotaMarker @0x1416862a0 pclntab_size=256 conf=high
func hasGeminiAPIQuotaMarker(lower string, includeRateLimitDocs bool) bool {
	for _, marker := range geminiAPIQuotaMarkers {
		if strings.Contains(lower, marker) {
			return true
		}
	}
	if !includeRateLimitDocs {
		return false
	}
	return strings.Contains(lower, "https://aistudio.google.com/docs/rate-limits") ||
		strings.Contains(lower, "https://ai.google.dev/gemini-api/docs/rate-limits")
}

// orig: google3/third_party/jetski/model_api/transports/transports.IsPlainText502Error @0x1416863a0 pclntab_size=352 conf=high
func IsPlainText502Error(err error) bool {
	if err == nil {
		return false
	}
	lower := strings.ToLower(err.Error())
	return strings.Contains(lower, "502 bad gateway") ||
		strings.Contains(lower, "502: bad gateway") ||
		strings.Contains(lower, "http 502") ||
		strings.Contains(lower, "status 502") ||
		strings.Contains(lower, "code 502)") ||
		strings.Contains(lower, "code: 502")
}

// orig: google3/third_party/jetski/model_api/transports/transports.IsIncompleteEnvelopeUnexpectedEOF @0x141686500 pclntab_size=320 conf=high
func IsIncompleteEnvelopeUnexpectedEOF(err error) bool {
	if err == nil {
		return false
	}
	if !strings.Contains(err.Error(), "incomplete envelope: unexpected EOF") {
		return false
	}
	if te, ok := AsTransportError(err); ok {
		httpStatus := te.HTTPStatusCode()
		if httpStatus != 0 && httpStatus != http.StatusBadRequest {
			return false
		}
		code := te.CanonicalCode()
		if code != codes.Unknown && code != codes.InvalidArgument {
			return false
		}
	}
	if st, ok := status.FromError(err); ok {
		code := st.Code()
		if code != codes.Unknown && code != codes.InvalidArgument {
			return false
		}
	}
	return true
}

// orig: google3/third_party/jetski/model_api/transports/transports.hasErrorInfoReason @0x141686640 pclntab_size=544 conf=high
func hasErrorInfoReason(err error, reason string) bool {
	if err == nil {
		return false
	}
	if st, ok := status.FromError(err); ok {
		for _, detail := range st.Details() {
			if info, ok := detail.(*errdetails.ErrorInfo); ok && info.GetReason() == reason {
				return true
			}
		}
	}
	te, ok := AsTransportError(err)
	if !ok {
		return false
	}
	for cur := te; cur != nil; {
		if cur.ErrorInfo != nil && cur.ErrorInfo.GetReason() == reason {
			return true
		}
		cur, _ = AsTransportError(cur.Cause)
	}
	return false
}

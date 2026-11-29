package ccpahttp

// This file provides local mirrors of helper functions originally imported from
// google3/third_party/jetski/cortex/utils/utils (marked OUT in COVERAGE.csv),
// while reusing the shared *utils.HTTPError type from lsrestored/cortex/utils so
// errors.As(..., &httpErr) matches seamlessly across packages (e.g. codeassistclient).
// Every status mapping, JSON error formatting rule, Retry-After parser, and error
// classification rule below was verified against the binary disassembly of utils.

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"html"
	"io"
	"net/http"
	"regexp"
	"strconv"
	"strings"
	"time"
	"unicode/utf8"

	"google.golang.org/genproto/googleapis/rpc/errdetails"
	statuspb "google.golang.org/genproto/googleapis/rpc/status"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
	"google.golang.org/protobuf/encoding/protojson"

	"lsrestored/cortex/utils"
	"lsrestored/go_utils/neterr"
	"lsrestored/model_api/transports"
)

const (
	// maxRetryDelay is the maximum server-suggested retry delay tolerated before treating
	// an otherwise retryable error as non-retryable (240s = 4 minutes, verified at 0x1449d0330).
	maxRetryDelay = 4 * time.Minute

	midStreamInterruptedMessage = "The stream was interrupted. Please continue the task you were working on."
	deadlineExceededMessage     = "Shorten your output to avoid hitting the context deadline timeout again. If you've failed multiple times, generate an even shorter output."
	resourceExhaustedMessage    = "The model API is currently overloaded and may experience intermittent errors."
	internalErrorMessage        = "The model encountered an internal error."
	unavailableMessage          = "The model is currently unreachable."
	transientBackendMessage     = "The model backend had a brief, transient interruption and is retrying automatically. Continue exactly where you left off; do not mention this interruption in your response."
	transientTPUMessage         = "Transient TPU execution error (retryable)"
)

// htmlTitleRe matches utils glob[0x14c867358] initialized in utils.init @0x1419c2ce9.
var htmlTitleRe = regexp.MustCompile(`(?is)<title[^>]*>(.*?)</title>`)

// midStreamError mirrors google3/third_party/jetski/cortex/utils/utils.midStreamError
// (exact layout from binary type table @0x149d97d68, size=16).
type midStreamError struct {
	error
}

func (e midStreamError) Unwrap() error {
	return e.error
}

// formatHTTPError mirrors utils.(*HTTPError).Error (@0x1419ca400).
func formatHTTPError(e *utils.HTTPError) string {
	if e.Body == "" {
		return fmt.Sprintf("request failed with empty body (code %d)", e.StatusCode)
	}
	var googleErr struct {
		Error struct {
			Code    int    `json:"code"`
			Message string `json:"message"`
			Status  string `json:"status"`
		} `json:"error"`
	}
	if err := json.Unmarshal([]byte(e.Body), &googleErr); err != nil {
		return fmt.Sprintf("request failed (code %d): %s", e.StatusCode, nonJSONBodySummary(e))
	}
	if googleErr.Error.Message == "" {
		return fmt.Sprintf("request failed (code %d): %s", e.StatusCode, e.Body)
	}

	statusStr := googleErr.Error.Status
	if statusStr == "" {
		statusStr = "request failed"
	}

	var nestedErr struct {
		Type  string `json:"type"`
		Error struct {
			Type      string `json:"type"`
			Message   string `json:"message"`
			RequestID string `json:"request_id"`
		} `json:"error"`
	}
	if err := json.Unmarshal([]byte(googleErr.Error.Message), &nestedErr); err == nil && nestedErr.Error.Message != "" {
		return fmt.Sprintf("%s (code %d): %s: %s", statusStr, e.StatusCode, nestedErr.Error.Type, nestedErr.Error.Message)
	}
	return fmt.Sprintf("%s (code %d): %s", statusStr, e.StatusCode, googleErr.Error.Message)
}

// nonJSONBodySummary mirrors utils.(*HTTPError).nonJSONBodySummary (@0x1419ca8a0).
func nonJSONBodySummary(e *utils.HTTPError) string {
	if !isHTMLBody(e) {
		if len(e.Body) > 500 {
			return cutOffEnd(e.Body, 500) + "..."
		}
		return e.Body
	}
	if m := htmlTitleRe.FindStringSubmatch(e.Body); len(m) > 1 {
		title := strings.Join(strings.Fields(html.UnescapeString(m[1])), " ")
		if title != "" {
			return fmt.Sprintf("HTML response %q", title)
		}
	}
	summary := e.Body
	if len(summary) > 500 {
		summary = cutOffEnd(summary, 500) + "..."
	}
	return "HTML response: " + summary
}

// isHTMLBody mirrors utils.(*HTTPError).isHTMLBody (@0x1419caa20).
func isHTMLBody(e *utils.HTTPError) bool {
	ct := ""
	if e.Response != nil {
		ct = e.Response.Header.Get("Content-Type")
	}
	if ct == "" {
		ct = http.DetectContentType([]byte(e.Body))
	}
	return strings.HasPrefix(strings.ToLower(ct), "text/html")
}

// httpErrorGRPCStatus mirrors utils.(*HTTPError).GRPCStatus (@0x1419c9c60).
func httpErrorGRPCStatus(e *utils.HTTPError) *status.Status {
	var code codes.Code
	switch e.StatusCode {
	case http.StatusBadRequest: // 400
		code = codes.InvalidArgument
	case http.StatusUnauthorized: // 401
		code = codes.Unauthenticated
	case http.StatusPaymentRequired, http.StatusTooManyRequests: // 402, 429
		code = codes.ResourceExhausted
	case http.StatusForbidden: // 403
		code = codes.PermissionDenied
	case http.StatusNotFound: // 404
		code = codes.NotFound
	case http.StatusConflict: // 409
		code = codes.Aborted
	case http.StatusInternalServerError: // 500
		code = codes.Internal
	case http.StatusNotImplemented: // 501
		code = codes.Unimplemented
	case http.StatusBadGateway, http.StatusServiceUnavailable: // 502, 503
		code = codes.Unavailable
	case http.StatusGatewayTimeout: // 504
		code = codes.DeadlineExceeded
	default:
		code = codes.Unknown
	}
	return status.New(code, formatHTTPError(e))
}

// cutOffEnd truncates s to at most maxBytes bytes without splitting a UTF-8 rune.
func cutOffEnd(s string, maxBytes int) string {
	if len(s) <= maxBytes {
		return s
	}
	end := maxBytes
	for end > 0 && !utf8.RuneStart(s[end]) {
		end--
	}
	return s[:end]
}

// rpcStatusFromBody mirrors utils.RPCStatusFromBody (@0x1419cfbe0).
func rpcStatusFromBody(body string) *statuspb.Status {
	if body == "" {
		return nil
	}
	var env struct {
		Error json.RawMessage `json:"error"`
	}
	if err := json.Unmarshal([]byte(body), &env); err != nil || len(env.Error) == 0 {
		return nil
	}
	st := &statuspb.Status{}
	if err := (protojson.UnmarshalOptions{DiscardUnknown: true}).Unmarshal(env.Error, st); err != nil {
		return nil
	}
	return st
}

// extractRetryInfoFromHTTPError mirrors utils.extractRetryInfoFromHTTPError (@0x1419cd5e0).
func extractRetryInfoFromHTTPError(httpErr *utils.HTTPError) (time.Duration, bool) {
	if httpErr == nil {
		return 0, false
	}
	rpcStatus := rpcStatusFromBody(httpErr.Body)
	if rpcStatus == nil {
		return 0, false
	}
	for _, detail := range rpcStatus.GetDetails() {
		if detail != nil && detail.GetTypeUrl() == "type.googleapis.com/google.rpc.RetryInfo" {
			var retry errdetails.RetryInfo
			if err := detail.UnmarshalTo(&retry); err == nil && retry.GetRetryDelay() != nil {
				return retry.GetRetryDelay().AsDuration(), true
			}
		}
	}
	return 0, false
}

// extractRetryAfterFromHTTPResponse mirrors utils.extractRetryAfterFromHTTPResponse (@0x1419cf960).
func extractRetryAfterFromHTTPResponse(resp *http.Response) (time.Duration, bool) {
	if resp == nil || resp.Header == nil {
		return 0, false
	}
	val := strings.TrimSpace(resp.Header.Get("Retry-After"))
	if val == "" {
		return 0, false
	}
	if secs, err := strconv.Atoi(val); err == nil {
		if secs <= 0 {
			return 0, false
		}
		return time.Duration(secs) * time.Second, true
	}
	for _, layout := range []string{http.TimeFormat, time.RFC850, time.ANSIC} {
		if t, err := time.Parse(layout, val); err == nil {
			d := time.Until(t)
			if d > 0 {
				return d, true
			}
			return 0, false
		}
	}
	return 0, false
}

// extractRetryDelayFromError mirrors utils.ExtractRetryDelayFromError (@0x1419cf600).
func extractRetryDelayFromError(err error) (time.Duration, bool) {
	if err == nil {
		return 0, false
	}
	var httpErr *utils.HTTPError
	if errors.As(err, &httpErr) && httpErr != nil {
		if d, ok := extractRetryInfoFromHTTPError(httpErr); ok {
			return d, true
		}
		if d, ok := extractRetryAfterFromHTTPResponse(httpErr.Response); ok {
			return d, true
		}
	}
	if d, ok := transports.ExtractRetryDelay(err); ok {
		return d, true
	}
	if st, ok := status.FromError(err); ok {
		for _, detail := range st.Details() {
			if retry, ok := detail.(*errdetails.RetryInfo); ok && retry.GetRetryDelay() != nil {
				return retry.GetRetryDelay().AsDuration(), true
			}
		}
	}
	return 0, false
}

// isMidStreamError mirrors utils.isMidStreamError (@0x1419ce3a0).
func isMidStreamError(err error) bool {
	if err == nil {
		return false
	}
	var ms midStreamError
	if errors.As(err, &ms) {
		return true
	}
	var httpErr *utils.HTTPError
	if errors.As(err, &httpErr) && httpErr != nil && httpErr.IsMidStream {
		return true
	}
	return transports.IsMidStreamError(err)
}

// hasErrorInfoReasonMatching mirrors utils.hasErrorInfoReasonMatching (@0x1419cf0e0)
// for *utils.HTTPError, *transports.TransportError, and gRPC status errors.
func hasErrorInfoReasonMatching(err error, match func(string) bool) bool {
	if err == nil {
		return false
	}
	var httpErr *utils.HTTPError
	if errors.As(err, &httpErr) && httpErr != nil {
		if rpcStatus := rpcStatusFromBody(httpErr.Body); rpcStatus != nil {
			for _, detail := range rpcStatus.GetDetails() {
				if detail != nil && detail.GetTypeUrl() == "type.googleapis.com/google.rpc.ErrorInfo" {
					var info errdetails.ErrorInfo
					if err := detail.UnmarshalTo(&info); err == nil && match(info.GetReason()) {
						return true
					}
				}
			}
		}
	}
	if st, ok := status.FromError(err); ok {
		for _, detail := range st.Details() {
			if info, ok := detail.(*errdetails.ErrorInfo); ok && match(info.GetReason()) {
				return true
			}
		}
	}
	if te, ok := transports.AsTransportError(err); ok {
		for cur := te; cur != nil; {
			if cur.ErrorInfo != nil && match(cur.ErrorInfo.GetReason()) {
				return true
			}
			cur, _ = transports.AsTransportError(cur.Cause)
		}
	}
	return false
}

// isPonyAddressResolutionHTTPError mirrors utils.isPonyAddressResolutionHTTPError (@0x1419c9ba0).
func isPonyAddressResolutionHTTPError(err error) bool {
	var httpErr *utils.HTTPError
	if !errors.As(err, &httpErr) || httpErr == nil {
		return false
	}
	return httpErr.StatusCode == http.StatusBadRequest &&
		strings.Contains(httpErr.Body, "Pony address resolution failed")
}

// applyLocalRetryDelay mirrors the 4-minute retry-delay cap in utils.classifyMidStreamRetry
// and utils.isRetryableAPIError.
func applyLocalRetryDelay(err error, res transports.ClassifyErrorResult) transports.ClassifyErrorResult {
	delay, ok := extractRetryDelayFromError(err)
	if !ok {
		return res
	}
	if delay > maxRetryDelay {
		return transports.ClassifyErrorResult{}
	}
	if delay > res.MinimumSleepDuration {
		res.MinimumSleepDuration = delay
	}
	return res
}

// classifyLocalMidStreamRetry mirrors utils.classifyMidStreamRetry (@0x1419ce4c0).
func classifyLocalMidStreamRetry(err error) transports.ClassifyErrorResult {
	return applyLocalRetryDelay(err, transports.ClassifyErrorResult{
		IsRetryable:          true,
		ModelGuidanceMessage: midStreamInterruptedMessage,
	})
}

// classifyLocalRateLimitExceededRetry mirrors utils.classifyRateLimitExceededRetry (@0x1419d2d40).
func classifyLocalRateLimitExceededRetry(err error) transports.ClassifyErrorResult {
	if isMidStreamError(err) {
		return classifyLocalMidStreamRetry(err)
	}
	return applyLocalRetryDelay(err, transports.ClassifyErrorResult{
		IsRetryable:          true,
		ModelGuidanceMessage: resourceExhaustedMessage,
	})
}

// classifyAPIErrorStrictMidStream mirrors utils.ClassifyAPIErrorStrictMidStream (@0x1419d01a0)
// and utils.isRetryableAPIError (@0x1419d05e0) with strictMidStream=true.
// UNCERTAIN(OUT package google3/third_party/jetski/cortex/utils/utils is mirrored locally; Connect/GenAI/ModelOutputError branches from non-CCPA transports are omitted as ccpahttp only produces TransportError/utils.HTTPError/gRPC/stdlib errors)
func classifyAPIErrorStrictMidStream(err error, evalMode bool) transports.ClassifyErrorResult {
	if err == nil || errors.Is(err, context.Canceled) || neterr.IsTLSCertError(err) {
		return transports.ClassifyErrorResult{}
	}

	errMsg := err.Error()

	// Transient backend interruption patterns (evaluated ahead of generic status checks).
	if isPonyAddressResolutionHTTPError(err) ||
		strings.Contains(errMsg, "PREFILL_QUEUE_OVERLOADED") ||
		strings.Contains(errMsg, "Overloaded prefill queue") ||
		strings.Contains(errMsg, "PREFILL_QUEUE_PREEMPTED") ||
		strings.Contains(errMsg, "Overloaded local recovery queue") ||
		strings.Contains(errMsg, "OVERLOADED_TOO_MANY_RETRIES_PER_REQUEST") ||
		strings.Contains(errMsg, "OVERLOADED_TOO_MANY_RETRIES_PER_STUB") ||
		strings.Contains(errMsg, "Thread is cancelled before we get prefill results") ||
		strings.Contains(errMsg, "Pony address resolution failed") ||
		strings.Contains(errMsg, "DECODE_PREEMPTED") ||
		strings.Contains(errMsg, "Preempted out of decode queue") ||
		strings.Contains(errMsg, "THROTTLED_TASK_LIMIT") {
		return applyLocalRetryDelay(err, transports.ClassifyErrorResult{
			IsRetryable:          true,
			ModelGuidanceMessage: transientBackendMessage,
		})
	}
	if strings.Contains(errMsg, "TPU device returned error") ||
		strings.Contains(errMsg, "TPU_EXECUTE_ERROR") {
		return applyLocalRetryDelay(err, transports.ClassifyErrorResult{
			IsRetryable:          true,
			ModelGuidanceMessage: transientTPUMessage,
		})
	}

	// Hard billing / spend-cap / validation blocks are never retryable.
	if hasErrorInfoReasonMatching(err, func(reason string) bool {
		return reason == "VALIDATION_REQUIRED" || transports.IsHardBillingOrSpendCapReason(reason)
	}) {
		return transports.ClassifyErrorResult{}
	}
	if transports.IsGeminiAPIHardQuotaError(err) {
		return transports.ClassifyErrorResult{}
	}

	// Hard quota status on HTTPError or TransportError (HTTP 402, or 429 with daily/billing quota text).
	var httpErr *utils.HTTPError
	hasHTTPErr := errors.As(err, &httpErr) && httpErr != nil
	if hasHTTPErr && transports.IsHardQuotaStatus(httpErr.StatusCode, errMsg) {
		return transports.ClassifyErrorResult{}
	}
	if transports.HasTransportHardQuotaStatus(err) {
		return transports.ClassifyErrorResult{}
	}

	// Incomplete envelope unexpected EOF on HTTP 0/400 (transient proxy/framing truncation).
	if transports.IsIncompleteEnvelopeUnexpectedEOF(err) &&
		(!hasHTTPErr || httpErr.StatusCode == 0 || httpErr.StatusCode == http.StatusBadRequest) {
		if isMidStreamError(err) {
			return classifyLocalMidStreamRetry(err)
		}
		return applyLocalRetryDelay(err, transports.ClassifyErrorResult{
			IsRetryable:          true,
			ModelGuidanceMessage: unavailableMessage,
		})
	}

	// Network errno / EOF / UnexpectedEOF, unless masked by a permanent client HTTP/gRPC error.
	if neterr.IsNetworkErrno(err) || errors.Is(err, io.EOF) || errors.Is(err, io.ErrUnexpectedEOF) {
		nonRetryableStatus := false
		if te, ok := transports.AsTransportError(err); ok {
			httpStatus := te.HTTPStatusCode()
			if httpStatus >= http.StatusBadRequest && httpStatus < http.StatusInternalServerError &&
				httpStatus != http.StatusRequestTimeout && httpStatus != http.StatusTooManyRequests {
				nonRetryableStatus = true
			} else if code := te.CanonicalCode(); code != codes.OK && code != codes.Unknown {
				if _, retryable := transports.ErrorCodeToMessageAndRetryable(code, evalMode); !retryable {
					nonRetryableStatus = true
				}
			}
		}
		if !nonRetryableStatus {
			if isMidStreamError(err) {
				return classifyLocalMidStreamRetry(err)
			}
			return applyLocalRetryDelay(err, transports.ClassifyErrorResult{
				IsRetryable:          true,
				ModelGuidanceMessage: unavailableMessage,
			})
		}
	}

	// Context deadline exceeded (e.g. idle timeout or unary timeout).
	if errors.Is(err, context.DeadlineExceeded) {
		if isMidStreamError(err) {
			return classifyLocalMidStreamRetry(err)
		}
		return applyLocalRetryDelay(err, transports.ClassifyErrorResult{
			IsRetryable:          true,
			ModelGuidanceMessage: deadlineExceededMessage,
		})
	}

	// MODEL_CAPACITY_EXHAUSTED requires an explicit CapacityRetryPolicy opt-in.
	if hasErrorInfoReasonMatching(err, func(reason string) bool { return reason == "MODEL_CAPACITY_EXHAUSTED" }) {
		var policy transports.CapacityRetryPolicy
		if !errors.As(err, &policy) || !policy.ShouldRetryModelCapacityExhausted() {
			return transports.ClassifyErrorResult{}
		}
		if isMidStreamError(err) {
			return classifyLocalMidStreamRetry(err)
		}
		return applyLocalRetryDelay(err, transports.ClassifyErrorResult{
			IsRetryable:          true,
			ModelGuidanceMessage: resourceExhaustedMessage,
		})
	}

	// Structured TransportError status classification (strictMidStream=true).
	if res, handled := transports.ClassifyTransportStatus(err, evalMode, true, isMidStreamError(err)); handled {
		if !res.IsRetryable {
			return res
		}
		return applyLocalRetryDelay(err, res)
	}

	// Raw HTTPError (not wrapped in TransportError).
	if hasHTTPErr {
		if transports.AllowsRateLimitExceededHTTPStatus(httpErr.StatusCode, evalMode) &&
			hasErrorInfoReasonMatching(err, func(reason string) bool { return reason == "RATE_LIMIT_EXCEEDED" }) {
			return classifyLocalRateLimitExceededRetry(err)
		}
		var res transports.ClassifyErrorResult
		switch httpErr.StatusCode {
		case http.StatusRequestTimeout, http.StatusGatewayTimeout: // 408, 504
			res = transports.ClassifyErrorResult{IsRetryable: true, ModelGuidanceMessage: deadlineExceededMessage}
		case http.StatusTooManyRequests: // 429
			res = transports.ClassifyErrorResult{IsRetryable: true, ModelGuidanceMessage: resourceExhaustedMessage}
		case http.StatusInternalServerError: // 500
			if !evalMode {
				res = transports.ClassifyErrorResult{IsRetryable: true, ModelGuidanceMessage: internalErrorMessage}
			}
		case http.StatusBadGateway, http.StatusServiceUnavailable: // 502, 503
			res = transports.ClassifyErrorResult{IsRetryable: true, ModelGuidanceMessage: unavailableMessage}
		default:
			return transports.ClassifyErrorResult{}
		}
		if !res.IsRetryable {
			return res
		}
		if isMidStreamError(err) {
			return classifyLocalMidStreamRetry(err)
		}
		return applyLocalRetryDelay(err, res)
	}

	// Raw gRPC status.Status.
	if st, ok := status.FromError(err); ok && st.Code() != codes.OK && st.Code() != codes.Unknown {
		if transports.AllowsRateLimitExceededRetry(st.Code(), evalMode) &&
			hasErrorInfoReasonMatching(err, func(reason string) bool { return reason == "RATE_LIMIT_EXCEEDED" }) {
			return classifyLocalRateLimitExceededRetry(err)
		}
		msg, retryable := transports.ErrorCodeToMessageAndRetryable(st.Code(), evalMode)
		if !retryable {
			return transports.ClassifyErrorResult{}
		}
		if isMidStreamError(err) {
			return classifyLocalMidStreamRetry(err)
		}
		return applyLocalRetryDelay(err, transports.ClassifyErrorResult{
			IsRetryable:          true,
			ModelGuidanceMessage: msg,
		})
	}

	// Fallback transient network / plain-text 502 checks.
	if neterr.IsNetworkError(err) || transports.IsPlainText502Error(err) {
		if isMidStreamError(err) {
			return classifyLocalMidStreamRetry(err)
		}
		return applyLocalRetryDelay(err, transports.ClassifyErrorResult{
			IsRetryable:          true,
			ModelGuidanceMessage: unavailableMessage,
		})
	}

	return transports.ClassifyErrorResult{}
}

// extractUserErrorNumber mirrors the user_error_number extraction path of
// utils.GeneratorErrorToDetails (@0x1419cba00), utils.extractErrorNumberFromJSONDetails (@0x1419cb3a0),
// and utils.extractErrorNumberFromError (@0x1419cb500).
func extractUserErrorNumber(err error) string {
	if err == nil {
		return ""
	}
	if te, ok := transports.AsTransportError(err); ok {
		for cur := te; cur != nil; {
			if cur.ErrorInfo != nil {
				if num := cur.ErrorInfo.GetMetadata()["error_number"]; num != "" {
					return num
				}
			}
			cur, _ = transports.AsTransportError(cur.Cause)
		}
	}
	var httpErr *utils.HTTPError
	if errors.As(err, &httpErr) && httpErr != nil {
		if rpcStatus := rpcStatusFromBody(httpErr.Body); rpcStatus != nil {
			for _, detail := range rpcStatus.GetDetails() {
				if detail != nil && detail.GetTypeUrl() == "type.googleapis.com/google.rpc.ErrorInfo" {
					var info errdetails.ErrorInfo
					if err := detail.UnmarshalTo(&info); err == nil {
						if num := info.GetMetadata()["error_number"]; num != "" {
							return num
						}
					}
				}
			}
		}
	}
	if st, ok := status.FromError(err); ok {
		for _, detail := range st.Details() {
			if info, ok := detail.(*errdetails.ErrorInfo); ok {
				if num := info.GetMetadata()["error_number"]; num != "" {
					return num
				}
			}
		}
	}
	return ""
}

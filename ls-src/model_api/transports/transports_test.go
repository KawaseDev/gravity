package transports

import (
	"context"
	"errors"
	"fmt"
	"net/http"
	"testing"
	"time"

	"google.golang.org/genproto/googleapis/rpc/errdetails"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
	"google.golang.org/protobuf/types/known/durationpb"
)

func TestCallMetadataCloneReportAndContext(t *testing.T) {
	var reported TokenUsage
	m := CallMetadata{
		Model:     "gemini-2.5-pro",
		Project:   "proj-1",
		SessionID: "sess-1",
		RequestID: "req-1",
		Labels:    map[string]string{"a": "1"},
		Headers:   map[string]string{"X-Test": "v"},
		OnUsage:   func(u TokenUsage) { reported = u },
	}
	c := m.Clone()
	c.Labels["a"] = "2"
	c.Headers["X-Test"] = "v2"
	if m.Labels["a"] != "1" || m.Headers["X-Test"] != "v" {
		t.Fatalf("Clone did not deep-copy maps: %+v", m)
	}

	var empty CallMetadata
	ec := empty.Clone()
	if ec.Labels != nil || ec.Headers != nil {
		t.Fatalf("Clone on nil maps should keep nil: %+v", ec)
	}
	empty.ReportUsage(TokenUsage{InputTokens: 5}) // must not panic

	m.ReportUsage(TokenUsage{Model: "m", InputTokens: 10, OutputTokens: 20})
	if reported.InputTokens != 10 || reported.OutputTokens != 20 {
		t.Fatalf("ReportUsage got %+v", reported)
	}

	ctx := WithContext(context.Background(), m)
	got, ok := ctx.Value(callMetadataKey{}).(CallMetadata)
	if !ok || got.RequestID != "req-1" {
		t.Fatalf("WithContext stored %+v (ok=%v)", got, ok)
	}
}

func TestTransportErrorFormatting(t *testing.T) {
	var nilErr *TransportError
	if nilErr.Error() != "" {
		t.Fatalf("nil.Error() = %q", nilErr.Error())
	}

	cases := []struct {
		name string
		err  *TransportError
		want string
	}{
		{
			name: "code_http_msg",
			err:  &TransportError{Code: codes.Unavailable, HTTPStatus: 503, Message: "backend down"},
			want: "transport error (Unavailable, HTTP 503): backend down",
		},
		{
			name: "inferred_code_from_http_msg",
			err:  &TransportError{HTTPStatus: 429, Message: "slow down"},
			want: "transport error (ResourceExhausted, HTTP 429): slow down",
		},
		{
			name: "code_only_msg",
			err:  &TransportError{Code: codes.Internal, Message: "boom"},
			want: "transport error (Internal): boom",
		},
		{
			name: "unknown_http_msg",
			err:  &TransportError{HTTPStatus: 418, Message: "teapot"},
			want: "transport error (HTTP 418): teapot",
		},
		{
			name: "msg_only",
			err:  &TransportError{Message: "plain"},
			want: "plain",
		},
		{
			name: "msg_with_distinct_cause",
			err:  &TransportError{HTTPStatus: 502, Message: "bad gw", Cause: errors.New("eof")},
			want: "transport error (Unavailable, HTTP 502): bad gw: eof",
		},
		{
			name: "msg_with_identical_cause",
			err:  &TransportError{HTTPStatus: 502, Message: "eof", Cause: errors.New("eof")},
			want: "transport error (Unavailable, HTTP 502): eof",
		},
		{
			name: "empty_msg_with_cause",
			err:  &TransportError{HTTPStatus: 502, Cause: errors.New("inner")},
			want: "inner",
		},
		{
			name: "empty_msg_code_http",
			err:  &TransportError{HTTPStatus: 500},
			want: "transport error (Internal, HTTP 500)",
		},
		{
			name: "empty_msg_code_only",
			err:  &TransportError{Code: codes.DeadlineExceeded},
			want: "transport error (DeadlineExceeded)",
		},
		{
			name: "empty_msg_unknown_http",
			err:  &TransportError{HTTPStatus: 418},
			want: "transport error (HTTP 418)",
		},
		{
			name: "empty_all",
			err:  &TransportError{},
			want: "transport error",
		},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			if got := tc.err.Error(); got != tc.want {
				t.Fatalf("got %q, want %q", got, tc.want)
			}
		})
	}
}

func TestHTTPStatusToCanonicalCode(t *testing.T) {
	want := map[int]codes.Code{
		400: codes.InvalidArgument,
		401: codes.Unauthenticated,
		403: codes.PermissionDenied,
		404: codes.NotFound,
		408: codes.DeadlineExceeded,
		409: codes.Aborted,
		412: codes.FailedPrecondition,
		429: codes.ResourceExhausted,
		499: codes.Canceled,
		500: codes.Internal,
		501: codes.Unimplemented,
		502: codes.Unavailable,
		503: codes.Unavailable,
		504: codes.DeadlineExceeded,
		200: codes.Unknown,
		418: codes.Unknown,
		505: codes.Unknown,
	}
	for httpCode, wantCode := range want {
		if got := httpStatusToCanonicalCode(httpCode); got != wantCode {
			t.Errorf("httpStatusToCanonicalCode(%d) = %v, want %v", httpCode, got, wantCode)
		}
	}
}

func TestGRPCStatusDetailsRoundTrip(t *testing.T) {
	st, err := status.New(codes.ResourceExhausted, "rate limited").WithDetails(
		&errdetails.ErrorInfo{Reason: "RATE_LIMIT_EXCEEDED", Domain: "googleapis.com"},
		&errdetails.RetryInfo{RetryDelay: durationpb.New(15 * time.Second)},
	)
	if err != nil {
		t.Fatalf("WithDetails: %v", err)
	}
	grpcErr := st.Err()

	delay, ok := ExtractRetryDelay(grpcErr)
	if !ok || delay != 15*time.Second {
		t.Fatalf("ExtractRetryDelay = (%v, %v), want (15s, true)", delay, ok)
	}
	if !hasErrorInfoReason(grpcErr, "RATE_LIMIT_EXCEEDED") {
		t.Fatalf("hasErrorInfoReason returned false for gRPC status detail")
	}

	wrapped := &TransportError{HTTPStatus: 500, Cause: grpcErr}
	if reason := wrapped.ErrorInfoReason(); reason != "RATE_LIMIT_EXCEEDED" {
		t.Fatalf("wrapped.ErrorInfoReason() = %q", reason)
	}
	if d, ok := wrapped.RetryDelay(); !ok || d != 15*time.Second {
		t.Fatalf("wrapped.RetryDelay() = (%v, %v)", d, ok)
	}
}

func TestClassifyTransportStatusMatrix(t *testing.T) {
	// Non-TransportError -> unhandled
	if res, handled := ClassifyTransportStatus(errors.New("plain"), false, false, false); handled || res.IsRetryable {
		t.Fatalf("plain error: got (%+v, %v)", res, handled)
	}

	// Non-retryable 4xx (400, 401, 403, 404, 409, 412, 418, 499) -> handled=true, IsRetryable=false
	for _, sc := range []int{400, 401, 403, 404, 409, 412, 418, 499} {
		err := &TransportError{HTTPStatus: sc}
		res, handled := ClassifyTransportStatus(err, false, false, false)
		if !handled || res.IsRetryable {
			t.Errorf("HTTP %d: got (%+v, %v), want handled=true retryable=false", sc, res, handled)
		}
	}

	// Retryable 500 when evalMode=false, non-retryable when evalMode=true
	err500 := &TransportError{HTTPStatus: 500}
	if res, handled := ClassifyTransportStatus(err500, false, false, false); !handled || !res.IsRetryable || res.ModelGuidanceMessage != internalErrorMessage {
		t.Fatalf("HTTP 500 evalMode=false: got (%+v, %v)", res, handled)
	}
	if res, handled := ClassifyTransportStatus(err500, true, false, false); !handled || res.IsRetryable {
		t.Fatalf("HTTP 500 evalMode=true: got (%+v, %v)", res, handled)
	}

	// Mid-stream HTTP 500 in evalMode=true: retryable when strictMidStream=false, non-retryable when strictMidStream=true
	if res, handled := ClassifyTransportStatus(err500, true, false, true); !handled || !res.IsRetryable || res.ModelGuidanceMessage != midStreamInterruptedMessage {
		t.Fatalf("midstream HTTP 500 evalMode=true strict=false: got (%+v, %v)", res, handled)
	}
	if res, handled := ClassifyTransportStatus(err500, true, true, true); !handled || res.IsRetryable {
		t.Fatalf("midstream HTTP 500 evalMode=true strict=true: got (%+v, %v)", res, handled)
	}

	// RetryDelay boundary: 4m allowed, >4m cancels retry
	err4m := &TransportError{
		HTTPStatus: 429,
		RetryInfo:  &errdetails.RetryInfo{RetryDelay: durationpb.New(4 * time.Minute)},
	}
	if res, handled := ClassifyTransportStatus(err4m, false, false, false); !handled || !res.IsRetryable || res.MinimumSleepDuration != 4*time.Minute {
		t.Fatalf("4m retry delay: got (%+v, %v)", res, handled)
	}
	errOver4m := &TransportError{
		HTTPStatus: 429,
		RetryInfo:  &errdetails.RetryInfo{RetryDelay: durationpb.New(4*time.Minute + time.Nanosecond)},
	}
	if res, handled := ClassifyTransportStatus(errOver4m, false, false, false); !handled || res.IsRetryable || res.MinimumSleepDuration != 0 {
		t.Fatalf(">4m retry delay: got (%+v, %v)", res, handled)
	}

	// RATE_LIMIT_EXCEEDED override
	errRL := &TransportError{
		Code:      codes.Unknown,
		ErrorInfo: &errdetails.ErrorInfo{Reason: "RATE_LIMIT_EXCEEDED"},
	}
	if res, handled := ClassifyTransportStatus(errRL, false, false, false); !handled || !res.IsRetryable || res.ModelGuidanceMessage != resourceExhaustedMessage {
		t.Fatalf("RATE_LIMIT_EXCEEDED: got (%+v, %v)", res, handled)
	}

	// Unknown code with HTTP 200 -> unhandled (falls through to network error)
	if res, handled := ClassifyTransportStatus(&TransportError{HTTPStatus: 200}, false, false, false); handled || res.IsRetryable {
		t.Fatalf("HTTP 200 unknown: got (%+v, %v)", res, handled)
	}
	// Unknown code with HTTP 505 -> handled=true, non-retryable
	if res, handled := ClassifyTransportStatus(&TransportError{HTTPStatus: 505}, false, false, false); !handled || res.IsRetryable {
		t.Fatalf("HTTP 505 unknown: got (%+v, %v)", res, handled)
	}
}

func TestMarkMidStreamAndCapacityRetryPolicy(t *testing.T) {
	if MarkMidStream(nil) != nil {
		t.Fatal("MarkMidStream(nil) != nil")
	}
	var typedNil *TransportError
	if MarkMidStream(typedNil) != nil {
		t.Fatal("MarkMidStream(typed nil) != nil")
	}
	base := errors.New("drop")
	marked := MarkMidStream(base)
	if !IsMidStreamError(marked) {
		t.Fatal("IsMidStreamError should be true")
	}
	if MarkMidStream(marked) != marked {
		t.Fatal("MarkMidStream should not double-wrap")
	}

	if WithCapacityRetryAllowed(nil) != nil {
		t.Fatal("WithCapacityRetryAllowed(nil) != nil")
	}
	capErr := WithCapacityRetryAllowed(base)
	var pol CapacityRetryPolicy
	if !errors.As(capErr, &pol) || !pol.ShouldRetryModelCapacityExhausted() {
		t.Fatal("WithCapacityRetryAllowed should satisfy CapacityRetryPolicy")
	}
	if WithCapacityRetryAllowed(capErr) != capErr {
		t.Fatal("WithCapacityRetryAllowed should not double-wrap")
	}
}

func TestQuotaAnd502AndEnvelopeHelpers(t *testing.T) {
	if !IsHardBillingOrSpendCapReason("PREPAID_BALANCE_EXHAUSTED") || IsHardBillingOrSpendCapReason("RATE_LIMIT_EXCEEDED") {
		t.Fatal("IsHardBillingOrSpendCapReason mismatch")
	}
	if !IsHardQuotaStatus(http.StatusPaymentRequired, "") || !IsHardQuotaStatus(http.StatusTooManyRequests, "exceeded PER DAY limit") || IsHardQuotaStatus(http.StatusTooManyRequests, "burst") {
		t.Fatal("IsHardQuotaStatus mismatch")
	}
	if !HasTransportHardQuotaStatus(&TransportError{HTTPStatus: 402}) {
		t.Fatal("HasTransportHardQuotaStatus 402 failed")
	}
	if !HasTransportHardQuotaStatus(&TransportError{HTTPStatus: 429, Message: "Individual Quota Reached"}) {
		t.Fatal("HasTransportHardQuotaStatus 429 failed")
	}
	if !IsGeminiAPIHardQuotaError(errors.New("RESOURCE_EXHAUSTED: see https://ai.studio/billing")) {
		t.Fatal("IsGeminiAPIHardQuotaError failed")
	}
	if IsGeminiAPIHardQuotaError(errors.New("RESOURCE_EXHAUSTED: see https://ai.google.dev/gemini-api/docs/rate-limits")) {
		t.Fatal("IsGeminiAPIHardQuotaError should not match rate-limits doc link")
	}
	if !isGeminiAPIQuotaError(errors.New("RESOURCE_EXHAUSTED: see https://ai.google.dev/gemini-api/docs/rate-limits"), true) {
		t.Fatal("isGeminiAPIQuotaError(true) should match rate-limits doc link")
	}
	if !IsPlainText502Error(errors.New("502 Bad Gateway")) || IsPlainText502Error(errors.New("503 Service Unavailable")) {
		t.Fatal("IsPlainText502Error mismatch")
	}
	if !IsIncompleteEnvelopeUnexpectedEOF(errors.New("incomplete envelope: unexpected EOF")) {
		t.Fatal("IsIncompleteEnvelopeUnexpectedEOF plain failed")
	}
	if !IsIncompleteEnvelopeUnexpectedEOF(&TransportError{HTTPStatus: 400, Message: "incomplete envelope: unexpected EOF"}) {
		t.Fatal("IsIncompleteEnvelopeUnexpectedEOF HTTP 400 failed")
	}
	if IsIncompleteEnvelopeUnexpectedEOF(&TransportError{HTTPStatus: 500, Message: "incomplete envelope: unexpected EOF"}) {
		t.Fatal("IsIncompleteEnvelopeUnexpectedEOF HTTP 500 should be false")
	}
	if got := (&TransportError{Cause: fmt.Errorf("wrap: %w", context.DeadlineExceeded)}).CanonicalCode(); got != codes.DeadlineExceeded {
		t.Fatalf("CanonicalCode(DeadlineExceeded) = %v", got)
	}
}

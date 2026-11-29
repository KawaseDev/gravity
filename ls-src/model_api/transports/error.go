package transports

import (
	"context"
	"errors"
	"fmt"
	"net/http"
	"time"

	"google.golang.org/genproto/googleapis/rpc/errdetails"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

// TransportError represents a normalized model-API transport error carrying gRPC canonical code,
// HTTP status code, message, structured Google RPC error details, mid-stream state, and wrapped cause.
// Exact layout from binary type table (@0x14a72a3a8, size=72).
type TransportError struct {
	Code        codes.Code
	HTTPStatus  int
	Message     string
	RetryInfo   *errdetails.RetryInfo
	ErrorInfo   *errdetails.ErrorInfo
	IsMidStream bool
	Cause       error
}

// orig: google3/third_party/jetski/model_api/transports/transports.(*TransportError).Error @0x141686860 pclntab_size=1440 conf=high
func (e *TransportError) Error() string {
	if e == nil {
		return ""
	}
	code := e.Code
	if (code == codes.OK || code == codes.Unknown) && e.HTTPStatus > 0 {
		code = httpStatusToCanonicalCode(e.HTTPStatus)
	}
	if e.Message != "" {
		var msg string
		switch {
		case code != codes.OK && code != codes.Unknown && e.HTTPStatus > 0:
			msg = fmt.Sprintf("transport error (%s, HTTP %d): %s", code, e.HTTPStatus, e.Message)
		case code != codes.OK && code != codes.Unknown:
			msg = fmt.Sprintf("transport error (%s): %s", code, e.Message)
		case e.HTTPStatus > 0:
			msg = fmt.Sprintf("transport error (HTTP %d): %s", e.HTTPStatus, e.Message)
		default:
			msg = e.Message
		}
		if e.Cause != nil {
			if causeMsg := e.Cause.Error(); causeMsg != "" && causeMsg != e.Message {
				return msg + ": " + causeMsg
			}
		}
		return msg
	}
	if e.Cause != nil {
		return e.Cause.Error()
	}
	switch {
	case code != codes.OK && code != codes.Unknown && e.HTTPStatus > 0:
		return fmt.Sprintf("transport error (%s, HTTP %d)", code, e.HTTPStatus)
	case code != codes.OK && code != codes.Unknown:
		return fmt.Sprintf("transport error (%s)", code)
	case e.HTTPStatus > 0:
		return fmt.Sprintf("transport error (HTTP %d)", e.HTTPStatus)
	default:
		return "transport error"
	}
}

// orig: google3/third_party/jetski/model_api/transports/transports.(*TransportError).Unwrap @0x141686e00 pclntab_size=32 conf=high
func (e *TransportError) Unwrap() error {
	if e == nil {
		return nil
	}
	return e.Cause
}

// orig: google3/third_party/jetski/model_api/transports/transports.(*TransportError).CanonicalCode @0x141686e20 pclntab_size=672 conf=high
func (e *TransportError) CanonicalCode() codes.Code {
	if e == nil {
		return codes.OK
	}
	for cur := e; cur != nil; {
		if cur.Code != codes.OK && cur.Code != codes.Unknown {
			return cur.Code
		}
		if cur.HTTPStatus >= http.StatusBadRequest {
			return httpStatusToCanonicalCode(cur.HTTPStatus)
		}
		cur, _ = AsTransportError(cur.Cause)
	}
	if e.Cause != nil {
		if errors.Is(e.Cause, context.Canceled) {
			return codes.Canceled
		}
		if errors.Is(e.Cause, context.DeadlineExceeded) {
			return codes.DeadlineExceeded
		}
		if st, ok := status.FromError(e.Cause); ok {
			return st.Code()
		}
	}
	return codes.Unknown
}

// orig: google3/third_party/jetski/model_api/transports/transports.(*TransportError).RetryDelay @0x1416870c0 pclntab_size=256 conf=high
func (e *TransportError) RetryDelay() (time.Duration, bool) {
	if e == nil {
		return 0, false
	}
	for cur := e; cur != nil; {
		if cur.RetryInfo != nil && cur.RetryInfo.GetRetryDelay() != nil {
			return cur.RetryInfo.GetRetryDelay().AsDuration(), true
		}
		cur, _ = AsTransportError(cur.Cause)
	}
	_, retryInfo := extractStatusDetails(e.Cause)
	if retryInfo != nil && retryInfo.GetRetryDelay() != nil {
		return retryInfo.GetRetryDelay().AsDuration(), true
	}
	return 0, false
}

// orig: google3/third_party/jetski/model_api/transports/transports.(*TransportError).ErrorInfoReason @0x1416871c0 pclntab_size=256 conf=high
func (e *TransportError) ErrorInfoReason() string {
	if e == nil {
		return ""
	}
	for cur := e; cur != nil; {
		if cur.ErrorInfo != nil && cur.ErrorInfo.GetReason() != "" {
			return cur.ErrorInfo.GetReason()
		}
		cur, _ = AsTransportError(cur.Cause)
	}
	errorInfo, _ := extractStatusDetails(e.Cause)
	if errorInfo != nil {
		return errorInfo.GetReason()
	}
	return ""
}

// orig: google3/third_party/jetski/model_api/transports/transports.(*TransportError).HTTPStatusCode @0x1416872c0 pclntab_size=224 conf=high
func (e *TransportError) HTTPStatusCode() int {
	if e == nil {
		return 0
	}
	if e.HTTPStatus >= http.StatusBadRequest {
		return e.HTTPStatus
	}
	if inner, ok := AsTransportError(e.Cause); ok {
		if code := inner.HTTPStatusCode(); code > 0 {
			return code
		}
	}
	return e.HTTPStatus
}

// orig: google3/third_party/jetski/model_api/transports/transports.(*TransportError).IsMidStreamError @0x1416873a0 pclntab_size=96 conf=high
func (e *TransportError) IsMidStreamError() bool {
	if e == nil {
		return false
	}
	if e.IsMidStream {
		return true
	}
	return IsMidStreamError(e.Cause)
}

// orig: google3/third_party/jetski/model_api/transports/transports.AsTransportError @inlined(error.go:198) pclntab_size=0 conf=high
func AsTransportError(err error) (*TransportError, bool) {
	var te *TransportError
	if errors.As(err, &te) && te != nil {
		return te, true
	}
	return nil, false
}

// orig: google3/third_party/jetski/model_api/transports/transports.IsMidStreamError @0x141687400 pclntab_size=192 conf=high
func IsMidStreamError(err error) bool {
	te, ok := AsTransportError(err)
	if !ok {
		return false
	}
	return te.IsMidStreamError()
}

// orig: google3/third_party/jetski/model_api/transports/transports.MarkMidStream @0x1416874c0 pclntab_size=256 conf=high
func MarkMidStream(err error) error {
	if err == nil {
		return nil
	}
	if te, ok := err.(*TransportError); ok && te == nil {
		return nil
	}
	if IsMidStreamError(err) {
		return err
	}
	return &TransportError{
		IsMidStream: true,
		Cause:       err,
	}
}

// orig: google3/third_party/jetski/model_api/transports/transports.extractStatusDetails @0x1416875c0 pclntab_size=288 conf=high
func extractStatusDetails(err error) (*errdetails.ErrorInfo, *errdetails.RetryInfo) {
	if err == nil {
		return nil, nil
	}
	st, ok := status.FromError(err)
	if !ok {
		return nil, nil
	}
	var errInfo *errdetails.ErrorInfo
	var retryInfo *errdetails.RetryInfo
	for _, detail := range st.Details() {
		switch d := detail.(type) {
		case *errdetails.RetryInfo:
			if retryInfo == nil {
				retryInfo = d
			}
		case *errdetails.ErrorInfo:
			if errInfo == nil {
				errInfo = d
			}
		}
	}
	return errInfo, retryInfo
}

// orig: google3/third_party/jetski/model_api/transports/transports.httpStatusToCanonicalCode @inlined(error.go:260) pclntab_size=0 conf=high
func httpStatusToCanonicalCode(statusCode int) codes.Code {
	switch statusCode {
	case http.StatusBadRequest: // 400
		return codes.InvalidArgument
	case http.StatusUnauthorized: // 401
		return codes.Unauthenticated
	case http.StatusForbidden: // 403
		return codes.PermissionDenied
	case http.StatusNotFound: // 404
		return codes.NotFound
	case http.StatusRequestTimeout, http.StatusGatewayTimeout: // 408, 504
		return codes.DeadlineExceeded
	case http.StatusConflict: // 409
		return codes.Aborted
	case http.StatusPreconditionFailed: // 412
		return codes.FailedPrecondition
	case http.StatusTooManyRequests: // 429
		return codes.ResourceExhausted
	case 499: // Client Closed Request
		return codes.Canceled
	case http.StatusInternalServerError: // 500
		return codes.Internal
	case http.StatusNotImplemented: // 501
		return codes.Unimplemented
	case http.StatusBadGateway, http.StatusServiceUnavailable: // 502, 503
		return codes.Unavailable
	default:
		return codes.Unknown
	}
}

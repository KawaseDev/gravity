package clearcut

import (
	"context"
	"errors"
	"fmt"
	"net/http"
	"net/url"
	"reflect"
	"strings"
	"syscall"
)

const (
	maxErrorChainDepth    = 8
	maxMultiUnwrapEntries = 8
)

// orig: google3/wireless/android/play/playlog/go/clearcut.formatSyscallErrno (inlined in formatErrorTypeChain @0x141db7d13,0x141db7e4f) conf=high
func formatSyscallErrno(errno syscall.Errno) string {
	return fmt.Sprintf("syscall.Errno(%d)", uintptr(errno))
}

// orig: google3/wireless/android/play/playlog/go/clearcut.formatErrorTypeChain @0x141db7ce0 pclntab_size=1312 conf=high
func formatErrorTypeChain(err error, depth int) string {
	if err == nil {
		return "<nil>"
	}
	if errno, ok := err.(syscall.Errno); ok {
		return formatSyscallErrno(errno)
	}
	typeName := reflect.TypeOf(err).String()
	if v := reflect.ValueOf(err); v.Kind() == reflect.Pointer && v.IsNil() {
		return typeName
	}
	if depth >= maxErrorChainDepth {
		return typeName + " -> <truncated>"
	}
	if multi, ok := err.(interface{ Unwrap() []error }); ok {
		errs := multi.Unwrap()
		if len(errs) == 0 {
			return typeName
		}
		limit := len(errs)
		if limit > maxMultiUnwrapEntries {
			limit = maxMultiUnwrapEntries
		}
		parts := make([]string, limit)
		for i := 0; i < limit; i++ {
			parts[i] = formatErrorTypeChain(errs[i], depth+1)
		}
		trunc := ""
		if len(errs) > maxMultiUnwrapEntries {
			trunc = ", <truncated>"
		}
		return typeName + " -> [" + strings.Join(parts, ", ") + trunc + "]"
	}
	if single, ok := err.(interface{ Unwrap() error }); ok {
		if unwrapped := single.Unwrap(); unwrapped != nil {
			return typeName + " -> " + formatErrorTypeChain(unwrapped, depth+1)
		}
	}
	return typeName
}

// orig: google3/wireless/android/play/playlog/go/clearcut.resolveErrorTypeName (inlined in translateHTTPClientDoError @0x141db85e0) conf=high
func resolveErrorTypeName(eventType uploadEventType, innerErr error) string {
	if eventType != uploadEventRetryableUninstrumentedError {
		return ""
	}
	return formatErrorTypeChain(innerErr, 0)
}

// orig: google3/wireless/android/play/playlog/go/clearcut.translateHTTPClientDoError @0x141db8200 pclntab_size=1216 conf=high
func translateHTTPClientDoError(err error) (uploadEventType, RecordBatchStatusDetail, string) {
	var urlErr *url.Error
	if !errors.As(err, &urlErr) {
		return uploadEventRetryableHTTPClientInvalidErrorType,
			RecordBatchStatusDetailRetryableHTTPClientInvalidErrorType,
			formatErrorTypeChain(err, 0)
	}
	if urlErr == nil || urlErr.Err == nil {
		return uploadEventRetryableUninstrumentedError,
			RecordBatchStatusDetailRetryableUninstrumentedError,
			"<nil>"
	}
	if v := reflect.ValueOf(urlErr.Err); v.Kind() == reflect.Pointer && v.IsNil() {
		return uploadEventRetryableUninstrumentedError,
			RecordBatchStatusDetailRetryableUninstrumentedError,
			reflect.TypeOf(urlErr.Err).String()
	}

	errMsg := urlErr.Err.Error()
	isTimeout := false
	if te, ok := urlErr.Err.(interface{ Timeout() bool }); ok && te.Timeout() {
		isTimeout = true
	} else if errors.Is(urlErr.Err, context.DeadlineExceeded) {
		isTimeout = true
	}

	var eventType uploadEventType
	var detail RecordBatchStatusDetail
	switch {
	case isTimeout:
		eventType = uploadEventRetryableHTTPTimeout
		detail = RecordBatchStatusDetailRetryableHTTPTimeout
	case errMsg == "stopped after 10 redirects":
		eventType = uploadEventRetryableHTTPTooManyRedirects
		detail = RecordBatchStatusDetailRetryableHTTPTooManyRedirects
	case errors.Is(urlErr.Err, http.ErrSchemeMismatch) || errMsg == "net/http: TLS handshake failure":
		eventType = uploadEventRetryableTLSFailure
		detail = RecordBatchStatusDetailRetryableTLSFailure
	case strings.HasPrefix(errMsg, "failed to parse Location header") ||
		errMsg == "http: nil Request.URL" ||
		errMsg == "http: Request.RequestURI can't be set in client requests" ||
		errMsg == "RequestURI can't be set":
		eventType = uploadEventRetryableClientFailedHTTPRequestConstruction
		detail = RecordBatchStatusDetailRetryableClientFailedHTTPRequestConstruct
	case errMsg == "http: server closed idle connection" ||
		strings.HasPrefix(errMsg, "http: RoundTripper implementation"):
		eventType = uploadEventRetryable
		detail = RecordBatchStatusDetailRetryableHTTP
	default:
		eventType = uploadEventRetryableUninstrumentedError
		detail = RecordBatchStatusDetailRetryableUninstrumentedError
	}

	return eventType, detail, resolveErrorTypeName(eventType, urlErr.Err)
}

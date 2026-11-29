package ccpahttp

import (
	"bufio"
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"strings"
	"sync"
	"time"

	"google.golang.org/protobuf/encoding/protojson"
	"google.golang.org/protobuf/proto"

	"lsrestored/cortex/utils"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	"lsrestored/model_api/transports"
)

const (
	sseInitialBufSize = 1024              // 0x400
	sseMaxBufSize     = 256 * 1024 * 1024 // 0x10000000 (256 MiB)
)

// idleTimeoutReadCloser wraps an HTTP response body with a per-Read idle timer backed
// by a context.WithCancelCause cancellation so stalled streams surface DeadlineExceeded.
// Exact layout from binary type table (@0x14a83a288, size=112).
type idleTimeoutReadCloser struct {
	rc          io.ReadCloser
	parentCtx   context.Context
	streamCtx   context.Context
	cancel      context.CancelCauseFunc
	mu          sync.Mutex
	timer       *time.Timer
	closed      bool
	closeOnce   sync.Once
	closeErr    error
	idleTimeout time.Duration
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.(*idleTimeoutReadCloser).Read @0x142574ba0 pclntab_size=640 conf=high
func (r *idleTimeoutReadCloser) Read(p []byte) (int, error) {
	r.mu.Lock()
	if !r.closed && r.timer != nil {
		r.timer.Reset(r.idleTimeout)
	}
	r.mu.Unlock()

	n, err := r.rc.Read(p)

	r.mu.Lock()
	if r.timer != nil {
		r.timer.Stop()
	}
	r.mu.Unlock()

	if err != nil && !errors.Is(err, io.EOF) && r.parentCtx.Err() == nil {
		if cause := context.Cause(r.streamCtx); errors.Is(cause, context.DeadlineExceeded) {
			return n, cause
		}
	}
	return n, err
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.(*idleTimeoutReadCloser).Close @0x142574e20 pclntab_size=256 conf=high
func (r *idleTimeoutReadCloser) Close() error {
	r.mu.Lock()
	r.closed = true
	if r.timer != nil {
		r.timer.Stop()
	}
	r.mu.Unlock()

	r.cancel(nil)
	// Folded closure (*idleTimeoutReadCloser).Close.func1 @0x14257a860 (pclntab_size=96).
	r.closeOnce.Do(func() {
		r.closeErr = r.rc.Close()
	})
	return r.closeErr
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.sendStreamRequestWithIdleTimeout @0x142574f20 pclntab_size=1600 conf=high
func sendStreamRequestWithIdleTimeout(client *http.Client, req *http.Request, idleTimeout time.Duration) (*http.Response, error) {
	if idleTimeout <= 0 {
		resp, err := client.Do(req)
		if err != nil {
			return nil, fmt.Errorf("request failed: %w", err)
		}
		return resp, nil
	}

	parentCtx := req.Context()
	streamCtx, cancel := context.WithCancelCause(parentCtx)
	streamReq := req.WithContext(streamCtx)
	timeoutErr := fmt.Errorf("stream idle timeout (%v): %w", idleTimeout, context.DeadlineExceeded)
	// Folded closure sendStreamRequestWithIdleTimeout.func1 @0x14257a8c0 (pclntab_size=64).
	timer := time.AfterFunc(idleTimeout, func() {
		cancel(timeoutErr)
	})

	resp, err := client.Do(streamReq)
	timer.Stop()
	if err != nil {
		cause := context.Cause(streamCtx)
		cancel(nil)
		if parentCtx.Err() == nil && errors.Is(cause, context.DeadlineExceeded) {
			return nil, fmt.Errorf("request failed: %w", cause)
		}
		return nil, fmt.Errorf("request failed: %w", err)
	}

	resp.Body = &idleTimeoutReadCloser{
		rc:          resp.Body,
		parentCtx:   parentCtx,
		streamCtx:   streamCtx,
		cancel:      cancel,
		timer:       timer,
		idleTimeout: idleTimeout,
	}
	return resp, nil
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.httpErrorFromResponse @0x142575560 pclntab_size=1184 conf=high
func httpErrorFromResponse(resp *http.Response, body []byte) *utils.HTTPError {
	return &utils.HTTPError{
		StatusCode: resp.StatusCode,
		Body:       string(body),
		Response: &http.Response{
			Status:     resp.Status,
			StatusCode: resp.StatusCode,
			Header:     resp.Header.Clone(),
		},
		SherlogLink: resp.Header.Get("X-Goog-Sherlog-Link"),
		TraceID:     resp.Header.Get("X-Cloudaicompanion-Trace-Id"),
	}
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.dropCR @0x142575a00 pclntab_size=32 conf=high
func dropCR(data []byte) []byte {
	if len(data) > 0 && data[len(data)-1] == '\r' {
		return data[:len(data)-1]
	}
	return data
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.parseSSEBlock @0x142575a20 pclntab_size=832 conf=high
func parseSSEBlock(block string) (event, data string) {
	lines := strings.Split(block, "\n")
	var dataLines []string
	for _, line := range lines {
		line = strings.TrimSuffix(line, "\r")
		if strings.HasPrefix(line, "event:") {
			event = strings.TrimSpace(strings.TrimPrefix(line, "event:"))
		} else if strings.HasPrefix(line, "data:") {
			dataLines = append(dataLines, strings.TrimSpace(strings.TrimPrefix(line, "data:")))
		}
	}
	return event, strings.Join(dataLines, "\n")
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.newSSESplitFunc @inlined(sse.go) pclntab_size=0 conf=high
func newSSESplitFunc() bufio.SplitFunc {
	scanned := 0
	// Folded closure newSSESplitFunc.func1 @0x14257a900 (pclntab_size=672).
	return func(data []byte, atEOF bool) (advance int, token []byte, err error) {
		if atEOF && len(data) == 0 {
			scanned = 0
			return 0, nil, nil
		}
		start := scanned
		if start > len(data) {
			start = len(data)
		}
		search := start - 3
		if search < 0 {
			search = 0
		}
		for search < len(data) {
			rel := bytes.IndexByte(data[search:], '\n')
			if rel < 0 {
				break
			}
			i := search + rel
			if i > 0 && data[i-1] == '\r' && i+2 < len(data) && data[i+1] == '\r' && data[i+2] == '\n' {
				scanned = 0
				return i + 3, dropCR(data[:i-1]), nil
			}
			if i+1 < len(data) && data[i+1] == '\n' {
				scanned = 0
				return i + 2, dropCR(data[:i]), nil
			}
			search = i + 1
		}
		if atEOF {
			scanned = 0
			return len(data), dropCR(data), nil
		}
		scanned = len(data)
		return 0, nil, nil
	}
}

// sseReceiver implements transports.ProtoReceiver[*v1internalpb.GenerateContentResponse]
// over an HTTP SSE response stream.
// Exact layout from binary type table (@0x14a7b1be8, size=80).
type sseReceiver struct {
	scanner       *bufio.Scanner
	rc            io.ReadCloser
	header        http.Header
	wrapErr       func(error, bool) error
	closeOnce     sync.Once
	closeErr      error
	receivedChunk bool
	done          bool
}

var _ transports.ProtoReceiver[*v1internalpb.GenerateContentResponse] = (*sseReceiver)(nil)

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.newSSEReceiver @0x142575d60 pclntab_size=1344 conf=high
func newSSEReceiver(resp *http.Response, wrapErr func(error, bool) error) *sseReceiver {
	scanner := bufio.NewScanner(resp.Body)
	scanner.Buffer(make([]byte, sseInitialBufSize), sseMaxBufSize)
	scanner.Split(newSSESplitFunc())
	return &sseReceiver{
		scanner: scanner,
		rc:      resp.Body,
		header:  resp.Header.Clone(),
		wrapErr: wrapErr,
	}
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.(*sseReceiver).Header @0x1425762a0 pclntab_size=32 conf=high
func (r *sseReceiver) Header() http.Header {
	return r.header
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.(*sseReceiver).Close @0x1425762c0 pclntab_size=96 conf=high
func (r *sseReceiver) Close() error {
	// Folded closure (*sseReceiver).Close.func1 @0x14257aba0 (pclntab_size=96).
	r.closeOnce.Do(func() {
		if r.rc != nil {
			r.closeErr = r.rc.Close()
		}
	})
	return r.closeErr
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.(*sseReceiver).wrap @inlined(sse.go) pclntab_size=0 conf=high
func (r *sseReceiver) wrap(err error, midStream bool) error {
	if err != nil && r.wrapErr != nil {
		return r.wrapErr(err, midStream)
	}
	return err
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.(*sseReceiver).Recv @0x142576320 pclntab_size=2016 conf=high
func (r *sseReceiver) Recv() (*v1internalpb.GenerateContentResponse, error) {
	if r.done {
		return nil, io.EOF
	}
	for r.scanner.Scan() {
		if r.scanner.Err() != nil {
			break
		}
		block := r.scanner.Text()
		if block == "" {
			continue
		}
		event, data := parseSSEBlock(block)
		if data == "" && event == "" {
			trimmed := strings.TrimSpace(block)
			if len(trimmed) > 0 && trimmed[0] == '{' {
				var inBand struct {
					Error struct {
						Code    int    `json:"code"`
						Message string `json:"message"`
						Status  string `json:"status"`
					} `json:"error"`
				}
				if err := json.Unmarshal([]byte(trimmed), &inBand); err != nil {
					r.done = true
					_ = r.Close()
					return nil, r.wrap(fmt.Errorf("decoding in-band SSE JSON error: %w", err), r.receivedChunk)
				}
				if inBand.Error.Message != "" || inBand.Error.Code != 0 || inBand.Error.Status != "" {
					r.done = true
					_ = r.Close()
					return nil, r.wrap(&utils.HTTPError{
						StatusCode:  inBand.Error.Code,
						Body:        block,
						SherlogLink: r.header.Get("X-Goog-Sherlog-Link"),
						TraceID:     r.header.Get("X-Cloudaicompanion-Trace-Id"),
						IsMidStream: r.receivedChunk,
					}, r.receivedChunk)
				}
			}
		}
		if data == "" {
			continue
		}
		resp := &v1internalpb.GenerateContentResponse{}
		if err := (protojson.UnmarshalOptions{DiscardUnknown: true}).Unmarshal([]byte(data), resp); err != nil {
			r.done = true
			_ = r.Close()
			return nil, r.wrap(fmt.Errorf("decoding CCPA SSE response: %w", err), r.receivedChunk)
		}
		if proto.Size(resp) == 0 {
			continue
		}
		r.receivedChunk = true
		return resp, nil
	}

	r.done = true
	_ = r.Close()
	if err := r.scanner.Err(); err != nil {
		wrapped := fmt.Errorf("stream reading error: %w", err)
		isMidStream := r.receivedChunk && !errors.Is(err, context.Canceled)
		if isMidStream {
			wrapped = midStreamError{error: wrapped}
		}
		return nil, r.wrap(wrapped, isMidStream)
	}
	return nil, io.EOF
}

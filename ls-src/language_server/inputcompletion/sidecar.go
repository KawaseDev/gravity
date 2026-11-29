package inputcompletion

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net"
	"net/http"
	"strconv"
	"time"

	loggingpb "lsrestored/gen/devtools/ai/flow/autocomplete/logging_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
)

const (
	sidecarName      = "input-completion/completer"
	requestTimeout   = 2 * time.Second
	maxResponseBytes = 16 << 10
)

// ErrNoSidecar is returned when the input completion sidecar is not running or
// refuses loopback connections, signalling callers to fall back to the built-in
// autocomplete engine.
// UNCERTAIN(exact exported identifier name is stripped from binary; sentinel error global @0x14c757530 has exact message "no input completion sidecar")
var ErrNoSidecar = errors.New("no input completion sidecar")

// Sidecars locates a running local sidecar HTTP endpoint by name.
// Mirrors inputcompletion.Sidecars (@0x149ee4360, implemented by
// *sidecars.SidecarManager via itab @0x14a9d8210).
type Sidecars interface {
	RunningEndpoint(name string) (port int, token string, ok bool)
}

var (
	// httpClient mirrors the global *http.Client @0x14c751d48 -> @0x14c7c0570.
	// Redirects are disabled (CheckRedirect returns http.ErrUseLastResponse) and
	// Transport is initialized in init() with Proxy cleared to prevent proxy
	// interception or token leakage on loopback calls.
	httpClient = &http.Client{
		CheckRedirect: func(*http.Request, []*http.Request) error {
			return http.ErrUseLastResponse
		},
	}

	// Rate-limited loggers mirroring rate.Sometimes globals @0x14c7c7540 and
	// @0x14c7c7500 (both configured with Interval: time.Minute).
	notListeningLog = rateSometimes{Interval: time.Minute}
	failureLog      = rateSometimes{Interval: time.Minute}
)

// orig: google3/third_party/jetski/language_server/inputcompletion/inputcompletion.init @0x1437b3300 pclntab_size=160 conf=high
// Folded compiler artifact: init.func1 @0x1437b46c0 pclntab_size=32 (httpClient.CheckRedirect returning http.ErrUseLastResponse).
// Inlined callee: google3/third_party/jetski/transport/transport.DefaultTransportNoProxy.
func init() {
	httpClient.Transport = defaultTransportNoProxy()
}

// request mirrors inputcompletion.request (@0x14a4b3488, size=56).
type request struct {
	CompletionID string `json:"completionId"`
	CascadeID    string `json:"cascadeId"`
	Content      string `json:"content"`
	Cursor       int32  `json:"cursor"`
}

// response mirrors inputcompletion.response (@0x14a68d338, size=56).
type response struct {
	StartOffset        int32   `json:"startOffset"`
	EndOffset          int32   `json:"endOffset"`
	Replacement        string  `json:"replacement"`
	ModelID            string  `json:"modelId"`
	ModelLatencyMicros int64   `json:"modelLatencyMicros"`
	Probability        float64 `json:"probability"`
}

// orig: google3/third_party/jetski/language_server/inputcompletion/inputcompletion.Complete @0x1437b33a0 pclntab_size=736 conf=high
// Folded compiler artifacts:
//   - Complete.func1 @0x1437b47e0 pclntab_size=256 (rate-limited InfoContextf when sidecar refuses dial)
//   - Complete.func2 @0x1437b46e0 pclntab_size=256 (rate-limited WarningContextf on sidecar failure)
//
// Inlined callee: google3/third_party/jetski/language_server/inputcompletion/inputcompletion.notListening.
func Complete(ctx context.Context, sidecars Sidecars, req *lspb.GetInputCompletionRequest) (*lspb.GetInputCompletionResponse, *loggingpb.LogEntry, error) {
	port, token, ok := sidecars.RunningEndpoint(sidecarName)
	if !ok {
		return nil, nil, ErrNoSidecar
	}

	resp, entry, err := complete(ctx, port, token, req)
	if err == nil {
		return resp, entry, nil
	}
	if ctx.Err() != nil {
		return nil, nil, err
	}
	if notListening(err) {
		notListeningLog.Do(func() {
			log.InfoContextf(ctx, "Input completion sidecar %q doesn't accept connections, using the built-in engine: %v", sidecarName, err)
		})
		return nil, nil, ErrNoSidecar
	}

	failureLog.Do(func() {
		log.WarningContextf(ctx, "Input completion sidecar %q failed: %v", sidecarName, err)
	})
	return nil, nil, fmt.Errorf("input completion sidecar %q: %w", sidecarName, err)
}

// notListening mirrors google3/third_party/jetski/language_server/inputcompletion/inputcompletion.notListening,
// which was inlined into Complete @0x1437b3469..0x1437b34c4.
func notListening(err error) bool {
	var opErr *net.OpError
	return errors.As(err, &opErr) && opErr.Op == "dial"
}

// orig: google3/third_party/jetski/language_server/inputcompletion/inputcompletion.complete @0x1437b3680 pclntab_size=4160 conf=high
// Folded compiler artifact: complete.deferwrap1 @0x1437b48e0 pclntab_size=64 (deferred httpResp.Body.Close).
func complete(ctx context.Context, port int, token string, req *lspb.GetInputCompletionRequest) (*lspb.GetInputCompletionResponse, *loggingpb.LogEntry, error) {
	reqBody, err := json.Marshal(request{
		CompletionID: req.GetCompletionId(),
		CascadeID:    req.GetCascadeId(),
		Content:      req.GetContent(),
		Cursor:       req.GetCursor(),
	})
	if err != nil {
		return nil, nil, fmt.Errorf("encoding request: %w", err)
	}

	ctx, cancel := context.WithTimeout(ctx, requestTimeout)
	defer cancel()

	endpoint := "http://" + net.JoinHostPort("127.0.0.1", strconv.Itoa(port)) + "/complete"
	httpReq, err := http.NewRequestWithContext(ctx, http.MethodPost, endpoint, bytes.NewReader(reqBody))
	if err != nil {
		return nil, nil, err
	}
	httpReq.Header.Set("Content-Type", "application/json")
	httpReq.Header.Set("X-Sidecar-Token", token)

	httpResp, err := httpClient.Do(httpReq)
	if err != nil {
		return nil, nil, err
	}
	defer httpResp.Body.Close()

	respBody, err := io.ReadAll(io.LimitReader(httpResp.Body, maxResponseBytes+1))
	if err != nil {
		return nil, nil, fmt.Errorf("reading response: %w", err)
	}
	if httpResp.StatusCode != http.StatusOK {
		return nil, nil, fmt.Errorf("unexpected status %q: %.200q", httpResp.Status, respBody)
	}
	if len(respBody) > maxResponseBytes {
		return nil, nil, fmt.Errorf("response exceeds %d bytes", maxResponseBytes)
	}

	var out response
	if err := json.Unmarshal(respBody, &out); err != nil {
		return nil, nil, fmt.Errorf("decoding response: %w", err)
	}

	resp := &lspb.GetInputCompletionResponse{
		CompletionId: req.GetCompletionId(),
		StartOffset:  out.StartOffset,
		EndOffset:    out.EndOffset,
		Replacement:  out.Replacement,
	}
	entry := &loggingpb.LogEntry{
		Id:                 req.GetCompletionId(),
		ModelId:            out.ModelID,
		ModelLatencyMicros: out.ModelLatencyMicros,
		Probability:        out.Probability,
	}
	return resp, entry, nil
}

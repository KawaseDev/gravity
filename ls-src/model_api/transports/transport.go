// Package transports defines shared model-API transport interfaces, per-call metadata,
// structured transport errors, and HTTP/gRPC status and quota retry classification.
package transports

import (
	"context"
	"net/http"
	"time"
)

// ClassifyErrorResult mirrors google3/third_party/gemini_coder/framework/agent/agent.ClassifyErrorResult
// (48 bytes, exact field layout from binary type table @0x14a4ad188). The upstream agent package
// is marked OUT in COVERAGE.csv; if an agent shim is introduced later, this can be aliased to it.
type ClassifyErrorResult struct {
	IsRetryable          bool
	ModelGuidanceMessage string
	MinimumSleepDuration time.Duration
	UserErrorNumber      string
}

// ProtoReceiver is the streaming response receiver interface returned by ProtoTransport.Stream.
// Matches transports.ProtoReceiver[Resp] in binary type table (@0x14a0199e8).
type ProtoReceiver[Resp any] interface {
	Close() error
	Header() http.Header
	Recv() (Resp, error)
}

// ProtoTransport is the typed unary/streaming transport interface implemented by model API transports
// (e.g. ccpahttp.Transport). Matches transports.ProtoTransport[Req, Resp] in binary type table (@0x14a019a60).
type ProtoTransport[Req, Resp any] interface {
	ClassifyTransportError(error) ClassifyErrorResult
	Stream(context.Context, CallMetadata, Req) (ProtoReceiver[Resp], error)
	Unary(context.Context, CallMetadata, Req) (Resp, error)
}

package transports

import (
	"context"
	"maps"
)

// TokenUsage holds per-call token accounting reported via CallMetadata.ReportUsage.
// Exact layout from binary type table (@0x14a72a2a0, size=64).
type TokenUsage struct {
	Model                     string
	InputTokens               int64
	OutputTokens              int64
	ThinkingOutputTokens      int64
	CacheReadInputTokens      int64
	CacheCreationInputTokens  int64
	CacheCreation1hInputTokens int64
}

// CallMetadata carries per-call routing, correlation, header, and usage-callback metadata
// for model API transport requests.
// Exact layout from binary type table (@0x14a7da3c0, size=88).
type CallMetadata struct {
	Model     string
	Project   string
	SessionID string
	RequestID string
	Labels    map[string]string
	Headers   map[string]string
	OnUsage   func(TokenUsage)
}

type callMetadataKey struct{}

// orig: google3/third_party/jetski/model_api/transports/transports.CallMetadata.Clone @0x141684ec0 pclntab_size=352 conf=high
func (m CallMetadata) Clone() CallMetadata {
	cloned := m
	if m.Labels != nil {
		cloned.Labels = maps.Clone(m.Labels)
	}
	if m.Headers != nil {
		cloned.Headers = maps.Clone(m.Headers)
	}
	return cloned
}

// orig: google3/third_party/jetski/model_api/transports/transports.CallMetadata.ReportUsage @0x141685020 pclntab_size=256 conf=high
func (m CallMetadata) ReportUsage(usage TokenUsage) {
	if m.OnUsage != nil {
		m.OnUsage(usage)
	}
}

// orig: google3/third_party/jetski/model_api/transports/transports.WithContext @inlined(callmeta.go:108) pclntab_size=0 conf=high
func WithContext(ctx context.Context, meta CallMetadata) context.Context {
	return context.WithValue(ctx, callMetadataKey{}, meta)
}

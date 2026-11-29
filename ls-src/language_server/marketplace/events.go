package marketplace

import (
	"context"
	"sync"
)

// EventRecorder records marketplace telemetry events.
// Original type: marketplace.EventRecorder.
type EventRecorder func(ctx context.Context, name string, attrs map[string]string)

// eventRecorderKey is the context key for EventRecorder.
type eventRecorderKey struct{}

// emittedOnceEvents deduplicates EmitEventOnce keys process-wide.
// Original global: @0x14c881a60.
var emittedOnceEvents sync.Map

// WithEventRecorder returns a derived context carrying recorder.
func WithEventRecorder(ctx context.Context, recorder EventRecorder) context.Context {
	return context.WithValue(ctx, eventRecorderKey{}, recorder)
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.emitEvent @0x143123bc0 pclntab_size=192 conf=high
func emitEvent(ctx context.Context, name string, attrs map[string]string) {
	recorder, ok := ctx.Value(eventRecorderKey{}).(EventRecorder)
	if !ok || recorder == nil {
		return
	}
	recorder(ctx, name, attrs)
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.EmitEventOnce @0x143123c80 pclntab_size=320 conf=high
func EmitEventOnce(ctx context.Context, key, name string, attrs map[string]string) {
	recorder, ok := ctx.Value(eventRecorderKey{}).(EventRecorder)
	if !ok || recorder == nil {
		return
	}
	if _, loaded := emittedOnceEvents.LoadOrStore(key, struct{}{}); loaded {
		return
	}
	recorder(ctx, name, attrs)
}

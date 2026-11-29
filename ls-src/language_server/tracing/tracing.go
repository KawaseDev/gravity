// Package tracing implements runtime/trace region instrumentation, startup
// region duration aggregation, and OpenTelemetry-to-Primes/Clearcut span
// exporting restored from google3/third_party/jetski/language_server/tracing/tracing.
package tracing

import (
	"context"
	rtrace "runtime/trace"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"time"
	"unicode"

	oteltrace "go.opentelemetry.io/otel/trace"
)

const (
	// tracerName is the OpenTelemetry instrumentation scope name passed to TracerProvider.Tracer
	// (verified in startTrace @0x1436b1ced and Region @0x1436b266d, len 42).
	tracerName = "google3/third_party/jetski/language_server"

	// startupTraceName is the root span/region name used by StartupTrace
	// (verified in StartupTrace @0x1436b1f09, len 23).
	startupTraceName = "language server startup"
)

// provider stores the process-wide installed OpenTelemetry TracerProvider
// (original global atomic.Pointer[*sdktrace.TracerProvider] @0x14c8682e8).
var provider atomic.Pointer[TracerProvider]

// startupDurationsKey is the unexported context key for *startupDurations
// (original type @0x149e8a428, size=0).
type startupDurationsKey struct{}

// startupDurations accumulates per-region wall durations during language server startup
// (original type @0x14a389a68, size=24: mu @+0x00, d @+0x08, ended @+0x10).
type startupDurations struct {
	mu    sync.Mutex
	d     map[string]time.Duration
	ended bool
}

// Trace starts a new root trace named name, clearing any inherited startupDurations
// from ctx so nested Region calls do not record into startup durations.
// orig: google3/third_party/jetski/language_server/tracing/tracing.Trace @0x1436b1c20 pclntab_size=128 conf=high
func Trace(ctx context.Context, name string) (context.Context, func()) {
	ctx = context.WithValue(ctx, startupDurationsKey{}, (*startupDurations)(nil))
	return startTrace(ctx, name)
}

// startTrace begins a runtime/trace region and, when a TracerProvider is installed,
// a new OpenTelemetry root span via oteltrace.WithNewRoot().
// Folded compiler artifact: startTrace.func1 @0x1436b2f60 (pclntab_size=96).
// orig: google3/third_party/jetski/language_server/tracing/tracing.startTrace @0x1436b1ca0 pclntab_size=480 conf=high
func startTrace(ctx context.Context, name string) (context.Context, func()) {
	r := rtrace.StartRegion(ctx, name)
	tp := provider.Load()
	if tp == nil {
		return ctx, r.End
	}
	ctx, span := tp.Tracer(tracerName).Start(ctx, name, oteltrace.WithNewRoot())
	return ctx, func() {
		span.End()
		r.End()
	}
}

// StartupTrace starts the "language server startup" root trace and attaches a
// startupDurations collector to ctx. Calling the returned end function marks
// startup collection ended before ending the underlying trace.
// Folded compiler artifact: StartupTrace.func1 @0x1436b2fc0 (pclntab_size=128).
// orig: google3/third_party/jetski/language_server/tracing/tracing.StartupTrace @0x1436b1e80 pclntab_size=320 conf=high
func StartupTrace(ctx context.Context) (context.Context, func()) {
	sd := &startupDurations{
		d: make(map[string]time.Duration),
	}
	ctx = context.WithValue(ctx, startupDurationsKey{}, sd)
	ctx, end := startTrace(ctx, startupTraceName)
	return ctx, func() {
		sd.mu.Lock()
		sd.ended = true
		sd.mu.Unlock()
		end()
	}
}

// StartupRegionDurations snapshots the accumulated startup region durations in ctx
// as a map of "region<CamelCaseName>Ms" -> base-10 milliseconds string, or nil if
// ctx does not carry an active startupDurations collector.
// Folded compiler artifact: StartupRegionDurations.deferwrap1 @0x1436b3040 (pclntab_size=64).
// orig: google3/third_party/jetski/language_server/tracing/tracing.StartupRegionDurations @0x1436b1fc0 pclntab_size=640 conf=high
func StartupRegionDurations(ctx context.Context) map[string]string {
	sd, _ := ctx.Value(startupDurationsKey{}).(*startupDurations)
	if sd == nil {
		return nil
	}
	sd.mu.Lock()
	defer sd.mu.Unlock()
	out := make(map[string]string, len(sd.d))
	for name, dur := range sd.d {
		out["region"+camelCase(name)+"Ms"] = strconv.FormatInt(dur.Milliseconds(), 10)
	}
	return out
}

// camelCase splits s on non-letter, non-digit runes and concatenates each word
// with its first byte uppercased (PascalCase for suffixing after "region").
// Folded compiler artifact: camelCase.func1 @0x1436b32e0 (pclntab_size=160).
// orig: google3/third_party/jetski/language_server/tracing/tracing.camelCase @0x1436b2240 pclntab_size=576 conf=high
func camelCase(s string) string {
	var b strings.Builder
	for _, word := range strings.FieldsFunc(s, func(r rune) bool {
		return !unicode.IsLetter(r) && !unicode.IsDigit(r)
	}) {
		b.WriteString(strings.ToUpper(word[:1]) + word[1:])
	}
	return b.String()
}

// Region starts a runtime/trace region, optionally records its elapsed duration into
// ctx's startupDurations collector (while not ended), and starts a child OpenTelemetry
// span if a TracerProvider is installed and ctx carries a recording span.
// Folded compiler artifacts:
//   - Region.func1 @0x1436b30c0 (pclntab_size=288)
//   - Region.func2 @0x1436b3080 (pclntab_size=64)
//
// orig: google3/third_party/jetski/language_server/tracing/tracing.Region @0x1436b2480 pclntab_size=768 conf=high
func Region(ctx context.Context, name string) (context.Context, func()) {
	r := rtrace.StartRegion(ctx, name)
	end := r.End
	if sd, _ := ctx.Value(startupDurationsKey{}).(*startupDurations); sd != nil {
		start := time.Now()
		end = func() {
			r.End()
			sd.mu.Lock()
			if !sd.ended {
				sd.d[name] += time.Since(start)
			}
			sd.mu.Unlock()
		}
	}
	tp := provider.Load()
	if tp == nil || !oteltrace.SpanFromContext(ctx).IsRecording() {
		return ctx, end
	}
	ctx, span := tp.Tracer(tracerName).Start(ctx, name)
	return ctx, func() {
		span.End()
		end()
	}
}

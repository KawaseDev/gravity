package tracing

import (
	"context"
	"sync"

	"google.golang.org/protobuf/reflect/protoreflect"

	log_source_enum_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/log_source_enum_go_proto"
	"lsrestored/google3/devtools/jetski/telemetry/client/telemetryclient"
	"lsrestored/google3/wireless/android/play/playlog/go/clearcut"
)

const (
	// maxPendingEvents caps the number of Primes events buffered before a
	// decision is made in pendingLogger.update (verified @0x1436b2baa: cmp r8, 0x10).
	maxPendingEvents = 16

	mobilespecName = "antigravity_desktop"
)

// Compile-time checks matching binary itabs:
//   - itab(config.Mobilespec <- tracing.mobilespec) @0x14aa46388
//   - itab(tracing.clearcutLogger <- *clearcut.Client) @0x14aa311d8
//   - itab(primes/desktop/trace.Logger <- *tracing.pendingLogger) @0x14a9f9750
var (
	_ Mobilespec     = mobilespec{}
	_ Mobilespec     = (*mobilespec)(nil)
	_ clearcutLogger = (*clearcut.Client)(nil)
	_ PrimesLogger   = (*pendingLogger)(nil)
)

// mobilespec provides the Antigravity Desktop mobilespec identity for Primes tracing
// (original type @0x14a308110, size=0).
type mobilespec struct{}

// Name returns the mobilespec application identifier "antigravity_desktop".
// Folded compiler artifact: (*mobilespec).Name @0x1436b33e0 (pclntab_size=32).
// orig: google3/third_party/jetski/language_server/tracing/tracing.mobilespec.Name @0x1436b2780 pclntab_size=32 conf=high
func (mobilespec) Name() string {
	return mobilespecName
}

// Platform returns the mobilespec desktop platform enum value (3).
// Folded compiler artifact: (*mobilespec).Platform @0x1436b3400 (pclntab_size=32).
// orig: google3/third_party/jetski/language_server/tracing/tracing.mobilespec.Platform @0x1436b27a0 pclntab_size=32 conf=high
func (mobilespec) Platform() Platform {
	return platformDesktop
}

// ClearcutLogSources returns the Clearcut log sources associated with Antigravity Desktop:
// JETSKI (2747 / 0xabb), JETSKI_INTERNAL (2806 / 0xaf6), ANTIGRAVITY_DESKTOP_PRIMES (2854 / 0xb26).
// Folded compiler artifact: (*mobilespec).ClearcutLogSources @0x1436b3380 (pclntab_size=96).
// orig: google3/third_party/jetski/language_server/tracing/tracing.mobilespec.ClearcutLogSources @0x1436b27c0 pclntab_size=96 conf=high
func (mobilespec) ClearcutLogSources() []log_source_enum_go_proto.LogSource {
	return []log_source_enum_go_proto.LogSource{
		log_source_enum_go_proto.LogSource_JETSKI,
		log_source_enum_go_proto.LogSource_JETSKI_INTERNAL,
		log_source_enum_go_proto.LogSource_ANTIGRAVITY_DESKTOP_PRIMES,
	}
}

// PrimesLogSource returns LogSource_ANTIGRAVITY_DESKTOP_PRIMES (2854 / 0xb26).
// Folded compiler artifact: (*mobilespec).PrimesLogSource @0x1436b3420 (pclntab_size=32).
// orig: google3/third_party/jetski/language_server/tracing/tracing.mobilespec.PrimesLogSource @0x1436b2820 pclntab_size=32 conf=high
func (mobilespec) PrimesLogSource() log_source_enum_go_proto.LogSource {
	return log_source_enum_go_proto.LogSource_ANTIGRAVITY_DESKTOP_PRIMES
}

// clearcutLogger is the narrow Clearcut client interface used by pendingLogger
// (original interface @0x149f42300).
type clearcutLogger interface {
	LogEvent(protoreflect.ProtoMessage)
	FlushAndStop() error
}

// Exporter owns the installed OpenTelemetry TracerProvider and its deferred Clearcut
// Primes logger (original type @0x14a15cc40, size=16: provider @+0x00, logger @+0x08).
type Exporter struct {
	provider *TracerProvider
	logger   *pendingLogger
}

// Install creates a pendingLogger, wires it into a Primes SpanProcessor and
// OpenTelemetry TracerProvider, stores the provider globally, and returns the Exporter.
// orig: google3/third_party/jetski/language_server/tracing/tracing.Install @0x1436b2840 pclntab_size=448 conf=high
func Install() (*Exporter, error) {
	pl := &pendingLogger{}
	sp, err := newPrimesSpanProcessorFunc(PrimesTraceConfig{
		Mobilespec:      mobilespec{},
		Logger:          pl,
		MetricExtension: telemetryclient.PrimesMetricExtension,
	})
	if err != nil {
		return nil, err
	}
	tp := newTracerProvider(withSpanProcessor(sp))
	provider.Store(tp)
	return &Exporter{
		provider: tp,
		logger:   pl,
	}, nil
}

// Update updates the pendingLogger's enablement state from the experiment flag
// ("enable-primes-tracing") and telemetry opt-in check, lazily constructing a
// Clearcut client for ANTIGRAVITY_DESKTOP_PRIMES when allowed.
// Folded compiler artifacts:
//   - (*Exporter).Update.func1 @0x1436b31e0 (pclntab_size=64)
//   - (*Exporter).Update.1 @0x143af0fc0 (pclntab_size=64, inlined copy in CreateLanguageServerAndServe.func9)
//
// orig: google3/third_party/jetski/language_server/tracing/tracing.(*Exporter).Update @0x1436b2a00 pclntab_size=128 conf=high
func (e *Exporter) Update(client *telemetryclient.AntigravityClient, enabled, allowed bool) {
	e.logger.update(enabled, allowed, func() clearcutLogger {
		return client.NewClearcutClient(mobilespec{}.PrimesLogSource())
	})
}

// Shutdown shuts down the OpenTelemetry TracerProvider and then flushes/stops the
// underlying Clearcut logger, returning the provider error if non-nil, else the
// logger flush error.
// orig: google3/third_party/jetski/language_server/tracing/tracing.(*Exporter).Shutdown @0x1436b2a80 pclntab_size=128 conf=high
func (e *Exporter) Shutdown(ctx context.Context) error {
	tpErr := e.provider.Shutdown(ctx)
	logErr := e.logger.flushAndStop()
	if tpErr != nil {
		return tpErr
	}
	return logErr
}

// pendingLogger buffers up to maxPendingEvents Primes trace protos until Update
// decides whether exporting is enabled and permitted.
// Original type @0x14a6916b8, size=64:
//   - mu @+0x00, pending @+0x08, decided @+0x20, allowed @+0x21, logger @+0x28, stopped @+0x38.
type pendingLogger struct {
	mu      sync.Mutex
	pending []protoreflect.ProtoMessage
	decided bool
	allowed bool
	logger  clearcutLogger
	stopped bool
}

// LogEvent forwards ev to the Clearcut logger when allowed; otherwise buffers up
// to maxPendingEvents events while undecided and not stopped.
// Folded compiler artifact: (*pendingLogger).LogEvent.deferwrap1 @0x1436b3220 (pclntab_size=64).
// orig: google3/third_party/jetski/language_server/tracing/tracing.(*pendingLogger).LogEvent @0x1436b2b00 pclntab_size=416 conf=high
func (l *pendingLogger) LogEvent(ev protoreflect.ProtoMessage) {
	l.mu.Lock()
	defer l.mu.Unlock()
	if l.allowed {
		l.logger.LogEvent(ev)
		return
	}
	if l.decided || l.stopped || len(l.pending) >= maxPendingEvents {
		return
	}
	l.pending = append(l.pending, ev)
}

// update transitions the logger decision state. Before a decision has been made,
// calls with enabled==false are ignored so startup traces remain buffered until
// Mendel flags load. Once decided, allowed becomes enabled&&allowed; when true,
// makeLogger is called lazily and all buffered events are flushed in order.
// Folded compiler artifact: (*pendingLogger).update.deferwrap1 @0x1436b3260 (pclntab_size=64).
// orig: google3/third_party/jetski/language_server/tracing/tracing.(*pendingLogger).update @0x1436b2ca0 pclntab_size=416 conf=high
func (l *pendingLogger) update(enabled, allowed bool, makeLogger func() clearcutLogger) {
	l.mu.Lock()
	defer l.mu.Unlock()
	if l.stopped {
		return
	}
	if !enabled && !l.decided {
		return
	}
	l.decided = true
	l.allowed = enabled && allowed
	if !l.allowed {
		l.pending = nil
		return
	}
	if l.logger == nil {
		l.logger = makeLogger()
	}
	for _, ev := range l.pending {
		l.logger.LogEvent(ev)
	}
	l.pending = nil
}

// flushAndStop permanently disables logging, drops any buffered pending events,
// and flushes/stops the underlying Clearcut logger if one was created.
// Folded compiler artifact: (*pendingLogger).flushAndStop.deferwrap1 @0x1436b32a0 (pclntab_size=64).
// orig: google3/third_party/jetski/language_server/tracing/tracing.(*pendingLogger).flushAndStop @0x1436b2e40 pclntab_size=288 conf=high
func (l *pendingLogger) flushAndStop() error {
	l.mu.Lock()
	defer l.mu.Unlock()
	l.stopped = true
	l.allowed = false
	l.pending = nil
	if l.logger == nil {
		return nil
	}
	return l.logger.FlushAndStop()
}

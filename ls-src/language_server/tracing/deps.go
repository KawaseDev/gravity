package tracing

import (
	"context"
	"encoding/binary"
	"errors"
	"sync"
	"sync/atomic"
	"time"

	"go.opentelemetry.io/otel/attribute"
	"go.opentelemetry.io/otel/codes"
	oteltrace "go.opentelemetry.io/otel/trace"
	"go.opentelemetry.io/otel/trace/embedded"
	"google.golang.org/protobuf/proto"
	"google.golang.org/protobuf/reflect/protoreflect"
	"google.golang.org/protobuf/types/known/durationpb"
	"google.golang.org/protobuf/types/known/timestamppb"

	desktopshm "lsrestored/gen/logs/proto/wireless/performance/mobile/desktop/desktop_system_health_metric_go_proto"
	desktopextpb "lsrestored/gen/logs/proto/wireless/performance/mobile/desktop/extension_metric_go_proto"
	tracerecordpb "lsrestored/gen/logs/proto/wireless/performance/mobile/desktop/trace_record_go_proto"
	log_source_enum_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/log_source_enum_go_proto"
)

// Local minimal interfaces and adapters for unrestored external packages referenced
// by google3/third_party/jetski/language_server/tracing/tracing:
//   - google3/production/mobile/mobilespec/lib/go/config (Platform, Mobilespec)
//   - google3/devrel/primes/desktop/trace/trace (Logger, Config, NewSpanProcessor)
//   - go.opentelemetry.io/otel/sdk/trace (TracerProvider, SpanProcessor, NewTracerProvider, WithSpanProcessor)

// Platform mirrors google3/production/mobile/mobilespec/lib/go/config.Platform (kind=int @0x149d248d0).
type Platform int

// UNCERTAIN(enum-const-name: google3/production/mobile/mobilespec/lib/go/config.Platform is unrestored;
// integer value 3 is verified directly from mobilespec.Platform @0x1436b27a0, representing desktop).
const platformDesktop Platform = 3

// Mobilespec mirrors google3/production/mobile/mobilespec/lib/go/config.Mobilespec (@0x14a0721e8).
type Mobilespec interface {
	ClearcutLogSources() []log_source_enum_go_proto.LogSource
	Name() string
	Platform() Platform
	PrimesLogSource() log_source_enum_go_proto.LogSource
}

// PrimesLogger mirrors google3/devrel/primes/desktop/trace/trace.Logger (@0x149ef1290).
type PrimesLogger interface {
	LogEvent(protoreflect.ProtoMessage)
}

// PrimesTraceConfig mirrors google3/devrel/primes/desktop/trace/trace.Config (@0x14a3a3490).
type PrimesTraceConfig struct {
	Mobilespec      Mobilespec
	Logger          PrimesLogger
	MetricExtension func() *desktopextpb.MetricExtension
}

// SpanProcessor mirrors the subset of go.opentelemetry.io/otel/sdk/trace.SpanProcessor
// needed to connect TracerProvider to Primes trace collection.
type SpanProcessor interface {
	OnStart(ctx context.Context, s *sdkSpan)
	OnEnd(s *sdkSpan)
	Shutdown(ctx context.Context) error
	ForceFlush(ctx context.Context) error
}

// TracerProviderOption configures a TracerProvider.
type TracerProviderOption func(*TracerProvider)

func withSpanProcessor(sp SpanProcessor) TracerProviderOption {
	return func(tp *TracerProvider) {
		if sp != nil {
			tp.processors = append(tp.processors, sp)
		}
	}
}

// TracerProvider is a minimal local OpenTelemetry SDK TracerProvider adapter
// (go.opentelemetry.io/otel/sdk/trace is not in go.mod).
type TracerProvider struct {
	embedded.TracerProvider

	mu         sync.RWMutex
	processors []SpanProcessor
	shutdown   bool
	nextID     atomic.Uint64
}

func newTracerProvider(opts ...TracerProviderOption) *TracerProvider {
	tp := &TracerProvider{}
	for _, opt := range opts {
		if opt != nil {
			opt(tp)
		}
	}
	return tp
}

// Tracer returns an oteltrace.Tracer bound to this provider.
func (tp *TracerProvider) Tracer(name string, _ ...oteltrace.TracerOption) oteltrace.Tracer {
	return &sdkTracer{
		provider: tp,
		name:     name,
	}
}

// Shutdown shuts down all registered SpanProcessors once.
func (tp *TracerProvider) Shutdown(ctx context.Context) error {
	tp.mu.Lock()
	if tp.shutdown {
		tp.mu.Unlock()
		return nil
	}
	tp.shutdown = true
	procs := append([]SpanProcessor(nil), tp.processors...)
	tp.mu.Unlock()

	var firstErr error
	for _, p := range procs {
		if err := p.Shutdown(ctx); err != nil && firstErr == nil {
			firstErr = err
		}
	}
	return firstErr
}

func (tp *TracerProvider) snapshotProcessors() ([]SpanProcessor, bool) {
	tp.mu.RLock()
	defer tp.mu.RUnlock()
	if tp.shutdown {
		return nil, true
	}
	return tp.processors, false
}

func (tp *TracerProvider) newTraceID() oteltrace.TraceID {
	var id oteltrace.TraceID
	hi := tp.nextID.Add(1)
	lo := tp.nextID.Add(1)
	binary.BigEndian.PutUint64(id[0:8], hi)
	binary.BigEndian.PutUint64(id[8:16], lo)
	return id
}

func (tp *TracerProvider) newSpanID() oteltrace.SpanID {
	var id oteltrace.SpanID
	v := tp.nextID.Add(1)
	binary.BigEndian.PutUint64(id[:], v)
	return id
}

type sdkTracer struct {
	embedded.Tracer
	provider *TracerProvider
	name     string
}

func (t *sdkTracer) Start(ctx context.Context, spanName string, opts ...oteltrace.SpanStartOption) (context.Context, oteltrace.Span) {
	procs, isShutdown := t.provider.snapshotProcessors()
	if isShutdown {
		return ctx, oteltrace.SpanFromContext(ctx)
	}

	cfg := oteltrace.NewSpanStartConfig(opts...)
	var parentCtx oteltrace.SpanContext
	var traceID oteltrace.TraceID
	if !cfg.NewRoot() {
		if parent := oteltrace.SpanFromContext(ctx); parent != nil && parent.SpanContext().IsValid() {
			parentCtx = parent.SpanContext()
			traceID = parentCtx.TraceID()
		}
	}
	if !traceID.IsValid() {
		traceID = t.provider.newTraceID()
	}

	sc := oteltrace.NewSpanContext(oteltrace.SpanContextConfig{
		TraceID:    traceID,
		SpanID:     t.provider.newSpanID(),
		TraceFlags: oteltrace.FlagsSampled,
	})

	startTime := cfg.Timestamp()
	if startTime.IsZero() {
		startTime = time.Now()
	}

	sp := &sdkSpan{
		provider:  t.provider,
		name:      spanName,
		sc:        sc,
		parent:    parentCtx,
		startTime: startTime,
		recording: true,
	}
	ctx = oteltrace.ContextWithSpan(ctx, sp)
	for _, p := range procs {
		p.OnStart(ctx, sp)
	}
	return ctx, sp
}

type sdkSpan struct {
	embedded.Span

	provider  *TracerProvider
	mu        sync.Mutex
	name      string
	sc        oteltrace.SpanContext
	parent    oteltrace.SpanContext
	startTime time.Time
	endTime   time.Time
	recording bool
}

func (s *sdkSpan) End(opts ...oteltrace.SpanEndOption) {
	s.mu.Lock()
	if !s.recording {
		s.mu.Unlock()
		return
	}
	s.recording = false
	cfg := oteltrace.NewSpanEndConfig(opts...)
	endTime := cfg.Timestamp()
	if endTime.IsZero() {
		endTime = time.Now()
	}
	s.endTime = endTime
	s.mu.Unlock()

	procs, _ := s.provider.snapshotProcessors()
	for _, p := range procs {
		p.OnEnd(s)
	}
}

func (s *sdkSpan) AddEvent(string, ...oteltrace.EventOption) {}
func (s *sdkSpan) AddLink(oteltrace.Link)                    {}

func (s *sdkSpan) IsRecording() bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.recording
}

func (s *sdkSpan) RecordError(error, ...oteltrace.EventOption) {}
func (s *sdkSpan) SpanContext() oteltrace.SpanContext          { return s.sc }
func (s *sdkSpan) SetStatus(codes.Code, string)                {}

func (s *sdkSpan) SetName(name string) {
	s.mu.Lock()
	s.name = name
	s.mu.Unlock()
}

func (s *sdkSpan) SetAttributes(...attribute.KeyValue)      {}
func (s *sdkSpan) TracerProvider() oteltrace.TracerProvider { return s.provider }

func (s *sdkSpan) snapshot() (name string, sc, parent oteltrace.SpanContext, start, end time.Time) {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.name, s.sc, s.parent, s.startTime, s.endTime
}

// newPrimesSpanProcessorFunc is the factory hook for google3/devrel/primes/desktop/trace/trace.NewSpanProcessor.
// Defaults to a lightweight local Primes span processor adapter; tests or callers can override it.
var newPrimesSpanProcessorFunc = newLocalPrimesSpanProcessor

func newLocalPrimesSpanProcessor(cfg PrimesTraceConfig) (SpanProcessor, error) {
	if cfg.Mobilespec == nil {
		return nil, errors.New("primes trace: mobilespec is required")
	}
	if cfg.Logger == nil {
		return nil, errors.New("primes trace: logger is required")
	}
	return &localPrimesSpanProcessor{
		cfg:    cfg,
		traces: make(map[oteltrace.TraceID]*localOpenTrace),
	}, nil
}

type localOpenTrace struct {
	rootID oteltrace.SpanID
	spans  []*sdkSpan
}

// localPrimesSpanProcessor is a minimal local stand-in for
// google3/devrel/primes/desktop/trace/trace.(*spanProcessor) (@0x14a6aa348).
type localPrimesSpanProcessor struct {
	cfg    PrimesTraceConfig
	mu     sync.Mutex
	traces map[oteltrace.TraceID]*localOpenTrace
	closed bool
}

func (p *localPrimesSpanProcessor) OnStart(_ context.Context, s *sdkSpan) {
	_, sc, parent, _, _ := s.snapshot()
	if parent.IsValid() {
		return
	}
	p.mu.Lock()
	defer p.mu.Unlock()
	if p.closed {
		return
	}
	p.traces[sc.TraceID()] = &localOpenTrace{rootID: sc.SpanID()}
}

func (p *localPrimesSpanProcessor) OnEnd(s *sdkSpan) {
	rootName, sc, parent, rootStart, rootEnd := s.snapshot()

	p.mu.Lock()
	if p.closed {
		p.mu.Unlock()
		return
	}
	ot, ok := p.traces[sc.TraceID()]
	if !ok {
		p.mu.Unlock()
		return
	}
	if parent.IsValid() || ot.rootID != sc.SpanID() {
		ot.spans = append(ot.spans, s)
		p.mu.Unlock()
		return
	}
	children := ot.spans
	delete(p.traces, sc.TraceID())
	p.mu.Unlock()

	tid := sc.TraceID()
	traceID64 := binary.BigEndian.Uint64(tid[8:16])

	protoSpans := make([]*tracerecordpb.TraceRecord_Span, 0, len(children)+1)
	spanIDToNum := map[oteltrace.SpanID]uint64{sc.SpanID(): 1}
	protoSpans = append(protoSpans, &tracerecordpb.TraceRecord_Span{
		Name:              proto.String(rootName),
		Id:                proto.Uint64(1),
		RelativeStartTime: durationpb.New(0),
		Duration:          durationpb.New(rootEnd.Sub(rootStart)),
	})

	for i, ch := range children {
		cName, cSC, _, _, _ := ch.snapshot()
		_ = cName
		spanIDToNum[cSC.SpanID()] = uint64(i + 2)
	}
	for i, ch := range children {
		cName, _, cParent, cStart, cEnd := ch.snapshot()
		parentNum := spanIDToNum[cParent.SpanID()]
		rel := cStart.Sub(rootStart)
		if rel < 0 {
			rel = 0
		}
		protoSpans = append(protoSpans, &tracerecordpb.TraceRecord_Span{
			Name:              proto.String(cName),
			Id:                proto.Uint64(uint64(i + 2)),
			ParentId:          proto.Uint64(parentNum),
			RelativeStartTime: durationpb.New(rel),
			Duration:          durationpb.New(cEnd.Sub(cStart)),
		})
	}

	metric := &desktopshm.DesktopSystemHealthMetric{
		ApplicationInfo: &desktopshm.ApplicationInfo{
			MobilespecId: proto.String(p.cfg.Mobilespec.Name()),
		},
		TraceRecord: &tracerecordpb.TraceRecord{
			TraceId:   proto.Uint64(traceID64),
			StartTime: timestamppb.New(rootStart),
			Spans:     protoSpans,
		},
	}
	if p.cfg.MetricExtension != nil {
		metric.MetricExtension = p.cfg.MetricExtension()
	}
	p.cfg.Logger.LogEvent(metric)
}

func (p *localPrimesSpanProcessor) Shutdown(_ context.Context) error {
	p.mu.Lock()
	p.closed = true
	clear(p.traces)
	p.mu.Unlock()
	return nil
}

func (p *localPrimesSpanProcessor) ForceFlush(_ context.Context) error {
	return nil
}

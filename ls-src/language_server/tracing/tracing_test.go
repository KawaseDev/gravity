package tracing

import (
	"bytes"
	"compress/gzip"
	"context"
	"errors"
	"io"
	"net/http"
	"slices"
	"strconv"
	"sync"
	"testing"
	"time"

	oteltrace "go.opentelemetry.io/otel/trace"
	"google.golang.org/protobuf/proto"
	"google.golang.org/protobuf/reflect/protoreflect"

	antigravityextpb "lsrestored/gen/logs/proto/wireless/performance/mobile/desktop/antigravity_extension_go_proto"
	desktopshm "lsrestored/gen/logs/proto/wireless/performance/mobile/desktop/desktop_system_health_metric_go_proto"
	client_analytics_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/client_analytics_go_proto"
	client_info_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/client_info/client_info_go_proto"
	log_source_enum_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/log_source_enum_go_proto"
	"lsrestored/google3/devtools/jetski/telemetry/client/telemetryclient"
)

func resetProvider(t *testing.T) {
	t.Helper()
	prev := provider.Swap(nil)
	prevFactory := newPrimesSpanProcessorFunc
	t.Cleanup(func() {
		provider.Store(prev)
		newPrimesSpanProcessorFunc = prevFactory
	})
}

func TestMobilespec(t *testing.T) {
	var spec mobilespec
	var ptrSpec = &spec

	if got := spec.Name(); got != "antigravity_desktop" {
		t.Fatalf("mobilespec.Name() = %q, want %q", got, "antigravity_desktop")
	}
	if got := ptrSpec.Name(); got != "antigravity_desktop" {
		t.Fatalf("(*mobilespec).Name() = %q, want %q", got, "antigravity_desktop")
	}

	if got := spec.Platform(); got != Platform(3) {
		t.Fatalf("mobilespec.Platform() = %d, want 3", got)
	}
	if got := ptrSpec.Platform(); got != Platform(3) {
		t.Fatalf("(*mobilespec).Platform() = %d, want 3", got)
	}

	wantSources := []log_source_enum_go_proto.LogSource{
		log_source_enum_go_proto.LogSource_JETSKI,                     // 2747 (0xabb)
		log_source_enum_go_proto.LogSource_JETSKI_INTERNAL,            // 2806 (0xaf6)
		log_source_enum_go_proto.LogSource_ANTIGRAVITY_DESKTOP_PRIMES, // 2854 (0xb26)
	}
	if got := spec.ClearcutLogSources(); !slices.Equal(got, wantSources) {
		t.Fatalf("mobilespec.ClearcutLogSources() = %v, want %v", got, wantSources)
	}
	if got := ptrSpec.ClearcutLogSources(); !slices.Equal(got, wantSources) {
		t.Fatalf("(*mobilespec).ClearcutLogSources() = %v, want %v", got, wantSources)
	}

	if got := spec.PrimesLogSource(); got != log_source_enum_go_proto.LogSource_ANTIGRAVITY_DESKTOP_PRIMES {
		t.Fatalf("mobilespec.PrimesLogSource() = %v (%d), want ANTIGRAVITY_DESKTOP_PRIMES (2854)", got, got)
	}
	if got := ptrSpec.PrimesLogSource(); got != log_source_enum_go_proto.LogSource_ANTIGRAVITY_DESKTOP_PRIMES {
		t.Fatalf("(*mobilespec).PrimesLogSource() = %v (%d), want ANTIGRAVITY_DESKTOP_PRIMES (2854)", got, got)
	}
}

func TestCamelCase(t *testing.T) {
	tests := []struct {
		in   string
		want string
	}{
		{"", ""},
		{"   ---___  ", ""},
		{"a", "A"},
		{"set up clients", "SetUpClients"},
		{"set up http serve mux", "SetUpHttpServeMux"},
		{"set up extra fragment env", "SetUpExtraFragmentEnv"},
		{"run_migrations-v2", "RunMigrationsV2"},
		{"alreadyCamelCase", "AlreadyCamelCase"},
		{"123abc_456", "123abc456"},
		{"foo/bar.baz:qux", "FooBarBazQux"},
		{"café latte", "CaféLatte"},
		// Superscript 2 ('²') is a Unicode Number (No), NOT Letter or Digit (Nd),
		// verifying !unicode.IsLetter(r) && !unicode.IsDigit(r) splits on it.
		{"foo²bar", "FooBar"},
	}

	for _, tc := range tests {
		if got := camelCase(tc.in); got != tc.want {
			t.Errorf("camelCase(%q) = %q, want %q", tc.in, got, tc.want)
		}
	}
}

func TestStartupTraceAndRegionDurations(t *testing.T) {
	resetProvider(t)

	// Without StartupTrace, StartupRegionDurations returns nil.
	if got := StartupRegionDurations(context.Background()); got != nil {
		t.Fatalf("StartupRegionDurations(bg) = %v, want nil", got)
	}

	// Calling Region outside StartupTrace is safe and does not panic.
	bgCtx, bgEnd := Region(context.Background(), "orphan")
	bgEnd()
	if got := StartupRegionDurations(bgCtx); got != nil {
		t.Fatalf("StartupRegionDurations(orphan) = %v, want nil", got)
	}

	// Start StartupTrace: map exists and is initially empty.
	ctx, endStartup := StartupTrace(context.Background())
	if got := StartupRegionDurations(ctx); got == nil || len(got) != 0 {
		t.Fatalf("initial StartupRegionDurations = %#v, want empty non-nil map", got)
	}

	// Record a region twice to verify accumulation (+=).
	_, endR1 := Region(ctx, "set up clients")
	time.Sleep(15 * time.Millisecond)
	endR1()

	d1, err := strconv.ParseInt(StartupRegionDurations(ctx)["regionSetUpClientsMs"], 10, 64)
	if err != nil || d1 < 10 {
		t.Fatalf("regionSetUpClientsMs after 1st run = %q (err=%v), want >= 10", StartupRegionDurations(ctx)["regionSetUpClientsMs"], err)
	}

	_, endR2 := Region(ctx, "set up clients")
	time.Sleep(15 * time.Millisecond)
	endR2()

	d2, err := strconv.ParseInt(StartupRegionDurations(ctx)["regionSetUpClientsMs"], 10, 64)
	if err != nil || d2 <= d1 {
		t.Fatalf("regionSetUpClientsMs after 2nd run = %d, want > %d (accumulated)", d2, d1)
	}

	// Trace() clears startupDurationsKey so nested Region() calls do NOT pollute startup durations.
	nestedCtx, endNested := Trace(ctx, "nested request")
	if got := StartupRegionDurations(nestedCtx); got != nil {
		t.Fatalf("StartupRegionDurations(Trace(startupCtx)) = %v, want nil", got)
	}
	_, endNestedRegion := Region(nestedCtx, "nested only region")
	time.Sleep(5 * time.Millisecond)
	endNestedRegion()
	endNested()

	if _, exists := StartupRegionDurations(ctx)["regionNestedOnlyRegionMs"]; exists {
		t.Fatalf("nested Trace region leaked into StartupRegionDurations: %v", StartupRegionDurations(ctx))
	}

	// A region started before endStartup() but ended AFTER endStartup() must NOT record (sd.ended == true).
	_, endLate := Region(ctx, "late finisher")
	endStartup()
	time.Sleep(10 * time.Millisecond)
	endLate()

	if _, exists := StartupRegionDurations(ctx)["regionLateFinisherMs"]; exists {
		t.Fatalf("region ending after StartupTrace end recorded duration: %v", StartupRegionDurations(ctx))
	}
}

type fakeClearcutLogger struct {
	mu       sync.Mutex
	events   []protoreflect.ProtoMessage
	flushed  int
	flushErr error
}

func (f *fakeClearcutLogger) LogEvent(ev protoreflect.ProtoMessage) {
	f.mu.Lock()
	f.events = append(f.events, ev)
	f.mu.Unlock()
}

func (f *fakeClearcutLogger) FlushAndStop() error {
	f.mu.Lock()
	f.flushed++
	err := f.flushErr
	f.mu.Unlock()
	return err
}

func makeMetric(id string) *desktopshm.DesktopSystemHealthMetric {
	return &desktopshm.DesktopSystemHealthMetric{
		ApplicationInfo: &desktopshm.ApplicationInfo{
			MobilespecId: proto.String(id),
		},
	}
}

func TestPendingLoggerStateMachine(t *testing.T) {
	t.Run("buffer cap, undecided false updates ignored, flush on enable, toggle off/on reuses logger", func(t *testing.T) {
		var pl pendingLogger

		// Log 20 events before decision; only first 16 (maxPendingEvents) should buffer.
		for i := 0; i < 20; i++ {
			pl.LogEvent(makeMetric("ev-" + strconv.Itoa(i)))
		}
		if len(pl.pending) != maxPendingEvents {
			t.Fatalf("pending len = %d, want %d", len(pl.pending), maxPendingEvents)
		}

		makeCalls := 0
		fake := &fakeClearcutLogger{}
		makeFn := func() clearcutLogger {
			makeCalls++
			return fake
		}

		// Before decided, enabled=false updates (regardless of allowed) must be no-ops.
		pl.update(false, false, makeFn)
		pl.update(false, true, makeFn)
		if pl.decided || pl.allowed || len(pl.pending) != maxPendingEvents || makeCalls != 0 {
			t.Fatalf("undecided enabled=false update mutated state: decided=%v allowed=%v pending=%d makeCalls=%d",
				pl.decided, pl.allowed, len(pl.pending), makeCalls)
		}

		// Enable & allow: lazily creates logger and flushes all 16 buffered events in order.
		pl.update(true, true, makeFn)
		if !pl.decided || !pl.allowed || pl.pending != nil || makeCalls != 1 {
			t.Fatalf("after enable: decided=%v allowed=%v pending=%v makeCalls=%d",
				pl.decided, pl.allowed, pl.pending, makeCalls)
		}
		if len(fake.events) != maxPendingEvents {
			t.Fatalf("flushed events = %d, want %d", len(fake.events), maxPendingEvents)
		}
		for i := 0; i < maxPendingEvents; i++ {
			got := fake.events[i].(*desktopshm.DesktopSystemHealthMetric).GetApplicationInfo().GetMobilespecId()
			want := "ev-" + strconv.Itoa(i)
			if got != want {
				t.Fatalf("flushed[%d] = %q, want %q", i, got, want)
			}
		}

		// Direct pass-through while allowed.
		pl.LogEvent(makeMetric("direct-1"))
		if len(fake.events) != maxPendingEvents+1 {
			t.Fatalf("events after direct log = %d, want %d", len(fake.events), maxPendingEvents+1)
		}

		// Toggle off after decided: allowed becomes false, subsequent events dropped.
		pl.update(false, false, makeFn)
		if !pl.decided || pl.allowed {
			t.Fatalf("after disable: decided=%v allowed=%v", pl.decided, pl.allowed)
		}
		pl.LogEvent(makeMetric("dropped-while-off"))
		if len(fake.events) != maxPendingEvents+1 {
			t.Fatalf("event logged while disabled: count=%d", len(fake.events))
		}

		// Toggle back on: reuses existing logger without invoking makeFn again.
		pl.update(true, true, makeFn)
		if makeCalls != 1 {
			t.Fatalf("makeFn called %d times on re-enable, want 1", makeCalls)
		}
		pl.LogEvent(makeMetric("direct-2"))
		if len(fake.events) != maxPendingEvents+2 {
			t.Fatalf("events after re-enable log = %d, want %d", len(fake.events), maxPendingEvents+2)
		}

		// flushAndStop stops logger and ignores subsequent LogEvent / update.
		wantErr := errors.New("flush boom")
		fake.flushErr = wantErr
		if err := pl.flushAndStop(); !errors.Is(err, wantErr) {
			t.Fatalf("flushAndStop() = %v, want %v", err, wantErr)
		}
		if fake.flushed != 1 || !pl.stopped || pl.allowed {
			t.Fatalf("post-stop state: flushed=%d stopped=%v allowed=%v", fake.flushed, pl.stopped, pl.allowed)
		}
		pl.update(true, true, makeFn)
		pl.LogEvent(makeMetric("after-stop"))
		if len(fake.events) != maxPendingEvents+2 || makeCalls != 1 {
			t.Fatalf("post-stop activity was not ignored: events=%d makeCalls=%d", len(fake.events), makeCalls)
		}
	})

	t.Run("enabled true but allowed false discards pending without creating logger", func(t *testing.T) {
		var pl pendingLogger
		pl.LogEvent(makeMetric("buffered-1"))

		makeCalls := 0
		pl.update(true, false, func() clearcutLogger {
			makeCalls++
			return &fakeClearcutLogger{}
		})
		if !pl.decided || pl.allowed || pl.pending != nil || makeCalls != 0 {
			t.Fatalf("unexpected state: decided=%v allowed=%v pending=%v makeCalls=%d",
				pl.decided, pl.allowed, pl.pending, makeCalls)
		}

		// Subsequent LogEvent is dropped because decided == true.
		pl.LogEvent(makeMetric("dropped-after-disallowed"))
		if len(pl.pending) != 0 {
			t.Fatalf("pending len = %d, want 0", len(pl.pending))
		}

		// flushAndStop with nil logger returns nil.
		if err := pl.flushAndStop(); err != nil {
			t.Fatalf("flushAndStop() with nil logger = %v, want nil", err)
		}
	})
}

type recordingRoundTripper struct {
	mu       sync.Mutex
	requests []*client_analytics_go_proto.LogRequest
	urls     []string
}

func (rt *recordingRoundTripper) RoundTrip(req *http.Request) (*http.Response, error) {
	var bodyReader io.Reader = req.Body
	if req.Header.Get("Content-Encoding") == "gzip" {
		gr, err := gzip.NewReader(req.Body)
		if err != nil {
			return nil, err
		}
		defer gr.Close()
		bodyReader = gr
	}
	raw, err := io.ReadAll(bodyReader)
	if err != nil {
		return nil, err
	}
	var lr client_analytics_go_proto.LogRequest
	if err := proto.Unmarshal(raw, &lr); err != nil {
		return nil, err
	}

	rt.mu.Lock()
	rt.requests = append(rt.requests, &lr)
	rt.urls = append(rt.urls, req.URL.String())
	rt.mu.Unlock()

	respBytes, _ := proto.Marshal(&client_analytics_go_proto.LogResponse{
		NextRequestWaitMillis: proto.Int64(60000),
	})
	return &http.Response{
		StatusCode: http.StatusOK,
		Header:     make(http.Header),
		Body:       io.NopCloser(bytes.NewReader(respBytes)),
		Request:    req,
	}, nil
}

func TestInstallEndToEndClearcutWiring(t *testing.T) {
	resetProvider(t)

	exp, err := Install()
	if err != nil {
		t.Fatalf("Install() error = %v", err)
	}
	if exp == nil || exp.provider == nil || exp.logger == nil {
		t.Fatalf("Install() returned incomplete exporter: %+v", exp)
	}
	if provider.Load() != exp.provider {
		t.Fatalf("global provider does not match installed exporter provider")
	}

	// Region without an active recording span must NOT start a span.
	_, endNoSpan := Region(context.Background(), "outside-trace")
	endNoSpan()

	// Run a StartupTrace with a child Region and an independent nested Trace (WithNewRoot).
	startupCtx, endStartup := StartupTrace(context.Background())
	if !oteltrace.SpanFromContext(startupCtx).IsRecording() {
		t.Fatalf("StartupTrace span is not recording")
	}
	startupSpanCtx := oteltrace.SpanFromContext(startupCtx).SpanContext()

	childCtx, endChild := Region(startupCtx, "set up clients")
	childSpanCtx := oteltrace.SpanFromContext(childCtx).SpanContext()
	if childSpanCtx.TraceID() != startupSpanCtx.TraceID() {
		t.Fatalf("Region trace ID %v != parent trace ID %v", childSpanCtx.TraceID(), startupSpanCtx.TraceID())
	}
	if childSpanCtx.SpanID() == startupSpanCtx.SpanID() {
		t.Fatalf("Region span ID should differ from parent span ID")
	}
	endChild()

	// Trace() starts a new independent root (WithNewRoot) even when derived from startupCtx.
	nestedCtx, endNested := Trace(startupCtx, "StartCascade")
	nestedSpanCtx := oteltrace.SpanFromContext(nestedCtx).SpanContext()
	if nestedSpanCtx.TraceID() == startupSpanCtx.TraceID() {
		t.Fatalf("Trace(WithNewRoot) reused parent trace ID %v", startupSpanCtx.TraceID())
	}
	endNested()

	// End startup trace while logger is still undecided (buffered in pendingLogger).
	endStartup()

	exp.logger.mu.Lock()
	buffered := len(exp.logger.pending)
	exp.logger.mu.Unlock()
	if buffered != 2 {
		t.Fatalf("pending buffered trace events = %d, want 2 (nested Trace + StartupTrace)", buffered)
	}

	// Wire offline AntigravityClient -> Exporter.Update(tc, true, true) -> Exporter.Shutdown().
	rt := &recordingRoundTripper{}
	httpClient := &http.Client{Transport: rt}
	tc := telemetryclient.NewAntigravityClient(
		log_source_enum_go_proto.LogSource_JETSKI,
		nil,
		nil,
		httpClient,
		false,
	)
	t.Cleanup(func() {
		_ = tc.Shutdown()
	})

	exp.Update(tc, true, true)
	if err := exp.Shutdown(context.Background()); err != nil {
		t.Fatalf("Exporter.Shutdown() error = %v", err)
	}

	rt.mu.Lock()
	defer rt.mu.Unlock()

	var primesReqs []*client_analytics_go_proto.LogRequest
	for _, r := range rt.requests {
		if r.GetLogSource() == log_source_enum_go_proto.LogSource_ANTIGRAVITY_DESKTOP_PRIMES {
			primesReqs = append(primesReqs, r)
		}
	}
	if len(primesReqs) == 0 {
		t.Fatalf("no Clearcut LogRequest uploaded for ANTIGRAVITY_DESKTOP_PRIMES (got %d total requests)", len(rt.requests))
	}

	var gotMetrics []*desktopshm.DesktopSystemHealthMetric
	for _, r := range primesReqs {
		if ci := r.GetClientInfo(); ci.GetClientType() != client_info_go_proto.ClientInfo_GO {
			t.Fatalf("ClientInfo.ClientType = %v, want GO", ci.GetClientType())
		}
		if appID := r.GetClientInfo().GetDesktopClientInfo().GetApplicationIdentifier(); appID != "antigravity_desktop" {
			t.Fatalf("DesktopClientInfo.ApplicationIdentifier = %q, want %q", appID, "antigravity_desktop")
		}
		for _, ev := range r.GetLogEvent() {
			var m desktopshm.DesktopSystemHealthMetric
			if err := proto.Unmarshal(ev.GetSourceExtension(), &m); err != nil {
				t.Fatalf("unmarshal DesktopSystemHealthMetric: %v", err)
			}
			gotMetrics = append(gotMetrics, &m)
		}
	}

	if len(gotMetrics) != 2 {
		t.Fatalf("uploaded DesktopSystemHealthMetric count = %d, want 2", len(gotMetrics))
	}

	var sawStartup, sawNested bool
	for _, m := range gotMetrics {
		if got := m.GetApplicationInfo().GetMobilespecId(); got != "antigravity_desktop" {
			t.Fatalf("ApplicationInfo.MobilespecId = %q, want %q", got, "antigravity_desktop")
		}
		if m.GetMetricExtension() == nil || !proto.HasExtension(m.GetMetricExtension(), antigravityextpb.E_DesktopAntigravityExtension) {
			t.Fatalf("MetricExtension missing DesktopAntigravityExtension")
		}
		spans := m.GetTraceRecord().GetSpans()
		if len(spans) == 0 {
			t.Fatalf("TraceRecord has no spans")
		}
		switch spans[0].GetName() {
		case "language server startup":
			sawStartup = true
			if len(spans) != 2 || spans[1].GetName() != "set up clients" {
				t.Fatalf("startup trace spans = %v, want [language server startup, set up clients]", spans)
			}
		case "StartCascade":
			sawNested = true
			if len(spans) != 1 {
				t.Fatalf("StartCascade trace spans = %v, want 1 root span", spans)
			}
		}
	}
	if !sawStartup || !sawNested {
		t.Fatalf("expected both startup and StartCascade traces, sawStartup=%v sawNested=%v", sawStartup, sawNested)
	}
}

type failingSpanProcessor struct {
	shutdownOrder *[]string
	shutdownErr   error
}

func (f *failingSpanProcessor) OnStart(context.Context, *sdkSpan) {}
func (f *failingSpanProcessor) OnEnd(*sdkSpan)                    {}
func (f *failingSpanProcessor) ForceFlush(context.Context) error  { return nil }
func (f *failingSpanProcessor) Shutdown(context.Context) error {
	*f.shutdownOrder = append(*f.shutdownOrder, "provider")
	return f.shutdownErr
}

type orderedClearcutLogger struct {
	shutdownOrder *[]string
	flushErr      error
}

func (o *orderedClearcutLogger) LogEvent(protoreflect.ProtoMessage) {}
func (o *orderedClearcutLogger) FlushAndStop() error {
	*o.shutdownOrder = append(*o.shutdownOrder, "logger")
	return o.flushErr
}

func TestExporterShutdownErrorPrecedenceAndOrder(t *testing.T) {
	resetProvider(t)

	tpErr := errors.New("tracer provider shutdown failed")
	logErr := errors.New("clearcut flush failed")

	t.Run("provider error takes precedence but logger still flushes after provider", func(t *testing.T) {
		var order []string
		tp := newTracerProvider(withSpanProcessor(&failingSpanProcessor{
			shutdownOrder: &order,
			shutdownErr:   tpErr,
		}))
		pl := &pendingLogger{
			logger: &orderedClearcutLogger{
				shutdownOrder: &order,
				flushErr:      logErr,
			},
		}
		exp := &Exporter{provider: tp, logger: pl}
		err := exp.Shutdown(context.Background())
		if !errors.Is(err, tpErr) {
			t.Fatalf("Shutdown() = %v, want %v", err, tpErr)
		}
		if !slices.Equal(order, []string{"provider", "logger"}) {
			t.Fatalf("shutdown order = %v, want [provider logger]", order)
		}
	})

	t.Run("logger error returned when provider succeeds", func(t *testing.T) {
		var order []string
		tp := newTracerProvider(withSpanProcessor(&failingSpanProcessor{
			shutdownOrder: &order,
		}))
		pl := &pendingLogger{
			logger: &orderedClearcutLogger{
				shutdownOrder: &order,
				flushErr:      logErr,
			},
		}
		exp := &Exporter{provider: tp, logger: pl}
		err := exp.Shutdown(context.Background())
		if !errors.Is(err, logErr) {
			t.Fatalf("Shutdown() = %v, want %v", err, logErr)
		}
		if !slices.Equal(order, []string{"provider", "logger"}) {
			t.Fatalf("shutdown order = %v, want [provider logger]", order)
		}
	})

	t.Run("Install propagates span processor error without clobbering provider", func(t *testing.T) {
		wantErr := errors.New("primes init failed")
		newPrimesSpanProcessorFunc = func(PrimesTraceConfig) (SpanProcessor, error) {
			return nil, wantErr
		}
		exp, err := Install()
		if !errors.Is(err, wantErr) || exp != nil {
			t.Fatalf("Install() = (%v, %v), want (nil, %v)", exp, err, wantErr)
		}
		if provider.Load() != nil {
			t.Fatalf("provider was modified on failed Install()")
		}
	})
}

func TestConcurrentTracingAndPendingLogger(t *testing.T) {
	resetProvider(t)

	exp, err := Install()
	if err != nil {
		t.Fatalf("Install() error = %v", err)
	}

	ctx, endStartup := StartupTrace(context.Background())
	fake := &fakeClearcutLogger{}

	var wg sync.WaitGroup
	for i := 0; i < 8; i++ {
		wg.Add(1)
		go func(id int) {
			defer wg.Done()
			for j := 0; j < 10; j++ {
				_, end := Region(ctx, "worker region")
				_ = StartupRegionDurations(ctx)
				end()
				exp.logger.LogEvent(makeMetric("c"))
			}
		}(i)
	}
	exp.logger.update(true, true, func() clearcutLogger { return fake })
	wg.Wait()
	endStartup()

	if err := exp.Shutdown(context.Background()); err != nil {
		t.Fatalf("Shutdown() error = %v", err)
	}
	if _, ok := StartupRegionDurations(ctx)["regionWorkerRegionMs"]; !ok {
		t.Fatalf("missing regionWorkerRegionMs in %v", StartupRegionDurations(ctx))
	}
}

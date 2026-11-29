package cel

import (
	"bytes"
	"io"
	"net/http"
	"os"
	"runtime"
	"sync"
	"sync/atomic"
	"testing"

	"google.golang.org/protobuf/proto"

	client_log_event_go_proto "lsrestored/gen/frameworks/client/logging/proto/client_log_event_go_proto"
	antigravity_extension_go_proto "lsrestored/gen/logs/proto/wireless/performance/mobile/desktop/antigravity_extension_go_proto"
	client_analytics_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/client_analytics_go_proto"
	playlog_client_info_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/client_info/client_info_go_proto"
	log_source_enum_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/log_source_enum_go_proto"
	"lsrestored/google3/wireless/android/play/playlog/go/clearcut"
)

type roundTripFunc func(*http.Request) (*http.Response, error)

func (f roundTripFunc) RoundTrip(r *http.Request) (*http.Response, error) {
	return f(r)
}

func okClearcutResponse(req *http.Request) *http.Response {
	respBytes, _ := proto.Marshal(&client_analytics_go_proto.LogResponse{
		NextRequestWaitMillis: proto.Int64(1000),
	})
	return &http.Response{
		StatusCode: http.StatusOK,
		Header:     make(http.Header),
		Body:       io.NopCloser(bytes.NewReader(respBytes)),
		Request:    req,
	}
}

func TestParseGoStacktrace(t *testing.T) {
	t.Run("panic header skips goroutine line and parses frames", func(t *testing.T) {
		trace := "" +
			"panic: runtime error: invalid memory address\n" +
			"\n" +
			"goroutine 42 [running]:\n" +
			"runtime.gopanic(0x123, 0x456)\n" +
			"\t/usr/local/go/src/runtime/panic.go:770 +0x132\n" +
			"google3/devtools/jetski/foo.(*Bar).DoThing(0xc0001)\n" +
			"\t/src/foo/bar.go:99\n" +
			"created by main.startWorker in goroutine 1\n" +
			"\t/src/main.go:12 +0x2a\n"

		header, frames := parseGoStacktrace(trace)
		if header != "panic: runtime error: invalid memory address" {
			t.Fatalf("header = %q, want panic header without goroutine line", header)
		}
		if len(frames) != 3 {
			t.Fatalf("len(frames) = %d, want 3: %+v", len(frames), frames)
		}
		if frames[0] != (javaStackFrame{funcName: "runtime.gopanic", file: "/usr/local/go/src/runtime/panic.go", lineNum: 770}) {
			t.Errorf("frames[0] = %+v", frames[0])
		}
		if frames[1] != (javaStackFrame{funcName: "google3/devtools/jetski/foo.(*Bar).DoThing", file: "/src/foo/bar.go", lineNum: 99}) {
			t.Errorf("frames[1] = %+v", frames[1])
		}
		if frames[2] != (javaStackFrame{funcName: "created by main.startWorker in goroutine 1", file: "/src/main.go", lineNum: 12}) {
			t.Errorf("frames[2] = %+v", frames[2])
		}
	})

	t.Run("goroutine line kept when first header line", func(t *testing.T) {
		trace := "" +
			"goroutine 1 [running]:\n" +
			"main.run()\n" +
			"\t/src/main.go:10 +0x10\n"
		header, frames := parseGoStacktrace(trace)
		if header != "goroutine 1 [running]:" {
			t.Fatalf("header = %q, want goroutine line", header)
		}
		if len(frames) != 1 || frames[0].funcName != "main.run" || frames[0].lineNum != 10 {
			t.Fatalf("unexpected frames: %+v", frames)
		}
	})

	t.Run("no header falls back to Go Stacktrace and missing/bad file lines fall back to unknown", func(t *testing.T) {
		trace := "" +
			"pkg.NoFile()\n" +
			"pkg.BadFile()\n" +
			"\tnot-a-file-line\n" +
			"created by pkg.Spawner\n"
		header, frames := parseGoStacktrace(trace)
		if header != "Go Stacktrace" {
			t.Fatalf("header = %q, want %q", header, "Go Stacktrace")
		}
		if len(frames) != 3 {
			t.Fatalf("len(frames) = %d, want 3: %+v", len(frames), frames)
		}
		for i, wantFunc := range []string{"pkg.NoFile", "pkg.BadFile", "created by pkg.Spawner"} {
			if frames[i].funcName != wantFunc || frames[i].file != "unknown" || frames[i].lineNum != 0 {
				t.Errorf("frames[%d] = %+v, want func=%q file=unknown line=0", i, frames[i], wantFunc)
			}
		}
	})
}

func TestParseJSStacktrace(t *testing.T) {
	t.Run("V8 Chrome format", func(t *testing.T) {
		trace := "" +
			"TypeError: Cannot read properties of undefined\n" +
			"    at Foo.bar (https://example.com/bundle.js:12:34)\n" +
			"    at https://example.com/bundle.js:56:78\n" +
			"    at standaloneFunc\n"

		frames, ok := parseJSStacktrace(trace)
		if !ok {
			t.Fatalf("expected ok=true")
		}
		want := []javaStackFrame{
			{funcName: "Foo.bar", file: "unknown", lineNum: 0},
			{funcName: "<anonymous>", file: "unknown", lineNum: 0},
			{funcName: "standaloneFunc", file: "unknown", lineNum: 0},
		}
		if len(frames) != len(want) {
			t.Fatalf("frames = %+v, want %+v", frames, want)
		}
		for i := range want {
			if frames[i] != want[i] {
				t.Errorf("frames[%d] = %+v, want %+v", i, frames[i], want[i])
			}
		}
	})

	t.Run("Firefox Safari format", func(t *testing.T) {
		trace := "" +
			"handleClick@https://example.com/app.js:10:5\n" +
			"@https://example.com/app.js:20\n" +
			"bad func@https://example.com/app.js:30:1\n" +
			"bad/path@https://example.com/app.js:30:1\n" +
			"noLineCol@https://example.com/app.js\n"

		frames, ok := parseJSStacktrace(trace)
		if !ok {
			t.Fatalf("expected ok=true")
		}
		want := []javaStackFrame{
			{funcName: "handleClick", file: "unknown", lineNum: 0},
			{funcName: "<anonymous>", file: "unknown", lineNum: 0},
		}
		if len(frames) != len(want) {
			t.Fatalf("frames = %+v, want %+v", frames, want)
		}
		for i := range want {
			if frames[i] != want[i] {
				t.Errorf("frames[%d] = %+v, want %+v", i, frames[i], want[i])
			}
		}
	})

	t.Run("Go file line causes bailout with false", func(t *testing.T) {
		trace := "at Foo.bar (x.js:1:2)\n\t/src/main.go:42 +0x1f\n"
		frames, ok := parseJSStacktrace(trace)
		if ok || frames != nil {
			t.Fatalf("got (%+v, %v), want (nil, false)", frames, ok)
		}
	})

	t.Run("non-Go non-JS text returns nil, true", func(t *testing.T) {
		frames, ok := parseJSStacktrace("just an error message without stack frames")
		if !ok || len(frames) != 0 {
			t.Fatalf("got (%+v, %v), want (nil, true)", frames, ok)
		}
	})
}

func TestFilterInternalFrames(t *testing.T) {
	allPrefixes := []javaStackFrame{
		{funcName: "runtime.Callers"},
		{funcName: "google3/third_party/jetski/go_utils/stack.Capture"},
		{funcName: "google3/third_party/jetski/go_utils.Capture"},
		{funcName: "google3/third_party/jetski/connect_utils/wrap.Call"},
		{funcName: "google3/third_party/jetski/connect_utils.Call"},
		{funcName: "google3/devtools/jetski/telemetry/client/telemetryclient.RecordError"},
		{funcName: "google3/devtools/jetski/telemetry/client.RecordError"},
		{funcName: "google3/devtools/jetski/app.HandleRequest"},
		{funcName: "runtime.goexit"},
	}

	got := filterInternalFrames(allPrefixes)
	if len(got) != 2 {
		t.Fatalf("len(got) = %d, want 2: %+v", len(got), got)
	}
	if got[0].funcName != "google3/devtools/jetski/app.HandleRequest" || got[1].funcName != "runtime.goexit" {
		t.Errorf("unexpected filtered frames: %+v", got)
	}

	// If every frame is internal, original slice is preserved unchanged.
	onlyInternal := allPrefixes[:3]
	gotAll := filterInternalFrames(onlyInternal)
	if len(gotAll) != len(onlyInternal) {
		t.Fatalf("len(gotAll) = %d, want %d", len(gotAll), len(onlyInternal))
	}

	// Empty slice remains empty.
	if gotEmpty := filterInternalFrames(nil); len(gotEmpty) != 0 {
		t.Fatalf("expected empty slice, got %+v", gotEmpty)
	}
}

func TestBuildThrowableProto(t *testing.T) {
	t.Run("Go stacktrace filters internal frames and splits class/method", func(t *testing.T) {
		goTrace := "" +
			"goroutine 1 [running]:\n" +
			"runtime.Callers()\n" +
			"\t/go/src/runtime/extern.go:300 +0x10\n" +
			"google3/devtools/jetski/server.(*Srv).Handle(0xc0001)\n" +
			"\t/src/server/srv.go:123 +0x45\n"

		tp := buildThrowableProto("PanicError", "boom", goTrace)
		if tp.GetOutermost().GetOriginalClass() != "PanicError" {
			t.Errorf("OriginalClass = %q, want PanicError", tp.GetOutermost().GetOriginalClass())
		}
		if tp.GetOutermost().GetMessage() != "boom" {
			t.Errorf("Message = %q, want boom", tp.GetOutermost().GetMessage())
		}
		elems := tp.GetOutermost().GetStacktraceelement()
		if len(elems) != 1 {
			t.Fatalf("len(elems) = %d, want 1: %+v", len(elems), elems)
		}
		if elems[0].GetDeclaringClass() != "google3/devtools/jetski/server.(*Srv)" {
			t.Errorf("DeclaringClass = %q", elems[0].GetDeclaringClass())
		}
		if elems[0].GetMethodName() != "Handle" {
			t.Errorf("MethodName = %q", elems[0].GetMethodName())
		}
		if elems[0].GetFileName() != "/src/server/srv.go" || elems[0].GetLineNumber() != 123 {
			t.Errorf("FileName=%q LineNumber=%d", elems[0].GetFileName(), elems[0].GetLineNumber())
		}
	})

	t.Run("JS stacktrace duplicates funcName when no dot present", func(t *testing.T) {
		jsTrace := "Error: fail\n    at App.render (app.js:1:1)\n    at handleClick (app.js:2:2)\n    at app.js:3:3\n"
		tp := buildThrowableProto("TypeError", "fail", jsTrace)
		elems := tp.GetOutermost().GetStacktraceelement()
		if len(elems) != 3 {
			t.Fatalf("len(elems) = %d, want 3", len(elems))
		}
		if elems[0].GetDeclaringClass() != "App" || elems[0].GetMethodName() != "render" {
			t.Errorf("elem[0] = %q.%q", elems[0].GetDeclaringClass(), elems[0].GetMethodName())
		}
		if elems[1].GetDeclaringClass() != "handleClick" || elems[1].GetMethodName() != "handleClick" {
			t.Errorf("elem[1] = %q.%q", elems[1].GetDeclaringClass(), elems[1].GetMethodName())
		}
		if elems[2].GetDeclaringClass() != "<anonymous>" || elems[2].GetMethodName() != "<anonymous>" {
			t.Errorf("elem[2] = %q.%q", elems[2].GetDeclaringClass(), elems[2].GetMethodName())
		}
	})
}

func TestClientLogErrorAndShutdownWireFormat(t *testing.T) {
	var mu sync.Mutex
	var capturedReqs []*client_analytics_go_proto.LogRequest
	var capturedURLs []string

	httpClient := &http.Client{
		Transport: roundTripFunc(func(req *http.Request) (*http.Response, error) {
			body, err := io.ReadAll(req.Body)
			if err != nil {
				return nil, err
			}
			var lr client_analytics_go_proto.LogRequest
			if err := proto.Unmarshal(body, &lr); err != nil {
				return nil, err
			}
			mu.Lock()
			capturedURLs = append(capturedURLs, req.URL.String())
			capturedReqs = append(capturedReqs, &lr)
			mu.Unlock()
			return okClearcutResponse(req), nil
		}),
	}

	version := "   " // initially blank -> "unknown" in New, then updated before LogError
	c := New(
		func() string { return version },
		"antigravity_desktop",
		func() string { return "Antigravity" },
		func() string { return "g1-ultra-tier" },
		func() string { return "install-uuid-123" },
		httpClient,
	)

	version = " 1.4.2 "
	goTrace := "goroutine 1 [running]:\napp.DoWork()\n\t/src/app.go:55 +0x10\n"
	c.LogError("SyncError", "failed to sync", goTrace, "err-id-99", "high")
	c.LogError("LowError", "minor issue", "", "", "low")
	c.LogError("DefaultSev", "other issue", "", "", "unexpected")

	if got := c.inFlightEvents.Load(); got != 3 {
		t.Fatalf("inFlightEvents before Shutdown = %d, want 3", got)
	}

	if err := c.Shutdown(); err != nil {
		t.Fatalf("Shutdown() error = %v", err)
	}
	// Shutdown is idempotent.
	if err := c.Shutdown(); err != nil {
		t.Fatalf("second Shutdown() error = %v", err)
	}

	// Events logged after Shutdown must be dropped and release their slot.
	c.LogError("AfterStop", "ignored", "", "", "medium")
	if got := c.inFlightEvents.Load(); got != 0 {
		t.Fatalf("inFlightEvents after Shutdown = %d, want 0", got)
	}

	mu.Lock()
	defer mu.Unlock()

	if len(capturedReqs) != 1 {
		t.Fatalf("captured %d HTTP requests, want 1", len(capturedReqs))
	}
	if capturedURLs[0] != celServerURL {
		t.Errorf("URL = %q, want %q", capturedURLs[0], celServerURL)
	}

	lr := capturedReqs[0]
	if lr.GetLogSource() != log_source_enum_go_proto.LogSource_CLIENT_LOGGING_PROD {
		t.Errorf("LogSource = %v (%d), want CLIENT_LOGGING_PROD (327)", lr.GetLogSource(), lr.GetLogSource())
	}
	ci := lr.GetClientInfo()
	if ci.GetClientType() != playlog_client_info_go_proto.ClientInfo_GO {
		t.Errorf("ClientInfo.ClientType = %v, want GO", ci.GetClientType())
	}
	dci := ci.GetDesktopClientInfo()
	if dci.GetOs() != runtime.GOOS || dci.GetApplicationBuild() != "1.4.2" || dci.GetApplicationIdentifier() != "antigravity_desktop" {
		t.Errorf("DesktopClientInfo = os=%q build=%q appId=%q", dci.GetOs(), dci.GetApplicationBuild(), dci.GetApplicationIdentifier())
	}

	if len(lr.GetLogEvent()) != 3 {
		t.Fatalf("len(LogEvent) = %d, want 3", len(lr.GetLogEvent()))
	}

	// Verify first event in detail.
	ev0 := lr.GetLogEvent()[0]
	if ec := ev0.GetEventCode(); ec < 0 || ec >= 10000 {
		t.Errorf("EventCode = %d, want in [0, 10000)", ec)
	}
	var cle0 client_log_event_go_proto.ClientLogEvent
	if err := proto.Unmarshal(ev0.GetSourceExtension(), &cle0); err != nil {
		t.Fatalf("unmarshal ClientLogEvent[0]: %v", err)
	}
	if err := proto.CheckInitialized(&cle0); err != nil {
		t.Errorf("CheckInitialized failed: %v", err)
	}
	if cle0.GetMetadata().GetClientInfo().GetApplicationName() != "antigravity_desktop" {
		t.Errorf("Metadata.ApplicationName = %q", cle0.GetMetadata().GetClientInfo().GetApplicationName())
	}
	if cle0.GetMetadata().GetClientInfo().GetApplicationVersionName() != "1.4.2" {
		t.Errorf("Metadata.ApplicationVersionName = %q", cle0.GetMetadata().GetClientInfo().GetApplicationVersionName())
	}

	rec0 := cle0.GetLogRecord()
	if rec0.GetThreadName() != "main" || rec0.GetLevel() != 1000 {
		t.Errorf("LogRecord thread=%q level=%d", rec0.GetThreadName(), rec0.GetLevel())
	}
	if rec0.GetSourceClassName() != "SyncError" || rec0.GetSourceMethodName() != "Antigravity" || rec0.GetMessage() != "failed to sync" {
		t.Errorf("LogRecord class=%q method=%q msg=%q", rec0.GetSourceClassName(), rec0.GetSourceMethodName(), rec0.GetMessage())
	}
	if rec0.GetEventId().GetServerIp() != 0 || rec0.GetEventId().GetProcessId() != uint32(os.Getpid()&0xffffff) || rec0.GetEventId().GetTimeUsec() <= 0 {
		t.Errorf("EventId = %+v", rec0.GetEventId())
	}
	if rec0.GetThrown() == nil || len(rec0.GetThrown().GetOutermost().GetStacktraceelement()) != 1 {
		t.Errorf("Thrown = %+v", rec0.GetThrown())
	}

	extVal := proto.GetExtension(cle0.GetDesktopMetricExtension(), antigravity_extension_go_proto.E_DesktopAntigravityExtension)
	agExt0, ok := extVal.(*antigravity_extension_go_proto.AntigravityExtension)
	if !ok || agExt0 == nil {
		t.Fatalf("missing AntigravityExtension")
	}
	if agExt0.GetClientType() != antigravity_extension_go_proto.AntigravityExtension_IDE {
		t.Errorf("ClientType = %v, want IDE", agExt0.GetClientType())
	}
	if agExt0.GetUserTier() != antigravity_extension_go_proto.AntigravityExtension_G1_ULTRA_TIER {
		t.Errorf("UserTier = %v, want G1_ULTRA_TIER", agExt0.GetUserTier())
	}
	if agExt0.GetSeverity() != antigravity_extension_go_proto.AntigravityExtension_HIGH {
		t.Errorf("Severity = %v, want HIGH", agExt0.GetSeverity())
	}
	if agExt0.GetErrorId() != "err-id-99" {
		t.Errorf("ErrorId = %q, want err-id-99", agExt0.GetErrorId())
	}
	if agExt0.GetInstallationId() != "install-uuid-123" {
		t.Errorf("InstallationId = %q, want install-uuid-123", agExt0.GetInstallationId())
	}

	// Verify second event (LOW, no stacktrace, no errorID).
	var cle1 client_log_event_go_proto.ClientLogEvent
	if err := proto.Unmarshal(lr.GetLogEvent()[1].GetSourceExtension(), &cle1); err != nil {
		t.Fatalf("unmarshal ClientLogEvent[1]: %v", err)
	}
	if cle1.GetLogRecord().GetThrown() != nil {
		t.Errorf("expected nil Thrown for empty stacktrace")
	}
	agExt1 := proto.GetExtension(cle1.GetDesktopMetricExtension(), antigravity_extension_go_proto.E_DesktopAntigravityExtension).(*antigravity_extension_go_proto.AntigravityExtension)
	if agExt1.GetSeverity() != antigravity_extension_go_proto.AntigravityExtension_LOW {
		t.Errorf("Severity[1] = %v, want LOW", agExt1.GetSeverity())
	}
	if agExt1.ErrorId != nil {
		t.Errorf("expected nil ErrorId when empty, got %q", *agExt1.ErrorId)
	}

	// Verify third event (unknown severity defaults to MEDIUM).
	var cle2 client_log_event_go_proto.ClientLogEvent
	if err := proto.Unmarshal(lr.GetLogEvent()[2].GetSourceExtension(), &cle2); err != nil {
		t.Fatalf("unmarshal ClientLogEvent[2]: %v", err)
	}
	agExt2 := proto.GetExtension(cle2.GetDesktopMetricExtension(), antigravity_extension_go_proto.E_DesktopAntigravityExtension).(*antigravity_extension_go_proto.AntigravityExtension)
	if agExt2.GetSeverity() != antigravity_extension_go_proto.AntigravityExtension_MEDIUM {
		t.Errorf("Severity[2] = %v, want MEDIUM", agExt2.GetSeverity())
	}
}

func TestClientSetMaxBytesPerUpload(t *testing.T) {
	var uploadCount atomic.Int32
	httpClient := &http.Client{
		Transport: roundTripFunc(func(req *http.Request) (*http.Response, error) {
			uploadCount.Add(1)
			return okClearcutResponse(req), nil
		}),
	}

	c := New(
		func() string { return "" },
		"antigravity_desktop",
		func() string { return "antigravity-cli" },
		nil,
		nil,
		httpClient,
	)

	origCC := c.cc
	// Setting same default value must be a no-op.
	c.SetMaxBytesPerUpload(defaultMaxBytesPerUpload)
	if c.cc != origCC {
		t.Fatalf("expected same clearcut client when maxBytes unchanged")
	}

	// Log one event on the original client, then rotate with a new maxBytes.
	c.LogError("Err1", "before rotate", "", "", "medium")
	c.SetMaxBytesPerUpload(-42) // clamps to 0
	if c.maxBytes != 0 {
		t.Fatalf("maxBytes = %d, want 0 after negative clamp", c.maxBytes)
	}
	if c.cc == origCC {
		t.Fatalf("expected new clearcut client after maxBytes change")
	}

	// Log one event on the new client and shut down (waits for drainWG + flushes new client).
	c.LogError("Err2", "after rotate", "", "", "medium")
	if err := c.Shutdown(); err != nil {
		t.Fatalf("Shutdown() error = %v", err)
	}

	// Calling SetMaxBytesPerUpload after Shutdown must be a no-op.
	afterStopCC := c.cc
	c.SetMaxBytesPerUpload(1024)
	if c.cc != afterStopCC {
		t.Fatalf("expected SetMaxBytesPerUpload after Shutdown to be a no-op")
	}

	if got := uploadCount.Load(); got != 2 {
		t.Fatalf("uploadCount = %d, want 2 (old drained + new flushed)", got)
	}
	if got := c.inFlightEvents.Load(); got != 0 {
		t.Fatalf("inFlightEvents = %d, want 0", got)
	}
}

func TestInFlightSlotsAndOnDiagnosticEvent(t *testing.T) {
	httpClient := &http.Client{
		Transport: roundTripFunc(func(req *http.Request) (*http.Response, error) {
			return okClearcutResponse(req), nil
		}),
	}
	c := New(
		func() string { return "1.0.0" },
		"app",
		func() string { return "jetski-hub" },
		nil,
		nil,
		httpClient,
	)
	defer c.Shutdown()

	c.inFlightEvents.Store(maxInFlightEvents)
	if c.tryAcquireSlot() {
		t.Fatalf("tryAcquireSlot succeeded at limit %d", maxInFlightEvents)
	}
	// LogError drops when at limit without incrementing further.
	c.LogError("Dropped", "over limit", "", "", "low")
	if got := c.inFlightEvents.Load(); got != maxInFlightEvents {
		t.Fatalf("inFlightEvents = %d, want %d", got, maxInFlightEvents)
	}

	// nil, non-positive, and Retried diagnostics must not decrement.
	c.onDiagnosticEvent(nil)
	c.onDiagnosticEvent(&clearcut.DiagnosticContext{Status: clearcut.RecordBatchStatusCodeSucceeded, RecordsAffected: 0})
	c.onDiagnosticEvent(&clearcut.DiagnosticContext{Status: clearcut.RecordBatchStatusCodeSucceeded, RecordsAffected: -5})
	c.onDiagnosticEvent(&clearcut.DiagnosticContext{Status: clearcut.RecordBatchStatusCodeRetried, RecordsAffected: 10})
	if got := c.inFlightEvents.Load(); got != maxInFlightEvents {
		t.Fatalf("inFlightEvents after ignored diagnostics = %d, want %d", got, maxInFlightEvents)
	}

	// Succeeded decrements.
	c.onDiagnosticEvent(&clearcut.DiagnosticContext{Status: clearcut.RecordBatchStatusCodeSucceeded, RecordsAffected: 400})
	if got := c.inFlightEvents.Load(); got != 600 {
		t.Fatalf("inFlightEvents = %d, want 600", got)
	}

	// Dropped decrements and clamps at 0.
	c.onDiagnosticEvent(&clearcut.DiagnosticContext{Status: clearcut.RecordBatchStatusCodeDropped, RecordsAffected: 999})
	if got := c.inFlightEvents.Load(); got != 0 {
		t.Fatalf("inFlightEvents = %d, want 0 (clamped)", got)
	}

	if !c.tryAcquireSlot() || c.inFlightEvents.Load() != 1 {
		t.Fatalf("expected tryAcquireSlot to acquire slot 1")
	}
}

func TestAntigravityExtAdapters(t *testing.T) {
	clientTypeCases := []struct {
		ide  string
		want antigravity_extension_go_proto.AntigravityExtension_ClientType
	}{
		{"Antigravity", antigravity_extension_go_proto.AntigravityExtension_IDE},
		{"jetski-editor", antigravity_extension_go_proto.AntigravityExtension_IDE},
		{"jetski-worker", antigravity_extension_go_proto.AntigravityExtension_CLIENT_TYPE_UNSPECIFIED},
		{"antigravity-orchestrator", antigravity_extension_go_proto.AntigravityExtension_CLIENT_TYPE_UNSPECIFIED},
		{"Antigravity-Hub", antigravity_extension_go_proto.AntigravityExtension_HUB},
		{"other-hub", antigravity_extension_go_proto.AntigravityExtension_CLIENT_TYPE_UNSPECIFIED},
		{"skydeck-cli", antigravity_extension_go_proto.AntigravityExtension_CLI},
		{"random-cli", antigravity_extension_go_proto.AntigravityExtension_CLIENT_TYPE_UNSPECIFIED},
		{"custom-sdk", antigravity_extension_go_proto.AntigravityExtension_SDK},
		{"vscode", antigravity_extension_go_proto.AntigravityExtension_CLIENT_TYPE_UNSPECIFIED},
	}
	for _, tc := range clientTypeCases {
		if got := clientTypeFromIDEName(tc.ide); got != tc.want {
			t.Errorf("clientTypeFromIDEName(%q) = %v, want %v", tc.ide, got, tc.want)
		}
	}

	if got := userTierFromID("g1-pro-tier"); got != antigravity_extension_go_proto.AntigravityExtension_G1_PRO_TIER {
		t.Errorf("userTierFromID(g1-pro-tier) = %v, want G1_PRO_TIER", got)
	}
	if got := userTierFromID("nonexistent"); got != antigravity_extension_go_proto.AntigravityExtension_USER_TIER_UNSPECIFIED {
		t.Errorf("userTierFromID(nonexistent) = %v, want UNSPECIFIED", got)
	}
}

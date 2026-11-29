package clearcut

import (
	"context"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"net/url"
	"strings"
	"sync"
	"syscall"
	"testing"
	"time"

	"golang.org/x/oauth2"
	"google.golang.org/protobuf/proto"

	clearcut_go_client_telemetry_go_proto "lsrestored/gen/logs/proto/wireless/android/play/playlog/clearcut_go_client_telemetry_go_proto"
	client_analytics_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/client_analytics_go_proto"
	client_info_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/client_info/client_info_go_proto"
	desktop_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/client_info/desktop_go_proto"
	log_source_enum_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/log_source_enum_go_proto"
)

type testSyslog struct {
	mu       sync.Mutex
	errors   []string
	fatals   []string
	verboses []string
}

func (l *testSyslog) Error(args ...interface{}) {
	l.mu.Lock()
	defer l.mu.Unlock()
	l.errors = append(l.errors, fmt.Sprint(args...))
}

func (l *testSyslog) Fatal(args ...interface{}) {
	l.mu.Lock()
	defer l.mu.Unlock()
	l.fatals = append(l.fatals, fmt.Sprint(args...))
}

func (l *testSyslog) Verbose(args ...interface{}) {
	l.mu.Lock()
	defer l.mu.Unlock()
	l.verboses = append(l.verboses, fmt.Sprint(args...))
}

func (l *testSyslog) errorCount() int {
	l.mu.Lock()
	defer l.mu.Unlock()
	return len(l.errors)
}

func (l *testSyslog) lastError() string {
	l.mu.Lock()
	defer l.mu.Unlock()
	if len(l.errors) == 0 {
		return ""
	}
	return l.errors[len(l.errors)-1]
}

type fakeTimeoutErr struct{}

func (fakeTimeoutErr) Error() string   { return "i/o timeout" }
func (fakeTimeoutErr) Timeout() bool   { return true }
func (fakeTimeoutErr) Temporary() bool { return true }

type singleWrapErr struct{ inner error }

func (e *singleWrapErr) Error() string { return "wrap" }
func (e *singleWrapErr) Unwrap() error { return e.inner }

type multiWrapErr struct{ errs []error }

func (e *multiWrapErr) Error() string   { return "multi" }
func (e *multiWrapErr) Unwrap() []error { return e.errs }

func TestMakeEvent(t *testing.T) {
	syslog := &testSyslog{}
	c := &Client{syslog: syslog}

	ts := time.Date(2026, 11, 28, 12, 34, 56, 789_000_000, time.UTC)
	ext := &desktop_go_proto.DesktopClientInfo{
		Os:               proto.String("windows"),
		ApplicationBuild: proto.String("1.2.3"),
		LoggingId:        proto.String("antigravity_desktop"),
	}

	ev := c.makeEvent(&logMsg{
		wallTime:  ts,
		eventCode: 42,
		ext:       ext,
	})
	if ev.GetEventTimeMs() != ts.UnixNano()/int64(time.Millisecond) {
		t.Fatalf("EventTimeMs = %d, want %d", ev.GetEventTimeMs(), ts.UnixNano()/int64(time.Millisecond))
	}
	if ev.EventCode == nil || ev.GetEventCode() != 42 {
		t.Fatalf("EventCode = %v, want 42", ev.EventCode)
	}
	var gotExt desktop_go_proto.DesktopClientInfo
	if err := proto.Unmarshal(ev.GetSourceExtension(), &gotExt); err != nil {
		t.Fatalf("unmarshal SourceExtension: %v", err)
	}
	if gotExt.GetOs() != "windows" || gotExt.GetApplicationBuild() != "1.2.3" {
		t.Fatalf("SourceExtension mismatch: %+v", &gotExt)
	}

	// Zero eventCode and nil ext must leave both fields unset.
	evZero := c.makeEvent(&logMsg{wallTime: ts})
	if evZero.EventCode != nil {
		t.Fatalf("expected nil EventCode when eventCode==0, got %v", *evZero.EventCode)
	}
	if len(evZero.SourceExtension) != 0 {
		t.Fatalf("expected empty SourceExtension when ext==nil, got %d bytes", len(evZero.SourceExtension))
	}
}

func TestMakeRequest(t *testing.T) {
	origNow := nowFunc
	fixedNow := time.Date(2026, 11, 28, 16, 0, 0, 500_000_000, time.UTC)
	nowFunc = func() time.Time { return fixedNow }
	t.Cleanup(func() { nowFunc = origNow })

	syslog := &testSyslog{}
	c := NewWithOptions(ClientOptions{
		ServerURL:     "http://127.0.0.1:0/unused",
		LogSource:     log_source_enum_go_proto.LogSource(327),
		LogSourceName: "CUSTOM_SOURCE",
		Syslog:        syslog,
	})
	// Stop background loop immediately; FlushAndStop with empty buffer won't dial.
	if err := c.FlushAndStop(); err != nil {
		t.Fatalf("FlushAndStop on empty client: %v", err)
	}

	ci := &client_info_go_proto.ClientInfo{
		DesktopClientInfo: &desktop_go_proto.DesktopClientInfo{
			Os: proto.String("windows"),
		},
	}
	if err := c.SetClientInfo(ci); err != nil {
		t.Fatalf("SetClientInfo: %v", err)
	}

	evTime := fixedNow.Add(-2 * time.Second)
	req := c.makeRequest([]*logMsg{
		{wallTime: evTime, eventCode: 7},
	})
	if req.GetRequestTimeMs() != fixedNow.UnixNano()/int64(time.Millisecond) {
		t.Fatalf("RequestTimeMs = %d, want %d", req.GetRequestTimeMs(), fixedNow.UnixNano()/int64(time.Millisecond))
	}
	if req.GetLogSource() != log_source_enum_go_proto.LogSource(327) {
		t.Fatalf("LogSource = %v, want 327", req.GetLogSource())
	}
	if req.LogSourceName == nil || req.GetLogSourceName() != "CUSTOM_SOURCE" {
		t.Fatalf("LogSourceName = %v, want CUSTOM_SOURCE", req.LogSourceName)
	}
	if req.GetClientInfo().GetClientType() != client_info_go_proto.ClientInfo_GO {
		t.Fatalf("ClientInfo.ClientType = %v, want GO", req.GetClientInfo().GetClientType())
	}
	if req.GetClientInfo().GetDesktopClientInfo().GetOs() != "windows" {
		t.Fatalf("DesktopClientInfo.Os = %q, want windows", req.GetClientInfo().GetDesktopClientInfo().GetOs())
	}
	if len(req.GetLogEvent()) != 1 || req.GetLogEvent()[0].GetEventCode() != 7 {
		t.Fatalf("LogEvent mismatch: %+v", req.GetLogEvent())
	}

	// Empty LogSourceName must remain nil on the wire.
	c.logSourceName = ""
	reqNoName := c.makeRequest(nil)
	if reqNoName.LogSourceName != nil {
		t.Fatalf("expected nil LogSourceName when empty, got %q", *reqNoName.LogSourceName)
	}
}

func TestSetClientInfo(t *testing.T) {
	c := &Client{}

	// Unset ClientType defaults to GO.
	ci := &client_info_go_proto.ClientInfo{}
	if err := c.SetClientInfo(ci); err != nil {
		t.Fatalf("SetClientInfo with unset ClientType failed: %v", err)
	}
	if ci.GetClientType() != client_info_go_proto.ClientInfo_GO {
		t.Fatalf("ClientType = %v, want GO", ci.GetClientType())
	}

	// Explicit GO succeeds.
	ciGo := &client_info_go_proto.ClientInfo{ClientType: client_info_go_proto.ClientInfo_GO.Enum()}
	if err := c.SetClientInfo(ciGo); err != nil {
		t.Fatalf("SetClientInfo(GO) failed: %v", err)
	}

	// Non-GO is rejected with exact error prefix.
	ciBad := &client_info_go_proto.ClientInfo{ClientType: client_info_go_proto.ClientInfo_DESKTOP.Enum()}
	err := c.SetClientInfo(ciBad)
	if err == nil {
		t.Fatalf("expected error for non-GO ClientType")
	}
	wantErr := "ClientInfo.ClientType must be GO, not DESKTOP"
	if err.Error() != wantErr {
		t.Fatalf("error = %q, want %q", err.Error(), wantErr)
	}
}

func TestSetAuthToken(t *testing.T) {
	c := &Client{}

	// Nil token rejected.
	if err := c.SetAuthToken(nil); err == nil || !strings.HasPrefix(err.Error(), "Auth token is invalid: ") {
		t.Fatalf("SetAuthToken(nil) = %v, want invalid token error", err)
	}

	// Empty AccessToken rejected.
	if err := c.SetAuthToken(&oauth2.Token{}); err == nil || !strings.HasPrefix(err.Error(), "Auth token is invalid: ") {
		t.Fatalf("SetAuthToken(empty) = %v, want invalid token error", err)
	}

	// Expired token rejected.
	expired := &oauth2.Token{
		AccessToken: "old-token",
		Expiry:      time.Now().Add(-time.Hour),
	}
	if err := c.SetAuthToken(expired); err == nil || !strings.HasPrefix(err.Error(), "Auth token is invalid: ") {
		t.Fatalf("SetAuthToken(expired) = %v, want invalid token error", err)
	}

	// Valid token accepted.
	valid := &oauth2.Token{
		AccessToken: "fresh-token",
		TokenType:   "Bearer",
		Expiry:      time.Now().Add(time.Hour),
	}
	if err := c.SetAuthToken(valid); err != nil {
		t.Fatalf("SetAuthToken(valid) failed: %v", err)
	}
	if c.authToken != valid {
		t.Fatalf("authToken was not stored")
	}
}

func TestUploadLoopbackWireFormatAndBackoff(t *testing.T) {
	var (
		mu             sync.Mutex
		gotMethod      string
		gotPath        string
		gotContentType string
		gotEncoding    string
		gotAuth        string
		gotReq         client_analytics_go_proto.LogRequest
		respWaitMs     int64 = 12_345
	)

	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		body, err := io.ReadAll(r.Body)
		if err != nil {
			t.Errorf("read request body: %v", err)
			w.WriteHeader(http.StatusInternalServerError)
			return
		}
		mu.Lock()
		gotMethod = r.Method
		gotPath = r.URL.Path
		gotContentType = r.Header.Get("Content-Type")
		gotEncoding = r.Header.Get("Content-Encoding")
		gotAuth = r.Header.Get("Authorization")
		waitMs := respWaitMs
		if err := proto.Unmarshal(body, &gotReq); err != nil {
			t.Errorf("unmarshal LogRequest: %v", err)
		}
		mu.Unlock()

		respBytes, err := proto.Marshal(&client_analytics_go_proto.LogResponse{
			NextRequestWaitMillis: proto.Int64(waitMs),
		})
		if err != nil {
			t.Errorf("marshal LogResponse: %v", err)
			w.WriteHeader(http.StatusInternalServerError)
			return
		}
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write(respBytes)
	}))
	defer srv.Close()

	syslog := &testSyslog{}
	var diagEvents []*DiagnosticContext
	c := NewWithOptions(ClientOptions{
		ServerURL:                         srv.URL + "/log",
		LogSource:                         log_source_enum_go_proto.LogSource(327),
		Syslog:                            syslog,
		OverrideHTTPClient:                srv.Client(),
		CallDiagnosticCallbackForNonDrops: true,
		DiagnosticCallback: func(ctx *DiagnosticContext) {
			diagEvents = append(diagEvents, ctx)
		},
	})
	if err := c.SetAuthToken(&oauth2.Token{
		AccessToken: "test-secret-token",
		TokenType:   "Bearer",
		Expiry:      time.Now().Add(time.Hour),
	}); err != nil {
		t.Fatalf("SetAuthToken: %v", err)
	}
	if err := c.SetClientInfo(&client_info_go_proto.ClientInfo{
		DesktopClientInfo: &desktop_go_proto.DesktopClientInfo{
			Os:               proto.String("windows"),
			ApplicationBuild: proto.String("test-ver"),
		},
	}); err != nil {
		t.Fatalf("SetClientInfo: %v", err)
	}

	ext := &desktop_go_proto.DesktopClientInfo{LoggingId: proto.String("evt-payload")}
	c.Log(101, ext)
	c.LogWithEventCode(202)
	c.LogEvent(ext)

	if err := c.flush(); err != nil {
		t.Fatalf("flush failed: %v", err)
	}

	mu.Lock()
	if gotMethod != http.MethodPost {
		t.Errorf("Method = %q, want POST", gotMethod)
	}
	if gotPath != "/log" {
		t.Errorf("Path = %q, want /log", gotPath)
	}
	if gotContentType != "application/octet-stream" {
		t.Errorf("Content-Type = %q, want application/octet-stream", gotContentType)
	}
	if gotEncoding != "" {
		t.Errorf("Content-Encoding = %q, want empty (uncompressed protobuf)", gotEncoding)
	}
	if gotAuth != "Bearer test-secret-token" {
		t.Errorf("Authorization = %q, want Bearer test-secret-token", gotAuth)
	}
	if gotReq.GetLogSource() != log_source_enum_go_proto.LogSource(327) {
		t.Errorf("LogSource = %v, want 327", gotReq.GetLogSource())
	}
	if gotReq.GetClientInfo().GetClientType() != client_info_go_proto.ClientInfo_GO {
		t.Errorf("ClientType = %v, want GO", gotReq.GetClientInfo().GetClientType())
	}
	if len(gotReq.GetLogEvent()) != 3 {
		t.Fatalf("len(LogEvent) = %d, want 3", len(gotReq.GetLogEvent()))
	}
	if gotReq.GetLogEvent()[0].GetEventCode() != 101 || len(gotReq.GetLogEvent()[0].GetSourceExtension()) == 0 {
		t.Errorf("event[0] mismatch: %+v", gotReq.GetLogEvent()[0])
	}
	if gotReq.GetLogEvent()[1].GetEventCode() != 202 || len(gotReq.GetLogEvent()[1].GetSourceExtension()) != 0 {
		t.Errorf("event[1] mismatch: %+v", gotReq.GetLogEvent()[1])
	}
	if gotReq.GetLogEvent()[2].EventCode != nil || len(gotReq.GetLogEvent()[2].GetSourceExtension()) == 0 {
		t.Errorf("event[2] mismatch: %+v", gotReq.GetLogEvent()[2])
	}
	mu.Unlock()

	if c.bufferedCount() != 0 {
		t.Fatalf("bufferedCount = %d, want 0 after successful flush", c.bufferedCount())
	}
	if c.uploadPeriod != 12345*time.Millisecond {
		t.Fatalf("uploadPeriod = %v, want 12.345s", c.uploadPeriod)
	}
	if len(diagEvents) != 1 || diagEvents[0].Status != RecordBatchStatusCodeSucceeded || diagEvents[0].RecordsAffected != 3 {
		t.Fatalf("diagEvents = %+v, want 1 succeeded event affecting 3 records", diagEvents)
	}

	// Next response with wait < 5s must clamp uploadPeriod back to default 5s.
	mu.Lock()
	respWaitMs = 1000
	mu.Unlock()
	c.LogWithEventCode(303)
	if err := c.flush(); err != nil {
		t.Fatalf("second flush failed: %v", err)
	}
	if c.uploadPeriod != defaultUploadPeriod {
		t.Fatalf("uploadPeriod = %v, want %v", c.uploadPeriod, defaultUploadPeriod)
	}

	if err := c.FlushAndStop(); err != nil {
		t.Fatalf("FlushAndStop: %v", err)
	}
}

func TestUploadStatusCodesAuthRetryAndBufferFull(t *testing.T) {
	var (
		mu         sync.Mutex
		statusCode = http.StatusUnauthorized
	)
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		mu.Lock()
		code := statusCode
		mu.Unlock()
		w.WriteHeader(code)
		if code == http.StatusOK {
			b, _ := proto.Marshal(&client_analytics_go_proto.LogResponse{})
			_, _ = w.Write(b)
		}
	}))
	defer srv.Close()

	syslog := &testSyslog{}
	var diags []*DiagnosticContext
	c := NewWithOptions(ClientOptions{
		ServerURL:                srv.URL + "/log",
		LogSource:                log_source_enum_go_proto.LogSource(327),
		Syslog:                   syslog,
		OverrideHTTPClient:       srv.Client(),
		MaxAuthenticationRetries: 2,
		MaxBufferedEvents:        2,
		DiagnosticCallback: func(ctx *DiagnosticContext) {
			diags = append(diags, ctx)
		},
	})
	defer c.FlushAndStop()

	// Fill buffer to capacity 2, then 3rd event is dropped immediately.
	c.LogWithEventCode(1)
	c.LogWithEventCode(2)
	c.LogWithEventCode(3)
	if c.bufferedCount() != 2 {
		t.Fatalf("bufferedCount = %d, want 2", c.bufferedCount())
	}
	if len(diags) != 1 || diags[0].Status != RecordBatchStatusCodeDropped || diags[0].Detail != RecordBatchStatusDetailDropBufferFull {
		t.Fatalf("expected buffer-full diagnostic, got %+v", diags)
	}

	// Two 401 responses should retry (keeping events buffered).
	for wantLeft := 1; wantLeft >= 0; wantLeft-- {
		err := c.flush()
		if err == nil || !strings.Contains(err.Error(), fmt.Sprintf("Clearcut responded with HTTP code: 401 (auth retries left: %d)", wantLeft)) {
			t.Fatalf("401 retry err = %v, want auth retries left %d", err, wantLeft)
		}
		if c.bufferedCount() != 2 {
			t.Fatalf("events should stay buffered during auth retry, got %d", c.bufferedCount())
		}
	}
	if syslog.errorCount() == 0 || !strings.Contains(syslog.lastError(), "Clearcut dropped 1 events because the upload buffer was full") {
		t.Fatalf("expected buffer-full syslog error, got %q", syslog.lastError())
	}

	// Third 401 exhausts retries and drops the 2 events.
	err := c.flush()
	if err == nil || err.Error() != "Clearcut responded with HTTP code: 401" {
		t.Fatalf("exhausted 401 err = %v, want 'Clearcut responded with HTTP code: 401'", err)
	}
	if c.bufferedCount() != 0 {
		t.Fatalf("bufferedCount = %d, want 0 after exhausted 401 drop", c.bufferedCount())
	}
	lastDiag := diags[len(diags)-1]
	if lastDiag.Status != RecordBatchStatusCodeDropped || lastDiag.Detail != RecordBatchStatusDetailDropAuthFailure || len(lastDiag.DroppedRecords) != 2 {
		t.Fatalf("unexpected exhausted 401 diagnostic: %+v", lastDiag)
	}

	// 429 is retryable (keeps events buffered); 413 drops with oversize detail.
	c.LogWithEventCode(10)
	mu.Lock()
	statusCode = http.StatusTooManyRequests
	mu.Unlock()
	if err := c.flush(); err == nil {
		t.Fatalf("expected error on 429")
	}
	if c.bufferedCount() != 1 {
		t.Fatalf("429 should keep event buffered, got %d", c.bufferedCount())
	}

	mu.Lock()
	statusCode = http.StatusRequestEntityTooLarge
	mu.Unlock()
	if err := c.flush(); err == nil {
		t.Fatalf("expected error on 413")
	}
	if c.bufferedCount() != 0 {
		t.Fatalf("413 should drop event, got %d", c.bufferedCount())
	}
	lastDiag = diags[len(diags)-1]
	if lastDiag.Detail != RecordBatchStatusDetailDropRequestOversize {
		t.Fatalf("413 detail = %d, want %d", lastDiag.Detail, RecordBatchStatusDetailDropRequestOversize)
	}

	// Reset server to 200 OK before deferred FlushAndStop.
	mu.Lock()
	statusCode = http.StatusOK
	mu.Unlock()
}

func TestTranslateHTTPClientDoErrorAndFormatChain(t *testing.T) {
	// Timeout error
	ev, detail, name := translateHTTPClientDoError(&url.Error{Op: "Post", URL: "http://localhost", Err: fakeTimeoutErr{}})
	if ev != uploadEventRetryableHTTPTimeout || detail != RecordBatchStatusDetailRetryableHTTPTimeout || name != "" {
		t.Fatalf("timeout: got (%d, %d, %q)", ev, detail, name)
	}

	// Context deadline exceeded
	ev, detail, _ = translateHTTPClientDoError(&url.Error{Op: "Post", URL: "http://localhost", Err: context.DeadlineExceeded})
	if ev != uploadEventRetryableHTTPTimeout || detail != RecordBatchStatusDetailRetryableHTTPTimeout {
		t.Fatalf("deadline: got (%d, %d)", ev, detail)
	}

	// Too many redirects
	ev, detail, _ = translateHTTPClientDoError(&url.Error{Op: "Post", URL: "http://localhost", Err: errors.New("stopped after 10 redirects")})
	if ev != uploadEventRetryableHTTPTooManyRedirects || detail != RecordBatchStatusDetailRetryableHTTPTooManyRedirects {
		t.Fatalf("redirects: got (%d, %d)", ev, detail)
	}

	// TLS / scheme mismatch
	ev, detail, _ = translateHTTPClientDoError(&url.Error{Op: "Post", URL: "https://localhost", Err: http.ErrSchemeMismatch})
	if ev != uploadEventRetryableTLSFailure || detail != RecordBatchStatusDetailRetryableTLSFailure {
		t.Fatalf("scheme mismatch: got (%d, %d)", ev, detail)
	}

	// Non-*url.Error
	ev, detail, name = translateHTTPClientDoError(syscall.ECONNREFUSED)
	if ev != uploadEventRetryableHTTPClientInvalidErrorType || detail != RecordBatchStatusDetailRetryableHTTPClientInvalidErrorType {
		t.Fatalf("non-url.Error: got (%d, %d)", ev, detail)
	}
	wantErrno := fmt.Sprintf("syscall.Errno(%d)", uintptr(syscall.ECONNREFUSED))
	if name != wantErrno {
		t.Fatalf("errno chain = %q, want %q", name, wantErrno)
	}

	// Multi-unwrap + depth formatting
	chain := formatErrorTypeChain(&singleWrapErr{inner: &multiWrapErr{errs: []error{errors.New("a"), nil}}}, 0)
	wantChain := "*clearcut.singleWrapErr -> *clearcut.multiWrapErr -> [*errors.errorString, <nil>]"
	if chain != wantChain {
		t.Fatalf("chain = %q, want %q", chain, wantChain)
	}
}

func TestMetaloggerEndToEndLoopback(t *testing.T) {
	var (
		mu       sync.Mutex
		requests []*client_analytics_go_proto.LogRequest
	)
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		body, _ := io.ReadAll(r.Body)
		var req client_analytics_go_proto.LogRequest
		if err := proto.Unmarshal(body, &req); err == nil {
			mu.Lock()
			requests = append(requests, &req)
			mu.Unlock()
		}
		respBytes, _ := proto.Marshal(&client_analytics_go_proto.LogResponse{})
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write(respBytes)
	}))
	defer srv.Close()

	syslog := &testSyslog{}
	c := NewWithOptions(ClientOptions{
		ServerURL:          srv.URL + "/log",
		LogSource:          log_source_enum_go_proto.LogSource(327),
		Syslog:             syslog,
		OverrideHTTPClient: srv.Client(),
		EnableMetalogger:   true,
	})
	c.LogWithEventCode(1)
	c.LogWithEventCode(2)

	if err := c.FlushAndStop(); err != nil {
		t.Fatalf("FlushAndStop with metalogger: %v", err)
	}

	mu.Lock()
	defer mu.Unlock()
	var foundMain, foundMetalog bool
	for _, req := range requests {
		if req.GetLogSource() == log_source_enum_go_proto.LogSource(327) {
			foundMain = true
		}
		if req.GetLogSource() == log_source_enum_go_proto.LogSource_CLEARCUT_GOLANG_METALOG {
			foundMetalog = true
			if len(req.GetLogEvent()) == 0 {
				t.Fatalf("metalog LogRequest had 0 events")
			}
			var tel clearcut_go_client_telemetry_go_proto.ClearcutGolangClientTelemetry
			if err := proto.Unmarshal(req.GetLogEvent()[0].GetSourceExtension(), &tel); err != nil {
				t.Fatalf("unmarshal metalog telemetry: %v", err)
			}
			if len(tel.GetTelemetryWindows()) != 1 {
				t.Fatalf("expected 1 telemetry window, got %d", len(tel.GetTelemetryWindows()))
			}
			win := tel.GetTelemetryWindows()[0]
			if !win.GetIsFinal() || win.GetNumRecordsLogged() != 2 || len(win.GetUploads()) == 0 {
				t.Fatalf("unexpected metalog window: %+v", win)
			}
			lastUpload := win.GetUploads()[len(win.GetUploads())-1]
			if !lastUpload.GetIsFinal() || lastUpload.GetEventsUploaded() != 2 || lastUpload.GetUploadResult() != clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload_UPLOAD_RESULT_SUCCESS {
				t.Fatalf("unexpected final metalog upload: %+v", lastUpload)
			}
		}
	}
	if !foundMain || !foundMetalog {
		t.Fatalf("foundMain=%v foundMetalog=%v (total requests=%d)", foundMain, foundMetalog, len(requests))
	}
}

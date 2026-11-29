package inputcompletion

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	stdlog "log"
	"net"
	"net/http"
	"net/http/httptest"
	"strconv"
	"strings"
	"testing"
	"time"

	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
)

type fakeSidecars struct {
	gotName string
	port    int
	token   string
	ok      bool
}

func (f *fakeSidecars) RunningEndpoint(name string) (int, string, bool) {
	f.gotName = name
	return f.port, f.token, f.ok
}

func serverPort(t *testing.T, srv *httptest.Server) int {
	t.Helper()
	_, portStr, err := net.SplitHostPort(srv.Listener.Addr().String())
	if err != nil {
		t.Fatalf("SplitHostPort(%q): %v", srv.Listener.Addr().String(), err)
	}
	port, err := strconv.Atoi(portStr)
	if err != nil {
		t.Fatalf("Atoi(%q): %v", portStr, err)
	}
	return port
}

func resetLogLimiters(t *testing.T) {
	t.Helper()
	notListeningLog = rateSometimes{Interval: time.Minute}
	failureLog = rateSometimes{Interval: time.Minute}
	t.Cleanup(func() {
		notListeningLog = rateSometimes{Interval: time.Minute}
		failureLog = rateSometimes{Interval: time.Minute}
	})
}

func captureStdLog(t *testing.T) *bytes.Buffer {
	t.Helper()
	var buf bytes.Buffer
	origOut := stdlog.Writer()
	origFlags := stdlog.Flags()
	stdlog.SetOutput(&buf)
	stdlog.SetFlags(0)
	t.Cleanup(func() {
		stdlog.SetOutput(origOut)
		stdlog.SetFlags(origFlags)
	})
	return &buf
}

func TestInitTransportNoProxyAndNoRedirect(t *testing.T) {
	tr, ok := httpClient.Transport.(*http.Transport)
	if !ok {
		t.Fatalf("httpClient.Transport type = %T, want *http.Transport", httpClient.Transport)
	}
	if tr == http.DefaultTransport {
		t.Fatal("httpClient.Transport should be a clone of http.DefaultTransport, not the same pointer")
	}
	if tr.Proxy != nil {
		t.Fatal("httpClient.Transport.Proxy = non-nil, want nil")
	}
	if httpClient.CheckRedirect == nil {
		t.Fatal("httpClient.CheckRedirect = nil, want non-nil")
	}
	if err := httpClient.CheckRedirect(nil, nil); !errors.Is(err, http.ErrUseLastResponse) {
		t.Fatalf("CheckRedirect returned %v, want http.ErrUseLastResponse", err)
	}
}

func TestCompleteSuccess(t *testing.T) {
	t.Setenv("HTTP_PROXY", "http://127.0.0.1:1")
	t.Setenv("http_proxy", "http://127.0.0.1:1")

	var (
		gotMethod      string
		gotPath        string
		gotContentType string
		gotToken       string
		gotReq         request
	)

	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		gotMethod = r.Method
		gotPath = r.URL.Path
		gotContentType = r.Header.Get("Content-Type")
		gotToken = r.Header.Get("X-Sidecar-Token")
		body, err := io.ReadAll(r.Body)
		if err != nil {
			t.Errorf("ReadAll: %v", err)
			w.WriteHeader(http.StatusInternalServerError)
			return
		}
		if err := json.Unmarshal(body, &gotReq); err != nil {
			t.Errorf("Unmarshal request: %v", err)
			w.WriteHeader(http.StatusBadRequest)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		_, _ = io.WriteString(w, `{"startOffset":5,"endOffset":12,"replacement":"hello world","modelId":"ic-v1","modelLatencyMicros":42100,"probability":0.875}`)
	}))
	defer srv.Close()

	sc := &fakeSidecars{
		port:  serverPort(t, srv),
		token: "ephemeral-sidecar-token",
		ok:    true,
	}
	in := &lspb.GetInputCompletionRequest{
		CompletionId: "comp-123",
		CascadeId:    "casc-456",
		Content:      "fix the b",
		Cursor:       9,
	}

	resp, entry, err := Complete(context.Background(), sc, in)
	if err != nil {
		t.Fatalf("Complete() error = %v", err)
	}
	if sc.gotName != "input-completion/completer" {
		t.Errorf("RunningEndpoint name = %q, want %q", sc.gotName, "input-completion/completer")
	}
	if gotMethod != http.MethodPost {
		t.Errorf("HTTP method = %q, want POST", gotMethod)
	}
	if gotPath != "/complete" {
		t.Errorf("HTTP path = %q, want /complete", gotPath)
	}
	if gotContentType != "application/json" {
		t.Errorf("Content-Type = %q, want application/json", gotContentType)
	}
	if gotToken != "ephemeral-sidecar-token" {
		t.Errorf("X-Sidecar-Token = %q, want ephemeral-sidecar-token", gotToken)
	}
	if gotReq != (request{
		CompletionID: "comp-123",
		CascadeID:    "casc-456",
		Content:      "fix the b",
		Cursor:       9,
	}) {
		t.Errorf("decoded request = %+v, unexpected", gotReq)
	}

	if resp.GetCompletionId() != "comp-123" || resp.GetStartOffset() != 5 || resp.GetEndOffset() != 12 || resp.GetReplacement() != "hello world" {
		t.Errorf("resp = %+v, unexpected", resp)
	}
	if entry.GetId() != "comp-123" || entry.GetModelId() != "ic-v1" || entry.GetModelLatencyMicros() != 42100 || entry.GetProbability() != 0.875 {
		t.Errorf("entry = %+v, unexpected", entry)
	}
	if entry.GetCursor() != 0 || entry.GetSuggestionLength() != 0 || entry.GetCached() || entry.GetSelection() != nil || len(entry.GetUsedContexts()) != 0 {
		t.Errorf("unexpected extra fields populated on LogEntry: %+v", entry)
	}
}

func TestCompleteNilRequest(t *testing.T) {
	var gotBody string
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		b, _ := io.ReadAll(r.Body)
		gotBody = string(b)
		_, _ = io.WriteString(w, `{"startOffset":0,"endOffset":0,"replacement":""}`)
	}))
	defer srv.Close()

	sc := &fakeSidecars{port: serverPort(t, srv), token: "", ok: true}
	resp, entry, err := Complete(context.Background(), sc, nil)
	if err != nil {
		t.Fatalf("Complete(nil req) error = %v", err)
	}
	if gotBody != `{"completionId":"","cascadeId":"","content":"","cursor":0}` {
		t.Errorf("request body = %s", gotBody)
	}
	if resp.GetCompletionId() != "" || entry.GetId() != "" {
		t.Errorf("unexpected non-empty IDs: resp=%+v entry=%+v", resp, entry)
	}
}

func TestCompleteSidecarNotRunning(t *testing.T) {
	sc := &fakeSidecars{ok: false}
	resp, entry, err := Complete(context.Background(), sc, &lspb.GetInputCompletionRequest{CompletionId: "c1"})
	if !errors.Is(err, ErrNoSidecar) {
		t.Fatalf("err = %v, want ErrNoSidecar", err)
	}
	if resp != nil || entry != nil {
		t.Fatalf("resp=%v entry=%v, want nil, nil", resp, entry)
	}
	if sc.gotName != "input-completion/completer" {
		t.Errorf("RunningEndpoint name = %q, want %q", sc.gotName, "input-completion/completer")
	}
}

func TestCompleteNotListeningDialError(t *testing.T) {
	resetLogLimiters(t)
	logs := captureStdLog(t)

	// Bind and immediately close a loopback listener to obtain a port refusing connections.
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatalf("net.Listen: %v", err)
	}
	_, portStr, _ := net.SplitHostPort(ln.Addr().String())
	port, _ := strconv.Atoi(portStr)
	_ = ln.Close()

	sc := &fakeSidecars{port: port, token: "tok", ok: true}

	resp, entry, err := Complete(context.Background(), sc, &lspb.GetInputCompletionRequest{CompletionId: "c1"})
	if !errors.Is(err, ErrNoSidecar) {
		t.Fatalf("err = %v, want ErrNoSidecar", err)
	}
	if resp != nil || entry != nil {
		t.Fatalf("resp=%v entry=%v, want nil, nil", resp, entry)
	}
	wantSubstr := `[INFO] Input completion sidecar "input-completion/completer" doesn't accept connections, using the built-in engine:`
	if !strings.Contains(logs.String(), wantSubstr) {
		t.Errorf("logs = %q, want substring %q", logs.String(), wantSubstr)
	}

	// Second call within 1 minute should be suppressed by notListeningLog.
	logs.Reset()
	_, _, err = Complete(context.Background(), sc, &lspb.GetInputCompletionRequest{CompletionId: "c2"})
	if !errors.Is(err, ErrNoSidecar) {
		t.Fatalf("second err = %v, want ErrNoSidecar", err)
	}
	if logs.Len() != 0 {
		t.Errorf("expected second dial failure log to be rate-limited, got %q", logs.String())
	}
}

func TestCompleteContextCanceled(t *testing.T) {
	resetLogLimiters(t)
	logs := captureStdLog(t)

	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		t.Error("server should not be reached with already-canceled context")
	}))
	defer srv.Close()

	ctx, cancel := context.WithCancel(context.Background())
	cancel()

	sc := &fakeSidecars{port: serverPort(t, srv), token: "tok", ok: true}
	resp, entry, err := Complete(ctx, sc, &lspb.GetInputCompletionRequest{CompletionId: "c1"})
	if !errors.Is(err, context.Canceled) {
		t.Fatalf("err = %v, want context.Canceled", err)
	}
	if errors.Is(err, ErrNoSidecar) {
		t.Fatalf("err should not be ErrNoSidecar when context is canceled")
	}
	if strings.Contains(err.Error(), "input completion sidecar") {
		t.Errorf("expected unwrapped error when ctx.Err() != nil, got %q", err.Error())
	}
	if resp != nil || entry != nil {
		t.Fatalf("resp=%v entry=%v, want nil, nil", resp, entry)
	}
	if logs.Len() != 0 {
		t.Errorf("expected no log on canceled context, got %q", logs.String())
	}
}

func TestCompleteRedirectNotFollowed(t *testing.T) {
	resetLogLimiters(t)
	logs := captureStdLog(t)

	targetHit := false
	target := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		targetHit = true
		_, _ = io.WriteString(w, `{"replacement":"redirected"}`)
	}))
	defer target.Close()

	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		http.Redirect(w, r, target.URL+"/complete", http.StatusFound)
	}))
	defer srv.Close()

	sc := &fakeSidecars{port: serverPort(t, srv), token: "secret-tok", ok: true}
	_, _, err := Complete(context.Background(), sc, &lspb.GetInputCompletionRequest{CompletionId: "c1"})
	if err == nil {
		t.Fatal("expected error on 302 redirect")
	}
	if targetHit {
		t.Fatal("redirect target was contacted; CheckRedirect failed to block redirect")
	}
	if !strings.Contains(err.Error(), `input completion sidecar "input-completion/completer": unexpected status "302 Found":`) {
		t.Errorf("err = %q, want unexpected status 302 Found", err.Error())
	}
	if !strings.Contains(logs.String(), `[WARN] Input completion sidecar "input-completion/completer" failed:`) {
		t.Errorf("logs = %q, want warning log", logs.String())
	}
}

func TestCompleteNonOKStatusOrderAndTruncation(t *testing.T) {
	resetLogLimiters(t)
	logs := captureStdLog(t)

	// Return >16KB body with 503 status to verify status check precedes size check
	// and body preview is truncated to 200 bytes via %.200q.
	bigErrBody := strings.Repeat("E", maxResponseBytes+500)
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusServiceUnavailable)
		_, _ = io.WriteString(w, bigErrBody)
	}))
	defer srv.Close()

	sc := &fakeSidecars{port: serverPort(t, srv), token: "tok", ok: true}
	_, _, err := Complete(context.Background(), sc, &lspb.GetInputCompletionRequest{CompletionId: "c1"})
	if err == nil {
		t.Fatal("expected error on 503")
	}
	want := fmt.Sprintf(`input completion sidecar "input-completion/completer": unexpected status "503 Service Unavailable": %q`, strings.Repeat("E", 200))
	if err.Error() != want {
		t.Errorf("err = %q\nwant  %q", err.Error(), want)
	}
	if !strings.Contains(logs.String(), `[WARN] Input completion sidecar "input-completion/completer" failed:`) {
		t.Errorf("logs = %q, want warning log", logs.String())
	}

	// Second failure within 1 minute should be rate-limited.
	logs.Reset()
	_, _, err = Complete(context.Background(), sc, &lspb.GetInputCompletionRequest{CompletionId: "c2"})
	if err == nil {
		t.Fatal("expected error on second 503")
	}
	if logs.Len() != 0 {
		t.Errorf("expected second failure log to be rate-limited, got %q", logs.String())
	}
}

func TestCompleteResponseSizeCap(t *testing.T) {
	resetLogLimiters(t)

	t.Run("exact limit succeeds", func(t *testing.T) {
		prefix := `{"replacement":"ok"}`
		padded := prefix + strings.Repeat(" ", maxResponseBytes-len(prefix))
		if len(padded) != maxResponseBytes {
			t.Fatalf("len(padded)=%d, want %d", len(padded), maxResponseBytes)
		}
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			_, _ = io.WriteString(w, padded)
		}))
		defer srv.Close()

		sc := &fakeSidecars{port: serverPort(t, srv), token: "tok", ok: true}
		resp, _, err := Complete(context.Background(), sc, &lspb.GetInputCompletionRequest{CompletionId: "c1"})
		if err != nil {
			t.Fatalf("exact-limit response failed: %v", err)
		}
		if resp.GetReplacement() != "ok" {
			t.Errorf("replacement = %q, want ok", resp.GetReplacement())
		}
	})

	t.Run("one byte over limit fails", func(t *testing.T) {
		oversized := strings.Repeat(" ", maxResponseBytes+1)
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			_, _ = io.WriteString(w, oversized)
		}))
		defer srv.Close()

		sc := &fakeSidecars{port: serverPort(t, srv), token: "tok", ok: true}
		_, _, err := Complete(context.Background(), sc, &lspb.GetInputCompletionRequest{CompletionId: "c1"})
		if err == nil {
			t.Fatal("expected error for oversized response")
		}
		want := `input completion sidecar "input-completion/completer": response exceeds 16384 bytes`
		if err.Error() != want {
			t.Errorf("err = %q, want %q", err.Error(), want)
		}
	})
}

func TestCompleteInvalidJSON(t *testing.T) {
	resetLogLimiters(t)

	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		_, _ = io.WriteString(w, `{not json`)
	}))
	defer srv.Close()

	sc := &fakeSidecars{port: serverPort(t, srv), token: "tok", ok: true}
	_, _, err := Complete(context.Background(), sc, &lspb.GetInputCompletionRequest{CompletionId: "c1"})
	if err == nil {
		t.Fatal("expected error on invalid JSON")
	}
	if !strings.Contains(err.Error(), `input completion sidecar "input-completion/completer": decoding response:`) {
		t.Errorf("err = %q, want decoding response error", err.Error())
	}
}

func TestCompleteReadBodyError(t *testing.T) {
	resetLogLimiters(t)

	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Length", "100")
		w.WriteHeader(http.StatusOK)
		_, _ = io.WriteString(w, "short")
		if hj, ok := w.(http.Hijacker); ok {
			conn, _, err := hj.Hijack()
			if err == nil {
				_ = conn.Close()
			}
		}
	}))
	defer srv.Close()

	sc := &fakeSidecars{port: serverPort(t, srv), token: "tok", ok: true}
	_, _, err := Complete(context.Background(), sc, &lspb.GetInputCompletionRequest{CompletionId: "c1"})
	if err == nil {
		t.Fatal("expected error on truncated body")
	}
	if !strings.Contains(err.Error(), `input completion sidecar "input-completion/completer": reading response:`) {
		t.Errorf("err = %q, want reading response error", err.Error())
	}
}

func TestNotListeningHelper(t *testing.T) {
	dialErr := &net.OpError{Op: "dial", Net: "tcp", Err: errors.New("connection refused")}
	readErr := &net.OpError{Op: "read", Net: "tcp", Err: errors.New("reset")}

	if !notListening(dialErr) {
		t.Error("notListening(dialErr) = false, want true")
	}
	if !notListening(fmt.Errorf("wrapped: %w", dialErr)) {
		t.Error("notListening(wrapped dialErr) = false, want true")
	}
	if notListening(readErr) {
		t.Error("notListening(readErr) = true, want false")
	}
	if notListening(errors.New("plain error")) {
		t.Error("notListening(plain error) = true, want false")
	}
}

func TestRateSometimes(t *testing.T) {
	t.Run("First and Every", func(t *testing.T) {
		s := rateSometimes{First: 2, Every: 3}
		var ran []int
		for i := 0; i < 8; i++ {
			s.Do(func() { ran = append(ran, i) })
		}
		// count 0 (always), 1 (<First), 3 (%3==0), 6 (%3==0)
		want := []int{0, 1, 3, 6}
		if len(ran) != len(want) {
			t.Fatalf("ran = %v, want %v", ran, want)
		}
		for i := range want {
			if ran[i] != want[i] {
				t.Fatalf("ran = %v, want %v", ran, want)
			}
		}
	})

	t.Run("Interval", func(t *testing.T) {
		s := rateSometimes{Interval: 20 * time.Millisecond}
		calls := 0
		s.Do(func() { calls++ }) // count == 0 -> runs
		s.Do(func() { calls++ }) // immediately after -> skipped
		if calls != 1 {
			t.Fatalf("calls = %d, want 1", calls)
		}
		time.Sleep(25 * time.Millisecond)
		s.Do(func() { calls++ }) // elapsed >= Interval -> runs
		if calls != 2 {
			t.Fatalf("calls = %d, want 2", calls)
		}
	})
}

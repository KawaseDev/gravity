package ccpahttp

import (
	"bufio"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"google.golang.org/genproto/googleapis/rpc/errdetails"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
	"google.golang.org/protobuf/types/known/durationpb"

	"lsrestored/cortex/utils"
	contentpb "lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	aipredpb "lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	"lsrestored/model_api/transports"
)

func ptrThinkingLevel(l contentpb.GenerationConfig_ThinkingConfig_ThinkingLevel) *contentpb.GenerationConfig_ThinkingConfig_ThinkingLevel {
	return &l
}

func makeSampleRequest(level *contentpb.GenerationConfig_ThinkingConfig_ThinkingLevel) *v1internalpb.GenerateContentRequest {
	inner := &aipredpb.GenerateContentRequest{
		Model:          "models/gemini-2.5-pro",
		ServiceAccount: "sa@example.iam.gserviceaccount.com",
		Contents: []*contentpb.Content{
			{
				Role:  "user",
				Parts: []*contentpb.Part{{Data: &contentpb.Part_Text{Text: "hello"}}},
			},
		},
	}
	if level != nil {
		inner.GenerationConfig = &contentpb.GenerationConfig{
			ThinkingConfig: &contentpb.GenerationConfig_ThinkingConfig{
				ThinkingLevel: level,
			},
		}
	}
	return &v1internalpb.GenerateContentRequest{
		Project:      "orig-project",
		RequestId:    "orig-req-id",
		Model:        "orig-model",
		UserPromptId: "secret-user-prompt-id",
		UserAgent:    "orig-ua",
		Request:      inner,
	}
}

func TestMarshalRequest_ThinkingLevelEnumMode(t *testing.T) {
	t.Run("string_enums_for_low_through_minimal", func(t *testing.T) {
		for _, tc := range []struct {
			level contentpb.GenerationConfig_ThinkingConfig_ThinkingLevel
			want  string
		}{
			{contentpb.GenerationConfig_ThinkingConfig_LOW, `"LOW"`},
			{contentpb.GenerationConfig_ThinkingConfig_MEDIUM, `"MEDIUM"`},
			{contentpb.GenerationConfig_ThinkingConfig_HIGH, `"HIGH"`},
			{contentpb.GenerationConfig_ThinkingConfig_MINIMAL, `"MINIMAL"`},
		} {
			b, err := MarshalRequest(makeSampleRequest(ptrThinkingLevel(tc.level)))
			if err != nil {
				t.Fatalf("MarshalRequest(%v) error: %v", tc.level, err)
			}
			if !strings.Contains(string(b), tc.want) {
				t.Errorf("MarshalRequest(%v) = %s, want string enum %s", tc.level, string(b), tc.want)
			}
		}
	})

	t.Run("numeric_enums_above_minimal", func(t *testing.T) {
		for _, tc := range []struct {
			level contentpb.GenerationConfig_ThinkingConfig_ThinkingLevel
			want  string
		}{
			{contentpb.GenerationConfig_ThinkingConfig_EXTRA_HIGH, `"thinkingLevel":5`},
			{contentpb.GenerationConfig_ThinkingConfig_MAX, `"thinkingLevel":6`},
			{contentpb.GenerationConfig_ThinkingConfig_XHIGH, `"thinkingLevel":7`},
		} {
			b, err := MarshalRequest(makeSampleRequest(ptrThinkingLevel(tc.level)))
			if err != nil {
				t.Fatalf("MarshalRequest(%v) error: %v", tc.level, err)
			}
			compact := strings.ReplaceAll(string(b), " ", "")
			if !strings.Contains(compact, tc.want) {
				t.Errorf("MarshalRequest(%v) = %s, want numeric enum %s", tc.level, compact, tc.want)
			}
		}
	})

	t.Run("nil_request", func(t *testing.T) {
		b, err := MarshalRequest(nil)
		if err != nil {
			t.Fatalf("MarshalRequest(nil) error: %v", err)
		}
		if string(b) != "{}" {
			t.Errorf("MarshalRequest(nil) = %q, want {}", string(b))
		}
	})
}

func TestShallowCloneAndStamp(t *testing.T) {
	t.Run("strips_user_prompt_id_and_service_account_without_mutating_caller", func(t *testing.T) {
		req := makeSampleRequest(ptrThinkingLevel(contentpb.GenerationConfig_ThinkingConfig_HIGH))
		out := shallowCloneAndStamp(req, "stamped-project", "stamped-ua", "stamped-model", "stamped-req-id")

		if out.Project != "stamped-project" || out.UserAgent != "stamped-ua" || out.Model != "stamped-model" || out.RequestId != "stamped-req-id" {
			t.Fatalf("unexpected stamped fields: %+v", out)
		}
		if out.UserPromptId != "" {
			t.Errorf("UserPromptId should be stripped, got %q", out.UserPromptId)
		}
		if out.Request == nil {
			t.Fatal("out.Request is nil")
		}
		if out.Request == req.Request {
			t.Error("expected inner request to be shallow-cloned when ServiceAccount is non-empty")
		}
		if out.Request.ServiceAccount != "" {
			t.Errorf("inner ServiceAccount should be stripped, got %q", out.Request.ServiceAccount)
		}
		if out.Request.Model != req.Request.Model || len(out.Request.Contents) != 1 {
			t.Errorf("inner fields were not preserved: %+v", out.Request)
		}
		// Caller's request remains untouched.
		if req.UserPromptId != "secret-user-prompt-id" || req.Request.ServiceAccount != "sa@example.iam.gserviceaccount.com" {
			t.Error("caller request was mutated")
		}
	})

	t.Run("shares_inner_request_when_service_account_empty", func(t *testing.T) {
		req := makeSampleRequest(nil)
		req.Request.ServiceAccount = ""
		out := shallowCloneAndStamp(req, "", "", "", "")

		if out.Request != req.Request {
			t.Error("expected inner request pointer to be shared when ServiceAccount is empty")
		}
		if out.Project != "orig-project" || out.UserAgent != "orig-ua" || out.Model != "orig-model" || out.RequestId != "orig-req-id" {
			t.Errorf("expected original envelope fields preserved when overrides empty, got %+v", out)
		}
		if out.UserPromptId != "" {
			t.Errorf("UserPromptId should still be stripped, got %q", out.UserPromptId)
		}
	})

	t.Run("nil_req_stamps_overrides", func(t *testing.T) {
		out := shallowCloneAndStamp(nil, "p", "ua", "m", "rid")
		if out.Project != "p" || out.UserAgent != "ua" || out.Model != "m" || out.RequestId != "rid" {
			t.Errorf("unexpected stamped output for nil req: %+v", out)
		}
	})
}

func TestNewAndEndpointURL(t *testing.T) {
	if _, err := New(Config{BaseURL: "://bad"}); err == nil {
		t.Fatal("expected error for invalid BaseURL")
	}
	if _, err := New(Config{BaseURL: "relative/path"}); err == nil {
		t.Fatal("expected error for BaseURL without scheme/host")
	}

	tr, err := New(Config{BaseURL: "  https://example.googleapis.com///  "})
	if err != nil {
		t.Fatalf("New failed: %v", err)
	}
	if tr.baseURL != "https://example.googleapis.com" {
		t.Errorf("baseURL = %q", tr.baseURL)
	}
	if tr.idleTimeout != defaultIdleTimeout || tr.unaryTimeout != defaultUnaryTimeout || tr.catalogFetchTimeout != defaultCatalogFetchTimeout {
		t.Errorf("unexpected default timeouts: idle=%v unary=%v catalog=%v", tr.idleTimeout, tr.unaryTimeout, tr.catalogFetchTimeout)
	}

	u, err := tr.endpointURL(context.Background(), "streamGenerateContent", map[string]string{"alt": "sse"})
	if err != nil {
		t.Fatalf("endpointURL error: %v", err)
	}
	if u != "https://example.googleapis.com/v1internal:streamGenerateContent?alt=sse" {
		t.Errorf("endpointURL = %q", u)
	}

	// Dynamic BaseURLFunc overrides baseURL and falls back to defaultBaseURL if empty.
	dyn := ""
	trDyn, err := New(Config{
		BaseURLFunc: func(context.Context) string { return dyn },
		IdleTimeout: -1,
	})
	if err != nil {
		t.Fatalf("New dynamic failed: %v", err)
	}
	if trDyn.idleTimeout != -1 {
		t.Errorf("expected negative IdleTimeout preserved, got %v", trDyn.idleTimeout)
	}
	u, err = trDyn.endpointURL(context.Background(), "generateContent", nil)
	if err != nil || u != "https://cloudcode-pa.googleapis.com/v1internal:generateContent" {
		t.Errorf("fallback endpointURL = %q, err=%v", u, err)
	}
	dyn = "https://custom.endpoint.test/"
	u, err = trDyn.endpointURL(context.Background(), "generateContent", nil)
	if err != nil || u != "https://custom.endpoint.test/v1internal:generateContent" {
		t.Errorf("dynamic endpointURL = %q, err=%v", u, err)
	}
}

func TestParseSSEBlockAndSplitFunc(t *testing.T) {
	ev, data := parseSSEBlock(": keepalive\r\nevent: message \r\ndata: line1\r\ndata:  line2 ")
	if ev != "message" || data != "line1\nline2" {
		t.Fatalf("parseSSEBlock got event=%q data=%q", ev, data)
	}

	// Feed mixed LF/CRLF SSE blocks 1 byte at a time to exercise the scanned-3 overlap logic.
	raw := "data: {\"a\":1}\n\ndata: {\"b\":2}\r\n\r\nevent: done\r\ndata: {\"c\":3}\r"
	pr, pw := io.Pipe()
	go func() {
		for i := 0; i < len(raw); i++ {
			_, _ = pw.Write([]byte{raw[i]})
		}
		_ = pw.Close()
	}()

	scanner := bufio.NewScanner(pr)
	scanner.Split(newSSESplitFunc())
	var blocks []string
	for scanner.Scan() {
		blocks = append(blocks, scanner.Text())
	}
	if err := scanner.Err(); err != nil {
		t.Fatalf("scanner.Err() = %v", err)
	}
	want := []string{
		`data: {"a":1}`,
		`data: {"b":2}`,
		"event: done\r\ndata: {\"c\":3}",
	}
	if len(blocks) != len(want) {
		t.Fatalf("got %d blocks %q, want %d %q", len(blocks), blocks, len(want), want)
	}
	for i := range want {
		if blocks[i] != want[i] {
			t.Errorf("block[%d] = %q, want %q", i, blocks[i], want[i])
		}
	}
}

func TestHTTPErrorAndNormalizeHTTPError(t *testing.T) {
	t.Run("google_rpc_status_with_error_info_and_retry_info", func(t *testing.T) {
		body := `{
			"error": {
				"code": 429,
				"message": "Resource has been exhausted",
				"status": "RESOURCE_EXHAUSTED",
				"details": [
					{
						"@type": "type.googleapis.com/google.rpc.ErrorInfo",
						"reason": "RATE_LIMIT_EXCEEDED",
						"domain": "cloudcode-pa.googleapis.com",
						"metadata": {"error_number": "ERR-4290"}
					},
					{
						"@type": "type.googleapis.com/google.rpc.RetryInfo",
						"retryDelay": "7s"
					}
				]
			}
		}`
		resp := &http.Response{
			Status:     "429 Too Many Requests",
			StatusCode: http.StatusTooManyRequests,
			Header: http.Header{
				"X-Goog-Sherlog-Link":         {"https://sherlog/123"},
				"X-Cloudaicompanion-Trace-Id": {"abc123"},
			},
		}
		he := httpErrorFromResponse(resp, []byte(body))
		resp.Header.Set("X-Goog-Sherlog-Link", "mutated")
		if he.SherlogLink != "https://sherlog/123" || he.TraceID != "abc123" {
			t.Fatalf("unexpected sherlog/trace: %+v", he)
		}
		if he.Response.Header.Get("X-Goog-Sherlog-Link") != "https://sherlog/123" {
			t.Error("expected response headers to be cloned")
		}

		norm := normalizeHTTPError(he, false)
		te, ok := transports.AsTransportError(norm)
		if !ok {
			t.Fatalf("expected *TransportError, got %T", norm)
		}
		if te.Code != codes.ResourceExhausted || te.HTTPStatus != 429 {
			t.Errorf("code=%v status=%d", te.Code, te.HTTPStatus)
		}
		if te.Message != "Resource has been exhausted" {
			t.Errorf("message=%q", te.Message)
		}
		if te.ErrorInfo == nil || te.ErrorInfo.GetReason() != "RATE_LIMIT_EXCEEDED" {
			t.Errorf("ErrorInfo=%+v", te.ErrorInfo)
		}
		if d, ok := te.RetryDelay(); !ok || d != 7*time.Second {
			t.Errorf("RetryDelay=(%v, %v), want (7s, true)", d, ok)
		}

		// Re-normalizing mid-stream marks without duplicating details.
		marked := normalizeHTTPError(norm, true)
		if !transports.IsMidStreamError(marked) {
			t.Error("expected mid-stream flag set")
		}
	})

	t.Run("retry_after_header_seconds_and_http_date", func(t *testing.T) {
		he := httpErrorFromResponse(&http.Response{
			Status:     "503 Service Unavailable",
			StatusCode: http.StatusServiceUnavailable,
			Header:     http.Header{"Retry-After": {"12"}},
		}, []byte("unavailable"))
		norm := normalizeHTTPError(he, false)
		d, ok := transports.ExtractRetryDelay(norm)
		if !ok || d != 12*time.Second {
			t.Errorf("Retry-After seconds: got (%v, %v), want (12s, true)", d, ok)
		}

		future := time.Now().UTC().Add(30 * time.Second).Format(http.TimeFormat)
		heDate := httpErrorFromResponse(&http.Response{
			Status:     "503 Service Unavailable",
			StatusCode: http.StatusServiceUnavailable,
			Header:     http.Header{"Retry-After": {future}},
		}, []byte("unavailable"))
		dDate, ok := transports.ExtractRetryDelay(normalizeHTTPError(heDate, false))
		if !ok || dDate < 20*time.Second || dDate > 35*time.Second {
			t.Errorf("Retry-After date: got (%v, %v)", dDate, ok)
		}
	})

	t.Run("http_error_formatting_variants_and_402_code", func(t *testing.T) {
		empty := &utils.HTTPError{StatusCode: 500}
		if formatHTTPError(empty) != "request failed with empty body (code 500)" {
			t.Errorf("empty formatHTTPError = %q", formatHTTPError(empty))
		}

		nested := &utils.HTTPError{
			StatusCode: 400,
			Body:       `{"error":{"code":400,"status":"INVALID_ARGUMENT","message":"{\"type\":\"error\",\"error\":{\"type\":\"invalid_request_error\",\"message\":\"bad input\"}}"}}`,
		}
		if want := "INVALID_ARGUMENT (code 400): invalid_request_error: bad input"; formatHTTPError(nested) != want {
			t.Errorf("nested formatHTTPError = %q, want %q", formatHTTPError(nested), want)
		}

		htmlErr := &utils.HTTPError{
			StatusCode: 502,
			Body:       "<html><head><title>502  Bad &amp; Gateway</title></head><body>oops</body></html>",
			Response:   &http.Response{Header: http.Header{"Content-Type": {"text/html; charset=utf-8"}}},
		}
		if want := `request failed (code 502): HTML response "502 Bad & Gateway"`; formatHTTPError(htmlErr) != want {
			t.Errorf("html formatHTTPError = %q, want %q", formatHTTPError(htmlErr), want)
		}

		pay := &utils.HTTPError{StatusCode: http.StatusPaymentRequired, Body: "billing required"}
		if httpErrorGRPCStatus(pay).Code() != codes.ResourceExhausted {
			t.Errorf("402 GRPCStatus code = %v, want ResourceExhausted", httpErrorGRPCStatus(pay).Code())
		}
	})
}

func TestUnary_EndToEnd(t *testing.T) {
	var gotPath, gotMethod, gotCT, gotUA, gotStatic, gotMeta, gotAuth string
	var gotMulti []string
	var gotBody map[string]any

	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		gotPath = r.URL.RequestURI()
		gotMethod = r.Method
		gotCT = r.Header.Get("Content-Type")
		gotUA = r.Header.Get("User-Agent")
		gotStatic = r.Header.Get("X-Static")
		gotMulti = r.Header.Values("X-Multi")
		gotMeta = r.Header.Get("X-Override")
		gotAuth = r.Header.Get("Authorization")

		raw, _ := io.ReadAll(r.Body)
		_ = json.Unmarshal(raw, &gotBody)

		w.Header().Set("Content-Type", "application/json")
		_, _ = io.WriteString(w, `{"response":{"candidates":[{"content":{"role":"model","parts":[{"text":"hi there"}]}}]},"unknownTopLevelField":123}`)
	}))
	defer srv.Close()

	staticHdr := http.Header{
		"X-Static":   {"from-static"},
		"X-Multi":    {"a", "b"},
		"X-Override": {"from-static"},
	}
	tr, err := New(Config{
		BaseURL:     srv.URL,
		Project:     "cfg-project",
		ProjectFunc: func(context.Context) (string, error) { return "func-project", nil },
		UserAgent:   "antigravity/1.0",
		Headers:     staticHdr,
		SetHeaders: func(_ context.Context, req *http.Request) error {
			req.Header.Set("Authorization", "Bearer tok-123")
			return nil
		},
	})
	if err != nil {
		t.Fatalf("New failed: %v", err)
	}
	// Mutating staticHdr after New must not affect Transport.
	staticHdr.Set("X-Static", "mutated")

	resp, err := tr.Unary(context.Background(), transports.CallMetadata{
		Model:     "gemini-3-pro",
		RequestID: "req-99",
		Headers:   map[string]string{"X-Override": "from-meta"},
	}, makeSampleRequest(ptrThinkingLevel(contentpb.GenerationConfig_ThinkingConfig_EXTRA_HIGH)))
	if err != nil {
		t.Fatalf("Unary failed: %v", err)
	}

	if gotMethod != http.MethodPost || gotPath != "/v1internal:generateContent" {
		t.Errorf("method=%s path=%s", gotMethod, gotPath)
	}
	if gotCT != "application/json" || gotUA != "antigravity/1.0" || gotStatic != "from-static" || gotMeta != "from-meta" || gotAuth != "Bearer tok-123" {
		t.Errorf("headers ct=%q ua=%q static=%q meta=%q auth=%q", gotCT, gotUA, gotStatic, gotMeta, gotAuth)
	}
	if len(gotMulti) != 2 || gotMulti[0] != "a" || gotMulti[1] != "b" {
		t.Errorf("X-Multi = %v", gotMulti)
	}
	if gotBody["project"] != "func-project" || gotBody["userAgent"] != "antigravity/1.0" || gotBody["model"] != "gemini-3-pro" || gotBody["requestId"] != "req-99" {
		t.Errorf("envelope body = %v", gotBody)
	}
	if _, exists := gotBody["userPromptId"]; exists {
		t.Errorf("userPromptId should be stripped from wire body: %v", gotBody)
	}
	innerMap, _ := gotBody["request"].(map[string]any)
	if _, exists := innerMap["serviceAccount"]; exists {
		t.Errorf("inner serviceAccount should be stripped from wire body: %v", innerMap)
	}
	if text := resp.GetResponse().GetCandidates()[0].GetContent().GetParts()[0].GetText(); text != "hi there" {
		t.Errorf("response text = %q, want %q", text, "hi there")
	}

	// Nil request error.
	if _, err := tr.Unary(context.Background(), transports.CallMetadata{}, nil); err == nil || !strings.Contains(err.Error(), "GenerateContentRequest is nil") {
		t.Errorf("expected nil request error, got %v", err)
	}
}

func TestUnary_InternalTimeout(t *testing.T) {
	release := make(chan struct{})
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		select {
		case <-release:
		case <-r.Context().Done():
		}
	}))
	defer func() {
		close(release)
		srv.Close()
	}()

	tr, err := New(Config{BaseURL: srv.URL})
	if err != nil {
		t.Fatalf("New failed: %v", err)
	}
	tr.unaryTimeout = 40 * time.Millisecond

	_, err = tr.Unary(context.Background(), transports.CallMetadata{}, makeSampleRequest(nil))
	if err == nil {
		t.Fatal("expected timeout error")
	}
	te, ok := transports.AsTransportError(err)
	if !ok || te.Code != codes.DeadlineExceeded {
		t.Fatalf("expected DeadlineExceeded TransportError, got %T %v", err, err)
	}
	if !strings.Contains(err.Error(), "(timed out after 40ms)") {
		t.Errorf("unexpected timeout message: %q", err.Error())
	}
}

func TestTransport_ClientFuncAndRoundTripperAndErrors(t *testing.T) {
	// HTTPClientFunc returning nil client.
	trNilClient, err := New(Config{
		BaseURL:        "https://example.test",
		HTTPClientFunc: func(context.Context) (*http.Client, error) { return nil, nil },
	})
	if err != nil {
		t.Fatalf("New failed: %v", err)
	}
	_, err = trNilClient.Unary(context.Background(), transports.CallMetadata{}, makeSampleRequest(nil))
	if err == nil || !strings.Contains(err.Error(), "HTTPClientFunc returned nil *http.Client") {
		t.Fatalf("expected nil client error, got %v", err)
	}

	// ProjectFunc error and SetHeaders error are normalized to *TransportError.
	trProjErr, _ := New(Config{
		BaseURL:     "https://example.test",
		ProjectFunc: func(context.Context) (string, error) { return "", errors.New("project lookup failed") },
	})
	_, err = trProjErr.Stream(context.Background(), transports.CallMetadata{}, makeSampleRequest(nil))
	if _, ok := transports.AsTransportError(err); !ok || !strings.Contains(err.Error(), "project lookup failed") {
		t.Errorf("expected normalized project error, got %T %v", err, err)
	}

	trHdrErr, _ := New(Config{
		BaseURL: "https://example.test",
		SetHeaders: func(context.Context, *http.Request) error {
			return errors.New("token mint failed")
		},
	})
	_, err = trHdrErr.Stream(context.Background(), transports.CallMetadata{}, makeSampleRequest(nil))
	if _, ok := transports.AsTransportError(err); !ok || !strings.Contains(err.Error(), "token mint failed") {
		t.Errorf("expected normalized SetHeaders error, got %T %v", err, err)
	}

	// Custom RoundTripper wrapped when HTTPClient and HTTPClientFunc are nil.
	var rtCalled bool
	rt := roundTripperFunc(func(req *http.Request) (*http.Response, error) {
		rtCalled = true
		return &http.Response{
			StatusCode: http.StatusOK,
			Status:     "200 OK",
			Header:     http.Header{"Content-Type": {"application/json"}},
			Body:       io.NopCloser(strings.NewReader(`{"response":{}}`)),
		}, nil
	})
	trRT, err := New(Config{BaseURL: "https://example.test", RoundTripper: rt})
	if err != nil {
		t.Fatalf("New with RoundTripper failed: %v", err)
	}
	if _, err := trRT.Unary(context.Background(), transports.CallMetadata{}, makeSampleRequest(nil)); err != nil {
		t.Fatalf("Unary with RoundTripper failed: %v", err)
	}
	if !rtCalled {
		t.Error("expected custom RoundTripper to be invoked")
	}
}

type roundTripperFunc func(*http.Request) (*http.Response, error)

func (f roundTripperFunc) RoundTrip(req *http.Request) (*http.Response, error) {
	return f(req)
}

func TestStream_MultiChunkAndInBandErrors(t *testing.T) {
	t.Run("multi_chunk_skips_empty_and_comments", func(t *testing.T) {
		var gotURI, gotAccept string
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			gotURI = r.URL.RequestURI()
			gotAccept = r.Header.Get("Accept")
			w.Header().Set("Content-Type", "text/event-stream")
			w.Header().Set("X-Custom-Resp", "ok")
			flusher, _ := w.(http.Flusher)

			chunks := []string{
				": keepalive\n\n",
				"data: {}\n\n",
				"data: {\"response\":{\"candidates\":[{\"content\":{\"role\":\"model\",\"parts\":[{\"text\":\"chunk1\"}]}}]}}\n\n",
				"data: {\"response\":{\"candidates\":[{\"content\":{\"role\":\"model\",\"parts\":[{\"text\":\"chunk2\"}]}}]},\"extra\":true}\r\n\r\n",
			}
			for _, c := range chunks {
				_, _ = io.WriteString(w, c)
				if flusher != nil {
					flusher.Flush()
				}
			}
		}))
		defer srv.Close()

		tr, err := New(Config{BaseURL: srv.URL, Project: "p1"})
		if err != nil {
			t.Fatalf("New failed: %v", err)
		}
		recv, err := tr.Stream(context.Background(), transports.CallMetadata{}, makeSampleRequest(nil))
		if err != nil {
			t.Fatalf("Stream failed: %v", err)
		}
		defer recv.Close()

		if gotURI != "/v1internal:streamGenerateContent?alt=sse" {
			t.Errorf("URI = %q", gotURI)
		}
		if gotAccept != "" {
			t.Errorf("expected no Accept header set by ccpahttp, got %q", gotAccept)
		}
		if recv.Header().Get("X-Custom-Resp") != "ok" {
			t.Errorf("missing response header: %v", recv.Header())
		}

		var texts []string
		for {
			msg, err := recv.Recv()
			if errors.Is(err, io.EOF) {
				break
			}
			if err != nil {
				t.Fatalf("Recv error: %v", err)
			}
			texts = append(texts, msg.GetResponse().GetCandidates()[0].GetContent().GetParts()[0].GetText())
		}
		if len(texts) != 2 || texts[0] != "chunk1" || texts[1] != "chunk2" {
			t.Errorf("got texts %v, want [chunk1 chunk2]", texts)
		}
		// Calling Recv after EOF returns io.EOF; Close is idempotent.
		if _, err := recv.Recv(); !errors.Is(err, io.EOF) {
			t.Errorf("post-EOF Recv = %v, want io.EOF", err)
		}
		if err := recv.Close(); err != nil {
			t.Errorf("second Close() = %v", err)
		}
	})

	t.Run("in_band_json_error_mid_stream", func(t *testing.T) {
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.Header().Set("Content-Type", "text/event-stream")
			w.Header().Set("X-Goog-Sherlog-Link", "https://sherlog/mid")
			w.Header().Set("X-Cloudaicompanion-Trace-Id", "trace-mid")
			_, _ = io.WriteString(w, "data: {\"response\":{\"candidates\":[{\"content\":{\"parts\":[{\"text\":\"first\"}]}}]}}\n\n")
			_, _ = io.WriteString(w, `{"error":{"code":503,"message":"backend overloaded","status":"UNAVAILABLE"}}`+"\n\n")
		}))
		defer srv.Close()

		tr, _ := New(Config{BaseURL: srv.URL})
		recv, err := tr.Stream(context.Background(), transports.CallMetadata{}, makeSampleRequest(nil))
		if err != nil {
			t.Fatalf("Stream failed: %v", err)
		}
		defer recv.Close()

		if _, err := recv.Recv(); err != nil {
			t.Fatalf("first Recv failed: %v", err)
		}
		_, err = recv.Recv()
		if err == nil {
			t.Fatal("expected in-band error")
		}
		te, ok := transports.AsTransportError(err)
		if !ok || te.HTTPStatus != 503 || te.Code != codes.Unavailable || !te.IsMidStreamError() {
			t.Fatalf("unexpected mid-stream in-band error: te=%+v err=%v", te, err)
		}
		var he *utils.HTTPError
		if !errors.As(err, &he) || he.SherlogLink != "https://sherlog/mid" || he.TraceID != "trace-mid" || !he.IsMidStream {
			t.Errorf("unexpected HTTPError cause: %+v", he)
		}
	})

	t.Run("in_band_json_error_pre_chunk_and_malformed_sse", func(t *testing.T) {
		// Pre-chunk in-band JSON error must have IsMidStream == false.
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.Header().Set("Content-Type", "text/event-stream")
			_, _ = io.WriteString(w, `{"error":{"code":429,"message":"slow down","status":"RESOURCE_EXHAUSTED"}}`+"\n\n")
		}))
		defer srv.Close()

		tr, _ := New(Config{BaseURL: srv.URL})
		recv, err := tr.Stream(context.Background(), transports.CallMetadata{}, makeSampleRequest(nil))
		if err != nil {
			t.Fatalf("Stream failed: %v", err)
		}
		defer recv.Close()
		_, err = recv.Recv()
		te, ok := transports.AsTransportError(err)
		if !ok || te.HTTPStatus != 429 || te.Code != codes.ResourceExhausted || te.IsMidStreamError() {
			t.Fatalf("expected pre-chunk 429 error, got te=%+v err=%v", te, err)
		}

		// Malformed SSE data JSON.
		srvBad := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.Header().Set("Content-Type", "text/event-stream")
			_, _ = io.WriteString(w, "data: {not-valid-json\n\n")
		}))
		defer srvBad.Close()

		trBad, _ := New(Config{BaseURL: srvBad.URL})
		recvBad, err := trBad.Stream(context.Background(), transports.CallMetadata{}, makeSampleRequest(nil))
		if err != nil {
			t.Fatalf("Stream bad failed: %v", err)
		}
		defer recvBad.Close()
		_, err = recvBad.Recv()
		if err == nil || !strings.Contains(err.Error(), "decoding CCPA SSE response") {
			t.Errorf("expected decode error, got %v", err)
		}

		// Malformed in-band JSON error.
		srvBadInBand := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.Header().Set("Content-Type", "text/event-stream")
			_, _ = io.WriteString(w, "{not-valid-inband\n\n")
		}))
		defer srvBadInBand.Close()

		trBadIB, _ := New(Config{BaseURL: srvBadInBand.URL})
		recvBadIB, err := trBadIB.Stream(context.Background(), transports.CallMetadata{}, makeSampleRequest(nil))
		if err != nil {
			t.Fatalf("Stream bad in-band failed: %v", err)
		}
		defer recvBadIB.Close()
		_, err = recvBadIB.Recv()
		if err == nil || !strings.Contains(err.Error(), "decoding in-band SSE JSON error") {
			t.Errorf("expected in-band decode error, got %v", err)
		}
	})

	t.Run("non_2xx_http_error", func(t *testing.T) {
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.WriteHeader(http.StatusForbidden)
			_, _ = io.WriteString(w, `{"error":{"code":403,"message":"denied","status":"PERMISSION_DENIED"}}`)
		}))
		defer srv.Close()

		tr, _ := New(Config{BaseURL: srv.URL})
		_, err := tr.Stream(context.Background(), transports.CallMetadata{}, makeSampleRequest(nil))
		te, ok := transports.AsTransportError(err)
		if !ok || te.HTTPStatus != 403 || te.Code != codes.PermissionDenied {
			t.Fatalf("unexpected non-2xx Stream error: te=%+v err=%v", te, err)
		}
	})
}

func TestStream_IdleTimeout(t *testing.T) {
	t.Run("idle_timeout_before_headers", func(t *testing.T) {
		release := make(chan struct{})
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			select {
			case <-release:
			case <-r.Context().Done():
			}
		}))
		defer func() {
			close(release)
			srv.Close()
		}()

		tr, _ := New(Config{BaseURL: srv.URL, IdleTimeout: 40 * time.Millisecond})
		_, err := tr.Stream(context.Background(), transports.CallMetadata{}, makeSampleRequest(nil))
		if err == nil {
			t.Fatal("expected idle timeout error")
		}
		te, ok := transports.AsTransportError(err)
		if !ok || te.Code != codes.DeadlineExceeded || te.IsMidStreamError() {
			t.Fatalf("unexpected pre-header timeout error: te=%+v err=%v", te, err)
		}
		if !errors.Is(err, context.DeadlineExceeded) || !strings.Contains(err.Error(), "stream idle timeout") {
			t.Errorf("expected stream idle timeout DeadlineExceeded, got %v", err)
		}
	})

	t.Run("idle_timeout_mid_stream", func(t *testing.T) {
		release := make(chan struct{})
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.Header().Set("Content-Type", "text/event-stream")
			flusher, _ := w.(http.Flusher)
			_, _ = io.WriteString(w, "data: {\"response\":{\"candidates\":[{\"content\":{\"parts\":[{\"text\":\"part1\"}]}}]}}\n\n")
			if flusher != nil {
				flusher.Flush()
			}
			select {
			case <-release:
			case <-r.Context().Done():
			}
		}))
		defer func() {
			close(release)
			srv.Close()
		}()

		tr, _ := New(Config{BaseURL: srv.URL, IdleTimeout: 50 * time.Millisecond})
		recv, err := tr.Stream(context.Background(), transports.CallMetadata{}, makeSampleRequest(nil))
		if err != nil {
			t.Fatalf("Stream failed: %v", err)
		}
		defer recv.Close()

		if _, err := recv.Recv(); err != nil {
			t.Fatalf("first Recv failed: %v", err)
		}
		_, err = recv.Recv()
		if err == nil {
			t.Fatal("expected mid-stream idle timeout error")
		}
		te, ok := transports.AsTransportError(err)
		if !ok || te.Code != codes.DeadlineExceeded || !te.IsMidStreamError() {
			t.Fatalf("expected mid-stream DeadlineExceeded TransportError, got te=%+v err=%v", te, err)
		}
		if !errors.Is(err, context.DeadlineExceeded) {
			t.Errorf("expected errors.Is(DeadlineExceeded), got %v", err)
		}
	})

	t.Run("parent_cancel_is_canceled_not_timeout", func(t *testing.T) {
		ctx, cancel := context.WithCancel(context.Background())
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.Header().Set("Content-Type", "text/event-stream")
			flusher, _ := w.(http.Flusher)
			_, _ = io.WriteString(w, "data: {\"response\":{\"candidates\":[{\"content\":{\"parts\":[{\"text\":\"part1\"}]}}]}}\n\n")
			if flusher != nil {
				flusher.Flush()
			}
			<-r.Context().Done()
		}))
		defer srv.Close()

		tr, _ := New(Config{BaseURL: srv.URL, IdleTimeout: 2 * time.Second})
		recv, err := tr.Stream(ctx, transports.CallMetadata{}, makeSampleRequest(nil))
		if err != nil {
			t.Fatalf("Stream failed: %v", err)
		}
		defer recv.Close()

		if _, err := recv.Recv(); err != nil {
			t.Fatalf("first Recv failed: %v", err)
		}
		cancel()
		_, err = recv.Recv()
		te, ok := transports.AsTransportError(err)
		if !ok || te.Code != codes.Canceled || te.IsMidStreamError() {
			t.Fatalf("expected non-midstream Canceled TransportError, got te=%+v err=%v", te, err)
		}
	})
}

func TestFetchAvailableModels(t *testing.T) {
	var gotURI string
	var gotBody map[string]any
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		gotURI = r.URL.RequestURI()
		raw, _ := io.ReadAll(r.Body)
		_ = json.Unmarshal(raw, &gotBody)
		w.Header().Set("Content-Type", "application/json")
		_, _ = io.WriteString(w, `{"models":{"gemini-2.5-pro":{"displayName":"Gemini 2.5 Pro"}},"futureField":1}`)
	}))
	defer srv.Close()

	tr, err := New(Config{
		BaseURL: srv.URL,
		Project: "proj-catalog",
	})
	if err != nil {
		t.Fatalf("New failed: %v", err)
	}
	resp, err := tr.FetchAvailableModels(context.Background())
	if err != nil {
		t.Fatalf("FetchAvailableModels failed: %v", err)
	}
	if gotURI != "/v1internal:fetchAvailableModels" {
		t.Errorf("URI = %q", gotURI)
	}
	if gotBody["project"] != "proj-catalog" {
		t.Errorf("body = %v", gotBody)
	}
	if resp.GetModels()["gemini-2.5-pro"].GetDisplayName() != "Gemini 2.5 Pro" {
		t.Errorf("unexpected models response: %+v", resp)
	}
}

func TestClassifyTransportError(t *testing.T) {
	tr, _ := New(Config{})
	trEval, _ := New(Config{EvalMode: true})

	if res := tr.ClassifyTransportError(nil); res.IsRetryable {
		t.Errorf("nil should not be retryable: %+v", res)
	}

	// 503 Unavailable with RetryInfo & error_number metadata.
	err503 := &transports.TransportError{
		Code:       codes.Unavailable,
		HTTPStatus: http.StatusServiceUnavailable,
		RetryInfo:  &errdetails.RetryInfo{RetryDelay: durationpb.New(5 * time.Second)},
		ErrorInfo:  &errdetails.ErrorInfo{Reason: "BACKEND_UNAVAILABLE", Metadata: map[string]string{"error_number": "9001"}},
	}
	res503 := tr.ClassifyTransportError(err503)
	if !res503.IsRetryable || res503.MinimumSleepDuration != 5*time.Second || res503.UserErrorNumber != "9001" {
		t.Errorf("503 classification = %+v", res503)
	}

	// RetryInfo > 4 minutes becomes non-retryable.
	errLongDelay := &transports.TransportError{
		Code:       codes.ResourceExhausted,
		HTTPStatus: http.StatusTooManyRequests,
		RetryInfo:  &errdetails.RetryInfo{RetryDelay: durationpb.New(5 * time.Minute)},
	}
	if res := tr.ClassifyTransportError(errLongDelay); res.IsRetryable {
		t.Errorf("5m delay should not be retryable: %+v", res)
	}

	// 500 Internal: retryable normally, non-retryable in EvalMode.
	err500 := &transports.TransportError{Code: codes.Internal, HTTPStatus: http.StatusInternalServerError}
	if !tr.ClassifyTransportError(err500).IsRetryable {
		t.Error("500 should be retryable when EvalMode=false")
	}
	if trEval.ClassifyTransportError(err500).IsRetryable {
		t.Error("500 should NOT be retryable when EvalMode=true")
	}

	// Non-retryable 400 / 401 / 403 / 402 / daily quota / spend cap / Canceled.
	for _, tc := range []struct {
		name string
		err  error
	}{
		{"canceled", context.Canceled},
		{"400", &transports.TransportError{Code: codes.InvalidArgument, HTTPStatus: 400}},
		{"401", &transports.TransportError{Code: codes.Unauthenticated, HTTPStatus: 401}},
		{"403", &transports.TransportError{Code: codes.PermissionDenied, HTTPStatus: 403}},
		{"402", &transports.TransportError{Code: codes.ResourceExhausted, HTTPStatus: 402}},
		{"429_daily", &transports.TransportError{Code: codes.ResourceExhausted, HTTPStatus: 429, Message: "Quota exceeded per day"}},
		{"spend_cap", &transports.TransportError{Code: codes.ResourceExhausted, HTTPStatus: 429, ErrorInfo: &errdetails.ErrorInfo{Reason: "USER_SPEND_CAP_EXCEEDED"}}},
		{"validation_required", &transports.TransportError{Code: codes.PermissionDenied, HTTPStatus: 403, ErrorInfo: &errdetails.ErrorInfo{Reason: "VALIDATION_REQUIRED"}}},
	} {
		if res := tr.ClassifyTransportError(tc.err); res.IsRetryable {
			t.Errorf("%s should not be retryable: %+v", tc.name, res)
		}
	}

	// MODEL_CAPACITY_EXHAUSTED: non-retryable without policy, retryable with WithCapacityRetryAllowed.
	capErr := &transports.TransportError{
		Code:       codes.ResourceExhausted,
		HTTPStatus: http.StatusTooManyRequests,
		ErrorInfo:  &errdetails.ErrorInfo{Reason: "MODEL_CAPACITY_EXHAUSTED"},
	}
	if res := tr.ClassifyTransportError(capErr); res.IsRetryable {
		t.Errorf("MODEL_CAPACITY_EXHAUSTED should not be retryable without policy: %+v", res)
	}
	if res := tr.ClassifyTransportError(transports.WithCapacityRetryAllowed(capErr)); !res.IsRetryable {
		t.Errorf("MODEL_CAPACITY_EXHAUSTED should be retryable with WithCapacityRetryAllowed: %+v", res)
	}

	// Transient backend interruption strings (including Pony 400 and THROTTLED_TASK_LIMIT).
	pony400 := normalizeHTTPError(&utils.HTTPError{StatusCode: 400, Body: "Pony address resolution failed"}, false)
	if res := tr.ClassifyTransportError(pony400); !res.IsRetryable || res.ModelGuidanceMessage != transientBackendMessage {
		t.Errorf("Pony 400 classification = %+v", res)
	}
	throttled := errors.New("backend returned THROTTLED_TASK_LIMIT")
	if res := tr.ClassifyTransportError(throttled); !res.IsRetryable || res.ModelGuidanceMessage != transientBackendMessage {
		t.Errorf("THROTTLED_TASK_LIMIT classification = %+v", res)
	}
	tpu := errors.New("TPU_EXECUTE_ERROR")
	if res := tr.ClassifyTransportError(tpu); !res.IsRetryable || res.ModelGuidanceMessage != transientTPUMessage {
		t.Errorf("TPU_EXECUTE_ERROR classification = %+v", res)
	}

	// Plain-text 502 and gRPC Unavailable.
	if res := tr.ClassifyTransportError(errors.New("502 Bad Gateway")); !res.IsRetryable {
		t.Errorf("plain-text 502 should be retryable: %+v", res)
	}
	if res := tr.ClassifyTransportError(status.Error(codes.Unavailable, "try again")); !res.IsRetryable {
		t.Errorf("gRPC Unavailable should be retryable: %+v", res)
	}
	// Mid-stream timeout gets mid-stream guidance message.
	midErr := &transports.TransportError{
		Code:        codes.DeadlineExceeded,
		IsMidStream: true,
		Cause:       fmt.Errorf("stream reading error: %w", context.DeadlineExceeded),
	}
	if res := tr.ClassifyTransportError(midErr); !res.IsRetryable || res.ModelGuidanceMessage != midStreamInterruptedMessage {
		t.Errorf("mid-stream timeout classification = %+v", res)
	}
}

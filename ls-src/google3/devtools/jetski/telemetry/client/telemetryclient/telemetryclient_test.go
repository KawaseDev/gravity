package telemetryclient

import (
	"bytes"
	"compress/gzip"
	"context"
	"errors"
	"io"
	"math"
	"net/http"
	"net/http/httptest"
	"net/url"
	"runtime"
	"strconv"
	"strings"
	"sync"
	"testing"
	"time"

	"golang.org/x/oauth2"
	"google.golang.org/protobuf/proto"

	jetskiextpb "lsrestored/gen/devtools/jetski/telemetry/extensions/jetski_telemetry_extensions_go_proto"
	telemetrypb "lsrestored/gen/devtools/jetski/telemetry/telemetry_go_proto"
	antigravityextpb "lsrestored/gen/logs/proto/wireless/performance/mobile/desktop/antigravity_extension_go_proto"
	desktopextpb "lsrestored/gen/logs/proto/wireless/performance/mobile/desktop/extension_metric_go_proto"
	geminicoderpb "lsrestored/gen/third_party/gemini_coder/proto/gemini_coder_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	client_analytics_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/client_analytics_go_proto"
	client_info_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/client_info/client_info_go_proto"
	log_source_enum_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/log_source_enum_go_proto"
	"lsrestored/language_server/installationid"
	"lsrestored/language_server/metadata_provider"
)

type roundTripFunc func(*http.Request) (*http.Response, error)

func (f roundTripFunc) RoundTrip(r *http.Request) (*http.Response, error) {
	return f(r)
}

type errReadCloser struct {
	closed bool
}

func (e *errReadCloser) Read([]byte) (int, error) {
	return 0, errors.New("read failed")
}

func (e *errReadCloser) Close() error {
	e.closed = true
	return nil
}

type fakeCELClient struct {
	mu           sync.Mutex
	maxBytesList []int64
	shutdownErr  error
	shutdownCall int
}

func (f *fakeCELClient) SetMaxBytesPerUpload(maxBytes int64) {
	f.mu.Lock()
	defer f.mu.Unlock()
	f.maxBytesList = append(f.maxBytesList, maxBytes)
}

func (f *fakeCELClient) Shutdown() error {
	f.mu.Lock()
	defer f.mu.Unlock()
	f.shutdownCall++
	return f.shutdownErr
}

func TestIsClearcutTarget(t *testing.T) {
	tests := []struct {
		name string
		req  *http.Request
		want bool
	}{
		{name: "nil request", req: nil, want: false},
		{name: "nil url", req: &http.Request{}, want: false},
		{name: "exact clearcut url", req: httptest.NewRequest(http.MethodPost, "https://play.googleapis.com/log", nil), want: true},
		{name: "clearcut url with query", req: httptest.NewRequest(http.MethodPost, "https://play.googleapis.com/log?format=json", nil), want: true},
		{name: "same host different scheme/path", req: httptest.NewRequest(http.MethodPost, "http://play.googleapis.com/other", nil), want: true},
		{name: "same host with port", req: httptest.NewRequest(http.MethodPost, "https://play.googleapis.com:443/custom", nil), want: true},
		{name: "different host", req: httptest.NewRequest(http.MethodPost, "https://example.com/log", nil), want: false},
		{name: "suffix spoof host", req: httptest.NewRequest(http.MethodPost, "https://evilplay.googleapis.com/log", nil), want: false},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			if got := isClearcutTarget(tc.req); got != tc.want {
				t.Fatalf("isClearcutTarget() = %v, want %v", got, tc.want)
			}
		})
	}
}

func TestMaybeGzipClearcutRequest(t *testing.T) {
	t.Cleanup(func() { SetClearcutUploadGzipEnabled(true) })
	SetClearcutUploadGzipEnabled(true)

	largePayload := bytes.Repeat([]byte("clearcut-wire-payload-"), 100) // 2200 bytes >= 1024

	t.Run("compresses large POST request", func(t *testing.T) {
		orig := httptest.NewRequest(http.MethodPost, clearcutServerURL, bytes.NewReader(largePayload))
		orig.Header.Set("Content-Type", "application/octet-stream")

		got, err := maybeGzipClearcutRequest(orig)
		if err != nil {
			t.Fatalf("maybeGzipClearcutRequest() error = %v", err)
		}
		if got == orig {
			t.Fatalf("expected cloned request, got original pointer")
		}
		if orig.Header.Get("Content-Encoding") != "" {
			t.Fatalf("original request header mutated: %q", orig.Header.Get("Content-Encoding"))
		}
		if got.Header.Get("Content-Encoding") != "gzip" {
			t.Fatalf("Content-Encoding = %q, want gzip", got.Header.Get("Content-Encoding"))
		}
		if got.ContentLength <= 0 || got.ContentLength >= int64(len(largePayload)) {
			t.Fatalf("unexpected compressed ContentLength = %d (orig %d)", got.ContentLength, len(largePayload))
		}

		bodyBytes, err := io.ReadAll(got.Body)
		if err != nil {
			t.Fatalf("read compressed body: %v", err)
		}
		if int64(len(bodyBytes)) != got.ContentLength {
			t.Fatalf("len(body)=%d != ContentLength=%d", len(bodyBytes), got.ContentLength)
		}
		gr, err := gzip.NewReader(bytes.NewReader(bodyBytes))
		if err != nil {
			t.Fatalf("gzip.NewReader: %v", err)
		}
		defer gr.Close()
		uncompressed, err := io.ReadAll(gr)
		if err != nil {
			t.Fatalf("gunzip: %v", err)
		}
		if !bytes.Equal(uncompressed, largePayload) {
			t.Fatalf("gunzipped bytes mismatch")
		}

		// Verify GetBody replays the compressed bytes.
		if got.GetBody == nil {
			t.Fatalf("GetBody is nil")
		}
		replayRC, err := got.GetBody()
		if err != nil {
			t.Fatalf("GetBody() error = %v", err)
		}
		defer replayRC.Close()
		replayBytes, err := io.ReadAll(replayRC)
		if err != nil {
			t.Fatalf("read GetBody: %v", err)
		}
		if !bytes.Equal(replayBytes, bodyBytes) {
			t.Fatalf("GetBody bytes mismatch")
		}
	})

	t.Run("threshold boundary 1023 vs 1024", func(t *testing.T) {
		small := bytes.Repeat([]byte("a"), clearcutGzipMinBytes-1)
		reqSmall := httptest.NewRequest(http.MethodPost, clearcutServerURL, bytes.NewReader(small))
		gotSmall, err := maybeGzipClearcutRequest(reqSmall)
		if err != nil {
			t.Fatalf("unexpected err: %v", err)
		}
		if gotSmall.Header.Get("Content-Encoding") != "" {
			t.Fatalf("1023-byte request should not be gzipped")
		}

		exact := bytes.Repeat([]byte("a"), clearcutGzipMinBytes)
		reqExact := httptest.NewRequest(http.MethodPost, clearcutServerURL, bytes.NewReader(exact))
		gotExact, err := maybeGzipClearcutRequest(reqExact)
		if err != nil {
			t.Fatalf("unexpected err: %v", err)
		}
		if gotExact.Header.Get("Content-Encoding") != "gzip" {
			t.Fatalf("1024-byte request should be gzipped")
		}
	})

	t.Run("skips non-POST, nil body, already encoded, unknown length, disabled flag", func(t *testing.T) {
		getReq := httptest.NewRequest(http.MethodGet, clearcutServerURL, bytes.NewReader(largePayload))
		if got, err := maybeGzipClearcutRequest(getReq); err != nil || got != getReq {
			t.Fatalf("GET request should pass through unchanged")
		}

		nilBodyReq, _ := http.NewRequest(http.MethodPost, clearcutServerURL, nil)
		nilBodyReq.ContentLength = 2048
		if got, err := maybeGzipClearcutRequest(nilBodyReq); err != nil || got != nilBodyReq {
			t.Fatalf("nil-body request should pass through unchanged")
		}

		encReq := httptest.NewRequest(http.MethodPost, clearcutServerURL, bytes.NewReader(largePayload))
		encReq.Header.Set("Content-Encoding", "br")
		if got, err := maybeGzipClearcutRequest(encReq); err != nil || got != encReq {
			t.Fatalf("already-encoded request should pass through unchanged")
		}

		unknownLenReq := httptest.NewRequest(http.MethodPost, clearcutServerURL, bytes.NewReader(largePayload))
		unknownLenReq.ContentLength = -1
		if got, err := maybeGzipClearcutRequest(unknownLenReq); err != nil || got != unknownLenReq {
			t.Fatalf("unknown ContentLength (-1) request should pass through unchanged")
		}

		SetClearcutUploadGzipEnabled(false)
		disabledReq := httptest.NewRequest(http.MethodPost, clearcutServerURL, bytes.NewReader(largePayload))
		if got, err := maybeGzipClearcutRequest(disabledReq); err != nil || got != disabledReq {
			t.Fatalf("disabled gzip should pass through unchanged")
		}
		SetClearcutUploadGzipEnabled(true)
	})

	t.Run("propagates read error and closes original body", func(t *testing.T) {
		erc := &errReadCloser{}
		req, _ := http.NewRequest(http.MethodPost, clearcutServerURL, erc)
		req.ContentLength = 2048
		got, err := maybeGzipClearcutRequest(req)
		if err == nil || got != nil {
			t.Fatalf("expected error, got req=%v err=%v", got, err)
		}
		if !erc.closed {
			t.Fatalf("expected original body to be closed on copy error")
		}
	})
}

func TestClearcutAuthTransportRoundTrip(t *testing.T) {
	t.Cleanup(func() { SetClearcutUploadGzipEnabled(true) })
	SetClearcutUploadGzipEnabled(true)

	largePayload := bytes.Repeat([]byte("telemetry-event-"), 100)

	t.Run("attaches bearer token and gzips clearcut target", func(t *testing.T) {
		var captured *http.Request
		tr := &clearcutAuthTransport{
			base: roundTripFunc(func(r *http.Request) (*http.Response, error) {
				captured = r
				return &http.Response{StatusCode: http.StatusOK, Body: io.NopCloser(nil)}, nil
			}),
			getOAuthTokenFunc: func() *oauth2.Token {
				return &oauth2.Token{
					AccessToken: "fake-oauth-access-token",
					TokenType:   "Bearer",
					Expiry:      time.Now().Add(time.Hour),
				}
			},
		}

		orig := httptest.NewRequest(http.MethodPost, clearcutServerURL, bytes.NewReader(largePayload))
		resp, err := tr.RoundTrip(orig)
		if err != nil {
			t.Fatalf("RoundTrip error: %v", err)
		}
		defer resp.Body.Close()

		if orig.Header.Get("Authorization") != "" {
			t.Fatalf("original request Authorization header mutated")
		}
		if captured.Header.Get("Authorization") != "Bearer fake-oauth-access-token" {
			t.Fatalf("Authorization = %q, want Bearer fake-oauth-access-token", captured.Header.Get("Authorization"))
		}
		if captured.Header.Get("Content-Encoding") != "gzip" {
			t.Fatalf("Content-Encoding = %q, want gzip", captured.Header.Get("Content-Encoding"))
		}
	})

	t.Run("omits auth for expired token but still gzips", func(t *testing.T) {
		var captured *http.Request
		tr := &clearcutAuthTransport{
			base: roundTripFunc(func(r *http.Request) (*http.Response, error) {
				captured = r
				return &http.Response{StatusCode: http.StatusOK, Body: io.NopCloser(nil)}, nil
			}),
			getOAuthTokenFunc: func() *oauth2.Token {
				return &oauth2.Token{
					AccessToken: "expired-token",
					Expiry:      time.Now().Add(-time.Hour),
				}
			},
		}

		req := httptest.NewRequest(http.MethodPost, clearcutServerURL, bytes.NewReader(largePayload))
		if _, err := tr.RoundTrip(req); err != nil {
			t.Fatalf("RoundTrip error: %v", err)
		}
		if captured.Header.Get("Authorization") != "" {
			t.Fatalf("expected no Authorization header for expired token, got %q", captured.Header.Get("Authorization"))
		}
		if captured.Header.Get("Content-Encoding") != "gzip" {
			t.Fatalf("Content-Encoding = %q, want gzip", captured.Header.Get("Content-Encoding"))
		}
	})

	t.Run("does not attach auth or gzip non-clearcut target", func(t *testing.T) {
		var captured *http.Request
		tokenCalled := false
		tr := &clearcutAuthTransport{
			base: roundTripFunc(func(r *http.Request) (*http.Response, error) {
				captured = r
				return &http.Response{StatusCode: http.StatusOK, Body: io.NopCloser(nil)}, nil
			}),
			getOAuthTokenFunc: func() *oauth2.Token {
				tokenCalled = true
				return &oauth2.Token{AccessToken: "secret-should-not-leak"}
			},
		}

		req := httptest.NewRequest(http.MethodPost, "https://other.example.com/upload", bytes.NewReader(largePayload))
		if _, err := tr.RoundTrip(req); err != nil {
			t.Fatalf("RoundTrip error: %v", err)
		}
		if tokenCalled {
			t.Fatalf("getOAuthTokenFunc should not be called for non-Clearcut target")
		}
		if captured.Header.Get("Authorization") != "" {
			t.Fatalf("Authorization leaked to non-Clearcut target")
		}
		if captured.Header.Get("Content-Encoding") != "" {
			t.Fatalf("non-Clearcut target should not be gzipped")
		}
	})
}

func TestActualIDENameAndIdeVersionAndPrimesExt(t *testing.T) {
	// Before metadata_provider.Initialize is called in this test binary, ideVersion must return "unknown".
	if metadata_provider.SafeGetMetadata() == nil {
		if got := ideVersion(); got != "unknown" {
			t.Fatalf("ideVersion() before init = %q, want unknown", got)
		}
	}

	nameTests := []struct {
		name string
		md   *commonpb.Metadata
		want string
	}{
		{name: "nil metadata", md: nil, want: "unknown"},
		{name: "empty metadata", md: &commonpb.Metadata{}, want: "unknown"},
		{name: "ideName only", md: &commonpb.Metadata{IdeName: "antigravity"}, want: "antigravity"},
		{name: "ideName equals productName", md: &commonpb.Metadata{IdeName: "antigravity", ProductName: "antigravity"}, want: "antigravity"},
		{name: "ideName differs from productName", md: &commonpb.Metadata{IdeName: "vscode", ProductName: "antigravity"}, want: "vscode-antigravity"},
		{name: "empty ideName with productName", md: &commonpb.Metadata{ProductName: "antigravity"}, want: "-antigravity"},
	}
	for _, tc := range nameTests {
		t.Run(tc.name, func(t *testing.T) {
			if got := actualIDEName(tc.md); got != tc.want {
				t.Fatalf("actualIDEName() = %q, want %q", got, tc.want)
			}
		})
	}

	// Test primesMetricExtension across client types and user tiers.
	primesTests := []struct {
		name         string
		md           *commonpb.Metadata
		wantClient   antigravityextpb.AntigravityExtension_ClientType
		wantHasTier  bool
		wantUserTier antigravityextpb.AntigravityExtension_UserTier
	}{
		{
			name:         "antigravity IDE with g1-pro-tier",
			md:           &commonpb.Metadata{IdeName: "antigravity", UserTierId: "g1-pro-tier"},
			wantClient:   antigravityextpb.AntigravityExtension_IDE,
			wantHasTier:  true,
			wantUserTier: antigravityextpb.AntigravityExtension_G1_PRO_TIER,
		},
		{
			name:        "antigravity hub without tier",
			md:          &commonpb.Metadata{IdeName: "antigravity", ProductName: "hub"},
			wantClient:  antigravityextpb.AntigravityExtension_HUB,
			wantHasTier: false,
		},
		{
			name:         "skydeck cli with unknown tier",
			md:           &commonpb.Metadata{IdeName: "skydeck-cli", UserTierId: "not-a-real-tier"},
			wantClient:   antigravityextpb.AntigravityExtension_CLI,
			wantHasTier:  true,
			wantUserTier: antigravityextpb.AntigravityExtension_USER_TIER_UNSPECIFIED,
		},
		{
			name:        "sdk client",
			md:          &commonpb.Metadata{IdeName: "custom-sdk"},
			wantClient:  antigravityextpb.AntigravityExtension_SDK,
			wantHasTier: false,
		},
		{
			name:        "antigravity worker excluded from IDE",
			md:          &commonpb.Metadata{IdeName: "antigravity-worker"},
			wantClient:  antigravityextpb.AntigravityExtension_CLIENT_TYPE_UNSPECIFIED,
			wantHasTier: false,
		},
	}
	for _, tc := range primesTests {
		t.Run(tc.name, func(t *testing.T) {
			me := primesMetricExtension(tc.md)
			extVal := proto.GetExtension(me, antigravityextpb.E_DesktopAntigravityExtension)
			agExt, ok := extVal.(*antigravityextpb.AntigravityExtension)
			if !ok || agExt == nil {
				t.Fatalf("missing desktop_antigravity_extension")
			}
			if agExt.GetClientType() != tc.wantClient {
				t.Fatalf("ClientType = %v, want %v", agExt.GetClientType(), tc.wantClient)
			}
			if tc.wantHasTier {
				if agExt.UserTier == nil || agExt.GetUserTier() != tc.wantUserTier {
					t.Fatalf("UserTier = %v, want %v", agExt.UserTier, tc.wantUserTier)
				}
			} else if agExt.UserTier != nil {
				t.Fatalf("expected UserTier == nil, got %v", *agExt.UserTier)
			}
		})
	}
}

func TestSetMetadataFields(t *testing.T) {
	ext := &telemetrypb.JetskiTelemetryExtension{}
	setMetadataFields(ext, nil)
	if ext.IdeName != nil {
		t.Fatalf("nil metadata should not mutate extension")
	}

	expCfg := &commonpb.ExperimentConfig{}
	md := &commonpb.Metadata{
		IdeName:             "antigravity",
		IdeVersion:          "1.2.3",
		UserTierId:          "g1-ultra-tier",
		UserTags:            []string{"tag-a", "tag-b"},
		EnabledLabsFeatures: []string{"lab-x"},
		ExperimentConfig:    expCfg,
		RegionCode:          "US",
		ProductName:         "antigravity-desktop",
		Os:                  "ignored-md-os",
		Hardware:            "ignored-md-arch",
	}
	setMetadataFields(ext, md)

	if ext.GetIdeName() != "antigravity" ||
		ext.GetIdeVersion() != "1.2.3" ||
		ext.GetUserTierId() != "g1-ultra-tier" ||
		ext.GetOs() != runtime.GOOS ||
		ext.GetArch() != runtime.GOARCH ||
		ext.GetRegionCode() != "US" ||
		ext.GetProductName() != "antigravity-desktop" {
		t.Fatalf("unexpected scalar metadata fields: %+v", ext)
	}
	if len(ext.GetUserTags()) != 2 || ext.GetUserTags()[0] != "tag-a" {
		t.Fatalf("UserTags mismatch: %v", ext.GetUserTags())
	}
	if len(ext.GetEnabledLabsFeatures()) != 1 || ext.GetEnabledLabsFeatures()[0] != "lab-x" {
		t.Fatalf("EnabledLabsFeatures mismatch: %v", ext.GetEnabledLabsFeatures())
	}
	if ext.GetExperimentConfig() != expCfg {
		t.Fatalf("ExperimentConfig pointer mismatch")
	}
}

func TestBuildExtraAndSensitiveMetadata(t *testing.T) {
	if got := buildExtraMetadata(nil); got != nil {
		t.Fatalf("buildExtraMetadata(nil) = %v, want nil", got)
	}
	if got := buildSensitiveExtraMetadata(nil); got != nil {
		t.Fatalf("buildSensitiveExtraMetadata(nil) = %v, want nil", got)
	}
	if got := buildExtraMetadata(map[string]string{}); got == nil || len(got) != 0 {
		t.Fatalf("buildExtraMetadata(empty) = %v, want empty non-nil slice", got)
	}

	input := map[string]string{
		"int":      "42",
		"neg":      "-100",
		"maxint64": strconv.FormatInt(math.MaxInt64, 10),
		"float_up": "3.6",
		"float_dn": "-2.5",
		"nan":      "NaN",
		"inf":      "Inf",
		"huge":     "1e30",
		"text":     "hello",
	}

	wantInt := map[string]*int64{
		"int":      proto.Int64(42),
		"neg":      proto.Int64(-100),
		"maxint64": proto.Int64(math.MaxInt64),
		"float_up": proto.Int64(4),
		"float_dn": proto.Int64(-3),
		"nan":      nil,
		"inf":      nil,
		"huge":     nil,
		"text":     nil,
	}

	extra := buildExtraMetadata(input)
	if len(extra) != len(input) {
		t.Fatalf("len(extra) = %d, want %d", len(extra), len(input))
	}
	for _, e := range extra {
		k := e.GetKey()
		if e.GetValue() != input[k] {
			t.Fatalf("extra[%s].Value = %q, want %q", k, e.GetValue(), input[k])
		}
		w := wantInt[k]
		if w == nil && e.IntValue != nil {
			t.Fatalf("extra[%s].IntValue = %d, want nil", k, *e.IntValue)
		}
		if w != nil && (e.IntValue == nil || *e.IntValue != *w) {
			t.Fatalf("extra[%s].IntValue = %v, want %d", k, e.IntValue, *w)
		}
	}

	sens := buildSensitiveExtraMetadata(input)
	if len(sens) != len(input) {
		t.Fatalf("len(sens) = %d, want %d", len(sens), len(input))
	}
	for _, s := range sens {
		k := s.GetKey()
		if s.GetValue() != input[k] {
			t.Fatalf("sens[%s].Value = %q, want %q", k, s.GetValue(), input[k])
		}
		w := wantInt[k]
		if w == nil && s.IntValue != nil {
			t.Fatalf("sens[%s].IntValue = %d, want nil", k, *s.IntValue)
		}
		if w != nil && (s.IntValue == nil || *s.IntValue != *w) {
			t.Fatalf("sens[%s].IntValue = %v, want %d", k, s.IntValue, *w)
		}
	}
}

func TestStampClientEventTime(t *testing.T) {
	ts := time.UnixMilli(1735689600123)

	// Non-analytics payload is untouched.
	nonAnalytics := &telemetrypb.JetskiTelemetryExtension{
		Payload: &telemetrypb.JetskiTelemetryExtension_CortexTrajectory{
			CortexTrajectory: &jetskiextpb.CortexTrajectory{},
		},
	}
	stampClientEventTime(nonAnalytics, ts)

	// Analytics payload gets stamped once.
	analyticsExt := &telemetrypb.JetskiTelemetryExtension{
		Payload: &telemetrypb.JetskiTelemetryExtension_AnalyticsEventMetadata{
			AnalyticsEventMetadata: &jetskiextpb.AnalyticsEventMetadata{
				EventType: proto.String("test_event"),
			},
		},
	}
	stampClientEventTime(analyticsExt, ts)
	extra := analyticsExt.GetAnalyticsEventMetadata().GetExtra()
	if len(extra) != 1 {
		t.Fatalf("len(Extra) = %d, want 1", len(extra))
	}
	if extra[0].GetKey() != "client_event_time_ms" ||
		extra[0].GetValue() != "1735689600123" ||
		extra[0].GetIntValue() != 1735689600123 {
		t.Fatalf("unexpected stamped entry: %+v", extra[0])
	}

	// Second call with a different timestamp does not overwrite or duplicate.
	stampClientEventTime(analyticsExt, ts.Add(10*time.Second))
	if len(analyticsExt.GetAnalyticsEventMetadata().GetExtra()) != 1 ||
		analyticsExt.GetAnalyticsEventMetadata().GetExtra()[0].GetIntValue() != 1735689600123 {
		t.Fatalf("stampClientEventTime overwrote existing timestamp")
	}
}

func TestPayloadIsOptedOut(t *testing.T) {
	if payloadIsOptedOut(nil) {
		t.Fatalf("nil ext should not be opted out")
	}
	if payloadIsOptedOut(&telemetrypb.JetskiTelemetryExtension{
		Payload: &telemetrypb.JetskiTelemetryExtension_AnalyticsEventMetadata{
			AnalyticsEventMetadata: &jetskiextpb.AnalyticsEventMetadata{},
		},
	}) {
		t.Fatalf("AnalyticsEventMetadata should not be opted out")
	}

	levels := []struct {
		level cortexpb.SensitivityLevel
		want  bool
	}{
		{cortexpb.SensitivityLevel_SENSITIVITY_LEVEL_UNSPECIFIED, false},
		{cortexpb.SensitivityLevel_SENSITIVITY_LEVEL_STANDARD, false},
		{cortexpb.SensitivityLevel_SENSITIVITY_LEVEL_REDACTED, true},
		{cortexpb.SensitivityLevel_SENSITIVITY_LEVEL_RESTRICTED, true},
	}

	for _, lv := range levels {
		cases := []struct {
			name string
			ext  *telemetrypb.JetskiTelemetryExtension
		}{
			{
				name: "CortexTrajectory",
				ext: &telemetrypb.JetskiTelemetryExtension{
					Payload: &telemetrypb.JetskiTelemetryExtension_CortexTrajectory{
						CortexTrajectory: &jetskiextpb.CortexTrajectory{
							TrajectoryMetadata: &cortexpb.CortexTrajectoryMetadata{
								SensitivityLevel: lv.level,
							},
						},
					},
				},
			},
			{
				name: "CortexTrajectoryStep",
				ext: &telemetrypb.JetskiTelemetryExtension{
					Payload: &telemetrypb.JetskiTelemetryExtension_CortexTrajectoryStep{
						CortexTrajectoryStep: &jetskiextpb.CortexTrajectoryStep{
							Step: &geminicoderpb.Step{
								Metadata: &cortexpb.CortexStepMetadata{
									SensitivityLevel: lv.level,
								},
							},
						},
					},
				},
			},
			{
				name: "CortexGeneratorMetadata",
				ext: &telemetrypb.JetskiTelemetryExtension{
					Payload: &telemetrypb.JetskiTelemetryExtension_CortexGeneratorMetadata{
						CortexGeneratorMetadata: &jetskiextpb.CortexGeneratorMetadata{
							GeneratorMetadata: &cortexpb.CortexStepGeneratorMetadata{
								SensitivityLevel: lv.level,
							},
						},
					},
				},
			},
			{
				name: "CortexExecutionMetadata",
				ext: &telemetrypb.JetskiTelemetryExtension{
					Payload: &telemetrypb.JetskiTelemetryExtension_CortexExecutionMetadata{
						CortexExecutionMetadata: &jetskiextpb.CortexExecutionMetadata{
							ExecutorMetadata: &cortexpb.ExecutorMetadata{
								SensitivityLevel: lv.level,
							},
						},
					},
				},
			},
			{
				name: "StateInitializationData",
				ext: &telemetrypb.JetskiTelemetryExtension{
					Payload: &telemetrypb.JetskiTelemetryExtension_StateInitializationData{
						StateInitializationData: &jetskiextpb.StateInitializationData{
							StateInitializationData: &cortexpb.StateInitializationData{
								SensitivityLevel: lv.level,
							},
						},
					},
				},
			},
		}

		for _, tc := range cases {
			if got := payloadIsOptedOut(tc.ext); got != lv.want {
				t.Fatalf("%s level=%v: payloadIsOptedOut()=%v, want %v", tc.name, lv.level, got, lv.want)
			}
		}
	}
}

func TestEndToEndClearcutUploadLoopback(t *testing.T) {
	// Initialize process metadata singleton and installationid for end-to-end verification.
	metadata_provider.Initialize(&commonpb.Metadata{
		IdeName:             "antigravity",
		IdeVersion:          "9.8.7-test",
		ProductName:         "antigravity",
		UserTierId:          "g1-pro-tier",
		RegionCode:          "US",
		UserTags:            []string{"offline-test"},
		EnabledLabsFeatures: []string{"feature-1"},
	})
	installationid.Set("test-install-uuid-1234")

	t.Cleanup(func() {
		SetClearcutUploadGzipEnabled(true)
		SetExternalMaxBytesPerUploadMiB(120)
		fqdnFunc = func() (string, error) { return "", nil }
		newCELClientFunc = nil
	})
	SetClearcutUploadGzipEnabled(true)

	// Verify ideVersion and PrimesMetricExtension after metadata_provider init.
	if got := ideVersion(); got != "9.8.7-test" {
		t.Fatalf("ideVersion() = %q, want 9.8.7-test", got)
	}
	me := PrimesMetricExtension()
	if agExt, ok := proto.GetExtension(me, antigravityextpb.E_DesktopAntigravityExtension).(*antigravityextpb.AntigravityExtension); !ok ||
		agExt.GetClientType() != antigravityextpb.AntigravityExtension_IDE ||
		agExt.GetUserTier() != antigravityextpb.AntigravityExtension_G1_PRO_TIER {
		t.Fatalf("unexpected PrimesMetricExtension: %+v", me)
	}

	type capturedReq struct {
		method          string
		path            string
		authHeader      string
		contentType     string
		contentEncoding string
		rawBody         []byte
		logReq          *client_analytics_go_proto.LogRequest
	}
	var mu sync.Mutex
	var captured []capturedReq

	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		raw, err := io.ReadAll(r.Body)
		if err != nil {
			t.Errorf("server read body: %v", err)
			w.WriteHeader(http.StatusInternalServerError)
			return
		}
		payload := raw
		if r.Header.Get("Content-Encoding") == "gzip" {
			gr, err := gzip.NewReader(bytes.NewReader(raw))
			if err != nil {
				t.Errorf("server gunzip: %v", err)
				w.WriteHeader(http.StatusBadRequest)
				return
			}
			defer gr.Close()
			payload, err = io.ReadAll(gr)
			if err != nil {
				t.Errorf("server read gunzipped: %v", err)
				w.WriteHeader(http.StatusBadRequest)
				return
			}
		}

		var lr client_analytics_go_proto.LogRequest
		if err := proto.Unmarshal(payload, &lr); err != nil {
			t.Errorf("server proto.Unmarshal(LogRequest): %v", err)
			w.WriteHeader(http.StatusBadRequest)
			return
		}

		mu.Lock()
		captured = append(captured, capturedReq{
			method:          r.Method,
			path:            r.URL.Path,
			authHeader:      r.Header.Get("Authorization"),
			contentType:     r.Header.Get("Content-Type"),
			contentEncoding: r.Header.Get("Content-Encoding"),
			rawBody:         raw,
			logReq:          &lr,
		})
		mu.Unlock()

		respBytes, _ := proto.Marshal(&client_analytics_go_proto.LogResponse{
			NextRequestWaitMillis: proto.Int64(5000),
		})
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write(respBytes)
	}))
	defer srv.Close()

	srvURL, err := url.Parse(srv.URL)
	if err != nil {
		t.Fatalf("parse srv url: %v", err)
	}

	// Base transport that forwards https://play.googleapis.com/log to the loopback httptest.Server
	// AFTER clearcutAuthTransport has inspected isClearcutTarget, set Authorization, and gzipped the body.
	loopbackHTTPClient := &http.Client{
		Transport: roundTripFunc(func(req *http.Request) (*http.Response, error) {
			fwd := req.Clone(req.Context())
			fwd.URL.Scheme = srvURL.Scheme
			fwd.URL.Host = srvURL.Host
			fwd.Host = srvURL.Host
			fwd.RequestURI = ""
			return srv.Client().Transport.RoundTrip(fwd)
		}),
	}

	// Verify CEL hook wiring, closures, ApplyExternalBatchByteCapSetting, and concurrent Shutdown.
	fakeCEL := &fakeCELClient{}
	var gotCELAppName, gotCELVersion, gotCELIDE, gotCELTier, gotCELInstall string
	newCELClientFunc = func(
		getVersion func() string,
		appName string,
		getActualIDEName func() string,
		getUserTierID func() string,
		getInstallationID func() string,
		_ *http.Client,
	) celClientIface {
		gotCELVersion = getVersion()
		gotCELAppName = appName
		gotCELIDE = getActualIDEName()
		gotCELTier = getUserTierID()
		gotCELInstall = getInstallationID()
		return fakeCEL
	}

	tokenFn := func() *oauth2.Token {
		return &oauth2.Token{
			AccessToken: "fake-e2e-token",
			TokenType:   "Bearer",
			Expiry:      time.Now().Add(time.Hour),
		}
	}

	// 1. External JETSKI client upload with gzip (>= 1024 bytes) + auth + metadata + timestamp.
	client := NewAntigravityClient(
		log_source_enum_go_proto.LogSource_JETSKI,
		tokenFn,
		func() bool { return false },
		loopbackHTTPClient,
		false,
	)

	if gotCELAppName != "antigravity_desktop" ||
		gotCELVersion != "9.8.7-test" ||
		gotCELIDE != "antigravity" ||
		gotCELTier != "g1-pro-tier" ||
		gotCELInstall != "test-install-uuid-1234" {
		t.Fatalf("unexpected CEL factory args: app=%q ver=%q ide=%q tier=%q install=%q",
			gotCELAppName, gotCELVersion, gotCELIDE, gotCELTier, gotCELInstall)
	}

	// Verify ApplyExternalBatchByteCapSetting updates both clearcutLogger and celClient.
	SetExternalMaxBytesPerUploadMiB(16)
	client.ApplyExternalBatchByteCapSetting()
	if cl := client.logger.(*clearcutLogger); cl.maxBytes != 16<<20 {
		t.Fatalf("clearcutLogger.maxBytes = %d, want %d", cl.maxBytes, 16<<20)
	}
	if len(fakeCEL.maxBytesList) != 2 || fakeCEL.maxBytesList[0] != 120<<20 || fakeCEL.maxBytesList[1] != 16<<20 {
		t.Fatalf("unexpected celClient SetMaxBytesPerUpload calls: %v", fakeCEL.maxBytesList)
	}

	// Build a large JetskiTelemetryExtension (>= 1024 bytes serialized) to exercise gzip end-to-end.
	ext := &telemetrypb.JetskiTelemetryExtension{
		Payload: &telemetrypb.JetskiTelemetryExtension_AnalyticsEventMetadata{
			AnalyticsEventMetadata: &jetskiextpb.AnalyticsEventMetadata{
				EventType: proto.String("e2e_test_event"),
				Extra: buildExtraMetadata(map[string]string{
					"count": "7",
					"pad":   strings.Repeat("x", 1500),
				}),
			},
		},
	}
	setMetadataFields(ext, metadata_provider.SafeGetMetadata())
	stampClientEventTime(ext, time.UnixMilli(1735689600999))

	if err := client.logger.Log(context.Background(), 42, ext); err != nil {
		t.Fatalf("logger.Log: %v", err)
	}

	// 2. Standalone NewClearcutClient for ANTIGRAVITY_DESKTOP_PRIMES sharing the wrapped HTTP client.
	primesCC := client.NewClearcutClient(log_source_enum_go_proto.LogSource_ANTIGRAVITY_DESKTOP_PRIMES)
	primesCC.LogEvent(PrimesMetricExtension())
	if err := primesCC.FlushAndStop(); err != nil {
		t.Fatalf("primesCC.FlushAndStop: %v", err)
	}

	if err := client.Shutdown(); err != nil {
		t.Fatalf("client.Shutdown: %v", err)
	}
	if fakeCEL.shutdownCall != 1 {
		t.Fatalf("celClient.Shutdown calls = %d, want 1", fakeCEL.shutdownCall)
	}

	// 3. Internal JETSKI_INTERNAL client with FQDN host_identifier stamping.
	fqdnFunc = func() (string, error) { return "workstation.corp.example", nil }
	internalClient := NewAntigravityClient(
		log_source_enum_go_proto.LogSource_JETSKI_INTERNAL,
		tokenFn,
		nil,
		loopbackHTTPClient,
		false,
	)
	SetExternalMaxBytesPerUploadMiB(8)
	internalClient.ApplyExternalBatchByteCapSetting()
	if cl := internalClient.logger.(*clearcutLogger); cl.maxBytes != internalMaxBytesPerUpload {
		t.Fatalf("JETSKI_INTERNAL maxBytes should stay 64MiB, got %d", cl.maxBytes)
	}
	intExt := &telemetrypb.JetskiTelemetryExtension{
		Payload: &telemetrypb.JetskiTelemetryExtension_AnalyticsEventMetadata{
			AnalyticsEventMetadata: &jetskiextpb.AnalyticsEventMetadata{
				EventType: proto.String("internal_event"),
			},
		},
	}
	if err := internalClient.logger.Log(context.Background(), 7, intExt); err != nil {
		t.Fatalf("internal logger.Log: %v", err)
	}
	if err := internalClient.Shutdown(); err != nil {
		t.Fatalf("internalClient.Shutdown: %v", err)
	}

	// Inspect all 3 captured Clearcut uploads.
	mu.Lock()
	defer mu.Unlock()
	if len(captured) != 3 {
		t.Fatalf("expected 3 captured Clearcut HTTP uploads, got %d", len(captured))
	}

	// Find each upload by LogSource.
	bySource := make(map[log_source_enum_go_proto.LogSource]capturedReq, 3)
	for _, c := range captured {
		if c.method != http.MethodPost || c.path != "/log" {
			t.Fatalf("unexpected request %s %s", c.method, c.path)
		}
		if c.authHeader != "Bearer fake-e2e-token" {
			t.Fatalf("Authorization = %q, want Bearer fake-e2e-token", c.authHeader)
		}
		if c.contentType != "application/octet-stream" {
			t.Fatalf("Content-Type = %q, want application/octet-stream", c.contentType)
		}
		bySource[c.logReq.GetLogSource()] = c
	}

	// Verify JETSKI (2747) upload was gzipped and carried stamped JetskiTelemetryExtension.
	jetskiReq, ok := bySource[log_source_enum_go_proto.LogSource_JETSKI]
	if !ok {
		t.Fatalf("missing LogSource_JETSKI (2747) upload")
	}
	if jetskiReq.contentEncoding != "gzip" {
		t.Fatalf("JETSKI upload Content-Encoding = %q, want gzip", jetskiReq.contentEncoding)
	}
	if len(jetskiReq.logReq.GetLogEvent()) != 1 || jetskiReq.logReq.GetLogEvent()[0].GetEventCode() != 42 {
		t.Fatalf("unexpected JETSKI LogEvents: %+v", jetskiReq.logReq.GetLogEvent())
	}
	var gotExt telemetrypb.JetskiTelemetryExtension
	if err := proto.Unmarshal(jetskiReq.logReq.GetLogEvent()[0].GetSourceExtension(), &gotExt); err != nil {
		t.Fatalf("unmarshal JetskiTelemetryExtension: %v", err)
	}
	if gotExt.GetIdeName() != "antigravity" ||
		gotExt.GetIdeVersion() != "9.8.7-test" ||
		gotExt.GetOs() != runtime.GOOS ||
		gotExt.GetArch() != runtime.GOARCH ||
		gotExt.GetUserTierId() != "g1-pro-tier" ||
		gotExt.GetRegionCode() != "US" ||
		gotExt.GetProductName() != "antigravity" ||
		gotExt.GetHostIdentifier() != "" {
		t.Fatalf("unexpected decoded JetskiTelemetryExtension: %+v", &gotExt)
	}

	// Verify ANTIGRAVITY_DESKTOP_PRIMES (2854) upload carried GO DesktopClientInfo and AntigravityExtension.
	primesReq, ok := bySource[log_source_enum_go_proto.LogSource_ANTIGRAVITY_DESKTOP_PRIMES]
	if !ok {
		t.Fatalf("missing LogSource_ANTIGRAVITY_DESKTOP_PRIMES (2854) upload")
	}
	ci := primesReq.logReq.GetClientInfo()
	if ci.GetClientType() != client_info_go_proto.ClientInfo_GO {
		t.Fatalf("ClientInfo.ClientType = %v, want GO", ci.GetClientType())
	}
	dci := ci.GetDesktopClientInfo()
	if dci.GetOs() != runtime.GOOS ||
		dci.GetApplicationBuild() != "9.8.7-test" ||
		dci.GetApplicationIdentifier() != "antigravity_desktop" {
		t.Fatalf("unexpected DesktopClientInfo: %+v", dci)
	}
	var gotME desktopextpb.MetricExtension
	if err := proto.Unmarshal(primesReq.logReq.GetLogEvent()[0].GetSourceExtension(), &gotME); err != nil {
		t.Fatalf("unmarshal MetricExtension: %v", err)
	}
	agExt, ok := proto.GetExtension(&gotME, antigravityextpb.E_DesktopAntigravityExtension).(*antigravityextpb.AntigravityExtension)
	if !ok || agExt.GetClientType() != antigravityextpb.AntigravityExtension_IDE || agExt.GetUserTier() != antigravityextpb.AntigravityExtension_G1_PRO_TIER {
		t.Fatalf("unexpected decoded Primes AntigravityExtension: %+v", agExt)
	}

	// Verify JETSKI_INTERNAL (2806) upload stamped HostIdentifier via fqdnFunc.
	internalReq, ok := bySource[log_source_enum_go_proto.LogSource_JETSKI_INTERNAL]
	if !ok {
		t.Fatalf("missing LogSource_JETSKI_INTERNAL (2806) upload")
	}
	var gotIntExt telemetrypb.JetskiTelemetryExtension
	if err := proto.Unmarshal(internalReq.logReq.GetLogEvent()[0].GetSourceExtension(), &gotIntExt); err != nil {
		t.Fatalf("unmarshal internal JetskiTelemetryExtension: %v", err)
	}
	if gotIntExt.GetHostIdentifier() != "workstation.corp.example" {
		t.Fatalf("JETSKI_INTERNAL HostIdentifier = %q, want workstation.corp.example", gotIntExt.GetHostIdentifier())
	}
}

func TestAntigravitySyslogDoesNotExit(t *testing.T) {
	var s AntigravitySyslog
	s.Fatal("non-exiting fatal log ", 1)
	s.Error("error log ", 2)
	s.Verbose("verbose log ", 3)
}

func TestNewAntigravityClientWrappingAndShutdownJoin(t *testing.T) {
	t.Cleanup(func() {
		SetExternalMaxBytesPerUploadMiB(120)
		newCELClientFunc = nil
	})

	// Test SetExternalMaxBytesPerUploadMiB bounds.
	SetExternalMaxBytesPerUploadMiB(0)
	if got := externalMaxBytesPerUpload.Load(); got != 0 {
		t.Fatalf("mib=0 -> %d, want 0", got)
	}
	SetExternalMaxBytesPerUploadMiB(-5)
	if got := externalMaxBytesPerUpload.Load(); got != 0 {
		t.Fatalf("mib=-5 -> %d, want 0", got)
	}
	SetExternalMaxBytesPerUploadMiB(math.MaxInt64)
	wantClamped := int64(math.MaxInt64>>20) << 20
	if got := externalMaxBytesPerUpload.Load(); got != wantClamped {
		t.Fatalf("mib=MaxInt64 -> %d, want %d", got, wantClamped)
	}
	SetExternalMaxBytesPerUploadMiB(120)

	// 1. overrideHTTPClient == nil, getOAuthTokenFunc == nil -> wraps fresh *http.Transport.
	c1 := NewAntigravityClient(log_source_enum_go_proto.LogSource_JETSKI, nil, nil, nil, false)
	defer c1.Shutdown()
	tr1, ok := c1.overrideHTTPClient.Transport.(*clearcutAuthTransport)
	if !ok || tr1.getOAuthTokenFunc != nil {
		t.Fatalf("expected *clearcutAuthTransport with nil token fn, got %#v", c1.overrideHTTPClient.Transport)
	}
	if _, ok := tr1.base.(*http.Transport); !ok {
		t.Fatalf("expected fresh *http.Transport base, got %T", tr1.base)
	}

	// 2. overrideHTTPClient == nil, getOAuthTokenFunc != nil -> wraps http.DefaultTransport.
	tokFn := func() *oauth2.Token { return nil }
	c2 := NewAntigravityClient(log_source_enum_go_proto.LogSource_JETSKI, tokFn, nil, nil, false)
	defer c2.Shutdown()
	tr2, ok := c2.overrideHTTPClient.Transport.(*clearcutAuthTransport)
	if !ok || tr2.base != http.DefaultTransport || tr2.getOAuthTokenFunc == nil {
		t.Fatalf("expected *clearcutAuthTransport wrapping http.DefaultTransport, got %#v", c2.overrideHTTPClient.Transport)
	}

	// 3. overrideHTTPClient != nil, getOAuthTokenFunc == nil -> untouched.
	customClient := &http.Client{Transport: roundTripFunc(func(r *http.Request) (*http.Response, error) {
		return &http.Response{StatusCode: http.StatusOK, Body: io.NopCloser(nil)}, nil
	})}
	c3 := NewAntigravityClient(log_source_enum_go_proto.LogSource_JETSKI, nil, nil, customClient, false)
	defer c3.Shutdown()
	if c3.overrideHTTPClient != customClient {
		t.Fatalf("expected customClient unchanged when getOAuthTokenFunc == nil")
	}

	// 4. overrideHTTPClient already carrying *clearcutAuthTransport -> not double-wrapped.
	preWrapped := &http.Client{Transport: &clearcutAuthTransport{base: customClient.Transport}}
	c4 := NewAntigravityClient(log_source_enum_go_proto.LogSource_JETSKI, tokFn, nil, preWrapped, false)
	defer c4.Shutdown()
	if c4.overrideHTTPClient != preWrapped {
		t.Fatalf("expected pre-wrapped *clearcutAuthTransport not to be double-wrapped")
	}

	// 5. Concurrent Shutdown joins logger and CEL errors; Log after Shutdown is a no-op.
	errLogger := errors.New("logger shutdown failed")
	errCEL := errors.New("cel shutdown failed")
	cJoin := &AntigravityClient{
		logger:    fakeTelemetryLogger{shutdownErr: errLogger},
		celClient: &fakeCELClient{shutdownErr: errCEL},
	}
	joined := cJoin.Shutdown()
	if !errors.Is(joined, errLogger) || !errors.Is(joined, errCEL) {
		t.Fatalf("Shutdown() = %v, want joined logger and cel errors", joined)
	}

	// Verify clearcutLogger.Log after Shutdown is a safe no-op and second Shutdown returns nil.
	cl := c3.logger.(*clearcutLogger)
	if err := cl.Shutdown(); err != nil {
		t.Fatalf("first Shutdown: %v", err)
	}
	if err := cl.Log(context.Background(), 1, &telemetrypb.JetskiTelemetryExtension{}); err != nil {
		t.Fatalf("Log after Shutdown: %v", err)
	}
	if err := cl.Shutdown(); err != nil {
		t.Fatalf("second Shutdown: %v", err)
	}
}

type fakeTelemetryLogger struct {
	shutdownErr error
}

func (f fakeTelemetryLogger) Log(context.Context, int32, *telemetrypb.JetskiTelemetryExtension) error {
	return nil
}

func (f fakeTelemetryLogger) Shutdown() error {
	return f.shutdownErr
}

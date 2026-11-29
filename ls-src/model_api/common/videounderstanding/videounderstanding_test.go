package videounderstanding

import (
	"context"
	"errors"
	"fmt"
	"net/http"
	"reflect"
	"strings"
	"testing"
	"time"

	"google.golang.org/genproto/googleapis/rpc/errdetails"
	"google.golang.org/grpc/codes"
	grpcstatus "google.golang.org/grpc/status"

	contentpb "lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/model_api/transports"
	"lsrestored/modelapiinterface"
)

func durPtr(d time.Duration) *time.Duration { return &d }
func floatPtr(f float64) *float64           { return &f }

func grpcStatusWithReason(t *testing.T, code codes.Code, msg, reason string) error {
	t.Helper()
	st := grpcstatus.New(code, msg)
	if reason != "" {
		var err error
		st, err = st.WithDetails(&errdetails.ErrorInfo{Reason: reason})
		if err != nil {
			t.Fatalf("WithDetails failed: %v", err)
		}
	}
	return st.Err()
}

type fakeResponseStream struct {
	chunks []*modelapiinterface.ModelResponseChunk
	idx    int
	err    error
	closed bool
}

func (s *fakeResponseStream) Receive() bool {
	if s.idx >= len(s.chunks) {
		return false
	}
	s.idx++
	return true
}

func (s *fakeResponseStream) Msg() *modelapiinterface.ModelResponseChunk {
	if s.idx == 0 || s.idx > len(s.chunks) {
		return nil
	}
	return s.chunks[s.idx-1]
}

func (s *fakeResponseStream) Err() error   { return s.err }
func (s *fakeResponseStream) Close() error { s.closed = true; return nil }

func TestValidateRequest(t *testing.T) {
	t.Run("nil request", func(t *testing.T) {
		_, err := ValidateRequest(nil)
		if err == nil || err.Error() != "video understanding request is nil" {
			t.Fatalf("got err=%v, want nil-request error", err)
		}
	})

	t.Run("empty video URI", func(t *testing.T) {
		_, err := ValidateRequest(&modelapiinterface.VideoUnderstandingRequest{
			VideoURI: "   ",
			Prompt:   "describe",
		})
		if err == nil || err.Error() != "video understanding request has empty video URI" {
			t.Fatalf("got err=%v, want empty-URI error", err)
		}
	})

	t.Run("empty prompt", func(t *testing.T) {
		_, err := ValidateRequest(&modelapiinterface.VideoUnderstandingRequest{
			VideoURI: "gs://bucket/video.mp4",
			Prompt:   "\t\n",
		})
		if err == nil || err.Error() != "video understanding request has empty prompt" {
			t.Fatalf("got err=%v, want empty-prompt error", err)
		}
	})

	t.Run("invalid clip bounds propagated", func(t *testing.T) {
		_, err := ValidateRequest(&modelapiinterface.VideoUnderstandingRequest{
			VideoURI:    "gs://bucket/video.mp4",
			Prompt:      "describe",
			StartOffset: durPtr(10 * time.Second),
			EndOffset:   durPtr(5 * time.Second),
		})
		if err == nil || !strings.Contains(err.Error(), "end offset") {
			t.Fatalf("got err=%v, want end offset validation error", err)
		}
	})

	t.Run("default MIME type when blank", func(t *testing.T) {
		mime, err := ValidateRequest(&modelapiinterface.VideoUnderstandingRequest{
			VideoURI: "gs://bucket/video.mp4",
			Prompt:   "describe",
			MIMEType: "   ",
		})
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if mime != "video/mp4" {
			t.Fatalf("got mime=%q, want video/mp4", mime)
		}
	})

	t.Run("trimmed custom MIME type", func(t *testing.T) {
		mime, err := ValidateRequest(&modelapiinterface.VideoUnderstandingRequest{
			VideoURI:    "https://example.com/v.webm",
			Prompt:      "summarize",
			MIMEType:    "  video/webm  ",
			StartOffset: durPtr(1 * time.Second),
			EndOffset:   durPtr(30 * time.Second),
			FPS:         floatPtr(2.5),
		})
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if mime != "video/webm" {
			t.Fatalf("got mime=%q, want video/webm", mime)
		}
	})
}

func TestNewCCPARequest(t *testing.T) {
	t.Run("validation errors", func(t *testing.T) {
		if _, _, err := NewCCPARequest(CCPARequestParams{VideoURI: " ", Prompt: "p"}); err == nil || err.Error() != "video URI cannot be empty" {
			t.Fatalf("empty URI: got %v", err)
		}
		if _, _, err := NewCCPARequest(CCPARequestParams{VideoURI: "gs://a", Prompt: "  "}); err == nil || err.Error() != "video prompt cannot be empty" {
			t.Fatalf("empty prompt: got %v", err)
		}
		if _, _, err := NewCCPARequest(CCPARequestParams{VideoURI: "gs://a", Prompt: "p", FPS: floatPtr(0)}); err == nil {
			t.Fatalf("expected invalid FPS error")
		}
	})

	t.Run("agentic without metadata skips high-res and metadata", func(t *testing.T) {
		req, useAgentic, err := NewCCPARequest(CCPARequestParams{
			Project:        "proj-1",
			RequestID:      "req-1",
			Model:          "gemini-3-flash",
			UserAgent:      "ua/1.0",
			VideoURI:       " gs://bucket/v.mp4 ",
			MIMEType:       "",
			SystemPrompt:   "  be concise  ",
			Prompt:         "  what happens?  ",
			Agentic:        true,
			HighResolution: true,
		})
		if err != nil {
			t.Fatalf("unexpected err: %v", err)
		}
		if !useAgentic {
			t.Fatalf("expected useAgentic=true")
		}
		if req.Project != "proj-1" || req.RequestId != "req-1" || req.Model != "gemini-3-flash" || req.UserAgent != "ua/1.0" {
			t.Fatalf("unexpected envelope fields: %+v", req)
		}
		if req.RequestType != "video_summarization" {
			t.Fatalf("got RequestType=%q, want video_summarization", req.RequestType)
		}
		inner := req.GetRequest()
		if inner == nil || len(inner.Contents) != 1 {
			t.Fatalf("unexpected inner request: %+v", inner)
		}
		if inner.Contents[0].Role != "user" || len(inner.Contents[0].Parts) != 2 {
			t.Fatalf("unexpected user content: %+v", inner.Contents[0])
		}
		videoPart := inner.Contents[0].Parts[0]
		fd := videoPart.GetFileData()
		if fd == nil || fd.FileUri != "gs://bucket/v.mp4" || fd.MimeType != "video/mp4" {
			t.Fatalf("unexpected file data: %+v", fd)
		}
		if videoPart.MediaProcessing != contentpb.Part_AGENTIC {
			t.Fatalf("got MediaProcessing=%v, want AGENTIC", videoPart.MediaProcessing)
		}
		if videoPart.GetVideoMetadata() != nil {
			t.Fatalf("expected nil VideoMetadata in agentic mode")
		}
		if videoPart.GetMediaResolution() != nil {
			t.Fatalf("expected nil MediaResolution in agentic mode even when HighResolution=true")
		}
		if inner.Contents[0].Parts[1].GetText() != "what happens?" {
			t.Fatalf("got prompt=%q", inner.Contents[0].Parts[1].GetText())
		}
		if inner.GetGenerationConfig().GetCandidateCount() != 1 {
			t.Fatalf("got CandidateCount=%d, want 1", inner.GetGenerationConfig().GetCandidateCount())
		}
		sys := inner.GetSystemInstruction()
		if sys == nil || sys.Role != "user" || len(sys.Parts) != 1 || sys.Parts[0].GetText() != "be concise" {
			t.Fatalf("unexpected SystemInstruction: %+v", sys)
		}
	})

	t.Run("video metadata disables agentic and applies clip/fps/high-res", func(t *testing.T) {
		req, useAgentic, err := NewCCPARequest(CCPARequestParams{
			Model:          "gemini-3-pro",
			VideoURI:       "gs://bucket/clip.mov",
			MIMEType:       " video/quicktime ",
			Prompt:         "analyze",
			StartOffset:    durPtr(1500 * time.Millisecond),
			EndOffset:      durPtr(62*time.Second + 250*time.Millisecond),
			FPS:            floatPtr(2.0),
			Agentic:        true,
			HighResolution: true,
		})
		if err != nil {
			t.Fatalf("unexpected err: %v", err)
		}
		if useAgentic {
			t.Fatalf("expected useAgentic=false when metadata is provided")
		}
		inner := req.GetRequest()
		if inner.GetSystemInstruction() != nil {
			t.Fatalf("expected nil SystemInstruction when SystemPrompt is blank")
		}
		videoPart := inner.Contents[0].Parts[0]
		if videoPart.MediaProcessing != contentpb.Part_MEDIA_PROCESSING_UNSPECIFIED {
			t.Fatalf("expected unspecified MediaProcessing, got %v", videoPart.MediaProcessing)
		}
		if videoPart.GetFileData().GetMimeType() != "video/quicktime" {
			t.Fatalf("unexpected mime=%q", videoPart.GetFileData().GetMimeType())
		}
		vm := videoPart.GetVideoMetadata()
		if vm == nil {
			t.Fatalf("expected non-nil VideoMetadata")
		}
		if vm.GetStartOffset().AsDuration() != 1500*time.Millisecond {
			t.Fatalf("startOffset=%v", vm.GetStartOffset().AsDuration())
		}
		if vm.GetEndOffset().AsDuration() != 62*time.Second+250*time.Millisecond {
			t.Fatalf("endOffset=%v", vm.GetEndOffset().AsDuration())
		}
		if vm.GetFps() != 2.0 {
			t.Fatalf("fps=%v", vm.GetFps())
		}
		if videoPart.GetMediaResolution().GetLevel() != contentpb.Part_MediaResolution_MEDIA_RESOLUTION_HIGH {
			t.Fatalf("expected MEDIA_RESOLUTION_HIGH, got %v", videoPart.GetMediaResolution())
		}
	})
}

func TestIsDisabledAndIsVideoModelDetails(t *testing.T) {
	if !isDisabledModel("", &v1internalpb.ModelDetails{}) {
		t.Error("empty ID should be disabled")
	}
	if !isDisabledModel("m1", nil) {
		t.Error("nil details should be disabled")
	}
	if !isDisabledModel("m1", &v1internalpb.ModelDetails{Disabled: true}) {
		t.Error("Disabled=true should be disabled")
	}
	if !isDisabledModel("gemini-3-flash-DISABLED", &v1internalpb.ModelDetails{}) {
		t.Error("-disabled suffix should be disabled case-insensitively")
	}
	if isDisabledModel("gemini-3-flash", &v1internalpb.ModelDetails{}) {
		t.Error("active model should not be disabled")
	}

	vertexVideo := &v1internalpb.ModelDetails{
		ApiProvider:   commonpb.APIProvider_API_PROVIDER_GOOGLE_VERTEX,
		SupportsVideo: true,
	}
	geminiMimeMap := &v1internalpb.ModelDetails{
		ApiProvider: commonpb.APIProvider_API_PROVIDER_GOOGLE_GEMINI,
		SupportedMimeTypes: map[string]bool{
			" VIDEO/WEBM ": true,
			"video/mp4":    false,
		},
	}
	otherProvider := &v1internalpb.ModelDetails{
		ApiProvider:   commonpb.APIProvider_API_PROVIDER_OPENAI_VERTEX,
		SupportsVideo: true,
	}

	cases := []struct {
		name    string
		id      string
		details *v1internalpb.ModelDetails
		mime    string
		want    bool
	}{
		{"vertex supports video default mime", "g-flash", vertexVideo, "", true},
		{"vertex supports video with codec param", "g-flash", vertexVideo, "VIDEO/MP4; codecs=avc1", true},
		{"vertex rejects non-video", "g-flash", vertexVideo, "image/png", false},
		{"vertex rejects octet-stream", "g-flash", vertexVideo, "application/octet-stream", false},
		{"vertex rejects empty base type", "g-flash", vertexVideo, "; codecs=avc1", false},
		{"other provider rejected", "gpt", otherProvider, "video/mp4", false},
		{"gemini normalized slow-path mime match", "g-gem", geminiMimeMap, "video/webm; codecs=vp9", true},
		{"gemini false entry does not match", "g-gem", geminiMimeMap, "video/mp4", false},
		{"wildcard type/*", "g-wc", &v1internalpb.ModelDetails{
			ApiProvider:        commonpb.APIProvider_API_PROVIDER_GOOGLE_VERTEX,
			SupportedMimeTypes: map[string]bool{"video/*": true},
		}, "video/mkv", true},
		{"wildcard */*", "g-all", &v1internalpb.ModelDetails{
			ApiProvider:        commonpb.APIProvider_API_PROVIDER_GOOGLE_VERTEX,
			SupportedMimeTypes: map[string]bool{"*/*": true},
		}, "audio/ogg", true},
		{"wildcard slow-path uppercase", "g-wc2", &v1internalpb.ModelDetails{
			ApiProvider:        commonpb.APIProvider_API_PROVIDER_GOOGLE_VERTEX,
			SupportedMimeTypes: map[string]bool{" VIDEO/* ": true},
		}, "video/x-matroska", true},
		{"mime map miss still falls back to SupportsVideo", "g-fb", &v1internalpb.ModelDetails{
			ApiProvider:        commonpb.APIProvider_API_PROVIDER_GOOGLE_VERTEX,
			SupportsVideo:      true,
			SupportedMimeTypes: map[string]bool{"image/png": true},
		}, "video/mp4", true},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			if got := IsVideoModelDetails(tc.id, tc.details, tc.mime); got != tc.want {
				t.Fatalf("IsVideoModelDetails(%q, %q) = %v, want %v", tc.id, tc.mime, got, tc.want)
			}
		})
	}
}

func TestModelFamilyKey(t *testing.T) {
	cases := []struct {
		in   string
		want string
	}{
		{"gemini-3-flash", "gemini-3-flash"},
		{"  GEMINI-3-PRO-THINKING-LOW  ", "gemini-3-pro"},
		{"model-max-high-xhigh-medium-low-minimal-extra-low-thinking", "model"},
		{"-low", "-low"}, // does not strip to empty string
		{"-thinking-low", "-thinking"},
	}
	for _, tc := range cases {
		if got := modelFamilyKey(tc.in); got != tc.want {
			t.Errorf("modelFamilyKey(%q) = %q, want %q", tc.in, got, tc.want)
		}
	}
}

func TestResolvePreferredModelID(t *testing.T) {
	resp := &v1internalpb.FetchAvailableModelsResponse{
		Models: map[string]*v1internalpb.ModelDetails{
			"z-model": {
				Model:         commonpb.Model(42),
				ApiProvider:   commonpb.APIProvider_API_PROVIDER_GOOGLE_VERTEX,
				SupportsVideo: true,
			},
			"a-model": {
				Model:         commonpb.Model(42),
				ApiProvider:   commonpb.APIProvider_API_PROVIDER_GOOGLE_VERTEX,
				SupportsVideo: true,
			},
			"a-model-disabled": {
				Model:         commonpb.Model(42),
				ApiProvider:   commonpb.APIProvider_API_PROVIDER_GOOGLE_VERTEX,
				SupportsVideo: true,
			},
			"other-model": {
				Model:         commonpb.Model(99),
				ApiProvider:   commonpb.APIProvider_API_PROVIDER_GOOGLE_VERTEX,
				SupportsVideo: true,
			},
		},
	}

	if got := ResolvePreferredModelID(resp, commonpb.Model_MODEL_UNSPECIFIED, "", nil); got != "" {
		t.Fatalf("unspecified model returned %q", got)
	}
	if got := ResolvePreferredModelID(nil, commonpb.Model(42), "", nil); got != "" {
		t.Fatalf("nil resp returned %q", got)
	}
	if got := ResolvePreferredModelID(resp, commonpb.Model(42), "", nil); got != "a-model" {
		t.Fatalf("got %q, want lexicographically smallest a-model", got)
	}
	gotFiltered := ResolvePreferredModelID(resp, commonpb.Model(42), "video/mp4", func(id string, _ *v1internalpb.ModelDetails) bool {
		return id != "a-model"
	})
	if gotFiltered != "z-model" {
		t.Fatalf("filtered got %q, want z-model", gotFiltered)
	}
}

func TestSelectVideoModelIDsFiltered(t *testing.T) {
	mk := func(video bool) *v1internalpb.ModelDetails {
		return &v1internalpb.ModelDetails{
			ApiProvider:   commonpb.APIProvider_API_PROVIDER_GOOGLE_VERTEX,
			SupportsVideo: video,
		}
	}

	t.Run("empty response", func(t *testing.T) {
		if got := SelectVideoModelIDsFiltered(nil, "", "", nil); got != nil {
			t.Fatalf("got %v, want nil", got)
		}
	})

	t.Run("priority ordering, family deduplication, and cap at 3", func(t *testing.T) {
		resp := &v1internalpb.FetchAvailableModelsResponse{
			Models: map[string]*v1internalpb.ModelDetails{
				"pref-pro-low":      mk(true),
				"pref-pro-high":     mk(true), // same family as pref-pro-low -> skipped
				"tiered-flash":      mk(true),
				"tiered-flash-lite": mk(true),
				"web-search-model":  mk(true),
			},
			TieredModelIds: &v1internalpb.TieredModelConfig{
				Flash:     []string{"pref-pro-high", "tiered-flash"},
				FlashLite: []string{"tiered-flash-lite"},
			},
			WebSearchModelIds: []string{"web-search-model"},
		}
		got := SelectVideoModelIDsFiltered(resp, "pref-pro-low", "", nil)
		want := []string{"pref-pro-low", "tiered-flash", "tiered-flash-lite"}
		if !reflect.DeepEqual(got, want) {
			t.Fatalf("got %v, want %v", got, want)
		}
	})

	t.Run("agent sorts prefer flash before non-flash, then sorted all models prefer flash", func(t *testing.T) {
		resp := &v1internalpb.FetchAvailableModelsResponse{
			Models: map[string]*v1internalpb.ModelDetails{
				"sort-pro":     mk(true),
				"sort-flash":   mk(true),
				"alpha-pro":    mk(true),
				"zeta-flash":   mk(true),
				"filtered-out": mk(true),
			},
			AgentModelSorts: []*v1internalpb.ModelSort{
				{
					Groups: []*v1internalpb.ModelGroup{
						{ModelIds: []string{"sort-pro", "sort-flash", "filtered-out"}},
					},
				},
			},
		}
		// Filter out sort-pro so agent sorts only contribute sort-flash, then fallback to sorted models (zeta-flash before alpha-pro).
		got := SelectVideoModelIDsFiltered(resp, "", "video/mp4", func(id string, _ *v1internalpb.ModelDetails) bool {
			return id != "sort-pro" && id != "filtered-out"
		})
		want := []string{"sort-flash", "zeta-flash", "alpha-pro"}
		if !reflect.DeepEqual(got, want) {
			t.Fatalf("got %v, want %v", got, want)
		}
	})

	t.Run("agent sorts flash then non-flash fills all 3 slots", func(t *testing.T) {
		resp := &v1internalpb.FetchAvailableModelsResponse{
			Models: map[string]*v1internalpb.ModelDetails{
				"sort-pro-1": mk(true),
				"sort-flash": mk(true),
				"sort-pro-2": mk(true),
				"extra":      mk(true),
			},
			AgentModelSorts: []*v1internalpb.ModelSort{
				nil,
				{
					Groups: []*v1internalpb.ModelGroup{
						nil,
						{ModelIds: []string{"sort-pro-1", "sort-flash", "sort-pro-2"}},
					},
				},
			},
		}
		got := SelectVideoModelIDsFiltered(resp, "", "", nil)
		want := []string{"sort-flash", "sort-pro-1", "sort-pro-2"}
		if !reflect.DeepEqual(got, want) {
			t.Fatalf("got %v, want %v", got, want)
		}
	})
}

func TestShouldFallbackFromAgentic(t *testing.T) {
	cases := []struct {
		name string
		err  error
		want bool
	}{
		{"nil", nil, false},
		{"context canceled", context.Canceled, false},
		{"context deadline", context.DeadlineExceeded, false},
		{"mid-stream unimplemented blocked", transports.MarkMidStream(&transports.TransportError{Code: codes.Unimplemented, Message: "unimplemented"}), false},
		{"media specific blocked", &transports.TransportError{Code: codes.Unimplemented, Message: "video is private"}, false},
		{"drm blocked", errors.New("http 501 drm protected"), false},
		{"grpc Unimplemented", grpcstatus.Error(codes.Unimplemented, "not implemented"), true},
		{"transport Unimplemented", &transports.TransportError{HTTPStatus: http.StatusNotImplemented, Message: "nope"}, true},
		{"InvalidArgument with media_processing", grpcstatus.Error(codes.InvalidArgument, "unknown field media_processing"), true},
		{"InvalidArgument with load_video", grpcstatus.Error(codes.InvalidArgument, "load_video disabled"), true},
		{"InvalidArgument unrelated", grpcstatus.Error(codes.InvalidArgument, "bad prompt"), false},
		{"unknown code with http 501", errors.New("server returned HTTP 501"), true},
		{"unknown code with status: 501", errors.New("status: 501"), true},
		{"unknown code with agentic + 400", errors.New("HTTP 400: agentic mode failed"), true},
		{"unknown code with video_understanding + unsupported", errors.New("video_understanding is unsupported"), true},
		{"unknown code with agentic only (no 400/unsupported)", errors.New("agentic internal timeout"), false},
		{"PermissionDenied", grpcstatus.Error(codes.PermissionDenied, "agentic denied"), false},
		{"Unavailable", grpcstatus.Error(codes.Unavailable, "try later"), false},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			if got := ShouldFallbackFromAgentic(tc.err); got != tc.want {
				t.Fatalf("ShouldFallbackFromAgentic(%v) = %v, want %v", tc.err, got, tc.want)
			}
		})
	}
}

func TestShouldTryFallbackModel(t *testing.T) {
	cases := []struct {
		name string
		err  error
		want bool
	}{
		{"nil", nil, false},
		{"canceled", fmt.Errorf("wrap: %w", context.Canceled), false},
		{"deadline", fmt.Errorf("wrap: %w", context.DeadlineExceeded), false},
		{"mid-stream unavailable blocked", transports.MarkMidStream(&transports.TransportError{Code: codes.Unavailable}), false},
		{"402 hard quota blocked", &transports.TransportError{HTTPStatus: http.StatusPaymentRequired, Message: "payment required"}, false},
		{"429 daily quota blocked", &transports.TransportError{HTTPStatus: http.StatusTooManyRequests, Message: "daily quota exceeded"}, false},
		{"gemini API hard quota blocked", errors.New("RESOURCE_EXHAUSTED: individual quota reached"), false},
		{"media specific blocked", grpcstatus.Error(codes.NotFound, "video not found"), false},
		{"account-wide spend cap blocked", grpcStatusWithReason(t, codes.PermissionDenied, "denied", "USER_SPEND_CAP_EXCEEDED"), false},
		{"account-wide billing disabled blocked", grpcStatusWithReason(t, codes.PermissionDenied, "denied", "BILLING_DISABLED"), false},
		{"account-wide location not eligible msg blocked", grpcstatus.Error(codes.PermissionDenied, "error: LOCATION_NOT_ELIGIBLE"), false},
		{"model-specific PermissionDenied allows fallback", grpcstatus.Error(codes.PermissionDenied, "model access denied"), true},
		{"Unavailable allows fallback", grpcstatus.Error(codes.Unavailable, "backend overloaded"), true},
		{"NotFound model allows fallback", grpcstatus.Error(codes.NotFound, "model not found"), true},
		{"NotFound file not found blocked", grpcstatus.Error(codes.NotFound, "file not found"), false},
		{"ResourceExhausted capacity reason allows fallback", grpcStatusWithReason(t, codes.ResourceExhausted, "quota exceeded", "MODEL_CAPACITY_EXHAUSTED"), true},
		{"ResourceExhausted capacity message allows fallback", grpcstatus.Error(codes.ResourceExhausted, "no model capacity available"), true},
		{"ResourceExhausted QUOTA_EXHAUSTED blocked", grpcStatusWithReason(t, codes.ResourceExhausted, "exhausted", "QUOTA_EXHAUSTED"), false},
		{"ResourceExhausted RATE_LIMIT_EXCEEDED blocked", grpcStatusWithReason(t, codes.ResourceExhausted, "rate limit", "RATE_LIMIT_EXCEEDED"), false},
		{"ResourceExhausted generic quota msg blocked", grpcstatus.Error(codes.ResourceExhausted, "quota reached"), false},
		{"ResourceExhausted generic non-quota allows fallback", grpcstatus.Error(codes.ResourceExhausted, "transient overload"), true},
		{"InvalidArgument unsupported mime allows fallback", grpcstatus.Error(codes.InvalidArgument, "unsupported mime type"), true},
		{"InvalidArgument unsupported media allows fallback", grpcstatus.Error(codes.InvalidArgument, "unsupported media"), true},
		{"InvalidArgument does not support allows fallback", grpcstatus.Error(codes.InvalidArgument, "model does not support video"), true},
		{"InvalidArgument generic blocked", grpcstatus.Error(codes.InvalidArgument, "malformed json"), false},
		{"Unauthenticated blocked", grpcstatus.Error(codes.Unauthenticated, "bad token"), false},
		{"gRPC Canceled blocked", grpcstatus.Error(codes.Canceled, "canceled"), false},
		{"gRPC DeadlineExceeded blocked", grpcstatus.Error(codes.DeadlineExceeded, "timeout"), false},
		{"plain text 401 blocked even with 503", errors.New("http 401 and 503"), false},
		{"plain text 503 allows fallback", errors.New("upstream 503 error"), true},
		{"plain text service unavailable allows fallback", errors.New("service unavailable"), true},
		{"plain text model not found allows fallback", errors.New("model not found"), true},
		{"plain text 429 transient allows fallback", errors.New("status 429 overloaded"), true},
		{"plain text 429 quota blocked", errors.New("status 429 quota exceeded"), false},
		{"plain text unknown blocked", errors.New("random internal failure"), false},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			if got := ShouldTryFallbackModel(tc.err); got != tc.want {
				t.Fatalf("ShouldTryFallbackModel(%v) = %v, want %v", tc.err, got, tc.want)
			}
		})
	}
}

func TestCollectStreamText(t *testing.T) {
	t.Run("nil stream", func(t *testing.T) {
		_, err := CollectStreamText(nil)
		if err == nil || err.Error() != "video analysis stream is nil" {
			t.Fatalf("got err=%v", err)
		}
	})

	t.Run("concatenates deltas and trims", func(t *testing.T) {
		stream := &fakeResponseStream{
			chunks: []*modelapiinterface.ModelResponseChunk{
				nil,
				{DeltaText: "  hello "},
				{DeltaText: "world\n"},
			},
		}
		text, err := CollectStreamText(stream)
		if err != nil {
			t.Fatalf("unexpected err: %v", err)
		}
		if text != "hello world" {
			t.Fatalf("got %q, want %q", text, "hello world")
		}
	})

	t.Run("stream error before any chunk is not marked mid-stream", func(t *testing.T) {
		baseErr := errors.New("connection refused")
		stream := &fakeResponseStream{
			chunks: []*modelapiinterface.ModelResponseChunk{nil},
			err:    baseErr,
		}
		_, err := CollectStreamText(stream)
		if !errors.Is(err, baseErr) {
			t.Fatalf("got err=%v, want %v", err, baseErr)
		}
		if transports.IsMidStreamError(err) {
			t.Fatalf("expected non-mid-stream error when only nil chunks seen")
		}
	})

	t.Run("stream error after non-nil chunk is marked mid-stream", func(t *testing.T) {
		baseErr := errors.New("unexpected EOF")
		stream := &fakeResponseStream{
			chunks: []*modelapiinterface.ModelResponseChunk{{DeltaText: ""}},
			err:    baseErr,
		}
		_, err := CollectStreamText(stream)
		if !errors.Is(err, baseErr) {
			t.Fatalf("got err=%v, want %v", err, baseErr)
		}
		if !transports.IsMidStreamError(err) {
			t.Fatalf("expected mid-stream error after non-nil chunk")
		}
	})

	t.Run("content filter stop reason with and without message", func(t *testing.T) {
		_, err := CollectStreamText(&fakeResponseStream{
			chunks: []*modelapiinterface.ModelResponseChunk{
				{DeltaText: "partial", StopReason: commonpb.StopReason_STOP_REASON_CONTENT_FILTER, StopMessage: " safety "},
			},
		})
		if err == nil || err.Error() != "video analysis blocked by content filter: safety" {
			t.Fatalf("got err=%v", err)
		}
		_, err = CollectStreamText(&fakeResponseStream{
			chunks: []*modelapiinterface.ModelResponseChunk{
				{StopReason: commonpb.StopReason_STOP_REASON_CONTENT_FILTER},
			},
		})
		if err == nil || err.Error() != "video analysis blocked by content filter" {
			t.Fatalf("got err=%v", err)
		}
	})

	t.Run("model error stop reason with and without message", func(t *testing.T) {
		_, err := CollectStreamText(&fakeResponseStream{
			chunks: []*modelapiinterface.ModelResponseChunk{
				{StopReason: commonpb.StopReason_STOP_REASON_ERROR, StopMessage: " backend failed "},
			},
		})
		if err == nil || err.Error() != "video analysis terminated with model error: backend failed" {
			t.Fatalf("got err=%v", err)
		}
		_, err = CollectStreamText(&fakeResponseStream{
			chunks: []*modelapiinterface.ModelResponseChunk{
				{StopReason: commonpb.StopReason_STOP_REASON_ERROR},
			},
		})
		if err == nil || err.Error() != "video analysis terminated with model error" {
			t.Fatalf("got err=%v", err)
		}
	})

	t.Run("empty text with and without stop message", func(t *testing.T) {
		_, err := CollectStreamText(&fakeResponseStream{
			chunks: []*modelapiinterface.ModelResponseChunk{
				{DeltaText: "   ", StopReason: commonpb.StopReason_STOP_REASON_STOP_PATTERN, StopMessage: " STOP "},
			},
		})
		if err == nil || err.Error() != "model returned an empty video analysis response (STOP)" {
			t.Fatalf("got err=%v", err)
		}
		_, err = CollectStreamText(&fakeResponseStream{})
		if err == nil || err.Error() != "model returned an empty video analysis response" {
			t.Fatalf("got err=%v", err)
		}
	})
}

func TestRunWithFallback(t *testing.T) {
	ctx := context.Background()

	t.Run("empty candidates", func(t *testing.T) {
		_, err := RunWithFallback(ctx, nil, true, false, true, func(context.Context, int, string, bool) (string, error) {
			t.Fatal("invoke should not be called")
			return "", nil
		})
		if err == nil || err.Error() != "no video-capable models are available" {
			t.Fatalf("got err=%v", err)
		}
	})

	t.Run("agentic fallback to static then fallback to second model", func(t *testing.T) {
		type call struct {
			idx     int
			modelID string
			agentic bool
		}
		var calls []call
		candidates := []Candidate{
			{ID: "model-1", SupportsAgentic: true},
			{ID: "model-2", SupportsAgentic: false},
		}
		resp, err := RunWithFallback(ctx, candidates, true, false, true, func(_ context.Context, idx int, modelID string, useAgentic bool) (string, error) {
			calls = append(calls, call{idx, modelID, useAgentic})
			switch len(calls) {
			case 1:
				return "", grpcstatus.Error(codes.Unimplemented, "agentic not implemented")
			case 2:
				return "", grpcstatus.Error(codes.Unavailable, "model-1 down")
			case 3:
				return "video summary", nil
			default:
				t.Fatalf("unexpected call #%d", len(calls))
				return "", nil
			}
		})
		if err != nil {
			t.Fatalf("unexpected err: %v", err)
		}
		if resp.Text != "video summary" || resp.ModelUsed != "model-2" {
			t.Fatalf("unexpected resp: %+v", resp)
		}
		wantCalls := []call{
			{0, "model-1", true},
			{0, "model-1", false},
			{1, "model-2", false},
		}
		if !reflect.DeepEqual(calls, wantCalls) {
			t.Fatalf("calls = %+v, want %+v", calls, wantCalls)
		}
	})

	t.Run("hasVideoMetadata suppresses agentic mode", func(t *testing.T) {
		var gotAgentic bool
		resp, err := RunWithFallback(ctx, []Candidate{{ID: "m1", SupportsAgentic: true}}, true, true, true, func(_ context.Context, _ int, _ string, useAgentic bool) (string, error) {
			gotAgentic = useAgentic
			return "ok", nil
		})
		if err != nil || resp.ModelUsed != "m1" || gotAgentic {
			t.Fatalf("resp=%+v err=%v gotAgentic=%v", resp, err, gotAgentic)
		}
	})

	t.Run("allowModelFallback=false stops after first candidate", func(t *testing.T) {
		var tried []string
		candidates := []Candidate{{ID: "m1"}, {ID: "m2"}}
		wantErr := grpcstatus.Error(codes.Unavailable, "m1 down")
		_, err := RunWithFallback(ctx, candidates, false, false, false, func(_ context.Context, _ int, id string, _ bool) (string, error) {
			tried = append(tried, id)
			return "", wantErr
		})
		if !errors.Is(err, wantErr) {
			t.Fatalf("got err=%v, want %v", err, wantErr)
		}
		if !reflect.DeepEqual(tried, []string{"m1"}) {
			t.Fatalf("tried=%v, want [m1]", tried)
		}
	})

	t.Run("non-fallbackable error stops immediately", func(t *testing.T) {
		var tried []string
		candidates := []Candidate{{ID: "m1"}, {ID: "m2"}}
		wantErr := grpcstatus.Error(codes.Unauthenticated, "expired token")
		_, err := RunWithFallback(ctx, candidates, false, false, true, func(_ context.Context, _ int, id string, _ bool) (string, error) {
			tried = append(tried, id)
			return "", wantErr
		})
		if !errors.Is(err, wantErr) {
			t.Fatalf("got err=%v, want %v", err, wantErr)
		}
		if !reflect.DeepEqual(tried, []string{"m1"}) {
			t.Fatalf("tried=%v, want [m1]", tried)
		}
	})
}

package codeassistclient

import (
	"bufio"
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"google.golang.org/protobuf/encoding/protojson"
	"google.golang.org/protobuf/proto"
	"google.golang.org/protobuf/types/known/timestamppb"

	"lsrestored/cortex/utils"
	baicmgmtpb "lsrestored/gen/google/cloud/businessaicode/v1beta_management_service_go_proto"
	baiccontentpb "lsrestored/gen/google/cloud/businessaicode/v1main_content_go_proto"
	aicodemgmtpb "lsrestored/gen/google/gca/aicode/v1main_management_service_go_proto"
	aicodepredpb "lsrestored/gen/google/gca/aicode/v1main_prediction_service_go_proto"
	rapb "lsrestored/gen/google/gca/aicode/v1main_remote_agent_proxy_go_proto"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_go_proto"
	jetskipb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_jetski_service_go_proto"
	predpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	thinmintpb "lsrestored/gen/security/thinmint/proto/core/core_go_proto"
	apipb "lsrestored/gen/third_party/jetski/api_server_pb/api_server_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/modelapiinterface"
)

func TestM5AICodeExperimentsQuotaAndModels(t *testing.T) {
	// 1. listExperimentsResponseFromAICodeConfig + listExperimentsFlag
	cfg := &aicodemgmtpb.FetchConfigResponse{
		ExperimentConfig: &aicodemgmtpb.FetchConfigResponse_ExperimentConfig{
			EnabledExperimentIds: []int32{101, 202},
			ExperimentFlags: []*aicodemgmtpb.FetchConfigResponse_ExperimentConfig_ExperimentFlag{
				{Name: "b", Value: &aicodemgmtpb.FetchConfigResponse_ExperimentConfig_ExperimentFlag_BoolValue{BoolValue: true}},
				{Name: "s", Value: &aicodemgmtpb.FetchConfigResponse_ExperimentConfig_ExperimentFlag_StringValue{StringValue: "v"}},
				{Name: "i", Value: &aicodemgmtpb.FetchConfigResponse_ExperimentConfig_ExperimentFlag_IntValue{IntValue: 42}},
				{Name: "f", Value: &aicodemgmtpb.FetchConfigResponse_ExperimentConfig_ExperimentFlag_FloatValue{FloatValue: 3.5}},
			},
		},
		AvailableExperiences: []*aicodemgmtpb.FetchConfigResponse_Experience{
			{
				Name: "gemini-4-hydrogen-high",
				Model: &aicodemgmtpb.FetchConfigResponse_Model{
					DisplayName:           "Gemini 4 Hydrogen",
					AgySupportedMimeTypes: []string{"image/png", "video/mp4", "application/pdf"},
				},
				SurfaceConfig: &aicodemgmtpb.FetchConfigResponse_Experience_ExperienceSurfaceConfig{
					ClientModelEnumName: commonpb.Model_MODEL_PLACEHOLDER_M18.String(),
					Tags: []*aicodemgmtpb.FetchConfigResponse_Experience_ExperienceSurfaceConfig_Tag{
						{Title: "Preview", Description: "Fast"},
					},
					ModelExperiments: map[string]*aicodemgmtpb.FetchConfigResponse_Experience_ExperienceSurfaceConfig_ModelExperimentValue{
						"k": {Value: &aicodemgmtpb.FetchConfigResponse_Experience_ExperienceSurfaceConfig_ModelExperimentValue_BoolValue{BoolValue: true}},
					},
				},
			},
			{
				Name: "gemini-flash-worker-agy",
				Model: &aicodemgmtpb.FetchConfigResponse_Model{
					DisplayName: "Flash Worker",
				},
				SurfaceConfig: &aicodemgmtpb.FetchConfigResponse_Experience_ExperienceSurfaceConfig{
					ClientModelEnumName: commonpb.Model_MODEL_PLACEHOLDER_M18.String(),
				},
			},
		},
		AgySurfaceConfig: &aicodemgmtpb.FetchConfigResponse_SurfaceConfig{
			AgentExperiences: &aicodemgmtpb.FetchConfigResponse_SurfaceConfig_ExperienceGroup{
				ExperienceNames:   []string{"gemini-4-hydrogen-high"},
				DefaultExperience: "gemini-4-hydrogen-high",
			},
			TieredFlashExperiences: &aicodemgmtpb.FetchConfigResponse_SurfaceConfig_ExperienceGroup{
				ExperienceNames: []string{"gemini-flash-worker-agy"},
			},
		},
	}

	expResp := listExperimentsResponseFromAICodeConfig(cfg)
	if len(expResp.ExperimentIds) != 2 || len(expResp.Flags) != 4 || !expResp.Flags[0].GetBoolValue() {
		t.Fatalf("unexpected experiments response: %+v", expResp)
	}

	modelsResp, err := availableModelsFromAICodeConfig(context.Background(), cfg)
	if err != nil {
		t.Fatalf("availableModelsFromAICodeConfig: %v", err)
	}
	if modelsResp.DefaultAgentModelId != "gemini-4-hydrogen-high" {
		t.Fatalf("defaultAgent=%q", modelsResp.DefaultAgentModelId)
	}
	d := modelsResp.Models["gemini-4-hydrogen-high"]
	if !d.SupportsImages || !d.SupportsVideo || !d.SupportsPdf || d.TagTitle != "Preview" {
		t.Fatalf("unexpected model details: %+v", d)
	}

	// synthesizeOrchestratorModels adds gemini-pro-orchestrator when base & worker exist.
	synthesizeOrchestratorModels(modelsResp)
	orch := modelsResp.Models["gemini-pro-orchestrator"]
	if orch == nil || orch.DisplayName != "Gemini 4 Hydrogen (Orchestrator)" {
		t.Fatalf("expected synthesized orchestrator model, got %+v", orch)
	}

	// 2. convertBAICFetchConfigToAvailableModels
	baicModels := convertBAICFetchConfigToAvailableModels(&baicmgmtpb.FetchConfigResponse{
		AvailableExperiences: []*baicmgmtpb.Experience{
			{
				Name: "claude-sonnet",
				Model: &baiccontentpb.Model{
					CanonicalModelId: "claude-sonnet-4",
					DisplayName:      "Claude Sonnet",
				},
			},
		},
	})
	if baicModels.Models["claude-sonnet"].GetModelProvider() != commonpb.ModelProvider_MODEL_PROVIDER_ANTHROPIC {
		t.Fatalf("expected anthropic provider, got %v", baicModels.Models["claude-sonnet"].GetModelProvider())
	}

	// 3. quotaSummaryResponseFromQuotaStatus
	qs := quotaSummaryResponseFromQuotaStatus(&aicodepredpb.FetchQuotaStatusResponse{
		QuotaSummary: &aicodepredpb.QuotaSummary{
			Description: "Pro quota",
			Groups: []*aicodepredpb.QuotaSummary_Group{
				{
					DisplayName: "Primary",
					Buckets: []*aicodepredpb.QuotaSummary_Bucket{
						{BucketId: "b1", RemainingFraction: 0.75, RefreshWindowLabel: "5h"},
					},
				},
			},
			BankedResets: []*aicodepredpb.QuotaSummary_BankedQuotaReset{
				{ResetId: "r1", Claimable: true, RemainingCount: 2},
			},
		},
	})
	if qs.Description != "Pro quota" || len(qs.Groups) != 1 || qs.Groups[0].Buckets[0].GetRemainingFraction() != 0.75 || len(qs.BankedResets) != 1 {
		t.Fatalf("unexpected quota summary: %+v", qs)
	}
}

func TestM5ControlPlaneRPCsOffline(t *testing.T) {
	var seenPaths []string
	var recordedPolicyEvents []string

	mintBytes, _ := proto.Marshal(&thinmintpb.ThinMint{})
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		seenPaths = append(seenPaths, r.Method+" "+r.URL.Path)
		w.Header().Set("Content-Type", "application/json")
		switch {
		case strings.HasSuffix(r.URL.Path, ":fetchAvailableModels"):
			raw, _ := protojson.Marshal(&predpb.FetchAvailableModelsResponse{
				DefaultAgentModelId: "m-agent",
				Models: map[string]*predpb.ModelDetails{
					"m-agent": {
						DisplayName: "Agent Model",
						Model:       commonpb.Model_MODEL_PLACEHOLDER_M18,
						Recommended: true,
					},
				},
				AgentModelSorts: []*predpb.ModelSort{
					{DisplayName: "Recommended", Groups: []*predpb.ModelGroup{{ModelIds: []string{"m-agent"}}}},
				},
				CommandModelIds:       []string{"m-agent"},
				CommitMessageModelIds: []string{"m-agent"},
				WebSearchModelIds:     []string{"m-agent"},
				DeprecatedModelIds: map[string]*predpb.DeprecatedModelReroutingInfo{
					"old": {OldModelEnum: commonpb.Model_MODEL_PLACEHOLDER_M19, NewModelEnum: commonpb.Model_MODEL_PLACEHOLDER_M18},
				},
			})
			_, _ = w.Write(raw)
		case strings.HasSuffix(r.URL.Path, ":retrieveUserQuotaSummary"):
			raw, _ := protojson.Marshal(&predpb.RetrieveUserQuotaSummaryResponse{Description: "ok-quota"})
			_, _ = w.Write(raw)
		case strings.HasSuffix(r.URL.Path, ":claimBankedQuotaReset"):
			raw, _ := protojson.Marshal(&predpb.ClaimBankedQuotaResetResponse{
				QuotaSummary: &predpb.RetrieveUserQuotaSummaryResponse{Description: "claimed-quota"},
			})
			_, _ = w.Write(raw)
		case strings.HasSuffix(r.URL.Path, ":listExperiments"):
			raw, _ := protojson.Marshal(&v1internalpb.ListExperimentsResponse{ExperimentIds: []int32{7}})
			_, _ = w.Write(raw)
		case strings.HasSuffix(r.URL.Path, ":checkUrlDenylist"):
			_, _ = w.Write([]byte(`{}`))
		case strings.HasSuffix(r.URL.Path, ":rewriteUri"):
			raw, _ := protojson.Marshal(&jetskipb.RewriteUriResponse{RedirectUri: "https://dest.example"})
			_, _ = w.Write(raw)
		case strings.HasSuffix(r.URL.Path, "/cascadeNuxes"):
			raw, _ := protojson.Marshal(&jetskipb.ListCascadeNuxesResponse{
				CascadeNuxes: []*jetskipb.CascadeNux{
					{Uid: 1, AnalyticsEvent: aiPolicySoftBlockBannerEvent, Title: "Soft Block"},
				},
			})
			_, _ = w.Write(raw)
		case strings.HasSuffix(r.URL.Path, "/agentPlugins"):
			raw, _ := protojson.Marshal(&jetskipb.ListAgentPluginsResponse{
				AgentPlugins: []*jetskipb.AgentPlugin{{Name: "Demo", Uid: "demo-1"}},
			})
			_, _ = w.Write(raw)
		case strings.HasSuffix(r.URL.Path, "/agentPlugins/demo-1"):
			raw, _ := protojson.Marshal(&jetskipb.AgentPlugin{Name: "Demo", Uid: "demo-1"})
			_, _ = w.Write(raw)
		case strings.HasSuffix(r.URL.Path, ":provisionConversationBundleDir"):
			raw, _ := protojson.Marshal(&jetskipb.ProvisionConversationBundleDirResponse{BundleDir: "/bundles/123"})
			_, _ = w.Write(raw)
		case strings.HasSuffix(r.URL.Path, ":getBundleWriteMint"):
			raw, _ := protojson.Marshal(&jetskipb.GetBundleWriteMintResponse{
				BundleDir:       "/bundles/123",
				BundleWriteMint: mintBytes,
				MintExpiryTime:  timestamppb.New(time.Now().Add(time.Hour)),
			})
			_, _ = w.Write(raw)
		case strings.HasSuffix(r.URL.Path, ":writeTrajectoryAcls"):
			_, _ = w.Write([]byte(`{}`))
		case strings.HasSuffix(r.URL.Path, "/v1alpha:fetchQuotaStatus"):
			raw, _ := protojson.Marshal(&aicodepredpb.FetchQuotaStatusResponse{
				QuotaSummary: &aicodepredpb.QuotaSummary{Description: "aicode-quota"},
			})
			_, _ = w.Write(raw)
		default:
			_, _ = w.Write([]byte(`{}`))
		}
	}))
	defer srv.Close()

	t.Setenv("AICODE_ENDPOINT_URL", srv.URL)
	t.Setenv("JETSKI_SERVICE_ENDPOINT_URL", srv.URL)

	ap := &stubStreamAuthProvider{
		mode:        AuthModePersonalConsumer,
		endpointURL: srv.URL,
		project:     "proj-1",
		httpClient:  srv.Client(),
	}
	client := NewCodeAssistClient(ap, false)
	client.SetAnalyticsEventRecorder(func(_ context.Context, eventName string, attrs map[string]string) {
		recordedPolicyEvents = append(recordedPolicyEvents, eventName+":"+attrs["mode"])
	})
	ctx := context.Background()

	// Models & catalog
	cfgData, err := client.GetCascadeModelConfigData(ctx)
	if err != nil || len(cfgData.ClientModelConfigs) != 1 || cfgData.DefaultOverrideModelConfig.GetModelOrAlias().GetModel() != commonpb.Model_MODEL_PLACEHOLDER_M18 {
		t.Fatalf("GetCascadeModelConfigData: %+v err=%v", cfgData, err)
	}
	if reroute, err := client.GetDeprecatedModelReroute(ctx, commonpb.Model_MODEL_PLACEHOLDER_M19); err != nil || reroute != commonpb.Model_MODEL_PLACEHOLDER_M18 {
		t.Fatalf("GetDeprecatedModelReroute=%v err=%v", reroute, err)
	}
	if cm, err := client.GetCommitMessageModelEnum(ctx); err != nil || cm != commonpb.Model_MODEL_PLACEHOLDER_M18 {
		t.Fatalf("GetCommitMessageModelEnum=%v err=%v", cm, err)
	}
	if cmds, err := client.GetCommandModelConfigs(ctx, nil); err != nil || len(cmds.ClientModelConfigs) != 1 {
		t.Fatalf("GetCommandModelConfigs=%+v err=%v", cmds, err)
	}

	// Quota & experiments
	if qs, err := client.RetrieveUserQuotaSummary(ctx, false); err != nil || qs.Description != "ok-quota" {
		t.Fatalf("RetrieveUserQuotaSummary=%+v err=%v", qs, err)
	}
	if claimed, err := client.ClaimBankedQuotaReset(ctx, "r1", "req1"); err != nil || claimed.GetQuotaSummary().GetDescription() != "claimed-quota" {
		t.Fatalf("ClaimBankedQuotaReset=%+v err=%v", claimed, err)
	}
	if aicodeQS, err := client.FetchQuotaStatusFromAICode(ctx); err != nil || aicodeQS.Description != "aicode-quota" {
		t.Fatalf("FetchQuotaStatusFromAICode=%+v err=%v", aicodeQS, err)
	}
	SetUseAICodeMendel(false)
	if exps, err := client.ListExperiments(ctx, nil); err != nil || len(exps.ExperimentIds) != 1 {
		t.Fatalf("ListExperiments=%+v err=%v", exps, err)
	}

	// Non-generation Jetski RPCs
	if _, err := client.CheckUrlDenylist(ctx, &jetskipb.CheckUrlDenylistRequest{}); err != nil {
		t.Fatalf("CheckUrlDenylist: %v", err)
	}
	if redir, err := client.GetWebSearchRedirect(ctx, &apipb.GetWebSearchRedirectRequest{OriginalUrl: "https://src.example"}); err != nil || redir.RedirectUrl != "https://dest.example" {
		t.Fatalf("GetWebSearchRedirect=%+v err=%v", redir, err)
	}
	if nuxes, err := client.ListCascadeNuxes(ctx, nil); err != nil || len(nuxes.Nuxes) != 1 {
		t.Fatalf("ListCascadeNuxes=%+v err=%v", nuxes, err)
	}
	if plugins, err := client.GetAvailableCascadePlugins(ctx, nil); err != nil || len(plugins.Plugins) != 1 {
		t.Fatalf("GetAvailableCascadePlugins=%+v err=%v", plugins, err)
	}
	if one, err := client.GetCascadePluginById(ctx, &lspb.GetCascadePluginByIdRequest{PluginId: "demo-1"}); err != nil || one.Plugin.GetId() != "demo-1" {
		t.Fatalf("GetCascadePluginById=%+v err=%v", one, err)
	}
	if dir, err := client.ProvisionConversationBundleDir(ctx); err != nil || dir != "/bundles/123" {
		t.Fatalf("ProvisionConversationBundleDir=%q err=%v", dir, err)
	}
	if dir, mint, exp, err := client.GetBundleWriteMint(ctx); err != nil || dir != "/bundles/123" || mint == nil || exp.IsZero() {
		t.Fatalf("GetBundleWriteMint=%q mint=%v exp=%v err=%v", dir, mint, exp, err)
	}
	if err := client.WriteTrajectoryACLs(ctx, "traj-1"); err != nil {
		t.Fatalf("WriteTrajectoryACLs: %v", err)
	}
	if _, err := client.UploadPerformanceProfile(ctx, nil); err != nil {
		t.Fatalf("UploadPerformanceProfile: %v", err)
	}
	if _, err := client.GetWebSearchResults(ctx, nil); err == nil {
		t.Fatalf("expected error on nil web search request")
	}
	if _, err := client.GetImageGeneration(ctx, nil); err == nil {
		t.Fatalf("expected error on nil image generation request")
	}
	if _, err := client.GetVideoSummarization(ctx, &modelapiinterface.VideoSummarizationRequest{}); err == nil {
		t.Fatalf("expected error on empty video bytes")
	}

	// Bundle dir permission denied caching (1h)
	client.recordBundleDirDeniedError(&utils.HTTPError{
		StatusCode: http.StatusForbidden,
		Body:       `{"error":{"status":"PERMISSION_DENIED","details":[{"@type":"type.googleapis.com/google.rpc.ErrorInfo","reason":"BUNDLE_DENIED"}]}}`,
	})
	if err := client.cachedBundleDirDeniedError(); err == nil {
		t.Fatalf("expected cached bundle dir denied error")
	}
	_ = seenPaths
	_ = recordedPolicyEvents
}

func TestM8RemoteAgentPlumbingAndScottyUpload(t *testing.T) {
	var startHeaders, uploadHeaders http.Header
	var uploadedBytes []byte
	var srv *httptest.Server
	srv = httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch {
		case r.URL.Path == "/upload/v1alpha/remote:uploadProjectFile":
			startHeaders = r.Header.Clone()
			w.Header().Set("X-Goog-Upload-URL", srv.URL+"/upload/session/abc")
			w.WriteHeader(http.StatusOK)
		case r.URL.Path == "/upload/session/abc":
			uploadHeaders = r.Header.Clone()
			uploadedBytes, _ = io.ReadAll(r.Body)
			w.Header().Set("Content-Type", "application/json")
			raw, _ := protojson.Marshal(&rapb.UploadProjectFileResponse{
				Resource: &rapb.ProjectResource{},
			})
			_, _ = w.Write(raw)
		case r.URL.Path == "/v1alpha/remote:uploadProjectFile":
			w.Header().Set("Content-Type", "application/json")
			raw, _ := protojson.Marshal(&rapb.UploadProjectFileResponse{
				Resource: &rapb.ProjectResource{},
			})
			_, _ = w.Write(raw)
		case r.URL.Path == "/v1alpha/remote:listAvailableModels":
			w.Header().Set("Content-Type", "application/json")
			raw, _ := protojson.Marshal(&rapb.ListAvailableModelsResponse{
				Models: []*rapb.ModelOption{{Model: commonpb.Model_MODEL_PLACEHOLDER_M18, DisplayName: "Remote M18", IsDefault: true}},
			})
			_, _ = w.Write(raw)
		default:
			http.NotFound(w, r)
		}
	}))
	defer srv.Close()

	t.Setenv("AICODE_ENDPOINT_URL", srv.URL)
	ap := &stubStreamAuthProvider{
		mode:        AuthModePersonalConsumer,
		endpointURL: srv.URL,
		httpClient:  srv.Client(),
	}
	client := NewCodeAssistClient(ap, false)
	ctx := context.Background()

	// URL builders
	if got := getAICodeRemoteURL("ping"); got != srv.URL+"/v1alpha/remote:ping" {
		t.Fatalf("getAICodeRemoteURL=%q", got)
	}
	if got := client.remoteAgentEndpoint("foo", map[string]string{"a": "1"}); !strings.HasSuffix(got, "/v1alpha/remote:foo?a=1") {
		t.Fatalf("remoteAgentEndpoint=%q", got)
	}

	// Scotty two-step upload
	res, err := client.UploadRemoteAgentProjectFileScotty(ctx, &rapb.UploadProjectFileRequest{
		ProjectId: "p1",
		FileName:  "hello.txt",
		MimeType:  "text/plain",
		Source:    &rapb.UploadProjectFileRequest_InlineContent{InlineContent: []byte("hello scotty")},
	})
	if err != nil || res == nil {
		t.Fatalf("UploadRemoteAgentProjectFileScotty: res=%v err=%v", res, err)
	}
	if startHeaders.Get("X-Goog-Upload-Protocol") != "resumable" || startHeaders.Get("X-Goog-Upload-Command") != "start" || startHeaders.Get("X-Goog-Upload-Header-Content-Length") != "12" {
		t.Fatalf("unexpected start headers: %+v", startHeaders)
	}
	if uploadHeaders.Get("X-Goog-Upload-Command") != "upload, finalize" || uploadHeaders.Get("X-Goog-Upload-Offset") != "0" || string(uploadedBytes) != "hello scotty" {
		t.Fatalf("unexpected upload headers/body: %+v %q", uploadHeaders, uploadedBytes)
	}

	// Same-origin validation
	if err := validateSameOriginUploadURL("https://aicode.googleapis.com/upload", "https://evil.example/upload"); err == nil {
		t.Fatalf("expected same-origin rejection")
	}

	// Error status & route unavailable
	nfErr := &utils.HTTPError{StatusCode: http.StatusNotFound, Body: `{"error":{"status":"NOT_FOUND"}}`}
	if st := RemoteAgentErrorStatus(nfErr); st != "NOT_FOUND" {
		t.Fatalf("RemoteAgentErrorStatus=%q", st)
	}
	if !isScottyRouteUnavailable(http.Header{}, nfErr) {
		t.Fatalf("expected isScottyRouteUnavailable=true")
	}
	if isScottyRouteUnavailable(http.Header{"X-Goog-Upload-Status": []string{"active"}}, nfErr) {
		t.Fatalf("expected isScottyRouteUnavailable=false when X-Goog-Upload-Status present")
	}

	// State frame & watch stream decoding
	frame, err := decodeRemoteAgentStateFrame([]byte(`{"resumeToken":"tok-9","pendingAgentMessagesSequenceNumber":"5"}`))
	if err != nil || frame.ResumeToken != "tok-9" || frame.PendingAgentMessagesSequenceNumber != 5 {
		t.Fatalf("decodeRemoteAgentStateFrame: %+v err=%v", frame, err)
	}
	scanner := bufio.NewScanner(strings.NewReader("data: {}\n\n"))
	var frames int
	if err := readWatchTopicsStream(scanner, http.Header{}, "watchTopics", func(m *rapb.WatchTopicsResponse) bool {
		frames++
		return true
	}); err != nil || frames != 1 {
		t.Fatalf("readWatchTopicsStream frames=%d err=%v", frames, err)
	}

	// ListRemoteAgentModels cache
	opts, err := client.ListRemoteAgentModels(ctx)
	if err != nil || len(opts) != 1 || !opts[0].IsDefault {
		t.Fatalf("ListRemoteAgentModels: %+v err=%v", opts, err)
	}

	// Inline upload
	res2, err := client.UploadRemoteAgentProjectFile(ctx, &rapb.UploadProjectFileRequest{FileName: "a.txt"})
	if err != nil || res2 == nil {
		t.Fatalf("UploadRemoteAgentProjectFile: %v %v", res2, err)
	}

	// scottyStartError unwrap
	inner := errors.New("boom")
	se := &scottyStartError{err: inner}
	if se.Error() != "boom" || !errors.Is(se, inner) {
		t.Fatalf("scottyStartError failed")
	}
	_ = json.Marshal
}

func TestLoadCodeAssistAntigravityMetadataAndListExperimentsProject(t *testing.T) {
	var loadBodies []string
	var listExpBody string
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		raw, _ := io.ReadAll(r.Body)
		w.Header().Set("Content-Type", "application/json")
		switch {
		case strings.HasSuffix(r.URL.Path, ":loadCodeAssist"):
			loadBodies = append(loadBodies, string(raw))
			if len(loadBodies) == 1 {
				_, _ = w.Write([]byte(`{"cloudaicompanionProject":"proj-resolved","currentTier":{"id":"free-tier","name":"Free"}}`))
			} else {
				_, _ = w.Write([]byte(`{"cloudaicompanionProject":"proj-resolved","currentTier":{"id":"free-tier","name":"Free"},"paidTier":{"id":"standard-tier","name":"Pro"}}`))
			}
		case strings.HasSuffix(r.URL.Path, ":listExperiments"):
			listExpBody = string(raw)
			_, _ = w.Write([]byte(`{"experimentIds":[42]}`))
		default:
			_, _ = w.Write([]byte(`{}`))
		}
	}))
	defer srv.Close()

	ap := &stubStreamAuthProvider{
		mode:        AuthModePersonalConsumer,
		endpointURL: srv.URL,
		httpClient:  srv.Client(),
	}
	client := NewCodeAssistClient(ap, false)
	SetUseAICodeMendel(false)

	ctx := context.Background()
	resp, err := client.FetchLoadCodeAssistResponse(ctx)
	if err != nil {
		t.Fatalf("FetchLoadCodeAssistResponse: %v", err)
	}
	if len(loadBodies) != 2 {
		t.Fatalf("expected 2 loadCodeAssist calls (initial + project follow-up), got %d: %v", len(loadBodies), loadBodies)
	}
	if !strings.Contains(loadBodies[0], `"ideType":"ANTIGRAVITY"`) && !strings.Contains(loadBodies[0], `"ideType": "ANTIGRAVITY"`) {
		t.Fatalf("loadCodeAssist[0] missing ANTIGRAVITY ideType: %s", loadBodies[0])
	}
	if strings.Contains(loadBodies[0], `"GEMINI"`) {
		t.Fatalf("loadCodeAssist[0] should not send GEMINI pluginType: %s", loadBodies[0])
	}
	if !strings.Contains(loadBodies[1], `"proj-resolved"`) {
		t.Fatalf("loadCodeAssist[1] missing follow-up cloudaicompanionProject: %s", loadBodies[1])
	}
	if resp.GetPaidTier().GetId() != "standard-tier" {
		t.Fatalf("expected follow-up PaidTier=standard-tier, got %+v", resp.GetPaidTier())
	}

	exps, err := client.ListExperiments(ctx, &v1internalpb.ListExperimentsRequest{
		Metadata: &v1internalpb.ClientMetadata{UpdateChannel: "stable"},
	})
	if err != nil || len(exps.ExperimentIds) != 1 || exps.ExperimentIds[0] != 42 {
		t.Fatalf("ListExperiments: resp=%+v err=%v", exps, err)
	}
	if !strings.Contains(listExpBody, `"proj-resolved"`) {
		t.Fatalf("ListExperiments request missing resolved project: %s", listExpBody)
	}
}

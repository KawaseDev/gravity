package platform

import (
	"context"
	"errors"
	"strings"
	"testing"

	"google.golang.org/protobuf/proto"

	baicmgmtpb "lsrestored/gen/google/cloud/businessaicode/v1beta_management_service_go_proto"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_go_proto"
	jetskipb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_jetski_service_go_proto"
	v1internalpredpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	apiserverpb "lsrestored/gen/third_party/jetski/api_server_pb/api_server_go_proto"
	cascadepluginspb "lsrestored/gen/third_party/jetski/cascade_plugins_pb/cascade_plugins_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	seatpb "lsrestored/gen/third_party/jetski/seat_management_pb/seat_management_go_proto"
	"lsrestored/language_server/platform/platforminterface"
	"lsrestored/modelapiinterface"
	defaultmodels "lsrestored/models/defaults"
	"lsrestored/models/geminimodels"
)

// --- Fakes ---

type fakeModelClient struct {
	userStatusResp *lspb.GetUserStatusResponse
	userStatusErr  error
	modelsResp     *v1internalpredpb.FetchAvailableModelsResponse
	modelsErr      error
	lastForce      bool
}

func (f *fakeModelClient) GetUserStatus(_ context.Context, forceRefresh bool) (*lspb.GetUserStatusResponse, error) {
	f.lastForce = forceRefresh
	return f.userStatusResp, f.userStatusErr
}

func (f *fakeModelClient) GetFetchAvailableModelsResponse(_ context.Context, forceRefresh bool) (*v1internalpredpb.FetchAvailableModelsResponse, error) {
	f.lastForce = forceRefresh
	return f.modelsResp, f.modelsErr
}

type fakeModelProvider struct {
	userStatusResp *seatpb.GetUserStatusResponse
	userStatusErr  error
	modelsResp     *v1internalpredpb.FetchAvailableModelsResponse
	modelsErr      error
	calledStatus   int
	calledModels   int
}

func (f *fakeModelProvider) GetUserStatus(_ context.Context, _ bool) (*seatpb.GetUserStatusResponse, error) {
	f.calledStatus++
	return f.userStatusResp, f.userStatusErr
}

func (f *fakeModelProvider) FetchAvailableModels(_ context.Context, _ bool) (*v1internalpredpb.FetchAvailableModelsResponse, error) {
	f.calledModels++
	return f.modelsResp, f.modelsErr
}

type fakeClosableProvider struct {
	fakeModelProvider
	closeErr error
	closed   int
}

func (f *fakeClosableProvider) Close() error {
	f.closed++
	return f.closeErr
}

type fakeCodeAssistBackend struct {
	listNuxesReq  *apiserverpb.GetCascadeNuxesRequest
	listNuxesResp *apiserverpb.GetCascadeNuxesResponse
	listNuxesErr  error

	regInteractionReq  *jetskipb.RegisterInteractionRequest
	regInteractionResp *jetskipb.RegisterInteractionResponse
	regInteractionErr  error

	regGdmResp *lspb.RegisterGdmUserResponse
	regGdmErr  error

	profileResp *lspb.GetProfileDataResponse
	profileErr  error

	webSearchReq  *modelapiinterface.WebSearchRequest
	webSearchResp *modelapiinterface.WebSearchResponse
	webSearchErr  error

	availPluginsReq  *lspb.GetAvailableCascadePluginsRequest
	availPluginsResp *lspb.GetAvailableCascadePluginsResponse
	availPluginsErr  error

	pluginByIDReq  *lspb.GetCascadePluginByIdRequest
	pluginByIDResp *lspb.GetCascadePluginByIdResponse
	pluginByIDErr  error

	denylistReq  *jetskipb.CheckUrlDenylistRequest
	denylistResp *jetskipb.CheckUrlDenylistResponse
	denylistErr  error

	antivirusReq  *jetskipb.CheckUrlAntivirusRequest
	antivirusResp *jetskipb.CheckUrlAntivirusResponse
	antivirusErr  error

	trawlerReq  *jetskipb.FetchFromTrawlerCacheRequest
	trawlerResp *jetskipb.FetchFromTrawlerCacheResponse
	trawlerErr  error

	setUserSettingsArg *commonpb.UserAccountSettings
	setUserSettingsErr error

	fetchUserInfoResp *jetskipb.UserSettings
	fetchUserInfoErr  error

	setUserInfoArg  *jetskipb.UserSettings
	setUserInfoResp *jetskipb.UserSettings
	setUserInfoErr  error

	adminControlsResp *v1internalpb.FetchAdminControlsResponse
	adminControlsErr  error

	baicAdminControlsResp *baicmgmtpb.AdminControls
	baicAdminControlsErr  error

	loadCodeAssistForce bool
	loadCodeAssistResp  *v1internalpb.LoadCodeAssistResponse
	loadCodeAssistErr   error

	bwgPluginsReq  *lspb.GetBuildWithGooglePluginsRequest
	bwgPluginsResp *lspb.GetBuildWithGooglePluginsResponse
	bwgPluginsErr  error

	redirectReq  *apiserverpb.GetWebSearchRedirectRequest
	redirectResp *apiserverpb.GetWebSearchRedirectResponse
	redirectErr  error

	quotaSummaryForce bool
	quotaSummaryResp  *v1internalpredpb.RetrieveUserQuotaSummaryResponse
	quotaSummaryErr   error

	claimResetID   string
	claimRequestID string
	claimResp      *v1internalpredpb.ClaimBankedQuotaResetResponse
	claimErr       error
}

func (f *fakeCodeAssistBackend) ListCascadeNuxes(_ context.Context, req *apiserverpb.GetCascadeNuxesRequest) (*apiserverpb.GetCascadeNuxesResponse, error) {
	f.listNuxesReq = req
	return f.listNuxesResp, f.listNuxesErr
}
func (f *fakeCodeAssistBackend) RegisterInteraction(_ context.Context, req *jetskipb.RegisterInteractionRequest) (*jetskipb.RegisterInteractionResponse, error) {
	f.regInteractionReq = req
	return f.regInteractionResp, f.regInteractionErr
}
func (f *fakeCodeAssistBackend) RegisterGdmUser(_ context.Context) (*lspb.RegisterGdmUserResponse, error) {
	return f.regGdmResp, f.regGdmErr
}
func (f *fakeCodeAssistBackend) GetProfileData(_ context.Context) (*lspb.GetProfileDataResponse, error) {
	return f.profileResp, f.profileErr
}
func (f *fakeCodeAssistBackend) GetWebSearchResults(_ context.Context, req *modelapiinterface.WebSearchRequest) (*modelapiinterface.WebSearchResponse, error) {
	f.webSearchReq = req
	return f.webSearchResp, f.webSearchErr
}
func (f *fakeCodeAssistBackend) GetAvailableCascadePlugins(_ context.Context, req *lspb.GetAvailableCascadePluginsRequest) (*lspb.GetAvailableCascadePluginsResponse, error) {
	f.availPluginsReq = req
	return f.availPluginsResp, f.availPluginsErr
}
func (f *fakeCodeAssistBackend) GetCascadePluginById(_ context.Context, req *lspb.GetCascadePluginByIdRequest) (*lspb.GetCascadePluginByIdResponse, error) {
	f.pluginByIDReq = req
	return f.pluginByIDResp, f.pluginByIDErr
}
func (f *fakeCodeAssistBackend) CheckUrlDenylist(_ context.Context, req *jetskipb.CheckUrlDenylistRequest) (*jetskipb.CheckUrlDenylistResponse, error) {
	f.denylistReq = req
	return f.denylistResp, f.denylistErr
}
func (f *fakeCodeAssistBackend) CheckUrlAntivirus(_ context.Context, req *jetskipb.CheckUrlAntivirusRequest) (*jetskipb.CheckUrlAntivirusResponse, error) {
	f.antivirusReq = req
	return f.antivirusResp, f.antivirusErr
}
func (f *fakeCodeAssistBackend) FetchFromTrawlerCache(_ context.Context, req *jetskipb.FetchFromTrawlerCacheRequest) (*jetskipb.FetchFromTrawlerCacheResponse, error) {
	f.trawlerReq = req
	return f.trawlerResp, f.trawlerErr
}
func (f *fakeCodeAssistBackend) SetUserSettings(_ context.Context, settings *commonpb.UserAccountSettings) error {
	f.setUserSettingsArg = settings
	return f.setUserSettingsErr
}
func (f *fakeCodeAssistBackend) FetchUserInfo(_ context.Context) (*jetskipb.UserSettings, error) {
	return f.fetchUserInfoResp, f.fetchUserInfoErr
}
func (f *fakeCodeAssistBackend) SetUserInfo(_ context.Context, settings *jetskipb.UserSettings) (*jetskipb.UserSettings, error) {
	f.setUserInfoArg = settings
	return f.setUserInfoResp, f.setUserInfoErr
}
func (f *fakeCodeAssistBackend) FetchAdminControls(_ context.Context) (*v1internalpb.FetchAdminControlsResponse, error) {
	return f.adminControlsResp, f.adminControlsErr
}
func (f *fakeCodeAssistBackend) FetchBAICAdminControls(_ context.Context) (*baicmgmtpb.AdminControls, error) {
	return f.baicAdminControlsResp, f.baicAdminControlsErr
}
func (f *fakeCodeAssistBackend) GetLoadCodeAssistResponse(_ context.Context, forceRefresh bool) (*v1internalpb.LoadCodeAssistResponse, error) {
	f.loadCodeAssistForce = forceRefresh
	return f.loadCodeAssistResp, f.loadCodeAssistErr
}
func (f *fakeCodeAssistBackend) GetBuildWithGooglePlugins(_ context.Context, req *lspb.GetBuildWithGooglePluginsRequest) (*lspb.GetBuildWithGooglePluginsResponse, error) {
	f.bwgPluginsReq = req
	return f.bwgPluginsResp, f.bwgPluginsErr
}
func (f *fakeCodeAssistBackend) GetWebSearchRedirect(_ context.Context, req *apiserverpb.GetWebSearchRedirectRequest) (*apiserverpb.GetWebSearchRedirectResponse, error) {
	f.redirectReq = req
	return f.redirectResp, f.redirectErr
}
func (f *fakeCodeAssistBackend) RetrieveUserQuotaSummary(_ context.Context, forceRefresh bool) (*v1internalpredpb.RetrieveUserQuotaSummaryResponse, error) {
	f.quotaSummaryForce = forceRefresh
	return f.quotaSummaryResp, f.quotaSummaryErr
}
func (f *fakeCodeAssistBackend) ClaimBankedQuotaReset(_ context.Context, resetID string, requestID string) (*v1internalpredpb.ClaimBankedQuotaResetResponse, error) {
	f.claimResetID = resetID
	f.claimRequestID = requestID
	return f.claimResp, f.claimErr
}

// --- Tests ---

func TestExtractErrorMessage(t *testing.T) {
	cases := []struct {
		name string
		err  error
		want string
	}{
		{name: "nil", err: nil, want: ""},
		{name: "plain", err: errors.New("connection refused"), want: "connection refused"},
		{
			name: "googleapi_json",
			err:  errors.New(`HTTP 403: {"error":{"code":403,"message":"Permission denied for project"}}`),
			want: "Permission denied for project",
		},
		{
			name: "invalid_json_after_brace",
			err:  errors.New(`failed: {not valid json`),
			want: `failed: {not valid json`,
		},
		{
			name: "empty_json_message",
			err:  errors.New(`HTTP 500: {"error":{"message":""}}`),
			want: `HTTP 500: {"error":{"message":""}}`,
		},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			if got := extractErrorMessage(tc.err); got != tc.want {
				t.Fatalf("extractErrorMessage(%v) = %q, want %q", tc.err, got, tc.want)
			}
		})
	}
}

func TestCCPAAndGatewayModelProviders(t *testing.T) {
	ctx := context.Background()
	us := &commonpb.UserStatus{Email: "alice@example.com"}
	avail := &v1internalpredpb.FetchAvailableModelsResponse{DefaultAgentModelId: "gemini-3-pro"}

	for _, tc := range []struct {
		name string
		make func(ModelClient) ModelConfigProvider
	}{
		{"CCPA", func(c ModelClient) ModelConfigProvider { return NewCCPAModelProvider(c) }},
		{"Gateway", func(c ModelClient) ModelConfigProvider { return NewGatewayModelProvider(c) }},
	} {
		t.Run(tc.name, func(t *testing.T) {
			fc := &fakeModelClient{
				userStatusResp: &lspb.GetUserStatusResponse{
					UserStatus: us,
					PlanInfo:   &commonpb.PlanInfo{},
				},
				modelsResp: avail,
			}
			p := tc.make(fc)

			gotStatus, err := p.GetUserStatus(ctx, true)
			if err != nil {
				t.Fatalf("GetUserStatus unexpected error: %v", err)
			}
			if !fc.lastForce {
				t.Fatalf("expected forceRefresh=true")
			}
			if gotStatus.UserStatus != us {
				t.Fatalf("UserStatus mismatch: got %v, want %v", gotStatus.UserStatus, us)
			}
			if gotStatus.PlanInfo != nil {
				t.Fatalf("expected PlanInfo to remain nil, got %v", gotStatus.PlanInfo)
			}

			gotModels, err := p.FetchAvailableModels(ctx, false)
			if err != nil {
				t.Fatalf("FetchAvailableModels unexpected error: %v", err)
			}
			if fc.lastForce {
				t.Fatalf("expected forceRefresh=false")
			}
			if gotModels != avail {
				t.Fatalf("FetchAvailableModels pointer mismatch")
			}

			wantErr := errors.New("backend failure")
			fc.userStatusErr = wantErr
			fc.modelsErr = wantErr
			if _, err := p.GetUserStatus(ctx, false); !errors.Is(err, wantErr) {
				t.Fatalf("GetUserStatus err = %v, want %v", err, wantErr)
			}
			if _, err := p.FetchAvailableModels(ctx, false); !errors.Is(err, wantErr) {
				t.Fatalf("FetchAvailableModels err = %v, want %v", err, wantErr)
			}
		})
	}
}

func TestStaticModelProvider(t *testing.T) {
	ctx := context.Background()

	t.Run("gemini_api_prefix", func(t *testing.T) {
		override := "gemini-api://models/custom-exp"
		p := NewStaticModelProvider(override)

		st, err := p.GetUserStatus(ctx, false)
		if err != nil {
			t.Fatalf("GetUserStatus err: %v", err)
		}
		cfg := st.GetUserStatus().GetCascadeModelConfigData()
		if cfg == nil || len(cfg.ClientModelConfigs) != 1 {
			t.Fatalf("expected 1 client model config, got %v", cfg)
		}
		if got, want := cfg.ClientModelConfigs[0].Label, "Custom Model: models/custom-exp"; got != want {
			t.Fatalf("Label = %q, want %q", got, want)
		}
		if got := cfg.ClientModelConfigs[0].ModelOrAlias.GetModel(); got != commonpb.Model_MODEL_GOOGLE_GEMINI_INTERNAL_BYOM {
			t.Fatalf("Model = %v, want MODEL_GOOGLE_GEMINI_INTERNAL_BYOM", got)
		}
		if got := cfg.DefaultOverrideModelConfig.ModelOrAlias.GetModel(); got != commonpb.Model_MODEL_GOOGLE_GEMINI_INTERNAL_BYOM {
			t.Fatalf("DefaultOverrideModel = %v, want MODEL_GOOGLE_GEMINI_INTERNAL_BYOM", got)
		}

		avail, err := p.FetchAvailableModels(ctx, false)
		if err != nil {
			t.Fatalf("FetchAvailableModels err: %v", err)
		}
		if avail.DefaultAgentModelId != override {
			t.Fatalf("DefaultAgentModelId = %q, want %q", avail.DefaultAgentModelId, override)
		}
		det := avail.Models[override]
		if det == nil {
			t.Fatalf("missing model entry for %q", override)
		}
		if det.Model != commonpb.Model_MODEL_GOOGLE_GEMINI_INTERNAL_BYOM {
			t.Fatalf("ModelDetails.Model = %v, want MODEL_GOOGLE_GEMINI_INTERNAL_BYOM", det.Model)
		}
		if det.DisplayName != "Custom Model: models/custom-exp" {
			t.Fatalf("DisplayName = %q", det.DisplayName)
		}
		if len(avail.TieredModelIds.FlashLite) != 1 || avail.TieredModelIds.FlashLite[0] != override ||
			len(avail.TieredModelIds.Flash) != 1 || avail.TieredModelIds.Flash[0] != override ||
			len(avail.TieredModelIds.Pro) != 1 || avail.TieredModelIds.Pro[0] != override {
			t.Fatalf("unexpected TieredModelIds: %+v", avail.TieredModelIds)
		}
		if len(avail.AgentModelSorts) != 1 || avail.AgentModelSorts[0].DisplayName != "Default" ||
			len(avail.AgentModelSorts[0].Groups) != 1 || avail.AgentModelSorts[0].Groups[0].DisplayName != "Default" ||
			len(avail.AgentModelSorts[0].Groups[0].ModelIds) != 1 || avail.AgentModelSorts[0].Groups[0].ModelIds[0] != override {
			t.Fatalf("unexpected AgentModelSorts: %+v", avail.AgentModelSorts)
		}
	})

	t.Run("custom_override_via_defaults", func(t *testing.T) {
		override := "my-custom-byom-model"
		p := NewStaticModelProvider(override)

		avail, err := p.FetchAvailableModels(ctx, false)
		if err != nil {
			t.Fatalf("FetchAvailableModels err: %v", err)
		}
		det := avail.Models[override]
		if det == nil {
			t.Fatalf("expected entry for %q", override)
		}
		if det.Model != commonpb.Model_MODEL_GOOGLE_GEMINI_INTERNAL_BYOM {
			t.Fatalf("Model = %v, want MODEL_GOOGLE_GEMINI_INTERNAL_BYOM", det.Model)
		}
		if det.MaxTokens != 1000000 || det.MaxOutputTokens != 65536 {
			t.Fatalf("limits = (%d, %d), want (1000000, 65536)", det.MaxTokens, det.MaxOutputTokens)
		}
		if det.DisplayName != "Custom Model: my-custom-byom-model" {
			t.Fatalf("DisplayName = %q", det.DisplayName)
		}
	})

	t.Run("known_default_model", func(t *testing.T) {
		p := NewStaticModelProvider("gemini-2.5-flash")
		avail, err := p.FetchAvailableModels(ctx, false)
		if err != nil {
			t.Fatalf("FetchAvailableModels err: %v", err)
		}
		det := avail.Models["gemini-2.5-flash"]
		if det == nil || det.Model != commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH {
			t.Fatalf("unexpected default model details: %+v", det)
		}
	})

	t.Run("empty_override_matches_default_byom", func(t *testing.T) {
		p := NewStaticModelProvider("")
		st, err := p.GetUserStatus(ctx, false)
		if err != nil {
			t.Fatalf("GetUserStatus err: %v", err)
		}
		if got := st.GetUserStatus().GetCascadeModelConfigData().GetDefaultOverrideModelConfig().GetModelOrAlias().GetModel(); got != commonpb.Model_MODEL_GOOGLE_GEMINI_INTERNAL_BYOM {
			t.Fatalf("empty override matched model %v, want MODEL_GOOGLE_GEMINI_INTERNAL_BYOM", got)
		}
	})

	t.Run("not_found_error_path", func(t *testing.T) {
		orig := defaultmodels.ModelInfos
		defaultmodels.ModelInfos = nil
		defer func() { defaultmodels.ModelInfos = orig }()

		p := NewStaticModelProvider("")
		if _, err := p.GetUserStatus(ctx, false); err == nil || !strings.Contains(err.Error(), `model override "" not found in defaults`) {
			t.Fatalf("expected not-found error for empty override, got %v", err)
		}
		if _, err := p.FetchAvailableModels(ctx, false); err == nil || !strings.Contains(err.Error(), `model override "" not found in defaults`) {
			t.Fatalf("expected not-found error for empty override, got %v", err)
		}
	})
}

func TestGeminiAndBeyondModelProviders(t *testing.T) {
	ctx := context.Background()

	gp := NewGeminiModelProvider()
	gst, err := gp.GetUserStatus(ctx, false)
	if err != nil || gst == nil || gst.UserStatus != nil {
		t.Fatalf("GeminiModelProvider.GetUserStatus = (%v, %v), want empty resp with nil UserStatus", gst, err)
	}
	gcat, err := gp.FetchAvailableModels(ctx, false)
	if err != nil || !proto.Equal(gcat, geminimodels.Catalog()) {
		t.Fatalf("GeminiModelProvider.FetchAvailableModels did not match geminimodels.Catalog()")
	}

	bp := NewBeyondModelProvider()
	bst, err := bp.GetUserStatus(ctx, false)
	if err != nil || bst == nil || bst.UserStatus == nil {
		t.Fatalf("BeyondModelProvider.GetUserStatus = (%v, %v), want non-nil empty UserStatus", bst, err)
	}
	bm, err := bp.FetchAvailableModels(ctx, false)
	if err != nil || bm == nil || len(bm.Models) != 0 {
		t.Fatalf("BeyondModelProvider.FetchAvailableModels = (%v, %v), want empty response", bm, err)
	}
	if err := bp.Close(); err != nil {
		t.Fatalf("BeyondModelProvider.Close() = %v, want nil", err)
	}
}

func TestMergedModelProvider(t *testing.T) {
	ctx := context.Background()

	t.Run("merge_configs_override_and_clone_isolation", func(t *testing.T) {
		origDefault := &commonpb.DefaultOverrideModelConfig{
			ModelOrAlias: &commonpb.ModelOrAlias{
				Choice: &commonpb.ModelOrAlias_Model{Model: commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO},
			},
		}
		p1 := &fakeModelProvider{
			userStatusResp: &seatpb.GetUserStatusResponse{
				UserStatus: &commonpb.UserStatus{
					Email: "user@example.com",
					CascadeModelConfigData: &commonpb.CascadeModelConfigData{
						ClientModelConfigs: []*commonpb.ClientModelConfig{{Label: "Model A"}},
					},
				},
			},
			modelsResp: &v1internalpredpb.FetchAvailableModelsResponse{
				Models: map[string]*v1internalpredpb.ModelDetails{
					"model-a": {DisplayName: "Model A"},
				},
				DefaultAgentModelId: "model-a",
			},
		}
		p2 := &fakeModelProvider{
			userStatusResp: &seatpb.GetUserStatusResponse{
				UserStatus: &commonpb.UserStatus{
					CascadeModelConfigData: &commonpb.CascadeModelConfigData{
						ClientModelConfigs:         []*commonpb.ClientModelConfig{{Label: "Model B"}},
						DefaultOverrideModelConfig: origDefault,
						ErrorMessage:               proto.String("provider2 warning"),
					},
				},
			},
			modelsResp: &v1internalpredpb.FetchAvailableModelsResponse{
				Models: map[string]*v1internalpredpb.ModelDetails{
					"model-b": {DisplayName: "Model B"},
				},
				DefaultAgentModelId: "model-b",
			},
		}

		merged := NewMergedModelProvider(p1, p2)
		st, err := merged.GetUserStatus(ctx, false)
		if err != nil {
			t.Fatalf("GetUserStatus err: %v", err)
		}
		if st.UserStatus.Email != "user@example.com" {
			t.Fatalf("Email = %q, want user@example.com", st.UserStatus.Email)
		}
		// Ensure cloning did not mutate p1's UserStatus.
		if len(p1.userStatusResp.UserStatus.CascadeModelConfigData.ClientModelConfigs) != 1 {
			t.Fatalf("p1 UserStatus was mutated by merge")
		}
		cfgs := st.UserStatus.CascadeModelConfigData.ClientModelConfigs
		if len(cfgs) != 2 || cfgs[0].Label != "Model A" || cfgs[1].Label != "Model B" {
			t.Fatalf("unexpected merged ClientModelConfigs: %+v", cfgs)
		}
		if st.UserStatus.CascadeModelConfigData.DefaultOverrideModelConfig == origDefault {
			t.Fatalf("expected DefaultOverrideModelConfig to be cloned, not aliased")
		}
		if st.UserStatus.CascadeModelConfigData.DefaultOverrideModelConfig.GetModelOrAlias().GetModel() != commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO {
			t.Fatalf("unexpected DefaultOverrideModelConfig: %+v", st.UserStatus.CascadeModelConfigData.DefaultOverrideModelConfig)
		}
		if got := st.UserStatus.CascadeModelConfigData.GetErrorMessage(); got != "provider2 warning" {
			t.Fatalf("ErrorMessage = %q, want provider2 warning", got)
		}

		avail, err := merged.FetchAvailableModels(ctx, false)
		if err != nil {
			t.Fatalf("FetchAvailableModels err: %v", err)
		}
		if len(avail.Models) != 2 || avail.Models["model-a"] == nil || avail.Models["model-b"] == nil {
			t.Fatalf("expected both models merged, got %+v", avail.Models)
		}
		if avail.DefaultAgentModelId != "model-b" {
			t.Fatalf("DefaultAgentModelId = %q, want model-b", avail.DefaultAgentModelId)
		}
	})

	t.Run("first_has_nil_cascade_second_clones_it", func(t *testing.T) {
		p1 := &fakeModelProvider{
			userStatusResp: &seatpb.GetUserStatusResponse{
				UserStatus: &commonpb.UserStatus{Email: "first@example.com"},
			},
		}
		p2Cascade := &commonpb.CascadeModelConfigData{
			ClientModelConfigs: []*commonpb.ClientModelConfig{{Label: "From Second"}},
		}
		p2 := &fakeModelProvider{
			userStatusResp: &seatpb.GetUserStatusResponse{
				UserStatus: &commonpb.UserStatus{CascadeModelConfigData: p2Cascade},
			},
		}
		st, err := NewMergedModelProvider(p1, p2).GetUserStatus(ctx, false)
		if err != nil {
			t.Fatalf("unexpected err: %v", err)
		}
		if st.UserStatus.CascadeModelConfigData == p2Cascade {
			t.Fatalf("expected CascadeModelConfigData to be cloned")
		}
		if len(st.UserStatus.CascadeModelConfigData.ClientModelConfigs) != 1 ||
			st.UserStatus.CascadeModelConfigData.ClientModelConfigs[0].Label != "From Second" {
			t.Fatalf("unexpected cascade data: %+v", st.UserStatus.CascadeModelConfigData)
		}
	})

	t.Run("error_capture_and_nil_responses", func(t *testing.T) {
		pErr1 := &fakeModelProvider{
			userStatusErr: errors.New(`rpc failed: {"error":{"message":"quota exceeded"}}`),
			modelsErr:     errors.New("models failed"),
		}
		pErr2 := &fakeModelProvider{
			userStatusErr: errors.New("second error ignored"),
		}
		pNil := &fakeModelProvider{
			userStatusResp: nil,
			modelsResp:     nil,
		}
		merged := NewMergedModelProvider(pErr1, pErr2, pNil)
		st, err := merged.GetUserStatus(ctx, false)
		if err != nil {
			t.Fatalf("MergedModelProvider.GetUserStatus should never return Go error, got %v", err)
		}
		if got := st.GetUserStatus().GetCascadeModelConfigData().GetErrorMessage(); got != "quota exceeded" {
			t.Fatalf("ErrorMessage = %q, want %q", got, "quota exceeded")
		}
		avail, err := merged.FetchAvailableModels(ctx, false)
		if err != nil || avail == nil || len(avail.Models) != 0 {
			t.Fatalf("FetchAvailableModels = (%v, %v), want empty non-nil response", avail, err)
		}
	})

	t.Run("existing_error_message_not_overwritten_by_firstErrMsg", func(t *testing.T) {
		pErr := &fakeModelProvider{userStatusErr: errors.New("first error")}
		pOK := &fakeModelProvider{
			userStatusResp: &seatpb.GetUserStatusResponse{
				UserStatus: &commonpb.UserStatus{
					CascadeModelConfigData: &commonpb.CascadeModelConfigData{
						ErrorMessage: proto.String("server message"),
					},
				},
			},
		}
		st, err := NewMergedModelProvider(pErr, pOK).GetUserStatus(ctx, false)
		if err != nil {
			t.Fatalf("unexpected err: %v", err)
		}
		if got := st.GetUserStatus().GetCascadeModelConfigData().GetErrorMessage(); got != "server message" {
			t.Fatalf("ErrorMessage = %q, want server message", got)
		}
	})

	t.Run("close", func(t *testing.T) {
		var nilMerged *MergedModelProvider
		if err := nilMerged.Close(); err != nil {
			t.Fatalf("nil Close() = %v, want nil", err)
		}

		nonCloser := &fakeModelProvider{}
		c1 := &fakeClosableProvider{closeErr: errors.New("close 1")}
		c2 := &fakeClosableProvider{closeErr: nil}
		c3 := &fakeClosableProvider{closeErr: errors.New("close 3")}

		err := NewMergedModelProvider(nonCloser, c1, c2, c3).Close()
		if err == nil {
			t.Fatalf("expected joined error")
		}
		if !errors.Is(err, c1.closeErr) || !errors.Is(err, c3.closeErr) {
			t.Fatalf("joined error %v missing expected component errors", err)
		}
		if c1.closed != 1 || c2.closed != 1 || c3.closed != 1 {
			t.Fatalf("expected every closer called once, got (%d, %d, %d)", c1.closed, c2.closed, c3.closed)
		}

		if err := NewMergedModelProvider(nonCloser, &fakeClosableProvider{}).Close(); err != nil {
			t.Fatalf("expected nil Close error, got %v", err)
		}
	})
}

func TestPlatformClientAllMethods(t *testing.T) {
	ctx := context.Background()
	backend := &fakeCodeAssistBackend{}
	mp := &fakeClosableProvider{}
	client := NewPlatformClient(backend, mp)

	// Interface assertions at runtime as well as compile time.
	var _ platforminterface.Client = client
	var _ platforminterface.URLRewriter = client

	// 1. GetCascadeNuxes
	nux := &commonpb.CascadeNUXConfig{}
	backend.listNuxesResp = &apiserverpb.GetCascadeNuxesResponse{Nuxes: []*commonpb.CascadeNUXConfig{nux}}
	nuxResp, err := client.GetCascadeNuxes(ctx)
	if err != nil || len(nuxResp.Nuxes) != 1 || nuxResp.Nuxes[0] != nux || backend.listNuxesReq == nil {
		t.Fatalf("GetCascadeNuxes failed: resp=%v err=%v req=%v", nuxResp, err, backend.listNuxesReq)
	}
	backend.listNuxesErr = errors.New("nux err")
	if _, err := client.GetCascadeNuxes(ctx); !errors.Is(err, backend.listNuxesErr) {
		t.Fatalf("GetCascadeNuxes err = %v", err)
	}

	// 2. RegisterInteraction (including nil req and nil resp safety)
	inter := &jetskipb.Interaction{}
	backend.regInteractionResp = &jetskipb.RegisterInteractionResponse{Message: "ok"}
	riResp, err := client.RegisterInteraction(ctx, &lspb.RegisterInteractionRequest{Interaction: inter})
	if err != nil || riResp.Message != "ok" || backend.regInteractionReq.Interaction != inter {
		t.Fatalf("RegisterInteraction failed: resp=%v err=%v", riResp, err)
	}
	backend.regInteractionResp = nil
	riResp, err = client.RegisterInteraction(ctx, nil)
	if err != nil || riResp.Message != "" || backend.regInteractionReq.Interaction != nil {
		t.Fatalf("RegisterInteraction nil safety failed: resp=%v err=%v", riResp, err)
	}
	backend.regInteractionErr = errors.New("ri err")
	if _, err := client.RegisterInteraction(ctx, nil); !errors.Is(err, backend.regInteractionErr) {
		t.Fatalf("RegisterInteraction err = %v", err)
	}

	// 3. RegisterGdmUser
	backend.regGdmResp = &lspb.RegisterGdmUserResponse{Created: true, Email: "a@b.com"}
	gdmResp, err := client.RegisterGdmUser(ctx, &lspb.RegisterGdmUserRequest{})
	if err != nil || gdmResp != backend.regGdmResp {
		t.Fatalf("RegisterGdmUser failed: %v, %v", gdmResp, err)
	}

	// 4. GetUserStatus (delegates to modelProvider)
	mp.userStatusResp = &seatpb.GetUserStatusResponse{UserStatus: &commonpb.UserStatus{Name: "Alice"}}
	usResp, err := client.GetUserStatus(ctx, true)
	if err != nil || usResp != mp.userStatusResp || mp.calledStatus != 1 {
		t.Fatalf("GetUserStatus failed: %v, %v", usResp, err)
	}

	// 5. GetProfileData
	backend.profileResp = &lspb.GetProfileDataResponse{ProfilePictureUrl: "https://example.com/pic.png"}
	profResp, err := client.GetProfileData(ctx, &lspb.GetProfileDataRequest{ApiKey: "ignored"})
	if err != nil || profResp != backend.profileResp {
		t.Fatalf("GetProfileData failed: %v, %v", profResp, err)
	}

	// 6. GetWebSearchResults
	wsReq := &modelapiinterface.WebSearchRequest{Query: "golang"}
	backend.webSearchResp = &modelapiinterface.WebSearchResponse{Summary: "Go"}
	wsResp, err := client.GetWebSearchResults(ctx, wsReq)
	if err != nil || wsResp != backend.webSearchResp || backend.webSearchReq != wsReq {
		t.Fatalf("GetWebSearchResults failed: %v, %v", wsResp, err)
	}

	// 7. GetAvailableCascadePlugins (only SearchQuery forwarded)
	sq := "lint"
	plg := &cascadepluginspb.CascadePluginTemplate{}
	backend.availPluginsResp = &lspb.GetAvailableCascadePluginsResponse{Plugins: []*cascadepluginspb.CascadePluginTemplate{plg}}
	apResp, err := client.GetAvailableCascadePlugins(ctx, &cascadepluginspb.GetAvailableCascadePluginsRequest{
		Os:          "windows",
		SearchQuery: &sq,
	})
	if err != nil || len(apResp.Plugins) != 1 || apResp.Plugins[0] != plg || backend.availPluginsReq.SearchQuery != &sq || backend.availPluginsReq.Os != "" {
		t.Fatalf("GetAvailableCascadePlugins failed: resp=%v err=%v req=%+v", apResp, err, backend.availPluginsReq)
	}
	backend.availPluginsErr = errors.New("avail err")
	if _, err := client.GetAvailableCascadePlugins(ctx, &cascadepluginspb.GetAvailableCascadePluginsRequest{}); !errors.Is(err, backend.availPluginsErr) {
		t.Fatalf("GetAvailableCascadePlugins err = %v", err)
	}

	// 8. GetCascadePluginById (only PluginId forwarded)
	backend.pluginByIDResp = &lspb.GetCascadePluginByIdResponse{Plugin: plg}
	pidResp, err := client.GetCascadePluginById(ctx, &cascadepluginspb.GetCascadePluginByIdRequest{
		Os:       "linux",
		PluginId: "plugin-123",
	})
	if err != nil || pidResp.Plugin != plg || backend.pluginByIDReq.PluginId != "plugin-123" || backend.pluginByIDReq.Os != "" {
		t.Fatalf("GetCascadePluginById failed: resp=%v err=%v req=%+v", pidResp, err, backend.pluginByIDReq)
	}
	backend.pluginByIDErr = errors.New("pid err")
	if _, err := client.GetCascadePluginById(ctx, &cascadepluginspb.GetCascadePluginByIdRequest{}); !errors.Is(err, backend.pluginByIDErr) {
		t.Fatalf("GetCascadePluginById err = %v", err)
	}

	// 9. IsUrlDenied
	backend.denylistResp = &jetskipb.CheckUrlDenylistResponse{IsDenied: true}
	denied, err := client.IsUrlDenied(ctx, "https://bad.example")
	if err != nil || !denied || backend.denylistReq.Url != "https://bad.example" {
		t.Fatalf("IsUrlDenied failed: denied=%v err=%v", denied, err)
	}
	backend.denylistResp = nil
	denied, err = client.IsUrlDenied(ctx, "https://nil.example")
	if err != nil || denied {
		t.Fatalf("IsUrlDenied nil resp failed: denied=%v err=%v", denied, err)
	}
	backend.denylistErr = errors.New("deny err")
	if _, err := client.IsUrlDenied(ctx, "x"); !errors.Is(err, backend.denylistErr) {
		t.Fatalf("IsUrlDenied err = %v", err)
	}

	// 10. CheckURLAntivirus
	backend.antivirusResp = &jetskipb.CheckUrlAntivirusResponse{IsClean: false, Reason: "malware"}
	clean, reason, err := client.CheckURLAntivirus(ctx, "https://mal.example")
	if err != nil || clean || reason != "malware" || backend.antivirusReq.Url != "https://mal.example" {
		t.Fatalf("CheckURLAntivirus failed: clean=%v reason=%q err=%v", clean, reason, err)
	}
	backend.antivirusResp = nil
	clean, reason, err = client.CheckURLAntivirus(ctx, "https://nil.example")
	if err != nil || clean || reason != "" {
		t.Fatalf("CheckURLAntivirus nil resp failed: clean=%v reason=%q err=%v", clean, reason, err)
	}
	backend.antivirusErr = errors.New("av err")
	if _, _, err := client.CheckURLAntivirus(ctx, "x"); !errors.Is(err, backend.antivirusErr) {
		t.Fatalf("CheckURLAntivirus err = %v", err)
	}

	// 11. FetchFromTrawlerCache
	tReq := &jetskipb.FetchFromTrawlerCacheRequest{}
	backend.trawlerResp = &jetskipb.FetchFromTrawlerCacheResponse{}
	tResp, err := client.FetchFromTrawlerCache(ctx, tReq)
	if err != nil || tResp != backend.trawlerResp || backend.trawlerReq != tReq {
		t.Fatalf("FetchFromTrawlerCache failed")
	}

	// 12. UpdateUserAccountSettings
	uas := &commonpb.UserAccountSettings{}
	uResp, err := client.UpdateUserAccountSettings(ctx, uas)
	if err != nil || uResp == nil || backend.setUserSettingsArg != uas {
		t.Fatalf("UpdateUserAccountSettings failed: resp=%v err=%v", uResp, err)
	}
	backend.setUserSettingsErr = errors.New("settings err")
	if _, err := client.UpdateUserAccountSettings(ctx, uas); !errors.Is(err, backend.setUserSettingsErr) {
		t.Fatalf("UpdateUserAccountSettings err = %v", err)
	}

	// 13. FetchUserInfo
	backend.fetchUserInfoResp = &jetskipb.UserSettings{}
	uiResp, err := client.FetchUserInfo(ctx)
	if err != nil || uiResp != backend.fetchUserInfoResp {
		t.Fatalf("FetchUserInfo failed")
	}

	// 14. SetUserInfo
	inSettings := &jetskipb.UserSettings{}
	backend.setUserInfoResp = &jetskipb.UserSettings{}
	suiResp, err := client.SetUserInfo(ctx, inSettings)
	if err != nil || suiResp != backend.setUserInfoResp || backend.setUserInfoArg != inSettings {
		t.Fatalf("SetUserInfo failed")
	}

	// 15. FetchAdminControls
	backend.adminControlsResp = &v1internalpb.FetchAdminControlsResponse{}
	acResp, err := client.FetchAdminControls(ctx)
	if err != nil || acResp != backend.adminControlsResp {
		t.Fatalf("FetchAdminControls failed")
	}

	// 16. FetchBAICAdminControls
	backend.baicAdminControlsResp = &baicmgmtpb.AdminControls{}
	baicResp, err := client.FetchBAICAdminControls(ctx)
	if err != nil || baicResp != backend.baicAdminControlsResp {
		t.Fatalf("FetchBAICAdminControls failed")
	}

	// 17. LoadCodeAssist
	backend.loadCodeAssistResp = &v1internalpb.LoadCodeAssistResponse{}
	lcaResp, err := client.LoadCodeAssist(ctx, true)
	if err != nil || lcaResp != backend.loadCodeAssistResp || !backend.loadCodeAssistForce {
		t.Fatalf("LoadCodeAssist failed")
	}

	// 18. FetchAvailableModels (delegates to modelProvider)
	mp.modelsResp = &v1internalpredpb.FetchAvailableModelsResponse{DefaultAgentModelId: "m1"}
	famResp, err := client.FetchAvailableModels(ctx, true)
	if err != nil || famResp != mp.modelsResp || mp.calledModels != 1 {
		t.Fatalf("FetchAvailableModels failed")
	}

	// 19. GetBuildWithGooglePlugins
	bwgReq := &lspb.GetBuildWithGooglePluginsRequest{}
	backend.bwgPluginsResp = &lspb.GetBuildWithGooglePluginsResponse{}
	bwgResp, err := client.GetBuildWithGooglePlugins(ctx, bwgReq)
	if err != nil || bwgResp != backend.bwgPluginsResp || backend.bwgPluginsReq != bwgReq {
		t.Fatalf("GetBuildWithGooglePlugins failed")
	}

	// 20. RewriteURL
	backend.redirectResp = &apiserverpb.GetWebSearchRedirectResponse{RedirectUrl: "https://dest.example"}
	rewritten, err := client.RewriteURL(ctx, "https://src.example")
	if err != nil || rewritten != "https://dest.example" || backend.redirectReq.OriginalUrl != "https://src.example" {
		t.Fatalf("RewriteURL failed: %q, %v", rewritten, err)
	}
	backend.redirectResp = nil
	rewritten, err = client.RewriteURL(ctx, "https://nil.example")
	if err != nil || rewritten != "" {
		t.Fatalf("RewriteURL nil resp failed: %q, %v", rewritten, err)
	}
	backend.redirectErr = errors.New("redirect err")
	if _, err := client.RewriteURL(ctx, "x"); !errors.Is(err, backend.redirectErr) {
		t.Fatalf("RewriteURL err = %v", err)
	}

	// 21. RetrieveUserQuotaSummary
	backend.quotaSummaryResp = &v1internalpredpb.RetrieveUserQuotaSummaryResponse{Description: "ok"}
	qsResp, err := client.RetrieveUserQuotaSummary(ctx, true)
	if err != nil || qsResp != backend.quotaSummaryResp || !backend.quotaSummaryForce {
		t.Fatalf("RetrieveUserQuotaSummary failed")
	}

	// 22. ClaimBankedQuotaReset
	backend.claimResp = &v1internalpredpb.ClaimBankedQuotaResetResponse{}
	clResp, err := client.ClaimBankedQuotaReset(ctx, "reset-1", "req-2")
	if err != nil || clResp != backend.claimResp || backend.claimResetID != "reset-1" || backend.claimRequestID != "req-2" {
		t.Fatalf("ClaimBankedQuotaReset failed")
	}

	// 23. Close
	var nilClient *PlatformClient
	if err := nilClient.Close(); err != nil {
		t.Fatalf("nil PlatformClient.Close() = %v", err)
	}
	nonCloserClient := NewPlatformClient(backend, &fakeModelProvider{})
	if err := nonCloserClient.Close(); err != nil {
		t.Fatalf("non-closer Close() = %v", err)
	}
	mp.closeErr = errors.New("close failed")
	if err := client.Close(); !errors.Is(err, mp.closeErr) || mp.closed != 1 {
		t.Fatalf("Close() = %v (closed=%d), want %v", err, mp.closed, mp.closeErr)
	}
}

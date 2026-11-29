// Original source file in pclntab:
//   - third_party/jetski/language_server/platform/platform.go
package platform

import (
	"context"
	"io"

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
)

// PlatformClient adapts CodeAssistBackend and ModelConfigProvider to
// platforminterface.Client and platforminterface.URLRewriter
// (RTTI @0x14a152800, size=24; itabs @0x14aa67730, @0x14a9d77b0).
type PlatformClient struct {
	codeAssistClient CodeAssistBackend
	modelProvider    ModelConfigProvider
}

var (
	_ platforminterface.Client      = (*PlatformClient)(nil)
	_ platforminterface.URLRewriter = (*PlatformClient)(nil)
	_ io.Closer                     = (*PlatformClient)(nil)
)

// orig: google3/third_party/jetski/language_server/platform/platform.NewPlatformClient (inlined in setUpClients @0x143ab2d3e) conf=high
func NewPlatformClient(codeAssistClient CodeAssistBackend, modelProvider ModelConfigProvider) *PlatformClient {
	return &PlatformClient{
		codeAssistClient: codeAssistClient,
		modelProvider:    modelProvider,
	}
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).GetCascadeNuxes @0x143247b40 pclntab_size=224 conf=high
func (c *PlatformClient) GetCascadeNuxes(ctx context.Context) (*apiserverpb.GetCascadeNuxesResponse, error) {
	resp, err := c.codeAssistClient.ListCascadeNuxes(ctx, &apiserverpb.GetCascadeNuxesRequest{})
	if err != nil {
		return nil, err
	}
	return &apiserverpb.GetCascadeNuxesResponse{
		Nuxes: resp.Nuxes,
	}, nil
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).RegisterInteraction @0x143247c20 pclntab_size=320 conf=high
func (c *PlatformClient) RegisterInteraction(ctx context.Context, req *lspb.RegisterInteractionRequest) (*lspb.RegisterInteractionResponse, error) {
	resp, err := c.codeAssistClient.RegisterInteraction(ctx, &jetskipb.RegisterInteractionRequest{
		Interaction: req.GetInteraction(),
	})
	if err != nil {
		return nil, err
	}
	return &lspb.RegisterInteractionResponse{
		Message: resp.GetMessage(),
	}, nil
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).RegisterGdmUser @0x143247d60 pclntab_size=160 conf=high
func (c *PlatformClient) RegisterGdmUser(ctx context.Context, req *lspb.RegisterGdmUserRequest) (*lspb.RegisterGdmUserResponse, error) {
	return c.codeAssistClient.RegisterGdmUser(ctx)
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).GetUserStatus @0x143247e00 pclntab_size=96 conf=high
func (c *PlatformClient) GetUserStatus(ctx context.Context, forceRefresh bool) (*seatpb.GetUserStatusResponse, error) {
	return c.modelProvider.GetUserStatus(ctx, forceRefresh)
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).GetProfileData @0x143247e60 pclntab_size=96 conf=high
func (c *PlatformClient) GetProfileData(ctx context.Context, req *lspb.GetProfileDataRequest) (*lspb.GetProfileDataResponse, error) {
	return c.codeAssistClient.GetProfileData(ctx)
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).GetWebSearchResults @0x143247ec0 pclntab_size=96 conf=high
func (c *PlatformClient) GetWebSearchResults(ctx context.Context, req *modelapiinterface.WebSearchRequest) (*modelapiinterface.WebSearchResponse, error) {
	return c.codeAssistClient.GetWebSearchResults(ctx, req)
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).GetAvailableCascadePlugins @0x143247f20 pclntab_size=224 conf=high
func (c *PlatformClient) GetAvailableCascadePlugins(ctx context.Context, req *cascadepluginspb.GetAvailableCascadePluginsRequest) (*cascadepluginspb.GetAvailableCascadePluginsResponse, error) {
	resp, err := c.codeAssistClient.GetAvailableCascadePlugins(ctx, &lspb.GetAvailableCascadePluginsRequest{
		SearchQuery: req.SearchQuery,
	})
	if err != nil {
		return nil, err
	}
	return &cascadepluginspb.GetAvailableCascadePluginsResponse{
		Plugins: resp.Plugins,
	}, nil
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).GetCascadePluginById @0x143248000 pclntab_size=224 conf=high
func (c *PlatformClient) GetCascadePluginById(ctx context.Context, req *cascadepluginspb.GetCascadePluginByIdRequest) (*cascadepluginspb.GetCascadePluginByIdResponse, error) {
	resp, err := c.codeAssistClient.GetCascadePluginById(ctx, &lspb.GetCascadePluginByIdRequest{
		PluginId: req.PluginId,
	})
	if err != nil {
		return nil, err
	}
	return &cascadepluginspb.GetCascadePluginByIdResponse{
		Plugin: resp.Plugin,
	}, nil
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).IsUrlDenied @0x1432480e0 pclntab_size=256 conf=high
func (c *PlatformClient) IsUrlDenied(ctx context.Context, url string) (bool, error) {
	resp, err := c.codeAssistClient.CheckUrlDenylist(ctx, &jetskipb.CheckUrlDenylistRequest{
		Url: url,
	})
	if err != nil {
		return false, err
	}
	return resp.GetIsDenied(), nil
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).CheckURLAntivirus @0x1432481e0 pclntab_size=288 conf=high
func (c *PlatformClient) CheckURLAntivirus(ctx context.Context, url string) (bool, string, error) {
	resp, err := c.codeAssistClient.CheckUrlAntivirus(ctx, &jetskipb.CheckUrlAntivirusRequest{
		Url: url,
	})
	if err != nil {
		return false, "", err
	}
	return resp.GetIsClean(), resp.GetReason(), nil
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).FetchFromTrawlerCache @0x143248300 pclntab_size=96 conf=high
func (c *PlatformClient) FetchFromTrawlerCache(ctx context.Context, req *jetskipb.FetchFromTrawlerCacheRequest) (*jetskipb.FetchFromTrawlerCacheResponse, error) {
	return c.codeAssistClient.FetchFromTrawlerCache(ctx, req)
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).UpdateUserAccountSettings @0x143248360 pclntab_size=128 conf=high
func (c *PlatformClient) UpdateUserAccountSettings(ctx context.Context, settings *commonpb.UserAccountSettings) (*seatpb.UpdateUserAccountSettingsResponse, error) {
	if err := c.codeAssistClient.SetUserSettings(ctx, settings); err != nil {
		return nil, err
	}
	return &seatpb.UpdateUserAccountSettingsResponse{}, nil
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).FetchUserInfo @0x1432483e0 pclntab_size=96 conf=high
func (c *PlatformClient) FetchUserInfo(ctx context.Context) (*jetskipb.UserSettings, error) {
	return c.codeAssistClient.FetchUserInfo(ctx)
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).SetUserInfo @0x143248440 pclntab_size=96 conf=high
func (c *PlatformClient) SetUserInfo(ctx context.Context, settings *jetskipb.UserSettings) (*jetskipb.UserSettings, error) {
	return c.codeAssistClient.SetUserInfo(ctx, settings)
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).FetchAdminControls @0x1432484a0 pclntab_size=96 conf=high
func (c *PlatformClient) FetchAdminControls(ctx context.Context) (*v1internalpb.FetchAdminControlsResponse, error) {
	return c.codeAssistClient.FetchAdminControls(ctx)
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).FetchBAICAdminControls @0x143248500 pclntab_size=96 conf=high
func (c *PlatformClient) FetchBAICAdminControls(ctx context.Context) (*baicmgmtpb.AdminControls, error) {
	return c.codeAssistClient.FetchBAICAdminControls(ctx)
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).LoadCodeAssist @0x143248560 pclntab_size=96 conf=high
func (c *PlatformClient) LoadCodeAssist(ctx context.Context, forceRefresh bool) (*v1internalpb.LoadCodeAssistResponse, error) {
	return c.codeAssistClient.GetLoadCodeAssistResponse(ctx, forceRefresh)
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).FetchAvailableModels @0x1432485c0 pclntab_size=96 conf=high
func (c *PlatformClient) FetchAvailableModels(ctx context.Context, forceRefresh bool) (*v1internalpredpb.FetchAvailableModelsResponse, error) {
	return c.modelProvider.FetchAvailableModels(ctx, forceRefresh)
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).GetBuildWithGooglePlugins @0x143248620 pclntab_size=96 conf=high
func (c *PlatformClient) GetBuildWithGooglePlugins(ctx context.Context, req *lspb.GetBuildWithGooglePluginsRequest) (*lspb.GetBuildWithGooglePluginsResponse, error) {
	return c.codeAssistClient.GetBuildWithGooglePlugins(ctx, req)
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).RewriteURL @0x143248680 pclntab_size=192 conf=high
func (c *PlatformClient) RewriteURL(ctx context.Context, url string) (string, error) {
	resp, err := c.codeAssistClient.GetWebSearchRedirect(ctx, &apiserverpb.GetWebSearchRedirectRequest{
		OriginalUrl: url,
	})
	if err != nil {
		return "", err
	}
	return resp.GetRedirectUrl(), nil
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).RetrieveUserQuotaSummary @0x143248740 pclntab_size=96 conf=high
func (c *PlatformClient) RetrieveUserQuotaSummary(ctx context.Context, forceRefresh bool) (*v1internalpredpb.RetrieveUserQuotaSummaryResponse, error) {
	return c.codeAssistClient.RetrieveUserQuotaSummary(ctx, forceRefresh)
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).ClaimBankedQuotaReset @0x1432487a0 pclntab_size=128 conf=high
func (c *PlatformClient) ClaimBankedQuotaReset(ctx context.Context, resetID string, requestID string) (*v1internalpredpb.ClaimBankedQuotaResetResponse, error) {
	return c.codeAssistClient.ClaimBankedQuotaReset(ctx, resetID, requestID)
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*PlatformClient).Close @0x143248820 pclntab_size=192 conf=high
func (c *PlatformClient) Close() error {
	if c == nil {
		return nil
	}
	if closer, ok := c.modelProvider.(io.Closer); ok {
		return closer.Close()
	}
	return nil
}

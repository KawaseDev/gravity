// Package platform restores google3/third_party/jetski/language_server/platform/platform:
// PlatformClient (implementing platforminterface.Client and platforminterface.URLRewriter)
// and the ModelConfigProvider implementations (CCPA, Gateway, Static, Gemini, Beyond stub,
// and Merged).
package platform

import (
	"context"

	baicmgmtpb "lsrestored/gen/google/cloud/businessaicode/v1beta_management_service_go_proto"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_go_proto"
	jetskipb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_jetski_service_go_proto"
	v1internalpredpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	apiserverpb "lsrestored/gen/third_party/jetski/api_server_pb/api_server_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/modelapiinterface"
)

// CodeAssistBackend abstracts the control-plane RPC subset of
// *codeassistclient.CodeAssistClient (RTTI @0x149313df0) called by *PlatformClient.
// Every method signature matches the binary's *codeassistclient.CodeAssistClient
// verbatim so *codeassistclient.CodeAssistClient satisfies this interface directly
// once its M5 control-plane methods are restored.
type CodeAssistBackend interface {
	ListCascadeNuxes(ctx context.Context, req *apiserverpb.GetCascadeNuxesRequest) (*apiserverpb.GetCascadeNuxesResponse, error)
	RegisterInteraction(ctx context.Context, req *jetskipb.RegisterInteractionRequest) (*jetskipb.RegisterInteractionResponse, error)
	RegisterGdmUser(ctx context.Context) (*lspb.RegisterGdmUserResponse, error)
	GetProfileData(ctx context.Context) (*lspb.GetProfileDataResponse, error)
	GetWebSearchResults(ctx context.Context, req *modelapiinterface.WebSearchRequest) (*modelapiinterface.WebSearchResponse, error)
	GetAvailableCascadePlugins(ctx context.Context, req *lspb.GetAvailableCascadePluginsRequest) (*lspb.GetAvailableCascadePluginsResponse, error)
	GetCascadePluginById(ctx context.Context, req *lspb.GetCascadePluginByIdRequest) (*lspb.GetCascadePluginByIdResponse, error)
	CheckUrlDenylist(ctx context.Context, req *jetskipb.CheckUrlDenylistRequest) (*jetskipb.CheckUrlDenylistResponse, error)
	CheckUrlAntivirus(ctx context.Context, req *jetskipb.CheckUrlAntivirusRequest) (*jetskipb.CheckUrlAntivirusResponse, error)
	FetchFromTrawlerCache(ctx context.Context, req *jetskipb.FetchFromTrawlerCacheRequest) (*jetskipb.FetchFromTrawlerCacheResponse, error)
	SetUserSettings(ctx context.Context, settings *commonpb.UserAccountSettings) error
	FetchUserInfo(ctx context.Context) (*jetskipb.UserSettings, error)
	SetUserInfo(ctx context.Context, settings *jetskipb.UserSettings) (*jetskipb.UserSettings, error)
	FetchAdminControls(ctx context.Context) (*v1internalpb.FetchAdminControlsResponse, error)
	FetchBAICAdminControls(ctx context.Context) (*baicmgmtpb.AdminControls, error)
	GetLoadCodeAssistResponse(ctx context.Context, forceRefresh bool) (*v1internalpb.LoadCodeAssistResponse, error)
	GetBuildWithGooglePlugins(ctx context.Context, req *lspb.GetBuildWithGooglePluginsRequest) (*lspb.GetBuildWithGooglePluginsResponse, error)
	GetWebSearchRedirect(ctx context.Context, req *apiserverpb.GetWebSearchRedirectRequest) (*apiserverpb.GetWebSearchRedirectResponse, error)
	RetrieveUserQuotaSummary(ctx context.Context, forceRefresh bool) (*v1internalpredpb.RetrieveUserQuotaSummaryResponse, error)
	ClaimBankedQuotaReset(ctx context.Context, resetID string, requestID string) (*v1internalpredpb.ClaimBankedQuotaResetResponse, error)
}

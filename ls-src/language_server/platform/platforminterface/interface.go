// Package platforminterface defines the platform client and URL rewriter
// interfaces along with an embeddable Unimplemented default implementation.
//
// Original source file in pclntab:
//   - third_party/jetski/language_server/platform/platforminterface/interface.go
package platforminterface

import (
	"context"
	"errors"

	baicmgmtpb "lsrestored/gen/google/cloud/businessaicode/v1beta_management_service_go_proto"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_go_proto"
	jetskipb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_jetski_service_go_proto"
	v1internalpredpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	apiserverpb "lsrestored/gen/third_party/jetski/api_server_pb/api_server_go_proto"
	cascadepluginspb "lsrestored/gen/third_party/jetski/cascade_plugins_pb/cascade_plugins_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	seatpb "lsrestored/gen/third_party/jetski/seat_management_pb/seat_management_go_proto"
	"lsrestored/modelapiinterface"
)

// Client defines the language server's platform backend RPC interface
// (RTTI @0x14a727b70, 21 methods; implemented by *platform.PlatformClient
// @0x14aa67730 and *Unimplemented @0x14aa677f0).
type Client interface {
	GetCascadeNuxes(ctx context.Context) (*apiserverpb.GetCascadeNuxesResponse, error)
	RegisterInteraction(ctx context.Context, req *lspb.RegisterInteractionRequest) (*lspb.RegisterInteractionResponse, error)
	RegisterGdmUser(ctx context.Context, req *lspb.RegisterGdmUserRequest) (*lspb.RegisterGdmUserResponse, error)
	GetUserStatus(ctx context.Context, forceRefresh bool) (*seatpb.GetUserStatusResponse, error)
	GetProfileData(ctx context.Context, req *lspb.GetProfileDataRequest) (*lspb.GetProfileDataResponse, error)
	GetWebSearchResults(ctx context.Context, req *modelapiinterface.WebSearchRequest) (*modelapiinterface.WebSearchResponse, error)
	GetAvailableCascadePlugins(ctx context.Context, req *cascadepluginspb.GetAvailableCascadePluginsRequest) (*cascadepluginspb.GetAvailableCascadePluginsResponse, error)
	GetCascadePluginById(ctx context.Context, req *cascadepluginspb.GetCascadePluginByIdRequest) (*cascadepluginspb.GetCascadePluginByIdResponse, error)
	IsUrlDenied(ctx context.Context, url string) (bool, error)
	CheckURLAntivirus(ctx context.Context, url string) (bool, string, error)
	UpdateUserAccountSettings(ctx context.Context, settings *commonpb.UserAccountSettings) (*seatpb.UpdateUserAccountSettingsResponse, error)
	FetchUserInfo(ctx context.Context) (*jetskipb.UserSettings, error)
	SetUserInfo(ctx context.Context, settings *jetskipb.UserSettings) (*jetskipb.UserSettings, error)
	FetchAdminControls(ctx context.Context) (*v1internalpb.FetchAdminControlsResponse, error)
	FetchBAICAdminControls(ctx context.Context) (*baicmgmtpb.AdminControls, error)
	LoadCodeAssist(ctx context.Context, forceRefresh bool) (*v1internalpb.LoadCodeAssistResponse, error)
	FetchAvailableModels(ctx context.Context, forceRefresh bool) (*v1internalpredpb.FetchAvailableModelsResponse, error)
	GetBuildWithGooglePlugins(ctx context.Context, req *lspb.GetBuildWithGooglePluginsRequest) (*lspb.GetBuildWithGooglePluginsResponse, error)
	FetchFromTrawlerCache(ctx context.Context, req *jetskipb.FetchFromTrawlerCacheRequest) (*jetskipb.FetchFromTrawlerCacheResponse, error)
	RetrieveUserQuotaSummary(ctx context.Context, forceRefresh bool) (*v1internalpredpb.RetrieveUserQuotaSummaryResponse, error)
	ClaimBankedQuotaReset(ctx context.Context, resetID string, requestID string) (*v1internalpredpb.ClaimBankedQuotaResetResponse, error)
}

// URLRewriter rewrites a URL through the platform backend
// (RTTI @0x149ee5470, 1 method; implemented by *platform.PlatformClient @0x14a9d77b0).
type URLRewriter interface {
	RewriteURL(ctx context.Context, url string) (string, error)
}

// Unimplemented provides a default Client implementation whose methods all return
// errors.New("unimplemented") (RTTI @0x149e8a3c8, size=0, align=1;
// *Unimplemented RTTI @0x1495d87c0, itab Client<-*Unimplemented @0x14aa677f0).
type Unimplemented struct{}

var _ Client = (*Unimplemented)(nil)

// orig: google3/third_party/jetski/language_server/platform/platforminterface/platforminterface.(*Unimplemented).GetCascadeNuxes @0x141e24780 pclntab_size=96 conf=high
func (*Unimplemented) GetCascadeNuxes(ctx context.Context) (*apiserverpb.GetCascadeNuxesResponse, error) {
	return nil, errors.New("unimplemented")
}

// orig: google3/third_party/jetski/language_server/platform/platforminterface/platforminterface.(*Unimplemented).RegisterInteraction @0x141e247e0 pclntab_size=96 conf=high
func (*Unimplemented) RegisterInteraction(ctx context.Context, req *lspb.RegisterInteractionRequest) (*lspb.RegisterInteractionResponse, error) {
	return nil, errors.New("unimplemented")
}

// orig: google3/third_party/jetski/language_server/platform/platforminterface/platforminterface.(*Unimplemented).RegisterGdmUser @0x141e24840 pclntab_size=96 conf=high
func (*Unimplemented) RegisterGdmUser(ctx context.Context, req *lspb.RegisterGdmUserRequest) (*lspb.RegisterGdmUserResponse, error) {
	return nil, errors.New("unimplemented")
}

// orig: google3/third_party/jetski/language_server/platform/platforminterface/platforminterface.(*Unimplemented).GetUserStatus @0x141e248a0 pclntab_size=96 conf=high
func (*Unimplemented) GetUserStatus(ctx context.Context, forceRefresh bool) (*seatpb.GetUserStatusResponse, error) {
	return nil, errors.New("unimplemented")
}

// orig: google3/third_party/jetski/language_server/platform/platforminterface/platforminterface.(*Unimplemented).GetProfileData @0x141e24900 pclntab_size=96 conf=high
func (*Unimplemented) GetProfileData(ctx context.Context, req *lspb.GetProfileDataRequest) (*lspb.GetProfileDataResponse, error) {
	return nil, errors.New("unimplemented")
}

// orig: google3/third_party/jetski/language_server/platform/platforminterface/platforminterface.(*Unimplemented).GetWebSearchResults @0x141e24960 pclntab_size=96 conf=high
func (*Unimplemented) GetWebSearchResults(ctx context.Context, req *modelapiinterface.WebSearchRequest) (*modelapiinterface.WebSearchResponse, error) {
	return nil, errors.New("unimplemented")
}

// orig: google3/third_party/jetski/language_server/platform/platforminterface/platforminterface.(*Unimplemented).GetAvailableCascadePlugins @0x141e249c0 pclntab_size=96 conf=high
func (*Unimplemented) GetAvailableCascadePlugins(ctx context.Context, req *cascadepluginspb.GetAvailableCascadePluginsRequest) (*cascadepluginspb.GetAvailableCascadePluginsResponse, error) {
	return nil, errors.New("unimplemented")
}

// orig: google3/third_party/jetski/language_server/platform/platforminterface/platforminterface.(*Unimplemented).GetCascadePluginById @0x141e24a20 pclntab_size=96 conf=high
func (*Unimplemented) GetCascadePluginById(ctx context.Context, req *cascadepluginspb.GetCascadePluginByIdRequest) (*cascadepluginspb.GetCascadePluginByIdResponse, error) {
	return nil, errors.New("unimplemented")
}

// orig: google3/third_party/jetski/language_server/platform/platforminterface/platforminterface.(*Unimplemented).IsUrlDenied @0x141e24a80 pclntab_size=96 conf=high
func (*Unimplemented) IsUrlDenied(ctx context.Context, url string) (bool, error) {
	return false, errors.New("unimplemented")
}

// orig: google3/third_party/jetski/language_server/platform/platforminterface/platforminterface.(*Unimplemented).CheckURLAntivirus @0x141e24ae0 pclntab_size=96 conf=high
func (*Unimplemented) CheckURLAntivirus(ctx context.Context, url string) (bool, string, error) {
	return false, "", errors.New("unimplemented")
}

// orig: google3/third_party/jetski/language_server/platform/platforminterface/platforminterface.(*Unimplemented).UpdateUserAccountSettings @0x141e24b40 pclntab_size=96 conf=high
func (*Unimplemented) UpdateUserAccountSettings(ctx context.Context, settings *commonpb.UserAccountSettings) (*seatpb.UpdateUserAccountSettingsResponse, error) {
	return nil, errors.New("unimplemented")
}

// orig: google3/third_party/jetski/language_server/platform/platforminterface/platforminterface.(*Unimplemented).FetchUserInfo @0x141e24ba0 pclntab_size=96 conf=high
func (*Unimplemented) FetchUserInfo(ctx context.Context) (*jetskipb.UserSettings, error) {
	return nil, errors.New("unimplemented")
}

// orig: google3/third_party/jetski/language_server/platform/platforminterface/platforminterface.(*Unimplemented).SetUserInfo @0x141e24c00 pclntab_size=96 conf=high
func (*Unimplemented) SetUserInfo(ctx context.Context, settings *jetskipb.UserSettings) (*jetskipb.UserSettings, error) {
	return nil, errors.New("unimplemented")
}

// orig: google3/third_party/jetski/language_server/platform/platforminterface/platforminterface.(*Unimplemented).FetchAdminControls @0x141e24c60 pclntab_size=96 conf=high
func (*Unimplemented) FetchAdminControls(ctx context.Context) (*v1internalpb.FetchAdminControlsResponse, error) {
	return nil, errors.New("unimplemented")
}

// orig: google3/third_party/jetski/language_server/platform/platforminterface/platforminterface.(*Unimplemented).FetchBAICAdminControls @0x141e24cc0 pclntab_size=96 conf=high
func (*Unimplemented) FetchBAICAdminControls(ctx context.Context) (*baicmgmtpb.AdminControls, error) {
	return nil, errors.New("unimplemented")
}

// orig: google3/third_party/jetski/language_server/platform/platforminterface/platforminterface.(*Unimplemented).LoadCodeAssist @0x141e24d20 pclntab_size=96 conf=high
func (*Unimplemented) LoadCodeAssist(ctx context.Context, forceRefresh bool) (*v1internalpb.LoadCodeAssistResponse, error) {
	return nil, errors.New("unimplemented")
}

// orig: google3/third_party/jetski/language_server/platform/platforminterface/platforminterface.(*Unimplemented).FetchAvailableModels @0x141e24d80 pclntab_size=96 conf=high
func (*Unimplemented) FetchAvailableModels(ctx context.Context, forceRefresh bool) (*v1internalpredpb.FetchAvailableModelsResponse, error) {
	return nil, errors.New("unimplemented")
}

// orig: google3/third_party/jetski/language_server/platform/platforminterface/platforminterface.(*Unimplemented).GetBuildWithGooglePlugins @0x141e24de0 pclntab_size=96 conf=high
func (*Unimplemented) GetBuildWithGooglePlugins(ctx context.Context, req *lspb.GetBuildWithGooglePluginsRequest) (*lspb.GetBuildWithGooglePluginsResponse, error) {
	return nil, errors.New("unimplemented")
}

// orig: google3/third_party/jetski/language_server/platform/platforminterface/platforminterface.(*Unimplemented).FetchFromTrawlerCache @0x141e24e40 pclntab_size=96 conf=high
func (*Unimplemented) FetchFromTrawlerCache(ctx context.Context, req *jetskipb.FetchFromTrawlerCacheRequest) (*jetskipb.FetchFromTrawlerCacheResponse, error) {
	return nil, errors.New("unimplemented")
}

// orig: google3/third_party/jetski/language_server/platform/platforminterface/platforminterface.(*Unimplemented).RetrieveUserQuotaSummary @0x141e24ea0 pclntab_size=96 conf=high
func (*Unimplemented) RetrieveUserQuotaSummary(ctx context.Context, forceRefresh bool) (*v1internalpredpb.RetrieveUserQuotaSummaryResponse, error) {
	return nil, errors.New("unimplemented")
}

// orig: google3/third_party/jetski/language_server/platform/platforminterface/platforminterface.(*Unimplemented).ClaimBankedQuotaReset @0x141e24f00 pclntab_size=96 conf=high
func (*Unimplemented) ClaimBankedQuotaReset(ctx context.Context, resetID string, requestID string) (*v1internalpredpb.ClaimBankedQuotaResetResponse, error) {
	return nil, errors.New("unimplemented")
}

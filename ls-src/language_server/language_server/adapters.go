package language_server

import (
	"context"

	baicmgmtpb "lsrestored/gen/google/cloud/businessaicode/v1beta_management_service_go_proto"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_go_proto"
	jetskipb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_jetski_service_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/language_server/auth_client/authclient"
	"lsrestored/language_server/code_assist_client/codeassistclient"
	"lsrestored/language_server/modelapiccpa"
	"lsrestored/language_server/platform/platform"
	genaisdkcodec "lsrestored/model_api/codecs/genaisdk"
)

// Compile-time assertions that *codeassistclient.CodeAssistClient satisfies
// genaisdkcodec.CodeAssistClient and modelapiccpa.CodeAssistBackend directly.
var (
	_ genaisdkcodec.CodeAssistClient = (*codeassistclient.CodeAssistClient)(nil)
	_ modelapiccpa.CodeAssistBackend = (*codeassistclient.CodeAssistClient)(nil)
)

// cacPlatformAdapter embeds *codeassistclient.CodeAssistClient and adapts the 3 user-settings
// signatures where platform.CodeAssistBackend expects unwrapped *jetskipb.UserSettings.
type cacPlatformAdapter struct {
	*codeassistclient.CodeAssistClient
}

var (
	_ platform.CodeAssistBackend = (*cacPlatformAdapter)(nil)
	_ platform.ModelClient       = (*cacPlatformAdapter)(nil)
)

func (a *cacPlatformAdapter) SetUserSettings(ctx context.Context, settings *commonpb.UserAccountSettings) error {
	_, err := a.CodeAssistClient.SetUserSettings(ctx, &jetskipb.UserSettings{
		TelemetryEnabled: !settings.GetDisableCodeSnippetTelemetry(),
	})
	return err
}

func (a *cacPlatformAdapter) FetchUserInfo(ctx context.Context) (*jetskipb.UserSettings, error) {
	resp, err := a.CodeAssistClient.FetchUserInfo(ctx, false)
	if err != nil {
		return nil, err
	}
	return resp.GetUserSettings(), nil
}

func (a *cacPlatformAdapter) SetUserInfo(ctx context.Context, settings *jetskipb.UserSettings) (*jetskipb.UserSettings, error) {
	resp, err := a.CodeAssistClient.SetUserInfo(ctx, settings)
	if err != nil {
		return nil, err
	}
	return resp.GetUserSettings(), nil
}

// cacAuthClientAdapter embeds *codeassistclient.CodeAssistClient and bridges the
// ResetCaches(bumpAuthEpoch bool) signature for authclient.CodeAssistBackend.
type cacAuthClientAdapter struct {
	*codeassistclient.CodeAssistClient
}

var _ authclient.CodeAssistBackend = (*cacAuthClientAdapter)(nil)

func (a *cacAuthClientAdapter) ResetCaches(_ bool) { a.CodeAssistClient.ResetCaches() }

func (a *cacAuthClientAdapter) FetchLoadCodeAssistResponse(ctx context.Context) (*v1internalpb.LoadCodeAssistResponse, error) {
	return a.CodeAssistClient.GetLoadCodeAssistResponse(ctx, true)
}

var (
	_ func(context.Context) (*baicmgmtpb.FetchLicensesResponse, error) = (*codeassistclient.CodeAssistClient)(nil).FetchLicenses
	_ func(context.Context, bool) (*lspb.GetUserStatusResponse, error) = (*codeassistclient.CodeAssistClient)(nil).GetUserStatus
)

// Package authclient implements Antigravity's OAuth/WIF/ADC authentication state machine,
// loopback and out-of-band login flows, token storage synchronization, candidate token
// staging/commit, enterprise license/MDM resolution, and session telemetry.
//
// Restored from google3/third_party/jetski/language_server/auth_client/authclient.
package authclient

import (
	"context"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strings"

	"golang.org/x/oauth2"
	"golang.org/x/oauth2/google"

	"lsrestored/cortex/utils"
	baicmgmtpb "lsrestored/gen/google/cloud/businessaicode/v1beta_management_service_go_proto"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/language_server/code_assist_client/codeassistclient"
)

// CodeAssistBackend narrows the subset of *codeassistclient.CodeAssistClient methods called by
// authclient so authclient builds cleanly while control-plane RPC methods are still being added
// to codeassistclient. Once those methods are restored on *codeassistclient.CodeAssistClient
// (with ResetCaches/FetchLoadCodeAssistResponse exposed or adapted), *CodeAssistClient can
// satisfy CodeAssistBackend directly.
type CodeAssistBackend interface {
	TokenChanged()
	ResetCaches(bumpAuthEpoch bool)
	ClearCaches()
	GetUserStatus(ctx context.Context, forceRefresh bool) (*lspb.GetUserStatusResponse, error)
	FetchLoadCodeAssistResponse(ctx context.Context) (*v1internalpb.LoadCodeAssistResponse, error)
	OnboardUser(ctx context.Context, tierID, projectID string) (*v1internalpb.OnboardUserResponse, error)
	RefreshBAICAdminControls(ctx context.Context) (*baicmgmtpb.AdminControls, error)
	FetchLicenses(ctx context.Context) (*baicmgmtpb.FetchLicensesResponse, error)
	SelfAssignLicense(ctx context.Context, projectID, location string) (*baicmgmtpb.SelfAssignLicenseResponse, error)
}

// FileSystem is the narrow subset of google3/third_party/oneharness/internal/fs/fs.FileSystem
// used by authclient (reading ADC credential files).
type FileSystem interface {
	ReadFile(ctx context.Context, path string) ([]byte, error)
}

// endpointUpdater is implemented by *codeassistclient.AntigravityHubAuthProvider,
// *codeassistclient.HostAuthProvider, and *codeassistclient.CLIAuthProvider.
type endpointUpdater interface {
	UpdateEndpointURL(isGcpTos bool, isGoogleInternal bool, loadResp *v1internalpb.LoadCodeAssistResponse)
}

// Package-level hooks for external helpers and test isolation.
var (
	// reportError mirrors google3/third_party/jetski/go_utils/errorreport/errorreport.ReportError.
	// Defaults to a no-op until go_utils/errorreport is restored and wired.
	reportError = func(error) {}

	// findDefaultCredentials wraps google.FindDefaultCredentialsWithParams so tests remain strictly offline.
	findDefaultCredentials = google.FindDefaultCredentialsWithParams

	// tokenInfoEndpoint is Google's OAuth2 tokeninfo endpoint (overridable in tests).
	tokenInfoEndpoint = "https://www.googleapis.com/oauth2/v3/tokeninfo"

	// cloudCodeHTTPClientFactory builds the outbound HTTP client used for OAuth exchanges and tokeninfo.
	cloudCodeHTTPClientFactory = codeassistclient.CreateCloudCodeHTTPClient

	// oauthEndpointOverride allows offline unit tests to redirect OAuth token/auth URLs to an httptest.Server.
	oauthEndpointOverride *oauth2.Endpoint
)

// consumerOAuthClientSecret returns the consumer OAuth client secret from override, env,
// or the recovered embedded default.
func consumerOAuthClientSecret() string {
	if codeassistclient.OverrideOAuthClientSecret != "" {
		return codeassistclient.OverrideOAuthClientSecret
	}
	if v := os.Getenv("ANTIGRAVITY_OAUTH_CLIENT_SECRET"); v != "" {
		return v
	}
	// secret: .rdata 0x1441b1594 len 35
	return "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"
}

// businessOAuthClientSecret returns the business/GCP OAuth client secret from override, env,
// or the recovered embedded default.
func businessOAuthClientSecret() string {
	if codeassistclient.OverrideBusinessOAuthClientSecret != "" {
		return codeassistclient.OverrideBusinessOAuthClientSecret
	}
	if v := os.Getenv("ANTIGRAVITY_BUSINESS_OAUTH_CLIENT_SECRET"); v != "" {
		return v
	}
	// secret: .rdata 0x1441b1508 len 35
	return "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"
}

// isTerminalCredentialRejection delegates to cortex/utils.IsTerminalCredentialRejection @0x1419cd120.
func isTerminalCredentialRejection(err error) bool {
	return utils.IsTerminalCredentialRejection(err)
}

// isEnterpriseLicenseInvalidError delegates to codeassistclient.IsEnterpriseLicenseInvalidError @0x142d64400.
func isEnterpriseLicenseInvalidError(err error) bool {
	return codeassistclient.IsEnterpriseLicenseInvalidError(err)
}

// normalizeWIFResource mirrors admincontrols.normalizeWIFResource @0x141b19060 (unexported in admincontrols).
func normalizeWIFResource(s string) string {
	s = strings.TrimSpace(s)
	s = strings.TrimPrefix(s, "//iam.googleapis.com/")
	s = strings.TrimPrefix(s, "/")
	return s
}

// buildOpenBrowserCommand matches official google3/third_party/golang/osappopen/open/open.Start
// (@0x14320d880 / @0x14320d940): on Windows it invokes %SYSTEMROOT%\System32\rundll32.exe
// url.dll,FileProtocolHandler <rawURL> directly (avoiding cmd.exe, which splits OAuth URLs at '&').
func buildOpenBrowserCommand(goos, rawURL string) *exec.Cmd {
	switch goos {
	case "windows":
		runDll32 := "rundll32.exe"
		if sysRoot := os.Getenv("SYSTEMROOT"); sysRoot != "" {
			runDll32 = filepath.Join(sysRoot, "System32", "rundll32.exe")
		}
		return exec.Command(runDll32, "url.dll,FileProtocolHandler", rawURL)
	case "darwin":
		return exec.Command("open", rawURL)
	default:
		return exec.Command("xdg-open", rawURL)
	}
}

// OpenBrowserURL launches rawURL in the user's default system browser identically to official osappopen/open.Start.
func OpenBrowserURL(rawURL string) error {
	return buildOpenBrowserCommand(runtime.GOOS, rawURL).Start()
}

// defaultOpenBrowser mirrors google3/third_party/golang/osappopen/open/open.Start @0x14320d940.
func defaultOpenBrowser(rawURL string) error {
	return OpenBrowserURL(rawURL)
}

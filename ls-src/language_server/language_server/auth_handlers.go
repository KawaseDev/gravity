package language_server

import (
	"bytes"
	"context"
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net"
	"net/http"
	"net/url"
	"path"
	"strings"
	"time"

	"connectrpc.com/connect"
	"google.golang.org/protobuf/types/known/timestamppb"

	"lsrestored/admin_controls/admincontrols"
	"lsrestored/cortex/utils"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/auth_client/authclient"
	"lsrestored/language_server/code_assist_client/codeassistclient"
	"lsrestored/language_server/constants"
	"lsrestored/language_server/tracing"
)

const (
	hubOAuthAccessTokenProcedure = "/exa.language_server_pb.LanguageServerService/GetHubOAuthAccessToken"
	maxOneTimeBootstrapTokens    = 64
	defaultBootstrapTokenTTL     = 5 * time.Minute
	upstreamClearcutURL          = "https://play.googleapis.com/log"
	upstreamClearcutTimeout      = 10 * time.Second
)

// clearcutForwardedHeaders mirrors global @0x14c7627a0 (len=2).
var clearcutForwardedHeaders = []string{
	"Content-Type",
	"Content-Encoding",
}

// AuthPolicy returns the MDM / administrator authentication policy loaded at startup.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).AuthPolicy @0x143ac6220 pclntab_size=64 conf=high
func (s *Server) AuthPolicy() admincontrols.AuthPolicy {
	return s.authPolicy
}

// GetAuthStatus returns the current authentication status from authClient or non-interactive fallback.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).GetAuthStatus @0x143a2b860 pclntab_size=448 conf=high
func (s *Server) GetAuthStatus(ctx context.Context, _ *connect.Request[lspb.GetAuthStatusRequest]) (*connect.Response[lspb.GetAuthStatusResponse], error) {
	if s.authClient != nil {
		return connect.NewResponse(&lspb.GetAuthStatusResponse{
			AuthResult: s.authClient.GetAuthStatus(ctx),
		}), nil
	}
	if res := s.nonInteractiveAuthResult(ctx); res != nil {
		return connect.NewResponse(&lspb.GetAuthStatusResponse{
			AuthResult: res,
		}), nil
	}
	return nil, authClientUnavailableError("GetAuthStatus")
}

// Login runs an interactive OAuth sign-in via authClient and triggers postAuthInit on success.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).Login @0x143a2ba20 pclntab_size=544 conf=high
func (s *Server) Login(ctx context.Context, req *connect.Request[lspb.LoginRequest]) (*connect.Response[lspb.LoginResponse], error) {
	if s.authClient == nil {
		return nil, authClientUnavailableError("Login")
	}
	var (
		isGcpTos            bool
		additionalScopes    []string
		enableBusinessLogin bool
		wifInfo             *lspb.WifLoginInfo
	)
	if req != nil && req.Msg != nil {
		isGcpTos = req.Msg.GetIsGcpTos()
		additionalScopes = req.Msg.GetAdditionalScopes()
		enableBusinessLogin = req.Msg.GetEnableBusinessLogin()
		wifInfo = req.Msg.GetWifLoginInfo()
	}
	authRes := s.authClient.Login(ctx, isGcpTos, additionalScopes, enableBusinessLogin, wifInfo)
	if authRes != nil && authRes.GetHasValidAuth() {
		s.postAuthInit(s.postAuthContext(ctx), false)
	}
	return connect.NewResponse(&lspb.LoginResponse{
		AuthResult: authRes,
	}), nil
}

// GetLoginSession returns the state of the active interactive login session.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).GetLoginSession @0x143a2bc40 pclntab_size=416 conf=high
func (s *Server) GetLoginSession(ctx context.Context, _ *connect.Request[lspb.GetLoginSessionRequest]) (*connect.Response[lspb.GetLoginSessionResponse], error) {
	if s.authClient == nil {
		return nil, authClientUnavailableError("GetLoginSession")
	}
	if ctrl, ok := s.authClient.(authclient.LoginSessionController); ok {
		return connect.NewResponse(ctrl.GetLoginSession(ctx)), nil
	}
	return connect.NewResponse(&lspb.GetLoginSessionResponse{}), nil
}

// CancelLogin cancels any active interactive login session.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).CancelLogin @0x143a2bde0 pclntab_size=352 conf=high
func (s *Server) CancelLogin(ctx context.Context, _ *connect.Request[lspb.CancelLoginRequest]) (*connect.Response[lspb.CancelLoginResponse], error) {
	if s.authClient == nil {
		return nil, authClientUnavailableError("CancelLogin")
	}
	if ctrl, ok := s.authClient.(authclient.LoginSessionController); ok {
		ctrl.CancelLogin(ctx)
	}
	return connect.NewResponse(&lspb.CancelLoginResponse{}), nil
}

// SwitchLoginToAuthCode transitions an active loopback OAuth flow to manual auth-code paste mode.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).SwitchLoginToAuthCode @0x143a2bf40 pclntab_size=448 conf=high
func (s *Server) SwitchLoginToAuthCode(ctx context.Context, req *connect.Request[lspb.SwitchLoginToAuthCodeRequest]) (*connect.Response[lspb.SwitchLoginToAuthCodeResponse], error) {
	if s.authClient == nil {
		return nil, authClientUnavailableError("SwitchLoginToAuthCode")
	}
	if ctrl, ok := s.authClient.(authclient.LoginSessionController); ok {
		var openBrowser bool
		if req != nil && req.Msg != nil {
			openBrowser = req.Msg.GetOpenBrowser()
		}
		return connect.NewResponse(ctrl.SwitchLoginToAuthCode(ctx, openBrowser)), nil
	}
	return connect.NewResponse(&lspb.SwitchLoginToAuthCodeResponse{}), nil
}

// SubmitLoginAuthCode submits a pasted OAuth authorization code to an active out-of-band login flow.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).SubmitLoginAuthCode @0x143a2c100 pclntab_size=480 conf=high
func (s *Server) SubmitLoginAuthCode(ctx context.Context, req *connect.Request[lspb.SubmitLoginAuthCodeRequest]) (*connect.Response[lspb.SubmitLoginAuthCodeResponse], error) {
	if s.authClient == nil {
		return nil, authClientUnavailableError("SubmitLoginAuthCode")
	}
	if ctrl, ok := s.authClient.(authclient.LoginSessionController); ok {
		var code string
		if req != nil && req.Msg != nil {
			code = req.Msg.GetCode()
		}
		return connect.NewResponse(ctrl.SubmitLoginAuthCode(ctx, code)), nil
	}
	return connect.NewResponse(&lspb.SubmitLoginAuthCodeResponse{
		Accepted:   false,
		RetryError: "Sign-in session is no longer active. Please start sign-in again.",
	}), nil
}

// AuthLogout logs out the current user, tears down post-auth & remote-control state, and reloads user-scoped plugin state.
// Folded goroutine wrappers:
//   - (*Server).AuthLogout.gowrap1 @0x143ade240 (size 64): reloadPluginMcpServersIfUserChanged
//   - (*Server).AuthLogout.gowrap2 @0x143ade200 (size 64): syncPluginAdminControls
//
// orig: google3/third_party/jetski/language_server/language_server.(*Server).AuthLogout @0x143a2c2e0 pclntab_size=640 conf=high
func (s *Server) AuthLogout(ctx context.Context, _ *connect.Request[lspb.AuthLogoutRequest]) (*connect.Response[lspb.AuthLogoutResponse], error) {
	if s.authClient == nil {
		return nil, authClientUnavailableError("AuthLogout")
	}
	if err := s.authClient.Logout(ctx); err != nil {
		return nil, connect.NewError(connect.CodeInternal, err)
	}
	s.cancelAndDrainPostAuthInit()
	s.stopRemoteControlConnectionAfterLogout()
	if s.onStopDesktopRemoteControlAsync != nil {
		s.onStopDesktopRemoteControlAsync()
	}
	if s.reloadPluginMcpServersIfUserChangedFn != nil {
		go s.reloadPluginMcpServersIfUserChangedFn(s.ctx)
	}
	if s.syncPluginAdminControlsFn != nil {
		go s.syncPluginAdminControlsFn(s.ctx)
	}
	return connect.NewResponse(&lspb.AuthLogoutResponse{}), nil
}

// HasAuthToken reports whether a saved auth token exists along with its GCP/project/WIF metadata.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).HasAuthToken @0x143a2c560 pclntab_size=928 conf=high
func (s *Server) HasAuthToken(ctx context.Context, _ *connect.Request[lspb.HasAuthTokenRequest]) (*connect.Response[lspb.HasAuthTokenResponse], error) {
	if s.authClient != nil {
		hasToken, isGcpTos, projectID, location, wifProvider := s.authClient.HasAuthToken(ctx)
		return connect.NewResponse(&lspb.HasAuthTokenResponse{
			HasToken:    hasToken,
			IsGcpTos:    isGcpTos,
			ProjectId:   projectID,
			Location:    location,
			WifProvider: wifProvider,
		}), nil
	}
	if res := s.nonInteractiveAuthResult(ctx); res != nil {
		return connect.NewResponse(&lspb.HasAuthTokenResponse{
			HasToken:    res.GetHasValidAuth(),
			IsGcpTos:    res.GetIsGcpTos(),
			ProjectId:   res.GetProjectId(),
			Location:    res.GetLocation(),
			WifProvider: res.GetWifProvider(),
		}), nil
	}
	return nil, authClientUnavailableError("HasAuthToken")
}

// isHubOAuthAccessTokenRequest reports whether a cleaned HTTP request path targets GetHubOAuthAccessToken.
// orig: google3/third_party/jetski/language_server/language_server.isHubOAuthAccessTokenRequest @0x143aae3c0 pclntab_size=128 conf=high
func isHubOAuthAccessTokenRequest(urlPath string) bool {
	return path.Clean(urlPath) == hubOAuthAccessTokenProcedure
}

// isLoopbackListener reports whether ln is bound to a loopback IP address.
// orig: google3/third_party/jetski/language_server/language_server.isLoopbackListener @0x143a2da00 pclntab_size=288 conf=high
func isLoopbackListener(ln net.Listener) bool {
	if ln == nil || ln.Addr() == nil {
		return false
	}
	if tcpAddr, ok := ln.Addr().(*net.TCPAddr); ok {
		return tcpAddr.IP != nil && tcpAddr.IP.IsLoopback()
	}
	host, _, err := net.SplitHostPort(ln.Addr().String())
	if err != nil {
		return false
	}
	ip := net.ParseIP(host)
	return ip != nil && ip.IsLoopback()
}

// GetHubOAuthAccessToken mints a downscoped auth/aicode access token exclusively for the local
// Antigravity Desktop Hub, enforcing loopback binding, shared hub secret, origin match, and feature flag.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).GetHubOAuthAccessToken @0x143a2c900 pclntab_size=4352 conf=high
func (s *Server) GetHubOAuthAccessToken(ctx context.Context, req *connect.Request[lspb.GetHubOAuthAccessTokenRequest]) (*connect.Response[lspb.GetHubOAuthAccessTokenResponse], error) {
	if req == nil || strings.EqualFold(strings.TrimSpace(req.Header().Get("X-Jetski-Via-Remote-Control")), "true") {
		return nil, connect.NewError(connect.CodePermissionDenied, errors.New("GetHubOAuthAccessToken is not served over remote control"))
	}

	cfg := s.config
	isLocalDesktopHub := cfg != nil &&
		cfg.AntigravityHub &&
		!cfg.CLI &&
		cfg.Environment == "hub" &&
		!cfg.PersistentMode &&
		!cfg.RemoteAccessible &&
		!cfg.RemoteControlOnLaunch &&
		!cfg.DevMode &&
		!cfg.ValidateCorpSSO &&
		!cfg.IsJetski &&
		!cfg.CDE &&
		!cfg.ServeHubOverAutobahn &&
		len(cfg.AdditionalAuthorizedUsers) == 0 &&
		!cfg.UseStubbyAuth &&
		!cfg.UseHostAuth
	if !isLocalDesktopHub {
		return nil, connect.NewError(connect.CodePermissionDenied, errors.New("GetHubOAuthAccessToken is only available on local Antigravity Desktop Hub"))
	}

	if !isLoopbackListener(s.localHTTPListener) {
		return nil, connect.NewError(connect.CodePermissionDenied, errors.New("GetHubOAuthAccessToken requires a loopback listener"))
	}

	expectedSecret := strings.TrimSpace(cfg.HubAuthSecret)
	secretVals := req.Header().Values("x-codeium-hub-auth-secret")
	if expectedSecret == "" || len(secretVals) != 1 || subtle.ConstantTimeCompare([]byte(secretVals[0]), []byte(expectedSecret)) != 1 {
		return nil, connect.NewError(connect.CodePermissionDenied, errors.New("missing or invalid Hub auth secret"))
	}

	originVals := req.Header().Values("Origin")
	if len(originVals) != 1 {
		return nil, connect.NewError(connect.CodePermissionDenied, errors.New("forbidden origin for GetHubOAuthAccessToken"))
	}
	origin := strings.TrimSpace(originVals[0])
	if origin == "" || !matchesBoundServerOrigin(origin, s.httpPort, s.httpsPort, nil) {
		return nil, connect.NewError(connect.CodePermissionDenied, errors.New("forbidden origin for GetHubOAuthAccessToken"))
	}

	if s.featureProviderFactory == nil || !s.featureProviderFactory.NewProvider(ctx, 0).IsEnabled("enable-remote-local-browser-hands") {
		return nil, connect.NewError(connect.CodePermissionDenied, errors.New("remote local browser hands is disabled"))
	}

	if s.authClient == nil {
		return nil, authClientUnavailableError("GetHubOAuthAccessToken")
	}
	hubProvider, ok := s.authProvider.(*codeassistclient.AntigravityHubAuthProvider)
	if !ok || hubProvider == nil || s.codeAssistClient == nil || s.codeAssistClient.HasNoCCPAAccess() {
		return nil, connect.NewError(connect.CodeFailedPrecondition, errors.New("OAuth token provider is unavailable for GetHubOAuthAccessToken"))
	}

	hasToken, isGCP, _, _, _ := s.authClient.HasAuthToken(ctx)
	if !hasToken {
		return nil, connect.NewError(connect.CodeUnauthenticated, errors.New("not signed in"))
	}
	if isGCP || hubProvider.GetWIFProvider() != "" {
		return nil, connect.NewError(connect.CodeFailedPrecondition, codeassistclient.ErrAICodeDownscopeUnsupported)
	}

	tok, err := hubProvider.MintAICodeAccessToken(ctx)
	if err != nil {
		switch {
		case errors.Is(err, context.Canceled):
			return nil, connect.NewError(connect.CodeCanceled, err)
		case errors.Is(err, context.DeadlineExceeded):
			return nil, connect.NewError(connect.CodeDeadlineExceeded, err)
		case errors.Is(err, constants.ErrNotLoggedIn) || utils.IsUnauthenticatedError(err):
			return nil, connect.NewError(connect.CodeUnauthenticated, errors.New("OAuth session expired or revoked"))
		case errors.Is(err, codeassistclient.ErrAICodeDownscopeUnsupported):
			return nil, connect.NewError(connect.CodeFailedPrecondition, err)
		default:
			return nil, connect.NewError(connect.CodeUnavailable, errors.New("OAuth access token is temporarily unavailable"))
		}
	}
	if tok == nil || tok.AccessToken == "" {
		return nil, connect.NewError(connect.CodeUnauthenticated, errors.New("not signed in"))
	}

	resp := connect.NewResponse(&lspb.GetHubOAuthAccessTokenResponse{
		AccessToken: tok.AccessToken,
	})
	if !tok.Expiry.IsZero() {
		resp.Msg.Expiry = timestamppb.New(tok.Expiry)
	}
	resp.Header().Set("Cache-Control", "no-store")
	return resp, nil
}

// ValidateProject validates a user-chosen GCP project/location and runs postAuthInit on success.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).ValidateProject @0x143a2db20 pclntab_size=480 conf=high
func (s *Server) ValidateProject(ctx context.Context, req *connect.Request[lspb.ValidateProjectRequest]) (*connect.Response[lspb.ValidateProjectResponse], error) {
	if s.authClient == nil {
		return nil, authClientUnavailableError("ValidateProject")
	}
	var projectID, location string
	if req != nil && req.Msg != nil {
		projectID = req.Msg.GetProjectId()
		location = req.Msg.GetLocation()
	}
	authRes := s.authClient.ValidateProject(ctx, projectID, location)
	if authRes != nil && authRes.GetHasValidAuth() {
		s.postAuthInit(s.postAuthContext(ctx), false)
	}
	return connect.NewResponse(&lspb.ValidateProjectResponse{
		AuthResult: authRes,
	}), nil
}

// ListLicenses lists available enterprise licenses filtered by admin policy.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).ListLicenses @0x143a2dea0 pclntab_size=1824 conf=high
func (s *Server) ListLicenses(ctx context.Context, _ *connect.Request[lspb.ListLicensesRequest]) (*connect.Response[lspb.ListLicensesResponse], error) {
	if s.authPolicy.Blocked() {
		return nil, connect.NewError(connect.CodePermissionDenied, errors.New(s.authPolicy.BlockedMessage()))
	}
	if s.codeAssistClient == nil {
		return nil, connect.NewError(connect.CodeFailedPrecondition, fmt.Errorf("codeAssistClient is nil"))
	}
	settings := s.authPolicy.Settings()
	if settings != nil && settings.EffectiveLicenseType() == "paygo" {
		return connect.NewResponse(&lspb.ListLicensesResponse{}), nil
	}

	resp, err := s.codeAssistClient.FetchLicenses(ctx)
	if err != nil {
		return nil, connect.NewError(connect.CodeInternal, fmt.Errorf("failed to fetch licenses: %w", err))
	}

	var out []*lspb.License
	for _, lic := range resp.GetLicenses() {
		if lic == nil {
			continue
		}
		if !settings.LicenseAllowed(lic.GetProjectId(), lic.GetLocation()) {
			continue
		}
		out = append(out, &lspb.License{
			UserTier:        lic.GetUserTier(),
			TierDisplayName: lic.GetTierDisplayName(),
			ProjectId:       lic.GetProjectId(),
			Location:        lic.GetLocation(),
		})
	}
	return connect.NewResponse(&lspb.ListLicensesResponse{
		Licenses: out,
	}), nil
}

// SelectLicense selects a user license/project and triggers postAuthInit on success.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).SelectLicense @0x143a2e5c0 pclntab_size=960 conf=high
func (s *Server) SelectLicense(ctx context.Context, req *connect.Request[lspb.SelectLicenseRequest]) (*connect.Response[lspb.SelectLicenseResponse], error) {
	if s.authClient == nil {
		return nil, connect.NewError(connect.CodeFailedPrecondition, fmt.Errorf("authClient is nil"))
	}
	var userTier, tierDisplayName, projectID, location string
	if req != nil && req.Msg != nil {
		userTier = req.Msg.GetUserTier()
		tierDisplayName = req.Msg.GetTierDisplayName()
		projectID = req.Msg.GetProjectId()
		location = req.Msg.GetLocation()
	}
	authRes, err := s.authClient.SelectLicense(ctx, userTier, tierDisplayName, projectID, location)
	if err != nil {
		return nil, connect.NewError(connect.CodeInternal, fmt.Errorf("failed to select license: %w", err))
	}
	if authRes != nil && authRes.GetHasValidAuth() {
		s.postAuthInit(s.postAuthContext(ctx), false)
	}
	return connect.NewResponse(&lspb.SelectLicenseResponse{
		AuthResult: authRes,
	}), nil
}

// SelfAssignLicense attempts to auto-assign a Gemini Enterprise seat for the requested project/location.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).SelfAssignLicense @0x143a2e980 pclntab_size=2208 conf=high
func (s *Server) SelfAssignLicense(ctx context.Context, req *connect.Request[lspb.SelfAssignLicenseRequest]) (*connect.Response[lspb.SelfAssignLicenseResponse], error) {
	if s.authPolicy.Blocked() {
		return connect.NewResponse(&lspb.SelfAssignLicenseResponse{
			Assigned:     false,
			ErrorMessage: s.authPolicy.BlockedMessage(),
		}), nil
	}
	if s.codeAssistClient == nil {
		return nil, connect.NewError(connect.CodeFailedPrecondition, fmt.Errorf("codeAssistClient is nil"))
	}

	var reqProject, reqLocation string
	if req != nil && req.Msg != nil {
		reqProject = req.Msg.GetProjectId()
		reqLocation = req.Msg.GetLocation()
	}
	proj, loc, err := s.authPolicy.Settings().CheckSeatAssignment(reqProject, reqLocation)
	if err != nil {
		return connect.NewResponse(&lspb.SelfAssignLicenseResponse{
			Assigned:     false,
			ErrorMessage: err.Error() + ".",
		}), nil
	}

	resp, err := s.codeAssistClient.SelfAssignLicense(ctx, proj, loc)
	if err != nil || resp == nil || resp.GetLicense() == nil {
		msg := fmt.Sprintf("No Gemini Enterprise license found or auto-assign disabled for project %s (%s).", proj, loc)
		if err != nil {
			if strings.Contains(err.Error(), "multi-region location") {
				msg = err.Error()
			} else {
				log.WarningContextf(ctx, "SelfAssignLicense failed for project %s (%s): %v", proj, loc, err)
			}
		}
		return connect.NewResponse(&lspb.SelfAssignLicenseResponse{
			Assigned:     false,
			ErrorMessage: msg,
		}), nil
	}

	lic := resp.GetLicense()
	return connect.NewResponse(&lspb.SelfAssignLicenseResponse{
		Assigned: true,
		License: &lspb.License{
			UserTier:        lic.GetUserTier(),
			TierDisplayName: lic.GetTierDisplayName(),
			ProjectId:       lic.GetProjectId(),
			Location:        lic.GetLocation(),
		},
	}), nil
}

// SearchGcpProjects searches GCP projects accessible to the authenticated user via CodeAssistClient.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).SearchGcpProjects @0x143a2f220 pclntab_size=704 conf=high
func (s *Server) SearchGcpProjects(ctx context.Context, req *connect.Request[lspb.SearchGcpProjectsRequest]) (*connect.Response[lspb.SearchGcpProjectsResponse], error) {
	if s.codeAssistClient == nil {
		return nil, connect.NewError(connect.CodeFailedPrecondition, fmt.Errorf("codeAssistClient is nil"))
	}
	var (
		query        string
		pageSize     int
		pageToken    string
		forceRefresh bool
	)
	if req != nil && req.Msg != nil {
		query = req.Msg.GetQuery()
		pageSize = int(req.Msg.GetPageSize())
		pageToken = req.Msg.GetPageToken()
		forceRefresh = req.Msg.GetForceRefresh()
	}
	resp, err := s.codeAssistClient.SearchGCPProjects(ctx, query, pageSize, pageToken, forceRefresh)
	if err != nil {
		code := connect.CodeInternal
		if errors.Is(err, constants.ErrNotLoggedIn) {
			code = connect.CodeUnauthenticated
		} else if c := connect.CodeOf(err); c != connect.CodeUnknown {
			code = c
		}
		return nil, connect.NewError(code, fmt.Errorf("failed to search GCP projects: %w", err))
	}
	return connect.NewResponse(resp), nil
}

// wrapSeatManagementError converts an *utils.HTTPError with status 403 into Connect PermissionDenied,
// and all other errors into Connect Internal.
// orig: google3/third_party/jetski/language_server/language_server.wrapSeatManagementError @0x143a9c380 pclntab_size=512 conf=high
func wrapSeatManagementError(err error) error {
	if err == nil {
		return nil
	}
	var httpErr *utils.HTTPError
	if errors.As(err, &httpErr) && httpErr.StatusCode == http.StatusForbidden {
		return connect.NewError(connect.CodePermissionDenied, errors.New(httpErr.Body))
	}
	return connect.NewError(connect.CodeInternal, err)
}

// GetUserStatus retrieves user status and plan info from the platform client.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).GetUserStatus @0x143a9c9e0 pclntab_size=320 conf=high
func (s *Server) GetUserStatus(ctx context.Context, _ *connect.Request[lspb.GetUserStatusRequest]) (*connect.Response[lspb.GetUserStatusResponse], error) {
	resp, err := s.platformClient.GetUserStatus(ctx, false)
	if err != nil {
		return nil, wrapSeatManagementError(err)
	}
	return connect.NewResponse(&lspb.GetUserStatusResponse{
		UserStatus: resp.GetUserStatus(),
		PlanInfo:   resp.GetPlanInfo(),
	}), nil
}

// GetLoadCodeAssist returns the cached or freshly fetched LoadCodeAssistResponse.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).GetLoadCodeAssist @0x143a9c720 pclntab_size=448 conf=high
func (s *Server) GetLoadCodeAssist(ctx context.Context, req *connect.Request[lspb.GetLoadCodeAssistRequest]) (*connect.Response[lspb.GetLoadCodeAssistResponse], error) {
	if s.codeAssistClient == nil {
		return nil, connect.NewError(connect.CodeFailedPrecondition, errors.New("code assist client is not initialized"))
	}
	forceRefresh := false
	if req != nil && req.Msg != nil {
		forceRefresh = req.Msg.GetForceRefresh()
	}
	resp, err := s.codeAssistClient.GetLoadCodeAssistResponse(ctx, forceRefresh)
	if err != nil {
		return nil, wrapSeatManagementError(err)
	}
	return connect.NewResponse(&lspb.GetLoadCodeAssistResponse{
		Response: resp,
	}), nil
}

// RetrieveUserQuotaSummary returns the user's model quota summary from Code Assist.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).RetrieveUserQuotaSummary @0x143a9ce80 pclntab_size=384 conf=high
func (s *Server) RetrieveUserQuotaSummary(ctx context.Context, req *connect.Request[lspb.RetrieveUserQuotaSummaryRequest]) (*connect.Response[lspb.RetrieveUserQuotaSummaryResponse], error) {
	if s.codeAssistClient == nil {
		return nil, connect.NewError(connect.CodeFailedPrecondition, errors.New("code assist client is not initialized"))
	}
	forceRefresh := false
	if req != nil && req.Msg != nil {
		forceRefresh = req.Msg.GetForceRefresh()
	}
	resp, err := s.codeAssistClient.RetrieveUserQuotaSummary(ctx, forceRefresh)
	if err != nil {
		return nil, wrapSeatManagementError(err)
	}
	return connect.NewResponse(&lspb.RetrieveUserQuotaSummaryResponse{
		Response: resp,
	}), nil
}

// ClaimBankedQuotaReset claims a banked quota reset via Code Assist.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).ClaimBankedQuotaReset @0x143a9d000 pclntab_size=416 conf=high
func (s *Server) ClaimBankedQuotaReset(ctx context.Context, req *connect.Request[lspb.ClaimBankedQuotaResetRequest]) (*connect.Response[lspb.ClaimBankedQuotaResetResponse], error) {
	if s.codeAssistClient == nil {
		return nil, connect.NewError(connect.CodeFailedPrecondition, errors.New("code assist client is not initialized"))
	}
	var resetID, requestID string
	if req != nil && req.Msg != nil {
		resetID = req.Msg.GetResetId()
		requestID = req.Msg.GetRequestId()
	}
	resp, err := s.codeAssistClient.ClaimBankedQuotaReset(ctx, resetID, requestID)
	if err != nil {
		return nil, wrapSeatManagementError(err)
	}
	return connect.NewResponse(&lspb.ClaimBankedQuotaResetResponse{
		Response: resp,
	}), nil
}

// cliSessionAuthResult synthesizes an AuthResult for CLI-owned auth sessions (non-Hub mode).
// orig: google3/third_party/jetski/language_server/language_server.(*Server).cliSessionAuthResult @0x143a2f600 pclntab_size=544 conf=high
func (s *Server) cliSessionAuthResult(ctx context.Context) *lspb.AuthResult {
	if s.config == nil || !s.config.CLI || s.config.AntigravityHub {
		return nil
	}
	cliProvider, ok := s.authProvider.(*codeassistclient.CLIAuthProvider)
	if !ok || cliProvider == nil {
		return nil
	}
	if !cliProvider.HasToken() {
		return &lspb.AuthResult{
			HasValidAuth: false,
			UiMessage:    "Sign in from the CLI session that started remote control.",
		}
	}
	method := cliProvider.GetAuthMethod()
	project, _ := cliProvider.GetCAICProject(ctx)
	location, _ := cliProvider.GetGCPLocation(ctx)
	return &lspb.AuthResult{
		HasValidAuth: true,
		IsGcpTos:     method == "gcp" || method == "adc",
		ProjectId:    project,
		Location:     location,
		WifProvider:  cliProvider.GetWIFProvider(),
	}
}

// nonInteractiveAuthResult resolves AuthResult for CLI or HostBridge non-interactive auth modes.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).nonInteractiveAuthResult @0x143a2f820 pclntab_size=288 conf=high
func (s *Server) nonInteractiveAuthResult(ctx context.Context) *lspb.AuthResult {
	if res := s.cliSessionAuthResult(ctx); res != nil {
		return res
	}
	if hostProvider, ok := s.authProvider.(*codeassistclient.HostAuthProvider); ok && hostProvider != nil {
		tokInfo, err := hostProvider.GetOAuthTokenInfo(ctx)
		if err != nil || tokInfo == nil || tokInfo.GetAccessToken() == "" {
			return &lspb.AuthResult{HasValidAuth: false}
		}
		return &lspb.AuthResult{
			HasValidAuth: true,
			IsGcpTos:     tokInfo.GetIsGcpTos(),
		}
	}
	return nil
}

// checkUIBootstrapAuth validates the UI bootstrap header (X-Codeium-UI-Token) or port-scoped session cookie.
// orig: google3/third_party/jetski/language_server/language_server.checkUIBootstrapAuth @0x143ab8600 pclntab_size=864 conf=high
func checkUIBootstrapAuth(w http.ResponseWriter, r *http.Request, expectedToken string) bool {
	if expectedToken == "" {
		return true
	}
	cookieName := "agy_ui_session"
	if _, port, err := net.SplitHostPort(r.Host); err == nil && port != "" {
		cookieName = "agy_ui_session_" + port
	}

	if hdr := r.Header.Get("X-Codeium-UI-Token"); hdr != "" {
		if subtle.ConstantTimeCompare([]byte(hdr), []byte(expectedToken)) == 1 {
			http.SetCookie(w, &http.Cookie{
				Name:     cookieName,
				Value:    expectedToken,
				Path:     "/",
				HttpOnly: true,
				SameSite: http.SameSiteStrictMode,
			})
			return true
		}
	}

	if c, err := r.Cookie(cookieName); err == nil {
		if subtle.ConstantTimeCompare([]byte(c.Value), []byte(expectedToken)) == 1 {
			return true
		}
	}

	http.Error(w, "Unauthorized", http.StatusUnauthorized)
	return false
}

// isAuthComplete reports whether the active authProvider resolves to a non-empty auth mode without error.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).isAuthComplete @0x143acbd80 pclntab_size=160 conf=high
func (s *Server) isAuthComplete(ctx context.Context) bool {
	ap := s.authProvider
	if ap == nil && s.codeAssistClient != nil {
		if p, ok := any(s.codeAssistClient).(interface{ AuthProvider() codeassistclient.AuthProvider }); ok {
			ap = p.AuthProvider()
		}
	}
	if ap == nil {
		return true
	}
	mode, err := ap.ResolveAuthMode(ctx)
	return err == nil && mode != ""
}

// normalizeAllowedOrigin parses and canonicalizes an HTTP(S) origin string to "scheme://host".
// orig: google3/third_party/jetski/language_server/language_server.normalizeAllowedOrigin @0x1439edba0 pclntab_size=352 conf=high
func normalizeAllowedOrigin(raw string) (string, bool) {
	trimmed := strings.TrimSpace(raw)
	if trimmed == "" {
		return "", false
	}
	u, err := url.Parse(trimmed)
	if err != nil || u.Scheme == "" || u.Host == "" {
		return "", false
	}
	if u.Path != "" && u.Path != "/" {
		return "", false
	}
	if u.RawQuery != "" || u.Fragment != "" || u.User != nil {
		return "", false
	}
	scheme := strings.ToLower(u.Scheme)
	if scheme != "http" && scheme != "https" {
		return "", false
	}
	return scheme + "://" + strings.ToLower(u.Host), true
}

// matchesBoundServerOrigin checks whether origin matches one of the server's bound loopback HTTP/HTTPS ports
// or an explicitly allowed ingress origin.
// orig: google3/third_party/jetski/language_server/language_server.matchesBoundServerOrigin @0x1439edf40 pclntab_size=1056 conf=high
func matchesBoundServerOrigin(origin string, httpPort, httpsPort int, allowedIngressOrigins []string) bool {
	if httpPort > 0 {
		suffix := fmt.Sprintf(":%d", httpPort)
		if origin == "http://127.0.0.1"+suffix ||
			origin == "http://localhost"+suffix ||
			origin == "http://[::1]"+suffix {
			return true
		}
	}
	if httpsPort > 0 {
		suffix := fmt.Sprintf(":%d", httpsPort)
		if origin == "https://127.0.0.1"+suffix ||
			origin == "https://localhost"+suffix ||
			origin == "https://[::1]"+suffix {
			return true
		}
	}
	for _, allowed := range allowedIngressOrigins {
		if strings.EqualFold(origin, allowed) {
			return true
		}
	}
	return false
}

// allowDynamicOrigin registers a normalized origin and its host in the server's dynamic allowlists.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).allowDynamicOrigin @0x1439edd00 pclntab_size=256 conf=high
func (s *Server) allowDynamicOrigin(origin string) {
	norm, ok := normalizeAllowedOrigin(origin)
	if !ok {
		return
	}
	s.dynamicAllowedOrigins.Store(norm, struct{}{})
	if u, err := url.Parse(norm); err == nil && u.Host != "" {
		s.dynamicAllowedHosts.Store(strings.ToLower(u.Host), struct{}{})
	}
}

// isDynamicAllowedOrigin reports whether origin was dynamically allowed via /mint.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).isDynamicAllowedOrigin @0x1439ede00 pclntab_size=160 conf=high
func (s *Server) isDynamicAllowedOrigin(origin string) bool {
	_, ok := s.dynamicAllowedOrigins.Load(strings.ToLower(origin))
	return ok
}

// initRemoteAuthOriginChecker initializes the lazy remote auth origin checker once.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).initRemoteAuthOriginChecker @0x1439ee360 pclntab_size=96 conf=high
func (s *Server) initRemoteAuthOriginChecker() {
	s.remoteAuthOriginOnce.Do(func() {
		if s.remoteAuthOriginChecker != nil {
			return
		}
		var allowed []string
		if s.config != nil {
			allowed = s.config.AllowedIngressOrigins
		}
		s.remoteAuthOriginChecker = func(_ *http.Request, origin string) bool {
			return matchesBoundServerOrigin(origin, s.httpPort, s.httpsPort, allowed)
		}
	})
}

// checkRemoteAuthOrigin evaluates the remote auth origin checker if configured.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).checkRemoteAuthOrigin @0x1439ee3c0 pclntab_size=128 conf=high
func (s *Server) checkRemoteAuthOrigin(r *http.Request, origin string) bool {
	s.initRemoteAuthOriginChecker()
	if s.remoteAuthOriginChecker == nil {
		return false
	}
	return s.remoteAuthOriginChecker(r, origin)
}

// isAllowedAuthOrigin validates the Origin header on UI auth/mint endpoints, rejecting VS Code webview
// and file origins and checking dynamic, remote, bound-port, and fallback origin checkers.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).isAllowedAuthOrigin @0x1439ee440 pclntab_size=416 conf=high
func (s *Server) isAllowedAuthOrigin(r *http.Request, origin string) bool {
	if origin == "" || s.originChecker == nil {
		return false
	}
	lower := strings.ToLower(origin)
	if strings.HasPrefix(lower, "vscode-webview://") || strings.HasPrefix(lower, "vscode-file://") {
		return false
	}
	if s.isDynamicAllowedOrigin(origin) {
		return true
	}
	if cfg := s.config; cfg != nil && !cfg.DevMode {
		if cfg.RemoteAccessible || cfg.ServeHubOverAutobahn || cfg.CDE {
			return s.checkRemoteAuthOrigin(r, origin)
		}
		if s.httpPort > 0 || s.httpsPort > 0 {
			return matchesBoundServerOrigin(origin, s.httpPort, s.httpsPort, cfg.AllowedIngressOrigins)
		}
	}
	return s.originChecker(origin)
}

// NewBootstrapTokenManager creates a BootstrapTokenManager with the given TTL (defaulting to 5m).
func NewBootstrapTokenManager(ttl time.Duration) *BootstrapTokenManager {
	if ttl <= 0 {
		ttl = defaultBootstrapTokenTTL
	}
	return &BootstrapTokenManager{
		tokens: make(map[[32]byte]bootstrapTokenEntry),
		ttl:    ttl,
	}
}

// randomHexToken generates a 32-byte cryptographically random hex string.
func randomHexToken() (string, error) {
	var b [32]byte
	if _, err := rand.Read(b[:]); err != nil {
		return "", err
	}
	return hex.EncodeToString(b[:]), nil
}

// GenerateToken generates and registers a one-time bootstrap token.
// orig: google3/third_party/jetski/language_server/language_server.(*BootstrapTokenManager).GenerateToken @0x1439ee6e0 pclntab_size=128 conf=high
func (m *BootstrapTokenManager) GenerateToken() (string, error) {
	tok, err := randomHexToken()
	if err != nil {
		return "", err
	}
	m.register(tok, true)
	return tok, nil
}

// GeneratePersistentToken generates and registers a non-expiring reusable bootstrap token.
// orig: google3/third_party/jetski/language_server/language_server.(*BootstrapTokenManager).GeneratePersistentToken @0x1439ee760 pclntab_size=128 conf=high
func (m *BootstrapTokenManager) GeneratePersistentToken() (string, error) {
	tok, err := randomHexToken()
	if err != nil {
		return "", err
	}
	m.register(tok, false)
	return tok, nil
}

// RegisterToken registers a caller-supplied one-time bootstrap token.
// orig: google3/third_party/jetski/language_server/language_server.(*BootstrapTokenManager).RegisterToken @0x1439ee7e0 pclntab_size=96 conf=high
func (m *BootstrapTokenManager) RegisterToken(token string) {
	m.register(token, true)
}

// RegisterPersistentToken registers a caller-supplied persistent bootstrap token.
// orig: google3/third_party/jetski/language_server/language_server.(*BootstrapTokenManager).RegisterPersistentToken @0x1439ee840 pclntab_size=96 conf=high
func (m *BootstrapTokenManager) RegisterPersistentToken(token string) {
	m.register(token, false)
}

// register hashes token with SHA-256, cleans expired entries, evicts oldest one-time token if full, and stores it.
// orig: google3/third_party/jetski/language_server/language_server.(*BootstrapTokenManager).register @0x1439ee8a0 pclntab_size=544 conf=high
func (m *BootstrapTokenManager) register(token string, oneTime bool) {
	if token == "" {
		return
	}
	sum := sha256.Sum256([]byte(token))
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.tokens == nil {
		m.tokens = make(map[[32]byte]bootstrapTokenEntry)
	}
	m.cleanupExpiredLocked()
	var exp time.Time
	if oneTime {
		if existing, ok := m.tokens[sum]; !ok || !existing.oneTime {
			m.evictOldestOneTimeIfFullLocked()
		}
		exp = time.Now().Add(m.ttl)
	}
	m.tokens[sum] = bootstrapTokenEntry{
		expiresAt: exp,
		oneTime:   oneTime,
	}
}

// ValidateAndBurn verifies a bootstrap token, burning it if one-time.
// orig: google3/third_party/jetski/language_server/language_server.(*BootstrapTokenManager).ValidateAndBurn @0x1439eeac0 pclntab_size=416 conf=high
func (m *BootstrapTokenManager) ValidateAndBurn(token string) bool {
	if token == "" {
		return false
	}
	sum := sha256.Sum256([]byte(token))
	m.mu.Lock()
	defer m.mu.Unlock()
	m.cleanupExpiredLocked()
	entry, ok := m.tokens[sum]
	if !ok {
		return false
	}
	if entry.oneTime {
		delete(m.tokens, sum)
	}
	return true
}

// cleanupExpiredLocked deletes all expired one-time tokens. Caller must hold m.mu.
// orig: google3/third_party/jetski/language_server/language_server.(*BootstrapTokenManager).cleanupExpiredLocked @0x1439eec60 pclntab_size=288 conf=high
func (m *BootstrapTokenManager) cleanupExpiredLocked() {
	now := time.Now()
	for k, e := range m.tokens {
		if e.oneTime && !e.expiresAt.IsZero() && now.After(e.expiresAt) {
			delete(m.tokens, k)
		}
	}
}

// evictOldestOneTimeIfFullLocked enforces the 64-entry cap on one-time tokens by evicting the oldest one.
// orig: google3/third_party/jetski/language_server/language_server.(*BootstrapTokenManager).evictOldestOneTimeIfFullLocked @0x1439eed80 pclntab_size=544 conf=high
func (m *BootstrapTokenManager) evictOldestOneTimeIfFullLocked() {
	count := 0
	var oldestKey [32]byte
	var oldestTime time.Time
	hasOldest := false
	for k, e := range m.tokens {
		if !e.oneTime {
			continue
		}
		count++
		if !hasOldest || e.expiresAt.Before(oldestTime) {
			oldestKey = k
			oldestTime = e.expiresAt
			hasOldest = true
		}
	}
	if count >= maxOneTimeBootstrapTokens && hasOldest {
		delete(m.tokens, oldestKey)
	}
}

// authHandlerFor returns the HTTP handler that exchanges a bootstrapToken for the CSRF sessionToken.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).authHandlerFor.func1 @0x143aedaa0 pclntab_size=1056 conf=high
func (s *Server) authHandlerFor(csrfToken string) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			http.Error(w, "Method Not Allowed", http.StatusMethodNotAllowed)
			return
		}
		if !s.isAllowedAuthOrigin(r, r.Header.Get("Origin")) {
			http.Error(w, "Forbidden Origin", http.StatusForbidden)
			return
		}
		r.Body = http.MaxBytesReader(w, r.Body, 64<<10)
		var body struct {
			BootstrapToken string `json:"bootstrapToken"`
		}
		if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
			http.Error(w, "Bad Request", http.StatusBadRequest)
			return
		}
		sessionToken := csrfToken
		if sessionToken == "" && s.config != nil {
			sessionToken = s.config.CsrfToken
		}
		if sessionToken == "" {
			http.Error(w, "Internal Server Error", http.StatusInternalServerError)
			return
		}
		if s.bootstrapTokenManager == nil || !s.bootstrapTokenManager.ValidateAndBurn(body.BootstrapToken) {
			http.Error(w, "Unauthorized", http.StatusUnauthorized)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.Header().Set("Cache-Control", "no-store")
		_ = json.NewEncoder(w).Encode(struct {
			SessionToken string `json:"sessionToken"`
		}{SessionToken: sessionToken})
	}
}

// authMintHandlerFor returns the HTTP handler that mints a one-time bootstrapToken (and optionally registers
// a dynamic allowedOrigin) when authenticated with x-codeium-csrf-token.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).authMintHandlerFor.func1 @0x143aed480 pclntab_size=1568 conf=high
func (s *Server) authMintHandlerFor(csrfToken string) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			http.Error(w, "Method Not Allowed", http.StatusMethodNotAllowed)
			return
		}
		if origin := r.Header.Get("Origin"); origin != "" && !s.isAllowedAuthOrigin(r, origin) {
			http.Error(w, "Forbidden Origin", http.StatusForbidden)
			return
		}
		expected := csrfToken
		if expected == "" && s.config != nil {
			expected = s.config.CsrfToken
		}
		if expected == "" || s.bootstrapTokenManager == nil {
			http.Error(w, "Internal Server Error", http.StatusInternalServerError)
			return
		}
		provided := r.Header.Get("x-codeium-csrf-token")
		expHash := sha256.Sum256([]byte(expected))
		gotHash := sha256.Sum256([]byte(provided))
		if subtle.ConstantTimeCompare(gotHash[:], expHash[:]) != 1 {
			http.Error(w, "Unauthorized", http.StatusUnauthorized)
			return
		}

		r.Body = http.MaxBytesReader(w, r.Body, 64<<10)
		var body struct {
			AllowedOrigin string `json:"allowedOrigin"`
		}
		if err := json.NewDecoder(r.Body).Decode(&body); err != nil && !errors.Is(err, io.EOF) {
			http.Error(w, "Bad Request", http.StatusBadRequest)
			return
		}
		if body.AllowedOrigin != "" {
			norm, ok := normalizeAllowedOrigin(body.AllowedOrigin)
			if !ok {
				http.Error(w, "Bad Request", http.StatusBadRequest)
				return
			}
			s.allowDynamicOrigin(norm)
		}

		tok, err := s.bootstrapTokenManager.GenerateToken()
		if err != nil {
			http.Error(w, "Internal Server Error", http.StatusInternalServerError)
			return
		}
		s.hostMintedBootstrapToken.Store(true)
		w.Header().Set("Content-Type", "application/json")
		w.Header().Set("Cache-Control", "no-store")
		_ = json.NewEncoder(w).Encode(struct {
			BootstrapToken string `json:"bootstrapToken"`
		}{BootstrapToken: tok})
	}
}

// stopConversationMemoryMonitorOnLogout cancels and drains the conversation memory monitor goroutine.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).stopConversationMemoryMonitorOnLogout @0x1439fb040 pclntab_size=256 conf=high
func (s *Server) stopConversationMemoryMonitorOnLogout() {
	s.memoryMonitorMu.Lock()
	cancel := s.memoryMonitorCancel
	done := s.memoryMonitorDone
	s.memoryMonitorCancel = nil
	s.memoryMonitorDone = nil
	s.memoryMonitorMu.Unlock()
	if cancel != nil {
		cancel()
	}
	if done != nil {
		<-done
	}
}

// stopRemotePluginSyncOnLogout cancels in-flight remote plugin sync tasks and resets the reconciler.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).stopRemotePluginSyncOnLogout @0x143a13420 pclntab_size=192 conf=high
func (s *Server) stopRemotePluginSyncOnLogout() {
	s.remotePluginSyncMu.Lock()
	cancels := make([]context.CancelFunc, 0, len(s.remotePluginSyncCancels)+1)
	if s.remotePluginSyncWatchCancel != nil {
		cancels = append(cancels, s.remotePluginSyncWatchCancel)
		s.remotePluginSyncWatchCancel = nil
	}
	for id, cancel := range s.remotePluginSyncCancels {
		cancels = append(cancels, cancel)
		delete(s.remotePluginSyncCancels, id)
	}
	reconciler := s.remotePluginSync
	s.remotePluginSyncMu.Unlock()
	for _, cancel := range cancels {
		cancel()
	}
	if reconciler != nil {
		reconciler.Reset()
	}
}

// stopProfilerOnLogout cancels and stops the background profiler if active.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).stopProfilerOnLogout @0x143aca660 pclntab_size=288 conf=high
func (s *Server) stopProfilerOnLogout() {
	s.profilerMu.Lock()
	cancel := s.profilerCancel
	prof := s.profiler
	s.profilerCancel = nil
	s.profiler = nil
	s.profilerMu.Unlock()
	if cancel != nil {
		cancel()
	}
	if prof != nil {
		prof.Stop()
	}
}

// stopRemoteControlConnectionAfterLogout stops the active remote control tunnel connection on logout.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).stopRemoteControlConnectionAfterLogout @0x143acfa40 pclntab_size=160 conf=high
func (s *Server) stopRemoteControlConnectionAfterLogout() {
	s.remoteControlMu.Lock()
	cancel := s.remoteControlCancel
	done := s.remoteControlDone
	s.remoteControlCancel = nil
	s.remoteControlDone = nil
	s.remoteControlSessionActive.Store(false)
	s.remoteControlMu.Unlock()
	if cancel != nil {
		cancel()
	}
	if done != nil {
		<-done
	}
}

func (s *Server) postAuthContext(reqCtx context.Context) context.Context {
	if s.ctx != nil {
		return s.ctx
	}
	if reqCtx != nil {
		return context.WithoutCancel(reqCtx)
	}
	return context.Background()
}

// startBootPostAuthInit launches postAuthInit asynchronously during server boot under postAuthWG.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).startBootPostAuthInit @0x143aca400 pclntab_size=384 conf=high
func (s *Server) startBootPostAuthInit(ctx context.Context) {
	s.postAuthInitMu.Lock()
	if s.postAuthClosed {
		s.postAuthInitMu.Unlock()
		return
	}
	bootCtx, cancel := context.WithCancel(ctx)
	s.postAuthCancel = cancel
	s.postAuthWG.Add(1)
	s.postAuthInitMu.Unlock()

	go func() {
		defer s.postAuthWG.Done()
		defer cancel()
		s.postAuthInit(bootCtx, true)
	}()
}

// cancelInFlightPostAuthInit bumps the logout sequence counter and cancels any running postAuthInit context.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).cancelInFlightPostAuthInit @0x143aca580 pclntab_size=224 conf=high
func (s *Server) cancelInFlightPostAuthInit() {
	s.postAuthLogoutSeq.Add(1)
	s.postAuthInitMu.Lock()
	bootCancel := s.postAuthCancel
	s.postAuthCancel = nil
	s.postAuthInitMu.Unlock()
	if bootCancel != nil {
		bootCancel()
	}

	s.postAuthRunMu.Lock()
	runCancel := s.postAuthRunCancel
	s.postAuthRunCancel = nil
	s.postAuthRunMu.Unlock()
	if runCancel != nil {
		runCancel()
	}
}

// cancelAndDrainPostAuthInit cancels in-flight post-auth initialization and stops logout-sensitive background tasks.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).cancelAndDrainPostAuthInit @0x143aca780 pclntab_size=224 conf=high
func (s *Server) cancelAndDrainPostAuthInit() {
	s.cancelInFlightPostAuthInit()
	s.stopProfilerOnLogout()
	s.stopConversationMemoryMonitorOnLogout()
	s.stopRemotePluginSyncOnLogout()
}

// postAuthInit refreshes Mendel experiments, runs post-auth migrations, and starts auth-dependent
// watchers/plugins once authentication is complete.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).postAuthInit @0x143aca860 pclntab_size=5056 conf=high
func (s *Server) postAuthInit(ctx context.Context, fromBoot bool) {
	if s.postAuthStopped.Load() {
		log.InfoContextf(ctx, "Skipping post-auth initialization")
		return
	}
	seq := s.postAuthLogoutSeq.Load()
	runCtx, cancel := context.WithCancel(ctx)

	s.postAuthRunMu.Lock()
	if s.postAuthRunCancel != nil {
		s.postAuthRunCancel()
	}
	s.postAuthRunSeq++
	myRunSeq := s.postAuthRunSeq
	s.postAuthRunCancel = cancel
	s.postAuthRunMu.Unlock()
	defer func() {
		cancel()
		s.postAuthRunMu.Lock()
		if s.postAuthRunSeq == myRunSeq {
			s.postAuthRunCancel = nil
		}
		s.postAuthRunMu.Unlock()
	}()

	log.InfoContextf(runCtx, "Auth succeeded, refreshing features and managers")
	start := time.Now()
	if s.mendelStateCache != nil {
		pollCtx, endRegion := tracing.Region(runCtx, "poll mendel state")
		waitTimeout := s.mendelFlagsLoadWaitTimeout
		if waitTimeout <= 0 {
			waitTimeout = 10 * time.Second
		}
		tCtx, tCancel := context.WithTimeout(pollCtx, waitTimeout)
		if fromBoot {
			_ = s.mendelStateCache.WaitForReady(tCtx)
		} else {
			s.mendelStateCache.Poll(tCtx)
		}
		tCancel()
		endRegion()
	}
	log.InfoContextf(runCtx, "State refresh took %dms", time.Since(start).Milliseconds())

	if runCtx.Err() != nil || s.postAuthLogoutSeq.Load() != seq || !s.isAuthComplete(runCtx) {
		return
	}

	s.watchPluginMcpAuthFlags()
	s.initRemoteMcpOAuth()

	if s.migrationsManager != nil {
		migCtx, endMig := tracing.Region(runCtx, "run post-auth migrations")
		_ = s.migrationsManager.RunMigrations(migCtx)
		endMig()
	}

	if s.onPostAuthHook != nil {
		s.onPostAuthHook(runCtx, fromBoot)
	}
}

// handleUpstreamClearcutForwarding proxies Clearcut visual-element telemetry batches upstream
// to https://play.googleapis.com/log with the user's OAuth bearer token.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).handleUpstreamClearcutForwarding @0x1439eefa0 pclntab_size=3392 conf=high
func (s *Server) handleUpstreamClearcutForwarding(w http.ResponseWriter, r *http.Request, body []byte) {
	ctx, cancel := context.WithTimeout(r.Context(), upstreamClearcutTimeout)
	defer cancel()

	upstreamReq, err := http.NewRequestWithContext(ctx, http.MethodPost, upstreamClearcutURL, bytes.NewReader(body))
	if err != nil {
		log.ErrorContextf(ctx, "clearcut_proxy: failed to build upstream request: %v", err)
		http.Error(w, fmt.Sprintf("failed to build upstream request: %v", err), http.StatusInternalServerError)
		return
	}
	for _, h := range clearcutForwardedHeaders {
		if v := r.Header.Get(h); v != "" {
			upstreamReq.Header.Set(h, v)
		}
	}
	if upstreamReq.Header.Get("Content-Type") == "" {
		upstreamReq.Header.Set("Content-Type", "application/octet-stream")
	}

	if s.codeAssistClient == nil {
		log.ErrorContextf(ctx, "clearcut_proxy: no code assist client, dropping VE event")
		http.Error(w, "auth unavailable", http.StatusForbidden)
		return
	}
	tok, err := s.codeAssistClient.GetOAuthToken(ctx)
	if err != nil || tok == nil || tok.AccessToken == "" {
		log.ErrorContextf(ctx, "clearcut_proxy: no OAuth token, dropping VE event: %v", err)
		http.Error(w, "auth unavailable", http.StatusForbidden)
		return
	}
	upstreamReq.Header.Set("Authorization", "Bearer "+tok.AccessToken)

	client := s.httpClient
	if client == nil {
		client = http.DefaultClient
	}
	resp, err := client.Do(upstreamReq)
	if err != nil {
		log.ErrorContextf(ctx, "clearcut_proxy: upstream request failed: %v", err)
		http.Error(w, "upstream request failed", http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()

	if resp.StatusCode < http.StatusOK || resp.StatusCode >= http.StatusMultipleChoices {
		log.WarningContextf(ctx, "clearcut_proxy: upstream Clearcut returned %d", resp.StatusCode)
	}
	if ct := resp.Header.Get("Content-Type"); ct != "" {
		w.Header().Set("Content-Type", ct)
	}
	w.WriteHeader(resp.StatusCode)
	if _, err := io.Copy(w, resp.Body); err != nil {
		log.ErrorContextf(ctx, "clearcut_proxy: failed to relay response body: %v", err)
	}
}

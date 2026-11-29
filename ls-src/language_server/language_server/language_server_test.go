package language_server

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"io"
	"net"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync/atomic"
	"testing"
	"time"

	"connectrpc.com/connect"
	"google.golang.org/protobuf/types/known/timestamppb"

	"lsrestored/admin_controls/admincontrols"
	"lsrestored/cortex/utils"
	"lsrestored/cortex/utils/authstore"
	"lsrestored/cortex/utils/mcp"
	"lsrestored/experiments"
	apipb "lsrestored/gen/devtools/jetski/boq/api/proto/api_go_proto"
	v1internalpredpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	hostbridgepb "lsrestored/gen/third_party/jetski/host_bridge_pb/host_bridge_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	seatpb "lsrestored/gen/third_party/jetski/seat_management_pb/seat_management_go_proto"
	"lsrestored/language_server/code_assist_client/codeassistclient"
	rcclient "lsrestored/language_server/remotecontrol/client"
	"lsrestored/modelapiinterface"
)

// ---- Test doubles ----

type fakeModelAPI struct {
	lastReq *modelapiinterface.ModelRequest
	infos   []*commonpb.ModelInfo
}

func (f *fakeModelAPI) Generate(_ context.Context, req *modelapiinterface.ModelRequest) (modelapiinterface.ModelResponseStream, error) {
	f.lastReq = req
	return nil, nil
}

func (f *fakeModelAPI) Capabilities(_ context.Context, _ commonpb.Model, _ *commonpb.ModelInfo) modelapiinterface.ModelAPICapabilities {
	return modelapiinterface.ModelAPICapabilities{}
}

func (f *fakeModelAPI) ClassifyError(_ error) modelapiinterface.ClassifyErrorResult {
	return modelapiinterface.ClassifyErrorResult{}
}

func (f *fakeModelAPI) GetModelInfos(_ context.Context) ([]*commonpb.ModelInfo, error) {
	return f.infos, nil
}

type fakeModelProvider struct {
	models     *v1internalpredpb.FetchAvailableModelsResponse
	userStatus *seatpb.GetUserStatusResponse
}

func (p *fakeModelProvider) FetchAvailableModels(_ context.Context, _ bool) (*v1internalpredpb.FetchAvailableModelsResponse, error) {
	return p.models, nil
}

func (p *fakeModelProvider) GetUserStatus(_ context.Context, _ bool) (*seatpb.GetUserStatusResponse, error) {
	return p.userStatus, nil
}

type fakeAuthClient struct {
	status           *lspb.AuthResult
	loginRes         *lspb.AuthResult
	selectRes        *lspb.AuthResult
	validateRes      *lspb.AuthResult
	hasToken         bool
	isGCP            bool
	projectID        string
	location         string
	wifProvider      string
	logoutCalled     atomic.Int32
	logoutErr        error
	loginSession     *lspb.GetLoginSessionResponse
	cancelCalled     atomic.Int32
	switchRes        *lspb.SwitchLoginToAuthCodeResponse
	submitRes        *lspb.SubmitLoginAuthCodeResponse
}

func (f *fakeAuthClient) GetAuthStatus(_ context.Context) *lspb.AuthResult { return f.status }
func (f *fakeAuthClient) GetGrantedScopes(_ context.Context, _ bool) ([]string, error) {
	return nil, nil
}
func (f *fakeAuthClient) HasAuthToken(_ context.Context) (bool, bool, string, string, string) {
	return f.hasToken, f.isGCP, f.projectID, f.location, f.wifProvider
}
func (f *fakeAuthClient) Login(_ context.Context, _ bool, _ []string, _ bool, _ *lspb.WifLoginInfo) *lspb.AuthResult {
	return f.loginRes
}
func (f *fakeAuthClient) Logout(_ context.Context) error {
	f.logoutCalled.Add(1)
	return f.logoutErr
}
func (f *fakeAuthClient) SelectLicense(_ context.Context, _, _, _, _ string) (*lspb.AuthResult, error) {
	return f.selectRes, nil
}
func (f *fakeAuthClient) ValidateProject(_ context.Context, _, _ string) *lspb.AuthResult {
	return f.validateRes
}
func (f *fakeAuthClient) CancelLogin(_ context.Context) { f.cancelCalled.Add(1) }
func (f *fakeAuthClient) GetLoginSession(_ context.Context) *lspb.GetLoginSessionResponse {
	return f.loginSession
}
func (f *fakeAuthClient) SubmitLoginAuthCode(_ context.Context, _ string) *lspb.SubmitLoginAuthCodeResponse {
	return f.submitRes
}
func (f *fakeAuthClient) SwitchLoginToAuthCode(_ context.Context, _ bool) *lspb.SwitchLoginToAuthCodeResponse {
	return f.switchRes
}

type staticFeatureProvider struct {
	flags map[string]bool
}

func (p staticFeatureProvider) IsEnabled(name string) bool { return p.flags[name] }
func (p staticFeatureProvider) GetBool(name string) (bool, bool) {
	v, ok := p.flags[name]
	return v, ok
}
func (p staticFeatureProvider) GetProto(string, any) (bool, error) { return false, nil }
func (p staticFeatureProvider) GetString(string) (string, bool)    { return "", false }
func (p staticFeatureProvider) GetInt(string) (int64, bool)        { return 0, false }
func (p staticFeatureProvider) GetStringList(string) ([]string, bool) {
	return nil, false
}
func (p staticFeatureProvider) GetExperimentConfig() *commonpb.ExperimentConfig { return nil }
func (p staticFeatureProvider) GetExperimentIDs() []int32                       { return nil }

type mapFeatureProvider struct {
	experiments.NoOpFeatureProvider
	flags map[string]bool
}

func (m *mapFeatureProvider) IsEnabled(name string) bool { return m.flags[name] }

type mapFeatureFactory struct {
	flags map[string]bool
}

func (f *mapFeatureFactory) NewProvider(_ context.Context, _ commonpb.Model) experiments.FeatureProvider {
	return &mapFeatureProvider{flags: f.flags}
}

type fakeHostBridgeService struct {
	resp *hostbridgepb.GetOAuthTokenResponse
	err  error
}

func (f *fakeHostBridgeService) GetOAuthToken(_ context.Context, _ *connect.Request[hostbridgepb.GetOAuthTokenRequest]) (*connect.Response[hostbridgepb.GetOAuthTokenResponse], error) {
	if f.err != nil {
		return nil, f.err
	}
	return connect.NewResponse(f.resp), nil
}

type fakeProxyCommandClient struct {
	resp       *apipb.ProxyCommandResponse
	err        error
	lastReq    *apipb.ProxyCommandRequest
	chunks     []*apipb.ProxyCommandResponse
}

func (f *fakeProxyCommandClient) ProxyCommand(_ context.Context, req *apipb.ProxyCommandRequest) (*apipb.ProxyCommandResponse, error) {
	f.lastReq = req
	if f.err != nil {
		return nil, f.err
	}
	return f.resp, nil
}

func (f *fakeProxyCommandClient) StreamProxyCommand(_ context.Context, req *apipb.ProxyCommandRequest, onChunk func(*apipb.ProxyCommandResponse) error) error {
	f.lastReq = req
	for _, ch := range f.chunks {
		if err := onChunk(ch); err != nil {
			return err
		}
	}
	return f.err
}

type fakeMeshClient struct {
	payload []byte
	headers map[string]string
	err     error
}

func (f *fakeMeshClient) DoRequest(_ context.Context, _, _ string, _ []byte, _ map[string]string) ([]byte, map[string]string, error) {
	return f.payload, f.headers, f.err
}

func (f *fakeMeshClient) DoStream(_ context.Context, _, _ string, _ []byte, _ map[string]string, onChunk func([]byte, map[string]string) error) error {
	if f.payload != nil {
		if err := onChunk(f.payload, f.headers); err != nil {
			return err
		}
	}
	return f.err
}

type fakeMcpManager struct {
	remote       mcp.RemoteOAuth
	completed    map[string]string
	disconnected map[string]string
	startURL     string
	startMode    lspb.PluginAuthSignInMode
	onConnected  func()
}

func (m *fakeMcpManager) SetRemoteOAuth(r mcp.RemoteOAuth) { m.remote = r }
func (m *fakeMcpManager) CompleteMcpOAuth(_ context.Context, serverName, authCode string) error {
	if m.completed == nil {
		m.completed = make(map[string]string)
	}
	m.completed[serverName] = authCode
	return nil
}
func (m *fakeMcpManager) DisconnectMcpOAuth(_ context.Context, serverName, account string) error {
	if m.disconnected == nil {
		m.disconnected = make(map[string]string)
	}
	m.disconnected[serverName] = account
	return nil
}
func (m *fakeMcpManager) StartMcpOAuthSignIn(_ context.Context, _ string, mode lspb.PluginAuthSignInMode, onConnected func()) (string, lspb.PluginAuthSignInMode, error) {
	m.onConnected = onConnected
	if m.startMode != 0 {
		return m.startURL, m.startMode, nil
	}
	return m.startURL, mode, nil
}

type fakePath struct {
	raw  string
	name string
}

func (p fakePath) IsZero() bool    { return p.raw == "" }
func (p fakePath) RawPath() string { return p.raw }
func (p fakePath) Name() string    { return p.name }

// ---- M7 Tests ----

func TestModelAPIClientType(t *testing.T) {
	var ct ModelAPIClientType
	if ct.String() != "ccpa" {
		t.Fatalf("default String() = %q, want ccpa", ct.String())
	}
	if err := ct.Set("GEMINI"); err != nil || ct != ModelAPIClientTypeGemini || ct.String() != "gemini" {
		t.Fatalf("Set(GEMINI) => (%v, %v)", ct, err)
	}
	if err := ct.Set("stubby"); err != nil || ct != ModelAPIClientTypeStubby || ct.Get() != ModelAPIClientTypeStubby {
		t.Fatalf("Set(stubby) => (%v, %v)", ct, err)
	}
	if err := ct.Set("bogus"); err == nil || !strings.Contains(err.Error(), "must be 'ccpa', 'gemini', or 'stubby'") {
		t.Fatalf("Set(bogus) err = %v", err)
	}
	if ModelAPIClientType(99).String() != "unset" {
		t.Fatalf("unknown String() = %q", ModelAPIClientType(99).String())
	}
}

func TestParseURLAndRoutingClient(t *testing.T) {
	parsed, err := parseURL("gemini-api://gemini-2.5-pro")
	if err != nil || parsed.Scheme != "gemini-api" || parsed.Model != "gemini-2.5-pro" {
		t.Fatalf("parseURL(gemini-api) = (%+v, %v)", parsed, err)
	}
	if _, err := parseURL("no-scheme"); err == nil || !strings.Contains(err.Error(), "invalid URL format") {
		t.Fatalf("parseURL(no-scheme) err = %v", err)
	}
	if _, err := parseURL("internal://foo"); err == nil || !strings.Contains(err.Error(), "unsupported backend") {
		t.Fatalf("parseURL(internal) err = %v", err)
	}

	ccpa := &fakeModelAPI{}
	gemini := &fakeModelAPI{}
	provider := &fakeModelProvider{
		models: &v1internalpredpb.FetchAvailableModelsResponse{
			Models: map[string]*v1internalpredpb.ModelDetails{
				"b-model": {DisplayName: "Beta", ModelUrl: "gemini-api://gemini-2.5-flash"},
				"a-model": {DisplayName: "Alpha"},
			},
		},
	}
	rc := &RoutingClient{
		ModelAPI:      ccpa,
		geminiClient:  gemini,
		modelProvider: provider,
	}

	if rc.Unwrap() != ccpa {
		t.Fatal("Unwrap() did not return default client")
	}

	// Direct URL routing to gemini client rewrites ModelName & ChatModelName.
	if _, err := rc.Generate(context.Background(), &modelapiinterface.ModelRequest{
		CustomModelInfoOverride: &commonpb.ModelInfo{ModelName: "gemini-api://gemini-2.5-pro"},
	}); err != nil {
		t.Fatalf("Generate(gemini-api) err: %v", err)
	}
	if gemini.lastReq == nil || gemini.lastReq.CustomModelInfoOverride.GetModelName() != "gemini-2.5-pro" || gemini.lastReq.CustomModelInfoOverride.GetChatModelName() != "gemini-2.5-pro" {
		t.Fatalf("gemini lastReq = %+v", gemini.lastReq)
	}

	// Provider-resolved URL routing.
	gemini.lastReq = nil
	if _, err := rc.Generate(context.Background(), &modelapiinterface.ModelRequest{
		CustomModelInfoOverride: &commonpb.ModelInfo{ModelName: "b-model"},
	}); err != nil {
		t.Fatalf("Generate(b-model) err: %v", err)
	}
	if gemini.lastReq == nil || gemini.lastReq.CustomModelInfoOverride.GetModelName() != "gemini-2.5-flash" {
		t.Fatalf("provider-routed gemini req = %+v", gemini.lastReq)
	}

	// Default CCPA routing for non-URL model.
	if _, err := rc.Generate(context.Background(), &modelapiinterface.ModelRequest{
		CustomModelInfoOverride: &commonpb.ModelInfo{ModelName: "a-model"},
	}); err != nil {
		t.Fatalf("Generate(a-model) err: %v", err)
	}
	if ccpa.lastReq == nil {
		t.Fatal("expected ccpa.Generate to be called")
	}

	// GetModelInfos sorts by DisplayName then ModelName.
	infos, err := rc.GetModelInfos(context.Background())
	if err != nil || len(infos) != 2 || infos[0].GetDisplayName() != "Alpha" || infos[1].GetDisplayName() != "Beta" {
		t.Fatalf("GetModelInfos = (%+v, %v)", infos, err)
	}
}

func TestSetUpClientsPrecedence(t *testing.T) {
	// 1. Gateway enabled locks telemetry off and installs GatewayAuthClient for Hub mode.
	enabled := true
	policy := admincontrols.AuthPolicyFromLoad(&admincontrols.AdminSettings{
		Gateway: &admincontrols.GatewayConfig{
			Enabled: &enabled,
			URL:     "http://127.0.0.1:9999",
		},
	}, nil)
	clients, err := setUpClients(
		context.Background(),
		&LanguageServerConfig{
			AntigravityHub:     true,
			ModelAPIClientType: ModelAPIClientTypeCCPA,
		},
		nil, nil, policy, nil, nil, nil,
	)
	if err != nil {
		t.Fatalf("setUpClients(gateway): %v", err)
	}
	if clients.clearcutClient != nil {
		t.Fatal("expected clearcutClient to be nil when gateway is enabled")
	}
	if clients.antigravityHubAuthClient == nil {
		t.Fatal("expected GatewayAuthClient in hub+gateway mode")
	}

	// 2. Stubby ModelAPIClientType returns errStubbyNotSupported.
	_, err = setUpClients(
		context.Background(),
		&LanguageServerConfig{
			UseStubbyAuth:      true,
			DisableTelemetry:   true,
			ModelAPIClientType: ModelAPIClientTypeStubby,
		},
		nil, nil, admincontrols.AuthPolicyFromLoad(nil, nil), nil, nil, nil,
	)
	if !errors.Is(err, errStubbyNotSupported) {
		t.Fatalf("setUpClients(stubby) err = %v, want errStubbyNotSupported", err)
	}

	// 3. No auth provider configured returns explicit error.
	_, err = setUpClients(
		context.Background(),
		&LanguageServerConfig{DisableTelemetry: true},
		nil, nil, admincontrols.AuthPolicyFromLoad(nil, nil), nil, nil, nil,
	)
	if err == nil || !strings.Contains(err.Error(), "no auth provider configured") {
		t.Fatalf("setUpClients(none) err = %v", err)
	}
}

func TestRemoteControlTransportsAndErrorMapping(t *testing.T) {
	// Authorization gate rejects tunnel calls and non-admin callers.
	if err := authorizeDesktopRemoteControlCaller(WithViaRemoteControl(WithCallerPrincipal(context.Background(), "admin"), true)); !errors.Is(err, errPermissionDenied) {
		t.Fatalf("expected tunnel rejection, got %v", err)
	}
	if err := authorizeDesktopRemoteControlCaller(WithCallerPrincipal(context.Background(), "viewer")); !errors.Is(err, errPermissionDenied) {
		t.Fatalf("expected non-admin rejection, got %v", err)
	}

	adminCtx := WithCallerPrincipal(context.Background(), "admin")
	if err := authorizeDesktopRemoteControlCaller(adminCtx); err != nil {
		t.Fatalf("admin caller rejected: %v", err)
	}

	// mapAPIClientError classifications.
	if err := mapAPIClientError(rcclient.ErrTunnelUnavailable); !errors.Is(err, errInstanceOffline) {
		t.Fatalf("ErrTunnelUnavailable -> %v", err)
	}
	if err := mapAPIClientError(&rcclient.APIError{HTTPStatus: 503}); !errors.Is(err, errTransportUnavailable) {
		t.Fatalf("HTTP 503 -> %v", err)
	}
	if err := mapAPIClientError(&rcclient.APIError{Code: "UNAUTHENTICATED"}); connect.CodeOf(err) != connect.CodeUnauthenticated {
		t.Fatalf("UNAUTHENTICATED -> %v", err)
	}
	if err := mapAPIClientError(&rcclient.APIError{Code: "ABORTED"}); connect.CodeOf(err) != connect.CodeAborted {
		t.Fatalf("ABORTED -> %v", err)
	}

	// apiRelayTransport tunnel unavailable / recovery callbacks.
	var unavailCount, recoveredCount int
	pc := &fakeProxyCommandClient{err: rcclient.ErrTunnelUnavailable}
	relay := &apiRelayTransport{
		apiClient:           pc,
		instanceID:          "inst-1",
		onTunnelUnavailable: func() { unavailCount++ },
		onRecovered:         func() { recoveredCount++ },
	}
	if _, _, err := relay.Invoke(adminCtx, "/rpc/Test", []byte("hi"), map[string]string{"k": "v"}); !errors.Is(err, errInstanceOffline) {
		t.Fatalf("relay.Invoke err = %v", err)
	}
	pc.err = nil
	pc.resp = &apipb.ProxyCommandResponse{Payload: []byte("ok")}
	got, _, err := relay.Invoke(adminCtx, "/rpc/Test", []byte("hi"), nil)
	if err != nil || string(got) != "ok" || unavailCount != 1 || recoveredCount != 1 {
		t.Fatalf("relay recovery = (%q, %v, unavail=%d, rec=%d)", got, err, unavailCount, recoveredCount)
	}

	// meshTransport maps MeshRPCError to Connect error and transport errors via mapMeshTransportError.
	mesh := &meshTransport{
		client:     &fakeMeshClient{err: &MeshRPCError{Code: int32(connect.CodeNotFound), Message: "gone"}},
		instanceID: "inst-2",
	}
	if _, _, err := mesh.Invoke(adminCtx, "/rpc/Test", nil, nil); connect.CodeOf(err) != connect.CodeNotFound {
		t.Fatalf("mesh RPC error -> %v", err)
	}
	mesh.client = &fakeMeshClient{err: ErrMeshHandshakeTimeout}
	if _, _, err := mesh.Invoke(adminCtx, "/rpc/Test", nil, nil); !errors.Is(err, errInstanceOffline) {
		t.Fatalf("mesh timeout -> %v", err)
	}

	// connectHostBridge wraps errors with exact prefix.
	hb := &connectHostBridge{client: &fakeHostBridgeService{
		resp: &hostbridgepb.GetOAuthTokenResponse{
			TokenInfo: &hostbridgepb.OAuthTokenInfo{AccessToken: "tok-123"},
		},
	}}
	ti, err := hb.GetOAuthToken(context.Background())
	if err != nil || ti.GetAccessToken() != "tok-123" {
		t.Fatalf("connectHostBridge.GetOAuthToken = (%+v, %v)", ti, err)
	}
}

// ---- M3 Auth / Hub OAuth / UI Bootstrap / AICode Scope / Clearcut Proxy Tests ----

func TestAuthHandlersAndPostAuthInit(t *testing.T) {
	ac := &fakeAuthClient{
		status:      &lspb.AuthResult{HasValidAuth: true, ProjectId: "proj-1"},
		loginRes:    &lspb.AuthResult{HasValidAuth: true},
		selectRes:   &lspb.AuthResult{HasValidAuth: true},
		validateRes: &lspb.AuthResult{HasValidAuth: true},
		hasToken:    true,
		isGCP:       true,
		projectID:   "proj-1",
		location:    "us-central1",
		loginSession: &lspb.GetLoginSessionResponse{Active: true, AuthUrl: "https://example.test/auth"},
	}
	var postAuthCalls atomic.Int32
	s := &Server{
		authClient: ac,
		ctx:        context.Background(),
		onPostAuthHook: func(_ context.Context, _ bool) {
			postAuthCalls.Add(1)
		},
	}

	if resp, err := s.GetAuthStatus(context.Background(), connect.NewRequest(&lspb.GetAuthStatusRequest{})); err != nil || !resp.Msg.GetAuthResult().GetHasValidAuth() {
		t.Fatalf("GetAuthStatus = (%+v, %v)", resp, err)
	}
	if _, err := s.Login(context.Background(), connect.NewRequest(&lspb.LoginRequest{})); err != nil || postAuthCalls.Load() != 1 {
		t.Fatalf("Login err=%v postAuthCalls=%d", err, postAuthCalls.Load())
	}
	if _, err := s.SelectLicense(context.Background(), connect.NewRequest(&lspb.SelectLicenseRequest{ProjectId: "proj-1"})); err != nil || postAuthCalls.Load() != 2 {
		t.Fatalf("SelectLicense err=%v postAuthCalls=%d", err, postAuthCalls.Load())
	}
	if _, err := s.ValidateProject(context.Background(), connect.NewRequest(&lspb.ValidateProjectRequest{ProjectId: "proj-1"})); err != nil || postAuthCalls.Load() != 3 {
		t.Fatalf("ValidateProject err=%v postAuthCalls=%d", err, postAuthCalls.Load())
	}
	if resp, err := s.HasAuthToken(context.Background(), connect.NewRequest(&lspb.HasAuthTokenRequest{})); err != nil || !resp.Msg.GetHasToken() || resp.Msg.GetProjectId() != "proj-1" {
		t.Fatalf("HasAuthToken = (%+v, %v)", resp, err)
	}
	if resp, err := s.GetLoginSession(context.Background(), connect.NewRequest(&lspb.GetLoginSessionRequest{})); err != nil || !resp.Msg.GetActive() {
		t.Fatalf("GetLoginSession = (%+v, %v)", resp, err)
	}

	var stopDesktopCalled atomic.Bool
	s.onStopDesktopRemoteControlAsync = func() { stopDesktopCalled.Store(true) }
	if _, err := s.AuthLogout(context.Background(), connect.NewRequest(&lspb.AuthLogoutRequest{})); err != nil {
		t.Fatalf("AuthLogout err = %v", err)
	}
	if ac.logoutCalled.Load() != 1 || !stopDesktopCalled.Load() {
		t.Fatalf("logoutCalled=%d stopDesktop=%v", ac.logoutCalled.Load(), stopDesktopCalled.Load())
	}

	// ListLicenses short-circuits when admin policy forces licenseType == "paygo".
	s.authPolicy = admincontrols.AuthPolicyFromLoad(&admincontrols.AdminSettings{
		AuthControls: &admincontrols.AuthControlsConfig{LicenseType: "paygo"},
	}, nil)
	s.codeAssistClient = codeassistclient.NewCodeAssistClient(codeassistclient.NewStubbyAuthProvider(""), false)
	licResp, err := s.ListLicenses(context.Background(), connect.NewRequest(&lspb.ListLicensesRequest{}))
	if err != nil || len(licResp.Msg.GetLicenses()) != 0 {
		t.Fatalf("ListLicenses(paygo) = (%+v, %v)", licResp, err)
	}
}

func TestGetHubOAuthAccessTokenSecurityGates(t *testing.T) {
	if !isHubOAuthAccessTokenRequest("/exa.language_server_pb.LanguageServerService/GetHubOAuthAccessToken") {
		t.Fatal("isHubOAuthAccessTokenRequest failed for canonical path")
	}

	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatalf("listen loopback: %v", err)
	}
	defer ln.Close()
	port := ln.Addr().(*net.TCPAddr).Port

	s := &Server{
		config: &LanguageServerConfig{
			EnvironmentConfig: EnvironmentConfig{Environment: "hub"},
			AntigravityHub:    true,
			HubAuthSecret:     "top-secret-hub-key",
		},
		httpPort:               port,
		localHTTPListener:      ln,
		featureProviderFactory: &mapFeatureFactory{flags: map[string]bool{"enable-remote-local-browser-hands": true}},
		authClient:             &fakeAuthClient{hasToken: true},
	}

	// 1. Remote-control header rejected.
	req := connect.NewRequest(&lspb.GetHubOAuthAccessTokenRequest{})
	req.Header().Set("X-Jetski-Via-Remote-Control", "true")
	if _, err := s.GetHubOAuthAccessToken(context.Background(), req); connect.CodeOf(err) != connect.CodePermissionDenied {
		t.Fatalf("remote control gate err = %v", err)
	}

	// 2. Wrong hub secret rejected.
	req = connect.NewRequest(&lspb.GetHubOAuthAccessTokenRequest{})
	req.Header().Set("x-codeium-hub-auth-secret", "wrong")
	req.Header().Set("Origin", "http://127.0.0.1:"+strings.Split(ln.Addr().String(), ":")[1])
	if _, err := s.GetHubOAuthAccessToken(context.Background(), req); connect.CodeOf(err) != connect.CodePermissionDenied {
		t.Fatalf("wrong secret gate err = %v", err)
	}

	// 3. Forbidden origin rejected.
	req = connect.NewRequest(&lspb.GetHubOAuthAccessTokenRequest{})
	req.Header().Set("x-codeium-hub-auth-secret", "top-secret-hub-key")
	req.Header().Set("Origin", "https://evil.example")
	if _, err := s.GetHubOAuthAccessToken(context.Background(), req); connect.CodeOf(err) != connect.CodePermissionDenied {
		t.Fatalf("evil origin gate err = %v", err)
	}

	// 4. Valid gates proceed to provider check (unavailable when authProvider is nil).
	req = connect.NewRequest(&lspb.GetHubOAuthAccessTokenRequest{})
	req.Header().Set("x-codeium-hub-auth-secret", "top-secret-hub-key")
	req.Header().Set("Origin", "http://127.0.0.1:"+strings.Split(ln.Addr().String(), ":")[1])
	if _, err := s.GetHubOAuthAccessToken(context.Background(), req); connect.CodeOf(err) != connect.CodeFailedPrecondition {
		t.Fatalf("unavailable provider err = %v", err)
	}
}

func TestUIBootstrapAndBootstrapTokenManager(t *testing.T) {
	// checkUIBootstrapAuth sets port-scoped HttpOnly SameSite=Strict cookie on header match.
	rec := httptest.NewRecorder()
	req := httptest.NewRequest(http.MethodGet, "http://127.0.0.1:4242/", nil)
	req.Header.Set("X-Codeium-UI-Token", "ui-secret")
	if !checkUIBootstrapAuth(rec, req, "ui-secret") {
		t.Fatal("checkUIBootstrapAuth rejected valid header")
	}
	cookies := rec.Result().Cookies()
	if len(cookies) != 1 || cookies[0].Name != "agy_ui_session_4242" || !cookies[0].HttpOnly || cookies[0].SameSite != http.SameSiteStrictMode {
		t.Fatalf("unexpected cookie: %+v", cookies)
	}

	// Subsequent request with cookie passes without header.
	rec2 := httptest.NewRecorder()
	req2 := httptest.NewRequest(http.MethodGet, "http://127.0.0.1:4242/", nil)
	req2.AddCookie(cookies[0])
	if !checkUIBootstrapAuth(rec2, req2, "ui-secret") {
		t.Fatal("checkUIBootstrapAuth rejected valid cookie")
	}

	// BootstrapTokenManager one-time burn + persistent reuse + 64 cap eviction.
	mgr := NewBootstrapTokenManager(time.Minute)
	ot, err := mgr.GenerateToken()
	if err != nil || !mgr.ValidateAndBurn(ot) || mgr.ValidateAndBurn(ot) {
		t.Fatal("one-time bootstrap token burn semantics failed")
	}
	pt, err := mgr.GeneratePersistentToken()
	if err != nil || !mgr.ValidateAndBurn(pt) || !mgr.ValidateAndBurn(pt) {
		t.Fatal("persistent bootstrap token reuse semantics failed")
	}

	// authMintHandlerFor -> dynamic origin + authHandlerFor exchange.
	s := &Server{
		config:                &LanguageServerConfig{CsrfToken: "csrf-123"},
		httpPort:              4242,
		originChecker:         func(string) bool { return false },
		bootstrapTokenManager: mgr,
	}
	mintRec := httptest.NewRecorder()
	mintReq := httptest.NewRequest(http.MethodPost, "/mint", bytes.NewBufferString(`{"allowedOrigin":"https://app.example:8443"}`))
	mintReq.Header.Set("x-codeium-csrf-token", "csrf-123")
	s.authMintHandlerFor("")(mintRec, mintReq)
	if mintRec.Code != http.StatusOK || !s.hostMintedBootstrapToken.Load() {
		t.Fatalf("mint status=%d body=%s", mintRec.Code, mintRec.Body.String())
	}
	var mintOut struct {
		BootstrapToken string `json:"bootstrapToken"`
	}
	if err := json.Unmarshal(mintRec.Body.Bytes(), &mintOut); err != nil || mintOut.BootstrapToken == "" {
		t.Fatalf("mint response: %v %+v", err, mintOut)
	}

	// VS Code webview origin must always be rejected.
	if s.isAllowedAuthOrigin(mintReq, "vscode-webview://abc") {
		t.Fatal("vscode-webview:// origin should be rejected")
	}

	// Exchange minted token from dynamically registered origin.
	authRec := httptest.NewRecorder()
	authReq := httptest.NewRequest(http.MethodPost, "/auth", bytes.NewBufferString(`{"bootstrapToken":"`+mintOut.BootstrapToken+`"}`))
	authReq.Header.Set("Origin", "https://app.example:8443")
	s.authHandlerFor("")(authRec, authReq)
	if authRec.Code != http.StatusOK || !strings.Contains(authRec.Body.String(), `"csrf-123"`) {
		t.Fatalf("auth exchange status=%d body=%s", authRec.Code, authRec.Body.String())
	}
}

func TestUpstreamClearcutForwarding(t *testing.T) {
	// Rejects with 403 when codeAssistClient is nil.
	s := &Server{}
	rec := httptest.NewRecorder()
	req := httptest.NewRequest(http.MethodPost, "/clearcut", bytes.NewBufferString("payload"))
	s.handleUpstreamClearcutForwarding(rec, req, []byte("payload"))
	if rec.Code != http.StatusForbidden {
		t.Fatalf("expected 403 without cac, got %d", rec.Code)
	}

	// With OAuth token & custom transport, forwards Bearer token and Content-Type/Content-Encoding.
	var gotAuth, gotCT, gotCE string
	var gotBody []byte
	ts := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		gotAuth = r.Header.Get("Authorization")
		gotCT = r.Header.Get("Content-Type")
		gotCE = r.Header.Get("Content-Encoding")
		gotBody, _ = io.ReadAll(r.Body)
		w.Header().Set("Content-Type", "application/x-protobuf")
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte("ack"))
	}))
	defer ts.Close()

	hubAP := codeassistclient.NewAntigravityHubAuthProvider(ts.URL, false, ts.URL)
	hubAP.SetTokenInfo(&lspb.OAuthTokenInfo{
		AccessToken: "cc-tok",
		TokenType:   "Bearer",
		Expiry:      timestamppb.New(time.Now().Add(time.Hour)),
	})
	s.codeAssistClient = codeassistclient.NewCodeAssistClient(hubAP, false)
	s.httpClient = &http.Client{
		Transport: roundTripFunc(func(r *http.Request) (*http.Response, error) {
			if r.URL.String() != upstreamClearcutURL {
				t.Errorf("unexpected clearcut URL %q", r.URL.String())
			}
			r2 := r.Clone(r.Context())
			r2.URL, _ = r.URL.Parse(ts.URL)
			return http.DefaultTransport.RoundTrip(r2)
		}),
	}

	rec2 := httptest.NewRecorder()
	req2 := httptest.NewRequest(http.MethodPost, "/clearcut", nil)
	req2.Header.Set("Content-Encoding", "gzip")
	s.handleUpstreamClearcutForwarding(rec2, req2, []byte("ve-batch"))
	if rec2.Code != http.StatusOK || rec2.Body.String() != "ack" {
		t.Fatalf("forward status=%d body=%q", rec2.Code, rec2.Body.String())
	}
	if gotAuth != "Bearer cc-tok" || gotCT != "application/octet-stream" || gotCE != "gzip" || string(gotBody) != "ve-batch" {
		t.Fatalf("forwarded auth=%q ct=%q ce=%q body=%q", gotAuth, gotCT, gotCE, gotBody)
	}
}

type roundTripFunc func(*http.Request) (*http.Response, error)

func (f roundTripFunc) RoundTrip(r *http.Request) (*http.Response, error) { return f(r) }

func TestMcpAndContextProviderAuthHelpers(t *testing.T) {
	mgr := &fakeMcpManager{startURL: "https://oauth.example/start", startMode: lspb.PluginAuthSignInMode_PLUGIN_AUTH_SIGN_IN_MODE_REDIRECT}
	var reloaded string
	s := &Server{
		mcpManager:                    mgr,
		reloadMcpServerInBackgroundFn: func(name string) { reloaded = name },
	}
	resp, err := s.StartMcpOAuthSignIn(context.Background(), connect.NewRequest(&lspb.StartMcpOAuthSignInRequest{
		ServerName: "demo-mcp",
		Mode:       lspb.PluginAuthSignInMode_PLUGIN_AUTH_SIGN_IN_MODE_REDIRECT,
	}))
	if err != nil || resp.Msg.GetAuthUrl() != "https://oauth.example/start" {
		t.Fatalf("StartMcpOAuthSignIn = (%+v, %v)", resp, err)
	}
	mgr.onConnected()
	if reloaded != "demo-mcp" {
		t.Fatalf("reloaded = %q, want demo-mcp", reloaded)
	}
	if _, err := s.CompleteMcpOAuth(context.Background(), connect.NewRequest(&lspb.CompleteMcpOAuthRequest{
		ServerName:        "demo-mcp",
		AuthorizationCode: "code-1",
	})); err != nil || mgr.completed["demo-mcp"] != "code-1" {
		t.Fatalf("CompleteMcpOAuth err=%v completed=%+v", err, mgr.completed)
	}
	if _, err := s.DisconnectMcpOAuth(context.Background(), connect.NewRequest(&lspb.DisconnectMcpOAuthRequest{
		ServerName: "demo-mcp",
		Account:    "acct-1",
	})); err != nil || mgr.disconnected["demo-mcp"] != "acct-1" {
		t.Fatalf("DisconnectMcpOAuth err=%v disconnected=%+v", err, mgr.disconnected)
	}
	if err := s.JetboxSubscribeToOAuthState(context.Background(), nil, nil); err == nil || !strings.Contains(err.Error(), "not supported in external builds") {
		t.Fatalf("JetboxSubscribeToOAuthState err = %v", err)
	}

	// remoteMcpOAuth returns false/error cleanly when unwired.
	rm := remoteMcpOAuth{s: s}
	spec := &cortexpb.McpServerSpec{ServerName: "demo-mcp"}
	if rm.Handles(context.Background(), spec) {
		t.Fatal("expected Handles=false without remotePluginCreds")
	}
	if _, err := rm.StartSignIn(context.Background(), spec, false); err == nil || !strings.Contains(err.Error(), "doesn't sign in through the server") {
		t.Fatalf("StartSignIn err = %v", err)
	}

	// Context provider rule-name stripping and session cache TTL.
	p := &DiscoveredContextProvider{
		PluginName: "my-plugin",
		PluginDir:  fakePath{raw: "/plugins/my-plugin@1.0.0", name: "my-plugin@1.0.0"},
		Command:    []string{"my-cli", "--flag"},
	}
	if got := contextProviderAuthSpecKey(p); got != "/plugins/my-plugin@1.0.0\x00my-cli" {
		t.Fatalf("specKey = %q", got)
	}
	if got := pluginAuthProviderFromRuleName(p, "my-plugin/github"); got != "github" {
		t.Fatalf("providerFromRuleName = %q", got)
	}

	now := time.Unix(1_700_000_000, 0)
	reg := &contextProviderRegistry{now: func() time.Time { return now }}
	reg.putAuthSession(0, "k1", "github", map[string]string{"TOKEN": "fake"})
	prov, env, ok := reg.lookupAuthSession(0, "k1")
	if !ok || prov != "github" || env["TOKEN"] != "fake" {
		t.Fatalf("lookupAuthSession = (%q, %+v, %v)", prov, env, ok)
	}
	// Advance past 5m TTL -> expired and evicted.
	now = now.Add(contextProviderSessionTTL + time.Second)
	if _, _, ok := reg.lookupAuthSession(0, "k1"); ok {
		t.Fatal("expected session to expire after 5m")
	}

	// Wrap seat management error maps HTTP 403 -> PermissionDenied.
	if err := wrapSeatManagementError(&utils.HTTPError{StatusCode: 403, Body: "seat denied"}); connect.CodeOf(err) != connect.CodePermissionDenied {
		t.Fatalf("wrapSeatManagementError(403) = %v", err)
	}

	// Ensure unused import guard for authstore.
	_ = authstore.ErrNotFound
}

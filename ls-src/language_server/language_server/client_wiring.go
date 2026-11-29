package language_server

import (
	"context"
	"errors"
	"fmt"
	stdlog "log"
	"net/http"
	"os"
	"sort"
	"strings"
	"sync"
	"time"

	"connectrpc.com/connect"
	"golang.org/x/oauth2"
	"google.golang.org/protobuf/proto"

	"lsrestored/admin_controls/admincontrols"
	"lsrestored/cortex/utils/authstore"
	"lsrestored/experiments"
	"lsrestored/gateway"
	apipb "lsrestored/gen/devtools/jetski/boq/api/proto/api_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	hostbridgepb "lsrestored/gen/third_party/jetski/host_bridge_pb/host_bridge_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	logsourcepb "lsrestored/gen/wireless/android/play/playlog/proto/log_source_enum_go_proto"
	"lsrestored/go_utils/neterr"
	"lsrestored/google3/devtools/jetski/telemetry/client/telemetryclient"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/auth_client/authclient"
	"lsrestored/language_server/code_assist_client/codeassistclient"
	"lsrestored/language_server/constants"
	"lsrestored/language_server/modelapiccpa"
	"lsrestored/language_server/platform/platform"
	rcclient "lsrestored/language_server/remotecontrol/client"
	genaisdkcodec "lsrestored/model_api/codecs/genaisdk"
	genaisdkep "lsrestored/model_api/endpoints/genaisdk"
	"lsrestored/modelapiinterface"
	"lsrestored/models/model_config"
)

// Sentinel errors used by M7 client selection and remote-control federation transports.
var (
	errStubbyNotSupported = errors.New("stubby backend not supported on this platform") // global @0x14c86f8e0

	errPermissionDenied     = errors.New("permission denied")
	errInstanceOffline      = errors.New("instance offline")
	errNotFound             = errors.New("not found")
	errTransportUnavailable = errors.New("transport unavailable")
	errInternal             = errors.New("internal error")
	errUnimplemented        = errors.New("unimplemented")
	errInvalidArgument      = errors.New("invalid argument")
	errFailedPrecondition   = errors.New("failed precondition")

	// Mesh client transport errors mapped by mapMeshTransportError.
	ErrMeshNotConnected     = errors.New("mesh not connected")
	ErrMeshHandshakeTimeout = errors.New("mesh handshake timeout")
	ErrMeshAuthFailed       = errors.New("mesh auth failed")
	ErrMeshClosed           = errors.New("mesh closed")
)

type viaRemoteControlCtxKey struct{}
type callerPrincipalCtxKey struct{}
type skipTelemetryCtxKey struct{}

// WithViaRemoteControl marks a context as originating over a remote control tunnel.
func WithViaRemoteControl(ctx context.Context, via bool) context.Context {
	return context.WithValue(ctx, viaRemoteControlCtxKey{}, via)
}

// WithCallerPrincipal attaches the authenticated caller principal name (e.g. "admin") to ctx.
func WithCallerPrincipal(ctx context.Context, principal string) context.Context {
	return context.WithValue(ctx, callerPrincipalCtxKey{}, principal)
}

// String returns the canonical CLI/config name for ModelAPIClientType.
// orig: google3/third_party/jetski/language_server/language_server.ModelAPIClientType.String @0x143a04940 pclntab_size=96 conf=high
func (t ModelAPIClientType) String() string {
	switch t {
	case ModelAPIClientTypeCCPA:
		return "ccpa"
	case ModelAPIClientTypeGemini:
		return "gemini"
	case ModelAPIClientTypeStubby:
		return "stubby"
	default:
		return "unset"
	}
}

// Set parses a flag/config string into ModelAPIClientType.
// orig: google3/third_party/jetski/language_server/language_server.(*ModelAPIClientType).Set @0x143a049a0 pclntab_size=320 conf=high
func (t *ModelAPIClientType) Set(v string) error {
	switch strings.ToLower(v) {
	case "ccpa":
		*t = ModelAPIClientTypeCCPA
	case "gemini":
		*t = ModelAPIClientTypeGemini
	case "stubby":
		*t = ModelAPIClientTypeStubby
	default:
		return fmt.Errorf("invalid model API client type %q: must be 'ccpa', 'gemini', or 'stubby'", v)
	}
	return nil
}

// Get implements flag.Getter for ModelAPIClientType.
// orig: google3/third_party/jetski/language_server/language_server.ModelAPIClientType.Get @0x143a04ae0 pclntab_size=64 conf=high
func (t ModelAPIClientType) Get() any {
	return t
}

// isOfflineAuthFailure reports whether a saved token exists and auth verification failed
// purely due to a transient network error.
// orig: google3/third_party/jetski/language_server/language_server.isOfflineAuthFailure @0x143ab1b00 pclntab_size=128 conf=high
func isOfflineAuthFailure(status *lspb.AuthResult, hasToken bool) bool {
	if !hasToken || status == nil || status.GetHasValidAuth() {
		return false
	}
	msg := status.GetUiMessage()
	if msg == "" {
		return false
	}
	return neterr.IsNetworkError(errors.New(msg))
}

// authClientUnavailableError builds a Connect FailedPrecondition error when an interactive auth RPC
// is called in a mode without an initialized authClient.
// orig: google3/third_party/jetski/language_server/language_server.authClientUnavailableError @0x143a2f4e0 pclntab_size=288 conf=high
func authClientUnavailableError(method string) error {
	return connect.NewError(
		connect.CodeFailedPrecondition,
		fmt.Errorf("auth client is not initialized for %s: interactive auth is only supported in antigravity-hub mode and is unavailable in cli, standalone, or stubby-auth modes", method),
	)
}

// authorizeDesktopRemoteControlCaller enforces that desktop remote-control federation
// is only invoked locally (not chained over a remote-control tunnel) by an "admin" principal.
// orig: google3/third_party/jetski/language_server/language_server.authorizeDesktopRemoteControlCaller @0x1439fc3e0 pclntab_size=544 conf=high
func authorizeDesktopRemoteControlCaller(ctx context.Context) error {
	if via, _ := ctx.Value(viaRemoteControlCtxKey{}).(bool); via {
		return fmt.Errorf("%w: remote control federation is not available over remote control tunnel", errPermissionDenied)
	}
	principal, _ := ctx.Value(callerPrincipalCtxKey{}).(string)
	if principal != "admin" {
		return fmt.Errorf("%w: remote control federation requires admin principal (got %q)", errPermissionDenied, principal)
	}
	return nil
}

// mapAPIClientError translates remote-control APIClient errors to local federation sentinel/Connect errors.
// orig: google3/third_party/jetski/language_server/language_server.mapAPIClientError @0x143a03a00 pclntab_size=3904 conf=high
func mapAPIClientError(err error) error {
	if err == nil {
		return nil
	}
	if errors.Is(err, context.Canceled) || errors.Is(err, context.DeadlineExceeded) {
		return err
	}
	if errors.Is(err, rcclient.ErrTunnelUnavailable) {
		return fmt.Errorf("%w: %v", errInstanceOffline, err)
	}
	if errors.Is(err, rcclient.ErrNotFound) {
		return fmt.Errorf("%w: %v", errNotFound, err)
	}
	if errors.Is(err, rcclient.ErrPolicyDisabled) {
		return fmt.Errorf("%w: %v", errPermissionDenied, err)
	}
	if errors.Is(err, rcclient.ErrRateLimited) {
		return connect.NewError(connect.CodeResourceExhausted, err)
	}

	var apiErr *rcclient.APIError
	if !errors.As(err, &apiErr) {
		return fmt.Errorf("%w: %v", errTransportUnavailable, err)
	}

	switch apiErr.HTTPStatus {
	case http.StatusRequestTimeout, http.StatusBadGateway, http.StatusServiceUnavailable, http.StatusGatewayTimeout:
		return fmt.Errorf("%w: %v", errTransportUnavailable, err)
	}

	switch apiErr.Code {
	case "ABORTED":
		return connect.NewError(connect.CodeAborted, err)
	case "CANCELED", "CANCELLED", "UNAVAILABLE", "DEADLINE_EXCEEDED":
		return fmt.Errorf("%w: %v", errTransportUnavailable, err)
	case "INTERNAL", "DATA_LOSS", "OUT_OF_RANGE":
		return fmt.Errorf("%w: %v", errInternal, err)
	case "UNIMPLEMENTED":
		return fmt.Errorf("%w: %v", errUnimplemented, err)
	case "ALREADY_EXISTS":
		return connect.NewError(connect.CodeAlreadyExists, err)
	case "UNAUTHENTICATED":
		return connect.NewError(connect.CodeUnauthenticated, err)
	case "INVALID_ARGUMENT":
		return fmt.Errorf("%w: %v", errInvalidArgument, err)
	case "FAILED_PRECONDITION":
		return fmt.Errorf("%w: %v", errFailedPrecondition, err)
	case "PERMISSION_DENIED":
		return fmt.Errorf("%w: %v", errPermissionDenied, err)
	case "NOT_FOUND":
		return fmt.Errorf("%w: %v", errNotFound, err)
	case "RESOURCE_EXHAUSTED":
		return connect.NewError(connect.CodeResourceExhausted, err)
	}

	switch {
	case apiErr.HTTPStatus == http.StatusUnauthorized:
		return connect.NewError(connect.CodeUnauthenticated, err)
	case apiErr.HTTPStatus == 0 || apiErr.HTTPStatus >= http.StatusInternalServerError:
		return fmt.Errorf("%w: %v", errTransportUnavailable, err)
	default:
		return fmt.Errorf("%w: %v", errInternal, err)
	}
}

// mapMeshTransportError translates WebRTC mesh transport errors to federation sentinel errors.
// orig: google3/third_party/jetski/language_server/language_server.mapMeshTransportError @0x143a03740 pclntab_size=704 conf=high
func mapMeshTransportError(err error) error {
	if err == nil {
		return nil
	}
	if errors.Is(err, context.Canceled) || errors.Is(err, context.DeadlineExceeded) {
		return err
	}
	if errors.Is(err, ErrMeshNotConnected) ||
		errors.Is(err, ErrMeshHandshakeTimeout) ||
		errors.Is(err, ErrMeshAuthFailed) ||
		errors.Is(err, ErrMeshClosed) {
		return fmt.Errorf("%w: %v", errInstanceOffline, err)
	}
	return fmt.Errorf("%w: %v", errTransportUnavailable, err)
}

// parseURL parses a model URL string ("scheme://model") into a parsedURL.
// orig: google3/third_party/jetski/language_server/language_server.parseURL @0x143a15700 pclntab_size=480 conf=high
func parseURL(raw string) (*parsedURL, error) {
	if !strings.Contains(raw, "://") {
		return nil, fmt.Errorf("invalid URL format: %s", raw)
	}
	parts := strings.SplitN(raw, "://", 2)
	scheme, rest := parts[0], parts[1]
	if scheme == "gemini-api" {
		return &parsedURL{
			Scheme: scheme,
			Model:  rest,
		}, nil
	}
	return parseInternalURL(scheme, raw)
}

// parseInternalURL rejects internal-only URL schemes in external builds.
// orig: google3/third_party/jetski/language_server/language_server.parseInternalURL @0x143a15ec0 pclntab_size=128 conf=high
func parseInternalURL(scheme, _ string) (*parsedURL, error) {
	return nil, fmt.Errorf("unsupported backend: %v", scheme)
}

// newGeminiModelAPIClient constructs a GenAI SDK ModelAPI client backed by CodeAssistClient.
// orig: google3/third_party/jetski/language_server/language_server.newGeminiModelAPIClient @0x143a14860 pclntab_size=224 conf=high
func newGeminiModelAPIClient(cac *codeassistclient.CodeAssistClient) (modelapiinterface.ModelAPI, error) {
	var caBackend genaisdkcodec.CodeAssistClient
	if cac != nil {
		caBackend = cac
	}
	return genaisdkep.NewGemini(genaisdkcodec.Config{
		CodeAssistClient: caBackend,
		AllowEnvBaseURL:  true,
	})
}

// NewRoutingClient constructs a RoutingClient that delegates to defaultClient and lazily routes
// gemini-api:// models through the GenAI SDK Gemini client.
// orig: google3/third_party/jetski/language_server/language_server.NewRoutingClient @0x143a14940 pclntab_size=864 conf=high
func NewRoutingClient(
	defaultClient modelapiinterface.ModelAPI,
	cac *codeassistclient.CodeAssistClient,
	beyondQuotaBucket string,
	requestCriticality string,
	googleCloudProject string,
	gaiaEnv string,
	modelProvider platform.ModelConfigProvider,
	sharedSessionIDFn func(context.Context) bool,
	trafficStreamSelfID string,
) *RoutingClient {
	geminiClient, err := newGeminiModelAPIClient(cac)
	if err != nil {
		stdlog.Printf("Failed to initialize Gemini model API client: %v", err)
	}
	return &RoutingClient{
		ModelAPI:            defaultClient,
		codeAssistClient:    cac,
		geminiClient:        geminiClient,
		mu:                  &sync.Mutex{},
		beyondQuotaBucket:   beyondQuotaBucket,
		requestCriticality:  requestCriticality,
		googleCloudProject:  googleCloudProject,
		gaiaEnv:             gaiaEnv,
		modelProvider:       modelProvider,
		sharedSessionIDFn:   sharedSessionIDFn,
		trafficStreamSelfID: trafficStreamSelfID,
	}
}

// getClient selects the backend ModelAPI implementation by backend key ("ccpa" or "gemini").
// orig: google3/third_party/jetski/language_server/language_server.(*RoutingClient).getClient @0x143a14ca0 pclntab_size=288 conf=high
func (r *RoutingClient) getClient(ctx context.Context, backend string, parsed *parsedURL) (modelapiinterface.ModelAPI, error) {
	switch backend {
	case "ccpa":
		return r.ModelAPI, nil
	case "gemini":
		if r.geminiClient == nil {
			return nil, fmt.Errorf("gemini client not initialized")
		}
		return r.geminiClient, nil
	default:
		return r.getInternalClient(ctx, backend, parsed)
	}
}

// getInternalClient rejects non-public backends in external builds.
// orig: google3/third_party/jetski/language_server/language_server.(*RoutingClient).getInternalClient @0x143a15de0 pclntab_size=224 conf=high
func (r *RoutingClient) getInternalClient(_ context.Context, backend string, _ *parsedURL) (modelapiinterface.ModelAPI, error) {
	return nil, fmt.Errorf("unsupported backend: %v", backend)
}

// resolveClient resolves the backend ModelAPI client, optional ModelInfo, and stripped model name
// for a direct URL or a model key looked up in r.modelProvider.
// orig: google3/third_party/jetski/language_server/language_server.(*RoutingClient).resolveClient @0x143a14dc0 pclntab_size=1056 conf=high
func (r *RoutingClient) resolveClient(ctx context.Context, modelName string) (modelapiinterface.ModelAPI, *commonpb.ModelInfo, string, bool, error) {
	if parsed, err := parseURL(modelName); err == nil {
		backend := "ccpa"
		if parsed.Scheme == "gemini-api" {
			backend = "gemini"
		}
		client, err := r.getClient(ctx, backend, parsed)
		if err == nil {
			return client, nil, parsed.Model, true, nil
		}
		if !errors.Is(err, errStubbyNotSupported) {
			return nil, nil, "", false, err
		}
	}

	if modelName != "" && r.modelProvider != nil {
		resp, err := r.modelProvider.FetchAvailableModels(ctx, false)
		if err != nil {
			stdlog.Printf("FetchAvailableModels failed: %v", err)
		} else if resp != nil {
			if details, ok := resp.GetModels()[modelName]; ok && details != nil && details.GetModelUrl() != "" {
				parsed, err := parseURL(details.GetModelUrl())
				if err != nil {
					return nil, nil, "", false, err
				}
				backend := "ccpa"
				if parsed.Scheme == "gemini-api" {
					backend = "gemini"
				}
				client, err := r.getClient(ctx, backend, parsed)
				if err == nil {
					info := model_config.ModelDetailsToModelInfo(modelName, details)
					return client, info, parsed.Model, true, nil
				}
				if !errors.Is(err, errStubbyNotSupported) {
					return nil, nil, "", false, err
				}
			}
		}
	}

	return r.ModelAPI, nil, modelName, false, nil
}

// resolveModelName determines the model key string from an explicit custom name or model enum.
// orig: google3/third_party/jetski/language_server/language_server.(*RoutingClient).resolveModelName @0x143a151e0 pclntab_size=512 conf=high
func (r *RoutingClient) resolveModelName(ctx context.Context, modelName string, modelEnum commonpb.Model) string {
	if modelName != "" {
		return modelName
	}
	if modelEnum == commonpb.Model_MODEL_UNSPECIFIED {
		return ""
	}
	if r.modelProvider == nil {
		return ""
	}
	resp, err := r.modelProvider.FetchAvailableModels(ctx, false)
	if err != nil {
		stdlog.Printf("FetchAvailableModels failed: %v", err)
		return ""
	}
	if resp == nil {
		return ""
	}
	for k, d := range resp.GetModels() {
		if d != nil && d.GetModel() == modelEnum {
			return k
		}
	}
	return ""
}

// Generate resolves the target backend client and rewrites CustomModelInfoOverride when routed.
// orig: google3/third_party/jetski/language_server/language_server.(*RoutingClient).Generate @0x143a153e0 pclntab_size=800 conf=high
func (r *RoutingClient) Generate(ctx context.Context, req *modelapiinterface.ModelRequest) (modelapiinterface.ModelResponseStream, error) {
	var customName string
	if req != nil && req.CustomModelInfoOverride != nil {
		customName = req.CustomModelInfoOverride.GetModelName()
	}
	var modelEnum commonpb.Model
	if req != nil {
		modelEnum = req.Model
	}
	modelName := r.resolveModelName(ctx, customName, modelEnum)

	client, resolvedInfo, resolvedModel, routed, err := r.resolveClient(ctx, modelName)
	if err != nil {
		return nil, err
	}
	if !routed {
		return client.Generate(ctx, req)
	}

	cloned := *req
	var info *commonpb.ModelInfo
	if req.CustomModelInfoOverride != nil {
		info = proto.Clone(req.CustomModelInfoOverride).(*commonpb.ModelInfo)
	} else if resolvedInfo != nil {
		info = resolvedInfo
	} else {
		info = &commonpb.ModelInfo{}
	}
	info.ModelName = resolvedModel
	info.ChatModelName = resolvedModel
	cloned.CustomModelInfoOverride = info
	return client.Generate(ctx, &cloned)
}

// GetModelInfos returns sorted model info entries from the configured modelProvider,
// falling back to the wrapped ModelAPI client.
// Folded closure: (*RoutingClient).GetModelInfos.func1 @0x143adc520 (size 352).
// orig: google3/third_party/jetski/language_server/language_server.(*RoutingClient).GetModelInfos @0x143a158e0 pclntab_size=832 conf=high
func (r *RoutingClient) GetModelInfos(ctx context.Context) ([]*commonpb.ModelInfo, error) {
	if r.modelProvider != nil {
		resp, err := r.modelProvider.FetchAvailableModels(ctx, false)
		if err != nil {
			stdlog.Printf("FetchAvailableModels failed: %v", err)
		} else if resp != nil && len(resp.GetModels()) > 0 {
			infos := make([]*commonpb.ModelInfo, 0, len(resp.GetModels()))
			for name, details := range resp.GetModels() {
				infos = append(infos, model_config.ModelDetailsToModelInfo(name, details))
			}
			sort.Slice(infos, func(i, j int) bool {
				di, dj := infos[i].GetDisplayName(), infos[j].GetDisplayName()
				if di == dj {
					return infos[i].GetModelName() < infos[j].GetModelName()
				}
				return di < dj
			})
			return infos, nil
		}
	}
	if r.ModelAPI != nil {
		return modelapiinterface.GetModelInfos(ctx, r.ModelAPI)
	}
	return nil, errors.New("no model provider or client available for GetModelInfos")
}

// GetCascadeModelConfigData retrieves CascadeModelConfigData from modelProvider.GetUserStatus,
// falling back to the wrapped ModelAPI client.
// orig: google3/third_party/jetski/language_server/language_server.(*RoutingClient).GetCascadeModelConfigData @0x143a15c20 pclntab_size=416 conf=high
func (r *RoutingClient) GetCascadeModelConfigData(ctx context.Context) (*commonpb.CascadeModelConfigData, error) {
	if r.modelProvider != nil {
		resp, err := r.modelProvider.GetUserStatus(ctx, false)
		if err != nil {
			stdlog.Printf("Error getting user status from model provider: %v", err)
		} else if cfg := resp.GetUserStatus().GetCascadeModelConfigData(); cfg != nil {
			return cfg, nil
		}
	}
	if r.ModelAPI != nil {
		return modelapiinterface.GetCascadeModelConfigData(ctx, r.ModelAPI)
	}
	return nil, errors.New("no model provider or client available for GetCascadeModelConfigData")
}

// Unwrap returns the underlying default ModelAPI client (implements modelapiinterface.Wrapper).
// orig: google3/third_party/jetski/language_server/language_server.(*RoutingClient).Unwrap @0x143a15dc0 pclntab_size=32 conf=high
func (r *RoutingClient) Unwrap() modelapiinterface.ModelAPI {
	return r.ModelAPI
}

// setUpClients wires the HTTP transport, AuthProvider, CodeAssistClient, authclient.Client,
// Clearcut telemetry client, MergedModelProvider, PlatformClient, base ModelAPI client, and RoutingClient.
// Folded closures:
//   - setUpClients.func1 @0x143aea040 (size 288): Clearcut OAuth token provider
//   - setUpClients.func2 @0x143ae9fe0 (size 96): Clearcut SkipTelemetry predicate
//
// orig: google3/third_party/jetski/language_server/language_server.setUpClients @0x143ab1b80 pclntab_size=6112 conf=high
func setUpClients(
	ctx context.Context,
	cfg *LanguageServerConfig,
	authProvider codeassistclient.AuthProvider,
	hostBridge HostBridge,
	policy admincontrols.AuthPolicy,
	featureFactory experiments.FeatureProviderFactory,
	useAICredits func(context.Context) bool,
	sharedSessionIDFn func(context.Context) bool,
) (*serverClients, error) {
	adminSettings := policy.Settings()
	if adminSettings != nil && (adminSettings.CACertPath != "" || (adminSettings.Proxy != nil && adminSettings.Proxy.Address != "")) {
		var proxyAddr string
		if adminSettings.Proxy != nil {
			proxyAddr = adminSettings.Proxy.Address
		}
		if _, err := gateway.ConfigureDefaultTransport(adminSettings.CACertPath, proxyAddr); err != nil {
			log.WarningContextf(ctx, "Failed to configure default transport from admin settings: %v", err)
		}
	}

	if cfg.UseEvalModelAPIClient {
		log.InfoContextf(ctx, "Language server in sandbox mode, using eval API server client")
		if cfg.XboxToolUsePort != 0 {
			_ = fmt.Sprintf("localhost:%d", cfg.XboxToolUsePort)
		}
		panic("ModelAPIClient is not available in external builds")
	}

	gatewayEnabled := adminSettings != nil && adminSettings.Gateway != nil &&
		adminSettings.Gateway.Enabled != nil && *adminSettings.Gateway.Enabled
	disableTelemetry := cfg.DisableTelemetry || gatewayEnabled

	var hubAuthProvider *codeassistclient.AntigravityHubAuthProvider
	switch {
	case gatewayEnabled:
		authProvider = gateway.NewAuthProviderFromSettings(adminSettings)
	case authProvider != nil:
		if hp, ok := authProvider.(*codeassistclient.AntigravityHubAuthProvider); ok {
			hubAuthProvider = hp
		}
	case cfg.UseStubbyAuth:
		authProvider = codeassistclient.NewStubbyAuthProvider(cfg.CloudCodeServerURL)
	case cfg.UseHostAuth && hostBridge != nil:
		authProvider = codeassistclient.NewHostAuthProvider(hostBridge, cfg.CloudCodeServerURL, cfg.CloudCodeServerURL)
	case cfg.AntigravityHub:
		hubAuthProvider = codeassistclient.NewAntigravityHubAuthProvider(cfg.CloudCodeServerURL, cfg.DevMode, cfg.CloudCodeServerURL)
		authProvider = hubAuthProvider
	case cfg.Standalone:
		var err error
		authProvider, err = codeassistclient.NewStandaloneAuthProvider(ctx, cfg.CloudCodeServerURL)
		if err != nil {
			return nil, err
		}
	default:
		return nil, errors.New("no auth provider configured")
	}

	cac := codeassistclient.NewCodeAssistClient(authProvider, cfg.IsGoogleInternal)
	cac.SetTelemetryLocked(disableTelemetry)
	authstore.SetUserIDResolver(func() (string, bool) {
		uid := cac.CachedUserID()
		return uid, uid != ""
	})

	var hubAuthClient authclient.Client
	if hubAuthProvider != nil {
		ac := authclient.NewAuthClient(
			ctx,
			hubAuthProvider,
			&cacAuthClientAdapter{CodeAssistClient: cac},
			cfg.IsGoogleInternal,
			cfg.Headless,
			cfg.HeadlessAuthWriter,
			nil,
			cfg.TokenFilePath,
			policy,
		)
		hubAuthClient = ac
		if cfg.Headless && ac != nil {
			w := cfg.HeadlessAuthWriter
			if w == nil {
				w = os.Stdout
			}
			status := ac.GetAuthStatus(ctx)
			offline := false
			if status == nil || !status.GetHasValidAuth() {
				hasToken, _, _, _, _ := ac.HasAuthToken(ctx)
				if isOfflineAuthFailure(status, hasToken) {
					offline = true
					log.WarningContextf(ctx, "Headless auth: network error verifying the saved credentials (%s); keeping them", status.GetUiMessage())
					fmt.Fprintf(w, "Network error while verifying the saved sign-in (%s). Continuing with it.\n", status.GetUiMessage())
				} else {
					var reason string
					if status != nil {
						reason = status.GetUiMessage()
					}
					log.InfoContextf(ctx, "Headless auth: no valid auth (%s); starting login", reason)
					fmt.Fprintf(w, "No valid authentication found (%s). Starting login...\n", reason)
					disableConsumer := adminSettings.EffectiveConsumerLoginDisabled()
					ac.Login(ctx, disableConsumer, nil, !disableConsumer, nil)
				}
			}
			if offline {
				log.InfoContextf(ctx, "Headless auth: skipping the account lookup while the network is down")
			} else {
				userStatus, err := cac.GetUserStatus(ctx, false)
				if err != nil {
					log.WarningContextf(ctx, "Headless auth: failed to determine authenticated account: %v", err)
					fmt.Fprintf(w, "Warning: could not determine authenticated account: %v\n", err)
				} else if email := userStatus.GetUserStatus().GetEmail(); email != "" {
					log.InfoContextf(ctx, "Headless auth: authenticated as %q", email)
					fmt.Fprintf(w, "Authenticated as %s\n", email)
				} else {
					log.InfoContextf(ctx, "Headless auth: authenticated, but no account email was returned")
					fmt.Fprintf(w, "Authenticated (no account email returned)\n")
				}
			}
		}
	} else if cfg.AntigravityHub && gatewayEnabled {
		hubAuthClient = &authclient.GatewayAuthClient{}
	}

	var clearcutClient *telemetryclient.AntigravityClient
	if !disableTelemetry {
		clearcutClient = telemetryclient.NewAntigravityClient(
			logsourcepb.LogSource(0xabb), // 2747 = JETSKI_EXTERNAL / ANTIGRAVITY
			func() *oauth2.Token {
				tok, err := cac.GetOAuthToken(context.Background())
				if err != nil {
					if !errors.Is(err, constants.ErrNotLoggedIn) {
						log.WarningContextf(ctx, "Failed to get OAuth token: %v", err)
					}
					return nil
				}
				return tok
			},
			func() bool {
				return cac.SkipTelemetry(context.WithValue(context.Background(), skipTelemetryCtxKey{}, true))
			},
			codeassistclient.CreateCloudCodeHTTPClient("https://play.googleapis.com/log"),
			true,
		)
		if dr, ok := any(clearcutClient).(interface{ EnableDeferredRedaction(time.Duration) }); ok {
			dr.EnableDeferredRedaction(10 * time.Second)
		}
	}

	var providers []platform.ModelConfigProvider
	modelClientAdapter := &cacPlatformAdapter{CodeAssistClient: cac}
	if gatewayEnabled {
		providers = append(providers, platform.NewGatewayModelProvider(modelClientAdapter))
	} else if cfg.ModelAPIClientType == ModelAPIClientTypeCCPA {
		providers = append(providers, platform.NewCCPAModelProvider(modelClientAdapter))
	}
	if cfg.ModelAPIClientType == ModelAPIClientTypeGemini {
		providers = append(providers, platform.NewGeminiModelProvider())
	}
	if cfg.BeyondQuotaBucket != "" {
		providers = append(providers, platform.NewBeyondModelProvider())
	}
	if cfg.ModelOverride != "" {
		providers = append(providers, platform.NewStaticModelProvider(cfg.ModelOverride))
	}
	mergedProvider := platform.NewMergedModelProvider(providers...)
	platformClient := platform.NewPlatformClient(modelClientAdapter, mergedProvider)

	var baseModelClient modelapiinterface.ModelAPI
	var err error
	switch cfg.ModelAPIClientType {
	case ModelAPIClientTypeCCPA:
		var opts []modelapiccpa.Option
		if featureFactory != nil {
			opts = append(opts, modelapiccpa.WithFeatureProviderResolver(func(c context.Context, m commonpb.Model) experiments.FeatureProvider {
				return featureFactory.NewProvider(c, m)
			}))
		}
		if useAICredits != nil {
			opts = append(opts, modelapiccpa.WithUseAICreditsResolver(useAICredits))
		}
		baseModelClient = modelapiccpa.NewModelAPIClient(cac, opts...)
	case ModelAPIClientTypeGemini:
		baseModelClient, err = newGeminiModelAPIClient(cac)
		if err != nil {
			return nil, err
		}
	case ModelAPIClientTypeStubby:
		return nil, errStubbyNotSupported
	default:
		return nil, fmt.Errorf("unrecognized model API client type: %s", cfg.ModelAPIClientType)
	}

	gaiaEnv := "prod"
	if cfg.UseTestGaia {
		gaiaEnv = "test"
	}
	routingClient := NewRoutingClient(
		baseModelClient,
		cac,
		cfg.BeyondQuotaBucket,
		cfg.RequestCriticality,
		cfg.GoogleCloudProject,
		gaiaEnv,
		mergedProvider,
		sharedSessionIDFn,
		cfg.TrafficStreamSelfID,
	)
	model_config.SetGetModelInfosFunc(routingClient.GetModelInfos)

	return &serverClients{
		platformClient:           platformClient,
		modelAPIClient:           routingClient,
		codeAssistClient:         cac,
		clearcutClient:           clearcutClient,
		antigravityHubAuthClient: hubAuthClient,
	}, nil
}

// bearerTokenInterceptor injects Authorization: Bearer <token> on Connect requests when token is non-empty.
// orig: google3/third_party/jetski/language_server/language_server.bearerTokenInterceptor.func1 @0x143ad8c40 pclntab_size=128 conf=high
func bearerTokenInterceptor(token string) connect.UnaryInterceptorFunc {
	return func(next connect.UnaryFunc) connect.UnaryFunc {
		return func(ctx context.Context, req connect.AnyRequest) (connect.AnyResponse, error) {
			if token != "" {
				req.Header().Set("Authorization", "Bearer "+token)
			}
			return next(ctx, req)
		}
	}
}

// hostBridgeConnectClient implements HostBridgeServiceClient via connect.Client.
type hostBridgeConnectClient struct {
	getOAuthToken *connect.Client[hostbridgepb.GetOAuthTokenRequest, hostbridgepb.GetOAuthTokenResponse]
}

func (c *hostBridgeConnectClient) GetOAuthToken(ctx context.Context, req *connect.Request[hostbridgepb.GetOAuthTokenRequest]) (*connect.Response[hostbridgepb.GetOAuthTokenResponse], error) {
	return c.getOAuthToken.CallUnary(ctx, req)
}

// NewConnectHostBridge constructs a Connect-backed HostBridge client with a 5s timeout and bearer token auth.
// orig: google3/third_party/jetski/language_server/language_server.NewConnectHostBridge @0x143a052c0 pclntab_size=672 conf=high
func NewConnectHostBridge(baseURL, token string) HostBridge {
	httpClient := &http.Client{Timeout: 5 * time.Second}
	client := &hostBridgeConnectClient{
		getOAuthToken: connect.NewClient[hostbridgepb.GetOAuthTokenRequest, hostbridgepb.GetOAuthTokenResponse](
			httpClient,
			strings.TrimRight(baseURL, "/")+"/exa.host_bridge_pb.HostBridgeService/GetOAuthToken",
			connect.WithInterceptors(bearerTokenInterceptor(token)),
		),
	}
	return &connectHostBridge{client: client}
}

// GetOAuthToken retrieves the host's OAuthTokenInfo via HostBridgeService.GetOAuthToken.
// orig: google3/third_party/jetski/language_server/language_server.(*connectHostBridge).GetOAuthToken @0x143a05860 pclntab_size=352 conf=high
func (b *connectHostBridge) GetOAuthToken(ctx context.Context) (*hostbridgepb.OAuthTokenInfo, error) {
	resp, err := b.client.GetOAuthToken(ctx, connect.NewRequest(&hostbridgepb.GetOAuthTokenRequest{}))
	if err != nil {
		return nil, fmt.Errorf("failed to ask the host for its oauth token: %w", err)
	}
	return resp.Msg.GetTokenInfo(), nil
}

// Invoke relays a unary desktop remote-control RPC through the API relay transport.
// orig: google3/third_party/jetski/language_server/language_server.(*apiRelayTransport).Invoke @0x143a02a80 pclntab_size=896 conf=high
func (t *apiRelayTransport) Invoke(ctx context.Context, rpcPath string, payload []byte, headers map[string]string) ([]byte, map[string]string, error) {
	if err := authorizeDesktopRemoteControlCaller(ctx); err != nil {
		return nil, nil, err
	}
	var hdrCopy map[string]string
	if len(headers) > 0 {
		hdrCopy = make(map[string]string, len(headers))
		for k, v := range headers {
			hdrCopy[k] = v
		}
	}
	req := &apipb.ProxyCommandRequest{
		TargetInstanceUuid: proto.String(t.instanceID),
		RpcPath:            proto.String(rpcPath),
		Payload:            payload,
		Headers:            hdrCopy,
	}
	resp, err := t.apiClient.ProxyCommand(ctx, req)
	if err != nil {
		if errors.Is(err, rcclient.ErrTunnelUnavailable) {
			if !t.notResponding.Swap(true) && t.onTunnelUnavailable != nil {
				t.onTunnelUnavailable()
			}
		}
		return nil, nil, mapAPIClientError(err)
	}
	if t.notResponding.Swap(false) && t.onRecovered != nil {
		t.onRecovered()
	}
	return resp.GetPayload(), resp.GetHeaders(), nil
}

// Stream relays a server-streaming desktop remote-control RPC through the API relay transport.
// orig: google3/third_party/jetski/language_server/language_server.(*apiRelayTransport).Stream @0x143a02e00 pclntab_size=704 conf=high
func (t *apiRelayTransport) Stream(ctx context.Context, rpcPath string, payload []byte, headers map[string]string, onChunk func([]byte, map[string]string) error) error {
	if err := authorizeDesktopRemoteControlCaller(ctx); err != nil {
		return err
	}
	var hdrCopy map[string]string
	if len(headers) > 0 {
		hdrCopy = make(map[string]string, len(headers))
		for k, v := range headers {
			hdrCopy[k] = v
		}
	}
	req := &apipb.ProxyCommandRequest{
		TargetInstanceUuid: proto.String(t.instanceID),
		RpcPath:            proto.String(rpcPath),
		Payload:            payload,
		Headers:            hdrCopy,
	}
	err := t.apiClient.StreamProxyCommand(ctx, req, func(chunk *apipb.ProxyCommandResponse) error {
		if t.notResponding.Swap(false) && t.onRecovered != nil {
			t.onRecovered()
		}
		if onChunk == nil {
			return nil
		}
		return onChunk(chunk.GetPayload(), chunk.GetHeaders())
	})
	if err != nil {
		if errors.Is(err, rcclient.ErrTunnelUnavailable) {
			if !t.notResponding.Swap(true) && t.onTunnelUnavailable != nil {
				t.onTunnelUnavailable()
			}
		}
		return mapAPIClientError(err)
	}
	return nil
}

// Invoke relays a unary desktop remote-control RPC over a direct WebRTC mesh transport.
// orig: google3/third_party/jetski/language_server/language_server.(*meshTransport).Invoke @0x143a030c0 pclntab_size=864 conf=high
func (t *meshTransport) Invoke(ctx context.Context, rpcPath string, payload []byte, headers map[string]string) ([]byte, map[string]string, error) {
	if err := authorizeDesktopRemoteControlCaller(ctx); err != nil {
		return nil, nil, err
	}
	var hdrCopy map[string]string
	if len(headers) > 0 {
		hdrCopy = make(map[string]string, len(headers))
		for k, v := range headers {
			hdrCopy[k] = v
		}
	}
	respPayload, respHeaders, err := t.client.DoRequest(ctx, t.instanceID, rpcPath, payload, hdrCopy)
	if err != nil {
		var rpcErr *MeshRPCError
		if errors.As(err, &rpcErr) {
			return nil, nil, connect.NewError(connect.Code(rpcErr.Code), errors.New(rpcErr.Message))
		}
		return nil, nil, mapMeshTransportError(err)
	}
	return respPayload, respHeaders, nil
}

// Stream relays a server-streaming desktop remote-control RPC over a direct WebRTC mesh transport.
// orig: google3/third_party/jetski/language_server/language_server.(*meshTransport).Stream @0x143a03420 pclntab_size=800 conf=high
func (t *meshTransport) Stream(ctx context.Context, rpcPath string, payload []byte, headers map[string]string, onChunk func([]byte, map[string]string) error) error {
	if err := authorizeDesktopRemoteControlCaller(ctx); err != nil {
		return err
	}
	var hdrCopy map[string]string
	if len(headers) > 0 {
		hdrCopy = make(map[string]string, len(headers))
		for k, v := range headers {
			hdrCopy[k] = v
		}
	}
	err := t.client.DoStream(ctx, t.instanceID, rpcPath, payload, hdrCopy, onChunk)
	if err != nil {
		var rpcErr *MeshRPCError
		if errors.As(err, &rpcErr) {
			return connect.NewError(connect.Code(rpcErr.Code), errors.New(rpcErr.Message))
		}
		return mapMeshTransportError(err)
	}
	return nil
}

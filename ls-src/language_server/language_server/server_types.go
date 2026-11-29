package language_server

import (
	"context"
	"io"
	"net"
	"net/http"
	"sync"
	"sync/atomic"
	"time"

	"connectrpc.com/connect"
	"golang.org/x/sync/singleflight"

	"lsrestored/admin_controls/admincontrols"
	"lsrestored/cortex/command/sandboxproxy"
	"lsrestored/cortex/utils/authstore"
	"lsrestored/cortex/utils/mcp"
	"lsrestored/experiments"
	apipb "lsrestored/gen/devtools/jetski/boq/api/proto/api_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	hostbridgepb "lsrestored/gen/third_party/jetski/host_bridge_pb/host_bridge_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	netboxpb "lsrestored/gen/third_party/jetski/project_pb/netbox_config_go_proto"
	"lsrestored/language_server/auth_client/authclient"
	"lsrestored/language_server/code_assist_client/codeassistclient"
	"lsrestored/language_server/platform/platform"
	"lsrestored/language_server/platform/platforminterface"
	remoteplugin "lsrestored/language_server/remote_plugin"
	rcclient "lsrestored/language_server/remotecontrol/client"
	"lsrestored/modelapiinterface"
	"lsrestored/google3/devtools/jetski/telemetry/client/telemetryclient"
)

// ModelAPIClientType selects the primary LLM client backend in setUpClients.
type ModelAPIClientType int

const (
	ModelAPIClientTypeCCPA   ModelAPIClientType = 0
	ModelAPIClientTypeGemini ModelAPIClientType = 1
	ModelAPIClientTypeStubby ModelAPIClientType = 2
)

// EnvironmentConfig mirrors environment_config.EnvironmentConfig embedded at LanguageServerConfig+0x00.
type EnvironmentConfig struct {
	IsGoogleInternal bool
	DevMode          bool
	IsStaging        bool
	Environment      string
}

// JetboxConfig mirrors language_server.JetboxConfig (size=64).
type JetboxConfig struct {
	AgentManagerWebBundlePath string
	DevUIURL                  string
	JetboxVersion             string
	ReleaseChannel            string
}

// ProvisioningServiceConfig mirrors language_server.ProvisioningServiceConfig (size=48).
type ProvisioningServiceConfig struct {
	Addr            string
	Key             string
	Checkin         bool
	CheckinInterval time.Duration
}

// AndroidConfig mirrors language_server.AndroidConfig (size=72).
type AndroidConfig struct {
	ZerogHTTPSocketPath string
	ZerogTLSCertPath    string
	ZerogVMSSHSocketName string
	ZerogVMSSHKeyPath   string
	ZerogAppHostPort    int
}

// LanguageServerConfig holds the startup configuration for the language server
// (original size=1240, fields aligned to types_ls_m3_m7.txt).
type LanguageServerConfig struct {
	EnvironmentConfig
	UseEvalModelAPIClient           bool
	BrowserEvalEnv                  bool
	EnableEvalBrowserHost           bool
	EnableTelemetryInEval           bool
	HTTPSServerPort                 int
	HTTPServerPort                  int
	LspPort                         int
	HostBridgeURL                   string
	HostBridgeToken                 string
	ReadHostBridgeTokenFromStdin    bool
	UIBootstrapToken                string
	RequireAuthenticatedUIBootstrap bool
	ApiServerUrl                    string
	InferenceApiServerUrl           string
	CloudCodeServerURL              string
	ProxyServerURL                  string
	InstanceID                      string
	RemoteAgentUberProxySSOOverride string
	ExperimentModelOverride         commonpb.Model
	VeLogDumpPath                   string
	Metadata                        *commonpb.Metadata
	ExternalBaseOverlayConfig       *cortexpb.CascadeConfig
	DisableUnleash                  bool
	UseSnapshotMendelFP             bool
	DisableTelemetry                bool
	EnableLsp                       bool
	EnableProductAPI                bool
	EnableConversationLeases        bool
	CDE                             bool
	WorkspaceId                     string
	ParentPipePath                  string
	ExitOnStdinClose                bool
	CsrfToken                       string
	RunCommandCsrfToken             string
	ReadHubAuthSecretFromStdin      bool
	HubAuthSecret                   string
	FileWatchMaxDirCount            int
	MaxNumTrackedWorkspaces         int
	UseLocalChrome                  bool
	AppDataDir                      string
	GeminiDir                       string
	ConfigDir                       string
	ForceContribVariant             string
	LimitGoMaxProcs                 int
	RunningInXbox                   bool
	RunningInActor                  bool
	XboxToolUsePort                 int
	ForceUseCloudCodeAPI            bool
	ModelAPIClientType              ModelAPIClientType
	ModelOverride                   string
	CustomModels                    []*commonpb.ModelInfo
	GenerativeServiceAddr           string
	BeyondServiceAddr               string
	BeyondQuotaBucket               string
	RequestCriticality              string
	GoogleCloudProject              string
	TrafficStreamSelfID             string
	BlockOnMcpInit                  bool
	RemoteAccessible                bool
	AllowedIngressOrigins           []string
	ServeHubOverAutobahn            bool
	ValidateCorpSSO                 bool
	AdditionalAuthorizedUsers       []string
	Standalone                      bool
	UseStubbyAuth                   bool
	StubbyAuthCloudProject          string
	StubbyAuthCloudLocation         string
	StubbyAuthMode                  codeassistclient.AuthMode
	UseHostAuth                     bool
	UseTestGaia                     bool
	UseMockedData                   bool
	MockFixture                     string
	CLI                             bool
	IsJetski                        bool
	EnableTerminalSandbox           bool
	Headless                        bool
	HeadlessAuthWriter              io.Writer
	TokenFilePath                   string
	JetboxConfig                    JetboxConfig
	PersistentMode                  bool
	AntigravityHub                  bool
	InteractiveCLIHub               bool
	EnableComputerUseSubagent       bool
	EnableComputerUseScriptMode     bool
	EnableComputerUseForeground     bool
	EnableComputerRemoteView        bool
	EnableComputerRemoteHost        bool
	RemoteControlOnLaunch           bool
	RemoteControlVersion            string
	RemoteControlNameOverride       string
	StartupWarning                  string
	AutoUpdate                      bool
	ProvisioningService             ProvisioningServiceConfig
	AndroidConfig                   AndroidConfig
}

// serverClients holds the core clients wired by setUpClients (original size=56).
type serverClients struct {
	platformClient           *platform.PlatformClient
	modelAPIClient           modelapiinterface.ModelAPI
	codeAssistClient         *codeassistclient.CodeAssistClient
	clearcutClient           *telemetryclient.AntigravityClient
	antigravityHubAuthClient authclient.Client
}

// parsedURL holds a parsed model URL such as "gemini-api://gemini-2.5-pro".
// Original layout size=56: Scheme +0x00, Address +0x10, Model +0x20, Params +0x30.
type parsedURL struct {
	Scheme  string
	Address string
	Model   string
	Params  map[string]string
}

type routingClientInternal struct{}

// RoutingClient routes Generate/ModelInfo requests across CCPA and GenAI SDK Gemini backends.
// Original layout size=160 (types_ls_m3_m7.txt).
type RoutingClient struct {
	modelapiinterface.ModelAPI
	codeAssistClient      *codeassistclient.CodeAssistClient
	geminiClient          modelapiinterface.ModelAPI
	mu                    *sync.Mutex
	beyondQuotaBucket     string
	requestCriticality    string
	googleCloudProject    string
	gaiaEnv               string
	modelProvider         platform.ModelConfigProvider
	sharedSessionIDFn     func(context.Context) bool
	trafficStreamSelfID   string
	routingClientInternal routingClientInternal
}

// HostBridge abstracts host-side capabilities exposed over the HostBridge RPC channel.
type HostBridge interface {
	GetOAuthToken(ctx context.Context) (*hostbridgepb.OAuthTokenInfo, error)
}

// HostBridgeServiceClient mirrors host_bridge_go_proto_connect.HostBridgeServiceClient.
type HostBridgeServiceClient interface {
	GetOAuthToken(ctx context.Context, req *connect.Request[hostbridgepb.GetOAuthTokenRequest]) (*connect.Response[hostbridgepb.GetOAuthTokenResponse], error)
}

type connectHostBridge struct {
	client HostBridgeServiceClient
}

// ProxyCommandClient abstracts *rcclient.APIClient for apiRelayTransport.
type ProxyCommandClient interface {
	ProxyCommand(ctx context.Context, req *apipb.ProxyCommandRequest) (*apipb.ProxyCommandResponse, error)
	StreamProxyCommand(ctx context.Context, req *apipb.ProxyCommandRequest, onChunk func(*apipb.ProxyCommandResponse) error) error
}

// apiRelayTransport relays desktop remote-control RPCs through the Cloud Code API relay.
// Original layout size=48.
type apiRelayTransport struct {
	apiClient           ProxyCommandClient
	instanceID          string
	notResponding       atomic.Bool
	onTunnelUnavailable func()
	onRecovered         func()
}

// MeshRPCError represents an RPC-level error returned by a remote peer over WebRTC mesh.
type MeshRPCError struct {
	Code    int32
	Message string
}

func (e *MeshRPCError) Error() string { return e.Message }

// MeshClient abstracts meshclient.MeshClient (WebRTC mesh transport is OUT of core scope).
type MeshClient interface {
	DoRequest(ctx context.Context, instanceID, rpcPath string, payload []byte, headers map[string]string) ([]byte, map[string]string, error)
	DoStream(ctx context.Context, instanceID, rpcPath string, payload []byte, headers map[string]string, onChunk func([]byte, map[string]string) error) error
}

// meshTransport relays desktop remote-control RPCs over a direct WebRTC mesh session.
// Original layout size=24.
type meshTransport struct {
	client     MeshClient
	instanceID string
}

// bootstrapTokenEntry tracks a registered bootstrap token hash and expiration.
type bootstrapTokenEntry struct {
	expiresAt time.Time
	oneTime   bool
}

// BootstrapTokenManager issues, validates, and burns one-time or persistent UI bootstrap tokens.
// Original layout size=24: mu +0x00, tokens +0x08, ttl +0x10.
type BootstrapTokenManager struct {
	mu     sync.Mutex
	tokens map[[32]byte]bootstrapTokenEntry
	ttl    time.Duration
}

// Minimal interfaces for OUT-of-scope local managers referenced by M3/M7 handlers.

type cascadeIdleChecker interface {
	IsAllFullyIdle() bool
}

type mcpManagerInterface interface {
	SetRemoteOAuth(remote mcp.RemoteOAuth)
	CompleteMcpOAuth(ctx context.Context, serverName, authCode string) error
	DisconnectMcpOAuth(ctx context.Context, serverName, account string) error
	StartMcpOAuthSignIn(ctx context.Context, serverName string, mode lspb.PluginAuthSignInMode, onConnected func()) (string, lspb.PluginAuthSignInMode, error)
}

type remotePluginReconciler interface {
	Reset()
}

type jetboxStateStore interface {
	GetState() any
	Subscribe(fn func(any)) func()
}

type migrationsRunner interface {
	RunMigrations(ctx context.Context) error
}

type profilerHandle interface {
	Stop()
}

// ContextProviderPath abstracts fs.Path for context provider auth resolution.
type ContextProviderPath interface {
	IsZero() bool
	RawPath() string
	Name() string
}

// DiscoveredContextProvider mirrors customizations.DiscoveredContextProvider fields read by auth helpers.
type DiscoveredContextProvider struct {
	PluginName string
	PluginDir  ContextProviderPath
	Command    []string
}

// cachedPluginAuthConfig mirrors language_server.cachedPluginAuthConfig (size=24).
type cachedPluginAuthConfig struct {
	cfg *netboxpb.NetboxConfig
	err error
}

// contextProviderAuthSpec mirrors language_server.contextProviderAuthSpec (size=80).
type contextProviderAuthSpec struct {
	loadErr  error
	cfg      *netboxpb.NetboxConfig
	cli      string
	rules    []sandboxproxy.AuthRule
	provider string
}

// cachedContextProviderAuthSession mirrors language_server.cachedContextProviderAuthSession (size=48).
type cachedContextProviderAuthSession struct {
	provider  string
	env       map[string]string
	expiresAt time.Time
}

// contextProviderAuthFailure mirrors language_server.contextProviderAuthFailure (size=16).
type contextProviderAuthFailure struct {
	reason string
}

// resolvedContextProviderAuth holds the resolved auth environment and metadata for a context provider.
type resolvedContextProviderAuth struct {
	authenticated bool
	gen           uint64
	userScope     string
	hasUserScope  bool
	sessionKey    string
	provider      string
	spec          contextProviderAuthSpec
	env           map[string]string
}

// contextProviderRegistry caches plugin auth configs, CLI rules, and 5m auth sessions.
// Original layout size=120.
type contextProviderRegistry struct {
	mu              sync.Mutex
	gen             uint64
	cached          bool
	closed          bool
	authCacheGen    uint64
	pluginAuth      map[string]cachedPluginAuthConfig
	authSpecs       map[string]contextProviderAuthSpec
	authSessionsGen uint64
	authSessions    map[string]cachedContextProviderAuthSession
	newAuthStore    func(*netboxpb.NetboxConfig) (authstore.Store, error)
	now             func() time.Time
}

// PluginAuthCatalogEntry describes a plugin auth provider returned by installed plugin discovery.
type PluginAuthCatalogEntry struct {
	Plugin            string
	Provider          string
	Type              string
	Domains           []string
	Scopes            []string
	StorageKey        string
	CLIs              []string
	Optional          bool
	Description       string
	SetupInstructions string
	SetupURL          string
	Auth              *netboxpb.NetboxAuth
	InstallDir        string
}

// Server holds the language server state relevant to M3, M6, and M7.
type Server struct {
	hubServingMs              atomic.Int64
	config                    *LanguageServerConfig
	featureProviderFactory    experiments.FeatureProviderFactory
	snapshotFeatureFactory    experiments.FeatureProviderFactory
	httpPort                  int
	httpsPort                 int
	originChecker             func(string) bool
	remoteAuthOriginOnce      sync.Once
	remoteAuthOriginChecker   func(*http.Request, string) bool
	dynamicAllowedOrigins     sync.Map
	dynamicAllowedHosts       sync.Map
	bootstrapTokenManager     *BootstrapTokenManager
	hostMintedBootstrapToken  atomic.Bool
	localHTTPPort             int
	localHTTPListener         net.Listener
	httpClient                *http.Client
	platformClient            platforminterface.Client
	modelAPIClient            modelapiinterface.ModelAPI
	telemetryClient           *telemetryclient.AntigravityClient
	cascadeManager            cascadeIdleChecker
	contextProviders          contextProviderRegistry
	mcpManager                mcpManagerInterface
	pluginMcpAuthMu           sync.Mutex
	pluginMcpAuthSeen         bool
	pluginMcpAuthOn           bool
	pluginMcpAuthWatchOnce    sync.Once
	jetboxStateStore          jetboxStateStore
	migrationsManager         migrationsRunner
	authProvider              codeassistclient.AuthProvider
	codeAssistClient          *codeassistclient.CodeAssistClient
	authPolicy                admincontrols.AuthPolicy
	remotePluginCredsOnce     sync.Once
	remotePluginCreds         *remoteplugin.Manager
	remotePluginSignInMu      sync.Mutex
	remotePluginSignInPending map[string]chan struct{}
	remotePluginListSync      singleflight.Group
	remoteMcpReloadedFor      map[string]string
	remoteMcpSyncMu           sync.Mutex
	remoteMcpReloadMu         sync.Mutex
	remoteMcpReloadGen        uint64
	remoteMcpInitMu           sync.Mutex
	remoteMcpInitStopped      bool
	remoteMcpInitCancel       context.CancelFunc
	remoteMcpInitWG           sync.WaitGroup
	remotePluginSync          remotePluginReconciler
	remotePluginSyncMu        sync.Mutex
	remotePluginSyncStopped   bool
	remotePluginSyncCancels   map[uint64]context.CancelFunc
	remotePluginSyncWatchCancel context.CancelFunc
	mendelStateCache          *experiments.MendelStateCache
	mendelFlagsLoadWaitTimeout time.Duration
	postAuthInitMu            sync.Mutex
	postAuthClosed            bool
	postAuthDrainedSeq        uint64
	postAuthStopped           atomic.Bool
	postAuthLogoutSeq         atomic.Uint64
	postAuthWG                sync.WaitGroup
	postAuthRunMu             sync.Mutex
	postAuthCancel            context.CancelFunc
	postAuthRunSeq            uint64
	postAuthRunCancel         context.CancelFunc
	profilerMu                sync.Mutex
	profilerStopped           bool
	profiler                  profilerHandle
	profilerCancel            context.CancelFunc
	memoryMonitorMu           sync.Mutex
	memoryMonitorStopped      bool
	memoryMonitorCancel       context.CancelFunc
	memoryMonitorDone         chan struct{}
	authClient                authclient.Client
	ctx                       context.Context
	remoteControlMu           sync.Mutex
	remoteControlCancel       context.CancelFunc
	remoteControlDone         chan struct{}
	remoteControlDraining     chan struct{}
	remoteControlSessionActive atomic.Bool
	desktopRCMu               sync.Mutex
	aicodeScopeSignOutWaiting atomic.Bool
	aicodeScopeSignOutMu      sync.Mutex
	aicodeScopeSignOutPollInterval time.Duration
	aicodeScopeIsIdle         func() bool

	// Test/integration hooks for OUT-of-scope local managers (plugin dir, MCP reload, UI browser open).
	loadPluginAuthConfigFn              func(ctx context.Context, dir ContextProviderPath) (*netboxpb.NetboxConfig, error)
	describePluginAuthFn                func(ctx context.Context, plugin string) ([]PluginAuthCatalogEntry, error)
	lookupPluginAuthProviderFn          func(ctx context.Context, plugin, provider string) (*netboxpb.NetboxAuth, error)
	unboundPluginMcpServerFn            func(ctx context.Context, plugin, provider string) (string, bool)
	catalogMcpServersFn                 func(ctx context.Context, plugin string) []*lspb.CatalogPluginMcpServer
	mcpServerPluginFn                   func(ctx context.Context, serverName string) (plugin, serverURL string, ok bool)
	reconcileGlobalPluginMcpServersFn   func(ctx context.Context)
	reloadMcpServerInBackgroundFn       func(serverName string)
	reloadPluginMcpServersWithCredFn      func(storageKey string)
	reloadPluginMcpServersWhenDoneFn      func(storageKey string, done <-chan error)
	reloadPluginMcpServersIfUserChangedFn func(ctx context.Context)
	syncPluginAdminControlsFn           func(ctx context.Context)
	resetContextProvidersWithCredFn     func(storageKey string)
	openBrowserFn                       func(rawURL string) error
	activeUserEmailFn                   func(ctx context.Context) string
	onPostAuthHook                      func(ctx context.Context, fromBoot bool)
	onStopDesktopRemoteControlAsync     func()

	// Clean-room runtime state for CreateLanguageServerAndServe & Connect/gRPC-Web HTTP serving.
	rt *runtimeState
}

// remoteMcpOAuth adapts *Server to mcp.RemoteOAuth for catalog MCP servers backed by remote_plugin.
// Original layout size=8.
type remoteMcpOAuth struct {
	s *Server
}

// Ensure *rcclient.APIClient satisfies ProxyCommandClient.
var _ ProxyCommandClient = (*rcclient.APIClient)(nil)

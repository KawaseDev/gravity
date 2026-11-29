// Package codeassistclient implements outbound HTTP/gRPC transport, TLS/CA/proxy handling,
// client identity/headers, OAuth/credential providers, generation streaming, and control-plane
// RPCs for Antigravity's local backend.
package codeassistclient

import (
	"context"
	"crypto/x509"
	"errors"
	"net"
	"net/http"
	"os"
	"regexp"
	"sync"
	"sync/atomic"
	"time"

	"golang.org/x/oauth2"
	"golang.org/x/sync/singleflight"
	"google.golang.org/grpc"

	baicmgmtpb "lsrestored/gen/google/cloud/businessaicode/v1beta_management_service_go_proto"
	aicodemgmtpb "lsrestored/gen/google/gca/aicode/v1main_management_service_go_proto"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_go_proto"
	jetskipb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_jetski_service_go_proto"
	predpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	chatpb "lsrestored/gen/third_party/jetski/chat_pb/chat_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	hostbridgepb "lsrestored/gen/third_party/jetski/host_bridge_pb/host_bridge_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/go_utils/cache"
	"lsrestored/google3/security/cacerts/for_connecting_to_google/go/cacerts"
	"lsrestored/modelapiinterface"
	"lsrestored/models/model_config"
)

// AuthMode identifies the active backend routing / billing mode.
type AuthMode string

// Entitlement wraps the active user tier entitlement.
type Entitlement struct {
	UserTier string
}

// AuthProvider abstracts credential acquisition, HTTP client construction, endpoint resolution,
// and header stamping across all authentication backends.
// Verified in typedump @0x14a6727b8 (18 methods).
type AuthProvider interface {
	GetAuthMethod() string
	GetCAICProject(ctx context.Context) (string, error)
	GetEndpointURL(ctx context.Context) string
	GetEntitlement(ctx context.Context) (*Entitlement, error)
	GetGCPLocation(ctx context.Context) (string, error)
	GetHTTPClient(ctx context.Context, onTokenChanged func()) (*http.Client, error)
	GetTokenSource(ctx context.Context) (oauth2.TokenSource, bool, error)
	GetUserAgentName() string
	GetUserTier() (string, string)
	GetWIFProvider() string
	IsBusinessEnterprise(ctx context.Context) bool
	IsBusinessPayGo(ctx context.Context) (bool, error)
	IsEval() bool
	ResolveAuthMode(ctx context.Context) (AuthMode, error)
	SetEndpointURL(url string)
	SetHTTPHeaders(req *http.Request)
	SetUserTier(tier, displayName string)
	ShouldUseCAICProjectAsOverride() bool
}

// HostBridgeOAuthTokenProvider is the ls-side client interface to Electron's HostBridgeService.
type HostBridgeOAuthTokenProvider interface {
	GetOAuthToken(ctx context.Context) (*hostbridgepb.OAuthTokenInfo, error)
}

// ModelCatalogProvider exposes the cached available models catalog.
type ModelCatalogProvider interface {
	GetModelCatalog(ctx context.Context) (*predpb.FetchAvailableModelsResponse, error)
}

// StoredTokenUpdater updates a persisted StoredToken atomically in place.
type StoredTokenUpdater interface {
	UpdateStoredToken(fn func(*StoredToken)) error
}

// TokenInvalidator notifies a TokenSource that an access token was rejected (e.g. HTTP 401).
type TokenInvalidator interface {
	InvalidateToken(accessToken string)
}

// SaveTokenOption mutates a SaveTokenConfig before persistence.
type SaveTokenOption func(*SaveTokenConfig)

// EnterpriseMetadata holds project/region/tier metadata persisted for enterprise/GCP logins.
type EnterpriseMetadata struct {
	ProjectID       string
	Region          string
	UserTier        string
	TierDisplayName string
}

// SaveTokenConfig holds optional fields passed to TokenStorage.SaveToken.
type SaveTokenConfig struct {
	WIFProvider        *string
	WriterID           *string
	EnterpriseMetadata *EnterpriseMetadata
}

// TokenStorage persists OAuth tokens and account/project/tier metadata.
type TokenStorage interface {
	LoadStoredToken() (*StoredToken, error)
	LoadToken() (*oauth2.Token, string, string, string, string, error)
	RemoveToken() error
	SaveProjectAndRegion(projectID, region string) error
	SaveToken(token *oauth2.Token, authMethod string, opts ...SaveTokenOption) error
	SaveUserTier(tier, displayName string) error
}

// WireProtocolProvider optionally reports the wire protocol name for a converter.
type WireProtocolProvider interface {
	GetWireProtocol() string
}

// ContentConverter converts between internal CCPA protos and backend-specific wire payloads.
type ContentConverter interface {
	ToGenerateContentResponse(ctx context.Context, body string) (*predpb.GenerateContentResponse, error)
	ToRequestPayload(ctx context.Context, req *predpb.GenerateContentRequest) ([]byte, map[string]string, error)
	ToStreamGenerateContentResponse(ctx context.Context, chunk streamResponseChunk) (*predpb.GenerateContentResponse, error)
}

type gcpTOSTokenProvider interface {
	isLastTokenGCPTOS() bool
}

type streamResponseChunk struct {
	EventChunk string
	DataChunk  string
}

// AnalyticsEventRecorder records client analytics events.
type AnalyticsEventRecorder func(ctx context.Context, eventName string, attributes map[string]string)

// StoredToken is the JSON-serialized credential & account state persisted in file/keyring storage.
// Layout verified in typedump (size=160).
type StoredToken struct {
	Token                      *oauth2.Token `json:"token"`
	AuthMethod                 string        `json:"auth_method,omitempty"`
	IDTokenEmail               string        `json:"id_token_email,omitempty"`
	WIFProvider                string        `json:"wif_provider,omitempty"`
	SavedWIFProvider           string        `json:"saved_wif_provider,omitempty"`
	ProjectID                  string        `json:"project_id,omitempty"`
	Region                     string        `json:"region,omitempty"`
	UserTier                   string        `json:"user_tier,omitempty"`
	TierDisplayName            string        `json:"tier_display_name,omitempty"`
	WriterID                   string        `json:"writer_id,omitempty"`
	AICodeScopeSignOutAttemptedAt int64      `json:"aicode_scope_sign_out_attempted_at,omitempty"`
}

// RemoteAgentModelOption describes a model available for remote agent execution.
type RemoteAgentModelOption struct {
	Model       commonpb.Model
	DisplayName string
	Description string
	IsDefault   bool
}

type peopleAPIUserInfo struct {
	ID      string
	Email   string
	Name    string
	Picture []byte
}

type aicodeLocationToken struct {
	epoch uint64
	seq   uint64
}

type cachedAICodeConfig struct {
	resp      *aicodemgmtpb.FetchConfigResponse
	timestamp time.Time
	tok       aicodeLocationToken
}

type aicodeConfigCache struct {
	mu           sync.Mutex
	ttl          time.Duration
	fetchFn      func(context.Context) (*aicodemgmtpb.FetchConfigResponse, aicodeLocationToken, error)
	isValid      func(aicodeLocationToken) bool
	isAuthStale  func(aicodeLocationToken) bool
	currentEpoch func() uint64
	cached       *cachedAICodeConfig
	group        *singleflight.Group
	groupEpoch   uint64
}

type vertex3PProbeKey struct {
	project  string
	location string
	vertexID string
}

type vertex3PProbeCacheEntry struct {
	accessible bool
	probedAt   time.Time
}

type vertex3PProbeCache struct {
	mu      sync.Mutex
	gen     uint64
	entries map[vertex3PProbeKey]vertex3PProbeCacheEntry
}

type cachedCRMPage struct {
	projects      []*lspb.GcpProject
	nextPageToken string
	pageSize      int
}

type gcpProjectDiscoveryCache struct {
	mu        sync.Mutex
	sf        singleflight.Group
	gen       uint64
	credKey   string
	pages     map[string]cachedCRMPage
	expiresAt time.Time
	now       func() time.Time
}

type ccpaLoadSnapshot struct {
	resp      *v1internalpb.LoadCodeAssistResponse
	latency   time.Duration
	fetchedAt time.Time
	epoch     uint64
}

type ccpaModelsSnapshot struct {
	resp      *predpb.FetchAvailableModelsResponse
	latency   time.Duration
	fetchedAt time.Time
	epoch     uint64
}

// GenerateStreamRequest specifies parameters for CodeAssistClient.GenerateStream.
// Layout verified in typedump (size=152).
type GenerateStreamRequest struct {
	Model                         commonpb.Model
	CustomModelInfoOverride       *commonpb.ModelInfo
	SystemPrompt                  string
	Messages                      []*chatpb.ChatMessagePrompt
	Tools                         []*chatpb.ChatToolDefinition
	ToolChoice                    *chatpb.ChatToolChoice
	CompletionConfig              *commonpb.CompletionConfiguration
	ConversationID                string
	TrajectoryReference           *cortexpb.CortexTrajectoryReference
	RequestType                   modelapiinterface.RequestType
	EnableAICredits               bool
	RetryOnModelCapacityExhausted bool
	CustomMetadata                map[string]string
}

type baicModelCatalogEntry struct {
	ModelName   string
	DisplayName string
}

type baicInferenceTracker struct {
	mu sync.Mutex
}

func (t *baicInferenceTracker) clear() {
	if t == nil {
		return
	}
	t.mu.Lock()
	t.mu.Unlock()
}

type baicAttemptRecorder struct {
	client         *CodeAssistClient
	state          *baicTelemetry
	requestedModel string
	streaming      bool
	finished       bool
	firstChunkAt   time.Time
	err            error
	decodeFailed   bool
	abandoned      bool
	candidateCount int32
	toolCallsCount int32
	modelVersion   string
	filePath       string
}

func (c *CodeAssistClient) startBAICAttempt(_ context.Context, _ *http.Request, requestedModel string, streaming bool) *baicAttemptRecorder {
	// baictelemetry package is OUT per TASK.md Sec 4.1 M6; return minimal recorder preserving call sites.
	return &baicAttemptRecorder{
		client:         c,
		state:          &c.baicTelemetry,
		requestedModel: requestedModel,
		streaming:      streaming,
	}
}

func (r *baicAttemptRecorder) observe(resp *predpb.GenerateContentResponse, err error) {
	if r == nil {
		return
	}
	if err != nil {
		r.err = err
		return
	}
	if resp == nil || resp.GetResponse() == nil {
		return
	}
	if r.firstChunkAt.IsZero() {
		r.firstChunkAt = time.Now()
	}
	if mv := resp.GetResponse().GetModelVersion(); mv != "" {
		r.modelVersion = mv
	}
	for _, cand := range resp.GetResponse().GetCandidates() {
		r.candidateCount++
		if cand.GetContent() == nil {
			continue
		}
		for _, part := range cand.GetContent().GetParts() {
			if part.GetFunctionCall() != nil {
				r.toolCallsCount++
			}
		}
	}
}

func (r *baicAttemptRecorder) finish(err error, abandoned bool) {
	if r == nil || r.finished {
		return
	}
	r.finished = true
	if err != nil {
		r.err = err
	}
	r.abandoned = abandoned
}

type baicTelemetry struct {
	once        sync.Once
	initialized atomic.Bool
	tracker     *baicInferenceTracker
	sender      any // *baictelemetry.AsyncSender (OUT per TASK.md Sec 4.1 M6)
}

type hostTokenSourceKey struct {
	accessToken    string
	refreshToken   string
	expiryUnixNano int64
	isGcpTos       bool
}

type emittedTokenKey struct {
	accessToken  string
	refreshToken string
	expiryNano   int64
}

type refreshFlight struct {
	done           chan struct{}
	tok            *oauth2.Token
	err            error
	leaderCanceled bool
}

type refreshingTokenSource struct {
	defaultCtx  context.Context
	refresh     func(context.Context, string) (*oauth2.Token, error)
	earlyExpiry time.Duration
	now         func() time.Time
	mu          sync.Mutex
	tok         *oauth2.Token
	invalidated bool
	flight      *refreshFlight
	emittedSeq  uint64
	emitted     map[emittedTokenKey]uint64
}

// CodeAssistClient is the primary outbound Google/CloudCode/AICode/BusinessAICode/Vertex client.
// Field layout matches typedump (size=776).
type CodeAssistClient struct {
	AuthProvider AuthProvider

	getOAuthTokenMu             sync.Mutex
	peopleInfoCache             *cache.Cache[*peopleAPIUserInfo]
	availableModelsCache        *cache.Cache[*predpb.FetchAvailableModelsResponse]
	remoteAgentModelsCache      *cache.Cache[[]*RemoteAgentModelOption]
	modelCatalogMu              sync.Mutex
	modelCatalogResp            *predpb.FetchAvailableModelsResponse
	modelCatalog                model_config.Catalog
	userInfoCache               *cache.Cache[*jetskipb.FetchUserInfoResponse]
	loadCodeAssistResponseCache *cache.Cache[*v1internalpb.LoadCodeAssistResponse]
	fetchAdminControlsCache     *cache.Cache[*v1internalpb.FetchAdminControlsResponse]
	fetchBAICAdminControlsCache *cache.Cache[*baicmgmtpb.AdminControls]
	retrieveUserQuotaSummaryCache *cache.Cache[*predpb.RetrieveUserQuotaSummaryResponse]
	aicodeConfigCache           *aicodeConfigCache
	isGoogleInternal            bool

	vertexServiceTierMu sync.RWMutex
	vertexServiceTier   string

	vertex3PProbeCache vertex3PProbeCache
	gcpProjectCache    gcpProjectDiscoveryCache

	analyticsEventRecorderMu sync.RWMutex
	analyticsEventRecorder   AnalyticsEventRecorder
	orchestratorSynthesized  atomic.Bool

	aicodeScopeMu                  sync.Mutex
	aicodeScopeCooldownUntil       time.Time
	aicodeScopeFallbackReportedUntil time.Time
	aicodeScopeReported            bool
	fallbackTelemetryInFlight      atomic.Int32
	aicodeScopeMissing             bool
	aicodeLocationBlocked          bool
	aicodeLocationNextSeq          uint64
	aicodeLocationAppliedSeq       uint64
	aicodeLocationBlockSeq         uint64
	onMissingAICodeScope           func(context.Context)
	aicodeScopeCallbacks           sync.WaitGroup
	aicodeScopeTokenStorage        TokenStorage
	aicodeScopeRemediationsRecorded map[string]bool
	aicodeScopeSignOutAttempted    bool
	aicodeScopeSignOutAttemptedLoaded bool
	signedOut                      atomic.Bool

	userIDFetching      atomic.Bool
	userIDFetchFailedAt atomic.Int64

	telemetryLocked            atomic.Bool
	telemetryMu                sync.Mutex
	authGen                    uint64
	backendUserSettings        *jetskipb.UserSettings
	telemetryDisabledPersisted bool
	telemetryPersistDone       chan struct{}
	telemetryPersistWg         sync.WaitGroup

	voiceConnMu sync.Mutex
	voiceConnKey string
	voiceConn   *grpc.ClientConn
	voiceProbe  *DialProbe

	shadowCallAICodeFetchLicenses atomic.Bool
	useAICodeFetchLicenses        atomic.Bool
	aicodeHandoffDone             atomic.Bool
	lastPureCCPALoad              atomic.Pointer[ccpaLoadSnapshot]
	authEpoch                     atomic.Uint64
	credentialEpoch               atomic.Uint64
	fetchLicensesShadowEvals      sync.WaitGroup

	bundleDirDeniedMu    sync.Mutex
	bundleDirDeniedUntil time.Time
	bundleDirDeniedErr   error
	bundleDirNow         func() time.Time

	baicTelemetry         baicTelemetry
	lastPureCCPAModels    atomic.Pointer[ccpaModelsSnapshot]
	shadowModelsDiffEnabled atomic.Bool
	modelsShadowDiffs     sync.WaitGroup
}

// AuthProvider concrete structs (methods restored in M2/M3).

type AntigravityHubAuthProvider struct {
	mu                    sync.Mutex
	tokenGen              uint64
	tokenInfo             *lspb.OAuthTokenInfo
	tokenSource           oauth2.TokenSource
	cachedTokenSource     *refreshingTokenSource
	cachedTokenIsGcpTos   bool
	lastAppliedEmittedSeq uint64
	lastNotifiedAccessToken string
	endpointURL           string
	baseHTTPClient        *http.Client
	projectID             string
	location              string
	devMode               bool
	configCloudCodeURL    string
	userTier              string
	tierDisplayName       string
	wifProvider           string
	savedWIFProvider      string
	lockedWIFProvider     string
	authMethod            string
	downscopedMintMu      sync.Mutex
	downscopedRefreshToken string
	downscopedToken       *oauth2.Token
	tokenURLOverride      string
	tokenExchangeTimeout  time.Duration
	OnTokenRefreshed      func(*oauth2.Token)
	OnLicenseInvalidated  func(string)
}

type CLIAuthProvider struct {
	baseHTTPClient      *http.Client
	urlMu               sync.RWMutex
	endpointURL         string
	tokenMu             sync.Mutex
	tokenSource         oauth2.TokenSource
	quotaProject        string
	location            string
	userTier            string
	tierDisplayName     string
	tokenStorage        TokenStorage
	authMethod          string
	getQuotaProject     func(context.Context) string
	getGCPLocation      func(context.Context) string
	getUserTier         func(context.Context) string
	getIsBusinessAuth   func(context.Context) bool
	getIsADC            func(context.Context) bool
	tokenChanged        bool
	wifProvider         string
	enableBusinessLogin bool
}

type GeminiAPIKeyAuthProvider struct {
	urlMu       sync.RWMutex
	endpointURL string
}

type HostAuthProvider struct {
	hostBridge           HostBridgeOAuthTokenProvider
	configCloudCodeURL   string
	endpointURL          string
	urlMu                sync.RWMutex
	baseHttpClient       *http.Client
	tokenSourceMu        sync.Mutex
	cachedTokenSource    *refreshingTokenSource
	cachedTokenSourceKey hostTokenSourceKey
	lastTokenIsGcpTos    atomic.Bool
}

type StandaloneAuthProvider struct {
	baseHTTPClient *http.Client
	urlMu          sync.RWMutex
	endpointURL    string
	tokenMu        sync.Mutex
	tokenSource    oauth2.TokenSource
}

type StubbyAuthProvider struct {
	endpointURL string
}

type requestPurposeKey struct{}
type requestAuthEpochKey struct{}
type ccpaCallURLKey struct{}

// Package-level configuration variables, caches, and sentinels initialized in init().
var (
	// Wire-identity configuration globals (populated by main.main from CLI flags).
	// orig globals: 0x14c86fa20 (SubclientType), 0x14c86fa30 (HostPath), 0x14c86fa40 (ProxyClient).
	SubclientType string
	HostPath      string
	ProxyClient   string

	// OAuth client override flags (populated by main.main from --override_* flags).
	// orig globals: 0x14c86faa0, 0x14c86fab0, 0x14c86fac0, 0x14c86fad0.
	OverrideOAuthClientID             string
	OverrideOAuthClientSecret         string
	OverrideBusinessOAuthClientID     string
	OverrideBusinessOAuthClientSecret string

	// Build CL override for tests (orig .bss global 0x14c8d64c8).
	buildCLOverride int

	// User-Agent app name override (orig .bss atomic pointer 0x14c866078).
	userAgentNameOverride atomic.Pointer[string]

	// Sentinels initialized in init() (and static .data sentinels).
	errStaleAICodeRequest    error
	errCannotDownscopeAICode error
	errCodeAssistRequest     error
	errTelemetryLocked       error
	errProxyConnectRefused   = errors.New("proxy refused CONNECT")
	errStreamClosed          = errors.New("stream closed")

	// Package-level maps and regexes initialized in init().
	userInfoEndpointURL string
	googleRootCerts     func() *x509.CertPool
	preTLSDialFunc      func(ctx context.Context, network, addr string) (net.Conn, error)

	defaultBaseTransport  *http.Transport
	cloudCodeTransportMu  sync.Mutex
	cloudCodeTransports   map[transportCacheKey]*http.Transport

	customRootCAMu    sync.Mutex
	customRootCACache customRootCACacheEntry

	// Maps initialized in init() @0x142d3a5e0 and map.init.0 @0x142d3ae80:
	hubProxyHostClients       map[string]bool                  // 0x14c8660c0: {"vscode", "visualstudio", "eclipse"}
	modelAliasMap             map[string]string                // 0x14c8660c8
	baicModelCatalogMap       map[string]baicModelCatalogEntry // 0x14c8660d0 (38 entries from map.init.0)
	baicModelAliasMap         map[string]string                // 0x14c8660d8
	validAgentTypes           map[string]bool                  // 0x14c866080: {"", "agent", "custom_agent"}
	aicodePredictionEndpoints map[string]bool                  // 0x14c866088
	aicodeManagementEndpoints map[string]bool                  // 0x14c866090
	aicodeTelemetryEndpoints  map[string]bool                  // 0x14c866098

	// Default streaming idle timeout (0x14abe98e0 = 10m).
	streamIdleTimeout = 10 * time.Minute

	// ErrAICodeDownscopeUnsupported is exported for GetHubOAuthAccessToken callers.
	ErrAICodeDownscopeUnsupported error

	vertexModelPathRe *regexp.Regexp // 0x14c8660e0
	gcpProjectIDRe    *regexp.Regexp // 0x14c8660e8
	gcpLocationRe     *regexp.Regexp // 0x14c8660f0
)

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.init @0x142d3a5e0 pclntab_size=2208 conf=high
func init() {
	errStaleAICodeRequest = errors.New("stale AI Code request: superseded by auth state change")
	errCannotDownscopeAICode      = errors.New("OAuth token cannot be downscoped to auth/aicode")
	ErrAICodeDownscopeUnsupported = errCannotDownscopeAICode
	errCodeAssistRequest = errors.New("failed to make code assist backend request")
	errTelemetryLocked = errors.New("telemetry is locked off by organization policy")

	validAgentTypes = map[string]bool{
		"":             true,
		"agent":        true,
		"custom_agent": true,
	}
	aicodePredictionEndpoints = map[string]bool{
		"generateContent":                true,
		"streamGenerateContent":          true,
		"predictionServiceSendTelemetry": true,
		"queryConfig":                    true,
		"fetchQuotaStatus":               true,
	}
	aicodeManagementEndpoints = map[string]bool{
		"fetchConfig":       true,
		"fetchLicenses":     true,
		"selfAssignLicense": true,
	}
	aicodeTelemetryEndpoints = map[string]bool{
		"sendTelemetry": true,
	}

	userInfoEndpointURL = os.Getenv("USER_INFO_OVERRIDE_URL")
	if userInfoEndpointURL == "" {
		userInfoEndpointURL = "https://www.googleapis.com/oauth2/v2/userinfo"
	}

	googleRootCerts = sync.OnceValue(cacerts.GetRootCerts)
	d := &net.Dialer{}
	preTLSDialFunc = d.DialContext

	if tr, ok := http.DefaultTransport.(*http.Transport); ok {
		defaultBaseTransport = tr
	}
	cloudCodeTransports = make(map[transportCacheKey]*http.Transport)

	hubProxyHostClients = map[string]bool{
		"vscode":       true,
		"visualstudio": true,
		"eclipse":      true,
	}

	modelAliasMap = map[string]string{
		"gemini-2.5-pro-windsurf":    "gemini-2.5-pro",
		"claude-sonnet-4@20250514":   "claude-sonnet-4",
		"claude-sonnet-4-5@20250929": "claude-sonnet-4-5",
	}

	// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.map.init.0 @0x142d3ae80 pclntab_size=320 conf=high
	baicModelCatalogMap = map[string]baicModelCatalogEntry{
		"gemini-4-carbon-high":          {ModelName: "gemini-4-carbon", DisplayName: "Gemini 4 Carbon (High)"},
		"gemini-4-carbon-medium":        {ModelName: "gemini-4-carbon", DisplayName: "Gemini 4 Carbon (Medium)"},
		"gemini-4-carbon-low":           {ModelName: "gemini-4-carbon", DisplayName: "Gemini 4 Carbon (Low)"},
		"gemini-4-neon-xhigh":           {ModelName: "gemini-4-neon", DisplayName: "Gemini 4 Neon (XHigh)"},
		"gemini-4-neon-high":            {ModelName: "gemini-4-neon", DisplayName: "Gemini 4 Neon (High)"},
		"gemini-4-neon-medium":          {ModelName: "gemini-4-neon", DisplayName: "Gemini 4 Neon (Medium)"},
		"gemini-4-neon-low":             {ModelName: "gemini-4-neon", DisplayName: "Gemini 4 Neon (Low)"},
		"gemini-4-hydrogen-xhigh":       {ModelName: "gemini-4-hydrogen", DisplayName: "Gemini 4 Hydrogen (XHigh)"},
		"gemini-4-hydrogen-high":        {ModelName: "gemini-4-hydrogen", DisplayName: "Gemini 4 Hydrogen (High)"},
		"gemini-4-hydrogen-medium":      {ModelName: "gemini-4-hydrogen", DisplayName: "Gemini 4 Hydrogen (Medium)"},
		"gemini-4-hydrogen-low":         {ModelName: "gemini-4-hydrogen", DisplayName: "Gemini 4 Hydrogen (Low)"},
		"gemini-4-argon-high":           {ModelName: "gemini-4-argon", DisplayName: "Gemini 4 Argon (High)"},
		"gemini-4-argon-medium":         {ModelName: "gemini-4-argon", DisplayName: "Gemini 4 Argon (Medium)"},
		"gemini-4-argon-low":            {ModelName: "gemini-4-argon", DisplayName: "Gemini 4 Argon (Low)"},
		"gemini-3.8-flash-high":         {ModelName: "gemini-3.8-flash", DisplayName: "Gemini 3.8 Flash (High)"},
		"gemini-3.8-flash-medium":       {ModelName: "gemini-3.8-flash", DisplayName: "Gemini 3.8 Flash (Medium)"},
		"gemini-3.8-flash-low":          {ModelName: "gemini-3.8-flash", DisplayName: "Gemini 3.8 Flash (Low)"},
		"gemini-3.7-flash-high":         {ModelName: "gemini-3.7-flash", DisplayName: "Gemini 3.7 Flash (High)"},
		"gemini-3.7-flash-medium":       {ModelName: "gemini-3.7-flash", DisplayName: "Gemini 3.7 Flash (Medium)"},
		"gemini-3.7-flash-low":          {ModelName: "gemini-3.7-flash", DisplayName: "Gemini 3.7 Flash (Low)"},
		"gemini-3.6-flash-high":         {ModelName: "gemini-3.6-flash", DisplayName: "Gemini 3.6 Flash (High)"},
		"gemini-3.6-flash-medium":       {ModelName: "gemini-3.6-flash", DisplayName: "Gemini 3.6 Flash (Medium)"},
		"gemini-3.6-flash-low":          {ModelName: "gemini-3.6-flash", DisplayName: "Gemini 3.6 Flash (Low)"},
		"gemini-3.5-flash-low":          {ModelName: "gemini-3.5-flash", DisplayName: "Gemini 3.5 Flash (Medium)"},
		"gemini-3.5-flash":              {ModelName: "gemini-3.5-flash", DisplayName: "Gemini 3.5 Flash (High)"},
		"gemini-3.5-flash-extra-low":    {ModelName: "gemini-3.5-flash", DisplayName: "Gemini 3.5 Flash (Low)"},
		"gemini-3.1-flash-lite-preview": {ModelName: "gemini-3.1-flash-lite", DisplayName: "Gemini 3.1 Flash Lite"},
		"gemini-3.1-pro-low-thinking":   {ModelName: "gemini-3.1-pro-preview", DisplayName: "Gemini 3.1 Pro (Low)"},
		"gemini-3-flash-preview":        {ModelName: "gemini-3-flash-preview", DisplayName: "Gemini 3 Flash"},
		"gemini-3-pro-image":            {ModelName: "gemini-3-pro-image", DisplayName: "Gemini 3 Pro Image"},
		"claude-opus-5-5-max":           {ModelName: "claude-opus-5-5@default", DisplayName: "Claude Opus 5.5 (Max)"},
		"claude-opus-5-5-high":          {ModelName: "claude-opus-5-5@default", DisplayName: "Claude Opus 5.5 (High)"},
		"claude-opus-5-5-medium":        {ModelName: "claude-opus-5-5@default", DisplayName: "Claude Opus 5.5 (Medium)"},
		"claude-opus-5-5-low":           {ModelName: "claude-opus-5-5@default", DisplayName: "Claude Opus 5.5 (Low)"},
		"claude-sonnet-5-5-max":         {ModelName: "claude-sonnet-5-5@default", DisplayName: "Claude Sonnet 5.5 (Max)"},
		"claude-sonnet-5-5-high":        {ModelName: "claude-sonnet-5-5@default", DisplayName: "Claude Sonnet 5.5 (High)"},
		"claude-sonnet-5-5-medium":      {ModelName: "claude-sonnet-5-5@default", DisplayName: "Claude Sonnet 5.5 (Medium)"},
		"claude-sonnet-5-5-low":         {ModelName: "claude-sonnet-5-5@default", DisplayName: "Claude Sonnet 5.5 (Low)"},
	}

	baicModelAliasMap = map[string]string{
		"gemini-pro-orchestrator": "gemini-4-carbon-high",
		"gemini-flash-worker-agy": "gemini-4-hydrogen-high",
	}

	vertexModelPathRe = regexp.MustCompile(`projects/[^/]+/locations/[^/]+/publishers/[^/]+/models/[^/]+`)
	gcpProjectIDRe = regexp.MustCompile(`^(?:[^:]+:)?[a-z]([-a-z0-9]*[a-z0-9])?$`)
	gcpLocationRe = regexp.MustCompile(`^[a-z][-a-z0-9]*$`)
}

package authclient

import (
	"context"
	"errors"
	"io"
	"net"
	"net/http"
	"sync"
	"sync/atomic"
	"time"

	"golang.org/x/oauth2"

	"lsrestored/admin_controls/admincontrols"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/go_utils/cache"
	"lsrestored/language_server/code_assist_client/codeassistclient"
)

// Client is the primary authentication client interface exposed to the language server.
type Client interface {
	GetAuthStatus(ctx context.Context) *lspb.AuthResult
	GetGrantedScopes(ctx context.Context, isGcpTos bool) ([]string, error)
	HasAuthToken(ctx context.Context) (hasToken bool, isGcpTos bool, projectID string, location string, savedWIFProvider string)
	Login(ctx context.Context, isBusiness bool, extraScopes []string, enableBusinessLogin bool, wifInfo *lspb.WifLoginInfo) *lspb.AuthResult
	Logout(ctx context.Context) error
	SelectLicense(ctx context.Context, userTier, tierDisplayName, projectID, location string) (*lspb.AuthResult, error)
	ValidateProject(ctx context.Context, projectID, location string) *lspb.AuthResult
}

// LoginSessionController controls an in-flight interactive login session.
type LoginSessionController interface {
	CancelLogin(ctx context.Context)
	GetLoginSession(ctx context.Context) *lspb.GetLoginSessionResponse
	SubmitLoginAuthCode(ctx context.Context, rawInput string) *lspb.SubmitLoginAuthCodeResponse
	SwitchLoginToAuthCode(ctx context.Context, openBrowser bool) *lspb.SwitchLoginToAuthCodeResponse
}

// TokenAcquirer interactively acquires an OAuth2 token from the user.
type TokenAcquirer interface {
	AcquireToken(ctx context.Context, isBusiness bool, extraScopes []string, wifInfo *lspb.WifLoginInfo) (*oauth2.Token, error)
}

// AuthValidator validates an OAuth token and returns an AuthResult.
type AuthValidator interface {
	Validate(ctx context.Context, tokenInfo *lspb.OAuthTokenInfo, scopes []string) (*lspb.AuthResult, error)
}

type sessionURLNotifier interface {
	setSessionURLCallback(func(string, lspb.LoginSessionMode))
}

type loginAttemptTracker interface {
	trackLoginAttempt(*loginAttempt)
}

// AuthClient implements Client and LoginSessionController for Antigravity Hub auth.
// Field layout matches authclient.AuthClient (size=456) in types_google3.json.
type AuthClient struct {
	mu                           sync.Mutex
	doneInitializing             chan *lspb.AuthResult
	authStatusCache              *cache.Cache[*lspb.AuthResult]
	activeLoginCancel            context.CancelCauseFunc
	activeSwitchNotify           chan struct{}
	activeOOB                    *OutOfBandTokenAcquirer
	pendingSwitch                *oobSwitchRequest
	activeLoginAuthURL           string
	activeLoginMode              lspb.LoginSessionMode
	currentSessionID             int64
	storageSyncMu                sync.Mutex
	writerID                     string
	lastSyncedTokenKey           string
	lastSyncedStorageKey         string
	lastSyncedStorage            codeassistclient.TokenStorage
	uncommittedCandidateTokenKey string
	startupResultStale           atomic.Bool
	authMutationSeq              atomic.Uint64
	telemetry                    sessionTelemetry
	authProvider                 *codeassistclient.AntigravityHubAuthProvider
	codeAssistClient             CodeAssistBackend
	isGoogleInternal             bool
	tokenStorage                 codeassistclient.TokenStorage
	headless                     bool
	promptWriter                 io.Writer
	fileSystem                   FileSystem
	adminSettings                *admincontrols.AdminSettings
	adminPolicyErr               error
	validatorForTesting          AuthValidator
}

// BrowserTokenAcquirer acquires an OAuth2 token using a local loopback HTTP callback server.
type BrowserTokenAcquirer struct {
	out          io.Writer
	onSessionURL func(string, lspb.LoginSessionMode)
	attempt      *loginAttempt
}

// TerminalTokenAcquirer acquires an OAuth2 token by printing an auth URL and reading a code from stdin.
type TerminalTokenAcquirer struct {
	attempt *loginAttempt
	out     io.Writer
	in      io.Reader
}

// OutOfBandTokenAcquirer acquires an OAuth2 token by presenting an OOB redirect URL and awaiting SubmitCode.
type OutOfBandTokenAcquirer struct {
	out                io.Writer
	openBrowserOnStart bool
	onSessionURL       func(string, lspb.LoginSessionMode)
	attempt            *loginAttempt
	submitCh           chan oobCodeSubmission
	ready              chan struct{}
	done               chan struct{}
	readyOnce          sync.Once
	mu                 sync.Mutex
	authURL            string
}

// InternalAuthValidator validates Google-internal sessions.
type InternalAuthValidator struct {
	codeAssistClient CodeAssistBackend
	authProvider     *codeassistclient.AntigravityHubAuthProvider
	isGoogleInternal bool
}

// PersonalAuthValidator validates consumer personal sessions via LoadCodeAssist/OnboardUser.
type PersonalAuthValidator struct {
	codeAssistClient CodeAssistBackend
	authProvider     *codeassistclient.AntigravityHubAuthProvider
	isGoogleInternal bool
}

// EnterpriseAuthValidator validates enterprise / GCP-TOS sessions and BAIC license state.
type EnterpriseAuthValidator struct {
	authProvider     *codeassistclient.AntigravityHubAuthProvider
	codeAssistClient CodeAssistBackend
	isGoogleInternal bool
	adminSettings    *admincontrols.AdminSettings
}

// GatewayAuthClient implements Client in Enterprise Gateway mode where local OAuth is bypassed.
type GatewayAuthClient struct{}

type acquireOutcome struct {
	token *oauth2.Token
	err   error
}

type adcFile struct {
	QuotaProjectID string `json:"quota_project_id"`
	Location       string `json:"location,omitempty"`
}

type analyticsEvent struct {
	eventType string
	extra     map[string]string
}

type callbackFailure string

const (
	callbackFailureStateMismatch callbackFailure = "state_mismatch"
	callbackFailureOAuthError    callbackFailure = "oauth_error"
	callbackFailureNoCode        callbackFailure = "no_code"
	callbackFailureExchangeError callbackFailure = "exchange_error"
)

type callbackResult struct {
	code       string
	token      *oauth2.Token
	err        error
	failure    callbackFailure
	oauthError string
}

type callbackServer struct {
	server   *http.Server
	mu       sync.Mutex
	closing  bool
	newConns map[net.Conn]struct{}
}

type googleAPIError struct {
	Error struct {
		Message string `json:"message"`
		Details []struct {
			Type     string `json:"@type"`
			Reason   string `json:"reason,omitempty"`
			Metadata struct {
				ValidationURL     string `json:"validation_url,omitempty"`
				UIMessage         string `json:"uiMessage,omitempty"`
				AppealURL         string `json:"appeal_url,omitempty"`
				AppealURLLinkText string `json:"appeal_url_link_text,omitempty"`
			} `json:"metadata,omitempty"`
		} `json:"details"`
	} `json:"error"`
}

type licenseChoice struct {
	userTier        string
	tierDisplayName string
	projectID       string
	location        string
	persist         bool
}

type loginStep string

const (
	stepStarted              loginStep = "started"
	stepListenerBound        loginStep = "listener_bound"
	stepBrowserOpenRequested loginStep = "browser_open_requested"
	stepAwaitingCode         loginStep = "awaiting_code"
	stepCallbackReceived     loginStep = "callback_received"
	stepCodeExchanged        loginStep = "code_exchanged"
	stepValidated            loginStep = "validated"
)

type loginAttempt struct {
	id         int64
	start      time.Time
	mu         sync.Mutex
	fields     map[string]string
	toCallback time.Duration
	lastErr    error
	finished   bool
}

type loopbackExchangeError struct {
	err error
}

type oobCodeSubmission struct {
	code  string
	reply chan *lspb.SubmitLoginAuthCodeResponse
}

type oobSwitchRequest struct {
	openBrowser bool
	ready       chan struct{}
	once        sync.Once
	resp        *lspb.SwitchLoginToAuthCodeResponse
}

type sessionTelemetry struct {
	mu                 sync.Mutex
	recorder           codeassistclient.AnalyticsEventRecorder
	pending            []analyticsEvent
	sessionStart       time.Time
	keyringErrorOp     string
	keyringErrorAt     time.Time
	reportedKeyringOps map[string]bool
	loggedHasToken     string
	loggedAuthStatus   string
}

// authStatusDiag tracks diagnostic telemetry fields populated during GetAuthStatus.
type authStatusDiag struct {
	start              time.Time
	startupWaitTimeout bool
	cacheHit           bool
	hadToken           bool
	err                error
}

// Package-level constants, sentinels, lookup tables, and hooks initialized in init().
const (
	defaultConsumerOAuthClientID = "1071006060591-tmhssin2h21lcre235vtolojh4g403ep.apps.googleusercontent.com"
	defaultBusinessOAuthClientID = "884354919052-36trc1jjb3tguiac32ov6cod268c5blh.apps.googleusercontent.com"
	defaultWIFOAuthClientID      = "a2a6f0e3e-3ff0-462b-869a-47277df4c806"

	aicodeScopeURL = "https://www.googleapis.com/auth/aicode"
	wifAuthURL     = "https://auth.cloud.google/authorize"
	wifTokenURL    = "https://sts.googleapis.com/v1/oauthtoken"

	oobRedirectURL            = "https://antigravity.google/oauth-callback"
	authSuccessRedirectPrefix = "https://antigravity.google/auth-success?app="
	defaultAuthSuccessAppName = "antigravity"

	authStatusCacheTTL = 5 * time.Minute
	tokenExchangeTTL   = 30 * time.Second
	maxCallbackBody    = 64 * 1024
)

var (
	// loginTimeout matches global @0x14abe9958 (5 minutes = 300000000000 ns).
	loginTimeout = 5 * time.Minute

	// errLoginSuperseded @0x14c870060 and errLoginCanceled @0x14c870070 initialized in init().
	errLoginSuperseded error
	errLoginCanceled   error

	// knownOAuthCallbackErrors @0x14c867780 (map.init.0), knownOAuthTokenErrors @0x14c867788,
	// and knownOAuthErrorSubtypes @0x14c867790 initialized in init().
	knownOAuthCallbackErrors map[string]bool
	knownOAuthTokenErrors    map[string]bool
	knownOAuthErrorSubtypes  map[string]bool

	// baseOAuthScopes mirrors codeassistclient base scopes @0x14c763bd0.
	baseOAuthScopes = []string{
		"https://www.googleapis.com/auth/cloud-platform",
		"https://www.googleapis.com/auth/userinfo.email",
		"https://www.googleapis.com/auth/userinfo.profile",
		"https://www.googleapis.com/auth/cclog",
		"https://www.googleapis.com/auth/experimentsandconfigs",
	}

	// wifOAuthScopes mirrors codeassistclient WIF scopes @0x14c763bf0.
	wifOAuthScopes = []string{
		"https://www.googleapis.com/auth/cloud-platform",
		"openid",
		"email",
		"profile",
		"offline_access",
	}

	// consumerExtraScopes mirrors @0x14c76e6b0.
	consumerExtraScopes = []string{
		aicodeScopeURL,
	}

	// remoteOOBHostEnvVars mirrors @0x14c76e650.
	remoteOOBHostEnvVars = []string{
		"ANTIGRAVITY_VSCODE_HOST",
		"ANTIGRAVITY_VS_HOST",
		"ANTIGRAVITY_ECLIPSE_HOST",
	}

	// ideHostOpenURLEnvVars mirrors @0x14c76e670.
	ideHostOpenURLEnvVars = []string{
		"ANTIGRAVITY_VSCODE_HOST",
		"ANTIGRAVITY_ECLIPSE_HOST",
	}

	// loginStepOrder mirrors @0x14c76e690.
	loginStepOrder = []loginStep{
		stepStarted,
		stepListenerBound,
		stepBrowserOpenRequested,
		stepAwaitingCode,
		stepCallbackReceived,
		stepCodeExchanged,
		stepValidated,
	}

	// openBrowserHook mirrors glob[0x14c867778]; if set and returns true, openBrowser reports "hook".
	openBrowserHook func(string) bool

	// openBrowserFunc mirrors glob[0x14c751560].
	openBrowserFunc = defaultOpenBrowser

	// newTokenAcquirer mirrors glob[0x14c751568] (init.func1 @0x1432278e0).
	newTokenAcquirer = func(headless bool, promptWriter io.Writer) TokenAcquirer {
		if headless {
			return &TerminalTokenAcquirer{out: promptWriter}
		}
		if shouldUseRemoteOOBAuth() {
			return &OutOfBandTokenAcquirer{
				out:                promptWriter,
				openBrowserOnStart: true,
				submitCh:           make(chan oobCodeSubmission),
				ready:              make(chan struct{}),
				done:               make(chan struct{}),
			}
		}
		return &BrowserTokenAcquirer{out: promptWriter}
	}

	// nowFunc mirrors glob[0x14c751570] (time.Now).
	nowFunc = time.Now

	// loginAttemptCounter assigns monotonically increasing IDs to loginAttempt instances.
	loginAttemptCounter atomic.Int64
)

// init initializes sentinel errors and OAuth error classification maps.
// Folded artifacts: map.init.0 @0x14320dbe0 (size 320), init.func1 @0x1432278e0 (size 448).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.init @0x14320d9e0 pclntab_size=512 conf=high
func init() {
	errLoginSuperseded = errors.New("login superseded by a newer login")
	errLoginCanceled = errors.New("login canceled")

	// map.init.0 @0x14320dbe0
	knownOAuthCallbackErrors = map[string]bool{
		"access_denied":             true,
		"invalid_request":           true,
		"unauthorized_client":       true,
		"unsupported_response_type": true,
		"invalid_scope":             true,
		"server_error":              true,
		"temporarily_unavailable":   true,
	}

	knownOAuthTokenErrors = map[string]bool{
		"invalid_request":        true,
		"invalid_client":         true,
		"invalid_grant":          true,
		"unauthorized_client":    true,
		"unsupported_grant_type": true,
		"invalid_scope":          true,
	}

	knownOAuthErrorSubtypes = map[string]bool{
		"invalid_rapt": true,
	}
}

// Compile-time interface assertions matching itabs in authclient_itabs.json.
var (
	_ Client                 = (*AuthClient)(nil)
	_ LoginSessionController = (*AuthClient)(nil)
	_ Client                 = (*GatewayAuthClient)(nil)
	_ TokenAcquirer          = (*BrowserTokenAcquirer)(nil)
	_ TokenAcquirer          = (*TerminalTokenAcquirer)(nil)
	_ TokenAcquirer          = (*OutOfBandTokenAcquirer)(nil)
	_ sessionURLNotifier     = (*BrowserTokenAcquirer)(nil)
	_ sessionURLNotifier     = (*OutOfBandTokenAcquirer)(nil)
	_ loginAttemptTracker    = (*BrowserTokenAcquirer)(nil)
	_ loginAttemptTracker    = (*TerminalTokenAcquirer)(nil)
	_ loginAttemptTracker    = (*OutOfBandTokenAcquirer)(nil)
	_ AuthValidator          = (*InternalAuthValidator)(nil)
	_ AuthValidator          = (*PersonalAuthValidator)(nil)
	_ AuthValidator          = (*EnterpriseAuthValidator)(nil)
)

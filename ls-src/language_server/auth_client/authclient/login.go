package authclient

import (
	"context"
	"errors"
	"fmt"
	"io"
	"strings"

	"golang.org/x/oauth2"
	"google.golang.org/protobuf/types/known/timestamppb"

	"lsrestored/admin_controls/admincontrols"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/go_utils/cache"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/code_assist_client/codeassistclient"
)

// NewAuthClient constructs an AuthClient wired to authProvider, codeAssistClient, composite
// keyring+file token storage, and MDM admin policy, restores saved credentials, and starts
// background initial validation.
// Folded closures/method values:
//   - NewAuthClient.func1 @0x143228900 (size 64)
//   - NewAuthClient.func2 @0x1432288a0 (size 96)
//
// orig: google3/third_party/jetski/language_server/auth_client/authclient.NewAuthClient @0x143212cc0 pclntab_size=2112 conf=high
func NewAuthClient(
	ctx context.Context,
	authProvider *codeassistclient.AntigravityHubAuthProvider,
	codeAssistClient CodeAssistBackend,
	isGoogleInternal bool,
	headless bool,
	promptWriter io.Writer,
	fileSystem FileSystem,
	tokenFilePath string,
	policy admincontrols.AuthPolicy,
) *AuthClient {
	if authProvider == nil {
		return nil
	}

	var fileStorage codeassistclient.TokenStorage
	if tokenFilePath != "" {
		fileStorage = codeassistclient.NewFileTokenStorageWithPath(tokenFilePath)
	} else {
		fsStorage, err := codeassistclient.NewFileTokenStorage()
		if err != nil {
			log.WarningContextf(ctx, "Failed to initialize file token storage: %v", err)
			return nil
		}
		fileStorage = fsStorage
	}

	writerID := generateState()
	doneInit := make(chan *lspb.AuthResult, 1)
	statusCache := cache.NewCache[*lspb.AuthResult]("authStatus", authStatusCacheTTL, nil)

	c := &AuthClient{
		doneInitializing: doneInit,
		authStatusCache:  statusCache,
		writerID:         writerID,
		authProvider:     authProvider,
		codeAssistClient: codeAssistClient,
		isGoogleInternal: isGoogleInternal,
		headless:         headless,
		promptWriter:     promptWriter,
		fileSystem:       fileSystem,
		adminSettings:    policy.Settings(),
		adminPolicyErr:   policy.BlockErr(),
	}

	authProvider.SetWIFProviderLock(c.adminSettings.EffectiveWIFProvider())

	keyringStorage := codeassistclient.NewKeyringTokenStorage("antigravity")
	markerPath := codeassistclient.DefaultKeyringMarkerPath("antigravity")
	c.tokenStorage = codeassistclient.NewCompositeTokenStorage(
		keyringStorage,
		fileStorage,
		markerPath,
		headless,
		c.telemetry.keyringFailed,
	)

	authProvider.OnTokenRefreshed = c.onTokenRefreshed
	authProvider.OnLicenseInvalidated = func(_ string) {
		c.handleLicenseInvalidated(ctx)
	}

	if c.adminPolicyErr != nil {
		log.WarningContextf(ctx, "Sign-in is blocked because the MDM admin policy is invalid: %v", c.adminPolicyErr)
	} else {
		c.tryRestoreToken(ctx)
	}

	go func() {
		res, _ := c.validateCurrentAuthWithCause(ctx)
		c.doneInitializing <- res
		close(c.doneInitializing)
	}()

	return c
}

// TokenStorage returns the underlying TokenStorage used by AuthClient.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).TokenStorage @0x143213500 pclntab_size=32 conf=high
func (c *AuthClient) TokenStorage() codeassistclient.TokenStorage {
	return c.tokenStorage
}

// SetTokenStorageForTesting replaces tokenStorage on AuthClient for offline unit tests.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).SetTokenStorageForTesting @0x14321dae0 pclntab_size=128 conf=high
func (c *AuthClient) SetTokenStorageForTesting(storage codeassistclient.TokenStorage) {
	c.tokenStorage = storage
}

// Login runs an interactive browser, out-of-band, or terminal OAuth2 login flow, enforces MDM
// admin policy, supports mid-login switching from loopback to auth-code mode, stages the acquired
// candidate token for validation, resolves MDM enterprise seat locks, and commits or rolls back
// credentials depending on validation outcome.
// Folded closures/deferwraps:
//   - (*AuthClient).Login.func1 @0x143228ae0 (size 96)
//   - (*AuthClient).Login.func2 @0x1432289a0 (size 256)
//   - (*AuthClient).Login.deferwrap1 @0x143228aa0 (size 64)
//
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).Login @0x1432147a0 pclntab_size=4672 conf=high
func (c *AuthClient) Login(
	ctx context.Context,
	isBusiness bool,
	extraScopes []string,
	enableBusinessLogin bool,
	wifInfo *lspb.WifLoginInfo,
) (retResp *lspb.AuthResult) {
	_ = enableBusinessLogin
	if c.adminPolicyErr != nil {
		return c.adminPolicyBlockedResult()
	}

	if !isBusiness && c.adminSettings.EffectiveConsumerLoginDisabled() {
		return buildErrorResp(errors.New("consumer account sign-in is disabled by administrator policy"))
	}

	var wifProvider string
	if wifInfo != nil {
		wifProvider = normalizeWIFResource(wifInfo.GetProviderName())
	}
	if isBusiness {
		if !c.adminSettings.WIFProviderSatisfiesLock(wifProvider) {
			return buildErrorResp(fmt.Errorf(
				"WIF provider %q is not permitted by administrator policy (required: %q)",
				wifProvider,
				c.adminSettings.EffectiveWIFProvider(),
			))
		}
		if lockedWIF := c.adminSettings.EffectiveWIFProvider(); lockedWIF != "" && wifProvider == "" {
			wifProvider = lockedWIF
			if wifInfo == nil {
				wifInfo = &lspb.WifLoginInfo{ProviderName: lockedWIF}
			} else {
				wifInfo = &lspb.WifLoginInfo{
					ProviderName: lockedWIF,
					Email:        wifInfo.Email,
				}
			}
		}
	}

	c.authProvider.UpdateEndpointURL(isBusiness, c.isGoogleInternal, nil)

	attemptAuthType := "consumer"
	if wifProvider != "" {
		attemptAuthType = "wif"
	} else if c.isGoogleInternal {
		attemptAuthType = "internal"
	} else if isBusiness {
		attemptAuthType = "enterprise"
	}
	attempt := newLoginAttempt(attemptAuthType, isBusiness, c.headless, wifProvider != "")

	baseCtx := context.WithoutCancel(ctx)
	timeoutCtx, timeoutCancel := context.WithTimeout(baseCtx, loginTimeout)
	defer timeoutCancel()
	loginCtx, loginCancel := context.WithCancelCause(timeoutCtx)
	defer loginCancel(nil)

	acquirer := newTokenAcquirer(c.headless, c.promptWriter)

	c.mu.Lock()
	prevCancel := c.activeLoginCancel
	prevPendingSwitch := c.pendingSwitch
	c.currentSessionID++
	sessionID := c.currentSessionID
	c.activeLoginCancel = loginCancel
	c.activeLoginAuthURL = ""
	c.activeLoginMode = lspb.LoginSessionMode_LOGIN_SESSION_MODE_UNSPECIFIED
	c.pendingSwitch = nil

	var switchNotify chan struct{}
	if oobAcq, ok := acquirer.(*OutOfBandTokenAcquirer); ok {
		c.activeOOB = oobAcq
		c.activeSwitchNotify = nil
	} else if _, isTerm := acquirer.(*TerminalTokenAcquirer); isTerm {
		c.activeOOB = nil
		c.activeSwitchNotify = nil
	} else {
		switchNotify = make(chan struct{}, 1)
		c.activeOOB = nil
		c.activeSwitchNotify = switchNotify
	}
	c.mu.Unlock()

	if prevCancel != nil {
		prevCancel(errLoginSuperseded)
	}
	if prevPendingSwitch != nil {
		prevPendingSwitch.complete(&lspb.SwitchLoginToAuthCodeResponse{Active: false})
	}
	c.discardUncommittedCandidateToken(ctx)

	if notifier, ok := acquirer.(sessionURLNotifier); ok {
		notifier.setSessionURLCallback(func(authURL string, mode lspb.LoginSessionMode) {
			c.setLoginSession(sessionID, authURL, mode)
		})
	}
	if tracker, ok := acquirer.(loginAttemptTracker); ok {
		tracker.trackLoginAttempt(attempt)
	}

	defer c.clearActiveLogin(sessionID)
	defer func() {
		causeErr := context.Cause(loginCtx)
		if causeErr == nil && !c.isLoginSessionCurrent(sessionID) {
			causeErr = errLoginSuperseded
		}
		attrs := attempt.finish(retResp, causeErr)
		c.telemetry.record(ctx, "auth_login_attempt", attrs)
	}()

	oauthTok, err := c.acquireLoginToken(loginCtx, sessionID, acquirer, switchNotify, isBusiness, extraScopes, wifInfo, attempt)
	c.clearLoginSession(sessionID)
	if err != nil {
		attempt.noteErrorStatus(err)
		return buildErrorResp(err)
	}
	if oauthTok == nil {
		return buildErrorResp(errors.New("token is nil"))
	}

	attempt.codeExchanged()

	candidate := &lspb.OAuthTokenInfo{
		AccessToken:  oauthTok.AccessToken,
		TokenType:    oauthTok.TokenType,
		RefreshToken: oauthTok.RefreshToken,
		Expiry:       timestamppb.New(oauthTok.Expiry),
		IsGcpTos:     isBusiness,
	}

	stageSeq, err := c.stageCandidateTokenForValidation(loginCtx, sessionID, candidate, isBusiness, wifProvider)
	if err != nil {
		return buildErrorResp(err)
	}

	if isBusiness && c.adminSettings.EffectiveGCPProjectID() != "" {
		if choice, ok := c.resolveMDMLicenseAndProject(loginCtx); ok {
			c.storageSyncMu.Lock()
			if c.isLoginSessionCurrent(sessionID) && c.authMutationSeq.Load() == stageSeq {
				c.applyLicenseChoiceLocked(loginCtx, choice, false)
			}
			c.storageSyncMu.Unlock()
		}
	}

	var scopes []string
	if scopeRaw, ok := oauthTok.Extra("scope").(string); ok && scopeRaw != "" {
		scopes = strings.Split(scopeRaw, " ")
	}

	validator := c.getValidator(candidate)
	valResp, valErr := validator.Validate(loginCtx, candidate, scopes)
	if valErr != nil {
		attempt.noteErrorStatus(valErr)
		if valResp == nil {
			valResp = buildErrorResp(valErr)
		}
	}
	attempt.validated()
	log.V(1).InfoContextf(ctx, "Validate login response: %v", valResp)

	return c.finalizeLoginAfterValidate(loginCtx, sessionID, stageSeq, oauthTok, candidate, isBusiness, valResp)
}

// isLoginSessionCurrent reports whether sessionID matches the active login session ID.
// Folded deferwrap: (*AuthClient).isLoginSessionCurrent.deferwrap1 @0x143228b40 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).isLoginSessionCurrent @0x1432159e0 pclntab_size=192 conf=high
func (c *AuthClient) isLoginSessionCurrent(sessionID int64) bool {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.currentSessionID == sessionID
}

// acquireLoginToken executes primary acquirer and handles optional mid-login switching from
// loopback mode to OutOfBandTokenAcquirer when SwitchLoginToAuthCode is invoked.
// Folded closures:
//   - (*AuthClient).acquireLoginToken.func1 @0x143229480 (size 128)
//   - (*AuthClient).acquireLoginToken.func2 @0x1432292a0 (size 480)
//   - (*AuthClient).acquireLoginToken.func3 @0x143228b80 (size 1184)
//   - (*AuthClient).acquireLoginToken.func3.1 @0x1432290a0 (size 512)
//   - (*AuthClient).acquireLoginToken.func3.2 @0x143229020 (size 128)
//
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).acquireLoginToken @0x143215aa0 pclntab_size=1984 conf=high
func (c *AuthClient) acquireLoginToken(
	ctx context.Context,
	sessionID int64,
	acquirer TokenAcquirer,
	switchNotify chan struct{},
	isBusiness bool,
	extraScopes []string,
	wifInfo *lspb.WifLoginInfo,
	attempt *loginAttempt,
) (*oauth2.Token, error) {
	if switchNotify == nil {
		return acquirer.AcquireToken(ctx, isBusiness, extraScopes, wifInfo)
	}

	primaryCtx, primaryCancel := context.WithCancel(ctx)
	defer primaryCancel()

	primaryCh := make(chan acquireOutcome, 1)
	go func() {
		tok, err := acquirer.AcquireToken(primaryCtx, isBusiness, extraScopes, wifInfo)
		primaryCh <- acquireOutcome{token: tok, err: err}
	}()

	var oobCh chan acquireOutcome
	var oobStarted bool

	startOOB := func(openBrowser bool) {
		if oobStarted {
			return
		}
		oobStarted = true
		c.clearLoginSession(sessionID)

		oobAcq := &OutOfBandTokenAcquirer{
			out:                c.promptWriter,
			openBrowserOnStart: false,
			submitCh:           make(chan oobCodeSubmission),
			ready:              make(chan struct{}),
			done:               make(chan struct{}),
		}
		oobAcq.setSessionURLCallback(func(authURL string, mode lspb.LoginSessionMode) {
			c.setLoginSession(sessionID, authURL, mode)
			c.mu.Lock()
			pending := c.pendingSwitch
			if c.currentSessionID == sessionID {
				c.pendingSwitch = nil
			}
			c.mu.Unlock()
			if pending != nil {
				if pending.openBrowser {
					oobAcq.OpenBrowser(ctx)
				}
				pending.complete(&lspb.SwitchLoginToAuthCodeResponse{
					Active:  true,
					AuthUrl: authURL,
					Mode:    mode,
				})
			} else if openBrowser {
				oobAcq.OpenBrowser(ctx)
			}
		})
		oobAcq.trackLoginAttempt(attempt)

		c.mu.Lock()
		if c.currentSessionID != sessionID {
			pending := c.pendingSwitch
			c.mu.Unlock()
			if pending != nil {
				pending.complete(&lspb.SwitchLoginToAuthCodeResponse{Active: false})
			}
			return
		}
		c.activeOOB = oobAcq
		c.activeSwitchNotify = nil
		c.mu.Unlock()

		attempt.note("", map[string]string{
			"session_mode": "auth_code",
		})

		oobCh = make(chan acquireOutcome, 1)
		go func() {
			tok, err := oobAcq.AcquireToken(ctx, isBusiness, extraScopes, wifInfo)
			oobCh <- acquireOutcome{token: tok, err: err}
		}()
	}

	for {
		select {
		case res := <-primaryCh:
			primaryCh = nil
			if res.err == nil && res.token != nil {
				c.mu.Lock()
				pending := c.pendingSwitch
				c.pendingSwitch = nil
				c.mu.Unlock()
				if pending != nil {
					pending.complete(&lspb.SwitchLoginToAuthCodeResponse{Active: false})
				}
				return res.token, nil
			}
			if !oobStarted {
				var exchErr loopbackExchangeError
				if errors.As(res.err, &exchErr) {
					return nil, res.err
				}
				if ctx.Err() != nil {
					return nil, context.Cause(ctx)
				}
				return nil, res.err
			}
		case <-switchNotify:
			switchNotify = nil
			c.mu.Lock()
			pending := c.pendingSwitch
			openBrowser := pending != nil && pending.openBrowser
			c.mu.Unlock()
			startOOB(openBrowser)
		case res := <-oobCh:
			primaryCancel()
			return res.token, res.err
		case <-ctx.Done():
			c.mu.Lock()
			pending := c.pendingSwitch
			c.pendingSwitch = nil
			c.mu.Unlock()
			if pending != nil {
				pending.complete(&lspb.SwitchLoginToAuthCodeResponse{Active: false})
			}
			return nil, context.Cause(ctx)
		}
	}
}

// setLoginSession records the active login auth URL and mode if sessionID is still current.
// Folded deferwrap: (*AuthClient).setLoginSession.deferwrap1 @0x143229500 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).setLoginSession @0x143216260 pclntab_size=384 conf=high
func (c *AuthClient) setLoginSession(sessionID int64, authURL string, mode lspb.LoginSessionMode) {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.currentSessionID != sessionID {
		return
	}
	c.activeLoginAuthURL = authURL
	c.activeLoginMode = mode
}

// clearLoginSession clears the active login auth URL and mode if sessionID is still current.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).clearLoginSession @0x1432163e0 pclntab_size=256 conf=high
func (c *AuthClient) clearLoginSession(sessionID int64) {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.currentSessionID != sessionID {
		return
	}
	c.activeLoginAuthURL = ""
	c.activeLoginMode = lspb.LoginSessionMode_LOGIN_SESSION_MODE_UNSPECIFIED
}

// GetLoginSession returns the current active interactive login session URL and mode.
// Folded deferwrap: (*AuthClient).GetLoginSession.deferwrap1 @0x143229540 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).GetLoginSession @0x1432164e0 pclntab_size=352 conf=high
func (c *AuthClient) GetLoginSession(ctx context.Context) *lspb.GetLoginSessionResponse {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.activeLoginCancel == nil || c.activeLoginAuthURL == "" {
		return &lspb.GetLoginSessionResponse{Active: false}
	}
	return &lspb.GetLoginSessionResponse{
		Active:  true,
		AuthUrl: c.activeLoginAuthURL,
		Mode:    c.activeLoginMode,
	}
}

// CancelLogin cancels any active in-flight login session with errLoginCanceled and unblocks any
// pending auth-code switch request.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).CancelLogin @0x143216640 pclntab_size=320 conf=high
func (c *AuthClient) CancelLogin(ctx context.Context) {
	c.mu.Lock()
	cancel := c.activeLoginCancel
	pending := c.pendingSwitch
	c.activeLoginCancel = nil
	c.activeSwitchNotify = nil
	c.activeOOB = nil
	c.pendingSwitch = nil
	c.activeLoginAuthURL = ""
	c.activeLoginMode = lspb.LoginSessionMode_LOGIN_SESSION_MODE_UNSPECIFIED
	c.mu.Unlock()

	if pending != nil {
		pending.complete(&lspb.SwitchLoginToAuthCodeResponse{Active: false})
	}
	if cancel != nil {
		cancel(errLoginCanceled)
	}
}

// SwitchLoginToAuthCode transitions an active loopback login session to manual OOB auth-code
// entry (or returns the active OOB auth URL if already in OOB mode), optionally opening a browser.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).SwitchLoginToAuthCode @0x143216780 pclntab_size=1344 conf=high
func (c *AuthClient) SwitchLoginToAuthCode(ctx context.Context, openBrowser bool) *lspb.SwitchLoginToAuthCodeResponse {
	c.mu.Lock()
	if c.activeLoginCancel == nil {
		c.mu.Unlock()
		return &lspb.SwitchLoginToAuthCodeResponse{Active: false}
	}

	if oob := c.activeOOB; oob != nil {
		c.mu.Unlock()
		authURL, ok := oob.WaitReady(ctx)
		if !ok {
			return &lspb.SwitchLoginToAuthCodeResponse{Active: false}
		}
		if openBrowser {
			oob.OpenBrowser(ctx)
		}
		return &lspb.SwitchLoginToAuthCodeResponse{
			Active:  true,
			AuthUrl: authURL,
			Mode:    lspb.LoginSessionMode_LOGIN_SESSION_MODE_AUTH_CODE,
		}
	}

	if c.activeSwitchNotify == nil {
		c.mu.Unlock()
		return &lspb.SwitchLoginToAuthCodeResponse{Active: false}
	}

	req := c.pendingSwitch
	if req == nil {
		req = &oobSwitchRequest{
			openBrowser: openBrowser,
			ready:       make(chan struct{}),
		}
		c.pendingSwitch = req
		select {
		case c.activeSwitchNotify <- struct{}{}:
		default:
		}
	} else if openBrowser {
		req.openBrowser = true
	}
	c.mu.Unlock()

	select {
	case <-req.ready:
		if req.resp != nil {
			return req.resp
		}
		return &lspb.SwitchLoginToAuthCodeResponse{Active: false}
	case <-ctx.Done():
		return &lspb.SwitchLoginToAuthCodeResponse{Active: false}
	}
}

// SubmitLoginAuthCode forwards a manually pasted authorization code or callback URL to the active
// OutOfBandTokenAcquirer.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).SubmitLoginAuthCode @0x143216cc0 pclntab_size=320 conf=high
func (c *AuthClient) SubmitLoginAuthCode(ctx context.Context, rawInput string) *lspb.SubmitLoginAuthCodeResponse {
	c.mu.Lock()
	oob := c.activeOOB
	c.mu.Unlock()
	if oob == nil {
		return &lspb.SubmitLoginAuthCodeResponse{
			Accepted:   false,
			RetryError: "No active sign-in session.",
		}
	}
	return oob.SubmitCode(ctx, rawInput)
}

// isLoginInFlight reports whether a Login call is currently active.
// Folded deferwrap: (*AuthClient).isLoginInFlight.deferwrap1 @0x143229880 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).isLoginInFlight @0x14321ace0 pclntab_size=192 conf=high
func (c *AuthClient) isLoginInFlight() bool {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.activeLoginCancel != nil
}

// clearActiveLogin resets active login session fields if sessionID still matches currentSessionID.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).clearActiveLogin @0x14321ada0 pclntab_size=256 conf=high
func (c *AuthClient) clearActiveLogin(sessionID int64) {
	c.mu.Lock()
	var pending *oobSwitchRequest
	if c.currentSessionID == sessionID {
		pending = c.pendingSwitch
		c.activeLoginCancel = nil
		c.activeSwitchNotify = nil
		c.activeOOB = nil
		c.pendingSwitch = nil
		c.activeLoginAuthURL = ""
		c.activeLoginMode = lspb.LoginSessionMode_LOGIN_SESSION_MODE_UNSPECIFIED
	}
	c.mu.Unlock()

	if pending != nil {
		pending.complete(&lspb.SwitchLoginToAuthCodeResponse{Active: false})
	}
}

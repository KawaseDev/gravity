package authclient

import (
	"bufio"
	"context"
	"fmt"
	"net"
	"net/http"
	"os"
	"strings"

	"golang.org/x/oauth2"

	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
)

// setSessionURLCallback installs the callback invoked once the loopback auth URL is generated.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*BrowserTokenAcquirer).setSessionURLCallback @0x14320f260 pclntab_size=96 conf=high
func (a *BrowserTokenAcquirer) setSessionURLCallback(cb func(string, lspb.LoginSessionMode)) {
	a.onSessionURL = cb
}

// trackLoginAttempt attaches a loginAttempt telemetry tracker to the BrowserTokenAcquirer.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*BrowserTokenAcquirer).trackLoginAttempt @0x14320f2c0 pclntab_size=96 conf=high
func (a *BrowserTokenAcquirer) trackLoginAttempt(attempt *loginAttempt) {
	a.attempt = attempt
}

// AcquireToken binds a loopback HTTP callback server, opens the OAuth URL in the browser, and
// awaits the authorization callback and token exchange.
// Folded closures/deferwraps:
//   - (*BrowserTokenAcquirer).AcquireToken.func1 @0x1432285c0 (size 224)
//   - (*BrowserTokenAcquirer).AcquireToken.deferwrap1 @0x1432286a0 (size 96)
//   - (*BrowserTokenAcquirer).AcquireToken.deferwrap2 @0x143227d40 (size 64)
//
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*BrowserTokenAcquirer).AcquireToken @0x14320f320 pclntab_size=2912 conf=high
func (a *BrowserTokenAcquirer) AcquireToken(ctx context.Context, isBusiness bool, extraScopes []string, wifInfo *lspb.WifLoginInfo) (*oauth2.Token, error) {
	cfg := getOAuthConfig(isBusiness, extraScopes, wifInfo)

	listeners, port, listenerMode, err := listenLoopbackDualStackWith(net.Listen)
	if err != nil {
		a.attempt.listenerFailed(err)
		return nil, err
	}
	serving := false
	defer func() {
		if !serving {
			closeListeners(listeners)
		}
	}()

	a.attempt.note(stepListenerBound, map[string]string{
		"session_mode":  "loopback",
		"listener_mode": listenerMode,
	})

	cfg.RedirectURL = fmt.Sprintf("http://localhost:%d/auth/callback", port)
	verifier := oauth2.GenerateVerifier()
	state := generateState()
	authURL := buildAuthCodeURL(cfg, state, verifier, wifInfo)

	resultCh := make(chan callbackResult, 1)
	exchange := func(code string) (*oauth2.Token, error) {
		a.attempt.callbackReceived(callbackResult{code: code})
		return exchangeAuthCode(ctx, cfg, code, verifier)
	}

	mux := http.NewServeMux()
	mux.HandleFunc("/auth/callback", createAuthCallbackHandler(state, resultCh, exchange))

	cbSrv := newCallbackServer(mux)
	serveCallbackListeners(ctx, cbSrv.server, listeners)
	serving = true
	defer cbSrv.shutdown()

	if a.onSessionURL != nil {
		a.onSessionURL(authURL, lspb.LoginSessionMode_LOGIN_SESSION_MODE_LOOPBACK)
	}

	if provider := wifInfo.GetProviderName(); provider != "" {
		log.InfoContextf(ctx, "WIF login provided for browser login: %s", provider)
	}

	openMode, openErr := openAuthURLInBrowser(ctx, a.out, authURL)
	a.attempt.browserOpened(openMode, openErr)

	select {
	case res := <-resultCh:
		if res.err != nil {
			a.attempt.callbackReceived(res)
			return nil, res.err
		}
		return res.token, nil
	case <-ctx.Done():
		return nil, context.Cause(ctx)
	}
}

// trackLoginAttempt attaches a loginAttempt telemetry tracker to the TerminalTokenAcquirer.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*TerminalTokenAcquirer).trackLoginAttempt @0x14320fe80 pclntab_size=96 conf=high
func (a *TerminalTokenAcquirer) trackLoginAttempt(attempt *loginAttempt) {
	a.attempt = attempt
}

// AcquireToken prints the authorization URL to out, reads an authorization code from in (or stdin),
// and exchanges it for an OAuth2 token.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*TerminalTokenAcquirer).AcquireToken @0x14320fee0 pclntab_size=1504 conf=high
func (a *TerminalTokenAcquirer) AcquireToken(ctx context.Context, isBusiness bool, extraScopes []string, wifInfo *lspb.WifLoginInfo) (*oauth2.Token, error) {
	cfg := getOAuthConfig(isBusiness, extraScopes, wifInfo)
	cfg.RedirectURL = oobRedirectURL

	verifier := oauth2.GenerateVerifier()
	state := generateState()
	authURL := buildAuthCodeURL(cfg, state, verifier, wifInfo)

	w := a.out
	if w == nil {
		w = os.Stdout
	}
	_, _ = fmt.Fprintf(w, "\x1b[1mPlease visit the following URL to authorize the application:\x1b[0m\n\n\x1b[34m%s\x1b[0m\n\n", authURL)
	a.attempt.note(stepAwaitingCode, map[string]string{
		"session_mode": "terminal",
	})

	_, _ = fmt.Fprint(w, "Enter authorization code: ")

	r := a.in
	if r == nil {
		r = os.Stdin
	}
	reader := bufio.NewReader(r)
	line, err := reader.ReadString('\n')
	if err != nil && strings.TrimSpace(line) == "" {
		return nil, fmt.Errorf("failed to read authorization code from stdin: %w", err)
	}

	code := strings.TrimSpace(line)
	if code == "" {
		return nil, fmt.Errorf("authorization code cannot be empty")
	}

	a.attempt.callbackReceived(callbackResult{code: code})
	tok, err := cfg.Exchange(withCloudCodeOAuthHTTPClient(ctx), code, oauth2.SetAuthURLParam("code_verifier", verifier))
	if err != nil {
		return nil, fmt.Errorf("failed to exchange authorization code for token: %w", err)
	}
	return tok, nil
}

// setSessionURLCallback installs the callback invoked once the OOB auth URL is generated.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*OutOfBandTokenAcquirer).setSessionURLCallback @0x1432104c0 pclntab_size=96 conf=high
func (a *OutOfBandTokenAcquirer) setSessionURLCallback(cb func(string, lspb.LoginSessionMode)) {
	a.onSessionURL = cb
}

// trackLoginAttempt attaches a loginAttempt telemetry tracker to the OutOfBandTokenAcquirer.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*OutOfBandTokenAcquirer).trackLoginAttempt @0x143210520 pclntab_size=96 conf=high
func (a *OutOfBandTokenAcquirer) trackLoginAttempt(attempt *loginAttempt) {
	a.attempt = attempt
}

// markReady closes the ready channel once so WaitReady callers unblock.
// Folded closure: (*OutOfBandTokenAcquirer).markReady.func1 @0x143228700 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*OutOfBandTokenAcquirer).markReady @0x143210580 pclntab_size=96 conf=high
func (a *OutOfBandTokenAcquirer) markReady() {
	a.readyOnce.Do(func() {
		close(a.ready)
	})
}

// WaitReady waits until AcquireToken has populated authURL or finished, or ctx is canceled.
// Folded deferwrap: (*OutOfBandTokenAcquirer).WaitReady.deferwrap1 @0x143228740 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*OutOfBandTokenAcquirer).WaitReady @0x1432105e0 pclntab_size=416 conf=high
func (a *OutOfBandTokenAcquirer) WaitReady(ctx context.Context) (string, bool) {
	select {
	case <-a.ready:
		a.mu.Lock()
		defer a.mu.Unlock()
		return a.authURL, a.authURL != ""
	case <-a.done:
		return "", false
	case <-ctx.Done():
		return "", false
	}
}

// OpenBrowser opens the active OOB authURL in the browser (if already initialized).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*OutOfBandTokenAcquirer).OpenBrowser @0x143210780 pclntab_size=224 conf=high
func (a *OutOfBandTokenAcquirer) OpenBrowser(ctx context.Context) {
	a.mu.Lock()
	rawURL := a.authURL
	a.mu.Unlock()
	if rawURL == "" {
		return
	}
	openMode, openErr := openAuthURLInBrowser(ctx, a.out, rawURL)
	a.attempt.browserOpened(openMode, openErr)
}

// SubmitCode submits a user-pasted code or callback URL to a waiting OutOfBandTokenAcquirer and
// waits for validation/exchange reply.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*OutOfBandTokenAcquirer).SubmitCode @0x143210860 pclntab_size=800 conf=high
func (a *OutOfBandTokenAcquirer) SubmitCode(ctx context.Context, rawCode string) *lspb.SubmitLoginAuthCodeResponse {
	replyCh := make(chan *lspb.SubmitLoginAuthCodeResponse, 1)
	submission := oobCodeSubmission{
		code:  rawCode,
		reply: replyCh,
	}

	select {
	case a.submitCh <- submission:
	case <-a.done:
		return &lspb.SubmitLoginAuthCodeResponse{
			Accepted:   false,
			RetryError: "No active sign-in session.",
		}
	case <-ctx.Done():
		return &lspb.SubmitLoginAuthCodeResponse{
			Accepted:   false,
			RetryError: "Sign-in submission was canceled.",
		}
	}

	select {
	case resp := <-replyCh:
		return resp
	case <-a.done:
		return &lspb.SubmitLoginAuthCodeResponse{
			Accepted:   false,
			RetryError: "No active sign-in session.",
		}
	case <-ctx.Done():
		return &lspb.SubmitLoginAuthCodeResponse{
			Accepted:   false,
			RetryError: "Sign-in submission was canceled.",
		}
	}
}

// AcquireToken generates an OOB authorization URL, notifies the session callback, optionally opens
// the browser, and loops awaiting SubmitCode until a valid token is exchanged or ctx ends.
// Folded deferwraps:
//   - (*OutOfBandTokenAcquirer).AcquireToken.deferwrap1 @0x1432287c0 (size 64)
//   - (*OutOfBandTokenAcquirer).AcquireToken.deferwrap2 @0x143228780 (size 64)
//
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*OutOfBandTokenAcquirer).AcquireToken @0x143210b80 pclntab_size=1984 conf=high
func (a *OutOfBandTokenAcquirer) AcquireToken(ctx context.Context, isBusiness bool, extraScopes []string, wifInfo *lspb.WifLoginInfo) (*oauth2.Token, error) {
	defer close(a.done)
	defer a.markReady()

	cfg := getOAuthConfig(isBusiness, extraScopes, wifInfo)
	cfg.RedirectURL = oobRedirectURL

	verifier := oauth2.GenerateVerifier()
	state := generateState()
	authURL := buildAuthCodeURL(cfg, state, verifier, wifInfo)

	a.mu.Lock()
	a.authURL = authURL
	a.mu.Unlock()
	a.markReady()

	if a.onSessionURL != nil {
		a.onSessionURL(authURL, lspb.LoginSessionMode_LOGIN_SESSION_MODE_AUTH_CODE)
	}

	if provider := wifInfo.GetProviderName(); provider != "" {
		log.InfoContextf(ctx, "WIF login provided for out-of-band login: %s", provider)
	}

	if a.openBrowserOnStart {
		openMode, openErr := openAuthURLInBrowser(ctx, a.out, authURL)
		a.attempt.browserOpened(openMode, openErr)
	}

	a.attempt.note(stepAwaitingCode, map[string]string{
		"session_mode": "auth_code",
	})

	for {
		select {
		case sub := <-a.submitCh:
			tok, retryErr := a.exchangeSubmittedAuthCode(ctx, cfg, sub.code, state, verifier)
			if retryErr != "" {
				sub.reply <- &lspb.SubmitLoginAuthCodeResponse{
					Accepted:   false,
					RetryError: retryErr,
				}
				continue
			}
			sub.reply <- &lspb.SubmitLoginAuthCodeResponse{
				Accepted: true,
			}
			return tok, nil
		case <-ctx.Done():
			return nil, context.Cause(ctx)
		}
	}
}

// exchangeSubmittedAuthCode extracts the authorization code from rawInput and exchanges it for a
// token, returning a non-empty user-facing retry error string if the user may retry.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*OutOfBandTokenAcquirer).exchangeSubmittedAuthCode @0x143211340 pclntab_size=992 conf=high
func (a *OutOfBandTokenAcquirer) exchangeSubmittedAuthCode(ctx context.Context, cfg *oauth2.Config, rawInput, expectedState, verifier string) (*oauth2.Token, string) {
	cbRes, retryErr := extractSubmittedAuthCode(rawInput, expectedState)
	a.attempt.callbackReceived(cbRes)
	if retryErr != "" {
		return nil, retryErr
	}

	tok, err := exchangeAuthCode(ctx, cfg, cbRes.code, verifier)
	if err != nil {
		a.attempt.noteErrorStatus(err)
		log.WarningContextf(ctx, "Out-of-band authorization code exchange failed: %v", err)
		if ctx.Err() != nil {
			return nil, "Sign-in was canceled. Please try signing in again."
		}
		return nil, "Invalid or expired authorization code. Please try again."
	}
	return tok, ""
}

// complete resolves a pending oobSwitchRequest once with resp and closes its ready channel.
// Folded closure: (*oobSwitchRequest).complete.func1 @0x143228800 (size 96).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*oobSwitchRequest).complete @0x143212a40 pclntab_size=96 conf=high
func (r *oobSwitchRequest) complete(resp *lspb.SwitchLoginToAuthCodeResponse) {
	if r == nil {
		return
	}
	r.once.Do(func() {
		r.resp = resp
		close(r.ready)
	})
}

package authclient

import (
	"context"
	"crypto/rand"
	"crypto/subtle"
	"encoding/base64"
	"fmt"
	"io"
	"net/url"
	"os"
	"strings"

	"golang.org/x/oauth2"
	"golang.org/x/oauth2/google"

	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/code_assist_client/codeassistclient"
)

// withCloudCodeOAuthHTTPClient attaches a Cloud Code HTTP client to ctx for OAuth2 exchanges
// unless oauth2.HTTPClient is already present in ctx.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.withCloudCodeOAuthHTTPClient @0x14320dd20 pclntab_size=160 conf=high
func withCloudCodeOAuthHTTPClient(ctx context.Context) context.Context {
	if ctx.Value(oauth2.HTTPClient) != nil {
		return ctx
	}
	return context.WithValue(ctx, oauth2.HTTPClient, cloudCodeHTTPClientFactory(""))
}

// AuthSuccessAppName returns the app query value appended to the post-login success redirect URL.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.AuthSuccessAppName @0x14320ddc0 pclntab_size=64 conf=high
func AuthSuccessAppName() string {
	if app := strings.TrimSpace(os.Getenv("ANTIGRAVITY_AUTH_SUCCESS_APP")); app != "" {
		return app
	}
	return defaultAuthSuccessAppName
}

// formatOAuthCallbackError formats an OAuth redirect error and optional error_description.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.formatOAuthCallbackError @0x14320de00 pclntab_size=672 conf=high
func formatOAuthCallbackError(oauthErr, errDesc string) error {
	if oauthErr == "access_denied" {
		if errDesc != "" {
			return fmt.Errorf("Google sign-in was canceled or access was denied: %s", errDesc)
		}
		return fmt.Errorf("Google sign-in was canceled or access was denied")
	}
	if errDesc != "" {
		return fmt.Errorf("OAuth callback error (%s): %s", oauthErr, errDesc)
	}
	return fmt.Errorf("OAuth callback error: %s", oauthErr)
}

// Error returns the wrapped exchange error message.
// Folded pointer wrapper: (*loopbackExchangeError).Error @0x14322a620 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.loopbackExchangeError.Error @0x14320e0a0 pclntab_size=64 conf=high
func (e loopbackExchangeError) Error() string {
	if e.err == nil {
		return ""
	}
	return e.err.Error()
}

// Unwrap returns the underlying exchange error.
// Folded pointer wrapper: (*loopbackExchangeError).Unwrap @0x14322a660 (size 32).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.loopbackExchangeError.Unwrap @0x14320e0e0 pclntab_size=32 conf=high
func (e loopbackExchangeError) Unwrap() error {
	return e.err
}

// exchangeAuthCode exchanges an authorization code and PKCE verifier using a 30s timeout and
// Cloud Code HTTP client.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.exchangeAuthCode @0x14320e100 pclntab_size=480 conf=high
func exchangeAuthCode(ctx context.Context, cfg *oauth2.Config, code, verifier string) (*oauth2.Token, error) {
	exchCtx, cancel := context.WithTimeout(withCloudCodeOAuthHTTPClient(ctx), tokenExchangeTTL)
	defer cancel()

	tok, err := cfg.Exchange(exchCtx, code, oauth2.VerifierOption(verifier))
	if err != nil {
		return nil, fmt.Errorf("failed to exchange code for token: %w", err)
	}
	return tok, nil
}

// shouldUseRemoteOOBAuth reports whether a supported remote IDE host has requested out-of-band OAuth.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.shouldUseRemoteOOBAuth @0x14320e360 pclntab_size=160 conf=high
func shouldUseRemoteOOBAuth() bool {
	if os.Getenv("ANTIGRAVITY_REMOTE_OOB_AUTH") != "1" {
		return false
	}
	for _, envVar := range remoteOOBHostEnvVars {
		if os.Getenv(envVar) == "1" {
			return true
		}
	}
	return false
}

// openBrowser opens rawURL using the optional test hook or the default OS browser launcher.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.openBrowser @0x14320e400 pclntab_size=160 conf=high
func openBrowser(rawURL string) (string, error) {
	if openBrowserHook != nil && openBrowserHook(rawURL) {
		return "hook", nil
	}
	return "open_start", openBrowserFunc(rawURL)
}

// openAuthURLInBrowser delegates opening authURL to the IDE host via stdout marker when running
// under VS Code / Eclipse host integration, or opens the system browser directly otherwise.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.openAuthURLInBrowser @0x14320e4a0 pclntab_size=352 conf=high
func openAuthURLInBrowser(ctx context.Context, out io.Writer, authURL string) (string, error) {
	for _, envVar := range ideHostOpenURLEnvVars {
		if os.Getenv(envVar) == "1" {
			w := out
			if w == nil {
				w = os.Stdout
			}
			_, err := fmt.Fprintf(w, "ANTIGRAVITY_OPEN_URL: %s\n", authURL)
			return "ide_host_stdout", err
		}
	}
	mode, err := openBrowser(authURL)
	if err != nil {
		log.WarningContextf(ctx, "Failed to open browser automatically: %v", err)
	}
	return mode, err
}

// extractSubmittedAuthCode extracts a raw authorization code or validates a pasted callback URL
// against expectedState. Returns a callbackResult and a user-facing retry error string if invalid.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.extractSubmittedAuthCode @0x143211720 pclntab_size=1408 conf=high
func extractSubmittedAuthCode(rawInput, expectedState string) (callbackResult, string) {
	trimmed := strings.TrimSpace(rawInput)
	if trimmed == "" {
		return callbackResult{failure: callbackFailureNoCode}, "Please enter the authorization code."
	}
	if !strings.HasPrefix(trimmed, "http://") && !strings.HasPrefix(trimmed, "https://") {
		return callbackResult{code: trimmed}, ""
	}
	parsed, err := url.Parse(trimmed)
	if err != nil {
		return callbackResult{failure: callbackFailureNoCode}, "Invalid callback URL. Please paste the authorization code shown in your browser."
	}
	q := parsed.Query()
	if oauthErr := strings.TrimSpace(q.Get("error")); oauthErr != "" {
		errDesc := strings.TrimSpace(q.Get("error_description"))
		return callbackResult{
			failure:    callbackFailureOAuthError,
			oauthError: oauthErr,
		}, formatOAuthCallbackError(oauthErr, errDesc).Error()
	}
	state := strings.TrimSpace(q.Get("state"))
	if expectedState == "" || state == "" || subtle.ConstantTimeCompare([]byte(state), []byte(expectedState)) != 1 {
		return callbackResult{failure: callbackFailureStateMismatch}, "Authorization state mismatch. Please copy the code from the latest browser tab."
	}
	code := strings.TrimSpace(q.Get("code"))
	if code == "" {
		return callbackResult{failure: callbackFailureNoCode}, "No authorization code found in the pasted URL. Please copy the authorization code and try again."
	}
	return callbackResult{code: code}, ""
}

// buildAuthCodeURL constructs the PKCE S256 offline authorization URL for Google or WIF login.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.buildAuthCodeURL @0x143211ca0 pclntab_size=672 conf=high
func buildAuthCodeURL(cfg *oauth2.Config, state, verifier string, wifInfo *lspb.WifLoginInfo) string {
	opts := []oauth2.AuthCodeOption{
		oauth2.AccessTypeOffline,
		oauth2.S256ChallengeOption(verifier),
	}
	if provider := wifInfo.GetProviderName(); provider != "" {
		opts = append(opts, oauth2.SetAuthURLParam("provider_name", provider))
		if email := wifInfo.GetEmail(); email != "" {
			opts = append(opts, oauth2.SetAuthURLParam("login_hint", email))
		}
	} else {
		opts = append(opts, oauth2.SetAuthURLParam("prompt", "consent"))
	}
	return cfg.AuthCodeURL(state, opts...)
}

// getOAuthConfig builds the OAuth2 configuration for WIF, Business/GCP, or Consumer sign-in.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.getOAuthConfig @0x143223be0 pclntab_size=1504 conf=high
func getOAuthConfig(isBusiness bool, extraScopes []string, wifInfo *lspb.WifLoginInfo) *oauth2.Config {
	if wifInfo != nil && wifInfo.GetProviderName() != "" {
		scopes := make([]string, 0, len(wifOAuthScopes)+len(extraScopes))
		scopes = append(scopes, wifOAuthScopes...)
		scopes = append(scopes, extraScopes...)
		endpoint := oauth2.Endpoint{
			AuthURL:  wifAuthURL,
			TokenURL: wifTokenURL,
		}
		if oauthEndpointOverride != nil {
			endpoint = *oauthEndpointOverride
		}
		return &oauth2.Config{
			ClientID: defaultWIFOAuthClientID,
			Scopes:   scopes,
			Endpoint: endpoint,
		}
	}

	endpoint := google.Endpoint
	if codeassistclient.UseStagingGaia {
		endpoint = oauth2.Endpoint{
			AuthURL:  "https://gaiastaging.corp.google.com/o/oauth2/auth",
			TokenURL: "https://gaiastaging.corp.google.com/o/oauth2/token",
		}
	}
	if oauthEndpointOverride != nil {
		endpoint = *oauthEndpointOverride
	}

	if isBusiness {
		clientID := defaultBusinessOAuthClientID
		if codeassistclient.OverrideBusinessOAuthClientID != "" {
			clientID = codeassistclient.OverrideBusinessOAuthClientID
		}
		scopes := make([]string, 0, len(baseOAuthScopes)+len(extraScopes))
		scopes = append(scopes, baseOAuthScopes...)
		scopes = append(scopes, extraScopes...)
		return &oauth2.Config{
			ClientID:     clientID,
			ClientSecret: businessOAuthClientSecret(),
			Scopes:       scopes,
			Endpoint:     endpoint,
		}
	}

	clientID := defaultConsumerOAuthClientID
	if codeassistclient.OverrideOAuthClientID != "" {
		clientID = codeassistclient.OverrideOAuthClientID
	}
	scopes := make([]string, 0, len(baseOAuthScopes)+len(consumerExtraScopes)+len(extraScopes))
	scopes = append(scopes, baseOAuthScopes...)
	scopes = append(scopes, consumerExtraScopes...)
	scopes = append(scopes, extraScopes...)
	return &oauth2.Config{
		ClientID:     clientID,
		ClientSecret: consumerOAuthClientSecret(),
		Scopes:       scopes,
		Endpoint:     endpoint,
	}
}

// generateState returns a 32-byte cryptographically random URL-safe base64 state string.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.generateState @0x1432241c0 pclntab_size=96 conf=high
func generateState() string {
	b := make([]byte, 32)
	if _, err := rand.Read(b); err != nil {
		panic(fmt.Sprintf("failed to generate random state: %v", err))
	}
	return base64.RawURLEncoding.EncodeToString(b)
}

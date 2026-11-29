package authclient

import (
	"context"
	"crypto/tls"
	"crypto/x509"
	"encoding/json"
	"errors"
	"net"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"

	"golang.org/x/oauth2"

	"lsrestored/admin_controls/admincontrols"
	"lsrestored/cortex/utils"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/code_assist_client/codeassistclient"
)

// Validate validates a Google-internal session via GetUserStatus.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*InternalAuthValidator).Validate @0x143226980 pclntab_size=384 conf=high
func (v *InternalAuthValidator) Validate(ctx context.Context, tokenInfo *lspb.OAuthTokenInfo, scopes []string) (*lspb.AuthResult, error) {
	if tokenInfo != nil {
		v.authProvider.SetTokenInfo(tokenInfo)
	}
	if v.authProvider.OAuthTokenInfo() == nil {
		return &lspb.AuthResult{}, nil
	}
	if _, err := v.codeAssistClient.GetUserStatus(ctx, true); err != nil {
		return buildErrorResp(err), err
	}
	v.authProvider.UpdateEndpointURL(false, v.isGoogleInternal, nil)
	return &lspb.AuthResult{
		HasValidAuth:  true,
		IsGcpTos:      false,
		GrantedScopes: scopes,
	}, nil
}

// Validate validates a consumer/personal session via ValidateAndOnboardAccount after clearing any
// stale enterprise project/location/tier metadata.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*PersonalAuthValidator).Validate @0x143226b00 pclntab_size=384 conf=high
func (v *PersonalAuthValidator) Validate(ctx context.Context, tokenInfo *lspb.OAuthTokenInfo, scopes []string) (*lspb.AuthResult, error) {
	if tokenInfo != nil {
		v.authProvider.SetTokenInfo(tokenInfo)
	}
	if v.authProvider.OAuthTokenInfo() == nil {
		return &lspb.AuthResult{}, nil
	}
	v.authProvider.SetProjectID("")
	v.authProvider.SetLocation("")
	v.authProvider.SetUserTier("", "")

	res, err := ValidateAndOnboardAccount(ctx, v.codeAssistClient, v.authProvider, v.isGoogleInternal, nil)
	if err == nil && res != nil && res.GetHasValidAuth() {
		res.GrantedScopes = scopes
	}
	return res, err
}

// Validate validates an enterprise / GCP-TOS session, verifying BAIC admin controls / enterprise
// license validity and enforcing MDM enterprise license requirements.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*EnterpriseAuthValidator).Validate @0x143226c80 pclntab_size=1632 conf=high
func (v *EnterpriseAuthValidator) Validate(ctx context.Context, tokenInfo *lspb.OAuthTokenInfo, scopes []string) (*lspb.AuthResult, error) {
	if tokenInfo != nil {
		v.authProvider.SetTokenInfo(tokenInfo)
	}
	if v.authProvider.OAuthTokenInfo() == nil {
		return &lspb.AuthResult{}, nil
	}

	v.authProvider.UpdateEndpointURL(true, v.isGoogleInternal, nil)

	projectID, err := v.authProvider.GetCAICProject(ctx)
	if err != nil {
		return buildErrorResp(err), err
	}

	ent, entErr := v.authProvider.GetEntitlement(ctx)
	hasEntitlement := entErr == nil && ent != nil && ent.UserTier != ""

	userTier, _ := v.authProvider.GetUserTier()
	if v.adminSettings.EffectiveLicenseType() == admincontrols.LicenseTypeEnterprise && userTier == "" {
		return &lspb.AuthResult{
			HasValidAuth: false,
			IsGcpTos:     true,
			ProjectId:    projectID,
			FailureDetails: &lspb.AuthResult_LicenseRequired{
				LicenseRequired: &lspb.LicenseRequiredInfo{},
			},
		}, nil
	}

	if hasEntitlement && v.codeAssistClient != nil {
		if _, err := v.codeAssistClient.RefreshBAICAdminControls(ctx); err != nil && isEnterpriseLicenseInvalidError(err) {
			log.WarningContextf(ctx, "Stored enterprise license %q was rejected by server (%v); requiring license selection", ent.UserTier, err)
			v.authProvider.InvalidateEnterpriseLicense(ent.UserTier)
			return &lspb.AuthResult{
				HasValidAuth: false,
				IsGcpTos:     true,
				FailureDetails: &lspb.AuthResult_LicenseRequired{
					LicenseRequired: &lspb.LicenseRequiredInfo{},
				},
			}, nil
		}
	}

	if !hasEntitlement && projectID == "" {
		return &lspb.AuthResult{
			HasValidAuth: false,
			IsGcpTos:     true,
			FailureDetails: &lspb.AuthResult_LicenseRequired{
				LicenseRequired: &lspb.LicenseRequiredInfo{},
			},
		}, nil
	}

	location, locErr := v.authProvider.GetGCPLocation(ctx)
	if locErr != nil {
		location = ""
	}

	return &lspb.AuthResult{
		HasValidAuth:  true,
		IsGcpTos:      true,
		ProjectId:     projectID,
		Location:      location,
		GrantedScopes: scopes,
	}, nil
}

// ValidateAndOnboardAccount loads Code Assist tier eligibility, updates the provider endpoint URL,
// performs free-tier onboarding if CurrentTier is unset, and verifies GetUserStatus.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.ValidateAndOnboardAccount @0x1432272e0 pclntab_size=1536 conf=high
func ValidateAndOnboardAccount(
	ctx context.Context,
	client CodeAssistBackend,
	authProvider codeassistclient.AuthProvider,
	isGoogleInternal bool,
	onBeforeOnboard func(),
) (*lspb.AuthResult, error) {
	loadResp, err := client.FetchLoadCodeAssistResponse(ctx)
	if updater, ok := authProvider.(endpointUpdater); ok {
		updater.UpdateEndpointURL(false, isGoogleInternal, loadResp)
	}
	if err != nil {
		return buildErrorResp(err), err
	}

	const freeTierID = "free-tier"
	freeTierAllowed := false
	for _, tier := range loadResp.GetAllowedTiers() {
		if tier.GetId() == freeTierID {
			freeTierAllowed = true
			break
		}
	}

	var ineligibleReason string
	var validationURL string
	for _, inelig := range loadResp.GetIneligibleTiers() {
		log.V(1).InfoContextf(ctx, "Ineligible tier: %+v", inelig)
		if inelig.GetTierId() == freeTierID {
			ineligibleReason = inelig.GetReasonMessage()
			validationURL = inelig.GetValidationUrl()
			break
		}
	}

	if !freeTierAllowed && ineligibleReason != "" {
		return &lspb.AuthResult{
			HasValidAuth: false,
			UiMessage:    ineligibleReason,
			FailureDetails: &lspb.AuthResult_Ineligible{
				Ineligible: &lspb.IneligibleInfo{
					VerificationUrl: validationURL,
				},
			},
		}, nil
	}

	if loadResp.GetCurrentTier() == nil {
		if onBeforeOnboard != nil {
			onBeforeOnboard()
		}
		if _, err := client.OnboardUser(ctx, freeTierID, ""); err != nil {
			return buildErrorResp(err), err
		}
	}

	if _, err := client.GetUserStatus(ctx, true); err != nil {
		return buildErrorResp(err), err
	}

	return &lspb.AuthResult{
		HasValidAuth: true,
		IsGcpTos:     false,
	}, nil
}

// buildErrorResp reports err and converts it into a structured AuthResult, parsing Google API
// ErrorInfo JSON payloads for VALIDATION_REQUIRED and ToS appeal flows, and appending VS Code
// corporate proxy/CA hints for TLS/proxy transport errors.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.buildErrorResp @0x1432213c0 pclntab_size=1824 conf=high
func buildErrorResp(err error) *lspb.AuthResult {
	reportError(err)

	resp := &lspb.AuthResult{
		UiMessage: err.Error(),
		FailureDetails: &lspb.AuthResult_GeneralError{
			GeneralError: &lspb.GeneralError{},
		},
	}

	body := err.Error()
	var httpErr *utils.HTTPError
	if errors.As(err, &httpErr) {
		body = httpErr.Body
	}

	var apiErr googleAPIError
	if jsonErr := json.Unmarshal([]byte(body), &apiErr); jsonErr != nil {
		log.Errorf("Error: %+v", err)
		if os.Getenv("ANTIGRAVITY_VSCODE_HOST") == "1" && isTLSOrProxyTransportError(resp.UiMessage) {
			resp.UiMessage = resp.UiMessage + ` Configure "antigravity.caCertificates" or "http.proxy" in VS Code Settings (see the Antigravity extension README for corporate proxy and firewall setup).`
		}
		return resp
	}

	log.Errorf("API Error: %+v", apiErr)
	if apiErr.Error.Message != "" {
		resp.UiMessage = apiErr.Error.Message
	}

	for _, detail := range apiErr.Error.Details {
		if detail.Type != "type.googleapis.com/google.rpc.ErrorInfo" {
			continue
		}
		if detail.Reason == "VALIDATION_REQUIRED" && detail.Metadata.ValidationURL != "" {
			resp.FailureDetails = &lspb.AuthResult_VerificationRequired{
				VerificationRequired: &lspb.VerificationRequired{
					VerificationUrl: detail.Metadata.ValidationURL,
				},
			}
			return resp
		}
		if detail.Metadata.AppealURL != "" && detail.Metadata.UIMessage == "true" {
			linkText := detail.Metadata.AppealURLLinkText
			if linkText == "" {
				linkText = "Submit Appeal"
			}
			resp.FailureDetails = &lspb.AuthResult_TosViolation{
				TosViolation: &lspb.TosErrorInfo{
					AppealUrl:      detail.Metadata.AppealURL,
					AppealLinkText: linkText,
				},
			}
			return resp
		}
	}

	return resp
}

// isTLSOrProxyTransportError reports whether msg indicates a TLS verification or corporate proxy failure.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.isTLSOrProxyTransportError @0x1432212c0 pclntab_size=256 conf=high
func isTLSOrProxyTransportError(msg string) bool {
	lower := strings.ToLower(msg)
	return strings.Contains(lower, "x509:") ||
		strings.Contains(lower, "tls: failed to verify certificate") ||
		strings.Contains(lower, "proxyconnect") ||
		strings.Contains(lower, "proxy authentication required")
}

// isTransientAuthError reports whether err represents a temporary timeout, 5xx/429/408 HTTP
// failure, or network transport error.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.isTransientAuthError @0x1432210e0 pclntab_size=480 conf=high
func isTransientAuthError(err error) bool {
	if err == nil {
		return false
	}
	if errors.Is(err, context.DeadlineExceeded) {
		return true
	}
	var retrieveErr *oauth2.RetrieveError
	if errors.As(err, &retrieveErr) {
		if retrieveErr.Response == nil {
			return true
		}
		code := retrieveErr.Response.StatusCode
		return code >= 500 || code == http.StatusTooManyRequests || code == http.StatusRequestTimeout
	}
	var httpErr *utils.HTTPError
	if errors.As(err, &httpErr) {
		code := httpErr.StatusCode
		return code >= 500 || code == http.StatusTooManyRequests || code == http.StatusRequestTimeout
	}
	var urlErr *url.Error
	if errors.As(err, &urlErr) {
		var netErr net.Error
		if errors.As(urlErr.Err, &netErr) {
			return true
		}
	}
	var netErr net.Error
	return errors.As(err, &netErr)
}

// netErrorKind classifies a transport error into "dns", "tls", "timeout", "dial", "proxyconnect",
// "other", or "" (for non-network / context errors).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.netErrorKind @0x143220c20 pclntab_size=800 conf=high
func netErrorKind(err error) string {
	for err != nil {
		var urlErr *url.Error
		if !errors.As(err, &urlErr) {
			break
		}
		err = urlErr.Err
	}
	if err == nil || errors.Is(err, context.DeadlineExceeded) || errors.Is(err, context.Canceled) {
		return ""
	}
	var dnsErr *net.DNSError
	if errors.As(err, &dnsErr) {
		return "dns"
	}
	var certVerifyErr *tls.CertificateVerificationError
	var unknownAuthErr x509.UnknownAuthorityError
	var hostErr x509.HostnameError
	if errors.As(err, &certVerifyErr) || errors.As(err, &unknownAuthErr) || errors.As(err, &hostErr) {
		return "tls"
	}
	var netErr net.Error
	if errors.As(err, &netErr) && netErr.Timeout() {
		return "timeout"
	}
	var opErr *net.OpError
	if errors.As(err, &opErr) && (opErr.Op == "dial" || opErr.Op == "proxyconnect") {
		return opErr.Op
	}
	if errors.As(err, &netErr) {
		return "other"
	}
	return ""
}

// addErrorStatus populates oauth_error/http_status/net_error diagnostic attributes from err.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.addErrorStatus @0x143220aa0 pclntab_size=384 conf=high
func addErrorStatus(attrs map[string]string, err error) {
	addOAuthError(attrs, err)
	var httpErr *utils.HTTPError
	if errors.As(err, &httpErr) {
		attrs["http_status"] = strconv.Itoa(httpErr.StatusCode)
	}
	if kind := netErrorKind(err); kind != "" {
		attrs["net_error"] = kind
	}
}

// authStatusReasonOf derives the concise telemetry reason for an invalid GetAuthStatus result.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.authStatusReasonOf @0x143220f40 pclntab_size=416 conf=high
func authStatusReasonOf(res *lspb.AuthResult, err error, hadToken, startupWaitTimeout bool) string {
	if kind := failureKind(res); kind != "" && kind != "general_error" {
		return kind
	}
	if errors.Is(err, context.Canceled) {
		return "client_canceled"
	}
	if startupWaitTimeout {
		return "startup_wait_timeout"
	}
	if isTerminalCredentialRejection(err) {
		return "credential_rejected"
	}
	if isTransientAuthError(err) {
		return "transient"
	}
	if err != nil || hadToken {
		return "other"
	}
	return "no_token"
}

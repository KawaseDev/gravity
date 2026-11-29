package authclient

import (
	"cmp"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"net/url"
	"os"
	"strings"

	"google.golang.org/protobuf/proto"

	"lsrestored/admin_controls/admincontrols"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/go_utils/cache"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/code_assist_client/codeassistclient"
	"lsrestored/language_server/constants"
)

// discardStartupAuthResult marks any in-flight startup validation result stale and drains
// doneInitializing non-blockingly so GetAuthStatus does not serve pre-mutation startup state.
// Inlined into mutating methods in the binary (observed in *AuthClient method set as
// discardStartupAuthResult).
func (c *AuthClient) discardStartupAuthResult() {
	c.startupResultStale.Store(true)
	if c.doneInitializing != nil {
		select {
		case <-c.doneInitializing:
		default:
		}
	}
}

// getAuthStatusCache lazily returns the 5-minute TTL AuthResult cache.
// Folded deferwrap: (*AuthClient).getAuthStatusCache.deferwrap1 @0x143228860 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).getAuthStatusCache @0x143212aa0 pclntab_size=288 conf=high
func (c *AuthClient) getAuthStatusCache() *cache.Cache[*lspb.AuthResult] {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.authStatusCache == nil {
		c.authStatusCache = cache.NewCache[*lspb.AuthResult]("authStatus", authStatusCacheTTL, nil)
	}
	return c.authStatusCache
}

// GetAuthStatus waits for initial startup validation (or ctx cancellation), synchronizes with
// persistent storage, serves a cached valid/remediation result when available, or validates
// current credentials, recording diagnostic status telemetry on exit.
// Folded closure: (*AuthClient).GetAuthStatus.func1 @0x143228940 (size 96).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).GetAuthStatus @0x143213520 pclntab_size=1248 conf=high
func (c *AuthClient) GetAuthStatus(ctx context.Context) (retResp *lspb.AuthResult) {
	diag := authStatusDiag{
		start: nowFunc(),
	}
	defer func() {
		c.recordAuthStatus(ctx, diag, retResp)
	}()

	if c.doneInitializing != nil {
		select {
		case <-ctx.Done():
			err := ctx.Err()
			diag.startupWaitTimeout = errors.Is(err, context.DeadlineExceeded)
			diag.err = err
			resp := buildErrorResp(err)
			if c.authProvider != nil {
				resp.WifProvider = c.authProvider.GetSavedWIFProvider()
			}
			return resp
		case startupRes, ok := <-c.doneInitializing:
			if ok && !c.startupResultStale.Load() && startupRes != nil &&
				(startupRes.GetHasValidAuth() || startupRes.GetProjectRequired() != nil || startupRes.GetLicenseRequired() != nil) {
				if _, cached := c.getAuthStatusCache().GetCached(); !cached {
					c.getAuthStatusCache().Set(startupRes)
				}
			}
		}
	}

	c.syncWithStoredToken(ctx)
	if c.authProvider != nil {
		diag.hadToken = c.authProvider.OAuthTokenInfo() != nil
	}

	if cachedRes, ok := c.getAuthStatusCache().GetCached(); ok && cachedRes != nil &&
		(cachedRes.GetHasValidAuth() || cachedRes.GetProjectRequired() != nil || cachedRes.GetLicenseRequired() != nil) {
		diag.cacheHit = true
		cloned := proto.Clone(cachedRes).(*lspb.AuthResult)
		if c.authProvider != nil {
			cloned.WifProvider = c.authProvider.GetSavedWIFProvider()
		}
		return cloned
	}

	res, err := c.validateCurrentAuthWithCause(ctx)
	diag.err = err
	return res
}

// probeCredentials forces a token retrieval from authProvider to detect revoked/expired
// enterprise OAuth credentials early.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).probeCredentials @0x143213a00 pclntab_size=128 conf=high
func (c *AuthClient) probeCredentials(ctx context.Context) error {
	ts, _, err := c.authProvider.GetTokenSource(ctx)
	if err != nil {
		return err
	}
	_, err = ts.Token()
	return err
}

// validateCurrentAuthWithCause enforces MDM policy, resolves MDM/CDE session licenses, probes
// enterprise credentials, fetches granted scopes, invokes the selected AuthValidator, evicts
// definitively rejected credentials, and updates the auth status cache.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).validateCurrentAuthWithCause @0x143213a80 pclntab_size=3360 conf=high
func (c *AuthClient) validateCurrentAuthWithCause(ctx context.Context) (*lspb.AuthResult, error) {
	if c.adminPolicyErr != nil {
		return c.adminPolicyBlockedResult(), c.adminPolicyErr
	}

	seq := c.authMutationSeq.Load()
	tokenInfo := c.authProvider.OAuthTokenInfo()
	isEnterprise := !c.isGoogleInternal && tokenInfo != nil && tokenInfo.GetIsGcpTos()

	var (
		resp                  *lspb.AuthResult
		causeErr              error
		resolvedChoice        licenseChoice
		appliedResolvedChoice bool
		choiceDiffers         bool
	)

	if tokenInfo == nil {
		resp = &lspb.AuthResult{}
	} else if !c.isGoogleInternal && !tokenInfo.GetIsGcpTos() && c.adminSettings.EffectiveConsumerLoginDisabled() {
		log.InfoContextf(ctx, "validateCurrentAuth: consumer login is disabled by MDM policy; evicting consumer token and signing out")
		_ = c.Logout(ctx)
		resp = &lspb.AuthResult{}
	} else if isEnterprise {
		if choice, ok := c.resolveSessionLicense(ctx); ok {
			c.storageSyncMu.Lock()
			if c.authMutationSeq.Load() == seq {
				choiceDiffers = c.licenseChoiceDiffers(ctx, choice)
				c.applyLicenseChoiceLocked(ctx, choice, false)
				resolvedChoice = choice
				appliedResolvedChoice = true
			}
			c.storageSyncMu.Unlock()
		}

		if probeErr := c.probeCredentials(ctx); probeErr != nil && isTerminalCredentialRejection(probeErr) {
			if c.authMutationSeq.Load() == seq {
				log.WarningContextf(ctx, "Stored enterprise OAuth credentials definitively rejected by server (%v); evicting token and signing out", probeErr)
				if c.getUncommittedCandidateTokenKey() != "" {
					c.discardUncommittedCandidateToken(ctx)
				} else {
					c.endSession(ctx, "credential_rejected", "enterprise_probe", probeErr)
				}
			}
			resp = buildErrorResp(probeErr)
			causeErr = probeErr
		}
	}

	if resp == nil {
		scopes, scopesErr := c.GetGrantedScopes(ctx, tokenInfo != nil && tokenInfo.GetIsGcpTos())
		if scopesErr != nil {
			log.WarningContextf(ctx, "Failed to get granted scopes in validation: %v", scopesErr)
			scopes = nil
		}

		if c.authMutationSeq.Load() != seq {
			resp = &lspb.AuthResult{}
		} else {
			tokenInfo = c.authProvider.OAuthTokenInfo()
			validator := c.getValidator(tokenInfo)
			valResp, valErr := validator.Validate(ctx, tokenInfo, scopes)

			if c.authMutationSeq.Load() != seq {
				resp = &lspb.AuthResult{}
			} else {
				if valErr != nil && isTerminalCredentialRejection(valErr) {
					log.WarningContextf(ctx, "Stored OAuth credentials definitively rejected during validation (%v); evicting token and signing out", valErr)
					if c.getUncommittedCandidateTokenKey() != "" {
						c.discardUncommittedCandidateToken(ctx)
					} else {
						c.endSession(ctx, "credential_rejected", "validation", valErr)
					}
				} else if valResp.GetLicenseRequired() != nil {
					c.handleLicenseInvalidated(ctx)
				}
				if valErr != nil && valResp == nil {
					valResp = buildErrorResp(valErr)
				}
				resp = valResp
				causeErr = valErr
			}
		}
	}

	if resp != nil {
		resp.WifProvider = c.authProvider.GetSavedWIFProvider()
		if c.authMutationSeq.Load() == seq {
			if resp.GetHasValidAuth() {
				if c.getUncommittedCandidateTokenKey() != "" {
					c.persistUncommittedCandidateToken(ctx)
				} else if appliedResolvedChoice && resolvedChoice.persist && choiceDiffers {
					c.storageSyncMu.Lock()
					if c.authMutationSeq.Load() == seq {
						c.applyLicenseChoiceLocked(ctx, resolvedChoice, true)
					}
					c.storageSyncMu.Unlock()
				}
			}
			if resp.GetHasValidAuth() || resp.GetProjectRequired() != nil || resp.GetLicenseRequired() != nil {
				c.getAuthStatusCache().Set(resp)
			} else {
				c.getAuthStatusCache().Clear()
			}
		}
	}

	return resp, causeErr
}

// HasAuthToken syncs with stored credentials and reports whether a token is loaded along with
// GCP-TOS flag, projectID, location, and savedWIFProvider.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).HasAuthToken @0x14321b520 pclntab_size=416 conf=high
func (c *AuthClient) HasAuthToken(ctx context.Context) (bool, bool, string, string, string) {
	if c.adminPolicyErr != nil {
		return false, false, "", "", c.authProvider.GetSavedWIFProvider()
	}

	c.syncWithStoredToken(ctx)
	savedWIF := c.authProvider.GetSavedWIFProvider()
	info := c.authProvider.OAuthTokenInfo()
	c.telemetry.logHasAuthTokenChange(ctx, info != nil)
	if info == nil {
		return false, false, "", "", savedWIF
	}
	if !info.GetIsGcpTos() {
		return true, false, "", "", savedWIF
	}
	projectID, _ := c.authProvider.GetCAICProject(ctx)
	location, _ := c.authProvider.GetGCPLocation(ctx)
	return true, true, projectID, location, savedWIF
}

// unauthenticatedAuthResult builds an error AuthResult using constants.ErrNotLoggedIn and
// attaches SavedWIFProvider.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).unauthenticatedAuthResult @0x14321c0e0 pclntab_size=320 conf=high
func (c *AuthClient) unauthenticatedAuthResult() *lspb.AuthResult {
	resp := buildErrorResp(constants.ErrNotLoggedIn)
	if c.authProvider != nil {
		resp.WifProvider = c.authProvider.GetSavedWIFProvider()
	}
	return resp
}

// adminPolicyBlockedResult builds a fail-closed AuthResult explaining why sign-in is blocked by
// an unwired or invalid MDM admin policy.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).adminPolicyBlockedResult @0x1432202e0 pclntab_size=256 conf=high
func (c *AuthClient) adminPolicyBlockedResult() *lspb.AuthResult {
	policy := admincontrols.AuthPolicyFromLoad(c.adminSettings, c.adminPolicyErr)
	msg := policy.BlockedMessage()
	if msg == "" && c.adminPolicyErr != nil {
		msg = fmt.Sprintf("Sign-in is blocked because the administrator policy could not be applied: %v. Restart Antigravity; if this persists, report it as a bug.", c.adminPolicyErr)
	}
	resp := &lspb.AuthResult{
		HasValidAuth: false,
		UiMessage:    msg,
		FailureDetails: &lspb.AuthResult_GeneralError{
			GeneralError: &lspb.GeneralError{},
		},
	}
	if c.authProvider != nil {
		resp.WifProvider = c.authProvider.GetSavedWIFProvider()
	}
	return resp
}

// ValidateProject validates and persists a GCP project and location selection (pay-as-you-go mode).
// Folded deferwrap: (*AuthClient).ValidateProject.deferwrap1 @0x143229940 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).ValidateProject @0x14321c220 pclntab_size=736 conf=high
func (c *AuthClient) ValidateProject(ctx context.Context, projectID, location string) *lspb.AuthResult {
	if c.adminPolicyErr != nil {
		return c.adminPolicyBlockedResult()
	}
	c.storageSyncMu.Lock()
	defer c.storageSyncMu.Unlock()

	info := c.authProvider.OAuthTokenInfo()
	if info == nil || info.GetAccessToken() == "" || !info.GetIsGcpTos() {
		return c.unauthenticatedAuthResult()
	}

	choice, err := c.licenseChoiceFor("", "", projectID, location)
	if err != nil {
		return buildErrorResp(err)
	}
	return c.applyLicenseChoiceLocked(ctx, choice, true)
}

// SelectLicense validates and persists an enterprise license (or PayGo project) selection.
// Folded deferwrap: (*AuthClient).SelectLicense.deferwrap1 @0x143229a00 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).SelectLicense @0x14321d740 pclntab_size=928 conf=high
func (c *AuthClient) SelectLicense(ctx context.Context, userTier, tierDisplayName, projectID, location string) (*lspb.AuthResult, error) {
	if c.adminPolicyErr != nil {
		return c.adminPolicyBlockedResult(), nil
	}
	c.storageSyncMu.Lock()
	defer c.storageSyncMu.Unlock()

	info := c.authProvider.OAuthTokenInfo()
	if info == nil || info.GetAccessToken() == "" || !info.GetIsGcpTos() {
		return c.unauthenticatedAuthResult(), nil
	}

	choice, err := c.licenseChoiceFor(userTier, tierDisplayName, projectID, location)
	if err != nil {
		return nil, err
	}
	return c.applyLicenseChoiceLocked(ctx, choice, true), nil
}

// getValidator selects the AuthValidator matching isGoogleInternal and tokenInfo.IsGcpTos
// (or validatorForTesting if injected).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).getValidator @0x14321c680 pclntab_size=512 conf=high
func (c *AuthClient) getValidator(tokenInfo *lspb.OAuthTokenInfo) AuthValidator {
	if c.validatorForTesting != nil {
		return c.validatorForTesting
	}
	if c.isGoogleInternal {
		return &InternalAuthValidator{
			codeAssistClient: c.codeAssistClient,
			authProvider:     c.authProvider,
			isGoogleInternal: true,
		}
	}
	if tokenInfo != nil && tokenInfo.GetIsGcpTos() {
		return &EnterpriseAuthValidator{
			authProvider:     c.authProvider,
			codeAssistClient: c.codeAssistClient,
			isGoogleInternal: false,
			adminSettings:    c.adminSettings,
		}
	}
	return &PersonalAuthValidator{
		codeAssistClient: c.codeAssistClient,
		authProvider:     c.authProvider,
		isGoogleInternal: false,
	}
}

// sanitizeTokenInfoError redacts any raw or query-escaped access token occurrences from err
// (including *url.Error.URL) so bearer tokens never leak into logs or UI error messages.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.sanitizeTokenInfoError @0x14321c880 pclntab_size=1952 conf=high
func sanitizeTokenInfoError(err error, accessToken string) error {
	if err == nil || accessToken == "" {
		return err
	}
	escaped := url.QueryEscape(accessToken)
	redact := func(s string) string {
		s = strings.ReplaceAll(s, accessToken, "[REDACTED]")
		if escaped != "" && escaped != accessToken {
			s = strings.ReplaceAll(s, escaped, "[REDACTED]")
		}
		return s
	}

	var urlErr *url.Error
	if errors.As(err, &urlErr) {
		cloned := *urlErr
		cloned.URL = redact(cloned.URL)
		if cloned.Err != nil {
			cloned.Err = sanitizeTokenInfoError(cloned.Err, accessToken)
		}
		return &cloned
	}

	msg := err.Error()
	redacted := redact(msg)
	if redacted == msg {
		return err
	}
	return errors.New(redacted)
}

// GetGrantedScopes queries Google's OAuth2 tokeninfo endpoint for the current access token and
// returns its space-delimited scope list, redacting the access token from any transport errors.
// Folded deferwrap: (*AuthClient).GetGrantedScopes.deferwrap1 @0x1432299c0 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).GetGrantedScopes @0x14321d020 pclntab_size=1824 conf=high
func (c *AuthClient) GetGrantedScopes(ctx context.Context, _ bool) ([]string, error) {
	ts, _, err := c.authProvider.GetTokenSource(ctx)
	if err != nil {
		return nil, err
	}
	tok, err := ts.Token()
	if err != nil {
		return nil, err
	}
	if tok == nil || tok.AccessToken == "" {
		return []string{}, nil
	}

	reqURL := fmt.Sprintf("%s?access_token=%s", tokenInfoEndpoint, url.QueryEscape(tok.AccessToken))
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, reqURL, nil)
	if err != nil {
		return nil, fmt.Errorf("failed to create request: %w", sanitizeTokenInfoError(err, tok.AccessToken))
	}

	httpClient := cloudCodeHTTPClientFactory("")
	resp, err := httpClient.Do(req)
	if err != nil {
		return nil, fmt.Errorf("failed to call tokeninfo: %w", sanitizeTokenInfoError(err, tok.AccessToken))
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("tokeninfo returned status %d", resp.StatusCode)
	}

	var payload struct {
		Scope string `json:"scope"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&payload); err != nil {
		return nil, fmt.Errorf("failed to decode tokeninfo response: %w", err)
	}
	if payload.Scope == "" {
		return []string{}, nil
	}
	return strings.Split(payload.Scope, " "), nil
}

// licenseChoiceFor validates a userTier/projectID/location tuple against adminSettings and returns
// a normalized licenseChoice marked persist=true.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).licenseChoiceFor @0x14321dc80 pclntab_size=544 conf=high
func (c *AuthClient) licenseChoiceFor(userTier, tierDisplayName, projectID, location string) (licenseChoice, error) {
	resolvedProject, resolvedLocation, err := c.adminSettings.CheckLicenseSelection(userTier, projectID, location)
	if err != nil {
		return licenseChoice{}, err
	}
	return licenseChoice{
		userTier:        userTier,
		tierDisplayName: tierDisplayName,
		projectID:       resolvedProject,
		location:        resolvedLocation,
		persist:         true,
	}, nil
}

// licenseChoiceDiffers reports whether choice differs from authProvider's current project,
// location, userTier, or tierDisplayName.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).licenseChoiceDiffers @0x14321dea0 pclntab_size=448 conf=high
func (c *AuthClient) licenseChoiceDiffers(ctx context.Context, choice licenseChoice) bool {
	curProject, _ := c.authProvider.GetCAICProject(ctx)
	curLocation, _ := c.authProvider.GetGCPLocation(ctx)
	curTier, curDisplayName := c.authProvider.GetUserTier()
	return curProject != choice.projectID ||
		curLocation != choice.location ||
		curTier != choice.userTier ||
		curDisplayName != choice.tierDisplayName
}

// applyLicenseChoiceLocked applies choice to authProvider in memory and, when persist is true,
// persists the selection to tokenStorage, resets caches, bumps authMutationSeq, updates
// authStatusCache, and returns the resulting valid AuthResult (caller must hold storageSyncMu).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).applyLicenseChoiceLocked @0x14321e060 pclntab_size=864 conf=high
func (c *AuthClient) applyLicenseChoiceLocked(ctx context.Context, choice licenseChoice, persist bool) *lspb.AuthResult {
	info := c.authProvider.OAuthTokenInfo()
	if info == nil || info.GetAccessToken() == "" || !info.GetIsGcpTos() {
		return c.unauthenticatedAuthResult()
	}

	c.authProvider.SetProjectID(choice.projectID)
	c.authProvider.SetLocation(choice.location)
	c.authProvider.SetUserTier(choice.userTier, choice.tierDisplayName)

	if !persist {
		return nil
	}

	c.persistGCPSelectionLocked(ctx, info, codeassistclient.EnterpriseMetadata{
		ProjectID:       choice.projectID,
		Region:          choice.location,
		UserTier:        choice.userTier,
		TierDisplayName: choice.tierDisplayName,
	})
	if c.codeAssistClient != nil {
		c.codeAssistClient.ResetCaches(true)
	}

	resp := &lspb.AuthResult{
		HasValidAuth: true,
		IsGcpTos:     true,
		ProjectId:    choice.projectID,
		Location:     choice.location,
		WifProvider:  c.authProvider.GetSavedWIFProvider(),
	}
	c.authMutationSeq.Add(1)
	c.discardStartupAuthResult()
	c.getAuthStatusCache().Set(resp)
	return resp
}

// resolveAndApplyLicense runs resolver and, if a choice is produced, applies it under storageSyncMu.
// Folded deferwrap: (*AuthClient).resolveAndApplyLicense.deferwrap1 @0x143229a40 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).resolveAndApplyLicense @0x14321e3c0 pclntab_size=512 conf=high
func (c *AuthClient) resolveAndApplyLicense(ctx context.Context, resolver func(context.Context) (licenseChoice, bool)) {
	choice, ok := resolver(ctx)
	if !ok {
		return
	}
	c.storageSyncMu.Lock()
	defer c.storageSyncMu.Unlock()
	c.applyLicenseChoiceLocked(ctx, choice, choice.persist)
}

// resolveSessionLicense selects MDM locked-project resolution or CDE seamless license resolution
// for the active enterprise/managed-ADC session.
// Folded method values:
//   - (*AuthClient).resolveMDMLicenseAndProject-fm @0x14322a780 (size 352)
//   - (*AuthClient).resolveCdeSeamlessLicenseAndProject-fm @0x14322a8e0 (size 352)
//
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).resolveSessionLicense @0x14321e5c0 pclntab_size=768 conf=high
func (c *AuthClient) resolveSessionLicense(ctx context.Context) (licenseChoice, bool) {
	if c.adminSettings.EffectiveGCPProjectID() != "" {
		return c.resolveMDMLicenseAndProject(ctx)
	}
	if c.isManagedAdc() && c.adminSettings.EffectiveLicenseType() != admincontrols.LicenseTypePayGo && os.Getenv("AGY_CDE_SEAMLESS_AUTH") == "true" {
		return c.resolveCdeSeamlessLicenseAndProject(ctx)
	}
	return licenseChoice{}, false
}

// resolveCdeSeamlessLicenseAndProject auto-selects an enterprise license for CDE seamless ADC
// sessions when exactly one license exists or when one matches constants.GetEnvProject().
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).resolveCdeSeamlessLicenseAndProject @0x14321e8c0 pclntab_size=3232 conf=high
func (c *AuthClient) resolveCdeSeamlessLicenseAndProject(ctx context.Context) (licenseChoice, bool) {
	if c.codeAssistClient == nil {
		return licenseChoice{}, false
	}
	if curProj, _ := c.authProvider.GetCAICProject(ctx); curProj != "" {
		return licenseChoice{}, false
	}

	resp, err := c.codeAssistClient.FetchLicenses(ctx)
	if err != nil {
		log.WarningContextf(ctx, "CDE seamless auth: failed to fetch licenses: %v", err)
		return licenseChoice{}, false
	}
	licenses := resp.GetLicenses()
	if len(licenses) == 0 {
		log.InfoContextf(ctx, "CDE seamless auth: no enterprise licenses found")
		return licenseChoice{}, false
	}

	if len(licenses) == 1 {
		lic := licenses[0]
		choice, err := c.licenseChoiceFor(lic.GetUserTier(), lic.GetTierDisplayName(), lic.GetProjectId(), lic.GetLocation())
		if err != nil {
			log.WarningContextf(ctx, "CDE seamless auth: license rejected by policy: %v", err)
			return licenseChoice{}, false
		}
		return choice, true
	}

	envProject := constants.GetEnvProject()
	if envProject != "" {
		for _, lic := range licenses {
			if lic.GetProjectId() == envProject {
				choice, err := c.licenseChoiceFor(lic.GetUserTier(), lic.GetTierDisplayName(), lic.GetProjectId(), lic.GetLocation())
				if err != nil {
					log.WarningContextf(ctx, "CDE seamless auth: matching env project license rejected by policy: %v", err)
					return licenseChoice{}, false
				}
				return choice, true
			}
		}
	}

	log.InfoContextf(ctx, "CDE seamless auth: %d licenses available and no unique match for env project %q; requiring user selection", len(licenses), envProject)
	return licenseChoice{}, false
}

// seatLookup builds the admincontrols.SeatLookup callbacks backed by codeAssistClient.
// Note: parent helper was inlined into resolveMDMLicenseAndProject; its closures survive in pclntab:
//   - (*AuthClient).seatLookup.func1 @0x143229c80 (size 672)
//   - (*AuthClient).seatLookup.func2 @0x143229a80 (size 512)
//
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).seatLookup.func1 @0x143229c80 pclntab_size=672 conf=high
func (c *AuthClient) seatLookup() admincontrols.SeatLookup {
	return admincontrols.SeatLookup{
		// seatLookup.func1 @0x143229c80
		FetchLicenses: func(ctx context.Context) ([]admincontrols.License, error) {
			resp, err := c.codeAssistClient.FetchLicenses(ctx)
			if err != nil {
				return nil, err
			}
			var out []admincontrols.License
			for _, lic := range resp.GetLicenses() {
				out = append(out, admincontrols.License{
					UserTier:        lic.GetUserTier(),
					TierDisplayName: lic.GetTierDisplayName(),
					ProjectID:       lic.GetProjectId(),
					Location:        lic.GetLocation(),
				})
			}
			return out, nil
		},
		// seatLookup.func2 @0x143229a80
		SelfAssign: func(ctx context.Context, projectID, location string) (admincontrols.License, error) {
			resp, err := c.codeAssistClient.SelfAssignLicense(ctx, projectID, location)
			if err != nil {
				return admincontrols.License{}, err
			}
			lic := resp.GetLicense()
			return admincontrols.License{
				UserTier:        lic.GetUserTier(),
				TierDisplayName: lic.GetTierDisplayName(),
				ProjectID:       lic.GetProjectId(),
				Location:        lic.GetLocation(),
			}, nil
		},
	}
}

// resolveMDMLicenseAndProject resolves the locked MDM GCP project, location, and enterprise seat
// via adminSettings.ResolveLockedSeat.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).resolveMDMLicenseAndProject @0x14321f560 pclntab_size=2368 conf=high
func (c *AuthClient) resolveMDMLicenseAndProject(ctx context.Context) (licenseChoice, bool) {
	lockedProject := c.adminSettings.EffectiveGCPProjectID()
	if lockedProject == "" {
		return licenseChoice{}, false
	}

	licenseType := c.adminSettings.EffectiveLicenseType()
	targetLocation := cmp.Or(c.adminSettings.EffectiveGCPLocation(), "global")

	if licenseType == admincontrols.LicenseTypePayGo {
		return licenseChoice{
			projectID: lockedProject,
			location:  targetLocation,
			persist:   true,
		}, true
	}

	curTier, _ := c.authProvider.GetUserTier()
	curProject, _ := c.authProvider.GetCAICProject(ctx)
	curLocation, _ := c.authProvider.GetGCPLocation(ctx)
	if curTier != "" && curProject == lockedProject && c.adminSettings.LicenseAllowed(curProject, curLocation) {
		return licenseChoice{}, false
	}

	if c.codeAssistClient != nil {
		seat, outcome := c.adminSettings.ResolveLockedSeat(ctx, c.seatLookup())
		switch outcome {
		case admincontrols.SeatResolved:
			choice, err := c.licenseChoiceFor(seat.UserTier, seat.TierDisplayName, seat.ProjectID, seat.Location)
			if err != nil {
				log.WarningContextf(ctx, "MDM license resolution: resolved seat rejected by policy: %v", err)
				return licenseChoice{}, false
			}
			return choice, true
		case admincontrols.SeatAmbiguous:
			log.InfoContextf(ctx, "MDM license resolution: several licenses on the locked project %q; leaving the choice to the user", lockedProject)
			return licenseChoice{}, true
		}
	}

	return licenseChoice{
		projectID: lockedProject,
		location:  targetLocation,
		persist:   licenseType == "",
	}, true
}

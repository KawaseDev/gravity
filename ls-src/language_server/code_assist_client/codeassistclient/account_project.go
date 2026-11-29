package codeassistclient

import (
	"bytes"
	"context"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"slices"
	"strconv"
	"strings"
	"time"

	"golang.org/x/oauth2"
	"google.golang.org/protobuf/encoding/protojson"
	"google.golang.org/protobuf/proto"

	"lsrestored/cortex/utils"
	baicmgmtpb "lsrestored/gen/google/cloud/businessaicode/v1beta_management_service_go_proto"
	aicodemgmtpb "lsrestored/gen/google/gca/aicode/v1main_management_service_go_proto"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_go_proto"
	jetskipb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_jetski_service_go_proto"
	longrunningpb "lsrestored/gen/google/longrunning/operations_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/constants"
	"lsrestored/language_server/metadata_provider"
)

const (
	crmCacheTTL            = 5 * time.Minute
	crmRequestTimeout      = 15 * time.Second
	crmMaxResponseBytes    = 4 << 20 // 4 MiB
	crmMaxErrorBodyBytes   = 1024
	onboardUserTimeout     = 60 * time.Second
	onboardPollInterval    = time.Second
	fetchUserInfoTimeout   = 10 * time.Second
	aicodeFetchLicTimeout  = 10 * time.Second
	userIDFetchFailBackoff = time.Minute
)

// OnSignedInAccountEmail is an optional hook wired to urlutils.SetSignedInAccountEmail.
var OnSignedInAccountEmail func(email string)

// errCRMProjectDiscoveryUnsupported is returned when CRM discovery is called on an unsupported auth method.
var errCRMProjectDiscoveryUnsupported = errors.New("CRM project discovery is not supported for this auth method")

// =============================================================================
// AICode & BAIC Licenses / Admin Controls
// =============================================================================

// FetchLicensesFromAICode fetches user licenses via GET <resolveAICodeBaseURL>/v1alpha:fetchLicenses.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).FetchLicensesFromAICode @0x142d3fb00 pclntab_size=3488 conf=high
// deferwrap1 @0x142db3980 folded inline.
func (c *CodeAssistClient) FetchLicensesFromAICode(ctx context.Context) (*aicodemgmtpb.FetchLicensesResponse, error) {
	targetURL := c.resolveAICodeBaseURL(ctx) + "/v1alpha:fetchLicenses"
	log.V(2).Infof("Making AI Code FetchLicenses request to: %s", targetURL)

	httpClient, tok, err := c.getAICodeHTTPClient(ctx)
	if err != nil {
		return nil, fmt.Errorf("failed to get HTTP client: %w", err)
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, targetURL, nil)
	if err != nil {
		return nil, fmt.Errorf("failed to create FetchLicenses request: %w", err)
	}
	c.setHeaders(req)
	c.maybeOverrideQuotaProject(ctx, req)

	resp, err := httpClient.Do(req)
	if err != nil {
		return nil, fmt.Errorf("failed to make AI Code FetchLicenses request: %w", err)
	}
	defer resp.Body.Close()
	printDebugInfo(req, resp, c.isGoogleInternal)

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, fmt.Errorf("failed to read AI Code FetchLicenses response body: %w", err)
	}
	if resp.StatusCode != http.StatusOK {
		log.Errorf("Failed to make AI Code FetchLicenses request (%s): %s", targetURL, string(body))
		c.observeAICodeHTTPRejection(ctx, resp.StatusCode, string(body), tok)
		httpErr := &utils.HTTPError{
			StatusCode:  resp.StatusCode,
			Body:        string(body),
			Response:    resp,
			SherlogLink: resp.Header.Get("x-goog-sherlog-Link"),
			TraceID:     resp.Header.Get("x-cloudaicompanion-trace-id"),
		}
		if suppressed, _ := ctx.Value(suppressHTTPErrorReportKey{}).(bool); !suppressed && ReportErrorFunc != nil {
			ReportErrorFunc(httpErr)
		}
		return nil, httpErr
	}

	out := &aicodemgmtpb.FetchLicensesResponse{}
	if err := (protojson.UnmarshalOptions{DiscardUnknown: true}).Unmarshal(body, out); err != nil {
		return nil, fmt.Errorf("failed to unmarshal AI Code FetchLicenses response: %w", err)
	}
	if len(out.GetLicenses()) == 0 || out.GetLicenses()[0].GetUserTier() == "" {
		return nil, fmt.Errorf("AI Code FetchLicenses response is missing userTier")
	}
	c.clearAICodeLocationBlocked(tok)
	return out, nil
}

// userTierFromLicenses converts the primary AICode License into a CCPA UserTier proto.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.userTierFromLicenses @0x142d408a0 pclntab_size=832 conf=high
func userTierFromLicenses(resp *aicodemgmtpb.FetchLicensesResponse) *v1internalpb.UserTier {
	tier := &v1internalpb.UserTier{
		Id: "free-tier",
	}
	if resp == nil || len(resp.GetLicenses()) == 0 {
		return tier
	}
	lic := resp.GetLicenses()[0]
	if lic == nil {
		return tier
	}
	if lic.GetUserTier() != "" {
		tier.Id = lic.GetUserTier()
	}
	if lic.GetTierDisplayName() != "" {
		tier.Name = lic.GetTierDisplayName()
		tier.Description = lic.GetTierDisplayName()
	}
	if up := lic.GetUpgradeSubscription(); up != nil {
		if up.GetText() != "" {
			s := up.GetText()
			tier.UpgradeSubscriptionText = &s
		}
		if up.Url != nil && *up.Url != "" {
			s := *up.Url
			tier.UpgradeSubscriptionUri = &s
		}
		if up.GetButtonText() != "" {
			s := up.GetButtonText()
			tier.UpgradeButtonText = &s
		}
	}
	return tier
}

// applyLicensesToLoadCodeAssistResponse overlays AICode FetchLicenses tier fields onto a CCPA
// LoadCodeAssistResponse.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.applyLicensesToLoadCodeAssistResponse @0x142d41d20 pclntab_size=640 conf=high
func applyLicensesToLoadCodeAssistResponse(base *v1internalpb.LoadCodeAssistResponse, licResp *aicodemgmtpb.FetchLicensesResponse) {
	if base == nil || licResp == nil {
		return
	}
	licTier := userTierFromLicenses(licResp)
	if base.PaidTier != nil {
		base.PaidTier.Id = licTier.Id
		if licTier.Name != "" {
			base.PaidTier.Name = licTier.Name
		}
		if licTier.Description != "" {
			base.PaidTier.Description = licTier.Description
		}
		base.PaidTier.UpgradeSubscriptionText = licTier.UpgradeSubscriptionText
		base.PaidTier.UpgradeSubscriptionUri = licTier.UpgradeSubscriptionUri
		base.PaidTier.UpgradeButtonText = licTier.UpgradeButtonText
	} else {
		base.PaidTier = licTier
	}
}

// SetFetchLicensesFlags updates both AICode FetchLicenses routing and shadow-eval switches.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).SetFetchLicensesFlags @0x142d67d20 pclntab_size=96 conf=high
func (c *CodeAssistClient) SetFetchLicensesFlags(useAICode, shadowCall bool) {
	c.SetUseAICodeFetchLicenses(useAICode)
	c.SetShadowCallAICodeFetchLicenses(shadowCall)
}

// SetUseAICodeFetchLicenses toggles using AICode FetchLicenses as the primary tier source.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).SetUseAICodeFetchLicenses @0x142d67d80 pclntab_size=448 conf=high
func (c *CodeAssistClient) SetUseAICodeFetchLicenses(v bool) {
	prev := c.useAICodeFetchLicenses.Swap(v)
	if prev != v {
		log.Infof("UseAICodeFetchLicenses changed: %t -> %t", prev, v)
		if v {
			c.loadCodeAssistResponseCache.ClearAndRefresh()
		}
	}
}

// SetShadowCallAICodeFetchLicenses toggles shadow comparison of AICode FetchLicenses against CCPA.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).SetShadowCallAICodeFetchLicenses @0x142d67f40 pclntab_size=608 conf=high
func (c *CodeAssistClient) SetShadowCallAICodeFetchLicenses(v bool) {
	prev := c.shadowCallAICodeFetchLicenses.Swap(v)
	if prev != v {
		log.Infof("ShadowCallAICodeFetchLicenses changed: %t -> %t", prev, v)
	}
}

// ShadowCallAICodeFetchLicenses reports whether AICode FetchLicenses shadow calls are enabled.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).ShadowCallAICodeFetchLicenses @0x142d68300 pclntab_size=32 conf=high
func (c *CodeAssistClient) ShadowCallAICodeFetchLicenses() bool {
	return c.shadowCallAICodeFetchLicenses.Load()
}

// UseAICodeFetchLicenses reports whether AICode FetchLicenses is active.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).UseAICodeFetchLicenses @0x142d68320 pclntab_size=32 conf=high
func (c *CodeAssistClient) UseAICodeFetchLicenses() bool {
	return c.useAICodeFetchLicenses.Load()
}

// AwaitFetchLicensesShadowEvals waits for any in-flight FetchLicenses shadow evaluation goroutines.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).AwaitFetchLicensesShadowEvals @0x142d682c0 pclntab_size=64 conf=high
func (c *CodeAssistClient) AwaitFetchLicensesShadowEvals() {
	c.fetchLicensesShadowEvals.Wait()
}

// startFetchLicensesShadowEval launches an async shadow FetchLicenses comparison at the given epoch.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).startFetchLicensesShadowEval @0x142d681a0 pclntab_size=288 conf=high
// Closure func1 @0x142db5aa0 and deferwrap1 @0x142db5b40 folded inline.
func (c *CodeAssistClient) startFetchLicensesShadowEval(ctx context.Context, snap *ccpaLoadSnapshot) {
	if snap == nil {
		return
	}
	c.fetchLicensesShadowEvals.Add(1)
	go func() {
		defer c.fetchLicensesShadowEvals.Done()
		evalCtx, cancel := context.WithTimeout(context.WithoutCancel(ctx), aicodeFetchLicTimeout)
		defer cancel()
		evalCtx = context.WithValue(evalCtx, suppressHTTPErrorReportKey{}, true)
		if c.authEpoch.Load() != snap.epoch {
			return
		}
		_, _ = c.FetchLicensesFromAICode(evalCtx)
	}()
}

// FetchLicenses fetches available Gemini Enterprise licenses from Business AI Code global endpoint.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).FetchLicenses @0x142d65ba0 pclntab_size=384 conf=high
func (c *CodeAssistClient) FetchLicenses(ctx context.Context) (*baicmgmtpb.FetchLicensesResponse, error) {
	targetURL := getBusinessAICodeURL("global", fmt.Sprintf("/%s:fetchLicenses", baicAPIVersion))
	resp := &baicmgmtpb.FetchLicensesResponse{}
	if err := doGetAndUnmarshal(ctx, c, targetURL, resp); err != nil {
		return nil, fmt.Errorf("failed to FetchLicenses: %w", err)
	}
	return resp, nil
}

// SelfAssignLicense assigns a Gemini Enterprise license on a GCP project in a multi-region location
// ('global', 'us', or 'eu').
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).SelfAssignLicense @0x142d65d20 pclntab_size=3392 conf=high
// deferwrap1 @0x142db5840 folded inline.
func (c *CodeAssistClient) SelfAssignLicense(ctx context.Context, projectID, location string) (*baicmgmtpb.SelfAssignLicenseResponse, error) {
	if projectID == "" {
		return nil, fmt.Errorf("projectID is required for SelfAssignLicense")
	}
	if location == "" {
		location = "global"
	}
	if strings.Contains(location, "-") {
		return nil, fmt.Errorf("invalid location %q for SelfAssignLicense: Gemini Enterprise licensing endpoints require a multi-region location (e.g. 'global', 'us', 'eu') and do not support regional endpoints", location)
	}

	path := fmt.Sprintf("/%s/projects/%s/locations/%s:selfAssignLicense", baicAPIVersion, projectID, location)
	targetURL := getBusinessAICodeURL(location, path)

	reqMsg := &baicmgmtpb.SelfAssignLicenseRequest{
		Parent: fmt.Sprintf("projects/%s/locations/%s", projectID, location),
	}
	payload, err := protojson.Marshal(reqMsg)
	if err != nil {
		return nil, fmt.Errorf("failed to marshal SelfAssignLicenseRequest: %w", err)
	}

	req, err := http.NewRequestWithContext(ctx, http.MethodPost, targetURL, bytes.NewReader(payload))
	if err != nil {
		return nil, fmt.Errorf("failed to create SelfAssignLicense HTTP request: %w", err)
	}
	req.Header.Set("Content-Type", "application/json")
	c.setHeaders(req)

	httpClient, err := c.AuthProvider.GetHTTPClient(ctx, func() {
		c.onTokenChangedAtEpoch()
	})
	if err != nil {
		return nil, fmt.Errorf("failed to get HTTP client: %w", err)
	}

	resp, err := httpClient.Do(req)
	if err != nil {
		return nil, fmt.Errorf("SelfAssignLicense HTTP request failed: %w", err)
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, fmt.Errorf("failed to read SelfAssignLicense response body: %w", err)
	}
	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("SelfAssignLicense failed (HTTP %d): %s", resp.StatusCode, string(body))
	}

	out := &baicmgmtpb.SelfAssignLicenseResponse{}
	if err := (protojson.UnmarshalOptions{DiscardUnknown: true}).Unmarshal(body, out); err != nil {
		return nil, fmt.Errorf("failed to unmarshal SelfAssignLicenseResponse: %w", err)
	}
	return out, nil
}

// IsBusinessLicensed reports whether the resolved auth mode is business_licensed_enterprise.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).IsBusinessLicensed @0x142d65760 pclntab_size=192 conf=high
func (c *CodeAssistClient) IsBusinessLicensed(ctx context.Context) bool {
	if c == nil || c.AuthProvider == nil {
		return false
	}
	mode, err := c.AuthProvider.ResolveAuthMode(ctx)
	return err == nil && mode == AuthModeBusinessLicensedEnterprise
}

// checkBAICAdminControlsApplicable returns ErrBAICAdminControlsNotApplicable unless the active
// auth mode is business_licensed_enterprise.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).checkBAICAdminControlsApplicable @0x142d64360 pclntab_size=160 conf=high
func (c *CodeAssistClient) checkBAICAdminControlsApplicable(ctx context.Context) error {
	if c == nil || c.AuthProvider == nil {
		return ErrBAICAdminControlsNotApplicable
	}
	mode, err := c.AuthProvider.ResolveAuthMode(ctx)
	if err != nil || mode != AuthModeBusinessLicensedEnterprise {
		return ErrBAICAdminControlsNotApplicable
	}
	return nil
}

// IsEnterpriseLicenseInvalidError reports whether err is an HTTP 403 indicating a revoked or
// missing Gemini Enterprise license.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.IsEnterpriseLicenseInvalidError @0x142d64400 pclntab_size=224 conf=high
func IsEnterpriseLicenseInvalidError(err error) bool {
	var httpErr *utils.HTTPError
	if !errors.As(err, &httpErr) || httpErr == nil || httpErr.StatusCode != http.StatusForbidden {
		return false
	}
	return strings.Contains(httpErr.Body, "GEMINI_ENTERPRISE_LICENSE_NOT_VALID") ||
		strings.Contains(httpErr.Body, "GEMINI_ENTERPRISE_LICENSE_REQUIRED")
}

// invalidateLicenseIfRevoked clears cached enterprise license/admin-control state when BAIC
// reports a revoked or missing license.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).invalidateLicenseIfRevoked @0x142d644e0 pclntab_size=256 conf=high
func (c *CodeAssistClient) invalidateLicenseIfRevoked(err error) {
	if !IsEnterpriseLicenseInvalidError(err) {
		return
	}
	if hub, ok := c.AuthProvider.(*AntigravityHubAuthProvider); ok {
		hub.InvalidateEnterpriseLicense("license_revoked")
	}
	if c.fetchBAICAdminControlsCache != nil {
		c.fetchBAICAdminControlsCache.Clear()
	}
	if c.availableModelsCache != nil {
		c.availableModelsCache.Clear()
	}
}

// FetchBAICAdminControls returns cached Business AI Code admin controls (if applicable).
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).FetchBAICAdminControls @0x142d645e0 pclntab_size=128 conf=high
func (c *CodeAssistClient) FetchBAICAdminControls(ctx context.Context) (*baicmgmtpb.AdminControls, error) {
	if err := c.checkBAICAdminControlsApplicable(ctx); err != nil {
		return nil, err
	}
	return c.fetchBAICAdminControlsCache.Get(ctx)
}

// RefreshBAICAdminControls forces a synchronous refresh of BAIC admin controls.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).RefreshBAICAdminControls @0x142d64660 pclntab_size=128 conf=high
func (c *CodeAssistClient) RefreshBAICAdminControls(ctx context.Context) (*baicmgmtpb.AdminControls, error) {
	if err := c.checkBAICAdminControlsApplicable(ctx); err != nil {
		return nil, err
	}
	return c.fetchBAICAdminControlsCache.ForceRefresh(ctx)
}

// fetchBAICAdminControls calls GET <BAIC>/v1beta/projects/{project}/locations/{loc}:fetchConfig.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).fetchBAICAdminControls @0x142d646e0 pclntab_size=1216 conf=high
func (c *CodeAssistClient) fetchBAICAdminControls(ctx context.Context) (*baicmgmtpb.AdminControls, error) {
	if err := c.checkBAICAdminControlsApplicable(ctx); err != nil {
		return nil, err
	}
	ent, err := c.AuthProvider.GetEntitlement(ctx)
	if err != nil {
		return nil, fmt.Errorf("failed to get entitlement: %w", err)
	}
	params := map[string]string{}
	if ent != nil && ent.UserTier != "" {
		params["entitlement.userTier"] = ent.UserTier
	}
	targetURL, err := c.getBusinessAICodeResourceURL(ctx, "fetchConfig", params)
	if err != nil {
		return nil, fmt.Errorf("failed to construct BAIC FetchConfig URL: %w", err)
	}
	resp := &baicmgmtpb.FetchConfigResponse{}
	if err := doGetAndUnmarshal(ctx, c, targetURL, resp); err != nil {
		c.invalidateLicenseIfRevoked(err)
		return nil, fmt.Errorf("failed to fetch BAIC admin controls: %w", err)
	}
	log.V(2).Infof("Fetched BAIC FetchConfigResponse: %v", resp)
	return resp.GetAdminControls(), nil
}

// FetchAdminControls returns cached CCPA admin controls.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).FetchAdminControls @0x142da9660 pclntab_size=96 conf=high
func (c *CodeAssistClient) FetchAdminControls(ctx context.Context) (*v1internalpb.FetchAdminControlsResponse, error) {
	return c.fetchAdminControlsCache.Get(ctx)
}

// fetchAdminControls calls POST <CCPA>/v1internal:fetchAdminControls for non-PayGo CCPA sessions.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).fetchAdminControls @0x142da96c0 pclntab_size=512 conf=high
func (c *CodeAssistClient) fetchAdminControls(ctx context.Context) (*v1internalpb.FetchAdminControlsResponse, error) {
	mode, err := c.AuthProvider.ResolveAuthMode(ctx)
	if err == nil && mode == AuthModeBusinessAgentPlatformPayGo {
		return &v1internalpb.FetchAdminControlsResponse{}, nil
	}
	if payGo, err := c.AuthProvider.IsBusinessPayGo(ctx); err == nil && payGo {
		return &v1internalpb.FetchAdminControlsResponse{}, nil
	}
	project, err := c.getCAICProject(ctx)
	if err != nil {
		return nil, err
	}
	if project == "" {
		return &v1internalpb.FetchAdminControlsResponse{}, nil
	}
	req := &v1internalpb.FetchAdminControlsRequest{Project: project}
	resp := &v1internalpb.FetchAdminControlsResponse{}
	if err := doRequestAndUnmarshal(ctx, c, "fetchAdminControls", req, resp); err != nil {
		return nil, err
	}
	return resp, nil
}

// =============================================================================
// LoadCodeAssist, Entitlement & OnboardUser
// =============================================================================

// FetchLoadCodeAssistResponse bypasses cache and calls fetchLoadCodeAssistResponse directly.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).FetchLoadCodeAssistResponse @0x142da9600 pclntab_size=96 conf=high
func (c *CodeAssistClient) FetchLoadCodeAssistResponse(ctx context.Context) (*v1internalpb.LoadCodeAssistResponse, error) {
	return c.fetchLoadCodeAssistResponse(ctx)
}

// GetLoadCodeAssistResponse returns the cached LoadCodeAssistResponse, optionally clearing first.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GetLoadCodeAssistResponse @0x142dabdc0 pclntab_size=160 conf=high
func (c *CodeAssistClient) GetLoadCodeAssistResponse(ctx context.Context, forceRefresh bool) (*v1internalpb.LoadCodeAssistResponse, error) {
	if forceRefresh {
		c.loadCodeAssistResponseCache.ClearAndRefresh()
	}
	return c.loadCodeAssistResponseCache.Get(ctx)
}

// fetchLoadCodeAssistResponse resolves user tier/project via synthetic business tiers, AICode
// FetchLicenses (with CCPA fallback), or POST <CCPA>/v1internal:loadCodeAssist.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).fetchLoadCodeAssistResponse @0x142da77a0 pclntab_size=4736 conf=high
func (c *CodeAssistClient) fetchLoadCodeAssistResponse(ctx context.Context) (*v1internalpb.LoadCodeAssistResponse, error) {
	c.lastPureCCPALoad.Store(nil)

	if c.HasNoCCPAAccess() && c.AuthProvider.GetAuthMethod() != "adc" {
		return &v1internalpb.LoadCodeAssistResponse{}, nil
	}

	mode, modeErr := c.AuthProvider.ResolveAuthMode(ctx)
	isPayGo := modeErr == nil && mode == AuthModeBusinessAgentPlatformPayGo
	isEnterprise := modeErr == nil && mode == AuthModeBusinessLicensedEnterprise
	if !isPayGo && !isEnterprise {
		if payGo, err := c.AuthProvider.IsBusinessPayGo(ctx); err == nil && payGo {
			isPayGo = true
		}
		if c.AuthProvider.IsBusinessEnterprise(ctx) {
			isEnterprise = true
		}
	}

	if isPayGo || isEnterprise {
		var tierID, displayName string
		if isEnterprise {
			tierID, displayName = c.AuthProvider.GetUserTier()
			if displayName == "" {
				displayName = "Gemini Enterprise"
			}
		} else {
			tierID = "agy-business-paygo-tier"
			displayName = "Agent Platform"
		}
		metadata_provider.SetUserTierID(tierID)
		desc := "Managed by your organization."
		tier := &v1internalpb.UserTier{
			Id:          tierID,
			Name:        displayName,
			Description: desc,
			IsDefault:   true,
			UsesGcpTos:  true,
		}
		resp := &v1internalpb.LoadCodeAssistResponse{
			CurrentTier: tier,
			PaidTier:    tier,
		}
		if proj, err := c.AuthProvider.GetCAICProject(ctx); err == nil && proj != "" {
			resp.CloudaicompanionProject = &proj
		}
		return resp, nil
	}

	// Pure AICode FetchLicenses path when prediction flow and consumer mode are active.
	isConsumer := modeErr == nil && mode == AuthModePersonalConsumer
	if isConsumer && c.useAICodePredictionFlow() && c.useAICodeFetchLicenses.Load() {
		licResp, err := c.FetchLicensesFromAICode(ctx)
		if err == nil {
			tier := userTierFromLicenses(licResp)
			resp := &v1internalpb.LoadCodeAssistResponse{
				PaidTier: tier,
			}
			metadata_provider.SetUserTierID(tier.GetId())
			return resp, nil
		}
		if isAICodeInsufficientScopeError(err) {
			log.Warningf("AICode FetchLicenses rejected the token for missing scope; falling back to CCPA LoadCodeAssist: %v", err)
		} else {
			log.Warningf("Failed to fetch licenses from AICode: %v", err)
		}
	}

	// Standard CCPA POST /v1internal:loadCodeAssist path.
	meta := &v1internalpb.ClientMetadata{
		IdeType: v1internalpb.ClientMetadata_ANTIGRAVITY,
	}
	req := &v1internalpb.LoadCodeAssistRequest{
		Metadata: meta,
	}
	if proj, err := c.AuthProvider.GetCAICProject(ctx); err != nil {
		log.Warningf("Failed to get CAIC project: %v", err)
	} else if proj != "" {
		req.CloudaicompanionProject = &proj
	}

	var epoch uint64
	epochCtx := context.WithValue(ctx, requestAuthEpochKey{}, &epoch)
	epoch = c.authEpoch.Load()

	start := time.Now()
	resp := &v1internalpb.LoadCodeAssistResponse{}
	if err := doRequestAndUnmarshal(epochCtx, c, "loadCodeAssist", req, resp); err != nil {
		return nil, err
	}
	// Official language-server.exe (@0x142da77a0): if the initial loadCodeAssist response
	// has no PaidTier but returned a CloudaicompanionProject, send a follow-up project-scoped
	// loadCodeAssist request with the same ANTIGRAVITY metadata to resolve project tiering.
	if resp.GetPaidTier() == nil && resp.GetCloudaicompanionProject() != "" {
		proj := resp.GetCloudaicompanionProject()
		followReq := &v1internalpb.LoadCodeAssistRequest{
			Metadata:                meta,
			CloudaicompanionProject: &proj,
		}
		followResp := &v1internalpb.LoadCodeAssistResponse{}
		if err := doRequestAndUnmarshal(epochCtx, c, "loadCodeAssist", followReq, followResp); err != nil {
			return nil, err
		}
		if followResp.GetCloudaicompanionProject() == "" {
			followResp.CloudaicompanionProject = &proj
		}
		resp = followResp
	}
	latency := time.Since(start)

	// If GCP TOS session uses AICode FetchLicenses overlay (non-prediction handoff), merge tier info.
	if isConsumer && !c.isInAICodeScopeCooldown() && c.useAICodeFetchLicenses.Load() &&
		!c.signedOut.Load() && c.authEpoch.Load() == epoch {
		licCtx, cancel := context.WithTimeout(context.WithValue(ctx, suppressHTTPErrorReportKey{}, true), aicodeFetchLicTimeout)
		licResp, licErr := c.FetchLicensesFromAICode(licCtx)
		cancel()
		if licErr == nil {
			applyLicensesToLoadCodeAssistResponse(resp, licResp)
		} else {
			log.Warningf("AICode FetchLicenses failed, falling back to CCPA LoadCodeAssist: %v", licErr)
		}
	} else if isConsumer && !c.signedOut.Load() && c.authEpoch.Load() == epoch {
		snap := &ccpaLoadSnapshot{
			resp:      proto.Clone(resp).(*v1internalpb.LoadCodeAssistResponse),
			latency:   latency,
			fetchedAt: time.Now(),
			epoch:     epoch,
		}
		c.lastPureCCPALoad.Store(snap)
		if c.shadowCallAICodeFetchLicenses.Load() {
			c.startFetchLicensesShadowEval(ctx, snap)
		}
	}

	if paid := resp.GetPaidTier(); paid != nil && paid.GetId() != "" {
		metadata_provider.SetUserTierID(paid.GetId())
	} else if cur := resp.GetCurrentTier(); cur != nil && cur.GetId() != "" {
		metadata_provider.SetUserTierID(cur.GetId())
	}

	return resp, nil
}

// getCAICProject returns the active Cloud AI Companion project from AuthProvider (when overriding)
// or from the cached LoadCodeAssistResponse.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).getCAICProject @0x142da8a20 pclntab_size=320 conf=high
func (c *CodeAssistClient) getCAICProject(ctx context.Context) (string, error) {
	if c.AuthProvider.ShouldUseCAICProjectAsOverride() {
		return c.AuthProvider.GetCAICProject(ctx)
	}
	resp, err := c.loadCodeAssistResponseCache.Get(ctx)
	if err != nil {
		return "", fmt.Errorf("failed to get load code assist response: %w", err)
	}
	return resp.GetCloudaicompanionProject(), nil
}

// aicodeEntitlement returns an Entitlement populated from LoadCodeAssistResponse.PaidTier.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).aicodeEntitlement @0x142d3bee0 pclntab_size=448 conf=high
func (c *CodeAssistClient) aicodeEntitlement(ctx context.Context) (*Entitlement, error) {
	resp, err := c.loadCodeAssistResponseCache.Get(ctx)
	if err != nil {
		return nil, fmt.Errorf("failed to get the user tier: %w", err)
	}
	tierID := resp.GetPaidTier().GetId()
	if tierID == "" {
		return nil, fmt.Errorf("LoadCodeAssist response has no paid tier")
	}
	return &Entitlement{UserTier: tierID}, nil
}

// OnboardUser calls POST <CCPA>/v1internal:onboardUser and polls the returned long-running
// Operation until done (up to 60s).
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).OnboardUser @0x142da8be0 pclntab_size=2144 conf=high
func (c *CodeAssistClient) OnboardUser(ctx context.Context, tierID, projectID string) (*v1internalpb.OnboardUserResponse, error) {
	req := &v1internalpb.OnboardUserRequest{
		TierId: tierID,
		Metadata: &v1internalpb.ClientMetadata{
			IdeType: v1internalpb.ClientMetadata_ANTIGRAVITY,
		},
	}
	if projectID != "" {
		req.CloudaicompanionProject = &projectID
	}

	pollCtx, cancel := context.WithTimeout(ctx, onboardUserTimeout)
	defer cancel()

	op := &longrunningpb.Operation{}
	if err := doRequestAndUnmarshal(pollCtx, c, "onboardUser", req, op); err != nil {
		return nil, err
	}

	for !op.GetDone() {
		timer := time.NewTimer(onboardPollInterval)
		select {
		case <-pollCtx.Done():
			timer.Stop()
			return nil, pollCtx.Err()
		case <-timer.C:
		}
		opURL := c.constructResourceURL(pollCtx, op.GetName())
		nextOp := &longrunningpb.Operation{}
		if err := doGetAndUnmarshal(pollCtx, c, opURL, nextOp); err != nil {
			return nil, fmt.Errorf("failed to get operation status: %w", err)
		}
		op = nextOp
		if !op.GetDone() {
			log.V(2).Infof("OnboardUser operation not yet done, opName=%s", op.GetName())
		}
	}

	if opErr := op.GetError(); opErr != nil {
		log.Errorf("OnboardUser operation failed: %v", opErr)
		return nil, onboardOperationError(opErr)
	}

	out := &v1internalpb.OnboardUserResponse{}
	if anyResp := op.GetResponse(); anyResp != nil {
		if err := anyResp.UnmarshalTo(out); err != nil {
			return nil, fmt.Errorf("failed to unmarshal OnboardUserResponse: %w", err)
		}
	}
	return out, nil
}

// onboardOperationError maps a failed LRO rpc.Status into an *utils.HTTPError wrapped as
// `{"error": <protojson>}`.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.onboardOperationError @0x142da9440 pclntab_size=448 conf=high
func onboardOperationError(st proto.Message) error {
	raw, err := protojson.Marshal(st)
	if err != nil {
		return fmt.Errorf("OnboardUser operation failed: %v", st)
	}
	httpStatus := http.StatusInternalServerError
	if codeGetter, ok := st.(interface{ GetCode() int32 }); ok {
		switch codeGetter.GetCode() {
		case 3: // INVALID_ARGUMENT
			httpStatus = http.StatusBadRequest
		case 4: // DEADLINE_EXCEEDED
			httpStatus = http.StatusGatewayTimeout
		case 5: // NOT_FOUND
			httpStatus = http.StatusNotFound
		case 6, 10: // ALREADY_EXISTS, ABORTED
			httpStatus = http.StatusConflict
		case 7: // PERMISSION_DENIED
			httpStatus = http.StatusForbidden
		case 8: // RESOURCE_EXHAUSTED
			httpStatus = http.StatusTooManyRequests
		case 9: // FAILED_PRECONDITION
			httpStatus = http.StatusBadRequest
		case 12: // UNIMPLEMENTED
			httpStatus = http.StatusNotImplemented
		case 14: // UNAVAILABLE
			httpStatus = http.StatusServiceUnavailable
		case 16: // UNAUTHENTICATED
			httpStatus = http.StatusUnauthorized
		}
	}
	return &utils.HTTPError{
		StatusCode: httpStatus,
		Body:       fmt.Sprintf(`{"error": %s}`, string(raw)),
	}
}

// =============================================================================
// Cloud Resource Manager GCP Project Discovery
// =============================================================================

// NormalizeGCPProjectPrefix trims whitespace and lowercases a GCP project prefix.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.NormalizeGCPProjectPrefix @0x142d6f280 pclntab_size=160 conf=high
func NormalizeGCPProjectPrefix(prefix string) string {
	return strings.ToLower(strings.TrimSpace(prefix))
}

// crmSearchProjectsURL builds the Cloud Resource Manager v3 projects:search URL.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.crmSearchProjectsURL @0x142d6f320 pclntab_size=384 conf=high
func crmSearchProjectsURL(query url.Values) (string, error) {
	base := strings.TrimRight(os.Getenv("CRM_ENDPOINT_URL"), "/")
	if base == "" {
		base = "https://" + urlHostForLocation("cloudresourcemanager", "global")
	}
	u, err := url.Parse(base + "/v3/projects:search")
	if err != nil {
		return "", fmt.Errorf("invalid CRM endpoint URL: %w", err)
	}
	u.RawQuery = query.Encode()
	return u.String(), nil
}

// crmCredentialKey derives a SHA-256 hex cache key from an OAuth2 token's refresh token ("rt:")
// or access token ("at:").
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.crmCredentialKey @0x142d6f4a0 pclntab_size=640 conf=high
func crmCredentialKey(tok *oauth2.Token) string {
	h := sha256.New()
	if tok.RefreshToken != "" {
		_, _ = io.WriteString(h, "rt:")
		_, _ = io.WriteString(h, tok.RefreshToken)
	} else {
		_, _ = io.WriteString(h, "at:")
		_, _ = io.WriteString(h, tok.AccessToken)
	}
	return hex.EncodeToString(h.Sum(nil))
}

// crmClientAndKey builds an OAuth2-authenticated HTTP client and credential cache key for CRM calls.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).crmClientAndKey @0x142d6f720 pclntab_size=1472 conf=high
func (c *CodeAssistClient) crmClientAndKey(ctx context.Context) (*http.Client, string, error) {
	if c.AuthProvider == nil {
		return nil, "", fmt.Errorf("auth provider is nil")
	}
	switch c.AuthProvider.(type) {
	case *AntigravityHubAuthProvider, *CLIAuthProvider:
	default:
		return nil, "", errCRMProjectDiscoveryUnsupported
	}
	tokenCtx, cancel := context.WithTimeout(ctx, crmRequestTimeout)
	defer cancel()

	ts, changed, err := c.AuthProvider.GetTokenSource(tokenCtx)
	if err != nil {
		return nil, "", err
	}
	if changed {
		c.onTokenChangedAtEpoch()
	}
	if ts == nil {
		return nil, "", constants.ErrNotLoggedIn
	}
	tok, err := ts.Token()
	if err != nil {
		return nil, "", fmt.Errorf("failed to resolve OAuth token: %w", err)
	}
	if tok == nil || tok.AccessToken == "" {
		return nil, "", constants.ErrNotLoggedIn
	}
	baseClient := CreateCloudCodeHTTPClient(c.AuthProvider.GetEndpointURL(ctx))
	oauthCtx := context.WithValue(context.Background(), oauth2.HTTPClient, baseClient)
	return oauth2.NewClient(oauthCtx, ts), crmCredentialKey(tok), nil
}

// nowTime returns the cache's configured clock or time.Now().
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*gcpProjectDiscoveryCache).nowTime @0x142d715c0 pclntab_size=64 conf=high
func (c *gcpProjectDiscoveryCache) nowTime() time.Time {
	if c.now != nil {
		return c.now()
	}
	return time.Now()
}

// lookup checks the cached CRM pages for (credKey, prefix, pageSize), resetting on credential
// change or TTL expiry and filtering a complete prefix="" page in memory when available.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*gcpProjectDiscoveryCache).lookup @0x142d718e0 pclntab_size=2240 conf=high
// deferwrap1 @0x142db75a0 folded inline.
func (c *gcpProjectDiscoveryCache) lookup(credKey, prefix string, pageSize int) (*lspb.SearchGcpProjectsResponse, uint64, bool) {
	c.mu.Lock()
	defer c.mu.Unlock()

	now := c.nowTime()
	if c.credKey != credKey || (!c.expiresAt.IsZero() && !now.Before(c.expiresAt)) {
		c.gen++
		c.credKey = credKey
		clear(c.pages)
		c.expiresAt = time.Time{}
		return nil, c.gen, false
	}

	if page, ok := c.pages[prefix]; ok && (page.nextPageToken == "" || page.pageSize >= pageSize) {
		projects := page.projects
		nextTok := page.nextPageToken
		if pageSize > 0 && len(projects) > pageSize {
			projects = projects[:pageSize]
		}
		return cloneSearchResponse(&lspb.SearchGcpProjectsResponse{
			Projects:      projects,
			NextPageToken: nextTok,
		}), c.gen, true
	}

	if prefix != "" {
		if allPage, ok := c.pages[""]; ok && allPage.nextPageToken == "" {
			filtered := FilterSortedGCPProjectsByPrefix(allPage.projects, prefix)
			if pageSize > 0 && len(filtered) > pageSize {
				filtered = filtered[:pageSize]
			}
			return cloneSearchResponse(&lspb.SearchGcpProjectsResponse{
				Projects: filtered,
			}), c.gen, true
		}
	}

	return nil, c.gen, false
}

// store saves a fetched CRM page under credKey/prefix when gen still matches.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*gcpProjectDiscoveryCache).store @0x142d721a0 pclntab_size=2112 conf=high
func (c *gcpProjectDiscoveryCache) store(gen uint64, credKey, prefix string, pageSize int, resp *lspb.SearchGcpProjectsResponse) {
	if resp == nil {
		return
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.gen != gen {
		return
	}
	now := c.nowTime()
	if c.credKey != credKey || !c.expiresAt.IsZero() && !now.Before(c.expiresAt) {
		c.credKey = credKey
		c.pages = make(map[string]cachedCRMPage)
		c.expiresAt = now.Add(crmCacheTTL)
	}
	if c.pages == nil {
		c.pages = make(map[string]cachedCRMPage)
	}
	projects := resp.Projects
	if prefix != "" {
		projects = FilterSortedGCPProjectsByPrefix(projects, prefix)
	}
	c.pages[prefix] = cachedCRMPage{
		projects:      projects,
		nextPageToken: resp.NextPageToken,
		pageSize:      pageSize,
	}
	if c.expiresAt.IsZero() {
		c.expiresAt = now.Add(crmCacheTTL)
	}
}

// SearchGCPProjects searches active GCP projects via CRM v3 with per-credential caching and
// singleflight deduplication.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).SearchGCPProjects @0x142d6fce0 pclntab_size=1664 conf=high
// Closure func1 @0x142db73a0 folded inline.
func (c *CodeAssistClient) SearchGCPProjects(
	ctx context.Context,
	prefix string,
	pageSize int,
	pageToken string,
	forceRefresh bool,
) (*lspb.SearchGcpProjectsResponse, error) {
	if c.AuthProvider == nil {
		return nil, fmt.Errorf("auth provider is nil")
	}
	if forceRefresh {
		c.gcpProjectCache.Clear()
	}
	normPrefix := NormalizeGCPProjectPrefix(prefix)
	if pageSize <= 0 {
		pageSize = 100
	}

	httpClient, credKey, err := c.crmClientAndKey(ctx)
	if err != nil {
		return nil, err
	}

	if pageToken != "" {
		resp, err := c.fetchCRMProjectsPage(ctx, httpClient, normPrefix, pageSize, pageToken)
		if err != nil {
			return nil, err
		}
		if normPrefix != "" {
			resp.Projects = FilterSortedGCPProjectsByPrefix(resp.Projects, normPrefix)
		}
		return resp, nil
	}

	if cached, gen, ok := c.gcpProjectCache.lookup(credKey, normPrefix, pageSize); ok {
		return cached, nil
	} else {
		sfKey := strconv.FormatUint(gen, 10) + "\x00" + credKey + "\x00" + normPrefix + "\x00" + strconv.Itoa(pageSize)
		ch := c.gcpProjectCache.sf.DoChan(sfKey, func() (any, error) {
			resp, fetchErr := c.fetchCRMProjectsPage(context.WithoutCancel(ctx), httpClient, normPrefix, pageSize, "")
			if fetchErr != nil {
				return nil, fetchErr
			}
			if normPrefix != "" {
				resp.Projects = FilterSortedGCPProjectsByPrefix(resp.Projects, normPrefix)
			}
			c.gcpProjectCache.store(gen, credKey, normPrefix, pageSize, resp)
			return resp, nil
		})

		select {
		case <-ctx.Done():
			return nil, ctx.Err()
		case res := <-ch:
			if res.Err != nil {
				return nil, res.Err
			}
			return cloneSearchResponse(res.Val.(*lspb.SearchGcpProjectsResponse)), nil
		}
	}
}

type crmSearchProjectsJSON struct {
	Projects []struct {
		ProjectID   string `json:"projectId"`
		DisplayName string `json:"displayName"`
	} `json:"projects"`
	NextPageToken string `json:"nextPageToken"`
}

// fetchCRMProjectsPage calls GET https://cloudresourcemanager.googleapis.com/v3/projects:search
// (stripping X-Goog-User-Project) and normalizes/sorts the resulting projects.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).fetchCRMProjectsPage @0x142d70360 pclntab_size=4704 conf=high
// deferwrap1 @0x142db7520 folded inline.
func (c *CodeAssistClient) fetchCRMProjectsPage(
	ctx context.Context,
	httpClient *http.Client,
	prefix string,
	pageSize int,
	pageToken string,
) (*lspb.SearchGcpProjectsResponse, error) {
	queryStr := "state:ACTIVE"
	if prefix != "" {
		queryStr = fmt.Sprintf("state:ACTIVE (id=%q)", prefix+"*")
	}
	q := url.Values{}
	q.Set("query", queryStr)
	q.Set("pageSize", strconv.Itoa(pageSize))
	if pageToken != "" {
		q.Set("pageToken", pageToken)
	}
	targetURL, err := crmSearchProjectsURL(q)
	if err != nil {
		return nil, err
	}

	reqCtx, cancel := context.WithTimeout(ctx, crmRequestTimeout)
	defer cancel()

	req, err := http.NewRequestWithContext(reqCtx, http.MethodGet, targetURL, nil)
	if err != nil {
		return nil, fmt.Errorf("failed to create SearchGCPProjects HTTP request: %w", err)
	}
	c.setHeaders(req)
	req.Header.Del("X-Goog-User-Project")

	resp, err := httpClient.Do(req)
	if err != nil {
		return nil, fmt.Errorf("SearchGCPProjects HTTP request failed: %w", err)
	}
	defer resp.Body.Close()
	printDebugInfo(req, resp, c.isGoogleInternal)

	if resp.StatusCode != http.StatusOK {
		errBody, readErr := io.ReadAll(io.LimitReader(resp.Body, crmMaxErrorBodyBytes+1))
		if readErr != nil {
			return nil, fmt.Errorf("SearchGCPProjects failed (HTTP %d) and failed to read error body: %w", resp.StatusCode, readErr)
		}
		bodyStr := string(errBody)
		if len(errBody) > crmMaxErrorBodyBytes {
			bodyStr = string(errBody[:crmMaxErrorBodyBytes]) + "..."
		}
		httpErr := &utils.HTTPError{
			StatusCode:  resp.StatusCode,
			Body:        bodyStr,
			Response:    resp,
			SherlogLink: resp.Header.Get("x-goog-sherlog-Link"),
			TraceID:     resp.Header.Get("x-cloudaicompanion-trace-id"),
		}
		return nil, fmt.Errorf("SearchGCPProjects failed (HTTP %d): %w", resp.StatusCode, httpErr)
	}

	body, err := io.ReadAll(io.LimitReader(resp.Body, crmMaxResponseBytes+1))
	if err != nil {
		return nil, fmt.Errorf("failed to read SearchGCPProjects response body: %w", err)
	}
	if len(body) > crmMaxResponseBytes {
		return nil, fmt.Errorf("SearchGCPProjects response exceeded %d bytes", crmMaxResponseBytes)
	}

	var parsed crmSearchProjectsJSON
	if err := json.Unmarshal(body, &parsed); err != nil {
		return nil, fmt.Errorf("failed to unmarshal SearchGCPProjects response: %w", err)
	}

	projects := make([]*lspb.GcpProject, 0, len(parsed.Projects))
	for _, p := range parsed.Projects {
		projects = append(projects, &lspb.GcpProject{
			ProjectId:   p.ProjectID,
			DisplayName: p.DisplayName,
		})
	}
	return &lspb.SearchGcpProjectsResponse{
		Projects:      NormalizeAndSortGCPProjects(projects),
		NextPageToken: parsed.NextPageToken,
	}, nil
}

// FilterSortedGCPProjectsByPrefix binary-searches sorted projects for entries whose ProjectId
// starts with prefix.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.FilterSortedGCPProjectsByPrefix @0x142d71700 pclntab_size=480 conf=high
func FilterSortedGCPProjectsByPrefix(projects []*lspb.GcpProject, prefix string) []*lspb.GcpProject {
	if prefix == "" {
		return projects
	}
	lo, hi := 0, len(projects)
	for lo < hi {
		mid := int(uint(lo+hi) >> 1)
		if projects[mid].GetProjectId() < prefix {
			lo = mid + 1
		} else {
			hi = mid
		}
	}
	end := lo
	for end < len(projects) && strings.HasPrefix(projects[end].GetProjectId(), prefix) {
		end++
	}
	if lo == end {
		return nil
	}
	return projects[lo:end]
}

// NormalizeAndSortGCPProjects normalizes project IDs, trims display names, sorts stably by
// ProjectId, and deduplicates consecutive identical IDs.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.NormalizeAndSortGCPProjects @0x142d72c00 pclntab_size=1024 conf=high
func NormalizeAndSortGCPProjects(projects []*lspb.GcpProject) []*lspb.GcpProject {
	out := make([]*lspb.GcpProject, 0, len(projects))
	for _, p := range projects {
		if p == nil {
			continue
		}
		id := NormalizeGCPProjectPrefix(p.GetProjectId())
		if id == "" {
			continue
		}
		out = append(out, &lspb.GcpProject{
			ProjectId:   id,
			DisplayName: strings.TrimSpace(p.GetDisplayName()),
		})
	}
	slices.SortStableFunc(out, func(a, b *lspb.GcpProject) int {
		return strings.Compare(a.GetProjectId(), b.GetProjectId())
	})
	dedup := out[:0]
	for _, p := range out {
		if len(dedup) > 0 && dedup[len(dedup)-1].GetProjectId() == p.GetProjectId() {
			if dedup[len(dedup)-1].DisplayName == "" && p.DisplayName != "" {
				dedup[len(dedup)-1].DisplayName = p.DisplayName
			}
			continue
		}
		dedup = append(dedup, p)
	}
	return dedup
}

// cloneSearchResponse deep-copies a SearchGcpProjectsResponse.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.cloneSearchResponse @0x142d729e0 pclntab_size=544 conf=high
func cloneSearchResponse(resp *lspb.SearchGcpProjectsResponse) *lspb.SearchGcpProjectsResponse {
	if resp == nil {
		return &lspb.SearchGcpProjectsResponse{}
	}
	var projects []*lspb.GcpProject
	if len(resp.Projects) > 0 {
		projects = make([]*lspb.GcpProject, len(resp.Projects))
		for i, p := range resp.Projects {
			if p == nil {
				continue
			}
			projects[i] = &lspb.GcpProject{
				ProjectId:   p.ProjectId,
				DisplayName: p.DisplayName,
			}
		}
	}
	return &lspb.SearchGcpProjectsResponse{
		Projects:      projects,
		NextPageToken: resp.NextPageToken,
	}
}

// =============================================================================
// People Info, User Info, User Settings & User Status
// =============================================================================

// fetchPeopleInfoAndRecordAccount fetches peopleInfo and updates the global signed-in email hook.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).fetchPeopleInfoAndRecordAccount @0x142da68c0 pclntab_size=192 conf=high
func (c *CodeAssistClient) fetchPeopleInfoAndRecordAccount(ctx context.Context) (*peopleAPIUserInfo, error) {
	info, err := c.fetchPeopleInfo(ctx)
	if err != nil {
		return nil, err
	}
	if info != nil && info.Email != "" && OnSignedInAccountEmail != nil {
		OnSignedInAccountEmail(info.Email)
	}
	return info, nil
}

type peopleAPIRawResponse struct {
	ID      string `json:"id"`
	Email   string `json:"email"`
	Name    string `json:"name"`
	Picture string `json:"picture"`
}

// fetchPeopleInfo fetches Google userinfo (or extracts OIDC claims when WIF is active), along
// with optional profile picture bytes.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).fetchPeopleInfo @0x142da6980 pclntab_size=3360 conf=high
// deferwrap1 @0x142dba200, deferwrap2 @0x142dba1c0 folded inline.
func (c *CodeAssistClient) fetchPeopleInfo(ctx context.Context) (*peopleAPIUserInfo, error) {
	if c.AuthProvider.GetWIFProvider() != "" {
		if tok, err := c.GetOAuthToken(ctx); err == nil && tok != nil {
			if claims, err := ExtractOIDCClaims(tok); err == nil && claims != nil {
				return &peopleAPIUserInfo{
					ID:    claims.Subject,
					Email: claims.Email,
					Name:  claims.Name,
				}, nil
			}
		}
		return &peopleAPIUserInfo{}, nil
	}

	httpClient, err := c.AuthProvider.GetHTTPClient(ctx, func() {
		c.onTokenChangedAtEpoch()
	})
	if err != nil {
		return nil, err
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, userInfoEndpointURL, nil)
	if err != nil {
		return nil, err
	}
	resp, err := httpClient.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("failed to fetch user info: %s", resp.Status)
	}
	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, err
	}
	var raw peopleAPIRawResponse
	if err := json.Unmarshal(body, &raw); err != nil {
		return nil, err
	}
	info := &peopleAPIUserInfo{
		ID:    raw.ID,
		Email: raw.Email,
		Name:  raw.Name,
	}
	if raw.Picture != "" {
		picReq, err := http.NewRequestWithContext(ctx, http.MethodGet, raw.Picture, nil)
		if err != nil {
			log.Warningf("Failed to create profile picture request: %v", err)
			return info, nil
		}
		picClient := CreateCloudCodeHTTPClient(raw.Picture)
		picResp, err := picClient.Do(picReq)
		if err != nil {
			log.Warningf("Failed to get profile picture: %v", err)
			return info, nil
		}
		defer picResp.Body.Close()
		if picResp.StatusCode != http.StatusOK {
			log.Warningf("Failed to get profile picture: %s", picResp.Status)
			return info, nil
		}
		if picBytes, err := io.ReadAll(picResp.Body); err == nil {
			info.Picture = picBytes
		}
	}
	return info, nil
}

// pictureDataURI encodes raw image bytes as a base64 data URI using http.DetectContentType.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.pictureDataURI @0x142dabc20 pclntab_size=192 conf=high
func pictureDataURI(data []byte) string {
	if len(data) == 0 {
		return ""
	}
	ct := http.DetectContentType(data)
	return "data:" + ct + ";base64," + base64.StdEncoding.EncodeToString(data)
}

// isBusinessPayGoUserSettings reports whether AuthProvider uses Business PayGo user settings
// (false for AntigravityHubAuthProvider).
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).isBusinessPayGoUserSettings @0x142daa660 pclntab_size=128 conf=high
func (c *CodeAssistClient) isBusinessPayGoUserSettings(ctx context.Context) (bool, error) {
	if _, ok := c.AuthProvider.(*AntigravityHubAuthProvider); ok {
		return false, nil
	}
	return c.AuthProvider.IsBusinessPayGo(ctx)
}

// FetchUserInfo returns cached FetchUserInfoResponse (with telemetry lock masking applied).
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).FetchUserInfo @0x142da9a80 pclntab_size=96 conf=high
func (c *CodeAssistClient) FetchUserInfo(ctx context.Context, forceFresh bool) (*jetskipb.FetchUserInfoResponse, error) {
	return c.fetchUserSettings(ctx, forceFresh)
}

// fetchUserSettings reads userInfoCache (GetFresh or Get) and enforces telemetryLocked overlay.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).fetchUserSettings @0x142da9ae0 pclntab_size=384 conf=high
func (c *CodeAssistClient) fetchUserSettings(ctx context.Context, forceFresh bool) (*jetskipb.FetchUserInfoResponse, error) {
	var (
		resp *jetskipb.FetchUserInfoResponse
		err  error
	)
	if forceFresh {
		resp, err = c.userInfoCache.GetFresh(ctx)
	} else {
		resp, err = c.userInfoCache.Get(ctx)
	}
	if err != nil || resp == nil {
		return resp, err
	}
	locked := c.telemetryLocked.Load()
	if !locked && !c.isTelemetryDisabledPersisted() {
		return resp, nil
	}
	us := resp.GetUserSettings()
	if us == nil || (!us.GetTelemetryEnabled() && (!locked || us.GetUserDataCollectionForceDisabled())) {
		return resp, nil
	}
	cloned := proto.Clone(resp).(*jetskipb.FetchUserInfoResponse)
	if cloned.UserSettings == nil {
		cloned.UserSettings = &jetskipb.UserSettings{}
	}
	cloned.UserSettings.TelemetryEnabled = false
	if locked {
		cloned.UserSettings.UserDataCollectionForceDisabled = true
	}
	return cloned, nil
}

// fetchUserInfo calls Jetski POST /v1internal:fetchUserInfo and updates metadata_provider tags/region.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).fetchUserInfo @0x142daa6e0 pclntab_size=1440 conf=high
func (c *CodeAssistClient) fetchUserInfo(ctx context.Context) (*jetskipb.FetchUserInfoResponse, error) {
	callCtx, cancel := context.WithTimeout(ctx, fetchUserInfoTimeout)
	defer cancel()

	if c.HasNoCCPAAccess() {
		return &jetskipb.FetchUserInfoResponse{
			UserSettings: &jetskipb.UserSettings{},
		}, nil
	}
	if payGo, err := c.isBusinessPayGoUserSettings(callCtx); err != nil {
		return nil, err
	} else if payGo {
		return &jetskipb.FetchUserInfoResponse{
			UserSettings: &jetskipb.UserSettings{},
		}, nil
	}

	project, err := c.getCAICProject(callCtx)
	if err != nil {
		return nil, err
	}
	if _, err := c.AuthProvider.GetHTTPClient(callCtx, func() {
		c.onTokenChangedAtEpoch()
	}); err != nil {
		return nil, err
	}

	authGen := c.currentAuthGen()
	req := &jetskipb.FetchUserInfoRequest{Project: project}
	resp := &jetskipb.FetchUserInfoResponse{}
	if err := doJetskiRequestAndUnmarshal(callCtx, c, "fetchUserInfo", req, resp); err != nil {
		return nil, err
	}
	if resp.GetUserSettings() != nil {
		if c.recordBackendUserSettings(authGen, resp.GetUserSettings()) {
			c.startPersistTelemetryDisabled(authGen)
		}
	}
	if tags := resp.GetUserTags(); len(tags) > 0 {
		metadata_provider.SetUserTags(tags)
	}
	if region := resp.GetRegionCode(); region != "" {
		metadata_provider.SetRegionCode(region)
	}
	return resp, nil
}

// SetUserSettings sends Jetski POST /v1internal:setUserSettings and refreshes userInfoCache.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).SetUserSettings @0x142da98c0 pclntab_size=448 conf=high
func (c *CodeAssistClient) SetUserSettings(ctx context.Context, settings *jetskipb.UserSettings) (*jetskipb.SetUserSettingsResponse, error) {
	if c.telemetryLocked.Load() && settings != nil && settings.GetTelemetryEnabled() {
		return nil, errTelemetryLocked
	}
	authGen := c.currentAuthGen()
	req := &jetskipb.SetUserSettingsRequest{UserSettings: settings}
	resp := &jetskipb.SetUserSettingsResponse{}
	if err := doJetskiRequestAndUnmarshal(ctx, c, "setUserSettings", req, resp); err != nil {
		return nil, err
	}
	if resp.GetUserSettings() != nil {
		if c.recordBackendUserSettings(authGen, resp.GetUserSettings()) {
			c.startPersistTelemetryDisabled(authGen)
		}
	}
	c.userInfoCache.ClearAndRefresh()
	return resp, nil
}

// SetUserInfo updates user settings via Jetski POST /v1internal:setUserSettings, preserving
// telemetry locking rules.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).SetUserInfo @0x142da9c60 pclntab_size=704 conf=high
func (c *CodeAssistClient) SetUserInfo(ctx context.Context, settings *jetskipb.UserSettings) (*jetskipb.FetchUserInfoResponse, error) {
	if c.telemetryLocked.Load() && settings != nil && settings.GetTelemetryEnabled() {
		return nil, errTelemetryLocked
	}
	if c.HasNoCCPAAccess() {
		return c.fetchUserSettings(ctx, false)
	}
	if payGo, err := c.isBusinessPayGoUserSettings(ctx); err != nil {
		return nil, err
	} else if payGo {
		return c.fetchUserSettings(ctx, false)
	}
	authGen := c.currentAuthGen()
	req := &jetskipb.SetUserSettingsRequest{UserSettings: settings}
	resp := &jetskipb.SetUserSettingsResponse{}
	if err := doJetskiRequestAndUnmarshal(ctx, c, "setUserSettings", req, resp); err != nil {
		return nil, err
	}
	if resp.GetUserSettings() != nil {
		if c.recordBackendUserSettings(authGen, resp.GetUserSettings()) {
			c.startPersistTelemetryDisabled(authGen)
		}
	}
	c.userInfoCache.ClearAndRefresh()
	out := &jetskipb.FetchUserInfoResponse{
		UserSettings: resp.GetUserSettings(),
	}
	if c.telemetryLocked.Load() && out.UserSettings != nil {
		cloned := proto.Clone(out).(*jetskipb.FetchUserInfoResponse)
		cloned.UserSettings.TelemetryEnabled = false
		cloned.UserSettings.UserDataCollectionForceDisabled = true
		return cloned, nil
	}
	return out, nil
}

// buildUserStatus assembles the codeium_common_pb.UserStatus response from userInfo, peopleInfo,
// cascade model configs, userTier, and ADC status.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.buildUserStatus @0x142da9f20 pclntab_size=512 conf=high
func buildUserStatus(
	userInfo *jetskipb.FetchUserInfoResponse,
	people *peopleAPIUserInfo,
	modelCfg *commonpb.CascadeModelConfigData,
	tier *v1internalpb.UserTier,
	isADC bool,
) *commonpb.UserStatus {
	st := &commonpb.UserStatus{
		CascadeModelConfigData:       modelCfg,
		AcceptedLatestTermsOfService: true,
		UserTier:                     tier,
		IsAdc:                        isADC,
	}
	if people != nil {
		st.Name = people.Name
		st.Email = people.Email
		st.ProfilePictureUrl = pictureDataURI(people.Picture)
	}
	if us := userInfo.GetUserSettings(); us != nil {
		st.DisableTelemetry = !us.GetTelemetryEnabled()
		st.UserDataCollectionForceDisabled = us.GetUserDataCollectionForceDisabled()
	}
	return st
}

// GetUserStatus fetches user settings, people info, model configs, and tier to construct GetUserStatusResponse.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GetUserStatus @0x142daa120 pclntab_size=512 conf=high
func (c *CodeAssistClient) GetUserStatus(ctx context.Context, forceRefresh bool) (*lspb.GetUserStatusResponse, error) {
	if forceRefresh {
		c.userInfoCache.ClearAndRefresh()
		c.peopleInfoCache.ClearAndRefresh()
		c.loadCodeAssistResponseCache.ClearAndRefresh()
	}
	userInfo, err := c.fetchUserSettings(ctx, forceRefresh)
	if err != nil {
		return nil, err
	}
	people, err := c.peopleInfoCache.Get(ctx)
	if err != nil {
		return nil, err
	}
	modelCfg, err := c.GetCascadeModelConfigData(ctx)
	if err != nil {
		return nil, err
	}
	var tier *v1internalpb.UserTier
	if loadResp, err := c.loadCodeAssistResponseCache.Get(ctx); err == nil && loadResp != nil {
		tier = loadResp.GetPaidTier()
		if tier == nil {
			tier = loadResp.GetCurrentTier()
		}
	}
	isADC := c.AuthProvider.GetAuthMethod() == "adc"
	return &lspb.GetUserStatusResponse{
		UserStatus: buildUserStatus(userInfo, people, modelCfg, tier, isADC),
	}, nil
}

// CachedUserID returns the cached Google user ID without blocking, triggering a background fetch if absent.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).CachedUserID @0x142daa320 pclntab_size=128 conf=high
func (c *CodeAssistClient) CachedUserID() string {
	if c.signedOut.Load() {
		return ""
	}
	if info, _, ok := c.peopleInfoCache.Peek(); ok && info != nil && info.ID != "" {
		return info.ID
	}
	c.fetchUserIDInBackground()
	return ""
}

// UserID returns the signed-in Google user ID, fetching peopleInfo if needed.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).UserID @0x142daa3a0 pclntab_size=192 conf=high
func (c *CodeAssistClient) UserID(ctx context.Context) string {
	if c.signedOut.Load() {
		return ""
	}
	info, err := c.peopleInfoCache.Get(ctx)
	if err != nil || c.signedOut.Load() || info == nil {
		return ""
	}
	return info.ID
}

// UserEmail returns the signed-in user's email address, fetching peopleInfo if needed.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).UserEmail @0x142daa460 pclntab_size=192 conf=high
func (c *CodeAssistClient) UserEmail(ctx context.Context) string {
	if c.signedOut.Load() {
		return ""
	}
	info, err := c.peopleInfoCache.Get(ctx)
	if err != nil || c.signedOut.Load() || info == nil {
		return ""
	}
	return info.Email
}

// fetchUserIDInBackground triggers an asynchronous peopleInfo fetch with 1-minute failure backoff.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).fetchUserIDInBackground @0x142daa520 pclntab_size=320 conf=high
// Closure func1 @0x142dba240 folded inline.
func (c *CodeAssistClient) fetchUserIDInBackground() {
	if failedAt := c.userIDFetchFailedAt.Load(); failedAt != 0 && time.Since(time.Unix(0, failedAt)) < userIDFetchFailBackoff {
		return
	}
	if !c.userIDFetching.CompareAndSwap(false, true) {
		return
	}
	go func() {
		defer c.userIDFetching.Store(false)
		ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancel()
		if _, err := c.peopleInfoCache.Get(ctx); err != nil {
			c.userIDFetchFailedAt.Store(time.Now().UnixNano())
		} else {
			c.userIDFetchFailedAt.Store(0)
		}
	}()
}

// getAndValidateProjectAndLocation retrieves project and location from AuthProvider and validates
// both against gcpProjectIDRe and gcpLocationRe.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).getAndValidateProjectAndLocation @0x142dad2c0 pclntab_size=704 conf=high
func (c *CodeAssistClient) getAndValidateProjectAndLocation(ctx context.Context) (string, string, error) {
	project, err := c.AuthProvider.GetCAICProject(ctx)
	if err != nil {
		return "", "", err
	}
	if !gcpProjectIDRe.MatchString(project) {
		return "", "", fmt.Errorf("invalid project ID: %q", project)
	}
	location, err := c.AuthProvider.GetGCPLocation(ctx)
	if err != nil {
		return "", "", err
	}
	if !gcpLocationRe.MatchString(location) {
		return "", "", fmt.Errorf("invalid location: %q", location)
	}
	return project, location, nil
}

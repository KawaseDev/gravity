package codeassistclient

import (
	"context"
	"fmt"
	"net"
	"net/url"
	"os"
	"strconv"
	"strings"
	"sync/atomic"

	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_go_proto"
	"lsrestored/internal/shim/log"
)

const (
	ccpaAPIVersion            = "v1internal"
	baicAPIVersion            = "v1beta"
	defaultAICodeEndpoint     = "https://aicode.googleapis.com"
	preprodAICodeEndpoint     = "https://preprod-aicode.sandbox.googleapis.com"
	autopushAICodeEndpoint    = "https://autopush-aicode.sandbox.googleapis.com"
	preprodDailyCCPAEndpoint  = "https://preprod-daily-cloudcode-pa.sandbox.googleapis.com"
	autopushCCPAEndpoint      = "https://autopush-cloudcode-pa.sandbox.googleapis.com"
	defaultAICodeGRPCEndpoint = "aicode.googleapis.com:443"
)

var (
	// Routing feature flags toggled by Mendel experiment updates.
	// orig .bss globals: 0x14c8d419c, 0x14c8d41a0, 0x14c8d41a4, 0x14c8d41a8.
	useAICodePredictionFlowFlag atomic.Bool
	useAicodeJetskiEndpoint     atomic.Bool
	useAicodePreprodEndpoint    atomic.Bool
	useAICodeMendel             atomic.Bool
)

// SetUseAICodePredictionFlow toggles the AICode prediction flow routing switch.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.SetUseAICodePredictionFlow @0x142d78920 pclntab_size=224 conf=high
func SetUseAICodePredictionFlow(v bool) {
	prev := useAICodePredictionFlowFlag.Swap(v)
	if prev != v {
		log.Infof("Use AICode prediction flow changed: %t -> %t", prev, v)
	}
}

// SetUseAicodeJetskiEndpoint toggles routing Jetski service calls to AICode (with CCPA fallback).
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.SetUseAicodeJetskiEndpoint @0x142d79b00 pclntab_size=224 conf=high
func SetUseAicodeJetskiEndpoint(v bool) {
	prev := useAicodeJetskiEndpoint.Swap(v)
	if prev != v {
		log.Infof("UseAicodeJetskiEndpoint routing switch changed: %t -> %t", prev, v)
	}
}

// SetUseAicodePreprodEndpoint toggles mapping preprod-daily CCPA to preprod-aicode.sandbox.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.SetUseAicodePreprodEndpoint @0x142d79be0 pclntab_size=224 conf=high
func SetUseAicodePreprodEndpoint(v bool) {
	prev := useAicodePreprodEndpoint.Swap(v)
	if prev != v {
		log.Infof("UseAicodePreprodEndpoint routing switch changed: %t -> %t", prev, v)
	}
}

// SetUseAICodeMendel toggles the AICode Mendel routing switch.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.SetUseAICodeMendel @0x142d79cc0 pclntab_size=224 conf=high
func SetUseAICodeMendel(v bool) {
	prev := useAICodeMendel.Swap(v)
	if prev != v {
		log.Infof("UseAICodeMendel routing switch changed: %t -> %t", prev, v)
	}
}

// addParamsToURL parses rawURL and overlays query parameters from params.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.addParamsToURL @0x142d7c000 pclntab_size=480 conf=high
func addParamsToURL(rawURL string, params map[string]string) (string, error) {
	u, err := url.Parse(rawURL)
	if err != nil {
		return "", err
	}
	q := u.Query()
	for k, v := range params {
		q.Set(k, v)
	}
	u.RawQuery = q.Encode()
	return u.String(), nil
}

// constructCodeAssistEndpoint builds "<endpoint>/v1internal:<rpcMethod>".
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).constructCodeAssistEndpoint @0x142d7bee0 pclntab_size=288 conf=high
func (c *CodeAssistClient) constructCodeAssistEndpoint(ctx context.Context, endpoint string) string {
	base := strings.TrimRight(c.AuthProvider.GetEndpointURL(ctx), "/")
	return fmt.Sprintf("%s/%s:%s", base, ccpaAPIVersion, endpoint)
}

// constructResourceURL builds "<endpoint>/v1internal/<resourcePath>".
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).constructResourceURL @0x142d7c1e0 pclntab_size=288 conf=high
func (c *CodeAssistClient) constructResourceURL(ctx context.Context, resourcePath string) string {
	base := strings.TrimRight(c.AuthProvider.GetEndpointURL(ctx), "/")
	return fmt.Sprintf("%s/%s/%s", base, ccpaAPIVersion, resourcePath)
}

// formatListEndpointURL builds "<base>/v1internal/<path>?page_size=1000&..." with overlaid params.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.formatListEndpointURL @0x142d7fc00 pclntab_size=832 conf=high
func formatListEndpointURL(baseURL, path string, params map[string]string) (string, error) {
	base := strings.TrimRight(baseURL, "/")
	u, err := url.Parse(fmt.Sprintf("%s/%s/%s", base, ccpaAPIVersion, path))
	if err != nil {
		return "", err
	}
	q := u.Query()
	q.Set("page_size", "1000")
	for k, v := range params {
		q.Set(k, v)
	}
	u.RawQuery = q.Encode()
	return u.String(), nil
}

// constructListEndpointURL formats a CCPA list endpoint URL against the active AuthProvider endpoint.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).constructListEndpointURL @0x142d7ff40 pclntab_size=160 conf=high
func (c *CodeAssistClient) constructListEndpointURL(ctx context.Context, path string, params map[string]string) (string, error) {
	return formatListEndpointURL(c.AuthProvider.GetEndpointURL(ctx), path, params)
}

// aicodeBaseURL returns the AICode base URL corresponding to a CCPA base URL.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.aicodeBaseURL @0x142d7c440 pclntab_size=160 conf=high
func aicodeBaseURL(ccpaURL string) string {
	trimmed := strings.TrimRight(ccpaURL, "/")
	if trimmed == preprodDailyCCPAEndpoint && useAicodePreprodEndpoint.Load() {
		return preprodAICodeEndpoint
	}
	return defaultAICodeEndpoint
}

// mapCCPAEndpointToAICode maps known Cloud Code PA endpoints to their AICode counterparts,
// leaving unrecognized custom endpoints unchanged.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.mapCCPAEndpointToAICode @0x142d7c300 pclntab_size=320 conf=high
func mapCCPAEndpointToAICode(rawURL string) string {
	trimmed := strings.TrimRight(rawURL, "/")
	switch trimmed {
	case defaultProdCloudCodeURL, defaultDailyCloudCodeURL, preprodDailyCCPAEndpoint:
		return aicodeBaseURL(trimmed)
	case autopushCCPAEndpoint:
		return autopushAICodeEndpoint
	default:
		return trimmed
	}
}

// resolveAICodeBaseURL resolves the AICode HTTP base URL from AICODE_ENDPOINT_URL or the active CCPA URL.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).resolveAICodeBaseURL @0x142d7c4e0 pclntab_size=192 conf=high
func (c *CodeAssistClient) resolveAICodeBaseURL(ctx context.Context) string {
	if envURL := os.Getenv("AICODE_ENDPOINT_URL"); envURL != "" {
		return strings.TrimRight(envURL, "/")
	}
	if c != nil && c.AuthProvider != nil {
		return aicodeBaseURL(c.AuthProvider.GetEndpointURL(ctx))
	}
	return defaultAICodeEndpoint
}

// jetskiEndpointOverrideURL reads JETSKI_SERVICE_ENDPOINT_URL if configured.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.jetskiEndpointOverrideURL @0x142d7c5a0 pclntab_size=64 conf=high
func jetskiEndpointOverrideURL() (string, bool) {
	v := strings.TrimRight(os.Getenv("JETSKI_SERVICE_ENDPOINT_URL"), "/")
	return v, v != ""
}

// jetskiAICodeBaseURL returns the mapped AICode base URL for Jetski RPCs when enabled and mapped.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).jetskiAICodeBaseURL @0x142d7c5e0 pclntab_size=224 conf=high
func (c *CodeAssistClient) jetskiAICodeBaseURL(ctx context.Context) (string, bool) {
	if !useAicodeJetskiEndpoint.Load() {
		return "", false
	}
	trimmed := strings.TrimRight(c.AuthProvider.GetEndpointURL(ctx), "/")
	mapped := mapCCPAEndpointToAICode(trimmed)
	if mapped == trimmed {
		return "", false
	}
	return mapped, true
}

// urlHostForLocation computes the Google API host for a service and global/multi-region/regional location.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.urlHostForLocation @0x142dad580 pclntab_size=448 conf=high
func urlHostForLocation(service, location string) string {
	if location == "global" {
		return fmt.Sprintf("%s.googleapis.com", service)
	}
	if strings.Contains(location, "-") {
		return fmt.Sprintf("%s-%s.googleapis.com", location, service)
	}
	return fmt.Sprintf("%s.%s.rep.googleapis.com", service, location)
}

// getBusinessAICodeURL constructs a Business AI Code URL honoring per-surface and global env overrides.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.getBusinessAICodeURL @0x142d62580 pclntab_size=672 conf=high
func getBusinessAICodeURL(location, path string) string {
	endpoint := path
	if idx := strings.LastIndex(endpoint, "/"); idx != -1 {
		endpoint = endpoint[idx+1:]
	}
	if idx := strings.Index(endpoint, ":"); idx != -1 {
		endpoint = endpoint[idx+1:]
	}

	var override string
	switch {
	case aicodePredictionEndpoints[endpoint]:
		override = os.Getenv("BAICODE_PREDICTION_ENDPOINT_URL")
	case aicodeManagementEndpoints[endpoint]:
		override = os.Getenv("BAICODE_MANAGEMENT_ENDPOINT_URL")
	case aicodeTelemetryEndpoints[endpoint]:
		override = os.Getenv("BAICODE_TELEMETRY_ENDPOINT_URL")
	}
	if override != "" {
		return override + path
	}
	if envURL := os.Getenv("BAICODE_ENDPOINT_URL"); envURL != "" {
		return envURL + path
	}
	if location == "" {
		location = "global"
	}
	return "https://" + urlHostForLocation("businessaicode", location) + path
}

// getBusinessAICodeResourceURL resolves the user's GCP project and location from AuthProvider and
// builds a Business AI Code resource action URL with optional query parameters.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).getBusinessAICodeResourceURL @0x142d62820 pclntab_size=832 conf=high
func (c *CodeAssistClient) getBusinessAICodeResourceURL(ctx context.Context, endpoint string, params map[string]string) (string, error) {
	project, err := c.AuthProvider.GetCAICProject(ctx)
	if err != nil {
		return "", fmt.Errorf("failed to get user's project: %w", err)
	}
	location, err := c.AuthProvider.GetGCPLocation(ctx)
	if err != nil {
		return "", fmt.Errorf("failed to get user's location: %w", err)
	}
	mgmtLocOverride := os.Getenv("BAICODE_MANAGEMENT_RESOURCE_LOCATION")
	if aicodeManagementEndpoints[endpoint] && mgmtLocOverride != "" {
		location = mgmtLocOverride
	}
	path := fmt.Sprintf("/%s/projects/%s/locations/%s:%s", baicAPIVersion, project, location, endpoint)
	rawURL := getBusinessAICodeURL(location, path)
	return addParamsToURL(rawURL, params)
}

// urlContainsEndpoints reports whether rawURL contains any of the specified endpoint substrings.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.urlContainsEndpoints @0x142d7e360 pclntab_size=192 conf=high
func urlContainsEndpoints(rawURL string, endpoints []string) bool {
	for _, ep := range endpoints {
		if strings.Contains(rawURL, ep) {
			return true
		}
	}
	return false
}

// AICodeGRPCEndpoint derives the host:port gRPC target corresponding to resolveAICodeBaseURL.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).AICodeGRPCEndpoint @0x142d3c0a0 pclntab_size=416 conf=high
func (c *CodeAssistClient) AICodeGRPCEndpoint(ctx context.Context) string {
	raw := c.resolveAICodeBaseURL(ctx)
	u, err := url.Parse(raw)
	if err != nil || u.Host == "" {
		return defaultAICodeGRPCEndpoint
	}
	if u.Port() != "" {
		return u.Host
	}
	return net.JoinHostPort(u.Hostname(), "443")
}

// HasNoCCPAAccess reports whether the active auth method cannot call CCPA endpoints directly.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).HasNoCCPAAccess @0x142d683c0 pclntab_size=224 conf=high
func (c *CodeAssistClient) HasNoCCPAAccess() bool {
	m := c.AuthProvider.GetAuthMethod()
	return m == "gemini_api_key" || m == "adc" || m == "gateway"
}

// UsesADC reports whether the active AuthProvider authenticates via Application Default Credentials.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).UsesADC @0x142d684a0 pclntab_size=96 conf=high
func (c *CodeAssistClient) UsesADC() bool {
	return c.AuthProvider.GetAuthMethod() == "adc"
}

// SetEndpointURL updates AuthProvider's endpoint URL, closes any cached voice gRPC connection,
// and resets cached backend responses (bumping authEpoch).
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).SetEndpointURL @0x142d68340 pclntab_size=128 conf=high
func (c *CodeAssistClient) SetEndpointURL(endpointURL string) {
	c.AuthProvider.SetEndpointURL(endpointURL)
	c.closeVoiceConn()
	c.resetCaches(true)
}

// closeVoiceConn closes and clears any cached voice gRPC client connection.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).closeVoiceConn @0x142d67540 pclntab_size=416 conf=high
func (c *CodeAssistClient) closeVoiceConn() {
	c.voiceConnMu.Lock()
	conn := c.voiceConn
	c.voiceConn = nil
	c.voiceConnKey = ""
	c.voiceProbe = nil
	c.voiceConnMu.Unlock()
	if conn != nil {
		if err := conn.Close(); err != nil {
			log.Warningf("closing voice gRPC connection: %v", err)
		}
	}
}

// useAICodePredictionFlow reports whether prediction traffic should use the AICode flow.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).useAICodePredictionFlow @0x142d78a00 pclntab_size=128 conf=high
func (c *CodeAssistClient) useAICodePredictionFlow() bool {
	if env := os.Getenv("USE_AICODE"); env != "" {
		if parsed, err := strconv.ParseBool(env); err == nil {
			return parsed
		}
	}
	return useAICodePredictionFlowFlag.Load() && !c.isInAICodeScopeCooldown()
}

// ccpaRoutesToAICode reports whether an experiment response indicates personal-consumer CCPA
// calls should transition to AICode Mendel routing.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).ccpaRoutesToAICode @0x142d688a0 pclntab_size=416 conf=high
func (c *CodeAssistClient) ccpaRoutesToAICode(ctx context.Context, expResp *v1internalpb.ListExperimentsResponse) bool {
	if useAICodeMendel.Load() {
		return false
	}
	enabled := false
	for _, flag := range expResp.GetFlags() {
		if flag.GetName() == "use-aicode-mendel" && flag.GetBoolValue() {
			enabled = true
			break
		}
	}
	if !enabled || c.isInAICodeScopeCooldown() {
		return false
	}
	mode, err := c.AuthProvider.ResolveAuthMode(ctx)
	return err == nil && mode == AuthModePersonalConsumer
}

// isGCPTOSSession reports whether the current session is governed by GCP Terms of Service.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).isGCPTOSSession @0x142d4a180 pclntab_size=384 conf=high
func (c *CodeAssistClient) isGCPTOSSession() bool {
	if c == nil {
		return false
	}
	if tp, ok := c.AuthProvider.(gcpTOSTokenProvider); ok && tp.isLastTokenGCPTOS() {
		return true
	}
	if c.loadCodeAssistResponseCache == nil {
		return false
	}
	resp, _, ok := c.loadCodeAssistResponseCache.Peek()
	if !ok || resp == nil {
		return false
	}
	if paid := resp.GetPaidTier(); paid != nil {
		return paid.GetUsesGcpTos()
	}
	if c.AuthProvider != nil && c.AuthProvider.GetUserAgentName() == "jetski" {
		return false
	}
	return resp.GetCurrentTier().GetUsesGcpTos()
}

// CredentialEpoch returns the monotonic credential epoch incremented on auth/token changes.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).CredentialEpoch @0x142d67780 pclntab_size=32 conf=high
func (c *CodeAssistClient) CredentialEpoch() uint64 {
	return c.credentialEpoch.Load()
}

// SetAnalyticsEventRecorder installs the callback used to record client analytics events.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).SetAnalyticsEventRecorder @0x142d68a40 pclntab_size=224 conf=high
func (c *CodeAssistClient) SetAnalyticsEventRecorder(recorder AnalyticsEventRecorder) {
	c.analyticsEventRecorderMu.Lock()
	c.analyticsEventRecorder = recorder
	c.analyticsEventRecorderMu.Unlock()
}

// hasAnalyticsEventRecorder reports whether an analytics event recorder has been installed.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).hasAnalyticsEventRecorder @0x142d68b20 pclntab_size=192 conf=high
func (c *CodeAssistClient) hasAnalyticsEventRecorder() bool {
	c.analyticsEventRecorderMu.RLock()
	ok := c.analyticsEventRecorder != nil
	c.analyticsEventRecorderMu.RUnlock()
	return ok
}

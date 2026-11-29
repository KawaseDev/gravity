package codeassistclient

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"strconv"
	"strings"
	"sync"
	"time"
	"weak"

	"golang.org/x/sync/singleflight"
	"google.golang.org/grpc/codes"
	grpcstatus "google.golang.org/grpc/status"
	"google.golang.org/protobuf/encoding/protojson"
	"google.golang.org/protobuf/proto"

	"lsrestored/cortex/utils"
	baicmgmtpb "lsrestored/gen/google/cloud/businessaicode/v1beta_management_service_go_proto"
	aicodemgmtpb "lsrestored/gen/google/gca/aicode/v1main_management_service_go_proto"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_go_proto"
	jetskipb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_jetski_service_go_proto"
	predpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	"lsrestored/go_utils/cache"
	"lsrestored/internal/shim/log"
)

const (
	defaultCacheTTL           = 5 * time.Minute
	defaultCacheBackoff       = 10 * time.Second
	defaultAICodeConfigTTL    = 30 * time.Second
	maxFallbackTelemetryInFlt = 16
	aiPolicyGateDedupeWindow  = 5 * time.Minute
	maxAIPolicyGateEntries    = 1024
)

// ErrBAICAdminControlsNotApplicable is returned when BAIC admin controls do not apply
// to the active auth mode (i.e., anything other than business_licensed_enterprise).
// orig .data sentinel: 0x14c756cd0 -> copied to codeassistclient global 0x14c86fa80.
var ErrBAICAdminControlsNotApplicable = errors.New("admin controls not applicable")

// ReportErrorFunc is an optional error reporting hook matching go_utils/errorreport.ReportError.
var ReportErrorFunc func(err error)

type suppressHTTPErrorReportKey struct{}
type aicodeLocationTokenSlotKey struct{}

type aiPolicyGateKey struct {
	client weak.Pointer[CodeAssistClient]
	mode   string
	source string
}

var (
	aiPolicyGateMu     sync.Mutex
	aiPolicyGateWindow = make(map[aiPolicyGateKey]time.Time)
)

// NewCodeAssistClient constructs a CodeAssistClient with all TTL caches and aicodeConfigCache initialized.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.NewCodeAssistClient @0x142d66ba0 pclntab_size=2464 conf=high
func NewCodeAssistClient(authProvider AuthProvider, isGoogleInternal bool) *CodeAssistClient {
	c := &CodeAssistClient{
		AuthProvider:     authProvider,
		isGoogleInternal: isGoogleInternal,
	}

	c.availableModelsCache = cache.NewCache[*predpb.FetchAvailableModelsResponse](
		"availableModels",
		defaultCacheTTL,
		c.fetchAvailableModels,
	)
	c.remoteAgentModelsCache = cache.NewCache[[]*RemoteAgentModelOption](
		"remoteAgentModels",
		defaultCacheTTL,
		c.fetchRemoteAgentModels,
		cache.WithFailureBackoff[[]*RemoteAgentModelOption](defaultCacheBackoff),
	)
	c.peopleInfoCache = cache.NewCache[*peopleAPIUserInfo](
		"peopleInfo",
		defaultCacheTTL,
		c.fetchPeopleInfoAndRecordAccount,
		cache.WithFailureBackoff[*peopleAPIUserInfo](defaultCacheBackoff),
	)
	c.userInfoCache = cache.NewCache[*jetskipb.FetchUserInfoResponse](
		"userInfo",
		defaultCacheTTL,
		c.fetchUserInfo,
		cache.WithFailureBackoff[*jetskipb.FetchUserInfoResponse](defaultCacheBackoff),
		cache.WithEvictOnError[*jetskipb.FetchUserInfoResponse](func(err error) bool {
			return err != nil
		}),
	)
	c.loadCodeAssistResponseCache = cache.NewCache[*v1internalpb.LoadCodeAssistResponse](
		"loadCodeAssistResponse",
		defaultCacheTTL,
		c.fetchLoadCodeAssistResponse,
	)
	c.fetchAdminControlsCache = cache.NewCache[*v1internalpb.FetchAdminControlsResponse](
		"fetchAdminControls",
		defaultCacheTTL,
		c.fetchAdminControls,
	)
	c.fetchBAICAdminControlsCache = cache.NewCache[*baicmgmtpb.AdminControls](
		"fetchBAICAdminControls",
		defaultCacheTTL,
		c.fetchBAICAdminControls,
		cache.WithFailureBackoff[*baicmgmtpb.AdminControls](defaultCacheBackoff),
		cache.WithIgnoredReportErrors[*baicmgmtpb.AdminControls](ErrBAICAdminControlsNotApplicable),
	)
	c.retrieveUserQuotaSummaryCache = cache.NewCache[*predpb.RetrieveUserQuotaSummaryResponse](
		"retrieveUserQuotaSummary",
		defaultCacheTTL,
		c.fetchRetrieveUserQuotaSummary,
	)
	c.aicodeConfigCache = &aicodeConfigCache{
		ttl:          defaultAICodeConfigTTL,
		fetchFn:      c.fetchAICodeConfigWithToken,
		isValid:      c.isAICodeConfigTokenValid,
		isAuthStale:  c.isAICodeConfigAuthStale,
		currentEpoch: c.credentialEpoch.Load,
		group:        &singleflight.Group{},
	}

	return c
}

// bindAICodeLocationToken allocates and stores an aicodeLocationToken in the context slot
// created by runJetskiAICodeRequest, returning errStaleAICodeRequest if credentialEpoch changed.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).bindAICodeLocationToken @0x142d4b620 pclntab_size=224 conf=high
func (c *CodeAssistClient) bindAICodeLocationToken(ctx context.Context, credEpoch uint64) error {
	slot, ok := ctx.Value(aicodeLocationTokenSlotKey{}).(*aicodeLocationToken)
	if !ok || slot == nil {
		return nil
	}
	tok := c.nextAICodeLocationTokenAtEpoch(credEpoch)
	if tok.seq == 0 {
		return errStaleAICodeRequest
	}
	*slot = tok
	return nil
}

// postHTTPRequest acquires an HTTP client at the active credential epoch, stamps headers, sends
// a POST request, and logs debug trace/sherlog info.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).postHTTPRequest @0x142d7e180 pclntab_size=480 conf=high
// Closure func1 @0x142db8040 folded inline.
func (c *CodeAssistClient) postHTTPRequest(ctx context.Context, targetURL string, body io.Reader) (*http.Response, error) {
	httpClient, credEpoch, err := c.acquireHTTPClientAtEpoch(ctx, func(onTokenChanged func()) (*http.Client, error) {
		return c.remoteAgentHTTPClientWithCallback(ctx, targetURL, onTokenChanged)
	})
	if err != nil {
		return nil, err
	}
	if err := c.bindAICodeLocationToken(ctx, credEpoch); err != nil {
		return nil, err
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, targetURL, body)
	if err != nil {
		return nil, err
	}
	c.setHeaders(req)
	resp, err := httpClient.Do(req)
	printDebugInfo(req, resp, c.isGoogleInternal)
	return resp, err
}

// getCodeAssistBackendRequest acquires an HTTP client at the active credential epoch, stamps
// headers, sends a GET request, and logs debug trace/sherlog info.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).getCodeAssistBackendRequest @0x142d7f760 pclntab_size=448 conf=high
// Closure func1 @0x142db8100 folded inline.
func (c *CodeAssistClient) getCodeAssistBackendRequest(ctx context.Context, targetURL string) (*http.Response, error) {
	httpClient, credEpoch, err := c.acquireHTTPClientAtEpoch(ctx, func(onTokenChanged func()) (*http.Client, error) {
		return c.remoteAgentHTTPClientWithCallback(ctx, targetURL, onTokenChanged)
	})
	if err != nil {
		return nil, err
	}
	if err := c.bindAICodeLocationToken(ctx, credEpoch); err != nil {
		return nil, err
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, targetURL, nil)
	if err != nil {
		return nil, err
	}
	c.setHeaders(req)
	resp, err := httpClient.Do(req)
	printDebugInfo(req, resp, c.isGoogleInternal)
	return resp, err
}

// printDebugInfoFields formats and logs request URL, trace ID, Sherlog link, and response ID.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.printDebugInfoFields @0x142d7e420 pclntab_size=2272 conf=high
func printDebugInfoFields(label, traceID, sherlogLink string, isGoogleInternal bool, responseID string) {
	if traceID == "" && sherlogLink == "" && responseID == "" {
		return
	}
	var b strings.Builder
	b.WriteString(label)
	if traceID != "" {
		b.WriteString(fmt.Sprintf(" Trace: 0x%s", traceID))
	}
	if sherlogLink != "" && isGoogleInternal {
		b.WriteString(fmt.Sprintf(" Sherlog: %s", sherlogLink))
	}
	if responseID != "" {
		b.WriteString(fmt.Sprintf(" ResponseID: %s", responseID))
	}
	msg := b.String()
	importantEndpoints := []string{
		"generateContent",
		"streamGenerate",
		"loadCodeAssist",
		"fetchAvailableModels",
	}
	if urlContainsEndpoints(label, importantEndpoints) {
		log.Infof("%s", msg)
	} else {
		log.V(2).Infof("%s", msg)
	}
}

// printDebugInfo extracts trace/sherlog headers from an HTTP response and logs debug info.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.printDebugInfo @0x142d7ed00 pclntab_size=2656 conf=high
func printDebugInfo(req *http.Request, resp *http.Response, isGoogleInternal bool) {
	if resp == nil {
		return
	}
	label := req.URL.String()
	if purpose, ok := req.Context().Value(requestPurposeKey{}).(string); ok && purpose != "" {
		label = fmt.Sprintf("[%s] %s", purpose, label)
	}
	traceID := resp.Header.Get("x-cloudaicompanion-trace-id")
	sherlogLink := resp.Header.Get("x-goog-sherlog-Link")
	printDebugInfoFields(label, traceID, sherlogLink, isGoogleInternal, "")

	if bool(log.V(2)) {
		log.V(2).Infof("Request to %s User-Agent: %s", req.URL.String(), req.Header.Get("User-Agent"))
		if resp.Body != nil {
			bodyBytes, err := io.ReadAll(resp.Body)
			_ = resp.Body.Close()
			resp.Body = io.NopCloser(bytes.NewReader(bodyBytes))
			if err == nil {
				log.V(2).Infof("Response from %s:\n%s", req.URL.String(), string(bodyBytes))
			}
		}
	}
}

// doPostAndUnmarshalWithErrorReport marshals req as protojson, POSTs to url, checks HTTP 200,
// observes AI policy blocks, optionally reports HTTP errors, and unmarshals the JSON response into resp.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.doPostAndUnmarshalWithErrorReport[go.shape.*uint8] @0x142dc0de0 pclntab_size=2048 conf=high
// deferwrap1 @0x142dbc160 folded inline.
func doPostAndUnmarshalWithErrorReport[T proto.Message](
	ctx context.Context,
	c *CodeAssistClient,
	targetURL string,
	req proto.Message,
	resp T,
	reportErrors bool,
) error {
	payload, err := protojson.Marshal(req)
	if err != nil {
		return err
	}
	httpResp, err := c.postHTTPRequest(ctx, targetURL, bytes.NewReader(payload))
	if err != nil {
		return err
	}
	defer httpResp.Body.Close()

	body, err := io.ReadAll(httpResp.Body)
	if err != nil {
		return err
	}
	if httpResp.StatusCode != http.StatusOK {
		log.Errorf("Failed to make code assist backend request (%s): %v", targetURL, string(body))
		httpErr := &utils.HTTPError{
			StatusCode:  httpResp.StatusCode,
			Body:        string(body),
			Response:    httpResp,
			SherlogLink: httpResp.Header.Get("x-goog-sherlog-Link"),
			TraceID:     httpResp.Header.Get("x-cloudaicompanion-trace-id"),
		}
		c.observeAIPolicyHardBlock(ctx, "http", httpErr)
		suppressed, _ := ctx.Value(suppressHTTPErrorReportKey{}).(bool)
		if reportErrors && !suppressed && ReportErrorFunc != nil {
			ReportErrorFunc(httpErr)
		}
		return httpErr
	}
	return protojson.UnmarshalOptions{DiscardUnknown: true}.Unmarshal(body, resp)
}

// doRequestAndUnmarshal POSTs req to "<endpoint>/v1internal:<rpcMethod>" and unmarshals into resp.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.doRequestAndUnmarshal[go.shape.*uint8] @0x142dc15e0 pclntab_size=256 conf=high
func doRequestAndUnmarshal[T proto.Message](
	ctx context.Context,
	c *CodeAssistClient,
	endpoint string,
	req proto.Message,
	resp T,
) error {
	targetURL := c.constructCodeAssistEndpoint(ctx, endpoint)
	return doPostAndUnmarshalWithErrorReport(ctx, c, targetURL, req, resp, true)
}

// doGetAndUnmarshal performs a GET request to targetURL and protojson-unmarshals HTTP 200 responses.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.doGetAndUnmarshal[go.shape.*uint8] @0x142dc16e0 pclntab_size=1728 conf=high
// deferwrap1 @0x142dbc1a0 folded inline.
func doGetAndUnmarshal[T proto.Message](
	ctx context.Context,
	c *CodeAssistClient,
	targetURL string,
	resp T,
) error {
	httpResp, err := c.getCodeAssistBackendRequest(ctx, targetURL)
	if err != nil {
		return err
	}
	defer httpResp.Body.Close()

	body, err := io.ReadAll(httpResp.Body)
	if err != nil {
		return err
	}
	if httpResp.StatusCode != http.StatusOK {
		log.Errorf("Failed to make code assist backend request (%s): %v", targetURL, string(body))
		httpErr := &utils.HTTPError{
			StatusCode:  httpResp.StatusCode,
			Body:        string(body),
			Response:    httpResp,
			SherlogLink: httpResp.Header.Get("x-goog-sherlog-Link"),
			TraceID:     httpResp.Header.Get("x-cloudaicompanion-trace-id"),
		}
		c.observeAIPolicyHardBlock(ctx, "http", httpErr)
		suppressed, _ := ctx.Value(suppressHTTPErrorReportKey{}).(bool)
		if !suppressed && ReportErrorFunc != nil {
			ReportErrorFunc(httpErr)
		}
		return httpErr
	}
	return protojson.UnmarshalOptions{DiscardUnknown: true}.Unmarshal(body, resp)
}

// jetskiServiceFeatureName normalizes a Jetski endpoint/resource path into "jetski_service:<prefix>".
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.jetskiServiceFeatureName @0x142d42200 pclntab_size=96 conf=high
func jetskiServiceFeatureName(path string) string {
	before, _, _ := strings.Cut(path, "/")
	return "jetski_service:" + before
}

// shouldSkipJetskiFallback reports whether an AICode error is an authoritative policy/permission
// rejection that should not fall back to CCPA.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.shouldSkipJetskiFallback @0x142d7fa40 pclntab_size=96 conf=high
func shouldSkipJetskiFallback(err error) bool {
	if isBackendPermissionDeniedError(err) {
		return true
	}
	_, ok := extractAIPolicyRequiredID(err)
	return ok
}

// reportNonFallbackHTTPError reports an HTTP error that was suppressed during fallback evaluation
// once we decide not to fall back (or when the parent context itself did not suppress reporting).
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.reportNonFallbackHTTPError @0x142d7faa0 pclntab_size=352 conf=high
func reportNonFallbackHTTPError(ctx context.Context, err error) {
	if suppressed, _ := ctx.Value(suppressHTTPErrorReportKey{}).(bool); suppressed {
		return
	}
	var httpErr *utils.HTTPError
	if errors.As(err, &httpErr) && httpErr != nil && ReportErrorFunc != nil {
		ReportErrorFunc(httpErr)
	}
}

// runJetskiAICodeRequest binds an aicodeLocationToken slot into ctx, runs fn, and observes
// AICode HTTP rejections / clears location-block state on success.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.runJetskiAICodeRequest @0x142d7f920 pclntab_size=288 conf=high
func runJetskiAICodeRequest(ctx context.Context, c *CodeAssistClient, fn func(context.Context) error) error {
	tok := &aicodeLocationToken{}
	reqCtx := context.WithValue(ctx, aicodeLocationTokenSlotKey{}, tok)
	err := fn(reqCtx)
	if err != nil {
		if tok.seq != 0 {
			c.observeAICodeError(ctx, err, *tok)
		}
		return err
	}
	if tok.seq != 0 {
		c.clearAICodeLocationBlocked(*tok)
	}
	return nil
}

// callAICodeWithCCPAFallback attempts primary (AICode) for personal_consumer sessions when enabled
// and not in missing-scope cooldown, falling back to fallback (CCPA) with analytics telemetry.
// Folded instantiations: callAICodeWithCCPAFallback[go.shape.struct {}] @0x142dc0820 (1472).
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.callAICodeWithCCPAFallback[go.shape.*uint8] @0x142dc50c0 pclntab_size=1504 conf=high
func callAICodeWithCCPAFallback[T any](
	ctx context.Context,
	c *CodeAssistClient,
	feature string,
	useAICode bool,
	skipFallback func(error) bool,
	suppressReportOnFallback bool,
	primary func(context.Context) (T, error),
	fallback func(context.Context) (T, error),
) (T, error) {
	var zero T
	if !useAICode || c.isInAICodeScopeCooldown() {
		return fallback(ctx)
	}
	mode, err := c.AuthProvider.ResolveAuthMode(ctx)
	if err != nil || mode != AuthModePersonalConsumer {
		return fallback(ctx)
	}

	primaryCtx := ctx
	if suppressReportOnFallback {
		primaryCtx = context.WithValue(ctx, suppressHTTPErrorReportKey{}, true)
	}
	res, err := primary(primaryCtx)
	if err == nil {
		return res, nil
	}
	if ctx.Err() != nil {
		return zero, err
	}
	if errors.Is(err, errStaleAICodeRequest) {
		return zero, err
	}

	if isMissingAICodeOAuthScope(err) {
		if c.claimAICodeScopeFallbackReport(ctx) {
			c.recordAICodeRouteFallback(ctx, feature, "missing_oauth_scope", true, err)
		}
		log.Warningf("AICode request for %s lacked OAuth scope (%v); falling back to CCPA", feature, err)
		return fallback(ctx)
	}

	if skipFallback != nil && skipFallback(err) {
		if suppressReportOnFallback {
			reportNonFallbackHTTPError(ctx, err)
		}
		c.recordAICodeRouteFallback(ctx, feature, "aicode_error", false, err)
		return zero, err
	}

	c.recordAICodeRouteFallback(ctx, feature, "aicode_error", true, err)
	log.Warningf("AICode request for %s failed (%v); falling back to CCPA", feature, err)
	return fallback(ctx)
}

// doJetskiRequestAndUnmarshal sends a Jetski service POST RPC, honoring JETSKI_SERVICE_ENDPOINT_URL
// override or routing via AICode with CCPA fallback.
// Closures func1 @0x142dbbf40, func1.1 @0x142dbc0e0, func2 @0x142dbbe60 folded inline.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.doJetskiRequestAndUnmarshal[go.shape.*uint8] @0x142dc04a0 pclntab_size=896 conf=high
func doJetskiRequestAndUnmarshal[T proto.Message](
	ctx context.Context,
	c *CodeAssistClient,
	endpoint string,
	req proto.Message,
	resp T,
) error {
	if overrideURL, ok := jetskiEndpointOverrideURL(); ok {
		targetURL := fmt.Sprintf("%s/%s:%s", overrideURL, ccpaAPIVersion, endpoint)
		return doPostAndUnmarshalWithErrorReport(ctx, c, targetURL, req, resp, true)
	}
	aicodeBase, useAICode := c.jetskiAICodeBaseURL(ctx)
	feature := jetskiServiceFeatureName(endpoint)
	_, err := callAICodeWithCCPAFallback(
		ctx,
		c,
		feature,
		useAICode,
		shouldSkipJetskiFallback,
		true,
		func(callCtx context.Context) (struct{}, error) {
			targetURL := fmt.Sprintf("%s/%s:%s", aicodeBase, ccpaAPIVersion, endpoint)
			return struct{}{}, runJetskiAICodeRequest(callCtx, c, func(reqCtx context.Context) error {
				return doPostAndUnmarshalWithErrorReport(reqCtx, c, targetURL, req, resp, true)
			})
		},
		func(callCtx context.Context) (struct{}, error) {
			targetURL := c.constructCodeAssistEndpoint(callCtx, endpoint)
			return struct{}{}, doPostAndUnmarshalWithErrorReport(callCtx, c, targetURL, req, resp, true)
		},
	)
	return err
}

// doJetskiListAndUnmarshal sends a Jetski service GET list RPC with page_size=1000, honoring
// JETSKI_SERVICE_ENDPOINT_URL or routing via AICode with CCPA fallback.
// Closures func1 @0x142dbc420, func1.1 @0x142dbc500, func2 @0x142dbc360 folded inline.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.doJetskiListAndUnmarshal[go.shape.*uint8] @0x142dc4220 pclntab_size=704 conf=high
func doJetskiListAndUnmarshal[T proto.Message](
	ctx context.Context,
	c *CodeAssistClient,
	path string,
	params map[string]string,
	resp T,
) error {
	if overrideURL, ok := jetskiEndpointOverrideURL(); ok {
		targetURL, err := formatListEndpointURL(overrideURL, path, params)
		if err != nil {
			return err
		}
		return doGetAndUnmarshal(ctx, c, targetURL, resp)
	}
	aicodeBase, useAICode := c.jetskiAICodeBaseURL(ctx)
	feature := jetskiServiceFeatureName(path)
	_, err := callAICodeWithCCPAFallback(
		ctx,
		c,
		feature,
		useAICode,
		shouldSkipJetskiFallback,
		true,
		func(callCtx context.Context) (struct{}, error) {
			targetURL, err := formatListEndpointURL(aicodeBase, path, params)
			if err != nil {
				return struct{}{}, err
			}
			return struct{}{}, runJetskiAICodeRequest(callCtx, c, func(reqCtx context.Context) error {
				return doGetAndUnmarshal(reqCtx, c, targetURL, resp)
			})
		},
		func(callCtx context.Context) (struct{}, error) {
			targetURL, err := c.constructListEndpointURL(callCtx, path, params)
			if err != nil {
				return struct{}{}, err
			}
			return struct{}{}, doGetAndUnmarshal(callCtx, c, targetURL, resp)
		},
	)
	return err
}

// doJetskiGetResourceAndUnmarshal sends a Jetski service GET resource RPC, honoring
// JETSKI_SERVICE_ENDPOINT_URL or routing via AICode with CCPA fallback.
// Closures func1 @0x142dbc600, func1.1 @0x142dbc760, func2 @0x142dbc560 folded inline.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.doJetskiGetResourceAndUnmarshal[go.shape.*uint8] @0x142dc44e0 pclntab_size=800 conf=high
func doJetskiGetResourceAndUnmarshal[T proto.Message](
	ctx context.Context,
	c *CodeAssistClient,
	resourcePath string,
	resp T,
) error {
	if overrideURL, ok := jetskiEndpointOverrideURL(); ok {
		targetURL := fmt.Sprintf("%s/%s/%s", overrideURL, ccpaAPIVersion, resourcePath)
		return doGetAndUnmarshal(ctx, c, targetURL, resp)
	}
	aicodeBase, useAICode := c.jetskiAICodeBaseURL(ctx)
	feature := jetskiServiceFeatureName(resourcePath)
	_, err := callAICodeWithCCPAFallback(
		ctx,
		c,
		feature,
		useAICode,
		shouldSkipJetskiFallback,
		true,
		func(callCtx context.Context) (struct{}, error) {
			targetURL := fmt.Sprintf("%s/%s/%s", aicodeBase, ccpaAPIVersion, resourcePath)
			return struct{}{}, runJetskiAICodeRequest(callCtx, c, func(reqCtx context.Context) error {
				return doGetAndUnmarshal(reqCtx, c, targetURL, resp)
			})
		},
		func(callCtx context.Context) (struct{}, error) {
			targetURL := c.constructResourceURL(callCtx, resourcePath)
			return struct{}{}, doGetAndUnmarshal(callCtx, c, targetURL, resp)
		},
	)
	return err
}

// =============================================================================
// Error Classification, AI Policy Gate & AICode Fallback Telemetry
// =============================================================================

type googleRPCErrorDetail struct {
	Type     string            `json:"@type"`
	Reason   string            `json:"reason"`
	Metadata map[string]string `json:"metadata"`
}

type googleRPCErrorEnvelope struct {
	Error struct {
		Status  string                 `json:"status"`
		Details []googleRPCErrorDetail `json:"details"`
	} `json:"error"`
}

// extractAIPolicyRequiredID extracts the pa_id metadata value from an HTTP 403 ErrorInfo
// payload with reason == "AI_POLICY_REQUIRED".
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.extractAIPolicyRequiredID @0x142d3bae0 pclntab_size=1024 conf=high
func extractAIPolicyRequiredID(err error) (string, bool) {
	var httpErr *utils.HTTPError
	if !errors.As(err, &httpErr) || httpErr == nil || httpErr.StatusCode != http.StatusForbidden {
		return "", false
	}
	if !strings.Contains(httpErr.Body, "AI_POLICY_REQUIRED") {
		return "", false
	}
	trimmed := strings.TrimSpace(httpErr.Body)
	var envelopes []googleRPCErrorEnvelope
	if strings.HasPrefix(trimmed, "[") {
		if json.Unmarshal([]byte(trimmed), &envelopes) != nil {
			return "", false
		}
	} else {
		var single googleRPCErrorEnvelope
		if json.Unmarshal([]byte(trimmed), &single) != nil {
			return "", false
		}
		envelopes = []googleRPCErrorEnvelope{single}
	}
	for _, env := range envelopes {
		for _, d := range env.Error.Details {
			if d.Type == "type.googleapis.com/google.rpc.ErrorInfo" && d.Reason == "AI_POLICY_REQUIRED" {
				return strings.TrimSpace(d.Metadata["pa_id"]), true
			}
		}
	}
	return "", false
}

// claimAIPolicyGateEmission deduplicates AI policy gate analytics events per (client, mode, source)
// within a 5-minute sliding window, pruning expired/dead entries and capping at 1024 entries.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).claimAIPolicyGateEmission @0x142d3afc0 pclntab_size=992 conf=high
// deferwrap1 @0x142db34e0 folded inline.
func (c *CodeAssistClient) claimAIPolicyGateEmission(mode, source string) bool {
	key := aiPolicyGateKey{
		client: weak.Make(c),
		mode:   mode,
		source: source,
	}
	aiPolicyGateMu.Lock()
	defer aiPolicyGateMu.Unlock()

	now := time.Now()
	if expiry, ok := aiPolicyGateWindow[key]; ok && now.Before(expiry) {
		return false
	}
	for k, exp := range aiPolicyGateWindow {
		if !now.Before(exp) || k.client.Value() == nil {
			delete(aiPolicyGateWindow, k)
		}
	}
	if len(aiPolicyGateWindow) >= maxAIPolicyGateEntries {
		clear(aiPolicyGateWindow)
	}
	aiPolicyGateWindow[key] = now.Add(aiPolicyGateDedupeWindow)
	return true
}

// recordAIPolicyGateAsync emits an "ai_policy_gate" analytics event asynchronously if not recently emitted.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).recordAIPolicyGateAsync @0x142d3b3a0 pclntab_size=448 conf=high
// Closure func1 @0x142db3520 folded inline.
func (c *CodeAssistClient) recordAIPolicyGateAsync(ctx context.Context, mode, source string, attrs map[string]string) {
	if !c.claimAIPolicyGateEmission(mode, source) {
		return
	}
	c.runAICodeScopeCallback(context.WithoutCancel(ctx), func(cbCtx context.Context) {
		c.recordAnalyticsEvent(cbCtx, "ai_policy_gate", attrs)
	})
}

// observeAIPolicyHardBlock inspects err for AI_POLICY_REQUIRED and asynchronously records telemetry.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).observeAIPolicyHardBlock @0x142d3b8a0 pclntab_size=576 conf=high
func (c *CodeAssistClient) observeAIPolicyHardBlock(ctx context.Context, source string, err error) {
	if c == nil || err == nil || !c.hasAnalyticsEventRecorder() {
		return
	}
	policyID, ok := extractAIPolicyRequiredID(err)
	if !ok {
		return
	}
	attrs := map[string]string{
		"mode":   "hard_block",
		"source": source,
	}
	if policyID != "" {
		attrs["policy_id"] = policyID
	}
	c.recordAIPolicyGateAsync(ctx, "hard_block", source, attrs)
}

// isBackendPermissionDeniedError reports whether err is a structured HTTP 403 PERMISSION_DENIED
// with a Google RPC ErrorInfo detail (excluding ACCESS_TOKEN_SCOPE_INSUFFICIENT).
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.isBackendPermissionDeniedError @0x142d42020 pclntab_size=480 conf=high
func isBackendPermissionDeniedError(err error) bool {
	var httpErr *utils.HTTPError
	if !errors.As(err, &httpErr) || httpErr == nil || httpErr.StatusCode != http.StatusForbidden {
		return false
	}
	if strings.Contains(httpErr.Body, "ACCESS_TOKEN_SCOPE_INSUFFICIENT") {
		return false
	}
	var env googleRPCErrorEnvelope
	if json.Unmarshal([]byte(httpErr.Body), &env) != nil {
		return false
	}
	if env.Error.Status != "PERMISSION_DENIED" {
		return false
	}
	for _, d := range env.Error.Details {
		if d.Type == "type.googleapis.com/google.rpc.ErrorInfo" && d.Reason != "" {
			return true
		}
	}
	return false
}

// isMissingAICodeOAuthScope reports whether err indicates the token lacks auth/aicode scope.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.isMissingAICodeOAuthScope @0x142d41fa0 pclntab_size=128 conf=high
func isMissingAICodeOAuthScope(err error) bool {
	return isAICodeInsufficientScopeError(err) || errors.Is(err, errCannotDownscopeAICode)
}

// extractFallbackErrorCodes extracts (httpStatus, grpcCode) strings from HTTP or gRPC errors for telemetry.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.extractFallbackErrorCodes @0x142d42380 pclntab_size=736 conf=high
func extractFallbackErrorCodes(err error) (httpStatus, grpcCode string) {
	var httpErr *utils.HTTPError
	if errors.As(err, &httpErr) && httpErr != nil {
		httpStatus = strconv.Itoa(httpErr.StatusCode)
		if httpErr.Body != "" {
			var env googleRPCErrorEnvelope
			if json.Unmarshal([]byte(httpErr.Body), &env) == nil && env.Error.Status != "" {
				grpcCode = env.Error.Status
			}
		}
		return httpStatus, grpcCode
	}
	if st, ok := grpcstatus.FromError(err); ok && st.Code() != codes.OK {
		grpcCode = st.Code().String()
	}
	return httpStatus, grpcCode
}

// recordAICodeRouteFallback records an "aicode_route_fallback" analytics event with concurrency cap 16.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).recordAICodeRouteFallback @0x142d42660 pclntab_size=1248 conf=high
// Closure func1 @0x142db39f0 folded inline.
func (c *CodeAssistClient) recordAICodeRouteFallback(ctx context.Context, feature, reason string, fallbackExecuted bool, err error) {
	if c == nil || !c.hasAnalyticsEventRecorder() {
		return
	}
	if c.fallbackTelemetryInFlight.Add(1) > maxFallbackTelemetryInFlt {
		c.fallbackTelemetryInFlight.Add(-1)
		return
	}
	httpStatus, grpcCode := extractFallbackErrorCodes(err)
	surface := "antigravity"
	if c.AuthProvider != nil && c.AuthProvider.GetUserAgentName() == "jetski" {
		surface = "jetski"
	}
	executedStr := "false"
	if fallbackExecuted {
		executedStr = "true"
	}
	attrs := map[string]string{
		"feature":           feature,
		"surface":           surface,
		"subclient":         clientSubclient(),
		"reason":            reason,
		"fallback_executed": executedStr,
	}
	if httpStatus != "" {
		attrs["http_status"] = httpStatus
	}
	if grpcCode != "" {
		attrs["grpc_code"] = grpcCode
	}
	c.runAICodeScopeCallback(context.WithoutCancel(ctx), func(cbCtx context.Context) {
		defer c.fallbackTelemetryInFlight.Add(-1)
		c.recordAnalyticsEvent(cbCtx, "aicode_route_fallback", attrs)
	})
}

// parseAICodeErrorInfo extracts (reason, detected_location) from an HTTP error's ErrorInfo detail.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.parseAICodeErrorInfo @0x142d4f000 pclntab_size=544 conf=high
func parseAICodeErrorInfo(err error) (reason, detectedLocation string) {
	var httpErr *utils.HTTPError
	if !errors.As(err, &httpErr) || httpErr == nil || httpErr.Body == "" {
		return "", ""
	}
	var env googleRPCErrorEnvelope
	if json.Unmarshal([]byte(httpErr.Body), &env) != nil {
		return "", ""
	}
	for _, d := range env.Error.Details {
		if d.Type == "type.googleapis.com/google.rpc.ErrorInfo" {
			return d.Reason, d.Metadata["detected_location"]
		}
	}
	return "", ""
}

// hasAICodeErrorInfoReason reports whether an HTTP error body carries an ErrorInfo detail with reason.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.hasAICodeErrorInfoReason @0x142d4ba40 pclntab_size=448 conf=high
func hasAICodeErrorInfoReason(body, reason string) bool {
	var env googleRPCErrorEnvelope
	if json.Unmarshal([]byte(body), &env) != nil {
		return false
	}
	for _, d := range env.Error.Details {
		if d.Type == "type.googleapis.com/google.rpc.ErrorInfo" && d.Reason == reason {
			return true
		}
	}
	return false
}

// observeAICodeHTTPRejection detects missing auth/aicode scope (returning true) or
// LOCATION_NOT_ELIGIBLE rejections on HTTP 403 responses from AICode.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).observeAICodeHTTPRejection @0x142d4bc00 pclntab_size=320 conf=high
func (c *CodeAssistClient) observeAICodeHTTPRejection(ctx context.Context, statusCode int, body string, tok aicodeLocationToken) bool {
	if statusCode == http.StatusForbidden && strings.Contains(body, "ACCESS_TOKEN_SCOPE_INSUFFICIENT") {
		c.markAICodeScopeMissing(ctx)
		return true
	}
	if statusCode == http.StatusForbidden && hasAICodeErrorInfoReason(body, "LOCATION_NOT_ELIGIBLE") {
		c.markAICodeLocationBlocked(ctx, tok)
	}
	return false
}

// observeAICodeError unwraps *utils.HTTPError and delegates to observeAICodeHTTPRejection.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).observeAICodeError @0x142d4bd40 pclntab_size=256 conf=high
func (c *CodeAssistClient) observeAICodeError(ctx context.Context, err error, tok aicodeLocationToken) {
	var httpErr *utils.HTTPError
	if !errors.As(err, &httpErr) || httpErr == nil {
		return
	}
	c.observeAICodeHTTPRejection(ctx, httpErr.StatusCode, httpErr.Body, tok)
}

// markAICodeLocationBlocked records a LOCATION_NOT_ELIGIBLE rejection for personal_consumer
// sessions, clearing aicodeConfigCache so AICode-backed flags are hidden until AICode succeeds.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).markAICodeLocationBlocked @0x142d4be40 pclntab_size=576 conf=high
func (c *CodeAssistClient) markAICodeLocationBlocked(ctx context.Context, tok aicodeLocationToken) {
	mode, err := c.AuthProvider.ResolveAuthMode(ctx)
	if err != nil || mode != AuthModePersonalConsumer {
		return
	}
	c.aicodeScopeMu.Lock()
	if tok.seq == 0 || c.credentialEpoch.Load() != tok.epoch || tok.seq <= c.aicodeLocationAppliedSeq {
		c.aicodeScopeMu.Unlock()
		return
	}
	wasBlocked := c.aicodeLocationBlocked
	c.aicodeLocationBlocked = true
	c.aicodeLocationAppliedSeq = tok.seq
	if tok.seq > c.aicodeLocationBlockSeq {
		c.aicodeLocationBlockSeq = tok.seq
	}
	c.aicodeScopeMu.Unlock()

	c.aicodeConfigCache.Clear()
	if !wasBlocked {
		log.Warningf("AICode rejected request with %s; hiding AICode-backed flags on CCPA fallback until AICode succeeds", "LOCATION_NOT_ELIGIBLE")
	}
}

// clearAICodeLocationBlocked clears aicodeLocationBlocked when a strictly newer request succeeds.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).clearAICodeLocationBlocked @0x142d4c080 pclntab_size=352 conf=high
// deferwrap1 @0x142db3fa0 folded inline.
func (c *CodeAssistClient) clearAICodeLocationBlocked(tok aicodeLocationToken) bool {
	c.aicodeScopeMu.Lock()
	defer c.aicodeScopeMu.Unlock()

	if tok.seq == 0 || c.credentialEpoch.Load() != tok.epoch || tok.seq <= c.aicodeLocationBlockSeq {
		return false
	}
	if tok.seq <= c.aicodeLocationAppliedSeq {
		return !c.aicodeLocationBlocked
	}
	c.aicodeLocationBlocked = false
	c.aicodeLocationAppliedSeq = tok.seq
	return true
}

// isAICodeConfigTokenValid reports whether tok still matches the active epoch and was not superseded
// by a location block.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).isAICodeConfigTokenValid @0x142d4c1e0 pclntab_size=288 conf=high
// deferwrap1 @0x142db3fe0 folded inline.
func (c *CodeAssistClient) isAICodeConfigTokenValid(tok aicodeLocationToken) bool {
	c.aicodeScopeMu.Lock()
	defer c.aicodeScopeMu.Unlock()
	if tok.seq == 0 || c.credentialEpoch.Load() != tok.epoch {
		return false
	}
	if c.aicodeLocationBlocked {
		return false
	}
	return tok.seq > c.aicodeLocationBlockSeq
}

// isAICodeConfigAuthStale reports whether tok belongs to an older credentialEpoch.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).isAICodeConfigAuthStale-fm @0x142dca6c0 pclntab_size=32 conf=high
func (c *CodeAssistClient) isAICodeConfigAuthStale(tok aicodeLocationToken) bool {
	return c.credentialEpoch.Load() != tok.epoch
}

// fetchAICodeConfigWithToken fetches GET <resolveAICodeBaseURL>/v1alpha:fetchConfig and returns
// both the response and the bound aicodeLocationToken.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).fetchAICodeConfigWithToken @0x142d3e040 pclntab_size=4320 conf=high
// deferwrap1 @0x142db3940 folded inline.
func (c *CodeAssistClient) fetchAICodeConfigWithToken(ctx context.Context) (*aicodemgmtpb.FetchConfigResponse, aicodeLocationToken, error) {
	targetURL := c.resolveAICodeBaseURL(ctx) + "/v1alpha:fetchConfig"
	log.V(2).Infof("Making AI Code FetchConfig request to: %s", targetURL)

	httpClient, tok, err := c.getAICodeHTTPClient(ctx)
	if err != nil {
		return nil, aicodeLocationToken{}, fmt.Errorf("failed to get HTTP client: %w", err)
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, targetURL, nil)
	if err != nil {
		return nil, aicodeLocationToken{}, fmt.Errorf("failed to create FetchConfig request: %w", err)
	}
	c.setHeaders(req)
	c.maybeOverrideQuotaProject(ctx, req)

	resp, err := httpClient.Do(req)
	if err != nil {
		if c.credentialEpoch.Load() != tok.epoch {
			return nil, aicodeLocationToken{}, fmt.Errorf("failed to make AI Code FetchConfig request: %w", errStaleAICodeRequest)
		}
		return nil, aicodeLocationToken{}, fmt.Errorf("failed to make AI Code FetchConfig request: %w", err)
	}
	defer resp.Body.Close()
	printDebugInfo(req, resp, c.isGoogleInternal)

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, aicodeLocationToken{}, fmt.Errorf("failed to read AI Code FetchConfig response body: %w", err)
	}
	if resp.StatusCode != http.StatusOK {
		log.Errorf("Failed to make AI Code FetchConfig request (%s): %s", targetURL, string(body))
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
		return nil, aicodeLocationToken{}, httpErr
	}
	out := &aicodemgmtpb.FetchConfigResponse{}
	if err := (protojson.UnmarshalOptions{DiscardUnknown: true}).Unmarshal(body, out); err != nil {
		return nil, aicodeLocationToken{}, fmt.Errorf("failed to unmarshal AI Code FetchConfig response: %w", err)
	}
	c.clearAICodeLocationBlocked(tok)
	return out, tok, nil
}

// GetCached returns the cached FetchConfigResponse if within TTL and still token-valid.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*aicodeConfigCache).GetCached @0x142d3da80 pclntab_size=416 conf=high
// deferwrap1 @0x142db3720 folded inline.
func (c *aicodeConfigCache) GetCached() (*aicodemgmtpb.FetchConfigResponse, bool) {
	if c == nil {
		return nil, false
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.cached == nil || time.Since(c.cached.timestamp) >= c.ttl {
		return nil, false
	}
	if !c.isValid(c.cached.tok) {
		return nil, false
	}
	return c.cached.resp, true
}

// storeIfValid caches resp if tok is valid and not older than an existing entry for the same epoch.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*aicodeConfigCache).storeIfValid @0x142d3dc20 pclntab_size=512 conf=high
// deferwrap1 @0x142db3760 folded inline.
func (c *aicodeConfigCache) storeIfValid(resp *aicodemgmtpb.FetchConfigResponse, tok aicodeLocationToken) bool {
	c.mu.Lock()
	defer c.mu.Unlock()
	if !c.isValid(tok) {
		return false
	}
	if c.cached != nil && c.cached.tok.epoch == tok.epoch && c.cached.tok.seq > tok.seq {
		return true
	}
	c.cached = &cachedAICodeConfig{
		resp:      resp,
		timestamp: time.Now(),
		tok:       tok,
	}
	return true
}

// ForceRefresh deduplicates FetchConfig refreshes per credential epoch via singleflight.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*aicodeConfigCache).ForceRefresh @0x142d3de20 pclntab_size=544 conf=high
// Closure func1 @0x142db37a0 folded inline.
func (c *aicodeConfigCache) ForceRefresh(ctx context.Context) (*aicodemgmtpb.FetchConfigResponse, error) {
	if c == nil {
		return nil, fmt.Errorf("aicodeConfigCache is not initialized")
	}
	c.mu.Lock()
	var ep uint64
	if c.currentEpoch != nil {
		ep = c.currentEpoch()
	}
	if c.group == nil || (c.currentEpoch != nil && c.groupEpoch != ep) {
		c.group = &singleflight.Group{}
		c.groupEpoch = ep
	}
	grp := c.group
	c.mu.Unlock()

	val, err, _ := grp.Do("refresh", func() (any, error) {
		resp, tok, err := c.fetchFn(ctx)
		if err != nil {
			return nil, err
		}
		if c.isAuthStale != nil && c.isAuthStale(tok) {
			return nil, errStaleAICodeRequest
		}
		c.storeIfValid(resp, tok)
		return resp, nil
	})
	if err != nil {
		return nil, err
	}
	return val.(*aicodemgmtpb.FetchConfigResponse), nil
}

// aicodeErrorCode maps an AICode call error into a compact telemetry status string.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.aicodeErrorCode @0x142da0fe0 pclntab_size=672 conf=high
func aicodeErrorCode(err error) string {
	var httpErr *utils.HTTPError
	if errors.As(err, &httpErr) && httpErr != nil {
		return strconv.Itoa(httpErr.StatusCode)
	}
	if errors.Is(err, errCannotDownscopeAICode) {
		return "MISSING_OAUTH_SCOPE"
	}
	if errors.Is(err, context.DeadlineExceeded) {
		return "DEADLINE_EXCEEDED"
	}
	if errors.Is(err, context.Canceled) {
		return "CANCELED"
	}
	if st, ok := grpcstatus.FromError(err); ok && st.Code() != codes.OK {
		return st.Code().String()
	}
	return "UNKNOWN"
}

// =============================================================================
// Telemetry Lock Persistence Helpers
// =============================================================================

// currentAuthGen returns the current telemetry auth generation counter.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).currentAuthGen @0x142d69340 pclntab_size=192 conf=high
// deferwrap1 @0x142db6a00 folded inline.
func (c *CodeAssistClient) currentAuthGen() uint64 {
	c.telemetryMu.Lock()
	defer c.telemetryMu.Unlock()
	return c.authGen
}

// isTelemetryDisabledPersisted reports whether locked-off telemetry has been persisted to backend.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).isTelemetryDisabledPersisted @0x142d69400 pclntab_size=192 conf=high
// deferwrap1 @0x142db6a40 folded inline.
func (c *CodeAssistClient) isTelemetryDisabledPersisted() bool {
	c.telemetryMu.Lock()
	defer c.telemetryMu.Unlock()
	return c.telemetryDisabledPersisted
}

// SetTelemetryLocked toggles organization-policy telemetry locking, kicking off async backend
// persistence if telemetry is currently enabled in backendUserSettings.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).SetTelemetryLocked @0x142d68fe0 pclntab_size=288 conf=high
func (c *CodeAssistClient) SetTelemetryLocked(locked bool) {
	c.telemetryLocked.Store(locked)
	if !locked {
		return
	}
	c.telemetryMu.Lock()
	needPersist := c.backendUserSettings != nil &&
		c.backendUserSettings.GetTelemetryEnabled() &&
		c.telemetryPersistDone == nil
	var gen uint64
	if needPersist {
		c.telemetryPersistDone = make(chan struct{})
		gen = c.authGen
	}
	c.telemetryMu.Unlock()
	if needPersist {
		c.startPersistTelemetryDisabled(gen)
	}
}

// startPersistTelemetryDisabled runs persistTelemetryDisabled asynchronously under telemetryPersistWg.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).startPersistTelemetryDisabled @0x142d69100 pclntab_size=160 conf=high
// Closure func1 @0x142db6900 and deferwrap1 @0x142db6980 folded inline.
func (c *CodeAssistClient) startPersistTelemetryDisabled(authGen uint64) {
	c.telemetryPersistWg.Add(1)
	go func() {
		defer c.telemetryPersistWg.Done()
		c.persistTelemetryDisabled(context.Background(), authGen)
	}()
}

// recordBackendUserSettings stores a cloned snapshot of backend UserSettings for authGen and
// returns true if a background persist of disabled telemetry should be started.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).recordBackendUserSettings @0x142d691a0 pclntab_size=416 conf=high
// deferwrap1 @0x142db69c0 folded inline.
func (c *CodeAssistClient) recordBackendUserSettings(authGen uint64, settings *jetskipb.UserSettings) bool {
	c.telemetryMu.Lock()
	defer c.telemetryMu.Unlock()
	if c.authGen != authGen || settings == nil {
		return false
	}
	c.backendUserSettings = proto.Clone(settings).(*jetskipb.UserSettings)
	if !settings.GetTelemetryEnabled() {
		c.telemetryDisabledPersisted = true
		return false
	}
	c.telemetryDisabledPersisted = false
	if c.telemetryLocked.Load() && c.telemetryPersistDone == nil {
		c.telemetryPersistDone = make(chan struct{})
		return true
	}
	return false
}

// persistTelemetryDisabled sends setUserSettings with telemetry_enabled=false while telemetry is locked.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).persistTelemetryDisabled @0x142daac80 pclntab_size=1536 conf=high
func (c *CodeAssistClient) persistTelemetryDisabled(ctx context.Context, authGen uint64) {
	c.telemetryMu.Lock()
	doneCh := c.telemetryPersistDone
	if c.authGen != authGen || c.backendUserSettings == nil || !c.telemetryLocked.Load() {
		if doneCh != nil {
			c.telemetryPersistDone = nil
			close(doneCh)
		}
		c.telemetryMu.Unlock()
		return
	}
	updated := proto.Clone(c.backendUserSettings).(*jetskipb.UserSettings)
	updated.TelemetryEnabled = false
	c.telemetryMu.Unlock()

	callCtx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()

	req := &jetskipb.SetUserSettingsRequest{UserSettings: updated}
	resp := &jetskipb.SetUserSettingsResponse{}
	err := doJetskiRequestAndUnmarshal(callCtx, c, "setUserSettings", req, resp)
	if err != nil {
		log.Warningf("Failed to persist disabled telemetry setting to backend: %v", err)
	}

	c.telemetryMu.Lock()
	if err == nil && c.authGen == authGen {
		c.telemetryDisabledPersisted = true
		if resp.GetUserSettings() != nil {
			c.backendUserSettings = proto.Clone(resp.GetUserSettings()).(*jetskipb.UserSettings)
		}
	}
	if c.telemetryPersistDone == doneCh && doneCh != nil {
		c.telemetryPersistDone = nil
		close(doneCh)
	}
	c.telemetryMu.Unlock()
}

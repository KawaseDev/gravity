package codeassistclient

import (
	"context"
	"fmt"
	"io"
	"net/http"
	"strings"
	"time"

	"google.golang.org/protobuf/encoding/protojson"
	"google.golang.org/protobuf/proto"

	aicodemgmtpb "lsrestored/gen/google/gca/aicode/v1main_management_service_go_proto"
	aicodepredpb "lsrestored/gen/google/gca/aicode/v1main_prediction_service_go_proto"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_go_proto"
	jetskipb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_jetski_service_go_proto"
	predpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	"lsrestored/cortex/utils"
	"lsrestored/internal/shim/log"
)

const (
	aiPolicySoftBlockBannerEvent = "AGENT_NUX_EVENT_PA_AI_POLICY_SOFT_BLOCK_BANNER"
	aiPolicySoftBlockCLIEvent    = "AGENT_NUX_EVENT_PA_AI_POLICY_SOFT_BLOCK_CLI"
)

// recordAIPolicySoftBlockNux emits an analytics event for the first AI policy soft-block NUX
// returned by ListCascadeNuxes.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).recordAIPolicySoftBlockNux @0x142d3b560 pclntab_size=832 conf=high
func (c *CodeAssistClient) recordAIPolicySoftBlockNux(ctx context.Context, nuxes []*jetskipb.CascadeNux) {
	if c == nil || !c.hasAnalyticsEventRecorder() {
		return
	}
	for _, nux := range nuxes {
		if nux == nil {
			continue
		}
		ev := nux.GetAnalyticsEvent()
		if ev != aiPolicySoftBlockBannerEvent && ev != aiPolicySoftBlockCLIEvent {
			continue
		}
		attrs := map[string]string{
			"mode":      "soft_block",
			"source":    "list_cascade_nuxes",
			"nux_event": ev,
		}
		if title := strings.TrimSpace(nux.GetTitle()); title != "" {
			attrs["title"] = title
		}
		c.recordAIPolicyGateAsync(ctx, "soft_block", "list_cascade_nuxes", attrs)
		return
	}
}

// aicodeConfig returns a cached AICode FetchConfigResponse or refreshes it from the server.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).aicodeConfig @0x142d3f120 pclntab_size=160 conf=high
func (c *CodeAssistClient) aicodeConfig(ctx context.Context) (*aicodemgmtpb.FetchConfigResponse, error) {
	if c.aicodeConfigCache != nil {
		if cached, ok := c.aicodeConfigCache.GetCached(); ok {
			return cached, nil
		}
		return c.aicodeConfigCache.ForceRefresh(ctx)
	}
	resp, _, err := c.fetchAICodeConfigWithToken(ctx)
	return resp, err
}

// ListExperimentsFromAICode fetches AICode config and adapts its ExperimentConfig into a
// CCPA ListExperimentsResponse.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).ListExperimentsFromAICode @0x142d3f1c0 pclntab_size=96 conf=high
func (c *CodeAssistClient) ListExperimentsFromAICode(ctx context.Context) (*v1internalpb.ListExperimentsResponse, error) {
	cfg, err := c.aicodeConfig(ctx)
	if err != nil {
		return nil, err
	}
	return listExperimentsResponseFromAICodeConfig(cfg), nil
}

// listExperimentsResponseFromAICodeConfig converts AICode FetchConfigResponse.ExperimentConfig
// into a v1internal ListExperimentsResponse.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.listExperimentsResponseFromAICodeConfig @0x142d3f220 pclntab_size=704 conf=high
func listExperimentsResponseFromAICodeConfig(cfg *aicodemgmtpb.FetchConfigResponse) *v1internalpb.ListExperimentsResponse {
	expCfg := cfg.GetExperimentConfig()
	srcFlags := expCfg.GetExperimentFlags()
	flags := make([]*v1internalpb.ListExperimentsResponse_Flag, 0, len(srcFlags))
	for _, f := range srcFlags {
		flags = append(flags, listExperimentsFlag(f))
	}
	var expIDs []int32
	if ids := expCfg.GetEnabledExperimentIds(); ids != nil {
		expIDs = make([]int32, len(ids))
		copy(expIDs, ids)
	}
	return &v1internalpb.ListExperimentsResponse{
		ExperimentIds: expIDs,
		Flags:         flags,
	}
}

// listExperimentsFlag converts an AICode FetchConfigResponse ExperimentFlag into a CCPA Flag.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.listExperimentsFlag @0x142d3f4e0 pclntab_size=1568 conf=high
func listExperimentsFlag(src *aicodemgmtpb.FetchConfigResponse_ExperimentConfig_ExperimentFlag) *v1internalpb.ListExperimentsResponse_Flag {
	out := &v1internalpb.ListExperimentsResponse_Flag{
		Name: src.GetName(),
	}
	if src == nil {
		return out
	}
	switch v := src.Value.(type) {
	case *aicodemgmtpb.FetchConfigResponse_ExperimentConfig_ExperimentFlag_BoolValue:
		out.Value = &v1internalpb.ListExperimentsResponse_Flag_BoolValue{BoolValue: v.BoolValue}
	case *aicodemgmtpb.FetchConfigResponse_ExperimentConfig_ExperimentFlag_FloatValue:
		out.Value = &v1internalpb.ListExperimentsResponse_Flag_FloatValue{FloatValue: v.FloatValue}
	case *aicodemgmtpb.FetchConfigResponse_ExperimentConfig_ExperimentFlag_IntValue:
		out.Value = &v1internalpb.ListExperimentsResponse_Flag_IntValue{IntValue: v.IntValue}
	case *aicodemgmtpb.FetchConfigResponse_ExperimentConfig_ExperimentFlag_StringValue:
		out.Value = &v1internalpb.ListExperimentsResponse_Flag_StringValue{StringValue: v.StringValue}
	case *aicodemgmtpb.FetchConfigResponse_ExperimentConfig_ExperimentFlag_Int32ListValue:
		var vals []int32
		if v.Int32ListValue != nil && v.Int32ListValue.Values != nil {
			vals = append([]int32(nil), v.Int32ListValue.Values...)
		}
		out.Value = &v1internalpb.ListExperimentsResponse_Flag_Int32ListValue{
			Int32ListValue: &v1internalpb.ListExperimentsResponse_Flag_Int32List{Values: vals},
		}
	case *aicodemgmtpb.FetchConfigResponse_ExperimentConfig_ExperimentFlag_Int64ListValue:
		// v1internal Flag does not carry an int64 list; clamp/convert to Int32List when present.
		// UNCERTAIN(verify exact handling of Int64ListValue in listExperimentsFlag @0x142d3f4e0)
		var vals []int32
		if v.Int64ListValue != nil {
			for _, x := range v.Int64ListValue.Values {
				vals = append(vals, int32(x))
			}
		}
		out.Value = &v1internalpb.ListExperimentsResponse_Flag_Int32ListValue{
			Int32ListValue: &v1internalpb.ListExperimentsResponse_Flag_Int32List{Values: vals},
		}
	case *aicodemgmtpb.FetchConfigResponse_ExperimentConfig_ExperimentFlag_StringListValue:
		var vals []string
		if v.StringListValue != nil && v.StringListValue.Values != nil {
			vals = append([]string(nil), v.StringListValue.Values...)
		}
		out.Value = &v1internalpb.ListExperimentsResponse_Flag_StringListValue{
			StringListValue: &v1internalpb.ListExperimentsResponse_Flag_StringList{Values: vals},
		}
	}
	return out
}

// FetchQuotaStatusFromAICode calls GET <resolveAICodeBaseURL>/v1alpha:fetchQuotaStatus and
// adapts the returned QuotaSummary into a RetrieveUserQuotaSummaryResponse.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).FetchQuotaStatusFromAICode @0x142d40be0 pclntab_size=2912 conf=high
func (c *CodeAssistClient) FetchQuotaStatusFromAICode(ctx context.Context) (*predpb.RetrieveUserQuotaSummaryResponse, error) {
	baseURL := strings.TrimRight(c.resolveAICodeBaseURL(ctx), "/")
	targetURL := baseURL + "/v1alpha:fetchQuotaStatus"
	log.V(2).InfoContextf(ctx, "Making AI Code FetchQuotaStatus request to: %s", targetURL)

	httpClient, tok, err := c.getAICodeHTTPClient(ctx)
	if err != nil {
		return nil, fmt.Errorf("getting HTTP client: %w", err)
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, targetURL, nil)
	if err != nil {
		return nil, fmt.Errorf("creating FetchQuotaStatus request: %w", err)
	}
	c.setHeaders(req)
	c.maybeOverrideQuotaProject(ctx, req)

	resp, err := httpClient.Do(req)
	if err != nil {
		return nil, fmt.Errorf("making AI Code FetchQuotaStatus request: %w", err)
	}
	defer resp.Body.Close()
	printDebugInfo(req, resp, c.isGoogleInternal)

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, fmt.Errorf("reading AICode FetchQuotaStatus response body: %w", err)
	}
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		c.observeAICodeHTTPRejection(ctx, resp.StatusCode, string(body), tok)
		httpErr := &utils.HTTPError{
			StatusCode:  resp.StatusCode,
			Body:        string(body),
			TraceID:     resp.Header.Get("x-cloudaicompanion-trace-id"),
			SherlogLink: resp.Header.Get("x-goog-sherlog-Link"),
		}
		return nil, fmt.Errorf("making AI Code FetchQuotaStatus request: %w", httpErr)
	}

	var statusResp aicodepredpb.FetchQuotaStatusResponse
	if err := (protojson.UnmarshalOptions{DiscardUnknown: true}).Unmarshal(body, &statusResp); err != nil {
		return nil, fmt.Errorf("unmarshaling AICode FetchQuotaStatus response: %w", err)
	}
	c.clearAICodeLocationBlocked(tok)
	if statusResp.GetQuotaSummary() == nil {
		return nil, fmt.Errorf("AICode FetchQuotaStatus response is missing quotaSummary")
	}
	return quotaSummaryResponseFromQuotaStatus(&statusResp), nil
}

// quotaSummaryResponseFromQuotaStatus converts an AICode FetchQuotaStatusResponse into a
// CCPA RetrieveUserQuotaSummaryResponse.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.quotaSummaryResponseFromQuotaStatus @0x142d41740 pclntab_size=1504 conf=high
func quotaSummaryResponseFromQuotaStatus(resp *aicodepredpb.FetchQuotaStatusResponse) *predpb.RetrieveUserQuotaSummaryResponse {
	qs := resp.GetQuotaSummary()
	if qs == nil {
		return &predpb.RetrieveUserQuotaSummaryResponse{}
	}
	out := &predpb.RetrieveUserQuotaSummaryResponse{
		Description: qs.GetDescription(),
	}
	for _, g := range qs.GetGroups() {
		if g == nil {
			continue
		}
		og := &predpb.QuotaSummaryGroup{
			DisplayName: g.GetDisplayName(),
			Description: g.GetDescription(),
		}
		for _, b := range g.GetBuckets() {
			if b == nil {
				continue
			}
			og.Buckets = append(og.Buckets, &predpb.QuotaSummaryBucket{
				BucketId:    b.GetBucketId(),
				DisplayName: b.GetDisplayName(),
				Description: b.GetDescription(),
				Window:      b.GetRefreshWindowLabel(),
				Remaining: &predpb.QuotaSummaryBucket_RemainingFraction{
					RemainingFraction: b.GetRemainingFraction(),
				},
				Disabled:  b.GetDisabled(),
				ResetTime: b.GetResetTime(),
			})
		}
		out.Groups = append(out.Groups, og)
	}
	for _, br := range qs.GetBankedResets() {
		if br == nil {
			continue
		}
		out.BankedResets = append(out.BankedResets, &predpb.QuotaSummaryBankedReset{
			ResetId:          br.GetResetId(),
			DisplayLabel:     br.GetDisplayLabel(),
			ExpireTime:       br.GetExpireTime(),
			Claimable:        br.GetClaimable(),
			IneligibleReason: predpb.QuotaSummaryBankedResetIneligibleReason(br.GetIneligibleReason()),
			RemainingCount:   br.GetRemainingCount(),
			BucketIds:        append([]string(nil), br.GetBucketIds()...),
		})
	}
	return out
}

// isAICodeLocationBlocked reports whether AICode is currently blocked due to unsupported location.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).isAICodeLocationBlocked @0x142d4c300 pclntab_size=192 conf=high
func (c *CodeAssistClient) isAICodeLocationBlocked() bool {
	c.aicodeScopeMu.Lock()
	defer c.aicodeScopeMu.Unlock()
	return c.aicodeLocationBlocked
}

// ListExperiments fetches Mendel experiment flags, routing via AICode with CCPA fallback when enabled.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).ListExperiments @0x142d68740 pclntab_size=352 conf=high
func (c *CodeAssistClient) ListExperiments(ctx context.Context, req *v1internalpb.ListExperimentsRequest) (*v1internalpb.ListExperimentsResponse, error) {
	if c.HasNoCCPAAccess() {
		return &v1internalpb.ListExperimentsResponse{}, nil
	}
	return callAICodeWithCCPAFallback(
		ctx,
		c,
		"fetch_config",
		useAICodeMendel.Load(),
		nil,
		false,
		func(ctx context.Context) (*v1internalpb.ListExperimentsResponse, error) {
			return c.ListExperimentsFromAICode(ctx)
		},
		func(ctx context.Context) (*v1internalpb.ListExperimentsResponse, error) {
			if req == nil {
				req = &v1internalpb.ListExperimentsRequest{}
			}
			if req.GetProject() == "" {
				if proj, err := c.getCAICProject(ctx); err == nil && proj != "" {
					cloned := proto.Clone(req).(*v1internalpb.ListExperimentsRequest)
					cloned.Project = proj
					req = cloned
				}
			}
			resp := &v1internalpb.ListExperimentsResponse{}
			if err := doRequestAndUnmarshal(ctx, c, "listExperiments", req, resp); err != nil {
				return nil, err
			}
			return resp, nil
		},
	)
}

// RetrieveUserQuotaSummary returns the cached or freshly fetched user quota summary.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).RetrieveUserQuotaSummary @0x142dabe60 pclntab_size=160 conf=high
func (c *CodeAssistClient) RetrieveUserQuotaSummary(ctx context.Context, forceRefresh bool) (*predpb.RetrieveUserQuotaSummaryResponse, error) {
	if forceRefresh {
		c.retrieveUserQuotaSummaryCache.ClearAndRefresh()
	}
	return c.retrieveUserQuotaSummaryCache.Get(ctx)
}

// ClaimBankedQuotaReset claims a banked quota reset via CCPA and updates the quota cache.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).ClaimBankedQuotaReset @0x142dabf00 pclntab_size=992 conf=high
func (c *CodeAssistClient) ClaimBankedQuotaReset(ctx context.Context, resetID, requestID string) (*predpb.ClaimBankedQuotaResetResponse, error) {
	if c.HasNoCCPAAccess() {
		return nil, fmt.Errorf("code assist backend access is not available")
	}
	project, err := c.getCAICProject(ctx)
	if err != nil {
		return nil, err
	}
	req := &predpb.ClaimBankedQuotaResetRequest{
		Project:   project,
		ResetId:   resetID,
		RequestId: requestID,
	}
	reqCtx := context.WithValue(ctx, suppressHTTPErrorReportKey{}, true)
	resp := &predpb.ClaimBankedQuotaResetResponse{}
	if err := doRequestAndUnmarshal(reqCtx, c, "claimBankedQuotaReset", req, resp); err != nil {
		return nil, err
	}
	if resp.GetQuotaSummary() != nil {
		cloned := proto.Clone(resp.GetQuotaSummary()).(*predpb.RetrieveUserQuotaSummaryResponse)
		c.retrieveUserQuotaSummaryCache.Set(cloned)
	} else {
		c.retrieveUserQuotaSummaryCache.Clear()
	}
	c.availableModelsCache.Clear()
	return resp, nil
}

// fetchRetrieveUserQuotaSummary fetches user quota summary via CCPA (with optional AICode routing).
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).fetchRetrieveUserQuotaSummary @0x142dac2e0 pclntab_size=864 conf=high
func (c *CodeAssistClient) fetchRetrieveUserQuotaSummary(ctx context.Context) (*predpb.RetrieveUserQuotaSummaryResponse, error) {
	if c.HasNoCCPAAccess() {
		return &predpb.RetrieveUserQuotaSummaryResponse{}, nil
	}
	project, err := c.getCAICProject(ctx)
	if err != nil {
		return nil, err
	}
	req := &predpb.RetrieveUserQuotaSummaryRequest{
		Project: project,
	}
	start := time.Now()
	resp := &predpb.RetrieveUserQuotaSummaryResponse{}
	err = doRequestAndUnmarshal(ctx, c, "retrieveUserQuotaSummary", req, resp)
	_ = time.Since(start)
	if err != nil {
		return nil, err
	}
	// Shadow AICode quota comparison is OUT per TASK.md Sec 4.2; check cooldown state only.
	_ = c.isInAICodeScopeCooldown()
	return proto.Clone(resp).(*predpb.RetrieveUserQuotaSummaryResponse), nil
}

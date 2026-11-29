package codeassistclient

import (
	"context"
	"errors"
	"fmt"
	"os"
	"sort"
	"strings"
	"time"

	"google.golang.org/protobuf/proto"

	baicmgmtpb "lsrestored/gen/google/cloud/businessaicode/v1beta_management_service_go_proto"
	aicodemgmtpb "lsrestored/gen/google/gca/aicode/v1main_management_service_go_proto"
	predpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/models/geminimodels"
	"lsrestored/models/model_config"
)

// reportMissingAICodeCatalog logs an error when AICode FetchConfig omits the expected model catalog.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.reportMissingAICodeCatalog @0x142d42b40 pclntab_size=448 conf=high
func reportMissingAICodeCatalog(ctx context.Context, err error) {
	if err == nil {
		return
	}
	log.ErrorContextf(ctx, "[AICode] %v", err)
}

// availableModelsFromAICodeConfig converts an AICode FetchConfigResponse into a CCPA
// FetchAvailableModelsResponse.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.availableModelsFromAICodeConfig @0x142d42d00 pclntab_size=5760 conf=high
func availableModelsFromAICodeConfig(ctx context.Context, cfg *aicodemgmtpb.FetchConfigResponse) (*predpb.FetchAvailableModelsResponse, error) {
	exps := cfg.GetAvailableExperiences()
	if len(exps) == 0 {
		err := errors.New("AI Code FetchConfig response has empty available_experiences")
		reportMissingAICodeCatalog(ctx, err)
		return nil, err
	}
	surface := cfg.GetAgySurfaceConfig()
	if surface == nil {
		err := fmt.Errorf("AI Code FetchConfig response is missing agy_surface_config (available_experiences=%d)", len(exps))
		reportMissingAICodeCatalog(ctx, err)
		return nil, err
	}

	models := make(map[string]*predpb.ModelDetails, len(exps))
	withSurface := 0
	for _, exp := range exps {
		if exp.GetSurfaceConfig() != nil {
			withSurface++
		}
		if id, details, ok := modelDetailsFromAICodeExperience(ctx, exp); ok {
			models[id] = details
		}
	}
	if withSurface == 0 {
		err := fmt.Errorf("AI Code FetchConfig response has no experiences with surface_config (available_experiences=%d)", len(exps))
		reportMissingAICodeCatalog(ctx, err)
		return nil, err
	}

	filterExisting := func(names []string) []string {
		var out []string
		for _, n := range names {
			if _, ok := models[n]; ok {
				out = append(out, n)
			}
		}
		return out
	}

	agentIDs := filterExisting(surface.GetAgentExperiences().GetExperienceNames())
	hasEnabledAgent := false
	for _, id := range agentIDs {
		if d := models[id]; d != nil && !d.GetDisabled() && d.GetModel() != commonpb.Model_MODEL_UNSPECIFIED {
			hasEnabledAgent = true
			break
		}
	}
	if !hasEnabledAgent {
		err := errors.New("AI Code FetchConfig returned no enabled agent models with a known model enum")
		reportMissingAICodeCatalog(ctx, err)
		return nil, err
	}

	defaultAgent := surface.GetAgentExperiences().GetDefaultExperience()
	if _, ok := models[defaultAgent]; !ok && len(agentIDs) > 0 {
		defaultAgent = agentIDs[0]
	}

	var sorts []*predpb.ModelSort
	if len(agentIDs) > 0 {
		sorts = append(sorts, &predpb.ModelSort{
			DisplayName: "Recommended",
			Groups: []*predpb.ModelGroup{
				{ModelIds: agentIDs},
			},
		})
	}

	var tiered *predpb.TieredModelConfig
	fl := filterExisting(surface.GetTieredFlashLiteExperiences().GetExperienceNames())
	f := filterExisting(surface.GetTieredFlashExperiences().GetExperienceNames())
	p := filterExisting(surface.GetTieredProExperiences().GetExperienceNames())
	if len(fl) > 0 || len(f) > 0 || len(p) > 0 {
		tiered = &predpb.TieredModelConfig{
			FlashLite: fl,
			Flash:     f,
			Pro:       p,
		}
	}

	return &predpb.FetchAvailableModelsResponse{
		Models:                     models,
		DefaultAgentModelId:        defaultAgent,
		AgentModelSorts:            sorts,
		ImageGenerationModelIds:    filterExisting(surface.GetImageGenerationExperiences().GetExperienceNames()),
		WebSearchModelIds:          filterExisting(surface.GetWebSearchExperiences().GetExperienceNames()),
		CommitMessageModelIds:      filterExisting(surface.GetCommitMessageExperiences().GetExperienceNames()),
		AudioTranscriptionModelIds: filterExisting(surface.GetAudioTranscriptionExperiences().GetExperienceNames()),
		TieredModelIds:             tiered,
		ExperimentIds:              append([]int32(nil), cfg.GetExperimentConfig().GetEnabledExperimentIds()...),
	}, nil
}

// modelDetailsFromAICodeExperience converts one AICode Experience into a CCPA ModelDetails entry.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.modelDetailsFromAICodeExperience @0x142d44380 pclntab_size=2304 conf=high
func modelDetailsFromAICodeExperience(ctx context.Context, exp *aicodemgmtpb.FetchConfigResponse_Experience) (string, *predpb.ModelDetails, bool) {
	if exp == nil || strings.TrimSpace(exp.GetName()) == "" {
		log.WarningContextf(ctx, "[AICode] Leaving experience with empty name out of the model catalog.")
		return "", nil, false
	}
	sc := exp.GetSurfaceConfig()
	if sc == nil {
		log.WarningContextf(ctx, "[AICode] Leaving experience %q out of the model catalog: missing surface_config.", exp.GetName())
		return "", nil, false
	}
	enumName := sc.GetClientModelEnumName()
	enumVal, ok := commonpb.Model_value[enumName]
	if !ok || commonpb.Model(enumVal) == commonpb.Model_MODEL_UNSPECIFIED {
		log.WarningContextf(ctx, "[AICode] Leaving experience %q out of the model catalog: unknown model enum %q.", exp.GetName(), enumName)
		return "", nil, false
	}

	m := exp.GetModel()
	d := &predpb.ModelDetails{
		DisplayName:      m.GetDisplayName(),
		Description:      m.GetDescription(),
		Model:            commonpb.Model(enumVal),
		Disabled:         sc.GetDisabled(),
		ModelExperiments: aicodeModelExperiments(sc.GetModelExperiments()),
	}
	if d.DisplayName == "" {
		d.DisplayName = exp.GetName()
	}
	if m != nil {
		if m.InputTokenLimit != nil {
			d.MaxTokens = m.GetInputTokenLimit()
		}
		if m.OutputTokenLimit != nil {
			d.MaxOutputTokens = m.GetOutputTokenLimit()
		}
		if gc := m.GetGenerationConfig(); gc != nil {
			if gc.MaxOutputTokens != nil {
				d.MaxOutputTokens = gc.GetMaxOutputTokens()
			}
			if tc := gc.GetThinkingConfig(); tc != nil {
				if tc.IncludeThoughts != nil {
					d.SupportsThinking = tc.GetIncludeThoughts()
				}
				if tc.ThinkingBudget != nil {
					d.ThinkingBudget = tc.GetThinkingBudget()
				}
				if tc.MinThinkingBudget != nil {
					d.MinThinkingBudget = tc.GetMinThinkingBudget()
				}
				if tc.ThinkingLevel != nil {
					lvl := tc.GetThinkingLevel()
					if lvl >= 0 {
						d.ThinkingLevel = int32(lvl)
					} else {
						log.WarningContextf(ctx, "[AICode] Experience %q has unsupported thinking level %v; leaving thinking_level unset.", exp.GetName(), lvl)
					}
				}
			}
		}
		if len(m.GetAgySupportedMimeTypes()) > 0 {
			d.SupportedMimeTypes = make(map[string]bool, len(m.GetAgySupportedMimeTypes()))
			for _, mt := range m.GetAgySupportedMimeTypes() {
				d.SupportedMimeTypes[mt] = true
				if strings.HasPrefix(mt, "image/") {
					d.SupportsImages = true
				}
				if strings.HasPrefix(mt, "video/") {
					d.SupportsVideo = true
				}
				if mt == "application/pdf" {
					d.SupportsPdf = true
				}
			}
		}
	}
	if tags := sc.GetTags(); len(tags) > 0 && tags[0] != nil {
		d.TagTitle = tags[0].GetTitle()
		d.TagDescription = tags[0].GetDescription()
	}
	return exp.GetName(), d, true
}

// aicodeModelExperiments adapts AICode per-experience model experiment values to CCPA ModelExperiments.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.aicodeModelExperiments @0x142d44c80 pclntab_size=992 conf=high
func aicodeModelExperiments(src map[string]*aicodemgmtpb.FetchConfigResponse_Experience_ExperienceSurfaceConfig_ModelExperimentValue) *predpb.ModelExperiments {
	if len(src) == 0 {
		return nil
	}
	out := make(map[string]*predpb.ExperimentValue, len(src))
	for k, v := range src {
		if v == nil {
			continue
		}
		switch val := v.Value.(type) {
		case *aicodemgmtpb.FetchConfigResponse_Experience_ExperienceSurfaceConfig_ModelExperimentValue_BoolValue:
			out[k] = &predpb.ExperimentValue{Value: &predpb.ExperimentValue_BoolValue{BoolValue: val.BoolValue}}
		case *aicodemgmtpb.FetchConfigResponse_Experience_ExperienceSurfaceConfig_ModelExperimentValue_FloatValue:
			out[k] = &predpb.ExperimentValue{Value: &predpb.ExperimentValue_FloatValue{FloatValue: val.FloatValue}}
		case *aicodemgmtpb.FetchConfigResponse_Experience_ExperienceSurfaceConfig_ModelExperimentValue_IntValue:
			out[k] = &predpb.ExperimentValue{Value: &predpb.ExperimentValue_IntValue{IntValue: val.IntValue}}
		case *aicodemgmtpb.FetchConfigResponse_Experience_ExperienceSurfaceConfig_ModelExperimentValue_StringValue:
			out[k] = &predpb.ExperimentValue{Value: &predpb.ExperimentValue_StringValue{StringValue: val.StringValue}}
		}
	}
	if len(out) == 0 {
		return nil
	}
	return &predpb.ModelExperiments{Experiments: out}
}

// fetchAvailableModelsFromBAIC fetches GET <BAIC>/fetchConfig?entitlement.userTier=... and converts
// the enterprise config into FetchAvailableModelsResponse.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).fetchAvailableModelsFromBAIC @0x142d64ba0 pclntab_size=1088 conf=high
func (c *CodeAssistClient) fetchAvailableModelsFromBAIC(ctx context.Context) (*predpb.FetchAvailableModelsResponse, error) {
	if err := c.checkBAICAdminControlsApplicable(ctx); err != nil {
		return nil, err
	}
	ent, err := c.AuthProvider.GetEntitlement(ctx)
	if err != nil {
		return nil, fmt.Errorf("failed to get entitlement: %w", err)
	}
	var params map[string]string
	if ent != nil && ent.UserTier != "" {
		params = map[string]string{"entitlement.userTier": ent.UserTier}
	}
	targetURL, err := c.getBusinessAICodeResourceURL(ctx, "fetchConfig", params)
	if err != nil {
		return nil, fmt.Errorf("failed to construct BAIC FetchConfig URL: %w", err)
	}
	cfgResp := &baicmgmtpb.FetchConfigResponse{}
	if err := doGetAndUnmarshal(ctx, c, targetURL, cfgResp); err != nil {
		c.invalidateLicenseIfRevoked(err)
		return nil, fmt.Errorf("failed to fetch BAIC config for models: %w", err)
	}
	return convertBAICFetchConfigToAvailableModels(cfgResp), nil
}

// convertBAICFetchConfigToAvailableModels converts a BAIC FetchConfigResponse into a CCPA
// FetchAvailableModelsResponse.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.convertBAICFetchConfigToAvailableModels @0x142d64fe0 pclntab_size=1920 conf=high
func convertBAICFetchConfigToAvailableModels(cfg *baicmgmtpb.FetchConfigResponse) *predpb.FetchAvailableModelsResponse {
	out := &predpb.FetchAvailableModelsResponse{
		Models: make(map[string]*predpb.ModelDetails),
	}
	if cfg == nil {
		return out
	}
	var orderedIDs []string
	for _, exp := range cfg.GetAvailableExperiences() {
		if exp == nil || exp.GetName() == "" {
			continue
		}
		m := exp.GetModel()
		rawID := m.GetCanonicalModelId()
		if rawID == "" {
			rawID = exp.GetName()
		}
		details := geminimodels.MapModel(rawID, "", "")
		if details == nil {
			details = &predpb.ModelDetails{}
		}
		if dn := m.GetDisplayName(); dn != "" {
			details.DisplayName = dn
		}
		if details.DisplayName == "" {
			details.DisplayName = exp.GetName()
		}
		if limit := m.GetInputTokenLimit(); limit > 0 {
			details.MaxTokens = limit
		}
		if limit := m.GetOutputTokenLimit(); limit > 0 {
			details.MaxOutputTokens = limit
		}
		lower := strings.ToLower(rawID)
		if strings.Contains(lower, "claude") {
			details.ModelProvider = commonpb.ModelProvider_MODEL_PROVIDER_ANTHROPIC
		} else if strings.Contains(lower, "gpt") {
			details.ModelProvider = commonpb.ModelProvider_MODEL_PROVIDER_OPENAI
		}
		if sc := exp.GetSurfaceConfig(); sc != nil {
			details.Disabled = sc.GetDisabled()
			if enumVal, ok := commonpb.Model_value[sc.GetClientModelEnumName()]; ok && commonpb.Model(enumVal) != commonpb.Model_MODEL_UNSPECIFIED {
				details.Model = commonpb.Model(enumVal)
			}
			if tags := sc.GetTags(); len(tags) > 0 && tags[0] != nil {
				details.TagTitle = tags[0].GetTitle()
				details.TagDescription = tags[0].GetDescription()
			}
		}
		out.Models[exp.GetName()] = details
		orderedIDs = append(orderedIDs, exp.GetName())
	}
	if len(orderedIDs) > 0 {
		out.DefaultAgentModelId = orderedIDs[0]
		out.AgentModelSorts = []*predpb.ModelSort{
			{
				DisplayName: "Recommended",
				Groups:      []*predpb.ModelGroup{{ModelIds: orderedIDs}},
			},
		}
	}
	return out
}

// buildDefaultAvailableModels builds the fallback model catalog for Vertex PayGo / static catalogs.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.buildDefaultAvailableModels @0x142d83880 pclntab_size=2208 conf=high
func buildDefaultAvailableModels(base *predpb.FetchAvailableModelsResponse) *predpb.FetchAvailableModelsResponse {
	if base != nil && len(base.GetModels()) > 0 {
		out := proto.Clone(base).(*predpb.FetchAvailableModelsResponse)
		if len(out.ImageGenerationModelIds) == 0 {
			out.ImageGenerationModelIds = []string{"gemini-3-pro-image"}
		}
		if len(out.WebSearchModelIds) == 0 {
			out.WebSearchModelIds = []string{"gemini-3.1-flash-lite-preview"}
		}
		if len(out.CommitMessageModelIds) == 0 {
			out.CommitMessageModelIds = []string{"gemini-3.1-flash-lite-preview"}
		}
		if out.TieredModelIds == nil {
			out.TieredModelIds = &predpb.TieredModelConfig{
				FlashLite: []string{"gemini-3.1-flash-lite-preview"},
				Flash:     []string{"gemini-3.7-flash-medium"},
				Pro:       []string{"gemini-3.1-pro-low-thinking"},
			}
		}
		if len(out.AgentModelSorts) == 0 {
			ids := make([]string, 0, len(out.Models))
			for id := range out.Models {
				ids = append(ids, id)
			}
			sort.Strings(ids)
			out.AgentModelSorts = []*predpb.ModelSort{
				{DisplayName: "Recommended", Groups: []*predpb.ModelGroup{{ModelIds: ids}}},
			}
		}
		return out
	}
	return geminimodels.Catalog()
}

// isBAICFetchConfigEnabled reports whether AGY_USE_BAIC_FETCH_CONFIG enables BAIC FetchConfig.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.isBAICFetchConfigEnabled @0x142d84120 pclntab_size=128 conf=high
func isBAICFetchConfigEnabled() bool {
	v := strings.ToLower(strings.TrimSpace(os.Getenv("AGY_USE_BAIC_FETCH_CONFIG")))
	return v == "1" || v == "true" || v == "yes"
}

// fetchAvailableModels fetches served models and optionally synthesizes orchestrator models.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).fetchAvailableModels @0x142d841a0 pclntab_size=352 conf=high
func (c *CodeAssistClient) fetchAvailableModels(ctx context.Context) (*predpb.FetchAvailableModelsResponse, error) {
	resp, err := c.fetchServedModels(ctx)
	if err != nil {
		return nil, err
	}
	mode, _ := c.AuthProvider.ResolveAuthMode(ctx)
	if mode != AuthModeBusinessLicensedEnterprise && mode != AuthModeBusinessAgentPlatformPayGo && c.orchestratorSynthesized.Load() {
		synthesizeOrchestratorModels(resp)
	}
	return resp, nil
}

// fetchServedModels selects the model catalog source based on AuthMode (Gateway, API key, PayGo,
// BAIC enterprise, or CCPA) and returns FetchAvailableModelsResponse.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).fetchServedModels @0x142d84300 pclntab_size=1824 conf=high
func (c *CodeAssistClient) fetchServedModels(ctx context.Context) (*predpb.FetchAvailableModelsResponse, error) {
	if c.AuthProvider == nil {
		return &predpb.FetchAvailableModelsResponse{}, nil
	}
	mode, err := c.AuthProvider.ResolveAuthMode(ctx)
	if err != nil {
		return nil, err
	}
	switch mode {
	case AuthModeUnspecified:
		log.InfoContextf(ctx, "Auth mode is unspecified, skipping fetchAvailableModels and returning empty response")
		return &predpb.FetchAvailableModelsResponse{}, nil
	case AuthModeGeminiAPIKey:
		return buildDefaultAvailableModels(geminimodels.Catalog()), nil
	case AuthModeGateway:
		if provider, ok := c.AuthProvider.(ModelCatalogProvider); ok {
			return provider.GetModelCatalog(ctx)
		}
		return nil, fmt.Errorf("gateway auth provider %T does not provide a model catalog", c.AuthProvider)
	case AuthModeBusinessAgentPlatformPayGo:
		base := buildDefaultAvailableModels(geminimodels.Catalog())
		c.filterUnavailableVertex3PModels(ctx, base)
		return base, nil
	case AuthModeBusinessLicensedEnterprise:
		if isBAICFetchConfigEnabled() && c.IsBusinessLicensed(ctx) {
			return c.fetchAvailableModelsFromBAIC(ctx)
		}
	}

	project, err := c.getCAICProject(ctx)
	if err != nil {
		return nil, err
	}
	req := &predpb.FetchAvailableModelsRequest{
		Project: project,
	}
	reqCtx := context.WithValue(ctx, suppressHTTPErrorReportKey{}, true)
	start := time.Now()
	resp := &predpb.FetchAvailableModelsResponse{}
	err = doRequestAndUnmarshal(reqCtx, c, "fetchAvailableModels", req, resp)
	latency := time.Since(start)
	if err != nil {
		c.invalidateLicenseIfRevoked(err)
		return nil, err
	}
	c.lastPureCCPAModels.Store(&ccpaModelsSnapshot{
		resp:      resp,
		latency:   latency,
		fetchedAt: time.Now(),
		epoch:     c.CredentialEpoch(),
	})
	return resp, nil
}

// GetFetchAvailableModelsResponse returns the cached or freshly fetched FetchAvailableModelsResponse.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GetFetchAvailableModelsResponse @0x142d84a20 pclntab_size=192 conf=high
func (c *CodeAssistClient) GetFetchAvailableModelsResponse(ctx context.Context, forceRefresh bool) (*predpb.FetchAvailableModelsResponse, error) {
	if forceRefresh {
		c.vertex3PProbeCache.Clear()
		c.availableModelsCache.ClearAndRefresh()
	}
	return c.availableModelsCache.Get(ctx)
}

// modelDetailsToClientModelConfig converts a backend ModelDetails entry into UI ClientModelConfig.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.modelDetailsToClientModelConfig @0x142d84ae0 pclntab_size=1408 conf=high
func modelDetailsToClientModelConfig(modelID string, d *predpb.ModelDetails) *commonpb.ClientModelConfig {
	if d == nil {
		return &commonpb.ClientModelConfig{ModelId: modelID}
	}
	cfg := &commonpb.ClientModelConfig{
		Label:                      d.GetDisplayName(),
		ModelOrAlias:               &commonpb.ModelOrAlias{Choice: &commonpb.ModelOrAlias_Model{Model: d.GetModel()}},
		Disabled:                   d.GetDisabled(),
		SupportsImages:             d.GetSupportsImages(),
		BetaWarningMessage:         d.GetBetaWarningMessage(),
		IsBeta:                     d.GetBeta(),
		Provider:                   d.GetModelProvider(),
		IsRecommended:              d.GetRecommended(),
		Description:                d.GetDescription(),
		TagTitle:                   d.GetTagTitle(),
		TagDescription:             d.GetTagDescription(),
		SupportsThoughtCirculation: d.GetSupportsThoughtCirculation(),
		ModelUrl:                   d.GetModelUrl(),
		ModelId:                    modelID,
	}
	if q := d.GetQuotaInfo(); q != nil {
		cfg.QuotaInfo = &commonpb.QuotaInfo{
			RemainingFraction: q.GetRemainingFraction(),
			ResetTime:         q.GetResetTime(),
		}
	}
	if len(d.GetSupportedMimeTypes()) > 0 {
		cfg.SupportedMimeTypes = make(map[string]bool, len(d.GetSupportedMimeTypes()))
		for k, v := range d.GetSupportedMimeTypes() {
			cfg.SupportedMimeTypes[k] = v
		}
	}
	if d.GetIconDetails() != nil {
		cfg.IconDetails = proto.Clone(d.GetIconDetails()).(*commonpb.IconDetails)
	}
	return cfg
}

// modelSortToClientModelSort converts a backend ModelSort into a UI ClientModelSort.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.modelSortToClientModelSort @0x142d85060 pclntab_size=960 conf=high
func modelSortToClientModelSort(s *predpb.ModelSort, models map[string]*predpb.ModelDetails) *commonpb.ClientModelSort {
	if s == nil {
		return nil
	}
	out := &commonpb.ClientModelSort{
		Name: s.GetDisplayName(),
	}
	for _, g := range s.GetGroups() {
		if g == nil {
			continue
		}
		cg := &commonpb.ClientModelGroup{
			GroupName: g.GetDisplayName(),
		}
		for _, id := range g.GetModelIds() {
			if d, ok := models[id]; ok && d != nil {
				cg.ModelLabels = append(cg.ModelLabels, d.GetDisplayName())
			}
		}
		if len(cg.ModelLabels) > 0 {
			out.Groups = append(out.Groups, cg)
		}
	}
	return out
}

// convertGroupedModels converts backend GroupedModels variants into codeium_common ModelVariantList entries.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.convertGroupedModels @0x142d85420 pclntab_size=864 conf=high
func convertGroupedModels(src map[string]*predpb.ModelVariantList) map[string]*commonpb.ModelVariantList {
	if len(src) == 0 {
		return nil
	}
	out := make(map[string]*commonpb.ModelVariantList, len(src))
	for k, v := range src {
		if v == nil {
			continue
		}
		vl := &commonpb.ModelVariantList{
			DisplayName:           v.GetDisplayName(),
			DefaultThinkingSuffix: v.GetDefaultThinkingSuffix(),
		}
		for _, lvl := range v.GetSupportedThinkingLevels() {
			if lvl == nil {
				continue
			}
			vl.SupportedThinkingLevels = append(vl.SupportedThinkingLevels, &commonpb.SupportedThinkingLevel{
				ThinkingSuffix:      lvl.GetThinkingSuffix(),
				ThinkingDisplayName: lvl.GetThinkingDisplayName(),
			})
		}
		out[k] = vl
	}
	return out
}

// GetDeprecatedModelReroute resolves a deprecated model enum to its replacement enum if configured.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GetDeprecatedModelReroute @0x142d85780 pclntab_size=288 conf=high
func (c *CodeAssistClient) GetDeprecatedModelReroute(ctx context.Context, model commonpb.Model) (commonpb.Model, error) {
	resp, err := c.availableModelsCache.Get(ctx)
	if err != nil {
		return commonpb.Model_MODEL_UNSPECIFIED, err
	}
	for _, info := range resp.GetDeprecatedModelIds() {
		if info != nil && info.GetOldModelEnum() == model {
			return info.GetNewModelEnum(), nil
		}
	}
	return commonpb.Model_MODEL_UNSPECIFIED, nil
}

// GetCommandModelConfigs returns the ClientModelConfigs for configured command models.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GetCommandModelConfigs @0x142d858a0 pclntab_size=544 conf=high
func (c *CodeAssistClient) GetCommandModelConfigs(ctx context.Context, _ *lspb.GetCommandModelConfigsRequest) (*lspb.GetCommandModelConfigsResponse, error) {
	resp, err := c.availableModelsCache.Get(ctx)
	if err != nil {
		return nil, err
	}
	configs := make([]*commonpb.ClientModelConfig, 0, len(resp.GetCommandModelIds()))
	for _, id := range resp.GetCommandModelIds() {
		if d, ok := resp.GetModels()[id]; ok && d != nil {
			configs = append(configs, modelDetailsToClientModelConfig(id, d))
		}
	}
	return &lspb.GetCommandModelConfigsResponse{ClientModelConfigs: configs}, nil
}

// getImageGenerationModelID returns the first configured image generation model ID.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).getImageGenerationModelID @0x142d85ac0 pclntab_size=224 conf=high
func (c *CodeAssistClient) getImageGenerationModelID(ctx context.Context) (string, error) {
	resp, err := c.availableModelsCache.Get(ctx)
	if err != nil {
		return "", err
	}
	if ids := resp.GetImageGenerationModelIds(); len(ids) > 0 {
		return ids[0], nil
	}
	return "", errors.New("no image generation models available")
}

// getWebSearchModelID returns the first configured web search model ID.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).getWebSearchModelID @0x142d85ba0 pclntab_size=224 conf=high
func (c *CodeAssistClient) getWebSearchModelID(ctx context.Context) (string, error) {
	resp, err := c.availableModelsCache.Get(ctx)
	if err != nil {
		return "", err
	}
	if ids := resp.GetWebSearchModelIds(); len(ids) > 0 {
		return ids[0], nil
	}
	return "", errors.New("no web search models available")
}

// getFlashTierModel returns the first configured flash-tier model enum.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).getFlashTierModel @0x142d85c80 pclntab_size=288 conf=high
func (c *CodeAssistClient) getFlashTierModel(ctx context.Context) (commonpb.Model, error) {
	resp, err := c.availableModelsCache.Get(ctx)
	if err != nil {
		return commonpb.Model_MODEL_UNSPECIFIED, err
	}
	for _, id := range resp.GetTieredModelIds().GetFlash() {
		if d, ok := resp.GetModels()[id]; ok && d != nil && d.GetModel() != commonpb.Model_MODEL_UNSPECIFIED {
			return d.GetModel(), nil
		}
	}
	return commonpb.Model_MODEL_UNSPECIFIED, errors.New("no flash tier model available")
}

// getModelInfoByModelId looks up a ModelInfo by its ModelName string.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).getModelInfoByModelId @0x142d85da0 pclntab_size=416 conf=high
func (c *CodeAssistClient) getModelInfoByModelId(ctx context.Context, modelID string) (*commonpb.ModelInfo, error) {
	infos, err := c.GetModelInfos(ctx)
	if err != nil {
		return nil, err
	}
	for _, info := range infos {
		if info != nil && info.GetModelName() == modelID {
			return info, nil
		}
	}
	return nil, fmt.Errorf("model %s not found", modelID)
}

// GetCommitMessageModelEnum returns the Model enum for the first configured commit-message model.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GetCommitMessageModelEnum @0x142d85f40 pclntab_size=320 conf=high
func (c *CodeAssistClient) GetCommitMessageModelEnum(ctx context.Context) (commonpb.Model, error) {
	resp, err := c.availableModelsCache.Get(ctx)
	if err != nil {
		return commonpb.Model_MODEL_UNSPECIFIED, err
	}
	ids := resp.GetCommitMessageModelIds()
	if len(ids) == 0 {
		return commonpb.Model_MODEL_UNSPECIFIED, errors.New("no commit message models available")
	}
	d, ok := resp.GetModels()[ids[0]]
	if !ok || d == nil {
		return commonpb.Model_MODEL_UNSPECIFIED, errors.New("commit message model not found in model details")
	}
	return d.GetModel(), nil
}

// getModelCatalog builds and memoizes a model_config.Catalog for the latest FetchAvailableModelsResponse.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).getModelCatalog @0x142d86080 pclntab_size=1536 conf=high
func (c *CodeAssistClient) getModelCatalog(ctx context.Context) (model_config.Catalog, error) {
	c.modelCatalogMu.Lock()
	if c.modelCatalog != nil && c.modelCatalogResp == nil {
		cat := c.modelCatalog
		c.modelCatalogMu.Unlock()
		return cat, nil
	}
	c.modelCatalogMu.Unlock()

	resp, err := c.availableModelsCache.Get(ctx)
	if err != nil {
		return nil, err
	}
	c.modelCatalogMu.Lock()
	defer c.modelCatalogMu.Unlock()
	if c.modelCatalog != nil && c.modelCatalogResp == resp {
		return c.modelCatalog, nil
	}
	models := resp.GetModels()
	keys := make([]string, 0, len(models))
	for k := range models {
		keys = append(keys, k)
	}
	sort.Strings(keys)
	infos := make([]*commonpb.ModelInfo, 0, len(keys))
	for _, k := range keys {
		infos = append(infos, model_config.ModelDetailsToModelInfo(k, models[k]))
	}
	cat := model_config.NewLegacyStaticCatalog(infos)
	c.modelCatalogResp = resp
	c.modelCatalog = cat
	return cat, nil
}

// GetModelInfos returns the sorted slice of ModelInfo entries from the active catalog.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GetModelInfos @0x142d86680 pclntab_size=128 conf=high
func (c *CodeAssistClient) GetModelInfos(ctx context.Context) ([]*commonpb.ModelInfo, error) {
	cat, err := c.getModelCatalog(ctx)
	if err != nil {
		return nil, err
	}
	return cat.GetModelInfos()
}

// processModelSorts converts backend ModelSorts into UI ClientModelConfigs and ClientModelSorts,
// enriching each model with context window options from its model experiments.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.processModelSorts @0x142d86700 pclntab_size=1760 conf=high
func processModelSorts(
	ctx context.Context,
	sorts []*predpb.ModelSort,
	models map[string]*predpb.ModelDetails,
	sharedExperiments map[string]*predpb.ModelExperiments,
) ([]*commonpb.ClientModelConfig, []*commonpb.ClientModelSort) {
	seen := make(map[string]bool)
	var configs []*commonpb.ClientModelConfig
	var clientSorts []*commonpb.ClientModelSort
	for _, s := range sorts {
		if s == nil {
			continue
		}
		for _, g := range s.GetGroups() {
			if g == nil {
				continue
			}
			for _, id := range g.GetModelIds() {
				if seen[id] {
					continue
				}
				seen[id] = true
				d, ok := models[id]
				if !ok || d == nil {
					log.WarningContextf(ctx, "Model %s not found in available models", id)
					continue
				}
				cfg := modelDetailsToClientModelConfig(id, d)
				exps := model_config.ModelExperiments(d, sharedExperiments)
				cfg.ContextWindowOptions = model_config.ContextWindowOptions(exps)
				configs = append(configs, cfg)
			}
		}
		if cs := modelSortToClientModelSort(s, models); cs != nil {
			clientSorts = append(clientSorts, cs)
		}
	}
	return configs, clientSorts
}

// GetCascadeModelConfigData builds the UI CascadeModelConfigData from availableModelsCache.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GetCascadeModelConfigData @0x142d86de0 pclntab_size=1216 conf=high
func (c *CodeAssistClient) GetCascadeModelConfigData(ctx context.Context) (*commonpb.CascadeModelConfigData, error) {
	resp, err := c.availableModelsCache.Get(ctx)
	if err != nil {
		return nil, err
	}
	agentConfigs, agentSorts := processModelSorts(ctx, resp.GetAgentModelSorts(), resp.GetModels(), resp.GetSharedModelExperiments())
	battleConfigs, battleSorts := processModelSorts(ctx, resp.GetBattleModeModelSorts(), resp.GetModels(), resp.GetSharedModelExperiments())
	data := &commonpb.CascadeModelConfigData{
		ClientModelConfigs:     agentConfigs,
		ClientModelSorts:       agentSorts,
		BattleModeModelConfigs: battleConfigs,
		BattleModeModelSorts:   battleSorts,
		GroupedModels:          convertGroupedModels(resp.GetGroupedModels()),
	}
	if defID := resp.GetDefaultAgentModelId(); defID != "" {
		if d, ok := resp.GetModels()[defID]; ok && d != nil {
			data.DefaultOverrideModelConfig = &commonpb.DefaultOverrideModelConfig{
				ModelOrAlias: &commonpb.ModelOrAlias{Choice: &commonpb.ModelOrAlias_Model{Model: d.GetModel()}},
			}
		}
	}
	return data, nil
}

// GetRemoteCascadeModelConfigData filters local CascadeModelConfigData to models supported by remote agents.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GetRemoteCascadeModelConfigData @0x142d872a0 pclntab_size=352 conf=high
func (c *CodeAssistClient) GetRemoteCascadeModelConfigData(ctx context.Context) (*commonpb.CascadeModelConfigData, error) {
	local, err := c.GetCascadeModelConfigData(ctx)
	if err != nil {
		return nil, err
	}
	remoteModels, err := c.ListRemoteAgentModels(ctx)
	if err != nil {
		log.WarningContextf(ctx, "Listing remote agent models failed, keeping local model catalog: %v", err)
		return local, nil
	}
	return filterRemoteCascadeModelConfigData(local, remoteModels), nil
}

// filterRemoteCascadeModelConfigData restricts local CascadeModelConfigData to remote-available models.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.filterRemoteCascadeModelConfigData @0x142d87400 pclntab_size=1344 conf=high
func filterRemoteCascadeModelConfigData(local *commonpb.CascadeModelConfigData, remote []*RemoteAgentModelOption) *commonpb.CascadeModelConfigData {
	if local == nil || len(remote) == 0 {
		return local
	}
	allowed := make(map[commonpb.Model]bool, len(remote))
	var defaultRemote commonpb.Model
	for _, r := range remote {
		if r == nil {
			continue
		}
		allowed[r.Model] = true
		if r.IsDefault && defaultRemote == commonpb.Model_MODEL_UNSPECIFIED {
			defaultRemote = r.Model
		}
	}
	out := proto.Clone(local).(*commonpb.CascadeModelConfigData)
	keptLabels := make(map[string]bool)
	var filteredConfigs []*commonpb.ClientModelConfig
	for _, cfg := range out.ClientModelConfigs {
		if cfg == nil {
			continue
		}
		if allowed[cfg.GetModelOrAlias().GetModel()] {
			filteredConfigs = append(filteredConfigs, cfg)
			keptLabels[cfg.GetLabel()] = true
		}
	}
	out.ClientModelConfigs = filteredConfigs
	for _, s := range out.ClientModelSorts {
		if s == nil {
			continue
		}
		for _, g := range s.Groups {
			if g == nil {
				continue
			}
			var labels []string
			for _, l := range g.ModelLabels {
				if keptLabels[l] {
					labels = append(labels, l)
				}
			}
			g.ModelLabels = labels
		}
	}
	if defaultRemote != commonpb.Model_MODEL_UNSPECIFIED {
		out.DefaultOverrideModelConfig = &commonpb.DefaultOverrideModelConfig{
			ModelOrAlias: &commonpb.ModelOrAlias{Choice: &commonpb.ModelOrAlias_Model{Model: defaultRemote}},
		}
	}
	return out
}

// FetchAvailableModels returns the cached FetchAvailableModelsResponse.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).FetchAvailableModels @0x142d87940 pclntab_size=96 conf=high
func (c *CodeAssistClient) FetchAvailableModels(ctx context.Context) (*predpb.FetchAvailableModelsResponse, error) {
	return c.availableModelsCache.Get(ctx)
}

// synthesizeOrchestratorModels adds a synthetic Gemini 4 Hydrogen (Orchestrator) model entry when
// orchestrator and worker base models are present in the catalog.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.synthesizeOrchestratorModels @0x142d879a0 pclntab_size=2048 conf=high
func synthesizeOrchestratorModels(resp *predpb.FetchAvailableModelsResponse) {
	if resp == nil || len(resp.Models) == 0 {
		return
	}
	if _, exists := resp.Models["gemini-pro-orchestrator"]; exists {
		return
	}
	if _, hasWorker := resp.Models["gemini-flash-worker-agy"]; !hasWorker {
		return
	}
	base := resp.Models["gemini-4-hydrogen-high"]
	if base == nil {
		base = resp.Models["gemini-4-carbon-high"]
	}
	if base == nil {
		return
	}
	synth := proto.Clone(base).(*predpb.ModelDetails)
	synth.DisplayName = "Gemini 4 Hydrogen (Orchestrator)"
	synth.TagTitle = "New"
	if synth.ModelExperiments == nil {
		synth.ModelExperiments = &predpb.ModelExperiments{
			Experiments: make(map[string]*predpb.ExperimentValue),
		}
	} else if synth.ModelExperiments.Experiments == nil {
		synth.ModelExperiments.Experiments = make(map[string]*predpb.ExperimentValue)
	}
	synth.ModelExperiments.Experiments["plan-execute-config"] = &predpb.ExperimentValue{
		Value: &predpb.ExperimentValue_StringValue{
			StringValue: `{"executionModel": "MODEL_PLACEHOLDER_M669"}`,
		},
	}
	resp.Models["gemini-pro-orchestrator"] = synth
}

// fetchRemoteAgentModels populates remoteAgentModelsCache via ListRemoteAgentAvailableModels.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).fetchRemoteAgentModels @0x142d8f960 pclntab_size=640 conf=high
func (c *CodeAssistClient) fetchRemoteAgentModels(ctx context.Context) ([]*RemoteAgentModelOption, error) {
	resp, err := c.ListRemoteAgentAvailableModels(ctx, "")
	if err != nil {
		return nil, err
	}
	out := make([]*RemoteAgentModelOption, 0, len(resp.GetModels()))
	for _, m := range resp.GetModels() {
		if m == nil {
			continue
		}
		out = append(out, &RemoteAgentModelOption{
			Model:       m.GetModel(),
			DisplayName: m.GetDisplayName(),
			Description: m.GetDescription(),
			IsDefault:   m.GetIsDefault(),
		})
	}
	return out, nil
}

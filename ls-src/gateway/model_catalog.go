package gateway

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"hash/crc32"
	"io"
	"net/http"
	"net/url"
	"slices"
	"strings"
	"time"

	v1internal_prediction_service_go_proto "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	codeium_common_go_proto "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/internal/shim/log"
)

const (
	catalogRequestTimeout     = 15 * time.Second
	maxCatalogResponseBytes   = 10 << 20 // 10 MiB (0xa00000)
	maxGatewayDiscoveryPages  = 5
	maxCustomPlaceholderSlots = 32
	customPlaceholderBase     = codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M334 // 1334 (0x536)
)

// openAIModelEntry matches gateway.openAIModelEntry (size=56).
type openAIModelEntry struct {
	ID      string `json:"id"`
	Object  string `json:"object"`
	Created int64  `json:"created"`
	OwnedBy string `json:"owned_by"`
}

// openAIModelListResponse matches gateway.openAIModelListResponse (size=40).
type openAIModelListResponse struct {
	Object string             `json:"object"`
	Data   []openAIModelEntry `json:"data"`
}

// vertexModelEntry matches gateway.vertexModelEntry (size=96).
type vertexModelEntry struct {
	Name                       string   `json:"name"`
	DisplayName                string   `json:"displayName,omitempty"`
	Description                string   `json:"description,omitempty"`
	InputTokenLimit            int64    `json:"inputTokenLimit,omitempty"`
	OutputTokenLimit           int64    `json:"outputTokenLimit,omitempty"`
	SupportedGenerationMethods []string `json:"supportedGenerationMethods,omitempty"`
	Thinking                   *bool    `json:"thinking,omitempty"`
}

// vertexModelListResponse matches gateway.vertexModelListResponse (size=40).
type vertexModelListResponse struct {
	Models        []vertexModelEntry `json:"models"`
	NextPageToken string             `json:"nextPageToken,omitempty"`
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).GetModelCatalog @0x143997380 pclntab_size=2528 conf=high
func (p *AuthProvider) GetModelCatalog(ctx context.Context) (*v1internal_prediction_service_go_proto.FetchAvailableModelsResponse, error) {
	settings := p.AdminSettings()
	var wireProtocol string
	if p != nil {
		wireProtocol = p.GetWireProtocol()
	}

	// Tier 1: Inline models.list
	if settings != nil && settings.Models != nil && len(settings.Models.List) > 0 {
		log.InfoContextf(ctx, "[ModelConfig] Resolving models from Tier 1 (Inline models.list)")
		entries := withFamilyDefaults(settings.Models.List)
		resp, err := buildResponseFromAdminModelList(entries, settings.Models.DefaultModelID, wireProtocol)
		if err == nil && resp != nil {
			applyConfiguredModelTiers(resp, settings, wireProtocol)
			return resp, nil
		}
		log.WarningContextf(ctx, "[ModelConfig] Tier 1 models.list parse failed: %v. Falling back to next tier.", err)
	}

	if err := ctx.Err(); err != nil {
		return nil, err
	}

	// Tier 2: Remote catalog listSource
	if settings != nil && settings.Models != nil && settings.Models.ListSource != "" {
		log.InfoContextf(ctx, "[ModelConfig] Resolving models from Tier 2 (Remote catalog listSource: %s)", redactURL(settings.Models.ListSource))
		resp, err := p.fetchRemoteModelCatalog(ctx, settings.Models.ListSource, settings.Models.DefaultModelID, wireProtocol)
		if err == nil && resp != nil && len(resp.Models) > 0 {
			applyConfiguredModelTiers(resp, settings, wireProtocol)
			p.setLastDiscoveredCatalog(resp)
			return resp, nil
		}
		log.WarningContextf(ctx, "[ModelConfig] Tier 2 remote catalog fetch failed: %v. Falling back to Tier 3.", err)
	}

	if err := ctx.Err(); err != nil {
		return nil, err
	}

	// Tier 3: Gateway discovery
	gatewayURL := p.GetEndpointURL(ctx)
	if gatewayURL == "" && settings != nil && settings.Gateway != nil {
		gatewayURL = NormalizeGatewayBaseURLFn(settings.Gateway.URL)
	}
	var defaultModelID string
	if settings != nil && settings.Models != nil {
		defaultModelID = settings.Models.DefaultModelID
	}
	if gatewayURL != "" {
		log.InfoContextf(ctx, "[ModelConfig] Resolving models from Tier 3 (Gateway discovery at %s, wireProtocol: %s)", gatewayURL, wireProtocol)
		resp, err := p.fetchGatewayDiscoveredModels(ctx, gatewayURL, wireProtocol, defaultModelID)
		if err == nil && resp != nil && len(resp.Models) > 0 {
			applyConfiguredModelTiers(resp, settings, wireProtocol)
			p.setLastDiscoveredCatalog(resp)
			return resp, nil
		}
		log.WarningContextf(ctx, "[ModelConfig] Tier 3 gateway discovery failed: %v. Falling back to Tier 4.", err)
	}

	if err := ctx.Err(); err != nil {
		return nil, err
	}

	if cached := p.getLastDiscoveredCatalog(); cached != nil && len(cached.Models) > 0 {
		log.WarningContextf(ctx, "[ModelConfig] Remote/gateway model discovery failed; serving last successfully discovered catalog (%d models)", len(cached.Models))
		return cached, nil
	}

	// Tier 4: Built-in default catalog fallback
	log.InfoContextf(ctx, "[ModelConfig] Resolving models from Tier 4 (Built-in default catalog fallback)")
	resp, err := buildDefaultGatewayCatalog(defaultModelID, wireProtocol)
	if err == nil && resp != nil {
		applyConfiguredModelTiers(resp, settings, wireProtocol)
	}
	return resp, err
}

// orig: google3/third_party/jetski/gateway/gateway.applyConfiguredModelTiers @0x143997d60 pclntab_size=1024 conf=high
func applyConfiguredModelTiers(resp *v1internal_prediction_service_go_proto.FetchAvailableModelsResponse, settings *AdminSettings, wireProtocol string) {
	if resp == nil || settings == nil || settings.Models == nil {
		return
	}
	ensureConfiguredModelsInCatalog(resp, settings.Models, wireProtocol)

	if settings.Models.Tiers != nil {
		if resp.TieredModelIds == nil {
			resp.TieredModelIds = &v1internal_prediction_service_go_proto.TieredModelConfig{}
		}
		settings.Models.Tiers.ApplyToProto(resp.TieredModelIds)
	}

	if settings.Models.Tiers != nil && len(settings.Models.Tiers.FlashLite) > 0 {
		fl := settings.Models.Tiers.FlashLite
		resp.CommandModelIds = slices.Clone(fl)
		resp.CommitMessageModelIds = slices.Clone(fl)
		resp.WebSearchModelIds = slices.Clone(fl)
		resp.MqueryModelIds = slices.Clone(fl)
	}
}

// orig: google3/third_party/jetski/gateway/gateway.ensureConfiguredModelsInCatalog @0x143998160 pclntab_size=2144 conf=high
func ensureConfiguredModelsInCatalog(resp *v1internal_prediction_service_go_proto.FetchAvailableModelsResponse, modelsCfg *ModelsConfig, wireProtocol string) {
	if resp == nil || modelsCfg == nil {
		return
	}

	var configuredIDs []string
	if modelsCfg.DefaultModelID != "" {
		configuredIDs = append(configuredIDs, modelsCfg.DefaultModelID)
	}
	if modelsCfg.Tiers != nil {
		configuredIDs = append(configuredIDs, modelsCfg.Tiers.Flash...)
		configuredIDs = append(configuredIDs, modelsCfg.Tiers.Pro...)
		configuredIDs = append(configuredIDs, modelsCfg.Tiers.FlashLite...)
	}
	if len(configuredIDs) == 0 {
		return
	}

	if resp.Models == nil {
		resp.Models = make(map[string]*v1internal_prediction_service_go_proto.ModelDetails, len(configuredIDs))
	}

	usedModels := make(map[codeium_common_go_proto.Model]bool, len(resp.Models))
	for _, d := range resp.Models {
		if d != nil {
			usedModels[d.Model] = true
		}
	}

	for _, rawID := range configuredIDs {
		id := CanonicalModelIDFn(rawID)
		if id == "" || resp.Models[id] != nil {
			continue
		}

		entry := ModelEntry{ModelID: id}
		if findKnownModelInfo(id) == nil {
			HydrateModelEntryDefaultsFn(&entry)
		}

		details, known := GatewayModelDetailsFn(id, wireProtocol, &entry)
		if !known || usedModels[details.GetModel()] {
			baseSlot := int(crc32.ChecksumIEEE([]byte(id)) & (maxCustomPlaceholderSlots - 1))
			assigned := false
			for i := 0; i < maxCustomPlaceholderSlots; i++ {
				candidate := codeium_common_go_proto.Model(int32(customPlaceholderBase) + int32((baseSlot+i)&(maxCustomPlaceholderSlots-1)))
				if !usedModels[candidate] {
					details.Model = candidate
					assigned = true
					break
				}
			}
			if !assigned {
				continue
			}
		}

		usedModels[details.GetModel()] = true
		resp.Models[id] = details

		if len(resp.AgentModelSorts) > 0 && len(resp.AgentModelSorts[0].Groups) > 0 {
			group := resp.AgentModelSorts[0].Groups[0]
			if !slices.Contains(group.ModelIds, id) {
				group.ModelIds = append(group.ModelIds, id)
			}
		}
	}
}

// orig: google3/third_party/jetski/gateway/gateway.withFamilyDefaults @0x1439989c0 pclntab_size=352 conf=high
func withFamilyDefaults(entries []ModelEntry) []ModelEntry {
	out := slices.Clone(entries)
	for i := range out {
		if findKnownModelInfo(out[i].ModelID) == nil {
			HydrateModelEntryDefaultsFn(&out[i])
		}
	}
	return out
}

// orig: google3/third_party/jetski/gateway/gateway.findKnownModelInfo @0x143998b60 pclntab_size=128 conf=high
func findKnownModelInfo(modelID string) *codeium_common_go_proto.ModelInfo {
	id := CanonicalModelIDFn(modelID)
	return LookupModelInfoFn(id)
}

// orig: google3/third_party/jetski/gateway/gateway.buildResponseFromAdminModelList @0x143998be0 pclntab_size=6080 conf=high
func buildResponseFromAdminModelList(entries []ModelEntry, defaultModelID string, wireProtocols ...string) (*v1internal_prediction_service_go_proto.FetchAvailableModelsResponse, error) {
	var wireProtocol string
	if len(wireProtocols) > 0 {
		wireProtocol = wireProtocols[0]
	}

	if len(entries) == 0 {
		return nil, errors.New("cannot build model catalog from empty model entries list")
	}

	models := make(map[string]*v1internal_prediction_service_go_proto.ModelDetails, len(entries))
	seen := make(map[string]bool)
	usedModels := make(map[codeium_common_go_proto.Model]bool)

	var (
		orderedIDs       []string
		imageGenModelIDs []string
		flashLiteIDs     []string
		flashIDs         []string
		proIDs           []string
		skippedCount     int
	)

	for _, entry := range entries {
		id := CanonicalModelIDFn(entry.ModelID)
		if id == "" || seen[id] {
			continue
		}

		e := entry
		details, known := GatewayModelDetailsFn(id, wireProtocol, &e)

		if IsGatewayImageModelFn(id) ||
			details.GetModel() == codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M21 ||
			details.GetModel() == codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M9 ||
			details.GetModel() == codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH_IMAGE_PREVIEW {
			imageGenModelIDs = append(imageGenModelIDs, id)
			models[id] = details
			seen[id] = true
			continue
		}

		if !known || usedModels[details.GetModel()] {
			baseSlot := int(crc32.ChecksumIEEE([]byte(id)) & (maxCustomPlaceholderSlots - 1))
			assigned := false
			for i := 0; i < maxCustomPlaceholderSlots; i++ {
				candidate := codeium_common_go_proto.Model(int32(customPlaceholderBase) + int32((baseSlot+i)&(maxCustomPlaceholderSlots-1)))
				if !usedModels[candidate] {
					details.Model = candidate
					assigned = true
					break
				}
			}
			if !assigned {
				skippedCount++
				continue
			}
		}

		usedModels[details.GetModel()] = true
		seen[id] = true
		models[id] = details
		orderedIDs = append(orderedIDs, id)

		lower := strings.ToLower(id)
		if strings.Contains(lower, "flash-lite") || details.GetModel() == codeium_common_go_proto.Model_MODEL_PLACEHOLDER_M50 {
			flashLiteIDs = append(flashLiteIDs, id)
		} else if strings.Contains(lower, "flash") {
			flashIDs = append(flashIDs, id)
		} else {
			proIDs = append(proIDs, id)
		}
	}

	if skippedCount > 0 {
		log.Warningf("[ModelConfig] %d custom gateway model(s) exceeded the maximum placeholder limit (%d); skipped to prevent Model enum collision", skippedCount, maxCustomPlaceholderSlots)
	}

	if len(orderedIDs) == 0 {
		if len(imageGenModelIDs) > 0 {
			orderedIDs = append(orderedIDs, imageGenModelIDs...)
		} else {
			return nil, errors.New("cannot build model catalog with zero valid model IDs")
		}
	}

	resolvedDefault := CanonicalModelIDFn(defaultModelID)
	if !slices.Contains(orderedIDs, resolvedDefault) {
		resolvedDefault = orderedIDs[0]
	}

	if orderedIDs[0] != resolvedDefault {
		reordered := make([]string, 0, len(orderedIDs))
		reordered = append(reordered, resolvedDefault)
		for _, id := range orderedIDs {
			if id != resolvedDefault {
				reordered = append(reordered, id)
			}
		}
		orderedIDs = reordered
	}

	if len(flashIDs) == 0 {
		if len(flashLiteIDs) > 0 {
			flashIDs = flashLiteIDs
		} else {
			flashIDs = []string{resolvedDefault}
		}
	}
	if len(proIDs) == 0 {
		proIDs = []string{resolvedDefault}
	}
	if len(flashLiteIDs) == 0 {
		flashLiteIDs = flashIDs
	}

	group := &v1internal_prediction_service_go_proto.ModelGroup{
		DisplayName: "Enterprise Models",
		ModelIds:    orderedIDs,
	}

	return &v1internal_prediction_service_go_proto.FetchAvailableModelsResponse{
		Models: models,
		AgentModelSorts: []*v1internal_prediction_service_go_proto.ModelSort{
			{
				DisplayName: "Recommended",
				Groups:      []*v1internal_prediction_service_go_proto.ModelGroup{group},
			},
		},
		CommandModelIds:         []string{flashLiteIDs[0]},
		CommitMessageModelIds:   []string{flashLiteIDs[0]},
		WebSearchModelIds:       []string{flashLiteIDs[0]},
		MqueryModelIds:          []string{flashLiteIDs[0]},
		ImageGenerationModelIds: imageGenModelIDs,
		TieredModelIds: &v1internal_prediction_service_go_proto.TieredModelConfig{
			FlashLite: flashLiteIDs,
			Flash:     flashIDs,
			Pro:       proIDs,
		},
	}, nil
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).fetchRemoteModelCatalog @0x14399a620 pclntab_size=3008 conf=high
func (p *AuthProvider) fetchRemoteModelCatalog(ctx context.Context, listSourceURL, defaultModelID, wireProtocol string) (*v1internal_prediction_service_go_proto.FetchAvailableModelsResponse, error) {
	reqCtx, cancel := context.WithTimeout(ctx, catalogRequestTimeout)
	defer cancel()

	req, err := http.NewRequestWithContext(reqCtx, http.MethodGet, listSourceURL, nil)
	if err != nil {
		return nil, fmt.Errorf("failed to create remote catalog request: %w", err)
	}

	client := http.DefaultClient
	if p != nil {
		if shouldAttachGatewayHeaders(listSourceURL, p.GetEndpointURL(reqCtx)) {
			p.SetHTTPHeaders(req)
		}
		c, err := p.GetHTTPClient(reqCtx, nil)
		if err != nil {
			return nil, fmt.Errorf("failed to get HTTP client for remote catalog: %w", err)
		}
		if c != nil {
			client = c
		}
	}

	resp, err := client.Do(req)
	if err != nil {
		var urlErr *url.Error
		if errors.As(err, &urlErr) {
			err = urlErr.Err
		}
		return nil, fmt.Errorf("failed to fetch remote model catalog from %s: %w", redactURL(listSourceURL), err)
	}
	// Folded deferwrap: google3/third_party/jetski/gateway/gateway.(*AuthProvider).fetchRemoteModelCatalog.deferwrap1 @0x14399d3a0 pclntab_size=64
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("remote catalog returned status %d", resp.StatusCode)
	}

	body, err := io.ReadAll(io.LimitReader(resp.Body, maxCatalogResponseBytes+1))
	if err != nil {
		return nil, fmt.Errorf("failed to read remote catalog response: %w", err)
	}
	if len(body) > maxCatalogResponseBytes {
		return nil, fmt.Errorf("remote model catalog response exceeded %d bytes limit", maxCatalogResponseBytes)
	}

	var cfg ModelsConfig
	if err := json.Unmarshal(body, &cfg); err == nil && len(cfg.List) > 0 {
		effectiveDefault := defaultModelID
		if effectiveDefault == "" {
			effectiveDefault = cfg.DefaultModelID
		}
		return buildResponseFromAdminModelList(cfg.List, effectiveDefault, wireProtocol)
	}

	var entries []ModelEntry
	if err := json.Unmarshal(body, &entries); err == nil && len(entries) > 0 {
		return buildResponseFromAdminModelList(entries, defaultModelID, wireProtocol)
	}

	return nil, fmt.Errorf("unable to parse remote catalog JSON format from %s", redactURL(listSourceURL))
}

// orig: google3/third_party/jetski/gateway/gateway.(*AuthProvider).fetchGatewayDiscoveredModels @0x14399b1e0 pclntab_size=7808 conf=high
func (p *AuthProvider) fetchGatewayDiscoveredModels(ctx context.Context, gatewayURL, wireProtocol, defaultModelID string) (*v1internal_prediction_service_go_proto.FetchAvailableModelsResponse, error) {
	reqCtx, cancel := context.WithTimeout(ctx, catalogRequestTimeout)
	defer cancel()

	var endpoints []string
	switch {
	case strings.EqualFold(wireProtocol, "openai"):
		if strings.HasSuffix(gatewayURL, "/v1") {
			endpoints = []string{gatewayURL + "/models"}
		} else {
			endpoints = []string{gatewayURL + "/v1/models"}
		}
	case strings.EqualFold(wireProtocol, "genai"):
		if strings.HasSuffix(gatewayURL, "/v1") {
			endpoints = []string{gatewayURL + "/models?pageSize=1000"}
		} else {
			endpoints = []string{gatewayURL + "/v1beta/models?pageSize=1000", gatewayURL + "/v1/models"}
		}
	default:
		if strings.HasSuffix(gatewayURL, "/v1") {
			endpoints = []string{gatewayURL + "/models"}
		} else {
			endpoints = []string{gatewayURL + "/v1beta/models?pageSize=1000", gatewayURL + "/v1/models"}
		}
	}

	client := http.DefaultClient
	if p != nil {
		c, err := p.GetHTTPClient(reqCtx, nil)
		if err != nil {
			return nil, fmt.Errorf("failed to get HTTP client for gateway discovery: %w", err)
		}
		if c != nil {
			client = c
		}
	}

	var (
		entries []ModelEntry
		lastErr error
	)

	for _, endpoint := range endpoints {
		req, err := http.NewRequestWithContext(reqCtx, http.MethodGet, endpoint, nil)
		if err != nil {
			lastErr = err
			continue
		}
		if p != nil {
			p.SetHTTPHeaders(req)
		}

		resp, err := client.Do(req)
		if err != nil {
			lastErr = err
			continue
		}
		if resp.StatusCode != http.StatusOK {
			resp.Body.Close()
			lastErr = fmt.Errorf("gateway discovery endpoint %s returned status %d", endpoint, resp.StatusCode)
			continue
		}

		body, err := io.ReadAll(io.LimitReader(resp.Body, maxCatalogResponseBytes+1))
		resp.Body.Close()
		if err != nil {
			lastErr = err
			continue
		}
		if len(body) > maxCatalogResponseBytes {
			lastErr = fmt.Errorf("gateway discovery response exceeded %d bytes limit", maxCatalogResponseBytes)
			continue
		}

		var vertexResp vertexModelListResponse
		if err := json.Unmarshal(body, &vertexResp); err == nil && len(vertexResp.Models) > 0 {
			for _, m := range vertexResp.Models {
				if len(m.SupportedGenerationMethods) > 0 && !slices.Contains(m.SupportedGenerationMethods, "generateContent") {
					continue
				}
				id := CanonicalModelIDFn(m.Name)
				if id == "" {
					continue
				}
				entries = append(entries, ModelEntry{
					ModelID:          id,
					DisplayName:      m.DisplayName,
					MaxTokens:        m.InputTokenLimit,
					MaxOutputTokens:  m.OutputTokenLimit,
					SupportsThinking: m.Thinking,
				})
			}

			nextToken := vertexResp.NextPageToken
			baseEndpoint := strings.Split(endpoint, "?")[0]
			for page := 1; page < maxGatewayDiscoveryPages && nextToken != ""; page++ {
				pageURL := fmt.Sprintf("%s?pageSize=1000&pageToken=%s", baseEndpoint, url.QueryEscape(nextToken))
				pageReq, err := http.NewRequestWithContext(reqCtx, http.MethodGet, pageURL, nil)
				if err != nil {
					break
				}
				if p != nil {
					p.SetHTTPHeaders(pageReq)
				}

				pageResp, err := client.Do(pageReq)
				if err != nil || pageResp.StatusCode != http.StatusOK {
					statusCode := 0
					if pageResp != nil {
						statusCode = pageResp.StatusCode
						pageResp.Body.Close()
					}
					log.WarningContextf(reqCtx, "[ModelConfig] Gateway discovery pagination stopped at page %d (status %d, err: %v); returning partial catalog", page+1, statusCode, err)
					break
				}

				pageBody, err := io.ReadAll(io.LimitReader(pageResp.Body, maxCatalogResponseBytes+1))
				pageResp.Body.Close()
				if err != nil || len(pageBody) > maxCatalogResponseBytes {
					break
				}

				var nextVertexResp vertexModelListResponse
				if err := json.Unmarshal(pageBody, &nextVertexResp); err != nil || len(nextVertexResp.Models) == 0 {
					break
				}
				for _, m := range nextVertexResp.Models {
					if len(m.SupportedGenerationMethods) > 0 && !slices.Contains(m.SupportedGenerationMethods, "generateContent") {
						continue
					}
					id := CanonicalModelIDFn(m.Name)
					if id == "" {
						continue
					}
					entries = append(entries, ModelEntry{
						ModelID:          id,
						DisplayName:      m.DisplayName,
						MaxTokens:        m.InputTokenLimit,
						MaxOutputTokens:  m.OutputTokenLimit,
						SupportsThinking: m.Thinking,
					})
				}
				nextToken = nextVertexResp.NextPageToken
			}
		}

		if len(entries) == 0 {
			var openAIResp openAIModelListResponse
			if err := json.Unmarshal(body, &openAIResp); err == nil && len(openAIResp.Data) > 0 {
				for _, m := range openAIResp.Data {
					id := CanonicalModelIDFn(m.ID)
					if id == "" {
						continue
					}
					lower := strings.ToLower(id)
					if strings.Contains(lower, "embedding") ||
						strings.Contains(lower, "whisper") ||
						strings.Contains(lower, "tts") ||
						strings.Contains(lower, "moderation") {
						continue
					}
					entries = append(entries, ModelEntry{
						ModelID: id,
					})
				}
			}
		}

		if len(entries) > 0 {
			break
		}
	}

	if len(entries) == 0 {
		if lastErr != nil {
			return nil, fmt.Errorf("gateway discovery returned no valid model entries: %w", lastErr)
		}
		return nil, errors.New("gateway discovery returned no valid model entries in Vertex AI or OpenAI formats")
	}

	return buildResponseFromAdminModelList(entries, defaultModelID, wireProtocol)
}

// orig: google3/third_party/jetski/gateway/gateway.buildDefaultGatewayCatalog @0x14399d060 pclntab_size=256 conf=high
func buildDefaultGatewayCatalog(defaultModelID string, wireProtocols ...string) (*v1internal_prediction_service_go_proto.FetchAvailableModelsResponse, error) {
	defaultModels := []ModelEntry{
		{ModelID: "gemini-3.1-pro-preview"},
		{ModelID: "gemini-3-flash-preview"},
		{ModelID: "gemini-3.1-flash-lite-preview"},
	}
	return buildResponseFromAdminModelList(defaultModels, defaultModelID, wireProtocols...)
}

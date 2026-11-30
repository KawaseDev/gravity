package language_server

import (
	"context"
	"encoding/json"
	"math"
	"net/http"
	"sort"
	"strconv"
	"strings"
	"time"

	"lsrestored/cortex/engine"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/modelapiinterface"
	"lsrestored/models/model_config"
)

const userSettingModelCompactionThresholds = "modelCompactionThresholds"

const minModelCompactionThresholdTokens = 1000

// ModelCompactionEntry describes one logical base model (merged across thinking-level
// variants such as -low/-medium/-high/-xhigh) and its context/compaction limits
// returned by GetModelCompactionSettings and SetModelCompactionSettings.
type ModelCompactionEntry struct {
	ModelID                      string   `json:"modelId"`
	VariantModelIDs              []string `json:"variantModelIds,omitempty"`
	ModelEnum                    string   `json:"modelEnum"`
	ModelEnumValue               int32    `json:"modelEnumValue"`
	ModelEnums                   []string `json:"modelEnums,omitempty"`
	ModelEnumValues              []int32  `json:"modelEnumValues,omitempty"`
	DisplayName                  string   `json:"displayName"`
	IsInternal                   bool     `json:"isInternal"`
	InModelPicker                bool     `json:"inModelPicker"`
	MaxContextTokens             int      `json:"maxContextTokens"`
	MaxOutputTokens              int      `json:"maxOutputTokens"`
	DefaultCompactionThreshold   int      `json:"defaultCompactionThreshold"`
	CustomCompactionThreshold    int      `json:"customCompactionThreshold"`
	EffectiveCompactionThreshold int      `json:"effectiveCompactionThreshold"`

	pickerRank int
}

var thinkingModelIDSuffixes = []string{
	"-xhigh",
	"-high",
	"-medium",
	"-low",
	"-minimal",
	"-thinking",
}

var thinkingDisplayNameSuffixes = []string{
	" (xhigh)",
	" (high)",
	" (medium)",
	" (low)",
	" (minimal)",
	" (thinking)",
}

// canonicalBaseModelID strips thinking-level suffixes (e.g. -low, -medium, -high, -xhigh,
// -tiered-high, -thinking) so all thinking variants of a model share one setting.
func canonicalBaseModelID(modelID string) string {
	id := strings.TrimSpace(modelID)
	if id == "" {
		return ""
	}
	lower := strings.ToLower(id)
	strippedThinking := false
	for _, suf := range thinkingModelIDSuffixes {
		if strings.HasSuffix(lower, suf) && len(id) > len(suf) {
			id = id[:len(id)-len(suf)]
			lower = lower[:len(lower)-len(suf)]
			strippedThinking = true
			break
		}
	}
	if strippedThinking && strings.HasSuffix(lower, "-tiered") && len(id) > len("-tiered") {
		id = id[:len(id)-len("-tiered")]
	}
	return id
}

// canonicalModelDisplayName strips trailing parenthetical thinking level labels
// such as " (High)" or " (XHigh)" while preserving non-thinking suffixes like " (Neon)".
func canonicalModelDisplayName(displayName string) string {
	name := strings.TrimSpace(displayName)
	if name == "" {
		return ""
	}
	lower := strings.ToLower(name)
	for _, suf := range thinkingDisplayNameSuffixes {
		if strings.HasSuffix(lower, suf) && len(name) > len(suf) {
			return strings.TrimSpace(name[:len(name)-len(suf)])
		}
	}
	return name
}

func parsePositiveThreshold(v any) (int, bool) {
	switch x := v.(type) {
	case int:
		return x, true
	case int32:
		return int(x), true
	case int64:
		return int(x), true
	case uint64:
		if x > math.MaxInt32 {
			return math.MaxInt32, true
		}
		return int(x), true
	case float64:
		if math.IsNaN(x) || math.IsInf(x, 0) {
			return 0, false
		}
		return int(math.Round(x)), true
	case json.Number:
		if i, err := x.Int64(); err == nil {
			return int(i), true
		}
		if f, err := x.Float64(); err == nil && !math.IsNaN(f) && !math.IsInf(f, 0) {
			return int(math.Round(f)), true
		}
		return 0, false
	case string:
		raw := strings.TrimSpace(x)
		if raw == "" {
			return 0, true
		}
		if i, err := strconv.Atoi(raw); err == nil {
			return i, true
		}
		return 0, false
	case nil:
		return 0, true
	default:
		return 0, false
	}
}

func (s *Server) modelCompactionOverridesLocked() map[string]int {
	out := map[string]int{}
	if s == nil || s.rt == nil || s.rt.userSettings == nil {
		return out
	}
	raw, ok := s.rt.userSettings[userSettingModelCompactionThresholds]
	if !ok || raw == nil {
		return out
	}
	switch m := raw.(type) {
	case map[string]any:
		for k, v := range m {
			key := strings.TrimSpace(k)
			if key == "" {
				continue
			}
			if n, ok := parsePositiveThreshold(v); ok && n > 0 {
				out[key] = n
			}
		}
	case map[string]int:
		for k, v := range m {
			key := strings.TrimSpace(k)
			if key != "" && v > 0 {
				out[key] = v
			}
		}
	}
	return out
}

func (s *Server) modelCompactionOverrides() map[string]int {
	if s == nil || s.rt == nil {
		return map[string]int{}
	}
	s.rt.mu.RLock()
	defer s.rt.mu.RUnlock()
	return s.modelCompactionOverridesLocked()
}

func lookupModelCompactionOverride(overrides map[string]int, model commonpb.Model, modelName string) int {
	if len(overrides) == 0 {
		return 0
	}
	name := strings.TrimSpace(modelName)
	baseName := canonicalBaseModelID(name)

	candidates := make([]string, 0, 2)
	if name != "" {
		candidates = append(candidates, name)
	}
	if baseName != "" && !strings.EqualFold(baseName, name) {
		candidates = append(candidates, baseName)
	}

	for _, cand := range candidates {
		if v := overrides[cand]; v > 0 {
			return v
		}
	}
	for _, cand := range candidates {
		for k, v := range overrides {
			if v > 0 && strings.EqualFold(k, cand) {
				return v
			}
		}
	}
	if model != commonpb.Model_MODEL_UNSPECIFIED {
		if v := overrides[model.String()]; v > 0 {
			return v
		}
		if v := overrides[strconv.Itoa(int(model))]; v > 0 {
			return v
		}
	}
	return 0
}

// modelCompactionThreshold resolves the user-configured auto-compaction threshold
// override for a model (0 means use the model's computed default).
func (s *Server) modelCompactionThreshold(model commonpb.Model, modelName string) int {
	overrides := s.modelCompactionOverrides()
	return lookupModelCompactionOverride(overrides, model, modelName)
}

func appendUniqueString(slice []string, val string) []string {
	if val == "" {
		return slice
	}
	for _, existing := range slice {
		if existing == val {
			return slice
		}
	}
	return append(slice, val)
}

func appendUniqueInt32(slice []int32, val int32) []int32 {
	if val == 0 {
		return slice
	}
	for _, existing := range slice {
		if existing == val {
			return slice
		}
	}
	return append(slice, val)
}

func (s *Server) collectAvailableModelEntries(ctx context.Context, forceRefresh bool, overrides map[string]int) []ModelCompactionEntry {
	fetchCtx := ctx
	if fetchCtx == nil {
		fetchCtx = context.Background()
	}
	var cancel context.CancelFunc
	if _, hasDeadline := fetchCtx.Deadline(); !hasDeadline {
		fetchCtx, cancel = context.WithTimeout(fetchCtx, 10*time.Second)
		defer cancel()
	}

	type groupedModel struct {
		entry        ModelCompactionEntry
		basePolicy   engine.CompactionPolicy
		hasNonEmpty  bool
		bestNameRank int
	}

	groups := make(map[string]*groupedModel, 32)
	seenVariants := make(map[string]struct{}, 48)

	addFromModelInfo := func(modelID string, info *commonpb.ModelInfo, pickerRank int, inPicker bool) {
		rawID := strings.TrimSpace(modelID)
		if rawID == "" && info != nil {
			rawID = strings.TrimSpace(info.GetModelName())
		}
		if rawID == "" || strings.EqualFold(rawID, "unspecified") {
			return
		}
		if _, exists := seenVariants[rawID]; exists {
			return
		}
		seenVariants[rawID] = struct{}{}

		baseID := canonicalBaseModelID(rawID)
		if baseID == "" {
			baseID = rawID
		}
		groupKey := strings.ToLower(baseID)

		modelEnum := commonpb.Model_MODEL_UNSPECIFIED
		rawDisplayName := ""
		isInternal := false
		if info != nil {
			modelEnum = info.GetModelId()
			rawDisplayName = strings.TrimSpace(info.GetDisplayName())
			isInternal = info.GetIsInternal()
		}
		cleanDisplayName := canonicalModelDisplayName(rawDisplayName)
		policy := engine.ComputeDefaultCompactionPolicy(info, modelEnum)

		g, exists := groups[groupKey]
		if !exists {
			displayName := cleanDisplayName
			if displayName == "" {
				displayName = baseID
			}
			g = &groupedModel{
				entry: ModelCompactionEntry{
					ModelID:                    baseID,
					VariantModelIDs:            []string{rawID},
					ModelEnum:                  modelEnum.String(),
					ModelEnumValue:             int32(modelEnum),
					DisplayName:                displayName,
					IsInternal:                 isInternal,
					InModelPicker:              inPicker && !isInternal,
					MaxContextTokens:           policy.MaxContextTokens,
					MaxOutputTokens:            policy.MaxOutputTokens,
					DefaultCompactionThreshold: policy.ThresholdTokens,
					pickerRank:                 pickerRank,
				},
				basePolicy:   policy,
				hasNonEmpty:  cleanDisplayName != "",
				bestNameRank: pickerRank,
			}
			if modelEnum != commonpb.Model_MODEL_UNSPECIFIED {
				g.entry.ModelEnums = []string{modelEnum.String()}
				g.entry.ModelEnumValues = []int32{int32(modelEnum)}
			}
			groups[groupKey] = g
			return
		}

		// Merge variant into existing base model group.
		g.entry.VariantModelIDs = appendUniqueString(g.entry.VariantModelIDs, rawID)
		if modelEnum != commonpb.Model_MODEL_UNSPECIFIED {
			g.entry.ModelEnums = appendUniqueString(g.entry.ModelEnums, modelEnum.String())
			g.entry.ModelEnumValues = appendUniqueInt32(g.entry.ModelEnumValues, int32(modelEnum))
			if g.entry.ModelEnumValue == 0 {
				g.entry.ModelEnum = modelEnum.String()
				g.entry.ModelEnumValue = int32(modelEnum)
			}
		}
		if !isInternal {
			g.entry.IsInternal = false
		}
		if inPicker && !isInternal {
			g.entry.InModelPicker = true
		}
		if pickerRank < g.entry.pickerRank {
			g.entry.pickerRank = pickerRank
		}
		if cleanDisplayName != "" && (!g.hasNonEmpty || pickerRank < g.bestNameRank) {
			g.entry.DisplayName = cleanDisplayName
			g.hasNonEmpty = true
			g.bestNameRank = pickerRank
		}
		if policy.MaxContextTokens > g.entry.MaxContextTokens {
			g.entry.MaxContextTokens = policy.MaxContextTokens
			g.basePolicy = policy
			g.entry.DefaultCompactionThreshold = policy.ThresholdTokens
		}
		if policy.MaxOutputTokens > g.entry.MaxOutputTokens {
			g.entry.MaxOutputTokens = policy.MaxOutputTokens
		}
	}

	if s != nil && s.codeAssistClient != nil {
		if resp, err := s.codeAssistClient.GetFetchAvailableModelsResponse(fetchCtx, forceRefresh); err == nil && resp != nil && len(resp.GetModels()) > 0 {
			pickerRanks := map[string]int{}
			rank := 0
			for _, sortGroup := range resp.GetAgentModelSorts() {
				for _, g := range sortGroup.GetGroups() {
					for _, mid := range g.GetModelIds() {
						if _, ok := pickerRanks[mid]; !ok {
							pickerRanks[mid] = rank
							rank++
						}
					}
				}
			}
			// Iterate in deterministic key order so representative fields are stable.
			modelIDs := make([]string, 0, len(resp.GetModels()))
			for modelID := range resp.GetModels() {
				modelIDs = append(modelIDs, modelID)
			}
			sort.Strings(modelIDs)
			for _, modelID := range modelIDs {
				details := resp.GetModels()[modelID]
				if details == nil {
					continue
				}
				info := model_config.ModelDetailsToModelInfo(modelID, details)
				pr, inPicker := pickerRanks[modelID]
				if !inPicker {
					pr = math.MaxInt
				}
				addFromModelInfo(modelID, info, pr, inPicker)
			}
		}
	}

	if len(groups) == 0 && s != nil && s.modelAPIClient != nil {
		if infos, err := modelapiinterface.GetModelInfos(fetchCtx, s.modelAPIClient); err == nil {
			for _, info := range infos {
				if info != nil {
					addFromModelInfo(info.GetModelName(), info, math.MaxInt, false)
				}
			}
		}
	}

	if len(groups) == 0 {
		for _, info := range model_config.GetModelInfoMapWithContext(fetchCtx) {
			if info != nil {
				addFromModelInfo(info.GetModelName(), info, math.MaxInt, false)
			}
		}
	}

	entries := make([]ModelCompactionEntry, 0, len(groups))
	for _, g := range groups {
		sort.Strings(g.entry.VariantModelIDs)
		sort.Strings(g.entry.ModelEnums)
		sort.Slice(g.entry.ModelEnumValues, func(i, j int) bool {
			return g.entry.ModelEnumValues[i] < g.entry.ModelEnumValues[j]
		})

		// Resolve override checking the base ID first, then any variant ID or enum.
		custom := lookupModelCompactionOverride(overrides, commonpb.Model(g.entry.ModelEnumValue), g.entry.ModelID)
		if custom <= 0 {
			for _, vid := range g.entry.VariantModelIDs {
				if v := lookupModelCompactionOverride(overrides, commonpb.Model_MODEL_UNSPECIFIED, vid); v > 0 {
					custom = v
					break
				}
			}
		}
		if custom <= 0 {
			for _, ev := range g.entry.ModelEnumValues {
				if v := lookupModelCompactionOverride(overrides, commonpb.Model(ev), ""); v > 0 {
					custom = v
					break
				}
			}
		}

		effective := engine.ApplyCompactionThresholdOverride(g.basePolicy, custom)
		g.entry.CustomCompactionThreshold = custom
		g.entry.EffectiveCompactionThreshold = effective.ThresholdTokens
		entries = append(entries, g.entry)
	}

	sort.Slice(entries, func(i, j int) bool {
		a, b := entries[i], entries[j]
		if a.InModelPicker != b.InModelPicker {
			return a.InModelPicker
		}
		if a.InModelPicker && a.pickerRank != b.pickerRank {
			return a.pickerRank < b.pickerRank
		}
		if a.IsInternal != b.IsInternal {
			return !a.IsInternal
		}
		da, db := strings.ToLower(a.DisplayName), strings.ToLower(b.DisplayName)
		if da != db {
			return da < db
		}
		return a.ModelID < b.ModelID
	})

	return entries
}

func (s *Server) buildModelCompactionSettingsPayload(ctx context.Context, forceRefresh bool) map[string]any {
	overrides := s.modelCompactionOverrides()
	models := s.collectAvailableModelEntries(ctx, forceRefresh, overrides)
	return map[string]any{
		"models":    models,
		"overrides": overrides,
	}
}

func (s *Server) handleGetModelCompactionSettings(ctx context.Context, w http.ResponseWriter, wp wireProtocol, reqMap map[string]any) {
	forceRefresh, _ := reqMap["forceRefresh"].(bool)
	writeUnaryJSON(w, wp, s.buildModelCompactionSettingsPayload(ctx, forceRefresh))
}

func (s *Server) handleSetModelCompactionSettings(ctx context.Context, w http.ResponseWriter, wp wireProtocol, reqMap map[string]any) {
	// Resolve known model max contexts up front (without holding s.rt.mu) so overrides
	// can be safely clamped to each model's maxContextTokens when known.
	knownMaxCtx := map[string]int{}
	for _, m := range s.collectAvailableModelEntries(ctx, false, nil) {
		if m.MaxContextTokens > 0 {
			knownMaxCtx[m.ModelID] = m.MaxContextTokens
			knownMaxCtx[strings.ToLower(m.ModelID)] = m.MaxContextTokens
			for _, vid := range m.VariantModelIDs {
				knownMaxCtx[vid] = m.MaxContextTokens
				knownMaxCtx[strings.ToLower(vid)] = m.MaxContextTokens
			}
			for _, me := range m.ModelEnums {
				knownMaxCtx[me] = m.MaxContextTokens
			}
		}
	}

	clampForModel := func(modelID string, threshold int) int {
		if threshold < minModelCompactionThresholdTokens {
			threshold = minModelCompactionThresholdTokens
		}
		if maxCtx := knownMaxCtx[modelID]; maxCtx > 0 && threshold > maxCtx {
			threshold = maxCtx
		} else if maxCtx := knownMaxCtx[strings.ToLower(modelID)]; maxCtx > 0 && threshold > maxCtx {
			threshold = maxCtx
		}
		return threshold
	}

	deleteBaseAndVariants := func(overrides map[string]int, baseID string) {
		delete(overrides, baseID)
		for k := range overrides {
			if strings.EqualFold(k, baseID) || strings.EqualFold(canonicalBaseModelID(k), baseID) {
				delete(overrides, k)
			}
		}
	}

	s.rt.mu.Lock()
	if s.rt.userSettings == nil {
		s.rt.userSettings = make(map[string]any)
	}
	current := s.modelCompactionOverridesLocked()

	if bulk, ok := reqMap["overrides"].(map[string]any); ok {
		for k, rawVal := range bulk {
			id := canonicalBaseModelID(k)
			if id == "" {
				continue
			}
			n, valid := parsePositiveThreshold(rawVal)
			if !valid {
				continue
			}
			deleteBaseAndVariants(current, id)
			if n > 0 {
				current[id] = clampForModel(id, n)
			}
		}
	}

	if rawID, ok := reqMap["modelId"].(string); ok {
		id := canonicalBaseModelID(rawID)
		if id != "" {
			resetFlag, _ := reqMap["reset"].(bool)
			rawThreshold, hasThreshold := reqMap["threshold"]
			if resetFlag || !hasThreshold || rawThreshold == nil {
				deleteBaseAndVariants(current, id)
			} else if n, valid := parsePositiveThreshold(rawThreshold); valid {
				deleteBaseAndVariants(current, id)
				if n > 0 {
					current[id] = clampForModel(id, n)
				}
			}
		}
	}

	if len(current) == 0 {
		delete(s.rt.userSettings, userSettingModelCompactionThresholds)
	} else {
		stored := make(map[string]any, len(current))
		for k, v := range current {
			stored[k] = v
		}
		s.rt.userSettings[userSettingModelCompactionThresholds] = stored
	}

	s.savePersistedJetboxStateLocked()
	msg := s.buildJetboxStateMessageLocked()
	subs := make([]chan map[string]any, 0, len(s.rt.stateSubs))
	for ch := range s.rt.stateSubs {
		subs = append(subs, ch)
	}
	s.rt.mu.Unlock()

	for _, ch := range subs {
		select {
		case ch <- msg:
		default:
		}
	}

	writeUnaryJSON(w, wp, s.buildModelCompactionSettingsPayload(ctx, false))
}

package marketplace

import (
	"cmp"
	"context"
	"strings"

	jetboxpb "lsrestored/gen/third_party/jetski/jetbox_state_pb/jetbox_state_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
)

const maxOnboardingSuggestions = 4

func validOnboardingSkin(skin jetboxpb.ProductSkin) bool {
	return skin == jetboxpb.ProductSkin_PRODUCT_SKIN_DEVELOPER ||
		skin == jetboxpb.ProductSkin_PRODUCT_SKIN_NON_TECHNICAL
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.emitOnboardingConfigError @0x1431326c0 pclntab_size=640 conf=high
func emitOnboardingConfigError(ctx context.Context, personaID, reason, fallbackKey string) {
	attrs := map[string]string{
		"config_source":  "onboarding_personas_flag",
		"failure_reason": reason,
	}
	if personaID != "" {
		attrs["persona_id"] = personaID
	}
	EmitEventOnce(ctx, "onboarding_cfg:"+reason+":"+cmp.Or(personaID, fallbackKey), "marketplace_config_error", attrs)
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*Index).OnboardingPersonas @0x143132940 pclntab_size=128 conf=high
func (idx *Index) OnboardingPersonas(ctx context.Context, cfg *lspb.OnboardingPersonasConfig) (*lspb.GetOnboardingPersonasResponse, error) {
	// Folds (*Index).OnboardingPersonas.func1 @0x14313c500 (size=352) and
	// (*Index).OnboardingPersonas.func1.1 @0x14313c660 (size=96).
	return idx.onboardingPersonas(ctx, cfg, func() (func(string) (*lspb.MarketplaceCustomization, bool), error) {
		all, err := idx.allEntries(ctx)
		if err != nil {
			return nil, err
		}
		byID := make(map[string]*lspb.MarketplaceCustomization, len(all))
		for _, e := range all {
			byID[e.GetId()] = e
		}
		return func(id string) (*lspb.MarketplaceCustomization, bool) {
			return idx.lookupEntry(ctx, byID, id)
		}, nil
	})
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*Index).onboardingPersonas @0x1431329c0 pclntab_size=4448 conf=high
func (idx *Index) onboardingPersonas(
	ctx context.Context,
	cfg *lspb.OnboardingPersonasConfig,
	makeResolver func() (func(string) (*lspb.MarketplaceCustomization, bool), error),
) (*lspb.GetOnboardingPersonasResponse, error) {
	if cfg == nil || len(idx.catalogs) == 0 {
		return &lspb.GetOnboardingPersonasResponse{}, nil
	}

	seenIDs := make(map[string]bool)
	var validPersonas []*lspb.OnboardingPersona
	for _, p := range cfg.GetPersonas() {
		if p == nil {
			continue
		}
		id := strings.TrimSpace(p.GetId())
		displayName := strings.TrimSpace(p.GetDisplayName())
		if id == "" {
			log.WarningContextf(ctx, "Onboarding persona %q has no id, skipping it", displayName)
			emitOnboardingConfigError(ctx, "", "missing_persona_id", displayName)
			continue
		}
		if seenIDs[id] {
			log.WarningContextf(ctx, "Onboarding persona id %q is already in use, skipping it", id)
			emitOnboardingConfigError(ctx, id, "duplicate_persona_id", id)
			continue
		}
		if displayName == "" {
			log.WarningContextf(ctx, "Onboarding persona %q has no display_name, skipping it", id)
			emitOnboardingConfigError(ctx, id, "missing_persona_display_name", id)
			continue
		}
		if !validOnboardingSkin(p.GetSkin()) {
			log.WarningContextf(ctx, "Onboarding persona %q has invalid skin %v, skipping it", id, p.GetSkin())
			emitOnboardingConfigError(ctx, id, "invalid_persona_skin", id)
			continue
		}
		seenIDs[id] = true
		validPersonas = append(validPersonas, p)
	}

	var validCustom *lspb.OnboardingCustomPersona
	if cp := cfg.GetCustomPersona(); cp != nil {
		if !validOnboardingSkin(cp.GetSkin()) {
			log.WarningContextf(ctx, "Onboarding custom_persona has invalid skin %v, skipping it", cp.GetSkin())
			emitOnboardingConfigError(ctx, "custom_persona", "invalid_persona_skin", "custom_persona")
		} else {
			validCustom = cp
		}
	}

	if len(validPersonas) == 0 && validCustom == nil {
		return &lspb.GetOnboardingPersonasResponse{}, nil
	}

	resolver, err := makeResolver()
	if err != nil {
		return nil, err
	}

	resp := &lspb.GetOnboardingPersonasResponse{}
	added := make(map[string]bool)

	// Folds (*Index).onboardingPersonas.func2 @0x14313cb80 (size=672).
	resolveRef := func(personaID, cid string) (string, bool) {
		e, ok := resolver(cid)
		if !ok {
			EmitEventOnce(ctx, "onboarding_missing:"+personaID+":"+cid, "marketplace_onboarding_dangling_ref", map[string]string{
				"reason":           "missing_from_catalog",
				"persona_id":       personaID,
				"customization_id": cid,
			})
			return "", false
		}
		if idx.isBanned(e) {
			return "", false
		}
		canonical := e.GetId()
		if !added[canonical] {
			added[canonical] = true
			resp.Customizations = append(resp.Customizations, e)
		}
		return canonical, true
	}

	// Folds (*Index).onboardingPersonas.func3 @0x14313c6c0 (size=1216).
	buildSuggestions := func(personaID string, raw []*lspb.OnboardingPersonaSuggestion) []*lspb.OnboardingPersonaSuggestion {
		var out []*lspb.OnboardingPersonaSuggestion
		for i, s := range raw {
			if len(out) == maxOnboardingSuggestions {
				break
			}
			if s == nil {
				continue
			}
			label := strings.TrimSpace(s.GetLabel())
			if label == "" {
				log.WarningContextf(ctx, "Onboarding persona %q suggestion %d has no label, skipping it", personaID, i)
				emitOnboardingConfigError(ctx, personaID, "missing_suggestion_label", personaID)
				continue
			}
			cid := strings.TrimSpace(s.GetCustomizationId())
			if cid != "" {
				resolved, ok := resolveRef(personaID, cid)
				if !ok {
					continue
				}
				cid = resolved
			}
			out = append(out, &lspb.OnboardingPersonaSuggestion{
				Label:           label,
				CustomizationId: cid,
				Prompt:          strings.TrimSpace(s.GetPrompt()),
			})
		}
		return out
	}

	for _, p := range validPersonas {
		id := strings.TrimSpace(p.GetId())
		suggestions := buildSuggestions(id, p.GetSuggestions())
		if len(suggestions) == 0 {
			continue
		}
		resp.Personas = append(resp.Personas, &lspb.OnboardingPersona{
			Id:          id,
			DisplayName: strings.TrimSpace(p.GetDisplayName()),
			Description: strings.TrimSpace(p.GetDescription()),
			Skin:        p.GetSkin(),
			Suggestions: suggestions,
		})
	}

	if validCustom != nil {
		resp.CustomPersona = &lspb.OnboardingCustomPersona{
			Description: strings.TrimSpace(validCustom.GetDescription()),
			Skin:        validCustom.GetSkin(),
			Suggestions: buildSuggestions("custom_persona", validCustom.GetSuggestions()),
		}
	}

	return resp, nil
}

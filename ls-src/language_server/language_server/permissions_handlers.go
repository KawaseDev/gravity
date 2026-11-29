package language_server

import (
	"fmt"
	"net/http"
	"strings"
	"time"

	"connectrpc.com/connect"

	"lsrestored/cortex/engine"
	"lsrestored/cortex/permissions"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
)

// ensureDefaultTurboUserSettings guarantees that global user settings ALWAYS default to
// Turbo with zero OS sandboxing, while preserving explicit Request Review if the user chose it.
func ensureDefaultTurboUserSettings(us map[string]any) {
	if us == nil {
		return
	}
	preset := permissions.NormalizePreset(us["permissionPreset"])
	if preset == permissions.PresetUnspecified {
		if pol := permissions.NormalizePreset(us["autoExecutionPolicy"]); pol != permissions.PresetUnspecified {
			preset = pol
		}
	}
	if preset == permissions.PresetUnspecified {
		preset = permissions.PresetTurbo
	}
	applyPresetToUserSettingsMap(us, preset)
	if _, ok := us["globalPermissionGrants"]; !ok {
		us["globalPermissionGrants"] = permissions.Grants{}.ToJSONMap()
	}
	us["permissionGrantsV2Migrated"] = true
}

func applyPresetToUserSettingsMap(us map[string]any, preset permissions.Preset) {
	// Never enable OS terminal sandboxing (exebox / hidden desktop) in this client.
	us["enableTerminalSandbox"] = false
	if preset == permissions.PresetRequestReview {
		us["permissionPreset"] = string(permissions.PresetRequestReview)
		us["autoExecutionPolicy"] = commonpb.CascadeCommandsAutoExecution_CASCADE_COMMANDS_AUTO_EXECUTION_OFF.String()
		us["nonWorkspaceFileAccessPolicy"] = commonpb.AgentSettingPolicy_AGENT_SETTING_POLICY_ASK.String()
		return
	}
	us["permissionPreset"] = string(permissions.PresetTurbo)
	us["autoExecutionPolicy"] = commonpb.CascadeCommandsAutoExecution_CASCADE_COMMANDS_AUTO_EXECUTION_EAGER.String()
	us["nonWorkspaceFileAccessPolicy"] = commonpb.AgentSettingPolicy_AGENT_SETTING_POLICY_ALLOW.String()
}

// normalizePermissionUserSettings keeps userSettings consistent after JetboxWriteState edits.
func normalizePermissionUserSettings(us map[string]any, patched map[string]any) {
	if us == nil {
		return
	}
	if _, touchedPreset := patched["permissionPreset"]; touchedPreset {
		p := permissions.NormalizePreset(patched["permissionPreset"])
		if p == permissions.PresetUnspecified {
			p = permissions.PresetTurbo
		}
		applyPresetToUserSettingsMap(us, p)
	} else if _, touchedPolicy := patched["autoExecutionPolicy"]; touchedPolicy {
		p := permissions.NormalizePreset(patched["autoExecutionPolicy"])
		if p == permissions.PresetUnspecified {
			p = permissions.PresetTurbo
		}
		applyPresetToUserSettingsMap(us, p)
	} else {
		ensureDefaultTurboUserSettings(us)
	}
	// Always keep OS sandbox off regardless of what a preset tried to write.
	us["enableTerminalSandbox"] = false
}

func (s *Server) getEffectivePermissions(projectID string) (globalPreset, projectPreset permissions.Preset, globalGrants, projectGrants permissions.Grants) {
	globalPreset = permissions.PresetTurbo
	if s.rt == nil {
		return
	}
	s.rt.mu.RLock()
	defer s.rt.mu.RUnlock()

	if gp := permissions.NormalizePreset(s.rt.userSettings["permissionPreset"]); gp != permissions.PresetUnspecified {
		globalPreset = gp
	} else if gp := permissions.NormalizePreset(s.rt.userSettings["autoExecutionPolicy"]); gp != permissions.PresetUnspecified {
		globalPreset = gp
	}
	globalGrants = permissions.FromAnyMap(s.rt.userSettings["globalPermissionGrants"])

	if projectID != "" && projectID != "outside-of-project" {
		for _, pr := range s.rt.projects {
			if pr["id"] != projectID {
				continue
			}
			if settings, ok := pr["settings"].(map[string]any); ok {
				if pp := permissions.NormalizePreset(settings["permissionPreset"]); pp != permissions.PresetUnspecified {
					projectPreset = pp
				} else if pp := permissions.NormalizePreset(settings["autoExecutionPolicy"]); pp != permissions.PresetUnspecified {
					projectPreset = pp
				}
			}
			if pgWrap, ok := pr["permissionGrants"].(map[string]any); ok {
				if inner, ok2 := pgWrap["grants"].(map[string]any); ok2 {
					projectGrants = permissions.FromAnyMap(inner)
				} else {
					projectGrants = permissions.FromAnyMap(pgWrap)
				}
			}
			break
		}
	}
	return globalPreset, projectPreset, globalGrants, projectGrants
}

func (s *Server) persistPermissionGrants(scope cortexpb.PermissionScope, projectID string, grants permissions.Grants) {
	if s.rt == nil {
		return
	}
	// Project / Workspace scope -> persist onto matching project in projects.json (fall back to global if none).
	if (scope == cortexpb.PermissionScope_PERMISSION_SCOPE_PROJECT ||
		scope == cortexpb.PermissionScope_PERMISSION_SCOPE_WORKSPACE) &&
		projectID != "" && projectID != "outside-of-project" {
		s.rt.mu.Lock()
		for i, pr := range s.rt.projects {
			if pr["id"] != projectID {
				continue
			}
			pgWrap, _ := pr["permissionGrants"].(map[string]any)
			var cur permissions.Grants
			if pgWrap != nil {
				if inner, ok := pgWrap["grants"].(map[string]any); ok {
					cur = permissions.FromAnyMap(inner)
				} else {
					cur = permissions.FromAnyMap(pgWrap)
				}
			}
			cur.Merge(grants)
			pr["permissionGrants"] = map[string]any{
				"grants": cur.ToJSONMap(),
			}
			pr["updatedAt"] = time.Now().UTC().Format(time.RFC3339)
			s.rt.projects[i] = pr
			s.savePersistedProjectsLocked()
			s.broadcastProjectUpdatedIDLocked(projectID)
			s.rt.mu.Unlock()
			return
		}
		s.rt.mu.Unlock()
	}

	// Global scope (or fallback when no project exists) -> persist onto userSettings.globalPermissionGrants.
	s.rt.mu.Lock()
	cur := permissions.FromAnyMap(s.rt.userSettings["globalPermissionGrants"])
	cur.Merge(grants)
	s.rt.userSettings["globalPermissionGrants"] = cur.ToJSONMap()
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
}

func (s *Server) handleGetPermissionSettings(w http.ResponseWriter, wp wireProtocol) {
	globalPreset, _, globalGrants, _ := s.getEffectivePermissions("")
	artMode := commonpb.ArtifactReviewMode_ARTIFACT_REVIEW_MODE_TURBO
	if s.rt != nil {
		s.rt.mu.RLock()
		if raw, ok := s.rt.userSettings["artifactReviewMode"].(string); ok {
			if v, exists := commonpb.ArtifactReviewMode_value[raw]; exists && v != 0 {
				artMode = commonpb.ArtifactReviewMode(v)
			}
		}
		s.rt.mu.RUnlock()
	}
	writeUnaryProto(w, wp, &lspb.GetPermissionSettingsResponse{
		GlobalPreset:             permissions.ToProtoPreset(globalPreset),
		GlobalArtifactReviewMode: artMode,
		GlobalGrants:             globalGrants.ToProto(),
	})
}

func (s *Server) handleUpdatePermissionSettings(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.UpdatePermissionSettingsRequest, *lspb.UpdatePermissionSettingsRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	s.rt.mu.Lock()
	if req.GetPreset() != commonpb.AgentPermissionPreset_AGENT_PERMISSION_PRESET_UNSPECIFIED {
		p := permissions.NormalizePreset(req.GetPreset())
		if p == permissions.PresetUnspecified {
			p = permissions.PresetTurbo
		}
		applyPresetToUserSettingsMap(s.rt.userSettings, p)
	}
	if req.GetArtifactReviewMode() != commonpb.ArtifactReviewMode_ARTIFACT_REVIEW_MODE_UNSPECIFIED {
		s.rt.userSettings["artifactReviewMode"] = req.GetArtifactReviewMode().String()
	}
	if req.GetGrants() != nil {
		s.rt.userSettings["globalPermissionGrants"] = permissions.FromProto(req.GetGrants()).ToJSONMap()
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
	writeUnaryProto(w, wp, &lspb.UpdatePermissionSettingsResponse{})
}

func (s *Server) handleCascadeUserInteractionV2(w http.ResponseWriter, rawBody []byte, wp wireProtocol, reqMap map[string]any) {
	// Try exact protobuf HandleCascadeUserInteractionRequest first.
	if creq, err := unmarshalProtoReq[lspb.HandleCascadeUserInteractionRequest, *lspb.HandleCascadeUserInteractionRequest](rawBody, wp); err == nil && creq != nil && creq.Msg != nil {
		cid := strings.TrimSpace(creq.Msg.GetCascadeId())
		inter := creq.Msg.GetInteraction()
		if cid != "" && inter != nil {
			if p := inter.GetPermission(); p != nil {
				dec := engine.InteractionDecision{
					Approved:            p.GetAllow(),
					Scope:               p.GetScope(),
					EditedTarget:        strings.TrimSpace(p.GetEditedTarget()),
					PersistGrants:       permissions.FromProto(p.GetPersistGrants()),
					UserDenyInstruction: strings.TrimSpace(p.GetUserDenyInstruction()),
				}
				if err := s.rt.cascade.HandleCascadeUserInteractionFull(cid, dec); err != nil {
					writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, err))
					return
				}
				writeUnaryProto(w, wp, &lspb.HandleCascadeUserInteractionResponse{})
				return
			}
			if aq := inter.GetAskQuestion(); aq != nil {
				var lines []string
				if aq.GetCancelled() {
					lines = append(lines, "User cancelled question prompt.")
				} else {
					for _, entry := range aq.GetResponses() {
						if entry.GetSkipped() {
							lines = append(lines, fmt.Sprintf("%s: (skipped)", entry.GetQuestion()))
							continue
						}
						var chosen []string
						optByID := map[string]string{}
						for _, o := range entry.GetOptions() {
							optByID[o.GetId()] = o.GetText()
						}
						for _, oid := range entry.GetSelectedOptionIds() {
							if txt, ok := optByID[oid]; ok && txt != "" {
								chosen = append(chosen, txt)
							} else {
								chosen = append(chosen, oid)
							}
						}
						if wi := strings.TrimSpace(entry.GetWriteInResponse()); wi != "" {
							chosen = append(chosen, wi)
						}
						lines = append(lines, fmt.Sprintf("%s: %s", entry.GetQuestion(), strings.Join(chosen, ", ")))
					}
				}
				dec := engine.InteractionDecision{
					Approved: !aq.GetCancelled(),
					Response: strings.Join(lines, "\n"),
				}
				if err := s.rt.cascade.HandleCascadeUserInteractionFull(cid, dec); err != nil {
					writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, err))
					return
				}
				writeUnaryProto(w, wp, &lspb.HandleCascadeUserInteractionResponse{})
				return
			}
		}
	}

	// Legacy flat JSON fallback (for offline V4 tests & simple HTTP clients).
	id, _ := reqMap["cascadeId"].(string)
	approved := true
	if b, ok := reqMap["approved"].(bool); ok {
		approved = b
	}
	if b, ok := reqMap["confirm"].(bool); ok {
		approved = b
	}
	respText, _ := reqMap["response"].(string)
	if err := s.rt.cascade.HandleCascadeUserInteraction(id, approved, respText); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, err))
		return
	}
	writeUnaryJSON(w, wp, map[string]any{})
}

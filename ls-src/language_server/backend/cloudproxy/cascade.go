package cloudproxy

import (
	"cmp"
	"slices"
	"strings"

	rapv1mainpb "lsrestored/gen/google/gca/aicode/v1main_remote_agent_proxy_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	rappb "lsrestored/gen/third_party/jetski/remote_agent_proxy_pb/remote_agent_proxy_go_proto"
)

// orig: google3/third_party/jetski/language_server/backend/cloudproxy/cloudproxy.buildSendRequest @0x14357d0c0 pclntab_size=1536 conf=high
func buildSendRequest(cascadeID string, req *lspb.SendUserCascadeMessageRequest) *rapv1mainpb.SendUserCascadeMessageRequest {
	prompt := buildTypedProxyPrompt(req)
	continueExecution := isContinueExecution(req)

	var overrides *rappb.ConfigOverrides
	if !continueExecution {
		plannerCfg := req.GetCascadeConfig().GetPlannerConfig()
		model := plannerCfg.GetPlanModel()
		if model == commonpb.Model_MODEL_UNSPECIFIED {
			model = plannerCfg.GetRequestedModel().GetModel()
		}
		if model != commonpb.Model_MODEL_UNSPECIFIED {
			overrides = &rappb.ConfigOverrides{
				Model:      model,
				Autonomous: false,
			}
		}
	}

	var permissionsConfig *commonpb.PermissionGrantsConfig
	if ask := req.GetCascadeConfig().GetPlannerConfig().GetToolConfig().GetPermissionConfig().GetEffectiveGrants().GetAsk(); len(ask) > 0 {
		permissionsConfig = &commonpb.PermissionGrantsConfig{
			Ask: ask,
		}
	}

	return &rapv1mainpb.SendUserCascadeMessageRequest{
		CascadeId:         cascadeID,
		MessageText:       prompt.text,
		Items:             prompt.items,
		DeliveryStrategy:  req.GetDeliveryStrategy(),
		ContinueExecution: continueExecution,
		ConfigOverrides:   overrides,
		Media:             prompt.media,
		ArtifactComments:  req.GetArtifactComments(),
		FileDiffComments:  req.GetFileDiffComments(),
		FileComments:      req.GetFileComments(),
		Tags:              req.GetTags(),
		ClientMessageId:   req.GetClientMessageId(),
		PermissionsConfig: permissionsConfig,
	}
}

// orig: google3/third_party/jetski/language_server/backend/cloudproxy/cloudproxy.isContinueExecution @0x14357d6c0 pclntab_size=160 conf=high
func isContinueExecution(req *lspb.SendUserCascadeMessageRequest) bool {
	return len(req.GetItems()) == 0 &&
		len(req.GetMedia()) == 0 &&
		len(req.GetArtifactComments()) == 0 &&
		len(req.GetFileDiffComments()) == 0 &&
		len(req.GetFileComments()) == 0 &&
		len(req.GetAdditionalSteps()) == 0
}

// orig: google3/third_party/jetski/language_server/backend/cloudproxy/cloudproxy.hasPromptItem @0x14357d760 pclntab_size=160 conf=high
func hasPromptItem(item *commonpb.TextOrScopeItem) bool {
	if item.GetItem() != nil {
		return true
	}
	return strings.TrimSpace(item.GetText()) != ""
}

// orig: google3/third_party/jetski/language_server/backend/cloudproxy/cloudproxy.hasSendContent @0x14357d800 pclntab_size=384 conf=high
func hasSendContent(req *rapv1mainpb.SendUserCascadeMessageRequest) bool {
	if strings.TrimSpace(req.GetMessageText()) != "" || slices.ContainsFunc(req.GetItems(), hasPromptItem) {
		return true
	}
	if slices.ContainsFunc(req.GetMedia(), func(m *commonpb.Media) bool { return len(m.GetInlineData()) > 0 }) {
		return true
	}
	return len(req.GetArtifactComments()) > 0 ||
		len(req.GetFileDiffComments()) > 0 ||
		len(req.GetFileComments()) > 0
}

// orig: google3/third_party/jetski/language_server/backend/cloudproxy/cloudproxy.hasStartContent @0x14357d980 pclntab_size=352 conf=high
func hasStartContent(req *rapv1mainpb.StartCascadeRequest) bool {
	if strings.TrimSpace(req.GetInitialPrompt()) != "" || slices.ContainsFunc(req.GetItems(), hasPromptItem) {
		return true
	}
	return slices.ContainsFunc(req.GetMedia(), func(m *commonpb.Media) bool { return len(m.GetInlineData()) > 0 })
}

// orig: google3/third_party/jetski/language_server/backend/cloudproxy/cloudproxy.buildStartRequest @0x143584400 pclntab_size=1856 conf=high
func buildStartRequest(
	startReq *lspb.StartCascadeRequest,
	preset commonpb.AgentPermissionPreset,
	sendReq *lspb.SendUserCascadeMessageRequest,
) *rapv1mainpb.StartCascadeRequest {
	cloudOpts := startReq.GetCloudOptions()
	prompt := buildProxyPrompt(sendReq)
	plannerCfg := sendReq.GetCascadeConfig().GetPlannerConfig()

	env := &rappb.Environment{
		ExecutionIdentity: cloudOpts.GetExecutionIdentity(),
	}
	if cloudOpts.GetEnvironmentType() == lspb.StartCascadeRequest_CloudOptions_ENVIRONMENT_TYPE_CAPSULE {
		env.Provider = &rappb.Environment_Capsule{
			Capsule: &rappb.Environment_CapsuleConfig{
				CapsuleId: cloudOpts.GetCapsuleId(),
			},
		}
	}
	if env.Provider == nil && env.ExecutionIdentity == "" {
		env = nil
	}

	plannerModel := plannerCfg.GetPlanModel()
	if plannerModel == commonpb.Model_MODEL_UNSPECIFIED {
		plannerModel = plannerCfg.GetRequestedModel().GetModel()
	}
	model := cmp.Or(plannerModel, startReq.GetRequestedModel())
	autonomous := plannerCfg.GetAutonomous()

	var overrides *rappb.ConfigOverrides
	if model != commonpb.Model_MODEL_UNSPECIFIED || autonomous {
		overrides = &rappb.ConfigOverrides{
			Model:      model,
			Autonomous: autonomous,
		}
	}
	if preset != commonpb.AgentPermissionPreset_AGENT_PERMISSION_PRESET_UNSPECIFIED {
		if overrides == nil {
			overrides = &rappb.ConfigOverrides{}
		}
		overrides.PermissionPreset = preset
	}

	var permissionsConfig *commonpb.PermissionGrantsConfig
	if ask := sendReq.GetCascadeConfig().GetPlannerConfig().GetToolConfig().GetPermissionConfig().GetEffectiveGrants().GetAsk(); len(ask) > 0 {
		permissionsConfig = &commonpb.PermissionGrantsConfig{
			Ask: ask,
		}
	}

	return &rapv1mainpb.StartCascadeRequest{
		InitialPrompt:     prompt.text,
		Items:             prompt.items,
		WorkspaceUris:     nil,
		Environment:       env,
		ConfigOverrides:   overrides,
		ProjectId:         startReq.GetProjectEnvConfig().GetProjectId(),
		Media:             prompt.media,
		Tags:              sendReq.GetTags(),
		ClientMessageId:   sendReq.GetClientMessageId(),
		PermissionsConfig: permissionsConfig,
	}
}

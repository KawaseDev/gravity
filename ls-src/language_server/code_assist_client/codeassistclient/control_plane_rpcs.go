package codeassistclient

import (
	"context"
	"crypto/tls"
	"errors"
	"fmt"
	"io"
	"strings"
	"time"

	"google.golang.org/grpc"
	"google.golang.org/grpc/connectivity"
	"google.golang.org/grpc/keepalive"
	grpcstatus "google.golang.org/grpc/status"
	"google.golang.org/protobuf/encoding/protojson"
	"google.golang.org/protobuf/proto"
	"google.golang.org/protobuf/types/known/structpb"

	baictelpb "lsrestored/gen/google/cloud/businessaicode/v1beta_telemetry_service_go_proto"
	jetskipb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_jetski_service_go_proto"
	predpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	thinmintpb "lsrestored/gen/security/thinmint/proto/core/core_go_proto"
	geminicoderpb "lsrestored/gen/third_party/gemini_coder/proto/gemini_coder_go_proto"
	apipb "lsrestored/gen/third_party/jetski/api_server_pb/api_server_go_proto"
	pluginspb "lsrestored/gen/third_party/jetski/cascade_plugins_pb/cascade_plugins_go_proto"
	chatpb "lsrestored/gen/third_party/jetski/chat_pb/chat_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/metadata_provider"
	"lsrestored/model_api/codecs/ccpa"
	"lsrestored/model_api/common/videounderstanding"
	"lsrestored/model_api/common/websearch"
	"lsrestored/modelapiinterface"
	"lsrestored/models/model_config"
)

const (
	voiceStreamMethodPath   = "/google.gca.aicode.v1alpha.JetskiRemoteAgentProxyService/StreamVoice"
	voiceKeepaliveTime      = 30 * time.Second
	voiceKeepaliveTimeout   = 10 * time.Second
	voiceIdleTimeout        = 5 * time.Minute
	bundleDirDeniedCacheTTL = time.Hour
	videoSummaryPrompt      = "Describe this video in A LOT OF detail. This text will be used in place of the video to answer questions about the video."
)

// BattleModeOverrides fetches battle-mode override configuration via JetskiService.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).BattleModeOverrides @0x142d62140 pclntab_size=192 conf=high
func (c *CodeAssistClient) BattleModeOverrides(ctx context.Context, req *jetskipb.BattleModeOverridesRequest) (*jetskipb.BattleModeOverridesResponse, error) {
	if req == nil {
		req = &jetskipb.BattleModeOverridesRequest{}
	}
	resp := &jetskipb.BattleModeOverridesResponse{}
	if err := doJetskiRequestAndUnmarshal(ctx, c, "battleModeOverrides", req, resp); err != nil {
		return nil, err
	}
	return resp, nil
}

// BattleModeAutoTrigger checks battle-mode auto-trigger eligibility via JetskiService.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).BattleModeAutoTrigger @0x142d62200 pclntab_size=224 conf=high
func (c *CodeAssistClient) BattleModeAutoTrigger(ctx context.Context, req *jetskipb.BattleModeAutoTriggerRequest) (*jetskipb.BattleModeAutoTriggerResponse, error) {
	if req == nil {
		req = &jetskipb.BattleModeAutoTriggerRequest{}
	}
	resp := &jetskipb.BattleModeAutoTriggerResponse{}
	if err := doJetskiRequestAndUnmarshal(ctx, c, "battleModeAutoTrigger", req, resp); err != nil {
		return nil, err
	}
	return resp, nil
}

// CheckUrlDenylist checks a URL against the server URL denylist via JetskiService.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).CheckUrlDenylist @0x142d622e0 pclntab_size=224 conf=high
func (c *CodeAssistClient) CheckUrlDenylist(ctx context.Context, req *jetskipb.CheckUrlDenylistRequest) (*jetskipb.CheckUrlDenylistResponse, error) {
	resp := &jetskipb.CheckUrlDenylistResponse{}
	if err := doJetskiRequestAndUnmarshal(ctx, c, "checkUrlDenylist", req, resp); err != nil {
		return nil, err
	}
	return resp, nil
}

// CheckUrlAntivirus checks a URL via the server antivirus endpoint on JetskiService.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).CheckUrlAntivirus @0x142d623c0 pclntab_size=224 conf=high
func (c *CodeAssistClient) CheckUrlAntivirus(ctx context.Context, req *jetskipb.CheckUrlAntivirusRequest) (*jetskipb.CheckUrlAntivirusResponse, error) {
	resp := &jetskipb.CheckUrlAntivirusResponse{}
	if err := doJetskiRequestAndUnmarshal(ctx, c, "checkUrlAntivirus", req, resp); err != nil {
		return nil, err
	}
	return resp, nil
}

// FetchFromTrawlerCache fetches cached web content via JetskiService:fetchFromTrawlerCache.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).FetchFromTrawlerCache @0x142d624a0 pclntab_size=224 conf=high
func (c *CodeAssistClient) FetchFromTrawlerCache(ctx context.Context, req *jetskipb.FetchFromTrawlerCacheRequest) (*jetskipb.FetchFromTrawlerCacheResponse, error) {
	resp := &jetskipb.FetchFromTrawlerCacheResponse{}
	if err := doJetskiRequestAndUnmarshal(ctx, c, "fetchFromTrawlerCache", req, resp); err != nil {
		return nil, err
	}
	return resp, nil
}

// SendBAICTelemetry sends business AI code telemetry to the BAIC sendTelemetry endpoint.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).SendBAICTelemetry @0x142d65820 pclntab_size=896 conf=high
func (c *CodeAssistClient) SendBAICTelemetry(ctx context.Context, req *baictelpb.SendTelemetryRequest) (*baictelpb.SendTelemetryResponse, error) {
	if !c.IsBusinessLicensed(ctx) {
		return &baictelpb.SendTelemetryResponse{}, nil
	}
	if _, err := c.AuthProvider.GetEntitlement(ctx); err != nil {
		return nil, fmt.Errorf("failed to get entitlement: %w", err)
	}
	targetURL, err := c.getBusinessAICodeResourceURL(ctx, "sendTelemetry", nil)
	if err != nil {
		return nil, fmt.Errorf("failed to construct BAIC SendTelemetry URL: %w", err)
	}
	resp := &baictelpb.SendTelemetryResponse{}
	if err := doPostAndUnmarshalWithErrorReport(ctx, c, targetURL, req, resp, false); err != nil {
		return nil, fmt.Errorf("failed to send BAIC telemetry: %w", err)
	}
	return resp, nil
}

// RegisterInteraction records a user interaction via JetskiService:registerInteraction.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).RegisterInteraction @0x142d68d20 pclntab_size=224 conf=high
func (c *CodeAssistClient) RegisterInteraction(ctx context.Context, req *jetskipb.RegisterInteractionRequest) (*jetskipb.RegisterInteractionResponse, error) {
	resp := &jetskipb.RegisterInteractionResponse{}
	if err := doJetskiRequestAndUnmarshal(ctx, c, "registerInteraction", req, resp); err != nil {
		return nil, err
	}
	return resp, nil
}

// GetImageGeneration generates an image via CCPA GenerateContent using the configured image model.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GetImageGeneration @0x142d780a0 pclntab_size=448 conf=high
func (c *CodeAssistClient) GetImageGeneration(ctx context.Context, req *modelapiinterface.ImageGenerationRequest) (*modelapiinterface.ImageGenerationResponse, error) {
	if req == nil {
		return nil, errors.New("image generation request is nil")
	}
	modelID, err := c.getImageGenerationModelID(ctx)
	if err != nil {
		return nil, err
	}
	ccpaReq, err := ccpa.BuildImageGenerationRequest(req, time.Now().UnixMilli())
	if err != nil {
		return nil, err
	}
	ccpaReq.Model = modelID
	modelInfo, err := c.getModelInfoByModelId(ctx, modelID)
	if err != nil {
		return nil, err
	}
	resp, err := c.GenerateContent(ctx, ccpaReq, modelInfo)
	if err != nil {
		return nil, err
	}
	out, err := ccpa.ExtractGeneratedImage(resp.GetResponse())
	if err != nil {
		return nil, err
	}
	if out.ModelName == "" {
		out.ModelName = modelID
	}
	return out, nil
}

// GetVideoSummarization summarizes raw video bytes via GenerateStream using a video-capable or flash-tier model.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GetVideoSummarization @0x142d78260 pclntab_size=1728 conf=high
func (c *CodeAssistClient) GetVideoSummarization(ctx context.Context, req *modelapiinterface.VideoSummarizationRequest) (*modelapiinterface.VideoSummarizationResponse, error) {
	if req == nil {
		return nil, errors.New("video summarization request is nil")
	}
	if len(req.VideoBytes) == 0 {
		return nil, errors.New("video summarization request has empty video bytes")
	}
	targetModel := req.ChatModel
	mimeType := req.MIMEType
	if mimeType == "" {
		mimeType = "video/mp4"
	}
	if targetModel != commonpb.Model_MODEL_UNSPECIFIED {
		info, err := c.getModelInfoFromKey(ctx, targetModel)
		if err != nil || !model_config.IsSupportedMimeType(info, mimeType) {
			targetModel = commonpb.Model_MODEL_UNSPECIFIED
		}
	}
	if targetModel == commonpb.Model_MODEL_UNSPECIFIED {
		var err error
		targetModel, err = c.getFlashTierModel(ctx)
		if err != nil {
			return nil, err
		}
	}

	stream, err := c.GenerateStream(ctx, &GenerateStreamRequest{
		Model:       targetModel,
		RequestType: modelapiinterface.RequestType("video_summarization"),
		Messages: []*chatpb.ChatMessagePrompt{
			{
				Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER,
				Prompt: videoSummaryPrompt,
				Media: []*commonpb.Media{
					{
						MimeType: mimeType,
						Payload:  &commonpb.Media_InlineData{InlineData: req.VideoBytes},
					},
				},
			},
		},
	})
	if err != nil {
		return nil, err
	}
	defer stream.Close()

	var sb strings.Builder
	for stream.Receive() {
		if chunk := stream.Msg(); chunk != nil {
			sb.WriteString(chunk.DeltaText)
		}
	}
	if err := stream.Err(); err != nil {
		return nil, err
	}
	return &modelapiinterface.VideoSummarizationResponse{Summary: sb.String()}, nil
}

// convertAgentPluginCommand converts a JetskiService AgentPluginCommand into CascadePluginCommand.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.convertAgentPluginCommand @0x142d881a0 pclntab_size=1024 conf=high
func convertAgentPluginCommand(src *jetskipb.AgentPluginCommand) *pluginspb.CascadePluginCommand {
	if src == nil {
		return nil
	}
	out := &pluginspb.CascadePluginCommand{}
	if tpl := src.GetCommandTemplate(); tpl != nil {
		env := make(map[string]string, len(tpl.GetEnv()))
		for k, v := range tpl.GetEnv() {
			env[k] = v
		}
		out.Template = &pluginspb.CascadePluginCommandTemplate{
			Command: tpl.GetCommand(),
			Args:    append([]string(nil), tpl.GetArgs()...),
			Env:     env,
		}
	}
	for _, v := range src.GetVariables() {
		if v == nil {
			continue
		}
		out.Variables = append(out.Variables, &pluginspb.CascadePluginCommandVariable{
			Name:        v.GetName(),
			Title:       v.GetTitle(),
			Description: v.GetDescription(),
			Link:        v.GetLink(),
		})
	}
	return out
}

// convertAgentPluginToCascadePluginTemplate converts a JetskiService AgentPlugin into CascadePluginTemplate.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.convertAgentPluginToCascadePluginTemplate @0x142d885a0 pclntab_size=1696 conf=high
func convertAgentPluginToCascadePluginTemplate(src *jetskipb.AgentPlugin) *pluginspb.CascadePluginTemplate {
	if src == nil {
		return nil
	}
	out := &pluginspb.CascadePluginTemplate{
		Title:             src.GetName(),
		Id:                src.GetUid(),
		Link:              src.GetLink(),
		Description:       src.GetDescription(),
		InstallationCount: src.GetInstallationCount(),
		TrustLevel:        src.GetTrustLevel(),
		Readme:            src.GetReadme(),
	}
	switch cfg := src.Configuration.(type) {
	case *jetskipb.AgentPlugin_Local:
		if cfg.Local != nil {
			cmds := make(map[string]*pluginspb.CascadePluginCommand, len(cfg.Local.GetCommands()))
			for k, v := range cfg.Local.GetCommands() {
				cmds[k] = convertAgentPluginCommand(v)
			}
			out.Commands = cmds
			out.Configuration = &pluginspb.CascadePluginTemplate_Local{
				Local: &pluginspb.CascadePluginLocalConfig{Commands: cmds},
			}
		}
	case *jetskipb.AgentPlugin_Remote:
		if cfg.Remote != nil && cfg.Remote.GetRemoteTemplate() != nil {
			rt := cfg.Remote.GetRemoteTemplate()
			hdrs := make(map[string]string, len(rt.GetHeaders()))
			for k, v := range rt.GetHeaders() {
				hdrs[k] = v
			}
			out.Configuration = &pluginspb.CascadePluginTemplate_Remote{
				Remote: &pluginspb.CascadePluginRemoteConfig{
					Template: &pluginspb.CascadePluginRemoteConfigTemplate{
						ServerUrl:        rt.GetServerUrl(),
						Headers:          hdrs,
						AuthProviderType: rt.GetAuthProviderType(),
					},
				},
			}
		}
	}
	return out
}

// GetAvailableCascadePlugins lists Cascade plugins via GET JetskiService agentPlugins.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GetAvailableCascadePlugins @0x142d88c40 pclntab_size=928 conf=high
func (c *CodeAssistClient) GetAvailableCascadePlugins(ctx context.Context, req *lspb.GetAvailableCascadePluginsRequest) (*lspb.GetAvailableCascadePluginsResponse, error) {
	if c.HasNoCCPAAccess() {
		return nil, fmt.Errorf("plugins not supported for this auth method")
	}
	var params map[string]string
	if q := strings.TrimSpace(req.GetSearchQuery()); q != "" {
		params = map[string]string{"filter": q}
	}
	resp := &jetskipb.ListAgentPluginsResponse{}
	if err := doJetskiListAndUnmarshal(ctx, c, "agentPlugins", params, resp); err != nil {
		return nil, err
	}
	plugins := make([]*pluginspb.CascadePluginTemplate, 0, len(resp.GetAgentPlugins()))
	for _, p := range resp.GetAgentPlugins() {
		plugins = append(plugins, convertAgentPluginToCascadePluginTemplate(p))
	}
	return &lspb.GetAvailableCascadePluginsResponse{Plugins: plugins}, nil
}

// GetCascadePluginById fetches a single Cascade plugin by ID via GET JetskiService agentPlugins/<id>.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GetCascadePluginById @0x142d88fe0 pclntab_size=480 conf=high
func (c *CodeAssistClient) GetCascadePluginById(ctx context.Context, req *lspb.GetCascadePluginByIdRequest) (*lspb.GetCascadePluginByIdResponse, error) {
	if c.HasNoCCPAAccess() {
		return nil, fmt.Errorf("plugins not supported for this auth method")
	}
	resource := fmt.Sprintf("%s/%s", "agentPlugins", req.GetPluginId())
	p := &jetskipb.AgentPlugin{}
	if err := doJetskiGetResourceAndUnmarshal(ctx, c, resource, p); err != nil {
		return nil, err
	}
	return &lspb.GetCascadePluginByIdResponse{
		Plugin: convertAgentPluginToCascadePluginTemplate(p),
	}, nil
}

// GetBuildWithGooglePlugins lists Build-with-Google plugins via GET JetskiService buildWithGooglePlugins.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GetBuildWithGooglePlugins @0x142d891c0 pclntab_size=416 conf=high
func (c *CodeAssistClient) GetBuildWithGooglePlugins(ctx context.Context, _ *lspb.GetBuildWithGooglePluginsRequest) (*lspb.GetBuildWithGooglePluginsResponse, error) {
	if c.HasNoCCPAAccess() {
		return nil, fmt.Errorf("plugins not supported for this auth method")
	}
	resp := &jetskipb.ListBuildWithGooglePluginsResponse{}
	if err := doJetskiListAndUnmarshal(ctx, c, "buildWithGooglePlugins", nil, resp); err != nil {
		return nil, err
	}
	return &lspb.GetBuildWithGooglePluginsResponse{Plugins: resp.GetBuildWithGooglePlugins()}, nil
}

// ListCascadeNuxes lists server-driven Cascade NUX entries via GET JetskiService cascadeNuxes.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).ListCascadeNuxes @0x142d89360 pclntab_size=672 conf=high
func (c *CodeAssistClient) ListCascadeNuxes(ctx context.Context, _ *apipb.GetCascadeNuxesRequest) (*apipb.GetCascadeNuxesResponse, error) {
	if c.HasNoCCPAAccess() {
		return nil, fmt.Errorf("nuxes not supported for this auth method")
	}
	resp := &jetskipb.ListCascadeNuxesResponse{}
	if err := doJetskiListAndUnmarshal(ctx, c, "cascadeNuxes", nil, resp); err != nil {
		return nil, err
	}
	c.recordAIPolicySoftBlockNux(ctx, resp.GetCascadeNuxes())
	nuxes := make([]*commonpb.CascadeNUXConfig, 0, len(resp.GetCascadeNuxes()))
	for _, n := range resp.GetCascadeNuxes() {
		if n == nil {
			continue
		}
		var interactions []commonpb.CascadeNUXInteractionType
		for _, inter := range n.GetAvailableInteractions() {
			interactions = append(interactions, commonpb.CascadeNUXInteractionType(inter))
		}
		nuxes = append(nuxes, &commonpb.CascadeNUXConfig{
			Uid:                   uint32(n.GetUid()),
			Location:              commonpb.CascadeNUXLocation(n.GetLocation()),
			Trigger:               commonpb.CascadeNUXTrigger(n.GetTrigger()),
			AnalyticsEventName:    n.GetAnalyticsEvent(),
			LearnMoreUrl:          n.GetLearnMoreUri(),
			Priority:              n.GetPriority(),
			Icon:                  commonpb.CascadeNUXIcon(n.GetIcon()),
			RequiresIdleCascade:   n.GetRequiresIdleCascade(),
			Title:                 n.GetTitle(),
			Body:                  n.Body,
			ImageUrl:              n.ImageUrl,
			VideoUrl:              n.VideoUrl,
			AvailableInteractions: interactions,
			LearnMoreButtonText:   n.LearnMoreButtonText,
			PrimaryCtaText:        n.PrimaryCtaText,
			FileUrl:               n.FileUrl,
			FileContent:           n.FileContent,
			G1RedirectUrl:         n.G1RedirectUrl,
			Session:               commonpb.CascadeNUXSession(n.GetSession()),
		})
	}
	return &apipb.GetCascadeNuxesResponse{Nuxes: nuxes}, nil
}

// UploadPerformanceProfile is a no-op stub returning an empty response in the release binary.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).UploadPerformanceProfile @0x142d89600 pclntab_size=64 conf=high
func (c *CodeAssistClient) UploadPerformanceProfile(_ context.Context, _ *jetskipb.UploadPerformanceProfileRequest) (*jetskipb.UploadPerformanceProfileResponse, error) {
	return &jetskipb.UploadPerformanceProfileResponse{}, nil
}

// newVoiceStream opens a bidirectional gRPC stream on /google.gca.aicode.v1alpha.JetskiRemoteAgentProxyService/StreamVoice.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).newVoiceStream @0x142d8df00 pclntab_size=960 conf=high
func (c *CodeAssistClient) newVoiceStream(ctx context.Context, desc *grpc.StreamDesc) (grpc.ClientStream, error) {
	conn, probe, err := c.voiceClientConn(ctx)
	if err != nil {
		return nil, err
	}
	stream, err := conn.NewStream(ctx, desc, voiceStreamMethodPath)
	if err != nil {
		attrs := DialFailureAttrs(err)
		if probe != nil {
			for k, v := range probe.Attrs() {
				attrs[k] = v
			}
		}
		attrs["conn_state"] = conn.GetState().String()
		_ = grpcstatus.Code(err)
		c.dropVoiceConnIfBroken(conn)
		return nil, err
	}
	return stream, nil
}

// dropVoiceConnIfBroken drops conn if its gRPC connectivity state is TransientFailure or Shutdown.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).dropVoiceConnIfBroken @0x142d8e2c0 pclntab_size=128 conf=high
func (c *CodeAssistClient) dropVoiceConnIfBroken(conn *grpc.ClientConn) {
	if conn == nil {
		return
	}
	st := conn.GetState()
	if st == connectivity.TransientFailure || st == connectivity.Shutdown {
		c.dropVoiceConn(conn)
	}
}

// dropVoiceConn closes and clears the cached voice gRPC connection if it still matches conn.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).dropVoiceConn @0x142d8e340 pclntab_size=448 conf=high
func (c *CodeAssistClient) dropVoiceConn(conn *grpc.ClientConn) {
	c.voiceConnMu.Lock()
	var toClose *grpc.ClientConn
	if c.voiceConn == conn {
		toClose = c.voiceConn
		c.voiceConn = nil
		c.voiceConnKey = ""
		c.voiceProbe = nil
	}
	c.voiceConnMu.Unlock()
	if toClose != nil {
		if err := toClose.Close(); err != nil {
			log.Warningf("closing voice gRPC connection: %v", err)
		}
	}
}

// voiceClientConn returns or lazily dials a persistent TLS + keepalive gRPC ClientConn for voice streaming.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).voiceClientConn @0x142d8e500 pclntab_size=2176 conf=high
func (c *CodeAssistClient) voiceClientConn(ctx context.Context) (*grpc.ClientConn, *DialProbe, error) {
	target := c.AICodeGRPCEndpoint(ctx)
	caState := resolveCustomCAFileState()
	key := fmt.Sprintf("%s|%t|%s", target, caState.path != "", caState.path)

	c.voiceConnMu.Lock()
	if c.voiceConn != nil && c.voiceConnKey == key && c.voiceConn.GetState() != connectivity.Shutdown {
		conn, probe := c.voiceConn, c.voiceProbe
		c.voiceConnMu.Unlock()
		return conn, probe, nil
	}
	c.voiceConnMu.Unlock()

	tlsCfg := &tls.Config{MinVersion: tls.VersionTLS12}
	if pool := loadCustomRootCAs(caState); pool != nil {
		tlsCfg.RootCAs = pool
	}
	probe := &DialProbe{}
	creds := probe.Credentials(tlsCfg)
	conn, err := grpc.NewClient(
		target,
		grpc.WithTransportCredentials(creds),
		grpc.WithIdleTimeout(voiceIdleTimeout),
		grpc.WithKeepaliveParams(keepalive.ClientParameters{
			Time:                voiceKeepaliveTime,
			Timeout:             voiceKeepaliveTimeout,
			PermitWithoutStream: true,
		}),
	)
	if err != nil {
		return nil, probe, err
	}

	c.voiceConnMu.Lock()
	prev := c.voiceConn
	c.voiceConn = conn
	c.voiceConnKey = key
	c.voiceProbe = probe
	c.voiceConnMu.Unlock()

	if prev != nil {
		if err := prev.Close(); err != nil {
			log.WarningContextf(ctx, "closing previous voice gRPC connection: %v", err)
		}
	}
	return conn, probe, nil
}

// SkipTelemetry reports whether backend user settings disable telemetry or force-disable data collection.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).SkipTelemetry @0x142da43a0 pclntab_size=160 conf=high
func (c *CodeAssistClient) SkipTelemetry(ctx context.Context) bool {
	if c.telemetryLocked.Load() {
		return true
	}
	info, err := c.fetchUserSettings(ctx, false)
	if err != nil || info == nil || info.GetUserSettings() == nil {
		return false
	}
	us := info.GetUserSettings()
	return !us.GetTelemetryEnabled() || us.GetUserDataCollectionForceDisabled()
}

// RecordTrajectorySegmentAnalytics sends a trajectory segment to JetskiService:recordTrajectoryAnalytics.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).RecordTrajectorySegmentAnalytics @0x142da4440 pclntab_size=800 conf=high
func (c *CodeAssistClient) RecordTrajectorySegmentAnalytics(
	ctx context.Context,
	traj *geminicoderpb.Trajectory,
	startStepIndex uint32,
	startGeneratorMetadataIndex uint32,
	experimentIDs []int32,
) error {
	if c.HasNoCCPAAccess() || c.SkipTelemetry(ctx) {
		return nil
	}
	trajStruct, err := toStructPB(traj)
	if err != nil {
		return fmt.Errorf("marshal trajectory: %w", err)
	}
	metaStruct, err := toStructPB(metadata_provider.GetMetadata())
	if err != nil {
		return fmt.Errorf("marshal metadata: %w", err)
	}
	req := &jetskipb.RecordTrajectoryAnalyticsRequest{
		Trajectory:                  trajStruct,
		StartStepIndex:              int32(startStepIndex),
		StartGeneratorMetadataIndex: int32(startGeneratorMetadataIndex),
		Metadata:                    metaStruct,
		MendelExperimentIds:         experimentIDs,
	}
	return doJetskiRequestAndUnmarshal(ctx, c, "recordTrajectoryAnalytics", req, &jetskipb.RecordTrajectoryAnalyticsResponse{})
}

// WriteTrajectoryACLs sets trajectory access control via JetskiService:writeTrajectoryAcls.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).WriteTrajectoryACLs @0x142da4760 pclntab_size=320 conf=high
func (c *CodeAssistClient) WriteTrajectoryACLs(ctx context.Context, trajectoryID string) error {
	if c.HasNoCCPAAccess() {
		return nil
	}
	req := &jetskipb.WriteTrajectoryACLsRequest{
		TrajectoryId: trajectoryID,
	}
	return doJetskiRequestAndUnmarshal(ctx, c, "writeTrajectoryAcls", req, &jetskipb.WriteTrajectoryACLsResponse{})
}

// toStructPB marshals any protobuf message via protojson into a google.protobuf.Struct.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.toStructPB @0x142da48a0 pclntab_size=512 conf=high
func toStructPB(msg proto.Message) (*structpb.Struct, error) {
	if msg == nil {
		return nil, nil
	}
	raw, err := protojson.Marshal(msg)
	if err != nil {
		return nil, fmt.Errorf("marshal: %w", err)
	}
	out := &structpb.Struct{}
	if err := (protojson.UnmarshalOptions{DiscardUnknown: true}).Unmarshal(raw, out); err != nil {
		return nil, fmt.Errorf("unmarshal: %w", err)
	}
	return out, nil
}

// RegisterGdmUser ensures loadCodeAssistResponseCache is populated and returns a RegisterGdmUserResponse.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).RegisterGdmUser @0x142da8b60 pclntab_size=128 conf=high
func (c *CodeAssistClient) RegisterGdmUser(ctx context.Context) (*lspb.RegisterGdmUserResponse, error) {
	if _, err := c.loadCodeAssistResponseCache.Get(ctx); err != nil {
		return nil, err
	}
	return &lspb.RegisterGdmUserResponse{}, nil
}

// nowForBundleDir returns the current clock time (overridable via bundleDirNow in tests).
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).nowForBundleDir @0x142dab2a0 pclntab_size=64 conf=high
func (c *CodeAssistClient) nowForBundleDir() time.Time {
	if c.bundleDirNow != nil {
		return c.bundleDirNow()
	}
	return time.Now()
}

// cachedBundleDirDeniedError returns a cached permission-denied error while within the 1h cooldown.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).cachedBundleDirDeniedError @0x142dab3c0 pclntab_size=416 conf=high
func (c *CodeAssistClient) cachedBundleDirDeniedError() error {
	c.bundleDirDeniedMu.Lock()
	defer c.bundleDirDeniedMu.Unlock()
	if c.bundleDirDeniedErr != nil && c.nowForBundleDir().Before(c.bundleDirDeniedUntil) {
		return c.bundleDirDeniedErr
	}
	return nil
}

// recordBundleDirDeniedError memoizes a backend permission-denied error for 1 hour.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).recordBundleDirDeniedError @0x142dab560 pclntab_size=448 conf=high
func (c *CodeAssistClient) recordBundleDirDeniedError(err error) {
	if !isBackendPermissionDeniedError(err) {
		return
	}
	c.bundleDirDeniedMu.Lock()
	defer c.bundleDirDeniedMu.Unlock()
	c.bundleDirDeniedErr = err
	c.bundleDirDeniedUntil = c.nowForBundleDir().Add(bundleDirDeniedCacheTTL)
}

// ProvisionConversationBundleDir calls JetskiService:provisionConversationBundleDir.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).ProvisionConversationBundleDir @0x142dab720 pclntab_size=480 conf=high
func (c *CodeAssistClient) ProvisionConversationBundleDir(ctx context.Context) (string, error) {
	if err := c.cachedBundleDirDeniedError(); err != nil {
		return "", err
	}
	reqCtx := context.WithValue(ctx, suppressHTTPErrorReportKey{}, true)
	resp := &jetskipb.ProvisionConversationBundleDirResponse{}
	if err := doJetskiRequestAndUnmarshal(
		reqCtx, c, "provisionConversationBundleDir", &jetskipb.ProvisionConversationBundleDirRequest{}, resp,
	); err != nil {
		c.recordBundleDirDeniedError(err)
		return "", err
	}
	return resp.GetBundleDir(), nil
}

// GetBundleWriteMint calls JetskiService:getBundleWriteMint and unmarshals the returned ThinMint.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GetBundleWriteMint @0x142dab900 pclntab_size=800 conf=high
func (c *CodeAssistClient) GetBundleWriteMint(ctx context.Context) (string, *thinmintpb.ThinMint, time.Time, error) {
	if err := c.cachedBundleDirDeniedError(); err != nil {
		return "", nil, time.Time{}, err
	}
	reqCtx := context.WithValue(ctx, suppressHTTPErrorReportKey{}, true)
	resp := &jetskipb.GetBundleWriteMintResponse{}
	if err := doJetskiRequestAndUnmarshal(
		reqCtx, c, "getBundleWriteMint", &jetskipb.GetBundleWriteMintRequest{}, resp,
	); err != nil {
		c.recordBundleDirDeniedError(err)
		return "", nil, time.Time{}, err
	}
	mint := &thinmintpb.ThinMint{}
	if err := proto.Unmarshal(resp.GetBundleWriteMint(), mint); err != nil {
		return "", nil, time.Time{}, fmt.Errorf("failed to parse bundle write mint: %w", err)
	}
	var expiry time.Time
	if resp.GetMintExpiryTime() != nil {
		expiry = resp.GetMintExpiryTime().AsTime()
	}
	return resp.GetBundleDir(), mint, expiry, nil
}

// GetProfileData returns the user's profile picture data URI from peopleInfoCache.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GetProfileData @0x142dabce0 pclntab_size=224 conf=high
func (c *CodeAssistClient) GetProfileData(ctx context.Context) (*lspb.GetProfileDataResponse, error) {
	info, err := c.peopleInfoCache.Get(ctx)
	if err != nil {
		return nil, err
	}
	var picURL string
	if info != nil {
		picURL = pictureDataURI(info.Picture)
	}
	return &lspb.GetProfileDataResponse{ProfilePictureUrl: picURL}, nil
}

// AnalyzeVideo runs video URI understanding with model and agentic-mode fallback orchestration.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).AnalyzeVideo @0x142db14a0 pclntab_size=1536 conf=high
func (c *CodeAssistClient) AnalyzeVideo(ctx context.Context, req *modelapiinterface.VideoUnderstandingRequest) (*modelapiinterface.VideoUnderstandingResponse, error) {
	mimeType, err := videounderstanding.ValidateRequest(req)
	if err != nil {
		return nil, err
	}
	mode, _ := c.AuthProvider.ResolveAuthMode(ctx)
	if isOpenAIGateway(c.AuthProvider, nil) {
		return nil, errors.New("multimodal video URI understanding is not supported over OpenAI-compatible gateways")
	}
	useAICode := c.useAICodePredictionFlow() && !c.isInAICodeScopeCooldown() && mode == AuthModePersonalConsumer
	candidates, err := c.resolveVideoUnderstandingModels(ctx, req.PreferredModel, mimeType, mode, useAICode)
	if err != nil {
		return nil, err
	}
	allowAgentic := supportsAgenticMediaProcessing(mode, c.AuthProvider)
	hasVideoMeta := req.StartOffset != nil || req.EndOffset != nil || req.FPS != nil
	return videounderstanding.RunWithFallback(ctx, candidates, req.Agentic && allowAgentic, hasVideoMeta, true, func(ctx context.Context, _ int, modelID string, agentic bool) (string, error) {
		return c.streamVideoUnderstanding(ctx, req, mimeType, modelID, agentic)
	})
}

// resolveVideoUnderstandingModels selects ordered video-capable model candidates from availableModelsCache.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).resolveVideoUnderstandingModels @0x142db1aa0 pclntab_size=992 conf=high
func (c *CodeAssistClient) resolveVideoUnderstandingModels(
	ctx context.Context,
	preferred commonpb.Model,
	mimeType string,
	mode AuthMode,
	useAICode bool,
) ([]videounderstanding.Candidate, error) {
	resp, err := c.availableModelsCache.Get(ctx)
	if err != nil {
		return nil, err
	}
	if resp == nil || len(resp.GetModels()) == 0 {
		return nil, errors.New("model catalog is not initialized")
	}
	isPayGo := mode == AuthModeBusinessAgentPlatformPayGo
	filter := func(modelID string, d *predpb.ModelDetails) bool {
		if isPayGo && d != nil && d.GetVertexModelId() == "" {
			return false
		}
		_ = useAICode
		info := model_config.ModelDetailsToModelInfo(modelID, d)
		return info != nil
	}
	prefID := videounderstanding.ResolvePreferredModelID(resp, preferred, mimeType, filter)
	ids := videounderstanding.SelectVideoModelIDsFiltered(resp, prefID, mimeType, filter)
	if len(ids) == 0 {
		return nil, errors.New("no video-capable models are available")
	}
	allowAgentic := supportsAgenticMediaProcessing(mode, c.AuthProvider)
	candidates := make([]videounderstanding.Candidate, 0, len(ids))
	for _, id := range ids {
		candidates = append(candidates, videounderstanding.Candidate{
			ID:              id,
			SupportsAgentic: allowAgentic,
		})
	}
	return candidates, nil
}

// supportsAgenticMediaProcessing reports whether agentic video media processing is supported for mode.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.supportsAgenticMediaProcessing @0x142db1e80 pclntab_size=288 conf=high
func supportsAgenticMediaProcessing(mode AuthMode, authProvider AuthProvider) bool {
	if isOpenAIGateway(authProvider, nil) {
		return false
	}
	return mode == AuthModePersonalConsumer || mode == AuthModeBusinessAgentPlatformPayGo
}

// streamVideoUnderstanding opens a streaming GenerateContent call for video understanding and collects text.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).streamVideoUnderstanding @0x142db1fa0 pclntab_size=960 conf=high
func (c *CodeAssistClient) streamVideoUnderstanding(
	ctx context.Context,
	req *modelapiinterface.VideoUnderstandingRequest,
	mimeType string,
	modelID string,
	agentic bool,
) (string, error) {
	project, _ := c.getCAICProject(ctx)
	ccpaReq, _, err := videounderstanding.NewCCPARequest(videounderstanding.CCPARequestParams{
		Project:        project,
		RequestID:      ccpa.ComputeRequestID("video_summarization", "", time.Now().UnixMilli(), "", 0),
		Model:          modelID,
		UserAgent:      c.AuthProvider.GetUserAgentName(),
		VideoURI:       req.VideoURI,
		MIMEType:       mimeType,
		SystemPrompt:   req.SystemPrompt,
		Prompt:         req.Prompt,
		StartOffset:    req.StartOffset,
		EndOffset:      req.EndOffset,
		FPS:            req.FPS,
		Agentic:        agentic,
		HighResolution: req.HighResolution,
	})
	if err != nil {
		return "", err
	}
	modelInfo, _ := c.getModelInfoByModelId(ctx, modelID)
	stream, err := c.openStreamGenerateContentWithOptions(ctx, ccpaReq, streamOptions{modelInfo: modelInfo})
	if err != nil {
		return "", err
	}
	defer stream.Close()
	return videounderstanding.CollectStreamText(stream)
}

// GetWebSearchRedirect resolves a redirect URI via JetskiService:rewriteUri.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GetWebSearchRedirect @0x142db2360 pclntab_size=416 conf=high
func (c *CodeAssistClient) GetWebSearchRedirect(ctx context.Context, req *apipb.GetWebSearchRedirectRequest) (*apipb.GetWebSearchRedirectResponse, error) {
	resp := &jetskipb.RewriteUriResponse{}
	if err := doJetskiRequestAndUnmarshal(ctx, c, "rewriteUri", &jetskipb.RewriteUriRequest{
		OriginalUri: req.GetOriginalUrl(),
	}, resp); err != nil {
		return nil, err
	}
	return &apipb.GetWebSearchRedirectResponse{RedirectUrl: resp.GetRedirectUri()}, nil
}

// GetWebSearchResults runs grounded web search via CCPA GenerateContent and formats the response.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GetWebSearchResults @0x142db2500 pclntab_size=960 conf=high
func (c *CodeAssistClient) GetWebSearchResults(ctx context.Context, req *modelapiinterface.WebSearchRequest) (*modelapiinterface.WebSearchResponse, error) {
	if req == nil {
		return nil, errors.New("web search request is nil")
	}
	var modelInfo *commonpb.ModelInfo
	var modelID string
	var err error
	if req.CustomModelInfoOverride != nil {
		modelInfo = req.CustomModelInfoOverride
		modelID = modelInfo.GetModelName()
	} else {
		modelID, err = c.getWebSearchModelID(ctx)
		if err != nil {
			return nil, err
		}
		modelInfo, err = c.getModelInfoByModelId(ctx, modelID)
		if err != nil {
			return nil, err
		}
	}
	project, _ := c.getCAICProject(ctx)
	mode, _ := c.AuthProvider.ResolveAuthMode(ctx)
	useEnterprise := mode == AuthModeBusinessLicensedEnterprise || mode == AuthModeBusinessAgentPlatformPayGo

	ccpaReq := websearch.NewCCPARequest(websearch.CCPARequestParams{
		Project:             project,
		RequestID:           ccpa.ComputeRequestID("web_search", "", time.Now().UnixMilli(), "", 0),
		Model:               modelID,
		UserAgent:           c.AuthProvider.GetUserAgentName(),
		Query:               req.Query,
		Domain:              req.Domain,
		UseEnterpriseSearch: useEnterprise,
	})
	resp, err := c.GenerateContent(ctx, ccpaReq, modelInfo)
	if err != nil {
		return nil, err
	}
	return generateContentResponseToWebSearchResults(ctx, resp)
}

// generateContentResponseToWebSearchResults formats the master GenerateContentResponse and optionally
// hydrates image search attachments into KnowledgeBaseItems.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.generateContentResponseToWebSearchResults @0x142db28c0 pclntab_size=640 conf=high
func generateContentResponseToWebSearchResults(ctx context.Context, resp *predpb.GenerateContentResponse) (*modelapiinterface.WebSearchResponse, error) {
	out, err := websearch.FormatMasterResponse(resp.GetResponse())
	if err != nil {
		return nil, err
	}
	for _, cand := range resp.GetResponse().GetCandidates() {
		gm := cand.GetGroundingMetadata()
		if gm == nil {
			continue
		}
		for _, chunk := range gm.GetGroundingChunks() {
			if chunk == nil {
				continue
			}
			if img := chunk.GetImage(); img != nil && img.GetImageUri() != "" {
				kb, err := maybeGetKnowledgeBaseItemFromAttachment(ctx, img.GetImageUri(), img.GetTitle())
				if err != nil {
					log.WarningContextf(ctx, "failed to get knowledge base item from attachment: %v", err)
					continue
				}
				if kb != nil {
					out.Results = append(out.Results, kb)
				}
			}
		}
	}
	return out, nil
}

// maybeGetKnowledgeBaseItemFromAttachment downloads an image attachment URI into a KnowledgeBaseItem.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.maybeGetKnowledgeBaseItemFromAttachment @0x142db2b40 pclntab_size=2464 conf=high
func maybeGetKnowledgeBaseItemFromAttachment(ctx context.Context, imageURL, title string) (*commonpb.KnowledgeBaseItem, error) {
	if strings.TrimSpace(imageURL) == "" {
		return nil, nil
	}
	httpClient := CreateCloudCodeHTTPClient("")
	resp, err := httpClient.Get(imageURL)
	if err != nil {
		log.WarningContextf(ctx, "failed to download image %s: %v", imageURL, err)
		return nil, fmt.Errorf("failed to download image %s: %w", imageURL, err)
	}
	defer resp.Body.Close()
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return nil, fmt.Errorf("failed to download image %s: status %s", imageURL, resp.Status)
	}
	data, err := io.ReadAll(resp.Body)
	if err != nil {
		log.WarningContextf(ctx, "failed to read image data %s: %v", imageURL, err)
		return nil, fmt.Errorf("failed to read image data %s: %w", imageURL, err)
	}
	mimeType := resp.Header.Get("Content-Type")
	return &commonpb.KnowledgeBaseItem{
		Url:   imageURL,
		Title: title,
		Media: &commonpb.Media{
			MimeType: mimeType,
			Payload:  &commonpb.Media_InlineData{InlineData: data},
		},
	}, nil
}

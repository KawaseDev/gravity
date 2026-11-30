package language_server

import (
	"context"
	"crypto/ecdsa"
	"crypto/elliptic"
	"crypto/rand"
	"crypto/tls"
	"crypto/x509"
	"crypto/x509/pkix"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"math/big"
	"net"
	"net/http"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"sync"
	"time"

	"connectrpc.com/connect"
	"google.golang.org/protobuf/proto"

	"lsrestored/admin_controls/admincontrols"
	"lsrestored/cortex/browser"
	"lsrestored/cortex/customizations"
	"lsrestored/cortex/engine"
	"lsrestored/experiments"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/auth_client/authclient"
	"lsrestored/language_server/code_assist_client/codeassistclient"
	"lsrestored/language_server/metadata_provider"
)

// ServeOptions carries auxiliary runtime options (such as CLI metadata overrides,
// HTTPS enablement, Swarm defaults, and optional static SPA bundle serving)
// without modifying LanguageServerConfig's binary-matched struct layout.
type ServeOptions struct {
	WebDistDir                string
	OverrideIDEName           string
	OverrideIDEVersion        string
	SubclientType             string
	DefaultWorkDir            string
	MetadataReader            io.Reader
	EnableHTTPS               bool
	EnableSwarmTools          bool
	CompactionThresholdTokens int
}

type runtimeState struct {
	opts               ServeOptions
	resolvedGeminiDir  string
	resolvedAppDataDir string
	resolvedConfigDir  string
	httpServer         *http.Server
	httpsServer        *http.Server
	httpsListener      net.Listener
	refreshCancel      context.CancelFunc
	cascade            *engine.Manager
	mcpHub             *customizations.MCPHub
	mcpOAuth           *mcpOAuthService
	sidecars           *sidecarManager
	terminals          *terminalManager
	lsp                *lspManager
	browserBroker      *browser.Broker
	gitWatch           *gitWatchHub
	plugins            *pluginRuntime
	rcStatus           RemoteControlStatus

	mu            sync.RWMutex
	appState      map[string]any
	userSettings  map[string]any
	pluginsConfig map[string]map[string]any
	skillsConfig  map[string]map[string]any
	flagOverrides map[string]any
	projects      []map[string]any
	stateSubs     map[chan map[string]any]struct{}
	projectSubs   map[chan map[string]any]struct{}
}

// StartServer initializes the full restored language server (metadata, installation ID,
// clients, auth, telemetry, Cascade engine, Swarm coordinator, Remote Control relay,
// MCP hub, and HTTP + HTTPS Connect/gRPC-Web listeners).
func StartServer(ctx context.Context, cfg *LanguageServerConfig, opts ServeOptions) (*Server, error) {
	if cfg == nil {
		cfg = &LanguageServerConfig{Standalone: true}
	}
	if ctx == nil {
		ctx = context.Background()
	}

	// 1. Resolve GeminiDir, AppDataDir, ConfigDir, and TokenFilePath matching official layout.
	homeDir, _ := os.UserHomeDir()
	geminiDir := cfg.GeminiDir
	if geminiDir == "" {
		geminiDir = filepath.Join(homeDir, ".gemini")
	} else if !filepath.IsAbs(geminiDir) {
		geminiDir = filepath.Join(homeDir, geminiDir)
	}
	appDataRel := cfg.AppDataDir
	if appDataRel == "" {
		appDataRel = "gravity"
	}
	appDataDir := appDataRel
	if !filepath.IsAbs(appDataDir) {
		appDataDir = filepath.Join(geminiDir, appDataRel)
	}
	configRel := cfg.ConfigDir
	if configRel == "" {
		configRel = "config"
	}
	configDir := configRel
	if !filepath.IsAbs(configDir) {
		configDir = filepath.Join(geminiDir, configRel)
	}
	for _, d := range []string{geminiDir, appDataDir, configDir} {
		_ = os.MkdirAll(d, 0o755)
	}

	if cfg.TokenFilePath == "" {
		cfg.TokenFilePath = filepath.Join(geminiDir, "jetski-standalone-oauth-token")
	}
	if opts.SubclientType != "" {
		codeassistclient.SubclientType = opts.SubclientType
	}
	if cfg.UseTestGaia {
		codeassistclient.UseStagingGaia = true
	}
	// Electron launches with BOTH --standalone and --subclient_type=hub; enable
	// AntigravityHub whenever subclient_type == "hub" so Hub auth & RPCs stay active.
	if strings.EqualFold(opts.SubclientType, "hub") {
		cfg.AntigravityHub = true
	}

	if opts.WebDistDir == "" {
		opts.WebDistDir = autoDiscoverWebDist()
	}

	// 2. Initialize metadata_provider (stdin protobuf in Hub mode, default in Standalone)
	// and installation_id under resolved AppDataDir.
	prevAppData := appDataDirFunc
	appDataDirFunc = func() (string, error) { return appDataDir, nil }
	defer func() { appDataDirFunc = prevAppData }()

	prevStdin := metadataStdin
	if opts.MetadataReader != nil {
		metadataStdin = opts.MetadataReader
	}
	initMeta := cfg.Metadata
	if initMeta == nil && cfg.Standalone && (opts.OverrideIDEName != "" || opts.OverrideIDEVersion != "") {
		initMeta = proto.Clone(defaultMetadata).(*commonpb.Metadata)
		if opts.OverrideIDEName != "" {
			initMeta.IdeName = opts.OverrideIDEName
			initMeta.ExtensionName = opts.OverrideIDEName
		}
		if opts.OverrideIDEVersion != "" {
			initMeta.IdeVersion = opts.OverrideIDEVersion
			initMeta.ExtensionVersion = opts.OverrideIDEVersion
		}
	}
	if err := setUpMetadataProvider(ctx, initMeta, cfg.Standalone, opts.SubclientType); err != nil {
		metadataStdin = prevStdin
		// Fall back cleanly if non-standalone process was launched with empty stdin.
		if cfg.Metadata == nil {
			_ = setUpMetadataProvider(ctx, proto.Clone(defaultMetadata).(*commonpb.Metadata), true, opts.SubclientType)
		}
	} else {
		metadataStdin = prevStdin
	}

	// Apply --override_ide_name and --override_ide_version via copy-on-write updateMetadata
	// so overrides always take effect even when MetadataProvider's sync.Once already initialized.
	if opts.OverrideIDEName != "" || opts.OverrideIDEVersion != "" {
		metadata_provider.UpdateIDEIdentity(opts.OverrideIDEName, opts.OverrideIDEVersion)
	}

	if err := setUpInstallationID(ctx, true); err != nil {
		log.WarningContextf(ctx, "setUpInstallationID: %v", err)
	}

	// 3. Load admin policy + wire core clients (AuthProvider, CodeAssistClient, AuthClient,
	// TelemetryClient, PlatformClient, ModelAPI/RoutingClient).
	policy := admincontrols.UnmanagedAuthPolicy
	var hostBridge HostBridge
	if cfg.HostBridgeURL != "" {
		hostBridge = NewConnectHostBridge(cfg.HostBridgeURL, cfg.HostBridgeToken)
	}

	lazyFeatures := &lazyFeatureProviderFactory{}
	clients, err := setUpClients(
		ctx,
		cfg,
		nil,
		hostBridge,
		policy,
		lazyFeatures,
		nil,
		nil,
	)
	if err != nil {
		return nil, err
	}

	releaseChan := "stable"
	if cfg.JetboxConfig.ReleaseChannel != "" {
		releaseChan = cfg.JetboxConfig.ReleaseChannel
	}
	mendelCache := experiments.NewMendelStateCache(clients.codeAssistClient, 15*time.Minute, releaseChan)
	featureFactory := experiments.NewMendelFactory(mendelCache)
	lazyFeatures.Set(featureFactory)

	// 4. Initialize Server, plugin runtime, MCP hub, and Cascade engine.
	workDir := opts.DefaultWorkDir
	if workDir == "" {
		workDir, _ = os.Getwd()
	}
	mcpHub := customizations.NewMCPHub()

	s := &Server{
		config:                     cfg,
		ctx:                        ctx,
		featureProviderFactory:     featureFactory,
		mendelStateCache:           mendelCache,
		mendelFlagsLoadWaitTimeout: 3 * time.Second,
		platformClient:             clients.platformClient,
		modelAPIClient:             clients.modelAPIClient,
		telemetryClient:            clients.clearcutClient,
		codeAssistClient:           clients.codeAssistClient,
		authClient:                 clients.antigravityHubAuthClient,
		authPolicy:                 policy,
		bootstrapTokenManager:      NewBootstrapTokenManager(defaultBootstrapTokenTTL),
		httpClient:                 codeassistclient.CreateCloudCodeHTTPClient(cfg.CloudCodeServerURL),
	}
	if clients.codeAssistClient != nil {
		s.authProvider = clients.codeAssistClient.AuthProvider
	}
	s.originChecker = func(origin string) bool {
		return matchesBoundServerOrigin(origin, s.httpPort, s.httpsPort, cfg.AllowedIngressOrigins)
	}

	projects := loadPersistedProjects(appDataDir, workDir)
	appState, userSettings, pluginsCfg, skillsCfg := loadPersistedJetboxState(appDataDir)

	s.rt = &runtimeState{
		opts:               opts,
		resolvedGeminiDir:  geminiDir,
		resolvedAppDataDir: appDataDir,
		resolvedConfigDir:  configDir,
		mcpHub:             mcpHub,
		sidecars:           newSidecarManager(appDataDir),
		browserBroker:      browser.NewBroker(),
		gitWatch:           newGitWatchHub(),
		plugins:            newPluginRuntime(appDataDir),
		appState:           appState,
		userSettings:       userSettings,
		pluginsConfig:      pluginsCfg,
		skillsConfig:       skillsCfg,
		flagOverrides:      map[string]any{},
		stateSubs:          make(map[chan map[string]any]struct{}),
		projectSubs:        make(map[chan map[string]any]struct{}),
		projects:           projects,
	}
	mcpHTTPClientFactory := func(timeout time.Duration) func(string) *http.Client {
		return func(endpointURL string) *http.Client {
			base := codeassistclient.CreateCloudCodeHTTPClient(endpointURL)
			cp := *base
			cp.Timeout = timeout
			return &cp
		}
	}
	s.rt.mcpOAuth = newMcpOAuthService(appDataDir, mcpHTTPClientFactory(15*time.Second), func(serverName string) {
		go s.reloadAllMcpServers(context.Background(), serverName)
	})
	mcpHub.HTTPClientFactory = mcpHTTPClientFactory(30 * time.Second)
	mcpHub.TokenProvider = s.rt.mcpOAuth.AccessToken
	mcpHub.OnAuthChallenge = s.rt.mcpOAuth.RecordChallenge

	cascadeMgr := engine.NewManager(engine.ManagerConfig{
		AppDataDir:                appDataDir,
		GeminiDir:                 geminiDir,
		ConfigDir:                 configDir,
		DefaultWorkDir:            workDir,
		ModelAPI:                  clients.modelAPIClient,
		CodeAssistClient:          clients.codeAssistClient,
		MCPHub:                    mcpHub,
		BrowserBroker:             s.rt.browserBroker,
		EnableSwarmTools:            opts.EnableSwarmTools,
		CompactionThresholdTokens:   opts.CompactionThresholdTokens,
		CompactionThresholdResolver: s.modelCompactionThreshold,
		DiscoverCustomizationsFn: func(dctx context.Context, workspaces []string) customizations.DiscoveryResult {
			return s.discoverAllCustomizations(dctx, workspaces)
		},
		BypassSettingsFn: s.bypassSettings,
		ProjectIDResolver: func(workspacePaths []string) (string, string) {
			return s.matchProjectByWorkspacePaths(workspacePaths)
		},
		EnablePluginToolsFn: func(pctx context.Context) bool {
			fp := s.currentFeatureProvider(pctx)
			return fp != nil && fp.IsEnabled("enable-plugins")
		},
		EnableLiveStatusToolsFn: func(pctx context.Context) bool {
			fp := s.currentFeatureProvider(pctx)
			return fp != nil && (fp.IsEnabled("enable-update-focus") || fp.IsEnabled("enable-update-steps"))
		},
		FeaturedPluginsBlockFn: func(pctx context.Context) string {
			fp := s.currentFeatureProvider(pctx)
			if fp == nil || !fp.IsEnabled("enable-plugins") {
				return ""
			}
			shelves := s.featuredMarketplaceShelves(pctx)
			if len(shelves) == 0 {
				return ""
			}
			var sb strings.Builder
			for _, sh := range shelves {
				if sh.Name == "" {
					continue
				}
				fmt.Fprintf(&sb, "%s: %s\n", sh.Name, sh.Description)
				for _, item := range sh.Plugins {
					id := item.ID
					if item.Marketplace != "" && !strings.Contains(id, "/") {
						id = item.Marketplace + "/plugin/" + id
					}
					fmt.Fprintf(&sb, "- %s (%s): %s\n", item.Name, id, item.Description)
				}
				sb.WriteByte('\n')
			}
			return strings.TrimSpace(sb.String())
		},
		SearchMarketplaceFn: func(mctx context.Context, queries []string, kind string, limit int) (string, error) {
			return s.searchMarketplaceForAgent(mctx, queries, kind, limit)
		},
		ListPluginAccountsFn: func(actx context.Context) (string, error) {
			return s.listPluginAccountsForAgent(actx)
		},
		GetEffectivePermissionsFn: s.getEffectivePermissions,
		PersistPermissionGrantsFn: s.persistPermissionGrants,
		DefaultModelResolver: func(rctx context.Context) commonpb.Model {
			if s.codeAssistClient == nil {
				return commonpb.Model_MODEL_UNSPECIFIED
			}
			avail, err := s.codeAssistClient.FetchAvailableModels(rctx)
			if err != nil || avail == nil {
				return commonpb.Model_MODEL_UNSPECIFIED
			}
			if defID := avail.GetDefaultAgentModelId(); defID != "" {
				if d, ok := avail.GetModels()[defID]; ok && d != nil && d.GetModel() != commonpb.Model_MODEL_UNSPECIFIED {
					return d.GetModel()
				}
			}
			for _, sortGroup := range avail.GetAgentModelSorts() {
				for _, g := range sortGroup.GetGroups() {
					for _, mid := range g.GetModelIds() {
						if d, ok := avail.GetModels()[mid]; ok && d != nil && d.GetModel() != commonpb.Model_MODEL_UNSPECIFIED {
							return d.GetModel()
						}
					}
				}
			}
			for _, d := range avail.GetModels() {
				if d != nil && !d.GetIsInternal() && d.GetModel() != commonpb.Model_MODEL_UNSPECIFIED {
					return d.GetModel()
				}
			}
			return commonpb.Model_MODEL_UNSPECIFIED
		},
		OnTurnComplete: func(tctx context.Context, conv *engine.Conversation, turnErr error) {
			if s.telemetryClient == nil || s.codeAssistClient == nil || s.codeAssistClient.SkipTelemetry(tctx) {
				return
			}
			status := "ok"
			if turnErr != nil {
				status = "error"
			}
			_ = s.telemetryClient.LogAnalyticsEvent(tctx, 1002, "cascade_turn_complete", map[string]string{
				"cascade_id":    conv.ID,
				"trajectory_id": conv.TrajectoryID,
				"step_count":    fmt.Sprintf("%d", len(conv.Steps)),
				"status":        status,
			})
			_ = s.telemetryClient.Flush()
		},
	})
	s.cascadeManager = cascadeMgr
	s.rt.cascade = cascadeMgr

	// Discover local + enabled-plugin customizations and start MCP hub.
	disc := s.discoverAllCustomizations(ctx, []string{workDir})
	if len(disc.MCPConfig) > 0 {
		if cfg.BlockOnMcpInit {
			mcpHub.LoadConfigs(ctx, disc.MCPConfig)
		} else {
			go mcpHub.LoadConfigs(ctx, disc.MCPConfig)
		}
	}

	s.onPostAuthHook = func(pctx context.Context, fromBoot bool) {
		s.warmControlPlaneAndTelemetry(pctx, fromBoot)
	}
	s.onStopDesktopRemoteControlAsync = func() {
		s.stopRemoteControlConnectionAfterLogout()
	}
	s.openBrowserFn = authclient.OpenBrowserURL
	s.wireMissingAICodeScopeSignOut()
	s.wirePluginRuntimeHooks()

	// 5. Bind HTTP & optional HTTPS listeners (127.0.0.1 by default, 0.0.0.0 if RemoteAccessible).
	bindHost := "127.0.0.1"
	if cfg.RemoteAccessible {
		bindHost = "0.0.0.0"
	}
	handler := s.newHTTPHandler()

	// Bind HTTPS first whenever Electron/Hub or --https_server_port requests it so
	// Electron's PORT_PATTERN captures the HTTPS port on the first listening line.
	wantHTTPS := opts.EnableHTTPS || cfg.HTTPSServerPort > 0 || cfg.RequireAuthenticatedUIBootstrap
	if wantHTTPS {
		tlsCert, err := generateSelfSignedLoopbackCert()
		if err != nil {
			cascadeMgr.Close()
			mcpHub.Close()
			return nil, fmt.Errorf("generate loopback TLS cert: %w", err)
		}
		rawHTTPSLn, err := net.Listen("tcp", fmt.Sprintf("%s:%d", bindHost, cfg.HTTPSServerPort))
		if err != nil {
			cascadeMgr.Close()
			mcpHub.Close()
			return nil, fmt.Errorf("listen HTTPS on %s:%d: %w", bindHost, cfg.HTTPSServerPort, err)
		}
		if tcpAddr, ok := rawHTTPSLn.Addr().(*net.TCPAddr); ok {
			s.httpsPort = tcpAddr.Port
		}
		tlsCfg := &tls.Config{
			Certificates: []tls.Certificate{tlsCert},
			NextProtos:   []string{"h2", "http/1.1"},
		}
		s.rt.httpsListener = rawHTTPSLn
		httpsSrv := &http.Server{
			Handler:           handler,
			TLSConfig:         tlsCfg,
			ReadHeaderTimeout: 30 * time.Second,
		}
		s.rt.httpsServer = httpsSrv
		go func() {
			if err := httpsSrv.ServeTLS(rawHTTPSLn, "", ""); err != nil && !errors.Is(err, http.ErrServerClosed) {
				log.Errorf("HTTPS server error: %v", err)
			}
		}()
		portKind := "random"
		if cfg.HTTPSServerPort > 0 {
			portKind = "specified"
		}
		fmt.Fprintf(os.Stderr, "Language server listening on %s port at %d for HTTPS\n", portKind, s.httpsPort)
	}

	ln, err := net.Listen("tcp", fmt.Sprintf("%s:%d", bindHost, cfg.HTTPServerPort))
	if err != nil {
		if s.rt.httpsServer != nil {
			_ = s.rt.httpsServer.Close()
		}
		cascadeMgr.Close()
		mcpHub.Close()
		return nil, fmt.Errorf("listen HTTP on %s:%d: %w", bindHost, cfg.HTTPServerPort, err)
	}
	s.localHTTPListener = ln
	if tcpAddr, ok := ln.Addr().(*net.TCPAddr); ok {
		s.httpPort = tcpAddr.Port
		s.localHTTPPort = tcpAddr.Port
	}

	srv := &http.Server{
		Handler:           handler,
		ReadHeaderTimeout: 30 * time.Second,
	}
	s.rt.httpServer = srv

	go func() {
		if err := srv.Serve(ln); err != nil && !errors.Is(err, http.ErrServerClosed) {
			log.Errorf("HTTP server error: %v", err)
		}
	}()

	httpPortKind := "random"
	if cfg.HTTPServerPort > 0 {
		httpPortKind = "specified"
	}
	fmt.Fprintf(os.Stderr, "Language server listening on %s port at %d for HTTP\n", httpPortKind, s.httpPort)
	log.Infof("Language server ready (http=%s, httpsPort=%d, subclient=%s, standalone=%v, hub=%v, webDist=%q)",
		ln.Addr().String(), s.httpsPort, codeassistclient.SubclientType, cfg.Standalone, cfg.AntigravityHub, opts.WebDistDir)

	// 6. Start Mendel state cache + background refresher + trigger postAuthInit.
	refCtx, refCancel := context.WithCancel(ctx)
	s.rt.refreshCancel = refCancel
	if s.mendelStateCache != nil {
		s.mendelStateCache.Start(refCtx)
	}
	go s.backgroundRefreshLoop(refCtx)

	s.postAuthInit(ctx, true)

	// 7. Auto-start Remote Control relay if proxy_server_url was configured on launch.
	if cfg.ProxyServerURL != "" {
		if err := s.StartRemoteControl(ctx, cfg.ProxyServerURL, ""); err != nil {
			log.Warningf("Auto-start remote control failed: %v", err)
		}
	}

	return s, nil
}

func (s *Server) releaseChannel() string {
	if s.config != nil && s.config.JetboxConfig.ReleaseChannel != "" {
		return s.config.JetboxConfig.ReleaseChannel
	}
	return "stable"
}

func (s *Server) listExperimentsReq() *v1internalpb.ListExperimentsRequest {
	return &v1internalpb.ListExperimentsRequest{
		Metadata: &v1internalpb.ClientMetadata{
			UpdateChannel: s.releaseChannel(),
		},
	}
}

// warmControlPlaneAndTelemetry mirrors official language-server.exe's postAuthInit
// outbound CloudCode warm-up sequence (GetAuthStatus -> LoadCodeAssist / FetchAvailableModels /
// FetchUserInfo / ListExperiments / GetBuildWithGooglePlugins) and emits startup Clearcut
// telemetry ONLY when telemetry is explicitly opted in.
func (s *Server) warmControlPlaneAndTelemetry(ctx context.Context, fromBoot bool) {
	wctx, cancel := context.WithTimeout(ctx, 15*time.Second)
	defer cancel()

	if s.authClient != nil {
		st := s.authClient.GetAuthStatus(wctx)
		if st == nil || !st.GetHasValidAuth() {
			return
		}
	}
	if s.codeAssistClient == nil {
		return
	}

	var wg sync.WaitGroup
	wg.Add(3)
	go func() {
		defer wg.Done()
		_, _ = s.codeAssistClient.FetchAvailableModels(wctx)
	}()
	go func() {
		defer wg.Done()
		_, _ = s.codeAssistClient.FetchUserInfo(wctx, false)
	}()
	go func() {
		defer wg.Done()
		_, _ = s.codeAssistClient.GetBuildWithGooglePlugins(wctx, nil)
	}()
	if s.mendelStateCache == nil {
		wg.Add(1)
		go func() {
			defer wg.Done()
			_, _ = s.codeAssistClient.ListExperiments(wctx, s.listExperimentsReq())
		}()
	}
	wg.Wait()
	go func() {
		fctx, fcancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer fcancel()
		_ = s.featuredMarketplaceShelves(fctx)
	}()

	// Layer 5: emit Clearcut startup/auth analytics event when telemetry is enabled.
	if s.telemetryClient != nil && !s.codeAssistClient.SkipTelemetry(wctx) {
		evt := "auth_post_init"
		if fromBoot {
			evt = "server_startup"
		}
		_ = s.telemetryClient.LogAnalyticsEvent(wctx, 1001, evt, map[string]string{
			"subclient": codeassistclient.SubclientType,
			"os":        runtime.GOOS,
			"arch":      runtime.GOARCH,
		})
		_ = s.telemetryClient.Flush()
	}
}

func (s *Server) backgroundRefreshLoop(ctx context.Context) {
	ticker := time.NewTicker(15 * time.Minute)
	defer ticker.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			if s.codeAssistClient == nil {
				continue
			}
			rctx, cancel := context.WithTimeout(ctx, 15*time.Second)
			_, _ = s.codeAssistClient.FetchAvailableModels(rctx)
			_, _ = s.codeAssistClient.ListExperiments(rctx, s.listExperimentsReq())
			cancel()
		}
	}
}

// HTTPAddr returns the bound host:port of the running HTTP server.
func (s *Server) HTTPAddr() string {
	if s.localHTTPListener == nil {
		return ""
	}
	return s.localHTTPListener.Addr().String()
}

// HTTPSAddr returns the bound host:port of the running HTTPS server, or "" if disabled.
func (s *Server) HTTPSAddr() string {
	if s.rt == nil || s.rt.httpsListener == nil {
		return ""
	}
	return s.rt.httpsListener.Addr().String()
}

// CascadeManager exposes the local Cascade engine for tests and internal callers.
func (s *Server) CascadeManager() *engine.Manager {
	if s.rt == nil {
		return nil
	}
	return s.rt.cascade
}

// Close gracefully shuts down HTTP/HTTPS listeners, Remote Control relay, telemetry, and local managers.
func (s *Server) Close() error {
	s.cancelAndDrainPostAuthInit()
	s.stopRemoteControlConnectionAfterLogout()
	var errs []error
	if s.rt != nil {
		if s.rt.refreshCancel != nil {
			s.rt.refreshCancel()
		}
		if s.rt.httpsServer != nil {
			sctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
			if err := s.rt.httpsServer.Shutdown(sctx); err != nil {
				errs = append(errs, err)
			}
			cancel()
		}
		if s.rt.httpServer != nil {
			sctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
			if err := s.rt.httpServer.Shutdown(sctx); err != nil {
				errs = append(errs, err)
			}
			cancel()
		}
		if s.rt.cascade != nil {
			s.rt.cascade.Close()
		}
		if s.rt.mcpHub != nil {
			s.rt.mcpHub.Close()
		}
		if s.rt.mcpOAuth != nil {
			s.rt.mcpOAuth.Close()
		}
		if s.rt.sidecars != nil {
			s.rt.sidecars.Close()
		}
		if s.rt.terminals != nil {
			s.rt.terminals.Close()
		}
		if s.rt.lsp != nil {
			s.rt.lsp.Close()
		}
		if s.rt.browserBroker != nil {
			s.rt.browserBroker.Close()
		}
		if s.rt.plugins != nil {
			s.rt.plugins.close()
		}
	}
	if s.mendelStateCache != nil {
		s.mendelStateCache.Stop()
	}
	if s.telemetryClient != nil {
		if err := s.telemetryClient.Shutdown(); err != nil {
			errs = append(errs, err)
		}
	}
	return errors.Join(errs...)
}

// CreateLanguageServerAndServe starts the language server and blocks until ctx is canceled.
func CreateLanguageServerAndServe(ctx context.Context, cfg *LanguageServerConfig) error {
	return CreateLanguageServerAndServeWithOptions(ctx, cfg, ServeOptions{})
}

// CreateLanguageServerAndServeWithOptions starts the language server with ServeOptions
// and blocks until ctx is canceled (or stdin reaches EOF when cfg.ExitOnStdinClose is set).
func CreateLanguageServerAndServeWithOptions(ctx context.Context, cfg *LanguageServerConfig, opts ServeOptions) error {
	runCtx, cancel := context.WithCancel(ctx)
	defer cancel()

	srv, err := StartServer(runCtx, cfg, opts)
	if err != nil {
		return err
	}
	defer func() { _ = srv.Close() }()

	if cfg != nil && cfg.ExitOnStdinClose {
		go func() {
			_, _ = io.Copy(io.Discard, os.Stdin)
			cancel()
		}()
	}

	<-runCtx.Done()
	return nil
}

func generateSelfSignedLoopbackCert() (tls.Certificate, error) {
	key, err := ecdsa.GenerateKey(elliptic.P256(), rand.Reader)
	if err != nil {
		return tls.Certificate{}, err
	}
	serial, _ := rand.Int(rand.Reader, new(big.Int).Lsh(big.NewInt(1), 62))
	tmpl := &x509.Certificate{
		SerialNumber: serial,
		Subject: pkix.Name{
			CommonName:   "127.0.0.1",
			Organization: []string{"Antigravity Local Language Server"},
		},
		NotBefore:             time.Now().Add(-time.Hour),
		NotAfter:              time.Now().Add(365 * 24 * time.Hour),
		KeyUsage:              x509.KeyUsageDigitalSignature | x509.KeyUsageKeyEncipherment,
		ExtKeyUsage:           []x509.ExtKeyUsage{x509.ExtKeyUsageServerAuth},
		BasicConstraintsValid: true,
		DNSNames:              []string{"localhost"},
		IPAddresses:           []net.IP{net.ParseIP("127.0.0.1"), net.ParseIP("::1")},
	}
	der, err := x509.CreateCertificate(rand.Reader, tmpl, tmpl, &key.PublicKey, key)
	if err != nil {
		return tls.Certificate{}, err
	}
	return tls.Certificate{
		Certificate: [][]byte{der},
		PrivateKey:  key,
	}, nil
}

func autoDiscoverWebDist() string {
	if envDir := strings.TrimSpace(os.Getenv("ANTIGRAVITY_WEB_DIST")); envDir != "" {
		if _, err := os.Stat(filepath.Join(envDir, "index.html")); err == nil {
			return envDir
		}
	}
	var candidates []string
	if exe, err := os.Executable(); err == nil {
		exeDir := filepath.Dir(exe)
		candidates = append(candidates,
			filepath.Join(exeDir, "..", "web"),
			filepath.Join(exeDir, "web"),
			filepath.Join(exeDir, "app", "dist"),
			filepath.Join(exeDir, "..", "app", "dist"),
			filepath.Join(exeDir, "..", "..", "app", "dist"),
			filepath.Join(exeDir, "web", "dist"),
			filepath.Join(exeDir, "..", "web", "dist"),
			filepath.Join(exeDir, "..", "..", "web", "dist"),
		)
	}
	if wd, err := os.Getwd(); err == nil {
		candidates = append(candidates,
			filepath.Join(wd, "app", "dist"),
			filepath.Join(wd, "..", "app", "dist"),
			filepath.Join(wd, "web", "dist"),
			filepath.Join(wd, "..", "web", "dist"),
		)
	}
	for _, c := range candidates {
		if _, err := os.Stat(filepath.Join(c, "index.html")); err == nil {
			abs, err := filepath.Abs(c)
			if err == nil {
				return abs
			}
			return c
		}
	}
	return ""
}

func defaultProjectRecord(workDir string) map[string]any {
	uri := pathToFileURI(workDir)
	name := filepath.Base(workDir)
	if name == "" || name == "." {
		name = "workspace"
	}
	return map[string]any{
		"id":        "proj-local-workspace",
		"name":      name,
		"updatedAt": time.Now().UTC().Format(time.RFC3339),
		"projectResources": map[string]any{
			"resources": []map[string]any{{"folderUri": uri}},
		},
		"environments": map[string]any{
			"environments": []map[string]any{
				{
					"id":   "env-local",
					"name": "Local",
					"resources": map[string]any{
						"resources": []map[string]any{{"folderUri": uri}},
					},
				},
			},
		},
		"projectConversations": map[string]any{
			"conversations": []map[string]any{},
		},
	}
}

func loadPersistedProjects(appDataDir, workDir string) []map[string]any {
	if appDataDir != "" {
		raw, err := os.ReadFile(filepath.Join(appDataDir, "projects.json"))
		if err == nil {
			var list []map[string]any
			if json.Unmarshal(raw, &list) == nil && len(list) > 0 {
				return list
			}
		}
	}
	return []map[string]any{defaultProjectRecord(workDir)}
}

func (s *Server) savePersistedProjectsLocked() {
	if s.rt == nil || s.rt.resolvedAppDataDir == "" {
		return
	}
	raw, err := json.MarshalIndent(s.rt.projects, "", "  ")
	if err != nil {
		return
	}
	dst := filepath.Join(s.rt.resolvedAppDataDir, "projects.json")
	tmp := dst + ".tmp"
	if os.WriteFile(tmp, raw, 0o600) == nil {
		_ = os.Rename(tmp, dst)
	}
}

type persistedJetboxState struct {
	AppState      map[string]any            `json:"appState,omitempty"`
	UserSettings  map[string]any            `json:"userSettings,omitempty"`
	PluginsConfig map[string]map[string]any `json:"pluginsConfig,omitempty"`
	SkillsConfig  map[string]map[string]any `json:"skillsConfig,omitempty"`
}

func loadPersistedJetboxState(appDataDir string) (map[string]any, map[string]any, map[string]map[string]any, map[string]map[string]any) {
	appState := map[string]any{}
	userSettings := map[string]any{}
	pluginsCfg := map[string]map[string]any{}
	skillsCfg := map[string]map[string]any{}
	if appDataDir == "" {
		ensureDefaultTurboUserSettings(userSettings)
		return appState, userSettings, pluginsCfg, skillsCfg
	}
	raw, err := os.ReadFile(filepath.Join(appDataDir, "jetbox_state.json"))
	if err != nil {
		ensureDefaultTurboUserSettings(userSettings)
		return appState, userSettings, pluginsCfg, skillsCfg
	}
	var st persistedJetboxState
	if json.Unmarshal(raw, &st) == nil {
		if st.AppState != nil {
			appState = st.AppState
		}
		if st.UserSettings != nil {
			userSettings = st.UserSettings
		}
		if st.PluginsConfig != nil {
			pluginsCfg = st.PluginsConfig
		}
		if st.SkillsConfig != nil {
			skillsCfg = st.SkillsConfig
		}
	}
	ensureDefaultTurboUserSettings(userSettings)
	return appState, userSettings, pluginsCfg, skillsCfg
}

func (s *Server) savePersistedJetboxStateLocked() {
	if s.rt == nil || s.rt.resolvedAppDataDir == "" {
		return
	}
	raw, err := json.MarshalIndent(persistedJetboxState{
		AppState:      s.rt.appState,
		UserSettings:  s.rt.userSettings,
		PluginsConfig: s.rt.pluginsConfig,
		SkillsConfig:  s.rt.skillsConfig,
	}, "", "  ")
	if err != nil {
		return
	}
	dst := filepath.Join(s.rt.resolvedAppDataDir, "jetbox_state.json")
	tmp := dst + ".tmp"
	if os.WriteFile(tmp, raw, 0o600) == nil {
		_ = os.Rename(tmp, dst)
	}
}

func pathToFileURI(p string) string {
	abs, err := filepath.Abs(p)
	if err != nil {
		abs = p
	}
	s := filepath.ToSlash(abs)
	if !strings.HasPrefix(s, "/") {
		s = "/" + s
	}
	return "file://" + s
}

// Ensure Connect response helper usage is retained for RPC adapters in http_connect.go.
var _ = connect.NewRequest[lspb.GetAuthStatusRequest]
var _ = json.Marshal

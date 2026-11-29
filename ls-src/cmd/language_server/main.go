//go:debug cryptocustomrand=1
//go:debug httpservecontentkeepheaders=1
//go:debug randseednop=0
//go:debug rsa1024min=0
//go:debug x509negativeserial=1
//go:debug x509usepolicies=0

// Command language_server is the restored Antigravity Agent v2 local language-server
// binary (restored from backend-research/language-server.exe).
//
// Build with exact 1546-byte Go 1.28 ClientHello parity on Go 1.27:
//
//	go run ./tools/tlsoverlay
//	go build -overlay _work/tlsoverlay/overlay.json -o bin/language-server-restored.exe ./cmd/language_server
package main

import (
	"bufio"
	"context"
	"flag"
	"fmt"
	"os"
	"os/signal"
	"strings"
	"syscall"

	"lsrestored/internal/shim/buildinfo"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/code_assist_client/codeassistclient"
	ls "lsrestored/language_server/language_server"
)

func main() {
	// Default to clean 0600 file-only token storage across Windows/macOS/Linux
	// (no OS keyring daemon dependency) unless the caller explicitly overrides it.
	if os.Getenv("AGY_CLI_FORCE_FILE_TOKEN_STORAGE") == "" {
		_ = os.Setenv("AGY_CLI_FORCE_FILE_TOKEN_STORAGE", "true")
	}

	// Official CLI flags recovered from main.init.0 @0x143b0e360 + Electron lsDefaults.ts.
	apiServerURL := flag.String("api_server_url", "", "API server host")
	cloudCodeEndpoint := flag.String("cloud_code_endpoint", "", "CCPA API URL")
	inferenceAPIServerURL := flag.String("inference_api_server_url", "", "Inference API server host")
	analyticsServerURL := flag.String("analytics_server_url", "", "Analytics server URL")
	proxyServerURL := flag.String("proxy_server_url", "", "Proxy server URL for remote control")
	instanceID := flag.String("instance_id", "", "Instance ID for remote control registration")

	httpsPort := flag.Int("https_server_port", 0, "Port for HTTPS language server. 0 means random.")
	httpPort := flag.Int("http_server_port", 0, "Port for HTTP language server. 0 means random.")
	lspPort := flag.Int("lsp_port", 0, "Port for LSP protocol. 0 means random.")

	hostBridgeURL := flag.String("host_bridge_url", "", "Loopback base URL of HostBridgeService")
	hostBridgeToken := flag.String("host_bridge_token", "", "Bearer token for the host bridge")
	readHostBridgeFromStdin := flag.Bool("read_host_bridge_token_from_stdin", false, "Read HostBridge bearer token from line 1 of stdin")
	readHubAuthSecretFromStdin := flag.Bool("read_hub_auth_secret_from_stdin", false, "Read Hub auth secret from stdin")
	requireAuthUIBootstrap := flag.Bool("require_authenticated_ui_bootstrap", false, "Require /auth/mint -> /auth bootstrap token exchange for UI")
	useHostAuth := flag.Bool("use_host_auth", false, "Use HostAuthProvider via HostBridgeService")
	devMode := flag.Bool("dev_mode", false, "Whether to run in dev mode")
	modelAPIClientType := flag.String("model_api_client_type", "ccpa", "Which model client to use: ccpa or gemini")
	overrideModelName := flag.String("override_model_name", "", "Model name to override default model")
	googleCloudProject := flag.String("google_cloud_project", "", "Google Cloud Project ID")
	workspaceID := flag.String("workspace_id", "", "Workspace identifier")
	exitOnStdinClose := flag.Bool("exit_on_stdin_close", false, "Shut down gracefully when stdin reaches EOF")
	// Match official language-server.exe default (-disable_telemetry=false) so Electron
	// launches emit identical CloudCode User-Agent headers and do not force-overwrite
	// server-side userSettings on boot.
	disableTelemetry := flag.Bool("disable_telemetry", false, "If true, disable telemetry logging")
	disableUnleash := flag.Bool("disable_unleash", false, "Whether to disable Unleash")
	useSnapshotMendel := flag.Bool("use_snapshot_mendelfp", false, "Use embedded Mendel snapshot")

	appDataDir := flag.String("app_data_dir", "antigravity", "Path where application data is stored, relative to GeminiDir")
	geminiDir := flag.String("gemini_dir", "", "Path where Gemini files are stored")
	configDir := flag.String("config_dir", "config", "Path where user configuration files are stored, relative to GeminiDir")
	csrfToken := flag.String("csrf_token", "", "CSRF token for language server")
	standalone := flag.Bool("standalone", false, "Whether to run in standalone mode")
	headless := flag.Bool("headless", false, "Whether to run in headless mode")
	useTestGaia := flag.Bool("use_test_gaia", false, "Use Test Gaia (gaiastaging) for authentication")
	remoteAccessible := flag.Bool("remote_accessible", false, "Listen on 0.0.0.0 instead of localhost")
	allowedIngressOrigins := flag.String("allowed_ingress_origins", "", "Comma-separated extra allowed browser Origins")

	stampFlag := flag.Bool("stamp", false, "Print build CL stamp and exit (used by Electron getLsCL)")
	jetboxVersionFlag := flag.Bool("jetbox-version", false, "Print Jetbox version and exit")
	jetboxReleaseChannel := flag.String("jetbox_release_channel", "stable", "Release channel (stable, insiders, autopush)")

	overrideIDEName := flag.String("override_ide_name", "antigravity", "Override IDE name in metadata")
	overrideIDEVersion := flag.String("override_ide_version", "2.34.0", "Override IDE version in metadata")
	overrideUAName := flag.String("override_user_agent_name", "", "Override User-Agent product name")
	subclientType := flag.String("subclient_type", "ide", "Subclient type (ide, hub, cli, sdk)")
	overrideOAuthClientID := flag.String("override_oauth_client_id", "", "Override consumer OAuth client ID")
	overrideOAuthClientSecret := flag.String("override_oauth_client_secret", "", "Override consumer OAuth client secret")
	overrideBizClientID := flag.String("override_business_oauth_client_id", "", "Override business OAuth client ID")
	overrideBizClientSecret := flag.String("override_business_oauth_client_secret", "", "Override business OAuth client secret")
	blockOnMcpInit := flag.Bool("block_on_mcp_init", false, "Block startup until MCP servers finish initializing")

	// Electron & IDE host compatibility flags.
	enableSidecars := flag.Bool("enable_sidecars", false, "Enable sidecars (accepted for Electron compatibility)")
	extCsrfToken := flag.String("extension_server_csrf_token", "", "Extension server CSRF token")
	extPort := flag.Int("extension_server_port", 0, "Extension server port")

	// Auxiliary restored Agent v2 flags.
	webDistDir := flag.String("web_dist", "", "Path to restored web/dist SPA directory (auto-discovered if omitted)")
	workDir := flag.String("work_dir", "", "Optional default workspace root directory")
	enableSwarmTools := flag.Bool("enable_swarm_tools", true, "Expose Swarm & Subagent tool declarations by default on all cascades")
	compactionThreshold := flag.Int("compaction_threshold_tokens", 0, "Override automatic context-window compaction threshold in tokens")
	_ = analyticsServerURL
	_ = enableSidecars
	_ = extCsrfToken
	_ = extPort

	flag.Parse()

	if *stampFlag {
		fmt.Printf("Built at CL: %s\n", buildinfo.BuildChangelist)
		os.Exit(0)
	}

	if *jetboxVersionFlag {
		ver := strings.TrimSuffix(buildinfo.JetboxVersion, "_RC00")
		fmt.Printf("Version: %s\nChangelist: %s\nBuildTimestamp: %s\n",
			ver, buildinfo.BuildChangelist, buildinfo.BuildTimestamp)
		os.Exit(0)
	}

	// Track explicitly passed flags (e.g., --https_server_port=0 still requests HTTPS).
	visited := map[string]bool{}
	flag.Visit(func(f *flag.Flag) {
		visited[f.Name] = true
	})

	// Env var fallbacks used by Electron main process (electron/src/languageServer.ts).
	resolvedCSRF := *csrfToken
	if resolvedCSRF == "" {
		resolvedCSRF = strings.TrimSpace(os.Getenv("ANTIGRAVITY_SERVER_CSRF_TOKEN"))
	}
	resolvedRequireBootstrap := *requireAuthUIBootstrap
	if v := strings.TrimSpace(os.Getenv("AGY_REQUIRE_AUTHENTICATED_UI_BOOTSTRAP")); v == "1" || strings.EqualFold(v, "true") {
		resolvedRequireBootstrap = true
	}

	resolvedHostBridgeToken := *hostBridgeToken
	resolvedHubAuthSecret := ""
	if *readHostBridgeFromStdin || *readHubAuthSecretFromStdin {
		br := bufio.NewReader(os.Stdin)
		if *readHostBridgeFromStdin {
			if line, err := br.ReadString('\n'); err == nil || len(line) > 0 {
				resolvedHostBridgeToken = strings.TrimRight(line, "\r\n")
			}
		}
		if *readHubAuthSecretFromStdin {
			if line, err := br.ReadString('\n'); err == nil || len(line) > 0 {
				resolvedHubAuthSecret = strings.TrimRight(line, "\r\n")
			}
		}
	}

	if *overrideOAuthClientID != "" {
		codeassistclient.OverrideOAuthClientID = *overrideOAuthClientID
	}
	if *overrideOAuthClientSecret != "" {
		codeassistclient.OverrideOAuthClientSecret = *overrideOAuthClientSecret
	}
	if *overrideBizClientID != "" {
		codeassistclient.OverrideBusinessOAuthClientID = *overrideBizClientID
	}
	if *overrideBizClientSecret != "" {
		codeassistclient.OverrideBusinessOAuthClientSecret = *overrideBizClientSecret
	}
	if *overrideUAName != "" {
		codeassistclient.SetUserAgentNameOverride(*overrideUAName)
	}

	var clientType ls.ModelAPIClientType
	if strings.EqualFold(*modelAPIClientType, "gemini") {
		clientType = ls.ModelAPIClientTypeGemini
	}

	var origins []string
	if strings.TrimSpace(*allowedIngressOrigins) != "" {
		for _, o := range strings.Split(*allowedIngressOrigins, ",") {
			if t := strings.TrimSpace(o); t != "" {
				origins = append(origins, t)
			}
		}
	}

	cfg := &ls.LanguageServerConfig{
		EnvironmentConfig: ls.EnvironmentConfig{
			DevMode: *devMode,
		},
		HTTPSServerPort:                 *httpsPort,
		HTTPServerPort:                  *httpPort,
		LspPort:                         *lspPort,
		HostBridgeURL:                   *hostBridgeURL,
		HostBridgeToken:                 resolvedHostBridgeToken,
		ReadHostBridgeTokenFromStdin:    *readHostBridgeFromStdin,
		UseHostAuth:                     *useHostAuth,
		RequireAuthenticatedUIBootstrap: resolvedRequireBootstrap,
		ApiServerUrl:                    *apiServerURL,
		InferenceApiServerUrl:           *inferenceAPIServerURL,
		CloudCodeServerURL:              *cloudCodeEndpoint,
		ProxyServerURL:                  *proxyServerURL,
		InstanceID:                      *instanceID,
		DisableUnleash:                  *disableUnleash,
		UseSnapshotMendelFP:             *useSnapshotMendel,
		DisableTelemetry:                *disableTelemetry,
		WorkspaceId:                     *workspaceID,
		ExitOnStdinClose:                *exitOnStdinClose,
		CsrfToken:                       resolvedCSRF,
		ReadHubAuthSecretFromStdin:      *readHubAuthSecretFromStdin,
		HubAuthSecret:                   resolvedHubAuthSecret,
		AppDataDir:                      *appDataDir,
		GeminiDir:                       *geminiDir,
		ConfigDir:                       *configDir,
		ModelAPIClientType:              clientType,
		ModelOverride:                   *overrideModelName,
		GoogleCloudProject:              *googleCloudProject,
		BlockOnMcpInit:                  *blockOnMcpInit,
		RemoteAccessible:                *remoteAccessible,
		AllowedIngressOrigins:           origins,
		Standalone:                      *standalone,
		Headless:                        *headless,
		UseTestGaia:                     *useTestGaia,
		IsJetski:                        true,
		AntigravityHub:                  strings.EqualFold(*subclientType, "hub"),
		JetboxConfig: ls.JetboxConfig{
			JetboxVersion:  buildinfo.JetboxVersion,
			ReleaseChannel: *jetboxReleaseChannel,
		},
	}

	opts := ls.ServeOptions{
		WebDistDir:                *webDistDir,
		OverrideIDEName:           *overrideIDEName,
		OverrideIDEVersion:        *overrideIDEVersion,
		SubclientType:             *subclientType,
		DefaultWorkDir:            *workDir,
		EnableHTTPS:               visited["https_server_port"] || *httpsPort > 0 || resolvedRequireBootstrap,
		EnableSwarmTools:          *enableSwarmTools,
		CompactionThresholdTokens: *compactionThreshold,
	}

	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()

	if err := ls.CreateLanguageServerAndServeWithOptions(ctx, cfg, opts); err != nil {
		log.Fatalf("Language server failed - %+v", err)
	}
}

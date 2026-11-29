# `ls-src` — Restored Core Go Source of Antigravity `language-server.exe`

This Go module (`module lsrestored`) contains the restored core Go source code, protobuf definitions,
generated Go protobuf bindings, protocol/auth/fingerprint documentation, and L1–L5 offline
verification suite for `backend-research/language-server.exe`
(`go1.28-20261102-RC01 cl/1012564305 X:boringcrypto,nogolistexportnewformat`).

## Layout

- **Core Go packages**:
  - **M1 (Transport, TLS, Proxy, CA)**: `language_server/code_assist_client/codeassistclient/`, `gateway/`, `go_utils/neterr/`, `google3/security/cacerts/for_connecting_to_google/go/cacerts/`
  - **M2 (Headers, User-Agent, Metadata, Identity)**: `codeassistclient/`, `language_server/metadata_provider/`, `language_server/installationid/`, `language_server/hostclientidentity/`, `language_server/requestorigin/`, `language_server/constants/`, `language_server/language_server/setup_identity.go`, `internal/shim/buildinfo/`
  - **M3 (Authentication, Credentials, Accounts, Policies, MCP/Plugin OAuth)**: `admin_controls/admincontrols/`, `cortex/utils/authstore/`, `cortex/utils/mcp/oauth/`, `cortex/utils/mcp/`, `cortex/command/sandboxproxy/`, `language_server/auth_client/authclient/`, `language_server/plugincli/`, `language_server/remote_plugin/`, `cortex/utils/`, `codeassistclient/`, `language_server/language_server/`
  - **M4 (Model Inference, Codecs, Streaming, Errors, Converters)**: `model_api/modelapiinterface/`, `model_api/transports/`, `model_api/transports/ccpahttp/`, `model_api/common/{continuation,jsonschema,toolname}/`, `model_api/codecs/{ccpa,genaisdk}/`, `model_api/endpoints/genaisdk/`, `google3/cloud/developer_experience/codeassist/cloudcode/pkg/modelproxy/{mperrors,mpjson,mpprotos}/`, `google3/cloud/developer_experience/codeassist/shared/converters/{aicode,baicode,anthropic,openai}/`, `language_server/modelapiccpa/`, `codeassistclient/`
  - **M5 (Model Catalog, Experiments, Quota, Platform, Control-Plane RPCs)**: `models/{model_config,defaults,geminimodels}/`, `experiments/`, `go_utils/cache/`, `language_server/platform/{platforminterface,platform}/`, `model_api/common/{videounderstanding,websearch}/`, `codeassistclient/control_plane_*.go`
  - **M6 (Telemetry Wire/Identity)**: `google3/wireless/android/play/playlog/go/clearcut/`, `google3/devtools/jetski/telemetry/cel/`, `google3/devtools/jetski/telemetry/client/telemetryclient/`, `language_server/tracing/`, `language_server/language_server/` (`handleUpstreamClearcutForwarding`)
  - **M7 (Client Selection & Wiring)**: `language_server/language_server/{client_wiring,server_types,adapters}.go`
  - **M8 & P2 Sweep**: `codeassistclient/remote_agent_plumbing.go`, `language_server/backend/cloudproxy/`, `language_server/audiotranscribe/`, `language_server/githubdriver/{,ghgraphql}/`, `language_server/inputcompletion/`, `language_server/marketplace/`, `language_server/remotecontrol/{,client}/`
- **Protobufs**: `proto/` (recovered `.proto` schemas) & `gen/` (generated Go bindings)
- **Documentation**:
  - `AUTH_FLOWS.md` — End-to-end authentication flows, frontend↔LS UI contract, storage hierarchy, multi-process sync, refresh policy, and sign-out semantics.
  - `FINGERPRINT.md` — TLS/JA3/JA4, HTTP/1.1 & HTTP/2 framing, proxy/CA behaviour, `User-Agent`, `-X` build variables, Clearcut telemetry identity, persistent IDs, and nondeterminism mask.
  - `RPC_INVENTORY.md` — Every restored outbound RPC, all 42 recovered proto services, all 118 `*RemoteAgent*` methods, and `cloudproxy` split.
  - `DEPS.md` — Mapping of vendored `google3` Go libraries to `go.mod`, toolchain delta, `internal/shim/*`, and boundary `deps.go` files.
  - `COVERAGE.csv` & `status.csv` — Package-level and function-level restoration ledger.
- **Verification (`verify/` & `tools/`)**:
  - `tools/tlsoverlay/` — Generates `_work/tlsoverlay/overlay.json` on Go 1.27 so `crypto/tls` emits the exact 1546-byte Go 1.28 ClientHello (including ML-DSA in ext `0x0032` `signature_algorithms_cert`) without modifying `$GOROOT`.
  - `tools/coverage/` — L1 symbol & provenance completeness checker (`go run ./tools/coverage -strict`).
  - `tools/l2diff/` — L2 static equivalence diff (compiles restored packages and compares callees, strings, constants, and struct layouts against `language-server.exe`).
  - `verify/` — L3–L5 offline differential wire, response/SSE/retry, and auth state-machine tests against both original `language-server.exe` (strictly offline loopback proxy + fake creds + throwaway `USERPROFILE`) and `lsrestored`.

## Build, Multi-OS Release, Electron Launch & Unit Tests

Build all 5 OS/arch targets (`windows/amd64`, `linux/amd64`, `linux/arm64`, `darwin/amd64`, `darwin/arm64`) with the Go 1.27->1.28 TLS ClientHello overlay:

```powershell
cd ls-src
powershell -ExecutionPolicy Bypass -File .\tools\build_all.ps1
```

Launch the restored Electron Agent v2 desktop app (`electron/` + `web/dist/`) wired directly to `bin/language-server-restored.exe` via `CODEIUM_LANGUAGE_SERVER_BIN` (zero modifications required outside `ls-src/`):

```powershell
cd ls-src
powershell -ExecutionPolicy Bypass -File .\tools\launch_electron.ps1
```

Or run the restored backend standalone serving `web/dist/` directly in any browser (Turbo-first, file-only `0600` credentials, official telemetry opt-out `-disable_telemetry=true` by default):

```powershell
.\bin\language-server-restored.exe -http_server_port=4174 -subclient_type=hub -csrf_token=local-dev-csrf -web_dist=..\web\dist -work_dir=..
```

## Single Command to Reproduce L1–L5 & V0–V5 Verification

Run from `ls-src/` (strictly offline — uses only loopback mocks, throwaway temp `USERPROFILE`, `AGY_CLI_FORCE_FILE_TOKEN_STORAGE=true`, and synthetic credentials; never touches real user profiles or keyrings):

```powershell
powershell -ExecutionPolicy Bypass -File .\verify\run_all.ps1
```

This builds `bin/language-server-restored.exe` with the TLS ClientHello overlay and verifies:
- **L1 (Symbol Completeness)**: `go run ./tools/coverage -strict`
- **L2 (Static Equivalence)**: `python -I ./tools/l2diff/run_l2diff.py`
- **L3–L5 (Wire, Response/Retry & Auth State Machine)**: `go test -overlay _work/tlsoverlay/overlay.json -v -count=1 ./verify/...`
- **V1–V4 (End-to-End Restored Binary Differential & Product Suite)**:
  - `TestV1_BootAuthAndControlPlaneDifferential` — Official `language-server.exe` vs `language-server-restored.exe` boot/auth/logout/ClientHello (1552/1552 bytes, JA3, JA4)
  - `TestV2_Layer4_StreamGenerateContentDifferential` — Live 2-turn tool-calling `streamGenerateContent` payload differential (`writeTrajectoryAcls`, `checkpoint`, 10 labels, 10 tools, `thoughtSignature`, `recordTrajectoryAnalytics`)
  - `TestV3_Layer5_ClearcutTelemetryEnvelopeAndOptOut` — Clearcut `POST https://play.googleapis.com/log` envelope (`LogSource=2747`) and `-disable_telemetry=true` opt-out silence
  - `TestV4_RestoredProductFrontendProtocolAndFullAgentLoop` — gRPC-Web JSON + Connect JSON + Connect Protobuf + SPA + CSRF + multi-tool approval loop (`write_file`/`edit_file`/`run_command` + live stdio MCP) + restart persistence + revert + delete
- **V5a–V5e (Agent v2 Full-Stack Suite)**:
  - `TestV5a_SwarmCoordinatorAndGitWorktrees` — Swarm coordinator spawning 2 sharded parallel workers in isolated git worktrees (`workspace:"share"`), `@coordinator` reactive wakeups on shared board, worktree cleanup on `kill`
  - `TestV5b_RemoteControlRelayAndLogoutTeardown` — Persistent Remote Control relay daemon (`updateInstance`, `StreamProxyCommand`, `WrapWithRouteAllowlist` local RPC dispatch, `ProxyCommand` response, `deleteInstance` on `AuthLogout`)
  - `TestV5c_VerbatimPromptMultimodalCompactionHTTPMCPGitProjects` — Verbatim ~9.8 KB Antigravity system prompt, multimodal inline PNG, Streamable HTTP MCP client, automatic `<CONTEXT_SUMMARY>` compaction, real `git` in `GetRepoInfos`, persistent multi-project `CreateProject`/`ListProjects`, `ListExperiments` `updateChannel`, and `GET /v1internal/buildWithGooglePlugins`
  - `TestV5d_ElectronHTTPSHandshakeAndRealWebDist` — Exact Electron `--stamp` (`1031268331`), HTTPS loopback listener & stderr port announcement, `POST /auth/mint` -> `POST /auth` (one-time burned), real `web/dist/` serving with redacted CSRF, and HTTPS gRPC-Web JSON RPCs
  - `TestV5e_CrossOSCompile` — Clean cross-compilation with TLS overlay across `windows/amd64`, `linux/amd64`, and `darwin/arm64`

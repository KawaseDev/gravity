# Dependencies, Vendored Libraries & Shims (`ls-src/`)

This document maps every vendored `google3/third_party/golang/*` library linked into
`backend-research/language-server.exe` on the core wire/auth/model/telemetry path to its public
Go module equivalent in `ls-src/go.mod`, documents the `internal/shim/*` google3 stand-ins, and
lists the remaining `deps.go` boundary interfaces for out-of-scope packages.

---

## 1. Go Toolchain Delta

| Property | Original `language-server.exe` | Restored `ls-src/` (`go.mod`) | Wire Impact |
|---|---|---|---|
| **Go Version** | `go1.28-20261102-RC01 cl/1012564305 +298f53e483` | `go 1.26.3` (public Go release) | **Identical JA3 (`03117a8ed39ef02427ebbc39f121275c`), cipher suites (13), extensions (12), ALPN, supported groups (incl. PQ `X25519MLKEM768` `0x11ec`), key shares, HTTP/1.1 & HTTP/2 frames.** Single delta in **JA4c only**: Go 1.28 stdlib `crypto/tls` prepends 3 post-quantum ML-DSA signature schemes (`0x0904`, `0x0905`, `0x0906`) to extensions `0x000d`/`0x0032` (see `FINGERPRINT.md` Sec A). |
| **GOEXPERIMENT** | `boringcrypto,greenteagc,mapsplitgroup,nogolistexportnewformat,randomizedheapbase64` | Default (`go1.26.3`) | `X:boringcrypto` does not restrict cipher suites or groups because `GODEBUG=fips140=only` is not set. |
| **GODEBUG default** | `cryptocustomrand=1,httpservecontentkeepheaders=1,randseednop=0,rsa1024min=0,x509negativeserial=1,x509usepolicies=0` | Recorded in `internal/shim/buildinfo/buildinfo.go` | Documented in `FINGERPRINT.md` Sec A & C.4. |

---

## 2. Vendored `google3/third_party/golang/*` -> Public Go Modules

Every third-party library on the outbound network / auth / model / telemetry path was checked
against `ls-src/_work/funcs.txt` for Google-internal patches affecting wire behaviour:

| Vendored `google3` Path | Public Module in `ls-src/go.mod` | Consumers in `ls-src/` | Wire-Path Differences / Notes |
|---|---|---|---|
| `google3/third_party/golang/protobuf/v2` | `google.golang.org/protobuf v1.36.12` | All `gen/*`, `codeassistclient`, `clearcut`, `model_api/*` | Standard protobuf v2 (`proto`, `protojson`, `protoreflect`). `build.BuildChangelist` seeds `detrand` in google3; wire JSON/proto field semantics match. |
| `google3/third_party/golang/grpc` | `google.golang.org/grpc v1.85.0` | `codeassistclient` (`voiceClientConn`, `DialProbe`), `audiotranscribe`, `internal/shim/status` | Standard gRPC-Go (`credentials`, `keepalive`, `metadata`, `codes`, `status`). |
| `google3/third_party/golang/connectrpc_com/connect/v` | `connectrpc.com/connect v1.21.1` | `language_server/language_server`, `model_api/*`, `codeassistclient` | Local LS Connect RPC server/client signatures and Connect error codes. |
| `google3/third_party/golang/oauth2/*` | `golang.org/x/oauth2 v0.38.0` | `codeassistclient`, `authclient`, `telemetryclient`, `remotecontrol`, `sandboxproxy`, `mcp/oauth`, `audiotranscribe` | Standard OAuth2 token exchange/refresh (`TokenSource`, `RetrieveError`, `google.Credentials`). No wire-altering google3 patches found. |
| `google3/third_party/golang/go_net/*` (`http/httpproxy`, `http2`) | `golang.org/x/net v0.63.0` | `codeassistclient` (`dynamicEnvProxy`), `gateway` (`LoadProxyURL`), `verify` (H2 capture) | Dynamic per-request `httpproxy.FromEnvironment()` matches binary exactly. |
| `google3/third_party/golang/google_golang_org/genai/v` | `google.golang.org/genai v1.79.1` | `model_api/codecs/genaisdk`, `model_api/endpoints/genaisdk` | Official Google GenAI Go SDK (`genai.NewClient` with injected `*http.Client`). |
| `google3/third_party/golang/google_golang_org/api` | `google.golang.org/api v0.317.0` | `authclient` / `codeassistclient` (indirect Google auth/option helpers) | Standard Google API Go client support library. |
| `google3/third_party/golang/cloud_google_com/go/auth` | `cloud.google.com/go/auth v0.24.5` | Indirect via `google.golang.org/api` & `genai` | Standard Google Cloud auth library. |
| `google3/third_party/golang/googleuuid/uuid` | `github.com/google/uuid v1.6.0` | `language_server` (`installation_id`), `ccpa` (`ComputeRequestID`), `continuation`, `authclient` | RFC 4122 UUIDv4 generation and parsing. |
| `google3/third_party/golang/gorilla/websocket` | `github.com/gorilla/websocket v1.5.3` | `google.golang.org/genai` (indirect) | WebSocket transport support. |
| `google3/third_party/golang/go_opentelemetry_io/otel/*` | `go.opentelemetry.io/otel v1.47.0` (+ `trace`, `metric`, `log`, `otelhttp`) | `language_server/tracing`, `genai` | OTel tracer provider & span processor interfaces. |
| `google3/third_party/golang/golang_org/x/{crypto,sync,sys,text}` | `golang.org/x/{crypto,sync,sys,text}` | `codeassistclient`, `authclient`, `model_api/*`, `githubdriver` | `singleflight` (`x/sync`), Windows sys calls, crypto helpers. |
| `google3/third_party/golang/github_com/openai/openai_go/v/v3` | Local JSON wire mirror in `openaiconverter/deps.go` | `google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter` | Mirrors the exact `openai-go/v3` Responses/ChatCompletion JSON structs and `param.Opt` presence semantics without pulling the 19,396-func full SDK into `go.mod`; wire JSON bytes are identical. |
| `google3/third_party/golang/github_com/anthropics/anthropic_sdk_go` | Local JSON wire mirror in `anthropicconverter/deps.go` | `google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter` | Mirrors the Anthropic Messages API JSON request/SSE structs (`BetaMessageParam`, `BetaContentBlockParamUnion`, etc.) with exact wire JSON tags. |
| `google3/third_party/golang/github_com/zalando/go_keyring` | Pluggable `KeyringBackend` / `activeKeyring` interface in `codeassistclient` & `cortex/utils/authstore` | `codeassistclient/token_storage.go`, `cortex/utils/authstore/keyring_backend.go` | **Deliberately abstracted** behind a testable keyring interface (with file fallback + in-memory fake for offline verification) so tests NEVER touch the host OS credential manager. |
| `google3/third_party/golang/github_com/pion/{webrtc,ice,dtls,sctp,turn,srtp,mdns}` | Out of scope (not imported) | None (`remotecontrol` WebRTC mesh daemon is OUT per `COVERAGE.csv`) | Only `remotecontrol` HTTP/TLS/fastpush/proxy-request/instance-RPC subset is in scope. |
| `google3/third_party/golang/github_com/modelcontextprotocol/go_sdk` | Out of scope (not imported) | None (`cortex/utils/mcp` restores OAuth/auth-transport subset only) | MCP JSON-RPC session state machine is OUT per `TASK.md` Sec 4.2. |
| `google3/third_party/golang/github_com/cockroachdb/errors` & `getsentry/sentry_go` | Out of scope (standard `errors` / `fmt.Errorf` used) | None | Error formatting/Sentry reporting is outside the wire path. |

---

## 3. Internal Google3 Runtime Shims (`ls-src/internal/shim/`)

Small google3-internal standard packages without public equivalents are provided under `ls-src/internal/shim/`:

| Shim Package | Replaces (`google3`) | Contents |
|---|---|---|
| `lsrestored/internal/shim/buildinfo` | `google3/base/go/build` & `main` `-X` vars | Exact 28 linker-stamped `-X` build variables recovered from `.data 0x14c753bc0..0x14c7540c0` (including wire-visible `BuildChangelist = "1031268331"` used in `User-Agent`). |
| `lsrestored/internal/shim/detach` | `google3/go/context/detach` | `detach.Context(parent)` delegating to `context.WithoutCancel(parent)`. |
| `lsrestored/internal/shim/log` | `google3/base/go/log` & `jetski/log` | `Infof`, `Warningf`, `Errorf`, `*Contextf`, `V(level)` leveled logging shim. |
| `lsrestored/internal/shim/status` | `google3/util/task/go/status` & `google3/net/goa/oneplatform/errordetail` | `status.Error`, `status.Errorf`, `status.Code` wrapping `google.golang.org/grpc/status`. |

---

## 4. Remaining Boundary `deps.go` Files (Out-of-Scope Siblings)

All in-scope cross-package links (`codeassistclient` <-> `modelapiccpa`, `codeassistclient` <-> `language_server`, `cortex/utils` <-> `authclient`, `ghgraphql` <-> `githubdriver`) are directly wired with zero duplicated implementations. The remaining `deps.go` files hold minimal interfaces or helpers strictly for **out-of-scope** packages (per `TASK.md` Sec 4.2):

- **`google3/devtools/jetski/telemetry/cel/deps.go`**: `G3Syslog` adapter and `antigravityext.{ClientType,UserTier}` mirrors (`google3/devtools/jetski/telemetry/antigravityext`, `playlog/go/g3syslog`).
- **`google3/devtools/jetski/telemetry/client/telemetryclient/client.go`**: `fqdnFunc` hook for corp-only `google3/corp/platforms/fqdn.FQDN`.
- **`language_server/tracing/deps.go`**: Minimal interfaces for `google3/production/mobile/mobilespec/lib/go/config` and `google3/production/mobile/primes/desktop/trace`.
- **`experiments/deps.go` & `model_api/codecs/ccpa/deps.go`**: `errorreport.WithConnectCode` and `oneharness/internal/goutils.IsNil` mirrors.
- **`cortex/command/sandboxproxy/deps.go`, `cortex/utils/mcp/deps.go`, `language_server/plugincli/deps.go`, `language_server/remote_plugin/deps.go`, `language_server/marketplace/deps.go`, `language_server/inputcompletion/deps.go`, `language_server/backend/cloudproxy/deps.go`**: Thin boundary interfaces for OUT-of-scope local subsystems (`oneharness/fs`, `shellenv`, `jexec`, `sidecars.SidecarManager`, `extension_server`, `cascade` session manager, `mcp` non-OAuth server transport).
- **`models/geminimodels/deps.go` & `gateway/deps.go` & `language_server/platform/platform/deps.go` & `language_server/auth_client/authclient/deps.go`**: Narrow type mirrors and callback hooks avoiding circular imports between sibling packages or isolating OUT-of-scope telemetry/UI helpers.

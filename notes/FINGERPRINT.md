# Wire-Identity & Fingerprint Catalog (`language-server.exe`)

This catalog documents every outbound network fingerprint, TLS/HTTP/proxy/CA behaviour,
application identity header/body field, build-time variable, telemetry identity, persistent
identifier, and nondeterministic field emitted by `backend-research/language-server.exe`.

Every row cites the producing function (`@addr` from `ls-src/_work/funcs.txt`), its restored
location under `ls-src/`, and the static or captured wire evidence.

---

## A. TLS Configuration & Handshake Fingerprint

### Static Verification Summary
- **No uTLS / custom ClientHello builder** is linked into `language-server.exe`. There is no
  `utls`, `ja3`, `GetConfigForClient`, `VerifyPeerCertificate`, or `VerifyConnection` implementation
  in first-party code. All TLS handshakes use Go's stdlib `crypto/tls` (513 functions linked)
  compiled with Google's internal toolchain (`go1.28-20261102-RC01 cl/1012564305`) with
  `X:boringcrypto,nogolistexportnewformat` and `crypto/internal/fips140/*`, `crypto/mlkem`, and
  `crypto/tls/internal/fips140tls`.
- **Toolchain runtime flags (`runtime.godebugDefault` @ `.data 0x14c753e90`)**:
  `cryptocustomrand=1,httpservecontentkeepheaders=1,randseednop=0,rsa1024min=0,x509negativeserial=1,x509usepolicies=0`
- **Embedded Google Root CA Bundle (`google3/security/cacerts/for_connecting_to_google/go/cacerts.GetRootCerts` @ `0x141d5c920`)**:
  - Restored: `ls-src/google3/security/cacerts/for_connecting_to_google/go/cacerts/cacerts.go`
  - Slice header: `.data 0x14c781cc0` (`ptr=0x14ac9ed3c, len=38766, cap=38766`)
  - PEM bundle: 21 certificates (starting with `GTS Root R1`), SHA-256 `ec989df46c8f4419ef2ee2517cad7619d555e4973f3307be697662aa2497e480` (not pasted into source per `TASK.md` Sec 4.1 M1).
  - Used by `codeassistclient.googleRooted` (`@0x142d74e20`) to classify whether a peer cert chains to Google roots in `DialProbe` failure telemetry.

### Per-Client Effective `tls.Config`

| Outbound Client | Producer (`@addr`) | Restored Path | `MinVersion` / `MaxVersion` / Ciphers / Curves | `NextProtos` / ALPN | Root CAs | Client Cert (mTLS) | `InsecureSkipVerify` Condition |
|---|---|---|---|---|---|---|---|
| **CloudCode / AICode / BAIC / Vertex / Remote-Agent / OAuth HTTP** | `codeassistclient.newCloudCodeTransport` (`@0x142d7b640`), `sharedCloudCodeTransport` (`@0x142d7b900`), `CreateCloudCodeHTTPClient` (`@0x142d7bdc0`) | `language_server/code_assist_client/codeassistclient/{transport,ca,proxy}.go` | Stdlib defaults (none overridden; toolchain FIPS/BoringCrypto + ML-KEM defaults apply) | `stripHTTP2NextProto` (`@0x142d7b540`) deletes `"h2"` (case-insensitive); `tr.Protocols.SetHTTP1(true)` and `tr.TLSNextProto = map[string]func(...){}` force **HTTP/1.1 only** (no `h2` ALPN offer) | Custom CA via `loadCustomRootCAs` (`@0x142d7a820`): `x509.SystemCertPool()` + PEM from `resolveCustomCAFileState()` (`@0x142d7a4c0`: `SSL_CERT_FILE`, `NODE_EXTRA_CA_CERTS`, `AGY_CA_CERT` / settings); else system pool | None | `true` **only** when `localhostHTTPSOverride(endpointURL)` (`@0x142d7b1e0`, `https://localhost` / `127.0.0.1` / `::1`) OR `isProxyStrictSSLDisabled()` (`@0x142d7b3a0`, `NODE_TLS_REJECT_UNAUTHORIZED=0` or strict-SSL false when proxy configured) |
| **Enterprise LLM Gateway HTTP** | `gateway.NewHTTPTransportWithOptions` (`@0x143996bc0`), `LoadCACertPool` (`@0x1439966a0`), `configureClientCertificate` (`@0x143995560`), `newGatewayScopedTransport` (`@0x143996f40`) | `gateway/transport.go`, `gateway/auth_provider.go` | Stdlib defaults (cloned from `http.DefaultTransport`) | Inherited `http.DefaultTransport` (`ForceAttemptHTTP2: true` -> offers `h2`, `http/1.1`) | `LoadCACertPool`: `x509.SystemCertPool()` + PEM from explicit `caCertPath` -> `AGY_LLM_GATEWAY_CA_CERT` -> `SSL_CERT_FILE` | Origin-scoped mTLS via `gatewayScopedTransport`: attaches `tls.LoadX509KeyPair(ClientCertPath, ClientKeyPath)` **only** when `shouldAttachGatewayHeaders(reqURL, gatewayURL)` matches `(scheme, host, port)` | Never set (`false`) |
| **OAuth Token Exchange / Refresh HTTP** | `authclient.withCloudCodeOAuthHTTPClient` (`@0x14321c960`), `codeassistclient.oauthTransport.RoundTrip` (`@0x142d79c40`) | `language_server/auth_client/authclient/oauth.go`, `codeassistclient/oauth_transport.go` | Same as CloudCode HTTP (`CreateCloudCodeHTTPClient`) | HTTP/1.1 only (inherits CloudCode transport) | Same as CloudCode HTTP | None | Same as CloudCode HTTP |
| **gRPC Voice (`StreamVoice`)** | `codeassistclient.voiceClientConn` (`@0x142d8e500`), `NewDialProbe` (`@0x142d746e0`), `probeCreds.ClientHandshake` (`@0x142d74900`) | `codeassistclient/control_plane_rpcs.go`, `codeassistclient/dial_probe.go` | `grpc/credentials.NewTLS(tlsCfg)` wrapped by `probeCreds` (`handshakeKind`, `googleRooted`) | gRPC standard `h2` | Custom CA via `loadCustomRootCAs(resolveCustomCAFileState())` if configured; else system pool | None | `true` only if `isProxyStrictSSLDisabled()` |
| **gRPC AudioTranscribe (`BidiGenerateContent`)** | `audiotranscribe.Start` (`@0x1434ceb80`) | `language_server/audiotranscribe/audiotranscribe.go` | `credentials.NewTLS(nil)` (or injected `opts.TransportCredentials`, e.g., `DialProbe.Credentials`) | gRPC standard `h2` | System pool (or injected `TransportCredentials`) | None | `false` (unless overridden by injected `TransportCredentials`) |
| **Clearcut Telemetry HTTP (`clearcut` / `telemetryclient` / `cel` / `tracing`)** | `clearcut.newInternalClient` (`@0x141db4c60`), `telemetryclient.NewAntigravityClient` (`@0x1436a7140`), `(*Server).handleUpstreamClearcutForwarding` (`@0x1439eefa0`) | `google3/wireless/android/play/playlog/go/clearcut/clearcut.go`, `google3/devtools/jetski/telemetry/client/telemetryclient/{client,transport}.go`, `language_server/language_server/auth_handlers.go` | Stdlib `http.DefaultTransport` (or injected `overrideHTTPClient`, wrapped in `*clearcutAuthTransport`; `clearcut.ClientOptions.IgnoreSSLErrors` sets `InsecureSkipVerify: true` if explicitly enabled) | Inherits `overrideHTTPClient` (`http/1.1` when supplied by CloudCode client, else stdlib `h2`, `http/1.1`) | Inherits `overrideHTTPClient` / `http.DefaultTransport` | None | `false` in production (`IgnoreSSLErrors` unset) |
| **GenAI SDK Client** | `model_api/codecs/genaisdk.NewClient` (`@0x1426619c0`) | `model_api/codecs/genaisdk/` | Uses injected `*http.Client` (CloudCode or Gateway transport) | Inherits injected transport | Inherits injected transport | Inherits injected transport | Inherits injected transport |
| **GitHub GraphQL (`githubdriver` / `ghgraphql`)** | `githubdriver.newDefaultHTTPTransport` (`@0x1438ad1c0`), `ghgraphql.PostGraphQL` (`@0x1438a17a0`) | `language_server/githubdriver/host_config.go`, `language_server/githubdriver/ghgraphql/http.go` | Cloned `http.DefaultTransport` (`DialContext` timeout 10s, `TLSHandshakeTimeout` 10s, `ResponseHeaderTimeout` 15s) | Stdlib default (`h2`, `http/1.1`) | System pool (enforces HTTPS endpoint via `isValidGraphQLEndpoint`) | None | Never set (`false`) |
| **Marketplace Catalog & Archive Fetch** | `marketplace.fetchArchiveWithDiag` (`@0x143128560`), `marketplace.(*httpCatalog)` (`@0x14312a020`) | `language_server/marketplace/{fetch,http_catalog}.go` | Uses `codeassistclient.CreateCloudCodeHTTPClient` / `archiveHTTPClient` (`http.DefaultTransport`) | Inherits CloudCode (`http/1.1`) or default (`h2`, `http/1.1`) | System / CloudCode custom CA (enforces HTTPS via `checkArchiveURL`) | None | Never set (`false`) |
| **Remote Control (`remotecontrol` & `remotecontrol/client`)** | `remotecontrol.newV2HTTPClient` (`@0x1430c1da0`), `client.newDefaultHTTPClient` (`@0x143101480`) | `language_server/remotecontrol/transport.go`, `language_server/remotecontrol/client/api_client.go` | Stdlib defaults with `ForceAttemptHTTP2: true`, `DialContext` 30s/30s keepalive, optional fastpush direct-IP dialer (`JETSKI_REMOTE_CONTROL_USE_FASTPUSH=true`) | `h2`, `http/1.1` | System pool | None | `true` **only** when `shouldSkipTLSVerify` / `shouldSkipTLSVerifyV2` matches `localhost`, `127.0.0.1`, `::1`, `localhost.corp.google.com`, or `*.borg.google.com` |
| **MCP OAuth & Sandbox Proxy (`mcp/oauth`, `sandboxproxy`)** | `oauth.RegisterClient` (`@0x1411dbf80`), `sandboxproxy.OAuth2Config.performOAuthFlow` (`@0x1414590e0`) | `cortex/utils/mcp/oauth/oauth.go`, `cortex/command/sandboxproxy/oauth2.go` | Uses supplied `*http.Client` / `http.DefaultClient` (`oauth2` token exchange & RFC 9728/8414/7591 discovery) | Stdlib default (`h2`, `http/1.1`) | System pool (or `gateway.ConfigureDefaultTransport` override) | None | `false` |
| **Input Completion Sidecar (Loopback)** | `inputcompletion.init` (`@0x1437b3300`), `inputcompletion.Complete` (`@0x1437b33a0`) | `language_server/inputcompletion/sidecar.go` | Plaintext loopback HTTP (`127.0.0.1:<port>`), `Proxy: nil` (`defaultTransportNoProxy`), redirects disabled | `http/1.1` (plaintext loopback) | N/A | None | N/A |

### Toolchain Effects (`go1.28 X:boringcrypto` vs Public Go 1.27.4 + `tools/tlsoverlay` — Verified by Capture)
- Original binary is built with `go1.28-20261102-RC01` and `GOEXPERIMENT=boringcrypto,greenteagc,mapsplitgroup,nogolistexportnewformat,randomizedheapbase64`.
- **Empirical ClientHello diff (`ls-src/verify/captures/baseline_capture.json`)**:
  - **100% identical on stock Go 1.27.4**: `RecordVersion` (`0x0301`), `ClientVersion` (`0x0303`), all **13 cipher suites** in exact wire order (`0xc02b, 0xc02f, 0xc02c, 0xc030, 0xcca9, 0xcca8, 0xc009, 0xc013, 0xc00a, 0xc014, 0x1301, 0x1302, 0x1303`), all **12 TLS extensions** in exact wire order (`0, 11, 65281, 23, 18, 5, 10, 13, 50, 16, 43, 51`), `ALPN` (`["http/1.1"]` for CloudCode/OAuth; `["h2", "http/1.1"]` for Gateway), `supported_versions` (`[0x0304, 0x0303]`), all **7 supported groups** (`0x11ec` X25519MLKEM768, `0x11eb` SecP256r1MLKEM768, `0x11ed` SecP384r1MLKEM1024, `0x001d` X25519, `0x0017` P-256, `0x0018` P-384, `0x0019` P-521), `key_share` (`[0x11ec, 0x001d]` — hybrid post-quantum **X25519MLKEM768** IS offered), `ec_point_formats` (`[0]`), `signature_algorithms` (`0x000d`, including ML-DSA `0x0904, 0x0905, 0x0906`), **JA3 (`03117a8ed39ef02427ebbc39f121275c`)**, and **JA4 (`t13d1312h1_f57a46bbacb6_f50d94e863eb`)**.
  - `X:boringcrypto` does **not** restrict non-FIPS ciphers (`ChaCha20-Poly1305`) or groups (`X25519`) at runtime because `GODEBUG=fips140=only` is not enabled.
  - **Raw ClientHello exact byte-for-byte parity (1546/1546 bytes)**: Stock Go 1.27.4 has a temporary 3-line middlebox workaround in `$GOROOT/src/crypto/tls/common.go` (`if isCert { return true }` for ML-DSA, Go issue #82536) that omits `0x0904..0x0906` from extension `0x0032` (`signature_algorithms_cert`, 6 bytes shorter). Running `go run ./tools/tlsoverlay` generates `_work/tlsoverlay/overlay.json` (leaving `$GOROOT` untouched); building/testing with `-overlay _work/tlsoverlay/overlay.json` produces a **100% byte-for-byte identical 1546-byte ClientHello** (masking only `random`, `session_id`, and ephemeral `key_share` public key bytes).

### Captured ClientHello Evidence (Offline Loopback Harness)

Captured offline via `go test -overlay _work/tlsoverlay/overlay.json -v ./verify -run TestOfflineBaselineCapture` (artifact: `ls-src/verify/captures/baseline_capture.json`):

| Client Path | Captured TLS Version | ALPN Offered / Negotiated | Key Shares (incl. PQ) | JA3 Hash | JA4 Fingerprint | Raw ClientHello Artifact / Diff vs Original |
|---|---|---|---|---|---|---|
| **Original `language-server.exe`** — CloudCode HTTP (`cloudcode-pa.googleapis.com` via Proxy CONNECT + Custom CA) | TLS 1.3 (`0x0304, 0x0303`) | `["http/1.1"]` / `"http/1.1"` | `0x11ec` (`X25519MLKEM768`), `0x001d` (`X25519`) | `03117a8ed39ef02427ebbc39f121275c` | `t13d1312h1_f57a46bbacb6_f50d94e863eb` | 1546 bytes (`original_ls_proxied_and_oauth_refresh`) |
| **Original `language-server.exe`** — OAuth Token Refresh (`oauth2.googleapis.com/token` via Proxy CONNECT + Custom CA) | TLS 1.3 (`0x0304, 0x0303`) | `["http/1.1"]` / `"http/1.1"` | `0x11ec` (`X25519MLKEM768`), `0x001d` (`X25519`) | `03117a8ed39ef02427ebbc39f121275c` | `t13d1312h1_f57a46bbacb6_f50d94e863eb` | `original_ls_proxied_and_oauth_refresh` (`User-Agent: Go-http-client/1.1`) |
| **Original `language-server.exe`** — UserInfo (`www.googleapis.com/oauth2/v2/userinfo` via Proxy CONNECT + Custom CA) | TLS 1.3 (`0x0304, 0x0303`) | `["http/1.1"]` / `"http/1.1"` | `0x11ec` (`X25519MLKEM768`), `0x001d` (`X25519`) | `03117a8ed39ef02427ebbc39f121275c` | `t13d1312h1_f57a46bbacb6_f50d94e863eb` | `original_ls_proxied_and_oauth_refresh` (`User-Agent: Go-http-client/1.1`) |
| **Original `language-server.exe`** — Direct IP (`127.0.0.1` no SNI) | TLS 1.3 (`0x0304, 0x0303`) | `["http/1.1"]` / `"http/1.1"` | `0x11ec` (`X25519MLKEM768`), `0x001d` (`X25519`) | `60828da5b42313d165aae2938e651b72` | `t13i1311h1_f57a46bbacb6_f50d94e863eb` | `original_ls_direct_custom_ca` (ext `0x0000` SNI omitted for IP literal) |
| **Restored `lsrestored`** (`go1.27.4` + `tools/tlsoverlay`) — CloudCode HTTP (`CreateCloudCodeHTTPClient` via Proxy CONNECT + Custom CA) | TLS 1.3 (`0x0304, 0x0303`) | `["http/1.1"]` / `"http/1.1"` | `0x11ec` (`X25519MLKEM768`), `0x001d` (`X25519`) | `03117a8ed39ef02427ebbc39f121275c` (**EXACT MATCH**) | `t13d1312h1_f57a46bbacb6_f50d94e863eb` (**EXACT MATCH**) | **1546/1546 bytes EXACT MATCH** (masking only `random`, `session_id`, ephemeral `key_share`) |
| **Restored `lsrestored`** (`go1.27.4` + `tools/tlsoverlay`) — Enterprise Gateway (`gateway.NewHTTPTransportWithOptions`, HTTP/2 + Proxy CONNECT + Custom CA) | TLS 1.3 (`0x0304, 0x0303`) | `["h2", "http/1.1"]` / `"h2"` | `0x11ec` (`X25519MLKEM768`), `0x001d` (`X25519`) | `03117a8ed39ef02427ebbc39f121275c` | `t13d1312h2_f57a46bbacb6_f50d94e863eb` | H2 frames `[SETTINGS, WINDOW_UPDATE]`, `ENABLE_PUSH=0`, `INITIAL_WINDOW_SIZE=4194304`, `MAX_FRAME_SIZE=1048576`, `MAX_HEADER_LIST_SIZE=10485760`, `WINDOW_UPDATE=1073741824` |

---

## B. HTTP Layer, Timeouts, Framing & Proxy Behaviour

| Behaviour | Producer (`@addr`) | Restored Path | Exact Specification |
|---|---|---|---|
| **CloudCode HTTP Version** | `codeassistclient.newCloudCodeTransport` (`@0x142d7b640`) | `codeassistclient/transport.go` | **HTTP/1.1 forced**: `Protocols.SetHTTP1(true)` (HTTP/2 disabled), `TLSNextProto = empty non-nil map`, `NextProtos` stripped of `"h2"`. |
| **CloudCode Pool & Timeouts** | `codeassistclient.newCloudCodeTransport` (`@0x142d7b640`), `sharedCloudCodeTransport` (`@0x142d7b900`) | `codeassistclient/transport.go` | `MaxIdleConnsPerHost = 100`, `ResponseHeaderTimeout = 0` (disabled for SSE streaming). Transport cache bounded to 8 entries keyed on `(baseTransport, baseRootCAs, insecureSkipVerify, caState, proxyState)`. |
| **Gateway HTTP Version & Timeouts** | `gateway.NewHTTPTransportWithOptions` (`@0x143996bc0`) | `gateway/transport.go` | Clones `http.DefaultTransport` (`ForceAttemptHTTP2: true`, `MaxIdleConns: 100`, `IdleConnTimeout: 90s`, `TLSHandshakeTimeout: 10s`, `ExpectContinueTimeout: 1s`); overrides `DialContext` (`Timeout: 15s`, `KeepAlive: 30s`) and `ResponseHeaderTimeout: 60s`. |
| **Dynamic Proxy Selection (CloudCode)** | `codeassistclient.dynamicEnvProxy` (`@0x142d7b040`), `resolveProxyEnvState` (`@0x142d7ae60`), `hasConfiguredProxyEnv` (`@0x142d7b2c0`), `cloudCodeProxyFunc` (`@0x142db8000`) | `codeassistclient/proxy.go`, `transport.go` | Evaluates `httpproxy.FromEnvironment()` dynamically per request (does not use `http.ProxyFromEnvironment`'s process-lifetime `sync.Once` cache). Reads `AGY_PROXY_URL` / `HTTPS_PROXY` / `HTTP_PROXY` / `NO_PROXY` (upper & lowercase). Custom `base.Proxy` (when `base != defaultBaseTransport`) takes precedence and falls back to `dynamicEnvProxy`. |
| **Dynamic Proxy Selection (Gateway)** | `gateway.LoadProxyURL` (`@0x143996960`), `NewHTTPTransportWithOptions.func1` (`@0x14399d3e0`) | `gateway/transport.go` | Precedence: explicit `proxyURL` -> `AGY_LLM_GATEWAY_PROXY_URL` (`http`/`https`/`socks5`). When unset, bypasses proxy for `localhost`, `127.0.0.1`, `::1`, else calls `httpproxy.FromEnvironment().ProxyFunc()(req.URL)`. |
| **Manual Proxy CONNECT Dial** | `codeassistclient.preTLSDial` (`@0x142d74240`), `dialThroughProxy` (`@0x142d743e0`), `connect` (`@0x142d745a0`) | `codeassistclient/proxy.go` | Used for pre-TLS / gRPC dials: resolves proxy via `dynamicEnvProxy`, opens TCP to proxy, sends HTTP/1.1 `CONNECT <target> HTTP/1.1\r\nHost: <target>\r\n` (+ `Proxy-Authorization: Basic <base64>` if proxy URL has `User`), parses status with `http.ReadResponse`, returns `errProxyConnectRefused` on non-200. |
| **OAuth 401 Retry Transport** | `codeassistclient.oauthTransport.RoundTrip` (`@0x142d79c40`) | `codeassistclient/oauth_transport.go` | Attaches `Authorization: Bearer <token>` on cloned request. On `401 Unauthorized`, invalidates token via `TokenInvalidator.InvalidateToken(tok.AccessToken)` and retries once if body is nil or `GetBody != nil`. |
| **Outbound Request Headers (`CodeAssistClient`)** | `(*CodeAssistClient).setHeaders` (`@0x142d7d740`) | `codeassistclient/headers.go` | Sets: `User-Agent` (always), `X-Goog-Request-Reason` (when `requestPurposeKey` in ctx is non-empty), `Content-Type: application/json` (when `req.Method == "POST"`), `AuthProvider.SetHTTPHeaders(req)`, `X-Goog-User-Project` (from `AICODE_DEV_PROJECT` when URL matches remote-agent or AI Code). |
| **Vertex / Gateway Extra Headers** | `addServiceTierHeader` (`@0x142dac720`), `addVertexAILabelsHeader` (`@0x142dae980`), `addInternalVertexMetadataHeader` (`@0x142daefc0`), `SetGatewayStreamIDHeader` (`@0x142daf0e0`) | `codeassistclient/headers.go`, `stream_id.go` | `X-Vertex-AI-LLM-Shared-Request-Type` (`flex` or `priority` for Business PayGo); `X-Vertex-AI-Labels` (`base64.RawURLEncoding` of JSON labels for `API_PROVIDER_ANTHROPIC_VERTEX`); `X-Goog-Ext-525006001-bin` (`base64.StdEncoding` of protobuf field-1 stream ID). |
| **Scotty Resumable Upload (`UploadRemoteAgentProjectFileScotty`)** | `(*CodeAssistClient).UploadRemoteAgentProjectFileScotty` (`@0x142d9b060`) | `codeassistclient/remote_agent_plumbing.go` | Step 1: `POST <remoteAgentBaseURL>/upload/v1alpha/remote:uploadProjectFile` with `X-Goog-Upload-Protocol: resumable`, `X-Goog-Upload-Command: start`, `X-Goog-Upload-Header-Content-Length`, `X-Goog-Upload-Header-Content-Type`, JSON metadata body. Step 2: validates `X-Goog-Upload-URL` is same-origin (`validateSameOriginUploadURL @0x142d9c200`), then `POST <uploadURL>` with `X-Goog-Upload-Offset: 0`, `X-Goog-Upload-Command: upload, finalize` and raw file bytes. |
| **Gateway Custom Headers** | `gateway.(*AuthProvider).SetHTTPHeaders` (`@0x1439962c0`) | `gateway/auth_provider.go` | Sets `User-Agent` if empty (`auth_method=gateway`), sets `X-Goog-Ext-525006001-bin` via `SetGatewayStreamIDHeader`, then applies canonicalized `AdminSettings.Gateway.CustomHeaders` (incl. `Authorization: Bearer <apiKey>` unless already present). |
| **gRPC Voice Keepalive & Idle** | `(*CodeAssistClient).voiceClientConn` (`@0x142d8e500`) | `codeassistclient/control_plane_rpcs.go` | `keepalive.ClientParameters{Time: 30s, Timeout: 10s, PermitWithoutStream: true}`, `grpc.WithIdleTimeout(5 * time.Minute)`, dials `AICodeGRPCEndpoint`, bidi method `/google.gca.aicode.v1alpha.JetskiRemoteAgentProxyService/StreamVoice`. |
| **gRPC AudioTranscribe** | `audiotranscribe.Start` (`@0x1434ceb80`) | `language_server/audiotranscribe/audiotranscribe.go` | Default target `aicode.googleapis.com:443`, bidi method `/google.gca.aicode.v1alpha.PredictionService/BidiGenerateContent`, per-RPC OAuth2 `TokenSource`, gRPC metadata `x-goog-user-project` and `x-goog-request-params: location=<loc>`, timeouts: idle `4m`, finalize `10s`, close-send grace `1.5s`. |
| **GitHub GraphQL (`githubdriver` / `ghgraphql`)** | `ghgraphql.PostGraphQL` (`@0x1438a17a0`), `githubdriver.doHostGraphQLHTTP` (`@0x1438adb60`) | `language_server/githubdriver/{host_config,driver}.go`, `ghgraphql/http.go` | `POST https://api.github.com/graphql` (or registered GHE HTTPS endpoint), headers `Authorization: Bearer <tok>`, `Content-Type: application/json`, `Accept: application/json`, `User-Agent: jetski-language-server`, redirects disabled (`http.ErrUseLastResponse`), 15s per-call timeout, 4 MiB response cap (`4 << 20`). |
| **Marketplace Catalog & Archive HTTP** | `marketplace.fetchArchiveWithDiag` (`@0x143128560`), `marketplace.(*httpCatalog)` | `language_server/marketplace/{fetch,http_catalog}.go` | Catalog JSON: 30s timeout, 30s fresh TTL, 10 MiB cap, conditional `If-None-Match` (`ETag`) / `If-Modified-Since` (`Last-Modified`). Archive fetch: HTTPS-only, max 5 redirects, 5m attempt timeout, 1m retry window, 64 MiB cap, SHA-256 verification. |
| **Remote Control HTTP (`remotecontrol` & `remotecontrol/client`)** | `remotecontrol.(*authTransport).RoundTrip` (`@0x1430b3d00`), `client.NewAPIClient` (`@0x1430fbba0`) | `language_server/remotecontrol/transport.go`, `remotecontrol/client/api_client.go` | Attaches `Authorization: Bearer <tok>` and `x-goog-user-project`; duplicates `X-Http-Session-Id` / `X-Http-Initial-Response` to non-canonical `X-HTTP-*` keys; `APIClient` timeouts: 30s unary, 10m proxy, 32 MiB response cap; optional fastpush dialer redirects TCP to `prod-blue-layer1-no-cloudpath-wd.l.google.com` IP while preserving TLS SNI. |
| **MCP OAuth Discovery & DCR** | `oauth.RegisterClient` (`@0x1411dbf80`), `DiscoverProtectedResourceMetadata` (`@0x1411dce00`), `DiscoverAuthServerMetadata` | `cortex/utils/mcp/oauth/oauth.go` | RFC 9728 `/.well-known/oauth-protected-resource`, RFC 8414 `/.well-known/oauth-authorization-server` & `/.well-known/openid-configuration`, RFC 7591 `POST` JSON (`Content-Type`/`Accept: application/json`), 1 MiB response cap, RFC 8707 canonical `resource` param. |
| **Input Completion Sidecar (Loopback)** | `inputcompletion.Complete` (`@0x1437b33a0`) | `language_server/inputcompletion/sidecar.go` | `POST http://127.0.0.1:<port>/...` with bearer token, 2s timeout, 16 KiB response cap, `Proxy: nil`, redirects disabled (`http.ErrUseLastResponse`). |

---

## C. Application Identity

### 1. User-Agent Construction (`codeassistclient.userAgent` @ `0x142d7c780`)
- **Restored**: `ls-src/language_server/code_assist_client/codeassistclient/user_agent.go`
- **Format**:
  - With non-empty `subclient`: `<uaName>/<subclient>/<ideVersion> (<details>)`
  - With empty `subclient`: `<uaName>/<ideVersion> (<details>)`
- **`uaName` resolution**:
  - `HostAuthProvider`, `StandaloneAuthProvider`, `CLIAuthProvider`, `AntigravityHubAuthProvider`, `GeminiAPIKeyAuthProvider`, `gateway.AuthProvider`: `getUserAgentNameOverride()` (atomic `*string` `@0x14c866078`, set via `--override_user_agent_name` / `SetUserAgentNameOverride @0x142d53be0`), default `"antigravity"`.
  - `StubbyAuthProvider.GetUserAgentName` (`@0x142d5f100`): always literal `"antigravity"` (ignores override).
- **`<details>` (`"; "` joined parts, exact order)**:
  1. `"aidev_client"` (constant)
  2. `"os_type=" + runtime.GOOS` (e.g., `windows`)
  3. `"arch=" + runtime.GOARCH` (e.g., `amd64`)
  4. `"cl=%d"` — from `buildCLOverride` (`.bss 0x14c8d64c8`) if non-zero, else `strconv.Atoi(buildinfo.BuildChangelist)` (`1031268331` from `.data 0x14c753fb0`)
  5. `"auth_method=%s"` — when `authMethod != ""` (from `AuthProvider.GetAuthMethod()`)
  6. `"datacollection_opt_in=false"` — when `c.telemetryLocked.Load() == true`
  7. `"host_path=%s"` — from `HostPath` (`.bss 0x14c86fa30`) or `hostclientidentity.FromContext(ctx)` (for `subclient == "hub"` and `id.App ∈ {"vscode","visualstudio","eclipse"}`, rewrites `subclient = id.App`, sets `proxy_client = "<uaName>/hub[/<ideVersion>]"` if unset, and sets `host_path = "<app>/<ideVersion>"` or `"<app>"` when `IDEVersion` is `""`/`"unknown"`; otherwise `host_path = id.String()`)
  8. `"proxy_client=%s"` — when non-empty
  9. `"purpose=%s"` — when `ctx.Value(requestPurposeKey{})` is non-empty (also mirrored in `X-Goog-Request-Reason`)
- **Other User-Agents**:
  - OAuth token exchange / userinfo / Clearcut (`http.DefaultClient` / `oauth2`): stdlib `Go-http-client/1.1` (or `Go-http-client/2.0` on HTTP/2).
  - GitHub GraphQL (`githubdriver/host_config.go`): literal `jetski-language-server`.

### 2. Stream ID & Vertex Labels
- **`getStreamID(subclient, isProd)`** (`@0x142daed60`, `stream_id.go`):
  - `env := "prod"` if `isProdEndpoint(url)` (does not contain `"staging"`, `"autopush"`, `"sandbox"`, or `"localhost"`), else `"nonprod"`.
  - Format: `antigravity.<subclient>.env_<env>.tier_paid` or `antigravity.env_<env>.tier_paid`.
  - For gateway (`SetGatewayStreamIDHeader @0x142daf0e0`): `subclient` becomes `"gateway"` (or `<SubclientType>_gateway`).
  - Wire encoding (`createStreamIDMetadata @0x142daee80`): raw protobuf field 1 string (`0x0a || byte(len) || bytes(streamID)`) encoded with `base64.StdEncoding` into `X-Goog-Ext-525006001-bin`.
- **`vertexAILabels()`** (`@0x142dae800`, `headers.go`):
  - `goog-originating-logical-product-id`: `"48c6cd67-05ce-4112-a170-ad8e0c7c136c"`
  - `goog-originating-service-id`: `"a153-a454-6272"`
  - `client`: `"antigravity"` (or `"antigravity-" + SubclientType`)
  - Written into `GenerateContentRequest.Labels` (`setVertexAILabels @0x142dae6a0`) and into HTTP header `X-Vertex-AI-Labels` as `base64.RawURLEncoding(json.Marshal(labels))` when `modelInfo.GetApiProvider() == API_PROVIDER_ANTHROPIC_VERTEX (26)` (`addVertexAILabelsHeader @0x142dae980`).

### 3. Client Metadata, Host Identity, Request Origin & Request/Session IDs
- **`metadata_provider`** (`ls-src/language_server/metadata_provider/`):
  - `Initialize` (`@0x140ebde40`): stamps `Metadata.Os = runtime.GOOS`, `Metadata.Hardware = runtime.GOARCH`.
  - `language_server.setUpMetadataProvider` (`@0x143ab0e60`, `language_server/setup_identity.go`): reads protobuf `Metadata` from stdin (or uses `defaultMetadata` in `--standalone` mode: `IdeName="jetski"`, `IdeVersion="1.11.0"`, `ExtensionName="jetski"`, `ExtensionVersion="1.11.0"`).
  - `GetVersionString` (`@0x140ebe220`): parses IDE version (`parseIdeVersion`) and prefixes `<ProductName>-` if non-empty.
  - Dynamic fields mutated via copy-on-write `updateMetadata` (`@0x140ebdee0`): `UserTierId`, `RegionCode`, `UserTags`, `ExperimentConfig`, `EnabledLabsFeatures`.
- **`hostclientidentity`** (`@0x141f45ce0..0x141f46120`, `language_server/hostclientidentity/`): parses `<app>/<version>` validated by `^[A-Za-z0-9._-]{1,64}$`.
- **`requestorigin`** (`@0x1424ba520`, `language_server/requestorigin/`): carries `Details{Origin, DeviceID, DeviceName}` in context.
- **`codeassistclient.clientSubclient`** (`@0x142d42260`): maps `SubclientType` or `Metadata.ProductName` -> `"acp"` becomes `"sdk"`; `"cli"`, `"hub"`, `"ide"`, `"sdk"` kept; all others default to `"ide"`.
- **CCPA Request/Session ID derivation (`ls-src/model_api/codecs/ccpa/request_id.go`)**:
  - `ccpa.HashSessionID` (`@0x1425652a0`): deterministic 64-bit FNV-1a (`offset = 0xcbf29ce484222325`, `prime = 0x100000001b3`) of `conversationID`, formatted as a **signed** base-10 integer string (`strconv.FormatInt(int64(h), 10)`); empty input -> `""`.
  - `ccpa.normalizeConversationID` (`@0x1425656e0`): strips prefix through last `'/'` iff trailing segment parses as a valid UUID.
  - `ccpa.ComputeRequestID` (`@0x142565340`): defaults empty `requestType` to `"unknown"`. If `trajectoryID != ""`, emits `<requestType>/<normalizedConvID>/<timestampMs>/<trajectoryID>/<stepIndex>` (or `<requestType>/<timestampMs>/<trajectoryID>/<stepIndex>` when `convID == ""`); otherwise emits `<requestType>/<uuid.New()>`.

### 4. Linker-Stamped Build Variables (`-X` in `.data 0x14c753bc0..0x14c7540c0`)
Restored in `ls-src/internal/shim/buildinfo/buildinfo.go`:

| `.data` VA | Symbol (`google3/base/go/build` / `main`) | Stamped Value | Readers / Wire Impact |
|---|---|---|---|
| `0x14c753bc0` | `main.JetboxVersion` | `"0.0.0.0"` | `main.main` (`--version`, strips `_RC00`) |
| `0x14c753da0` | `runtime/build.GoToolchainDir` | `"third_party/go/gc"` | Build metadata |
| `0x14c753db0` | `runtime.buildVersion` | `"go1.28-20261102-RC01 cl/1012564305 +298f53e483 X:boringcrypto,nogolistexportnewformat"` | `runtime.Version()` |
| `0x14c753e90` | `runtime.godebugDefault` | `"cryptocustomrand=1,httpservecontentkeepheaders=1,randseednop=0,rsa1024min=0,x509negativeserial=1,x509usepolicies=0"` | `runtime` GODEBUG init (affects TLS/x509/rand) |
| `0x14c753f40` | `build.BuildLocation` | `"kokoro-dedicated@libaz13.prod.google.com:/google/src/cloud/buildrabbit-username/buildrabbit-client/google3"` | `build.Summary` |
| `0x14c753f50` | `build.BuildTool` | `"Blaze, release blaze-2026.11.17-1 (mainline @1023177556)"` | `build.Summary` |
| `0x14c753f60` | `build.BuildDirectory` | `"/google/src/cloud/buildrabbit-username/buildrabbit-client/google3"` | `build.Summary` |
| `0x14c753f70` | `build.BuildHost` | `"libaz13.prod.google.com"` | `build.Summary` |
| `0x14c753f80` | `build.BuildLabel` | `""` | `build.Summary` |
| `0x14c753f90` | `build.BuildClient` | `"(SrcFS)"` | `build.ClientInfo` |
| `0x14c753fa0` | `build.BuildTimestamp` | `"1795794371"` | `build.Summary` |
| `0x14c753fb0` | `build.BuildChangelist` | `"1031268331"` | **Wire-visible**: `codeassistclient.userAgent` (`cl=1031268331`), `main.main`, `protobuf/internal/detrand.init.0` |
| `0x14c753fc0` | `build.BuildChangelistMint` | `"1"` (`"mint"`) | `build.ClientInfo` |
| `0x14c753fd0` | `build.BuildDepotPath` | `"//depot/branches/antigravity_web_release_branch/1030397722.1/google3"` | `build.ClientInfo` |
| `0x14c753fe0` | `build.BuildTarget` | `"//third_party/jetski/cmd/language_server:language_server"` | `build.Summary` |
| `0x14c753ff0` | `build.BuildCompiler` | `"//third_party/go/gc:gc_linux_amd64_windows_amd64"` | `build.Summary` |
| `0x14c754000` | `build.BuildID` | `"c2636c05-d9cd-4220-9f84-452367e2556c"` | `build.Summary` |
| `0x14c754010` | `build.BuildPGOProfile` | `"none"` | `build.Summary` |
| `0x14c754020` | `build.BuildGoProtobufOFSOverrides` | `"none"` | `build.Summary` |
| `0x14c754030` | `build.BuildMode` | `"plain"` | `build.Summary` |
| `0x14c754040` | `build.BuildToolchain` | `"//third_party/go/gc:gc_linux_amd64_windows_amd64"` | `build.Summary` |
| `0x14c754050` | `build.BuildGoExperiment` | `"boringcrypto,greenteagc,mapsplitgroup,nogolistexportnewformat,randomizedheapbase64"` | `build.Summary` |
| `0x14c754060..90` | `build.BuildCitc*` (4 fields) | `"unknown"` | `build.ClientInfo` |
| `0x14c7540a0` | `build.BuildSourceURI` | `"googlefile:/google_src/files/1031268331/depot/branches/antigravity_web_release_branch/1030397722.1/OVERLAY_READONLY/google3"` | `build.Summary` |
| `0x14c7540b0` | `build.BuildCoverage` | `"0"` | `build.Summary` |
| `0x14c7540c0` | `build.BuildBaselineChangelist` | `"1030397722"` | `build.ClientInfo` |

### 5. Environment Detectors (`codeassistclient/env_detect.go`)
Used to decide whether to bypass the OS keyring and fall back to file-based token storage:
- `containerDetector` (`@0x142d83420/@0x142d83440`): `"container environment"` — `/.dockerenv` exists or `/proc/1/cgroup` contains `docker`/`containerd`/`kubepods`.
- `dbusDetector` (`@0x142d83540/@0x142d83560`): `"no D-Bus session bus"` — compiled as constant `false` on Windows.
- `sshDetector` (`@0x142d83640/@0x142d83660`): `"SSH session"` — `SSH_TTY`/`SSH_CLIENT`/`SSH_CONNECTION` set (on `darwin`, also probes `/usr/bin/security show-keychain-info` with 1s timeout via `probeDarwinKeychainUnlocked @0x142d83580`).
- `androidDetector` (`@0x142d83720/@0x142d83740`): `"Android (no OS keyring)"` — `goos == "android"`.
- `wslDetector` (`@0x142d83780/@0x142d837a0`): `"WSL environment"` — `WSL_DISTRO_NAME`/`WSL_INTEROP` set or lowercased `/proc/sys/kernel/osrelease` contains `microsoft`/`wsl`.

---

## D. Telemetry Identity (Clearcut, CEL, Primes & Upstream Forwarding)

| Aspect | Producer (`@addr`) | Restored Path | Exact Specification |
|---|---|---|---|
| **Clearcut Upload Endpoint & Method** | `clearcut.(*Client).upload` (`@0x141db6d00`), `telemetryclient.clearcutServerURL` | `google3/wireless/android/play/playlog/go/clearcut/clearcut.go`, `telemetryclient/transport.go` | `POST https://play.googleapis.com/log` with `Content-Type: application/octet-stream` and serialized `client_analytics.LogRequest` protobuf body; decodes `client_analytics.LogResponse`. Retries on HTTP `408`, `429`, `5xx`, and bounded `401` auth retries. |
| **Auth & Gzip Transport (`clearcutAuthTransport`)** | `telemetryclient.(*clearcutAuthTransport).RoundTrip` (`@0x1436a7000`), `maybeGzipClearcutRequest` (`@0x1436a6e00`), `isClearcutTarget` (`@0x1436a6a20`) | `google3/devtools/jetski/telemetry/client/telemetryclient/transport.go` | When target URL starts with `https://play.googleapis.com/log` or hostname is `play.googleapis.com`: attaches `Authorization: Bearer <tok>` via `tok.SetAuthHeader(req)` if `getOAuthTokenFunc()` returns a valid token, and gzip-compresses `POST` bodies with `ContentLength >= 1024` (sets `Content-Encoding: gzip`, unless disabled by `SetClearcutUploadGzipEnabled(false)`). |
| **Clearcut Log Sources & Batch Caps** | `telemetryclient.NewAntigravityClient` (`@0x1436a7140`), `tracing.mobilespec` (`@0x1436b27c0`), `cel.(*Client).newClearcutClient` (`@0x14367aaa0`) | `telemetryclient/client.go`, `language_server/tracing/primes.go`, `telemetry/cel/cel.go` | `JETSKI` (`2747`), `JETSKI_INTERNAL` (`2806`), `ANTIGRAVITY_DESKTOP_PRIMES` (`2854`), `CLIENT_LOGGING_PROD` (CEL errors). Caps: `JETSKI_INTERNAL`: 64 MiB / 10,000 events per upload; external sources: default 120 MiB per upload (overridable via `clearcut-external-max-bytes-per-upload-mib`); buffer cap: 100,000 events / 512 MiB. |
| **Clearcut `ClientInfo` Envelope** | `telemetryclient.(*AntigravityClient).NewClearcutClient` (`@0x1436a7c40`), `cel.(*Client).newClearcutClient` (`@0x14367aaa0`) | `telemetryclient/client.go`, `telemetry/cel/cel.go` | `ClientInfo{ClientType: GO, DesktopClientInfo: {Os: runtime.GOOS, ApplicationBuild: ideVersion(), ApplicationIdentifier: "antigravity_desktop"}}`. |
| **Telemetry Extension Identity Fields** | `telemetryclient.setMetadataFields` (`@0x1436a8320`), `(*clearcutLogger).Log` (`@0x1436a64c0`), `buildExtraMetadata` (`@0x1436a8e60`), `stampClientEventTime` (`@0x1436b0e60`) | `telemetryclient/{client,metadata}.go` | Stamps `IdeName`, `IdeVersion`, `UserTierId`, `UserTags`, `EnabledLabsFeatures`, `ExperimentConfig`, `Os`, `Arch`, `RegionCode`, `ProductName`; stamps `HostIdentifier` with machine FQDN on `JETSKI_INTERNAL`; stamps `client_event_time_ms` in `AnalyticsEventMetadata.Extra`; parses numeric extra values into `IntValue`. |
| **Primes Tracing & Mobilespec** | `tracing.mobilespec` (`@0x1436b2780..@0x1436b2820`), `tracing.Install` (`@0x1436b2840`), `telemetryclient.PrimesMetricExtension` (`@0x1436a7aa0`) | `language_server/tracing/primes.go`, `telemetryclient/metadata.go` | `mobilespec.Name() = "antigravity_desktop"`, `Platform() = 3 (Desktop)`, `PrimesLogSource() = ANTIGRAVITY_DESKTOP_PRIMES (2854)`. Buffers up to `16` (`maxPendingEvents`) startup spans in `pendingLogger` until `enable-primes-tracing` and opt-in are evaluated. Stamps `desktop_antigravity_extension` with `ClientType` (`IDE`/`HUB`/`CLI`/`SDK`) and `UserTier`. |
| **CEL Error Telemetry Identity** | `telemetryclient.NewAntigravityClient.func1..3` (`@0x1436b1b80..@0x1436b1c00`), `cel.(*Client).LogError` (`@0x14367af80`) | `telemetryclient/client.go`, `telemetry/cel/cel.go` | Stamps `AntigravityExtension.InstallationId` from `installationid.Get()` (`.bss 0x14c866060`), `ActualIDEName`, `UserTierId`, and sanitized Go/JS stacktraces to `LogSource_CLIENT_LOGGING_PROD`. |
| **Opt-Out & Redaction Gating** | `telemetryclient.payloadIsOptedOut` (`@0x1436b1220`), `(*CodeAssistClient).SkipTelemetry` (`@0x142d90700`), `CodeAssistClient.telemetryLocked` (`+0x1f0`) | `telemetryclient/metadata.go`, `codeassistclient/control_plane_rpcs.go` | Payloads with `SensitivityLevel >= SENSITIVITY_LEVEL_REDACTED (2)` are treated as opted-out. When org policy locks telemetry (`telemetryLocked == true`), `User-Agent` emits `datacollection_opt_in=false` and `SkipTelemetry` returns `true`. |
| **Frontend Visual-Element Clearcut Proxy** | `language_server.(*Server).handleUpstreamClearcutForwarding` (`@0x1439eefa0`) | `language_server/language_server/auth_handlers.go` | Receives UI VE batches over local LS HTTP endpoint and forwards `POST https://play.googleapis.com/log` with 10s timeout, forwarding only `Content-Type` (defaults to `application/octet-stream`) and `Content-Encoding`, and injecting `Authorization: Bearer <oauthAccessToken>`. Returns `403` (`"auth unavailable"`) if unauthenticated, `502` on upstream transport error, else relays upstream status, `Content-Type`, and body. |

---

## E. Persistent Identifiers

| Identifier | Creator (`@addr`) | Storage Location | Regeneration / Clearing Condition |
|---|---|---|---|
| **LS Installation ID** (UUIDv4) | `language_server.setUpInstallationID` (`@0x143ab05c0`), `language_server/setup_identity.go` | `<AppDataDir>/installation_id` (mode `0644`); cached in atomic `.bss 0x14c866060` (`installationid.Set/Get`) | Generated on first run or if file missing / invalid UUID; **not** cleared on sign-out. |
| **Antigravity IDE Installation ID** | Read by `installationid.AntigravityIdeInstallationID` (`@0x1431f73e0`) | `<GeminiDir>/antigravity-ide/installation_id` (read-only by ls) | Managed by IDE host; not modified by ls. |
| **OAuth Token & Account State (`StoredToken`)** | `codeassistclient` (`KeyringTokenStorage`, `fileTokenStorage`, `compositeTokenStorage`; `token_storage.go`) | OS keyring service **`"gemini"`** (account `"antigravity-oauth-token"` / profile key, 5s op timeout, 1h Linux timeout marker) and/or atomic `0600` file under `<UserConfigDir>/antigravity/...` (forced by `AGY_CLI_FORCE_FILE_TOKEN_STORAGE=true` or headless env detector). Includes random 32-byte base64 `WriterID` (`authclient.getWriterID @0x143217fe0`) for multi-process sync. | On sign-out (`(*StoredToken).KeptOnSignOut @0x142da4b00`): clears `Token`, `AuthMethod`, `IDTokenEmail`, `WIFProvider`, `ProjectID`, `Region`, `UserTier`, `TierDisplayName`, `WriterID`; **keeps** `SavedWIFProvider` (promoting `WIFProvider` if unset) and `AICodeScopeSignOutAttemptedAt`. See `AUTH_FLOWS.md` Sec 4 & 6. |
| **Plugin & MCP Credential Store (`authstore`)** | `cortex/utils/authstore` (`auth_store.go`, `user_scope.go`) | OS keyring service **`"antigravity.plugins"`** (probe key `"agy-keychain-probe"`) with file overflow store for oversized secrets (`ErrSetDataTooBig`). User-scoped via `<UserConfigDir>/antigravity/credential-user-scope` (env override `ANTIGRAVITY_CREDENTIAL_SCOPE`). | Scope prefix is `"u" + hex(sha256(userID))[:16]` (`scopeForUserID @0x1411c96e0`); returns `ErrUnknownUser` if user unresolved. Cleared by `ClearSavedScope @0x1411c9be0` on sign-out/user change. |

---

## F. Nondeterminism Mask (for L3 Differential Wire Tests)

The following wire fields vary legitimately between runs and are masked (and **only** these) in `ls-src/verify/` differential comparisons:
1. **TLS ClientHello ephemeral fields**: `ClientHello.random` (32 bytes), legacy `session_id` (32 bytes), `key_share` public key bytes, and `GREASE` values (if any). Structure, version, cipher suite list, extension IDs/order, ALPN list, signature algorithms (noting the documented Go 1.28 ML-DSA JA4c delta above), and supported groups are **NOT** masked.
2. **Ephemeral TCP / loopback ports**: client source port and dynamically allocated loopback callback port (`127.0.0.1:<port>`).
3. **OAuth CSRF `state` and PKCE verifier/challenge**: cryptographically random per login flow (`authclient.generateState`, `sandboxproxy` PKCE, `mcp/oauth` PKCE).
4. **Per-request / continuation UUIDs**: `CallMetadata.RequestID` (`uuid.NewString` in `continuation.NewStream` and `ccpa.ComputeRequestID` when `trajectoryID == ""`), `X-Client-Data`/trace IDs if generated per call.
5. **Wall-clock timestamps**: OAuth token `expiry`, Clearcut `client_event_time_ms` / `request_time_ms`, `ccpa.ComputeRequestID` `timestampMs` when generated from `time.Now()`, retry backoff jitter (`sleepForMidStreamRetry`).
6. **Fresh profile UUIDs**: `<AppDataDir>/installation_id` when a fresh throwaway profile directory is created (seeded identically in differential tests so `installation_id` itself is compared unmasked).

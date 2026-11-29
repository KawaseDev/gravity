# Antigravity Language Server Authentication Flows (`AUTH_FLOWS.md`)

> Verified from `backend-research/language-server.exe` (`go1.28-20261102-RC01`, pclntab/disassembly) and read-only inspection of the frontend (`app/src/modules/10_window_render_artifacts.tsx`, `13_dev_controls_and_flags.tsx`).
> Per `TASK.md` Section 1, embedded OAuth client IDs and client secrets (Consumer, Business, and pre-registered MCP providers) are recovered into `ls-src/` as defaults with `// secret: .rdata 0xADDR len N` provenance markers and override/env fallbacks. All other embedded secrets (API keys, private keys, internal tokens, Google root CA bundle) remain stubbed, and offline verification uses fake credentials only.

---

## 1. Overview & Client Credentials / Endpoints

### 1.1 OAuth2 Clients & Endpoints

| Profile | Client ID | Client Secret | Auth URL | Token URL | Scopes | Restored Ref |
|---|---|---|---|---|---|---|
| **Consumer (Personal)** | `1071006060591-tmhssin2h21lcre235vtolojh4g403ep.apps.googleusercontent.com` (`.rdata 0x14425d54c len 73`; override: `OverrideOAuthClientID`) | Recovered default (`.rdata 0x1441b1594 len 35`); overridden by `OverrideOAuthClientSecret` → `ANTIGRAVITY_OAUTH_CLIENT_SECRET` | `https://accounts.google.com/o/oauth2/auth` (staging Gaia: `https://gaiastaging.corp.google.com/o/oauth2/auth`) | `https://oauth2.googleapis.com/token` (staging Gaia: `https://gaiastaging.corp.google.com/o/oauth2/token`) | `cloud-platform`, `userinfo.email`, `userinfo.profile`, `cclog`, `experimentsandconfigs`, `aicode` (`https://www.googleapis.com/auth/aicode`) + optional `additional_scopes` | `authclient/oauth.go`, `authclient/deps.go`, `codeassistclient/auth_providers.go` |
| **Business / Enterprise (GCP-TOS)** | `884354919052-36trc1jjb3tguiac32ov6cod268c5blh.apps.googleusercontent.com` (`.rdata 0x14425acc4 len 72`; override: `OverrideBusinessOAuthClientID`) | Recovered default (`.rdata 0x1441b1508 len 35`); overridden by `OverrideBusinessOAuthClientSecret` → `ANTIGRAVITY_BUSINESS_OAUTH_CLIENT_SECRET` | Same Google / staging Gaia AuthURL | Same Google / staging Gaia TokenURL | `cloud-platform`, `userinfo.email`, `userinfo.profile`, `cclog`, `experimentsandconfigs` + optional `additional_scopes` (no `aicode` scope) | `authclient/oauth.go`, `authclient/deps.go`, `codeassistclient/auth_providers.go` |
| **Workforce Identity Federation (WIF)** | `a2a6f0e3e-3ff0-462b-869a-47277df4c806` (`.rdata 0x1441c0463 len 37`) | **None** (public client, PKCE S256 only) | `https://auth.cloud.google/authorize` (adds `provider_name=<wif>` and optional `login_hint=<email>`, omits `prompt=consent`) | `https://sts.googleapis.com/v1/oauthtoken` | `cloud-platform`, `openid`, `email`, `profile`, `offline_access` + optional `additional_scopes` | `authclient/oauth.go:185`, `codeassistclient/auth_providers.go` |
| **MCP Pre-Registered: Figma** (`issuer = https://api.figma.com`) | `WPjiIBOlI6Snc0EeAjsit7` (`.rdata 0x14411e0e8 len 22`; override: `ANTIGRAVITY_MCP_OAUTH_FIGMA_CLIENT_ID`) | Recovered default (`.rdata 0x1441868ec len 30`; override: `ANTIGRAVITY_MCP_OAUTH_FIGMA_CLIENT_SECRET`) | Discovered via RFC 9728 / RFC 8414 | Discovered via RFC 9728 / RFC 8414 | Server-advertised (`SelectScopes`) | `cortex/utils/mcp/deps.go` (`mcp.init @0x141b3a460`), `token_store.go` |
| **MCP Pre-Registered: Google Pay Developer** (`serverURL = https://paydeveloper.googleapis.com/mcp`) | `1098991175725-mdu1oe5cbbe1ckggsebobh94toiap657.apps.googleusercontent.com` (`.rdata 0x14425de23 len 73`; override: `ANTIGRAVITY_MCP_OAUTH_PAYDEV_CLIENT_ID`) | Recovered default (`.rdata 0x1441b261f len 35`; override: `ANTIGRAVITY_MCP_OAUTH_PAYDEV_CLIENT_SECRET`) | Discovered via RFC 9728 / RFC 8414 | Discovered via RFC 9728 / RFC 8414 | Server-advertised (`SelectScopes`) | `cortex/utils/mcp/deps.go` (`mcp.init @0x141b3a460`), `token_store.go` |

- **PKCE & state:** Every interactive OAuth flow uses PKCE `S256` (`oauth2.S256ChallengeOption(verifier)` + `oauth2.VerifierOption(verifier)` on exchange), `access_type=offline`, and a 32-byte cryptographically random URL-safe base64 `state` (`generateState @0x1432241c0`, verified with `subtle.ConstantTimeCompare`).
- **OAuth HTTP client:** All OAuth exchanges and refreshes attach `CreateCloudCodeHTTPClient("")` via `oauth2.HTTPClient` context key (`withCloudCodeOAuthHTTPClient @0x14320dd20`, `newRefreshingTokenSource.func1 @0x142db45a0`), inheriting Cloud Code proxy, CA, and TLS configuration, with a 30s timeout (`tokenExchangeTTL`, `defaultRefreshTimeout`).
- **AuthMode mapping (`ResolveAuthMode`):**
  - `personal_consumer` — Consumer Google OAuth (`!isGcpTos`, not API key/gateway)
  - `business_agent_platform_paygo` — GCP-TOS with project selected, no enterprise license tier
  - `business_licensed_enterprise` — GCP-TOS with enterprise license (`UserTier` non-empty & non-PayGo)
  - `gemini_api_key` — `GeminiAPIKeyAuthProvider` (`GEMINI_API_KEY`)
  - `gateway` — Enterprise Gateway mode (`GatewayAuthClient`)

---

## 2. Frontend ↔ Language Server UI Auth Contract (M3.g)

Observed read-only in `app/src/modules/10_window_render_artifacts.tsx` (`LsAuthService`, `LoginSessionTracker`, `validateAuthStatus`, `handleAuthFailureResult`) and `13_dev_controls_and_flags.tsx` (enterprise license / project picker).

### 2.1 UI-Facing RPCs (`exa.language_server_pb.LanguageServerService`)

| RPC | Request | Response | Server Handler |
|---|---|---|---|
| `HasAuthToken` | `{}` | `{has_token, is_gcp_tos, project_id, location, saved_wif_provider}` | `(*Server).HasAuthToken @0x143949960` |
| `GetAuthStatus` | `{}` | `{auth_result: AuthResult}` | `(*Server).GetAuthStatus @0x143949ac0` |
| `Login` | `{is_gcp_tos, additional_scopes, enable_business_login, wif_login_info}` | `{auth_result: AuthResult}` | `(*Server).Login @0x143949de0` |
| `GetLoginSession` | `{}` | `{active, auth_url, mode: UNSPECIFIED\|LOOPBACK\|AUTH_CODE}` | `(*Server).GetLoginSession @0x14394a1c0` |
| `CancelLogin` | `{}` | `{}` | `(*Server).CancelLogin @0x14394a2e0` |
| `SwitchLoginToAuthCode` | `{open_browser}` | `{active, auth_url, mode}` | `(*Server).SwitchLoginToAuthCode @0x14394a3c0` |
| `SubmitLoginAuthCode` | `{code}` | `{accepted, retry_error}` | `(*Server).SubmitLoginAuthCode @0x14394a500` |
| `AuthLogout` | `{}` | `{}` | `(*Server).AuthLogout @0x14394a640` |
| `AuthPolicy` | `{}` | `{consumer_login_disabled, allowed_wif_provider, locked_license_type, ...}` | `(*Server).AuthPolicy @0x14394ab00` |
| `ValidateProject` | `{project_id, location}` | `{auth_result: AuthResult}` | `(*Server).ValidateProject @0x14394ac40` |
| `ListLicenses` | `{}` | `{licenses: [LicenseInfo]}` | `(*Server).ListLicenses @0x14394ae40` |
| `SelectLicense` | `{user_tier, tier_display_name, project_id, location}` | `{auth_result: AuthResult}` | `(*Server).SelectLicense @0x14394b000` |
| `SelfAssignLicense` | `{project_id, location}` | `{assigned, license, error_message}` | `(*Server).SelfAssignLicense @0x14394b260` |
| `SearchGcpProjects` | `{query, page_size, page_token, force_refresh}` | `{projects: [{project_id, display_name}], next_page_token}` | `(*Server).SearchGcpProjects @0x14394b8c0` |
| `GetUserStatus` | `{}` | `{user_status: UserStatus}` | `(*Server).GetUserStatus @0x14394bc00` |

### 2.2 Startup & Re-Validation Sequence (`validateAuthStatus`)

1. UI boots in XState state `"uninitialized"` and calls `initialize()` → `validateAuthStatus(this, retriesLeft=4)` with per-RPC `timeoutMs: 10000`.
2. Calls **`HasAuthToken({})`**.
   - If `!hasToken`: transitions directly to `"signedOut"` (`trigger: "validate_no_token"`).
   - If `hasToken`: calls **`GetAuthStatus({})`**.
3. On `GetAuthStatus` response:
   - `authResult.hasValidAuth == true` → sends `AUTH_SUCCESS` (with `isGcpTos`, `projectId`, `location`, `grantedScopes`, `authMode`) and broadcasts via `AuthBroadcastSync` to other extension views.
   - `authResult.hasValidAuth == false` with `failureDetails.case == "generalError"` and `uiMessage` matching one of 19 transient network substrings (`no such host`, `dial tcp`, `connection refused`, `i/o timeout`, `tls handshake timeout`, `wsarecv`, `wsasend`, etc.):
     - If already `"signedIn"` or `"uninitialized"` with a token (and not GCP-TOS without `projectId`), stays/enters `"signedIn"` via `sendFallbackAuthSuccess` and logs `AUTH_STATUS_VALIDATION_FAILED`.
   - Otherwise calls `handleAuthFailureResult`:
     - `projectRequired` → `SHOW_PROJECT_PICKER`
     - `licenseRequired` → calls **`ListLicenses({})`** (empty fallback on error) → `SHOW_LICENSE_PICKER`
     - `ineligible` / `verificationRequired` → `SET_INELIGIBLE` (with `verificationUrl`)
     - `tosViolation` → `SET_INELIGIBLE` (with `appealUrl`, `appealLinkText`)
     - `generalError` → `SET_ERROR`
     - any other case → `performAuthSignOut`
4. On Connect transport error (`Unavailable=14`, `Unknown=2`, `DeadlineExceeded=4`) during `"uninitialized"`:
   - Retries up to 4 times with backoff `1000 * 2^attempt` ms (1s, 2s, 4s, 8s), except `DeadlineExceeded` immediately falls back to `sendFallbackAuthSuccess` if `HasAuthToken` already confirmed a usable token.
5. **Focus/visibility recovery:** While in `"loginError"` with `verificationUrl`, `ineligibleMessage`, or `appealUrl`, returning focus to the window automatically invokes `checkCurrentAuthStatus()` (`HasAuthToken` → `GetAuthStatus`).
6. **Periodic credential loss check (`signOutIfServerHasNoCredential`):** Calls `HasAuthToken({})`; if `hasToken` is false → `SIGN_OUT`; if `isGcpTos && !projectId && authMode !== 5 (WIF)` → re-runs `validateAuthStatus`.

### 2.3 Interactive Sign-In, Polling, Switching & Cancellation

1. UI calls `loginWithRedirect(options)`:
   - Increments `LoginSessionTracker.currentId`, sets `loginRpcId`, starts background polling loop `poll(pollingId)`.
   - Polling loop calls **`GetLoginSession({})`** starting at **50ms**, doubling (`delayMs = Math.min(delayMs * 2, 1000)`) up to **1000ms**. Polling stops as soon as `(mode === "authCode" && authUrl !== "")`, the login RPC settles, a newer session starts, or `ConnectError.Unimplemented (12)` is returned.
   - Concurrently issues long-running **`Login({isGcpTos, additionalScopes, enableBusinessLogin, wifLoginInfo})`** RPC (server-side 5-minute `loginTimeout`).
2. **Loopback → Auth Code Switch:** User clicks fallback UI → `switchLoginToAuthCode(openBrowser=true)` → bumps `mutationEpoch` (preventing stale polls from clobbering state) → calls **`SwitchLoginToAuthCode({openBrowser})`** → displays returned `authUrl` and input box.
3. **Auth Code Submission:** User pastes code or full callback URL → calls **`SubmitLoginAuthCode({code})`**. If `accepted == false`, UI displays `retryError` inline while the original `Login` RPC remains pending. If `accepted == true`, the pending `Login` RPC completes with `AuthResult`.
4. **Cancel:** User clicks cancel → resets `LoginSessionTracker`, sends `SIGN_OUT`, calls **`CancelLogin({})`**.
5. **Enterprise License / Project Steps:**
   - When `Login` or `GetAuthStatus` returns `licenseRequired`, UI calls **`ListLicenses({})`** and renders the license picker.
   - For manual project + region entry, a React `useEffect` fires **`SelfAssignLicense({projectId, location})`** automatically whenever both `projectId.trim()` and `region` are non-empty, displaying `license` card or `errorMessage`.
   - Clicking confirm calls **`SelectLicense({userTier, projectId, location, tierDisplayName})`** (for enterprise license) or **`ValidateProject({projectId, location})`** (for PayGo).
6. **Logout:** UI sets `isLoggingOut = true`, resets `LoginSessionTracker`, calls **`AuthLogout({})`**, then unconditionally transitions to `SIGN_OUT` and broadcasts sign-out to sibling windows. On `retryAuth()` or backing out from an enterprise auth screen while not signed in, UI also fires best-effort `AuthLogout({})`.

---

## 3. Detailed Authentication Flows (All 11 Flows)

### Flow 1: Browser / Loopback Sign-In (`BrowserTokenAcquirer`)

- **Trigger:** `(*Server).Login` → `(*AuthClient).Login @0x14321d1a0` when `!headless` and `!shouldUseRemoteOOBAuth()`.
- **Local Listener (`newCallbackServer @0x14320e600`, `listenLoopbackDualStackWith @0x14320e900`):**
  - Binds dual-stack loopback (`127.0.0.1:0`, then `[::1]:<samePort>` best-effort) on an ephemeral port with callback path `/oauth-callback`.
  - Sets `cfg.RedirectURL = "http://localhost:<port>/oauth-callback"`.
- **Outbound / Browser Sequence:**
  1. Generates 32-byte random `state` and PKCE `verifier`; builds auth URL via `buildAuthCodeURL @0x143211ca0`.
  2. Records `(authURL, LOGIN_SESSION_MODE_LOOPBACK)` on `AuthClient` (visible to `GetLoginSession`).
  3. Launches browser via `openAuthURLInBrowser @0x14320e4a0` (if `ANTIGRAVITY_VSCODE_HOST=1` or `ANTIGRAVITY_ECLIPSE_HOST=1`, writes `ANTIGRAVITY_OPEN_URL: <url>\n` to stdout; otherwise opens OS browser).
  4. User completes consent; Google redirects to `http://localhost:<port>/oauth-callback?code=...&state=...`.
  5. Callback handler verifies `state` (`ConstantTimeCompare`), checks `error`/`error_description` (formatting `access_denied` vs generic OAuth error), redirects browser to `https://antigravity.google/auth-success?app=<AuthSuccessAppName()>` (default `antigravity`, override `ANTIGRAVITY_AUTH_SUCCESS_APP`) or renders HTML error page.
  6. **`POST https://oauth2.googleapis.com/token`** (or `https://sts.googleapis.com/v1/oauthtoken` for WIF) with `grant_type=authorization_code`, `code`, `redirect_uri`, `code_verifier`, `client_id` (+ `client_secret` for Consumer/Business; none for WIF), timeout 30s (`exchangeAuthCode @0x14320e100`).
  7. **Validation & Onboarding (`finalizeLoginAfterValidate`):**
     - Stages token as uncommitted candidate (`stageCandidateTokenForValidation @0x14321c9c0`) — never overwrites prior valid persisted session until validation succeeds.
     - Runs validator based on mode (`InternalAuthValidator`, `PersonalAuthValidator`, or `EnterpriseAuthValidator`):
       - **Personal / Consumer:** `POST <cloudcode>/v1internal:loadCodeAssist` (or AICode equivalent) → if ineligible/verification/ToS error returns structured `failureDetails`; if onboarding required calls `POST <cloudcode>/v1internal:onboardUser` (polling LRO up to completion) → fetches `FetchUserInfo` / `fetchPeopleInfo` (background user ID).
       - **Enterprise / GCP-TOS:** Checks `admincontrols.AdmitSession` & `ClampSession` → fetches enterprise licenses (`FetchLicensesFromBAIC` / `FetchLicenses`) → resolves MDM/CDE/locked seat (`resolveSessionLicense`) → if license/project still ambiguous returns `licenseRequired` or `projectRequired` while retaining the candidate token so `SelectLicense`/`ValidateProject` can finalize it → runs `LoadCodeAssist` + `OnboardUser`.
     - On valid auth, commits token to `TokenStorage` with `WithWriterID(getWriterID())`, `WithWIFProvider(...)`, `WithEnterpriseMetadata(...)`, updates `lastSyncedTokenKey`/`lastSyncedStorageKey`, clears `authStatusCache`, and triggers `postAuthInit @0x1439491c0` (refreshing models/experiments/user status/MCP/remote control).

### Flow 2: Pasted-Code / Out-of-Band (OOB) Sign-In (`OutOfBandTokenAcquirer`)

- **Trigger:** Selected automatically when `shouldUseRemoteOOBAuth @0x14320e360` is true (`ANTIGRAVITY_REMOTE_OOB_AUTH=1` AND one of `ANTIGRAVITY_VSCODE_HOST=1`, `ANTIGRAVITY_VS_HOST=1`, `ANTIGRAVITY_ECLIPSE_HOST=1`), OR triggered mid-flight via Flow 4 (`SwitchLoginToAuthCode`).
- **Redirect URI:** `https://antigravity.google/oauth-callback` (`oobRedirectURL`).
- **Outbound / Interaction Sequence:**
  1. Builds PKCE S256 auth URL with `redirect_uri=https://antigravity.google/oauth-callback`; exposes `(authURL, LOGIN_SESSION_MODE_AUTH_CODE)` via `GetLoginSession` and optionally opens browser (`openBrowserOnStart`).
  2. Waits on `submitCh` for `(*Server).SubmitLoginAuthCode` → `(*AuthClient).SubmitLoginAuthCode`.
  3. `extractSubmittedAuthCode @0x143211720` accepts either a raw authorization code string OR a full pasted `http(s)://...` callback URL (validating `error`, constant-time `state`, and `code` query params).
  4. Calls `exchangeSubmittedAuthCode` → **`POST <TokenURL>`** with `code`, `code_verifier`, `redirect_uri=https://antigravity.google/oauth-callback`.
  5. If exchange fails with an OAuth error (`invalid_grant`, etc.), returns `{accepted: false, retry_error: ...}` so the user can paste a new code without restarting the `Login` RPC. On success, returns `{accepted: true}` and unblocks `Login` to run validation & onboarding identical to Flow 1.

### Flow 3: Terminal / Headless Sign-In (`TerminalTokenAcquirer`)

- **Trigger:** `AuthClient.headless == true` (CLI / headless server mode without UI).
- **Flow:**
  1. Uses `redirect_uri=https://antigravity.google/oauth-callback`, builds PKCE S256 auth URL.
  2. Writes URL and prompt directly to `promptWriter` (`out`).
  3. Reads line from stdin (`in`), parses via `extractSubmittedAuthCode`, exchanges at `<TokenURL>` via `exchangeAuthCode`, and runs the same validator + persistence pipeline.

### Flow 4: Loopback-to-Auth-Code Switch (`SwitchLoginToAuthCode`)

- **Trigger:** User clicks "Enter authorization code manually" while `BrowserTokenAcquirer` is waiting on the loopback callback.
- **Mechanics (`(*AuthClient).SwitchLoginToAuthCode @0x14321d8a0` + `acquireLoginToken @0x14321dca0`):**
  1. Creates an `oobSwitchRequest{openBrowser, ready}` stored in `c.pendingSwitch` and signals `c.activeSwitchNotify`.
  2. `acquireLoginToken` cancels the in-flight `BrowserTokenAcquirer` context (shutting down the loopback listener without canceling the outer `Login` RPC), instantiates `OutOfBandTokenAcquirer{openBrowserOnStart: req.openBrowser}`, sets `c.activeOOB`, and awaits `oob.WaitReady(ctx)`.
  3. Once `OutOfBandTokenAcquirer` generates its new `state`, `verifier`, and OOB `authURL`, `SwitchLoginToAuthCode` returns `{active: true, auth_url: oobURL, mode: LOGIN_SESSION_MODE_AUTH_CODE}` to the UI.
  4. Subsequent `SubmitLoginAuthCode` completes the original `Login` RPC seamlessly.

### Flow 5: Remote Sign-In (Desktop/Web Remote Instance & Plugin Remote Sign-In)

- **Trigger:** Remote language server instances (SSH / Jetbox / remote dev container) handling browser-initiated sign-in or remote catalog plugin sign-in (`language_server/auth_handlers.go` & `mcp_plugin_auth.go`).
- **Origin & Bootstrap Security:**
  - `initRemoteAuthOriginChecker @0x143a04000` / `checkRemoteAuthOrigin @0x143a04280` / `isAllowedAuthOrigin @0x143a046e0`: validates HTTP `Origin` header against normalized static allowed origins (`normalizeAllowedOrigin`), bound loopback/server origin (`matchesBoundServerOrigin`), or dynamically registered origins (`allowDynamicOrigin`/`isDynamicAllowedOrigin`).
  - `BootstrapTokenManager` mints single-use 32-byte random hex tokens (`60s` TTL) via `authMintHandlerFor` and validates `Authorization: Bearer` / `X-Codeium-Csrf-Token` / `?token=` via `checkUIBootstrapAuth` + `authHandlerFor`.
- **Remote Plugin Sign-In Coordination:**
  - `startRemoteSignIn` / `startRemoteSignInAndSync` / `signInPluginThroughRemote` coordinate remote OAuth redirects with `remoteplugin.Manager.StartSignIn` / `StartMCPSignIn`, track active attempts via `beginRemoteSignIn`/`isCurrentRemoteSignIn`/`finishRemoteSignIn`/`clearRemoteSignIn`, and poll completion via `waitForRemoteSignIn @0x143922460` (3s ticker, 10m timeout).

### Flow 6: Host-Provided Token (`HostAuthProvider` & `connectHostBridge`)

- **Trigger:** IDE host (Electron / VS Code / Antigravity Hub) supplies OAuth tokens directly to `language-server.exe` over the local Connect HostBridge (`LanguageServerConfig.UseHostBridge` / `HostAuthProvider`), or reverse-requested via `GetHubOAuthAccessToken`.
- **LS → Host Bridge (`NewConnectHostBridge @0x143a052c0`, `(*connectHostBridge).GetOAuthToken @0x143a055e0`):**
  - Uses a 5s HTTP client with `bearerTokenInterceptor` (`Authorization: Bearer <hostBridgeToken>`) calling `HostBridgeService/GetOAuthToken`.
  - `(*HostAuthProvider).GetTokenSource @0x142d553e0` wraps the bridge callback in a `refreshingTokenSource` (5m `earlyExpiry`, 30s refresh timeout).
- **Host/Hub → LS (`(*Server).GetHubOAuthAccessToken @0x14394ab40`):**
  - Security gate: `isHubOAuthAccessTokenRequest @0x143a04820` requires the listener to be loopback (`isLoopbackListener`), rejects requests with browser `Origin` or `Sec-Fetch-Site` headers, and verifies caller authorization before returning the current Hub access token from `codeAssistClient`.

### Flow 7: API-Key Mode (`GeminiAPIKeyAuthProvider`)

- **Trigger:** `GEMINI_API_KEY` environment variable / explicit API-key configuration (`NewGeminiAPIKeyAuthProvider @0x142d56f60`).
- **Wire Behaviour:**
  - `ResolveAuthMode()` returns `AuthModeGeminiAPIKey` (`"gemini_api_key"`).
  - `SetHTTPHeaders(req)` attaches `x-goog-api-key: <apiKey>` instead of `Authorization: Bearer ...` (`GetTokenSource` returns nil / no OAuth exchange).
  - No token persistence, no OAuth refresh, no Google account onboarding.

### Flow 8: ADC & Managed ADC (`authclient/adc_wif.go`, `CLIAuthProvider`)

- **Trigger:** Startup restore (`tryRestoreAdcToken @0x143219ee0`) or CLI mode (`CLIAuthProvider`) when ADC is enabled (`isAdcEnabled @0x14321e560`: `GOOGLE_APPLICATION_CREDENTIALS` or default gcloud `application_default_credentials.json`, subject to admin `WIFProviderLock`).
- **Credential Validation & WIF Lock:**
  - `ParseADCCredentialIdentity @0x141b2e440` inspects ADC JSON (`type`: `authorized_user`, `external_account`, `external_account_authorized_user`, `service_account`, `impersonated_service_account`) and extracts audience/WIF pool/provider.
  - `ADCCredentialSatisfiesWIFLock @0x141b2e640` / `WIFProviderSatisfiesLock @0x141b2de20` enforces MDM `AllowedWIFProvider` lock before admitting ADC.
- **Managed ADC Selection:**
  - `getProjectAndLocationFromADC @0x14321e920` reads `quota_project_id` and `location` from the ADC JSON file; `restoreManagedAdcSelection` / `restoreStoredManagedAdcSelection` reconciles persisted project/region with ADC metadata.
  - `UsesADC()` / `isADC()` / `SetIsADCFetcher` mark the active session so `clearADCSession` resets ADC state on sign-out without deleting the user's external gcloud ADC file.

### Flow 9: Enterprise Gateway & WIF (`GatewayAuthClient`, `gateway`, `admincontrols`)

- **Trigger:** Enterprise admin settings configure `GatewayConfig` (`URL` non-empty) or enforce enterprise-only / WIF-locked login (`admincontrols.AdminSettings`).
- **Gateway Mode (`GatewayAuthClient @0x143227700` + `gateway/gateway`):**
  - Local Google OAuth is bypassed (`GetAuthStatus` reports valid gateway session; `Login`/`Logout` are no-ops).
  - `gatewayScopedTransport` attaches configured gateway headers (auth header / bearer / custom headers, `X-Goog-Api-Client` / `User-Agent`, `X-Gateway-Stream-ID`) ONLY to hosts matching the configured gateway origin (`shouldAttachGatewayHeaders`), optional mTLS client certificate (`configureClientCertificate`), custom CA pool (`LoadCACertPool`), and proxy (`LoadProxyURL`).
- **Admin Policy Gating (`admincontrols`):**
  - `EffectiveConsumerLoginDisabled`: true if MDM disables consumer login, locks a WIF provider, or locks enterprise/paygo license type.
  - `AdmitSession(isBusiness, wifProvider)` / `ClampSession`: blocks consumer tokens or mismatched WIF providers; clamps project/region/license tier to MDM-mandated values.
  - `ResolveLockedSeat` / `CheckLicenseSelection` / `CheckSeatAssignment`: enforces `locked_license_type` (`enterprise` vs `paygo`), locked project/location, and seat auto-assignment checks (`SelfAssignLicense` returns `{assigned: false, error_message: policy.BlockedMessage()}` on policy block).
  - **CDE Seamless Auth (`initCdeSeamlessAuth`, `resolveCdeSeamlessLicenseAndProject`):** In Google Cloud Dev Environments (CDE), resolves license and project automatically from environment/metadata without prompting.

### Flow 10: MCP-Server OAuth (`cortex/utils/mcp/oauth`, `cortex/utils/mcp`, `language_server/mcp_plugin_auth.go`)

- **Trigger:** Remote HTTP/SSE MCP server responds `401 Unauthorized` with `WWW-Authenticate: Bearer ...` challenge, or user invokes `StartMcpOAuthSignIn` (`(*Server).StartMcpOAuthSignIn @0x14391f2a0`).
- **Discovery & Dynamic Client Registration (`cortex/utils/mcp/oauth`):**
  1. `ExtractChallengeParam` parses `resource_metadata` and `scope` from `WWW-Authenticate`.
  2. **RFC 9728 Protected Resource Metadata (`DiscoverProtectedResourceMetadata`):** probes `resource_metadata` URL, then `/.well-known/oauth-protected-resource<path>` and `/.well-known/oauth-protected-resource`.
  3. **RFC 8414 / OIDC Authorization Server Metadata (`DiscoverAuthServerMetadata`):** probes `/.well-known/oauth-authorization-server` and `/.well-known/openid-configuration`.
  4. **Pre-Registered Clients & RFC 7591 Dynamic Client Registration:** `preRegisteredClientFor` first checks `preRegisteredClientsByServerURL` (`https://paydeveloper.googleapis.com/mcp`, `.rdata 0x14425de23` / `0x1441b261f`) and `preRegisteredClientsByIssuer` (`https://api.figma.com`, `.rdata 0x14411e0e8` / `0x1441868ec`) initialized in `mcp.init @0x141b3a460` (`cortex/utils/mcp/deps.go`, overridable via `ANTIGRAVITY_MCP_OAUTH_{FIGMA,PAYDEV}_{CLIENT_ID,CLIENT_SECRET}`). Otherwise, falls back to Client ID Metadata Documents or **RFC 7591 DCR (`RegisterClient @0x1411dbf80`)**: `POST <registration_endpoint>` with `{redirect_uris, token_endpoint_auth_method, grant_types, response_types, client_name, application_type}`, returning `client_id` (+ optional `client_secret`).
  5. **RFC 8707 Resource URI & Scopes:** canonicalizes resource via `CanonicalResourceURI @0x1411dbc00` (strips fragment & trailing `/`) and appends `offline_access` when supported (`SelectScopes @0x1411dbce0`).
- **Interactive Flow & Storage:**
  - `LoopbackServer` binds `127.0.0.1:0`, opens authorization URL (PKCE S256 + `resource`), receives callback (`completeFlow`), exchanges code at `token_endpoint`.
  - Tokens and DCR client credentials are persisted in `authstore.Store` (scoped per signed-in Antigravity user).
  - Catalog MCP servers registered in trusted marketplaces (`antigravity-plugins-official`, `antigravity-plugins-partners`, `antigravity-plugins-staging`) delegate via `remoteMcpOAuth` → `remoteplugin.Manager` (`StartMCPSignIn`, `MCPAccessToken`, `SignOut`).
  - `CompleteMcpOAuth` / `DisconnectMcpOAuth` finish or revoke/delete MCP OAuth state and reload affected MCP servers.

### Flow 11: Plugin & Provider Accounts (`authstore`, `sandboxproxy`, `remote_plugin`, `plugincli`, `contextProviderRegistry`)

- **Trigger:** UI plugin manager RPCs (`ListPluginAuthProviders`, `SignInPluginAuthProvider`, `SignOutPluginAuthProvider`, `SetDefaultPluginAuthAccount`, `SetPluginAuthAccountLabel`, `StartPluginAuthSignIn`) or sandboxed CLI execution (`plugincli.withCredentialProxy`).
- **Local Plugin OAuth2 (`sandboxproxy`):**
  - Supports multi-account storage per provider with user-chosen `Alias` (`SetPluginAuthAccountLabel`), default account selection (`SetDefaultPluginAuthAccount`), and OAuth2/Header/Basic auth rule injection into sandboxed outbound HTTP requests (`celEnforcer` + `OAuth2Config.Inject` / `HeaderAuthConfig.Inject` / `BasicAuthConfig.Inject`).
  - `StartOAuthSignIn` runs local loopback OAuth2 PKCE flow and stores tokens in user-scoped `authstore.Store`.
- **Remote Catalog Plugins (`remote_plugin`):**
  - Lists server-managed plugin catalog (`ListRemoteAgentPlugins`, 10m cache TTL, 15s timeout), initiates remote browser sign-in (`StartRemoteAgentPluginSignIn`), syncs account status (`syncRemoteSignInsOf`, `waitForRemoteSignIn`), mints short-lived access tokens (`GetRemoteAgentPluginAccessToken`), and supports `SignOut` / `SignOutCatalogPlugin`.
- **CLI Credential Proxy (`plugincli`):**
  - `withCredentialProxy` injects a loopback `sandboxproxy` URL (`HTTP_PROXY`/`HTTPS_PROXY` + rule-specific env vars via `cliCredentialConfig`) so plugin CLIs never see raw OAuth refresh tokens on disk/env; appends sign-in URLs via `withSignInLink` when authentication is required.
- **Context Provider Auth Cache (`language_server/mcp_plugin_auth.go`):**
  - `contextProviderRegistry` caches resolved plugin auth specs (key `"<pluginDir>\x00<cmd0>"`) and auth sessions (key `"<userScope>\x00<pluginDir>\x00<cli>"`, **5-minute TTL** `0x45d964b800` ns) with eviction on sign-out/account switch.

---

## 4. Token Persistence, Storage Hierarchy & Multi-Process Sync

### 4.1 Main Antigravity Token Store (`codeassistclient/token_storage.go`)

| Layer | Location / Key | Format & Permissions | Notes |
|---|---|---|---|
| **OS Keyring (`KeyringTokenStorage`)** | Service: **`"gemini"`**, Account: user/profile key (default `"antigravity-oauth-token"` / profile-scoped) via `zalando/go-keyring` | JSON `StoredToken` (legacy fallback: raw `oauth2.Token` JSON + `id_token` backfill in `UnmarshalJSON @0x142da4c80`) | 5s timeout (`keyringTimeout`) per op; Linux disables keyring writes on failure & writes timeout marker (`keyringMarkerTTL = 1h`). |
| **File Store (`fileTokenStorage`)** | `<UserConfigDir>/antigravity/...` (or configured token file path under throwaway `USERPROFILE` in tests) | Atomic temp-file + `0600` chmod + rename; JSON `StoredToken` | Forced when `AGY_CLI_FORCE_FILE_TOKEN_STORAGE=true` (`forceFileFromEnv`), headless/container/SSH/WSL/Android/missing-DBus (`shouldBypassKeyring`), or Linux keyring timeout marker active. |
| **Composite Store (`compositeTokenStorage`)** | Wraps `keyringStorage` + `fileStorage` + `markerPath` | Auto-migrates / heals between keyring and file; clears stale keyring copy quietly (`removeKeyringQuietly`) when falling back to file | `NewCompositeTokenStorage` |

### 4.2 Plugin & MCP Credential Store (`cortex/utils/authstore`)

| Layer | Location / Key | Notes |
|---|---|---|
| **OS Keyring (`pluginKeychain`)** | Service: **`"antigravity.plugins"`**, probe key `"agy-keychain-probe"` | Probed once (`keychainAvailable @0x1411c8200`). |
| **Overflow / Fallback File Store** | File store in config dir | `overflowStore` spills secrets that hit `keyring.ErrSetDataTooBig` to file and deletes the stale copy from the other backend. |
| **User Scoping (`userScopedStore` / `UserScope`)** | Scope file: `<UserConfigDir>/antigravity/credential-user-scope` (env override: `ANTIGRAVITY_CREDENTIAL_SCOPE`) | Scope prefix is `"u" + hex(sha256(userID))[:16]` (`scopeForUserID @0x1411c96e0`). Returns `ErrUnknownUser` (`"signed-in user is not known yet"`) if user unresolved. Cleared by `ClearSavedScope @0x1411c9be0`. |

### 4.3 Multi-Process Coordination (`authclient/storage_sync.go`)

- **Writer ID:** Each `AuthClient` generates a random 32-byte base64 `writerID` (`getWriterID @0x143217fe0`) written into `StoredToken.WriterID` on every save.
- **Sync Keys:** `AuthClient` tracks `lastSyncedTokenKey` (in-memory token fingerprint), `lastSyncedStorageKey` (last observed persisted token fingerprint), and `lastSyncedStorage` pointer.
- **External Change Detection (`syncWithStoredToken`, `hasExternalStorageChange @0x1432199c0`, `hasStoredMetadataChanged @0x14321a7c0`):**
  - Before status checks or refresh writes, compares storage's token key against `lastSyncedStorageKey` and normalized `(authMethod, WIFProvider, ProjectID, Region, UserTier, TierDisplayName)` against in-memory `authProvider`.
  - If another process signed out (storage empty) → calls `evictInMemoryAuth` (clears RAM & caches without deleting storage).
  - If another process signed in with a new account/token → validates against `adminSettings` (`normalizeStoredToken`); if admitted, calls `applyStoredToken` (hydrates new token, increments `authMutationSeq`, clears caches); if policy-rejected, calls `ignoreRejectedStoredToken` (keeps `SavedWIFProvider` and records rejected key to avoid tight retry loops).
- **Uncommitted Candidate Tokens (`authclient/candidate.go`):**
  - During login before validation completes (e.g. awaiting `SelectLicense` or `ValidateProject`), the acquired token is staged with `uncommittedCandidateTokenKey`. If login is canceled or fails fatally, `discardUncommittedCandidateToken` / `evictCandidateAndRestoreLocked` restores any prior valid persisted session rather than leaving the user stranded.

---

## 5. Refresh Policy, Epochs, Retries & Terminal Errors

### 5.1 Refresh & Single-Flight (`codeassistclient/token_source.go`)

- **Early Refresh Skew:** `defaultEarlyExpiry = 5 * time.Minute` (`validLocked @0x142d54900` checks `!Expiry.Round(0).Add(-earlyExpiry).Before(now)`).
- **Single-Flight Concurrency (`tokenWithContext @0x142d53ce0`, `doRefresh @0x142d541c0`):**
  - Only one goroutine performs a refresh (`r.flight`); concurrent callers block on `<-f.done` or their own `<-ctx.Done()`.
  - If the leader's context is canceled (`f.leaderCanceled`) while a follower's context is still live, the follower loops and initiates a fresh refresh flight.
  - Preserves existing `RefreshToken` if the OAuth server omits a rotated refresh token in the response.
  - Records monotonic `emittedSeq` per `(accessToken, refreshToken, expiryNano)` (`emittedSeqFor @0x142d54700`).
  - Wraps with `callbackTokenSource` / `savingTokenSource` so refreshed tokens persist asynchronously to `TokenStorage` (guarded against overwriting a newer `WriterID` or externally changed account).
- **Hub AICode Access Token Minting (`AntigravityHubAuthProvider.MintAICodeAccessToken` / `exchangeAICodeAccessToken`):**
  - Exchanges/downscopes the Hub OAuth token for an AICode-scoped token when calling `aicode` endpoints; caches per token/epoch; returns `ErrAICodeDownscopeUnsupported` when the account/scope does not permit downscoping.
- **Credential Epochs (`CredentialEpoch`, `currentAuthGen`, `tokenChangedAtEpoch`, `recordRequestAuthEpoch`):**
  - Every auth mutation increments `authGen` / `CredentialEpoch`. When a request fails with `401 Unauthorized`, `InvalidateToken(failedAccessToken)` only invalidates the token if it still matches the current epoch/access token, preventing stale in-flight 401s from invalidating a freshly refreshed or re-logged-in token.

### 5.2 Terminal vs. Transient Error Classification

| Classification | Conditions | Effect | Restored Ref |
|---|---|---|---|
| **Terminal Credential Rejection** | `*oauth2.RetrieveError` with `ErrorCode == "invalid_grant"` OR HTTP `4xx` excluding `408 Request Timeout` and `429 Too Many Requests` | Forces re-login / marks session unauthenticated (does not spin-retry) | `cortex/utils.IsTerminalCredentialRejection @0x1419cd120` |
| **Unauthenticated Error** | `IsTerminalCredentialRejection(err)` OR `errors.Is(err, constants.ErrNotLoggedIn)` | Surfaces unauthenticated state to callers/UI | `cortex/utils.IsUnauthenticatedError @0x1419cd220` |
| **Transient Auth / Network Error** | `context.DeadlineExceeded`, `net.Error` timeout, `io.EOF`, `ECONNRESET`, HTTP `408`/`429`/`5xx`, TLS/proxy transient errors (`neterr`) | Retried with backoff; UI keeps offline fallback session if already signed in | `authclient.isTransientAuthError`, `isTLSOrProxyTransportError`, `go_utils/neterr` |
| **Missing AICode Scope** | AICode server returns insufficient scope error (`isAICodeInsufficientScopeError`) | Triggers idle-gated one-shot forced sign-out remediation (Section 6.3) | `language_server/aicode_scope_signout.go` |

---

## 6. Sign-Out Semantics (`KeptOnSignOut`), Teardown & Scope Remediation

### 6.1 Exact Cleared vs. Kept State Matrix (`(*StoredToken).KeptOnSignOut @0x142da4b00`)

When `RemoveToken()` runs on `KeyringTokenStorage`, `fileTokenStorage`, or `compositeTokenStorage` (merging both backends via `keptSignOutState @0x142d6e180` and `mergeSignOutState`), the store does **not** blindly delete every field if kept state exists; instead it rewrites the reduced `StoredToken` if either kept field is non-zero, or deletes the entry/file completely if both are zero:

| Field / State | Disposition on Sign-Out | Exact Rule |
|---|---|---|
| `Token` (`access_token`, `refresh_token`, `expiry`, `id_token` extra) | **CLEARED** | Zeroed (`nil`). Note: Antigravity does **not** call Google's OAuth `/revoke` endpoint during `AuthLogout` — logout is local eviction + credential store removal. |
| `AuthMethod` (`"consumer"` / `"gcp"`) | **CLEARED** | Zeroed (`""`) |
| `IDTokenEmail` | **CLEARED** | Zeroed (`""`) |
| `WIFProvider` (active session WIF) | **CLEARED** | Promoted into `SavedWIFProvider` if `SavedWIFProvider == ""`, then `WIFProvider` is zeroed (`""`) |
| `ProjectID`, `Region`, `UserTier`, `TierDisplayName` | **CLEARED** | Zeroed (`""`) both in-memory (`clearInMemoryEnterpriseMetadata`) and persisted |
| `WriterID` | **CLEARED** | Zeroed (`""`) |
| **`SavedWIFProvider`** | **KEPT** | Preserved (`s.SavedWIFProvider`, or promoted from `s.WIFProvider`) so the enterprise WIF sign-in form remembers the user's workforce provider across sign-out |
| **`AICodeScopeSignOutAttemptedAt`** | **KEPT** | Preserved Unix timestamp so missing-`aicode`-scope auto-signout does not loop repeatedly |
| In-memory caches (`authStatusCache`, `CodeAssistClient` model/experiment/user/quota/AICode config caches, startup auth result, `lastSyncedTokenKey`, ADC session) | **CLEARED** | Evicted in `(*AuthClient).endSession @0x14321b200`; `authMutationSeq` incremented |
| `authstore` saved user scope (`credential-user-scope`) | **CLEARED** (when `ClearSavedScope` invoked on user change/sign-out) | Removes `<UserConfigDir>/antigravity/credential-user-scope` |

### 6.2 Teardown Hooks on `(*Server).AuthLogout @0x14394a640`

Executed in order on `AuthLogout`:
1. `authClient.Logout(ctx)`:
   - Cancels any in-flight interactive login (`CancelLogin`).
   - If no login was in flight and an uncommitted candidate token exists, discards only the candidate (restoring any prior committed session).
   - Otherwise executes `endSession(ctx, "logout_requested", "logout_rpc", nil)` (clearing RAM, caches, and removing/rewriting persistent storage with `KeptOnSignOut`).
2. `cancelAndDrainPostAuthInit()`: cancels and waits for any in-flight `postAuthInit` goroutine.
3. `stopRemoteControlConnectionAfterLogout()`: tears down remote-control WebChannel/mesh connection.
4. `stopDesktopRemoteControlAsync()`: asynchronously stops desktop remote-control bridge.
5. Spawns two background goroutines:
   - `go reloadPluginMcpServersIfUserChanged(s.ctx)` (rebinds user-scoped MCP credentials)
   - `go syncPluginAdminControls(s.ctx)` (re-evaluates plugin admin controls)

### 6.3 Missing `aicode` Scope Remediation (`language_server/aicode_scope_signout.go`)

When a consumer token lacks `https://www.googleapis.com/auth/aicode`:
1. `wireMissingAICodeScopeSignOut @0x14393b260` subscribes to `CodeAssistClient` missing-scope signals.
2. `canSignOutMissingAICodeScope @0x14393b3c0` checks that the session is a consumer Hub session and `AICodeScopeSignOutAttemptedAt` has not already fired recently (preventing infinite logout loops).
3. `evaluateAICodeScopeSignOut @0x14393b7e0` / `isIdleForAICodeScopeSignOut @0x14393b600` waits until no active agent cascade / generation is running (`awaitAICodeScopeSignOut @0x14393ba80`), then executes `signOutMissingAICodeScopeOnce @0x14393bc40` → `signOutMissingAICodeScope @0x14393bee0`, stamping `AICodeScopeSignOutAttemptedAt` in storage (which survives `KeptOnSignOut`) and signing the user out cleanly so the next login requests the `aicode` scope.

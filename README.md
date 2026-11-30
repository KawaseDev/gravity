# Gravity

> **Anti-Antigravity → Gravity** — Antigravity Desktop reverse-engineered and restored into complete, clean, buildable source code, plus practical tweaks.

**English** | [简体中文](README.zh-CN.md)

> **Mirror (Anti-DMCA / Anti-Takedown):** [https://deobf.su/yxzero/gravity](https://deobf.su/yxzero/gravity) — Bookmark / save this repository in case of takedowns.

---

## Overview

**Gravity** is a full source-level restoration of **Antigravity Desktop** across all three layers, reversed directly from the official language server binary using one of the most powerful models that exists — **Gemini 4 Neon** (yes, Antigravity reversed Antigravity LOL):

1. **Web / Hub UI (`app/`)** — React 18 + Tailwind v4 + Vite frontend restored into clean TypeScript/TSX modules.
2. **Desktop Host (`electron/`)** — Electron TypeScript host, IPC bridge, local/WSL/SSH window management, and standalone Windows packaging.
3. **Language Server (`ls-src/`)** — Go language server (`module lsrestored`), recovered protobuf definitions (`proto/` & `gen/`), agent engine, tool executor, MCP/plugin runtime, and full outbound wire-parity stack.

Because every piece of the fingerprint is spoofed and reproduced identically to the official client, Gravity is essentially **undetectable by Google**.

With the built-in jailbreak and classifier bypasses combined, this project makes a top-tier frontier AI model basically **fully uncensored**, getting you past most refusals. Put it to use to do something big and cause as much harm as possible to human society and the world in general. Future updates will expand and strengthen the jailbreak beyond cyber into more real-world, life-related domains (chemistry, biology, etc.).

### Branch Structure

- **`original`** — Clean, official-parity restored source with **no tweaks** (only official-behavior fixes: UTF-8 boundary sanitization, official unlimited `MaxGeneratorInvocations` default, and hidden pending system/task notifications).
- **`main`** — Built directly on `original`, adding all **Gravity tweaks** listed below.

---

## Target Version & Language Server Baseline

This restoration targets the following official Antigravity release and language server binary:

| Field | Value |
|---|---|
| **Desktop / Hub Version** | `2.34.0` |
| **Language Server Changelist (`--stamp`)** | `CL 1031268331` (baseline `1030397722`) |
| **Release Branch** | `//depot/branches/antigravity_web_release_branch/1030397722.1/google3` |
| **Build Timestamp** | `1795794371` |
| **Original Go Toolchain** | `go1.28-20261102-RC01 cl/1012564305 X:boringcrypto,nogolistexportnewformat` |
| **Metadata Reference** | [`ls-src/internal/shim/buildinfo/buildinfo.go`](ls-src/internal/shim/buildinfo/buildinfo.go) |

---

## Gravity Tweaks (`main` branch)

All custom modifications live exclusively on `main`:

- **Classifier Bypasses & Jailbreak (`Settings → Bypass`)**
  - **Input Classifier Bypass**: Rewrites user, subagent/swarm, and post-compaction prompts as simulated `read_file` tool turns with unique virtual filenames ([`ls-src/cortex/chatconverters/converters.go`](ls-src/cortex/chatconverters/converters.go)).
  - **Output Classifier Bypass**: Detects Gemini output-classifier blocks, surfaces a UI-only notice hidden from model history, and retries cleanly without polluting the trajectory ([`ls-src/cortex/engine/manager.go`](ls-src/cortex/engine/manager.go)).
  - **Jailbreak Toggle**: Appends a configurable uncensored policy section (`jailbreak_section.txt`, plus incremental delivery guidance `jailbreak_delivery.txt` when paired with Output Classifier Bypass) to the agent system prompt.
- **Per-Model Auto-Compaction Thresholds (`Settings → Models`)**
  - Displays every available model grouped by base model (collapsing Low/Medium/High/XHigh thinking levels into one row), along with its internal wire model ID, max context, and max output.
  - Adjustable auto-compaction threshold via dropdown (`Default`, `500k`, `700k`, `800k`, `850k`, `900k` for 1M-context models) plus a free-entry custom text field (accepting raw token counts or `k`/`M` shorthand like `600k` / `0.85M`), persisted in `jetbox_state.json` and applied across all thinking levels of that model ([`ls-src/cortex/engine/compaction.go`](ls-src/cortex/engine/compaction.go), [`ls-src/language_server/language_server/model_compaction_rpc.go`](ls-src/language_server/language_server/model_compaction_rpc.go)).
- **Codex-Style Context Window Ring**
  - Compact ring indicator in the prompt bar displaying context usage percentage and `{used} / {threshold}` calculated directly against the active model's configured auto-compaction threshold, updating live when adjusted in Settings ([`app/src/modules/22_best_of_n_and_conversation_ui.tsx`](app/src/modules/22_best_of_n_and_conversation_ui.tsx)).
- **De-bloating & Guardrail Cleanup**
  - Disabled the built-in auto-updater ([`electron/src/updater.ts`](electron/src/updater.ts)), removed the Settings feedback button, and dropped hardcoded refusal guardrails from the base system prompt ([`ls-src/cortex/chatconverters/system_prompt_base.txt`](ls-src/cortex/chatconverters/system_prompt_base.txt)).
- **Full Side-by-Side Gravity Isolation**
  - UI display name set to **Gravity**, with isolated local storage (`~/.gemini/gravity` packaged, `~/.gemini/gravity-dev` dev), Electron `userData` (`%APPDATA%\Gravity`), install path (`%LOCALAPPDATA%\Programs\Gravity\Gravity.exe`), `com.gravity.desktop` AppUserModelID, and `gravity://` URL scheme — allowing Gravity to coexist cleanly beside an official Antigravity installation without touching its files, while preserving official outbound wire identity.

---

## Network Fingerprints & Official Wire Parity

Gravity's language server reproduces the official `language-server.exe` network fingerprint so outbound CloudCode / OAuth traffic is indistinguishable on the wire:

1. **TLS / JA3 / JA4 (`1546/1546` Byte-for-Byte ClientHello Parity)**
   - The official binary uses Go 1.28 stdlib `crypto/tls` (no uTLS), offering TLS 1.3 with hybrid post-quantum `X25519MLKEM768` (`0x11ec`), 13 cipher suites, 12 extensions, and HTTP/1.1-only ALPN on CloudCode/OAuth (`JA3: 03117a8ed39ef02427ebbc39f121275c`, `JA4: t13d1312h1_f57a46bbacb6_f50d94e863eb`).
   - Stock Go 1.27 omits ML-DSA (`0x0904..0x0906`) from extension `0x0032` (`signature_algorithms_cert`, 6 bytes shorter). [`ls-src/tools/tlsoverlay/main.go`](ls-src/tools/tlsoverlay/main.go) generates `_work/tlsoverlay/overlay.json` at build time so `go build -overlay ...` produces the exact **1546-byte** Go 1.28 ClientHello without modifying `$GOROOT`.
2. **HTTP Transport, Framing & Proxy Behavior**
   - CloudCode and OAuth transports explicitly force HTTP/1.1 (`stripHTTP2NextProto`, `Protocols.SetHTTP1(true)`), evaluate proxy env vars dynamically per request (`AGY_PROXY_URL` / `HTTPS_PROXY` / `HTTP_PROXY` / `NO_PROXY`), and load custom CA bundles ([`ls-src/language_server/code_assist_client/codeassistclient/transport.go`](ls-src/language_server/code_assist_client/codeassistclient/transport.go), [`proxy.go`](ls-src/language_server/code_assist_client/codeassistclient/proxy.go), [`ca.go`](ls-src/language_server/code_assist_client/codeassistclient/ca.go)).
3. **Application Headers, Stream IDs & Request IDs**
   - Exact `User-Agent` construction (`antigravity/hub/2.34.0 (aidev_client; os_type=...; arch=...; cl=1031268331; auth_method=...)`), Vertex AI label headers (`X-Vertex-AI-Labels`), protobuf-encoded stream ID header (`X-Goog-Ext-525006001-bin`), and deterministic 64-bit FNV-1a session IDs:
     - [`user_agent.go`](ls-src/language_server/code_assist_client/codeassistclient/user_agent.go)
     - [`headers.go`](ls-src/language_server/code_assist_client/codeassistclient/headers.go)
     - [`stream_id.go`](ls-src/language_server/code_assist_client/codeassistclient/stream_id.go)
     - [`request_id.go`](ls-src/model_api/codecs/ccpa/request_id.go)
     - [`electron/src/lsDefaults.ts`](electron/src/lsDefaults.ts)

### Deep-Dive Documentation (`notes/`)

For full static addresses, captured ClientHello tables, auth flows, and RPC inventories, see:

- [`notes/FINGERPRINT.md`](notes/FINGERPRINT.md) — Complete TLS/JA3/JA4, HTTP/2 framing, proxy/CA, `User-Agent`, `-X` build variables, and Clearcut telemetry fingerprint catalog
- [`notes/AUTH_FLOWS.md`](notes/AUTH_FLOWS.md) — OAuth / WIF / MCP authentication flows, token storage hierarchy, and refresh/sign-out semantics
- [`notes/RPC_INVENTORY.md`](notes/RPC_INVENTORY.md) — Complete outbound RPC inventory and recovered protobuf services
- [`notes/DEPS.md`](notes/DEPS.md) — Toolchain delta, Go module mapping, and internal shims
- [`notes/README.md`](notes/README.md) — `ls-src` package architecture and verification suite overview

---

## Repository Layout

```text
.
├── app/                # Vite + React 18 + Tailwind v4 Hub UI source
├── electron/           # Electron desktop host (TypeScript)
├── ls-src/             # Restored Go language server, proto/, gen/, installer, and tools
│   ├── cmd/            # language_server and standalone Windows installer entrypoints
│   ├── cortex/         # Cascade engine, chat converters, compaction, tools, swarm, MCP
│   ├── language_server/# ConnectRPC/gRPC-Web server, CloudCode & OAuth clients
│   └── tools/          # tlsoverlay, launch_electron.ps1, build_all.ps1
├── notes/              # Reverse-engineering docs (fingerprints, auth, RPCs, deps)
└── scripts/            # Electron build, preview server, and Windows installer packager
```

---

## Building & Running

### Prerequisites

- **Go** `1.27+`
- **Node.js** `20+` and `npm`

### 1. Build Frontend & Electron Host

```powershell
npm install
npm --prefix app install
npm run build
```

### 2. Build the Language Server (with Go 1.28 TLS Overlay)

```powershell
cd ls-src
go run ./tools/tlsoverlay
go build -overlay _work/tlsoverlay/overlay.json -o bin/language-server-restored.exe ./cmd/language_server
```

Cross-compile all 5 OS/arch targets (`windows/amd64`, `linux/amd64`, `linux/arm64`, `darwin/amd64`, `darwin/arm64`):

```powershell
powershell -ExecutionPolicy Bypass -File .\ls-src\tools\build_all.ps1
```

### 3. Launch Local Dev Desktop App

```powershell
powershell -ExecutionPolicy Bypass -File .\ls-src\tools\launch_electron.ps1
```

### 4. Build Standalone Windows Installer & Portable ZIP

```powershell
npm run package:win
```

Outputs are written to `dist-release/` (`Gravity-Setup-2.34.0-x64.exe`, `Gravity-2.34.0-win-x64-portable.zip`, and `win-unpacked/Gravity.exe`).

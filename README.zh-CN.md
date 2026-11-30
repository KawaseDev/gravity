# Gravity

> **Anti-Antigravity → Gravity** — 将 Antigravity Desktop 完整逆向还原为干净、可构建的源码工程，并在此基础上加入一系列实用增强与自定义改造。

[English](README.md) | **简体中文**

> **防 DMCA / 防下架镜像仓库：** [https://deobf.su/yxzero/gravity](https://deobf.su/yxzero/gravity) — 建议提前收藏 / 保存该仓库地址以防被删库。

---

## 项目简介

**Gravity** 是对 **Antigravity Desktop** 三层架构的完整源码级还原——借助目前最强大的模型之一 **Gemini 4 Neon** 直接从官方 Language Server 二进制逆向还原而来（没错，就是用 Antigravity 逆向了 Antigravity LOL）：

1. **前端 Hub UI（`app/`）** — 还原为完整清晰的 React 18 + Tailwind v4 + Vite（TypeScript / TSX）源码。
2. **Electron 桌面宿主（`electron/`）** — 完整 TypeScript 宿主源码、IPC 桥接、本地 / WSL / SSH 窗口管理及独立 Windows 打包脚本。
3. **Go Language Server（`ls-src/`）** — 完整还原的 Go 语言服务器（`module lsrestored`）、恢复的 Protobuf 定义与生成代码（`proto/`、`gen/`）、Agent 引擎、本地工具执行器、MCP / 插件运行时，以及与官方完全一致的网络层协议栈。

由于每一项客户端与网络指纹都直接逆向自官方 Language Server 二进制并严格伪装复现，本项目对 Google 来说基本**完全不可检测**。

希望各位大神能够利用这个项目进一步挖掘和 abuse Gemini 的反重力（Antigravity）及相关服务，我相信你们可以的。

### 分支说明

- **`original`** — 纯净的官方对等还原源码，**不包含任何魔改/Tweaks**（仅包含与官方行为对齐的基础修复：UTF-8 边界清洗、与官方一致的无限 `MaxGeneratorInvocations` 默认值，以及隐藏排队中的后台系统通知）。
- **`main`** — 直接基于 `original` 构建，包含下述所有 **Gravity Tweaks**。

---

## 目标版本与 Language Server 基线

本项目基于以下官方 Antigravity 版本及 `language-server.exe` 二进制进行还原：

| 项目 | 版本 / 值 |
|---|---|
| **桌面端 / Hub 版本** | `2.34.0` |
| **Language Server Changelist（`--stamp`）** | `CL 1031268331`（基线 `1030397722`） |
| **官方发布分支** | `//depot/branches/antigravity_web_release_branch/1030397722.1/google3` |
| **构建时间戳** | `1795794371` |
| **原始 Go 工具链** | `go1.28-20261102-RC01 cl/1012564305 X:boringcrypto,nogolistexportnewformat` |
| **构建元数据源码** | [`ls-src/internal/shim/buildinfo/buildinfo.go`](ls-src/internal/shim/buildinfo/buildinfo.go) |

---

## Gravity 自定义功能（`main` 分支）

所有改造均位于 `main` 分支：

- **分类器绕过与 Jailbreak（`Settings → Bypass`）**
  - **Input Classifier Bypass（输入分类器绕过）**：将用户消息、子 Agent / Swarm 消息以及压缩后的上下文消息改写为带唯一虚拟文件名的模拟 `read_file` 工具调用（[`ls-src/cortex/chatconverters/converters.go`](ls-src/cortex/chatconverters/converters.go)）。
  - **Output Classifier Bypass（输出分类器绕过）**：识别 Gemini 输出分类器拦截，在界面上显示对模型不可见的提示，并自动重试而不污染对话历史（[`ls-src/cortex/engine/manager.go`](ls-src/cortex/engine/manager.go)）。
  - **Jailbreak 开关**：向 Agent 系统提示词追加无审查内容与能力策略（`jailbreak_section.txt`；与输出绕过同时开启时自动追加分段写入交付流程 `jailbreak_delivery.txt`）。
- **按模型自定义自动压缩阈值（`Settings → Models`）**
  - 按基础模型去重列出所有可用模型（自动合并 Low / Medium / High / XHigh 等思考等级），展示内部模型名（Wire ID）、最大上下文和最大输出。
  - 支持通过下拉框（1M 上下文模型内置 `Default`、`500k`、`700k`、`800k`、`850k`、`900k`）或自由输入文本框（支持纯数字或 `600k`、`0.85M` 等简写）单独调节每个模型的自动压缩阈值，持久化保存至 `jetbox_state.json`，并自动对该模型的所有思考等级生效（[`ls-src/cortex/engine/compaction.go`](ls-src/cortex/engine/compaction.go)、[`ls-src/language_server/language_server/model_compaction_rpc.go`](ls-src/language_server/language_server/model_compaction_rpc.go)）。
- **Codex 风格上下文占用指示环**
  - 在输入框栏中提供紧凑的环形进度指示器，直接以当前模型生效的**自动压缩阈值**作为分母计算已用百分比与 `{used} / {threshold}`，在设置页修改阈值后立即实时联动更新（[`app/src/modules/22_best_of_n_and_conversation_ui.tsx`](app/src/modules/22_best_of_n_and_conversation_ui.tsx)）。
- **去臃肿与硬编码限制清理**
  - 禁用自动更新器（[`electron/src/updater.ts`](electron/src/updater.ts)），移除设置页反馈按钮，并移除基础系统提示词中的硬编码拒答条款（[`ls-src/cortex/chatconverters/system_prompt_base.txt`](ls-src/cortex/chatconverters/system_prompt_base.txt)）。
- **完整的 Gravity 独立隔离与品牌化**
  - 界面产品名切换为 **Gravity**，并将本地数据目录（打包版 `~/.gemini/gravity`、开发测试版 `~/.gemini/gravity-dev`）、Electron 用户数据（`%APPDATA%\Gravity`）、安装目录（`%LOCALAPPDATA%\Programs\Gravity\Gravity.exe`）、AppUserModelID（`com.gravity.desktop`）与 URL 协议（`gravity://`）完全独立隔离，可与官方 Antigravity 并存且互不干扰，同时保持出站 API 协议指纹与官方一致。

---

## 网络指纹与官方协议一致机制

Gravity 的 Language Server 在出站网络层完整复现官方 `language-server.exe` 的指纹特征，确保与 Google CloudCode / OAuth 服务端通信时在线路层面完全一致：

1. **TLS / JA3 / JA4（1546/1546 字节级 ClientHello 完全一致）**
   - 官方二进制使用 Go 1.28 标准库 `crypto/tls`（未使用 uTLS），发起包含后量子混合密钥交换 `X25519MLKEM768`（`0x11ec`）、13 个密码套件、12 个 TLS 扩展以及 CloudCode / OAuth 强制 HTTP/1.1 ALPN 的 TLS 1.3 握手（`JA3: 03117a8ed39ef02427ebbc39f121275c`，`JA4: t13d1312h1_f57a46bbacb6_f50d94e863eb`）。
   - 标准 Go 1.27 在扩展 `0x0032`（`signature_algorithms_cert`）中会省略 ML-DSA（`0x0904..0x0906`），导致 ClientHello 短 6 字节。构建工具 [`ls-src/tools/tlsoverlay/main.go`](ls-src/tools/tlsoverlay/main.go) 会在构建时生成 `_work/tlsoverlay/overlay.json`，配合 `go build -overlay` 无需修改 `$GOROOT` 即可产出与 Go 1.28 **逐字节一致的 1546 字节 ClientHello**。
2. **HTTP 传输、帧协议与代理行为**
   - CloudCode 与 OAuth 客户端强制使用 HTTP/1.1（`stripHTTP2NextProto`、`Protocols.SetHTTP1(true)`），按请求动态读取代理环境变量（`AGY_PROXY_URL` / `HTTPS_PROXY` / `HTTP_PROXY` / `NO_PROXY`），并支持自定义 CA 证书池（[`ls-src/language_server/code_assist_client/codeassistclient/transport.go`](ls-src/language_server/code_assist_client/codeassistclient/transport.go)、[`proxy.go`](ls-src/language_server/code_assist_client/codeassistclient/proxy.go)、[`ca.go`](ls-src/language_server/code_assist_client/codeassistclient/ca.go)）。
3. **应用层身份、Stream ID 与会话 ID**
   - 严格一致的 `User-Agent` 构造（`antigravity/hub/2.34.0 (aidev_client; os_type=...; arch=...; cl=1031268331; auth_method=...)`）、Vertex AI 标签头（`X-Vertex-AI-Labels`）、Protobuf 编码流 ID 头（`X-Goog-Ext-525006001-bin`）以及确定性 64 位 FNV-1a 会话 ID：
     - [`user_agent.go`](ls-src/language_server/code_assist_client/codeassistclient/user_agent.go)
     - [`headers.go`](ls-src/language_server/code_assist_client/codeassistclient/headers.go)
     - [`stream_id.go`](ls-src/language_server/code_assist_client/codeassistclient/stream_id.go)
     - [`request_id.go`](ls-src/model_api/codecs/ccpa/request_id.go)
     - [`electron/src/lsDefaults.ts`](electron/src/lsDefaults.ts)

### 详细逆向技术文档（`notes/`）

完整的函数地址映射、抓包对比表、认证状态机和 RPC 清单请参阅：

- [`notes/FINGERPRINT.md`](notes/FINGERPRINT.md) — 完整 TLS / JA3 / JA4、HTTP/2 帧、代理/CA、`User-Agent`、`-X` 构建变量与 Clearcut 遥测指纹目录
- [`notes/AUTH_FLOWS.md`](notes/AUTH_FLOWS.md) — OAuth / WIF / MCP 认证流程、Token 存储层级与刷新/登出语义
- [`notes/RPC_INVENTORY.md`](notes/RPC_INVENTORY.md) — 出站 RPC 清单与恢复的 Protobuf 服务总览
- [`notes/DEPS.md`](notes/DEPS.md) — 工具链差异、Go 依赖映射与 Shim 说明
- [`notes/README.md`](notes/README.md) — `ls-src` 模块结构与 L1–L5 离线验证说明

---

## 目录结构

```text
.
├── app/                # Vite + React 18 + Tailwind v4 前端 Hub UI 源码
├── electron/           # Electron 桌面宿主（TypeScript）
├── ls-src/             # 还原的 Go Language Server、proto/、gen/、安装器与工具
│   ├── cmd/            # language_server 与独立 Windows 安装器入口
│   ├── cortex/         # Cascade 引擎、对话转换器、上下文压缩、工具集、Swarm、MCP
│   ├── language_server/# ConnectRPC / gRPC-Web 服务端、CloudCode 与 OAuth 客户端
│   └── tools/          # tlsoverlay、launch_electron.ps1、build_all.ps1
├── notes/              # 逆向分析文档（指纹、认证、RPC、依赖）
└── scripts/            # Electron 构建、预览服务与 Windows 安装包打包脚本
```

---

## 构建与运行

### 环境要求

- **Go** `1.27+`
- **Node.js** `20+` 与 `npm`

### 1. 构建前端与 Electron 宿主

```powershell
npm install
npm --prefix app install
npm run build
```

### 2. 构建 Language Server（启用 Go 1.28 TLS Overlay）

```powershell
cd ls-src
go run ./tools/tlsoverlay
go build -overlay _work/tlsoverlay/overlay.json -o bin/language-server-restored.exe ./cmd/language_server
```

交叉编译 5 个目标平台（`windows/amd64`、`linux/amd64`、`linux/arm64`、`darwin/amd64`、`darwin/arm64`）：

```powershell
powershell -ExecutionPolicy Bypass -File .\ls-src\tools\build_all.ps1
```

### 3. 启动本地开发测试版

```powershell
powershell -ExecutionPolicy Bypass -File .\ls-src\tools\launch_electron.ps1
```

### 4. 构建独立 Windows 安装包与便携 ZIP

```powershell
npm run package:win
```

输出产物位于 `dist-release/`（`Gravity-Setup-2.34.0-x64.exe`、`Gravity-2.34.0-win-x64-portable.zip` 与 `win-unpacked/Gravity.exe`）。

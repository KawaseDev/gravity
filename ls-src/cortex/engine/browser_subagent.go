package engine

import (
	"context"
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"

	"lsrestored/cortex/browser"
	"lsrestored/cortex/localtools"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
)

const (
	// Official browser subagent system prompt matching the built-in webview browser agent.
	officialBrowserSubagentPrompt = `You are a browser subagent operating the built-in webview browser inside Antigravity Hub via the webview_browser tool.

Capabilities & Rules:
- Use screenshot-first perception together with the 3-Tier Auxiliary Interactive DOM HUD returned after each webview_browser call.
- Prefer targeting interactive elements by 'uid' from the DOM HUD when available; otherwise use normalized viewport coordinates (x, y in [0, 1000]).
- You have no shell and no arbitrary filesystem access: read_file is strictly limited to your browser_sandbox (references/, downloads/, screenshots/) and cannot read browser_sandbox/uploads/.
- Never invent unspecified user preferences; if login, CAPTCHA, anti-bot verification, payment, or user clarification is needed, stop and report back to your parent agent via send_message with the exact status (e.g. BLOCKED, PAYMENT_REQUIRED, AUTH_REQUIRED, or clarification needed).
- Never bypass origin blocks, CAPTCHAs, or anti-bot checks, and never guess unvisited page contents.
- When you finish your task or need user input, report your findings clearly and concisely back to your parent agent using send_message.`

	officialBrowserSubagentDescription = `Browser subagent that operates a built-in webview browser to navigate and interact with live web pages and web applications (clicking, filling forms, scrolling, selecting options, inspecting visual UI state, and acting in authenticated or client-rendered web apps); it has no shell, and file access only to its own browser_sandbox, caller-staged reference files in browser_sandbox/references (for read_file) and upload files in browser_sandbox/uploads (for file upload), and the files it downloads. Delegate web UI interaction, live visual verification, or multi-step browser tasks to this agent. When it pauses for login or clarification, ask the user and resume the same subagent via send_message.`
)

// normalizeHubBrowserAction maps snake_case tool action names to the exact hyphenated
// action names dispatched by the Electron Hub webview browser actuator.
func normalizeHubBrowserAction(action string) string {
	switch strings.ToLower(strings.TrimSpace(action)) {
	case "new_tab", "new-tab":
		return "new-tab"
	case "close_tab", "close-tab", "close":
		return "close-tab"
	case "activate_tab", "activate-tab", "select_tab", "select-tab":
		return "activate-tab"
	case "list_tabs", "list-tabs":
		return "list-tabs"
	case "get_state", "get-state":
		return "get-state"
	case "select_option", "select-option", "select":
		return "select-option"
	case "release_tab", "release-tab":
		return "release-tab"
	default:
		return strings.ToLower(strings.TrimSpace(action))
	}
}

func (m *Manager) rootConversationID(conv *Conversation) string {
	if conv == nil {
		return ""
	}
	m.mu.RLock()
	defer m.mu.RUnlock()
	cur := conv
	visited := make(map[string]bool)
	for cur != nil && !visited[cur.ID] {
		visited[cur.ID] = true
		if cur.ParentCascadeID == "" {
			return cur.ID
		}
		parent := m.convs[cur.ParentCascadeID]
		if parent == nil {
			return cur.ParentCascadeID
		}
		cur = parent
	}
	return conv.ID
}

// buildBrowserSubagentInstructions builds the live prompt for a browser subagent,
// incorporating any live BackendInstructions advertised by the connected Electron Hub window.
func (m *Manager) buildBrowserSubagentInstructions(conv *Conversation) string {
	base := officialBrowserSubagentPrompt
	rootID := m.rootConversationID(conv)
	var extra []string
	if m.cfg.BrowserBroker != nil {
		if instr, supportsScripts := m.cfg.BrowserBroker.BackendInstructions(rootID); strings.TrimSpace(instr) != "" {
			extra = append(extra, "Host browser instructions:\n"+strings.TrimSpace(instr))
			if !supportsScripts {
				extra = append(extra, "- Note: 'script' execution is currently disabled by the connected Hub window; use standard browser actions or 'batch'.")
			}
		}
	}
	_, convArtDir, rootArtDir := m.conversationArtifactDirs(conv)
	sandboxDir := ""
	if rootArtDir != "" {
		sandboxDir = filepath.Join(rootArtDir, "browser_sandbox")
	} else if convArtDir != "" {
		sandboxDir = filepath.Join(convArtDir, "browser_sandbox")
	}
	if sandboxDir != "" {
		extra = append(extra, fmt.Sprintf("Sandbox paths:\n- References (read_file allowed): %s\n- Downloads (read_file allowed): %s\n- Screenshots (read_file allowed): %s\n- Uploads (staged by caller, read_file denied): %s",
			filepath.Join(sandboxDir, "references"),
			filepath.Join(sandboxDir, "downloads"),
			filepath.Join(sandboxDir, "screenshots"),
			filepath.Join(sandboxDir, "uploads"),
		))
	}
	if len(extra) == 0 {
		return base
	}
	return base + "\n\n" + strings.Join(extra, "\n\n")
}

// handleWebviewBrowserTool executes one `webview_browser` tool call by dispatching to
// the connected Electron Hub window via BrowserBroker, tracking host-verified evidence
// (origins, blocked/declined sites, screenshots), enforcing cross-domain upload wipes,
// and returning the HUD + inline PNG screenshot to the model.
func (m *Manager) handleWebviewBrowserTool(ctx context.Context, conv *Conversation, args map[string]any) (localtools.ExecResult, error) {
	if m.cfg.BrowserBroker == nil {
		return localtools.ExecResult{}, errors.New("browser broker is not initialized")
	}
	rawAction := strings.TrimSpace(argString(args, "action", "Action"))
	if rawAction == "" {
		return localtools.ExecResult{}, errors.New("webview_browser requires an 'action' parameter")
	}
	hubAction := normalizeHubBrowserAction(rawAction)
	rootID := m.rootConversationID(conv)
	_, convArtDir, rootArtDir := m.conversationArtifactDirs(conv)

	// Normalize params passed to Electron Hub (also normalize nested batch step actions).
	params := make(map[string]any, len(args)+2)
	for k, v := range args {
		params[k] = v
	}
	params["action"] = hubAction
	if hubAction == "batch" {
		if rawSteps, ok := args["steps"].([]any); ok {
			normSteps := make([]any, 0, len(rawSteps))
			for _, item := range rawSteps {
				if stepMap, ok := item.(map[string]any); ok {
					cp := make(map[string]any, len(stepMap))
					for sk, sv := range stepMap {
						cp[sk] = sv
					}
					if sa, _ := cp["action"].(string); sa != "" {
						cp["action"] = normalizeHubBrowserAction(sa)
					}
					normSteps = append(normSteps, cp)
				} else {
					normSteps = append(normSteps, item)
				}
			}
			params["steps"] = normSteps
		}
	}

	res, err := m.cfg.BrowserBroker.Execute(ctx, conv.ID, rootID, hubAction, params)
	if err != nil {
		return localtools.ExecResult{}, err
	}

	parsed := parseBrowserResultJSON(res.ResultJSON)
	pageURL := firstNonEmpty(
		extractNestedString(parsed, "url"),
		extractNestedString(parsed, "result", "url"),
		extractNestedString(parsed, "result", "value", "url"),
		extractNestedString(parsed, "state", "url"),
		argString(args, "url"),
	)
	pageTitle := firstNonEmpty(
		extractNestedString(parsed, "title"),
		extractNestedString(parsed, "pageTitle"),
		extractNestedString(parsed, "result", "title"),
		extractNestedString(parsed, "result", "value", "title"),
		extractNestedString(parsed, "state", "title"),
	)
	pageID := firstNonEmpty(
		extractNestedString(parsed, "pageId"),
		extractNestedString(parsed, "tabId"),
		extractNestedString(parsed, "result", "pageId"),
		extractNestedString(parsed, "result", "tabId"),
		argString(args, "pageId", "tabId"),
	)
	errCode := strings.TrimSpace(firstNonEmpty(
		res.ErrorCode,
		extractNestedString(parsed, "errorCode"),
	))
	errMsg := strings.TrimSpace(firstNonEmpty(
		res.Error,
		extractNestedString(parsed, "errorMessage"),
		extractNestedString(parsed, "error"),
	))

	// Update host-verified facts for BROWSER_HOST_FACTS.
	hf := m.cfg.BrowserBroker.HostFactsFor(conv.ID)
	stepNum := 0
	if hf != nil {
		stepNum = hf.NextStep()
		if res.OK {
			if _, crossDomain := hf.RecordOrigin(pageURL); crossDomain {
				browser.WipeUploads(rootArtDir)
				browser.WipeUploads(convArtDir)
			}
		} else {
			upperCode := strings.ToUpper(errCode)
			switch {
			case strings.Contains(upperCode, "USER_TAKEOVER") || strings.Contains(upperCode, "DECLINED") || strings.Contains(upperCode, "DENIED"):
				hf.RecordDeclined(pageURL, errMsg)
			case strings.Contains(upperCode, "BLOCKED") ||
				strings.Contains(upperCode, "PAYMENT") ||
				strings.Contains(upperCode, "AUTH") ||
				strings.Contains(upperCode, "UNREACHABLE") ||
				strings.Contains(upperCode, "FORBIDDEN") ||
				strings.Contains(strings.ToUpper(errMsg), "BLOCKED"):
				hf.RecordBlocked(pageURL, firstNonEmpty(errCode, errMsg))
			}
		}
	}

	// Obtain screenshot PNG (inline bytes, base64 field in resultJson, or automatic follow-up capture).
	pngBytes := res.ScreenshotPNG
	if len(pngBytes) == 0 {
		pngBytes = extractScreenshotPNGFromResult(parsed)
	}
	if len(pngBytes) == 0 && res.OK &&
		hubAction != "capture" &&
		hubAction != "close-tab" &&
		hubAction != "release-tab" &&
		hubAction != "list-tabs" {
		capParams := map[string]any{"action": "capture"}
		if pageID != "" {
			capParams["pageId"] = pageID
		}
		if capRes, capErr := m.cfg.BrowserBroker.Execute(ctx, conv.ID, rootID, "capture", capParams); capErr == nil && capRes != nil {
			if len(capRes.ScreenshotPNG) > 0 {
				pngBytes = capRes.ScreenshotPNG
			} else {
				capParsed := parseBrowserResultJSON(capRes.ResultJSON)
				pngBytes = extractScreenshotPNGFromResult(capParsed)
				if pageURL == "" {
					pageURL = firstNonEmpty(
						extractNestedString(capParsed, "url"),
						extractNestedString(capParsed, "result", "url"),
					)
					if hf != nil && pageURL != "" {
						if _, crossDomain := hf.RecordOrigin(pageURL); crossDomain {
							browser.WipeUploads(rootArtDir)
							browser.WipeUploads(convArtDir)
						}
					}
				}
			}
		}
	}

	// Persist screenshot into browser_sandbox/screenshots/ and attach as inline PNG media.
	var savedShotPath string
	var media []localtools.MediaAttachment
	if len(pngBytes) > 0 {
		if err := localtools.ValidateBinaryMedia("image/png", pngBytes); err == nil {
			media = append(media, localtools.MediaAttachment{
				MIMEType: "image/png",
				Data:     pngBytes,
			})
			shotBase := rootArtDir
			if shotBase == "" {
				shotBase = convArtDir
			}
			if shotBase != "" {
				if sbRoot, serr := browser.ProvisionSandbox(shotBase); serr == nil {
					fname := fmt.Sprintf("step_%03d_%s.png", stepNum, sanitizeFileComponent(hubAction))
					dst := filepath.Join(sbRoot, "screenshots", fname)
					if os.WriteFile(dst, pngBytes, 0o644) == nil {
						savedShotPath = dst
						if hf != nil {
							hf.RecordScreenshot(dst)
						}
					}
				}
			}
		}
	}

	// Build concise, informative tool output containing HUD / result JSON / error details.
	var out strings.Builder
	if res.OK {
		fmt.Fprintf(&out, "Action %q succeeded.", hubAction)
	} else {
		if errCode != "" {
			fmt.Fprintf(&out, "Action %q failed [%s]: %s", hubAction, errCode, errMsg)
		} else {
			fmt.Fprintf(&out, "Action %q failed: %s", hubAction, firstNonEmpty(errMsg, "unknown browser error"))
		}
	}
	if pageID != "" {
		fmt.Fprintf(&out, "\nPage ID: %s", pageID)
	}
	if pageURL != "" {
		fmt.Fprintf(&out, "\nURL: %s", pageURL)
	}
	if pageTitle != "" {
		fmt.Fprintf(&out, "\nTitle: %s", pageTitle)
	}
	if savedShotPath != "" {
		fmt.Fprintf(&out, "\nScreenshot: %s", savedShotPath)
	}
	if obs := strings.TrimSpace(argString(args, "observations")); obs != "" {
		fmt.Fprintf(&out, "\nObservations recorded: %s", obs)
	}
	if hudText := extractHUDText(parsed); hudText != "" {
		fmt.Fprintf(&out, "\n\n%s", hudText)
	} else if sanitized := sanitizeBrowserResultForModel(parsed, res.ResultJSON); sanitized != "" {
		fmt.Fprintf(&out, "\n\nResult:\n%s", sanitized)
	}

	return localtools.ExecResult{
		Output:  out.String(),
		IsError: !res.OK,
		Media:   media,
	}, nil
}

// emitBrowserHostFacts wipes browser_sandbox/uploads/ and delivers the hidden
// BROWSER_HOST_FACTS system message to a browser subagent's parent conversation.
func (m *Manager) emitBrowserHostFacts(conv *Conversation) {
	if conv == nil {
		return
	}
	m.mu.RLock()
	isBrowser := conv.SubagentPolicy != nil && conv.SubagentPolicy.BrowserSubagent
	parentID := conv.ParentCascadeID
	m.mu.RUnlock()
	if !isBrowser {
		return
	}
	_, convArtDir, rootArtDir := m.conversationArtifactDirs(conv)
	browser.WipeUploads(rootArtDir)
	browser.WipeUploads(convArtDir)

	if parentID == "" || m.cfg.BrowserBroker == nil {
		return
	}
	summary := m.cfg.BrowserBroker.ConsumeHostFacts(conv.ID)
	if strings.TrimSpace(summary) == "" {
		return
	}
	_ = m.SendUserCascadeMessageWithOptions(context.Background(), parentID, SendMessageOptions{
		UserText:             summary,
		ModelPrompt:          summary,
		DeliveryStrategy:     cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_NEXT_INVOCATION,
		Sender:               "system",
		IsSystemMessage:      true,
		SystemSenderTitle:    "BROWSER_HOST_FACTS",
		SystemSenderSubtitle: "browser_host_facts",
		SystemDisplayTitle:   "Browser Host Facts",
	})
}

func parseBrowserResultJSON(raw string) map[string]any {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return nil
	}
	var m map[string]any
	if json.Unmarshal([]byte(raw), &m) == nil {
		return m
	}
	return nil
}

func extractNestedString(m map[string]any, keys ...string) string {
	if m == nil || len(keys) == 0 {
		return ""
	}
	var cur any = m
	for _, k := range keys {
		obj, ok := cur.(map[string]any)
		if !ok {
			return ""
		}
		cur = obj[k]
	}
	s, _ := cur.(string)
	return strings.TrimSpace(s)
}

func extractScreenshotPNGFromResult(m map[string]any) []byte {
	if m == nil {
		return nil
	}
	candidates := []string{
		extractNestedString(m, "screenshotBase64"),
		extractNestedString(m, "screenshotPng"),
		extractNestedString(m, "screenshot"),
		extractNestedString(m, "dataUrl"),
		extractNestedString(m, "imageBase64"),
		extractNestedString(m, "result", "screenshotBase64"),
		extractNestedString(m, "result", "screenshot"),
		extractNestedString(m, "result", "dataUrl"),
		extractNestedString(m, "result", "value", "screenshotBase64"),
		extractNestedString(m, "result", "value", "dataUrl"),
		extractNestedString(m, "result", "value", "data"),
	}
	for _, c := range candidates {
		if c == "" {
			continue
		}
		if idx := strings.Index(c, "base64,"); idx >= 0 {
			c = c[idx+len("base64,"):]
		}
		if decoded, err := base64.StdEncoding.DecodeString(strings.TrimSpace(c)); err == nil && len(decoded) > 8 {
			if localtools.ValidateBinaryMedia("image/png", decoded) == nil {
				return decoded
			}
		}
	}
	return nil
}

func extractHUDText(m map[string]any) string {
	if m == nil {
		return ""
	}
	for _, path := range [][]string{
		{"hud"},
		{"snapshot"},
		{"domHud"},
		{"auxiliaryHud"},
		{"result", "hud"},
		{"result", "snapshot"},
		{"result", "value", "hud"},
		{"result", "value", "snapshot"},
		{"result", "value", "text"},
	} {
		if s := extractNestedString(m, path...); s != "" {
			return s
		}
	}
	return ""
}

// sanitizeBrowserResultForModel strips giant base64 image payloads before placing JSON into text output.
func sanitizeBrowserResultForModel(m map[string]any, raw string) string {
	if m == nil {
		if len(raw) > 8000 {
			return raw[:8000] + "\n... (truncated)"
		}
		return strings.TrimSpace(raw)
	}
	cleaned := stripLargeBase64Fields(m)
	b, err := json.MarshalIndent(cleaned, "", "  ")
	if err != nil {
		return ""
	}
	s := string(b)
	if len(s) > 8000 {
		s = s[:8000] + "\n... (truncated)"
	}
	return s
}

func stripLargeBase64Fields(v any) any {
	switch x := v.(type) {
	case map[string]any:
		out := make(map[string]any, len(x))
		for k, val := range x {
			lk := strings.ToLower(k)
			if s, ok := val.(string); ok && len(s) > 256 &&
				(strings.Contains(lk, "screenshot") || strings.Contains(lk, "dataurl") || strings.Contains(lk, "base64") || strings.HasPrefix(s, "data:image/")) {
				out[k] = fmt.Sprintf("<omitted image bytes (%d chars)>", len(s))
				continue
			}
			out[k] = stripLargeBase64Fields(val)
		}
		return out
	case []any:
		out := make([]any, len(x))
		for i, item := range x {
			out[i] = stripLargeBase64Fields(item)
		}
		return out
	default:
		return v
	}
}

func sanitizeFileComponent(s string) string {
	var sb strings.Builder
	for _, r := range s {
		if (r >= 'a' && r <= 'z') || (r >= 'A' && r <= 'Z') || (r >= '0' && r <= '9') || r == '-' || r == '_' {
			sb.WriteRune(r)
		}
	}
	if sb.Len() == 0 {
		return "action"
	}
	return sb.String()
}

func firstNonEmpty(vals ...string) string {
	for _, v := range vals {
		if strings.TrimSpace(v) != "" {
			return strings.TrimSpace(v)
		}
	}
	return ""
}

// SkipBrowserSubagent cancels any active browser subagent associated with cascadeID
// (either cascadeID itself if it is a browser subagent, or its direct browser child subagents).
func (m *Manager) SkipBrowserSubagent(cascadeID string) int {
	if cascadeID == "" {
		return 0
	}
	m.mu.RLock()
	var targets []string
	if c := m.convs[cascadeID]; c != nil {
		if c.SubagentPolicy != nil && c.SubagentPolicy.BrowserSubagent {
			targets = append(targets, c.ID)
		}
		for _, rec := range c.DirectSubagents {
			if rec.Killed {
				continue
			}
			child := m.convs[rec.ConversationID]
			if child != nil && !child.Killed && child.SubagentPolicy != nil && child.SubagentPolicy.BrowserSubagent {
				targets = append(targets, child.ID)
			}
		}
	}
	m.mu.RUnlock()
	for _, id := range targets {
		m.CancelCascadeInvocationWithNotify(id, true)
	}
	return len(targets)
}

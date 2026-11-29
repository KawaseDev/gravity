package language_server

import (
	"context"
	"encoding/base64"
	"encoding/json"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"time"

	"connectrpc.com/connect"
	"google.golang.org/protobuf/types/known/timestamppb"

	"lsrestored/cortex/browser"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
)

func (s *Server) ensureBrowserBroker() *browser.Broker {
	if s.rt == nil {
		return nil
	}
	return s.rt.browserBroker
}

// handleSubscribeToAgentBrowserRequests implements the server-streaming RPC that Electron Hub
// windows connect to so the backend browser subagent and browser RPCs can drive the webview.
func (s *Server) handleSubscribeToAgentBrowserRequests(w http.ResponseWriter, r *http.Request, rawBody []byte, wp wireProtocol) {
	broker := s.ensureBrowserBroker()
	if broker == nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeFailedPrecondition, errBrowserUnavailable))
		return
	}
	creq, err := unmarshalProtoReq[lspb.SubscribeToAgentBrowserRequestsRequest, *lspb.SubscribeToAgentBrowserRequestsRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	sub, unsub := broker.Subscribe(creq.Msg)
	defer unsub()

	sw := startStream(w, wp)
	for {
		select {
		case wireReq, ok := <-sub.SendCh:
			if !ok {
				sw.end()
				return
			}
			if err := sw.sendProto(&lspb.SubscribeToAgentBrowserRequestsResponse{
				Request: wireReq,
			}); err != nil {
				return
			}
		case <-r.Context().Done():
			sw.end()
			return
		}
	}
}

func (s *Server) handleUpdateAgentBrowserSubscription(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	broker := s.ensureBrowserBroker()
	creq, err := unmarshalProtoReq[lspb.UpdateAgentBrowserSubscriptionRequest, *lspb.UpdateAgentBrowserSubscriptionRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	if broker != nil {
		broker.UpdateSubscription(creq.Msg)
	}
	writeUnaryProto(w, wp, &lspb.UpdateAgentBrowserSubscriptionResponse{})
}

func (s *Server) handleFulfillAgentBrowserRequest(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	broker := s.ensureBrowserBroker()
	creq, err := unmarshalProtoReq[lspb.FulfillAgentBrowserRequestRequest, *lspb.FulfillAgentBrowserRequestRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	if broker != nil && creq.Msg.GetResponse() != nil {
		if ferr := broker.Fulfill(creq.Msg.GetResponse()); ferr != nil {
			writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, ferr))
			return
		}
	}
	writeUnaryProto(w, wp, &lspb.FulfillAgentBrowserRequestResponse{})
}

func (s *Server) handleSetBrowserOpenConversation(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.SetBrowserOpenConversationRequest, *lspb.SetBrowserOpenConversationRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	if broker := s.ensureBrowserBroker(); broker != nil {
		broker.SetOpenConversation(creq.Msg.GetCascadeId())
	}
	writeUnaryProto(w, wp, &lspb.SetBrowserOpenConversationResponse{})
}

func (s *Server) handleSkipBrowserSubagent(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.SkipBrowserSubagentRequest, *lspb.SkipBrowserSubagentRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	if s.rt != nil && s.rt.cascade != nil {
		s.rt.cascade.SkipBrowserSubagent(creq.Msg.GetCascadeId())
	}
	writeUnaryProto(w, wp, &lspb.SkipBrowserSubagentResponse{})
}

func (s *Server) handleListPages(ctx context.Context, w http.ResponseWriter, wp wireProtocol) {
	broker := s.ensureBrowserBroker()
	resp := &lspb.ListPagesResponse{}
	if broker != nil && broker.HasConnectedWindow() {
		qctx, cancel := context.WithTimeout(ctx, 10*time.Second)
		defer cancel()
		rootID := broker.OpenConversation()
		if res, err := broker.Execute(qctx, rootID, rootID, "list-tabs", map[string]any{"action": "list-tabs"}); err == nil && res != nil && res.OK {
			resp.Pages = parseBrowserPagesFromResultJSON(res.ResultJSON)
		}
	}
	writeUnaryProto(w, wp, resp)
}

func (s *Server) handleFocusUserPage(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.FocusUserPageRequest, *lspb.FocusUserPageRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	if broker := s.ensureBrowserBroker(); broker != nil && broker.HasConnectedWindow() && creq.Msg.GetPageId() != "" {
		qctx, cancel := context.WithTimeout(ctx, 10*time.Second)
		defer cancel()
		rootID := broker.OpenConversation()
		_, _ = broker.Execute(qctx, rootID, rootID, "activate-tab", map[string]any{
			"action": "activate-tab",
			"pageId": creq.Msg.GetPageId(),
		})
	}
	writeUnaryProto(w, wp, &lspb.FocusUserPageResponse{})
}

func (s *Server) handleOpenUrl(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.OpenUrlRequest, *lspb.OpenUrlRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	targetURL := strings.TrimSpace(creq.Msg.GetUrl())
	if targetURL != "" {
		if broker := s.ensureBrowserBroker(); broker != nil && broker.HasConnectedWindow() {
			qctx, cancel := context.WithTimeout(ctx, 15*time.Second)
			defer cancel()
			rootID := broker.OpenConversation()
			_, _ = broker.Execute(qctx, rootID, rootID, "open", map[string]any{
				"action": "open",
				"url":    targetURL,
			})
		}
	}
	writeUnaryProto(w, wp, &lspb.OpenUrlResponse{})
}

func (s *Server) handleCaptureScreenshot(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.CaptureScreenshotRequest, *lspb.CaptureScreenshotRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	resp := &lspb.CaptureScreenshotResponse{}
	if broker := s.ensureBrowserBroker(); broker != nil && broker.HasConnectedWindow() {
		qctx, cancel := context.WithTimeout(ctx, 15*time.Second)
		defer cancel()
		rootID := broker.OpenConversation()
		params := map[string]any{"action": "capture"}
		if pid := strings.TrimSpace(creq.Msg.GetPageId()); pid != "" {
			params["pageId"] = pid
		}
		if res, err := broker.Execute(qctx, rootID, rootID, "capture", params); err == nil && res != nil && res.OK {
			pngBytes := res.ScreenshotPNG
			if len(pngBytes) == 0 {
				pngBytes = extractBase64PNGFromJSON(res.ResultJSON)
			}
			if len(pngBytes) > 0 {
				resp.Screenshot = &commonpb.ImageData{
					Base64Data: base64.StdEncoding.EncodeToString(pngBytes),
					MimeType:   "image/png",
				}
				resp.MediaScreenshot = &commonpb.Media{
					MimeType: "image/png",
					Payload:  &commonpb.Media_InlineData{InlineData: pngBytes},
				}
			}
		}
	}
	writeUnaryProto(w, wp, resp)
}

func (s *Server) handleCaptureConsoleLogs(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.CaptureConsoleLogsRequest, *lspb.CaptureConsoleLogsRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	item := &commonpb.ConsoleLogScopeItem{}
	if broker := s.ensureBrowserBroker(); broker != nil && broker.HasConnectedWindow() {
		qctx, cancel := context.WithTimeout(ctx, 10*time.Second)
		defer cancel()
		rootID := broker.OpenConversation()
		params := map[string]any{"action": "get-state"}
		if pid := strings.TrimSpace(creq.Msg.GetPageId()); pid != "" {
			params["pageId"] = pid
		}
		if res, err := broker.Execute(qctx, rootID, rootID, "get-state", params); err == nil && res != nil && res.OK {
			item.Lines = parseConsoleLogsFromJSON(res.ResultJSON)
		}
	}
	writeUnaryProto(w, wp, &lspb.CaptureConsoleLogsResponse{ConsoleLogs: item})
}

func (s *Server) handleCheckDevToolsActivePort(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	_, err := unmarshalProtoReq[lspb.CheckDevToolsActivePortRequest, *lspb.CheckDevToolsActivePortRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	exists := false
	if broker := s.ensureBrowserBroker(); broker != nil && broker.HasConnectedWindow() {
		exists = true
	}
	if !exists && s.rt != nil && s.rt.resolvedAppDataDir != "" {
		candidates := []string{
			filepath.Join(s.rt.resolvedAppDataDir, "browser_profile", "DevToolsActivePort"),
			filepath.Join(s.rt.resolvedAppDataDir, "chrome_profile", "DevToolsActivePort"),
		}
		for _, p := range candidates {
			if st, serr := os.Stat(p); serr == nil && !st.IsDir() {
				exists = true
				break
			}
		}
	}
	writeUnaryProto(w, wp, &lspb.CheckDevToolsActivePortResponse{Exists: exists})
}

func (s *Server) handleScreenRecording(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.HandleScreenRecordingRequest, *lspb.HandleScreenRecordingRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	resp := &lspb.HandleScreenRecordingResponse{}
	cid := strings.TrimSpace(creq.Msg.GetCascadeId())
	if cid != "" && s.rt != nil && s.rt.resolvedAppDataDir != "" {
		sbDir := filepath.Join(s.rt.resolvedAppDataDir, "brain", cid, "browser_sandbox")
		for _, sub := range []string{"recordings", "downloads", ""} {
			dir := sbDir
			if sub != "" {
				dir = filepath.Join(sbDir, sub)
			}
			entries, derr := os.ReadDir(dir)
			if derr != nil {
				continue
			}
			var newestPath string
			var newestMod time.Time
			for _, e := range entries {
				if e.IsDir() {
					continue
				}
				ext := strings.ToLower(filepath.Ext(e.Name()))
				if ext != ".webm" && ext != ".mp4" {
					continue
				}
				if info, ierr := e.Info(); ierr == nil && info.ModTime().After(newestMod) {
					newestMod = info.ModTime()
					newestPath = filepath.Join(dir, e.Name())
				}
			}
			if newestPath != "" {
				if data, rerr := os.ReadFile(newestPath); rerr == nil {
					resp.VideoData = data
					break
				}
			}
		}
	}
	writeUnaryProto(w, wp, resp)
}

var errBrowserUnavailable = connect.NewError(connect.CodeFailedPrecondition, os.ErrNotExist)

func parseBrowserPagesFromResultJSON(raw string) []*commonpb.BrowserPageMetadata {
	var parsed map[string]any
	if json.Unmarshal([]byte(raw), &parsed) != nil {
		return nil
	}
	var rawTabs []any
	if arr, ok := parsed["tabs"].([]any); ok {
		rawTabs = arr
	} else if arr, ok := parsed["pages"].([]any); ok {
		rawTabs = arr
	} else if resObj, ok := parsed["result"].(map[string]any); ok {
		if arr, ok := resObj["tabs"].([]any); ok {
			rawTabs = arr
		} else if valObj, ok := resObj["value"].(map[string]any); ok {
			if arr, ok := valObj["tabs"].([]any); ok {
				rawTabs = arr
			}
		}
	}
	var out []*commonpb.BrowserPageMetadata
	for _, item := range rawTabs {
		m, ok := item.(map[string]any)
		if !ok {
			continue
		}
		pid, _ := m["pageId"].(string)
		if pid == "" {
			pid, _ = m["tabId"].(string)
		}
		u, _ := m["url"].(string)
		title, _ := m["title"].(string)
		if title == "" {
			title, _ = m["pageTitle"].(string)
		}
		fav, _ := m["faviconUrl"].(string)
		out = append(out, &commonpb.BrowserPageMetadata{
			Url:             u,
			PageId:          pid,
			PageTitle:       title,
			FaviconUrl:      fav,
			LastVisitedTime: timestamppb.Now(),
		})
	}
	return out
}

func extractBase64PNGFromJSON(raw string) []byte {
	var m map[string]any
	if json.Unmarshal([]byte(raw), &m) != nil {
		return nil
	}
	check := func(v any) []byte {
		s, _ := v.(string)
		if s == "" {
			return nil
		}
		if idx := strings.Index(s, "base64,"); idx >= 0 {
			s = s[idx+len("base64,"):]
		}
		b, err := base64.StdEncoding.DecodeString(strings.TrimSpace(s))
		if err != nil || len(b) < 8 {
			return nil
		}
		return b
	}
	for _, k := range []string{"screenshotBase64", "screenshotPng", "screenshot", "dataUrl"} {
		if b := check(m[k]); b != nil {
			return b
		}
	}
	if res, ok := m["result"].(map[string]any); ok {
		for _, k := range []string{"screenshotBase64", "screenshot", "dataUrl"} {
			if b := check(res[k]); b != nil {
				return b
			}
		}
		if val, ok := res["value"].(map[string]any); ok {
			for _, k := range []string{"screenshotBase64", "screenshot", "dataUrl", "data"} {
				if b := check(val[k]); b != nil {
					return b
				}
			}
		}
	}
	return nil
}

func parseConsoleLogsFromJSON(raw string) []*commonpb.ConsoleLogLine {
	var parsed map[string]any
	if json.Unmarshal([]byte(raw), &parsed) != nil {
		return nil
	}
	var rawLogs []any
	for _, key := range []string{"consoleLogs", "consoleErrors", "logs"} {
		if arr, ok := parsed[key].([]any); ok {
			rawLogs = append(rawLogs, arr...)
		}
	}
	if res, ok := parsed["result"].(map[string]any); ok {
		for _, key := range []string{"consoleLogs", "consoleErrors", "logs"} {
			if arr, ok := res[key].([]any); ok {
				rawLogs = append(rawLogs, arr...)
			}
		}
	}
	var out []*commonpb.ConsoleLogLine
	for _, item := range rawLogs {
		switch v := item.(type) {
		case string:
			out = append(out, &commonpb.ConsoleLogLine{
				TimestampStr: time.Now().UTC().Format(time.RFC3339),
				Type:         "log",
				Output:       v,
			})
		case map[string]any:
			ts, _ := v["timestamp"].(string)
			if ts == "" {
				ts = time.Now().UTC().Format(time.RFC3339)
			}
			typ, _ := v["type"].(string)
			if typ == "" {
				typ, _ = v["level"].(string)
			}
			if typ == "" {
				typ = "log"
			}
			msg, _ := v["output"].(string)
			if msg == "" {
				msg, _ = v["message"].(string)
			}
			if msg == "" {
				msg, _ = v["text"].(string)
			}
			loc, _ := v["location"].(string)
			out = append(out, &commonpb.ConsoleLogLine{
				TimestampStr: ts,
				Type:         typ,
				Output:       msg,
				Location:     loc,
			})
		}
	}
	return out
}

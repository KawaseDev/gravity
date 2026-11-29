package language_server

import (
	"bytes"
	"context"
	"encoding/binary"
	"encoding/json"
	"image"
	"image/color"
	"image/png"
	"io"
	"net/http"
	"runtime"
	"strings"
	"testing"
	"time"

	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
)

func makeTinyPNG(t *testing.T) []byte {
	t.Helper()
	img := image.NewRGBA(image.Rect(0, 0, 2, 2))
	img.Set(0, 0, color.RGBA{R: 255, A: 255})
	var buf bytes.Buffer
	if err := png.Encode(&buf, img); err != nil {
		t.Fatal(err)
	}
	return buf.Bytes()
}

func TestInteractivePTYTerminalRPCs(t *testing.T) {
	ws := t.TempDir()
	_, baseURL, csrf := startFeatureTestServer(t, ws)

	// 1. ValidateTerminalSetupScript
	valResp := callProtoEndpoint[lspb.ValidateTerminalSetupScriptResponse](
		t, baseURL, csrf, "ValidateTerminalSetupScript",
		&lspb.ValidateTerminalSetupScriptRequest{
			SetupCommand: "echo SETUP_VALID_OK",
			Cwd:          ws,
		},
	)
	if valResp.GetExitCode() != 0 || !strings.Contains(string(valResp.GetOutput()), "SETUP_VALID_OK") {
		t.Fatalf("ValidateTerminalSetupScript unexpected result: exit=%d out=%q", valResp.GetExitCode(), string(valResp.GetOutput()))
	}

	// 2. CreateTerminal
	createResp := callProtoEndpoint[lspb.CreateTerminalResponse](
		t, baseURL, csrf, "CreateTerminal",
		&lspb.CreateTerminalRequest{
			WorkspaceUri: pathToFileURI(ws),
		},
	)
	termID := createResp.GetTerminal().GetTerminalId()
	if termID == "" {
		t.Fatal("CreateTerminal returned empty terminalId")
	}

	// 3. ListTerminals
	listResp := callProtoEndpoint[lspb.ListTerminalsResponse](
		t, baseURL, csrf, "ListTerminals",
		&lspb.ListTerminalsRequest{},
	)
	found := false
	for _, info := range listResp.GetTerminals() {
		if info.GetTerminalId() == termID {
			found = true
			break
		}
	}
	if !found {
		t.Fatalf("ListTerminals did not include created terminal %q", termID)
	}

	// 4. Open StreamTerminalOutput and send interactive input + resize
	streamCtx, streamCancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer streamCancel()
	reqBytes, _ := pjsonMarshal.Marshal(&lspb.StreamTerminalOutputRequest{
		TerminalId: termID,
	})
	hreq, _ := http.NewRequestWithContext(
		streamCtx, http.MethodPost,
		baseURL+"/exa.language_server_pb.LanguageServerService/StreamTerminalOutput",
		bytes.NewReader(encodeEnvelope(reqBytes, 0x00)),
	)
	hreq.Header.Set("Content-Type", "application/connect+json")
	hreq.Header.Set("X-Codeium-Csrf-Token", csrf)
	hresp, err := http.DefaultClient.Do(hreq)
	if err != nil {
		t.Fatalf("StreamTerminalOutput failed: %v", err)
	}
	defer hresp.Body.Close()

	// Resize first
	_ = callProtoEndpoint[lspb.SendTerminalInputResponse](
		t, baseURL, csrf, "SendTerminalInput",
		&lspb.SendTerminalInputRequest{
			TerminalId: termID,
			Action: &lspb.SendTerminalInputRequest_Resize{
				Resize: &lspb.TerminalSize{Cols: 120, Rows: 36},
			},
		},
	)

	// Send input with inputStreamId + inputOffset
	payload := []byte("echo PTY_MARKER_9911\r\n")
	inResp := callProtoEndpoint[lspb.SendTerminalInputResponse](
		t, baseURL, csrf, "SendTerminalInput",
		&lspb.SendTerminalInputRequest{
			TerminalId:    termID,
			InputStreamId: "stream-1",
			InputOffset:   0,
			Action:        &lspb.SendTerminalInputRequest_Input{Input: payload},
		},
	)
	if inResp.GetAckedOffset() != int64(len(payload)) {
		t.Fatalf("expected ackedOffset=%d, got %d", len(payload), inResp.GetAckedOffset())
	}

	// Read frames until we see PTY_MARKER_9911
	var collected strings.Builder
	matched := false
	for !matched {
		var hdr [5]byte
		if _, err := io.ReadFull(hresp.Body, hdr[:]); err != nil {
			break
		}
		n := binary.BigEndian.Uint32(hdr[1:5])
		buf := make([]byte, n)
		if _, err := io.ReadFull(hresp.Body, buf); err != nil {
			break
		}
		if hdr[0]&0x02 != 0 {
			break
		}
		var chunk lspb.StreamTerminalOutputResponse
		if pjsonUnmarshal.Unmarshal(buf, &chunk) == nil {
			if out := chunk.GetOutput(); len(out) > 0 {
				collected.Write(out)
				if strings.Contains(collected.String(), "PTY_MARKER_9911") {
					matched = true
				}
			}
		}
	}
	streamCancel()
	if !matched {
		t.Fatalf("expected StreamTerminalOutput to echo PTY_MARKER_9911, got: %q", collected.String())
	}

	// 5. CloseTerminal
	_ = callProtoEndpoint[lspb.CloseTerminalResponse](
		t, baseURL, csrf, "CloseTerminal",
		&lspb.CloseTerminalRequest{TerminalId: termID},
	)

	// 6. RunCommand RPC
	cmdName := "cmd.exe"
	cmdArgs := []string{"/C", "echo RUNCMD_OK_42"}
	if runtime.GOOS != "windows" {
		cmdName = "/bin/sh"
		cmdArgs = []string{"-c", "echo RUNCMD_OK_42"}
	}
	rcResp := callProtoEndpoint[lspb.RunCommandResponse](
		t, baseURL, csrf, "RunCommand",
		&lspb.RunCommandRequest{
			Command: cmdName,
			Args:    cmdArgs,
			Cwd:     ws,
		},
	)
	if rcResp.GetExitCode() != 0 || !strings.Contains(rcResp.GetStdout(), "RUNCMD_OK_42") {
		t.Fatalf("RunCommand unexpected response: exit=%d stdout=%q stderr=%q", rcResp.GetExitCode(), rcResp.GetStdout(), rcResp.GetStderr())
	}
}

func TestBrowserBridgeRPCsAndActuatorFallback(t *testing.T) {
	ws := t.TempDir()
	_, baseURL, csrf := startFeatureTestServer(t, ws)
	pngBytes := makeTinyPNG(t)

	// 1. ActuatorService returns Connect CodeUnimplemented so Electron Hub falls back immediately.
	actReq, _ := http.NewRequest(http.MethodPost, baseURL+"/exa.actuator_pb.ActuatorService/Connect", bytes.NewReader(encodeEnvelope([]byte("{}"), 0x00)))
	actReq.Header.Set("Content-Type", "application/connect+json")
	actReq.Header.Set("X-Codeium-Csrf-Token", csrf)
	actResp, err := http.DefaultClient.Do(actReq)
	if err != nil {
		t.Fatalf("ActuatorService req: %v", err)
	}
	actBody, _ := io.ReadAll(actResp.Body)
	_ = actResp.Body.Close()
	if !strings.Contains(string(actBody), "unimplemented") {
		t.Fatalf("expected unimplemented Connect stream error for ActuatorService, got %q", string(actBody))
	}

	// 2. CheckDevToolsActivePort is false before any Hub window connects
	devBefore := callProtoEndpoint[lspb.CheckDevToolsActivePortResponse](
		t, baseURL, csrf, "CheckDevToolsActivePort",
		&lspb.CheckDevToolsActivePortRequest{CascadeId: "c1"},
	)
	if devBefore.GetExists() {
		t.Fatal("expected CheckDevToolsActivePort=false before any browser window subscribes")
	}

	// 3. Subscribe a mock Hub window over SubscribeToAgentBrowserRequests
	subCtx, subCancel := context.WithTimeout(context.Background(), 8*time.Second)
	defer subCancel()
	subReqBytes, _ := pjsonMarshal.Marshal(&lspb.SubscribeToAgentBrowserRequestsRequest{
		WindowId:        "hub-win-rpc",
		Surface:         "hub",
		SupportsScripts: true,
	})
	hreq, _ := http.NewRequestWithContext(
		subCtx, http.MethodPost,
		baseURL+"/exa.language_server_pb.LanguageServerService/SubscribeToAgentBrowserRequests",
		bytes.NewReader(encodeEnvelope(subReqBytes, 0x00)),
	)
	hreq.Header.Set("Content-Type", "application/connect+json")
	hreq.Header.Set("X-Codeium-Csrf-Token", csrf)
	hresp, err := http.DefaultClient.Do(hreq)
	if err != nil {
		t.Fatalf("SubscribeToAgentBrowserRequests: %v", err)
	}
	defer hresp.Body.Close()

	// Goroutine fulfills incoming AgentBrowserWireRequests over FulfillAgentBrowserRequest
	go func() {
		for {
			var hdr [5]byte
			if _, err := io.ReadFull(hresp.Body, hdr[:]); err != nil {
				return
			}
			n := binary.BigEndian.Uint32(hdr[1:5])
			buf := make([]byte, n)
			if _, err := io.ReadFull(hresp.Body, buf); err != nil {
				return
			}
			if hdr[0]&0x02 != 0 {
				return
			}
			var msg lspb.SubscribeToAgentBrowserRequestsResponse
			if pjsonUnmarshal.Unmarshal(buf, &msg) != nil || msg.GetRequest() == nil {
				continue
			}
			wreq := msg.GetRequest()
			var resJSON string
			var shot []byte
			switch wreq.GetAction() {
			case "list-tabs":
				b, _ := json.Marshal(map[string]any{
					"ok": true,
					"tabs": []map[string]any{{
						"pageId":    "page-42",
						"url":       "https://antigravity.google",
						"pageTitle": "Antigravity",
					}},
				})
				resJSON = string(b)
			case "capture":
				resJSON = `{"ok":true}`
				shot = pngBytes
			default:
				resJSON = `{"ok":true}`
			}
			fulfillReq := &lspb.FulfillAgentBrowserRequestRequest{
				Response: &lspb.AgentBrowserWireResponse{
					RequestId:     wreq.GetRequestId(),
					Ok:            true,
					ResultJson:    resJSON,
					WindowId:      "hub-win-rpc",
					ScreenshotPng: shot,
				},
			}
			body, _ := pjsonMarshal.Marshal(fulfillReq)
			fReq, _ := http.NewRequest(http.MethodPost, baseURL+"/exa.language_server_pb.LanguageServerService/FulfillAgentBrowserRequest", bytes.NewReader(body))
			fReq.Header.Set("Content-Type", "application/json")
			fReq.Header.Set("X-Codeium-Csrf-Token", csrf)
			if fResp, err := http.DefaultClient.Do(fReq); err == nil {
				_ = fResp.Body.Close()
			}
		}
	}()

	time.Sleep(100 * time.Millisecond)

	// 4. UpdateAgentBrowserSubscription + SetBrowserOpenConversation + CheckDevToolsActivePort
	_ = callProtoEndpoint[lspb.UpdateAgentBrowserSubscriptionResponse](
		t, baseURL, csrf, "UpdateAgentBrowserSubscription",
		&lspb.UpdateAgentBrowserSubscriptionRequest{
			WindowId:                    "hub-win-rpc",
			DisplayedRootConversationId: "conv-browser-1",
			SupportsScripts:             true,
		},
	)
	_ = callProtoEndpoint[lspb.SetBrowserOpenConversationResponse](
		t, baseURL, csrf, "SetBrowserOpenConversation",
		&lspb.SetBrowserOpenConversationRequest{CascadeId: "conv-browser-1"},
	)
	devAfter := callProtoEndpoint[lspb.CheckDevToolsActivePortResponse](
		t, baseURL, csrf, "CheckDevToolsActivePort",
		&lspb.CheckDevToolsActivePortRequest{CascadeId: "conv-browser-1"},
	)
	if !devAfter.GetExists() {
		t.Fatal("expected CheckDevToolsActivePort=true while Hub browser window is connected")
	}

	// 5. ListPages returns mock Hub tab
	pages := callProtoEndpoint[lspb.ListPagesResponse](
		t, baseURL, csrf, "ListPages",
		&lspb.ListPagesRequest{},
	)
	if len(pages.GetPages()) != 1 || pages.GetPages()[0].GetPageId() != "page-42" {
		t.Fatalf("ListPages returned unexpected pages: %+v", pages.GetPages())
	}

	// 6. CaptureScreenshot returns inline PNG media + legacy ImageData
	capResp := callProtoEndpoint[lspb.CaptureScreenshotResponse](
		t, baseURL, csrf, "CaptureScreenshot",
		&lspb.CaptureScreenshotRequest{PageId: "page-42"},
	)
	if capResp.GetMediaScreenshot().GetMimeType() != "image/png" || !bytes.Equal(capResp.GetMediaScreenshot().GetInlineData(), pngBytes) {
		t.Fatalf("CaptureScreenshot missing inline PNG media: %+v", capResp.GetMediaScreenshot())
	}

	// 7. Mendel flags include default browser webview enablement flags
	flagsResp := callProtoEndpoint[lspb.GetMendelFlagsResponse](
		t, baseURL, csrf, "GetMendelFlags",
		&lspb.GetMendelFlagsRequest{},
	)
	flagSet := make(map[string]bool)
	for _, e := range flagsResp.GetExperimentConfig().GetExperiments() {
		flagSet[e.GetKeyString()] = true
	}
	for _, want := range []string{"enable-hub-builtin-browser", "enable-browser-subagent-webview"} {
		if !flagSet[want] {
			t.Fatalf("expected default Mendel flag %q to be enabled", want)
		}
	}

	// 8. ListBackgroundTasks RPC returns valid response
	bgResp := callProtoEndpoint[lspb.ListBackgroundTasksResponse](
		t, baseURL, csrf, "ListBackgroundTasks",
		&lspb.ListBackgroundTasksRequest{},
	)
	if bgResp == nil {
		t.Fatal("expected non-nil ListBackgroundTasksResponse")
	}
	_ = commonpb.Model_MODEL_UNSPECIFIED
}

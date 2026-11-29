package engine

import (
	"bytes"
	"context"
	"encoding/json"
	"image"
	"image/color"
	"image/png"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"testing"
	"time"

	"lsrestored/cortex/browser"
	"lsrestored/cortex/localtools"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/modelapiinterface"
)

func makeTestPNGBytes(t *testing.T) []byte {
	t.Helper()
	img := image.NewRGBA(image.Rect(0, 0, 8, 8))
	for y := 0; y < 8; y++ {
		for x := 0; x < 8; x++ {
			img.Set(x, y, color.RGBA{R: 0x1A, G: 0x73, B: 0xE8, A: 0xFF})
		}
	}
	var buf bytes.Buffer
	if err := png.Encode(&buf, img); err != nil {
		t.Fatalf("png.Encode: %v", err)
	}
	return buf.Bytes()
}

func TestMultimodalReadFileAttachedToToolMessage(t *testing.T) {
	ws := t.TempDir()
	pngBytes := makeTestPNGBytes(t)
	imgPath := filepath.Join(ws, "diagram.png")
	if err := os.WriteFile(imgPath, pngBytes, 0o644); err != nil {
		t.Fatal(err)
	}

	var mu sync.Mutex
	turn := 0
	var sawInlineImage bool

	fakeAPI := &scriptedModelAPI{
		respond: func(req *modelapiinterface.ModelRequest) []*modelapiinterface.ModelResponseChunk {
			if req.RequestType != "agent" {
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Image Test"}}
			}
			mu.Lock()
			turn++
			cur := turn
			mu.Unlock()
			if cur == 1 {
				args, _ := json.Marshal(map[string]any{"Path": imgPath})
				return []*modelapiinterface.ModelResponseChunk{{
					DeltaToolCalls: []*commonpb.ChatToolCall{{
						Id:            "tc-read-img",
						Name:          "read_file",
						ArgumentsJson: string(args),
					}},
				}}
			}
			// Turn 2: verify the tool result ChatMessagePrompt carries inline PNG media.
			for _, msg := range req.Messages {
				if msg.GetSource() == commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_TOOL {
					for _, mm := range msg.GetMedia() {
						if mm.GetMimeType() == "image/png" && bytes.Equal(mm.GetInlineData(), pngBytes) {
							mu.Lock()
							sawInlineImage = true
							mu.Unlock()
						}
					}
				}
			}
			return []*modelapiinterface.ModelResponseChunk{{DeltaText: "I see the blue 8x8 PNG."}}
		},
	}

	mgr := NewManager(ManagerConfig{
		AppDataDir:     t.TempDir(),
		DefaultWorkDir: ws,
		ModelAPI:       fakeAPI,
	})
	defer mgr.Close()

	conv, err := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, []string{pathToFileURI(ws)})
	if err != nil {
		t.Fatal(err)
	}
	if err := mgr.SendUserCascadeMessage(context.Background(), conv.ID, "inspect diagram.png", commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false); err != nil {
		t.Fatal(err)
	}
	waitUntilAllIdle(t, mgr, 4*time.Second, func() bool {
		mu.Lock()
		defer mu.Unlock()
		return turn >= 2
	})

	mu.Lock()
	ok := sawInlineImage
	mu.Unlock()
	if !ok {
		t.Fatal("expected inline image/png media to be attached to CHAT_MESSAGE_SOURCE_TOOL ChatMessagePrompt")
	}
}

func TestArtifactWorkflowMetadataSnapshotsAndProceedApproval(t *testing.T) {
	appData := t.TempDir()
	ws := t.TempDir()

	var mu sync.Mutex
	turn := 0
	var planPath string
	var secondTurnSawArtifactsPrompt bool
	var thirdTurnSawApproval bool

	fakeAPI := &scriptedModelAPI{
		respond: func(req *modelapiinterface.ModelRequest) []*modelapiinterface.ModelResponseChunk {
			if req.RequestType != "agent" {
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Artifact Test"}}
			}
			mu.Lock()
			turn++
			cur := turn
			pp := planPath
			mu.Unlock()

			switch cur {
			case 1:
				args, _ := json.Marshal(map[string]any{
					"Path":    pp,
					"Content": "# Implementation Plan\n- Step 1: Ship it\n",
					"ArtifactMetadata": map[string]any{
						"Summary":         "Implementation plan for user review",
						"UserFacing":      true,
						"RequestFeedback": true,
					},
				})
				return []*modelapiinterface.ModelResponseChunk{{
					DeltaToolCalls: []*commonpb.ChatToolCall{{
						Id:            "tc-write-art",
						Name:          "write_file",
						ArgumentsJson: string(args),
					}},
				}}
			case 2:
				if strings.Contains(req.SystemPrompt, "# Artifacts") && strings.Contains(req.SystemPrompt, "implementation_plan.md") {
					mu.Lock()
					secondTurnSawArtifactsPrompt = true
					mu.Unlock()
				}
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Please review implementation_plan.md."}}
			default:
				for _, msg := range req.Messages {
					if strings.Contains(msg.GetPrompt(), "approved") || strings.Contains(msg.GetPrompt(), "Looks great") {
						mu.Lock()
						thirdTurnSawApproval = true
						mu.Unlock()
					}
				}
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Proceeding with approved plan!"}}
			}
		},
	}

	mgr := NewManager(ManagerConfig{
		AppDataDir:     appData,
		DefaultWorkDir: ws,
		ModelAPI:       fakeAPI,
	})
	defer mgr.Close()

	conv, err := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, []string{pathToFileURI(ws)})
	if err != nil {
		t.Fatal(err)
	}
	mu.Lock()
	planPath = filepath.Join(appData, "brain", conv.ID, "implementation_plan.md")
	mu.Unlock()

	if err := mgr.SendUserCascadeMessage(context.Background(), conv.ID, "write an implementation plan", commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false); err != nil {
		t.Fatal(err)
	}
	waitUntilAllIdle(t, mgr, 4*time.Second, func() bool {
		mu.Lock()
		defer mu.Unlock()
		return turn >= 2
	})

	mu.Lock()
	sawPrompt := secondTurnSawArtifactsPrompt
	mu.Unlock()
	if !sawPrompt {
		t.Fatal("expected # Artifacts section in system prompt on turn after creating artifact")
	}

	// Verify metadata.json exists with requestFeedback=true
	meta, err := localtools.ReadArtifactMetadataFile(planPath)
	if err != nil {
		t.Fatalf("ReadArtifactMetadataFile: %v", err)
	}
	if meta.Version != 1 || !meta.RequestFeedback || !meta.UserFacing {
		t.Fatalf("unexpected artifact metadata: %+v", meta)
	}

	// Verify StreamAgentStateUpdates emits artifactSnapshotsUpdate
	ch, unsub := mgr.SubscribeAgentState(conv.ID)
	defer unsub()
	stateMsg := <-ch
	upd, _ := stateMsg["update"].(map[string]any)
	artSnap, _ := upd["artifactSnapshotsUpdate"].(map[string]any)
	if artSnap == nil {
		t.Fatalf("expected artifactSnapshotsUpdate in initial agent state update, got keys %v", upd)
	}

	// Simulate user clicking Proceed with an artifact approval + comment
	if err := mgr.SendUserCascadeMessageWithOptions(context.Background(), conv.ID, SendMessageOptions{
		UserText: "Proceed",
		Model:    commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
		ArtifactComments: []*commonpb.ArtifactComment{{
			ArtifactUri:    pathToFileURI(planPath),
			Comment:        "Looks great, go ahead",
			ApprovalStatus: commonpb.ArtifactApprovalStatus_ARTIFACT_APPROVAL_STATUS_APPROVED,
		}},
	}); err != nil {
		t.Fatal(err)
	}
	waitUntilAllIdle(t, mgr, 4*time.Second, func() bool {
		mu.Lock()
		defer mu.Unlock()
		return turn >= 3
	})

	// requestFeedback must now be cleared to false
	metaAfter, err := localtools.ReadArtifactMetadataFile(planPath)
	if err != nil {
		t.Fatal(err)
	}
	if metaAfter.RequestFeedback {
		t.Fatal("expected requestFeedback to be cleared after Proceed approval")
	}
	mu.Lock()
	sawApproval := thirdTurnSawApproval
	mu.Unlock()
	if !sawApproval {
		t.Fatal("expected model to receive artifact approval comment on resumed turn")
	}
}

func TestCronParserSchedulerTimerConditionAndBackgroundTaskWakeup(t *testing.T) {
	// 1. 5-field cron parser verification
	sched, err := ParseCron("*/15 9-17 * * 1-5")
	if err != nil {
		t.Fatalf("ParseCron: %v", err)
	}
	// Monday 2026-01-05 09:02 UTC -> next match must be 09:15 UTC
	base := time.Date(2026, 1, 5, 9, 2, 0, 0, time.UTC)
	next, ok := sched.Next(base)
	if !ok {
		t.Fatal("expected next cron fire time")
	}
	want := time.Date(2026, 1, 5, 9, 15, 0, 0, time.UTC)
	if !next.Equal(want) {
		t.Fatalf("Next(%v) = %v, want %v", base, next, want)
	}

	// 2. Real schedule engine (decoupled from Swarm) + TimerCondition early cancel + daemon persistence
	appData := t.TempDir()
	var mu sync.Mutex
	var firedPrompts []string

	fakeAPI := &scriptedModelAPI{
		respond: func(req *modelapiinterface.ModelRequest) []*modelapiinterface.ModelResponseChunk {
			if req.RequestType != "agent" {
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Schedule Test"}}
			}
			for _, msg := range req.Messages {
				if strings.Contains(msg.GetPrompt(), "TIMER_FIRED_PING") {
					mu.Lock()
					firedPrompts = append(firedPrompts, msg.GetPrompt())
					mu.Unlock()
				}
			}
			return []*modelapiinterface.ModelResponseChunk{{DeltaText: "noted"}}
		},
	}

	mgr := NewManager(ManagerConfig{
		AppDataDir:     appData,
		DefaultWorkDir: t.TempDir(),
		ModelAPI:       fakeAPI,
	})
	defer mgr.Close()

	conv, err := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, nil)
	if err != nil {
		t.Fatal(err)
	}

	// Schedule a 1s timer directly via executor
	ex := mgr.getOrCreateExecutor(conv)
	schedArgs, _ := json.Marshal(map[string]any{
		"DurationSeconds": 1,
		"Prompt":          "TIMER_FIRED_PING",
	})
	res := ex.Execute(context.Background(), "schedule", string(schedArgs))
	if res.IsError || !strings.Contains(res.Output, "sched-") {
		t.Fatalf("schedule timer failed: err=%v out=%q", res.IsError, res.Output)
	}

	// Ensure NO swarm was created when scheduling!
	if snap := mgr.GetSwarmOverview(conv.ID); snap != nil {
		t.Fatalf("expected schedule NOT to create a swarm, got %+v", snap)
	}

	// Schedule a second timer with TimerCondition="any" and verify early cancel on message arrival
	cancelArgs, _ := json.Marshal(map[string]any{
		"DurationSeconds": 30,
		"TimerCondition":  "any",
		"Prompt":          "SHOULD_BE_CANCELED",
	})
	res2 := ex.Execute(context.Background(), "schedule", string(cancelArgs))
	if res2.IsError {
		t.Fatalf("schedule conditional timer failed: %s", res2.Output)
	}
	// Schedule a persistent daemon cron and verify schedules.json is written
	cronArgs, _ := json.Marshal(map[string]any{
		"CronExpression": "*/5 * * * *",
		"Prompt":         "DAEMON_CRON_TICK",
		"IsDaemon":       true,
		"ExactTiming":    true,
	})
	res3 := ex.Execute(context.Background(), "schedule", string(cronArgs))
	if res3.IsError {
		t.Fatalf("schedule daemon cron failed: %s", res3.Output)
	}
	if _, err := os.Stat(filepath.Join(appData, "schedules.json")); err != nil {
		t.Fatalf("expected daemon schedules.json to be persisted: %v", err)
	}

	// ListBackgroundTasks must report our active schedules
	running := mgr.ListRunningBackgroundTasks()
	if len(running) < 2 {
		t.Fatalf("expected >= 2 running background tasks/schedules, got %d", len(running))
	}

	// Wait for the 1s timer to fire and wake the conversation!
	deadline := time.Now().Add(4 * time.Second)
	for time.Now().Before(deadline) {
		mu.Lock()
		n := len(firedPrompts)
		mu.Unlock()
		if n > 0 && mgr.IsAllFullyIdle() {
			break
		}
		time.Sleep(50 * time.Millisecond)
	}
	mu.Lock()
	gotFired := len(firedPrompts)
	mu.Unlock()
	if gotFired == 0 {
		t.Fatal("expected 1s schedule timer to fire and deliver TIMER_FIRED_PING to conversation")
	}

	// Because the timer message woke conv, the TimerCondition="any" 30s timer must have been canceled early!
	listRes := ex.Execute(context.Background(), "manage_task", `{"Action":"list"}`)
	if strings.Contains(listRes.Output, "SHOULD_BE_CANCELED") {
		t.Fatalf("expected TimerCondition='any' timer to be canceled early, still listed: %s", listRes.Output)
	}
}

func TestBrowserSubagentWebviewBridgeUploadsWipeAndHostFacts(t *testing.T) {
	appData := t.TempDir()
	ws := t.TempDir()
	broker := browser.NewBroker()
	defer broker.Close()

	pngBytes := makeTestPNGBytes(t)

	// Connect a mock Electron Hub window to BrowserBroker
	sub, unsub := broker.Subscribe(&lspb.SubscribeToAgentBrowserRequestsRequest{
		WindowId:            "hub-win-test",
		Surface:             "hub",
		SupportsScripts:     true,
		BackendInstructions: "- Mock Hub browser ready.",
	})
	defer unsub()

	go func() {
		for req := range sub.SendCh {
			var params map[string]any
			_ = json.Unmarshal([]byte(req.GetParamsJson()), &params)
			u, _ := params["url"].(string)
			if u == "" {
				u = "https://example.com"
			}
			resObj := map[string]any{
				"ok":     true,
				"pageId": "tab-1",
				"url":    u,
				"title":  "Page " + u,
				"hud":    "[Open Tabs]\n- tab-1 (agent): " + u + "\n[uid=btn-1] Submit",
			}
			resJSON, _ := json.Marshal(resObj)
			_ = broker.Fulfill(&lspb.AgentBrowserWireResponse{
				RequestId:     req.GetRequestId(),
				Ok:            true,
				ResultJson:    string(resJSON),
				WindowId:      "hub-win-test",
				ScreenshotPng: pngBytes,
			})
		}
	}()

	var mu sync.Mutex
	parentStep := 0
	browserStep := 0
	var parentID string
	var browserSawInlineShot bool
	var parentSawHostFacts bool
	var uploadPath string

	fakeAPI := &scriptedModelAPI{
		respond: func(req *modelapiinterface.ModelRequest) []*modelapiinterface.ModelResponseChunk {
			if req.RequestType != "agent" {
				return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Browser Test"}}
			}
			mu.Lock()
			pid := parentID
			up := uploadPath
			mu.Unlock()

			// Browser subagent has webview_browser tool
			names := toolNameSet(req)
			if names["webview_browser"] {
				// Browser subagent must NEVER have run_command or write_file!
				if names["run_command"] || names["write_file"] {
					t.Errorf("browser subagent must not have shell/write tools, got %v", names)
				}
				mu.Lock()
				browserStep++
				step := browserStep
				mu.Unlock()

				switch step {
				case 1:
					return []*modelapiinterface.ModelResponseChunk{{
						DeltaToolCalls: []*commonpb.ChatToolCall{{
							Id:            "tc-b1",
							Name:          "webview_browser",
							ArgumentsJson: `{"action":"open","url":"https://site-a.example.com/login"}`,
						}},
					}}
				case 2:
					// Check that step 1's screenshot PNG was attached inline!
					for _, msg := range req.Messages {
						if msg.GetSource() == commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_TOOL {
							for _, mm := range msg.GetMedia() {
								if mm.GetMimeType() == "image/png" && bytes.Equal(mm.GetInlineData(), pngBytes) {
									mu.Lock()
									browserSawInlineShot = true
									mu.Unlock()
								}
							}
						}
					}
					// Stage an upload file, then navigate cross-domain -> must auto-wipe uploads/!
					_ = os.WriteFile(up, []byte("secret-upload"), 0o644)
					return []*modelapiinterface.ModelResponseChunk{{
						DeltaToolCalls: []*commonpb.ChatToolCall{{
							Id:            "tc-b2",
							Name:          "webview_browser",
							ArgumentsJson: `{"action":"navigate","url":"https://site-b.example.org/dashboard"}`,
						}},
					}}
				case 3:
					msgArgs, _ := json.Marshal(map[string]any{
						"Recipient": pid,
						"Message":   "Visited site-a and site-b successfully.",
					})
					return []*modelapiinterface.ModelResponseChunk{{
						DeltaToolCalls: []*commonpb.ChatToolCall{{
							Id:            "tc-b3",
							Name:          "send_message",
							ArgumentsJson: string(msgArgs),
						}},
					}}
				default:
					return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Done."}}
				}
			}

			// Parent conversation
			mu.Lock()
			parentStep++
			pstep := parentStep
			mu.Unlock()

			if pstep == 1 {
				return []*modelapiinterface.ModelResponseChunk{{
					DeltaToolCalls: []*commonpb.ChatToolCall{{
						Id:            "tc-spawn-browser",
						Name:          "invoke_subagent",
						ArgumentsJson: `{"TypeName":"browser","Role":"Browser Tester","Prompt":"Open site-a then site-b"}`,
					}},
				}}
			}
			for _, msg := range req.Messages {
				if strings.Contains(msg.GetPrompt(), "[BROWSER_HOST_FACTS") &&
					strings.Contains(msg.GetPrompt(), "https://site-a.example.com") &&
					strings.Contains(msg.GetPrompt(), "https://site-b.example.org") {
					mu.Lock()
					parentSawHostFacts = true
					mu.Unlock()
				}
			}
			return []*modelapiinterface.ModelResponseChunk{{DeltaText: "Browser task verified."}}
		},
	}

	mgr := NewManager(ManagerConfig{
		AppDataDir:     appData,
		DefaultWorkDir: ws,
		ModelAPI:       fakeAPI,
		BrowserBroker:  broker,
	})
	defer mgr.Close()

	conv, err := mgr.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, []string{pathToFileURI(ws)})
	if err != nil {
		t.Fatal(err)
	}
	mu.Lock()
	parentID = conv.ID
	uploadPath = filepath.Join(appData, "brain", conv.ID, "browser_sandbox", "uploads", "doc.txt")
	mu.Unlock()

	if err := mgr.SendUserCascadeMessage(context.Background(), conv.ID, "browse site-a and site-b", commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO, false); err != nil {
		t.Fatal(err)
	}
	waitUntilAllIdle(t, mgr, 6*time.Second, func() bool {
		mu.Lock()
		defer mu.Unlock()
		return parentSawHostFacts && browserStep >= 3
	})

	mu.Lock()
	gotShot := browserSawInlineShot
	gotFacts := parentSawHostFacts
	mu.Unlock()
	if !gotShot {
		t.Fatal("expected browser subagent to receive inline PNG screenshot in next turn")
	}
	if !gotFacts {
		t.Fatal("expected parent conversation to receive host-verified BROWSER_HOST_FACTS with visited origins")
	}
	// Verify cross-domain navigation wiped uploads/!
	if _, err := os.Stat(uploadPath); !os.IsNotExist(err) {
		t.Fatalf("expected cross-domain navigation to wipe staged upload %s, stat err=%v", uploadPath, err)
	}
	// Verify screenshot was saved under browser_sandbox/screenshots/
	shotsDir := filepath.Join(appData, "brain", conv.ID, "browser_sandbox", "screenshots")
	entries, err := os.ReadDir(shotsDir)
	if err != nil || len(entries) == 0 {
		t.Fatalf("expected screenshots saved in %s, got err=%v count=%d", shotsDir, err, len(entries))
	}
}

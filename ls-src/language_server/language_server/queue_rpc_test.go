package language_server

import (
	"context"
	"encoding/json"
	"path/filepath"
	"testing"
	"time"

	"google.golang.org/protobuf/proto"

	"lsrestored/cortex/engine"
	geminicoderpb "lsrestored/gen/third_party/gemini_coder/proto/gemini_coder_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	jetskicortexpb "lsrestored/gen/third_party/jetski/jetski_cortex_pb/jetski_cortex_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/modelapiinterface"
)

type blockingTestModelAPI struct {
	entered chan struct{}
	release chan struct{}
	calls   int
}

type staticTestStream struct {
	chunks []*modelapiinterface.ModelResponseChunk
	idx    int
}

func (s *staticTestStream) Receive() bool {
	if s.idx >= len(s.chunks) {
		return false
	}
	s.idx++
	return true
}

func (s *staticTestStream) Msg() *modelapiinterface.ModelResponseChunk {
	return s.chunks[s.idx-1]
}

func (s *staticTestStream) Err() error   { return nil }
func (s *staticTestStream) Close() error { return nil }

func (b *blockingTestModelAPI) Capabilities(context.Context, commonpb.Model, *commonpb.ModelInfo) modelapiinterface.ModelAPICapabilities {
	return modelapiinterface.ModelAPICapabilities{}
}

func (b *blockingTestModelAPI) ClassifyError(error) modelapiinterface.ClassifyErrorResult {
	return modelapiinterface.ClassifyErrorResult{}
}

func (b *blockingTestModelAPI) Generate(ctx context.Context, req *modelapiinterface.ModelRequest) (modelapiinterface.ModelResponseStream, error) {
	if req.RequestType == "checkpoint" {
		return &staticTestStream{chunks: []*modelapiinterface.ModelResponseChunk{{DeltaText: "Title"}}}, nil
	}
	b.calls++
	if b.calls == 1 {
		close(b.entered)
		select {
		case <-b.release:
		case <-ctx.Done():
			return nil, ctx.Err()
		}
	}
	return &staticTestStream{chunks: []*modelapiinterface.ModelResponseChunk{{DeltaText: "done"}}}, nil
}

func TestQueuedAndImmediateMessages_HTTPConnectRPC(t *testing.T) {
	workDir := t.TempDir()
	mockAPI := &blockingTestModelAPI{
		entered: make(chan struct{}),
		release: make(chan struct{}),
	}
	srv, baseURL, csrf := startFeatureTestServer(t, workDir)
	srv.rt.cascade = engine.NewManager(engine.ManagerConfig{
		AppDataDir:     filepath.Join(t.TempDir(), "antigravity"),
		DefaultWorkDir: workDir,
		ModelAPI:       mockAPI,
	})

	// 1. Start cascade & send initial turn (blocks inside mockAPI).
	conv, _ := srv.rt.cascade.StartCascade("", cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_INTERACTIVE_CASCADE, []string{workDir})
	_ = callProtoEndpoint[lspb.SendUserCascadeMessageResponse](t, baseURL, csrf, "SendUserCascadeMessage", &lspb.SendUserCascadeMessageRequest{
		CascadeId: conv.ID,
		Items: []*commonpb.TextOrScopeItem{
			{Chunk: &commonpb.TextOrScopeItem_Text{Text: "First message"}},
		},
		ClientMessageId: "cid-1",
	})
	<-mockAPI.entered

	// 2. Queue a WHEN_IDLE message AND a NEXT_INVOCATION message over HTTP ConnectRPC.
	_ = callProtoEndpoint[lspb.SendUserCascadeMessageResponse](t, baseURL, csrf, "SendUserCascadeMessage", &lspb.SendUserCascadeMessageRequest{
		CascadeId: conv.ID,
		Items: []*commonpb.TextOrScopeItem{
			{Chunk: &commonpb.TextOrScopeItem_Text{Text: "Queued message"}},
		},
		DeliveryStrategy: cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_WHEN_IDLE,
		ClientMessageId:  "cid-queued",
	})
	_ = callProtoEndpoint[lspb.SendUserCascadeMessageResponse](t, baseURL, csrf, "SendUserCascadeMessage", &lspb.SendUserCascadeMessageRequest{
		CascadeId: conv.ID,
		Items: []*commonpb.TextOrScopeItem{
			{Chunk: &commonpb.TextOrScopeItem_Text{Text: "Immediate steer"}},
		},
		DeliveryStrategy: cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_NEXT_INVOCATION,
		ClientMessageId:  "cid-imm",
	})

	// 3. Verify AgentStateUpdate JSON unmarshals cleanly into official proto AgentStateUpdate!
	updJSON, ok := srv.rt.cascade.BuildAgentStateUpdateJSON(conv.ID)
	if !ok {
		t.Fatalf("BuildAgentStateUpdateJSON failed")
	}
	rawUpd, err := json.Marshal(updJSON["update"])
	if err != nil {
		t.Fatalf("marshal update: %v", err)
	}
	var pbUpd jetskicortexpb.AgentStateUpdate
	if err := pjsonUnmarshal.Unmarshal(rawUpd, &pbUpd); err != nil {
		t.Fatalf("protojson unmarshal AgentStateUpdate failed: %v\nJSON: %s", err, string(rawUpd))
	}
	pMsgs := pbUpd.GetPendingAgentMessagesUpdate().GetPendingAgentMessages()
	if len(pMsgs) != 2 {
		t.Fatalf("expected 2 pendingAgentMessages in proto update, got %d", len(pMsgs))
	}
	if pMsgs[0].GetDeliveryStrategy() != cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_WHEN_IDLE {
		t.Fatalf("pMsgs[0] strategy = %v", pMsgs[0].GetDeliveryStrategy())
	}
	if pMsgs[1].GetDeliveryStrategy() != cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_NEXT_INVOCATION {
		t.Fatalf("pMsgs[1] strategy = %v", pMsgs[1].GetDeliveryStrategy())
	}
	var step0 geminicoderpb.Step
	if err := proto.Unmarshal(pMsgs[0].GetStepPayload(), &step0); err != nil {
		t.Fatalf("proto.Unmarshal stepPayload: %v", err)
	}
	if step0.GetUserInput().GetClientMessageId() != "cid-queued" {
		t.Fatalf("decoded step0 clientMessageId = %q, want cid-queued", step0.GetUserInput().GetClientMessageId())
	}

	// 4. Delete the WHEN_IDLE message via DeleteAgentMessage RPC.
	_ = callProtoEndpoint[lspb.DeleteAgentMessageResponse](t, baseURL, csrf, "DeleteAgentMessage", &lspb.DeleteAgentMessageRequest{
		MessageId: pMsgs[0].GetId(),
		Recipient: conv.ID,
	})
	snap, _ := srv.rt.cascade.GetConversation(conv.ID)
	if len(snap.PendingMessages) != 1 || snap.PendingMessages[0].ClientMessageID != "cid-imm" {
		t.Fatalf("after DeleteAgentMessage, PendingMessages = %+v", snap.PendingMessages)
	}

	// 5. Release first turn -> NEXT_INVOCATION runs immediately -> settles to IDLE.
	close(mockAPI.release)
	deadline := time.Now().Add(5 * time.Second)
	for time.Now().Before(deadline) {
		c, _ := srv.rt.cascade.GetConversation(conv.ID)
		if c.Status == "CASCADE_RUN_STATUS_IDLE" {
			break
		}
		time.Sleep(10 * time.Millisecond)
	}
	finalConv, _ := srv.rt.cascade.GetConversation(conv.ID)
	if finalConv.Status != "CASCADE_RUN_STATUS_IDLE" {
		t.Fatalf("expected IDLE, got %s", finalConv.Status)
	}
	if mockAPI.calls != 2 {
		t.Fatalf("expected 2 model calls (initial + NEXT_INVOCATION), got %d", mockAPI.calls)
	}
}

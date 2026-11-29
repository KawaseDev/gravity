// Original source file in pclntab:
//   - third_party/jetski/language_server/modelapiccpa/keepalive.go
package modelapiccpa

import (
	"context"
	"errors"
	"fmt"
	"maps"
	"slices"
	"sync"
	"time"

	"google.golang.org/protobuf/proto"

	"lsrestored/experiments"
	chatpb "lsrestored/gen/third_party/jetski/chat_pb/chat_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	"lsrestored/modelapiinterface"
)

const (
	// keepAlivePingInterval is the target delay after refreshedAt before
	// sending a prompt-cache keep-alive ping (0x3edd410c00 ns = 4m30s,
	// verified at scheduleNextPingLocked @0x1439ade32).
	keepAlivePingInterval = 4*time.Minute + 30*time.Second

	// keepAliveMaxAge is the maximum wall-clock elapsed time since refreshedAt
	// before a scheduled ping is abandoned instead of sent (e.g. after system
	// sleep; 0x425b52e200 ns = 4m45s, verified at ping @0x1439ae0c5).
	keepAliveMaxAge = 4*time.Minute + 45*time.Second
)

// sendFunc dispatches a single GenerateStream request (RTTI @0x149ee5408).
type sendFunc func(ctx context.Context, req *GenerateStreamRequest) (modelapiinterface.ModelResponseStream, error)

// keepAlive tracks prompt-cache keep-alive state for a single trajectory.
// Struct layout verified in RTTI (@0x14a7ff9d0, size=104).
type keepAlive struct {
	ctx           context.Context
	req           *GenerateStreamRequest
	baseRequestID string
	refreshedAt   time.Time
	started       bool
	pingsSent     int64
	pingsLeft     int64
	stopTimer     func() bool
	cancelPing    context.CancelFunc
}

// keepAlives manages per-trajectory prompt-cache keep-alive timers and pings.
// Struct layout verified in RTTI (@0x14a5a2550, size=40).
type keepAlives struct {
	send         sendFunc
	now          func() time.Time
	afterFunc    func(time.Duration, func()) func() bool
	mu           sync.Mutex
	byTrajectory map[string]*keepAlive
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.newKeepAlives (inlined in NewModelAPIClient @0x1439ab8e4) conf=high
// Folded artifact:
//   - newKeepAlives.func1 @0x1439af060 pclntab_size=128
func newKeepAlives(send sendFunc) *keepAlives {
	return &keepAlives{
		send: send,
		now:  time.Now,
		afterFunc: func(d time.Duration, fn func()) func() bool {
			return time.AfterFunc(d, fn).Stop
		},
		byTrajectory: make(map[string]*keepAlive),
	}
}

// keepAlivePings resolves the configured maximum keep-alive ping count from fp.
//
// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.keepAlivePings @0x1439acf60 pclntab_size=160 conf=high
func keepAlivePings(fp experiments.FeatureProvider) int64 {
	if fp == nil || !fp.IsEnabled("enable-prompt-cache-keep-alive") {
		return 0
	}
	n, _ := fp.GetInt("prompt_cache_keep_alive_max_pings")
	return n
}

// beforeRequest prepares keep-alive state for an eligible generation request,
// stopping any prior timer/ping for the trajectory and returning callbacks for
// prompt-read observation and request completion.
//
// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*keepAlives).beforeRequest @0x1439ad000 pclntab_size=2848 conf=high
// Folded artifacts:
//   - (*keepAlives).beforeRequest.func1 @0x1439aeee0 pclntab_size=64
//   - (*keepAlives).beforeRequest.func2 @0x1439aeea0 pclntab_size=64
func (k *keepAlives) beforeRequest(
	ctx context.Context,
	req *modelapiinterface.ModelRequest,
	streamReq *GenerateStreamRequest,
	maxPings int64,
) (func(), func(bool)) {
	trajectoryID := req.TrajectoryReference.GetTrajectoryId()
	if trajectoryID == "" {
		return nil, nil
	}

	if req.CustomMetadata["parent_cascade_id"] != "" && req.CustomMetadata["subagent_type"] != "worker" {
		return nil, nil
	}

	trajType := req.TrajectoryReference.GetTrajectoryType()
	if trajType != cortexpb.CortexTrajectoryType_CORTEX_TRAJECTORY_TYPE_UNSPECIFIED &&
		trajType != cortexpb.CortexTrajectoryType_CORTEX_TRAJECTORY_TYPE_CASCADE {
		return nil, nil
	}

	switch req.RequestType {
	case "agent", "checkpoint", "custom_agent":
	default:
		return nil, nil
	}

	if maxPings <= 0 || req.RequestType == "checkpoint" {
		k.mu.Lock()
		k.stopLocked(trajectoryID)
		k.mu.Unlock()
		return nil, nil
	}

	now := k.now()
	pingReq := new(GenerateStreamRequest)
	*pingReq = *streamReq
	pingReq.Messages = slices.Clone(streamReq.Messages)
	trimLastBlock(pingReq)

	cc, _ := proto.Clone(streamReq.CompletionConfig).(*commonpb.CompletionConfiguration)
	if cc == nil {
		cc = &commonpb.CompletionConfiguration{}
	}
	cc.MaxTokens = 1
	pingReq.CompletionConfig = cc

	pingReq.CustomMetadata = maps.Clone(streamReq.CustomMetadata)
	if pingReq.CustomMetadata == nil {
		pingReq.CustomMetadata = make(map[string]string)
	}
	pingReq.CustomMetadata["prompt_cache_keep_alive"] = "true"

	baseRequestID := pingReq.CustomMetadata["request_id"]
	if baseRequestID == "" {
		baseRequestID = trajectoryID
	}

	entry := &keepAlive{
		ctx:           context.WithoutCancel(ctx),
		req:           pingReq,
		baseRequestID: baseRequestID,
		refreshedAt:   now,
		pingsLeft:     maxPings,
	}

	k.mu.Lock()
	k.stopLocked(trajectoryID)
	k.byTrajectory[trajectoryID] = entry
	k.mu.Unlock()

	onPromptRead := func() {
		k.onPromptRead(trajectoryID, entry)
	}
	onDone := func(ok bool) {
		k.onRequestDone(trajectoryID, entry, ok)
	}
	return onPromptRead, onDone
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*keepAlives).onPromptRead @0x1439adb20 pclntab_size=352 conf=high
// Folded artifact:
//   - (*keepAlives).onPromptRead.deferwrap1 @0x1439aef20 pclntab_size=64
func (k *keepAlives) onPromptRead(trajectoryID string, entry *keepAlive) {
	k.mu.Lock()
	defer k.mu.Unlock()
	if k.byTrajectory[trajectoryID] != entry || entry.started {
		return
	}
	entry.started = true
	entry.refreshedAt = k.now()
	k.scheduleNextPingLocked(trajectoryID, entry)
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*keepAlives).onRequestDone @0x1439adc80 pclntab_size=384 conf=high
// Folded artifact:
//   - (*keepAlives).onRequestDone.deferwrap1 @0x1439aef60 pclntab_size=64
func (k *keepAlives) onRequestDone(trajectoryID string, entry *keepAlive, ok bool) {
	k.mu.Lock()
	defer k.mu.Unlock()
	if k.byTrajectory[trajectoryID] != entry {
		return
	}
	if !ok {
		k.stopLocked(trajectoryID)
		return
	}
	if !entry.started {
		entry.started = true
		k.scheduleNextPingLocked(trajectoryID, entry)
	}
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*keepAlives).scheduleNextPingLocked @0x1439ade00 pclntab_size=384 conf=high
// Folded artifact:
//   - (*keepAlives).scheduleNextPingLocked.func1 @0x1439aefa0 pclntab_size=64
func (k *keepAlives) scheduleNextPingLocked(trajectoryID string, entry *keepAlive) {
	delay := entry.refreshedAt.Add(keepAlivePingInterval).Sub(k.now())
	entry.stopTimer = k.afterFunc(delay, func() {
		k.ping(trajectoryID, entry)
	})
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*keepAlives).ping @0x1439adf80 pclntab_size=1856 conf=high
// Folded artifact:
//   - (*keepAlives).ping.deferwrap1 @0x1439aefe0 pclntab_size=64
func (k *keepAlives) ping(trajectoryID string, entry *keepAlive) {
	k.mu.Lock()
	if k.byTrajectory[trajectoryID] != entry {
		k.mu.Unlock()
		return
	}
	if k.now().Round(0).Sub(entry.refreshedAt.Round(0)) > keepAliveMaxAge {
		delete(k.byTrajectory, trajectoryID)
		k.mu.Unlock()
		return
	}
	entry.pingsSent++
	pingNum := entry.pingsSent
	pingCtx, cancel := context.WithCancel(entry.ctx)
	entry.cancelPing = cancel
	k.mu.Unlock()

	req := new(GenerateStreamRequest)
	*req = *entry.req
	req.CustomMetadata = maps.Clone(entry.req.CustomMetadata)
	req.CustomMetadata["request_id"] = fmt.Sprintf("%s-keepalive-%d", entry.baseRequestID, pingNum)

	sentAt := k.now()
	usage, err := sendPing(pingCtx, k.send, req)
	cancel()

	k.mu.Lock()
	defer k.mu.Unlock()
	if k.byTrajectory[trajectoryID] != entry {
		return
	}
	entry.cancelPing = nil
	if err != nil {
		delete(k.byTrajectory, trajectoryID)
		return
	}
	if usage.GetCacheReadTokens() <= usage.GetInputTokens()+usage.GetCacheWriteTokens() {
		delete(k.byTrajectory, trajectoryID)
		return
	}
	entry.refreshedAt = sentAt
	entry.pingsLeft--
	if entry.pingsLeft <= 0 {
		delete(k.byTrajectory, trajectoryID)
		return
	}
	k.scheduleNextPingLocked(trajectoryID, entry)
}

// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.(*keepAlives).stopLocked @0x1439ae6c0 pclntab_size=192 conf=high
func (k *keepAlives) stopLocked(trajectoryID string) {
	entry, ok := k.byTrajectory[trajectoryID]
	if !ok {
		return
	}
	if entry.stopTimer != nil {
		entry.stopTimer()
	}
	if entry.cancelPing != nil {
		entry.cancelPing()
	}
	delete(k.byTrajectory, trajectoryID)
}

// sendPing executes a keep-alive request and returns the first usage chunk
// confirming prompt tokens were read/cached, closing the stream immediately.
//
// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.sendPing @0x1439ae780 pclntab_size=640 conf=high
// Folded artifact:
//   - sendPing.deferwrap1 @0x1439af020 pclntab_size=64
func sendPing(ctx context.Context, send sendFunc, req *GenerateStreamRequest) (*commonpb.ModelUsageStats, error) {
	pingCtx, cancel := context.WithCancel(ctx)
	defer cancel()

	stream, err := send(pingCtx, req)
	if err != nil {
		return nil, err
	}
	defer stream.Close()

	for stream.Receive() {
		if msg := stream.Msg(); msg != nil && promptRead(msg.Usage) {
			return msg.Usage, nil
		}
	}
	if err := stream.Err(); err != nil {
		return nil, err
	}
	return nil, errors.New("response has no usage report")
}

// trimLastBlock trims the final user/context/tool message content in a cloned
// keep-alive request so the ping hits the existing cached prefix without
// resending or caching the final block.
//
// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.trimLastBlock @0x1439aea00 pclntab_size=864 conf=high
func trimLastBlock(req *GenerateStreamRequest) {
	for i := len(req.Messages) - 1; i >= 0; i-- {
		msg := req.Messages[i]
		switch msg.GetSource() {
		case commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER,
			commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_CONTEXT:
			if len(msg.GetMedia()) > 0 {
				cloned := proto.Clone(msg).(*chatpb.ChatMessagePrompt)
				oldMediaLen := len(cloned.Media)
				cloned.Media = cloned.Media[:oldMediaLen-1]
				req.Messages[i] = cloned
				if len(cloned.Prompt) == 0 && oldMediaLen == 1 {
					cloned.Prompt = "."
					return
				}
				req.Messages = append(req.Messages[:i+1:i+1], &chatpb.ChatMessagePrompt{
					Source: commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_USER,
					Prompt: ".",
				})
				return
			}
			if len(msg.GetPrompt()) > 0 {
				cloned := proto.Clone(msg).(*chatpb.ChatMessagePrompt)
				cloned.Prompt = "."
				req.Messages[i] = cloned
				return
			}
		case commonpb.ChatMessageSource_CHAT_MESSAGE_SOURCE_TOOL:
			cloned := proto.Clone(msg).(*chatpb.ChatMessagePrompt)
			cloned.Prompt = ""
			cloned.Media = nil
			req.Messages[i] = cloned
			return
		default:
			return
		}
	}
}

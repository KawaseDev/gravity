package modelapiinterface

import (
	"context"
	"time"

	"google.golang.org/protobuf/types/known/anypb"

	creditspb "lsrestored/gen/google/internal_/cloud/code/v1internal/credits_go_proto"
	sseeventspb "lsrestored/gen/learning/genai/api/interactions/proto/sse_events_go_proto"
	chatpb "lsrestored/gen/third_party/jetski/chat_pb/chat_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	customextpb "lsrestored/gen/third_party/jetski/cortex_pb/custom_extensions_go_proto"
)

// The types in this file originally belong to:
//   google3/third_party/gemini_coder/framework/agent/agent
// which is marked OUT in ls-src/COVERAGE.csv and has no shared shim package yet.
// Every struct layout, field name, field type, and interface method signature below
// is restored directly from the binary RTTI (ls-src/_work/types_google3.json) so
// that modelapiinterface builds standalone. If a shared agent shim package is added
// later, these declarations can be converted into type aliases.

// ModelAPI matches google3/third_party/gemini_coder/framework/agent/agent.ModelAPI
// (RTTI @0x149fb6cd0).
type ModelAPI interface {
	Capabilities(ctx context.Context, model commonpb.Model, customModelInfo *commonpb.ModelInfo) ModelAPICapabilities
	ClassifyError(err error) ClassifyErrorResult
	Generate(ctx context.Context, req *ModelRequest) (ModelResponseStream, error)
}

// ModelAPICapabilities matches google3/third_party/gemini_coder/framework/agent/agent.ModelAPICapabilities
// (RTTI @0x149e88b68, size=0, align=1).
type ModelAPICapabilities struct{}

// ClassifyErrorResult matches google3/third_party/gemini_coder/framework/agent/agent.ClassifyErrorResult
// (RTTI @0x14a4ad188, size=48, align=8).
type ClassifyErrorResult struct {
	IsRetryable          bool
	ModelGuidanceMessage string
	MinimumSleepDuration time.Duration
	UserErrorNumber      string
}

// RequestType matches google3/third_party/gemini_coder/framework/agent/agent.RequestType
// (RTTI @0x149df9080, kind=string).
type RequestType string

// String returns the underlying request type string (matches agent.RequestType.String @0x140e7c4e0).
func (r RequestType) String() string {
	return string(r)
}

// ModelRequest matches google3/third_party/gemini_coder/framework/agent/agent.ModelRequest
// (RTTI @0x14a8865e0, size=160, align=8).
type ModelRequest struct {
	ConversationID          string
	SystemPrompt            string
	Tools                   []*chatpb.ChatToolDefinition
	ToolChoice              *chatpb.ChatToolChoice
	Messages                []*chatpb.ChatMessagePrompt
	Model                   commonpb.Model
	CustomModelInfoOverride *commonpb.ModelInfo
	CompletionConfig        *commonpb.CompletionConfiguration
	TrajectoryReference     *cortexpb.CortexTrajectoryReference
	RequestType             RequestType
	CustomMetadata          map[string]string
	RequestID               string
}

// ModelResponseChunk matches google3/third_party/gemini_coder/framework/agent/agent.ModelResponseChunk
// (RTTI @0x14a96ba70, size=360, align=8).
type ModelResponseChunk struct {
	ID                        string
	ProviderAssignedMessageID string
	DeltaText                 string
	DeltaRawGeneration        string
	DeltaThinking             string
	DeltaRawThinking          string
	DeltaSignature            []byte
	DeltaToolCalls            []*commonpb.ChatToolCall
	DeltaTokens               uint32
	ThinkingRedacted          bool
	StopReason                commonpb.StopReason
	Usage                     *commonpb.ModelUsageStats
	Latency                   time.Duration
	CitationMetadata          *commonpb.CitationMetadata
	GroundingMetadata         *commonpb.GroundingMetadata
	SherlogLink               string
	TraceID                   string
	StopMessage               string
	ConsumedCredits           []*creditspb.Credits
	ResponseModel             string
	DeltaPassbackContext      []*anypb.Any
	DeltaSideChannels         []*anypb.Any
	DeltaCustomExtensions     *customextpb.CustomExtensions
	Events                    []*sseeventspb.InteractionStreamingEvent
}

// ModelResponseStream matches google3/third_party/gemini_coder/framework/agent/agent.ModelResponseStream
// (RTTI @0x14a06ee68).
type ModelResponseStream interface {
	Close() error
	Err() error
	Msg() *ModelResponseChunk
	Receive() bool
}

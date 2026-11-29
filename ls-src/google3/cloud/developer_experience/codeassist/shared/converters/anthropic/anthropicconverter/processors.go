package anthropicconverter

import (
	"context"
	"encoding/json"
	"fmt"

	"google.golang.org/protobuf/types/known/structpb"

	content_go_proto "lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	openapi_go_proto "lsrestored/gen/google/cloud/aiplatform/master/openapi_go_proto"
	prediction_service_go_proto "lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	tool_go_proto "lsrestored/gen/google/cloud/aiplatform/master/tool_go_proto"
)

// StreamDecoder decodes Anthropic Messages SSE events into Vertex AI
// GenerateContentResponse chunks via per-content-block processors.
type StreamDecoder struct {
	currentProcessor contentBlockProcessor
}

type contentBlockProcessor interface {
	HandleContentBlockStart(*ContentBlockStartEvent) bool
	HandleContentBlockDelta(*ContentBlockDeltaEvent) bool
	HandleContentBlockStop(*ContentBlockStopEvent) bool
	HandleLastContentBlockStop() bool
}

func makeTextChunk(text string, thought bool, signature []byte) *prediction_service_go_proto.GenerateContentResponse {
	return &prediction_service_go_proto.GenerateContentResponse{
		Candidates: []*content_go_proto.Candidate{
			{
				Content: &content_go_proto.Content{
					Role: "model",
					Parts: []*content_go_proto.Part{
						{
							Data: &content_go_proto.Part_Text{
								Text: text,
							},
							Thought:          thought,
							ThoughtSignature: signature,
						},
					},
				},
			},
		},
	}
}

func makeFunctionCallChunk(fc *tool_go_proto.FunctionCall) *prediction_service_go_proto.GenerateContentResponse {
	return &prediction_service_go_proto.GenerateContentResponse{
		Candidates: []*content_go_proto.Candidate{
			{
				Content: &content_go_proto.Content{
					Role: "model",
					Parts: []*content_go_proto.Part{
						{
							Data: &content_go_proto.Part_FunctionCall{
								FunctionCall: fc,
							},
						},
					},
				},
			},
		},
	}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.(*StreamDecoder).DecodeEvent @0x142606480 pclntab_size=3936 conf=high
func (d *StreamDecoder) DecodeEvent(
	ctx context.Context,
	req *prediction_service_go_proto.GenerateContentRequest,
	rawEvent *RawEvent,
	yield func(ChunkResult) bool,
	usage *Usage,
	streamToolCallArgs bool,
) bool {
	_ = ctx
	switch EventType(rawEvent.Event) {
	case EventTypePing:
		return true

	case EventTypeMessageStart:
		var event MessageStartEvent
		if err := json.Unmarshal([]byte(rawEvent.Data), &event); err != nil {
			yield(ChunkResult{Err: err})
			return false
		}
		var text string
		if len(event.Message.Content) > 0 {
			text = event.Message.Content[0].Text
		}
		chunk := makeTextChunk(text, false, nil)
		*usage = event.Message.Usage
		if !yield(ChunkResult{Chunk: chunk}) {
			return false
		}

	case EventTypeMessageDelta:
		var event MessageDeltaEvent
		if err := json.Unmarshal([]byte(rawEvent.Data), &event); err != nil {
			yield(ChunkResult{Err: err})
			return false
		}
		chunk := makeTextChunk("", false, nil)
		if event.Delta.StopReason != "" {
			switch event.Delta.StopReason {
			case StopReasonEndTurn, StopReasonStopSequence, StopReasonToolUse:
				chunk.Candidates[0].FinishReason = content_go_proto.Candidate_STOP
			case StopReasonMaxTokens:
				chunk.Candidates[0].FinishReason = content_go_proto.Candidate_MAX_TOKENS
			case StopReasonRefusal:
				chunk.Candidates[0].FinishReason = content_go_proto.Candidate_SAFETY
			case StopReasonPauseTurn:
				chunk.Candidates[0].FinishReason = content_go_proto.Candidate_OTHER
			default:
				chunk.Candidates[0].FinishReason = content_go_proto.Candidate_FINISH_REASON_UNSPECIFIED
			}
		}
		usage.OutputTokens = event.Usage.OutputTokens
		if !yield(ChunkResult{Chunk: chunk}) {
			return false
		}

	case EventTypeMessageStop:
		var event MessageStopEvent
		if err := json.Unmarshal([]byte(rawEvent.Data), &event); err != nil {
			yield(ChunkResult{Err: err})
			return false
		}
		if d.currentProcessor != nil {
			if !d.currentProcessor.HandleLastContentBlockStop() {
				return false
			}
		}

	case EventTypeContentBlockStart:
		var event ContentBlockStartEvent
		if err := json.Unmarshal([]byte(rawEvent.Data), &event); err != nil {
			yield(ChunkResult{Err: err})
			return false
		}
		switch event.ContentBlock.Type {
		case "text":
			d.currentProcessor = &textContentBlockProcessor{yield: yield}
		case "thinking":
			d.currentProcessor = &thinkingContentBlockProcessor{yield: yield}
		case "tool_use":
			if event.ContentBlock.Name == "json_mode" && req.GetGenerationConfig().GetResponseSchema() != nil {
				d.currentProcessor = &jsonModeContentBlockProcessor{
					wrapInArray: req.GetGenerationConfig().GetResponseSchema().GetType() == openapi_go_proto.Type_ARRAY,
					yield:       yield,
				}
			} else if streamToolCallArgs {
				d.currentProcessor = &antigravityToolUseContextContentBlockProcessor{yield: yield}
			} else {
				d.currentProcessor = &toolUseContextContentBlockProcessor{yield: yield}
			}
		default:
			d.currentProcessor = nil
		}
		if d.currentProcessor != nil {
			if !d.currentProcessor.HandleContentBlockStart(&event) {
				return false
			}
		}

	case EventTypeContentBlockDelta:
		var event ContentBlockDeltaEvent
		if err := json.Unmarshal([]byte(rawEvent.Data), &event); err != nil {
			yield(ChunkResult{Err: err})
			return false
		}
		if d.currentProcessor != nil {
			if !d.currentProcessor.HandleContentBlockDelta(&event) {
				return false
			}
		}

	case EventTypeContentBlockStop:
		var event ContentBlockStopEvent
		if err := json.Unmarshal([]byte(rawEvent.Data), &event); err != nil {
			yield(ChunkResult{Err: err})
			return false
		}
		if d.currentProcessor != nil {
			if !d.currentProcessor.HandleContentBlockStop(&event) {
				return false
			}
		}
	}
	return true
}

// textContentBlockProcessor handles "text" content blocks.
type textContentBlockProcessor struct {
	yield func(ChunkResult) bool
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.(*textContentBlockProcessor).HandleContentBlockStart @0x1426073e0 pclntab_size=32 conf=high
func (p *textContentBlockProcessor) HandleContentBlockStart(event *ContentBlockStartEvent) bool {
	return true
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.(*textContentBlockProcessor).HandleContentBlockDelta @0x142607400 pclntab_size=640 conf=high
func (p *textContentBlockProcessor) HandleContentBlockDelta(event *ContentBlockDeltaEvent) bool {
	if event.Delta.Type != "text_delta" {
		return true
	}
	return p.yield(ChunkResult{
		Chunk: makeTextChunk(event.Delta.Text, false, nil),
	})
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.(*textContentBlockProcessor).HandleContentBlockStop @0x142607680 pclntab_size=32 conf=high
func (p *textContentBlockProcessor) HandleContentBlockStop(event *ContentBlockStopEvent) bool {
	return true
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.(*textContentBlockProcessor).HandleLastContentBlockStop @0x1426076a0 pclntab_size=32 conf=high
func (p *textContentBlockProcessor) HandleLastContentBlockStop() bool {
	return true
}

// thinkingContentBlockProcessor handles "thinking" content blocks.
type thinkingContentBlockProcessor struct {
	yield func(ChunkResult) bool
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.(*thinkingContentBlockProcessor).HandleContentBlockStart @0x1426076c0 pclntab_size=32 conf=high
func (p *thinkingContentBlockProcessor) HandleContentBlockStart(event *ContentBlockStartEvent) bool {
	return true
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.(*thinkingContentBlockProcessor).HandleContentBlockDelta @0x1426076e0 pclntab_size=768 conf=high
func (p *thinkingContentBlockProcessor) HandleContentBlockDelta(event *ContentBlockDeltaEvent) bool {
	if event.Delta.Type != "thinking_delta" && event.Delta.Type != "signature_delta" {
		return true
	}
	return p.yield(ChunkResult{
		Chunk: makeTextChunk(event.Delta.Thinking, true, []byte(event.Delta.Signature)),
	})
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.(*thinkingContentBlockProcessor).HandleContentBlockStop @0x1426079e0 pclntab_size=32 conf=high
func (p *thinkingContentBlockProcessor) HandleContentBlockStop(event *ContentBlockStopEvent) bool {
	return true
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.(*thinkingContentBlockProcessor).HandleLastContentBlockStop @0x142607a00 pclntab_size=32 conf=high
func (p *thinkingContentBlockProcessor) HandleLastContentBlockStop() bool {
	return true
}

// toolUseContextContentBlockProcessor accumulates input_json_delta fragments and emits
// a complete FunctionCall part on content_block_stop.
type toolUseContextContentBlockProcessor struct {
	id          string
	name        string
	partialJSON string
	yield       func(ChunkResult) bool
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.(*toolUseContextContentBlockProcessor).HandleContentBlockStart @0x142607a20 pclntab_size=128 conf=high
func (p *toolUseContextContentBlockProcessor) HandleContentBlockStart(event *ContentBlockStartEvent) bool {
	p.id = event.ContentBlock.ID
	p.name = event.ContentBlock.Name
	return true
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.(*toolUseContextContentBlockProcessor).HandleContentBlockDelta @0x142607aa0 pclntab_size=192 conf=high
func (p *toolUseContextContentBlockProcessor) HandleContentBlockDelta(event *ContentBlockDeltaEvent) bool {
	if event.Delta.Type == "input_json_delta" {
		p.partialJSON += event.Delta.PartialJSON
	}
	return true
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.(*toolUseContextContentBlockProcessor).HandleContentBlockStop @0x142607b60 pclntab_size=704 conf=high
func (p *toolUseContextContentBlockProcessor) HandleContentBlockStop(event *ContentBlockStopEvent) bool {
	args, err := parseJSONArgumentsStruct(p.partialJSON)
	if err != nil {
		return false
	}
	return p.yield(ChunkResult{
		Chunk: makeFunctionCallChunk(&tool_go_proto.FunctionCall{
			Id:   p.id,
			Name: p.name,
			Args: args,
		}),
	})
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.(*toolUseContextContentBlockProcessor).HandleLastContentBlockStop @0x142607e20 pclntab_size=32 conf=high
func (p *toolUseContextContentBlockProcessor) HandleLastContentBlockStop() bool {
	return true
}

// antigravityToolUseContextContentBlockProcessor streams FunctionCall header on start
// and PartialArg string deltas on each input_json_delta.
type antigravityToolUseContextContentBlockProcessor struct {
	yield func(ChunkResult) bool
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.(*antigravityToolUseContextContentBlockProcessor).HandleContentBlockStart @0x142607e40 pclntab_size=640 conf=high
func (p *antigravityToolUseContextContentBlockProcessor) HandleContentBlockStart(event *ContentBlockStartEvent) bool {
	return p.yield(ChunkResult{
		Chunk: makeFunctionCallChunk(&tool_go_proto.FunctionCall{
			Id:   event.ContentBlock.ID,
			Name: event.ContentBlock.Name,
		}),
	})
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.(*antigravityToolUseContextContentBlockProcessor).HandleContentBlockDelta @0x1426080c0 pclntab_size=832 conf=high
func (p *antigravityToolUseContextContentBlockProcessor) HandleContentBlockDelta(event *ContentBlockDeltaEvent) bool {
	if event.Delta.Type != "input_json_delta" {
		return true
	}
	return p.yield(ChunkResult{
		Chunk: makeFunctionCallChunk(&tool_go_proto.FunctionCall{
			PartialArgs: []*tool_go_proto.PartialArg{
				{
					Delta: &tool_go_proto.PartialArg_StringValue{
						StringValue: event.Delta.PartialJSON,
					},
				},
			},
		}),
	})
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.(*antigravityToolUseContextContentBlockProcessor).HandleContentBlockStop @0x142608400 pclntab_size=32 conf=high
func (p *antigravityToolUseContextContentBlockProcessor) HandleContentBlockStop(event *ContentBlockStopEvent) bool {
	return true
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.(*antigravityToolUseContextContentBlockProcessor).HandleLastContentBlockStop @0x142608420 pclntab_size=32 conf=high
func (p *antigravityToolUseContextContentBlockProcessor) HandleLastContentBlockStop() bool {
	return true
}

// jsonModeContentBlockProcessor converts "json_mode" tool_use input_json_delta chunks
// back into plain text JSON (optionally wrapped in a JSON array for Type_ARRAY schemas).
type jsonModeContentBlockProcessor struct {
	wrapInArray bool
	yield       func(ChunkResult) bool
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.(*jsonModeContentBlockProcessor).HandleContentBlockStart @0x142608440 pclntab_size=1024 conf=high
func (p *jsonModeContentBlockProcessor) HandleContentBlockStart(event *ContentBlockStartEvent) bool {
	if !p.wrapInArray {
		return true
	}
	if event.Index == 0 {
		return p.yield(ChunkResult{
			Chunk: makeTextChunk("[", false, nil),
		})
	}
	if event.Index > 0 {
		return p.yield(ChunkResult{
			Chunk: makeTextChunk(",", false, nil),
		})
	}
	return true
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.(*jsonModeContentBlockProcessor).HandleContentBlockDelta @0x142608840 pclntab_size=608 conf=high
func (p *jsonModeContentBlockProcessor) HandleContentBlockDelta(event *ContentBlockDeltaEvent) bool {
	if !p.wrapInArray && event.Index > 0 {
		return true
	}
	return p.yield(ChunkResult{
		Chunk: makeTextChunk(event.Delta.PartialJSON, false, nil),
	})
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.(*jsonModeContentBlockProcessor).HandleContentBlockStop @0x142608aa0 pclntab_size=32 conf=high
func (p *jsonModeContentBlockProcessor) HandleContentBlockStop(event *ContentBlockStopEvent) bool {
	return true
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.(*jsonModeContentBlockProcessor).HandleLastContentBlockStop @0x142608ac0 pclntab_size=544 conf=high
func (p *jsonModeContentBlockProcessor) HandleLastContentBlockStop() bool {
	if !p.wrapInArray {
		return true
	}
	return p.yield(ChunkResult{
		Chunk: makeTextChunk("]", false, nil),
	})
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.parseJSONArgumentsStruct @0x142608ce0 pclntab_size=352 conf=high
func parseJSONArgumentsStruct(jsonStr string) (*structpb.Struct, error) {
	if jsonStr == "" {
		return nil, nil
	}
	var args map[string]any
	if err := json.Unmarshal([]byte(jsonStr), &args); err != nil {
		return nil, fmt.Errorf("failed to parse JSON arguments: %w", err)
	}
	return structpb.NewStruct(args)
}

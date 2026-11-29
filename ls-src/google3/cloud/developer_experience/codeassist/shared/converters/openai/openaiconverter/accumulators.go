package openaiconverter

import (
	"encoding/json"
	"fmt"

	"google.golang.org/protobuf/types/known/structpb"
	"lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	"lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	"lsrestored/gen/google/cloud/aiplatform/master/tool_go_proto"
)

// Accumulator aggregates streamed OpenAI ChatCompletionChunk deltas (such as
// fragmented tool call JSON arguments) into complete GenerateContentResponses.
type Accumulator interface {
	Accept(chunk ChatCompletionChunk) (*prediction_service_go_proto.GenerateContentResponse, bool, error)
}

type functionCallAccumulator struct {
	response       *prediction_service_go_proto.GenerateContentResponse
	functionCall   *tool_go_proto.FunctionCall
	jsonArgsString string
	started        bool
	currentIndex   int64
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.parseJSONArgumentsStruct @0x142c6d7c0 pclntab_size=576 conf=high
func parseJSONArgumentsStruct(argsJSON string) (*structpb.Struct, error) {
	var argsMap map[string]any
	if err := json.Unmarshal([]byte(argsJSON), &argsMap); err != nil {
		return nil, fmt.Errorf("parse JSON arguments: %w: %w", err, errInternal)
	}
	s, err := structpb.NewStruct(argsMap)
	if err != nil {
		return nil, fmt.Errorf("build struct from JSON arguments: %w: %w", err, errInternal)
	}
	return s, nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.(*functionCallAccumulator).Accept @0x142c6da00 pclntab_size=2112 conf=high
func (a *functionCallAccumulator) Accept(chunk ChatCompletionChunk) (*prediction_service_go_proto.GenerateContentResponse, bool, error) {
	if len(chunk.Choices) == 0 {
		return nil, false, fmt.Errorf("no choices in chunk: %v: %w", chunk, errInternal)
	}
	choice := chunk.Choices[0]

	replay := false
	if len(choice.Delta.ToolCalls) > 0 {
		tc := choice.Delta.ToolCalls[0]
		isNewCall := (tc.ID != "" && a.functionCall.Id != tc.ID) ||
			(tc.Function.Name != "" && a.functionCall.Name != tc.Function.Name) ||
			tc.Index > a.currentIndex

		if a.started && isNewCall {
			replay = true
		} else {
			a.started = true
			if tc.Index > a.currentIndex {
				a.currentIndex = tc.Index
			}
			if tc.Function.Name != "" {
				a.functionCall.Name = tc.Function.Name
			}
			if tc.ID != "" {
				a.functionCall.Id = tc.ID
			}
			if tc.Function.Arguments != "" {
				a.jsonArgsString += tc.Function.Arguments
			}
		}
	}

	if choice.FinishReason != "tool_calls" && !replay {
		return nil, false, nil
	}

	if a.jsonArgsString != "" {
		args, err := parseJSONArgumentsStruct(a.jsonArgsString)
		if err != nil {
			return nil, replay, fmt.Errorf("parse tool call arguments: %w", err)
		}
		a.functionCall.Args = args
	}

	var finishReason content_go_proto.Candidate_FinishReason
	switch choice.FinishReason {
	case "stop", "tool_calls":
		finishReason = content_go_proto.Candidate_STOP
	case "length":
		finishReason = content_go_proto.Candidate_MAX_TOKENS
	case "content_filter":
		finishReason = content_go_proto.Candidate_SAFETY
	default:
		finishReason = content_go_proto.Candidate_FINISH_REASON_UNSPECIFIED
	}

	resp := &prediction_service_go_proto.GenerateContentResponse{
		ResponseId:   chunk.ID,
		ModelVersion: chunk.Model,
		Candidates: []*content_go_proto.Candidate{
			{
				FinishReason: finishReason,
				Content: &content_go_proto.Content{
					Role: "model",
					Parts: []*content_go_proto.Part{
						{
							Data: &content_go_proto.Part_FunctionCall{
								FunctionCall: a.functionCall,
							},
						},
					},
				},
			},
		},
	}
	if !replay {
		resp.UsageMetadata = oaiCompletionUsageToTokenUsage(chunk.Usage)
	}
	return resp, replay, nil
}

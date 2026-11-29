package codeassistclient

import (
	"context"
	"encoding/json"
	"fmt"
	"strings"

	"google.golang.org/protobuf/encoding/protojson"
	"google.golang.org/protobuf/proto"

	aiplatformpb "lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	baicentitlementpb "lsrestored/gen/google/cloud/businessaicode/entitlement_go_proto"
	baicodepb "lsrestored/gen/google/cloud/businessaicode/v1main_prediction_service_go_proto"
	aicodepb "lsrestored/gen/google/gca/aicode/v1main_prediction_service_go_proto"
	creditspb "lsrestored/gen/google/internal_/cloud/code/v1internal/credits_go_proto"
	predpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters"
	"lsrestored/google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter"
	"lsrestored/google3/cloud/developer_experience/codeassist/shared/converters/baicode/baicodeconverter"
	"lsrestored/google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters"
	"lsrestored/google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter"
)

const (
	aicodeDefaultExperience = "chat-gemini-3.1-pro-low"
	anthropicBlockBindBeta  = "thinking-binding-controls-2026-08-01"
)

// toStreamResponseChunk splits a raw SSE event frame into its event name and data payload.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.toStreamResponseChunk @0x142d7ffe0 pclntab_size=512 conf=high
func toStreamResponseChunk(raw string) streamResponseChunk {
	var out streamResponseChunk
	for _, line := range strings.Split(raw, "\n") {
		line = strings.TrimSpace(line)
		switch {
		case strings.HasPrefix(line, "event:"):
			out.EventChunk = strings.TrimSpace(strings.TrimPrefix(line, "event:"))
		case strings.HasPrefix(line, "data:"):
			data := strings.TrimSpace(strings.TrimPrefix(line, "data:"))
			if out.DataChunk == "" {
				out.DataChunk = data
			} else {
				out.DataChunk += "\n" + data
			}
		}
	}
	return out
}

// =============================================================================
// Anthropic Converter
// =============================================================================

// anthropicConverter adapts between internal CCPA GenerateContent protos and
// Vertex/Gateway Anthropic Messages payloads. Layout verified in typedump (size=96).
type anthropicConverter struct {
	modelInfo       *commonpb.ModelInfo
	decoder         *anthropicconverter.StreamDecoder
	req             *aiplatformpb.GenerateContentRequest
	usage           anthropicconverter.Usage
	forStreaming    bool
	blockBinding    bool
	requestID       string
	currentResponse *predpb.GenerateContentResponse
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*anthropicConverter).ToRequestPayload @0x142d801e0 pclntab_size=672 conf=high
func (c *anthropicConverter) ToRequestPayload(ctx context.Context, req *predpb.GenerateContentRequest) ([]byte, map[string]string, error) {
	if req == nil {
		return nil, nil, fmt.Errorf("request is nil")
	}
	c.req = req.GetRequest()
	supportsAdaptive := c.modelInfo.GetModelFeatures().GetSupportsAdaptiveThinking()
	aReq, err := anthropicconverter.ToAnthropicRequest(ctx, c.req, c.forStreaming, "", supportsAdaptive)
	if err != nil {
		return nil, nil, err
	}
	anthropicconverter.SetCacheControlForJetski(aReq)

	var headers map[string]string
	if c.blockBinding {
		if aReq != nil && aReq.Thinking != nil && aReq.Thinking.Type == "adaptive" {
			aReq.Thinking.BlockBinding = &anthropicconverter.BlockBinding{
				PrefixMismatchBehavior: "drop_block",
			}
		}
		headers = map[string]string{
			"anthropic-beta": anthropicBlockBindBeta,
		}
	}

	payload, err := json.Marshal(aReq)
	if err != nil {
		return nil, nil, err
	}
	return payload, headers, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*anthropicConverter).ToGenerateContentResponse @0x142d80480 pclntab_size=640 conf=high
func (c *anthropicConverter) ToGenerateContentResponse(ctx context.Context, body string) (*predpb.GenerateContentResponse, error) {
	var resp anthropicconverter.Response
	if err := json.Unmarshal([]byte(body), &resp); err != nil {
		return nil, fmt.Errorf("unable to unmarshal anthropic response: %w", err)
	}
	vertexResp, err := anthropicconverter.ToVertexGenerateContentResponse(ctx, resp)
	if err != nil {
		return nil, err
	}
	c.populateMetadata(vertexResp)
	return &predpb.GenerateContentResponse{Response: vertexResp}, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*anthropicConverter).ToStreamGenerateContentResponse @0x142d80700 pclntab_size=1088 conf=high
// Closure func1 @0x142db8160 folded inline.
func (c *anthropicConverter) ToStreamGenerateContentResponse(ctx context.Context, chunk streamResponseChunk) (*predpb.GenerateContentResponse, error) {
	if chunk.EventChunk == "" {
		return nil, fmt.Errorf("empty event type in chunk")
	}
	if chunk.EventChunk == string(anthropicconverter.EventTypeMessageStart) {
		var start anthropicconverter.MessageStartEvent
		if err := json.Unmarshal([]byte(chunk.DataChunk), &start); err == nil && start.Message.ID != "" {
			c.requestID = start.Message.ID
		}
	}
	if c.decoder == nil {
		c.decoder = &anthropicconverter.StreamDecoder{}
	}

	c.currentResponse = nil
	var decodeErr error
	raw := &anthropicconverter.RawEvent{
		Event: chunk.EventChunk,
		Data:  chunk.DataChunk,
	}
	c.decoder.DecodeEvent(ctx, c.req, raw, func(res anthropicconverter.ChunkResult) bool {
		if res.Err != nil {
			decodeErr = res.Err
			return false
		}
		if res.Chunk != nil {
			c.populateMetadata(res.Chunk)
			c.currentResponse = &predpb.GenerateContentResponse{Response: res.Chunk}
		}
		return true
	}, &c.usage, true)

	if decodeErr != nil {
		return nil, fmt.Errorf("failed to decode event: %s", decodeErr.Error())
	}
	return c.currentResponse, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*anthropicConverter).populateMetadata @0x142d80b40 pclntab_size=480 conf=high
func (c *anthropicConverter) populateMetadata(resp *aiplatformpb.GenerateContentResponse) {
	if resp == nil {
		return
	}
	if resp.ModelVersion == "" {
		resp.ModelVersion = vertexModelID(c.modelInfo)
	}
	if resp.ResponseId == "" && c.requestID != "" {
		resp.ResponseId = c.requestID
	}
}

// =============================================================================
// OpenAI Chat Completions Converter
// =============================================================================

// openaiConverter adapts between internal CCPA GenerateContent protos and
// OpenAI Chat Completions payloads. Layout verified in typedump (size=32).
type openaiConverter struct {
	modelInfo    *commonpb.ModelInfo
	accumulator  openaiconverter.Accumulator
	forStreaming bool
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*openaiConverter).ToRequestPayload @0x142d80d20 pclntab_size=1440 conf=high
func (c *openaiConverter) ToRequestPayload(_ context.Context, req *predpb.GenerateContentRequest) ([]byte, map[string]string, error) {
	if req == nil {
		return nil, nil, fmt.Errorf("request is nil")
	}
	modelID := vertexModelID(c.modelInfo)
	opts := &openaiconverter.ChatCompletionsOptions{
		IncludeReasoningContent: c.modelInfo.GetModelFeatures().GetSupportsThinking(),
	}
	params, err := openaiconverter.ToChatCompletionsRequest(req.GetRequest(), modelID, opts)
	if err != nil {
		return nil, nil, fmt.Errorf("failed to convert request to OpenAI format: %w", err)
	}
	raw, err := json.Marshal(params)
	if err != nil {
		return nil, nil, fmt.Errorf("failed to marshal request body: %w", err)
	}
	if !c.forStreaming {
		return raw, nil, nil
	}
	var obj map[string]any
	if err := json.Unmarshal(raw, &obj); err != nil {
		return nil, nil, fmt.Errorf("failed to unmarshal request body: %w", err)
	}
	obj["stream"] = true
	payload, err := json.Marshal(obj)
	if err != nil {
		return nil, nil, fmt.Errorf("failed to marshal request body: %w", err)
	}
	return payload, nil, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*openaiConverter).ToStreamGenerateContentResponse @0x142d812c0 pclntab_size=512 conf=high
func (c *openaiConverter) ToStreamGenerateContentResponse(_ context.Context, chunk streamResponseChunk) (*predpb.GenerateContentResponse, error) {
	resp, acc, err := openaiconverter.ProcessSSEEvents(chunk.DataChunk, c.accumulator)
	c.accumulator = acc
	if err != nil {
		return nil, fmt.Errorf("failed to process events for chunk %q: %w", chunk.DataChunk, err)
	}
	if resp == nil {
		return nil, nil
	}
	return &predpb.GenerateContentResponse{Response: resp}, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*openaiConverter).ToGenerateContentResponse @0x142d814c0 pclntab_size=448 conf=high
func (c *openaiConverter) ToGenerateContentResponse(_ context.Context, body string) (*predpb.GenerateContentResponse, error) {
	cc, err := openaiconverter.ToOpenAIChatCompletionChunk(body)
	if err != nil {
		return nil, fmt.Errorf("converting chunk to OpenAI ChatCompletion: %w", err)
	}
	resp, err := openaiconverter.ChatCompletionToGenerateContentResponse(cc)
	if err != nil {
		return nil, fmt.Errorf("converting ChatCompletion to GenerateContentResponse: %w", err)
	}
	return &predpb.GenerateContentResponse{Response: resp}, nil
}

// =============================================================================
// OpenAI Responses API Converter
// =============================================================================

// openaiResponsesConverter adapts between internal CCPA GenerateContent protos and
// OpenAI Responses API payloads. Layout verified in typedump (size=88).
type openaiResponsesConverter struct {
	modelInfo    *commonpb.ModelInfo
	forStreaming bool
	state        openaiconverter.ResponsesStreamState
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*openaiResponsesConverter).ToRequestPayload @0x142d81680 pclntab_size=448 conf=high
func (c *openaiResponsesConverter) ToRequestPayload(_ context.Context, req *predpb.GenerateContentRequest) ([]byte, map[string]string, error) {
	if req == nil {
		return nil, nil, fmt.Errorf("request is nil")
	}
	modelID := vertexModelID(c.modelInfo)
	payload, err := openaiconverter.ToResponsesRequestWithOptions(req.GetRequest(), modelID, openaiconverter.ResponsesRequestOptions{
		Stream: c.forStreaming,
	})
	if err != nil {
		return nil, nil, fmt.Errorf("failed to convert request to OpenAI Responses format: %w", err)
	}
	return payload, nil, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*openaiResponsesConverter).ToGenerateContentResponse @0x142d81840 pclntab_size=320 conf=high
func (c *openaiResponsesConverter) ToGenerateContentResponse(_ context.Context, body string) (*predpb.GenerateContentResponse, error) {
	resp, err := openaiconverter.ResponseToGenerateContentResponse(body)
	if err != nil {
		return nil, fmt.Errorf("converting OpenAI response to GenerateContentResponse: %w", err)
	}
	return &predpb.GenerateContentResponse{Response: resp}, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*openaiResponsesConverter).ToStreamGenerateContentResponse @0x142d81980 pclntab_size=800 conf=high
func (c *openaiResponsesConverter) ToStreamGenerateContentResponse(_ context.Context, chunk streamResponseChunk) (*predpb.GenerateContentResponse, error) {
	resp, nextState, err := openaiconverter.ProcessResponsesSSEEvent(chunk.DataChunk, c.state)
	c.state = nextState
	if err != nil {
		return nil, fmt.Errorf("failed to process OpenAI Responses event %q: %w", chunk.DataChunk, err)
	}
	if resp == nil {
		return nil, nil
	}
	return &predpb.GenerateContentResponse{Response: resp}, nil
}

// =============================================================================
// Gemini (Vertex AI v1) Converter
// =============================================================================

// geminiConverter adapts between internal CCPA GenerateContent protos and
// Vertex AI v1 / GenAI JSON payloads. Layout verified in typedump (size=8).
type geminiConverter struct {
	modelInfo *commonpb.ModelInfo
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*geminiConverter).ToRequestPayload @0x142d81ca0 pclntab_size=256 conf=high
func (c *geminiConverter) ToRequestPayload(_ context.Context, req *predpb.GenerateContentRequest) ([]byte, map[string]string, error) {
	if req == nil {
		return nil, nil, fmt.Errorf("request is nil")
	}
	v1Req, err := convertToVertexV1(req, c.modelInfo)
	if err != nil {
		return nil, nil, err
	}
	payload, err := protojson.Marshal(v1Req)
	if err != nil {
		return nil, nil, err
	}
	return payload, nil, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*geminiConverter).ToGenerateContentResponse @0x142d81da0 pclntab_size=320 conf=high
func (c *geminiConverter) ToGenerateContentResponse(_ context.Context, body string) (*predpb.GenerateContentResponse, error) {
	resp := &aiplatformpb.GenerateContentResponse{}
	if err := (protojson.UnmarshalOptions{DiscardUnknown: true}).Unmarshal([]byte(body), resp); err != nil {
		return nil, err
	}
	return &predpb.GenerateContentResponse{Response: resp}, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*geminiConverter).ToStreamGenerateContentResponse @0x142d81ee0 pclntab_size=128 conf=high
func (c *geminiConverter) ToStreamGenerateContentResponse(ctx context.Context, chunk streamResponseChunk) (*predpb.GenerateContentResponse, error) {
	return c.ToGenerateContentResponse(ctx, chunk.DataChunk)
}

// =============================================================================
// Business AI Code (BAIC) Converter
// =============================================================================

// baicodeConverter adapts between internal CCPA GenerateContent protos and
// Business AI Code (google.cloud.businessaicode.v1main) payloads. Layout verified in typedump (size=8).
type baicodeConverter struct {
	entitlement *Entitlement
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*baicodeConverter).ToRequestPayload @0x142d81f60 pclntab_size=1536 conf=high
func (c *baicodeConverter) ToRequestPayload(_ context.Context, req *predpb.GenerateContentRequest) ([]byte, map[string]string, error) {
	if req == nil {
		return nil, nil, fmt.Errorf("request is nil")
	}
	cloned := proto.Clone(req).(*predpb.GenerateContentRequest)

	var promptID, requestID, trajectoryID string
	if labels := cloned.GetRequest().GetLabels(); labels != nil {
		if v, ok := labels["prompt_id"]; ok {
			promptID = v
			delete(labels, "prompt_id")
		}
		if v, ok := labels["request_id"]; ok {
			requestID = v
			delete(labels, "request_id")
		}
		if v, ok := labels["trajectory_id"]; ok {
			trajectoryID = v
			delete(labels, "trajectory_id")
		}
		for k, v := range labels {
			labels[k] = strings.ToLower(v)
		}
	}
	if requestID == "" {
		requestID = cloned.GetRequestId()
	}

	headers := make(map[string]string)
	if promptID != "" {
		headers["X-Aicode-Prompt-Id"] = promptID
	}
	if requestID != "" {
		headers["X-Aicode-Request-Id"] = requestID
	}
	if trajectoryID != "" {
		headers["X-Aicode-Trajectory-Id"] = trajectoryID
	}

	baicReq, err := baicodeconverter.ToBusinessAICodeGenerateContentRequest(cloned)
	if err != nil {
		return nil, nil, err
	}
	if c.entitlement != nil && c.entitlement.UserTier != "" {
		baicReq.Entitlement = &baicentitlementpb.Entitlement{
			UserTier: c.entitlement.UserTier,
		}
	}
	payload, err := protojson.Marshal(baicReq)
	if err != nil {
		return nil, nil, err
	}
	return payload, headers, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*baicodeConverter).ToGenerateContentResponse @0x142d82560 pclntab_size=352 conf=high
func (c *baicodeConverter) ToGenerateContentResponse(_ context.Context, body string) (*predpb.GenerateContentResponse, error) {
	resp := &baicodepb.GenerateContentResponse{}
	if err := (protojson.UnmarshalOptions{DiscardUnknown: true}).Unmarshal([]byte(body), resp); err != nil {
		return nil, err
	}
	vertexResp, err := baicode_converters.VertexToBAICodeGenerateContentResponseConverterWithErr.Backward(resp)
	if err != nil {
		return nil, err
	}
	return &predpb.GenerateContentResponse{Response: vertexResp}, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*baicodeConverter).ToStreamGenerateContentResponse @0x142d826c0 pclntab_size=384 conf=high
func (c *baicodeConverter) ToStreamGenerateContentResponse(_ context.Context, chunk streamResponseChunk) (*predpb.GenerateContentResponse, error) {
	resp := &baicodepb.GenerateContentResponse{}
	if err := (protojson.UnmarshalOptions{DiscardUnknown: true}).Unmarshal([]byte(chunk.DataChunk), resp); err != nil {
		return nil, err
	}
	vertexResp, err := baicode_converters.VertexToBAICodeGenerateContentResponseConverterWithErr.Backward(resp)
	if err != nil {
		return nil, err
	}
	return &predpb.GenerateContentResponse{Response: vertexResp}, nil
}

// =============================================================================
// AICode Converter
// =============================================================================

// aicodeConverter adapts between internal CCPA GenerateContent protos and
// Consumer AI Code (google.gca.aicode.v1main) payloads. Layout verified in typedump (size=16).
type aicodeConverter struct {
	modelInfo   *commonpb.ModelInfo
	entitlement *Entitlement
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*aicodeConverter).ToRequestPayload @0x142d82840 pclntab_size=1120 conf=high
func (c *aicodeConverter) ToRequestPayload(_ context.Context, req *predpb.GenerateContentRequest) ([]byte, map[string]string, error) {
	if req == nil {
		return nil, nil, fmt.Errorf("request is nil")
	}
	if req.GetRequest() == nil {
		return nil, nil, fmt.Errorf("vertex request is nil")
	}
	aicodeReq := aicode_converters.VertexToAICodeGenerateContentRequestConverter.Forward(req.GetRequest())
	if tc := aicodeReq.GetGenerationConfig().GetThinkingConfig(); tc != nil && tc.ThinkingLevel != nil {
		if *tc.ThinkingLevel == aicodepb.GenerationConfig_ThinkingConfig_THINKING_LEVEL_UNSPECIFIED {
			tc.ThinkingLevel = nil
		} else {
			tc.ThinkingBudget = nil
		}
	}

	var enabledCredits []aicodepb.Credit_CreditType
	for _, ct := range req.GetEnabledCreditTypes() {
		if ct == creditspb.Credits_GOOGLE_ONE_AI {
			enabledCredits = append(enabledCredits, aicodepb.Credit_GOOGLE_ONE_AI)
		}
	}
	aicodeReq.Inference = &aicodepb.GenerateContentRequest_Aicode{
		Aicode: &aicodepb.AiCodeConfig{
			Experience:     aicodeDefaultExperience,
			EnabledCredits: enabledCredits,
		},
	}
	if c.entitlement != nil && c.entitlement.UserTier != "" {
		aicodeReq.Entitlement = &aicodepb.Entitlement{
			UserTier: c.entitlement.UserTier,
		}
	}

	payload, err := protojson.Marshal(aicodeReq)
	if err != nil {
		return nil, nil, err
	}
	return payload, nil, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*aicodeConverter).ToGenerateContentResponse @0x142d82ca0 pclntab_size=576 conf=high
func (c *aicodeConverter) ToGenerateContentResponse(_ context.Context, body string) (*predpb.GenerateContentResponse, error) {
	resp := &aicodepb.GenerateContentResponse{}
	if err := (protojson.UnmarshalOptions{DiscardUnknown: true}).Unmarshal([]byte(body), resp); err != nil {
		return nil, err
	}
	vertexResp, err := aicode_converters.VertexToAICodeGenerateContentResponseConverterWithErr.Backward(resp)
	if err != nil {
		return nil, err
	}
	out := &predpb.GenerateContentResponse{
		Response: vertexResp,
	}
	if cum := resp.GetCreditUsageMetadata(); cum != nil {
		out.ConsumedCredits = toCCPACredits(cum.GetConsumedCredits())
		out.RemainingCredits = toCCPACredits(cum.GetRemainingCredits())
	}
	return out, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.toCCPACredits @0x142d82ee0 pclntab_size=416 conf=high
func toCCPACredits(in []*aicodepb.Credit) []*creditspb.Credits {
	if len(in) == 0 {
		return nil
	}
	out := make([]*creditspb.Credits, 0, len(in))
	for _, c := range in {
		if c == nil {
			continue
		}
		var ct creditspb.Credits_CreditType
		if c.GetCreditType() == aicodepb.Credit_GOOGLE_ONE_AI {
			ct = creditspb.Credits_GOOGLE_ONE_AI
		}
		out = append(out, &creditspb.Credits{
			CreditType:                  ct,
			CreditAmount:                c.GetCreditAmount(),
			MinimumCreditAmountForUsage: c.GetMinimumUsableCreditAmount(),
		})
	}
	return out
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*aicodeConverter).ToStreamGenerateContentResponse @0x142d83080 pclntab_size=128 conf=high
func (c *aicodeConverter) ToStreamGenerateContentResponse(ctx context.Context, chunk streamResponseChunk) (*predpb.GenerateContentResponse, error) {
	return c.ToGenerateContentResponse(ctx, chunk.DataChunk)
}

package anthropicconverter

import (
	"bytes"
	"context"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"mime"
	"strconv"
	"strings"

	"google.golang.org/protobuf/types/known/structpb"

	content_go_proto "lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	openapi_go_proto "lsrestored/gen/google/cloud/aiplatform/master/openapi_go_proto"
	prediction_service_go_proto "lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	tool_go_proto "lsrestored/gen/google/cloud/aiplatform/master/tool_go_proto"
)

// Anthropic SSE event types observed in (*StreamDecoder).DecodeEvent.
type EventType string

const (
	EventTypeMessageStart      EventType = "message_start"
	EventTypeMessageDelta      EventType = "message_delta"
	EventTypeMessageStop       EventType = "message_stop"
	EventTypeContentBlockStart EventType = "content_block_start"
	EventTypeContentBlockDelta EventType = "content_block_delta"
	EventTypeContentBlockStop  EventType = "content_block_stop"
	EventTypePing              EventType = "ping"
)

// ResponseType identifies the Anthropic Messages response object type.
type ResponseType string

// StopReason identifies why Anthropic generation stopped.
type StopReason string

const (
	StopReasonEndTurn      StopReason = "end_turn"
	StopReasonMaxTokens    StopReason = "max_tokens"
	StopReasonStopSequence StopReason = "stop_sequence"
	StopReasonToolUse      StopReason = "tool_use"
	StopReasonPauseTurn    StopReason = "pause_turn"
	StopReasonRefusal      StopReason = "refusal"
)

// BlockBinding configures Anthropic thinking block prefix mismatch handling
// (set by codeassistclient when anthropic-beta thinking-binding-controls-2026-08-01 is active).
type BlockBinding struct {
	PrefixMismatchBehavior string `json:"prefix_mismatch_behavior,omitzero"`
}

// ThinkingConfig configures Anthropic extended / adaptive thinking.
type ThinkingConfig struct {
	Type         string        `json:"type,omitzero"`
	BudgetTokens int           `json:"budget_tokens,omitzero"`
	Display      string        `json:"display,omitzero"`
	BlockBinding *BlockBinding `json:"block_binding,omitzero"`
}

// OutputConfig configures Anthropic output effort level for adaptive thinking.
type OutputConfig struct {
	Effort string `json:"effort,omitzero"`
}

// Metadata carries per-request user metadata.
type Metadata struct {
	UserID string `json:"user_id,omitzero"`
}

// ToolChoice specifies Anthropic tool selection mode.
type ToolChoice struct {
	Type string `json:"type,omitzero"`
	Name string `json:"name,omitzero"`
}

// ToolInputSchema holds either a Vertex OpenAPI schema or a pre-encoded raw JSON schema.
//
// Note: In the original Go 1.28 binary built with GOEXPERIMENT=jsonv2, RawSchema had type
// encoding/json/jsontext.Value. Under standard Go 1.26 (without GOEXPERIMENT=jsonv2),
// json.RawMessage has the identical []byte representation and JSON marshaling semantics.
type ToolInputSchema struct {
	Schema    *openapi_go_proto.Schema
	RawSchema json.RawMessage
}

// Tool represents an Anthropic tool declaration.
type Tool struct {
	Name         string            `json:"name,omitzero"`
	Description  string            `json:"description,omitzero"`
	InputSchema  ToolInputSchema   `json:"input_schema,omitzero"`
	CacheControl map[string]string `json:"cache_control,omitzero"`
}

// ContentSource describes an inline base64 or URL media source.
type ContentSource struct {
	Type      string `json:"type,omitzero"`
	MediaType string `json:"media_type,omitzero"`
	Data      string `json:"data,omitzero"`
	URL       string `json:"url,omitzero"`
}

// Content represents an Anthropic content block (or streaming delta payload).
type Content struct {
	Type         string            `json:"type,omitzero"`
	Name         string            `json:"name,omitzero"`
	ID           string            `json:"id,omitzero"`
	Text         string            `json:"text,omitzero"`
	Thinking     string            `json:"thinking,omitzero"`
	Signature    string            `json:"signature,omitzero"`
	PartialJSON  string            `json:"partial_json,omitzero"`
	Source       ContentSource     `json:"source,omitzero"`
	ToolUseID    string            `json:"tool_use_id,omitzero"`
	Content      []Content         `json:"content,omitzero"`
	Input        *structpb.Struct  `json:"input,omitzero"`
	CacheControl map[string]string `json:"cache_control,omitzero"`
}

// Message represents a single role-attributed Anthropic conversation turn.
type Message struct {
	Role    string    `json:"role,omitzero"`
	Content []Content `json:"content,omitzero"`
}

// Request is the wire payload for Anthropic Messages API (Vertex / Anthropic).
type Request struct {
	AnthropicVersion string          `json:"anthropic_version,omitzero"`
	MaxTokens        int             `json:"max_tokens,omitzero"`
	Messages         []Message       `json:"messages,omitzero"`
	Tools            []Tool          `json:"tools,omitzero"`
	ToolChoice       ToolChoice      `json:"tool_choice,omitzero"`
	Thinking         *ThinkingConfig `json:"thinking,omitzero"`
	Model            string          `json:"model,omitzero"`
	Stream           bool            `json:"stream,omitzero"`
	System           []Content       `json:"system,omitzero"`
	Metadata         *Metadata       `json:"metadata,omitzero"`
	Temperature      float32         `json:"temperature,omitzero"`
	TopP             float32         `json:"top_p,omitzero"`
	TopK             int             `json:"top_k,omitzero"`
	StopSequences    []string        `json:"stop_sequences,omitzero"`
	OutputConfig     *OutputConfig   `json:"output_config,omitzero"`
}

// Usage holds token usage statistics returned by Anthropic.
type Usage struct {
	InputTokens              int `json:"input_tokens,omitzero"`
	OutputTokens             int `json:"output_tokens,omitzero"`
	TotalTokens              int `json:"total_tokens,omitzero"`
	CacheCreationInputTokens int `json:"cache_creation_input_tokens,omitzero"`
	CacheReadInputTokens     int `json:"cache_read_input_tokens,omitzero"`
}

// ResponseError represents an Anthropic API error payload.
type ResponseError struct {
	Type    string `json:"type,omitzero"`
	Message string `json:"message,omitzero"`
}

// InputTransformation records a server-side input transformation reported by Anthropic.
type InputTransformation struct {
	Type   string `json:"type,omitzero"`
	Path   string `json:"path,omitzero"`
	Reason string `json:"reason,omitzero"`
}

// Response is the wire payload for Anthropic Messages API responses.
type Response struct {
	ID                   string                `json:"id,omitzero"`
	Type                 ResponseType          `json:"type,omitzero"`
	Model                string                `json:"model,omitzero"`
	Content              []Content             `json:"content,omitzero"`
	Usage                Usage                 `json:"usage"`
	StopReason           StopReason            `json:"stop_reason,omitzero"`
	Error                *ResponseError        `json:"error,omitzero"`
	InputTransformations []InputTransformation `json:"input_transformations,omitzero"`
}

// RawEvent holds a raw SSE event name and JSON data payload.
type RawEvent struct {
	Event string `json:"event,omitzero"`
	Data  string `json:"data,omitzero"`
}

// Event is embedded in all decoded Anthropic SSE events.
type Event struct {
	Type EventType `json:"type,omitzero"`
}

func (e *Event) setEventType(t EventType) {
	e.Type = t
}

// MessageStartEvent is the payload for "message_start" SSE events.
type MessageStartEvent struct {
	Event
	Message Response `json:"message,omitzero"`
}

// MessageDeltaEvent is the payload for "message_delta" SSE events.
type MessageDeltaEvent struct {
	Event
	Delta                Response              `json:"delta,omitzero"`
	Usage                Usage                 `json:"usage,omitzero"`
	InputTransformations []InputTransformation `json:"input_transformations,omitzero"`
}

// MessageStopEvent is the payload for "message_stop" SSE events.
type MessageStopEvent struct {
	Event
}

// ContentBlockEvent is embedded in content block SSE events.
type ContentBlockEvent struct {
	Event
	Index int `json:"index,omitzero"`
}

// ContentBlockStartEvent is the payload for "content_block_start" SSE events.
type ContentBlockStartEvent struct {
	ContentBlockEvent
	ContentBlock Content `json:"content_block,omitzero"`
}

// ContentBlockDeltaEvent is the payload for "content_block_delta" SSE events.
type ContentBlockDeltaEvent struct {
	ContentBlockEvent
	Delta Content `json:"delta,omitzero"`
}

// ContentBlockStopEvent is the payload for "content_block_stop" SSE events.
type ContentBlockStopEvent struct {
	ContentBlockEvent
}

// Static globals verified in .data/.rdata:
//   - glob[0x14c868a88]: ephemeralCacheControl = map[string]string{"type": "ephemeral"}
//   - glob[0x14c781e20]: defaultToolInputSchema = `{"type":"object","properties":{}}`
//   - glob[0x14c781e40]: schemaInt64Keys = [][]byte{`"minItems":"`, `"maxItems":"`, ...}
var (
	ephemeralCacheControl  map[string]string
	defaultToolInputSchema = json.RawMessage(`{"type":"object","properties":{}}`)
	schemaInt64Keys        = [][]byte{
		[]byte(`"minItems":"`),
		[]byte(`"maxItems":"`),
		[]byte(`"minProperties":"`),
		[]byte(`"maxProperties":"`),
		[]byte(`"minLength":"`),
		[]byte(`"maxLength":"`),
	}
)

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.init @0x142601740 pclntab_size=160 conf=high
func init() {
	ephemeralCacheControl = map[string]string{
		"type": "ephemeral",
	}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.(*ToolInputSchema).MarshalJSON @0x1426017e0 pclntab_size=256 conf=high
func (s *ToolInputSchema) MarshalJSON() ([]byte, error) {
	if s.Schema == nil && len(s.RawSchema) > 0 {
		return s.RawSchema, nil
	}
	data, err := schemaNormalizer.Marshal(s.Schema)
	if err != nil {
		return nil, fmt.Errorf("marshal schema: %w", err)
	}
	return fixSchemaInt64Strings(data)
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.fixSchemaInt64Strings @0x1426018e0 pclntab_size=512 conf=high
func fixSchemaInt64Strings(data []byte) ([]byte, error) {
	found := false
	for _, needle := range schemaInt64Keys {
		if bytes.Contains(data, needle) {
			found = true
			break
		}
	}
	if !found {
		return data, nil
	}
	var m map[string]any
	if err := json.Unmarshal(data, &m); err != nil {
		return nil, fmt.Errorf("unmarshal schema: %w", err)
	}
	fixInt64StringFields(m)
	return json.Marshal(m)
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.fixInt64StringFields @0x142601ae0 pclntab_size=768 conf=high
func fixInt64StringFields(m map[string]any) {
	for k, v := range m {
		switch val := v.(type) {
		case string:
			switch k {
			case "minItems", "maxItems", "minLength", "maxLength", "minProperties", "maxProperties":
				if n, err := strconv.Atoi(val); err == nil {
					m[k] = n
				}
			}
		case map[string]any:
			fixInt64StringFields(val)
		case []any:
			for _, item := range val {
				if sub, ok := item.(map[string]any); ok {
					fixInt64StringFields(sub)
				}
			}
		}
	}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.ToAnthropicRequest @0x142601de0 pclntab_size=768 conf=high
func ToAnthropicRequest(
	ctx context.Context,
	req *prediction_service_go_proto.GenerateContentRequest,
	stream bool,
	userID string,
	supportsAdaptiveThinking bool,
) (*Request, error) {
	out := &Request{
		AnthropicVersion: "vertex-2023-10-16",
		Stream:           stream,
	}
	if userID != "" {
		out.Metadata = &Metadata{
			UserID: userID,
		}
	}
	if strings.Contains(req.GetModel(), "claude-sonnet-4") || supportsAdaptiveThinking {
		out.MaxTokens = 64000
	} else {
		out.MaxTokens = 8192
	}

	applyGenerationConfig(req, out, supportsAdaptiveThinking)
	if err := setJSONModeIfResponseSchema(req, out); err != nil {
		return nil, fmt.Errorf("set JSON mode if response schema: %w", err)
	}
	applySystemInstruction(req, out)
	applyToolDeclarations(req, out)
	applyToolConfig(req, out)
	if err := convertContents(ctx, req, out); err != nil {
		return nil, fmt.Errorf("convert contents: %w", err)
	}
	return out, nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.applyGenerationConfig @0x1426020e0 pclntab_size=864 conf=high
func applyGenerationConfig(
	req *prediction_service_go_proto.GenerateContentRequest,
	out *Request,
	supportsAdaptiveThinking bool,
) {
	cfg := req.GetGenerationConfig()
	if cfg == nil {
		return
	}
	if cfg.MaxOutputTokens != nil {
		out.MaxTokens = int(*cfg.MaxOutputTokens)
	}
	thinkingCfg := cfg.GetThinkingConfig()
	thinkingBudget := thinkingCfg.GetThinkingBudget()

	if supportsAdaptiveThinking {
		level := thinkingCfg.GetThinkingLevel()
		out.Thinking = &ThinkingConfig{
			Type:    "adaptive",
			Display: "summarized",
		}
		var effort string
		switch level {
		case content_go_proto.GenerationConfig_ThinkingConfig_LOW,
			content_go_proto.GenerationConfig_ThinkingConfig_MINIMAL:
			effort = "low"
		case content_go_proto.GenerationConfig_ThinkingConfig_MEDIUM:
			effort = "medium"
		case content_go_proto.GenerationConfig_ThinkingConfig_HIGH:
			effort = "high"
		case content_go_proto.GenerationConfig_ThinkingConfig_EXTRA_HIGH,
			content_go_proto.GenerationConfig_ThinkingConfig_XHIGH,
			content_go_proto.GenerationConfig_ThinkingConfig_ThinkingLevel(100):
			effort = "xhigh"
		case content_go_proto.GenerationConfig_ThinkingConfig_MAX,
			content_go_proto.GenerationConfig_ThinkingConfig_ThinkingLevel(200):
			effort = "max"
		default:
			effort = "high"
		}
		if effort != "" {
			out.OutputConfig = &OutputConfig{
				Effort: effort,
			}
		}
	} else if thinkingBudget > 0 {
		out.Thinking = &ThinkingConfig{
			Type:         "enabled",
			BudgetTokens: int(thinkingBudget),
		}
		out.TopP = cfg.GetTopP()
	} else {
		if cfg.Temperature != nil {
			out.Temperature = *cfg.Temperature
		} else if cfg.TopP != nil {
			out.TopP = *cfg.TopP
		}
		out.TopK = int(cfg.GetTopK())
	}

	out.StopSequences = cfg.StopSequences
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.applyToolConfig @0x142602440 pclntab_size=320 conf=high
func applyToolConfig(req *prediction_service_go_proto.GenerateContentRequest, out *Request) {
	if req.GetToolConfig() == nil {
		return
	}
	switch req.GetToolConfig().GetFunctionCallingConfig().GetMode() {
	case tool_go_proto.FunctionCallingConfig_AUTO:
		out.ToolChoice = ToolChoice{Type: "auto"}
	case tool_go_proto.FunctionCallingConfig_ANY:
		out.ToolChoice = ToolChoice{Type: "any"}
	case tool_go_proto.FunctionCallingConfig_NONE:
		out.ToolChoice = ToolChoice{Type: "none"}
	}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.applySystemInstruction @0x142602580 pclntab_size=704 conf=high
func applySystemInstruction(req *prediction_service_go_proto.GenerateContentRequest, out *Request) {
	sys := req.GetSystemInstruction()
	if sys == nil {
		return
	}
	var sb strings.Builder
	for _, part := range sys.GetParts() {
		if part.GetText() != "" {
			sb.WriteString(part.GetText())
		}
	}
	if sb.Len() > 0 {
		out.System = []Content{
			{
				Type: "text",
				Text: sb.String(),
			},
		}
	}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.applyToolDeclarations @0x142602840 pclntab_size=672 conf=high
func applyToolDeclarations(req *prediction_service_go_proto.GenerateContentRequest, out *Request) {
	for _, tool := range req.GetTools() {
		for _, fn := range tool.GetFunctionDeclarations() {
			out.Tools = append(out.Tools, Tool{
				Name:        fn.GetName(),
				Description: fn.GetDescription(),
				InputSchema: toToolInputSchema(fn),
			})
		}
	}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.toToolInputSchema @0x142602ae0 pclntab_size=256 conf=high
func toToolInputSchema(fn *tool_go_proto.FunctionDeclaration) ToolInputSchema {
	if fn.GetParameters() != nil {
		return ToolInputSchema{Schema: fn.GetParameters()}
	}
	if params := fn.GetParametersJsonSchema(); params.GetStructValue() != nil {
		if raw, err := json.Marshal(params); err == nil {
			return ToolInputSchema{RawSchema: raw}
		}
	}
	return ToolInputSchema{RawSchema: defaultToolInputSchema}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.convertContents @0x142602be0 pclntab_size=2112 conf=high
func convertContents(
	ctx context.Context,
	req *prediction_service_go_proto.GenerateContentRequest,
	out *Request,
) error {
	for _, content := range req.GetContents() {
		parts, err := convertParts(ctx, content)
		if err != nil {
			return fmt.Errorf("convert parts: %w", err)
		}
		role, err := mapContentRole(content.GetRole())
		if err != nil {
			return fmt.Errorf("map content role: %w", err)
		}
		for _, part := range parts {
			partRole := role
			if part.Type == "tool_result" {
				partRole = "user"
			}
			if len(out.Messages) > 0 && out.Messages[len(out.Messages)-1].Role == partRole {
				out.Messages[len(out.Messages)-1].Content = append(out.Messages[len(out.Messages)-1].Content, part)
			} else {
				out.Messages = append(out.Messages, Message{
					Role:    partRole,
					Content: []Content{part},
				})
			}
		}
	}
	return nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.convertParts @0x142603420 pclntab_size=1184 conf=high
func convertParts(ctx context.Context, content *content_go_proto.Content) ([]Content, error) {
	_ = ctx
	var (
		contents         []Content
		thoughtSignature []byte
	)
	for _, part := range content.GetParts() {
		c, err := toContent(part)
		if err != nil {
			return nil, fmt.Errorf("convert part to content: %w", err)
		}
		contents = append(contents, c)
		if len(part.GetThoughtSignature()) > 0 {
			thoughtSignature = part.GetThoughtSignature()
		}
	}
	if len(thoughtSignature) > 0 {
		for i := range contents {
			if contents[i].Type == "thinking" {
				contents[i].Signature = string(thoughtSignature)
				break
			}
		}
	}
	return contents, nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.mapContentRole @0x1426038c0 pclntab_size=352 conf=high
func mapContentRole(role string) (string, error) {
	switch role {
	case "", "user", "context":
		return "user", nil
	case "model":
		return "assistant", nil
	default:
		return "", fmt.Errorf("%w: unexpected content role: %s", errInvalidArgument, role)
	}
}

// isCacheableContent reports whether an Anthropic content block supports cache_control
// (inlined in SetCacheControlForJetski @0x142603a20).
func isCacheableContent(c Content) bool {
	switch c.Type {
	case "text":
		return c.Text != ""
	case "thinking", "redacted_thinking":
		return false
	default:
		return true
	}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.SetCacheControlForJetski @0x142603a20 pclntab_size=1120 conf=high
func SetCacheControlForJetski(req *Request) {
	if len(req.Tools) > 0 && req.Tools[0].Name != "json_mode" {
		req.Tools[len(req.Tools)-1].CacheControl = ephemeralCacheControl
	}
	if len(req.System) > 0 {
		req.System[len(req.System)-1].CacheControl = ephemeralCacheControl
	}

	// Mark the last cacheable content block of the most recent assistant message
	// prior to the final message.
	for i := len(req.Messages) - 2; i >= 0; i-- {
		if req.Messages[i].Role == "assistant" {
			for j := len(req.Messages[i].Content) - 1; j >= 0; j-- {
				if isCacheableContent(req.Messages[i].Content[j]) {
					req.Messages[i].Content[j].CacheControl = ephemeralCacheControl
					break
				}
			}
			break
		}
	}

	// Mark the last cacheable content block across all messages, excluding the
	// very last block of the very last message.
	for i := len(req.Messages) - 1; i >= 0; i-- {
		for j := len(req.Messages[i].Content) - 1; j >= 0; j-- {
			isVeryLast := i == len(req.Messages)-1 && j == len(req.Messages[i].Content)-1
			if isCacheableContent(req.Messages[i].Content[j]) && !isVeryLast {
				req.Messages[i].Content[j].CacheControl = ephemeralCacheControl
				return
			}
		}
	}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.setJSONModeIfResponseSchema @0x142603e80 pclntab_size=1088 conf=high
func setJSONModeIfResponseSchema(req *prediction_service_go_proto.GenerateContentRequest, out *Request) error {
	schema := req.GetGenerationConfig().GetResponseSchema()
	if schema == nil {
		return nil
	}
	switch schema.GetType() {
	case openapi_go_proto.Type_ARRAY:
		out.Tools = append(out.Tools, Tool{
			Name:        "json_mode",
			Description: "Tool to produce JSON output",
			InputSchema: ToolInputSchema{Schema: schema.Items},
		})
	case openapi_go_proto.Type_OBJECT:
		out.Tools = append(out.Tools, Tool{
			Name:        "json_mode",
			Description: "Tool to produce JSON output",
			InputSchema: ToolInputSchema{Schema: schema},
		})
	default:
		return fmt.Errorf("%w: unsupported schema type: %s", errInvalidArgument, schema.GetType())
	}
	out.ToolChoice = ToolChoice{
		Type: "tool",
		Name: "json_mode",
	}
	return nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.toContent @0x1426042c0 pclntab_size=4032 conf=high
func toContent(part *content_go_proto.Part) (Content, error) {
	extraFields, err := partExtraFields.Load(part)
	if err != nil {
		return Content{}, fmt.Errorf("%w: load extra Part fields: %v", errInternal, err)
	}

	switch d := part.GetData().(type) {
	case *content_go_proto.Part_FileData:
		return Content{
			Type: "image",
			Source: ContentSource{
				Type: "url",
				URL:  d.FileData.GetFileUri(),
			},
		}, nil

	case *content_go_proto.Part_Text:
		if part.GetThought() {
			return Content{
				Type:     "thinking",
				Thinking: d.Text,
			}, nil
		}
		return Content{
			Type: "text",
			Text: d.Text,
		}, nil

	case *content_go_proto.Part_InlineData:
		mediaType, _, err := mime.ParseMediaType(part.GetInlineData().GetMimeType())
		if err != nil {
			return Content{}, fmt.Errorf("%w: parse mime type: %v", errInvalidArgument, err)
		}
		blockType, ok := mediaBlockType(mediaType)
		if !ok {
			return Content{}, fmt.Errorf("%w: unsupported inline data MIME type: %q", errInvalidArgument, mediaType)
		}
		data := part.GetInlineData().GetData()
		if len(data) == 0 {
			return Content{}, fmt.Errorf("%w: empty inline data of type %q", errInvalidArgument, mediaType)
		}
		return Content{
			Type: blockType,
			Source: ContentSource{
				Type:      "base64",
				MediaType: mediaType,
				Data:      base64.StdEncoding.EncodeToString(data),
			},
		}, nil

	case *content_go_proto.Part_FunctionResponse:
		var text string
		if pt := extraFields.GetChatCompletions().GetPlaintextToolResponse(); pt != "" {
			text = pt
		} else {
			text, err = structArgsToJSON(d.FunctionResponse.GetResponse())
			if err != nil {
				return Content{}, fmt.Errorf("convert function response to JSON: %w", err)
			}
		}
		var resultContents []Content
		if text != "" {
			resultContents = append(resultContents, Content{
				Type: "text",
				Text: text,
			})
		}
		for _, respPart := range d.FunctionResponse.GetParts() {
			c, err := toToolResultContent(respPart)
			if err != nil {
				return Content{}, fmt.Errorf("convert response part to content: %w", err)
			}
			resultContents = append(resultContents, c)
		}
		return Content{
			Type:      "tool_result",
			ToolUseID: d.FunctionResponse.GetId(),
			Content:   resultContents,
		}, nil

	case *content_go_proto.Part_FunctionCall:
		return Content{
			Type:  "tool_use",
			Name:  d.FunctionCall.GetName(),
			ID:    d.FunctionCall.GetId(),
			Input: d.FunctionCall.GetArgs(),
		}, nil

	default:
		return Content{}, fmt.Errorf("%w: unsupported part: %T", errInvalidArgument, part.GetData())
	}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.structArgsToJSON @0x142605280 pclntab_size=288 conf=high
func structArgsToJSON(s *structpb.Struct) (string, error) {
	b, err := json.Marshal(s.AsMap())
	if err != nil {
		return "", fmt.Errorf("%w: failed to marshal function call arguments: %v", errInternal, err)
	}
	return string(b), nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.toToolResultContent @0x1426053a0 pclntab_size=1568 conf=high
func toToolResultContent(part *tool_go_proto.FunctionResponsePart) (Content, error) {
	if part == nil {
		return Content{}, fmt.Errorf("%w: nil function response part", errInvalidArgument)
	}
	switch d := part.Data.(type) {
	case *tool_go_proto.FunctionResponsePart_InlineData:
		mediaType, _, err := mime.ParseMediaType(d.InlineData.GetMimeType())
		if err != nil {
			return Content{}, fmt.Errorf("%w: parse mime type: %v", errInvalidArgument, err)
		}
		blockType, ok := mediaBlockType(mediaType)
		if !ok {
			return Content{}, fmt.Errorf("%w: unsupported or invalid mime type in function response: %s", errInvalidArgument, mediaType)
		}
		data := d.InlineData.GetData()
		if len(data) == 0 {
			return Content{}, fmt.Errorf("%w: empty inline data of type %q in function response", errInvalidArgument, mediaType)
		}
		return Content{
			Type: blockType,
			Source: ContentSource{
				Type:      "base64",
				MediaType: mediaType,
				Data:      base64.StdEncoding.EncodeToString(data),
			},
		}, nil
	default:
		return Content{}, fmt.Errorf("%w: unsupported part: %T", errInvalidArgument, part.Data)
	}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.mediaBlockType @0x1426059c0 pclntab_size=224 conf=high
func mediaBlockType(mediaType string) (string, bool) {
	if mediaType == "application/pdf" {
		return "document", true
	}
	if strings.HasPrefix(mediaType, "image/") && strings.Count(mediaType, "/") == 1 {
		return "image", true
	}
	return "", false
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.Usage.ToTokenUsage @0x142605aa0 pclntab_size=224 conf=high
// Folded compiler artifact: (*Usage).ToTokenUsage @0x142608e40 pclntab_size=160 (pointer-receiver autogenerated wrapper with runtime.panicwrap).
func (u Usage) ToTokenUsage() *prediction_service_go_proto.GenerateContentResponse_UsageMetadata {
	promptTokens := int32(u.InputTokens + u.CacheCreationInputTokens + u.CacheReadInputTokens)
	candidatesTokens := int32(u.OutputTokens)
	totalTokens := max(int32(u.TotalTokens), promptTokens+candidatesTokens)
	return &prediction_service_go_proto.GenerateContentResponse_UsageMetadata{
		PromptTokenCount:        promptTokens,
		CandidatesTokenCount:    candidatesTokens,
		TotalTokenCount:         totalTokens,
		CachedContentTokenCount: int32(u.CacheReadInputTokens),
	}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.ToVertexGenerateContentResponse @0x142605b80 pclntab_size=1632 conf=high
func ToVertexGenerateContentResponse(ctx context.Context, resp Response) (*prediction_service_go_proto.GenerateContentResponse, error) {
	_ = ctx
	if resp.Error != nil {
		return nil, fmt.Errorf("anthropic API error: %s - %s", resp.Error.Type, resp.Error.Message)
	}
	var parts []*content_go_proto.Part
	for _, c := range resp.Content {
		part, err := fromAnthropicContent(c)
		if err != nil {
			return nil, fmt.Errorf("convert anthropic content to vertex part: %w", err)
		}
		if part != nil {
			parts = append(parts, part)
		}
	}

	var finishReason content_go_proto.Candidate_FinishReason
	switch resp.StopReason {
	case StopReasonEndTurn, StopReasonStopSequence:
		finishReason = content_go_proto.Candidate_STOP
	case StopReasonMaxTokens:
		finishReason = content_go_proto.Candidate_MAX_TOKENS
	case StopReasonRefusal:
		finishReason = content_go_proto.Candidate_SAFETY
	case "":
		finishReason = content_go_proto.Candidate_FINISH_REASON_UNSPECIFIED
	default:
		finishReason = content_go_proto.Candidate_OTHER
	}

	out := &prediction_service_go_proto.GenerateContentResponse{
		Candidates: []*content_go_proto.Candidate{
			{
				Content: &content_go_proto.Content{
					Role:  "model",
					Parts: parts,
				},
				FinishReason: finishReason,
			},
		},
		UsageMetadata: resp.Usage.ToTokenUsage(),
	}
	if resp.ID != "" {
		out.ResponseId = resp.ID
	}
	return out, nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter.fromAnthropicContent @0x1426061e0 pclntab_size=672 conf=high
func fromAnthropicContent(c Content) (*content_go_proto.Part, error) {
	switch c.Type {
	case "text":
		return &content_go_proto.Part{
			Data: &content_go_proto.Part_Text{
				Text: c.Text,
			},
		}, nil
	case "tool_use":
		return &content_go_proto.Part{
			Data: &content_go_proto.Part_FunctionCall{
				FunctionCall: &tool_go_proto.FunctionCall{
					Id:   c.ID,
					Name: c.Name,
					Args: c.Input,
				},
			},
		}, nil
	case "thinking", "partial_json":
		return nil, nil
	default:
		return nil, fmt.Errorf("unsupported anthropic content type to convert: %q", c.Type)
	}
}

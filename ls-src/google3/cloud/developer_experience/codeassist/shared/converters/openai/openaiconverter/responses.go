package openaiconverter

import (
	"encoding/json"
	"fmt"
	"math"
	"reflect"
	"slices"
	"strings"
	"time"

	"google.golang.org/protobuf/types/known/structpb"
	"google.golang.org/protobuf/types/known/timestamppb"
	"lsrestored/gen/cloud/developer_experience/cloudcode/pkg/modelproxy/protos/extra_fields_go_proto"
	"lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	"lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	"lsrestored/gen/google/cloud/aiplatform/master/tool_go_proto"
	"lsrestored/internal/shim/log"
)

// ResponsesRequestOptions configures OpenAI Responses API request generation.
// UNCERTAIN(type and field names not retained in reflection metadata because struct does not escape to an interface)
type ResponsesRequestOptions struct {
	Stream                bool
	ReasoningEffort       string
	ReasoningSummary      string
	PromptCacheKey        string
	ExplicitPromptCaching bool
	SafetyIdentifier      string
}

// ResponsesError represents an error returned by the OpenAI Responses API.
type ResponsesError struct {
	Code       string
	Message    string
	Param      string
	ResponseID string
	source     string
	statusErr  error
}

// ResponsesStreamState maintains cross-event streaming state for ProcessResponsesSSEEvent.
type ResponsesStreamState struct {
	responseID              string
	model                   string
	streamedTextByID        map[string]string
	streamedReasoningByID   map[string]string
	reasoningSummaryIdxByID map[string]int
	hasEmittedReasoning     bool
	emittedFunctionCalls    map[string]bool
}

// recordTextDelta was inlined into ProcessResponsesSSEEvent in the binary;
// method name and signature func(string, string) verified from rtype metadata @0x1495ab060.
func (s *ResponsesStreamState) recordTextDelta(itemID, delta string) {
	if itemID == "" {
		return
	}
	if s.streamedTextByID == nil {
		s.streamedTextByID = make(map[string]string)
	}
	s.streamedTextByID[itemID] += delta
}

// isFunctionCallEmitted was inlined into ProcessResponsesSSEEvent in the binary;
// method name verified from rtype metadata @0x1495ab060.
func (s *ResponsesStreamState) isFunctionCallEmitted(item *responsesOutputItem) bool {
	if len(s.emittedFunctionCalls) == 0 {
		return false
	}
	if item.CallID != "" && s.emittedFunctionCalls["call:"+item.CallID] {
		return true
	}
	if item.ID != "" && s.emittedFunctionCalls["id:"+item.ID] {
		return true
	}
	return false
}

// markFunctionCallEmitted was inlined into ProcessResponsesSSEEvent in the binary;
// method name verified from rtype metadata @0x1495ab060.
func (s *ResponsesStreamState) markFunctionCallEmitted(item *responsesOutputItem) {
	if s.emittedFunctionCalls == nil {
		s.emittedFunctionCalls = make(map[string]bool)
	}
	if item.CallID != "" {
		s.emittedFunctionCalls["call:"+item.CallID] = true
	}
	if item.ID != "" {
		s.emittedFunctionCalls["id:"+item.ID] = true
	}
}

type functionCallOutput struct {
	text       string
	media      []responsesContentPart
	asArray    bool
	breakpoint *responsesPromptCacheBreakpoint
}

type responsesRequest struct {
	Model              string                       `json:"model"`
	Input              []any                        `json:"input"`
	Reasoning          *responsesReasoning          `json:"reasoning,omitempty"`
	Include            []string                     `json:"include,omitempty"`
	Store              *bool                        `json:"store,omitempty"`
	Stream             *bool                        `json:"stream,omitempty"`
	Temperature        *float64                     `json:"temperature,omitempty"`
	TopP               *float64                     `json:"top_p,omitempty"`
	MaxOutputTokens    *int64                       `json:"max_output_tokens,omitempty"`
	Tools              []responsesTool              `json:"tools,omitempty"`
	ToolChoice         any                          `json:"tool_choice,omitempty"`
	PromptCacheKey     string                       `json:"prompt_cache_key,omitempty"`
	PromptCacheOptions *responsesPromptCacheOptions `json:"prompt_cache_options,omitempty"`
	SafetyIdentifier   string                       `json:"safety_identifier,omitempty"`
}

type responsesReasoning struct {
	Effort  string `json:"effort,omitempty"`
	Context string `json:"context,omitempty"`
	Summary string `json:"summary,omitempty"`
}

type responsesPromptCacheOptions struct {
	Mode string `json:"mode,omitempty"`
}

type responsesPromptCacheBreakpoint struct {
	Mode string `json:"mode"`
}

type responsesMessageItem struct {
	Type    string                 `json:"type"`
	ID      string                 `json:"id,omitempty"`
	Role    string                 `json:"role"`
	Phase   string                 `json:"phase,omitempty"`
	Content []responsesContentPart `json:"content,omitempty"`
}

type responsesContentPart struct {
	Type                  string                          `json:"type"`
	Text                  string                          `json:"text,omitempty"`
	Annotations           []any                           `json:"annotations,omitempty"`
	Refusal               string                          `json:"refusal,omitempty"`
	ImageURL              string                          `json:"image_url,omitempty"`
	Filename              string                          `json:"filename,omitempty"`
	FileData              string                          `json:"file_data,omitempty"`
	FileURL               string                          `json:"file_url,omitempty"`
	PromptCacheBreakpoint *responsesPromptCacheBreakpoint `json:"prompt_cache_breakpoint,omitempty"`
}

type responsesReasoningItem struct {
	Type             string                 `json:"type"`
	ID               string                 `json:"id,omitempty"`
	Summary          []responsesSummaryText `json:"summary"`
	EncryptedContent string                 `json:"encrypted_content,omitempty"`
}

type responsesSummaryText struct {
	Type string `json:"type"`
	Text string `json:"text"`
}

type responsesFunctionCallItem struct {
	Type      string `json:"type"`
	ID        string `json:"id,omitempty"`
	CallID    string `json:"call_id"`
	Name      string `json:"name"`
	Arguments string `json:"arguments"`
}

type responsesFunctionCallOutputItem struct {
	Type   string             `json:"type"`
	CallID string             `json:"call_id"`
	Output functionCallOutput `json:"output"`
}

type responsesTool struct {
	Type        string         `json:"type"`
	Name        string         `json:"name"`
	Description string         `json:"description,omitempty"`
	Parameters  map[string]any `json:"parameters,omitempty"`
	Strict      *bool          `json:"strict,omitempty"`
}

type responsesToolChoiceFunction struct {
	Type string `json:"type"`
	Name string `json:"name"`
}

type responsesToolChoiceAllowed struct {
	Type  string                        `json:"type"`
	Mode  string                        `json:"mode"`
	Tools []responsesToolChoiceFunction `json:"tools"`
}

type responsesResponse struct {
	ID                string                      `json:"id"`
	Model             string                      `json:"model"`
	CreatedAt         float64                     `json:"created_at"`
	Status            string                      `json:"status"`
	IncompleteDetails *responsesIncompleteDetails `json:"incomplete_details,omitempty"`
	Output            []responsesOutputItem       `json:"output"`
	Usage             *responsesUsage             `json:"usage,omitempty"`
	Error             *responsesError             `json:"error,omitempty"`
}

type responsesIncompleteDetails struct {
	Reason string `json:"reason"`
}

type responsesOutputItem struct {
	Type             string                 `json:"type"`
	ID               string                 `json:"id,omitempty"`
	Role             string                 `json:"role,omitempty"`
	Phase            string                 `json:"phase,omitempty"`
	Status           string                 `json:"status,omitempty"`
	Content          []responsesOutputPart  `json:"content,omitempty"`
	Summary          []responsesSummaryText `json:"summary,omitempty"`
	EncryptedContent string                 `json:"encrypted_content,omitempty"`
	CallID           string                 `json:"call_id,omitempty"`
	Name             string                 `json:"name,omitempty"`
	Arguments        string                 `json:"arguments,omitempty"`
}

type responsesOutputPart struct {
	Type        string `json:"type"`
	Text        string `json:"text,omitempty"`
	Annotations []any  `json:"annotations,omitempty"`
	Refusal     string `json:"refusal,omitempty"`
}

type responsesUsage struct {
	InputTokens         int64                         `json:"input_tokens"`
	InputTokensDetails  *responsesInputTokensDetails  `json:"input_tokens_details,omitempty"`
	OutputTokens        int64                         `json:"output_tokens"`
	OutputTokensDetails *responsesOutputTokensDetails `json:"output_tokens_details,omitempty"`
	TotalTokens         int64                         `json:"total_tokens"`
}

type responsesInputTokensDetails struct {
	CachedTokens int64 `json:"cached_tokens"`
}

type responsesOutputTokensDetails struct {
	ReasoningTokens int64 `json:"reasoning_tokens"`
}

type responsesError struct {
	Type    string `json:"type,omitempty"`
	Code    string `json:"code"`
	Message string `json:"message"`
	Param   string `json:"param,omitempty"`
}

type responsesStreamEvent struct {
	Type         string               `json:"type"`
	ItemID       string               `json:"item_id,omitempty"`
	SummaryIndex *int                 `json:"summary_index,omitempty"`
	Delta        string               `json:"delta,omitempty"`
	Item         *responsesOutputItem `json:"item,omitempty"`
	Part         *responsesOutputPart `json:"part,omitempty"`
	Response     *responsesResponse   `json:"response,omitempty"`
	Error        *responsesError      `json:"error,omitempty"`
	Code         string               `json:"code,omitempty"`
	Message      string               `json:"message,omitempty"`
	Param        string               `json:"param,omitempty"`
}

// UNCERTAIN(struct and field names not retained in reflection metadata because struct does not escape to an interface)
type parsedModelSignatures struct {
	items               []any
	recordedMessageText string
	hasRecordedMessage  bool
	recordedCallIDs     map[string]bool
	lastEmptyMsgIdx     int
	hasRefusalDelta     bool
	outputOrder         []string
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.functionCallOutput.MarshalJSON @0x142c74f00 pclntab_size=864 conf=high
// Compiler-generated pointer wrapper (*functionCallOutput).MarshalJSON @0x142c87d40 (size 96) is folded here.
func (o functionCallOutput) MarshalJSON() ([]byte, error) {
	if len(o.media) == 0 && !o.asArray && o.breakpoint == nil {
		return json.Marshal(o.text)
	}
	parts := make([]responsesContentPart, 0, len(o.media)+1)
	if o.text != "" || len(o.media) == 0 {
		parts = append(parts, responsesContentPart{
			Type: "input_text",
			Text: o.text,
		})
	}
	parts = append(parts, o.media...)
	if o.breakpoint != nil && len(parts) > 0 {
		parts[len(parts)-1].PromptCacheBreakpoint = o.breakpoint
	}
	return json.Marshal(parts)
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.newResponsesError @0x142c75260 pclntab_size=928 conf=high
func newResponsesError(source, responseID string, apiErr *responsesError) error {
	var code, message, param string
	if apiErr != nil {
		code = apiErr.Code
		if code == "" {
			code = apiErr.Type
		}
		message = apiErr.Message
		param = apiErr.Param
	}

	var statusErr error
	switch code {
	case "":
		if param != "" {
			statusErr = errInvalidArgument
		} else {
			statusErr = errInternal
		}
	case "api_error", "server_error", "internal_error":
		statusErr = errInternal
	case "slow_down", "rate_limit_error", "rate_limit_exceeded":
		statusErr = errResourceExhausted
	case "service_unavailable", "server_is_overloaded", "service_unavailable_error":
		statusErr = errUnavailable
	case "vector_store_timeout":
		statusErr = errDeadlineExceeded
	default:
		statusErr = errInvalidArgument
	}

	return &ResponsesError{
		Code:       code,
		Message:    message,
		Param:      param,
		ResponseID: responseID,
		source:     source,
		statusErr:  statusErr,
	}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.(*ResponsesError).Error @0x142c75600 pclntab_size=1088 conf=high
func (e *ResponsesError) Error() string {
	var details []string
	if e.Code != "" {
		details = append(details, e.Code)
	}
	if e.Param != "" {
		details = append(details, "param="+e.Param)
	}
	if e.ResponseID != "" {
		details = append(details, "id="+e.ResponseID)
	}

	prefix := "openai responses " + e.source
	if len(details) > 0 {
		prefix += " (" + strings.Join(details, ", ") + ")"
	}

	statusErr := e.statusErr
	if statusErr == nil {
		statusErr = errInternal
	}
	if e.Message != "" {
		return fmt.Sprintf("%s: %s: %v", prefix, e.Message, statusErr)
	}
	return fmt.Sprintf("%s: %v", prefix, statusErr)
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.(*ResponsesError).Unwrap @0x142c75a40 pclntab_size=64 conf=high
func (e *ResponsesError) Unwrap() error {
	if e.statusErr != nil {
		return e.statusErr
	}
	return errInternal
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.ToResponsesRequestWithOptions @0x142c75a80 pclntab_size=2496 conf=high
func ToResponsesRequestWithOptions(req *prediction_service_go_proto.GenerateContentRequest, model string, opts ResponsesRequestOptions) ([]byte, error) {
	if req == nil {
		return nil, fmt.Errorf("request is nil: %w", errInvalidArgument)
	}

	storeFalse := false
	r := responsesRequest{
		Model:   model,
		Include: []string{"reasoning.encrypted_content"},
		Store:   &storeFalse,
	}
	if opts.Stream {
		streamTrue := true
		r.Stream = &streamTrue
	}

	if err := setResponsesConfig(&r, req.GetGenerationConfig()); err != nil {
		return nil, fmt.Errorf("set responses config: %w", err)
	}

	if opts.ReasoningEffort != "" {
		r.Reasoning = &responsesReasoning{
			Effort:  opts.ReasoningEffort,
			Context: "all_turns",
		}
	}
	if opts.ReasoningSummary != "" && r.Reasoning != nil && r.Reasoning.Effort != "none" {
		tc := req.GetGenerationConfig().GetThinkingConfig()
		if tc == nil || tc.IncludeThoughts == nil || *tc.IncludeThoughts {
			r.Reasoning.Summary = opts.ReasoningSummary
		}
	}

	r.PromptCacheKey = opts.PromptCacheKey
	r.SafetyIdentifier = opts.SafetyIdentifier

	input := make([]any, 0, len(req.GetContents())+1)
	if sysInst := req.GetSystemInstruction(); sysInst != nil {
		sysText, err := extractSystemInstructions(sysInst)
		if err != nil {
			return nil, fmt.Errorf("extract system instructions: %w", err)
		}
		if sysText != "" {
			input = append(input, responsesMessageItem{
				Type: "message",
				Role: "developer",
				Content: []responsesContentPart{
					{
						Type: "input_text",
						Text: sysText,
					},
				},
			})
		}
	}

	convertedInput, err := convertResponsesInput(req.GetContents())
	if err != nil {
		return nil, fmt.Errorf("convert responses input: %w", err)
	}
	input = append(input, convertedInput...)
	r.Input = input

	if len(req.GetTools()) > 0 {
		tools, err := convertResponsesTools(req.GetTools())
		if err != nil {
			return nil, fmt.Errorf("convert responses tools: %w", err)
		}
		r.Tools = tools
	}

	if len(r.Tools) > 0 && req.GetToolConfig() != nil {
		r.ToolChoice = convertResponsesToolChoice(req.GetToolConfig(), model)
	}

	if opts.ExplicitPromptCaching {
		applyExplicitPromptCaching(&r)
	}

	data, err := json.Marshal(r)
	if err != nil {
		return nil, fmt.Errorf("marshal responses request: %w: %w", err, errInternal)
	}
	return data, nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.applyExplicitPromptCaching @0x142c76440 pclntab_size=4928 conf=high
func applyExplicitPromptCaching(req *responsesRequest) {
	req.PromptCacheOptions = &responsesPromptCacheOptions{Mode: "explicit"}
	if len(req.Input) == 0 {
		return
	}

	isAssistantTurn := func(item any) bool {
		switch v := item.(type) {
		case responsesReasoningItem, responsesFunctionCallItem:
			return true
		case responsesMessageItem:
			return v.Role == "assistant"
		default:
			return false
		}
	}

	lastAssistantIdx := -1
	for i := len(req.Input) - 1; i >= 0; i-- {
		if isAssistantTurn(req.Input[i]) {
			lastAssistantIdx = i
			break
		}
	}

	pinSystem := false
	if msg, ok := req.Input[0].(responsesMessageItem); ok && (msg.Role == "developer" || msg.Role == "system") {
		pinSystem = isCacheableItem(req.Input[0])
	}

	var indices []int
	lastCacheable := -1
	lastToolOutput := -1
	for i := 0; i < lastAssistantIdx; i++ {
		if isAssistantTurn(req.Input[i]) {
			if lastCacheable >= 0 {
				if lastToolOutput >= 0 && lastToolOutput < lastCacheable {
					if msg, ok := req.Input[lastCacheable].(responsesMessageItem); ok && msg.Role == "user" {
						indices = append(indices, lastToolOutput)
					}
				}
				indices = append(indices, lastCacheable)
				lastCacheable = -1
				lastToolOutput = -1
			}
			continue
		}
		if isCacheableItem(req.Input[i]) {
			lastCacheable = i
			if _, ok := req.Input[i].(responsesFunctionCallOutputItem); ok {
				lastToolOutput = i
			}
		}
	}
	if lastCacheable >= 0 {
		if lastToolOutput >= 0 && lastToolOutput < lastCacheable {
			if msg, ok := req.Input[lastCacheable].(responsesMessageItem); ok && msg.Role == "user" {
				indices = append(indices, lastToolOutput)
			}
		}
		indices = append(indices, lastCacheable)
	}

	if lastAssistantIdx >= 0 {
		if msg, ok := req.Input[len(req.Input)-1].(responsesMessageItem); ok && msg.Role == "user" {
			for i := len(req.Input) - 2; i > lastAssistantIdx; i-- {
				if _, ok := req.Input[i].(responsesFunctionCallOutputItem); ok && isCacheableItem(req.Input[i]) {
					indices = append(indices, i)
					break
				}
			}
		}
	}

	bp := &responsesPromptCacheBreakpoint{Mode: "explicit"}
	attachBP := func(idx int) {
		switch item := req.Input[idx].(type) {
		case responsesMessageItem:
			for j := len(item.Content) - 1; j >= 0; j-- {
				p := item.Content[j]
				if p.Type == "input_file" || p.Type == "input_image" || (p.Type == "input_text" && p.Text != "") {
					item.Content[j].PromptCacheBreakpoint = bp
					req.Input[idx] = item
					break
				}
			}
		case responsesFunctionCallOutputItem:
			item.Output.breakpoint = bp
			req.Input[idx] = item
		}
	}

	maxBreakpoints := 50
	if pinSystem {
		attachBP(0)
		maxBreakpoints = 49
	}

	start := max(len(indices)-maxBreakpoints, 0)
	for _, idx := range indices[:start] {
		if item, ok := req.Input[idx].(responsesFunctionCallOutputItem); ok {
			item.Output.asArray = true
			req.Input[idx] = item
		}
	}
	for _, idx := range indices[start:] {
		attachBP(idx)
	}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.isCacheableItem @0x142c77780 pclntab_size=480 conf=high
func isCacheableItem(item any) bool {
	switch v := item.(type) {
	case responsesMessageItem:
		if v.Role != "developer" && v.Role != "user" && v.Role != "system" {
			return false
		}
		for i := len(v.Content) - 1; i >= 0; i-- {
			p := v.Content[i]
			if p.Type == "input_file" || p.Type == "input_image" || (p.Type == "input_text" && p.Text != "") {
				return true
			}
		}
		return false
	case responsesFunctionCallOutputItem:
		return v.Output.text != "" || len(v.Output.media) > 0
	default:
		return false
	}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.setResponsesConfig @0x142c77960 pclntab_size=768 conf=high
func setResponsesConfig(req *responsesRequest, cfg *content_go_proto.GenerationConfig) error {
	if req == nil {
		return nil
	}
	if cfg != nil {
		if cfg.Temperature != nil {
			v := math.Round(float64(*cfg.Temperature)*1e6) / 1e6
			req.Temperature = &v
		}
		if cfg.TopP != nil {
			v := math.Round(float64(*cfg.TopP)*1e6) / 1e6
			req.TopP = &v
		}
		if cfg.MaxOutputTokens != nil {
			v := int64(cfg.GetMaxOutputTokens())
			req.MaxOutputTokens = &v
		}
	}
	if reasoning := buildResponsesReasoning(cfg.GetThinkingConfig()); reasoning != nil {
		req.Reasoning = reasoning
	}
	return nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.buildResponsesReasoning @0x142c77c60 pclntab_size=544 conf=high
func buildResponsesReasoning(tc *content_go_proto.GenerationConfig_ThinkingConfig) *responsesReasoning {
	if tc != nil && tc.EnableThinking != nil && !*tc.EnableThinking {
		return nil
	}

	var effort string
	if level := tc.GetThinkingLevel(); level != content_go_proto.GenerationConfig_ThinkingConfig_THINKING_LEVEL_UNSPECIFIED {
		switch level {
		case content_go_proto.GenerationConfig_ThinkingConfig_LOW, content_go_proto.GenerationConfig_ThinkingConfig_MINIMAL:
			effort = "low"
		case content_go_proto.GenerationConfig_ThinkingConfig_MEDIUM:
			effort = "medium"
		case content_go_proto.GenerationConfig_ThinkingConfig_HIGH:
			effort = "high"
		case content_go_proto.GenerationConfig_ThinkingConfig_EXTRA_HIGH, content_go_proto.GenerationConfig_ThinkingConfig_XHIGH, 100:
			effort = "xhigh"
		case content_go_proto.GenerationConfig_ThinkingConfig_MAX, 200:
			effort = "max"
		}
	} else if budget := tc.GetThinkingBudget(); budget > 0 {
		switch {
		case budget <= 1024:
			effort = "low"
		case budget <= 8192:
			effort = "medium"
		default:
			effort = "high"
		}
	} else if tc != nil && tc.IncludeThoughts != nil && !*tc.IncludeThoughts && tc.ThinkingBudget != nil && *tc.ThinkingBudget == 0 {
		effort = "none"
	}

	r := &responsesReasoning{
		Context: "all_turns",
	}
	if effort != "" {
		r.Effort = effort
	}
	return r
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.extractSystemInstructions @0x142c77e80 pclntab_size=608 conf=high
func extractSystemInstructions(c *content_go_proto.Content) (string, error) {
	var parts []string
	for _, p := range c.GetParts() {
		tp, ok := p.GetData().(*content_go_proto.Part_Text)
		if !ok {
			return "", fmt.Errorf("system instruction content part is not text: %w", errInvalidArgument)
		}
		if tp.Text != "" {
			parts = append(parts, tp.Text)
		}
	}
	return strings.Join(parts, "\n\n"), nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.convertResponsesInput @0x142c780e0 pclntab_size=4992 conf=high
func convertResponsesInput(contents []*content_go_proto.Content) ([]any, error) {
	items := make([]any, 0, len(contents))
	for _, content := range contents {
		if content == nil {
			continue
		}
		switch content.GetRole() {
		case "", "user", "context":
			var userParts []responsesContentPart
			flushUserParts := func() {
				if len(userParts) > 0 {
					items = append(items, responsesMessageItem{
						Type:    "message",
						Role:    "user",
						Content: userParts,
					})
					userParts = nil
				}
			}

			for _, part := range content.GetParts() {
				if part == nil {
					continue
				}
				extra, err := loadExtraFields(part, func() *extra_fields_go_proto.ExtraFields_Part {
					return &extra_fields_go_proto.ExtraFields_Part{}
				})
				if err != nil {
					return nil, fmt.Errorf("load extra Part fields: %w: %w", err, errInternal)
				}

				switch d := part.GetData().(type) {
				case *content_go_proto.Part_Text:
					userParts = append(userParts, responsesContentPart{
						Type: "input_text",
						Text: d.Text,
					})
				case *content_go_proto.Part_FileData:
					p, err := responsesFileContent(d.FileData.GetMimeType(), d.FileData.GetFileUri())
					if err != nil {
						return nil, fmt.Errorf("converting file data: %w", err)
					}
					userParts = append(userParts, p)
				case *content_go_proto.Part_InlineData:
					p, err := responsesMediaContent(d.InlineData.GetMimeType(), d.InlineData.GetData())
					if err != nil {
						return nil, fmt.Errorf("converting inline data: %w", err)
					}
					userParts = append(userParts, p)
				case *content_go_proto.Part_FunctionResponse:
					flushUserParts()
					item, err := toFunctionCallOutputItem(d.FunctionResponse, extra)
					if err != nil {
						return nil, fmt.Errorf("convert user function response: %w", err)
					}
					items = append(items, item)
				default:
					return nil, fmt.Errorf("unsupported content part type for user message: %w", errInvalidArgument)
				}
			}
			flushUserParts()

		case "model":
			modelItems, err := convertModelContent(content)
			if err != nil {
				return nil, fmt.Errorf("convert model content: %w", err)
			}
			items = append(items, modelItems...)

		default:
			return nil, fmt.Errorf("unsupported role: %q: %w", content.GetRole(), errInvalidArgument)
		}
	}
	return items, nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.convertModelContent @0x142c79460 pclntab_size=6112 conf=high
func convertModelContent(content *content_go_proto.Content) ([]any, error) {
	var thoughtBuf strings.Builder
	hasThought := false
	hasFunctionCall := false
	var sigLines []string

	for _, part := range content.GetParts() {
		if part == nil {
			continue
		}
		if len(part.GetThoughtSignature()) > 0 {
			for _, line := range strings.Split(string(part.GetThoughtSignature()), "\n") {
				line = strings.TrimSpace(line)
				if line != "" {
					sigLines = append(sigLines, line)
				}
			}
		}
		if part.GetThought() {
			if tp, ok := part.GetData().(*content_go_proto.Part_Text); ok && tp.Text != "" {
				thoughtBuf.WriteString(tp.Text)
				hasThought = true
			}
			continue
		}
		if _, ok := part.GetData().(*content_go_proto.Part_FunctionCall); ok {
			hasFunctionCall = true
		}
	}

	defaultPhase := "final_answer"
	if hasFunctionCall {
		defaultPhase = "commentary"
	}

	parsed := parseModelSignatures(sigLines)
	if len(parsed.items) > 0 || parsed.hasRefusalDelta {
		return convertModelContentFromSignatures(content, parsed, thoughtBuf.String(), hasThought, defaultPhase)
	}

	var items []any
	if hasThought {
		items = append(items, responsesReasoningItem{
			Type: "reasoning",
			Summary: []responsesSummaryText{
				{
					Type: "summary_text",
					Text: thoughtBuf.String(),
				},
			},
		})
	}

	var msgParts []responsesContentPart
	flushMsg := func() {
		if len(msgParts) > 0 {
			items = append(items, responsesMessageItem{
				Type:    "message",
				Role:    "assistant",
				Phase:   defaultPhase,
				Content: msgParts,
			})
			msgParts = nil
		}
	}

	for _, part := range content.GetParts() {
		if part == nil || part.GetThought() {
			continue
		}
		extra, err := loadExtraFields(part, func() *extra_fields_go_proto.ExtraFields_Part {
			return &extra_fields_go_proto.ExtraFields_Part{}
		})
		if err != nil {
			return nil, fmt.Errorf("load extra Part fields: %w: %w", err, errInternal)
		}

		switch d := part.GetData().(type) {
		case *content_go_proto.Part_Text:
			if d.Text != "" {
				msgParts = append(msgParts, responsesContentPart{
					Type: "output_text",
					Text: d.Text,
				})
			}
		case *content_go_proto.Part_FunctionCall:
			flushMsg()
			fcItem, err := toFunctionCallItem(d.FunctionCall)
			if err != nil {
				return nil, fmt.Errorf("convert assistant function call: %w", err)
			}
			items = append(items, fcItem)
		case *content_go_proto.Part_FunctionResponse:
			flushMsg()
			fcoItem, err := toFunctionCallOutputItem(d.FunctionResponse, extra)
			if err != nil {
				return nil, fmt.Errorf("convert model function response: %w", err)
			}
			items = append(items, fcoItem)
		default:
			return nil, fmt.Errorf("unsupported content part type for assistant message: %v: %w", part, errInvalidArgument)
		}
	}
	flushMsg()

	for i := len(items) - 1; i >= 0; i-- {
		switch items[i].(type) {
		case responsesReasoningItem:
			items = slices.Delete(items, i, i+1)
		case responsesFunctionCallItem, responsesMessageItem:
			return items, nil
		}
	}
	return items, nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.convertModelContentFromSignatures @0x142c7ac40 pclntab_size=9920 conf=high
func convertModelContentFromSignatures(content *content_go_proto.Content, parsed parsedModelSignatures, thoughtText string, hasThought bool, defaultPhase string) ([]any, error) {
	sigItems := parsed.items
	lastEmptyMsgIdx := parsed.lastEmptyMsgIdx

	if thoughtText != "" {
		firstEmptyReasoningIdx := -1
		hasReasoningWithSummary := false
		for i, item := range sigItems {
			ri, ok := item.(responsesReasoningItem)
			if !ok {
				continue
			}
			if len(ri.Summary) > 0 {
				hasReasoningWithSummary = true
				break
			}
			if firstEmptyReasoningIdx < 0 {
				firstEmptyReasoningIdx = i
			}
		}
		if !hasReasoningWithSummary {
			if firstEmptyReasoningIdx >= 0 {
				ri := sigItems[firstEmptyReasoningIdx].(responsesReasoningItem)
				ri.Summary = []responsesSummaryText{
					{
						Type: "summary_text",
						Text: thoughtText,
					},
				}
				sigItems[firstEmptyReasoningIdx] = ri
			} else {
				prepended := make([]any, 0, len(sigItems)+1)
				prepended = append(prepended, responsesReasoningItem{
					Type: "reasoning",
					Summary: []responsesSummaryText{
						{
							Type: "summary_text",
							Text: thoughtText,
						},
					},
				})
				prepended = append(prepended, sigItems...)
				sigItems = prepended
				if lastEmptyMsgIdx >= 0 {
					lastEmptyMsgIdx++
				}
			}
		}
	}

	presentCallIDs := make(map[string]bool)
	for _, part := range content.GetParts() {
		if part == nil || part.GetThought() {
			continue
		}
		if fc, ok := part.GetData().(*content_go_proto.Part_FunctionCall); ok {
			if id := fc.FunctionCall.GetId(); id != "" {
				presentCallIDs[id] = true
			}
		}
	}

	result := make([]any, 0, len(sigItems))
	stripIDs := false
	emptyMsgIdx := -1

	dropPrecedingReasoning := func() bool {
		removed := false
		for len(result) > 0 {
			switch result[len(result)-1].(type) {
			case responsesReasoningItem:
				result = result[:len(result)-1]
				removed = true
			case responsesFunctionCallItem, responsesMessageItem:
				return removed
			default:
				return removed
			}
		}
		return removed
	}

	for i, item := range sigItems {
		switch v := item.(type) {
		case responsesReasoningItem:
			stripIDs = false
			result = append(result, v)
		case responsesFunctionCallItem:
			if !presentCallIDs[v.CallID] && !presentCallIDs[v.ID] {
				if dropPrecedingReasoning() {
					stripIDs = true
				}
				continue
			}
			if stripIDs {
				v.ID = ""
			}
			result = append(result, v)
		case responsesMessageItem:
			if len(v.Content) == 0 && i != lastEmptyMsgIdx {
				if dropPrecedingReasoning() {
					stripIDs = true
				}
				continue
			}
			if stripIDs {
				v.ID = ""
			}
			if i == lastEmptyMsgIdx && len(v.Content) == 0 {
				emptyMsgIdx = len(result)
			}
			result = append(result, v)
		default:
			result = append(result, v)
		}
	}

	var textBuf strings.Builder
	var extraItems []any
	for _, part := range content.GetParts() {
		if part == nil || part.GetThought() {
			continue
		}
		extra, err := loadExtraFields(part, func() *extra_fields_go_proto.ExtraFields_Part {
			return &extra_fields_go_proto.ExtraFields_Part{}
		})
		if err != nil {
			return nil, fmt.Errorf("load extra Part fields: %w: %w", err, errInternal)
		}

		switch d := part.GetData().(type) {
		case *content_go_proto.Part_Text:
			textBuf.WriteString(d.Text)
		case *content_go_proto.Part_FunctionCall:
			if !parsed.recordedCallIDs[d.FunctionCall.GetId()] {
				fcItem, err := toFunctionCallItem(d.FunctionCall)
				if err != nil {
					return nil, fmt.Errorf("convert assistant function call: %w", err)
				}
				extraItems = append(extraItems, fcItem)
			}
		case *content_go_proto.Part_FunctionResponse:
			fcoItem, err := toFunctionCallOutputItem(d.FunctionResponse, extra)
			if err != nil {
				return nil, fmt.Errorf("convert model function response: %w", err)
			}
			extraItems = append(extraItems, fcoItem)
		default:
			return nil, fmt.Errorf("unsupported content part type for assistant message: %v: %w", part, errInvalidArgument)
		}
	}

	remainingText := textBuf.String()
	if parsed.hasRecordedMessage {
		if len(remainingText) > len(parsed.recordedMessageText) && strings.HasPrefix(remainingText, parsed.recordedMessageText) {
			remainingText = strings.TrimPrefix(remainingText, parsed.recordedMessageText)
		} else {
			remainingText = ""
		}
	}

	if remainingText != "" {
		part := responsesContentPart{
			Type: "output_text",
			Text: remainingText,
		}
		if parsed.hasRefusalDelta {
			part = responsesContentPart{
				Type:    "refusal",
				Refusal: remainingText,
			}
		}
		if emptyMsgIdx >= 0 {
			msg := result[emptyMsgIdx].(responsesMessageItem)
			if msg.Phase == "" {
				msg.Phase = defaultPhase
			}
			msg.Content = []responsesContentPart{part}
			result[emptyMsgIdx] = msg
		} else {
			result = append(result, responsesMessageItem{
				Type:    "message",
				Role:    "assistant",
				Phase:   defaultPhase,
				Content: []responsesContentPart{part},
			})
		}
	} else if emptyMsgIdx >= 0 {
		result = slices.Delete(result, emptyMsgIdx, emptyMsgIdx+1)
		removedReasoning := false
		for i := emptyMsgIdx - 1; i >= 0; i-- {
			switch result[i].(type) {
			case responsesReasoningItem:
				result = slices.Delete(result, i, i+1)
				emptyMsgIdx--
				removedReasoning = true
			case responsesFunctionCallItem, responsesMessageItem:
				i = -1
			}
		}
		if removedReasoning {
			for i := emptyMsgIdx; i < len(result); i++ {
				switch v := result[i].(type) {
				case responsesReasoningItem:
					i = len(result)
				case responsesFunctionCallItem:
					v.ID = ""
					result[i] = v
				case responsesMessageItem:
					v.ID = ""
					result[i] = v
				}
			}
		}
	}

	result = append(result, extraItems...)

	for i := len(result) - 1; i >= 0; i-- {
		switch result[i].(type) {
		case responsesReasoningItem:
			result = slices.Delete(result, i, i+1)
		case responsesFunctionCallItem, responsesMessageItem:
			return result, nil
		}
	}
	return result, nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.toFunctionCallItem @0x142c7d300 pclntab_size=576 conf=high
func toFunctionCallItem(fc *tool_go_proto.FunctionCall) (responsesFunctionCallItem, error) {
	name := fc.GetName()
	if name == "" {
		log.Warning("Function call has an empty name; substituting a placeholder name")
		name = "[MISSING_NAME]"
	}
	argsJSON := "{}"
	if fc.GetArgs() != nil {
		var err error
		argsJSON, err = structArgsToJSON(fc.GetArgs())
		if err != nil {
			return responsesFunctionCallItem{}, fmt.Errorf("convert function call args to JSON: %w", err)
		}
	}
	return responsesFunctionCallItem{
		Type:      "function_call",
		CallID:    fc.GetId(),
		Name:      name,
		Arguments: argsJSON,
	}, nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.parseModelSignatures @0x142c7d540 pclntab_size=7808 conf=high
func parseModelSignatures(lines []string) parsedModelSignatures {
	res := parsedModelSignatures{
		recordedCallIDs: make(map[string]bool),
		lastEmptyMsgIdx: -1,
	}

	mergeReasoning := func(cand responsesReasoningItem) {
		if cand.Summary == nil {
			cand.Summary = []responsesSummaryText{}
		}
		for i := len(res.items) - 1; i >= 0; i-- {
			existing, ok := res.items[i].(responsesReasoningItem)
			if !ok {
				continue
			}
			matched := false
			if cand.ID != "" && existing.ID == cand.ID {
				matched = true
			} else if (cand.ID == "" || existing.ID == "") && cand.EncryptedContent != "" && existing.EncryptedContent == cand.EncryptedContent {
				matched = true
			}
			if matched {
				if len(cand.Summary) > 0 {
					existing.Summary = cand.Summary
				}
				if cand.EncryptedContent != "" {
					existing.EncryptedContent = cand.EncryptedContent
				}
				if cand.ID != "" {
					existing.ID = cand.ID
				}
				res.items[i] = existing
				return
			}
		}
		res.items = append(res.items, cand)
	}

	for _, line := range lines {
		if !strings.HasPrefix(line, "{") {
			mergeReasoning(responsesReasoningItem{
				Type:             "reasoning",
				Summary:          []responsesSummaryText{},
				EncryptedContent: line,
			})
			continue
		}

		var env struct {
			Type string `json:"type"`
		}
		if err := json.Unmarshal([]byte(line), &env); err != nil {
			continue
		}

		switch env.Type {
		case "message":
			var msg responsesMessageItem
			if err := json.Unmarshal([]byte(line), &msg); err != nil {
				continue
			}
			for j := range msg.Content {
				msg.Content[j].PromptCacheBreakpoint = nil
			}
			if msg.Role == "" {
				msg.Role = "assistant"
			}
			if len(msg.Content) == 0 {
				idx := findRecordedMessageIdx(res.items, msg)
				if idx >= 0 {
					if existing, ok := res.items[idx].(responsesMessageItem); ok && len(existing.Content) == 0 {
						res.items[idx] = msg
					}
				} else {
					res.items = append(res.items, msg)
				}
				continue
			}
			res.hasRecordedMessage = true
			idx := findRecordedMessageIdx(res.items, msg)
			if idx >= 0 {
				if existing, ok := res.items[idx].(responsesMessageItem); ok && len(existing.Content) == 0 {
					res.hasRefusalDelta = false
				}
				res.items[idx] = msg
			} else {
				res.hasRefusalDelta = false
				res.items = append(res.items, msg)
			}

		case "reasoning":
			var ri responsesReasoningItem
			if err := json.Unmarshal([]byte(line), &ri); err != nil {
				continue
			}
			mergeReasoning(ri)

		case "function_call":
			var fc responsesFunctionCallItem
			if err := json.Unmarshal([]byte(line), &fc); err != nil {
				continue
			}
			if fc.Name == "" {
				log.Warning("Function call has an empty name; substituting a placeholder name")
				fc.Name = "[MISSING_NAME]"
			}
			if strings.TrimSpace(fc.Arguments) == "" {
				fc.Arguments = "{}"
			}
			if fc.CallID == "" {
				fc.CallID = fc.ID
			}
			if fc.CallID != "" {
				res.recordedCallIDs[fc.CallID] = true
			}
			if fc.ID != "" {
				res.recordedCallIDs[fc.ID] = true
			}
			replaced := false
			for i := len(res.items) - 1; i >= 0; i-- {
				existing, ok := res.items[i].(responsesFunctionCallItem)
				if !ok {
					continue
				}
				if (fc.CallID != "" && existing.CallID == fc.CallID) || (fc.ID != "" && existing.ID == fc.ID) {
					res.items[i] = fc
					replaced = true
					break
				}
			}
			if !replaced {
				res.items = append(res.items, fc)
			}

		case "refusal_delta":
			res.hasRefusalDelta = true

		case "response_output_order":
			var order struct {
				IDs []string `json:"ids"`
			}
			if err := json.Unmarshal([]byte(line), &order); err == nil && len(order.IDs) > 1 {
				res.outputOrder = order.IDs
			}
		}
	}

	if len(res.outputOrder) > 1 {
		res.items = reorderSignatureItems(res.items, res.outputOrder)
	}

	var msgText strings.Builder
	for i, item := range res.items {
		msg, ok := item.(responsesMessageItem)
		if !ok {
			continue
		}
		if len(msg.Content) == 0 {
			res.lastEmptyMsgIdx = i
			continue
		}
		for _, p := range msg.Content {
			if p.Text != "" {
				msgText.WriteString(p.Text)
			}
			if p.Refusal != "" {
				msgText.WriteString(p.Refusal)
			}
		}
	}
	res.recordedMessageText = msgText.String()
	return res
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.findRecordedMessageIdx @0x142c7f3c0 pclntab_size=736 conf=high
func findRecordedMessageIdx(items []any, msg responsesMessageItem) int {
	if msg.ID != "" {
		for i := len(items) - 1; i >= 0; i-- {
			if existing, ok := items[i].(responsesMessageItem); ok && existing.ID == msg.ID {
				return i
			}
		}
	}
	for i := len(items) - 1; i >= 0; i-- {
		existing, ok := items[i].(responsesMessageItem)
		if !ok || existing.ID != "" {
			continue
		}
		if len(existing.Content) == 0 && (msg.ID == "" || i == len(items)-1) {
			return i
		}
		if msg.ID == "" && len(msg.Content) > 0 && reflect.DeepEqual(existing.Content, msg.Content) {
			return i
		}
	}
	return -1
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.reorderSignatureItems @0x142c7f6a0 pclntab_size=1280 conf=high
func reorderSignatureItems(items []any, order []string) []any {
	byID := make(map[string]int, len(items))
	for i, item := range items {
		var key string
		switch v := item.(type) {
		case responsesReasoningItem:
			key = v.ID
		case responsesMessageItem:
			key = v.ID
		case responsesFunctionCallItem:
			key = v.CallID
			if key == "" {
				key = v.ID
			}
		}
		if key != "" {
			byID[key] = i
		}
	}

	used := make([]bool, len(items))
	reordered := make([]any, 0, len(items))
	for _, id := range order {
		if idx, ok := byID[id]; ok && !used[idx] {
			reordered = append(reordered, items[idx])
			used[idx] = true
		}
	}
	for i, item := range items {
		if !used[i] {
			reordered = append(reordered, item)
		}
	}
	return reordered
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.marshalSignatureItem @0x142c7fba0 pclntab_size=320 conf=high
func marshalSignatureItem(item any) ([]byte, error) {
	b, err := json.Marshal(item)
	if err != nil {
		return nil, fmt.Errorf("%w: marshal signature item: %v", errInternal, err)
	}
	return append(b, '\n'), nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.encodeReasoningSignature @0x142c7fce0 pclntab_size=576 conf=high
func encodeReasoningSignature(item *responsesOutputItem) ([]byte, error) {
	if item == nil {
		return nil, nil
	}
	summary := make([]responsesSummaryText, 0, len(item.Summary))
	for _, s := range item.Summary {
		if (s.Type == "" || s.Type == "summary_text") && s.Text != "" {
			summary = append(summary, responsesSummaryText{
				Type: "summary_text",
				Text: s.Text,
			})
		}
	}
	if len(summary) == 0 && item.EncryptedContent == "" {
		return nil, nil
	}
	return marshalSignatureItem(responsesReasoningItem{
		Type:             "reasoning",
		ID:               item.ID,
		Summary:          summary,
		EncryptedContent: item.EncryptedContent,
	})
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.encodeMessageSignature @0x142c7ff20 pclntab_size=1536 conf=high
func encodeMessageSignature(item *responsesOutputItem) ([]byte, error) {
	if item == nil {
		return nil, nil
	}
	var content []responsesContentPart
	for _, p := range item.Content {
		switch p.Type {
		case "refusal":
			if p.Refusal != "" {
				content = append(content, responsesContentPart{
					Type:    "refusal",
					Refusal: p.Refusal,
				})
			}
		case "output_text":
			if p.Text != "" {
				content = append(content, responsesContentPart{
					Type:        "output_text",
					Text:        p.Text,
					Annotations: p.Annotations,
				})
			}
		}
	}
	if len(content) == 0 {
		return nil, nil
	}
	role := item.Role
	if role == "" {
		role = "assistant"
	}
	return marshalSignatureItem(responsesMessageItem{
		Type:    "message",
		ID:      item.ID,
		Role:    role,
		Phase:   item.Phase,
		Content: content,
	})
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.encodeMessageAddedSignature @0x142c80520 pclntab_size=224 conf=high
func encodeMessageAddedSignature(item *responsesOutputItem) ([]byte, error) {
	if item == nil || item.ID == "" {
		return nil, nil
	}
	role := item.Role
	if role == "" {
		role = "assistant"
	}
	return marshalSignatureItem(responsesMessageItem{
		Type:  "message",
		ID:    item.ID,
		Role:  role,
		Phase: item.Phase,
	})
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.encodeFunctionCallSignature @0x142c80600 pclntab_size=384 conf=high
func encodeFunctionCallSignature(item *responsesOutputItem) ([]byte, error) {
	if item == nil {
		return nil, nil
	}
	if item.Status != "" && item.Status != "completed" {
		return nil, nil
	}
	args := item.Arguments
	if strings.TrimSpace(args) == "" {
		args = "{}"
	}
	callID := item.CallID
	if callID == "" {
		callID = item.ID
	}
	return marshalSignatureItem(responsesFunctionCallItem{
		Type:      "function_call",
		ID:        item.ID,
		CallID:    callID,
		Name:      item.Name,
		Arguments: args,
	})
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.toFunctionCallOutputItem @0x142c80780 pclntab_size=864 conf=high
func toFunctionCallOutputItem(fr *tool_go_proto.FunctionResponse, extra *extra_fields_go_proto.ExtraFields_Part) (responsesFunctionCallOutputItem, error) {
	var text string
	if pt := extra.GetChatCompletions().GetPlaintextToolResponse(); pt != "" {
		text = pt
	} else if fr.GetResponse() != nil {
		fields := fr.GetResponse().GetFields()
		unwrapped := false
		if len(fields) == 1 {
			if outputVal, ok := fields["output"]; ok {
				if sv, isStr := outputVal.GetKind().(*structpb.Value_StringValue); isStr {
					text = sv.StringValue
					unwrapped = true
				}
			}
		}
		if !unwrapped {
			var err error
			text, err = structArgsToJSON(fr.GetResponse())
			if err != nil {
				return responsesFunctionCallOutputItem{}, fmt.Errorf("convert function response to JSON: %w", err)
			}
		}
	}

	media, err := functionOutputMedia(fr)
	if err != nil {
		return responsesFunctionCallOutputItem{}, err
	}

	return responsesFunctionCallOutputItem{
		Type:   "function_call_output",
		CallID: fr.GetId(),
		Output: functionCallOutput{
			text:  text,
			media: media,
		},
	}, nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.functionOutputMedia @0x142c80ae0 pclntab_size=1728 conf=high
func functionOutputMedia(fr *tool_go_proto.FunctionResponse) ([]responsesContentPart, error) {
	var parts []responsesContentPart
	for _, p := range fr.GetParts() {
		if p == nil {
			continue
		}
		var converted responsesContentPart
		var err error
		if inline := p.GetInlineData(); inline != nil {
			converted, err = responsesMediaContent(inline.GetMimeType(), inline.GetData())
		} else if fd := p.GetFileData(); fd != nil {
			converted, err = responsesFileContent(fd.GetMimeType(), fd.GetFileUri())
		} else {
			continue
		}
		if err != nil {
			return nil, fmt.Errorf("converting media of function %q: %w", fr.GetName(), err)
		}
		parts = append(parts, converted)
	}
	return parts, nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.inputMIMEType @0x142c811a0 pclntab_size=160 conf=high
func inputMIMEType(raw string) string {
	base, _, _ := strings.Cut(raw, ";")
	normalized := strings.ToLower(strings.TrimSpace(base))
	if alias, ok := mimeAliases[normalized]; ok {
		return alias
	}
	return normalized
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.responsesMediaContent @0x142c81240 pclntab_size=1152 conf=high
func responsesMediaContent(mimeType string, data []byte) (responsesContentPart, error) {
	if len(data) == 0 {
		return responsesContentPart{}, fmt.Errorf("inline data of MIME type %q is empty: %w", mimeType, errInvalidArgument)
	}
	mt := inputMIMEType(mimeType)
	if strings.HasPrefix(mt, "image/") {
		return responsesContentPart{
			Type:     "input_image",
			ImageURL: toDataURL(data, mt),
		}, nil
	}
	if ext, ok := mimeToExt[mt]; ok {
		return responsesContentPart{
			Type:     "input_file",
			Filename: "document" + ext,
			FileData: toDataURL(data, mt),
		}, nil
	}
	return responsesContentPart{}, fmt.Errorf("unsupported inline data MIME type %q: %w", mimeType, errInvalidArgument)
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.responsesFileContent @0x142c816c0 pclntab_size=768 conf=high
func responsesFileContent(mimeType, fileURI string) (responsesContentPart, error) {
	mt := inputMIMEType(mimeType)
	if mt == "" || strings.HasPrefix(mt, "image/") {
		return responsesContentPart{
			Type:     "input_image",
			ImageURL: fileURI,
		}, nil
	}
	if _, ok := mimeToExt[mt]; ok {
		return responsesContentPart{
			Type:    "input_file",
			FileURL: fileURI,
		}, nil
	}
	return responsesContentPart{}, fmt.Errorf("unsupported file data MIME type %q: %w", mimeType, errInvalidArgument)
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.convertResponsesTools @0x142c819c0 pclntab_size=1216 conf=high
func convertResponsesTools(tools []*tool_go_proto.Tool) ([]responsesTool, error) {
	var result []responsesTool
	for _, t := range tools {
		if t == nil {
			continue
		}
		for _, fn := range t.GetFunctionDeclarations() {
			if fn == nil {
				continue
			}
			if fn.GetName() == "" {
				return nil, fmt.Errorf("%w: %w", errInvalidArgument, &UserVisibleError{
					Message:        "function name is required",
					HTTPStatusCode: 400,
				})
			}

			var params map[string]any
			if fn.GetParameters() != nil {
				var err error
				params, err = oaiSchemaMap(fn.GetParameters())
				if err != nil {
					return nil, fmt.Errorf("convert tool parameters schema: %w", err)
				}
			} else if fn.GetParametersJsonSchema() != nil {
				if m, ok := fn.GetParametersJsonSchema().AsInterface().(map[string]any); ok {
					params = m
				}
			}
			normalizeResponsesSchema(params)

			strictFalse := false
			result = append(result, responsesTool{
				Type:        "function",
				Name:        fn.GetName(),
				Description: fn.GetDescription(),
				Parameters:  params,
				Strict:      &strictFalse,
			})
		}
	}
	return result, nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.normalizeResponsesSchema @0x142c81e80 pclntab_size=1056 conf=high
func normalizeResponsesSchema(schema map[string]any) {
	if schema == nil {
		return
	}
	if props, ok := schema["properties"].(map[string]any); ok {
		for _, v := range props {
			if sub, ok := v.(map[string]any); ok {
				normalizeResponsesSchema(sub)
			}
		}
	} else if t, ok := schema["type"].(string); ok && t == "object" {
		schema["properties"] = map[string]any{}
	}

	if items, ok := schema["items"].(map[string]any); ok {
		normalizeResponsesSchema(items)
	}
	if ap, ok := schema["additionalProperties"].(map[string]any); ok {
		normalizeResponsesSchema(ap)
	}
	for _, key := range []string{"anyOf", "oneOf", "allOf"} {
		if arr, ok := schema[key].([]any); ok {
			for _, elem := range arr {
				if sub, ok := elem.(map[string]any); ok {
					normalizeResponsesSchema(sub)
				}
			}
		}
	}
	for _, key := range []string{"$defs", "definitions"} {
		if defs, ok := schema[key].(map[string]any); ok {
			for _, v := range defs {
				if sub, ok := v.(map[string]any); ok {
					normalizeResponsesSchema(sub)
				}
			}
		}
	}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.convertResponsesToolChoice @0x142c822a0 pclntab_size=1184 conf=high
func convertResponsesToolChoice(tc *tool_go_proto.ToolConfig, model string) any {
	fcc := tc.GetFunctionCallingConfig()
	if fcc == nil {
		return nil
	}

	var allowed []responsesToolChoiceFunction
	for _, name := range fcc.GetAllowedFunctionNames() {
		if name != "" {
			allowed = append(allowed, responsesToolChoiceFunction{
				Type: "function",
				Name: name,
			})
		}
	}

	switch fcc.GetMode() {
	case tool_go_proto.FunctionCallingConfig_MODE_UNSPECIFIED:
		if len(allowed) > 0 {
			return responsesToolChoiceAllowed{
				Type:  "allowed_tools",
				Mode:  "auto",
				Tools: allowed,
			}
		}
		return nil
	case tool_go_proto.FunctionCallingConfig_AUTO, tool_go_proto.FunctionCallingConfig_VALIDATED:
		if len(allowed) > 0 {
			return responsesToolChoiceAllowed{
				Type:  "allowed_tools",
				Mode:  "auto",
				Tools: allowed,
			}
		}
		return "auto"
	case tool_go_proto.FunctionCallingConfig_NONE:
		return "none"
	case tool_go_proto.FunctionCallingConfig_ANY:
		if slices.Contains(modelsWithoutRequiredToolChoice, model) {
			return "auto"
		}
		if len(allowed) == 0 {
			return "required"
		}
		if len(allowed) == 1 {
			return allowed[0]
		}
		return responsesToolChoiceAllowed{
			Type:  "allowed_tools",
			Mode:  "required",
			Tools: allowed,
		}
	default:
		return nil
	}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.ResponseToGenerateContentResponse @0x142c82740 pclntab_size=4352 conf=high
func ResponseToGenerateContentResponse(data string) (*prediction_service_go_proto.GenerateContentResponse, error) {
	var r responsesResponse
	if err := json.Unmarshal([]byte(data), &r); err != nil {
		return nil, fmt.Errorf("unmarshal responses output: %w: %w", err, errInternal)
	}

	if r.Error != nil && (r.Error.Code != "" || r.Error.Type != "" || r.Error.Message != "" || r.Error.Param != "") {
		return nil, newResponsesError("error", r.ID, r.Error)
	}
	if r.Status == "failed" {
		return nil, newResponsesError("failed", r.ID, r.Error)
	}

	resp := &prediction_service_go_proto.GenerateContentResponse{
		ResponseId:    r.ID,
		ModelVersion:  r.Model,
		UsageMetadata: responsesUsageToTokenUsage(r.Usage),
	}
	if r.CreatedAt > 0 {
		resp.CreateTime = timestamppb.New(time.Unix(int64(r.CreatedAt), 0))
	}

	content := &content_go_proto.Content{
		Role: "model",
	}
	hasEmittedReasoning := false

	for i := range r.Output {
		item := r.Output[i]
		switch item.Type {
		case "message":
			sig, err := encodeMessageSignature(&item)
			if err != nil {
				return nil, fmt.Errorf("encode message signature: %w", err)
			}
			sigAttached := false
			for _, p := range item.Content {
				var text string
				switch p.Type {
				case "refusal":
					text = p.Refusal
				case "output_text":
					text = p.Text
				}
				if text == "" {
					continue
				}
				part := &content_go_proto.Part{
					Data: &content_go_proto.Part_Text{Text: text},
				}
				if !sigAttached && len(sig) > 0 {
					part.ThoughtSignature = sig
					sigAttached = true
				}
				content.Parts = append(content.Parts, part)
			}

		case "reasoning":
			summary := extractReasoningSummaryText(&item)
			if summary == "" && item.EncryptedContent == "" {
				continue
			}
			sig, err := encodeReasoningSignature(&item)
			if err != nil {
				return nil, fmt.Errorf("encode reasoning signature: %w", err)
			}
			part := &content_go_proto.Part{
				Thought:          true,
				ThoughtSignature: sig,
			}
			if summary != "" {
				if hasEmittedReasoning {
					summary = "\n\n" + summary
				}
				part.Data = &content_go_proto.Part_Text{Text: summary}
				hasEmittedReasoning = true
			}
			content.Parts = append(content.Parts, part)

		case "function_call":
			fcPart, err := convertResponsesFunctionCall(&item)
			if err != nil {
				return nil, fmt.Errorf("convert function_call output item: %w", err)
			}
			if fcPart == nil {
				continue
			}
			sig, err := encodeFunctionCallSignature(&item)
			if err != nil {
				return nil, fmt.Errorf("encode function_call signature: %w", err)
			}
			content.Parts = append(content.Parts, fcPart)
			if len(sig) > 0 {
				content.Parts = append(content.Parts, &content_go_proto.Part{
					Thought:          true,
					ThoughtSignature: sig,
				})
			}
		}
	}

	var finishReason content_go_proto.Candidate_FinishReason
	var finishMessage *string
	switch r.Status {
	case "completed":
		finishReason = content_go_proto.Candidate_STOP
	case "incomplete":
		if r.IncompleteDetails != nil {
			switch r.IncompleteDetails.Reason {
			case "content_filter":
				finishReason = content_go_proto.Candidate_SAFETY
			case "max_output_tokens":
				finishReason = content_go_proto.Candidate_MAX_TOKENS
			default:
				finishReason = content_go_proto.Candidate_OTHER
				if r.IncompleteDetails.Reason != "" {
					reason := r.IncompleteDetails.Reason
					finishMessage = &reason
				}
			}
		} else {
			finishReason = content_go_proto.Candidate_OTHER
		}
	}

	resp.Candidates = []*content_go_proto.Candidate{
		{
			Content:       content,
			FinishReason:  finishReason,
			FinishMessage: finishMessage,
		},
	}
	return resp, nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.(*ResponsesStreamState).recordReasoningDelta @0x142c83840 pclntab_size=864 conf=high
func (s *ResponsesStreamState) recordReasoningDelta(itemID string, summaryIdx *int, delta string) string {
	prevEmitted := s.hasEmittedReasoning
	s.hasEmittedReasoning = true
	if itemID == "" {
		return delta
	}
	if s.streamedReasoningByID == nil {
		s.streamedReasoningByID = make(map[string]string)
	}
	prev := s.streamedReasoningByID[itemID]
	out := delta
	if prev == "" {
		if prevEmitted {
			out = "\n\n" + delta
		}
	} else if summaryIdx != nil && s.reasoningSummaryIdxByID != nil {
		if prevIdx, ok := s.reasoningSummaryIdxByID[itemID]; ok && prevIdx != *summaryIdx {
			out = "\n\n" + delta
		}
	}
	s.streamedReasoningByID[itemID] = prev + out
	if summaryIdx != nil {
		if s.reasoningSummaryIdxByID == nil {
			s.reasoningSummaryIdxByID = make(map[string]int)
		}
		s.reasoningSummaryIdxByID[itemID] = *summaryIdx
	}
	return out
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.(*ResponsesStreamState).unemittedMessageText @0x142c83ba0 pclntab_size=416 conf=high
func (s *ResponsesStreamState) unemittedMessageText(item *responsesOutputItem) string {
	text := extractMessageItemText(item)
	if text == "" || item.ID == "" {
		return text
	}
	if s.streamedTextByID == nil {
		s.streamedTextByID = make(map[string]string)
	}
	prev, existed := s.streamedTextByID[item.ID]
	s.streamedTextByID[item.ID] = text
	if !existed {
		return text
	}
	if len(text) > len(prev) && strings.HasPrefix(text, prev) {
		return strings.TrimPrefix(text, prev)
	}
	return ""
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.(*ResponsesStreamState).unemittedReasoningText @0x142c83d40 pclntab_size=512 conf=high
func (s *ResponsesStreamState) unemittedReasoningText(item *responsesOutputItem) string {
	text := extractReasoningSummaryText(item)
	if text == "" {
		return ""
	}
	prevEmitted := s.hasEmittedReasoning
	s.hasEmittedReasoning = true
	if item.ID == "" {
		if prevEmitted {
			return "\n\n" + text
		}
		return text
	}
	if s.streamedReasoningByID == nil {
		s.streamedReasoningByID = make(map[string]string)
	}
	prev, existed := s.streamedReasoningByID[item.ID]
	s.streamedReasoningByID[item.ID] = text
	if !existed {
		if prevEmitted {
			return "\n\n" + text
		}
		return text
	}
	if len(text) > len(prev) && strings.HasPrefix(text, prev) {
		return strings.TrimPrefix(text, prev)
	}
	return ""
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.extractMessageItemText @0x142c83f40 pclntab_size=672 conf=high
func extractMessageItemText(item *responsesOutputItem) string {
	if item == nil {
		return ""
	}
	var b strings.Builder
	for _, p := range item.Content {
		switch p.Type {
		case "refusal":
			if p.Refusal != "" {
				b.WriteString(p.Refusal)
			}
		case "output_text":
			if p.Text != "" {
				b.WriteString(p.Text)
			}
		}
	}
	return b.String()
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.extractReasoningSummaryText @0x142c841e0 pclntab_size=608 conf=high
func extractReasoningSummaryText(item *responsesOutputItem) string {
	if item == nil {
		return ""
	}
	var parts []string
	for _, s := range item.Summary {
		if (s.Type == "" || s.Type == "summary_text") && s.Text != "" {
			parts = append(parts, s.Text)
		}
	}
	return strings.Join(parts, "\n\n")
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.ProcessResponsesSSEEvent @0x142c84440 pclntab_size=13632 conf=high
func ProcessResponsesSSEEvent(data string, state ResponsesStreamState) (*prediction_service_go_proto.GenerateContentResponse, ResponsesStreamState, error) {
	trimmed := strings.TrimSpace(data)
	if trimmed == "" || trimmed == "[DONE]" {
		return nil, state, nil
	}

	var event responsesStreamEvent
	if err := json.Unmarshal([]byte(trimmed), &event); err != nil {
		return nil, state, fmt.Errorf("unmarshal responses SSE event: %w: %w", err, errInternal)
	}

	backfill := func(resp *prediction_service_go_proto.GenerateContentResponse) (*prediction_service_go_proto.GenerateContentResponse, ResponsesStreamState, error) {
		if resp != nil {
			if resp.ResponseId == "" {
				resp.ResponseId = state.responseID
			}
			if resp.ModelVersion == "" {
				resp.ModelVersion = state.model
			}
		}
		return resp, state, nil
	}

	switch event.Type {
	case "error":
		apiErr := event.Error
		if apiErr == nil {
			apiErr = &responsesError{
				Code:    event.Code,
				Message: event.Message,
				Param:   event.Param,
			}
		}
		return nil, state, newResponsesError("stream error", state.responseID, apiErr)

	case "response.failed":
		respID := state.responseID
		var apiErr *responsesError
		if event.Response != nil {
			if event.Response.ID != "" {
				respID = event.Response.ID
			}
			apiErr = event.Response.Error
		}
		return nil, state, newResponsesError("failed", respID, apiErr)

	case "response.created":
		if event.Response != nil {
			state = ResponsesStreamState{
				responseID: event.Response.ID,
				model:      event.Response.Model,
			}
		}
		return nil, state, nil

	case "response.output_item.added":
		if event.Item == nil || event.Item.Type != "message" {
			return nil, state, nil
		}
		sig, err := encodeMessageAddedSignature(event.Item)
		if err != nil || len(sig) == 0 {
			return nil, state, err
		}
		return backfill(&prediction_service_go_proto.GenerateContentResponse{
			Candidates: []*content_go_proto.Candidate{
				{
					Content: &content_go_proto.Content{
						Role: "model",
						Parts: []*content_go_proto.Part{
							{
								Thought:          true,
								ThoughtSignature: sig,
							},
						},
					},
				},
			},
		})

	case "response.content_part.added":
		if event.Part == nil || event.Part.Type != "refusal" {
			return nil, state, nil
		}
		return backfill(&prediction_service_go_proto.GenerateContentResponse{
			Candidates: []*content_go_proto.Candidate{
				{
					Content: &content_go_proto.Content{
						Role: "model",
						Parts: []*content_go_proto.Part{
							{
								Thought:          true,
								ThoughtSignature: []byte("{\"type\":\"refusal_delta\"}\n"),
							},
						},
					},
				},
			},
		})

	case "response.output_text.delta", "response.refusal.delta":
		if event.Delta == "" {
			return nil, state, nil
		}
		state.recordTextDelta(event.ItemID, event.Delta)
		part := &content_go_proto.Part{
			Data: &content_go_proto.Part_Text{Text: event.Delta},
		}
		if event.Type == "response.refusal.delta" {
			part.ThoughtSignature = []byte("{\"type\":\"refusal_delta\"}\n")
		}
		return backfill(&prediction_service_go_proto.GenerateContentResponse{
			Candidates: []*content_go_proto.Candidate{
				{
					Content: &content_go_proto.Content{
						Role:  "model",
						Parts: []*content_go_proto.Part{part},
					},
				},
			},
		})

	case "response.reasoning_summary_text.delta":
		if event.Delta == "" {
			return nil, state, nil
		}
		out := state.recordReasoningDelta(event.ItemID, event.SummaryIndex, event.Delta)
		return backfill(&prediction_service_go_proto.GenerateContentResponse{
			Candidates: []*content_go_proto.Candidate{
				{
					Content: &content_go_proto.Content{
						Role: "model",
						Parts: []*content_go_proto.Part{
							{
								Data:    &content_go_proto.Part_Text{Text: out},
								Thought: true,
							},
						},
					},
				},
			},
		})

	case "response.output_item.done":
		if event.Item == nil {
			return nil, state, nil
		}
		switch event.Item.Type {
		case "message":
			sig, err := encodeMessageSignature(event.Item)
			if err != nil {
				return nil, state, err
			}
			text := state.unemittedMessageText(event.Item)
			if len(sig) == 0 && text == "" {
				return nil, state, nil
			}
			part := &content_go_proto.Part{
				Thought:          text == "",
				ThoughtSignature: sig,
			}
			if text != "" {
				part.Data = &content_go_proto.Part_Text{Text: text}
			}
			return backfill(&prediction_service_go_proto.GenerateContentResponse{
				Candidates: []*content_go_proto.Candidate{
					{
						Content: &content_go_proto.Content{
							Role:  "model",
							Parts: []*content_go_proto.Part{part},
						},
					},
				},
			})

		case "reasoning":
			sig, err := encodeReasoningSignature(event.Item)
			if err != nil {
				return nil, state, err
			}
			text := state.unemittedReasoningText(event.Item)
			if len(sig) == 0 && text == "" {
				return nil, state, nil
			}
			part := &content_go_proto.Part{
				Thought:          true,
				ThoughtSignature: sig,
			}
			if text != "" {
				part.Data = &content_go_proto.Part_Text{Text: text}
			}
			return backfill(&prediction_service_go_proto.GenerateContentResponse{
				Candidates: []*content_go_proto.Candidate{
					{
						Content: &content_go_proto.Content{
							Role:  "model",
							Parts: []*content_go_proto.Part{part},
						},
					},
				},
			})

		case "function_call":
			var parts []*content_go_proto.Part
			if !state.isFunctionCallEmitted(event.Item) {
				fcPart, err := convertResponsesFunctionCall(event.Item)
				if err != nil {
					return nil, state, fmt.Errorf("convert streamed function_call output item: %w", err)
				}
				if fcPart == nil {
					return nil, state, nil
				}
				state.markFunctionCallEmitted(event.Item)
				parts = append(parts, fcPart)
			}
			sig, err := encodeFunctionCallSignature(event.Item)
			if err != nil {
				return nil, state, err
			}
			if len(sig) > 0 {
				parts = append(parts, &content_go_proto.Part{
					Thought:          true,
					ThoughtSignature: sig,
				})
			}
			if len(parts) == 0 {
				return nil, state, nil
			}
			return backfill(&prediction_service_go_proto.GenerateContentResponse{
				Candidates: []*content_go_proto.Candidate{
					{
						Content: &content_go_proto.Content{
							Role:  "model",
							Parts: parts,
						},
					},
				},
			})
		}
		return nil, state, nil

	case "response.completed", "response.incomplete":
		if event.Response == nil {
			return nil, state, nil
		}
		var parts []*content_go_proto.Part
		var outputOrder []string
		for i := range event.Response.Output {
			item := &event.Response.Output[i]
			var sig []byte
			var text string
			var isThought bool
			var err error

			switch item.Type {
			case "message":
				sig, err = encodeMessageSignature(item)
				if err == nil && len(sig) == 0 && event.Type == "response.incomplete" {
					sig, err = encodeMessageAddedSignature(item)
				}
				text = state.unemittedMessageText(item)
				isThought = text == ""
			case "reasoning":
				sig, err = encodeReasoningSignature(item)
				text = state.unemittedReasoningText(item)
				isThought = true
			case "function_call":
				if !state.isFunctionCallEmitted(item) {
					fcPart, fcErr := convertResponsesFunctionCall(item)
					if fcErr != nil {
						return nil, state, fmt.Errorf("convert streamed function_call output item: %w", fcErr)
					}
					if fcPart != nil {
						state.markFunctionCallEmitted(item)
						parts = append(parts, fcPart)
					}
				}
				sig, err = encodeFunctionCallSignature(item)
				isThought = true
			default:
				isThought = true
			}

			if err != nil {
				return nil, state, err
			}
			if len(sig) == 0 && text == "" {
				continue
			}

			part := &content_go_proto.Part{
				Thought:          isThought,
				ThoughtSignature: sig,
			}
			if text != "" {
				part.Data = &content_go_proto.Part_Text{Text: text}
			}
			parts = append(parts, part)

			if len(sig) > 0 {
				id := item.ID
				if item.Type == "function_call" && item.CallID != "" {
					id = item.CallID
				}
				if id != "" {
					outputOrder = append(outputOrder, id)
				}
			}
		}

		if len(outputOrder) > 1 {
			orderSig, err := marshalSignatureItem(struct {
				Type string   `json:"type"`
				IDs  []string `json:"ids"`
			}{
				Type: "response_output_order",
				IDs:  outputOrder,
			})
			if err != nil {
				return nil, state, err
			}
			parts = append(parts, &content_go_proto.Part{
				Thought:          true,
				ThoughtSignature: orderSig,
			})
		}

		status := event.Response.Status
		if status == "" {
			if event.Type == "response.completed" {
				status = "completed"
			} else if event.Type == "response.incomplete" {
				status = "incomplete"
			}
		}

		usage := responsesUsageToTokenUsage(event.Response.Usage)

		var finishReason content_go_proto.Candidate_FinishReason
		var finishMessage *string
		switch status {
		case "completed":
			finishReason = content_go_proto.Candidate_STOP
		case "incomplete":
			if event.Response.IncompleteDetails != nil {
				switch event.Response.IncompleteDetails.Reason {
				case "content_filter":
					finishReason = content_go_proto.Candidate_SAFETY
				case "max_output_tokens":
					finishReason = content_go_proto.Candidate_MAX_TOKENS
				default:
					finishReason = content_go_proto.Candidate_OTHER
					if event.Response.IncompleteDetails.Reason != "" {
						reason := event.Response.IncompleteDetails.Reason
						finishMessage = &reason
					}
				}
			} else {
				finishReason = content_go_proto.Candidate_OTHER
			}
		}

		resp := &prediction_service_go_proto.GenerateContentResponse{
			ResponseId:    event.Response.ID,
			ModelVersion:  event.Response.Model,
			UsageMetadata: usage,
			Candidates: []*content_go_proto.Candidate{
				{
					Content: &content_go_proto.Content{
						Role:  "model",
						Parts: parts,
					},
					FinishReason:  finishReason,
					FinishMessage: finishMessage,
				},
			},
		}
		if event.Response.CreatedAt > 0 {
			resp.CreateTime = timestamppb.New(time.Unix(int64(event.Response.CreatedAt), 0))
		}
		return backfill(resp)
	}

	return backfill(nil)
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.convertResponsesFunctionCall @0x142c87980 pclntab_size=576 conf=high
func convertResponsesFunctionCall(item *responsesOutputItem) (*content_go_proto.Part, error) {
	if item == nil {
		return nil, nil
	}
	if item.Status != "" && item.Status != "completed" {
		return nil, nil
	}
	argsStr := item.Arguments
	if strings.TrimSpace(argsStr) == "" {
		argsStr = "{}"
	}
	args, err := jsonToStruct(argsStr)
	if err != nil {
		return nil, fmt.Errorf("convert function_call arguments from json to struct: %w", err)
	}
	callID := item.CallID
	if callID == "" {
		callID = item.ID
	}
	return &content_go_proto.Part{
		Data: &content_go_proto.Part_FunctionCall{
			FunctionCall: &tool_go_proto.FunctionCall{
				Id:   callID,
				Name: item.Name,
				Args: args,
			},
		},
	}, nil
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/openai/openaiconverter.responsesUsageToTokenUsage @0x142c87bc0 pclntab_size=256 conf=high
func responsesUsageToTokenUsage(u *responsesUsage) *prediction_service_go_proto.GenerateContentResponse_UsageMetadata {
	if u == nil || (u.InputTokens <= 0 && u.OutputTokens <= 0 && u.TotalTokens <= 0) {
		return nil
	}
	usage := &prediction_service_go_proto.GenerateContentResponse_UsageMetadata{
		PromptTokenCount:     int32(u.InputTokens),
		CandidatesTokenCount: int32(u.OutputTokens),
		TotalTokenCount:      int32(u.TotalTokens),
	}
	if u.InputTokensDetails != nil && u.InputTokensDetails.CachedTokens > 0 {
		usage.CachedContentTokenCount = int32(u.InputTokensDetails.CachedTokens)
	}
	if u.OutputTokensDetails != nil && u.OutputTokensDetails.ReasoningTokens > 0 {
		reasoning := int32(u.OutputTokensDetails.ReasoningTokens)
		usage.ThoughtsTokenCount = reasoning
		if usage.TotalTokenCount == usage.PromptTokenCount+usage.CandidatesTokenCount {
			usage.CandidatesTokenCount -= reasoning
			if usage.CandidatesTokenCount < 0 {
				usage.CandidatesTokenCount = 0
			}
		}
	}
	return usage
}

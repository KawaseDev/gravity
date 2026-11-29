package openaiconverter

// Local compatibility mirrors for dependencies not present in ls-src/go.mod or
// not yet restored in lsrestored:
//   - google3/third_party/golang/github_com/openai/openai_go/v/v3/openai (+ shared, param, respjson, apijson)
//   - google3/cloud/developer_experience/cloudcode/pkg/modelproxy/mperrors
//   - google3/cloud/developer_experience/cloudcode/pkg/modelproxy/mpjson
//   - google3/cloud/developer_experience/cloudcode/pkg/modelproxy/mpprotos
//
// Per task scope constraints, go.mod and ls-src/internal/shim/ are not modified.
// All JSON field names, default values, and wire behaviors match the extracted
// rtype metadata and disassembly in ls-src/_work/openai_sdk_layouts.txt and
// ls-src/_work/dis_openai_conv_deps.txt.

import (
	"encoding/json"
	"fmt"
	"reflect"
	"strings"

	"google.golang.org/grpc/codes"
	grpcstatus "google.golang.org/grpc/status"
	"google.golang.org/protobuf/encoding/protojson"
	"google.golang.org/protobuf/proto"
	"google.golang.org/protobuf/reflect/protoreflect"
)

// ---------------------------------------------------------------------------
// Canonical gRPC error sentinels (mirroring google3/util/task/go/canonicalerrors)
// Verified at globals 0x14c757e90..0x14c757ed0 -> codes 3, 4, 8, 13, 14.
// ---------------------------------------------------------------------------

type canonicalCodeError struct {
	code codes.Code
}

func (e *canonicalCodeError) Error() string {
	return e.code.String()
}

func (e *canonicalCodeError) GRPCStatus() *grpcstatus.Status {
	return grpcstatus.New(e.code, e.code.String())
}

var (
	errInvalidArgument   error = &canonicalCodeError{code: codes.InvalidArgument}   // 0x14c757e90 (code 3)
	errDeadlineExceeded  error = &canonicalCodeError{code: codes.DeadlineExceeded}  // 0x14c757ea0 (code 4)
	errResourceExhausted error = &canonicalCodeError{code: codes.ResourceExhausted} // 0x14c757eb0 (code 8)
	errInternal          error = &canonicalCodeError{code: codes.Internal}          // 0x14c757ec0 (code 13)
	errUnavailable       error = &canonicalCodeError{code: codes.Unavailable}       // 0x14c757ed0 (code 14)
)

// ---------------------------------------------------------------------------
// UserVisibleError (mirroring mperrors.UserVisibleError @ 0x142c6d440)
// ---------------------------------------------------------------------------

// UserVisibleError represents an error whose message may be surfaced directly
// to end users with an associated HTTP status code.
type UserVisibleError struct {
	Message        string
	HTTPStatusCode int
	Internal       error
}

func (e *UserVisibleError) Error() string {
	return e.Message
}

func (e *UserVisibleError) Unwrap() error {
	return e.Internal
}

// ---------------------------------------------------------------------------
// ExtraFields loader/storer (mirroring mpprotos.ExtraFields @ 0x142601260..0x1426014c0)
// ---------------------------------------------------------------------------

// loadExtraFields unmarshals unknown protobuf fields from host into a newly
// allocated extra message. Returns (zero, nil) when host is nil or has no
// unknown fields.
func loadExtraFields[Host proto.Message, Extra proto.Message](host Host, newExtra func() Extra) (Extra, error) {
	var zero Extra
	if any(host) == nil || !host.ProtoReflect().IsValid() {
		return zero, nil
	}
	unknown := host.ProtoReflect().GetUnknown()
	if len(unknown) == 0 {
		return zero, nil
	}
	extra := newExtra()
	if err := proto.Unmarshal(unknown, extra); err != nil {
		return zero, err
	}
	return extra, nil
}

// storeExtraFields marshals extra and attaches it as unknown fields on host.
func storeExtraFields[Host proto.Message, Extra proto.Message](host Host, extra Extra) error {
	b, err := proto.Marshal(extra)
	if err != nil {
		return err
	}
	host.ProtoReflect().SetUnknown(b)
	return nil
}

// ---------------------------------------------------------------------------
// ProtoJSONNormalizer (mirroring mpjson.ProtoJSONNormalizer @ 0x142590d40..0x142590fc0)
// ---------------------------------------------------------------------------

type protoJSONNormalizer struct {
	enumTransform func(string) string
}

var defaultProtoJSONNormalizer = &protoJSONNormalizer{
	enumTransform: strings.ToLower,
}

func (n *protoJSONNormalizer) Marshal(msg proto.Message) ([]byte, error) {
	raw, err := protojson.Marshal(msg)
	if err != nil {
		return nil, err
	}
	return n.normalize(raw, msg.ProtoReflect().Descriptor())
}

func (n *protoJSONNormalizer) normalize(raw []byte, md protoreflect.MessageDescriptor) ([]byte, error) {
	var obj map[string]any
	if err := json.Unmarshal(raw, &obj); err != nil {
		return nil, fmt.Errorf("failed to unmarshal JSON: %w", err)
	}
	n.convertEnums(obj, md)
	return json.Marshal(obj)
}

func (n *protoJSONNormalizer) convertEnums(val any, md protoreflect.MessageDescriptor) {
	if md == nil {
		return
	}
	if strings.HasPrefix(string(md.FullName()), "google.protobuf.") {
		return
	}
	switch v := val.(type) {
	case map[string]any:
		fields := md.Fields()
		for k, elem := range v {
			fd := fields.ByJSONName(k)
			if fd == nil {
				fd = fields.ByTextName(k)
			}
			if fd == nil {
				continue
			}
			switch fd.Kind() {
			case protoreflect.EnumKind:
				if s, ok := elem.(string); ok {
					v[k] = n.enumTransform(s)
				}
			case protoreflect.MessageKind:
				if fd.IsMap() {
					if m, ok := elem.(map[string]any); ok {
						valDesc := fd.MapValue().Message()
						for _, mv := range m {
							n.convertEnums(mv, valDesc)
						}
					}
				} else {
					n.convertEnums(elem, fd.Message())
				}
			}
		}
	case []any:
		for _, elem := range v {
			n.convertEnums(elem, md)
		}
	}
}

// ---------------------------------------------------------------------------
// OpenAI Go SDK v3 local wire-compatible mirrors
// (UNEXPORTED/EXPORTED names match openai-go v3 rtypes in openai_sdk_layouts.txt)
// ---------------------------------------------------------------------------

// UNCERTAIN(local mirror of github.com/openai/openai-go/v3/packages/param.Opt)
type ParamOpt[T comparable] struct {
	value T
	set   bool
}

func OptString(v string) ParamOpt[string]  { return ParamOpt[string]{value: v, set: true} }
func OptInt(v int64) ParamOpt[int64]       { return ParamOpt[int64]{value: v, set: true} }
func OptFloat(v float64) ParamOpt[float64] { return ParamOpt[float64]{value: v, set: true} }
func OptBool(v bool) ParamOpt[bool]        { return ParamOpt[bool]{value: v, set: true} }

func (o ParamOpt[T]) Valid() bool  { return o.set }
func (o ParamOpt[T]) Value() T     { return o.value }
func (o ParamOpt[T]) IsZero() bool { return !o.set }

func (o ParamOpt[T]) MarshalJSON() ([]byte, error) {
	if !o.set {
		return []byte("null"), nil
	}
	return json.Marshal(o.value)
}

func (o *ParamOpt[T]) UnmarshalJSON(data []byte) error {
	if string(data) == "null" {
		*o = ParamOpt[T]{}
		return nil
	}
	var v T
	if err := json.Unmarshal(data, &v); err != nil {
		return err
	}
	o.value = v
	o.set = true
	return nil
}

// RespField mirrors github.com/openai/openai-go/v3/packages/respjson.Field.
type RespField struct {
	valid bool
	raw   string
}

func (f RespField) Valid() bool { return f.valid }
func (f RespField) Raw() string {
	if !f.valid {
		return ""
	}
	return f.raw
}

// NewRespField constructs a populated RespField from raw JSON text.
func NewRespField(raw string) RespField {
	return RespField{valid: true, raw: raw}
}

// registeredResponseFormatVariants mirrors apijson.RegisterUnion from init.0.
var registeredResponseFormatVariants map[string]reflect.Type

func registerResponseFormatVariants(variants map[string]reflect.Type) {
	registeredResponseFormatVariants = variants
}

// marshalStructWithExtras marshals base (a struct) and merges extra fields into
// the resulting JSON object.
func marshalStructWithExtras(base any, extras map[string]any) ([]byte, error) {
	b, err := json.Marshal(base)
	if err != nil {
		return nil, err
	}
	if len(extras) == 0 {
		return b, nil
	}
	var obj map[string]any
	if err := json.Unmarshal(b, &obj); err != nil {
		return nil, err
	}
	if obj == nil {
		obj = make(map[string]any, len(extras))
	}
	for k, v := range extras {
		obj[k] = v
	}
	return json.Marshal(obj)
}

func captureExtraFields(data []byte, known map[string]struct{}) map[string]RespField {
	var rawMap map[string]json.RawMessage
	if err := json.Unmarshal(data, &rawMap); err != nil {
		return nil
	}
	var extras map[string]RespField
	for k, v := range rawMap {
		if _, ok := known[k]; ok {
			continue
		}
		if extras == nil {
			extras = make(map[string]RespField)
		}
		extras[k] = RespField{valid: true, raw: string(v)}
	}
	return extras
}

// ---- Request parameter types ----

type FunctionParameters map[string]any

type FunctionDefinitionParam struct {
	Name        string             `json:"name"`
	Strict      ParamOpt[bool]     `json:"strict,omitzero"`
	Description ParamOpt[string]   `json:"description,omitzero"`
	Parameters  FunctionParameters `json:"parameters,omitempty"`
}

type ChatCompletionFunctionToolParam struct {
	Function FunctionDefinitionParam `json:"function"`
	Type     string                  `json:"type"`
}

func (p ChatCompletionFunctionToolParam) MarshalJSON() ([]byte, error) {
	type wire struct {
		Function FunctionDefinitionParam `json:"function"`
		Type     string                  `json:"type"`
	}
	t := p.Type
	if t == "" {
		t = "function"
	}
	return json.Marshal(wire{Function: p.Function, Type: t})
}

type ChatCompletionToolUnionParam struct {
	OfFunction *ChatCompletionFunctionToolParam
}

func (u ChatCompletionToolUnionParam) MarshalJSON() ([]byte, error) {
	if u.OfFunction != nil {
		return json.Marshal(u.OfFunction)
	}
	return []byte("null"), nil
}

type ChatCompletionNamedToolChoiceFunctionParam struct {
	Name string `json:"name"`
}

type ChatCompletionNamedToolChoiceParam struct {
	Function ChatCompletionNamedToolChoiceFunctionParam `json:"function"`
	Type     string                                     `json:"type"`
}

func (p ChatCompletionNamedToolChoiceParam) MarshalJSON() ([]byte, error) {
	type wire struct {
		Function ChatCompletionNamedToolChoiceFunctionParam `json:"function"`
		Type     string                                     `json:"type"`
	}
	t := p.Type
	if t == "" {
		t = "function"
	}
	return json.Marshal(wire{Function: p.Function, Type: t})
}

type ChatCompletionToolChoiceOptionUnionParam struct {
	OfAuto               ParamOpt[string]
	OfFunctionToolChoice *ChatCompletionNamedToolChoiceParam
}

func (u ChatCompletionToolChoiceOptionUnionParam) IsZero() bool {
	return !u.OfAuto.Valid() && u.OfFunctionToolChoice == nil
}

func (u ChatCompletionToolChoiceOptionUnionParam) MarshalJSON() ([]byte, error) {
	if u.OfAuto.Valid() {
		return json.Marshal(u.OfAuto.Value())
	}
	if u.OfFunctionToolChoice != nil {
		return json.Marshal(u.OfFunctionToolChoice)
	}
	return []byte("null"), nil
}

type ResponseFormatTextParam struct {
	Type string `json:"type"`
}

func (p ResponseFormatTextParam) MarshalJSON() ([]byte, error) {
	t := p.Type
	if t == "" {
		t = "text"
	}
	return json.Marshal(struct {
		Type string `json:"type"`
	}{Type: t})
}

type ResponseFormatJSONObjectParam struct {
	Type string `json:"type"`
}

func (p ResponseFormatJSONObjectParam) MarshalJSON() ([]byte, error) {
	t := p.Type
	if t == "" {
		t = "json_object"
	}
	return json.Marshal(struct {
		Type string `json:"type"`
	}{Type: t})
}

type ResponseFormatJSONSchemaJSONSchemaParam struct {
	Name        string           `json:"name"`
	Strict      ParamOpt[bool]   `json:"strict,omitzero"`
	Description ParamOpt[string] `json:"description,omitzero"`
	Schema      any              `json:"schema,omitempty"`
}

type ResponseFormatJSONSchemaParam struct {
	JSONSchema ResponseFormatJSONSchemaJSONSchemaParam `json:"json_schema"`
	Type       string                                  `json:"type"`
}

func (p ResponseFormatJSONSchemaParam) MarshalJSON() ([]byte, error) {
	type wire struct {
		JSONSchema ResponseFormatJSONSchemaJSONSchemaParam `json:"json_schema"`
		Type       string                                  `json:"type"`
	}
	t := p.Type
	if t == "" {
		t = "json_schema"
	}
	return json.Marshal(wire{JSONSchema: p.JSONSchema, Type: t})
}

type ChatCompletionNewParamsResponseFormatUnion struct {
	OfText       *ResponseFormatTextParam
	OfJSONSchema *ResponseFormatJSONSchemaParam
	OfJSONObject *ResponseFormatJSONObjectParam
}

func (u ChatCompletionNewParamsResponseFormatUnion) IsZero() bool {
	return u.OfText == nil && u.OfJSONSchema == nil && u.OfJSONObject == nil
}

func (u ChatCompletionNewParamsResponseFormatUnion) MarshalJSON() ([]byte, error) {
	switch {
	case u.OfText != nil:
		return json.Marshal(u.OfText)
	case u.OfJSONSchema != nil:
		return json.Marshal(u.OfJSONSchema)
	case u.OfJSONObject != nil:
		return json.Marshal(u.OfJSONObject)
	default:
		return []byte("null"), nil
	}
}

type ChatCompletionNewParamsStopUnion struct {
	OfString      ParamOpt[string]
	OfStringArray []string
}

func (u ChatCompletionNewParamsStopUnion) IsZero() bool {
	return !u.OfString.Valid() && len(u.OfStringArray) == 0
}

func (u ChatCompletionNewParamsStopUnion) MarshalJSON() ([]byte, error) {
	if u.OfString.Valid() {
		return json.Marshal(u.OfString.Value())
	}
	if len(u.OfStringArray) > 0 {
		return json.Marshal(u.OfStringArray)
	}
	return []byte("null"), nil
}

type ChatCompletionStreamOptionsParam struct {
	IncludeObfuscation ParamOpt[bool] `json:"include_obfuscation,omitzero"`
	IncludeUsage       ParamOpt[bool] `json:"include_usage,omitzero"`
}

func (p ChatCompletionStreamOptionsParam) IsZero() bool {
	return !p.IncludeObfuscation.Valid() && !p.IncludeUsage.Valid()
}

type ChatCompletionContentPartTextParam struct {
	Text string `json:"text"`
	Type string `json:"type"`
}

func (p ChatCompletionContentPartTextParam) MarshalJSON() ([]byte, error) {
	t := p.Type
	if t == "" {
		t = "text"
	}
	return json.Marshal(struct {
		Text string `json:"text"`
		Type string `json:"type"`
	}{Text: p.Text, Type: t})
}

type ChatCompletionContentPartRefusalParam struct {
	Refusal string `json:"refusal"`
	Type    string `json:"type"`
}

func (p ChatCompletionContentPartRefusalParam) MarshalJSON() ([]byte, error) {
	t := p.Type
	if t == "" {
		t = "refusal"
	}
	return json.Marshal(struct {
		Refusal string `json:"refusal"`
		Type    string `json:"type"`
	}{Refusal: p.Refusal, Type: t})
}

type ChatCompletionContentPartImageImageURLParam struct {
	URL    string `json:"url"`
	Detail string `json:"detail,omitempty"`
}

type ChatCompletionContentPartImageParam struct {
	ImageURL ChatCompletionContentPartImageImageURLParam `json:"image_url"`
	Type     string                                      `json:"type"`
}

func (p ChatCompletionContentPartImageParam) MarshalJSON() ([]byte, error) {
	t := p.Type
	if t == "" {
		t = "image_url"
	}
	return json.Marshal(struct {
		ImageURL ChatCompletionContentPartImageImageURLParam `json:"image_url"`
		Type     string                                      `json:"type"`
	}{ImageURL: p.ImageURL, Type: t})
}

type ChatCompletionContentPartUnionParam struct {
	OfText     *ChatCompletionContentPartTextParam
	OfImageURL *ChatCompletionContentPartImageParam
}

func (u ChatCompletionContentPartUnionParam) MarshalJSON() ([]byte, error) {
	switch {
	case u.OfText != nil:
		return json.Marshal(u.OfText)
	case u.OfImageURL != nil:
		return json.Marshal(u.OfImageURL)
	default:
		return []byte("null"), nil
	}
}

type ChatCompletionSystemMessageParamContentUnion struct {
	OfString         ParamOpt[string]
	OfArrayOfContent []ChatCompletionContentPartTextParam
}

func (u ChatCompletionSystemMessageParamContentUnion) IsZero() bool {
	return !u.OfString.Valid() && len(u.OfArrayOfContent) == 0
}

func (u ChatCompletionSystemMessageParamContentUnion) MarshalJSON() ([]byte, error) {
	if u.OfString.Valid() {
		return json.Marshal(u.OfString.Value())
	}
	if len(u.OfArrayOfContent) > 0 {
		return json.Marshal(u.OfArrayOfContent)
	}
	return []byte("null"), nil
}

type ChatCompletionSystemMessageParam struct {
	Content ChatCompletionSystemMessageParamContentUnion `json:"content,omitzero"`
	Name    ParamOpt[string]                             `json:"name,omitzero"`
	Role    string                                       `json:"role"`
}

func (p ChatCompletionSystemMessageParam) MarshalJSON() ([]byte, error) {
	role := p.Role
	if role == "" {
		role = "system"
	}
	type wire struct {
		Content ChatCompletionSystemMessageParamContentUnion `json:"content,omitzero"`
		Name    ParamOpt[string]                             `json:"name,omitzero"`
		Role    string                                       `json:"role"`
	}
	return json.Marshal(wire{Content: p.Content, Name: p.Name, Role: role})
}

type ChatCompletionUserMessageParamContentUnion struct {
	OfString             ParamOpt[string]
	OfArrayOfContentPart []ChatCompletionContentPartUnionParam
}

func (u ChatCompletionUserMessageParamContentUnion) IsZero() bool {
	return !u.OfString.Valid() && len(u.OfArrayOfContentPart) == 0
}

func (u ChatCompletionUserMessageParamContentUnion) MarshalJSON() ([]byte, error) {
	if u.OfString.Valid() {
		return json.Marshal(u.OfString.Value())
	}
	if len(u.OfArrayOfContentPart) > 0 {
		return json.Marshal(u.OfArrayOfContentPart)
	}
	return []byte("null"), nil
}

type ChatCompletionUserMessageParam struct {
	Content ChatCompletionUserMessageParamContentUnion `json:"content,omitzero"`
	Name    ParamOpt[string]                           `json:"name,omitzero"`
	Role    string                                     `json:"role"`
}

func (p ChatCompletionUserMessageParam) MarshalJSON() ([]byte, error) {
	role := p.Role
	if role == "" {
		role = "user"
	}
	type wire struct {
		Content ChatCompletionUserMessageParamContentUnion `json:"content,omitzero"`
		Name    ParamOpt[string]                           `json:"name,omitzero"`
		Role    string                                     `json:"role"`
	}
	return json.Marshal(wire{Content: p.Content, Name: p.Name, Role: role})
}

type ChatCompletionAssistantMessageParamContentArrayOfContentPartUnion struct {
	OfText    *ChatCompletionContentPartTextParam
	OfRefusal *ChatCompletionContentPartRefusalParam
}

func (u ChatCompletionAssistantMessageParamContentArrayOfContentPartUnion) MarshalJSON() ([]byte, error) {
	switch {
	case u.OfText != nil:
		return json.Marshal(u.OfText)
	case u.OfRefusal != nil:
		return json.Marshal(u.OfRefusal)
	default:
		return []byte("null"), nil
	}
}

type ChatCompletionAssistantMessageParamContentUnion struct {
	OfString             ParamOpt[string]
	OfArrayOfContentPart []ChatCompletionAssistantMessageParamContentArrayOfContentPartUnion
}

func (u ChatCompletionAssistantMessageParamContentUnion) IsZero() bool {
	return !u.OfString.Valid() && len(u.OfArrayOfContentPart) == 0
}

func (u ChatCompletionAssistantMessageParamContentUnion) MarshalJSON() ([]byte, error) {
	if u.OfString.Valid() {
		return json.Marshal(u.OfString.Value())
	}
	if len(u.OfArrayOfContentPart) > 0 {
		return json.Marshal(u.OfArrayOfContentPart)
	}
	return []byte("null"), nil
}

type ChatCompletionMessageFunctionToolCallFunctionParam struct {
	Arguments string `json:"arguments"`
	Name      string `json:"name"`
}

type ChatCompletionMessageFunctionToolCallParam struct {
	ID       string                                             `json:"id"`
	Function ChatCompletionMessageFunctionToolCallFunctionParam `json:"function"`
	Type     string                                             `json:"type"`
}

func (p ChatCompletionMessageFunctionToolCallParam) MarshalJSON() ([]byte, error) {
	t := p.Type
	if t == "" {
		t = "function"
	}
	type wire struct {
		ID       string                                             `json:"id"`
		Function ChatCompletionMessageFunctionToolCallFunctionParam `json:"function"`
		Type     string                                             `json:"type"`
	}
	return json.Marshal(wire{ID: p.ID, Function: p.Function, Type: t})
}

type ChatCompletionMessageToolCallUnionParam struct {
	OfFunction *ChatCompletionMessageFunctionToolCallParam
}

func (u ChatCompletionMessageToolCallUnionParam) MarshalJSON() ([]byte, error) {
	if u.OfFunction != nil {
		return json.Marshal(u.OfFunction)
	}
	return []byte("null"), nil
}

type ChatCompletionAssistantMessageParam struct {
	Refusal     ParamOpt[string]                                `json:"refusal,omitzero"`
	Name        ParamOpt[string]                                `json:"name,omitzero"`
	Content     ChatCompletionAssistantMessageParamContentUnion `json:"content,omitzero"`
	ToolCalls   []ChatCompletionMessageToolCallUnionParam       `json:"tool_calls,omitempty"`
	Role        string                                          `json:"role"`
	extraFields map[string]any
}

func (p *ChatCompletionAssistantMessageParam) SetExtraFields(extras map[string]any) {
	p.extraFields = extras
}

func (p *ChatCompletionAssistantMessageParam) ExtraFields() map[string]any {
	return p.extraFields
}

func (p ChatCompletionAssistantMessageParam) MarshalJSON() ([]byte, error) {
	role := p.Role
	if role == "" {
		role = "assistant"
	}
	type wire struct {
		Refusal   ParamOpt[string]                                `json:"refusal,omitzero"`
		Name      ParamOpt[string]                                `json:"name,omitzero"`
		Content   ChatCompletionAssistantMessageParamContentUnion `json:"content,omitzero"`
		ToolCalls []ChatCompletionMessageToolCallUnionParam       `json:"tool_calls,omitempty"`
		Role      string                                          `json:"role"`
	}
	return marshalStructWithExtras(wire{
		Refusal:   p.Refusal,
		Name:      p.Name,
		Content:   p.Content,
		ToolCalls: p.ToolCalls,
		Role:      role,
	}, p.extraFields)
}

type ChatCompletionToolMessageParamContentUnion struct {
	OfString         ParamOpt[string]
	OfArrayOfContent []ChatCompletionContentPartTextParam
}

func (u ChatCompletionToolMessageParamContentUnion) IsZero() bool {
	return !u.OfString.Valid() && len(u.OfArrayOfContent) == 0
}

func (u ChatCompletionToolMessageParamContentUnion) MarshalJSON() ([]byte, error) {
	if u.OfString.Valid() {
		return json.Marshal(u.OfString.Value())
	}
	if len(u.OfArrayOfContent) > 0 {
		return json.Marshal(u.OfArrayOfContent)
	}
	return []byte("null"), nil
}

type ChatCompletionToolMessageParam struct {
	Content    ChatCompletionToolMessageParamContentUnion `json:"content,omitzero"`
	ToolCallID string                                     `json:"tool_call_id"`
	Role       string                                     `json:"role"`
}

func (p ChatCompletionToolMessageParam) MarshalJSON() ([]byte, error) {
	role := p.Role
	if role == "" {
		role = "tool"
	}
	type wire struct {
		Content    ChatCompletionToolMessageParamContentUnion `json:"content,omitzero"`
		ToolCallID string                                     `json:"tool_call_id"`
		Role       string                                     `json:"role"`
	}
	return json.Marshal(wire{Content: p.Content, ToolCallID: p.ToolCallID, Role: role})
}

type ChatCompletionMessageParamUnion struct {
	OfSystem    *ChatCompletionSystemMessageParam
	OfUser      *ChatCompletionUserMessageParam
	OfAssistant *ChatCompletionAssistantMessageParam
	OfTool      *ChatCompletionToolMessageParam
}

func (u ChatCompletionMessageParamUnion) MarshalJSON() ([]byte, error) {
	switch {
	case u.OfSystem != nil:
		return json.Marshal(u.OfSystem)
	case u.OfUser != nil:
		return json.Marshal(u.OfUser)
	case u.OfAssistant != nil:
		return json.Marshal(u.OfAssistant)
	case u.OfTool != nil:
		return json.Marshal(u.OfTool)
	default:
		return []byte("null"), nil
	}
}

type ChatCompletionNewParams struct {
	Messages            []ChatCompletionMessageParamUnion          `json:"messages,omitzero"`
	Model               string                                     `json:"model,omitzero"`
	FrequencyPenalty    ParamOpt[float64]                          `json:"frequency_penalty,omitzero"`
	MaxCompletionTokens ParamOpt[int64]                            `json:"max_completion_tokens,omitzero"`
	MaxTokens           ParamOpt[int64]                            `json:"max_tokens,omitzero"`
	PresencePenalty     ParamOpt[float64]                          `json:"presence_penalty,omitzero"`
	Seed                ParamOpt[int64]                            `json:"seed,omitzero"`
	Temperature         ParamOpt[float64]                          `json:"temperature,omitzero"`
	TopP                ParamOpt[float64]                          `json:"top_p,omitzero"`
	ReasoningEffort     string                                     `json:"reasoning_effort,omitzero"`
	Stop                ChatCompletionNewParamsStopUnion           `json:"stop,omitzero"`
	StreamOptions       ChatCompletionStreamOptionsParam           `json:"stream_options,omitzero"`
	ResponseFormat      ChatCompletionNewParamsResponseFormatUnion `json:"response_format,omitzero"`
	ToolChoice          ChatCompletionToolChoiceOptionUnionParam   `json:"tool_choice,omitzero"`
	Tools               []ChatCompletionToolUnionParam             `json:"tools,omitzero"`
}

// ---- Response types ----

type CompletionUsageCompletionTokensDetails struct {
	AcceptedPredictionTokens int64 `json:"accepted_prediction_tokens"`
	AudioTokens              int64 `json:"audio_tokens"`
	ReasoningTokens          int64 `json:"reasoning_tokens"`
	RejectedPredictionTokens int64 `json:"rejected_prediction_tokens"`
	TextTokens               int64 `json:"text_tokens"`
}

type CompletionUsagePromptTokensDetails struct {
	AudioTokens      int64 `json:"audio_tokens"`
	CacheWriteTokens int64 `json:"cache_write_tokens"`
	CachedTokens     int64 `json:"cached_tokens"`
	ImageTokens      int64 `json:"image_tokens"`
	TextTokens       int64 `json:"text_tokens"`
}

type CompletionUsage struct {
	CompletionTokens        int64                                  `json:"completion_tokens"`
	PromptTokens            int64                                  `json:"prompt_tokens"`
	TotalTokens             int64                                  `json:"total_tokens"`
	CompletionTokensDetails CompletionUsageCompletionTokensDetails `json:"completion_tokens_details"`
	PromptTokensDetails     CompletionUsagePromptTokensDetails     `json:"prompt_tokens_details"`
}

type ChatCompletionMessageFunctionToolCallFunction struct {
	Arguments string `json:"arguments"`
	Name      string `json:"name"`
}

type ChatCompletionMessageFunctionToolCall struct {
	ID       string                                        `json:"id"`
	Function ChatCompletionMessageFunctionToolCallFunction `json:"function"`
	Type     string                                        `json:"type"`
}

type ChatCompletionMessageToolCallUnion struct {
	ID       string                                        `json:"id"`
	Function ChatCompletionMessageFunctionToolCallFunction `json:"function"`
	Type     string                                        `json:"type"`
}

func (u ChatCompletionMessageToolCallUnion) AsFunction() ChatCompletionMessageFunctionToolCall {
	return ChatCompletionMessageFunctionToolCall{
		ID:       u.ID,
		Function: u.Function,
		Type:     u.Type,
	}
}

type ChatCompletionMessage struct {
	Content   string                               `json:"content"`
	Refusal   string                               `json:"refusal"`
	Role      string                               `json:"role"`
	ToolCalls []ChatCompletionMessageToolCallUnion `json:"tool_calls"`
	JSON      struct {
		ExtraFields map[string]RespField
		raw         string
	} `json:"-"`
}

var chatCompletionMessageKnownFields = map[string]struct{}{
	"content":       {},
	"refusal":       {},
	"role":          {},
	"annotations":   {},
	"audio":         {},
	"function_call": {},
	"tool_calls":    {},
}

func (m *ChatCompletionMessage) UnmarshalJSON(data []byte) error {
	type alias ChatCompletionMessage
	var a alias
	if err := json.Unmarshal(data, &a); err != nil {
		return err
	}
	*m = ChatCompletionMessage(a)
	m.JSON.raw = string(data)
	m.JSON.ExtraFields = captureExtraFields(data, chatCompletionMessageKnownFields)
	return nil
}

type ChatCompletionChoice struct {
	FinishReason string                `json:"finish_reason"`
	Index        int64                 `json:"index"`
	Message      ChatCompletionMessage `json:"message"`
}

type ChatCompletion struct {
	ID                string                 `json:"id"`
	Choices           []ChatCompletionChoice `json:"choices"`
	Created           int64                  `json:"created"`
	Model             string                 `json:"model"`
	Object            string                 `json:"object"`
	SystemFingerprint string                 `json:"system_fingerprint"`
	Usage             CompletionUsage        `json:"usage"`
}

type ChatCompletionChunkChoiceDeltaToolCallFunction struct {
	Arguments string `json:"arguments"`
	Name      string `json:"name"`
}

type ChatCompletionChunkChoiceDeltaToolCall struct {
	Index    int64                                          `json:"index"`
	ID       string                                         `json:"id"`
	Function ChatCompletionChunkChoiceDeltaToolCallFunction `json:"function"`
	Type     string                                         `json:"type"`
}

type ChatCompletionChunkChoiceDelta struct {
	Content   string                                   `json:"content"`
	Refusal   string                                   `json:"refusal"`
	Role      string                                   `json:"role"`
	ToolCalls []ChatCompletionChunkChoiceDeltaToolCall `json:"tool_calls"`
	JSON      struct {
		ExtraFields map[string]RespField
		raw         string
	} `json:"-"`
}

var chatCompletionChunkDeltaKnownFields = map[string]struct{}{
	"audio":         {},
	"content":       {},
	"function_call": {},
	"refusal":       {},
	"role":          {},
	"tool_calls":    {},
}

func (d *ChatCompletionChunkChoiceDelta) UnmarshalJSON(data []byte) error {
	type alias ChatCompletionChunkChoiceDelta
	var a alias
	if err := json.Unmarshal(data, &a); err != nil {
		return err
	}
	*d = ChatCompletionChunkChoiceDelta(a)
	d.JSON.raw = string(data)
	d.JSON.ExtraFields = captureExtraFields(data, chatCompletionChunkDeltaKnownFields)
	return nil
}

type ChatCompletionChunkChoice struct {
	Delta        ChatCompletionChunkChoiceDelta `json:"delta"`
	FinishReason string                         `json:"finish_reason"`
	Index        int64                          `json:"index"`
}

type ChatCompletionChunk struct {
	ID                string                      `json:"id"`
	Choices           []ChatCompletionChunkChoice `json:"choices"`
	Created           int64                       `json:"created"`
	Model             string                      `json:"model"`
	Object            string                      `json:"object"`
	SystemFingerprint string                      `json:"system_fingerprint"`
	Usage             CompletionUsage             `json:"usage"`
}

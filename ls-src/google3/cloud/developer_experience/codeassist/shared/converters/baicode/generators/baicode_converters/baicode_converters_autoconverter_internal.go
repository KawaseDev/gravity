// Package baicode_converters contains autoconverter-generated protobuf converters
// between Vertex AI (google.cloud.aiplatform.master) and BusinessAICode
// (google.cloud.businessaicode.v1main) GenerateContent request/response types.
//
// Restored from language-server.exe pclntab source file:
//
//	baicode_converters_autoconverter_internal.go
package baicode_converters

import (
	"errors"
	"fmt"

	"google.golang.org/protobuf/proto"
	"google.golang.org/protobuf/types/known/durationpb"
	"google.golang.org/protobuf/types/known/structpb"

	content_go_proto "lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	openapi_go_proto "lsrestored/gen/google/cloud/aiplatform/master/openapi_go_proto"
	prediction_service_go_proto "lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	tool_go_proto "lsrestored/gen/google/cloud/aiplatform/master/tool_go_proto"
	baicodecontent "lsrestored/gen/google/cloud/businessaicode/v1main_content_go_proto"
	baicodepb "lsrestored/gen/google/cloud/businessaicode/v1main_prediction_service_go_proto"
)

// Package-level converter instances observed in static .data:
//
//	0x14c7524c0 -> 0x14c7524d0 -> 0x14c8707f0 (*VertexToBAICodeGenerateContentRequest, used by baicodeconverter.ToBusinessAICodeGenerateContentRequest)
//	0x14c7524c8 -> 0x14c7524d8 -> 0x14c870800 (*VertexToBAICodeGenerateContentResponse, used by codeassistclient.(*baicodeConverter).{ToGenerateContentResponse,ToStreamGenerateContentResponse})
//
// UNCERTAIN(stripped Go .data symbol names @0x14c7524c0 and @0x14c7524c8; naming inferred from autoconverter convention matching aicode_converters and varNNNConverterWithConf)
var (
	VertexToBAICodeGenerateContentRequestConverterWithErr  = &VertexToBAICodeGenerateContentRequestWithErr{}
	VertexToBAICodeGenerateContentRequestConverter         = VertexToBAICodeGenerateContentRequestConverterWithErr.NoError()
	VertexToBAICodeGenerateContentResponseConverterWithErr = &VertexToBAICodeGenerateContentResponseWithErr{}
	VertexToBAICodeGenerateContentResponseConverter        = VertexToBAICodeGenerateContentResponseConverterWithErr.NoError()
	FinishReasonConverterWithErr                           = &FinishReasonWithErr{}
	FinishReasonConverter                                  = FinishReasonConverterWithErr.NoError()
)

// Helper generics observed in disassembly / binary strings:
//
//	ptr[T]: materialized as go.shape.{bool,int32,int64,float32,float64,string} allocations
//	emptyMap[K, V]: observed as baicode_converters.emptyMap[go.shape.string,go.shape.*uint8]
func ptr[T any](v T) *T {
	return &v
}

func emptyMap[K comparable, V any]() map[K]V {
	return make(map[K]V)
}

// ============================================================================
// Exported NoError wrapper types & methods (inlined in callers)
// ============================================================================

type VertexToBAICodeGenerateContentRequest struct {
	withErr *VertexToBAICodeGenerateContentRequestWithErr
}

// Inlined in baicodeconverter.ToBusinessAICodeGenerateContentRequest @0x14261d54e.
func (c *VertexToBAICodeGenerateContentRequest) Forward(in *prediction_service_go_proto.GenerateContentRequest) *baicodepb.GenerateContentRequest {
	out, _ := c.withErr.Forward(in)
	return out
}

type VertexToBAICodeGenerateContentResponse struct {
	withErr *VertexToBAICodeGenerateContentResponseWithErr
}

// Inlined in codeassistclient.(*baicodeConverter).ToGenerateContentResponse @0x142d82620
// and codeassistclient.(*baicodeConverter).ToStreamGenerateContentResponse @0x142d82786.
func (c *VertexToBAICodeGenerateContentResponse) Backward(in *baicodepb.GenerateContentResponse) *prediction_service_go_proto.GenerateContentResponse {
	out, _ := c.withErr.Backward(in)
	return out
}

type FinishReason struct {
	withErr *FinishReasonWithErr
}

func (c *FinishReason) Backward(in baicodecontent.FinishReason) content_go_proto.Candidate_FinishReason {
	out, _ := c.withErr.Backward(in)
	return out
}

// ============================================================================
// Named Enum Converters
// ============================================================================

type FinishReasonWithErr struct {
	conf any
}

func FinishReasonConverterWithConf(conf any) *FinishReasonWithErr {
	return &FinishReasonWithErr{conf: conf}
}

func (c *FinishReasonWithErr) NoError() *FinishReason {
	return &FinishReason{withErr: c}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*FinishReasonWithErr).Backward @0x14260cda0 pclntab_size=192 conf=high
func (c *FinishReasonWithErr) Backward(in baicodecontent.FinishReason) (content_go_proto.Candidate_FinishReason, error) {
	// Jump table @0x144a5a5e0: skips Vertex Candidate_MODEL_ARMOR (10), shifting 10..15 -> 11..16.
	switch in {
	case baicodecontent.FinishReason_FINISH_REASON_UNSPECIFIED:
		return content_go_proto.Candidate_FINISH_REASON_UNSPECIFIED, nil
	case baicodecontent.FinishReason_STOP:
		return content_go_proto.Candidate_STOP, nil
	case baicodecontent.FinishReason_MAX_TOKENS:
		return content_go_proto.Candidate_MAX_TOKENS, nil
	case baicodecontent.FinishReason_SAFETY:
		return content_go_proto.Candidate_SAFETY, nil
	case baicodecontent.FinishReason_RECITATION:
		return content_go_proto.Candidate_RECITATION, nil
	case baicodecontent.FinishReason_OTHER:
		return content_go_proto.Candidate_OTHER, nil
	case baicodecontent.FinishReason_BLOCKLIST:
		return content_go_proto.Candidate_BLOCKLIST, nil
	case baicodecontent.FinishReason_PROHIBITED_CONTENT:
		return content_go_proto.Candidate_PROHIBITED_CONTENT, nil
	case baicodecontent.FinishReason_SPII:
		return content_go_proto.Candidate_SPII, nil
	case baicodecontent.FinishReason_MALFORMED_FUNCTION_CALL:
		return content_go_proto.Candidate_MALFORMED_FUNCTION_CALL, nil
	case baicodecontent.FinishReason_IMAGE_SAFETY:
		return content_go_proto.Candidate_IMAGE_SAFETY, nil
	case baicodecontent.FinishReason_IMAGE_PROHIBITED_CONTENT:
		return content_go_proto.Candidate_IMAGE_PROHIBITED_CONTENT, nil
	case baicodecontent.FinishReason_IMAGE_RECITATION:
		return content_go_proto.Candidate_IMAGE_RECITATION, nil
	case baicodecontent.FinishReason_IMAGE_OTHER:
		return content_go_proto.Candidate_IMAGE_OTHER, nil
	case baicodecontent.FinishReason_UNEXPECTED_TOOL_CALL:
		return content_go_proto.Candidate_UNEXPECTED_TOOL_CALL, nil
	case baicodecontent.FinishReason_NO_IMAGE:
		return content_go_proto.Candidate_NO_IMAGE, nil
	default:
		return content_go_proto.Candidate_FINISH_REASON_UNSPECIFIED, nil
	}
}

type CodeExecutionResultOutcomeWithErr struct {
	conf any
}

// Inlined in (*var10837WithErr).Forward @0x14260f360.
func (c *CodeExecutionResultOutcomeWithErr) Forward(in tool_go_proto.CodeExecutionResult_Outcome) (baicodecontent.CodeExecutionResult_Outcome, error) {
	switch in {
	case tool_go_proto.CodeExecutionResult_OUTCOME_UNSPECIFIED:
		return baicodecontent.CodeExecutionResult_OUTCOME_UNSPECIFIED, nil
	case tool_go_proto.CodeExecutionResult_OUTCOME_OK:
		return baicodecontent.CodeExecutionResult_OUTCOME_OK, nil
	case tool_go_proto.CodeExecutionResult_OUTCOME_FAILED:
		return baicodecontent.CodeExecutionResult_OUTCOME_FAILED, nil
	case tool_go_proto.CodeExecutionResult_OUTCOME_DEADLINE_EXCEEDED:
		return baicodecontent.CodeExecutionResult_OUTCOME_DEADLINE_EXCEEDED, nil
	default:
		return baicodecontent.CodeExecutionResult_OUTCOME_UNSPECIFIED, nil
	}
}

type ExecutableCodeLanguageWithErr struct {
	conf any
}

// Inlined in (*var9853WithErr).Forward @0x14260f4a0.
func (c *ExecutableCodeLanguageWithErr) Forward(in tool_go_proto.ExecutableCode_Language) (baicodecontent.ExecutableCode_Language, error) {
	switch in {
	case tool_go_proto.ExecutableCode_LANGUAGE_UNSPECIFIED:
		return baicodecontent.ExecutableCode_LANGUAGE_UNSPECIFIED, nil
	case tool_go_proto.ExecutableCode_PYTHON:
		return baicodecontent.ExecutableCode_PYTHON, nil
	default:
		return baicodecontent.ExecutableCode_LANGUAGE_UNSPECIFIED, nil
	}
}

// Inlined in (*var100549WithErr).Backward @0x142618760.
func (c *ExecutableCodeLanguageWithErr) Backward(in baicodecontent.ExecutableCode_Language) (tool_go_proto.ExecutableCode_Language, error) {
	switch in {
	case baicodecontent.ExecutableCode_LANGUAGE_UNSPECIFIED:
		return tool_go_proto.ExecutableCode_LANGUAGE_UNSPECIFIED, nil
	case baicodecontent.ExecutableCode_PYTHON:
		return tool_go_proto.ExecutableCode_PYTHON, nil
	default:
		return tool_go_proto.ExecutableCode_LANGUAGE_UNSPECIFIED, nil
	}
}

type GenerationConfigModalityWithErr struct {
	conf any
}

// Inlined in (*var116201WithErr).Forward @0x1426107e0.
func (c *GenerationConfigModalityWithErr) Forward(in content_go_proto.GenerationConfig_Modality) (baicodecontent.GenerationConfig_Modality, error) {
	switch in {
	case content_go_proto.GenerationConfig_MODALITY_UNSPECIFIED:
		return baicodecontent.GenerationConfig_MODALITY_UNSPECIFIED, nil
	case content_go_proto.GenerationConfig_TEXT:
		return baicodecontent.GenerationConfig_TEXT, nil
	case content_go_proto.GenerationConfig_IMAGE:
		return baicodecontent.GenerationConfig_IMAGE, nil
	case content_go_proto.GenerationConfig_AUDIO:
		return baicodecontent.GenerationConfig_AUDIO, nil
	default:
		return baicodecontent.GenerationConfig_MODALITY_UNSPECIFIED, nil
	}
}

type PersonGenerationWithErr struct {
	conf any
}

// Inlined in (*var97208WithErr).Forward @0x1426119e0.
func (c *PersonGenerationWithErr) Forward(in content_go_proto.ImageConfig_PersonGeneration) (baicodecontent.ImageConfig_PersonGeneration, error) {
	switch in {
	case content_go_proto.ImageConfig_PERSON_GENERATION_UNSPECIFIED:
		return baicodecontent.ImageConfig_PERSON_GENERATION_UNSPECIFIED, nil
	case content_go_proto.ImageConfig_ALLOW_ALL:
		return baicodecontent.ImageConfig_ALLOW_ALL, nil
	case content_go_proto.ImageConfig_ALLOW_ADULT:
		return baicodecontent.ImageConfig_ALLOW_ADULT, nil
	case content_go_proto.ImageConfig_ALLOW_NONE:
		return baicodecontent.ImageConfig_ALLOW_NONE, nil
	default:
		return baicodecontent.ImageConfig_PERSON_GENERATION_UNSPECIFIED, nil
	}
}

type ProminentPeopleWithErr struct {
	conf any
}

// Inlined in (*var97208WithErr).Forward @0x1426119e0.
func (c *ProminentPeopleWithErr) Forward(in content_go_proto.ImageConfig_ProminentPeople) (baicodecontent.ImageConfig_ProminentPeople, error) {
	switch in {
	case content_go_proto.ImageConfig_PROMINENT_PEOPLE_UNSPECIFIED:
		return baicodecontent.ImageConfig_PROMINENT_PEOPLE_UNSPECIFIED, nil
	case content_go_proto.ImageConfig_ALLOW_PROMINENT_PEOPLE:
		return baicodecontent.ImageConfig_ALLOW_PROMINENT_PEOPLE, nil
	case content_go_proto.ImageConfig_BLOCK_PROMINENT_PEOPLE:
		return baicodecontent.ImageConfig_BLOCK_PROMINENT_PEOPLE, nil
	default:
		return baicodecontent.ImageConfig_PROMINENT_PEOPLE_UNSPECIFIED, nil
	}
}

type TypeWithErr struct {
	conf any
}

// Inlined in (*var102265WithErr).Forward @0x1426122c0 (jump table @0x144a0fd60).
func (c *TypeWithErr) Forward(in openapi_go_proto.Type) (baicodecontent.Type, error) {
	switch in {
	case openapi_go_proto.Type_TYPE_UNSPECIFIED:
		return baicodecontent.Type_TYPE_UNSPECIFIED, nil
	case openapi_go_proto.Type_STRING:
		return baicodecontent.Type_STRING, nil
	case openapi_go_proto.Type_NUMBER:
		return baicodecontent.Type_NUMBER, nil
	case openapi_go_proto.Type_INTEGER:
		return baicodecontent.Type_INTEGER, nil
	case openapi_go_proto.Type_BOOLEAN:
		return baicodecontent.Type_BOOLEAN, nil
	case openapi_go_proto.Type_ARRAY:
		return baicodecontent.Type_ARRAY, nil
	case openapi_go_proto.Type_OBJECT:
		return baicodecontent.Type_OBJECT, nil
	case openapi_go_proto.Type_NULL:
		return baicodecontent.Type_NULL, nil
	default:
		return baicodecontent.Type_TYPE_UNSPECIFIED, nil
	}
}

type ThinkingLevelWithErr struct {
	conf any
}

// Inlined in (*var122337WithErr).Forward @0x1426137c0 (jump table @0x144a0fda0).
// Note: Vertex has MAX=6, XHIGH=7 whereas BusinessAICode has XHIGH=6, MAX=7.
func (c *ThinkingLevelWithErr) Forward(in content_go_proto.GenerationConfig_ThinkingConfig_ThinkingLevel) (baicodecontent.GenerationConfig_ThinkingConfig_ThinkingLevel, error) {
	switch in {
	case content_go_proto.GenerationConfig_ThinkingConfig_THINKING_LEVEL_UNSPECIFIED:
		return baicodecontent.GenerationConfig_ThinkingConfig_THINKING_LEVEL_UNSPECIFIED, nil
	case content_go_proto.GenerationConfig_ThinkingConfig_LOW:
		return baicodecontent.GenerationConfig_ThinkingConfig_LOW, nil
	case content_go_proto.GenerationConfig_ThinkingConfig_MEDIUM:
		return baicodecontent.GenerationConfig_ThinkingConfig_MEDIUM, nil
	case content_go_proto.GenerationConfig_ThinkingConfig_HIGH:
		return baicodecontent.GenerationConfig_ThinkingConfig_HIGH, nil
	case content_go_proto.GenerationConfig_ThinkingConfig_MINIMAL:
		return baicodecontent.GenerationConfig_ThinkingConfig_MINIMAL, nil
	case content_go_proto.GenerationConfig_ThinkingConfig_EXTRA_HIGH:
		return baicodecontent.GenerationConfig_ThinkingConfig_EXTRA_HIGH, nil
	case content_go_proto.GenerationConfig_ThinkingConfig_MAX:
		return baicodecontent.GenerationConfig_ThinkingConfig_MAX, nil
	case content_go_proto.GenerationConfig_ThinkingConfig_XHIGH:
		return baicodecontent.GenerationConfig_ThinkingConfig_XHIGH, nil
	default:
		return baicodecontent.GenerationConfig_ThinkingConfig_THINKING_LEVEL_UNSPECIFIED, nil
	}
}

type HarmCategoryWithErr struct {
	conf any
}

// Inlined in (*var101368WithErr).Forward @0x142613a60.
func (c *HarmCategoryWithErr) Forward(in content_go_proto.HarmCategory) (baicodecontent.HarmCategory, error) {
	switch in {
	case content_go_proto.HarmCategory_HARM_CATEGORY_UNSPECIFIED:
		return baicodecontent.HarmCategory_HARM_CATEGORY_UNSPECIFIED, nil
	case content_go_proto.HarmCategory_HARM_CATEGORY_HATE_SPEECH:
		return baicodecontent.HarmCategory_HARM_CATEGORY_HATE_SPEECH, nil
	case content_go_proto.HarmCategory_HARM_CATEGORY_DANGEROUS_CONTENT:
		return baicodecontent.HarmCategory_HARM_CATEGORY_DANGEROUS_CONTENT, nil
	case content_go_proto.HarmCategory_HARM_CATEGORY_HARASSMENT:
		return baicodecontent.HarmCategory_HARM_CATEGORY_HARASSMENT, nil
	case content_go_proto.HarmCategory_HARM_CATEGORY_SEXUALLY_EXPLICIT:
		return baicodecontent.HarmCategory_HARM_CATEGORY_SEXUALLY_EXPLICIT, nil
	default:
		return baicodecontent.HarmCategory_HARM_CATEGORY_UNSPECIFIED, nil
	}
}

// Inlined in (*var116799WithErr).Backward @0x14261b620.
func (c *HarmCategoryWithErr) Backward(in baicodecontent.HarmCategory) (content_go_proto.HarmCategory, error) {
	switch in {
	case baicodecontent.HarmCategory_HARM_CATEGORY_UNSPECIFIED:
		return content_go_proto.HarmCategory_HARM_CATEGORY_UNSPECIFIED, nil
	case baicodecontent.HarmCategory_HARM_CATEGORY_HARASSMENT:
		return content_go_proto.HarmCategory_HARM_CATEGORY_HARASSMENT, nil
	case baicodecontent.HarmCategory_HARM_CATEGORY_HATE_SPEECH:
		return content_go_proto.HarmCategory_HARM_CATEGORY_HATE_SPEECH, nil
	case baicodecontent.HarmCategory_HARM_CATEGORY_SEXUALLY_EXPLICIT:
		return content_go_proto.HarmCategory_HARM_CATEGORY_SEXUALLY_EXPLICIT, nil
	case baicodecontent.HarmCategory_HARM_CATEGORY_DANGEROUS_CONTENT:
		return content_go_proto.HarmCategory_HARM_CATEGORY_DANGEROUS_CONTENT, nil
	default:
		return content_go_proto.HarmCategory_HARM_CATEGORY_UNSPECIFIED, nil
	}
}

type SafetySettingHarmBlockMethodWithErr struct {
	conf any
}

// Inlined in (*var101368WithErr).Forward @0x142613a60.
func (c *SafetySettingHarmBlockMethodWithErr) Forward(in content_go_proto.SafetySetting_HarmBlockMethod) (baicodecontent.SafetySetting_HarmBlockMethod, error) {
	switch in {
	case content_go_proto.SafetySetting_HARM_BLOCK_METHOD_UNSPECIFIED:
		return baicodecontent.SafetySetting_HARM_BLOCK_METHOD_UNSPECIFIED, nil
	case content_go_proto.SafetySetting_SEVERITY:
		return baicodecontent.SafetySetting_SEVERITY, nil
	case content_go_proto.SafetySetting_PROBABILITY:
		return baicodecontent.SafetySetting_PROBABILITY, nil
	default:
		return baicodecontent.SafetySetting_HARM_BLOCK_METHOD_UNSPECIFIED, nil
	}
}

type FunctionCallingConfigModeWithErr struct {
	conf any
}

// Inlined in (*var107400WithErr).Forward @0x142614000.
func (c *FunctionCallingConfigModeWithErr) Forward(in tool_go_proto.FunctionCallingConfig_Mode) (baicodecontent.FunctionCallingConfig_Mode, error) {
	switch in {
	case tool_go_proto.FunctionCallingConfig_MODE_UNSPECIFIED:
		return baicodecontent.FunctionCallingConfig_MODE_UNSPECIFIED, nil
	case tool_go_proto.FunctionCallingConfig_AUTO:
		return baicodecontent.FunctionCallingConfig_AUTO, nil
	case tool_go_proto.FunctionCallingConfig_ANY:
		return baicodecontent.FunctionCallingConfig_ANY, nil
	case tool_go_proto.FunctionCallingConfig_NONE:
		return baicodecontent.FunctionCallingConfig_NONE, nil
	default:
		return baicodecontent.FunctionCallingConfig_MODE_UNSPECIFIED, nil
	}
}

type PromptFeedbackBlockReasonWithErr struct {
	conf any
}

// Inlined in (*var99860WithErr).Backward @0x14261bec0.
// Note: BAICode IMAGE_SAFETY (5) maps to Vertex IMAGE_SAFETY (6), skipping MODEL_ARMOR (5).
func (c *PromptFeedbackBlockReasonWithErr) Backward(in baicodepb.GenerateContentResponse_PromptFeedback_BlockReason) (prediction_service_go_proto.GenerateContentResponse_PromptFeedback_BlockedReason, error) {
	switch in {
	case baicodepb.GenerateContentResponse_PromptFeedback_BLOCK_REASON_UNSPECIFIED:
		return prediction_service_go_proto.GenerateContentResponse_PromptFeedback_BLOCKED_REASON_UNSPECIFIED, nil
	case baicodepb.GenerateContentResponse_PromptFeedback_SAFETY:
		return prediction_service_go_proto.GenerateContentResponse_PromptFeedback_SAFETY, nil
	case baicodepb.GenerateContentResponse_PromptFeedback_OTHER:
		return prediction_service_go_proto.GenerateContentResponse_PromptFeedback_OTHER, nil
	case baicodepb.GenerateContentResponse_PromptFeedback_BLOCKLIST:
		return prediction_service_go_proto.GenerateContentResponse_PromptFeedback_BLOCKLIST, nil
	case baicodepb.GenerateContentResponse_PromptFeedback_PROHIBITED_CONTENT:
		return prediction_service_go_proto.GenerateContentResponse_PromptFeedback_PROHIBITED_CONTENT, nil
	case baicodepb.GenerateContentResponse_PromptFeedback_IMAGE_SAFETY:
		return prediction_service_go_proto.GenerateContentResponse_PromptFeedback_IMAGE_SAFETY, nil
	default:
		return prediction_service_go_proto.GenerateContentResponse_PromptFeedback_BLOCKED_REASON_UNSPECIFIED, nil
	}
}

// ============================================================================
// Inlined Anonymous Enum & Proto-Clone Converters (from pclntab inline trees)
// ============================================================================

type var10586WithErr struct{ conf any }

// Inlined in (*var10283WithErr).Forward @0x14260f6c0 and (*var97104WithErr).Forward @0x14260f8c0.
func (c *var10586WithErr) Forward(in *structpb.Struct) (*structpb.Struct, error) {
	if in == nil {
		return nil, nil
	}
	return proto.Clone(in).(*structpb.Struct), nil
}

type var106165WithErr struct{ conf any }

// Inlined in (*var103162WithErr).Forward @0x1426105e0.
func (c *var106165WithErr) Forward(in *durationpb.Duration) (*durationpb.Duration, error) {
	if in == nil {
		return nil, nil
	}
	return proto.Clone(in).(*durationpb.Duration), nil
}

type var113250WithErr struct{ conf any }

// Inlined in (*var116201WithErr).Forward @0x1426107e0, (*var102265WithErr).Forward @0x1426122c0,
// and (*var100445WithErr).Forward @0x142614ba0.
func (c *var113250WithErr) Forward(in *structpb.Value) (*structpb.Value, error) {
	if in == nil {
		return nil, nil
	}
	return proto.Clone(in).(*structpb.Value), nil
}

type var112379WithErr struct{ conf any }

// Inlined in (*var101368WithErr).Forward @0x142613a60.
func (c *var112379WithErr) Forward(in content_go_proto.SafetySetting_HarmBlockThreshold) (baicodecontent.HarmBlockThreshold, error) {
	switch in {
	case content_go_proto.SafetySetting_HARM_BLOCK_THRESHOLD_UNSPECIFIED:
		return baicodecontent.HarmBlockThreshold_HARM_BLOCK_THRESHOLD_UNSPECIFIED, nil
	case content_go_proto.SafetySetting_BLOCK_LOW_AND_ABOVE:
		return baicodecontent.HarmBlockThreshold_BLOCK_LOW_AND_ABOVE, nil
	case content_go_proto.SafetySetting_BLOCK_MEDIUM_AND_ABOVE:
		return baicodecontent.HarmBlockThreshold_BLOCK_MEDIUM_AND_ABOVE, nil
	case content_go_proto.SafetySetting_BLOCK_ONLY_HIGH:
		return baicodecontent.HarmBlockThreshold_BLOCK_ONLY_HIGH, nil
	case content_go_proto.SafetySetting_BLOCK_NONE:
		return baicodecontent.HarmBlockThreshold_BLOCK_NONE, nil
	case content_go_proto.SafetySetting_OFF:
		return baicodecontent.HarmBlockThreshold_OFF, nil
	default:
		return baicodecontent.HarmBlockThreshold_HARM_BLOCK_THRESHOLD_UNSPECIFIED, nil
	}
}

type var110429WithErr struct{ conf any }

// Inlined in (*var107426WithErr).Forward @0x142614900.
func (c *var110429WithErr) Forward(in tool_go_proto.Tool_PhishBlockThreshold) (baicodecontent.Tool_PhishBlockThreshold, error) {
	switch in {
	case tool_go_proto.Tool_PHISH_BLOCK_THRESHOLD_UNSPECIFIED:
		return baicodecontent.Tool_PHISH_BLOCK_THRESHOLD_UNSPECIFIED, nil
	case tool_go_proto.Tool_BLOCK_LOW_AND_ABOVE:
		return baicodecontent.Tool_BLOCK_LOW_AND_ABOVE, nil
	case tool_go_proto.Tool_BLOCK_MEDIUM_AND_ABOVE:
		return baicodecontent.Tool_BLOCK_MEDIUM_AND_ABOVE, nil
	case tool_go_proto.Tool_BLOCK_HIGH_AND_ABOVE:
		return baicodecontent.Tool_BLOCK_HIGH_AND_ABOVE, nil
	case tool_go_proto.Tool_BLOCK_HIGHER_AND_ABOVE:
		return baicodecontent.Tool_BLOCK_HIGHER_AND_ABOVE, nil
	case tool_go_proto.Tool_BLOCK_VERY_HIGH_AND_ABOVE:
		return baicodecontent.Tool_BLOCK_VERY_HIGH_AND_ABOVE, nil
	case tool_go_proto.Tool_BLOCK_ONLY_EXTREMELY_HIGH:
		return baicodecontent.Tool_BLOCK_ONLY_EXTREMELY_HIGH, nil
	default:
		return baicodecontent.Tool_PHISH_BLOCK_THRESHOLD_UNSPECIFIED, nil
	}
}

type var110533WithErr struct{ conf any }

// Inlined in (*var107530WithErr).Backward @0x142618620.
func (c *var110533WithErr) Backward(in baicodecontent.CodeExecutionResult_Outcome) (tool_go_proto.CodeExecutionResult_Outcome, error) {
	switch in {
	case baicodecontent.CodeExecutionResult_OUTCOME_UNSPECIFIED:
		return tool_go_proto.CodeExecutionResult_OUTCOME_UNSPECIFIED, nil
	case baicodecontent.CodeExecutionResult_OUTCOME_OK:
		return tool_go_proto.CodeExecutionResult_OUTCOME_OK, nil
	case baicodecontent.CodeExecutionResult_OUTCOME_FAILED:
		return tool_go_proto.CodeExecutionResult_OUTCOME_FAILED, nil
	case baicodecontent.CodeExecutionResult_OUTCOME_DEADLINE_EXCEEDED:
		return tool_go_proto.CodeExecutionResult_OUTCOME_DEADLINE_EXCEEDED, nil
	default:
		return tool_go_proto.CodeExecutionResult_OUTCOME_UNSPECIFIED, nil
	}
}

type var107582WithErr struct{ conf any }

// Inlined in (*var104579WithErr).Backward @0x142618980 and (*var99600WithErr).Backward @0x142618b40.
func (c *var107582WithErr) Backward(in *structpb.Struct) (*structpb.Struct, error) {
	if in == nil {
		return nil, nil
	}
	return proto.Clone(in).(*structpb.Struct), nil
}

type var108661WithErr struct{ conf any }

// Inlined in (*var105658WithErr).Backward @0x142619840.
func (c *var108661WithErr) Backward(in *durationpb.Duration) (*durationpb.Duration, error) {
	if in == nil {
		return nil, nil
	}
	return proto.Clone(in).(*durationpb.Duration), nil
}

type var99808WithErr struct{ conf any }

// Inlined in (*var116799WithErr).Backward @0x14261b620.
func (c *var99808WithErr) Backward(in baicodecontent.HarmProbability) (content_go_proto.SafetyRating_HarmProbability, error) {
	switch in {
	case baicodecontent.HarmProbability_HARM_PROBABILITY_UNSPECIFIED:
		return content_go_proto.SafetyRating_HARM_PROBABILITY_UNSPECIFIED, nil
	case baicodecontent.HarmProbability_NEGLIGIBLE:
		return content_go_proto.SafetyRating_NEGLIGIBLE, nil
	case baicodecontent.HarmProbability_LOW:
		return content_go_proto.SafetyRating_LOW, nil
	case baicodecontent.HarmProbability_MEDIUM:
		return content_go_proto.SafetyRating_MEDIUM, nil
	case baicodecontent.HarmProbability_HIGH:
		return content_go_proto.SafetyRating_HIGH, nil
	default:
		return content_go_proto.SafetyRating_HARM_PROBABILITY_UNSPECIFIED, nil
	}
}

type var121830WithErr struct{ conf any }

// Inlined in (*var116825WithErr).Backward @0x14261bda0.
func (c *var121830WithErr) Backward(in baicodecontent.UrlMetadata_UrlRetrievalStatus) (content_go_proto.UrlMetadata_UrlRetrievalStatus, error) {
	switch in {
	case baicodecontent.UrlMetadata_URL_RETRIEVAL_STATUS_UNSPECIFIED:
		return content_go_proto.UrlMetadata_URL_RETRIEVAL_STATUS_UNSPECIFIED, nil
	case baicodecontent.UrlMetadata_URL_RETRIEVAL_STATUS_SUCCESS:
		return content_go_proto.UrlMetadata_URL_RETRIEVAL_STATUS_SUCCESS, nil
	case baicodecontent.UrlMetadata_URL_RETRIEVAL_STATUS_ERROR:
		return content_go_proto.UrlMetadata_URL_RETRIEVAL_STATUS_ERROR, nil
	default:
		return content_go_proto.UrlMetadata_URL_RETRIEVAL_STATUS_UNSPECIFIED, nil
	}
}

type var101888WithErr struct{ conf any }

// Inlined in (*var98885WithErr).Backward @0x14261d3e0.
func (c *var101888WithErr) Backward(in baicodecontent.Modality) (content_go_proto.Modality, error) {
	switch in {
	case baicodecontent.Modality_MODALITY_UNSPECIFIED:
		return content_go_proto.Modality_MODALITY_UNSPECIFIED, nil
	case baicodecontent.Modality_TEXT:
		return content_go_proto.Modality_TEXT, nil
	case baicodecontent.Modality_IMAGE:
		return content_go_proto.Modality_IMAGE, nil
	case baicodecontent.Modality_VIDEO:
		return content_go_proto.Modality_VIDEO, nil
	case baicodecontent.Modality_AUDIO:
		return content_go_proto.Modality_AUDIO, nil
	case baicodecontent.Modality_DOCUMENT:
		return content_go_proto.Modality_DOCUMENT, nil
	default:
		return content_go_proto.Modality_MODALITY_UNSPECIFIED, nil
	}
}

// ============================================================================
// Request Forward Converters (Vertex -> BusinessAICode)
// ============================================================================

type VertexToBAICodeGenerateContentRequestWithErr struct {
	conf any
}

func VertexToBAICodeGenerateContentRequestConverterWithConf(conf any) *VertexToBAICodeGenerateContentRequestWithErr {
	return &VertexToBAICodeGenerateContentRequestWithErr{conf: conf}
}

func (c *VertexToBAICodeGenerateContentRequestWithErr) NoError() *VertexToBAICodeGenerateContentRequest {
	return &VertexToBAICodeGenerateContentRequest{withErr: c}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*VertexToBAICodeGenerateContentRequestWithErr).Forward @0x14260ce60 pclntab_size=4032 conf=high
func (c *VertexToBAICodeGenerateContentRequestWithErr) Forward(in *prediction_service_go_proto.GenerateContentRequest) (*baicodepb.GenerateContentRequest, error) {
	tmp := &baicodepb.GenerateContentRequest{}
	out := &baicodepb.GenerateContentRequest{}
	var errs []error

	for _, item := range in.GetContents() {
		converted, err := var9827ConverterWithConf(c.conf).Forward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Contents = append(tmp.Contents, converted)
	}

	if in.GetGenerationConfig() != nil {
		converted, err := var116201ConverterWithConf(c.conf).Forward(in.GetGenerationConfig())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.GenerationConfig = converted
	}

	tmp.Labels = in.GetLabels()

	for _, item := range in.GetSafetySettings() {
		converted, err := var101368ConverterWithConf(c.conf).Forward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.SafetySettings = append(tmp.SafetySettings, converted)
	}

	if in.GetSystemInstruction() != nil {
		converted, err := var9827ConverterWithConf(c.conf).Forward(in.GetSystemInstruction())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.SystemInstruction = converted
	}

	if in.GetToolConfig() != nil {
		converted, err := var104397ConverterWithConf(c.conf).Forward(in.GetToolConfig())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.ToolConfig = converted
	}

	for _, item := range in.GetTools() {
		converted, err := var104423ConverterWithConf(c.conf).Forward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Tools = append(tmp.Tools, converted)
	}

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var9827WithErr struct{ conf any }

func var9827ConverterWithConf(conf any) *var9827WithErr {
	return &var9827WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var9827WithErr).Forward @0x14260de20 pclntab_size=1632 conf=high
func (c *var9827WithErr) Forward(in *content_go_proto.Content) (*baicodecontent.Content, error) {
	tmp := &baicodecontent.Content{}
	out := &baicodecontent.Content{}
	var errs []error

	for _, item := range in.GetParts() {
		converted, err := var10130ConverterWithConf(c.conf).Forward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Parts = append(tmp.Parts, converted)
	}

	tmp.Role = in.GetRole()

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var10130WithErr struct{ conf any }

func var10130ConverterWithConf(conf any) *var10130WithErr {
	return &var10130WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var10130WithErr).Forward @0x14260e480 pclntab_size=3808 conf=high
func (c *var10130WithErr) Forward(in *content_go_proto.Part) (*baicodecontent.Part, error) {
	tmp := &baicodecontent.Part{}
	out := &baicodecontent.Part{}
	var errs []error

	tmp.Thought = in.GetThought()
	tmp.ThoughtSignature = in.GetThoughtSignature()

	switch v := in.GetData().(type) {
	case *content_go_proto.Part_Text:
		var val string
		if v != nil {
			val = v.Text
		}
		tmp.Data = &baicodecontent.Part_Text{Text: val}
	case *content_go_proto.Part_CodeExecutionResult:
		var val *tool_go_proto.CodeExecutionResult
		if v != nil {
			val = v.CodeExecutionResult
		}
		converted, err := var10837ConverterWithConf(c.conf).Forward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &baicodecontent.Part_CodeExecutionResult{CodeExecutionResult: converted}
	case *content_go_proto.Part_FunctionResponse:
		var val *tool_go_proto.FunctionResponse
		if v != nil {
			val = v.FunctionResponse
		}
		converted, err := var97104ConverterWithConf(c.conf).Forward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &baicodecontent.Part_FunctionResponse{FunctionResponse: converted}
	case *content_go_proto.Part_InlineData:
		var val *content_go_proto.Blob
		if v != nil {
			val = v.InlineData
		}
		converted, err := var113146ConverterWithConf(c.conf).Forward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &baicodecontent.Part_InlineData{InlineData: converted}
	case *content_go_proto.Part_FunctionCall:
		var val *tool_go_proto.FunctionCall
		if v != nil {
			val = v.FunctionCall
		}
		converted, err := var10283ConverterWithConf(c.conf).Forward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &baicodecontent.Part_FunctionCall{FunctionCall: converted}
	case *content_go_proto.Part_ExecutableCode:
		var val *tool_go_proto.ExecutableCode
		if v != nil {
			val = v.ExecutableCode
		}
		converted, err := var9853ConverterWithConf(c.conf).Forward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &baicodecontent.Part_ExecutableCode{ExecutableCode: converted}
	case *content_go_proto.Part_FileData:
		var val *content_go_proto.FileData
		if v != nil {
			val = v.FileData
		}
		converted, err := var11469ConverterWithConf(c.conf).Forward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &baicodecontent.Part_FileData{FileData: converted}
	}

	switch v := in.GetMetadata().(type) {
	case *content_go_proto.Part_VideoMetadata:
		var val *content_go_proto.VideoMetadata
		if v != nil {
			val = v.VideoMetadata
		}
		converted, err := var103162ConverterWithConf(c.conf).Forward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Metadata = &baicodecontent.Part_VideoMetadata{VideoMetadata: converted}
	}

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var10837WithErr struct{ conf any }

func var10837ConverterWithConf(conf any) *var10837WithErr {
	return &var10837WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var10837WithErr).Forward @0x14260f360 pclntab_size=320 conf=high
func (c *var10837WithErr) Forward(in *tool_go_proto.CodeExecutionResult) (*baicodecontent.CodeExecutionResult, error) {
	tmp := &baicodecontent.CodeExecutionResult{}
	out := &baicodecontent.CodeExecutionResult{}

	outcome, _ := (&CodeExecutionResultOutcomeWithErr{conf: c.conf}).Forward(in.GetOutcome())
	tmp.Outcome = outcome
	tmp.Output = in.GetOutput()

	proto.Merge(out, tmp)
	return out, nil
}

type var9853WithErr struct{ conf any }

func var9853ConverterWithConf(conf any) *var9853WithErr {
	return &var9853WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var9853WithErr).Forward @0x14260f4a0 pclntab_size=256 conf=high
func (c *var9853WithErr) Forward(in *tool_go_proto.ExecutableCode) (*baicodecontent.ExecutableCode, error) {
	tmp := &baicodecontent.ExecutableCode{}
	out := &baicodecontent.ExecutableCode{}

	tmp.Code = in.GetCode()
	lang, _ := (&ExecutableCodeLanguageWithErr{conf: c.conf}).Forward(in.GetLanguage())
	tmp.Language = lang

	proto.Merge(out, tmp)
	return out, nil
}

type var11469WithErr struct{ conf any }

func var11469ConverterWithConf(conf any) *var11469WithErr {
	return &var11469WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var11469WithErr).Forward @0x14260f5a0 pclntab_size=288 conf=high
func (c *var11469WithErr) Forward(in *content_go_proto.FileData) (*baicodecontent.FileData, error) {
	tmp := &baicodecontent.FileData{}
	out := &baicodecontent.FileData{}

	tmp.FileUri = in.GetFileUri()
	tmp.MimeType = in.GetMimeType()

	proto.Merge(out, tmp)
	return out, nil
}

type var10283WithErr struct{ conf any }

func var10283ConverterWithConf(conf any) *var10283WithErr {
	return &var10283WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var10283WithErr).Forward @0x14260f6c0 pclntab_size=512 conf=high
func (c *var10283WithErr) Forward(in *tool_go_proto.FunctionCall) (*baicodecontent.FunctionCall, error) {
	tmp := &baicodecontent.FunctionCall{}
	out := &baicodecontent.FunctionCall{}

	if in.GetArgs() != nil {
		args, _ := (&var10586WithErr{conf: c.conf}).Forward(in.GetArgs())
		tmp.Args = args
	}
	tmp.Id = in.GetId()
	tmp.Name = in.GetName()

	proto.Merge(out, tmp)
	return out, nil
}

type var97104WithErr struct{ conf any }

func var97104ConverterWithConf(conf any) *var97104WithErr {
	return &var97104WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var97104WithErr).Forward @0x14260f8c0 pclntab_size=1696 conf=high
func (c *var97104WithErr) Forward(in *tool_go_proto.FunctionResponse) (*baicodecontent.FunctionResponse, error) {
	tmp := &baicodecontent.FunctionResponse{}
	out := &baicodecontent.FunctionResponse{}
	var errs []error

	tmp.Id = in.GetId()
	tmp.Name = in.GetName()

	for _, item := range in.GetParts() {
		converted, err := var104111ConverterWithConf(c.conf).Forward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Parts = append(tmp.Parts, converted)
	}

	if in.GetResponse() != nil {
		resp, err := (&var10586WithErr{conf: c.conf}).Forward(in.GetResponse())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Response = resp
	}

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var104111WithErr struct{ conf any }

func var104111ConverterWithConf(conf any) *var104111WithErr {
	return &var104111WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var104111WithErr).Forward @0x14260ff60 pclntab_size=1088 conf=high
func (c *var104111WithErr) Forward(in *tool_go_proto.FunctionResponsePart) (*baicodecontent.FunctionResponsePart, error) {
	tmp := &baicodecontent.FunctionResponsePart{}
	out := &baicodecontent.FunctionResponsePart{}
	var errs []error

	switch v := in.GetData().(type) {
	case *tool_go_proto.FunctionResponsePart_InlineData:
		var val *tool_go_proto.FunctionResponseBlob
		if v != nil {
			val = v.InlineData
		}
		converted, err := var107114ConverterWithConf(c.conf).Forward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &baicodecontent.FunctionResponsePart_InlineData{InlineData: converted}
	}

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var107114WithErr struct{ conf any }

func var107114ConverterWithConf(conf any) *var107114WithErr {
	return &var107114WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var107114WithErr).Forward @0x1426103a0 pclntab_size=288 conf=high
func (c *var107114WithErr) Forward(in *tool_go_proto.FunctionResponseBlob) (*baicodecontent.FunctionResponseBlob, error) {
	tmp := &baicodecontent.FunctionResponseBlob{}
	out := &baicodecontent.FunctionResponseBlob{}

	tmp.Data = in.GetData()
	tmp.MimeType = in.GetMimeType()

	proto.Merge(out, tmp)
	return out, nil
}

type var113146WithErr struct{ conf any }

func var113146ConverterWithConf(conf any) *var113146WithErr {
	return &var113146WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var113146WithErr).Forward @0x1426104c0 pclntab_size=288 conf=high
func (c *var113146WithErr) Forward(in *content_go_proto.Blob) (*baicodecontent.Blob, error) {
	tmp := &baicodecontent.Blob{}
	out := &baicodecontent.Blob{}

	tmp.Data = in.GetData()
	tmp.MimeType = in.GetMimeType()

	proto.Merge(out, tmp)
	return out, nil
}

type var103162WithErr struct{ conf any }

func var103162ConverterWithConf(conf any) *var103162WithErr {
	return &var103162WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var103162WithErr).Forward @0x1426105e0 pclntab_size=512 conf=high
func (c *var103162WithErr) Forward(in *content_go_proto.VideoMetadata) (*baicodecontent.VideoMetadata, error) {
	tmp := &baicodecontent.VideoMetadata{}
	out := &baicodecontent.VideoMetadata{}

	if in.GetEndOffset() != nil {
		endOffset, _ := (&var106165WithErr{conf: c.conf}).Forward(in.GetEndOffset())
		tmp.EndOffset = endOffset
	}
	tmp.Fps = in.GetFps()
	if in.GetStartOffset() != nil {
		startOffset, _ := (&var106165WithErr{conf: c.conf}).Forward(in.GetStartOffset())
		tmp.StartOffset = startOffset
	}

	proto.Merge(out, tmp)
	return out, nil
}

type var116201WithErr struct{ conf any }

func var116201ConverterWithConf(conf any) *var116201WithErr {
	return &var116201WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var116201WithErr).Forward @0x1426107e0 pclntab_size=4608 conf=high
func (c *var116201WithErr) Forward(in *content_go_proto.GenerationConfig) (*baicodecontent.GenerationConfig, error) {
	tmp := &baicodecontent.GenerationConfig{}
	out := &baicodecontent.GenerationConfig{}
	var errs []error

	if in != nil && in.CandidateCount != nil {
		tmp.CandidateCount = ptr(in.GetCandidateCount())
	}
	if in != nil && in.FrequencyPenalty != nil {
		tmp.FrequencyPenalty = ptr(in.GetFrequencyPenalty())
	}
	if in.GetImageConfig() != nil {
		converted, err := var97208ConverterWithConf(c.conf).Forward(in.GetImageConfig())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.ImageConfig = converted
	}
	if in != nil && in.Logprobs != nil {
		tmp.Logprobs = ptr(in.GetLogprobs())
	}
	if in != nil && in.MaxOutputTokens != nil {
		tmp.MaxOutputTokens = ptr(in.GetMaxOutputTokens())
	}
	if in != nil && in.PresencePenalty != nil {
		tmp.PresencePenalty = ptr(in.GetPresencePenalty())
	}
	if in.GetResponseJsonSchema() != nil {
		converted, err := (&var113250WithErr{conf: c.conf}).Forward(in.GetResponseJsonSchema())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.ResponseJsonSchema = converted
	}
	if in != nil && in.ResponseLogprobs != nil {
		tmp.ResponseLogprobs = ptr(in.GetResponseLogprobs())
	}
	// ResponseMimeType is string in Vertex and *string in BusinessAICode; assigned unconditionally.
	tmp.ResponseMimeType = ptr(in.GetResponseMimeType())

	for _, item := range in.GetResponseModalities() {
		converted, err := (&GenerationConfigModalityWithErr{conf: c.conf}).Forward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.ResponseModalities = append(tmp.ResponseModalities, converted)
	}

	if in.GetResponseSchema() != nil {
		converted, err := var102265ConverterWithConf(c.conf).Forward(in.GetResponseSchema())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.ResponseSchema = converted
	}
	if in != nil && in.Seed != nil {
		tmp.Seed = ptr(in.GetSeed())
	}
	tmp.StopSequences = append(tmp.StopSequences, in.GetStopSequences()...)
	if in != nil && in.Temperature != nil {
		tmp.Temperature = ptr(in.GetTemperature())
	}
	if in.GetThinkingConfig() != nil {
		converted, err := var122337ConverterWithConf(c.conf).Forward(in.GetThinkingConfig())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.ThinkingConfig = converted
	}
	if in != nil && in.TopK != nil {
		tmp.TopK = ptr(in.GetTopK())
	}
	if in != nil && in.TopP != nil {
		tmp.TopP = ptr(in.GetTopP())
	}

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var97208WithErr struct{ conf any }

func var97208ConverterWithConf(conf any) *var97208WithErr {
	return &var97208WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var97208WithErr).Forward @0x1426119e0 pclntab_size=1792 conf=high
func (c *var97208WithErr) Forward(in *content_go_proto.ImageConfig) (*baicodecontent.ImageConfig, error) {
	tmp := &baicodecontent.ImageConfig{}
	out := &baicodecontent.ImageConfig{}
	var errs []error

	if in != nil && in.AspectRatio != nil {
		tmp.AspectRatio = ptr(in.GetAspectRatio())
	}
	if in.GetImageOutputOptions() != nil {
		converted, err := var102213ConverterWithConf(c.conf).Forward(in.GetImageOutputOptions())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.ImageOutputOptions = converted
	}
	if in != nil && in.ImageSize != nil {
		tmp.ImageSize = ptr(in.GetImageSize())
	}
	if in != nil && in.PersonGeneration != nil {
		pg, err := (&PersonGenerationWithErr{conf: c.conf}).Forward(in.GetPersonGeneration())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.PersonGeneration = ptr(pg)
	}
	pp, err := (&ProminentPeopleWithErr{conf: c.conf}).Forward(in.GetProminentPeople())
	if err != nil {
		errs = append(errs, err)
	}
	tmp.ProminentPeople = pp

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var102213WithErr struct{ conf any }

func var102213ConverterWithConf(conf any) *var102213WithErr {
	return &var102213WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var102213WithErr).Forward @0x1426120e0 pclntab_size=480 conf=high
func (c *var102213WithErr) Forward(in *content_go_proto.ImageConfig_ImageOutputOptions) (*baicodecontent.ImageConfig_ImageOutputOptions, error) {
	tmp := &baicodecontent.ImageConfig_ImageOutputOptions{}
	out := &baicodecontent.ImageConfig_ImageOutputOptions{}

	if in != nil && in.CompressionQuality != nil {
		tmp.CompressionQuality = ptr(in.GetCompressionQuality())
	}
	if in != nil && in.MimeType != nil {
		tmp.MimeType = ptr(in.GetMimeType())
	}

	proto.Merge(out, tmp)
	return out, nil
}

type var102265WithErr struct{ conf any }

func var102265ConverterWithConf(conf any) *var102265WithErr {
	return &var102265WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var102265WithErr).Forward @0x1426122c0 pclntab_size=5376 conf=high
func (c *var102265WithErr) Forward(in *openapi_go_proto.Schema) (*baicodecontent.Schema, error) {
	tmp := &baicodecontent.Schema{}
	out := &baicodecontent.Schema{}
	var errs []error

	for _, item := range in.GetAnyOf() {
		converted, err := var102265ConverterWithConf(c.conf).Forward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.AnyOf = append(tmp.AnyOf, converted)
	}

	if in.GetDefault() != nil {
		converted, err := (&var113250WithErr{conf: c.conf}).Forward(in.GetDefault())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Default = converted
	}
	tmp.Description = in.GetDescription()
	tmp.Enum = append(tmp.Enum, in.GetEnum()...)
	if in.GetExample() != nil {
		converted, err := (&var113250WithErr{conf: c.conf}).Forward(in.GetExample())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Example = converted
	}
	tmp.Format = in.GetFormat()
	if in.GetItems() != nil {
		converted, err := var102265ConverterWithConf(c.conf).Forward(in.GetItems())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Items = converted
	}
	tmp.MaxItems = in.GetMaxItems()
	tmp.MaxLength = ptr(in.GetMaxLength())
	tmp.MaxProperties = in.GetMaxProperties()
	tmp.Maximum = ptr(in.GetMaximum())
	tmp.MinItems = in.GetMinItems()
	tmp.MinLength = ptr(in.GetMinLength())
	tmp.MinProperties = in.GetMinProperties()
	tmp.Minimum = ptr(in.GetMinimum())
	tmp.Nullable = in.GetNullable()
	tmp.Pattern = ptr(in.GetPattern())

	props := emptyMap[string, *baicodecontent.Schema]()
	for k, v := range in.GetProperties() {
		converted, err := var102265ConverterWithConf(c.conf).Forward(v)
		if err != nil {
			errs = append(errs, err)
		}
		props[k] = converted
	}
	tmp.Properties = props

	tmp.PropertyOrdering = append(tmp.PropertyOrdering, in.GetPropertyOrdering()...)
	tmp.Required = append(tmp.Required, in.GetRequired()...)
	tmp.Title = in.GetTitle()

	typ, err := (&TypeWithErr{conf: c.conf}).Forward(in.GetType())
	if err != nil {
		errs = append(errs, err)
	}
	tmp.Type = typ

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var122337WithErr struct{ conf any }

func var122337ConverterWithConf(conf any) *var122337WithErr {
	return &var122337WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var122337WithErr).Forward @0x1426137c0 pclntab_size=672 conf=high
func (c *var122337WithErr) Forward(in *content_go_proto.GenerationConfig_ThinkingConfig) (*baicodecontent.GenerationConfig_ThinkingConfig, error) {
	tmp := &baicodecontent.GenerationConfig_ThinkingConfig{}
	out := &baicodecontent.GenerationConfig_ThinkingConfig{}

	if in != nil && in.IncludeThoughts != nil {
		tmp.IncludeThoughts = ptr(in.GetIncludeThoughts())
	}
	if in != nil && in.ThinkingBudget != nil {
		tmp.ThinkingBudget = ptr(in.GetThinkingBudget())
	}
	if in != nil && in.ThinkingLevel != nil {
		level, _ := (&ThinkingLevelWithErr{conf: c.conf}).Forward(in.GetThinkingLevel())
		tmp.ThinkingLevel = ptr(level)
	}

	proto.Merge(out, tmp)
	return out, nil
}

type var101368WithErr struct{ conf any }

func var101368ConverterWithConf(conf any) *var101368WithErr {
	return &var101368WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var101368WithErr).Forward @0x142613a60 pclntab_size=448 conf=high
func (c *var101368WithErr) Forward(in *content_go_proto.SafetySetting) (*baicodecontent.SafetySetting, error) {
	tmp := &baicodecontent.SafetySetting{}
	out := &baicodecontent.SafetySetting{}

	category, _ := (&HarmCategoryWithErr{conf: c.conf}).Forward(in.GetCategory())
	tmp.Category = category
	method, _ := (&SafetySettingHarmBlockMethodWithErr{conf: c.conf}).Forward(in.GetMethod())
	tmp.Method = method
	threshold, _ := (&var112379WithErr{conf: c.conf}).Forward(in.GetThreshold())
	tmp.Threshold = threshold

	proto.Merge(out, tmp)
	return out, nil
}

type var104397WithErr struct{ conf any }

func var104397ConverterWithConf(conf any) *var104397WithErr {
	return &var104397WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var104397WithErr).Forward @0x142613c20 pclntab_size=992 conf=high
func (c *var104397WithErr) Forward(in *tool_go_proto.ToolConfig) (*baicodecontent.ToolConfig, error) {
	tmp := &baicodecontent.ToolConfig{}
	out := &baicodecontent.ToolConfig{}
	var errs []error

	if in.GetFunctionCallingConfig() != nil {
		converted, err := var107400ConverterWithConf(c.conf).Forward(in.GetFunctionCallingConfig())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.FunctionCallingConfig = converted
	}

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var107400WithErr struct{ conf any }

func var107400ConverterWithConf(conf any) *var107400WithErr {
	return &var107400WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var107400WithErr).Forward @0x142614000 pclntab_size=576 conf=high
func (c *var107400WithErr) Forward(in *tool_go_proto.FunctionCallingConfig) (*baicodecontent.FunctionCallingConfig, error) {
	tmp := &baicodecontent.FunctionCallingConfig{}
	out := &baicodecontent.FunctionCallingConfig{}

	tmp.AllowedFunctionNames = append(tmp.AllowedFunctionNames, in.GetAllowedFunctionNames()...)
	mode, _ := (&FunctionCallingConfigModeWithErr{conf: c.conf}).Forward(in.GetMode())
	tmp.Mode = mode

	proto.Merge(out, tmp)
	return out, nil
}

type var104423WithErr struct{ conf any }

func var104423ConverterWithConf(conf any) *var104423WithErr {
	return &var104423WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var104423WithErr).Forward @0x142614240 pclntab_size=1728 conf=high
func (c *var104423WithErr) Forward(in *tool_go_proto.Tool) (*baicodecontent.Tool, error) {
	tmp := &baicodecontent.Tool{}
	out := &baicodecontent.Tool{}
	var errs []error

	if in.GetEnterpriseWebSearch() != nil {
		converted, err := var107426ConverterWithConf(c.conf).Forward(in.GetEnterpriseWebSearch())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.EnterpriseWebSearch = converted
	}

	for _, item := range in.GetFunctionDeclarations() {
		converted, err := var100445ConverterWithConf(c.conf).Forward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.FunctionDeclarations = append(tmp.FunctionDeclarations, converted)
	}

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var107426WithErr struct{ conf any }

func var107426ConverterWithConf(conf any) *var107426WithErr {
	return &var107426WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var107426WithErr).Forward @0x142614900 pclntab_size=672 conf=high
func (c *var107426WithErr) Forward(in *tool_go_proto.EnterpriseWebSearch) (*baicodecontent.Tool_EnterpriseWebSearch, error) {
	tmp := &baicodecontent.Tool_EnterpriseWebSearch{}
	out := &baicodecontent.Tool_EnterpriseWebSearch{}

	if in != nil && in.BlockingConfidence != nil {
		bc, _ := (&var110429WithErr{conf: c.conf}).Forward(in.GetBlockingConfidence())
		tmp.BlockingConfidence = bc
	}
	tmp.ExcludeDomains = append(tmp.ExcludeDomains, in.GetExcludeDomains()...)

	proto.Merge(out, tmp)
	return out, nil
}

type var100445WithErr struct{ conf any }

func var100445ConverterWithConf(conf any) *var100445WithErr {
	return &var100445WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var100445WithErr).Forward @0x142614ba0 pclntab_size=1984 conf=high
func (c *var100445WithErr) Forward(in *tool_go_proto.FunctionDeclaration) (*baicodecontent.FunctionDeclaration, error) {
	tmp := &baicodecontent.FunctionDeclaration{}
	out := &baicodecontent.FunctionDeclaration{}
	var errs []error

	tmp.Description = in.GetDescription()
	tmp.Name = in.GetName()

	if in.GetParameters() != nil {
		converted, err := var102265ConverterWithConf(c.conf).Forward(in.GetParameters())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Parameters = converted
	}
	if in.GetParametersJsonSchema() != nil {
		converted, err := (&var113250WithErr{conf: c.conf}).Forward(in.GetParametersJsonSchema())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.ParametersJsonSchema = converted
	}
	if in.GetResponse() != nil {
		converted, err := var102265ConverterWithConf(c.conf).Forward(in.GetResponse())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Response = converted
	}
	if in.GetResponseJsonSchema() != nil {
		converted, err := (&var113250WithErr{conf: c.conf}).Forward(in.GetResponseJsonSchema())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.ResponseJsonSchema = converted
	}

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

// ============================================================================
// Response Backward Converters (BusinessAICode -> Vertex)
// ============================================================================

type VertexToBAICodeGenerateContentResponseWithErr struct {
	conf any
}

func VertexToBAICodeGenerateContentResponseConverterWithConf(conf any) *VertexToBAICodeGenerateContentResponseWithErr {
	return &VertexToBAICodeGenerateContentResponseWithErr{conf: conf}
}

func (c *VertexToBAICodeGenerateContentResponseWithErr) NoError() *VertexToBAICodeGenerateContentResponse {
	return &VertexToBAICodeGenerateContentResponse{withErr: c}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*VertexToBAICodeGenerateContentResponseWithErr).Backward @0x142615360 pclntab_size=2400 conf=high
func (c *VertexToBAICodeGenerateContentResponseWithErr) Backward(in *baicodepb.GenerateContentResponse) (*prediction_service_go_proto.GenerateContentResponse, error) {
	tmp := &prediction_service_go_proto.GenerateContentResponse{}
	out := &prediction_service_go_proto.GenerateContentResponse{}
	var errs []error

	for _, item := range in.GetCandidates() {
		converted, err := var116487ConverterWithConf(c.conf).Backward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Candidates = append(tmp.Candidates, converted)
	}

	tmp.ModelVersion = in.GetModelVersion()

	if in.GetPromptFeedback() != nil {
		converted, err := var99860ConverterWithConf(c.conf).Backward(in.GetPromptFeedback())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.PromptFeedback = converted
	}

	tmp.ResponseId = in.GetResponseId()

	if in.GetUsageMetadata() != nil {
		converted, err := var121882ConverterWithConf(c.conf).Backward(in.GetUsageMetadata())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.UsageMetadata = converted
	}

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var116487WithErr struct{ conf any }

func var116487ConverterWithConf(conf any) *var116487WithErr {
	return &var116487WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var116487WithErr).Backward @0x142615cc0 pclntab_size=3392 conf=high
func (c *var116487WithErr) Backward(in *baicodecontent.Candidate) (*content_go_proto.Candidate, error) {
	tmp := &content_go_proto.Candidate{}
	out := &content_go_proto.Candidate{}
	var errs []error

	tmp.AvgLogprobs = in.GetAvgLogprobs()

	if in.GetCitationMetadata() != nil {
		converted, err := var121492ConverterWithConf(c.conf).Backward(in.GetCitationMetadata())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.CitationMetadata = converted
	}

	if in.GetContent() != nil {
		converted, err := var97520ConverterWithConf(c.conf).Backward(in.GetContent())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Content = converted
	}

	if in != nil && in.FinishMessage != nil {
		tmp.FinishMessage = ptr(in.GetFinishMessage())
	}

	finishReason, err := FinishReasonConverterWithConf(c.conf).Backward(in.GetFinishReason())
	if err != nil {
		errs = append(errs, err)
	}
	tmp.FinishReason = finishReason

	if in.GetGroundingMetadata() != nil {
		converted, err := var98703ConverterWithConf(c.conf).Backward(in.GetGroundingMetadata())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.GroundingMetadata = converted
	}

	tmp.Index = in.GetIndex()

	for _, item := range in.GetSafetyRatings() {
		converted, err := var116799ConverterWithConf(c.conf).Backward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.SafetyRatings = append(tmp.SafetyRatings, converted)
	}

	if in.GetUrlContextMetadata() != nil {
		converted, err := var113822ConverterWithConf(c.conf).Backward(in.GetUrlContextMetadata())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.UrlContextMetadata = converted
	}

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var121492WithErr struct{ conf any }

func var121492ConverterWithConf(conf any) *var121492WithErr {
	return &var121492WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var121492WithErr).Backward @0x142616a00 pclntab_size=1536 conf=high
func (c *var121492WithErr) Backward(in *baicodecontent.CitationMetadata) (*content_go_proto.CitationMetadata, error) {
	tmp := &content_go_proto.CitationMetadata{}
	out := &content_go_proto.CitationMetadata{}
	var errs []error

	for _, item := range in.GetCitations() {
		converted, err := var98495ConverterWithConf(c.conf).Backward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Citations = append(tmp.Citations, converted)
	}

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var98495WithErr struct{ conf any }

func var98495ConverterWithConf(conf any) *var98495WithErr {
	return &var98495WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var98495WithErr).Backward @0x142617000 pclntab_size=288 conf=high
func (c *var98495WithErr) Backward(in *baicodecontent.Citation) (*content_go_proto.Citation, error) {
	tmp := &content_go_proto.Citation{}
	out := &content_go_proto.Citation{}

	tmp.EndIndex = in.GetEndIndex()
	tmp.License = in.GetLicense()
	tmp.StartIndex = in.GetStartIndex()
	tmp.Uri = in.GetUri()

	proto.Merge(out, tmp)
	return out, nil
}

type var97520WithErr struct{ conf any }

func var97520ConverterWithConf(conf any) *var97520WithErr {
	return &var97520WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var97520WithErr).Backward @0x142617120 pclntab_size=1600 conf=high
func (c *var97520WithErr) Backward(in *baicodecontent.Content) (*content_go_proto.Content, error) {
	tmp := &content_go_proto.Content{}
	out := &content_go_proto.Content{}
	var errs []error

	for _, item := range in.GetParts() {
		converted, err := var100523ConverterWithConf(c.conf).Backward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Parts = append(tmp.Parts, converted)
	}

	tmp.Role = in.GetRole()

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var100523WithErr struct{ conf any }

func var100523ConverterWithConf(conf any) *var100523WithErr {
	return &var100523WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var100523WithErr).Backward @0x142617760 pclntab_size=3776 conf=high
func (c *var100523WithErr) Backward(in *baicodecontent.Part) (*content_go_proto.Part, error) {
	tmp := &content_go_proto.Part{}
	out := &content_go_proto.Part{}
	var errs []error

	tmp.Thought = in.GetThought()
	tmp.ThoughtSignature = in.GetThoughtSignature()

	switch v := in.GetData().(type) {
	case *baicodecontent.Part_FunctionCall:
		var val *baicodecontent.FunctionCall
		if v != nil {
			val = v.FunctionCall
		}
		converted, err := var104579ConverterWithConf(c.conf).Backward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &content_go_proto.Part_FunctionCall{FunctionCall: converted}
	case *baicodecontent.Part_InlineData:
		var val *baicodecontent.Blob
		if v != nil {
			val = v.InlineData
		}
		converted, err := var115642ConverterWithConf(c.conf).Backward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &content_go_proto.Part_InlineData{InlineData: converted}
	case *baicodecontent.Part_CodeExecutionResult:
		var val *baicodecontent.CodeExecutionResult
		if v != nil {
			val = v.CodeExecutionResult
		}
		converted, err := var107530ConverterWithConf(c.conf).Backward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &content_go_proto.Part_CodeExecutionResult{CodeExecutionResult: converted}
	case *baicodecontent.Part_Text:
		var val string
		if v != nil {
			val = v.Text
		}
		tmp.Data = &content_go_proto.Part_Text{Text: val}
	case *baicodecontent.Part_FileData:
		var val *baicodecontent.FileData
		if v != nil {
			val = v.FileData
		}
		converted, err := var116565ConverterWithConf(c.conf).Backward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &content_go_proto.Part_FileData{FileData: converted}
	case *baicodecontent.Part_FunctionResponse:
		var val *baicodecontent.FunctionResponse
		if v != nil {
			val = v.FunctionResponse
		}
		converted, err := var99600ConverterWithConf(c.conf).Backward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &content_go_proto.Part_FunctionResponse{FunctionResponse: converted}
	case *baicodecontent.Part_ExecutableCode:
		var val *baicodecontent.ExecutableCode
		if v != nil {
			val = v.ExecutableCode
		}
		converted, err := var100549ConverterWithConf(c.conf).Backward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &content_go_proto.Part_ExecutableCode{ExecutableCode: converted}
	}

	switch v := in.GetMetadata().(type) {
	case *baicodecontent.Part_VideoMetadata:
		var val *baicodecontent.VideoMetadata
		if v != nil {
			val = v.VideoMetadata
		}
		converted, err := var105658ConverterWithConf(c.conf).Backward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Metadata = &content_go_proto.Part_VideoMetadata{VideoMetadata: converted}
	}

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var107530WithErr struct{ conf any }

func var107530ConverterWithConf(conf any) *var107530WithErr {
	return &var107530WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var107530WithErr).Backward @0x142618620 pclntab_size=320 conf=high
func (c *var107530WithErr) Backward(in *baicodecontent.CodeExecutionResult) (*tool_go_proto.CodeExecutionResult, error) {
	tmp := &tool_go_proto.CodeExecutionResult{}
	out := &tool_go_proto.CodeExecutionResult{}

	outcome, _ := (&var110533WithErr{conf: c.conf}).Backward(in.GetOutcome())
	tmp.Outcome = outcome
	tmp.Output = in.GetOutput()

	proto.Merge(out, tmp)
	return out, nil
}

type var100549WithErr struct{ conf any }

func var100549ConverterWithConf(conf any) *var100549WithErr {
	return &var100549WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var100549WithErr).Backward @0x142618760 pclntab_size=256 conf=high
func (c *var100549WithErr) Backward(in *baicodecontent.ExecutableCode) (*tool_go_proto.ExecutableCode, error) {
	tmp := &tool_go_proto.ExecutableCode{}
	out := &tool_go_proto.ExecutableCode{}

	tmp.Code = in.GetCode()
	lang, _ := (&ExecutableCodeLanguageWithErr{conf: c.conf}).Backward(in.GetLanguage())
	tmp.Language = lang

	proto.Merge(out, tmp)
	return out, nil
}

type var116565WithErr struct{ conf any }

func var116565ConverterWithConf(conf any) *var116565WithErr {
	return &var116565WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var116565WithErr).Backward @0x142618860 pclntab_size=288 conf=high
func (c *var116565WithErr) Backward(in *baicodecontent.FileData) (*content_go_proto.FileData, error) {
	tmp := &content_go_proto.FileData{}
	out := &content_go_proto.FileData{}

	tmp.FileUri = in.GetFileUri()
	tmp.MimeType = in.GetMimeType()

	proto.Merge(out, tmp)
	return out, nil
}

type var104579WithErr struct{ conf any }

func var104579ConverterWithConf(conf any) *var104579WithErr {
	return &var104579WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var104579WithErr).Backward @0x142618980 pclntab_size=448 conf=high
func (c *var104579WithErr) Backward(in *baicodecontent.FunctionCall) (*tool_go_proto.FunctionCall, error) {
	tmp := &tool_go_proto.FunctionCall{}
	out := &tool_go_proto.FunctionCall{}

	if in.GetArgs() != nil {
		args, _ := (&var107582WithErr{conf: c.conf}).Backward(in.GetArgs())
		tmp.Args = args
	}
	tmp.Id = in.GetId()
	tmp.Name = in.GetName()

	proto.Merge(out, tmp)
	return out, nil
}

type var99600WithErr struct{ conf any }

func var99600ConverterWithConf(conf any) *var99600WithErr {
	return &var99600WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var99600WithErr).Backward @0x142618b40 pclntab_size=1696 conf=high
func (c *var99600WithErr) Backward(in *baicodecontent.FunctionResponse) (*tool_go_proto.FunctionResponse, error) {
	tmp := &tool_go_proto.FunctionResponse{}
	out := &tool_go_proto.FunctionResponse{}
	var errs []error

	tmp.Id = in.GetId()
	tmp.Name = in.GetName()

	for _, item := range in.GetParts() {
		converted, err := var106607ConverterWithConf(c.conf).Backward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Parts = append(tmp.Parts, converted)
	}

	if in.GetResponse() != nil {
		resp, err := (&var107582WithErr{conf: c.conf}).Backward(in.GetResponse())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Response = resp
	}

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var106607WithErr struct{ conf any }

func var106607ConverterWithConf(conf any) *var106607WithErr {
	return &var106607WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var106607WithErr).Backward @0x1426191e0 pclntab_size=1088 conf=high
func (c *var106607WithErr) Backward(in *baicodecontent.FunctionResponsePart) (*tool_go_proto.FunctionResponsePart, error) {
	tmp := &tool_go_proto.FunctionResponsePart{}
	out := &tool_go_proto.FunctionResponsePart{}
	var errs []error

	switch v := in.GetData().(type) {
	case *baicodecontent.FunctionResponsePart_InlineData:
		var val *baicodecontent.FunctionResponseBlob
		if v != nil {
			val = v.InlineData
		}
		converted, err := var109610ConverterWithConf(c.conf).Backward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &tool_go_proto.FunctionResponsePart_InlineData{InlineData: converted}
	}

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var109610WithErr struct{ conf any }

func var109610ConverterWithConf(conf any) *var109610WithErr {
	return &var109610WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var109610WithErr).Backward @0x142619620 pclntab_size=288 conf=high
func (c *var109610WithErr) Backward(in *baicodecontent.FunctionResponseBlob) (*tool_go_proto.FunctionResponseBlob, error) {
	tmp := &tool_go_proto.FunctionResponseBlob{}
	out := &tool_go_proto.FunctionResponseBlob{}

	tmp.Data = in.GetData()
	tmp.MimeType = in.GetMimeType()

	proto.Merge(out, tmp)
	return out, nil
}

type var115642WithErr struct{ conf any }

func var115642ConverterWithConf(conf any) *var115642WithErr {
	return &var115642WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var115642WithErr).Backward @0x142619740 pclntab_size=256 conf=high
func (c *var115642WithErr) Backward(in *baicodecontent.Blob) (*content_go_proto.Blob, error) {
	tmp := &content_go_proto.Blob{}
	out := &content_go_proto.Blob{}

	tmp.Data = in.GetData()
	tmp.MimeType = in.GetMimeType()

	proto.Merge(out, tmp)
	return out, nil
}

type var105658WithErr struct{ conf any }

func var105658ConverterWithConf(conf any) *var105658WithErr {
	return &var105658WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var105658WithErr).Backward @0x142619840 pclntab_size=480 conf=high
func (c *var105658WithErr) Backward(in *baicodecontent.VideoMetadata) (*content_go_proto.VideoMetadata, error) {
	tmp := &content_go_proto.VideoMetadata{}
	out := &content_go_proto.VideoMetadata{}

	if in.GetEndOffset() != nil {
		endOffset, _ := (&var108661WithErr{conf: c.conf}).Backward(in.GetEndOffset())
		tmp.EndOffset = endOffset
	}
	tmp.Fps = in.GetFps()
	if in.GetStartOffset() != nil {
		startOffset, _ := (&var108661WithErr{conf: c.conf}).Backward(in.GetStartOffset())
		tmp.StartOffset = startOffset
	}

	proto.Merge(out, tmp)
	return out, nil
}

type var98703WithErr struct{ conf any }

func var98703ConverterWithConf(conf any) *var98703WithErr {
	return &var98703WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var98703WithErr).Backward @0x142619a20 pclntab_size=3232 conf=high
func (c *var98703WithErr) Backward(in *baicodecontent.GroundingMetadata) (*content_go_proto.GroundingMetadata, error) {
	tmp := &content_go_proto.GroundingMetadata{}
	out := &content_go_proto.GroundingMetadata{}
	var errs []error

	for _, item := range in.GetGroundingChunks() {
		converted, err := var101706ConverterWithConf(c.conf).Backward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.GroundingChunks = append(tmp.GroundingChunks, converted)
	}

	for _, item := range in.GetGroundingSupports() {
		converted, err := var99730ConverterWithConf(c.conf).Backward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.GroundingSupports = append(tmp.GroundingSupports, converted)
	}

	if in.GetRetrievalMetadata() != nil {
		converted, err := var105762ConverterWithConf(c.conf).Backward(in.GetRetrievalMetadata())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.RetrievalMetadata = converted
	}

	if in.GetSearchEntryPoint() != nil {
		converted, err := var117774ConverterWithConf(c.conf).Backward(in.GetSearchEntryPoint())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.SearchEntryPoint = converted
	}

	tmp.WebSearchQueries = append(tmp.WebSearchQueries, in.GetWebSearchQueries()...)

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var101706WithErr struct{ conf any }

func var101706ConverterWithConf(conf any) *var101706WithErr {
	return &var101706WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var101706WithErr).Backward @0x14261a6c0 pclntab_size=1088 conf=high
func (c *var101706WithErr) Backward(in *baicodecontent.GroundingMetadata_GroundingChunk) (*content_go_proto.GroundingChunk, error) {
	tmp := &content_go_proto.GroundingChunk{}
	out := &content_go_proto.GroundingChunk{}
	var errs []error

	switch v := in.GetChunkType().(type) {
	case *baicodecontent.GroundingMetadata_GroundingChunk_Web_:
		var val *baicodecontent.GroundingMetadata_GroundingChunk_Web
		if v != nil {
			val = v.Web
		}
		converted, err := var104709ConverterWithConf(c.conf).Backward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.ChunkType = &content_go_proto.GroundingChunk_Web_{Web: converted}
	}

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var104709WithErr struct{ conf any }

func var104709ConverterWithConf(conf any) *var104709WithErr {
	return &var104709WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var104709WithErr).Backward @0x14261ab00 pclntab_size=544 conf=high
func (c *var104709WithErr) Backward(in *baicodecontent.GroundingMetadata_GroundingChunk_Web) (*content_go_proto.GroundingChunk_Web, error) {
	tmp := &content_go_proto.GroundingChunk_Web{}
	out := &content_go_proto.GroundingChunk_Web{}

	if in != nil && in.Title != nil {
		tmp.Title = ptr(in.GetTitle())
	}
	if in != nil && in.Uri != nil {
		tmp.Uri = ptr(in.GetUri())
	}

	proto.Merge(out, tmp)
	return out, nil
}

type var99730WithErr struct{ conf any }

func var99730ConverterWithConf(conf any) *var99730WithErr {
	return &var99730WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var99730WithErr).Backward @0x14261ad20 pclntab_size=1568 conf=high
func (c *var99730WithErr) Backward(in *baicodecontent.GroundingMetadata_GroundingSupport) (*content_go_proto.GroundingSupport, error) {
	tmp := &content_go_proto.GroundingSupport{}
	out := &content_go_proto.GroundingSupport{}
	var errs []error

	tmp.ConfidenceScores = append(tmp.ConfidenceScores, in.GetConfidenceScores()...)
	tmp.GroundingChunkIndices = append(tmp.GroundingChunkIndices, in.GetGroundingChunkIndices()...)

	if in.GetSegment() != nil {
		converted, err := var106737ConverterWithConf(c.conf).Backward(in.GetSegment())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Segment = converted
	}

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var106737WithErr struct{ conf any }

func var106737ConverterWithConf(conf any) *var106737WithErr {
	return &var106737WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var106737WithErr).Backward @0x14261b340 pclntab_size=256 conf=high
func (c *var106737WithErr) Backward(in *baicodecontent.GroundingMetadata_Segment) (*content_go_proto.Segment, error) {
	tmp := &content_go_proto.Segment{}
	out := &content_go_proto.Segment{}

	tmp.EndIndex = in.GetEndIndex()
	tmp.PartIndex = in.GetPartIndex()
	tmp.StartIndex = in.GetStartIndex()
	tmp.Text = in.GetText()

	proto.Merge(out, tmp)
	return out, nil
}

type var105762WithErr struct{ conf any }

func var105762ConverterWithConf(conf any) *var105762WithErr {
	return &var105762WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var105762WithErr).Backward @0x14261b440 pclntab_size=192 conf=high
func (c *var105762WithErr) Backward(in *baicodecontent.RetrievalMetadata) (*content_go_proto.RetrievalMetadata, error) {
	tmp := &content_go_proto.RetrievalMetadata{}
	out := &content_go_proto.RetrievalMetadata{}

	tmp.GoogleSearchDynamicRetrievalScore = in.GetGoogleSearchDynamicRetrievalScore()

	proto.Merge(out, tmp)
	return out, nil
}

type var117774WithErr struct{ conf any }

func var117774ConverterWithConf(conf any) *var117774WithErr {
	return &var117774WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var117774WithErr).Backward @0x14261b500 pclntab_size=288 conf=high
func (c *var117774WithErr) Backward(in *baicodecontent.GroundingMetadata_SearchEntryPoint) (*content_go_proto.SearchEntryPoint, error) {
	tmp := &content_go_proto.SearchEntryPoint{}
	out := &content_go_proto.SearchEntryPoint{}

	tmp.RenderedContent = in.GetRenderedContent()
	tmp.SdkBlob = in.GetSdkBlob()

	proto.Merge(out, tmp)
	return out, nil
}

type var116799WithErr struct{ conf any }

func var116799ConverterWithConf(conf any) *var116799WithErr {
	return &var116799WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var116799WithErr).Backward @0x14261b620 pclntab_size=384 conf=high
func (c *var116799WithErr) Backward(in *baicodecontent.SafetyRating) (*content_go_proto.SafetyRating, error) {
	tmp := &content_go_proto.SafetyRating{}
	out := &content_go_proto.SafetyRating{}

	tmp.Blocked = in.GetBlocked()
	category, _ := (&HarmCategoryWithErr{conf: c.conf}).Backward(in.GetCategory())
	tmp.Category = category
	prob, _ := (&var99808WithErr{conf: c.conf}).Backward(in.GetProbability())
	tmp.Probability = prob

	proto.Merge(out, tmp)
	return out, nil
}

type var113822WithErr struct{ conf any }

func var113822ConverterWithConf(conf any) *var113822WithErr {
	return &var113822WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var113822WithErr).Backward @0x14261b7a0 pclntab_size=1536 conf=high
func (c *var113822WithErr) Backward(in *baicodecontent.UrlContextMetadata) (*content_go_proto.UrlContextMetadata, error) {
	tmp := &content_go_proto.UrlContextMetadata{}
	out := &content_go_proto.UrlContextMetadata{}
	var errs []error

	for _, item := range in.GetUrlMetadata() {
		converted, err := var116825ConverterWithConf(c.conf).Backward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.UrlMetadata = append(tmp.UrlMetadata, converted)
	}

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var116825WithErr struct{ conf any }

func var116825ConverterWithConf(conf any) *var116825WithErr {
	return &var116825WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var116825WithErr).Backward @0x14261bda0 pclntab_size=288 conf=high
func (c *var116825WithErr) Backward(in *baicodecontent.UrlMetadata) (*content_go_proto.UrlMetadata, error) {
	tmp := &content_go_proto.UrlMetadata{}
	out := &content_go_proto.UrlMetadata{}

	tmp.RetrievedUrl = in.GetRetrievedUrl()
	status, _ := (&var121830WithErr{conf: c.conf}).Backward(in.GetUrlRetrievalStatus())
	tmp.UrlRetrievalStatus = status

	proto.Merge(out, tmp)
	return out, nil
}

type var99860WithErr struct{ conf any }

func var99860ConverterWithConf(conf any) *var99860WithErr {
	return &var99860WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var99860WithErr).Backward @0x14261bec0 pclntab_size=1664 conf=high
func (c *var99860WithErr) Backward(in *baicodepb.GenerateContentResponse_PromptFeedback) (*prediction_service_go_proto.GenerateContentResponse_PromptFeedback, error) {
	tmp := &prediction_service_go_proto.GenerateContentResponse_PromptFeedback{}
	out := &prediction_service_go_proto.GenerateContentResponse_PromptFeedback{}
	var errs []error

	blockReason, err := (&PromptFeedbackBlockReasonWithErr{conf: c.conf}).Backward(in.GetBlockReason())
	if err != nil {
		errs = append(errs, err)
	}
	tmp.BlockReason = blockReason
	tmp.BlockReasonMessage = in.GetBlockReasonMessage()

	for _, item := range in.GetSafetyRatings() {
		converted, err := var116799ConverterWithConf(c.conf).Backward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.SafetyRatings = append(tmp.SafetyRatings, converted)
	}

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var121882WithErr struct{ conf any }

func var121882ConverterWithConf(conf any) *var121882WithErr {
	return &var121882WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var121882WithErr).Backward @0x14261c540 pclntab_size=3744 conf=high
func (c *var121882WithErr) Backward(in *baicodepb.GenerateContentResponse_UsageMetadata) (*prediction_service_go_proto.GenerateContentResponse_UsageMetadata, error) {
	tmp := &prediction_service_go_proto.GenerateContentResponse_UsageMetadata{}
	out := &prediction_service_go_proto.GenerateContentResponse_UsageMetadata{}
	var errs []error

	for _, item := range in.GetCacheTokensDetails() {
		converted, err := var98885ConverterWithConf(c.conf).Backward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.CacheTokensDetails = append(tmp.CacheTokensDetails, converted)
	}

	tmp.CachedContentTokenCount = in.GetCachedContentTokenCount()
	tmp.CandidatesTokenCount = in.GetCandidatesTokenCount()

	for _, item := range in.GetCandidatesTokensDetails() {
		converted, err := var98885ConverterWithConf(c.conf).Backward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.CandidatesTokensDetails = append(tmp.CandidatesTokensDetails, converted)
	}

	tmp.PromptTokenCount = in.GetPromptTokenCount()

	for _, item := range in.GetPromptTokensDetails() {
		converted, err := var98885ConverterWithConf(c.conf).Backward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.PromptTokensDetails = append(tmp.PromptTokensDetails, converted)
	}

	tmp.ThoughtsTokenCount = in.GetThoughtsTokenCount()

	for _, item := range in.GetToolUsePromptTokensDetails() {
		converted, err := var98885ConverterWithConf(c.conf).Backward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.ToolUsePromptTokensDetails = append(tmp.ToolUsePromptTokensDetails, converted)
	}

	tmp.TotalTokenCount = in.GetTotalTokenCount()

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var98885WithErr struct{ conf any }

func var98885ConverterWithConf(conf any) *var98885WithErr {
	return &var98885WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters.(*var98885WithErr).Backward @0x14261d3e0 pclntab_size=320 conf=high
func (c *var98885WithErr) Backward(in *baicodecontent.ModalityTokenCount) (*content_go_proto.ModalityTokenCount, error) {
	tmp := &content_go_proto.ModalityTokenCount{}
	out := &content_go_proto.ModalityTokenCount{}

	modality, _ := (&var101888WithErr{conf: c.conf}).Backward(in.GetModality())
	tmp.Modality = modality
	tmp.TokenCount = in.GetTokenCount()

	proto.Merge(out, tmp)
	return out, nil
}

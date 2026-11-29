// Package aicode_converters contains autoconverter-generated protobuf converters
// between Vertex AI (google.cloud.aiplatform.master) and AICode
// (google.gca.aicode.v1main) GenerateContent request/response types.
//
// Restored from language-server.exe pclntab source file:
//
//	aicode_converters_autoconverter_internal.go
package aicode_converters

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
	aicodepb "lsrestored/gen/google/gca/aicode/v1main_prediction_service_go_proto"
	interval_go_proto "lsrestored/gen/google/type/interval_go_proto"
)

// Package-level converter instances observed in static .data:
//
//	0x14c7524a0 -> 0x14c7524b0 -> 0x14c8707d0 (*VertexToAICodeGenerateContentRequest, used by codeassistclient.(*aicodeConverter).ToRequestPayload)
//	0x14c7524a8 -> 0x14c7524b8 -> 0x14c8707e0 (*VertexToAICodeGenerateContentResponse, used by codeassistclient.(*aicodeConverter).ToGenerateContentResponse)
//
// UNCERTAIN(stripped Go .data symbol names @0x14c7524a0 and @0x14c7524a8; naming inferred from autoconverter convention matching varNNNConverterWithConf)
var (
	VertexToAICodeGenerateContentRequestConverterWithErr  = &VertexToAICodeGenerateContentRequestWithErr{}
	VertexToAICodeGenerateContentRequestConverter         = VertexToAICodeGenerateContentRequestConverterWithErr.NoError()
	VertexToAICodeGenerateContentResponseConverterWithErr = &VertexToAICodeGenerateContentResponseWithErr{}
	VertexToAICodeGenerateContentResponseConverter        = VertexToAICodeGenerateContentResponseConverterWithErr.NoError()
	FinishReasonConverterWithErr                          = &FinishReasonWithErr{}
	FinishReasonConverter                                 = FinishReasonConverterWithErr.NoError()
)

// Helper generics observed in disassembly / binary strings:
//
//	ptr[T]: materialized as go.shape.{bool,int32,int64,float32,float64,string} allocations
//	emptyMap[K, V]: observed as aicode_converters.emptyMap[go.shape.string,...]
func ptr[T any](v T) *T {
	return &v
}

func emptyMap[K comparable, V any]() map[K]V {
	return make(map[K]V)
}

// ============================================================================
// Exported NoError wrapper types & methods (inlined in codeassistclient callers)
// ============================================================================

type VertexToAICodeGenerateContentRequest struct {
	withErr *VertexToAICodeGenerateContentRequestWithErr
}

// Inlined in codeassistclient.(*aicodeConverter).ToRequestPayload @0x142d82887.
func (c *VertexToAICodeGenerateContentRequest) Forward(in *prediction_service_go_proto.GenerateContentRequest) *aicodepb.GenerateContentRequest {
	out, _ := c.withErr.Forward(in)
	return out
}

type VertexToAICodeGenerateContentResponse struct {
	withErr *VertexToAICodeGenerateContentResponseWithErr
}

// Inlined in codeassistclient.(*aicodeConverter).ToGenerateContentResponse @0x142d82d5d.
func (c *VertexToAICodeGenerateContentResponse) Backward(in *aicodepb.GenerateContentResponse) *prediction_service_go_proto.GenerateContentResponse {
	out, _ := c.withErr.Backward(in)
	return out
}

type FinishReason struct {
	withErr *FinishReasonWithErr
}

func (c *FinishReason) Backward(in aicodepb.FinishReason) content_go_proto.Candidate_FinishReason {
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

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*FinishReasonWithErr).Backward @0x14257c540 pclntab_size=192 conf=high
func (c *FinishReasonWithErr) Backward(in aicodepb.FinishReason) (content_go_proto.Candidate_FinishReason, error) {
	switch in {
	case aicodepb.FinishReason_FINISH_REASON_UNSPECIFIED:
		return content_go_proto.Candidate_FINISH_REASON_UNSPECIFIED, nil
	case aicodepb.FinishReason_STOP:
		return content_go_proto.Candidate_STOP, nil
	case aicodepb.FinishReason_MAX_TOKENS:
		return content_go_proto.Candidate_MAX_TOKENS, nil
	case aicodepb.FinishReason_SAFETY:
		return content_go_proto.Candidate_SAFETY, nil
	case aicodepb.FinishReason_RECITATION:
		return content_go_proto.Candidate_RECITATION, nil
	case aicodepb.FinishReason_OTHER:
		return content_go_proto.Candidate_OTHER, nil
	case aicodepb.FinishReason_BLOCKLIST:
		return content_go_proto.Candidate_BLOCKLIST, nil
	case aicodepb.FinishReason_PROHIBITED_CONTENT:
		return content_go_proto.Candidate_PROHIBITED_CONTENT, nil
	case aicodepb.FinishReason_SPII:
		return content_go_proto.Candidate_SPII, nil
	case aicodepb.FinishReason_MALFORMED_FUNCTION_CALL:
		return content_go_proto.Candidate_MALFORMED_FUNCTION_CALL, nil
	case aicodepb.FinishReason_IMAGE_SAFETY:
		return content_go_proto.Candidate_IMAGE_SAFETY, nil
	case aicodepb.FinishReason_IMAGE_PROHIBITED_CONTENT:
		return content_go_proto.Candidate_IMAGE_PROHIBITED_CONTENT, nil
	case aicodepb.FinishReason_IMAGE_RECITATION:
		return content_go_proto.Candidate_IMAGE_RECITATION, nil
	case aicodepb.FinishReason_IMAGE_OTHER:
		return content_go_proto.Candidate_IMAGE_OTHER, nil
	case aicodepb.FinishReason_UNEXPECTED_TOOL_CALL:
		return content_go_proto.Candidate_UNEXPECTED_TOOL_CALL, nil
	case aicodepb.FinishReason_NO_IMAGE:
		return content_go_proto.Candidate_NO_IMAGE, nil
	default:
		return content_go_proto.Candidate_FINISH_REASON_UNSPECIFIED, nil
	}
}

type CodeExecutionResultOutcomeWithErr struct {
	conf any
}

// Inlined in (*var10433WithErr).Forward @0x14257eb20.
func (c *CodeExecutionResultOutcomeWithErr) Forward(in tool_go_proto.CodeExecutionResult_Outcome) (aicodepb.CodeExecutionResult_Outcome, error) {
	switch in {
	case tool_go_proto.CodeExecutionResult_OUTCOME_UNSPECIFIED:
		return aicodepb.CodeExecutionResult_OUTCOME_UNSPECIFIED, nil
	case tool_go_proto.CodeExecutionResult_OUTCOME_OK:
		return aicodepb.CodeExecutionResult_OUTCOME_OK, nil
	case tool_go_proto.CodeExecutionResult_OUTCOME_FAILED:
		return aicodepb.CodeExecutionResult_OUTCOME_FAILED, nil
	case tool_go_proto.CodeExecutionResult_OUTCOME_DEADLINE_EXCEEDED:
		return aicodepb.CodeExecutionResult_OUTCOME_DEADLINE_EXCEEDED, nil
	default:
		return aicodepb.CodeExecutionResult_OUTCOME_UNSPECIFIED, nil
	}
}

type ExecutableCodeLanguageWithErr struct {
	conf any
}

// Inlined in (*var12049WithErr).Forward @0x14257ec60.
func (c *ExecutableCodeLanguageWithErr) Forward(in tool_go_proto.ExecutableCode_Language) (aicodepb.ExecutableCode_Language, error) {
	switch in {
	case tool_go_proto.ExecutableCode_LANGUAGE_UNSPECIFIED:
		return aicodepb.ExecutableCode_LANGUAGE_UNSPECIFIED, nil
	case tool_go_proto.ExecutableCode_PYTHON:
		return aicodepb.ExecutableCode_PYTHON, nil
	default:
		return aicodepb.ExecutableCode_LANGUAGE_UNSPECIFIED, nil
	}
}

// Inlined in (*var112509WithErr).Backward @0x142587460.
func (c *ExecutableCodeLanguageWithErr) Backward(in aicodepb.ExecutableCode_Language) (tool_go_proto.ExecutableCode_Language, error) {
	switch in {
	case aicodepb.ExecutableCode_LANGUAGE_UNSPECIFIED:
		return tool_go_proto.ExecutableCode_LANGUAGE_UNSPECIFIED, nil
	case aicodepb.ExecutableCode_PYTHON:
		return tool_go_proto.ExecutableCode_PYTHON, nil
	default:
		return tool_go_proto.ExecutableCode_LANGUAGE_UNSPECIFIED, nil
	}
}

type GenerationConfigModalityWithErr struct {
	conf any
}

// Inlined in (*var112197WithErr).Forward @0x14257ffa0.
func (c *GenerationConfigModalityWithErr) Forward(in content_go_proto.GenerationConfig_Modality) (aicodepb.GenerationConfig_Modality, error) {
	switch in {
	case content_go_proto.GenerationConfig_MODALITY_UNSPECIFIED:
		return aicodepb.GenerationConfig_MODALITY_UNSPECIFIED, nil
	case content_go_proto.GenerationConfig_TEXT:
		return aicodepb.GenerationConfig_TEXT, nil
	case content_go_proto.GenerationConfig_IMAGE:
		return aicodepb.GenerationConfig_IMAGE, nil
	case content_go_proto.GenerationConfig_AUDIO:
		return aicodepb.GenerationConfig_AUDIO, nil
	default:
		return aicodepb.GenerationConfig_MODALITY_UNSPECIFIED, nil
	}
}

type TypeWithErr struct {
	conf any
}

// Inlined in (*var114225WithErr).Forward @0x142581000.
func (c *TypeWithErr) Forward(in openapi_go_proto.Type) (aicodepb.Type, error) {
	switch in {
	case openapi_go_proto.Type_TYPE_UNSPECIFIED:
		return aicodepb.Type_TYPE_UNSPECIFIED, nil
	case openapi_go_proto.Type_STRING:
		return aicodepb.Type_STRING, nil
	case openapi_go_proto.Type_NUMBER:
		return aicodepb.Type_NUMBER, nil
	case openapi_go_proto.Type_INTEGER:
		return aicodepb.Type_INTEGER, nil
	case openapi_go_proto.Type_BOOLEAN:
		return aicodepb.Type_BOOLEAN, nil
	case openapi_go_proto.Type_ARRAY:
		return aicodepb.Type_ARRAY, nil
	case openapi_go_proto.Type_OBJECT:
		return aicodepb.Type_OBJECT, nil
	case openapi_go_proto.Type_NULL:
		return aicodepb.Type_NULL, nil
	default:
		return aicodepb.Type_TYPE_UNSPECIFIED, nil
	}
}

type ThinkingLevelWithErr struct {
	conf any
}

// Inlined in (*var108297WithErr).Forward @0x142582500.
func (c *ThinkingLevelWithErr) Forward(in content_go_proto.GenerationConfig_ThinkingConfig_ThinkingLevel) (aicodepb.GenerationConfig_ThinkingConfig_ThinkingLevel, error) {
	switch in {
	case content_go_proto.GenerationConfig_ThinkingConfig_THINKING_LEVEL_UNSPECIFIED:
		return aicodepb.GenerationConfig_ThinkingConfig_THINKING_LEVEL_UNSPECIFIED, nil
	case content_go_proto.GenerationConfig_ThinkingConfig_LOW:
		return aicodepb.GenerationConfig_ThinkingConfig_LOW, nil
	case content_go_proto.GenerationConfig_ThinkingConfig_MEDIUM:
		return aicodepb.GenerationConfig_ThinkingConfig_MEDIUM, nil
	case content_go_proto.GenerationConfig_ThinkingConfig_HIGH:
		return aicodepb.GenerationConfig_ThinkingConfig_HIGH, nil
	case content_go_proto.GenerationConfig_ThinkingConfig_MINIMAL:
		return aicodepb.GenerationConfig_ThinkingConfig_MINIMAL, nil
	default:
		return aicodepb.GenerationConfig_ThinkingConfig_THINKING_LEVEL_UNSPECIFIED, nil
	}
}

type HarmCategoryWithErr struct {
	conf any
}

// Inlined in (*var113328WithErr).Forward @0x1425827a0.
func (c *HarmCategoryWithErr) Forward(in content_go_proto.HarmCategory) (aicodepb.HarmCategory, error) {
	switch in {
	case content_go_proto.HarmCategory_HARM_CATEGORY_UNSPECIFIED:
		return aicodepb.HarmCategory_HARM_CATEGORY_UNSPECIFIED, nil
	case content_go_proto.HarmCategory_HARM_CATEGORY_HATE_SPEECH:
		return aicodepb.HarmCategory_HARM_CATEGORY_HATE_SPEECH, nil
	case content_go_proto.HarmCategory_HARM_CATEGORY_DANGEROUS_CONTENT:
		return aicodepb.HarmCategory_HARM_CATEGORY_DANGEROUS_CONTENT, nil
	case content_go_proto.HarmCategory_HARM_CATEGORY_HARASSMENT:
		return aicodepb.HarmCategory_HARM_CATEGORY_HARASSMENT, nil
	case content_go_proto.HarmCategory_HARM_CATEGORY_SEXUALLY_EXPLICIT:
		return aicodepb.HarmCategory_HARM_CATEGORY_SEXUALLY_EXPLICIT, nil
	default:
		return aicodepb.HarmCategory_HARM_CATEGORY_UNSPECIFIED, nil
	}
}

// Inlined in (*var102759WithErr).Backward @0x14258a320.
func (c *HarmCategoryWithErr) Backward(in aicodepb.HarmCategory) (content_go_proto.HarmCategory, error) {
	switch in {
	case aicodepb.HarmCategory_HARM_CATEGORY_UNSPECIFIED:
		return content_go_proto.HarmCategory_HARM_CATEGORY_UNSPECIFIED, nil
	case aicodepb.HarmCategory_HARM_CATEGORY_HARASSMENT:
		return content_go_proto.HarmCategory_HARM_CATEGORY_HARASSMENT, nil
	case aicodepb.HarmCategory_HARM_CATEGORY_HATE_SPEECH:
		return content_go_proto.HarmCategory_HARM_CATEGORY_HATE_SPEECH, nil
	case aicodepb.HarmCategory_HARM_CATEGORY_SEXUALLY_EXPLICIT:
		return content_go_proto.HarmCategory_HARM_CATEGORY_SEXUALLY_EXPLICIT, nil
	case aicodepb.HarmCategory_HARM_CATEGORY_DANGEROUS_CONTENT:
		return content_go_proto.HarmCategory_HARM_CATEGORY_DANGEROUS_CONTENT, nil
	default:
		return content_go_proto.HarmCategory_HARM_CATEGORY_UNSPECIFIED, nil
	}
}

type SafetySettingHarmBlockMethodWithErr struct {
	conf any
}

// Inlined in (*var113328WithErr).Forward @0x1425827a0.
func (c *SafetySettingHarmBlockMethodWithErr) Forward(in content_go_proto.SafetySetting_HarmBlockMethod) (aicodepb.SafetySetting_HarmBlockMethod, error) {
	switch in {
	case content_go_proto.SafetySetting_HARM_BLOCK_METHOD_UNSPECIFIED:
		return aicodepb.SafetySetting_HARM_BLOCK_METHOD_UNSPECIFIED, nil
	case content_go_proto.SafetySetting_SEVERITY:
		return aicodepb.SafetySetting_SEVERITY, nil
	case content_go_proto.SafetySetting_PROBABILITY:
		return aicodepb.SafetySetting_PROBABILITY, nil
	default:
		return aicodepb.SafetySetting_HARM_BLOCK_METHOD_UNSPECIFIED, nil
	}
}

type FunctionCallingConfigModeWithErr struct {
	conf any
}

// Inlined in (*var121362WithErr).Forward @0x142582d40.
func (c *FunctionCallingConfigModeWithErr) Forward(in tool_go_proto.FunctionCallingConfig_Mode) (aicodepb.FunctionCallingConfig_Mode, error) {
	switch in {
	case tool_go_proto.FunctionCallingConfig_MODE_UNSPECIFIED:
		return aicodepb.FunctionCallingConfig_MODE_UNSPECIFIED, nil
	case tool_go_proto.FunctionCallingConfig_AUTO:
		return aicodepb.FunctionCallingConfig_AUTO, nil
	case tool_go_proto.FunctionCallingConfig_ANY:
		return aicodepb.FunctionCallingConfig_ANY, nil
	case tool_go_proto.FunctionCallingConfig_NONE:
		return aicodepb.FunctionCallingConfig_NONE, nil
	default:
		return aicodepb.FunctionCallingConfig_MODE_UNSPECIFIED, nil
	}
}

type PromptFeedbackBlockReasonWithErr struct {
	conf any
}

// Inlined in (*var111820WithErr).Backward @0x14258abc0.
func (c *PromptFeedbackBlockReasonWithErr) Backward(in aicodepb.GenerateContentResponse_PromptFeedback_BlockReason) (prediction_service_go_proto.GenerateContentResponse_PromptFeedback_BlockedReason, error) {
	switch in {
	case aicodepb.GenerateContentResponse_PromptFeedback_BLOCKED_REASON_UNSPECIFIED:
		return prediction_service_go_proto.GenerateContentResponse_PromptFeedback_BLOCKED_REASON_UNSPECIFIED, nil
	case aicodepb.GenerateContentResponse_PromptFeedback_SAFETY:
		return prediction_service_go_proto.GenerateContentResponse_PromptFeedback_SAFETY, nil
	case aicodepb.GenerateContentResponse_PromptFeedback_OTHER:
		return prediction_service_go_proto.GenerateContentResponse_PromptFeedback_OTHER, nil
	case aicodepb.GenerateContentResponse_PromptFeedback_BLOCKLIST:
		return prediction_service_go_proto.GenerateContentResponse_PromptFeedback_BLOCKLIST, nil
	case aicodepb.GenerateContentResponse_PromptFeedback_PROHIBITED_CONTENT:
		return prediction_service_go_proto.GenerateContentResponse_PromptFeedback_PROHIBITED_CONTENT, nil
	case aicodepb.GenerateContentResponse_PromptFeedback_IMAGE_SAFETY:
		return prediction_service_go_proto.GenerateContentResponse_PromptFeedback_IMAGE_SAFETY, nil
	default:
		return prediction_service_go_proto.GenerateContentResponse_PromptFeedback_BLOCKED_REASON_UNSPECIFIED, nil
	}
}

// ============================================================================
// Inlined Anonymous Enum & WKT Clone Helpers (names from pclntab inline trees)
// ============================================================================

type var10182WithErr struct{ conf any }

// Inlined in (*var9879WithErr).Forward and (*var119100WithErr).Forward.
func (c *var10182WithErr) Forward(in *structpb.Struct) (*structpb.Struct, error) {
	return proto.Clone(in).(*structpb.Struct), nil
}

type var102161WithErr struct{ conf any }

// Inlined in (*var99158WithErr).Forward.
func (c *var102161WithErr) Forward(in *durationpb.Duration) (*durationpb.Duration, error) {
	return proto.Clone(in).(*durationpb.Duration), nil
}

type var99210WithErr struct{ conf any }

// Inlined in (*var112197WithErr).Forward, (*var114225WithErr).Forward, and (*var121388WithErr).Forward.
func (c *var99210WithErr) Forward(in *structpb.Value) (*structpb.Value, error) {
	return proto.Clone(in).(*structpb.Value), nil
}

type var98339WithErr struct{ conf any }

// Inlined in (*var113328WithErr).Forward @0x1425827a0.
func (c *var98339WithErr) Forward(in content_go_proto.SafetySetting_HarmBlockThreshold) (aicodepb.HarmBlockThreshold, error) {
	switch in {
	case content_go_proto.SafetySetting_HARM_BLOCK_THRESHOLD_UNSPECIFIED:
		return aicodepb.HarmBlockThreshold_HARM_BLOCK_THRESHOLD_UNSPECIFIED, nil
	case content_go_proto.SafetySetting_BLOCK_LOW_AND_ABOVE:
		return aicodepb.HarmBlockThreshold_BLOCK_LOW_AND_ABOVE, nil
	case content_go_proto.SafetySetting_BLOCK_MEDIUM_AND_ABOVE:
		return aicodepb.HarmBlockThreshold_BLOCK_MEDIUM_AND_ABOVE, nil
	case content_go_proto.SafetySetting_BLOCK_ONLY_HIGH:
		return aicodepb.HarmBlockThreshold_BLOCK_ONLY_HIGH, nil
	case content_go_proto.SafetySetting_BLOCK_NONE:
		return aicodepb.HarmBlockThreshold_BLOCK_NONE, nil
	case content_go_proto.SafetySetting_OFF:
		return aicodepb.HarmBlockThreshold_OFF, nil
	default:
		return aicodepb.HarmBlockThreshold_HARM_BLOCK_THRESHOLD_UNSPECIFIED, nil
	}
}

type var102421WithErr struct{ conf any }

// Inlined in (*var99418WithErr).Forward.
func (c *var102421WithErr) Forward(in *interval_go_proto.Interval) (*interval_go_proto.Interval, error) {
	return proto.Clone(in).(*interval_go_proto.Interval), nil
}

type var122493WithErr struct{ conf any }

// Inlined in (*var119490WithErr).Backward @0x142587320.
func (c *var122493WithErr) Backward(in aicodepb.CodeExecutionResult_Outcome) (tool_go_proto.CodeExecutionResult_Outcome, error) {
	switch in {
	case aicodepb.CodeExecutionResult_OUTCOME_UNSPECIFIED:
		return tool_go_proto.CodeExecutionResult_OUTCOME_UNSPECIFIED, nil
	case aicodepb.CodeExecutionResult_OUTCOME_OK:
		return tool_go_proto.CodeExecutionResult_OUTCOME_OK, nil
	case aicodepb.CodeExecutionResult_OUTCOME_FAILED:
		return tool_go_proto.CodeExecutionResult_OUTCOME_FAILED, nil
	case aicodepb.CodeExecutionResult_OUTCOME_DEADLINE_EXCEEDED:
		return tool_go_proto.CodeExecutionResult_OUTCOME_DEADLINE_EXCEEDED, nil
	default:
		return tool_go_proto.CodeExecutionResult_OUTCOME_UNSPECIFIED, nil
	}
}

type var119542WithErr struct{ conf any }

// Inlined in (*var116539WithErr).Backward and (*var111560WithErr).Backward.
func (c *var119542WithErr) Backward(in *structpb.Struct) (*structpb.Struct, error) {
	return proto.Clone(in).(*structpb.Struct), nil
}

type var120621WithErr struct{ conf any }

// Inlined in (*var117618WithErr).Backward.
func (c *var120621WithErr) Backward(in *durationpb.Duration) (*durationpb.Duration, error) {
	return proto.Clone(in).(*durationpb.Duration), nil
}

type var111768WithErr struct{ conf any }

// Inlined in (*var102759WithErr).Backward @0x14258a320.
func (c *var111768WithErr) Backward(in aicodepb.HarmProbability) (content_go_proto.SafetyRating_HarmProbability, error) {
	switch in {
	case aicodepb.HarmProbability_HARM_PROBABILITY_UNSPECIFIED:
		return content_go_proto.SafetyRating_HARM_PROBABILITY_UNSPECIFIED, nil
	case aicodepb.HarmProbability_NEGLIGIBLE:
		return content_go_proto.SafetyRating_NEGLIGIBLE, nil
	case aicodepb.HarmProbability_LOW:
		return content_go_proto.SafetyRating_LOW, nil
	case aicodepb.HarmProbability_MEDIUM:
		return content_go_proto.SafetyRating_MEDIUM, nil
	case aicodepb.HarmProbability_HIGH:
		return content_go_proto.SafetyRating_HIGH, nil
	default:
		return content_go_proto.SafetyRating_HARM_PROBABILITY_UNSPECIFIED, nil
	}
}

type var107790WithErr struct{ conf any }

// Inlined in (*var102785WithErr).Backward @0x14258aaa0.
func (c *var107790WithErr) Backward(in aicodepb.UrlMetadata_UrlRetrievalStatus) (content_go_proto.UrlMetadata_UrlRetrievalStatus, error) {
	switch in {
	case aicodepb.UrlMetadata_URL_RETRIEVAL_STATUS_UNSPECIFIED:
		return content_go_proto.UrlMetadata_URL_RETRIEVAL_STATUS_UNSPECIFIED, nil
	case aicodepb.UrlMetadata_URL_RETRIEVAL_STATUS_SUCCESS:
		return content_go_proto.UrlMetadata_URL_RETRIEVAL_STATUS_SUCCESS, nil
	case aicodepb.UrlMetadata_URL_RETRIEVAL_STATUS_ERROR:
		return content_go_proto.UrlMetadata_URL_RETRIEVAL_STATUS_ERROR, nil
	default:
		return content_go_proto.UrlMetadata_URL_RETRIEVAL_STATUS_UNSPECIFIED, nil
	}
}

type var113848WithErr struct{ conf any }

// Inlined in (*var110845WithErr).Backward @0x14258c0e0.
func (c *var113848WithErr) Backward(in aicodepb.Modality) (content_go_proto.Modality, error) {
	switch in {
	case aicodepb.Modality_MODALITY_UNSPECIFIED:
		return content_go_proto.Modality_MODALITY_UNSPECIFIED, nil
	case aicodepb.Modality_TEXT:
		return content_go_proto.Modality_TEXT, nil
	case aicodepb.Modality_IMAGE:
		return content_go_proto.Modality_IMAGE, nil
	case aicodepb.Modality_VIDEO:
		return content_go_proto.Modality_VIDEO, nil
	case aicodepb.Modality_AUDIO:
		return content_go_proto.Modality_AUDIO, nil
	case aicodepb.Modality_DOCUMENT:
		return content_go_proto.Modality_DOCUMENT, nil
	default:
		return content_go_proto.Modality_MODALITY_UNSPECIFIED, nil
	}
}

// ============================================================================
// Forward Converters: Vertex AI GenerateContentRequest -> AICode GenerateContentRequest
// ============================================================================

type VertexToAICodeGenerateContentRequestWithErr struct {
	conf any
}

func VertexToAICodeGenerateContentRequestConverterWithConf(conf any) *VertexToAICodeGenerateContentRequestWithErr {
	return &VertexToAICodeGenerateContentRequestWithErr{conf: conf}
}

func (c *VertexToAICodeGenerateContentRequestWithErr) NoError() *VertexToAICodeGenerateContentRequest {
	return &VertexToAICodeGenerateContentRequest{withErr: c}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*VertexToAICodeGenerateContentRequestWithErr).Forward @0x14257c600 pclntab_size=4064 conf=high
func (c *VertexToAICodeGenerateContentRequestWithErr) Forward(in *prediction_service_go_proto.GenerateContentRequest) (*aicodepb.GenerateContentRequest, error) {
	tmp := &aicodepb.GenerateContentRequest{}
	out := &aicodepb.GenerateContentRequest{}
	var errs []error

	for _, item := range in.GetContents() {
		converted, err := var12023ConverterWithConf(c.conf).Forward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Contents = append(tmp.Contents, converted)
	}

	if in.GetGenerationConfig() != nil {
		converted, err := var112197ConverterWithConf(c.conf).Forward(in.GetGenerationConfig())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.GenerationConfig = converted
	}

	tmp.Labels = in.GetLabels()

	for _, item := range in.GetSafetySettings() {
		converted, err := var113328ConverterWithConf(c.conf).Forward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.SafetySettings = append(tmp.SafetySettings, converted)
	}

	tmp.SessionId = in.GetSessionId()

	if in.GetSystemInstruction() != nil {
		converted, err := var12023ConverterWithConf(c.conf).Forward(in.GetSystemInstruction())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.SystemInstruction = converted
	}

	if in.GetToolConfig() != nil {
		converted, err := var118359ConverterWithConf(c.conf).Forward(in.GetToolConfig())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.ToolConfig = converted
	}

	for _, item := range in.GetTools() {
		converted, err := var118385ConverterWithConf(c.conf).Forward(item)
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

type var12023WithErr struct{ conf any }

func var12023ConverterWithConf(conf any) *var12023WithErr {
	return &var12023WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var12023WithErr).Forward @0x14257d5e0 pclntab_size=1632 conf=high
func (c *var12023WithErr) Forward(in *content_go_proto.Content) (*aicodepb.Content, error) {
	tmp := &aicodepb.Content{}
	out := &aicodepb.Content{}
	var errs []error

	for _, item := range in.GetParts() {
		converted, err := var9726ConverterWithConf(c.conf).Forward(item)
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

type var9726WithErr struct{ conf any }

func var9726ConverterWithConf(conf any) *var9726WithErr {
	return &var9726WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var9726WithErr).Forward @0x14257dc40 pclntab_size=3808 conf=high
func (c *var9726WithErr) Forward(in *content_go_proto.Part) (*aicodepb.Part, error) {
	tmp := &aicodepb.Part{}
	out := &aicodepb.Part{}
	var errs []error

	tmp.Thought = in.GetThought()
	tmp.ThoughtSignature = in.GetThoughtSignature()

	switch v := in.GetData().(type) {
	case *content_go_proto.Part_Text:
		var text string
		if v != nil {
			text = v.Text
		}
		tmp.Data = &aicodepb.Part_Text{Text: text}
	case *content_go_proto.Part_CodeExecutionResult:
		var val *tool_go_proto.CodeExecutionResult
		if v != nil {
			val = v.CodeExecutionResult
		}
		converted, err := var10433ConverterWithConf(c.conf).Forward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &aicodepb.Part_CodeExecutionResult{CodeExecutionResult: converted}
	case *content_go_proto.Part_FunctionResponse:
		var val *tool_go_proto.FunctionResponse
		if v != nil {
			val = v.FunctionResponse
		}
		converted, err := var119100ConverterWithConf(c.conf).Forward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &aicodepb.Part_FunctionResponse{FunctionResponse: converted}
	case *content_go_proto.Part_InlineData:
		var val *content_go_proto.Blob
		if v != nil {
			val = v.InlineData
		}
		converted, err := var109142ConverterWithConf(c.conf).Forward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &aicodepb.Part_InlineData{InlineData: converted}
	case *content_go_proto.Part_FunctionCall:
		var val *tool_go_proto.FunctionCall
		if v != nil {
			val = v.FunctionCall
		}
		converted, err := var9879ConverterWithConf(c.conf).Forward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &aicodepb.Part_FunctionCall{FunctionCall: converted}
	case *content_go_proto.Part_ExecutableCode:
		var val *tool_go_proto.ExecutableCode
		if v != nil {
			val = v.ExecutableCode
		}
		converted, err := var12049ConverterWithConf(c.conf).Forward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &aicodepb.Part_ExecutableCode{ExecutableCode: converted}
	case *content_go_proto.Part_FileData:
		var val *content_go_proto.FileData
		if v != nil {
			val = v.FileData
		}
		converted, err := var11065ConverterWithConf(c.conf).Forward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &aicodepb.Part_FileData{FileData: converted}
	}

	switch v := in.GetMetadata().(type) {
	case *content_go_proto.Part_VideoMetadata:
		var val *content_go_proto.VideoMetadata
		if v != nil {
			val = v.VideoMetadata
		}
		converted, err := var99158ConverterWithConf(c.conf).Forward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Metadata = &aicodepb.Part_VideoMetadata{VideoMetadata: converted}
	}

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var10433WithErr struct{ conf any }

func var10433ConverterWithConf(conf any) *var10433WithErr {
	return &var10433WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var10433WithErr).Forward @0x14257eb20 pclntab_size=320 conf=high
func (c *var10433WithErr) Forward(in *tool_go_proto.CodeExecutionResult) (*aicodepb.CodeExecutionResult, error) {
	tmp := &aicodepb.CodeExecutionResult{}
	out := &aicodepb.CodeExecutionResult{}

	outcome, _ := (&CodeExecutionResultOutcomeWithErr{conf: c.conf}).Forward(in.GetOutcome())
	tmp.Outcome = outcome
	tmp.Output = in.GetOutput()

	proto.Merge(out, tmp)
	return out, nil
}

type var12049WithErr struct{ conf any }

func var12049ConverterWithConf(conf any) *var12049WithErr {
	return &var12049WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var12049WithErr).Forward @0x14257ec60 pclntab_size=256 conf=high
func (c *var12049WithErr) Forward(in *tool_go_proto.ExecutableCode) (*aicodepb.ExecutableCode, error) {
	tmp := &aicodepb.ExecutableCode{}
	out := &aicodepb.ExecutableCode{}

	tmp.Code = in.GetCode()
	lang, _ := (&ExecutableCodeLanguageWithErr{conf: c.conf}).Forward(in.GetLanguage())
	tmp.Language = lang

	proto.Merge(out, tmp)
	return out, nil
}

type var11065WithErr struct{ conf any }

func var11065ConverterWithConf(conf any) *var11065WithErr {
	return &var11065WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var11065WithErr).Forward @0x14257ed60 pclntab_size=288 conf=high
func (c *var11065WithErr) Forward(in *content_go_proto.FileData) (*aicodepb.FileData, error) {
	tmp := &aicodepb.FileData{}
	out := &aicodepb.FileData{}

	tmp.FileUri = in.GetFileUri()
	tmp.MimeType = in.GetMimeType()

	proto.Merge(out, tmp)
	return out, nil
}

type var9879WithErr struct{ conf any }

func var9879ConverterWithConf(conf any) *var9879WithErr {
	return &var9879WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var9879WithErr).Forward @0x14257ee80 pclntab_size=512 conf=high
func (c *var9879WithErr) Forward(in *tool_go_proto.FunctionCall) (*aicodepb.FunctionCall, error) {
	tmp := &aicodepb.FunctionCall{}
	out := &aicodepb.FunctionCall{}

	if in.GetArgs() != nil {
		args, _ := (&var10182WithErr{conf: c.conf}).Forward(in.GetArgs())
		tmp.Args = args
	}
	tmp.Id = in.GetId()
	tmp.Name = in.GetName()

	proto.Merge(out, tmp)
	return out, nil
}

type var119100WithErr struct{ conf any }

func var119100ConverterWithConf(conf any) *var119100WithErr {
	return &var119100WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var119100WithErr).Forward @0x14257f080 pclntab_size=1696 conf=high
func (c *var119100WithErr) Forward(in *tool_go_proto.FunctionResponse) (*aicodepb.FunctionResponse, error) {
	tmp := &aicodepb.FunctionResponse{}
	out := &aicodepb.FunctionResponse{}
	var errs []error

	tmp.Id = in.GetId()
	tmp.Name = in.GetName()

	for _, item := range in.GetParts() {
		converted, err := var100107ConverterWithConf(c.conf).Forward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Parts = append(tmp.Parts, converted)
	}

	if in.GetResponse() != nil {
		resp, err := (&var10182WithErr{conf: c.conf}).Forward(in.GetResponse())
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

type var100107WithErr struct{ conf any }

func var100107ConverterWithConf(conf any) *var100107WithErr {
	return &var100107WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var100107WithErr).Forward @0x14257f720 pclntab_size=1088 conf=high
func (c *var100107WithErr) Forward(in *tool_go_proto.FunctionResponsePart) (*aicodepb.FunctionResponsePart, error) {
	tmp := &aicodepb.FunctionResponsePart{}
	out := &aicodepb.FunctionResponsePart{}
	var errs []error

	switch v := in.GetData().(type) {
	case *tool_go_proto.FunctionResponsePart_InlineData:
		var val *tool_go_proto.FunctionResponseBlob
		if v != nil {
			val = v.InlineData
		}
		converted, err := var103110ConverterWithConf(c.conf).Forward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &aicodepb.FunctionResponsePart_InlineData{InlineData: converted}
	}

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var103110WithErr struct{ conf any }

func var103110ConverterWithConf(conf any) *var103110WithErr {
	return &var103110WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var103110WithErr).Forward @0x14257fb60 pclntab_size=288 conf=high
func (c *var103110WithErr) Forward(in *tool_go_proto.FunctionResponseBlob) (*aicodepb.FunctionResponseBlob, error) {
	tmp := &aicodepb.FunctionResponseBlob{}
	out := &aicodepb.FunctionResponseBlob{}

	tmp.Data = in.GetData()
	tmp.MimeType = in.GetMimeType()

	proto.Merge(out, tmp)
	return out, nil
}

type var109142WithErr struct{ conf any }

func var109142ConverterWithConf(conf any) *var109142WithErr {
	return &var109142WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var109142WithErr).Forward @0x14257fc80 pclntab_size=288 conf=high
func (c *var109142WithErr) Forward(in *content_go_proto.Blob) (*aicodepb.Blob, error) {
	tmp := &aicodepb.Blob{}
	out := &aicodepb.Blob{}

	tmp.Data = in.GetData()
	tmp.MimeType = in.GetMimeType()

	proto.Merge(out, tmp)
	return out, nil
}

type var99158WithErr struct{ conf any }

func var99158ConverterWithConf(conf any) *var99158WithErr {
	return &var99158WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var99158WithErr).Forward @0x14257fda0 pclntab_size=512 conf=high
func (c *var99158WithErr) Forward(in *content_go_proto.VideoMetadata) (*aicodepb.VideoMetadata, error) {
	tmp := &aicodepb.VideoMetadata{}
	out := &aicodepb.VideoMetadata{}

	if in.GetEndOffset() != nil {
		endOffset, _ := (&var102161WithErr{conf: c.conf}).Forward(in.GetEndOffset())
		tmp.EndOffset = endOffset
	}
	tmp.Fps = in.GetFps()
	if in.GetStartOffset() != nil {
		startOffset, _ := (&var102161WithErr{conf: c.conf}).Forward(in.GetStartOffset())
		tmp.StartOffset = startOffset
	}

	proto.Merge(out, tmp)
	return out, nil
}

type var112197WithErr struct{ conf any }

func var112197ConverterWithConf(conf any) *var112197WithErr {
	return &var112197WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var112197WithErr).Forward @0x14257ffa0 pclntab_size=4192 conf=high
func (c *var112197WithErr) Forward(in *content_go_proto.GenerationConfig) (*aicodepb.GenerationConfig, error) {
	tmp := &aicodepb.GenerationConfig{}
	out := &aicodepb.GenerationConfig{}
	var errs []error

	if in != nil && in.CandidateCount != nil {
		tmp.CandidateCount = ptr(in.GetCandidateCount())
	}
	if in != nil && in.FrequencyPenalty != nil {
		tmp.FrequencyPenalty = ptr(in.GetFrequencyPenalty())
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
		converted, err := (&var99210WithErr{conf: c.conf}).Forward(in.GetResponseJsonSchema())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.ResponseJsonSchema = converted
	}
	if in != nil && in.ResponseLogprobs != nil {
		tmp.ResponseLogprobs = ptr(in.GetResponseLogprobs())
	}
	tmp.ResponseMimeType = ptr(in.GetResponseMimeType())

	for _, item := range in.GetResponseModalities() {
		converted, err := (&GenerationConfigModalityWithErr{conf: c.conf}).Forward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.ResponseModalities = append(tmp.ResponseModalities, converted)
	}

	if in.GetResponseSchema() != nil {
		converted, err := var114225ConverterWithConf(c.conf).Forward(in.GetResponseSchema())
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
		converted, err := var108297ConverterWithConf(c.conf).Forward(in.GetThinkingConfig())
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

type var114225WithErr struct{ conf any }

func var114225ConverterWithConf(conf any) *var114225WithErr {
	return &var114225WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var114225WithErr).Forward @0x142581000 pclntab_size=5376 conf=high
func (c *var114225WithErr) Forward(in *openapi_go_proto.Schema) (*aicodepb.Schema, error) {
	tmp := &aicodepb.Schema{}
	out := &aicodepb.Schema{}
	var errs []error

	for _, item := range in.GetAnyOf() {
		converted, err := var114225ConverterWithConf(c.conf).Forward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.AnyOf = append(tmp.AnyOf, converted)
	}

	if in.GetDefault() != nil {
		converted, err := (&var99210WithErr{conf: c.conf}).Forward(in.GetDefault())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Default = converted
	}
	tmp.Description = in.GetDescription()
	tmp.Enum = append(tmp.Enum, in.GetEnum()...)
	if in.GetExample() != nil {
		converted, err := (&var99210WithErr{conf: c.conf}).Forward(in.GetExample())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Example = converted
	}
	tmp.Format = in.GetFormat()
	if in.GetItems() != nil {
		converted, err := var114225ConverterWithConf(c.conf).Forward(in.GetItems())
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

	props := emptyMap[string, *aicodepb.Schema]()
	for k, v := range in.GetProperties() {
		converted, err := var114225ConverterWithConf(c.conf).Forward(v)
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

type var108297WithErr struct{ conf any }

func var108297ConverterWithConf(conf any) *var108297WithErr {
	return &var108297WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var108297WithErr).Forward @0x142582500 pclntab_size=672 conf=high
func (c *var108297WithErr) Forward(in *content_go_proto.GenerationConfig_ThinkingConfig) (*aicodepb.GenerationConfig_ThinkingConfig, error) {
	tmp := &aicodepb.GenerationConfig_ThinkingConfig{}
	out := &aicodepb.GenerationConfig_ThinkingConfig{}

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

type var113328WithErr struct{ conf any }

func var113328ConverterWithConf(conf any) *var113328WithErr {
	return &var113328WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var113328WithErr).Forward @0x1425827a0 pclntab_size=448 conf=high
func (c *var113328WithErr) Forward(in *content_go_proto.SafetySetting) (*aicodepb.SafetySetting, error) {
	tmp := &aicodepb.SafetySetting{}
	out := &aicodepb.SafetySetting{}

	category, _ := (&HarmCategoryWithErr{conf: c.conf}).Forward(in.GetCategory())
	tmp.Category = category
	method, _ := (&SafetySettingHarmBlockMethodWithErr{conf: c.conf}).Forward(in.GetMethod())
	tmp.Method = method
	threshold, _ := (&var98339WithErr{conf: c.conf}).Forward(in.GetThreshold())
	tmp.Threshold = threshold

	proto.Merge(out, tmp)
	return out, nil
}

type var118359WithErr struct{ conf any }

func var118359ConverterWithConf(conf any) *var118359WithErr {
	return &var118359WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var118359WithErr).Forward @0x142582960 pclntab_size=992 conf=high
func (c *var118359WithErr) Forward(in *tool_go_proto.ToolConfig) (*aicodepb.ToolConfig, error) {
	tmp := &aicodepb.ToolConfig{}
	out := &aicodepb.ToolConfig{}
	var errs []error

	if in.GetFunctionCallingConfig() != nil {
		converted, err := var121362ConverterWithConf(c.conf).Forward(in.GetFunctionCallingConfig())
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

type var121362WithErr struct{ conf any }

func var121362ConverterWithConf(conf any) *var121362WithErr {
	return &var121362WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var121362WithErr).Forward @0x142582d40 pclntab_size=576 conf=high
func (c *var121362WithErr) Forward(in *tool_go_proto.FunctionCallingConfig) (*aicodepb.FunctionCallingConfig, error) {
	tmp := &aicodepb.FunctionCallingConfig{}
	out := &aicodepb.FunctionCallingConfig{}

	tmp.AllowedFunctionNames = append(tmp.AllowedFunctionNames, in.GetAllowedFunctionNames()...)
	mode, _ := (&FunctionCallingConfigModeWithErr{conf: c.conf}).Forward(in.GetMode())
	tmp.Mode = mode

	proto.Merge(out, tmp)
	return out, nil
}

type var118385WithErr struct{ conf any }

func var118385ConverterWithConf(conf any) *var118385WithErr {
	return &var118385WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var118385WithErr).Forward @0x142582f80 pclntab_size=1952 conf=high
func (c *var118385WithErr) Forward(in *tool_go_proto.Tool) (*aicodepb.Tool, error) {
	tmp := &aicodepb.Tool{}
	out := &aicodepb.Tool{}
	var errs []error

	for _, item := range in.GetFunctionDeclarations() {
		converted, err := var121388ConverterWithConf(c.conf).Forward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.FunctionDeclarations = append(tmp.FunctionDeclarations, converted)
	}

	if in.GetGoogleSearch() != nil {
		converted, err := var99418ConverterWithConf(c.conf).Forward(in.GetGoogleSearch())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.GoogleSearch = converted
	}

	proto.Merge(out, tmp)
	if len(errs) > 0 {
		return out, fmt.Errorf("encountered errors: %w", errors.Join(errs...))
	}
	return out, nil
}

type var121388WithErr struct{ conf any }

func var121388ConverterWithConf(conf any) *var121388WithErr {
	return &var121388WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var121388WithErr).Forward @0x142583720 pclntab_size=1984 conf=high
func (c *var121388WithErr) Forward(in *tool_go_proto.FunctionDeclaration) (*aicodepb.FunctionDeclaration, error) {
	tmp := &aicodepb.FunctionDeclaration{}
	out := &aicodepb.FunctionDeclaration{}
	var errs []error

	tmp.Description = in.GetDescription()
	tmp.Name = in.GetName()

	if in.GetParameters() != nil {
		converted, err := var114225ConverterWithConf(c.conf).Forward(in.GetParameters())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Parameters = converted
	}
	if in.GetParametersJsonSchema() != nil {
		converted, err := (&var99210WithErr{conf: c.conf}).Forward(in.GetParametersJsonSchema())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.ParametersJsonSchema = converted
	}
	if in.GetResponse() != nil {
		converted, err := var114225ConverterWithConf(c.conf).Forward(in.GetResponse())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Response = converted
	}
	if in.GetResponseJsonSchema() != nil {
		converted, err := (&var99210WithErr{conf: c.conf}).Forward(in.GetResponseJsonSchema())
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

type var99418WithErr struct{ conf any }

func var99418ConverterWithConf(conf any) *var99418WithErr {
	return &var99418WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var99418WithErr).Forward @0x142583ee0 pclntab_size=352 conf=high
func (c *var99418WithErr) Forward(in *tool_go_proto.Tool_GoogleSearch) (*aicodepb.Tool_GoogleSearch, error) {
	tmp := &aicodepb.Tool_GoogleSearch{}
	out := &aicodepb.Tool_GoogleSearch{}

	if in.GetTimeRangeFilter() != nil {
		filter, _ := (&var102421WithErr{conf: c.conf}).Forward(in.GetTimeRangeFilter())
		tmp.TimeRangeFilter = filter
	}

	proto.Merge(out, tmp)
	return out, nil
}

// ============================================================================
// Backward Converters: AICode GenerateContentResponse -> Vertex AI GenerateContentResponse
// ============================================================================

type VertexToAICodeGenerateContentResponseWithErr struct {
	conf any
}

func VertexToAICodeGenerateContentResponseConverterWithConf(conf any) *VertexToAICodeGenerateContentResponseWithErr {
	return &VertexToAICodeGenerateContentResponseWithErr{conf: conf}
}

func (c *VertexToAICodeGenerateContentResponseWithErr) NoError() *VertexToAICodeGenerateContentResponse {
	return &VertexToAICodeGenerateContentResponse{withErr: c}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*VertexToAICodeGenerateContentResponseWithErr).Backward @0x142584040 pclntab_size=2400 conf=high
func (c *VertexToAICodeGenerateContentResponseWithErr) Backward(in *aicodepb.GenerateContentResponse) (*prediction_service_go_proto.GenerateContentResponse, error) {
	tmp := &prediction_service_go_proto.GenerateContentResponse{}
	out := &prediction_service_go_proto.GenerateContentResponse{}
	var errs []error

	for _, item := range in.GetCandidates() {
		converted, err := var102447ConverterWithConf(c.conf).Backward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Candidates = append(tmp.Candidates, converted)
	}

	tmp.ModelVersion = in.GetModelVersion()

	if in.GetPromptFeedback() != nil {
		converted, err := var111820ConverterWithConf(c.conf).Backward(in.GetPromptFeedback())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.PromptFeedback = converted
	}

	tmp.ResponseId = in.GetResponseId()

	if in.GetUsageMetadata() != nil {
		converted, err := var107842ConverterWithConf(c.conf).Backward(in.GetUsageMetadata())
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

type var102447WithErr struct{ conf any }

func var102447ConverterWithConf(conf any) *var102447WithErr {
	return &var102447WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var102447WithErr).Backward @0x1425849a0 pclntab_size=3392 conf=high
func (c *var102447WithErr) Backward(in *aicodepb.Candidate) (*content_go_proto.Candidate, error) {
	tmp := &content_go_proto.Candidate{}
	out := &content_go_proto.Candidate{}
	var errs []error

	tmp.AvgLogprobs = in.GetAvgLogprobs()

	if in.GetCitationMetadata() != nil {
		converted, err := var107452ConverterWithConf(c.conf).Backward(in.GetCitationMetadata())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.CitationMetadata = converted
	}

	if in.GetContent() != nil {
		converted, err := var109480ConverterWithConf(c.conf).Backward(in.GetContent())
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
		converted, err := var110663ConverterWithConf(c.conf).Backward(in.GetGroundingMetadata())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.GroundingMetadata = converted
	}

	tmp.Index = in.GetIndex()

	for _, item := range in.GetSafetyRatings() {
		converted, err := var102759ConverterWithConf(c.conf).Backward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.SafetyRatings = append(tmp.SafetyRatings, converted)
	}

	if in.GetUrlContextMetadata() != nil {
		converted, err := var99782ConverterWithConf(c.conf).Backward(in.GetUrlContextMetadata())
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

type var107452WithErr struct{ conf any }

func var107452ConverterWithConf(conf any) *var107452WithErr {
	return &var107452WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var107452WithErr).Backward @0x1425856e0 pclntab_size=1536 conf=high
func (c *var107452WithErr) Backward(in *aicodepb.CitationMetadata) (*content_go_proto.CitationMetadata, error) {
	tmp := &content_go_proto.CitationMetadata{}
	out := &content_go_proto.CitationMetadata{}
	var errs []error

	for _, item := range in.GetCitations() {
		converted, err := var110455ConverterWithConf(c.conf).Backward(item)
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

type var110455WithErr struct{ conf any }

func var110455ConverterWithConf(conf any) *var110455WithErr {
	return &var110455WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var110455WithErr).Backward @0x142585ce0 pclntab_size=288 conf=high
func (c *var110455WithErr) Backward(in *aicodepb.Citation) (*content_go_proto.Citation, error) {
	tmp := &content_go_proto.Citation{}
	out := &content_go_proto.Citation{}

	tmp.EndIndex = in.GetEndIndex()
	tmp.License = in.GetLicense()
	tmp.StartIndex = in.GetStartIndex()
	tmp.Uri = in.GetUri()

	proto.Merge(out, tmp)
	return out, nil
}

type var109480WithErr struct{ conf any }

func var109480ConverterWithConf(conf any) *var109480WithErr {
	return &var109480WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var109480WithErr).Backward @0x142585e00 pclntab_size=1600 conf=high
func (c *var109480WithErr) Backward(in *aicodepb.Content) (*content_go_proto.Content, error) {
	tmp := &content_go_proto.Content{}
	out := &content_go_proto.Content{}
	var errs []error

	for _, item := range in.GetParts() {
		converted, err := var112483ConverterWithConf(c.conf).Backward(item)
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

type var112483WithErr struct{ conf any }

func var112483ConverterWithConf(conf any) *var112483WithErr {
	return &var112483WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var112483WithErr).Backward @0x142586440 pclntab_size=3808 conf=high
func (c *var112483WithErr) Backward(in *aicodepb.Part) (*content_go_proto.Part, error) {
	tmp := &content_go_proto.Part{}
	out := &content_go_proto.Part{}
	var errs []error

	tmp.Thought = in.GetThought()
	tmp.ThoughtSignature = in.GetThoughtSignature()

	switch v := in.GetData().(type) {
	case *aicodepb.Part_FunctionResponse:
		var val *aicodepb.FunctionResponse
		if v != nil {
			val = v.FunctionResponse
		}
		converted, err := var111560ConverterWithConf(c.conf).Backward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &content_go_proto.Part_FunctionResponse{FunctionResponse: converted}
	case *aicodepb.Part_FunctionCall:
		var val *aicodepb.FunctionCall
		if v != nil {
			val = v.FunctionCall
		}
		converted, err := var116539ConverterWithConf(c.conf).Backward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &content_go_proto.Part_FunctionCall{FunctionCall: converted}
	case *aicodepb.Part_CodeExecutionResult:
		var val *aicodepb.CodeExecutionResult
		if v != nil {
			val = v.CodeExecutionResult
		}
		converted, err := var119490ConverterWithConf(c.conf).Backward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &content_go_proto.Part_CodeExecutionResult{CodeExecutionResult: converted}
	case *aicodepb.Part_Text:
		var text string
		if v != nil {
			text = v.Text
		}
		tmp.Data = &content_go_proto.Part_Text{Text: text}
	case *aicodepb.Part_ExecutableCode:
		var val *aicodepb.ExecutableCode
		if v != nil {
			val = v.ExecutableCode
		}
		converted, err := var112509ConverterWithConf(c.conf).Backward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &content_go_proto.Part_ExecutableCode{ExecutableCode: converted}
	case *aicodepb.Part_InlineData:
		var val *aicodepb.Blob
		if v != nil {
			val = v.InlineData
		}
		converted, err := var101602ConverterWithConf(c.conf).Backward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &content_go_proto.Part_InlineData{InlineData: converted}
	case *aicodepb.Part_FileData:
		var val *aicodepb.FileData
		if v != nil {
			val = v.FileData
		}
		converted, err := var102525ConverterWithConf(c.conf).Backward(val)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Data = &content_go_proto.Part_FileData{FileData: converted}
	}

	switch v := in.GetMetadata().(type) {
	case *aicodepb.Part_VideoMetadata:
		var val *aicodepb.VideoMetadata
		if v != nil {
			val = v.VideoMetadata
		}
		converted, err := var117618ConverterWithConf(c.conf).Backward(val)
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

type var119490WithErr struct{ conf any }

func var119490ConverterWithConf(conf any) *var119490WithErr {
	return &var119490WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var119490WithErr).Backward @0x142587320 pclntab_size=320 conf=high
func (c *var119490WithErr) Backward(in *aicodepb.CodeExecutionResult) (*tool_go_proto.CodeExecutionResult, error) {
	tmp := &tool_go_proto.CodeExecutionResult{}
	out := &tool_go_proto.CodeExecutionResult{}

	outcome, _ := (&var122493WithErr{conf: c.conf}).Backward(in.GetOutcome())
	tmp.Outcome = outcome
	tmp.Output = in.GetOutput()

	proto.Merge(out, tmp)
	return out, nil
}

type var112509WithErr struct{ conf any }

func var112509ConverterWithConf(conf any) *var112509WithErr {
	return &var112509WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var112509WithErr).Backward @0x142587460 pclntab_size=256 conf=high
func (c *var112509WithErr) Backward(in *aicodepb.ExecutableCode) (*tool_go_proto.ExecutableCode, error) {
	tmp := &tool_go_proto.ExecutableCode{}
	out := &tool_go_proto.ExecutableCode{}

	tmp.Code = in.GetCode()
	lang, _ := (&ExecutableCodeLanguageWithErr{conf: c.conf}).Backward(in.GetLanguage())
	tmp.Language = lang

	proto.Merge(out, tmp)
	return out, nil
}

type var102525WithErr struct{ conf any }

func var102525ConverterWithConf(conf any) *var102525WithErr {
	return &var102525WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var102525WithErr).Backward @0x142587560 pclntab_size=288 conf=high
func (c *var102525WithErr) Backward(in *aicodepb.FileData) (*content_go_proto.FileData, error) {
	tmp := &content_go_proto.FileData{}
	out := &content_go_proto.FileData{}

	tmp.FileUri = in.GetFileUri()
	tmp.MimeType = in.GetMimeType()

	proto.Merge(out, tmp)
	return out, nil
}

type var116539WithErr struct{ conf any }

func var116539ConverterWithConf(conf any) *var116539WithErr {
	return &var116539WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var116539WithErr).Backward @0x142587680 pclntab_size=448 conf=high
func (c *var116539WithErr) Backward(in *aicodepb.FunctionCall) (*tool_go_proto.FunctionCall, error) {
	tmp := &tool_go_proto.FunctionCall{}
	out := &tool_go_proto.FunctionCall{}

	if in.GetArgs() != nil {
		args, _ := (&var119542WithErr{conf: c.conf}).Backward(in.GetArgs())
		tmp.Args = args
	}
	tmp.Id = in.GetId()
	tmp.Name = in.GetName()

	proto.Merge(out, tmp)
	return out, nil
}

type var111560WithErr struct{ conf any }

func var111560ConverterWithConf(conf any) *var111560WithErr {
	return &var111560WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var111560WithErr).Backward @0x142587840 pclntab_size=1696 conf=high
func (c *var111560WithErr) Backward(in *aicodepb.FunctionResponse) (*tool_go_proto.FunctionResponse, error) {
	tmp := &tool_go_proto.FunctionResponse{}
	out := &tool_go_proto.FunctionResponse{}
	var errs []error

	tmp.Id = in.GetId()
	tmp.Name = in.GetName()

	for _, item := range in.GetParts() {
		converted, err := var118567ConverterWithConf(c.conf).Backward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.Parts = append(tmp.Parts, converted)
	}

	if in.GetResponse() != nil {
		resp, err := (&var119542WithErr{conf: c.conf}).Backward(in.GetResponse())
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

type var118567WithErr struct{ conf any }

func var118567ConverterWithConf(conf any) *var118567WithErr {
	return &var118567WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var118567WithErr).Backward @0x142587ee0 pclntab_size=1088 conf=high
func (c *var118567WithErr) Backward(in *aicodepb.FunctionResponsePart) (*tool_go_proto.FunctionResponsePart, error) {
	tmp := &tool_go_proto.FunctionResponsePart{}
	out := &tool_go_proto.FunctionResponsePart{}
	var errs []error

	switch v := in.GetData().(type) {
	case *aicodepb.FunctionResponsePart_InlineData:
		var val *aicodepb.FunctionResponseBlob
		if v != nil {
			val = v.InlineData
		}
		converted, err := var121570ConverterWithConf(c.conf).Backward(val)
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

type var121570WithErr struct{ conf any }

func var121570ConverterWithConf(conf any) *var121570WithErr {
	return &var121570WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var121570WithErr).Backward @0x142588320 pclntab_size=288 conf=high
func (c *var121570WithErr) Backward(in *aicodepb.FunctionResponseBlob) (*tool_go_proto.FunctionResponseBlob, error) {
	tmp := &tool_go_proto.FunctionResponseBlob{}
	out := &tool_go_proto.FunctionResponseBlob{}

	tmp.Data = in.GetData()
	tmp.MimeType = in.GetMimeType()

	proto.Merge(out, tmp)
	return out, nil
}

type var101602WithErr struct{ conf any }

func var101602ConverterWithConf(conf any) *var101602WithErr {
	return &var101602WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var101602WithErr).Backward @0x142588440 pclntab_size=256 conf=high
func (c *var101602WithErr) Backward(in *aicodepb.Blob) (*content_go_proto.Blob, error) {
	tmp := &content_go_proto.Blob{}
	out := &content_go_proto.Blob{}

	tmp.Data = in.GetData()
	tmp.MimeType = in.GetMimeType()

	proto.Merge(out, tmp)
	return out, nil
}

type var117618WithErr struct{ conf any }

func var117618ConverterWithConf(conf any) *var117618WithErr {
	return &var117618WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var117618WithErr).Backward @0x142588540 pclntab_size=480 conf=high
func (c *var117618WithErr) Backward(in *aicodepb.VideoMetadata) (*content_go_proto.VideoMetadata, error) {
	tmp := &content_go_proto.VideoMetadata{}
	out := &content_go_proto.VideoMetadata{}

	if in.GetEndOffset() != nil {
		endOffset, _ := (&var120621WithErr{conf: c.conf}).Backward(in.GetEndOffset())
		tmp.EndOffset = endOffset
	}
	tmp.Fps = in.GetFps()
	if in.GetStartOffset() != nil {
		startOffset, _ := (&var120621WithErr{conf: c.conf}).Backward(in.GetStartOffset())
		tmp.StartOffset = startOffset
	}

	proto.Merge(out, tmp)
	return out, nil
}

type var110663WithErr struct{ conf any }

func var110663ConverterWithConf(conf any) *var110663WithErr {
	return &var110663WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var110663WithErr).Backward @0x142588720 pclntab_size=3232 conf=high
func (c *var110663WithErr) Backward(in *aicodepb.GroundingMetadata) (*content_go_proto.GroundingMetadata, error) {
	tmp := &content_go_proto.GroundingMetadata{}
	out := &content_go_proto.GroundingMetadata{}
	var errs []error

	for _, item := range in.GetGroundingChunks() {
		converted, err := var113666ConverterWithConf(c.conf).Backward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.GroundingChunks = append(tmp.GroundingChunks, converted)
	}

	for _, item := range in.GetGroundingSupports() {
		converted, err := var111690ConverterWithConf(c.conf).Backward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.GroundingSupports = append(tmp.GroundingSupports, converted)
	}

	if in.GetRetrievalMetadata() != nil {
		converted, err := var117722ConverterWithConf(c.conf).Backward(in.GetRetrievalMetadata())
		if err != nil {
			errs = append(errs, err)
		}
		tmp.RetrievalMetadata = converted
	}

	if in.GetSearchEntryPoint() != nil {
		converted, err := var103734ConverterWithConf(c.conf).Backward(in.GetSearchEntryPoint())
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

type var113666WithErr struct{ conf any }

func var113666ConverterWithConf(conf any) *var113666WithErr {
	return &var113666WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var113666WithErr).Backward @0x1425893c0 pclntab_size=1088 conf=high
func (c *var113666WithErr) Backward(in *aicodepb.GroundingMetadata_GroundingChunk) (*content_go_proto.GroundingChunk, error) {
	tmp := &content_go_proto.GroundingChunk{}
	out := &content_go_proto.GroundingChunk{}
	var errs []error

	switch v := in.GetChunkType().(type) {
	case *aicodepb.GroundingMetadata_GroundingChunk_Web_:
		var val *aicodepb.GroundingMetadata_GroundingChunk_Web
		if v != nil {
			val = v.Web
		}
		converted, err := var116669ConverterWithConf(c.conf).Backward(val)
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

type var116669WithErr struct{ conf any }

func var116669ConverterWithConf(conf any) *var116669WithErr {
	return &var116669WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var116669WithErr).Backward @0x142589800 pclntab_size=544 conf=high
func (c *var116669WithErr) Backward(in *aicodepb.GroundingMetadata_GroundingChunk_Web) (*content_go_proto.GroundingChunk_Web, error) {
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

type var111690WithErr struct{ conf any }

func var111690ConverterWithConf(conf any) *var111690WithErr {
	return &var111690WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var111690WithErr).Backward @0x142589a20 pclntab_size=1568 conf=high
func (c *var111690WithErr) Backward(in *aicodepb.GroundingMetadata_GroundingSupport) (*content_go_proto.GroundingSupport, error) {
	tmp := &content_go_proto.GroundingSupport{}
	out := &content_go_proto.GroundingSupport{}
	var errs []error

	tmp.ConfidenceScores = append(tmp.ConfidenceScores, in.GetConfidenceScores()...)
	tmp.GroundingChunkIndices = append(tmp.GroundingChunkIndices, in.GetGroundingChunkIndices()...)

	if in.GetSegment() != nil {
		converted, err := var118697ConverterWithConf(c.conf).Backward(in.GetSegment())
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

type var118697WithErr struct{ conf any }

func var118697ConverterWithConf(conf any) *var118697WithErr {
	return &var118697WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var118697WithErr).Backward @0x14258a040 pclntab_size=256 conf=high
func (c *var118697WithErr) Backward(in *aicodepb.GroundingMetadata_Segment) (*content_go_proto.Segment, error) {
	tmp := &content_go_proto.Segment{}
	out := &content_go_proto.Segment{}

	tmp.EndIndex = in.GetEndIndex()
	tmp.PartIndex = in.GetPartIndex()
	tmp.StartIndex = in.GetStartIndex()
	tmp.Text = in.GetText()

	proto.Merge(out, tmp)
	return out, nil
}

type var117722WithErr struct{ conf any }

func var117722ConverterWithConf(conf any) *var117722WithErr {
	return &var117722WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var117722WithErr).Backward @0x14258a140 pclntab_size=192 conf=high
func (c *var117722WithErr) Backward(in *aicodepb.RetrievalMetadata) (*content_go_proto.RetrievalMetadata, error) {
	tmp := &content_go_proto.RetrievalMetadata{}
	out := &content_go_proto.RetrievalMetadata{}

	tmp.GoogleSearchDynamicRetrievalScore = in.GetGoogleSearchDynamicRetrievalScore()

	proto.Merge(out, tmp)
	return out, nil
}

type var103734WithErr struct{ conf any }

func var103734ConverterWithConf(conf any) *var103734WithErr {
	return &var103734WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var103734WithErr).Backward @0x14258a200 pclntab_size=288 conf=high
func (c *var103734WithErr) Backward(in *aicodepb.GroundingMetadata_SearchEntryPoint) (*content_go_proto.SearchEntryPoint, error) {
	tmp := &content_go_proto.SearchEntryPoint{}
	out := &content_go_proto.SearchEntryPoint{}

	tmp.RenderedContent = in.GetRenderedContent()
	tmp.SdkBlob = in.GetSdkBlob()

	proto.Merge(out, tmp)
	return out, nil
}

type var102759WithErr struct{ conf any }

func var102759ConverterWithConf(conf any) *var102759WithErr {
	return &var102759WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var102759WithErr).Backward @0x14258a320 pclntab_size=384 conf=high
func (c *var102759WithErr) Backward(in *aicodepb.SafetyRating) (*content_go_proto.SafetyRating, error) {
	tmp := &content_go_proto.SafetyRating{}
	out := &content_go_proto.SafetyRating{}

	tmp.Blocked = in.GetBlocked()
	category, _ := (&HarmCategoryWithErr{conf: c.conf}).Backward(in.GetCategory())
	tmp.Category = category
	probability, _ := (&var111768WithErr{conf: c.conf}).Backward(in.GetProbability())
	tmp.Probability = probability

	proto.Merge(out, tmp)
	return out, nil
}

type var99782WithErr struct{ conf any }

func var99782ConverterWithConf(conf any) *var99782WithErr {
	return &var99782WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var99782WithErr).Backward @0x14258a4a0 pclntab_size=1536 conf=high
func (c *var99782WithErr) Backward(in *aicodepb.UrlContextMetadata) (*content_go_proto.UrlContextMetadata, error) {
	tmp := &content_go_proto.UrlContextMetadata{}
	out := &content_go_proto.UrlContextMetadata{}
	var errs []error

	for _, item := range in.GetUrlMetadata() {
		converted, err := var102785ConverterWithConf(c.conf).Backward(item)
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

type var102785WithErr struct{ conf any }

func var102785ConverterWithConf(conf any) *var102785WithErr {
	return &var102785WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var102785WithErr).Backward @0x14258aaa0 pclntab_size=288 conf=high
func (c *var102785WithErr) Backward(in *aicodepb.UrlMetadata) (*content_go_proto.UrlMetadata, error) {
	tmp := &content_go_proto.UrlMetadata{}
	out := &content_go_proto.UrlMetadata{}

	tmp.RetrievedUrl = in.GetRetrievedUrl()
	status, _ := (&var107790WithErr{conf: c.conf}).Backward(in.GetUrlRetrievalStatus())
	tmp.UrlRetrievalStatus = status

	proto.Merge(out, tmp)
	return out, nil
}

type var111820WithErr struct{ conf any }

func var111820ConverterWithConf(conf any) *var111820WithErr {
	return &var111820WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var111820WithErr).Backward @0x14258abc0 pclntab_size=1664 conf=high
func (c *var111820WithErr) Backward(in *aicodepb.GenerateContentResponse_PromptFeedback) (*prediction_service_go_proto.GenerateContentResponse_PromptFeedback, error) {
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
		converted, err := var102759ConverterWithConf(c.conf).Backward(item)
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

type var107842WithErr struct{ conf any }

func var107842ConverterWithConf(conf any) *var107842WithErr {
	return &var107842WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var107842WithErr).Backward @0x14258b240 pclntab_size=3744 conf=high
func (c *var107842WithErr) Backward(in *aicodepb.GenerateContentResponse_UsageMetadata) (*prediction_service_go_proto.GenerateContentResponse_UsageMetadata, error) {
	tmp := &prediction_service_go_proto.GenerateContentResponse_UsageMetadata{}
	out := &prediction_service_go_proto.GenerateContentResponse_UsageMetadata{}
	var errs []error

	for _, item := range in.GetCacheTokensDetails() {
		converted, err := var110845ConverterWithConf(c.conf).Backward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.CacheTokensDetails = append(tmp.CacheTokensDetails, converted)
	}

	tmp.CachedContentTokenCount = in.GetCachedContentTokenCount()
	tmp.CandidatesTokenCount = in.GetCandidatesTokenCount()

	for _, item := range in.GetCandidatesTokensDetails() {
		converted, err := var110845ConverterWithConf(c.conf).Backward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.CandidatesTokensDetails = append(tmp.CandidatesTokensDetails, converted)
	}

	tmp.PromptTokenCount = in.GetPromptTokenCount()

	for _, item := range in.GetPromptTokensDetails() {
		converted, err := var110845ConverterWithConf(c.conf).Backward(item)
		if err != nil {
			errs = append(errs, err)
		}
		tmp.PromptTokensDetails = append(tmp.PromptTokensDetails, converted)
	}

	tmp.ThoughtsTokenCount = in.GetThoughtsTokenCount()

	for _, item := range in.GetToolUsePromptTokensDetails() {
		converted, err := var110845ConverterWithConf(c.conf).Backward(item)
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

type var110845WithErr struct{ conf any }

func var110845ConverterWithConf(conf any) *var110845WithErr {
	return &var110845WithErr{conf: conf}
}

// orig: google3/cloud/developer_experience/codeassist/shared/converters/aicode/generators/aicode_converters.(*var110845WithErr).Backward @0x14258c0e0 pclntab_size=320 conf=high
func (c *var110845WithErr) Backward(in *aicodepb.ModalityTokenCount) (*content_go_proto.ModalityTokenCount, error) {
	tmp := &content_go_proto.ModalityTokenCount{}
	out := &content_go_proto.ModalityTokenCount{}

	modality, _ := (&var113848WithErr{conf: c.conf}).Backward(in.GetModality())
	tmp.Modality = modality
	tmp.TokenCount = in.GetTokenCount()

	proto.Merge(out, tmp)
	return out, nil
}

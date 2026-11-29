// Package ccpahttp implements the Cloud Code Private API (CCPA) v1internal HTTP/SSE
// transport for unary generateContent, streaming streamGenerateContent?alt=sse, and
// fetchAvailableModels requests.
package ccpahttp

import (
	"google.golang.org/protobuf/encoding/protojson"

	contentpb "lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	aipredpb "lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	"lsrestored/model_api/common/continuation"
)

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.MarshalRequest @0x142574640 pclntab_size=224 conf=high
func MarshalRequest(req *v1internalpb.GenerateContentRequest) ([]byte, error) {
	opts := protojson.MarshalOptions{}
	level := req.GetRequest().GetGenerationConfig().GetThinkingConfig().GetThinkingLevel()
	if level == contentpb.GenerationConfig_ThinkingConfig_EXTRA_HIGH ||
		level == contentpb.GenerationConfig_ThinkingConfig_MAX ||
		level > contentpb.GenerationConfig_ThinkingConfig_MINIMAL {
		opts.UseEnumNumbers = true
	}
	return opts.Marshal(req)
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.shallowCloneAndStamp @0x142574720 pclntab_size=1152 conf=high
func shallowCloneAndStamp(
	req *v1internalpb.GenerateContentRequest,
	project, userAgent, model, requestID string,
) *v1internalpb.GenerateContentRequest {
	out := &v1internalpb.GenerateContentRequest{}
	if req != nil {
		// Copy all envelope fields except stamped/stripped fields and inner request.
		// Notably, "user_prompt_id" is skipped and intentionally omitted from the wire envelope.
		continuation.CopyReflectFieldsExcept(
			out.ProtoReflect(),
			req.ProtoReflect(),
			"project",
			"user_agent",
			"model",
			"request_id",
			"user_prompt_id",
			"request",
		)
		if inner := req.Request; inner != nil {
			if inner.ServiceAccount == "" {
				out.Request = inner
			} else {
				// Strip inner service_account while shallow-copying all other fields.
				innerClone := &aipredpb.GenerateContentRequest{}
				continuation.CopyReflectFieldsExcept(
					innerClone.ProtoReflect(),
					inner.ProtoReflect(),
					"service_account",
				)
				out.Request = innerClone
			}
		}
		out.Project = req.Project
		out.UserAgent = req.UserAgent
		out.Model = req.Model
		out.RequestId = req.RequestId
	}
	if project != "" {
		out.Project = project
	}
	if userAgent != "" {
		out.UserAgent = userAgent
	}
	if model != "" {
		out.Model = model
	}
	if requestID != "" {
		out.RequestId = requestID
	}
	return out
}

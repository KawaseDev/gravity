package baicodeconverter

import (
	"fmt"

	contentpb "lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	baicodecontent "lsrestored/gen/google/cloud/businessaicode/v1main_content_go_proto"
	baicodepb "lsrestored/gen/google/cloud/businessaicode/v1main_prediction_service_go_proto"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	"lsrestored/google3/cloud/developer_experience/codeassist/shared/converters/baicode/generators/baicode_converters"
)

// ToBusinessAICodeGenerateContentRequest converts a v1internal CCPA GenerateContentRequest
// into a BusinessAICode v1main GenerateContentRequest.
//
// In addition to running the autoconverter on req.GetRequest(), it requires both req.Project
// and req.Model to be non-empty, remaps custom/legacy numeric thinking levels (100 -> XHIGH,
// 200 -> MAX), and binds req.Model into Inference.(*GenerateContentRequest_Aicode).Aicode.Experience.
//
// orig: google3/cloud/developer_experience/codeassist/shared/converters/baicode/baicodeconverter.ToBusinessAICodeGenerateContentRequest @0x14261d520 pclntab_size=896 conf=high
func ToBusinessAICodeGenerateContentRequest(req *v1internalpb.GenerateContentRequest) (*baicodepb.GenerateContentRequest, error) {
	out := baicode_converters.VertexToBAICodeGenerateContentRequestConverter.Forward(req.GetRequest())
	if req.GetProject() == "" {
		return nil, fmt.Errorf("project is missing")
	}
	if req.GetModel() == "" {
		return nil, fmt.Errorf("model is missing")
	}

	var (
		overrideLevel baicodecontent.GenerationConfig_ThinkingConfig_ThinkingLevel
		hasOverride   bool
	)
	switch req.GetRequest().GetGenerationConfig().GetThinkingConfig().GetThinkingLevel() {
	case contentpb.GenerationConfig_ThinkingConfig_ThinkingLevel(100):
		overrideLevel = baicodecontent.GenerationConfig_ThinkingConfig_XHIGH
		hasOverride = true
	case contentpb.GenerationConfig_ThinkingConfig_ThinkingLevel(200):
		overrideLevel = baicodecontent.GenerationConfig_ThinkingConfig_MAX
		hasOverride = true
	}
	if hasOverride {
		if out.GenerationConfig == nil {
			out.GenerationConfig = &baicodecontent.GenerationConfig{}
		}
		if out.GenerationConfig.ThinkingConfig == nil {
			out.GenerationConfig.ThinkingConfig = &baicodecontent.GenerationConfig_ThinkingConfig{}
		}
		lvl := overrideLevel
		out.GenerationConfig.ThinkingConfig.ThinkingLevel = &lvl
	}

	out.Inference = &baicodepb.GenerateContentRequest_Aicode{
		Aicode: &baicodecontent.AiCodeConfig{
			Experience: req.GetModel(),
		},
	}
	return out, nil
}

package baicodeconverter

import (
	"testing"

	contentpb "lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	aipredpb "lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	baicodecontent "lsrestored/gen/google/cloud/businessaicode/v1main_content_go_proto"
	baicodepb "lsrestored/gen/google/cloud/businessaicode/v1main_prediction_service_go_proto"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
)

func TestToBusinessAICodeGenerateContentRequest(t *testing.T) {
	t.Run("missing project", func(t *testing.T) {
		if _, err := ToBusinessAICodeGenerateContentRequest(&v1internalpb.GenerateContentRequest{Model: "gemini-2.5-pro"}); err == nil || err.Error() != "project is missing" {
			t.Fatalf("got err=%v, want 'project is missing'", err)
		}
	})

	t.Run("missing model", func(t *testing.T) {
		if _, err := ToBusinessAICodeGenerateContentRequest(&v1internalpb.GenerateContentRequest{Project: "proj-1"}); err == nil || err.Error() != "model is missing" {
			t.Fatalf("got err=%v, want 'model is missing'", err)
		}
	})

	t.Run("inference experience and thinking overrides", func(t *testing.T) {
		cases := []struct {
			name string
			in   contentpb.GenerationConfig_ThinkingConfig_ThinkingLevel
			want baicodecontent.GenerationConfig_ThinkingConfig_ThinkingLevel
		}{
			{"legacy 100 -> XHIGH", contentpb.GenerationConfig_ThinkingConfig_ThinkingLevel(100), baicodecontent.GenerationConfig_ThinkingConfig_XHIGH},
			{"legacy 200 -> MAX", contentpb.GenerationConfig_ThinkingConfig_ThinkingLevel(200), baicodecontent.GenerationConfig_ThinkingConfig_MAX},
			{"vertex MAX(6) -> baicode MAX(7)", contentpb.GenerationConfig_ThinkingConfig_MAX, baicodecontent.GenerationConfig_ThinkingConfig_MAX},
			{"vertex XHIGH(7) -> baicode XHIGH(6)", contentpb.GenerationConfig_ThinkingConfig_XHIGH, baicodecontent.GenerationConfig_ThinkingConfig_XHIGH},
		}
		for _, tc := range cases {
			t.Run(tc.name, func(t *testing.T) {
				lvl := tc.in
				req := &v1internalpb.GenerateContentRequest{
					Project: "proj-1",
					Model:   "gemini-3-pro",
					Request: &aipredpb.GenerateContentRequest{
						GenerationConfig: &contentpb.GenerationConfig{
							ThinkingConfig: &contentpb.GenerationConfig_ThinkingConfig{
								ThinkingLevel: &lvl,
							},
						},
					},
				}
				got, err := ToBusinessAICodeGenerateContentRequest(req)
				if err != nil {
					t.Fatalf("unexpected err: %v", err)
				}
				inf, ok := got.Inference.(*baicodepb.GenerateContentRequest_Aicode)
				if !ok || inf.Aicode == nil || inf.Aicode.Experience != "gemini-3-pro" {
					t.Fatalf("unexpected inference: %#v", got.Inference)
				}
				if got.GetGenerationConfig().GetThinkingConfig().GetThinkingLevel() != tc.want {
					t.Fatalf("got thinking level %v, want %v", got.GetGenerationConfig().GetThinkingConfig().GetThinkingLevel(), tc.want)
				}
			})
		}
	})
}

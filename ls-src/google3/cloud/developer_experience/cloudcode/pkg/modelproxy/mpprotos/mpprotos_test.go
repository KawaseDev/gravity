package mpprotos

import (
	"testing"

	extrafieldspb "lsrestored/gen/cloud/developer_experience/cloudcode/pkg/modelproxy/protos/extra_fields_go_proto"
	contentpb "lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
)

func TestExtraFieldsRoundTrip(t *testing.T) {
	part := &contentpb.Part{}
	got, err := Part.Load(part)
	if err != nil || got != nil {
		t.Fatalf("empty Part.Load = (%v, %v), want (nil, nil)", got, err)
	}

	extra := &extrafieldspb.ExtraFields_Part{}
	if err := Part.Store(part, extra); err != nil {
		t.Fatalf("Part.Store failed: %v", err)
	}

	gc := &contentpb.GenerationConfig{}
	gotGC, err := GenerationConfig.Load(gc)
	if err != nil || gotGC != nil {
		t.Fatalf("empty GenerationConfig.Load = (%v, %v), want (nil, nil)", gotGC, err)
	}
	if err := GenerationConfig.Store(gc, &extrafieldspb.ExtraFields_GenerationConfig{}); err != nil {
		t.Fatalf("GenerationConfig.Store failed: %v", err)
	}
}

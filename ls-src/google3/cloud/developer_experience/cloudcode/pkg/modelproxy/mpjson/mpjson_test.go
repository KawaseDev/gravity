package mpjson

import (
	"encoding/json"
	"strings"
	"testing"

	openapipb "lsrestored/gen/google/cloud/aiplatform/master/openapi_go_proto"
)

func TestProtoJSONNormalizerMarshalConvertsEnums(t *testing.T) {
	norm := NewProtoJSONNormalizer(strings.ToLower)
	schema := &openapipb.Schema{
		Type: openapipb.Type_OBJECT,
		Properties: map[string]*openapipb.Schema{
			"query": {Type: openapipb.Type_STRING},
			"items": {
				Type:  openapipb.Type_ARRAY,
				Items: &openapipb.Schema{Type: openapipb.Type_INTEGER},
			},
		},
	}
	b, err := norm.Marshal(schema)
	if err != nil {
		t.Fatalf("Marshal failed: %v", err)
	}
	var got map[string]any
	if err := json.Unmarshal(b, &got); err != nil {
		t.Fatalf("json.Unmarshal failed: %v", err)
	}
	if got["type"] != "object" {
		t.Fatalf("type = %v, want object", got["type"])
	}
	props := got["properties"].(map[string]any)
	if props["query"].(map[string]any)["type"] != "string" {
		t.Fatalf("properties.query.type = %v, want string", props["query"])
	}
	items := props["items"].(map[string]any)
	if items["type"] != "array" || items["items"].(map[string]any)["type"] != "integer" {
		t.Fatalf("properties.items = %v, want array/integer", items)
	}
}

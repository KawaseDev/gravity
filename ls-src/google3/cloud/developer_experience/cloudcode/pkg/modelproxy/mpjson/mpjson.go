package mpjson

import (
	"encoding/json"
	"fmt"
	"strings"

	"google.golang.org/protobuf/encoding/protojson"
	"google.golang.org/protobuf/proto"
	"google.golang.org/protobuf/reflect/protoreflect"
)

// ProtoJSONNormalizer marshals protobuf messages to JSON and rewrites enum string
// values using a caller-supplied transform (e.g. strings.ToLower).
type ProtoJSONNormalizer struct {
	enumConverter func(string) string
}

// NewProtoJSONNormalizer returns a ProtoJSONNormalizer applying enumConverter to
// string enum values in marshaled protojson payloads.
func NewProtoJSONNormalizer(enumConverter func(string) string) *ProtoJSONNormalizer {
	return &ProtoJSONNormalizer{enumConverter: enumConverter}
}

// Marshal marshals msg via protojson and normalizes enum fields according to n.
// orig: google3/cloud/developer_experience/cloudcode/pkg/modelproxy/mpjson.(*ProtoJSONNormalizer).Marshal @0x142590d40 pclntab_size=160 conf=high
func (n *ProtoJSONNormalizer) Marshal(msg proto.Message) ([]byte, error) {
	raw, err := protojson.Marshal(msg)
	if err != nil {
		return nil, err
	}
	return n.normalize(raw, msg.ProtoReflect())
}

// normalize unmarshals raw JSON, recursively rewrites enum string values using
// msg's descriptor, and re-marshals the JSON object deterministically.
// orig: google3/cloud/developer_experience/cloudcode/pkg/modelproxy/mpjson.(*ProtoJSONNormalizer).normalize @0x142590de0 pclntab_size=480 conf=high
func (n *ProtoJSONNormalizer) normalize(raw []byte, msg protoreflect.Message) ([]byte, error) {
	var data map[string]any
	if err := json.Unmarshal(raw, &data); err != nil {
		return nil, fmt.Errorf("failed to unmarshal JSON: %w", err)
	}
	n.convertEnums(data, msg.Descriptor())
	return json.Marshal(data)
}

// convertEnums walks maps and slices matching desc and applies enumConverter to
// enum-typed fields, skipping google.protobuf.* well-known types.
// orig: google3/cloud/developer_experience/cloudcode/pkg/modelproxy/mpjson.(*ProtoJSONNormalizer).convertEnums @0x142590fc0 pclntab_size=1088 conf=high
func (n *ProtoJSONNormalizer) convertEnums(val any, desc protoreflect.MessageDescriptor) {
	if desc == nil || strings.HasPrefix(string(desc.FullName()), "google.protobuf.") {
		return
	}
	switch typed := val.(type) {
	case map[string]any:
		for k, v := range typed {
			fd := desc.Fields().ByJSONName(k)
			if fd == nil {
				fd = desc.Fields().ByName(protoreflect.Name(k))
			}
			if fd == nil {
				continue
			}
			switch fd.Kind() {
			case protoreflect.EnumKind:
				if s, ok := v.(string); ok {
					typed[k] = n.enumConverter(s)
				}
			case protoreflect.MessageKind:
				if fd.IsMap() {
					if subMap, ok := v.(map[string]any); ok {
						for _, mv := range subMap {
							n.convertEnums(mv, fd.MapValue().Message())
						}
					}
				} else {
					n.convertEnums(v, fd.Message())
				}
			}
		}
	case []any:
		for _, elem := range typed {
			n.convertEnums(elem, desc)
		}
	}
}

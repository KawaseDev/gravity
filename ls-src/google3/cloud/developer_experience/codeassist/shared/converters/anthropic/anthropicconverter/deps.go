// Package anthropicconverter converts between Vertex AI (google.cloud.aiplatform.master)
// GenerateContent requests/responses and Anthropic Messages API payloads and SSE streams.
//
// Restored from language-server.exe pclntab package:
//
//	google3/cloud/developer_experience/codeassist/shared/converters/anthropic/anthropicconverter
//
// Original source files observed in pclntab:
//   - cloud/developer_experience/codeassist/shared/converters/anthropic/messages.go
//   - cloud/developer_experience/codeassist/shared/converters/anthropic/processors.go
package anthropicconverter

import (
	"encoding/json"
	"fmt"
	"strings"

	"google.golang.org/grpc/codes"
	"google.golang.org/protobuf/encoding/protojson"
	"google.golang.org/protobuf/proto"
	"google.golang.org/protobuf/reflect/protoreflect"

	extra_fields_go_proto "lsrestored/gen/cloud/developer_experience/cloudcode/pkg/modelproxy/protos/extra_fields_go_proto"
	content_go_proto "lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	prediction_service_go_proto "lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	"lsrestored/internal/shim/status"
)

// Compatibility mirrors for sibling packages not yet restored in ls-src/:
//   - google3/cloud/developer_experience/cloudcode/pkg/modelproxy/modelproxy (ChunkResult, AnthropicUsage)
//   - google3/cloud/developer_experience/cloudcode/pkg/modelproxy/mpjson (ProtoJSONNormalizer)
//   - google3/cloud/developer_experience/cloudcode/pkg/modelproxy/mpprotos (ExtraFields)
//   - google3/util/task/go/status (canonical error sentinels ErrInvalidArgument, ErrInternal)
//
// Struct layouts and behavior are verified against types_google3.json and disassembly
// (dis_anthropic_mpdeps.txt) so callers can swap in direct imports once those packages
// are restored.

// AnthropicUsage mirrors modelproxy.AnthropicUsage (size=40, types_google3.json @0x14a5a84a8).
type AnthropicUsage struct {
	InputTokens              int
	CacheReadInputTokens     int
	CacheCreationInputTokens int
	OutputTokens             int
	TotalTokens              int
}

// ChunkResult mirrors modelproxy.ChunkResult (size=32, types_google3.json @0x14a38caf8).
type ChunkResult struct {
	Chunk          *prediction_service_go_proto.GenerateContentResponse
	Err            error
	AnthropicUsage *AnthropicUsage
}

// Canonical status error sentinels matching google3/util/task/go/status.canonicalError
// referenced at glob[0x14c757e90] (code=3 InvalidArgument) and glob[0x14c757ec0] (code=13 Internal).
var (
	errInvalidArgument = status.Error(codes.InvalidArgument, "InvalidArgument")
	errInternal        = status.Error(codes.Internal, "Internal")
)

// protoJSONNormalizer mirrors mpjson.ProtoJSONNormalizer (verified in dis_anthropic_mpdeps.txt
// @0x142590d40..@0x1425913f3). Static instance at 0x14c7531e8 has enumTransform = strings.ToLower.
type protoJSONNormalizer struct {
	enumTransform func(string) string
}

var schemaNormalizer = protoJSONNormalizer{
	enumTransform: strings.ToLower,
}

func (n *protoJSONNormalizer) Marshal(m proto.Message) ([]byte, error) {
	data, err := protojson.Marshal(m)
	if err != nil {
		return nil, err
	}
	return n.normalize(data, m.ProtoReflect().Descriptor())
}

func (n *protoJSONNormalizer) normalize(data []byte, desc protoreflect.MessageDescriptor) ([]byte, error) {
	var obj map[string]any
	if err := json.Unmarshal(data, &obj); err != nil {
		return nil, fmt.Errorf("failed to unmarshal JSON: %w", err)
	}
	n.convertEnums(obj, desc)
	return json.Marshal(obj)
}

func (n *protoJSONNormalizer) convertEnums(v any, desc protoreflect.MessageDescriptor) {
	if desc == nil {
		return
	}
	if strings.HasPrefix(string(desc.FullName()), "google.protobuf.") {
		return
	}
	switch val := v.(type) {
	case []any:
		for _, elem := range val {
			n.convertEnums(elem, desc)
		}
	case map[string]any:
		fields := desc.Fields()
		for k, fv := range val {
			fd := fields.ByJSONName(k)
			if fd == nil {
				fd = fields.ByName(protoreflect.Name(k))
			}
			if fd == nil {
				continue
			}
			switch fd.Kind() {
			case protoreflect.EnumKind:
				if s, ok := fv.(string); ok {
					val[k] = n.enumTransform(s)
				}
			case protoreflect.MessageKind:
				if fd.IsMap() {
					if mv, ok := fv.(map[string]any); ok {
						valDesc := fd.MapValue().Message()
						for _, entry := range mv {
							n.convertEnums(entry, valDesc)
						}
					}
				} else {
					n.convertEnums(fv, fd.Message())
				}
			}
		}
	}
}

// extraFieldsCodec mirrors mpprotos.ExtraFields[T, E] (verified in dis_anthropic_mpdeps.txt
// @0x142601260..@0x142601480), which stores/loads auxiliary proto messages in unknownFields.
type extraFieldsCodec[T proto.Message, E proto.Message] struct {
	newExtra func() E
}

var partExtraFields = extraFieldsCodec[*content_go_proto.Part, *extra_fields_go_proto.ExtraFields_Part]{
	newExtra: func() *extra_fields_go_proto.ExtraFields_Part {
		return &extra_fields_go_proto.ExtraFields_Part{}
	},
}

func (e extraFieldsCodec[T, E]) Load(msg T) (E, error) {
	var zero E
	if any(msg) == nil || !msg.ProtoReflect().IsValid() {
		return zero, nil
	}
	raw := msg.ProtoReflect().GetUnknown()
	if len(raw) == 0 {
		return zero, nil
	}
	extra := e.newExtra()
	if err := proto.Unmarshal(raw, extra); err != nil {
		return zero, err
	}
	return extra, nil
}

func (e extraFieldsCodec[T, E]) Store(msg T, extra E) error {
	raw, err := proto.Marshal(extra)
	if err != nil {
		return err
	}
	msg.ProtoReflect().SetUnknown(raw)
	return nil
}

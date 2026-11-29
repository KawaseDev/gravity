package mpprotos

import (
	"google.golang.org/protobuf/proto"

	extrafieldspb "lsrestored/gen/cloud/developer_experience/cloudcode/pkg/modelproxy/protos/extra_fields_go_proto"
	contentpb "lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
)

// ExtraFields serializes and deserializes sidecar proto message E inside the
// protobuf unknown fields of host message M.
type ExtraFields[M proto.Message, E proto.Message] struct{}

// Standard ExtraFields descriptors instantiated in the binary.
var (
	Part             ExtraFields[*contentpb.Part, *extrafieldspb.ExtraFields_Part]
	GenerationConfig ExtraFields[*contentpb.GenerationConfig, *extrafieldspb.ExtraFields_GenerationConfig]
)

// store marshals extra and attaches the encoded bytes as unknown fields on m.
// orig: google3/cloud/developer_experience/cloudcode/pkg/modelproxy/mpprotos.store @0x142601260 pclntab_size=192 conf=high
func store(m proto.Message, extra proto.Message) error {
	b, err := proto.Marshal(extra)
	if err != nil {
		return err
	}
	m.ProtoReflect().SetUnknown(b)
	return nil
}

// load unmarshals unknown fields from m into extra, returning (false, nil) when
// no unknown fields are present.
// orig: google3/cloud/developer_experience/cloudcode/pkg/modelproxy/mpprotos.load @0x142601320 pclntab_size=160 conf=high
func load(m proto.Message, extra proto.Message) (bool, error) {
	unknown := m.ProtoReflect().GetUnknown()
	if len(unknown) == 0 {
		return false, nil
	}
	if err := proto.Unmarshal(unknown, extra); err != nil {
		return false, err
	}
	return true, nil
}

// Load extracts the ExtraFields message E stored in m's unknown fields, or
// returns the zero value of E when none are present.
// orig: google3/cloud/developer_experience/cloudcode/pkg/modelproxy/mpprotos.ExtraFields[go.shape.*uint8,go.shape.*uint8].Load @0x1426013c0 pclntab_size=192 conf=high
// (folds instantiations ExtraFields[*Part,*ExtraFields_Part].Load @0x142601480,
//  ExtraFields[*GenerationConfig,*ExtraFields_GenerationConfig].Load @0x142601520,
//  (*ExtraFields[*GenerationConfig,*ExtraFields_GenerationConfig]).Load @0x1426015c0,
//  (*ExtraFields[*Part,*ExtraFields_Part]).Load @0x142601680)
func (ExtraFields[M, E]) Load(m M) (E, error) {
	var zero E
	extra := zero.ProtoReflect().New().Interface().(E)
	found, err := load(m, extra)
	if err != nil {
		return zero, err
	}
	if !found {
		return zero, nil
	}
	return extra, nil
}

// Store encodes extra into m's unknown fields.
// orig: google3/cloud/developer_experience/cloudcode/pkg/modelproxy/mpprotos.ExtraFields[*google3/google/cloud/aiplatform/master/content_go_proto.Part,*google3/cloud/developer_experience/cloudcode/pkg/modelproxy/protos/extra_fields_go_proto.ExtraFields_Part].Store @0x1426014c0 pclntab_size=96 conf=high
// (folds instantiations ExtraFields[*GenerationConfig,*ExtraFields_GenerationConfig].Store @0x142601560,
//  (*ExtraFields[*GenerationConfig,*ExtraFields_GenerationConfig]).Store @0x142601620,
//  (*ExtraFields[*Part,*ExtraFields_Part]).Store @0x1426016e0)
func (ExtraFields[M, E]) Store(m M, extra E) error {
	return store(m, extra)
}

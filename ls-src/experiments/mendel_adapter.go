package experiments

import (
	"context"
	"encoding/json"
	"fmt"
	"strconv"
	"time"

	"google.golang.org/protobuf/encoding/protojson"
	"google.golang.org/protobuf/reflect/protoreflect"

	v1internal_go_proto "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_go_proto"
	codeium_common_go_proto "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/internal/shim/log"
)

// MendelAdapter is an immutable FeatureProvider snapshot backed by Mendel flags.
type MendelAdapter struct {
	flags         map[string]*v1internal_go_proto.ListExperimentsResponse_Flag
	experimentIDs []int32
	overrides     map[string]bool
	loaded        bool
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelAdapter).Loaded @0x141a29980 pclntab_size=32 conf=high
func (a *MendelAdapter) Loaded() bool {
	return a != nil && a.loaded
}

// orig: google3/third_party/jetski/experiments/experiments.NewMendelAdapter @0x141a299a0 pclntab_size=576 conf=high
func NewMendelAdapter(ctx context.Context, snapshot *MendelStateCache, model codeium_common_go_proto.Model) FeatureProvider {
	if snapshot == nil {
		return &MendelAdapter{
			flags: make(map[string]*v1internal_go_proto.ListExperimentsResponse_Flag),
		}
	}
	if err := snapshot.WaitForReady(ctx); err != nil {
		ReportErrorContextFn(ctx, fmt.Errorf("WaitForReady failed: %w", err))
	}
	flags, experimentIDs, overrides, loaded := snapshot.getEffectiveFlagsAndOverrides(model)
	return &MendelAdapter{
		flags:         flags,
		experimentIDs: experimentIDs,
		overrides:     overrides,
		loaded:        loaded,
	}
}

// orig: google3/third_party/jetski/experiments/experiments.NewMendelAdapterFromResponse (inlined; verified at snapshotmendelfp.newProviderForModel @0x1439e9180) conf=high
func NewMendelAdapterFromResponse(resp *v1internal_go_proto.ListExperimentsResponse) FeatureProvider {
	flags := make(map[string]*v1internal_go_proto.ListExperimentsResponse_Flag)
	for _, flag := range resp.GetFlags() {
		flags[flag.GetName()] = flag
	}
	return &MendelAdapter{
		flags:         flags,
		experimentIDs: resp.GetExperimentIds(),
		loaded:        resp != nil,
	}
}

// orig: google3/third_party/jetski/experiments/experiments.NewPolledMendelAdapter @0x141a29be0 pclntab_size=160 conf=high
func NewPolledMendelAdapter(ctx context.Context, snapshot *MendelStateCache, timeout time.Duration) (FeatureProvider, error) {
	if err := snapshot.RefreshAndWait(ctx, timeout); err != nil {
		return nil, err
	}
	return NewCurrentPolledMendelAdapter(snapshot), nil
}

// orig: google3/third_party/jetski/experiments/experiments.NewCurrentPolledMendelAdapter @0x141a29c80 pclntab_size=288 conf=high
func NewCurrentPolledMendelAdapter(snapshot *MendelStateCache) FeatureProvider {
	if snapshot == nil {
		return &MendelAdapter{
			flags: make(map[string]*v1internal_go_proto.ListExperimentsResponse_Flag),
		}
	}
	flags, experimentIDs, _, loaded := snapshot.getEffectiveFlagsAndOverrides(codeium_common_go_proto.Model_MODEL_UNSPECIFIED)
	return &MendelAdapter{
		flags:         flags,
		experimentIDs: experimentIDs,
		loaded:        loaded,
	}
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelAdapter).IsEnabled @0x141a29da0 pclntab_size=320 conf=high
func (a *MendelAdapter) IsEnabled(name string) bool {
	if override, ok := a.overrides[name]; ok {
		return override
	}
	flag, ok := a.flags[name]
	if !ok {
		return false
	}
	switch v := flag.GetValue().(type) {
	case *v1internal_go_proto.ListExperimentsResponse_Flag_BoolValue:
		return v.BoolValue
	case *v1internal_go_proto.ListExperimentsResponse_Flag_IntValue,
		*v1internal_go_proto.ListExperimentsResponse_Flag_FloatValue,
		*v1internal_go_proto.ListExperimentsResponse_Flag_StringValue,
		*v1internal_go_proto.ListExperimentsResponse_Flag_StringListValue,
		*v1internal_go_proto.ListExperimentsResponse_Flag_Int32ListValue:
		return true
	default:
		return false
	}
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelAdapter).GetBool @0x141a29ee0 pclntab_size=224 conf=high
func (a *MendelAdapter) GetBool(name string) (bool, bool) {
	if override, ok := a.overrides[name]; ok {
		return override, true
	}
	flag, ok := a.flags[name]
	if !ok {
		return false, false
	}
	if v, ok := flag.GetValue().(*v1internal_go_proto.ListExperimentsResponse_Flag_BoolValue); ok {
		return v.BoolValue, true
	}
	return false, false
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelAdapter).GetProto @0x141a29fc0 pclntab_size=448 conf=high
func (a *MendelAdapter) GetProto(name string, msg protoreflect.ProtoMessage) (bool, error) {
	flag, ok := a.flags[name]
	if !ok {
		return false, nil
	}
	strVal, ok := flag.GetValue().(*v1internal_go_proto.ListExperimentsResponse_Flag_StringValue)
	if !ok {
		return false, fmt.Errorf("flag value is not a string suitable for proto unmarshaling")
	}
	if strVal.StringValue == "" {
		return false, nil
	}
	opts := protojson.UnmarshalOptions{DiscardUnknown: true}
	return true, opts.Unmarshal([]byte(strVal.StringValue), msg)
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelAdapter).GetString @0x141a2a180 pclntab_size=160 conf=high
func (a *MendelAdapter) GetString(name string) (string, bool) {
	flag, ok := a.flags[name]
	if !ok {
		return "", false
	}
	if v, ok := flag.GetValue().(*v1internal_go_proto.ListExperimentsResponse_Flag_StringValue); ok {
		return v.StringValue, true
	}
	return "", false
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelAdapter).GetInt @0x141a2a220 pclntab_size=160 conf=high
func (a *MendelAdapter) GetInt(name string) (int64, bool) {
	flag, ok := a.flags[name]
	if !ok {
		return 0, false
	}
	if v, ok := flag.GetValue().(*v1internal_go_proto.ListExperimentsResponse_Flag_IntValue); ok {
		return v.IntValue, true
	}
	return 0, false
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelAdapter).GetStringList @0x141a2a2c0 pclntab_size=192 conf=high
func (a *MendelAdapter) GetStringList(name string) ([]string, bool) {
	flag, ok := a.flags[name]
	if !ok {
		return nil, false
	}
	if v, ok := flag.GetValue().(*v1internal_go_proto.ListExperimentsResponse_Flag_StringListValue); ok && v.StringListValue != nil {
		return v.StringListValue.Values, true
	}
	return nil, false
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelAdapter).GetExperimentConfig @0x141a2a380 pclntab_size=1536 conf=high
func (a *MendelAdapter) GetExperimentConfig() *codeium_common_go_proto.ExperimentConfig {
	var experiments []*codeium_common_go_proto.ExperimentWithVariant
	seen := make(map[string]bool, len(a.flags)+len(a.overrides))
	for name, flag := range a.flags {
		seen[name] = true
		ewv := &codeium_common_go_proto.ExperimentWithVariant{
			KeyString: name,
			Source:    codeium_common_go_proto.ExperimentSource_EXPERIMENT_SOURCE_LANGUAGE_SERVER,
		}
		if ov, hasOverride := a.overrides[name]; hasOverride {
			ewv.Disabled = !ov
			experiments = append(experiments, ewv)
			continue
		}
		switch v := flag.GetValue().(type) {
		case *v1internal_go_proto.ListExperimentsResponse_Flag_BoolValue:
			if !v.BoolValue {
				ewv.Disabled = true
			}
		case *v1internal_go_proto.ListExperimentsResponse_Flag_StringValue:
			ewv.Payload = &codeium_common_go_proto.ExperimentWithVariant_String_{
				String_: v.StringValue,
			}
		case *v1internal_go_proto.ListExperimentsResponse_Flag_IntValue:
			ewv.Payload = &codeium_common_go_proto.ExperimentWithVariant_String_{
				String_: strconv.FormatInt(v.IntValue, 10),
			}
		case *v1internal_go_proto.ListExperimentsResponse_Flag_FloatValue:
			ewv.Payload = &codeium_common_go_proto.ExperimentWithVariant_String_{
				String_: strconv.FormatFloat(v.FloatValue, 'f', -1, 32),
			}
		case *v1internal_go_proto.ListExperimentsResponse_Flag_StringListValue:
			if v.StringListValue != nil {
				b, err := json.Marshal(v.StringListValue.Values)
				if err != nil {
					log.Errorf("Failed to marshal flag values as JSON string: %v", err)
				} else {
					ewv.Payload = &codeium_common_go_proto.ExperimentWithVariant_Json{
						Json: string(b),
					}
				}
			}
		}
		experiments = append(experiments, ewv)
	}
	for name, ov := range a.overrides {
		if seen[name] {
			continue
		}
		experiments = append(experiments, &codeium_common_go_proto.ExperimentWithVariant{
			KeyString: name,
			Source:    codeium_common_go_proto.ExperimentSource_EXPERIMENT_SOURCE_LANGUAGE_SERVER,
			Disabled:  !ov,
		})
	}
	return &codeium_common_go_proto.ExperimentConfig{
		Experiments: experiments,
	}
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelAdapter).GetExperimentIDs @0x141a2a980 pclntab_size=32 conf=high
func (a *MendelAdapter) GetExperimentIDs() []int32 {
	return a.experimentIDs
}

// MendelFactory creates MendelAdapter instances backed by a shared MendelStateCache.
type MendelFactory struct {
	snapshot *MendelStateCache
}

// orig: google3/third_party/jetski/experiments/experiments.NewMendelFactory (inlined; verified at CreateLanguageServerAndServe @0x143abb149) conf=high
func NewMendelFactory(snapshot *MendelStateCache) *MendelFactory {
	return &MendelFactory{snapshot: snapshot}
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelFactory).NewProvider @0x141a2a9a0 pclntab_size=96 conf=high
func (f *MendelFactory) NewProvider(ctx context.Context, model codeium_common_go_proto.Model) FeatureProvider {
	return NewMendelAdapter(ctx, f.snapshot, model)
}

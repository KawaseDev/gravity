package model_config

import (
	"google.golang.org/protobuf/encoding/protojson"
	v1internal_prediction_service_go_proto "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	codeium_common_go_proto "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/internal/shim/log"
)

const (
	contextWindowOptionsExperimentKey = "context-window-options"
	contextWindowVariantPrefix        = "context-window_"
	defaultContextWindowOptionName    = "Default"
)

// orig: google3/third_party/jetski/models/model_config/model_config.ModelExperiments @0x140f3d820 pclntab_size=640 conf=high
func ModelExperiments(
	details *v1internal_prediction_service_go_proto.ModelDetails,
	sharedExperiments map[string]*v1internal_prediction_service_go_proto.ModelExperiments,
) map[string]*v1internal_prediction_service_go_proto.ExperimentValue {
	merged := make(map[string]*v1internal_prediction_service_go_proto.ExperimentValue)
	for _, id := range details.GetModelExperimentIds() {
		for k, v := range sharedExperiments[id].GetExperiments() {
			merged[k] = v
		}
	}
	for k, v := range details.GetModelExperiments().GetExperiments() {
		merged[k] = v
	}
	for _, name := range details.GetIgnoreExperimentNames() {
		delete(merged, name)
	}
	return merged
}

// orig: google3/third_party/jetski/models/model_config/model_config.CheckpointVariantKey (inlined; context_window.go:39) conf=high
func CheckpointVariantKey(baseKey, variant string) string {
	return baseKey + "/" + variant
}

// orig: google3/third_party/jetski/models/model_config/model_config.ContextWindowVariant (inlined; context_window.go:45) conf=high
func ContextWindowVariant(optionName string) string {
	return contextWindowVariantPrefix + optionName
}

// orig: google3/third_party/jetski/models/model_config/model_config.ContextWindowCheckpointKey (inlined; context_window.go:51) conf=high
func ContextWindowCheckpointKey(optionName string) string {
	if optionName == "" || optionName == defaultContextWindowOptionName {
		return ""
	}
	return CheckpointVariantKey(
		codeium_common_go_proto.ExperimentKey_CASCADE_USE_EXPERIMENT_CHECKPOINTER.String(),
		ContextWindowVariant(optionName),
	)
}

// orig: google3/third_party/jetski/models/model_config/model_config.ContextWindowOptions @0x140f3daa0 pclntab_size=1248 conf=high
func ContextWindowOptions(
	experiments map[string]*v1internal_prediction_service_go_proto.ExperimentValue,
) []*codeium_common_go_proto.ContextWindowOption {
	raw := experiments[contextWindowOptionsExperimentKey].GetStringValue()
	if raw == "" {
		return nil
	}
	parsed := &codeium_common_go_proto.ContextWindowOptions{}
	if err := (protojson.UnmarshalOptions{DiscardUnknown: true}).Unmarshal([]byte(raw), parsed); err != nil {
		log.Warningf("Ignoring unparsable %s experiment: %v", contextWindowOptionsExperimentKey, err)
		return nil
	}
	var valid []*codeium_common_go_proto.ContextWindowOption
	for _, opt := range parsed.GetOptions() {
		key := ContextWindowCheckpointKey(opt.GetName())
		if key == "" || experiments[key].GetStringValue() == "" {
			continue
		}
		valid = append(valid, opt)
	}
	return valid
}

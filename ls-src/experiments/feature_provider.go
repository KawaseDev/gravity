// Package experiments provides feature flag evaluation and Mendel experiment state caching.
package experiments

import (
	"context"

	"google.golang.org/protobuf/reflect/protoreflect"

	codeium_common_go_proto "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
)

// FeatureProvider evaluates Mendel/experiment flags for a resolved model context.
type FeatureProvider interface {
	GetBool(name string) (bool, bool)
	GetExperimentConfig() *codeium_common_go_proto.ExperimentConfig
	GetExperimentIDs() []int32
	GetInt(name string) (int64, bool)
	GetProto(name string, msg protoreflect.ProtoMessage) (bool, error)
	GetString(name string) (string, bool)
	GetStringList(name string) ([]string, bool)
	IsEnabled(name string) bool
}

// FeatureProviderFactory creates model-scoped FeatureProvider snapshots.
type FeatureProviderFactory interface {
	NewProvider(ctx context.Context, model codeium_common_go_proto.Model) FeatureProvider
}

// NoOpFeatureProvider is a FeatureProvider that reports every flag as unset/disabled.
type NoOpFeatureProvider struct{}

// orig: google3/third_party/jetski/experiments/experiments.(*NoOpFeatureProvider).IsEnabled @0x141a29780 pclntab_size=32 conf=high
func (*NoOpFeatureProvider) IsEnabled(string) bool {
	return false
}

// orig: google3/third_party/jetski/experiments/experiments.(*NoOpFeatureProvider).GetBool @0x141a297a0 pclntab_size=32 conf=high
func (*NoOpFeatureProvider) GetBool(string) (bool, bool) {
	return false, false
}

// orig: google3/third_party/jetski/experiments/experiments.(*NoOpFeatureProvider).GetProto @0x141a297c0 pclntab_size=32 conf=high
func (*NoOpFeatureProvider) GetProto(string, protoreflect.ProtoMessage) (bool, error) {
	return false, nil
}

// orig: google3/third_party/jetski/experiments/experiments.(*NoOpFeatureProvider).GetString @0x141a297e0 pclntab_size=32 conf=high
func (*NoOpFeatureProvider) GetString(string) (string, bool) {
	return "", false
}

// orig: google3/third_party/jetski/experiments/experiments.(*NoOpFeatureProvider).GetInt @0x141a29800 pclntab_size=32 conf=high
func (*NoOpFeatureProvider) GetInt(string) (int64, bool) {
	return 0, false
}

// orig: google3/third_party/jetski/experiments/experiments.(*NoOpFeatureProvider).GetStringList @0x141a29820 pclntab_size=32 conf=high
func (*NoOpFeatureProvider) GetStringList(string) ([]string, bool) {
	return nil, false
}

// orig: google3/third_party/jetski/experiments/experiments.(*NoOpFeatureProvider).GetExperimentConfig @0x141a29840 pclntab_size=32 conf=high
func (*NoOpFeatureProvider) GetExperimentConfig() *codeium_common_go_proto.ExperimentConfig {
	return nil
}

// orig: google3/third_party/jetski/experiments/experiments.(*NoOpFeatureProvider).GetExperimentIDs @0x141a29860 pclntab_size=32 conf=high
func (*NoOpFeatureProvider) GetExperimentIDs() []int32 {
	return nil
}

// orig: google3/third_party/jetski/experiments/experiments.IsLoaded @0x141a29880 pclntab_size=224 conf=high
func IsLoaded(provider interface{ IsEnabled(string) bool }) bool {
	if provider == nil {
		return false
	}
	switch p := provider.(type) {
	case *NoOpFeatureProvider:
		return false
	case interface{ Loaded() bool }:
		return p.Loaded()
	default:
		return true
	}
}

// NoOpFeatureProviderFactory always returns a NoOpFeatureProvider.
type NoOpFeatureProviderFactory struct{}

// orig: google3/third_party/jetski/experiments/experiments.(*NoOpFeatureProviderFactory).NewProvider @0x141a29960 pclntab_size=32 conf=high
func (*NoOpFeatureProviderFactory) NewProvider(context.Context, codeium_common_go_proto.Model) FeatureProvider {
	return &NoOpFeatureProvider{}
}

// Package metadata_provider maintains the process-wide client Metadata singleton
// and exposes product identity and version string helpers.
package metadata_provider

import (
	"fmt"
	"runtime"
	"strings"
	"sync"

	"google.golang.org/protobuf/proto"

	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/internal/shim/log"
)

// MetadataProvider holds the mutex-protected client metadata singleton.
// Layout verified in typedump: size=32 (mu sync.RWMutex @ +0x00, metadata *Metadata @ +0x18).
type MetadataProvider struct {
	mu       sync.RWMutex
	metadata *commonpb.Metadata
}

var (
	// instance is the singleton *MetadataProvider (original .bss global @ 0x14c8676c0).
	instance *MetadataProvider
	// once guards one-time initialization of instance (original .bss global @ 0x14c8d6b70).
	once sync.Once
)

// newMetadataProvider constructs a MetadataProvider and stamps OS/architecture
// using runtime.GOOS and runtime.GOARCH.
// Inlined into Initialize.func1 (@0x140ebe400, pclntab_size=224) in the original binary.
func newMetadataProvider(metadata *commonpb.Metadata) *MetadataProvider {
	if metadata != nil {
		metadata.Os = runtime.GOOS
		metadata.Hardware = runtime.GOARCH
	}
	return &MetadataProvider{
		metadata: metadata,
	}
}

// orig: google3/third_party/jetski/language_server/metadata_provider/metadata_provider.Initialize @0x140ebde40 pclntab_size=160 conf=high
func Initialize(metadata *commonpb.Metadata) {
	if metadata == nil || proto.Equal(metadata, &commonpb.Metadata{}) {
		panic("metadata cannot be empty")
	}
	once.Do(func() {
		instance = newMetadataProvider(metadata)
	})
}

// orig: google3/third_party/jetski/language_server/metadata_provider/metadata_provider.updateMetadata @0x140ebdee0 pclntab_size=320 conf=high
func updateMetadata(updateFn func(*commonpb.Metadata)) {
	if instance == nil {
		return
	}
	instance.mu.Lock()
	defer instance.mu.Unlock()
	if instance.metadata == nil {
		return
	}
	updated := proto.Clone(instance.metadata).(*commonpb.Metadata)
	updateFn(updated)
	instance.metadata = updated
}

// orig: google3/third_party/jetski/language_server/metadata_provider/metadata_provider.GetMetadata @0x140ebe020 pclntab_size=224 conf=high
func GetMetadata() *commonpb.Metadata {
	if instance == nil {
		panic("MetadataProvider must be initialized first!")
	}
	instance.mu.RLock()
	defer instance.mu.RUnlock()
	return instance.metadata
}

// orig: google3/third_party/jetski/language_server/metadata_provider/metadata_provider.SafeGetMetadata @0x140ebe100 pclntab_size=192 conf=high
func SafeGetMetadata() *commonpb.Metadata {
	if instance == nil {
		return nil
	}
	instance.mu.RLock()
	defer instance.mu.RUnlock()
	return instance.metadata
}

// orig: google3/third_party/jetski/language_server/metadata_provider/metadata_provider.IsAntigravity @0x140ebe1c0 pclntab_size=96 conf=high
func IsAntigravity() bool {
	metadata := SafeGetMetadata()
	if metadata == nil {
		return false
	}
	return strings.Contains(strings.ToLower(metadata.GetIdeName()), "antigravity")
}

// orig: google3/third_party/jetski/language_server/metadata_provider/metadata_provider.GetVersionString @0x140ebe220 pclntab_size=480 conf=high
func GetVersionString() string {
	metadata := SafeGetMetadata()
	if metadata == nil {
		return ""
	}
	ideVersion := metadata.GetIdeVersion()
	productName := metadata.GetProductName()
	version, err := parseIdeVersion(productName, ideVersion, metadata.GetExtensionVersion())
	if err != nil {
		log.Warningf("Failed to parse IDE version: %v", err)
		version = ideVersion
	}
	if productName != "" {
		return fmt.Sprintf("%s-%s", productName, version)
	}
	return version
}

// SetUserTierID updates metadata.UserTierId via copy-on-write updateMetadata.
// Inlined into callers in original binary (closure SetUserTierID.func1 @ 0x142dba240, size 64).
func SetUserTierID(userTierID string) {
	updateMetadata(func(m *commonpb.Metadata) {
		m.UserTierId = userTierID
	})
}

// UpdateIDEIdentity updates IDE/extension name and version via copy-on-write updateMetadata.
func UpdateIDEIdentity(ideName, ideVersion string) {
	updateMetadata(func(m *commonpb.Metadata) {
		if ideName != "" {
			m.IdeName = ideName
			m.ExtensionName = ideName
		}
		if ideVersion != "" {
			m.IdeVersion = ideVersion
			m.ExtensionVersion = ideVersion
		}
	})
}

// SetRegionCode updates metadata.RegionCode via copy-on-write updateMetadata.
// Inlined into callers in original binary (closure SetRegionCode.func1 @ 0x142dba4c0, size 64).
func SetRegionCode(regionCode string) {
	updateMetadata(func(m *commonpb.Metadata) {
		m.RegionCode = regionCode
	})
}

// SetUserTags updates metadata.UserTags via copy-on-write updateMetadata.
// Inlined into callers in original binary (closure SetUserTags.func1 @ 0x142dba500, size 64).
func SetUserTags(userTags []string) {
	updateMetadata(func(m *commonpb.Metadata) {
		m.UserTags = userTags
	})
}

// SetExperimentConfig updates metadata.ExperimentConfig via copy-on-write updateMetadata.
// Inlined into callers in original binary (closure SetExperimentConfig.func1 @ 0x143adda80, size 64).
func SetExperimentConfig(experimentConfig *commonpb.ExperimentConfig) {
	updateMetadata(func(m *commonpb.Metadata) {
		m.ExperimentConfig = experimentConfig
	})
}

// SetEnabledLabsFeatures updates metadata.EnabledLabsFeatures via copy-on-write updateMetadata.
// Inlined into callers in original binary (closure SetEnabledLabsFeatures.func1 @ 0x143addac0, size 64).
func SetEnabledLabsFeatures(features []string) {
	updateMetadata(func(m *commonpb.Metadata) {
		m.EnabledLabsFeatures = features
	})
}

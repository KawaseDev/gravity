package metadata_provider

import (
	"runtime"
	"sync"
	"testing"

	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
)

func resetForTest() {
	instance = nil
	once = sync.Once{}
}

func TestUninitialized(t *testing.T) {
	resetForTest()
	if got := SafeGetMetadata(); got != nil {
		t.Fatalf("SafeGetMetadata() = %v, want nil", got)
	}
	if IsAntigravity() {
		t.Fatalf("IsAntigravity() = true, want false")
	}
	if got := GetVersionString(); got != "" {
		t.Fatalf("GetVersionString() = %q, want empty", got)
	}
	// updateMetadata before init must be a no-op.
	SetUserTierID("tier-1")

	defer func() {
		r := recover()
		if r != "MetadataProvider must be initialized first!" {
			t.Fatalf("GetMetadata() panic = %v, want %q", r, "MetadataProvider must be initialized first!")
		}
	}()
	_ = GetMetadata()
}

func TestInitializeValidation(t *testing.T) {
	for _, tc := range []struct {
		name string
		md   *commonpb.Metadata
	}{
		{"nil", nil},
		{"empty", &commonpb.Metadata{}},
	} {
		t.Run(tc.name, func(t *testing.T) {
			resetForTest()
			defer func() {
				r := recover()
				if r != "metadata cannot be empty" {
					t.Fatalf("Initialize(%s) panic = %v, want %q", tc.name, r, "metadata cannot be empty")
				}
			}()
			Initialize(tc.md)
		})
	}
}

func TestInitializeOnceAndOSArchStamp(t *testing.T) {
	resetForTest()
	md1 := &commonpb.Metadata{IdeName: "Antigravity"}
	Initialize(md1)

	got := GetMetadata()
	if got.GetOs() != runtime.GOOS || got.GetHardware() != runtime.GOARCH {
		t.Fatalf("OS/Hardware = %q/%q, want %q/%q", got.GetOs(), got.GetHardware(), runtime.GOOS, runtime.GOARCH)
	}
	if !IsAntigravity() {
		t.Fatalf("IsAntigravity() = false, want true")
	}

	// Second Initialize is ignored by sync.Once.
	Initialize(&commonpb.Metadata{IdeName: "vscode"})
	if GetMetadata().GetIdeName() != "Antigravity" {
		t.Fatalf("second Initialize overwrote IdeName: %q", GetMetadata().GetIdeName())
	}
}

func TestSettersCopyOnWrite(t *testing.T) {
	resetForTest()
	Initialize(&commonpb.Metadata{IdeName: "antigravity"})
	before := GetMetadata()

	SetUserTierID("pro")
	SetRegionCode("US")
	SetUserTags([]string{"alpha", "beta"})
	SetEnabledLabsFeatures([]string{"feat1"})
	expCfg := &commonpb.ExperimentConfig{}
	SetExperimentConfig(expCfg)

	after := GetMetadata()
	if before == after {
		t.Fatalf("expected copy-on-write to produce a new *Metadata pointer")
	}
	if before.GetUserTierId() != "" {
		t.Fatalf("old snapshot was mutated in place: UserTierId=%q", before.GetUserTierId())
	}
	if after.GetUserTierId() != "pro" || after.GetRegionCode() != "US" {
		t.Fatalf("unexpected tier/region: %q/%q", after.GetUserTierId(), after.GetRegionCode())
	}
	if len(after.GetUserTags()) != 2 || after.GetUserTags()[0] != "alpha" {
		t.Fatalf("unexpected UserTags: %v", after.GetUserTags())
	}
	if len(after.GetEnabledLabsFeatures()) != 1 || after.GetEnabledLabsFeatures()[0] != "feat1" {
		t.Fatalf("unexpected EnabledLabsFeatures: %v", after.GetEnabledLabsFeatures())
	}
	if after.GetExperimentConfig() == nil {
		t.Fatalf("expected ExperimentConfig to be set")
	}
}

func TestGetVersionString(t *testing.T) {
	tests := []struct {
		name string
		md   *commonpb.Metadata
		want string
	}{
		{
			name: "product_and_semver",
			md:   &commonpb.Metadata{ProductName: "antigravity", IdeVersion: "1.11.0"},
			want: "antigravity-1.11.0",
		},
		{
			name: "no_product",
			md:   &commonpb.Metadata{IdeVersion: "Visual Studio Code 1.95.2-insider.1+abc"},
			want: "1.95.2-insider.1+abc",
		},
		{
			name: "jetbrains_odd_minor_normalized",
			md:   &commonpb.Metadata{ProductName: "IDE", IdeVersion: "1.3.4"},
			want: "IDE-1.2.4",
		},
		{
			name: "jetbrains_fallback_to_ext_version",
			md:   &commonpb.Metadata{ProductName: "ide", IdeVersion: "2024.3", ExtensionVersion: "1.5.2"},
			want: "ide-1.4.2",
		},
		{
			name: "cli_unparseable_passthrough",
			md:   &commonpb.Metadata{ProductName: "cli", IdeVersion: "dev-build"},
			want: "cli-dev-build",
		},
		{
			name: "unparseable_fallback",
			md:   &commonpb.Metadata{ProductName: "antigravity", IdeVersion: "custom"},
			want: "antigravity-custom",
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			resetForTest()
			Initialize(tc.md)
			if got := GetVersionString(); got != tc.want {
				t.Fatalf("GetVersionString() = %q, want %q", got, tc.want)
			}
		})
	}
}

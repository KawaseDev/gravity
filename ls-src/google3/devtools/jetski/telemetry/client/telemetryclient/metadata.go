package telemetryclient

import (
	"fmt"
	"math"
	"runtime"
	"strconv"
	"strings"
	"time"

	"google.golang.org/protobuf/proto"

	jetskiextpb "lsrestored/gen/devtools/jetski/telemetry/extensions/jetski_telemetry_extensions_go_proto"
	telemetrypb "lsrestored/gen/devtools/jetski/telemetry/telemetry_go_proto"
	antigravityextpb "lsrestored/gen/logs/proto/wireless/performance/mobile/desktop/antigravity_extension_go_proto"
	desktopextpb "lsrestored/gen/logs/proto/wireless/performance/mobile/desktop/extension_metric_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	"lsrestored/language_server/metadata_provider"
)

const clientEventTimeMsKey = "client_event_time_ms"

// ideVersion returns the current IDE version from metadata_provider, or "unknown".
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.ideVersion @0x1436a7920 pclntab_size=96 conf=high
func ideVersion() string {
	if v := metadata_provider.SafeGetMetadata().GetIdeVersion(); v != "" {
		return v
	}
	return "unknown"
}

// actualIDEName derives the canonical IDE identity string from Metadata.
// If ProductName is non-empty and differs from IdeName, returns "<IdeName>-<ProductName>";
// otherwise returns IdeName if non-empty, or "unknown".
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.actualIDEName @0x1436a7980 pclntab_size=288 conf=high
func actualIDEName(md *commonpb.Metadata) string {
	ideName := md.GetIdeName()
	productName := md.GetProductName()
	if productName != "" && productName != ideName {
		return fmt.Sprintf("%s-%s", ideName, productName)
	}
	if ideName != "" {
		return ideName
	}
	return "unknown"
}

// antigravityClientType mirrors google3/devtools/jetski/telemetry/antigravityext.ClientType (@0x143675480, pclntab_size=512).
// Kept local here because devtools/jetski/telemetry/antigravityext is not a separate restored package yet.
func antigravityClientType(ideName string) antigravityextpb.AntigravityExtension_ClientType {
	lower := strings.ToLower(ideName)
	if strings.Contains(lower, "hub") {
		if strings.Contains(lower, "jetski") || strings.Contains(lower, "antigravity") {
			return antigravityextpb.AntigravityExtension_HUB
		}
		return antigravityextpb.AntigravityExtension_CLIENT_TYPE_UNSPECIFIED
	}
	if strings.Contains(lower, "cli") {
		if strings.Contains(lower, "jetski") || strings.Contains(lower, "antigravity") || strings.Contains(lower, "skydeck") {
			return antigravityextpb.AntigravityExtension_CLI
		}
		return antigravityextpb.AntigravityExtension_CLIENT_TYPE_UNSPECIFIED
	}
	if strings.Contains(lower, "sdk") {
		return antigravityextpb.AntigravityExtension_SDK
	}
	if (strings.Contains(lower, "jetski") || strings.Contains(lower, "antigravity")) &&
		!strings.Contains(lower, "worker") && !strings.Contains(lower, "orchestrator") {
		return antigravityextpb.AntigravityExtension_IDE
	}
	return antigravityextpb.AntigravityExtension_CLIENT_TYPE_UNSPECIFIED
}

// antigravityUserTier mirrors google3/devtools/jetski/telemetry/antigravityext.UserTier (@0x143675680, pclntab_size=128).
// Kept local here because devtools/jetski/telemetry/antigravityext is not a separate restored package yet.
func antigravityUserTier(userTierID string) antigravityextpb.AntigravityExtension_UserTier {
	key := strings.ToUpper(strings.ReplaceAll(userTierID, "-", "_"))
	if v, ok := antigravityextpb.AntigravityExtension_UserTier_value[key]; ok {
		return antigravityextpb.AntigravityExtension_UserTier(v)
	}
	return antigravityextpb.AntigravityExtension_USER_TIER_UNSPECIFIED
}

// PrimesMetricExtension constructs the desktop Primes MetricExtension populated
// from the current process metadata_provider singleton.
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.PrimesMetricExtension @0x1436a7aa0 pclntab_size=64 conf=high
func PrimesMetricExtension() *desktopextpb.MetricExtension {
	return primesMetricExtension(metadata_provider.SafeGetMetadata())
}

// primesMetricExtension builds a desktop Primes MetricExtension with the
// desktop_antigravity_extension carrying client_type (and user_tier if present).
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.primesMetricExtension @0x1436a7ae0 pclntab_size=352 conf=high
func primesMetricExtension(md *commonpb.Metadata) *desktopextpb.MetricExtension {
	agExt := &antigravityextpb.AntigravityExtension{
		ClientType: antigravityClientType(actualIDEName(md)).Enum(),
	}
	if tierID := md.GetUserTierId(); tierID != "" {
		agExt.UserTier = antigravityUserTier(tierID).Enum()
	}
	me := &desktopextpb.MetricExtension{}
	proto.SetExtension(me, antigravityextpb.E_DesktopAntigravityExtension, agExt)
	return me
}

// setMetadataFields stamps client identity and environment metadata from md and
// runtime.GOOS / runtime.GOARCH onto ext.
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.setMetadataFields @0x1436a8320 pclntab_size=1152 conf=high
func setMetadataFields(ext *telemetrypb.JetskiTelemetryExtension, md *commonpb.Metadata) {
	if md == nil {
		return
	}
	ext.IdeName = proto.String(md.IdeName)
	ext.IdeVersion = proto.String(md.IdeVersion)
	ext.UserTierId = proto.String(md.UserTierId)
	ext.UserTags = md.UserTags
	ext.EnabledLabsFeatures = md.EnabledLabsFeatures
	ext.ExperimentConfig = md.ExperimentConfig
	ext.Os = proto.String(runtime.GOOS)
	ext.Arch = proto.String(runtime.GOARCH)
	ext.RegionCode = proto.String(md.RegionCode)
	ext.ProductName = proto.String(md.ProductName)
}

// parseIntValue parses s as a base-10 int64; if that fails, parses s as a finite
// float64 within [float64(math.MinInt64), float64(math.MaxInt64)] and returns the
// rounded int64 value. Returns nil if s cannot be parsed or is out of range.
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.parseIntValue @0x1436a8ca0 pclntab_size=448 conf=high
func parseIntValue(s string) *int64 {
	if i, err := strconv.ParseInt(s, 10, 64); err == nil {
		return &i
	}
	f, err := strconv.ParseFloat(s, 64)
	if err != nil {
		return nil
	}
	if math.IsNaN(f) || math.IsInf(f, 0) {
		return nil
	}
	if f < float64(math.MinInt64) || f > float64(math.MaxInt64) {
		return nil
	}
	rounded := int64(math.Round(f))
	return &rounded
}

// buildExtraMetadata converts a string key/value map to ExtraMetadata entries,
// populating IntValue via parseIntValue whenever the value is numeric.
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.buildExtraMetadata @0x1436a8e60 pclntab_size=640 conf=high
func buildExtraMetadata(extra map[string]string) []*jetskiextpb.ExtraMetadata {
	if extra == nil {
		return nil
	}
	res := make([]*jetskiextpb.ExtraMetadata, 0, len(extra))
	for k, v := range extra {
		res = append(res, &jetskiextpb.ExtraMetadata{
			Key:      proto.String(k),
			Value:    proto.String(v),
			IntValue: parseIntValue(v),
		})
	}
	return res
}

// buildSensitiveExtraMetadata converts a string key/value map to
// SensitiveExtraMetadata entries, populating IntValue via parseIntValue.
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.buildSensitiveExtraMetadata @0x1436a90e0 pclntab_size=640 conf=high
func buildSensitiveExtraMetadata(extra map[string]string) []*jetskiextpb.SensitiveExtraMetadata {
	if extra == nil {
		return nil
	}
	res := make([]*jetskiextpb.SensitiveExtraMetadata, 0, len(extra))
	for k, v := range extra {
		res = append(res, &jetskiextpb.SensitiveExtraMetadata{
			Key:      proto.String(k),
			Value:    proto.String(v),
			IntValue: parseIntValue(v),
		})
	}
	return res
}

// stampClientEventTime appends a "client_event_time_ms" ExtraMetadata entry to
// an AnalyticsEventMetadata payload if not already present.
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.stampClientEventTime @0x1436b0e60 pclntab_size=832 conf=high
func stampClientEventTime(ext *telemetrypb.JetskiTelemetryExtension, t time.Time) {
	aem := ext.GetAnalyticsEventMetadata()
	if aem == nil {
		return
	}
	for _, item := range aem.GetExtra() {
		if item.GetKey() == clientEventTimeMsKey {
			return
		}
	}
	tsStr := strconv.FormatInt(t.UnixMilli(), 10)
	aem.Extra = append(aem.Extra, &jetskiextpb.ExtraMetadata{
		Key:      proto.String(clientEventTimeMsKey),
		Value:    proto.String(tsStr),
		IntValue: parseIntValue(tsStr),
	})
}

// payloadIsOptedOut reports whether ext carries a payload whose SensitivityLevel
// is SENSITIVITY_LEVEL_REDACTED (2) or higher (i.e. REDACTED or RESTRICTED).
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.payloadIsOptedOut @0x1436b1220 pclntab_size=352 conf=high
func payloadIsOptedOut(ext *telemetrypb.JetskiTelemetryExtension) bool {
	if ext == nil {
		return false
	}
	switch p := ext.Payload.(type) {
	case *telemetrypb.JetskiTelemetryExtension_CortexTrajectory:
		return p.CortexTrajectory.GetTrajectoryMetadata().GetSensitivityLevel() >= cortexpb.SensitivityLevel_SENSITIVITY_LEVEL_REDACTED
	case *telemetrypb.JetskiTelemetryExtension_CortexTrajectoryStep:
		return p.CortexTrajectoryStep.GetStep().GetMetadata().GetSensitivityLevel() >= cortexpb.SensitivityLevel_SENSITIVITY_LEVEL_REDACTED
	case *telemetrypb.JetskiTelemetryExtension_CortexGeneratorMetadata:
		return p.CortexGeneratorMetadata.GetGeneratorMetadata().GetSensitivityLevel() >= cortexpb.SensitivityLevel_SENSITIVITY_LEVEL_REDACTED
	case *telemetrypb.JetskiTelemetryExtension_CortexExecutionMetadata:
		return p.CortexExecutionMetadata.GetExecutorMetadata().GetSensitivityLevel() >= cortexpb.SensitivityLevel_SENSITIVITY_LEVEL_REDACTED
	case *telemetrypb.JetskiTelemetryExtension_StateInitializationData:
		return p.StateInitializationData.GetStateInitializationData().GetSensitivityLevel() >= cortexpb.SensitivityLevel_SENSITIVITY_LEVEL_REDACTED
	default:
		return false
	}
}

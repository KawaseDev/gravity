package cel

import (
	"strings"

	antigravity_extension_go_proto "lsrestored/gen/logs/proto/wireless/performance/mobile/desktop/antigravity_extension_go_proto"
	"lsrestored/internal/shim/log"
)

// Local adapters for sibling packages not yet restored in ls-src:
//   - google3/wireless/android/play/playlog/go/g3syslog (*G3Syslog)
//   - google3/devtools/jetski/telemetry/antigravityext/antigravityext (ClientType, UserTier)

type g3Syslog struct{}

// Matches google3/wireless/android/play/playlog/go/g3syslog.(*G3Syslog).Fatal @0x143675700.
func (*g3Syslog) Fatal(args ...interface{}) {
	log.Fatal(args...)
}

// Matches google3/wireless/android/play/playlog/go/g3syslog.(*G3Syslog).Error @0x1436757c0.
func (*g3Syslog) Error(args ...interface{}) {
	log.Error(args...)
}

// Matches google3/wireless/android/play/playlog/go/g3syslog.(*G3Syslog).Verbose @0x143675880.
func (*g3Syslog) Verbose(args ...interface{}) {
	log.V(2).Info(args...)
}

// Matches google3/devtools/jetski/telemetry/antigravityext/antigravityext.ClientType @0x143675480.
func clientTypeFromIDEName(ideName string) antigravity_extension_go_proto.AntigravityExtension_ClientType {
	lower := strings.ToLower(ideName)
	if strings.Contains(lower, "hub") {
		if strings.Contains(lower, "jetski") || strings.Contains(lower, "antigravity") {
			return antigravity_extension_go_proto.AntigravityExtension_HUB
		}
		return antigravity_extension_go_proto.AntigravityExtension_CLIENT_TYPE_UNSPECIFIED
	}
	if strings.Contains(lower, "cli") {
		if strings.Contains(lower, "jetski") || strings.Contains(lower, "antigravity") || strings.Contains(lower, "skydeck") {
			return antigravity_extension_go_proto.AntigravityExtension_CLI
		}
		return antigravity_extension_go_proto.AntigravityExtension_CLIENT_TYPE_UNSPECIFIED
	}
	if strings.Contains(lower, "sdk") {
		return antigravity_extension_go_proto.AntigravityExtension_SDK
	}
	if (strings.Contains(lower, "jetski") || strings.Contains(lower, "antigravity")) &&
		!strings.Contains(lower, "worker") &&
		!strings.Contains(lower, "orchestrator") {
		return antigravity_extension_go_proto.AntigravityExtension_IDE
	}
	return antigravity_extension_go_proto.AntigravityExtension_CLIENT_TYPE_UNSPECIFIED
}

// Matches google3/devtools/jetski/telemetry/antigravityext/antigravityext.UserTier @0x143675680.
func userTierFromID(tierID string) antigravity_extension_go_proto.AntigravityExtension_UserTier {
	normalized := strings.ToUpper(strings.ReplaceAll(tierID, "-", "_"))
	if v, ok := antigravity_extension_go_proto.AntigravityExtension_UserTier_value[normalized]; ok {
		return antigravity_extension_go_proto.AntigravityExtension_UserTier(v)
	}
	return antigravity_extension_go_proto.AntigravityExtension_USER_TIER_UNSPECIFIED
}

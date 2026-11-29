package codeassistclient

import (
	"context"
	"fmt"
	"runtime"
	"strconv"
	"strings"

	"lsrestored/internal/shim/buildinfo"
	"lsrestored/language_server/hostclientidentity"
	"lsrestored/language_server/metadata_provider"
)

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.clientSubclient @0x142d42260 pclntab_size=288 conf=high
func clientSubclient() string {
	candidates := [2]string{
		SubclientType,
		metadata_provider.SafeGetMetadata().GetProductName(),
	}
	var raw string
	for _, c := range candidates {
		if c != "" {
			raw = c
			break
		}
	}
	switch s := strings.ToLower(strings.TrimSpace(raw)); s {
	case "acp":
		return "sdk"
	case "cli", "hub", "ide", "sdk":
		return s
	default:
		return "ide"
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.SetUserAgentNameOverride @0x142d53be0 pclntab_size=192 conf=high
func SetUserAgentNameOverride(name string) {
	if name == "" {
		userAgentNameOverride.Store(nil)
		return
	}
	s := name
	userAgentNameOverride.Store(&s)
}

// getUserAgentNameOverride returns the active UA product override or "antigravity".
// Inlined into userAgent and GetUserAgentName implementations.
func getUserAgentNameOverride() string {
	if p := userAgentNameOverride.Load(); p != nil && *p != "" {
		return *p
	}
	return "antigravity"
}

// GetUserAgentNameOverride exposes the current user-agent name override for sibling packages
// (e.g., gateway.(*AuthProvider).GetUserAgentName).
func GetUserAgentNameOverride() string {
	return getUserAgentNameOverride()
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*HostAuthProvider).GetUserAgentName @0x142d56280 pclntab_size=64 conf=high
func (*HostAuthProvider) GetUserAgentName() string {
	return getUserAgentNameOverride()
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StandaloneAuthProvider).GetUserAgentName @0x142d56c40 pclntab_size=64 conf=high
func (*StandaloneAuthProvider) GetUserAgentName() string {
	return getUserAgentNameOverride()
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CLIAuthProvider).GetUserAgentName @0x142d594a0 pclntab_size=64 conf=high
func (*CLIAuthProvider) GetUserAgentName() string {
	return getUserAgentNameOverride()
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*AntigravityHubAuthProvider).GetUserAgentName @0x142d5e0e0 pclntab_size=64 conf=high
func (*AntigravityHubAuthProvider) GetUserAgentName() string {
	return getUserAgentNameOverride()
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StubbyAuthProvider).GetUserAgentName @0x142d5f100 pclntab_size=32 conf=high
func (*StubbyAuthProvider) GetUserAgentName() string {
	return "antigravity"
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*GeminiAPIKeyAuthProvider).GetUserAgentName @0x142d75b00 pclntab_size=64 conf=high
func (*GeminiAPIKeyAuthProvider) GetUserAgentName() string {
	return getUserAgentNameOverride()
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).userAgent @0x142d7c6c0 pclntab_size=192 conf=high
func (c *CodeAssistClient) userAgent(ctx context.Context) string {
	return userAgent(ctx, c.AuthProvider.GetUserAgentName(), c.AuthProvider.GetAuthMethod(), c.telemetryLocked.Load())
}

// UserAgent builds the outbound User-Agent header string (exported wrapper for sibling packages
// such as gateway; inlined into gateway.(*AuthProvider).SetHTTPHeaders @0x1439962c0).
func UserAgent(ctx context.Context, uaName, authMethod string, dataCollectionOptOut bool) string {
	return userAgent(ctx, uaName, authMethod, dataCollectionOptOut)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.userAgent @0x142d7c780 pclntab_size=4032 conf=high
func userAgent(ctx context.Context, uaName, authMethod string, dataCollectionOptOut bool) string {
	if uaName == "" {
		uaName = getUserAgentNameOverride()
	}

	ideVersion := metadata_provider.SafeGetMetadata().GetIdeVersion()
	subclient := SubclientType

	parts := []string{
		"aidev_client",
		fmt.Sprintf("os_type=%s", runtime.GOOS),
		fmt.Sprintf("arch=%s", runtime.GOARCH),
	}

	cl := buildCLOverride
	if cl == 0 {
		cl, _ = strconv.Atoi(buildinfo.BuildChangelist)
	}
	if cl > 0 {
		parts = append(parts, fmt.Sprintf("cl=%d", cl))
	}
	if authMethod != "" {
		parts = append(parts, fmt.Sprintf("auth_method=%s", authMethod))
	}
	if dataCollectionOptOut {
		parts = append(parts, "datacollection_opt_in=false")
	}

	hostPath := HostPath
	proxyClient := ProxyClient
	var purpose string

	if ctx != nil {
		if id, ok := hostclientidentity.FromContext(ctx); ok {
			if subclient == "hub" && hubProxyHostClients[id.App] {
				if proxyClient == "" {
					if ideVersion != "" {
						proxyClient = fmt.Sprintf("%s/%s/%s", uaName, subclient, ideVersion)
					} else {
						proxyClient = fmt.Sprintf("%s/%s", uaName, subclient)
					}
				}
				subclient = id.App
				if id.IDEVersion != "" && id.IDEVersion != "unknown" {
					hostPath = fmt.Sprintf("%s/%s", id.App, id.IDEVersion)
				} else {
					hostPath = id.App
				}
			} else {
				hostPath = id.String()
			}
		}
		purpose, _ = ctx.Value(requestPurposeKey{}).(string)
	}

	if hostPath != "" {
		parts = append(parts, fmt.Sprintf("host_path=%s", hostPath))
	}
	if proxyClient != "" {
		parts = append(parts, fmt.Sprintf("proxy_client=%s", proxyClient))
	}
	if purpose != "" {
		parts = append(parts, fmt.Sprintf("purpose=%s", purpose))
	}

	details := strings.Join(parts, "; ")
	if subclient != "" {
		return fmt.Sprintf("%s/%s/%s (%s)", uaName, subclient, ideVersion, details)
	}
	return fmt.Sprintf("%s/%s (%s)", uaName, ideVersion, details)
}

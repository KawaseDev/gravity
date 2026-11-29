// Package gateway restores google3/third_party/jetski/gateway/gateway:
// enterprise LLM gateway HTTP transport (CA pool, proxy, mTLS scoping),
// AuthProvider implementation, and 4-tier model catalog discovery.
package gateway

import (
	"crypto/tls"
	"fmt"
	"net/textproto"
	"net/url"
	"strings"

	"lsrestored/admin_controls/admincontrols"
	v1internal_prediction_service_go_proto "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/code_assist_client/codeassistclient"
	"lsrestored/models/geminimodels"
)

// Type aliases to canonical restored sibling packages so *gateway.AuthProvider
// directly implements codeassistclient.AuthProvider and consumes *admincontrols.AdminSettings.
type (
	AdminSettings     = admincontrols.AdminSettings
	ProxyConfig       = admincontrols.ProxyConfig
	GatewayConfig     = admincontrols.GatewayConfig
	ModelsConfig      = admincontrols.ModelsConfig
	ModelEntry        = admincontrols.ModelEntry
	TieredModelConfig = admincontrols.TieredModelConfig
	AuthMode          = codeassistclient.AuthMode
	Entitlement       = codeassistclient.Entitlement
)

// AuthModeGateway is the gateway auth mode returned by (*AuthProvider).ResolveAuthMode.
const AuthModeGateway AuthMode = codeassistclient.AuthModeGateway

// SetUserAgentNameOverride delegates to codeassistclient.SetUserAgentNameOverride (@0x142d53be0).
func SetUserAgentNameOverride(name string) {
	codeassistclient.SetUserAgentNameOverride(name)
}

func defaultUserAgentName() string {
	if s := codeassistclient.GetUserAgentNameOverride(); s != "" {
		return s
	}
	return "antigravity"
}

// Replaceable hooks for external sibling package helpers called by gateway.
// Each default matches the observed binary behavior or provides a safe minimal
// implementation until the owning package is restored and wired.
var (
	// CanonicalModelIDFn mirrors admincontrols.CanonicalModelID (@0x141b19c40).
	CanonicalModelIDFn = func(modelID string) string {
		return strings.TrimPrefix(strings.TrimSpace(modelID), "models/")
	}

	// NormalizeGatewayBaseURLFn mirrors admincontrols.NormalizeGatewayBaseURL (@0x141b20c20).
	NormalizeGatewayBaseURLFn = func(raw string) string {
		trimmed := strings.TrimRight(strings.TrimSpace(raw), "/")
		u, err := url.Parse(trimmed)
		if err != nil || u.Host == "" || u.RawQuery != "" || u.Fragment != "" {
			return trimmed
		}
		if strings.HasSuffix(u.EscapedPath(), "/v1beta") {
			trimmed = strings.TrimSuffix(trimmed, "/v1beta")
			return strings.TrimRight(trimmed, "/")
		}
		return trimmed
	}

	// LoadGatewayClientCertificateFn mirrors admincontrols.LoadGatewayClientCertificate (@0x141b21520).
	LoadGatewayClientCertificateFn = func(certPath, keyPath string) (tls.Certificate, error) {
		certPath = strings.TrimSpace(certPath)
		keyPath = strings.TrimSpace(keyPath)
		if certPath == "" || keyPath == "" {
			return tls.Certificate{}, fmt.Errorf("gateway clientCertPath (%q) and clientKeyPath (%q) must be set together", certPath, keyPath)
		}
		cert, err := tls.LoadX509KeyPair(certPath, keyPath)
		if err != nil {
			return tls.Certificate{}, fmt.Errorf("failed to load gateway client certificate %q with key %q: %w", certPath, keyPath, err)
		}
		return cert, nil
	}

	// CanonicalGatewayHeadersFn mirrors admincontrols.CanonicalGatewayHeaders (@0x141b21ec0).
	CanonicalGatewayHeadersFn = func(apiKey string, customHeaders map[string]string, source string) map[string]string {
		var out map[string]string
		if len(customHeaders) > 0 {
			out = make(map[string]string, len(customHeaders))
			for k, v := range customHeaders {
				ck := textproto.CanonicalMIMEHeaderKey(strings.TrimSpace(k))
				if ck == "" {
					continue
				}
				out[ck] = v
			}
		}
		if apiKey != "" {
			if _, exists := out["Authorization"]; !exists {
				if out == nil {
					out = make(map[string]string)
				}
				out["Authorization"] = "Bearer " + apiKey
			} else {
				log.Infof("[Admin Control] Gateway settings from %s set both apiKey and an Authorization header; using the Authorization header", source)
			}
		}
		if len(out) == 0 {
			return nil
		}
		return out
	}

	// HydrateModelEntryDefaultsFn mirrors admincontrols.HydrateModelEntryDefaults (@0x141b1ac20).
	// Wire to admincontrols.HydrateModelEntryDefaults when full model hydration is restored.
	HydrateModelEntryDefaultsFn = func(entry *ModelEntry) {
		if entry == nil || strings.TrimSpace(entry.ModelID) == "" {
			return
		}
		if entry.DisplayName == "" {
			entry.DisplayName = entry.ModelID
		}
		if entry.SupportsThinking == nil && entry.ThinkingBudget != 0 {
			v := true
			entry.SupportsThinking = &v
		}
	}

	// BuildUserAgentFn delegates to codeassistclient.UserAgent (@0x142d7c780).
	BuildUserAgentFn = codeassistclient.UserAgent

	// SetGatewayStreamIDHeaderFn mirrors codeassistclient.SetGatewayStreamIDHeader (@0x142daf0e0),
	// which sets X-Goog-Ext-525006001-bin on gateway HTTP requests.
	SetGatewayStreamIDHeaderFn = codeassistclient.SetGatewayStreamIDHeader

	// GatewayModelDetailsFn mirrors codeassistclient.GatewayModelDetails (@0x142d75020).
	// Wire to codeassistclient.GatewayModelDetails when restored.
	GatewayModelDetailsFn = func(modelID, wireProtocol string, entry *ModelEntry) (*v1internal_prediction_service_go_proto.ModelDetails, bool) {
		details := &v1internal_prediction_service_go_proto.ModelDetails{
			DisplayName: modelID,
		}
		if entry != nil {
			if entry.DisplayName != "" {
				details.DisplayName = entry.DisplayName
			}
			details.Description = entry.Description
			details.MaxTokens = int32(entry.MaxTokens)
			details.MaxOutputTokens = int32(entry.MaxOutputTokens)
			details.ThinkingBudget = int32(entry.ThinkingBudget)
			if entry.SupportsThinking != nil {
				details.SupportsThinking = *entry.SupportsThinking
			}
			if entry.SupportsThoughtCirculation != nil {
				details.SupportsThoughtCirculation = *entry.SupportsThoughtCirculation
			}
			if entry.SupportsImages != nil {
				details.SupportsImages = *entry.SupportsImages
			}
			if entry.SupportsVideo != nil {
				details.SupportsVideo = *entry.SupportsVideo
			}
			if entry.SupportsPdf != nil {
				details.SupportsPdf = *entry.SupportsPdf
			}
			if len(entry.SupportedMimeTypes) > 0 {
				details.SupportedMimeTypes = entry.SupportedMimeTypes
			}
		}
		return details, false
	}

	// IsGatewayImageModelFn mirrors codeassistclient.IsGatewayImageModel (@0x142d74d20).
	IsGatewayImageModelFn = func(modelID string) bool {
		s := strings.ToLower(CanonicalModelIDFn(modelID))
		s = strings.TrimSuffix(s, "-preview")
		return strings.HasPrefix(s, "imagen") ||
			strings.HasPrefix(s, "dall-e") ||
			strings.HasSuffix(s, "-image") ||
			strings.HasSuffix(s, "_image") ||
			strings.Contains(s, "image-gen") ||
			strings.Contains(s, "image-generation")
	}

	// LookupModelInfoFn delegates to geminimodels.LookupModelInfo (@0x142559140).
	LookupModelInfoFn = geminimodels.LookupModelInfo
)

// Package admincontrols restores the M3.e sign-in admin-gating subset of
// google3/third_party/jetski/admin_controls/admincontrols.
// Non-auth admin controls (Manager, cascade/browser/MCP/plugin/model overrides,
// settings file loader, env parser, validator) are OUT per TASK.md Section 4.1 M3.e.
package admincontrols

import (
	"encoding/json"
	"slices"
	"strings"

	v1internal_prediction_service_go_proto "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
)

// AdminSettings holds parsed MDM / administrator policy settings (admin_settings.json).
// Non-auth config structs are declared as data-only schema types so AdminSettings
// preserves its exact JSON layout and field offsets; their non-auth methods are OUT.
type AdminSettings struct {
	CACertPath          string                 `json:"caCertPath,omitempty"`
	Proxy               *ProxyConfig           `json:"proxy,omitempty"`
	Gateway             *GatewayConfig         `json:"gateway,omitempty"`
	Models              *ModelsConfig          `json:"models,omitempty"`
	AgentControls       *AgentControlsConfig   `json:"agentControls,omitempty"`
	BrowserControls     *BrowserControlsConfig `json:"browserControls,omitempty"`
	McpControls         *McpControlsConfig     `json:"mcpControls,omitempty"`
	FeatureControls     *FeatureControlsConfig `json:"featureControls,omitempty"`
	PluginControls      *PluginControlsConfig  `json:"pluginControls,omitempty"`
	AuthControls        *AuthControlsConfig    `json:"authControls,omitempty"`
	adminFileSetsModels bool
}

// ProxyConfig mirrors admincontrols.ProxyConfig (data-only; non-auth methods OUT).
type ProxyConfig struct {
	Address string `json:"address,omitempty"`
}

// GatewayConfig mirrors admincontrols.GatewayConfig (data-only; non-auth methods OUT).
type GatewayConfig struct {
	Enabled        *bool             `json:"enabled,omitempty"`
	URL            string            `json:"url,omitempty"`
	WireProtocol   string            `json:"wireProtocol,omitempty"`
	APIKey         string            `json:"apiKey,omitempty"`
	CustomHeaders  map[string]string `json:"customHeaders,omitempty"`
	RouteWebFetch  *bool             `json:"routeWebFetch,omitempty"`
	ClientCertPath string            `json:"clientCertPath,omitempty"`
	ClientKeyPath  string            `json:"clientKeyPath,omitempty"`
}

// ModelsConfig mirrors admincontrols.ModelsConfig (data-only; non-auth methods OUT).
type ModelsConfig struct {
	List           []ModelEntry       `json:"list,omitempty"`
	ListSource     string             `json:"listSource,omitempty"`
	DefaultModelID string             `json:"defaultModelId,omitempty"`
	Tiers          *TieredModelConfig `json:"tiers,omitempty"`
}

// ModelEntry mirrors admincontrols.ModelEntry (data-only; non-auth methods OUT).
type ModelEntry struct {
	ModelID                    string          `json:"modelId"`
	DisplayName                string          `json:"displayName,omitempty"`
	Description                string          `json:"description,omitempty"`
	Provider                   string          `json:"provider,omitempty"`
	MaxTokens                  int64           `json:"maxTokens,omitempty"`
	MaxOutputTokens            int64           `json:"maxOutputTokens,omitempty"`
	SupportsThinking           *bool           `json:"supportsThinking,omitempty"`
	ThinkingBudget             int64           `json:"thinkingBudget,omitempty"`
	SupportsThoughtCirculation *bool           `json:"supportsThoughtCirculation,omitempty"`
	SupportedMimeTypes         map[string]bool `json:"supportedMimeTypes,omitempty"`
	SupportsImages             *bool           `json:"supportsImages,omitempty"`
	SupportsVideo              *bool           `json:"supportsVideo,omitempty"`
	SupportsPdf                *bool           `json:"supportsPdf,omitempty"`
}

// TieredModelConfig mirrors admincontrols.TieredModelConfig (data-only; non-auth methods OUT).
type TieredModelConfig struct {
	FlashLite []string `json:"flashLite,omitempty"`
	Flash     []string `json:"flash,omitempty"`
	Pro       []string `json:"pro,omitempty"`
}

// AdminFileSetsModels reports whether the admin settings file explicitly defines models.
// orig: google3/third_party/jetski/admin_controls/admincontrols.(*AdminSettings).AdminFileSetsModels @0x141b18dc0 pclntab_size=64 conf=high
func (s *AdminSettings) AdminFileSetsModels() bool {
	if s == nil {
		return false
	}
	return s.adminFileSetsModels
}

// SetAdminFileSetsModels sets the internal adminFileSetsModels flag for tests and loader wiring.
func (s *AdminSettings) SetAdminFileSetsModels(v bool) {
	if s != nil {
		s.adminFileSetsModels = v
	}
}

// ApplyToProto copies configured tier lists into dst.
// orig: google3/third_party/jetski/admin_controls/admincontrols.(*TieredModelConfig).ApplyToProto @0x141b19320 pclntab_size=352 conf=high
func (t *TieredModelConfig) ApplyToProto(dst *v1internal_prediction_service_go_proto.TieredModelConfig) bool {
	if t == nil || dst == nil {
		return false
	}
	applied := false
	if len(t.FlashLite) > 0 {
		dst.FlashLite = slices.Clone(t.FlashLite)
		applied = true
	}
	if len(t.Flash) > 0 {
		dst.Flash = slices.Clone(t.Flash)
		applied = true
	}
	if len(t.Pro) > 0 {
		dst.Pro = slices.Clone(t.Pro)
		applied = true
	}
	return applied
}

// AgentControlsConfig mirrors admincontrols.AgentControlsConfig (data-only).
type AgentControlsConfig struct {
	PermissionPreset string `json:"permissionPreset,omitempty"`
}

// BrowserControlsConfig mirrors admincontrols.BrowserControlsConfig (data-only).
type BrowserControlsConfig struct {
	BrowserEnabled            *bool    `json:"browserEnabled,omitempty"`
	JavascriptExecutionPolicy string   `json:"javascriptExecutionPolicy,omitempty"`
	ActuationAllowedUrls      []string `json:"actuationAllowedUrls,omitempty"`
}

// McpControlsConfig mirrors admincontrols.McpControlsConfig (data-only).
type McpControlsConfig struct {
	McpEnabled   *bool          `json:"mcpEnabled,omitempty"`
	McpAllowlist map[string]any `json:"mcpAllowlist,omitempty"`
}

// FeatureControlsConfig mirrors admincontrols.FeatureControlsConfig (data-only).
type FeatureControlsConfig struct {
	RemoteControlEnabled *bool                     `json:"remoteControlEnabled,omitempty"`
	MultiagentControls   *MultiagentControlsConfig `json:"multiagentControls,omitempty"`
}

// MultiagentControlsConfig mirrors admincontrols.MultiagentControlsConfig (data-only).
type MultiagentControlsConfig struct {
	BoostCommandDisabled           *bool `json:"boostCommandDisabled,omitempty"`
	TeamworkPreviewCommandDisabled *bool `json:"teamworkPreviewCommandDisabled,omitempty"`
}

// PluginControlsConfig mirrors admincontrols.PluginControlsConfig (data-only).
type PluginControlsConfig struct {
	PluginsDisabled     *bool `json:"pluginsDisabled,omitempty"`
	MarketplaceDisabled *bool `json:"marketplaceDisabled,omitempty"`
}

// AuthControlsConfig defines administrator sign-in and onboarding lock controls.
type AuthControlsConfig struct {
	DisableConsumerLogin *bool  `json:"disableConsumerLogin,omitempty"`
	WIFProvider          string `json:"wifProvider,omitempty"`
	GCPProjectID         string `json:"gcpProjectId,omitempty"`
	GCPLocation          string `json:"gcpLocation,omitempty"`
	LicenseType          string `json:"licenseType,omitempty"`
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.(*AdminSettings).EffectiveConsumerLoginDisabled @0x141b18c40 pclntab_size=96 conf=high
func (s *AdminSettings) EffectiveConsumerLoginDisabled() bool {
	if s == nil || s.AuthControls == nil {
		return false
	}
	if s.AuthControls.DisableConsumerLogin != nil && *s.AuthControls.DisableConsumerLogin {
		return true
	}
	return s.AuthControls.hasOnboardingLock()
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.(*AdminSettings).EffectiveWIFProvider @0x141b18ca0 pclntab_size=96 conf=high
func (s *AdminSettings) EffectiveWIFProvider() string {
	if s == nil || s.AuthControls == nil {
		return ""
	}
	return normalizeWIFResource(s.AuthControls.WIFProvider)
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.(*AdminSettings).EffectiveGCPProjectID @0x141b18d00 pclntab_size=32 conf=high
func (s *AdminSettings) EffectiveGCPProjectID() string {
	if s == nil || s.AuthControls == nil {
		return ""
	}
	return s.AuthControls.GCPProjectID
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.(*AdminSettings).EffectiveGCPLocation @0x141b18d20 pclntab_size=32 conf=high
func (s *AdminSettings) EffectiveGCPLocation() string {
	if s == nil || s.AuthControls == nil {
		return ""
	}
	return s.AuthControls.GCPLocation
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.(*AdminSettings).ADCCredentialSatisfiesWIFLock @0x141b18d40 pclntab_size=224 conf=high
func (s *AdminSettings) ADCCredentialSatisfiesWIFLock(data []byte) bool {
	if s.EffectiveWIFProvider() == "" {
		return true
	}
	credType, audience := ParseADCCredentialIdentity(data)
	return s.ADCIdentitySatisfiesWIFLock(credType, audience)
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.(*AdminSettings).ADCIdentitySatisfiesWIFLock @0x141b18e20 pclntab_size=352 conf=high
func (s *AdminSettings) ADCIdentitySatisfiesWIFLock(credType, audience string) bool {
	locked := s.EffectiveWIFProvider()
	if locked == "" {
		return true
	}
	if credType != "external_account" && credType != "external_account_authorized_user" {
		return false
	}
	return normalizeWIFResource(audience) == locked
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.ParseADCCredentialIdentity @0x141b18f80 pclntab_size=224 conf=high
func ParseADCCredentialIdentity(data []byte) (credType, audience string) {
	var cred struct {
		Type     string `json:"type"`
		Audience string `json:"audience"`
	}
	if len(data) == 0 {
		return "", ""
	}
	if err := json.Unmarshal(data, &cred); err != nil {
		return "", ""
	}
	return cred.Type, cred.Audience
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.normalizeWIFResource @0x141b19060 pclntab_size=192 conf=high
func normalizeWIFResource(s string) string {
	s = strings.TrimSpace(s)
	s = strings.TrimPrefix(s, "//iam.googleapis.com/")
	s = strings.TrimPrefix(s, "/")
	return s
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.(*AdminSettings).EffectiveLicenseType @0x141b19120 pclntab_size=32 conf=high
func (s *AdminSettings) EffectiveLicenseType() string {
	if s == nil || s.AuthControls == nil {
		return ""
	}
	return s.AuthControls.LicenseType
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.(*AuthControlsConfig).hasOnboardingLock @0x141b191e0 pclntab_size=192 conf=high
func (c *AuthControlsConfig) hasOnboardingLock() bool {
	if c == nil {
		return false
	}
	return strings.TrimSpace(c.WIFProvider) != "" ||
		strings.TrimSpace(c.GCPProjectID) != "" ||
		strings.TrimSpace(c.GCPLocation) != "" ||
		strings.TrimSpace(c.LicenseType) != ""
}

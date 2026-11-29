package marketplace

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"maps"
	"net/url"
	"os"
	"path/filepath"
	"slices"
	"strings"

	"google.golang.org/protobuf/proto"

	configpb "lsrestored/gen/third_party/jetski/config_pb/config_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
)

// bundleExtensionJSON mirrors marketplace.bundleExtensionJSON (size=24).
type bundleExtensionJSON struct {
	Bundle []string `json:"bundle"`
}

// bundleManifestJSON mirrors marketplace.bundleManifestJSON (size=104).
type bundleManifestJSON struct {
	Name        string                         `json:"name"`
	DisplayName string                         `json:"displayName,omitempty"`
	Description string                         `json:"description,omitempty"`
	Logo        string                         `json:"logo,omitempty"`
	Version     string                         `json:"version,omitempty"`
	Repository  string                         `json:"repository,omitempty"`
	Extensions  map[string]bundleExtensionJSON `json:"extensions"`
}

// BundleReconcilePlan holds the reconciliation actions computed by PlanBundleReconcile.
// UNCERTAIN(struct and field names stripped since type is not reflected; exact 5-slice layout and semantics verified from PlanBundleReconcile @0x143120c60 and caller (*Server).reconcileBundleMembers @0x143a82280)
type BundleReconcilePlan struct {
	Install       []string // +0x00: declared member IDs not currently installed
	AddOwner      []string // +0x18: installed plugin dirs to add bundleName to BundleIds
	DropOwner     []string // +0x30: installed plugin dirs to drop bundleName from BundleIds (still owned by other bundles)
	Uninstall     []string // +0x48: installed plugin dirs solely owned by bundleName and no longer declared
	ForgetMissing []string // +0x60: config plugin dirs missing on disk that belong to bundleName or a declared member ID
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.InstallSynthetic @0x14311fd20 pclntab_size=1920 conf=high
func InstallSynthetic(ctx context.Context, synth *lspb.SyntheticSource, destDir FSPath) (retErr error) {
	localPath, err := destDir.LocalPath()
	if err != nil {
		return fmt.Errorf("failed to resolve plugin directory: %w", err)
	}
	_, lstatErr := os.Lstat(localPath)
	createdDir := errors.Is(lstatErr, os.ErrNotExist)
	if createdDir {
		// Folds InstallSynthetic.func1 @0x14313b4a0 (size=64).
		defer func() {
			if retErr != nil {
				_ = destDir.RemoveAll(ctx)
			}
		}()
	}

	if err := destDir.MkdirAll(ctx, 0o755); err != nil {
		return fmt.Errorf("failed to create plugin directory: %w", err)
	}

	members := slices.Clone(synth.GetMemberIds())
	if members == nil {
		members = []string{}
	}

	m := bundleManifestJSON{
		Name:        synth.GetName(),
		DisplayName: strings.TrimSpace(synth.GetDisplayName()),
		Description: synth.GetDescription(),
		Logo:        bundleManifestLogo(synth.GetLogo(), destDir),
		Version:     synth.GetVersion(),
		Repository:  synth.GetRepository(),
		Extensions: map[string]bundleExtensionJSON{
			"com.google.antigravity": {
				Bundle: members,
			},
		},
	}

	data, err := json.MarshalIndent(m, "", "  ")
	if err != nil {
		return fmt.Errorf("failed to marshal plugin.json: %w", err)
	}

	return destDir.Join("plugin.json").AtomicWrite(ctx, data, 0o644)
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.bundleManifestLogo @0x1431204a0 pclntab_size=640 conf=high
func bundleManifestLogo(logo string, destDir FSPath) string {
	logo = strings.TrimSpace(logo)
	if strings.HasPrefix(logo, "https://") {
		return logo
	}
	if !strings.HasPrefix(logo, "file://") {
		return ""
	}
	u, err := url.Parse(logo)
	if err != nil || u.Path == "" {
		return ""
	}
	// Extract file extension scanning backward until '.', '/', or '\'.
	var ext string
	for i := len(u.Path) - 1; i >= 0; i-- {
		c := u.Path[i]
		if c == '\\' || c == '/' {
			break
		}
		if c == '.' {
			ext = u.Path[i:]
			break
		}
	}
	ext = strings.ToLower(ext)
	localDir, err := destDir.LocalPath()
	if ext == "" || err != nil {
		return ""
	}
	logoName := "logo" + ext
	dst := filepath.Join(localDir, logoName)
	if info, err := os.Lstat(dst); err == nil && info.Mode()&os.ModeSymlink != 0 {
		if err := os.Remove(dst); err != nil {
			return ""
		}
	}
	if err := os.Symlink(u.Path, dst); err != nil {
		return ""
	}
	return logoName
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.ReadBundleMembers @0x143120720 pclntab_size=192 conf=high
func ReadBundleMembers(ctx context.Context, dir FSPath) ([]string, error) {
	manifest, err := ReadPluginManifest(ctx, dir)
	if err != nil {
		return nil, err
	}
	if manifest == nil {
		return nil, nil
	}
	return manifest.BundleMembers, nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.InstallBundleIDs @0x1431207e0 pclntab_size=1152 conf=high
func InstallBundleIDs(prev *cortexpb.MarketplaceInstall, marketplace, id, bundleOwner string, standalone bool) []string {
	sameItem := prev != nil && prev.GetMarketplace() == marketplace && prev.GetId() == id
	if !sameItem {
		if bundleOwner != "" {
			return []string{bundleOwner}
		}
		return nil
	}
	prevIDs := prev.GetBundleIds()
	if len(prevIDs) == 0 {
		return nil
	}
	if bundleOwner == "" {
		if standalone {
			return nil
		}
		return slices.Clone(prevIDs)
	}
	if slices.Contains(prevIDs, bundleOwner) {
		return slices.Clone(prevIDs)
	}
	return append(slices.Clone(prevIDs), bundleOwner)
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.PlanBundleReconcile @0x143120c60 pclntab_size=3072 conf=high
func PlanBundleReconcile(plugins map[string]*configpb.PluginUserConfig, bundleName string, declaredIDs []string, onDisk func(string) bool) BundleReconcilePlan {
	var plan BundleReconcilePlan

	bundleInstall := plugins[bundleName].GetInstalledFrom()
	excluded := plugins[bundleName].GetBundle().GetExcludedPlugins()

	wanted := make(map[string]bool, len(declaredIDs))
	for _, id := range declaredIDs {
		if id == "" || id == bundleInstall.GetId() {
			continue
		}
		if excluded[id] {
			continue
		}
		wanted[id] = true
	}

	installedByID := make(map[string]string)
	for _, name := range slices.Sorted(maps.Keys(plugins)) {
		inst := plugins[name].GetInstalledFrom()
		if strings.EqualFold(name, bundleName) || inst.GetId() == "" || inst.GetMarketplace() != bundleInstall.GetMarketplace() {
			continue
		}
		owned := slices.Index(inst.GetBundleIds(), bundleName) >= 0
		if !onDisk(name) {
			if owned || wanted[inst.GetId()] {
				plan.ForgetMissing = append(plan.ForgetMissing, name)
			}
			continue
		}
		if _, exists := installedByID[inst.GetId()]; !exists {
			installedByID[inst.GetId()] = name
		}
		if owned && !wanted[inst.GetId()] {
			if len(inst.GetBundleIds()) == 1 {
				plan.Uninstall = append(plan.Uninstall, name)
			} else {
				plan.DropOwner = append(plan.DropOwner, name)
			}
		}
	}

	for _, id := range declaredIDs {
		if !wanted[id] {
			continue
		}
		delete(wanted, id)
		name, ok := installedByID[id]
		if !ok {
			plan.Install = append(plan.Install, id)
			continue
		}
		bundleIDs := plugins[name].GetInstalledFrom().GetBundleIds()
		if len(bundleIDs) == 0 {
			continue
		}
		if !slices.Contains(bundleIDs, bundleName) {
			plan.AddOwner = append(plan.AddOwner, name)
		}
	}

	return plan
}

// isPluginEnabled reports whether cfg is effectively enabled (nil or unset Enabled defaults to true).
func isPluginEnabled(cfg *configpb.PluginUserConfig) bool {
	if cfg == nil || cfg.Enabled == nil {
		return true
	}
	return *cfg.Enabled
}

// anyOwnerEnabled reports whether any bundle name in owners exists in plugins and is enabled.
func anyOwnerEnabled(plugins map[string]*configpb.PluginUserConfig, owners []string) bool {
	for _, owner := range owners {
		cfg, ok := plugins[owner]
		if !ok {
			continue
		}
		if isPluginEnabled(cfg) {
			return true
		}
	}
	return false
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.ChangeBundleOwner @0x143121860 pclntab_size=1536 conf=high
func ChangeBundleOwner(plugins map[string]*configpb.PluginUserConfig, cfg *configpb.PluginUserConfig, bundleName string, add bool) (*configpb.PluginUserConfig, bool) {
	inst := cfg.GetInstalledFrom()
	oldIDs := inst.GetBundleIds()
	if inst.GetId() == "" || len(oldIDs) == 0 {
		return nil, false
	}

	has := slices.Index(oldIDs, bundleName) >= 0
	if has == add {
		return nil, false
	}

	var nextIDs []string
	if add {
		nextIDs = append(slices.Clone(oldIDs), bundleName)
	} else {
		// Folds ChangeBundleOwner.func1 @0x14313b4e0 (size=96).
		nextIDs = slices.DeleteFunc(slices.Clone(oldIDs), func(s string) bool {
			return s == bundleName
		})
		if len(nextIDs) == 0 {
			return nil, false
		}
	}

	cloned := proto.Clone(inst).(*cortexpb.MarketplaceInstall)
	cloned.BundleIds = nextIDs
	patch := &configpb.PluginUserConfig{
		InstalledFrom: cloned,
	}

	nextEnabled := anyOwnerEnabled(plugins, nextIDs)
	prevEnabled := anyOwnerEnabled(plugins, oldIDs)
	if nextEnabled != prevEnabled {
		patch.Enabled = proto.Bool(nextEnabled)
	}
	return patch, true
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.ExcludeFromOwners @0x143121e60 pclntab_size=352 conf=high
func ExcludeFromOwners(plugins map[string]*configpb.PluginUserConfig, owners []string, memberID string) map[string]*configpb.PluginUserConfig {
	patches := make(map[string]*configpb.PluginUserConfig)
	for _, owner := range owners {
		cfg, ok := plugins[owner]
		if !ok {
			continue
		}
		if patch, changed := SetBundleExclusion(cfg, memberID, true); changed {
			patches[owner] = patch
		}
	}
	return patches
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.SetBundleExclusion @0x143121fc0 pclntab_size=480 conf=high
func SetBundleExclusion(cfg *configpb.PluginUserConfig, memberID string, excluded bool) (*configpb.PluginUserConfig, bool) {
	if cfg.GetBundle().GetExcludedPlugins()[memberID] == excluded {
		return nil, false
	}
	bundleCfg := &configpb.PluginBundleUserConfig{}
	if existing := cfg.GetBundle(); existing != nil {
		bundleCfg = proto.Clone(existing).(*configpb.PluginBundleUserConfig)
	}
	if excluded {
		if bundleCfg.ExcludedPlugins == nil {
			bundleCfg.ExcludedPlugins = make(map[string]bool)
		}
		bundleCfg.ExcludedPlugins[memberID] = true
	} else {
		delete(bundleCfg.ExcludedPlugins, memberID)
	}
	return &configpb.PluginUserConfig{
		Bundle: bundleCfg,
	}, true
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.BundleMemberEnabled @0x1431221a0 pclntab_size=544 conf=high
func BundleMemberEnabled(plugins map[string]*configpb.PluginUserConfig, memberCfg *configpb.PluginUserConfig, bundleName string) (bool, bool) {
	inst := memberCfg.GetInstalledFrom()
	bundleIDs := inst.GetBundleIds()
	if inst.GetId() == "" || slices.Index(bundleIDs, bundleName) < 0 {
		return false, false
	}
	bundleEnabled := isPluginEnabled(plugins[bundleName])
	if !bundleEnabled {
		if anyOwnerEnabled(plugins, bundleIDs) {
			return false, false
		}
	}
	if isPluginEnabled(memberCfg) == bundleEnabled {
		return false, false
	}
	return bundleEnabled, true
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.InstalledMemberDir @0x1431223c0 pclntab_size=832 conf=high
func InstalledMemberDir(plugins map[string]*configpb.PluginUserConfig, bundleName, memberID string, onDisk func(string) bool) string {
	bundleMarketplace := plugins[bundleName].GetInstalledFrom().GetMarketplace()
	var fallback string
	for _, name := range slices.Sorted(maps.Keys(plugins)) {
		inst := plugins[name].GetInstalledFrom()
		if strings.EqualFold(name, bundleName) || inst.GetId() != memberID || inst.GetMarketplace() != bundleMarketplace || !onDisk(name) {
			continue
		}
		if slices.Index(inst.GetBundleIds(), bundleName) >= 0 {
			return name
		}
		if fallback == "" {
			fallback = name
		}
	}
	return fallback
}

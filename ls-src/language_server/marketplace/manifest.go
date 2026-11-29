package marketplace

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"strings"

	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
)

// manifest mirrors marketplace.manifest (size=64).
type manifest struct {
	Name        string             `json:"name"`
	Description string             `json:"description"`
	Extensions  manifestExtensions `json:"extensions"`
	Plugins     []manifestPlugin   `json:"plugins"`
}

// manifestExtensions mirrors marketplace.manifestExtensions (size=8).
type manifestExtensions struct {
	Antigravity *antigravityMarketplaceExtension `json:"com.google.antigravity"`
}

// antigravityMarketplaceExtension mirrors marketplace.antigravityMarketplaceExtension (size=8).
type antigravityMarketplaceExtension struct {
	Renames map[string]string `json:"renames"`
}

// manifestPlugin mirrors marketplace.manifestPlugin (size=192).
type manifestPlugin struct {
	Name        string           `json:"name"`
	DisplayName string           `json:"displayName"`
	Description string           `json:"description"`
	Version     string           `json:"version"`
	Logo        string           `json:"logo"`
	Source      manifestSource   `json:"source"`
	Author      PluginAuthorJSON `json:"author"`
	Homepage    LenientString    `json:"homepage"`
	Repository  RepoURLJSON      `json:"repository"`
}

// manifestSource mirrors marketplace.manifestSource (size=48).
type manifestSource struct {
	Type   string `json:"type"`
	URL    string `json:"url"`
	Sha256 string `json:"sha256"`
}

// SkippedPlugin describes a manifest plugin entry skipped during parsing.
// Original type: marketplace.SkippedPlugin (size=48).
type SkippedPlugin struct {
	Name   string
	Err    error
	reason string
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.ValidateMarketplaceName @0x143130660 pclntab_size=384 conf=high
func ValidateMarketplaceName(name string) error {
	if name == "" {
		return errors.New("marketplace name is empty")
	}
	if !kebabCaseRe.MatchString(name) {
		return fmt.Errorf("marketplace name %q is not kebab-case", name)
	}
	if name == "google3" {
		return fmt.Errorf("marketplace name %q is reserved", name)
	}
	return nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.parseManifest @0x1431307e0 pclntab_size=2048 conf=high
func parseManifest(ctx context.Context, name string, data []byte, emitSkippedEvents bool) ([]*lspb.MarketplaceCustomization, map[string]string, int, error) {
	if err := ValidateMarketplaceName(name); err != nil {
		return nil, nil, 0, err
	}
	var m manifest
	if err := json.Unmarshal(data, &m); err != nil {
		return nil, nil, 0, fmt.Errorf("failed to parse marketplace.json: %w", err)
	}
	if selfName := strings.TrimSpace(m.Name); selfName != "" && selfName != name {
		log.WarningContextf(ctx, "Marketplace %q calls itself %q, serving it as %q", name, selfName, name)
	}
	entries, skipped := manifestEntries(name, m.Plugins)
	for _, s := range skipped {
		log.WarningContextf(ctx, "Skipping plugin %q in marketplace %q: %v", s.Name, name, s.Err)
		if emitSkippedEvents {
			pluginName := ""
			if dirSegmentRe.MatchString(s.Name) {
				pluginName = s.Name
			}
			emitEvent(ctx, "marketplace_manifest_entry_skipped", map[string]string{
				"marketplace":    name,
				"plugin_name":    pluginName,
				"failure_reason": s.reason,
			})
		}
	}
	if len(m.Plugins) > 0 && len(entries) == 0 {
		return nil, nil, len(skipped), fmt.Errorf("marketplace %q has no valid plugin entries", name)
	}
	renames := extractRenames(ctx, name, m.Extensions.Antigravity)
	return entries, renames, len(skipped), nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.manifestEntries @0x143130fe0 pclntab_size=1600 conf=high
func manifestEntries(marketplace string, plugins []manifestPlugin) ([]*lspb.MarketplaceCustomization, []SkippedPlugin) {
	entries := make([]*lspb.MarketplaceCustomization, 0, len(plugins))
	var skipped []SkippedPlugin
	seen := make(map[string]struct{}, len(plugins))
	for _, p := range plugins {
		entry, reason, err := pluginEntry(marketplace, p)
		if err != nil {
			skipped = append(skipped, SkippedPlugin{
				Name:   p.Name,
				Err:    err,
				reason: reason,
			})
			continue
		}
		key := strings.ToLower(entry.GetId())
		if _, dup := seen[key]; dup {
			skipped = append(skipped, SkippedPlugin{
				Name:   p.Name,
				Err:    errors.New("it is listed twice, and only its first entry is kept"),
				reason: "duplicate_id",
			})
			continue
		}
		seen[key] = struct{}{}
		entries = append(entries, entry)
	}
	return entries, skipped
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.parseManifestRenames @0x143131620 pclntab_size=384 conf=high
func parseManifestRenames(ctx context.Context, name string, data []byte) (map[string]string, error) {
	if err := ValidateMarketplaceName(name); err != nil {
		return nil, err
	}
	var m manifest
	if err := json.Unmarshal(data, &m); err != nil {
		return nil, fmt.Errorf("failed to parse marketplace.json: %w", err)
	}
	return extractRenames(ctx, name, m.Extensions.Antigravity), nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.extractRenames @0x1431317a0 pclntab_size=1568 conf=high
func extractRenames(ctx context.Context, marketplace string, ext *antigravityMarketplaceExtension) map[string]string {
	if ext == nil || len(ext.Renames) == 0 {
		return nil
	}
	out := make(map[string]string, len(ext.Renames))
	for rawFrom, rawTo := range ext.Renames {
		from := strings.TrimSpace(rawFrom)
		to := strings.TrimSpace(rawTo)
		if !dirSegmentRe.MatchString(from) || !dirSegmentRe.MatchString(to) {
			log.WarningContextf(ctx, "Ignoring invalid rename %q -> %q in marketplace %q", rawFrom, rawTo, marketplace)
			continue
		}
		if strings.EqualFold(from, to) {
			log.WarningContextf(ctx, "Ignoring self-rename %q -> %q in marketplace %q", rawFrom, rawTo, marketplace)
			continue
		}
		out[marketplace+"/plugin/"+from] = marketplace + "/plugin/" + to
	}
	return out
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.pluginEntry @0x143131dc0 pclntab_size=2144 conf=high
func pluginEntry(marketplace string, p manifestPlugin) (*lspb.MarketplaceCustomization, string, error) {
	name := strings.TrimSpace(p.Name)
	if !dirSegmentRe.MatchString(name) {
		return nil, "invalid_name", fmt.Errorf("plugin name %q cannot be used as a directory name", name)
	}
	srcType := strings.TrimSpace(p.Source.Type)
	if srcType != "" && srcType != "archive" {
		return nil, "unsupported_source_type", fmt.Errorf("unsupported source type %q", srcType)
	}
	srcURL := strings.TrimSpace(p.Source.URL)
	if srcURL == "" {
		return nil, "missing_url", errors.New("source has no url")
	}
	if !strings.HasPrefix(srcURL, "https://") {
		return nil, "non_https_url", fmt.Errorf("source url %q is not https", srcURL)
	}
	sha := strings.ToLower(strings.TrimSpace(p.Source.Sha256))
	if sha == "" {
		return nil, "missing_sha256", errors.New("source has no sha256")
	}
	version := strings.TrimSpace(p.Version)
	if version == "" {
		return nil, "missing_or_invalid_version", errors.New("plugin has no version")
	}
	if !dirSegmentRe.MatchString(version) {
		return nil, "missing_or_invalid_version", fmt.Errorf("plugin version %q cannot be used as a directory name", version)
	}
	displayName := strings.TrimSpace(p.DisplayName)
	if displayName == "" {
		displayName = name
	}
	return &lspb.MarketplaceCustomization{
		Marketplace: marketplace,
		Id:          marketplace + "/plugin/" + name,
		DisplayName: displayName,
		Description: p.Description,
		Version:     version,
		Logo:        p.Logo,
		Kind: &lspb.MarketplaceCustomization_Plugin{
			Plugin: &lspb.PluginFacet{},
		},
		Source: &lspb.CustomizationSource{
			Source: &lspb.CustomizationSource_Archive{
				Archive: &lspb.ArchiveSource{
					Url:    srcURL,
					Sha256: sha,
				},
			},
		},
		Author:     p.Author.Proto(),
		Homepage:   SanitizeHTTPSURL(string(p.Homepage)),
		Repository: SanitizeHTTPSURL(string(p.Repository)),
	}, "", nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.EntryNameFromID @0x143132620 pclntab_size=160 conf=high
func EntryNameFromID(id string) string {
	_, rest, ok := strings.Cut(id, "/")
	if !ok {
		return id
	}
	if _, name, ok := strings.Cut(rest, "/"); ok {
		return name
	}
	return rest
}

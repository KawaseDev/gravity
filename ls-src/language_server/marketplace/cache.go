package marketplace

import (
	"context"
	"errors"
	"fmt"
	"regexp"
	"strings"
	"time"

	"lsrestored/internal/shim/log"
)

// PluginVersion identifies a cached plugin version directory.
// Original type: marketplace.PluginVersion (size=48).
type PluginVersion struct {
	Marketplace string
	Plugin      string
	Version     string
}

// Package-level validation errors and compiled regexps initialized in init() @0x14311fc40.
var (
	// Original global: @0x14c86fef0.
	errInvalidCachePath error
	// Original global: @0x14c8674a8.
	dirSegmentRe *regexp.Regexp
	// Original global: @0x14c8674b0.
	entryIDRe *regexp.Regexp
)

const pruneMinAge = 24 * time.Hour

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.CacheRoot @0x143122700 pclntab_size=192 conf=high
func CacheRoot(fsys FileSystem) (FSPath, error) {
	appData, err := fsys.AppDataDir()
	if err != nil {
		return FSPath{}, fmt.Errorf("failed to locate the marketplace cache directory: %w", err)
	}
	return appData.Join("cache", "marketplaces"), nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.CachedPluginDir @0x1431227c0 pclntab_size=256 conf=high
func CachedPluginDir(fsys FileSystem, marketplace, plugin, version string) (FSPath, error) {
	root, err := CacheRoot(fsys)
	if err != nil {
		return FSPath{}, err
	}
	return pluginSourceDir(root, marketplace, plugin, version)
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.pluginSourceDir @0x1431228c0 pclntab_size=1120 conf=high
func pluginSourceDir(cacheRoot FSPath, marketplace, plugin, version string) (FSPath, error) {
	if err := ValidateMarketplaceName(marketplace); err != nil {
		return FSPath{}, fmt.Errorf("%w: %w", errInvalidCachePath, err)
	}
	if !dirSegmentRe.MatchString(plugin) {
		return FSPath{}, fmt.Errorf("%w: plugin name %q cannot be used as a directory name", errInvalidCachePath, plugin)
	}
	if !dirSegmentRe.MatchString(version) {
		return FSPath{}, fmt.Errorf("%w: plugin version %q cannot be used as a directory name", errInvalidCachePath, version)
	}
	return cacheRoot.Join(marketplace, "plugins", plugin, version), nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.isSingleDirSegment @0x143122d20 pclntab_size=128 conf=high
func isSingleDirSegment(s string) bool {
	if s == "" || s == "." || s == ".." {
		return false
	}
	return strings.IndexAny(s, `/\`) < 0
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.RemovePluginCache @0x143122da0 pclntab_size=704 conf=high
func RemovePluginCache(ctx context.Context, fsys FileSystem, marketplace, plugin string) error {
	if !isSingleDirSegment(marketplace) || !isSingleDirSegment(plugin) {
		return fmt.Errorf("invalid cache path segment: marketplace=%q, plugin=%q", marketplace, plugin)
	}
	root, err := CacheRoot(fsys)
	if err != nil {
		return err
	}
	pluginDir := root.Join(marketplace, "plugins", plugin)
	if _, err := pluginDir.Stat(ctx); err != nil {
		if errors.Is(err, ErrNotExist) {
			return nil
		}
		return err
	}
	return pluginDir.RemoveAll(ctx)
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.PrunePluginCache @0x143123060 pclntab_size=1248 conf=high
func PrunePluginCache(ctx context.Context, fsys FileSystem, keep func(PluginVersion) bool) error {
	root, err := CacheRoot(fsys)
	if err != nil {
		return err
	}
	marketplaces, err := root.ReadDir(ctx)
	if err != nil {
		if errors.Is(err, ErrNotExist) {
			return nil
		}
		return err
	}
	for _, mpEntry := range marketplaces {
		if !mpEntry.IsDir() {
			continue
		}
		mpName := mpEntry.Name()
		pluginsDir := root.Join(mpName, "plugins")
		plugins, err := pluginsDir.ReadDir(ctx)
		if err != nil {
			if errors.Is(err, ErrNotExist) {
				continue
			}
			log.WarningContextf(ctx, "Failed to read cached plugins directory for marketplace %q: %v", mpName, err)
			continue
		}
		for _, pluginEntry := range plugins {
			if !pluginEntry.IsDir() {
				continue
			}
			pluginName := pluginEntry.Name()
			pluginDir := pluginsDir.Join(pluginName)
			unlock := LockPlugin(pluginName)
			pruneSinglePluginDir(ctx, pluginDir, mpName, pluginName, keep)
			unlock()
		}
	}
	return nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.pruneSinglePluginDir @0x143123540 pclntab_size=1664 conf=high
func pruneSinglePluginDir(ctx context.Context, pluginDir FSPath, marketplace, plugin string, keep func(PluginVersion) bool) {
	entries, err := pluginDir.ReadDir(ctx)
	if err != nil {
		if !errors.Is(err, ErrNotExist) {
			log.WarningContextf(ctx, "Failed to read cached versions for plugin %s/%s: %v", marketplace, plugin, err)
		}
		return
	}
	for _, entry := range entries {
		versionName := entry.Name()
		pv := PluginVersion{
			Marketplace: strings.ToLower(marketplace),
			Plugin:      strings.ToLower(plugin),
			Version:     versionName,
		}
		if keep(pv) {
			continue
		}
		verDir := pluginDir.Join(versionName)
		info, err := verDir.Stat(ctx)
		if err != nil || info.ModTime().IsZero() || time.Since(info.ModTime()) < pruneMinAge {
			continue
		}
		if err := verDir.RemoveAll(ctx); err != nil {
			log.WarningContextf(ctx, "Failed to remove cached plugin version %s: %v", verDir, err)
		}
	}
	if remaining, err := pluginDir.ReadDir(ctx); err == nil && len(remaining) == 0 {
		_ = pluginDir.Remove(ctx)
	}
}

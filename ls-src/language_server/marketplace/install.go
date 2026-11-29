package marketplace

import (
	"context"
	"errors"
	"fmt"
	"math/rand/v2"
	"strconv"
	"strings"
	"sync"
	"time"

	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
)

// archiveCallerKey is the context key identifying the caller of CacheArchive
// (defaults to "install" when unset).
type archiveCallerKey struct{}

// WithArchiveCaller tags ctx with the telemetry caller label for archive fetches.
func WithArchiveCaller(ctx context.Context, caller string) context.Context {
	return context.WithValue(ctx, archiveCallerKey{}, caller)
}

// pluginLocks serializes cache and installation operations per plugin name
// (case-insensitively). Original global: @0x14c881aa0.
var pluginLocks sync.Map

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.LockPlugin @0x14312e720 pclntab_size=288 conf=high
func LockPlugin(name string) func() {
	key := strings.ToLower(name)
	actual, _ := pluginLocks.LoadOrStore(key, &sync.Mutex{})
	mu := actual.(*sync.Mutex)
	mu.Lock()
	return mu.Unlock
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.InstallArchive @0x14312e840 pclntab_size=256 conf=high
func InstallArchive(ctx context.Context, fsys FileSystem, entry *lspb.MarketplaceCustomization, src *lspb.ArchiveSource, pluginDirName string, dst FSPath) error {
	cachedDir, err := CacheArchive(ctx, fsys, entry, src, pluginDirName)
	if err != nil {
		return err
	}
	return copyInstall(ctx, cachedDir, dst)
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.CacheArchive @0x14312e940 pclntab_size=1536 conf=high
func CacheArchive(ctx context.Context, fsys FileSystem, entry *lspb.MarketplaceCustomization, src *lspb.ArchiveSource, pluginDirName string) (FSPath, error) {
	start := time.Now()
	caller, _ := ctx.Value(archiveCallerKey{}).(string)
	if caller == "" {
		caller = "install"
	}

	// Folds CacheArchive.func1 @0x14313bb80 (size=1728).
	record := func(cacheStatus, status string, archiveBytes int, diag archiveFetchDiag) {
		emitEvent(ctx, "marketplace_archive_fetch", map[string]string{
			"marketplace":      entry.GetMarketplace(),
			"customization_id": entry.GetId(),
			"version":          entry.GetVersion(),
			"caller":           caller,
			"cache_status":     cacheStatus,
			"status":           status,
			"failure_stage":    diag.Stage,
			"failure_reason":   diag.Reason,
			"http_status":      strconv.Itoa(diag.HTTPStatus),
			"attempts":         strconv.Itoa(diag.Attempts),
			"archive_bytes":    strconv.Itoa(archiveBytes),
			"duration_ms":      strconv.FormatInt(time.Since(start).Milliseconds(), 10),
		})
	}

	if src.GetSha256() == "" {
		record("miss", "failed", 0, archiveFetchDiag{
			Stage:  "url_validation",
			Reason: "missing_sha256",
		})
		return FSPath{}, fmt.Errorf("customization %q has no sha256 to verify its archive against", entry.GetId())
	}

	cacheRoot, err := CacheRoot(fsys)
	if err != nil {
		record("miss", "failed", 0, archiveFetchDiag{
			Stage:  "cache_commit",
			Reason: "fs_error",
		})
		return FSPath{}, err
	}

	cachedDir, err := pluginSourceDir(cacheRoot, entry.GetMarketplace(), pluginDirName, entry.GetVersion())
	if err != nil {
		record("miss", "failed", 0, archiveFetchDiag{
			Stage:  "url_validation",
			Reason: "invalid_url",
		})
		return FSPath{}, err
	}

	if _, err := cachedDir.Stat(ctx); err == nil {
		record("hit", "success", 0, archiveFetchDiag{})
		return cachedDir, nil
	}

	diag, archiveBytes, err := fetchIntoCache(ctx, entry, src, cachedDir)
	if err != nil {
		record("miss", "failed", archiveBytes, diag)
		return FSPath{}, err
	}
	record("miss", "success", archiveBytes, diag)
	return cachedDir, nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.fetchIntoCache @0x14312ef40 pclntab_size=2848 conf=high
func fetchIntoCache(ctx context.Context, entry *lspb.MarketplaceCustomization, src *lspb.ArchiveSource, cachedDir FSPath) (archiveFetchDiag, int, error) {
	parent := cachedDir.Dir()
	tmp := parent.Join(fmt.Sprintf(".%s.%x.tmp", cachedDir.Name(), rand.Uint64()))
	// Folds fetchIntoCache.func1 @0x14313c240 (size=352).
	defer func() {
		if err := tmp.RemoveAll(ctx); err != nil {
			log.WarningContextf(ctx, "Failed to clean up %s: %v", tmp, err)
		}
	}()

	data, diag, err := fetchArchiveWithDiag(ctx, src.GetUrl(), src.GetSha256())
	if err != nil {
		return diag, 0, fmt.Errorf("failed to download customization %q: %w", entry.GetId(), err)
	}
	archiveBytes := len(data)

	if reason, err := unpackWithReason(ctx, data, tmp); err != nil {
		diag.Stage = "zip_unpack"
		diag.Reason = reason
		return diag, archiveBytes, fmt.Errorf("failed to unpack customization %q: %w", entry.GetId(), err)
	}

	if err := parent.MkdirAll(ctx, 0o755); err != nil {
		diag.Stage = "cache_commit"
		diag.Reason = "fs_error"
		return diag, archiveBytes, fmt.Errorf("failed to create the plugin cache directory: %w", err)
	}

	if err := renamePath(ctx, tmp, cachedDir); err != nil {
		if _, statErr := cachedDir.Stat(ctx); statErr == nil {
			return diag, archiveBytes, nil
		}
		diag.Stage = "cache_commit"
		diag.Reason = "fs_error"
		return diag, archiveBytes, fmt.Errorf("failed to publish the downloaded copy of %q into the cache: %w", entry.GetId(), err)
	}

	return diag, archiveBytes, nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.copyInstall @0x14312fa60 pclntab_size=3072 conf=high
func copyInstall(ctx context.Context, src, dst FSPath) error {
	stageParent := src.Dir()
	tmp := stageParent.Join(fmt.Sprintf(".%s.install.%x.tmp", dst.Name(), rand.Uint64()))
	// Folds copyInstall.func1 @0x14313c3a0 (size=352).
	defer func() {
		if err := tmp.RemoveAll(ctx); err != nil {
			log.WarningContextf(ctx, "Failed to clean up %s: %v", tmp, err)
		}
	}()

	if err := src.CopyDir(ctx, tmp); err != nil {
		return fmt.Errorf("failed to copy %s to %s: %w", src, tmp, err)
	}
	if err := dst.Dir().MkdirAll(ctx, 0o755); err != nil {
		return fmt.Errorf("failed to create plugins directory: %w", err)
	}

	backup := stageParent.Join(fmt.Sprintf(".%s.old.%x.tmp", dst.Name(), rand.Uint64()))
	moveOldErr := renamePath(ctx, dst, backup)
	if moveOldErr != nil && !errors.Is(moveOldErr, ErrNotExist) {
		return fmt.Errorf("failed to move existing plugin %s aside: %w", dst, moveOldErr)
	}

	if err := renamePath(ctx, tmp, dst); err != nil {
		if moveOldErr == nil {
			if restoreErr := renamePath(ctx, backup, dst); restoreErr != nil {
				log.WarningContextf(ctx, "Failed to restore previous plugin from %s to %s: %v", backup, dst, restoreErr)
			}
		}
		return fmt.Errorf("failed to publish plugin to %s: %w", dst, err)
	}

	if moveOldErr == nil {
		if err := backup.RemoveAll(ctx); err != nil {
			log.WarningContextf(ctx, "Deferred cleanup of old plugin dir %s failed (will be swept by cache prune): %v", backup, err)
		}
	}
	return nil
}

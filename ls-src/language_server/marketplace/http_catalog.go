package marketplace

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net"
	"net/http"
	"strconv"
	"sync"
	"time"

	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/code_assist_client/codeassistclient"
)

const (
	maxManifestBytes    = 10 << 20         // 10 MiB (rodata @0x1449d0380)
	httpCatalogTimeout  = 30 * time.Second // rodata @0x1449d0388
	httpCatalogFreshTTL = 30 * time.Second
)

// cacheValidator persists HTTP conditional-GET validators in meta.json.
// Original type: marketplace.cacheValidator (size=32).
type cacheValidator struct {
	ETag         string `json:"etag,omitempty"`
	LastModified string `json:"lastModified,omitempty"`
}

// httpCatalog serves a marketplace from an HTTPS marketplace.json URL with an
// in-memory TTL cache and on-disk fallback cache.
// Original type: marketplace.httpCatalog (size=176).
type httpCatalog struct {
	name          string
	url           string
	cacheRoot     FSPath
	client        *http.Client
	mu            sync.Mutex
	entries       []*lspb.MarketplaceCustomization
	renames       map[string]string
	validator     cacheValidator
	lastFetchedAt time.Time
	loaded        bool
	fromDisk      bool
}

func (c *httpCatalog) cacheDir() FSPath {
	return c.cacheRoot.Join(c.name)
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*httpCatalog).Source @0x14312a020 pclntab_size=32 conf=high
func (c *httpCatalog) Source() string {
	return c.url
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*httpCatalog).MarketplaceName @0x14312a040 pclntab_size=32 conf=high
func (c *httpCatalog) MarketplaceName() string {
	return c.name
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*httpCatalog).ResolveRename @0x14312a060 pclntab_size=448 conf=high
func (c *httpCatalog) ResolveRename(ctx context.Context, id string) (string, bool, error) {
	c.mu.Lock()
	// Folds (*httpCatalog).ResolveRename.deferwrap1 @0x14313ba80 (size=64).
	defer c.mu.Unlock()

	if !c.loaded {
		c.loadFromDisk(ctx)
		c.loaded = true
	}
	if len(c.renames) == 0 {
		return "", false, nil
	}
	target, ok := c.renames[id]
	return target, ok, nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*httpCatalog).List @0x14312a220 pclntab_size=4640 conf=high
func (c *httpCatalog) List(ctx context.Context) ([]*lspb.MarketplaceCustomization, error) {
	c.mu.Lock()
	// Folds (*httpCatalog).List.deferwrap1 @0x14313bac0 (size=64).
	defer c.mu.Unlock()

	if !c.loaded {
		c.loadFromDisk(ctx)
		c.loaded = true
	}
	if c.entries != nil && time.Since(c.lastFetchedAt) < httpCatalogFreshTTL {
		return c.entries, nil
	}

	start := time.Now()
	entries, httpStatus, skippedCount, diskOK, failureReason, err := c.fetch(ctx)
	durationMS := strconv.FormatInt(time.Since(start).Milliseconds(), 10)

	if err != nil {
		if c.entries != nil {
			c.lastFetchedAt = time.Now()
			status := "fallback_stale_memory_cache"
			if c.fromDisk {
				status = "fallback_stale_disk_cache"
			}
			emitEvent(ctx, "marketplace_catalog_fetch", map[string]string{
				"marketplace":    c.name,
				"status":         status,
				"http_status":    strconv.Itoa(httpStatus),
				"failure_reason": failureReason,
				"entry_count":    strconv.Itoa(len(c.entries)),
				"duration_ms":    durationMS,
			})
			log.WarningContextf(ctx, "Failed to refresh marketplace %q, serving the cached copy: %v", c.url, err)
			return c.entries, nil
		}
		emitEvent(ctx, "marketplace_catalog_fetch", map[string]string{
			"status":         "failed_no_cache",
			"entry_count":    "0",
			"marketplace":    c.name,
			"http_status":    strconv.Itoa(httpStatus),
			"failure_reason": failureReason,
			"duration_ms":    durationMS,
		})
		return nil, err
	}

	c.lastFetchedAt = time.Now()
	if entries != nil {
		c.entries = entries
		c.fromDisk = false
		diskWriteStr := "false"
		if diskOK {
			diskWriteStr = "true"
		}
		emitEvent(ctx, "marketplace_catalog_fetch", map[string]string{
			"status":              "success",
			"failure_reason":      "",
			"marketplace":         c.name,
			"http_status":         strconv.Itoa(httpStatus),
			"entry_count":         strconv.Itoa(len(c.entries)),
			"skipped_entry_count": strconv.Itoa(skippedCount),
			"disk_cache_write_ok": diskWriteStr,
			"duration_ms":         durationMS,
		})
	} else {
		emitEvent(ctx, "marketplace_catalog_fetch", map[string]string{
			"status":              "not_modified_304",
			"failure_reason":      "",
			"skipped_entry_count": "0",
			"disk_cache_write_ok": "true",
			"marketplace":         c.name,
			"http_status":         strconv.Itoa(httpStatus),
			"entry_count":         strconv.Itoa(len(c.entries)),
			"duration_ms":         durationMS,
		})
	}
	return c.entries, nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.classifyHTTPFetchError @0x14312b440 pclntab_size=256 conf=high
func classifyHTTPFetchError(err error) string {
	if errors.Is(err, context.Canceled) {
		return "canceled"
	}
	if errors.Is(err, context.DeadlineExceeded) {
		return "timeout"
	}
	var netErr net.Error
	if errors.As(err, &netErr) && netErr.Timeout() {
		return "timeout"
	}
	return "network_error"
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*httpCatalog).fetch @0x14312b540 pclntab_size=4000 conf=high
func (c *httpCatalog) fetch(ctx context.Context) (entries []*lspb.MarketplaceCustomization, httpStatus int, skipped int, diskOK bool, failureReason string, err error) {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, c.url, nil)
	if err != nil {
		return nil, 0, 0, false, "request_init_error", fmt.Errorf("failed to request marketplace %q: %w", c.url, err)
	}
	req.Header.Set("User-Agent", codeassistclient.UserAgent(ctx, "", "", false))
	req.Header.Set("Cache-Control", "no-cache")
	if c.entries != nil {
		if c.validator.ETag != "" {
			req.Header.Set("If-None-Match", c.validator.ETag)
		}
		if c.validator.LastModified != "" {
			req.Header.Set("If-Modified-Since", c.validator.LastModified)
		}
	}

	resp, err := c.client.Do(req)
	if err != nil {
		return nil, 0, 0, false, classifyHTTPFetchError(err), fmt.Errorf("failed to fetch marketplace %q: %w", c.url, err)
	}
	// Folds (*httpCatalog).fetch.deferwrap1 @0x14313bb00 (size=64).
	defer resp.Body.Close()

	if resp.StatusCode == http.StatusNotModified && c.entries != nil {
		return nil, resp.StatusCode, 0, true, "", nil
	}
	if resp.StatusCode != http.StatusOK {
		return nil, resp.StatusCode, 0, false, "http_status_error", fmt.Errorf("marketplace %q returned status %d", c.url, resp.StatusCode)
	}

	data, err := io.ReadAll(io.LimitReader(resp.Body, maxManifestBytes+1))
	if err != nil {
		return nil, resp.StatusCode, 0, false, "body_read_error", fmt.Errorf("failed to read marketplace %q: %w", c.url, err)
	}
	if len(data) > maxManifestBytes {
		return nil, resp.StatusCode, 0, false, "exceeded_max_bytes", fmt.Errorf("marketplace %q is larger than %d bytes", c.url, maxManifestBytes)
	}

	parsed, renames, skippedCount, err := parseManifest(ctx, c.name, data, true)
	if err != nil {
		return nil, resp.StatusCode, skippedCount, false, "manifest_parse_error", err
	}

	c.renames = renames
	c.validator = cacheValidator{
		ETag:         resp.Header.Get("ETag"),
		LastModified: resp.Header.Get("Last-Modified"),
	}
	ok := c.writeToDisk(ctx, data)
	return parsed, resp.StatusCode, skippedCount, ok, "", nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*httpCatalog).loadFromDisk @0x14312c4e0 pclntab_size=1312 conf=high
func (c *httpCatalog) loadFromDisk(ctx context.Context) {
	dir := c.cacheDir()
	data, err := dir.Join("marketplace.json").ReadFile(ctx)
	if err != nil {
		if !errors.Is(err, ErrNotExist) {
			log.WarningContextf(ctx, "Failed to read the cached copy of marketplace %q: %v", c.name, err)
		}
		return
	}
	entries, renames, _, err := parseManifest(ctx, c.name, data, false)
	if err != nil {
		log.WarningContextf(ctx, "Discarding the unreadable cached copy of marketplace %q: %v", c.name, err)
		return
	}
	c.entries = entries
	c.renames = renames
	c.fromDisk = true

	if metaBytes, err := dir.Join("meta.json").ReadFile(ctx); err == nil {
		var v cacheValidator
		if err := json.Unmarshal(metaBytes, &v); err == nil {
			c.validator = v
		}
	}
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*httpCatalog).writeToDisk @0x14312ca00 pclntab_size=1504 conf=high
func (c *httpCatalog) writeToDisk(ctx context.Context, data []byte) bool {
	dir := c.cacheDir()
	if err := dir.MkdirAll(ctx, 0o755); err != nil {
		log.WarningContextf(ctx, "Failed to create the cache directory of marketplace %q: %v", c.name, err)
		return false
	}
	if err := dir.Join("marketplace.json").WriteFile(ctx, data, 0o644); err != nil {
		log.WarningContextf(ctx, "Failed to cache marketplace %q: %v", c.name, err)
		return false
	}
	metaBytes, err := json.Marshal(c.validator)
	if err != nil {
		return true
	}
	if err := dir.Join("meta.json").WriteFile(ctx, metaBytes, 0o644); err != nil {
		log.WarningContextf(ctx, "Failed to cache the validators of marketplace %q: %v", c.name, err)
	}
	return true
}

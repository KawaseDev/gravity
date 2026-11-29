package marketplace

import (
	"context"
	"errors"
	"fmt"
	"net/http"
	"strings"
	"sync"

	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
)

// Catalog is a source of marketplace customizations.
// Original interface: marketplace.Catalog.
type Catalog interface {
	Source() string
	List(ctx context.Context) ([]*lspb.MarketplaceCustomization, error)
}

// NamedCatalog is optionally implemented by catalogs backed by a named remote
// marketplace eligible for remote agent proxy queries.
// Original interface: marketplace.NamedCatalog.
type NamedCatalog interface {
	MarketplaceName() string
}

// RenameResolver is optionally implemented by catalogs that declare plugin
// renames in their manifest extensions.
// Original interface: marketplace.RenameResolver.
type RenameResolver interface {
	ResolveRename(ctx context.Context, id string) (string, bool, error)
}

// Loader caches Catalog instances constructed from "<name>=<url>" flag specs.
// Original type: marketplace.Loader (inferred from (*Loader).Catalogs @0x14312d680).
type Loader struct {
	mu       sync.Mutex
	catalogs map[string]Catalog
}

// NewLoader constructs an initialized Loader.
func NewLoader() *Loader {
	return &Loader{
		catalogs: make(map[string]Catalog),
	}
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.EntriesRAPEligible @0x14312d460 pclntab_size=544 conf=high
func EntriesRAPEligible(entries []string) bool {
	seen := make(map[string]bool, len(entries))
	count := 0
	for _, raw := range entries {
		spec := strings.TrimSpace(raw)
		if spec == "" {
			continue
		}
		name, rawURL, _, err := parseCatalogEntryWithReason(spec)
		if err != nil || seen[name] {
			continue
		}
		seen[name] = true
		if !strings.HasPrefix(rawURL, "https://") {
			return false
		}
		count++
	}
	return count > 0
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*Loader).Catalogs @0x14312d680 pclntab_size=3136 conf=high
func (l *Loader) Catalogs(ctx context.Context, specs []string, cacheRoot FSPath) []Catalog {
	l.mu.Lock()
	// Folds (*Loader).Catalogs.deferwrap1 @0x14313bb40 (size=64).
	defer l.mu.Unlock()

	if l.catalogs == nil {
		l.catalogs = make(map[string]Catalog)
	}

	seen := make(map[string]bool)
	var out []Catalog
	for _, raw := range specs {
		spec := strings.TrimSpace(raw)
		if spec == "" {
			continue
		}
		name, rawURL, reason, err := parseCatalogEntryWithReason(spec)
		if err != nil {
			log.WarningContextf(ctx, "Ignoring configured marketplace %q: %v", spec, err)
			EmitEventOnce(ctx, "mp_cfg:"+reason+":"+name, "marketplace_config_error", map[string]string{
				"config_source":  "marketplaces_flag",
				"failure_reason": reason,
				"marketplace":    name,
			})
			continue
		}
		if seen[name] {
			log.WarningContextf(ctx, "Ignoring configured marketplace %q: the name %q is already in use", spec, name)
			EmitEventOnce(ctx, "mp_cfg:duplicate_marketplace:"+name, "marketplace_config_error", map[string]string{
				"config_source":  "marketplaces_flag",
				"failure_reason": "duplicate_marketplace",
				"marketplace":    name,
			})
			continue
		}
		seen[name] = true

		cat, ok := l.catalogs[spec]
		if !ok {
			var err error
			cat, err = newCatalog(name, rawURL, cacheRoot)
			if err != nil {
				log.WarningContextf(ctx, "Ignoring configured marketplace %q: %v", spec, err)
				EmitEventOnce(ctx, "mp_cfg:unsupported_url_scheme:"+name, "marketplace_config_error", map[string]string{
					"config_source":  "marketplaces_flag",
					"failure_reason": "unsupported_url_scheme",
					"marketplace":    name,
				})
				continue
			}
			l.catalogs[spec] = cat
		}
		out = append(out, cat)
	}
	return out
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.parseCatalogEntryWithReason @0x14312e2c0 pclntab_size=320 conf=high
func parseCatalogEntryWithReason(spec string) (name, rawURL, reason string, err error) {
	before, after, ok := strings.Cut(spec, "=")
	if !ok {
		return "", "", "invalid_flag_spec", errors.New("entry is not `<name>=<url>`")
	}
	name = strings.TrimSpace(before)
	if err := ValidateMarketplaceName(name); err != nil {
		return name, "", "invalid_marketplace_name", err
	}
	rawURL = strings.TrimSpace(after)
	if rawURL == "" {
		return name, "", "empty_url", errors.New("entry has no url")
	}
	return name, rawURL, "", nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.newCatalog @0x14312e400 pclntab_size=672 conf=high
func newCatalog(name, rawURL string, cacheRoot FSPath) (Catalog, error) {
	if strings.HasPrefix(rawURL, "https://") {
		return &httpCatalog{
			name:      name,
			url:       rawURL,
			cacheRoot: cacheRoot,
			client:    &http.Client{Timeout: httpCatalogTimeout},
		}, nil
	}
	if strings.HasPrefix(rawURL, "file://") {
		return &fileCatalog{
			name: name,
			path: fileURLPath(rawURL),
		}, nil
	}
	return nil, fmt.Errorf("unsupported marketplace scheme, want https:// or file://")
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.fileURLPath @0x14312e6a0 pclntab_size=128 conf=high
func fileURLPath(rawURL string) string {
	p := strings.TrimPrefix(rawURL, "file://")
	if len(p) >= 3 && p[0] == '/' && p[2] == ':' && ((p[1] >= 'a' && p[1] <= 'z') || (p[1] >= 'A' && p[1] <= 'Z')) {
		return p[1:]
	}
	return p
}

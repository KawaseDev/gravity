package marketplace

import (
	"context"
	"fmt"
	"strconv"
	"strings"
	"sync"

	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
)

const flatPageSize = 24 // 0x18

// InvalidRequestError indicates a client-invalid request (e.g. bad page token
// or unknown group id) that should not trigger RAP fallback.
// Original type: marketplace.InvalidRequestError (size=16).
type InvalidRequestError struct {
	msg string
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*InvalidRequestError).Error @0x143123dc0 pclntab_size=32 conf=high
func (e *InvalidRequestError) Error() string {
	return e.msg
}

// Index aggregates one or more Catalogs and serves search, lookup, shelves,
// featured cards, and onboarding personas.
// Original type: marketplace.Index (size=56).
type Index struct {
	catalogs   []Catalog
	shelves    []Shelf
	killSwitch *PluginKillSwitch
}

// NewIndex creates a new Index backed by catalogs.
func NewIndex(catalogs ...Catalog) *Index {
	return &Index{catalogs: catalogs}
}

// SetShelves configures curated shelves on the index.
func (idx *Index) SetShelves(shelves []Shelf) {
	idx.shelves = shelves
}

// SetKillSwitch configures a plugin kill switch on the index.
func (idx *Index) SetKillSwitch(ks *PluginKillSwitch) {
	idx.killSwitch = ks
}

// result holds a single catalog's List outcome in allEntries.
// Original type: marketplace.result (size=40).
type result struct {
	entries []*lspb.MarketplaceCustomization
	err     error
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*Index).allEntries @0x143123de0 pclntab_size=2560 conf=high
func (idx *Index) allEntries(ctx context.Context) ([]*lspb.MarketplaceCustomization, error) {
	if len(idx.catalogs) == 0 {
		return nil, nil
	}

	results := make([]result, len(idx.catalogs))
	var wg sync.WaitGroup
	for i, cat := range idx.catalogs {
		wg.Add(1)
		// Folds (*Index).allEntries.func1 @0x14313b540 (size=256) and
		// (*Index).allEntries.func1.deferwrap1 @0x14313b640 (size=64).
		go func(i int, cat Catalog) {
			defer wg.Done()
			entries, err := cat.List(ctx)
			results[i] = result{entries: entries, err: err}
		}(i, cat)
	}
	wg.Wait()

	var (
		all       []*lspb.MarketplaceCustomization
		seen      = make(map[string]struct{})
		succeeded int
		firstErr  error
	)
	for i, r := range results {
		if r.err != nil {
			log.WarningContextf(ctx, "Marketplace %q is unavailable, omitting it: %v", idx.catalogs[i].Source(), r.err)
			if firstErr == nil {
				firstErr = r.err
			}
			continue
		}
		succeeded++
		for _, e := range r.entries {
			id := e.GetId()
			if _, dup := seen[id]; dup {
				EmitEventOnce(ctx, "collision:"+e.GetMarketplace()+":"+id, "marketplace_config_error", map[string]string{
					"config_source":    "marketplaces_flag",
					"failure_reason":   "duplicate_id_collision",
					"customization_id": id,
					"marketplace":      e.GetMarketplace(),
				})
				continue
			}
			seen[id] = struct{}{}
			all = append(all, e)
		}
	}

	if succeeded == 0 && firstErr != nil {
		return nil, fmt.Errorf("every marketplace is unavailable: %w", firstErr)
	}
	return all, nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*Index).resolveRename @0x1431247e0 pclntab_size=1408 conf=high
func (idx *Index) resolveRename(ctx context.Context, id string) (string, bool) {
	var (
		resolved string
		found    bool
	)
	for _, cat := range idx.catalogs {
		resolver, ok := cat.(RenameResolver)
		if !ok {
			continue
		}
		target, ok, err := resolver.ResolveRename(ctx, id)
		if err != nil {
			log.WarningContextf(ctx, "Failed to resolve rename for %q in %q: %v", id, cat.Source(), err)
			continue
		}
		if !ok {
			continue
		}
		if found && target != resolved {
			log.WarningContextf(ctx, "Ignoring conflicting rename for %q (%q vs %q)", id, resolved, target)
			return "", false
		}
		resolved = target
		found = true
	}
	return resolved, found
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*Index).lookupEntry @0x143124d60 pclntab_size=576 conf=high
func (idx *Index) lookupEntry(ctx context.Context, byID map[string]*lspb.MarketplaceCustomization, id string) (*lspb.MarketplaceCustomization, bool) {
	if e, ok := byID[id]; ok {
		return e, true
	}
	target, ok := idx.resolveRename(ctx, id)
	if !ok {
		return nil, false
	}
	e, ok := byID[target]
	return e, ok
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*Index).isBanned @0x143124fa0 pclntab_size=128 conf=high
func (idx *Index) isBanned(e *lspb.MarketplaceCustomization) bool {
	if idx.killSwitch == nil || e == nil {
		return false
	}
	_, banned := idx.killSwitch.Check(e.GetMarketplace(), e.GetId(), e.GetVersion())
	return banned
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*Index).entries @0x143125020 pclntab_size=352 conf=high
func (idx *Index) entries(ctx context.Context) ([]*lspb.MarketplaceCustomization, error) {
	all, err := idx.allEntries(ctx)
	if err != nil {
		return nil, err
	}
	if idx.killSwitch == nil {
		return all, nil
	}
	out := make([]*lspb.MarketplaceCustomization, 0, len(all))
	for _, e := range all {
		if !idx.isBanned(e) {
			out = append(out, e)
		}
	}
	return out, nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*Index).Get @0x143125180 pclntab_size=480 conf=high
func (idx *Index) Get(ctx context.Context, id string) (*lspb.MarketplaceCustomization, error) {
	all, err := idx.allEntries(ctx)
	if err != nil {
		return nil, err
	}
	byID := make(map[string]*lspb.MarketplaceCustomization, len(all))
	for _, e := range all {
		byID[e.GetId()] = e
	}
	e, ok := idx.lookupEntry(ctx, byID, id)
	if !ok {
		return nil, nil
	}
	return e, nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*Index).Search @0x143125360 pclntab_size=320 conf=high
func (idx *Index) Search(ctx context.Context, req *lspb.SearchMarketplaceRequest) (*lspb.SearchMarketplaceResponse, error) {
	if req.GetGroupId() != "" {
		return idx.shelfPage(ctx, req.GetGroupId(), req.GetQuery(), req.GetPageToken())
	}
	if req.GetQuery() == "" && req.GetSort() == lspb.MarketplaceSort_MARKETPLACE_SORT_UNSPECIFIED && idx.shelved() {
		return idx.browse(ctx)
	}
	entries, err := idx.entries(ctx)
	if err != nil {
		return nil, err
	}
	return flatResponse(match(entries, req.GetQuery()), req.GetPageToken())
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.match @0x1431254a0 pclntab_size=1024 conf=high
func match(entries []*lspb.MarketplaceCustomization, query string) []*lspb.MarketplaceCustomization {
	q := strings.ToLower(strings.TrimSpace(query))
	if q == "" {
		return entries
	}
	var primary, secondary []*lspb.MarketplaceCustomization
	for _, e := range entries {
		if strings.Contains(strings.ToLower(e.GetDisplayName()), q) || strings.Contains(strings.ToLower(e.GetId()), q) {
			primary = append(primary, e)
		} else if strings.Contains(strings.ToLower(e.GetDescription()), q) {
			secondary = append(secondary, e)
		}
	}
	return append(primary, secondary...)
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.flatResponse @0x1431258a0 pclntab_size=576 conf=high
func flatResponse(entries []*lspb.MarketplaceCustomization, pageToken string) (*lspb.SearchMarketplaceResponse, error) {
	offset := 0
	if pageToken != "" {
		n, err := strconv.Atoi(pageToken)
		if err != nil || n < 0 {
			return nil, &InvalidRequestError{msg: fmt.Sprintf("invalid page token %q", pageToken)}
		}
		offset = n
	}
	if offset > len(entries) {
		offset = len(entries)
	}
	page := entries[offset:]
	resp := &lspb.SearchMarketplaceResponse{}
	if len(page) > flatPageSize {
		resp.NextPageToken = strconv.Itoa(offset + flatPageSize)
		page = page[:flatPageSize]
	}
	resp.Customizations = page
	return resp, nil
}

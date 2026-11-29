package marketplace

import (
	"context"
	"errors"
	"fmt"
	"slices"
	"strconv"
	"strings"
	"sync"
	"time"

	"golang.org/x/sync/errgroup"
	"golang.org/x/sync/singleflight"
	"google.golang.org/protobuf/proto"

	v1mainpb "lsrestored/gen/google/gca/aicode/v1main_remote_agent_proxy_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
)

const (
	rapBackoffDuration   = 30 * time.Second // 0x6fc23ac00
	rapServedCacheTTL    = 5 * time.Minute  // 0x45d964b800
	rapBrowseConcurrency = 4
	rapShelfFullPageSize = 50  // 0x32
	rapMaxResolverIDs    = 200 // 0xc8
	rapResolverPageSize  = 100 // 0x64
	rapMaxResolverPages  = 3
)

// ExtensionSearcher executes a remote agent proxy SearchExtensions RPC.
// Original type: marketplace.ExtensionSearcher.
type ExtensionSearcher func(ctx context.Context, req *v1mainpb.SearchExtensionsRequest) (*v1mainpb.SearchExtensionsResponse, error)

// SearchFunc adapts a function to marketplaceinterface.Client.
// Original type: marketplace.SearchFunc.
type SearchFunc func(ctx context.Context, req *lspb.SearchMarketplaceRequest) (*lspb.SearchMarketplaceResponse, error)

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.SearchFunc.SearchMarketplace @0x1431381e0 pclntab_size=96 conf=high
// Also accounts for compiler-generated pointer wrapper (*SearchFunc).SearchMarketplace @0x14313d9e0 (size=128).
func (f SearchFunc) SearchMarketplace(ctx context.Context, req *lspb.SearchMarketplaceRequest) (*lspb.SearchMarketplaceResponse, error) {
	return f(ctx, req)
}

// RAPIndex queries the remote agent proxy SearchExtensions API and falls back
// to an Index backed by marketplace.json when RAP is unavailable or incomplete.
// Original type: marketplace.RAPIndex (size=56).
type RAPIndex struct {
	IncludeUserCount bool
	DisableFallback  bool
	OnDegraded       func(bool)
	fallback         *Index
	search           ExtensionSearcher
	catalogs         []string
}

// rapServedEntry caches whether a catalog has entries on RAP.
// Original type: marketplace.rapServedEntry (size=32).
type rapServedEntry struct {
	served  bool
	checked time.Time
}

// Package-level RAP probe/backoff state.
// Original globals: rapMu @0x14c882de0, rapServed @0x14c882de8,
// rapLastFailed @0x14c882df0, rapProbeGroup @0x14c882e08, rapNow @0x14c751188.
var (
	rapMu         sync.Mutex
	rapServed     map[string]rapServedEntry
	rapLastFailed time.Time
	rapProbeGroup singleflight.Group
	rapNow        = time.Now
)

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.NewRAPIndex @0x143133b20 pclntab_size=512 conf=high
func NewRAPIndex(fallback *Index, search ExtensionSearcher) *RAPIndex {
	r := &RAPIndex{
		fallback: fallback,
		search:   search,
	}
	if fallback != nil {
		for _, cat := range fallback.catalogs {
			if named, ok := cat.(NamedCatalog); ok {
				r.catalogs = append(r.catalogs, named.MarketplaceName())
			}
		}
	}
	return r
}

func (r *RAPIndex) reportDegraded(degraded bool) {
	if r.OnDegraded != nil {
		r.OnDegraded(degraded)
	}
}

func (r *RAPIndex) emitFallback(ctx context.Context, reason string) {
	emitEvent(ctx, "marketplace_rap_fallback", map[string]string{
		"failure_reason": reason,
	})
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.rapBackingOff @0x143133d20 pclntab_size=256 conf=high
func rapBackingOff() bool {
	rapMu.Lock()
	// Folds rapBackingOff.deferwrap1 @0x14313ce20 (size=64).
	defer rapMu.Unlock()

	if rapLastFailed.IsZero() {
		return false
	}
	return rapNow().Sub(rapLastFailed) < rapBackoffDuration
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.recordRAPFailure @0x143133e20 pclntab_size=192 conf=high
func recordRAPFailure() {
	rapMu.Lock()
	rapLastFailed = rapNow()
	rapMu.Unlock()
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.rapFailed @0x143133ee0 pclntab_size=224 conf=high
func rapFailed(ctx context.Context, err error) bool {
	if err == nil || ctx.Err() != nil {
		return false
	}
	var invalid *InvalidRequestError
	if errors.As(err, &invalid) {
		return false
	}
	recordRAPFailure()
	return true
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*RAPIndex).servesAll @0x143133fc0 pclntab_size=896 conf=high
func (r *RAPIndex) servesAll(ctx context.Context) (bool, error) {
	if len(r.catalogs) == 0 || len(r.catalogs) != len(r.fallback.catalogs) || rapBackingOff() {
		return false, nil
	}

	results := make([]bool, len(r.catalogs))
	var g errgroup.Group
	for i, cat := range r.catalogs {
		i, cat := i, cat
		// Folds (*RAPIndex).servesAll.func1 @0x14313ce60 (size=128).
		g.Go(func() error {
			ok, err := r.catalogServed(ctx, cat)
			if err != nil {
				return err
			}
			results[i] = ok
			return nil
		})
	}
	if err := g.Wait(); err != nil {
		return false, err
	}

	for i, served := range results {
		if !served {
			if !rapBackingOff() {
				cat := r.catalogs[i]
				EmitEventOnce(ctx, "rap_fallback_unserved:"+cat, "marketplace_rap_fallback", map[string]string{
					"failure_reason": "rap_has_no_entries",
					"marketplace":    cat,
				})
			}
			return false, nil
		}
	}
	return true, nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*RAPIndex).catalogServed @0x143134340 pclntab_size=832 conf=high
func (r *RAPIndex) catalogServed(ctx context.Context, catalog string) (bool, error) {
	rapMu.Lock()
	if entry, ok := rapServed[catalog]; ok && rapNow().Sub(entry.checked) < rapServedCacheTTL {
		rapMu.Unlock()
		return entry.served, nil
	}
	rapMu.Unlock()

	probeCtx := context.WithoutCancel(ctx)
	// Folds (*RAPIndex).catalogServed.func1 @0x14313cee0 (size=1056).
	ch := rapProbeGroup.DoChan(catalog, func() (any, error) {
		resp, err := r.search(probeCtx, &v1mainpb.SearchExtensionsRequest{
			Catalogs: []string{catalog},
			PageSize: 1,
		})
		if err != nil {
			log.WarningContextf(probeCtx, "Checking whether the remote agent proxy serves marketplace %q failed, serving marketplace.json for %v: %v", catalog, rapBackoffDuration, err)
			recordRAPFailure()
			r.emitFallback(probeCtx, "rap_unavailable")
			return false, nil
		}
		served := len(resp.GetExtensions()) > 0
		rapMu.Lock()
		if rapServed == nil {
			rapServed = make(map[string]rapServedEntry)
		}
		rapServed[catalog] = rapServedEntry{
			served:  served,
			checked: rapNow(),
		}
		rapMu.Unlock()
		return served, nil
	})

	select {
	case <-ctx.Done():
		return false, ctx.Err()
	case res := <-ch:
		if res.Err != nil {
			return false, res.Err
		}
		served, _ := res.Val.(bool)
		return served, nil
	}
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*RAPIndex).Search @0x143134680 pclntab_size=1696 conf=high
func (r *RAPIndex) Search(ctx context.Context, req *lspb.SearchMarketplaceRequest) (*lspb.SearchMarketplaceResponse, error) {
	pageToken := req.GetPageToken()
	if pageToken != "" {
		if n, err := strconv.Atoi(pageToken); err == nil && n >= 0 {
			if r.DisableFallback {
				return nil, fmt.Errorf("the remote agent proxy can't answer offset page token %q", pageToken)
			}
			r.reportDegraded(true)
			return r.fallback.Search(ctx, req)
		}
	}

	served, err := r.servesAll(ctx)
	if err != nil {
		return nil, err
	}
	if !served {
		if pageToken != "" {
			return nil, fmt.Errorf("the remote agent proxy can't answer page token %q now", pageToken)
		}
		if r.DisableFallback {
			return nil, errors.New("the remote agent proxy cannot serve all configured marketplaces")
		}
		r.reportDegraded(true)
		return r.fallback.Search(ctx, req)
	}

	order := v1mainpb.SearchExtensionsRequest_ENABLED_USERS
	explicitSort := true
	switch req.GetSort() {
	case lspb.MarketplaceSort_MARKETPLACE_SORT_MOST_INSTALLED:
		order = v1mainpb.SearchExtensionsRequest_ENABLED_USERS
	case lspb.MarketplaceSort_MARKETPLACE_SORT_NAME:
		order = v1mainpb.SearchExtensionsRequest_NAME
	case lspb.MarketplaceSort_MARKETPLACE_SORT_NEWEST:
		order = v1mainpb.SearchExtensionsRequest_NEWEST
	default:
		explicitSort = false
	}

	var resp *lspb.SearchMarketplaceResponse
	if req.GetGroupId() != "" {
		resp, err = r.shelfPage(ctx, req.GetGroupId(), req.GetQuery(), pageToken, order)
	} else if req.GetQuery() == "" && !explicitSort && r.fallback.shelved() {
		resp, err = r.browse(ctx)
	} else {
		resp, err = r.page(ctx, &v1mainpb.SearchExtensionsRequest{
			Query:    strings.TrimSpace(req.GetQuery()),
			Catalogs: r.catalogs,
		}, flatPageSize, pageToken, order)
	}

	if rapFailed(ctx, err) {
		if pageToken == "" && !r.DisableFallback {
			log.WarningContextf(ctx, "The remote agent proxy couldn't answer a marketplace request, serving marketplace.json: %v", err)
			r.emitFallback(ctx, "rap_request_failed")
			r.reportDegraded(true)
			return r.fallback.Search(ctx, req)
		}
	}
	return resp, err
}

func (r *RAPIndex) shelfQuery(shelfID string) *v1mainpb.SearchExtensionsRequest {
	req := &v1mainpb.SearchExtensionsRequest{
		Catalogs: r.catalogs,
	}
	if shelfID == moreShelfID {
		excluded := make([]string, 0, len(r.fallback.shelves))
		for _, s := range r.fallback.shelves {
			excluded = append(excluded, "shelf:"+s.ID)
		}
		req.ExcludeCategories = excluded
	} else {
		req.Categories = []string{"shelf:" + shelfID}
	}
	return req
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*RAPIndex).shelfPage @0x143134d20 pclntab_size=1760 conf=high
func (r *RAPIndex) shelfPage(ctx context.Context, groupID, query, pageToken string, order v1mainpb.SearchExtensionsRequest_Order) (*lspb.SearchMarketplaceResponse, error) {
	isMore := groupID == moreShelfID
	var shelf Shelf
	if !isMore {
		var ok bool
		shelf, ok = r.fallback.findShelf(groupID)
		if !ok {
			return nil, &InvalidRequestError{msg: fmt.Sprintf("unknown group %q", groupID)}
		}
	}
	req := r.shelfQuery(groupID)
	req.Query = strings.TrimSpace(query)
	pageSize := int32(flatPageSize)
	if !isMore && len(shelf.EntryIDs) < rapShelfFullPageSize {
		pageSize = rapShelfFullPageSize
	}
	return r.page(ctx, req, pageSize, pageToken, order)
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*RAPIndex).browse @0x143135400 pclntab_size=2880 conf=high
func (r *RAPIndex) browse(ctx context.Context) (*lspb.SearchMarketplaceResponse, error) {
	shelves := r.fallback.orderedShelves()
	pages := make([]*lspb.SearchMarketplaceResponse, len(shelves))

	g, gCtx := errgroup.WithContext(ctx)
	g.SetLimit(rapBrowseConcurrency)
	for i, s := range shelves {
		i, s := i, s
		req := r.shelfQuery(s.ID)
		pageSize := int32(browseMoreLimit)
		if s.ID != moreShelfID && len(s.EntryIDs) < rapShelfFullPageSize {
			pageSize = rapShelfFullPageSize
		}
		// Folds (*RAPIndex).browse.func1 @0x14313d300 (size=416).
		g.Go(func() error {
			p, err := r.page(gCtx, req, pageSize, "", v1mainpb.SearchExtensionsRequest_ENABLED_USERS)
			if err != nil {
				return fmt.Errorf("shelf %q: %w", s.ID, err)
			}
			pages[i] = p
			return nil
		})
	}
	if err := g.Wait(); err != nil {
		return nil, err
	}

	resp := &lspb.SearchMarketplaceResponse{}
	added := make(map[string]bool)
	for i, s := range shelves {
		p := pages[i]
		if len(p.GetCustomizations()) == 0 {
			continue
		}
		group := &lspb.ResultGroup{
			Id:            s.ID,
			DisplayName:   s.DisplayName,
			Description:   s.Description,
			NextPageToken: p.GetNextPageToken(),
		}
		for _, e := range p.GetCustomizations() {
			id := e.GetId()
			group.MemberIds = append(group.MemberIds, id)
			if !added[id] {
				added[id] = true
				resp.Customizations = append(resp.Customizations, e)
			}
		}
		resp.Groups = append(resp.Groups, group)
	}
	return resp, nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*RAPIndex).page @0x143135f40 pclntab_size=672 conf=high
func (r *RAPIndex) page(ctx context.Context, req *v1mainpb.SearchExtensionsRequest, pageSize int32, pageToken string, order v1mainpb.SearchExtensionsRequest_Order) (*lspb.SearchMarketplaceResponse, error) {
	req.Order = order
	req.PageSize = pageSize
	req.PageToken = pageToken

	raw, err := r.search(ctx, req)
	if err != nil {
		return nil, err
	}
	converted := r.entries(ctx, raw.GetExtensions())
	filtered := make([]*lspb.MarketplaceCustomization, 0, len(converted))
	for _, e := range converted {
		if !r.fallback.isBanned(e) {
			filtered = append(filtered, e)
		}
	}
	return &lspb.SearchMarketplaceResponse{
		Customizations: filtered,
		NextPageToken:  raw.GetNextPageToken(),
	}, nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*RAPIndex).Get @0x1431361e0 pclntab_size=1344 conf=high
func (r *RAPIndex) Get(ctx context.Context, id string) (*lspb.MarketplaceCustomization, error) {
	ids := rapIDs([]string{id})
	if len(ids) == 0 {
		if r.DisableFallback {
			return nil, fmt.Errorf("id %q is not a valid remote agent proxy plugin id", id)
		}
		r.reportDegraded(true)
		return r.fallback.Get(ctx, id)
	}
	served, err := r.servesAll(ctx)
	if err != nil {
		return nil, err
	}
	if !served {
		if r.DisableFallback {
			return nil, errors.New("the remote agent proxy cannot serve all configured marketplaces")
		}
		r.reportDegraded(true)
		return r.fallback.Get(ctx, id)
	}
	raw, err := r.search(ctx, &v1mainpb.SearchExtensionsRequest{
		Catalogs:     r.catalogs,
		ExtensionIds: ids,
		PageSize:     1,
	})
	if rapFailed(ctx, err) {
		if !r.DisableFallback {
			log.WarningContextf(ctx, "The remote agent proxy couldn't look up %q, serving marketplace.json: %v", id, err)
			r.emitFallback(ctx, "rap_request_failed")
			r.reportDegraded(true)
			return r.fallback.Get(ctx, id)
		}
	}
	if err != nil {
		return nil, err
	}
	entries := r.entries(ctx, raw.GetExtensions())
	if len(entries) == 0 {
		return nil, nil
	}
	return entries[0], nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*RAPIndex).entries @0x143136720 pclntab_size=2272 conf=high
func (r *RAPIndex) entries(ctx context.Context, exts []*v1mainpb.CatalogExtension) []*lspb.MarketplaceCustomization {
	out := make([]*lspb.MarketplaceCustomization, 0, len(exts))
	for _, ext := range exts {
		if ext == nil || ext.GetType() != v1mainpb.CatalogExtension_PLUGIN {
			continue
		}
		catalog := ext.GetCatalog()
		if !slices.Contains(r.catalogs, catalog) {
			continue
		}
		entry, reason, err := pluginEntry(catalog, extensionPlugin(ext))
		if err != nil {
			log.WarningContextf(ctx, "Skipping plugin %q of marketplace %q from the remote agent proxy: %v", ext.GetName(), catalog, err)
			EmitEventOnce(ctx, "rap_skipped:"+catalog+":"+ext.GetName(), "marketplace_manifest_entry_skipped", map[string]string{
				"source":         "remote_agent_proxy",
				"marketplace":    catalog,
				"failure_reason": reason,
			})
			continue
		}
		if r.IncludeUserCount {
			if count := ext.GetMetrics().GetEnabledUserCount(); count > 0 {
				entry.UserCount = proto.Int64(count)
			}
		}
		if ts := ext.GetFirstSyncTime(); ts != nil {
			entry.FirstSeenTime = ts
		}
		out = append(out, entry)
	}
	r.reportDegraded(false)
	return out
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.extensionPlugin @0x143137000 pclntab_size=768 conf=high
func extensionPlugin(ext *v1mainpb.CatalogExtension) manifestPlugin {
	d := ext.GetDetails()
	return manifestPlugin{
		Name:        ext.GetName(),
		DisplayName: d.GetDisplayName(),
		Description: d.GetDescription(),
		Version:     d.GetVersion(),
		Logo:        d.GetLogoUrl(),
		Source: manifestSource{
			Type:   "archive",
			URL:    d.GetArchiveUrl(),
			Sha256: d.GetArchiveSha256(),
		},
		Author: PluginAuthorJSON{
			Name: d.GetAuthorName(),
			URL:  d.GetAuthorUrl(),
		},
		Homepage:   LenientString(d.GetHomepageUrl()),
		Repository: RepoURLJSON(d.GetRepositoryUrl()),
	}
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.rapIDs @0x143137300 pclntab_size=832 conf=high
func rapIDs(raw []string) []string {
	seen := make(map[string]bool, len(raw))
	var out []string
	for _, s := range raw {
		id := strings.TrimSpace(s)
		if !entryIDRe.MatchString(id) || seen[id] {
			continue
		}
		seen[id] = true
		out = append(out, id)
		if len(out) == rapMaxResolverIDs {
			break
		}
	}
	return out
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*RAPIndex).rapResolver @0x143137640 pclntab_size=1056 conf=high
func (r *RAPIndex) rapResolver(ctx context.Context, ids []string) (func(string) (*lspb.MarketplaceCustomization, bool), error) {
	validIDs := rapIDs(ids)
	byID := make(map[string]*lspb.MarketplaceCustomization, len(validIDs))
	if len(validIDs) > 0 {
		pageToken := ""
		for pageNum := 0; ; pageNum++ {
			if pageNum >= rapMaxResolverPages {
				return nil, errors.New("looking up marketplace entries took too many pages")
			}
			raw, err := r.search(ctx, &v1mainpb.SearchExtensionsRequest{
				Catalogs:     r.catalogs,
				ExtensionIds: validIDs,
				Order:        v1mainpb.SearchExtensionsRequest_ENABLED_USERS,
				PageSize:     rapResolverPageSize,
				PageToken:    pageToken,
			})
			if err != nil {
				return nil, err
			}
			converted := r.entries(ctx, raw.GetExtensions())
			byConvertedID := make(map[string]*lspb.MarketplaceCustomization, len(converted))
			for _, e := range converted {
				byID[e.GetId()] = e
				byConvertedID[e.GetId()] = e
			}
			for _, ext := range raw.GetExtensions() {
				canonicalID := ext.GetCatalog() + "/plugin/" + ext.GetName()
				entry, ok := byConvertedID[canonicalID]
				if !ok {
					continue
				}
				for _, former := range ext.GetDetails().GetFormerIds() {
					if _, exists := byID[former]; !exists {
						byID[former] = entry
					}
				}
			}
			pageToken = raw.GetNextPageToken()
			if pageToken == "" {
				break
			}
		}
	}

	// Folds (*RAPIndex).rapResolver.func1 @0x14313d4a0 (size=96).
	return func(id string) (*lspb.MarketplaceCustomization, bool) {
		e, ok := byID[strings.TrimSpace(id)]
		return e, ok
	}, nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*RAPIndex).Featured @0x143137a60 pclntab_size=1152 conf=high
func (r *RAPIndex) Featured(ctx context.Context, cards []FeaturedCard) (*lspb.GetMarketplaceFeaturedResponse, error) {
	if len(cards) == 0 {
		return r.fallback.Featured(ctx, cards)
	}
	served, err := r.servesAll(ctx)
	if err != nil {
		return nil, err
	}
	if !served {
		if r.DisableFallback {
			return nil, errors.New("the remote agent proxy cannot serve all configured marketplaces")
		}
		r.reportDegraded(true)
		return r.fallback.Featured(ctx, cards)
	}

	var allIDs []string
	for _, card := range cards {
		allIDs = append(allIDs, card.EntryIDs...)
	}
	resolver, err := r.rapResolver(ctx, allIDs)
	if rapFailed(ctx, err) {
		if !r.DisableFallback {
			log.WarningContextf(ctx, "The remote agent proxy couldn't resolve featured cards, serving marketplace.json: %v", err)
			r.emitFallback(ctx, "rap_request_failed")
			r.reportDegraded(true)
			return r.fallback.Featured(ctx, cards)
		}
	}
	if err != nil {
		return nil, err
	}
	return r.fallback.featured(ctx, cards, resolver), nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*RAPIndex).OnboardingPersonas @0x143137ee0 pclntab_size=768 conf=high
func (r *RAPIndex) OnboardingPersonas(ctx context.Context, cfg *lspb.OnboardingPersonasConfig) (*lspb.GetOnboardingPersonasResponse, error) {
	served, err := r.servesAll(ctx)
	if err != nil {
		return nil, err
	}
	if !served {
		if r.DisableFallback {
			return nil, errors.New("the remote agent proxy cannot serve all configured marketplaces")
		}
		r.reportDegraded(true)
		return r.fallback.OnboardingPersonas(ctx, cfg)
	}

	// Folds (*RAPIndex).OnboardingPersonas.func1 @0x14313d500 (size=928).
	resp, err := r.fallback.onboardingPersonas(ctx, cfg, func() (func(string) (*lspb.MarketplaceCustomization, bool), error) {
		var ids []string
		for _, p := range cfg.GetPersonas() {
			for _, s := range p.GetSuggestions() {
				if cid := s.GetCustomizationId(); cid != "" {
					ids = append(ids, cid)
				}
			}
		}
		if cp := cfg.GetCustomPersona(); cp != nil {
			for _, s := range cp.GetSuggestions() {
				if cid := s.GetCustomizationId(); cid != "" {
					ids = append(ids, cid)
				}
			}
		}
		return r.rapResolver(ctx, ids)
	})
	if rapFailed(ctx, err) {
		if !r.DisableFallback {
			log.WarningContextf(ctx, "The remote agent proxy couldn't resolve onboarding personas, serving marketplace.json: %v", err)
			r.emitFallback(ctx, "rap_request_failed")
			r.reportDegraded(true)
			return r.fallback.OnboardingPersonas(ctx, cfg)
		}
	}
	return resp, err
}

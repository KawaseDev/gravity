package marketplace

import (
	"context"
	"slices"
	"strings"
	"sync"
	"time"

	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
)

const (
	featuredDefaultRetryBase    = 1 * time.Minute // 0xdf8475800
	featuredDefaultFetchTimeout = 3 * time.Second // 0xb2d05e00
	featuredRefreshInterval     = 24 * time.Hour  // 0x4e94914f0000
	featuredMaxPluginsPerShelf  = 10              // 0xa
	featuredMaxDescRunes        = 150             // 0x96
)

// WarmPolicy controls FeaturedCache startup delay, retry backoff, and fetch timeout.
// Original type: marketplace.WarmPolicy (size=40).
type WarmPolicy struct {
	StartupDelay func() time.Duration
	RetryBase    time.Duration
	RetryMax     time.Duration
	Jitter       func(time.Duration) time.Duration
	FetchTimeout time.Duration
}

func (p WarmPolicy) fetchTimeout() time.Duration {
	if p.FetchTimeout <= 0 {
		return featuredDefaultFetchTimeout
	}
	return p.FetchTimeout
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.WarmPolicy.retryInterval @0x143125ae0 pclntab_size=160 conf=high
func (p WarmPolicy) retryInterval(failures int) time.Duration {
	d := p.RetryBase
	if d <= 0 {
		d = featuredDefaultRetryBase
	}
	maxD := p.RetryMax
	if maxD < d {
		maxD = d
	}
	for failures > 1 && d < maxD {
		d += d
		failures--
	}
	if d > maxD {
		d = maxD
	}
	if p.Jitter != nil {
		d = p.Jitter(d)
	}
	return d
}

// FeaturedCache caches featured shelves derived from marketplace browse results
// and refreshes them asynchronously in the background.
// Original type: marketplace.FeaturedCache (size=176).
type FeaturedCache struct {
	client        Client
	policy        WarmPolicy
	now           func() time.Time
	stopCtx       context.Context
	stopCancel    context.CancelFunc
	mu            sync.Mutex
	attempted     bool
	closed        bool
	latest        []FeaturedShelf
	refreshAt     time.Time
	coldFailures  int
	inflight      chan struct{}
	rewarmOnEmpty bool
}

// FeaturedCard describes a curated featured promotion card.
// Original type: marketplace.FeaturedCard (size=88).
type FeaturedCard struct {
	ID          string
	Eyebrow     string
	DisplayName string
	Description string
	EntryIDs    []string
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.NewFeaturedCacheWithPolicy @0x143125b80 pclntab_size=384 conf=high
func NewFeaturedCacheWithPolicy(client Client, policy WarmPolicy) *FeaturedCache {
	stopCtx, stopCancel := context.WithCancel(context.Background())
	return &FeaturedCache{
		client:     client,
		policy:     policy,
		now:        time.Now,
		stopCtx:    stopCtx,
		stopCancel: stopCancel,
	}
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*FeaturedCache).StartupDelay @0x143125d00 pclntab_size=96 conf=high
func (c *FeaturedCache) StartupDelay() time.Duration {
	if c == nil || c.policy.StartupDelay == nil {
		return 0
	}
	d := c.policy.StartupDelay()
	if d <= 0 {
		return 0
	}
	return d
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*FeaturedCache).Featured @0x143125d60 pclntab_size=480 conf=high
func (c *FeaturedCache) Featured(ctx context.Context) []FeaturedShelf {
	if c == nil || c.client == nil {
		return nil
	}
	c.mu.Lock()
	// Folds (*FeaturedCache).Featured.deferwrap1 @0x14313b680 (size=64).
	defer c.mu.Unlock()

	if !c.closed && (!c.attempted || !c.now().Before(c.refreshAt)) {
		c.startFetchLocked(ctx)
	}
	return c.latest
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*FeaturedCache).Warm @0x143125f40 pclntab_size=448 conf=high
func (c *FeaturedCache) Warm(ctx context.Context) {
	if c == nil || c.client == nil {
		return
	}
	c.mu.Lock()
	// Folds (*FeaturedCache).Warm.deferwrap1 @0x14313b6c0 (size=64).
	defer c.mu.Unlock()

	if c.closed || ctx.Err() != nil {
		return
	}
	if c.inflight != nil {
		c.rewarmOnEmpty = true
		return
	}
	if !c.attempted || (len(c.latest) == 0 && c.coldFailures == 0) || !c.now().Before(c.refreshAt) {
		c.startFetchLocked(ctx)
	}
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*FeaturedCache).Close @0x143126100 pclntab_size=224 conf=high
func (c *FeaturedCache) Close() {
	if c == nil {
		return
	}
	c.mu.Lock()
	c.closed = true
	cancel := c.stopCancel
	c.mu.Unlock()
	if cancel != nil {
		cancel()
	}
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*FeaturedCache).startFetchLocked @0x1431261e0 pclntab_size=320 conf=high
func (c *FeaturedCache) startFetchLocked(ctx context.Context) <-chan struct{} {
	if c.inflight != nil {
		return c.inflight
	}
	done := make(chan struct{})
	c.inflight = done

	// Folds (*FeaturedCache).startFetchLocked.func1 @0x14313b700 (size=640) and
	// (*FeaturedCache).startFetchLocked.func1.deferwrap1 @0x14313b980 (size=64).
	go func() {
		defer close(done)
		for {
			shelves, err := c.fetchOnce(ctx)
			c.mu.Lock()
			if err == nil {
				c.latest = shelves
			}
			if c.rewarmOnEmpty && !c.closed && err == nil && len(c.latest) == 0 {
				c.rewarmOnEmpty = false
				c.mu.Unlock()
				continue
			}
			c.rewarmOnEmpty = false
			c.inflight = nil
			c.attempted = true
			var nextDelay time.Duration
			if err != nil && len(c.latest) == 0 {
				c.coldFailures++
				nextDelay = c.policy.retryInterval(c.coldFailures)
			} else {
				if err == nil {
					c.coldFailures = 0
				}
				nextDelay = featuredRefreshInterval
			}
			c.refreshAt = c.now().Add(nextDelay)
			c.mu.Unlock()
			return
		}
	}()
	return done
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*FeaturedCache).fetchOnce @0x143126320 pclntab_size=864 conf=high
func (c *FeaturedCache) fetchOnce(ctx context.Context) ([]FeaturedShelf, error) {
	fetchCtx, cancel := context.WithTimeout(context.WithoutCancel(ctx), c.policy.fetchTimeout())
	defer cancel()

	if c.stopCtx != nil {
		stop := context.AfterFunc(c.stopCtx, cancel)
		// Folds (*FeaturedCache).fetchOnce.deferwrap1 @0x14313b9c0 (size=32).
		defer stop()
	}

	shelves, err := c.fetch(fetchCtx)
	if err != nil && (c.stopCtx == nil || c.stopCtx.Err() == nil) {
		log.WarningContextf(fetchCtx, "Failed to fetch featured marketplace plugins: %v", err)
	}
	return shelves, err
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*FeaturedCache).fetch @0x143126680 pclntab_size=160 conf=high
func (c *FeaturedCache) fetch(ctx context.Context) ([]FeaturedShelf, error) {
	resp, err := c.client.SearchMarketplace(ctx, &lspb.SearchMarketplaceRequest{})
	if err != nil {
		return nil, err
	}
	return featuredFromBrowse(resp), nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.featuredFromBrowse @0x143126720 pclntab_size=1792 conf=high
func featuredFromBrowse(resp *lspb.SearchMarketplaceResponse) []FeaturedShelf {
	byID := make(map[string]*lspb.MarketplaceCustomization, len(resp.GetCustomizations()))
	for _, c := range resp.GetCustomizations() {
		byID[c.GetId()] = c
	}

	seen := make(map[string]bool)
	var out []FeaturedShelf
	for _, g := range resp.GetGroups() {
		shelf := FeaturedShelf{
			Name:        g.GetDisplayName(),
			Description: g.GetDescription(),
		}
		hasPlugin := false
		for _, id := range g.GetMemberIds() {
			c, ok := byID[id]
			if !ok || c.GetPlugin() == nil {
				continue
			}
			hasPlugin = true
			if seen[id] || len(shelf.Plugins) == featuredMaxPluginsPerShelf {
				continue
			}
			seen[id] = true
			shelf.Plugins = append(shelf.Plugins, FeaturedPlugin{
				Marketplace: c.GetMarketplace(),
				ID:          c.GetId(),
				Name:        c.GetDisplayName(),
				Description: featuredDescription(c.GetDescription()),
			})
		}
		if hasPlugin && shelf.Name != "" {
			out = append(out, shelf)
		}
	}
	return out
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.featuredDescription @0x143126e20 pclntab_size=288 conf=high
func featuredDescription(desc string) string {
	s := strings.Join(strings.Fields(desc), " ")
	if idx := strings.Index(s, ". "); idx >= 0 {
		s = s[:idx+1]
	}
	runes := []rune(s)
	if len(runes) <= featuredMaxDescRunes {
		return s
	}
	return strings.TrimSpace(string(runes[:featuredMaxDescRunes])) + "…"
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.FeaturedCardsFromProto @0x143126f40 pclntab_size=2976 conf=high
func FeaturedCardsFromProto(ctx context.Context, promo *lspb.CustomizationsFeaturedPromotions) []FeaturedCard {
	if promo == nil {
		return nil
	}
	seen := make(map[string]bool)
	var cards []FeaturedCard
	for _, card := range promo.GetCards() {
		id := card.GetId()
		if id == "" {
			displayName := card.GetDisplayName()
			log.WarningContextf(ctx, "Featured card %q has no id, skipping it", displayName)
			EmitEventOnce(ctx, "featured_cfg:missing_card_id:"+displayName, "marketplace_config_error", map[string]string{
				"config_source":  "featured_flag",
				"failure_reason": "missing_card_id",
			})
			continue
		}
		if seen[id] {
			log.WarningContextf(ctx, "Featured card id %q is already in use, skipping it", id)
			EmitEventOnce(ctx, "featured_cfg:duplicate_card_id:"+id, "marketplace_config_error", map[string]string{
				"config_source":  "featured_flag",
				"failure_reason": "duplicate_card_id",
				"card_id":        id,
			})
			continue
		}
		entryIDs := card.GetCustomizationIds()
		if len(entryIDs) == 0 {
			log.WarningContextf(ctx, "Featured card %q names no customizations, skipping it", id)
			EmitEventOnce(ctx, "featured_cfg:empty_customization_ids:"+id, "marketplace_config_error", map[string]string{
				"config_source":  "featured_flag",
				"failure_reason": "empty_customization_ids",
				"card_id":        id,
			})
			continue
		}
		seen[id] = true
		cards = append(cards, FeaturedCard{
			ID:          id,
			Eyebrow:     card.GetEyebrow(),
			DisplayName: card.GetDisplayName(),
			Description: card.GetDescription(),
			EntryIDs:    slices.Clone(entryIDs),
		})
	}
	return cards
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*Index).Featured @0x143127ae0 pclntab_size=608 conf=high
func (idx *Index) Featured(ctx context.Context, cards []FeaturedCard) (*lspb.GetMarketplaceFeaturedResponse, error) {
	if len(cards) == 0 {
		return &lspb.GetMarketplaceFeaturedResponse{}, nil
	}
	all, err := idx.allEntries(ctx)
	if err != nil {
		return nil, err
	}
	byID := make(map[string]*lspb.MarketplaceCustomization, len(all))
	for _, e := range all {
		byID[e.GetId()] = e
	}
	// Folds (*Index).Featured.func1 @0x14313b9e0 (size=96).
	resolve := func(id string) (*lspb.MarketplaceCustomization, bool) {
		return idx.lookupEntry(ctx, byID, id)
	}
	return idx.featured(ctx, cards, resolve), nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*Index).featured @0x143127d40 pclntab_size=2080 conf=high
func (idx *Index) featured(ctx context.Context, cards []FeaturedCard, resolve func(string) (*lspb.MarketplaceCustomization, bool)) *lspb.GetMarketplaceFeaturedResponse {
	resp := &lspb.GetMarketplaceFeaturedResponse{}
	added := make(map[string]bool)

	for _, card := range cards {
		var memberIDs []string
		cardSeen := make(map[string]bool, len(card.EntryIDs))
		for _, entryID := range card.EntryIDs {
			e, ok := resolve(entryID)
			if !ok {
				EmitEventOnce(ctx, "featured_missing:"+card.ID+":"+entryID, "marketplace_featured_dangling_ref", map[string]string{
					"reason":           "missing_from_catalog",
					"card_id":          card.ID,
					"customization_id": entryID,
				})
				continue
			}
			if idx.isBanned(e) {
				continue
			}
			cid := e.GetId()
			if cardSeen[cid] {
				continue
			}
			cardSeen[cid] = true
			memberIDs = append(memberIDs, cid)
			if !added[cid] {
				added[cid] = true
				resp.Customizations = append(resp.Customizations, e)
			}
		}
		if len(memberIDs) == 0 {
			continue
		}
		resp.Featured = append(resp.Featured, &lspb.FeaturedCard{
			Id:          card.ID,
			Eyebrow:     card.Eyebrow,
			DisplayName: card.DisplayName,
			Description: card.Description,
			MemberIds:   memberIDs,
		})
	}
	return resp
}

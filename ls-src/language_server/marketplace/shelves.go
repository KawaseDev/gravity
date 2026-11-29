package marketplace

import (
	"context"
	"fmt"
	"slices"
	"sort"
	"strconv"

	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
)

const (
	moreShelfID          = "more"
	moreShelfDisplayName = "More Plugins"
	moreShelfDescription = "Explore other marketplace customizations"
	moreShelfPosition    = 1000
	browseMoreLimit      = 6
)

// Shelf describes a curated shelf of marketplace entries.
// Original type: marketplace.Shelf (size=80).
type Shelf struct {
	ID          string
	DisplayName string
	Description string
	EntryIDs    []string
	Position    int32
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.ShelvesFromProto @0x143138240 pclntab_size=3008 conf=high
func ShelvesFromProto(ctx context.Context, promo *lspb.PluginPromotions) []Shelf {
	if promo == nil {
		return nil
	}
	seen := map[string]bool{
		moreShelfID: true,
	}
	var shelves []Shelf
	for _, s := range promo.GetShelves() {
		id := s.GetId()
		displayName := s.GetDisplayName()
		if id == "" {
			log.WarningContextf(ctx, "Curated shelf %q has no id, skipping it", displayName)
			EmitEventOnce(ctx, "shelf_cfg:missing_shelf_id:"+displayName, "marketplace_config_error", map[string]string{
				"config_source":  "shelves_flag",
				"failure_reason": "missing_shelf_id",
			})
			continue
		}
		if seen[id] {
			log.WarningContextf(ctx, "Curated shelf id %q is already in use, skipping it", id)
			EmitEventOnce(ctx, "shelf_cfg:duplicate_shelf_id:"+id, "marketplace_config_error", map[string]string{
				"config_source":  "shelves_flag",
				"failure_reason": "duplicate_shelf_id",
				"shelf_id":       id,
			})
			continue
		}
		if displayName == "" {
			log.WarningContextf(ctx, "Curated shelf %q has no display name, skipping it", id)
			EmitEventOnce(ctx, "shelf_cfg:missing_display_name:"+id, "marketplace_config_error", map[string]string{
				"config_source":  "shelves_flag",
				"failure_reason": "missing_display_name",
				"shelf_id":       id,
			})
			continue
		}
		entryIDs := s.GetCustomizationIds()
		if len(entryIDs) == 0 {
			log.WarningContextf(ctx, "Curated shelf %q names no customizations, skipping it", id)
			EmitEventOnce(ctx, "shelf_cfg:empty_customization_ids:"+id, "marketplace_config_error", map[string]string{
				"config_source":  "shelves_flag",
				"failure_reason": "empty_customization_ids",
				"shelf_id":       id,
			})
			continue
		}
		seen[id] = true
		shelves = append(shelves, Shelf{
			ID:          id,
			DisplayName: displayName,
			Description: s.GetDescription(),
			EntryIDs:    slices.Clone(entryIDs),
			Position:    s.GetPosition(),
		})
	}
	return shelves
}

func (idx *Index) shelved() bool {
	return len(idx.shelves) > 0
}

func (idx *Index) findShelf(id string) (Shelf, bool) {
	for _, s := range idx.shelves {
		if s.ID == id {
			return s, true
		}
	}
	return Shelf{}, false
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*Index).orderedShelves @0x143138e00 pclntab_size=448 conf=high
func (idx *Index) orderedShelves() []Shelf {
	out := make([]Shelf, len(idx.shelves)+1)
	copy(out, idx.shelves)
	out[len(idx.shelves)] = Shelf{
		ID:          moreShelfID,
		DisplayName: moreShelfDisplayName,
		Description: moreShelfDescription,
		Position:    moreShelfPosition,
	}
	// Folds (*Index).orderedShelves.func1 @0x14313d8a0 (size=96).
	sort.SliceStable(out, func(i, j int) bool {
		return out[i].Position < out[j].Position
	})
	return out
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*Index).shelfPage @0x143138fc0 pclntab_size=1216 conf=high
func (idx *Index) shelfPage(ctx context.Context, groupID, query, pageToken string) (*lspb.SearchMarketplaceResponse, error) {
	isMore := groupID == moreShelfID
	var shelf Shelf
	if !isMore {
		var ok bool
		shelf, ok = idx.findShelf(groupID)
		if !ok {
			return nil, &InvalidRequestError{msg: fmt.Sprintf("unknown group %q", groupID)}
		}
	}

	all, err := idx.allEntries(ctx)
	if err != nil {
		return nil, err
	}
	byID := make(map[string]*lspb.MarketplaceCustomization, len(all))
	for _, e := range all {
		byID[e.GetId()] = e
	}

	if !isMore {
		members := idx.members(ctx, shelf, byID)
		return &lspb.SearchMarketplaceResponse{
			Customizations: match(members, query),
		}, nil
	}

	unshelved := idx.unshelved(ctx, all, byID)
	return flatResponse(match(unshelved, query), pageToken)
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*Index).browse @0x143139480 pclntab_size=1568 conf=high
func (idx *Index) browse(ctx context.Context) (*lspb.SearchMarketplaceResponse, error) {
	all, err := idx.allEntries(ctx)
	if err != nil {
		return nil, err
	}
	byID := make(map[string]*lspb.MarketplaceCustomization, len(all))
	for _, e := range all {
		byID[e.GetId()] = e
	}

	resp := &lspb.SearchMarketplaceResponse{}
	added := make(map[string]bool)

	for _, s := range idx.orderedShelves() {
		var (
			entries       []*lspb.MarketplaceCustomization
			nextPageToken string
		)
		if s.ID == moreShelfID {
			entries = idx.unshelved(ctx, all, byID)
			if len(entries) > browseMoreLimit {
				entries = entries[:browseMoreLimit]
				nextPageToken = strconv.Itoa(browseMoreLimit)
			}
		} else {
			entries = idx.members(ctx, s, byID)
		}
		if len(entries) == 0 {
			continue
		}

		memberIDs := make([]string, 0, len(entries))
		for _, e := range entries {
			id := e.GetId()
			memberIDs = append(memberIDs, id)
			if !added[id] {
				added[id] = true
				resp.Customizations = append(resp.Customizations, e)
			}
		}
		resp.Groups = append(resp.Groups, &lspb.ResultGroup{
			Id:            s.ID,
			DisplayName:   s.DisplayName,
			Description:   s.Description,
			MemberIds:     memberIDs,
			NextPageToken: nextPageToken,
		})
	}
	return resp, nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*Index).unshelved @0x143139aa0 pclntab_size=1216 conf=high
func (idx *Index) unshelved(ctx context.Context, all []*lspb.MarketplaceCustomization, byID map[string]*lspb.MarketplaceCustomization) []*lspb.MarketplaceCustomization {
	shelvedIDs := make(map[string]bool)
	for _, s := range idx.shelves {
		for _, entryID := range s.EntryIDs {
			if e, ok := idx.lookupEntry(ctx, byID, entryID); ok {
				shelvedIDs[e.GetId()] = true
			}
		}
	}
	var out []*lspb.MarketplaceCustomization
	for _, e := range all {
		if shelvedIDs[e.GetId()] || idx.isBanned(e) {
			continue
		}
		out = append(out, e)
	}
	return out
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*Index).members @0x143139f60 pclntab_size=1600 conf=high
func (idx *Index) members(ctx context.Context, shelf Shelf, byID map[string]*lspb.MarketplaceCustomization) []*lspb.MarketplaceCustomization {
	var out []*lspb.MarketplaceCustomization
	seen := make(map[string]bool, len(shelf.EntryIDs))
	for _, entryID := range shelf.EntryIDs {
		e, ok := idx.lookupEntry(ctx, byID, entryID)
		if !ok {
			EmitEventOnce(ctx, "shelf_missing:"+shelf.ID+":"+entryID, "marketplace_shelf_dangling_ref", map[string]string{
				"reason":           "missing_from_catalog",
				"shelf_id":         shelf.ID,
				"customization_id": entryID,
			})
			continue
		}
		if idx.isBanned(e) {
			continue
		}
		cid := e.GetId()
		if seen[cid] {
			continue
		}
		seen[cid] = true
		out = append(out, e)
	}
	return out
}

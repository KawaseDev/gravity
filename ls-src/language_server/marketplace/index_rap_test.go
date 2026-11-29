package marketplace

import (
	"context"
	"errors"
	"fmt"
	"strings"
	"sync/atomic"
	"testing"
	"time"

	"google.golang.org/protobuf/proto"
	"google.golang.org/protobuf/types/known/timestamppb"

	v1mainpb "lsrestored/gen/google/gca/aicode/v1main_remote_agent_proxy_go_proto"
	jetboxpb "lsrestored/gen/third_party/jetski/jetbox_state_pb/jetbox_state_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
)

type stubCatalog struct {
	name    string
	source  string
	entries []*lspb.MarketplaceCustomization
	renames map[string]string
	err     error
}

func (s *stubCatalog) Source() string          { return s.source }
func (s *stubCatalog) MarketplaceName() string { return s.name }
func (s *stubCatalog) List(_ context.Context) ([]*lspb.MarketplaceCustomization, error) {
	if s.err != nil {
		return nil, s.err
	}
	return s.entries, nil
}
func (s *stubCatalog) ResolveRename(_ context.Context, id string) (string, bool, error) {
	t, ok := s.renames[id]
	return t, ok, nil
}

func makeTestEntry(mp, name, display, desc, ver string) *lspb.MarketplaceCustomization {
	return &lspb.MarketplaceCustomization{
		Marketplace: mp,
		Id:          mp + "/plugin/" + name,
		DisplayName: display,
		Description: desc,
		Version:     ver,
		Kind:        &lspb.MarketplaceCustomization_Plugin{Plugin: &lspb.PluginFacet{}},
		Source: &lspb.CustomizationSource{
			Source: &lspb.CustomizationSource_Archive{
				Archive: &lspb.ArchiveSource{
					Url:    "https://cdn.example.com/" + name + ".zip",
					Sha256: "abcdef",
				},
			},
		},
	}
}

func TestIndexSearchShelvesFeaturedAndOnboarding(t *testing.T) {
	ctx, _, _ := newTestEventCtx(t)

	var entries []*lspb.MarketplaceCustomization
	for i := 0; i < 8; i++ {
		name := fmt.Sprintf("plug-%d", i)
		entries = append(entries, makeTestEntry("mp", name, fmt.Sprintf("Plugin %d", i), fmt.Sprintf("First sentence %d. Second sentence.", i), "1.0.0"))
	}
	entries = append(entries, makeTestEntry("mp", "banned-plug", "Banned", "Should be hidden", "1.0.0"))

	cat := &stubCatalog{
		name:    "mp",
		source:  "https://mp.example.com/marketplace.json",
		entries: entries,
		renames: map[string]string{
			"mp/plugin/old-0": "mp/plugin/plug-0",
		},
	}
	downCat := &stubCatalog{
		name:   "down",
		source: "https://down.example.com/marketplace.json",
		err:    errors.New("boom"),
	}

	idx := NewIndex(cat, downCat)
	idx.SetKillSwitch(&PluginKillSwitch{
		Banned: map[string]string{"mp|mp/plugin/banned-plug": "security"},
	})

	// Get resolves renames and tolerates one failing catalog.
	got, err := idx.Get(ctx, "mp/plugin/old-0")
	if err != nil || got == nil || got.GetId() != "mp/plugin/plug-0" {
		t.Fatalf("Get rename = (%v, %v)", got, err)
	}

	// ShelvesFromProto filters invalid shelves.
	shelves := ShelvesFromProto(ctx, &lspb.PluginPromotions{
		Shelves: []*lspb.PluginPromotionShelf{
			{Id: "", DisplayName: "NoID", CustomizationIds: []string{"mp/plugin/plug-0"}},
			{Id: "more", DisplayName: "Reserved", CustomizationIds: []string{"mp/plugin/plug-0"}},
			{Id: "top", DisplayName: "Top Picks", Description: "Curated", Position: 1, CustomizationIds: []string{"mp/plugin/old-0", "mp/plugin/banned-plug", "mp/plugin/dangling"}},
			{Id: "top", DisplayName: "Dup", CustomizationIds: []string{"mp/plugin/plug-1"}},
			{Id: "empty", DisplayName: "Empty"},
		},
	})
	if len(shelves) != 1 || shelves[0].ID != "top" {
		t.Fatalf("ShelvesFromProto = %+v", shelves)
	}
	idx.SetShelves(shelves)

	// Browse returns "top" + "more" (truncated to 6 of 7 unshelved, NextPageToken="6").
	browseResp, err := idx.Search(ctx, &lspb.SearchMarketplaceRequest{})
	if err != nil {
		t.Fatalf("browse Search: %v", err)
	}
	if len(browseResp.GetGroups()) != 2 {
		t.Fatalf("expected 2 groups, got %d", len(browseResp.GetGroups()))
	}
	if browseResp.Groups[0].Id != "top" || len(browseResp.Groups[0].MemberIds) != 1 || browseResp.Groups[0].MemberIds[0] != "mp/plugin/plug-0" {
		t.Fatalf("unexpected top group: %+v", browseResp.Groups[0])
	}
	if browseResp.Groups[1].Id != "more" || len(browseResp.Groups[1].MemberIds) != 6 || browseResp.Groups[1].NextPageToken != "6" {
		t.Fatalf("unexpected more group: %+v", browseResp.Groups[1])
	}

	// shelfPage for "more" page 2 returns remaining 1 item.
	morePage, err := idx.Search(ctx, &lspb.SearchMarketplaceRequest{GroupId: "more", PageToken: "6"})
	if err != nil || len(morePage.GetCustomizations()) != 1 || morePage.GetNextPageToken() != "" {
		t.Fatalf("more page 2 = (%d, token=%q, err=%v)", len(morePage.GetCustomizations()), morePage.GetNextPageToken(), err)
	}

	// Unknown group & invalid page token yield *InvalidRequestError.
	var inv *InvalidRequestError
	if _, err := idx.Search(ctx, &lspb.SearchMarketplaceRequest{GroupId: "nope"}); !errors.As(err, &inv) {
		t.Fatalf("expected InvalidRequestError for unknown group, got %v", err)
	}
	if _, err := idx.Search(ctx, &lspb.SearchMarketplaceRequest{Query: "plugin", PageToken: "notanint"}); !errors.As(err, &inv) {
		t.Fatalf("expected InvalidRequestError for bad token, got %v", err)
	}

	// FeaturedCardsFromProto + Index.Featured.
	cards := FeaturedCardsFromProto(ctx, &lspb.CustomizationsFeaturedPromotions{
		Cards: []*lspb.CustomizationFeaturedCard{
			{Id: "", DisplayName: "Bad"},
			{Id: "c1", Eyebrow: "NEW", DisplayName: "Card 1", CustomizationIds: []string{"mp/plugin/old-0", "mp/plugin/banned-plug", "mp/plugin/missing"}},
			{Id: "c1", DisplayName: "Dup", CustomizationIds: []string{"mp/plugin/plug-1"}},
		},
	})
	if len(cards) != 1 {
		t.Fatalf("FeaturedCardsFromProto = %+v", cards)
	}
	featResp, err := idx.Featured(ctx, cards)
	if err != nil || len(featResp.GetFeatured()) != 1 || len(featResp.GetCustomizations()) != 1 {
		t.Fatalf("Index.Featured = (%+v, %v)", featResp, err)
	}

	// FeaturedCache + featuredDescription + WarmPolicy.retryInterval.
	longDesc := strings.Repeat("word ", 50)
	gotDesc := featuredDescription(longDesc)
	if !strings.HasSuffix(gotDesc, "…") || len([]rune(gotDesc)) > featuredMaxDescRunes+1 {
		t.Fatalf("featuredDescription truncation = %q (runes=%d)", gotDesc, len([]rune(gotDesc)))
	}
	if got := featuredDescription("  Hello world.   More details here. "); got != "Hello world." {
		t.Fatalf("featuredDescription sentence cut = %q", got)
	}

	policy := WarmPolicy{
		StartupDelay: func() time.Duration { return 5 * time.Millisecond },
		RetryBase:    10 * time.Second,
		RetryMax:     30 * time.Second,
		FetchTimeout: time.Second,
	}
	if got := policy.retryInterval(1); got != 10*time.Second {
		t.Fatalf("retryInterval(1) = %v", got)
	}
	if got := policy.retryInterval(3); got != 30*time.Second {
		t.Fatalf("retryInterval(3) = %v", got)
	}
	fc := NewFeaturedCacheWithPolicy(SearchFunc(idx.Search), policy)
	defer fc.Close()
	if fc.StartupDelay() != 5*time.Millisecond {
		t.Fatalf("StartupDelay = %v", fc.StartupDelay())
	}
	fc.Warm(ctx)
	deadline := time.Now().Add(2 * time.Second)
	for time.Now().Before(deadline) {
		if shelves := fc.Featured(ctx); len(shelves) > 0 {
			if shelves[0].Name != "Top Picks" || len(shelves[0].Plugins) != 1 || shelves[0].Plugins[0].Description != "First sentence 0." {
				t.Fatalf("unexpected cached featured shelves: %+v", shelves)
			}
			break
		}
		time.Sleep(10 * time.Millisecond)
	}

	// OnboardingPersonas.
	obCfg := &lspb.OnboardingPersonasConfig{
		Personas: []*lspb.OnboardingPersona{
			{Id: "", DisplayName: "NoID", Skin: jetboxpb.ProductSkin_PRODUCT_SKIN_DEVELOPER},
			{Id: "bad-skin", DisplayName: "BadSkin", Skin: jetboxpb.ProductSkin_PRODUCT_SKIN_UNSPECIFIED},
			{
				Id:          "dev",
				DisplayName: "Developer",
				Description: "Build software",
				Skin:        jetboxpb.ProductSkin_PRODUCT_SKIN_DEVELOPER,
				Suggestions: []*lspb.OnboardingPersonaSuggestion{
					{Label: ""},
					{Label: "S1", CustomizationId: "mp/plugin/old-0", Prompt: "Use plug 0"},
					{Label: "S-dangling", CustomizationId: "mp/plugin/missing"},
					{Label: "S-banned", CustomizationId: "mp/plugin/banned-plug"},
					{Label: "S2", CustomizationId: "mp/plugin/plug-1"},
					{Label: "S3", Prompt: "No plugin needed"},
					{Label: "S4", CustomizationId: "mp/plugin/plug-2"},
					{Label: "S5-over-cap", CustomizationId: "mp/plugin/plug-3"},
				},
			},
			{
				Id:          "empty-after-filter",
				DisplayName: "Empty",
				Skin:        jetboxpb.ProductSkin_PRODUCT_SKIN_NON_TECHNICAL,
				Suggestions: []*lspb.OnboardingPersonaSuggestion{{Label: "Missing", CustomizationId: "mp/plugin/missing"}},
			},
		},
		CustomPersona: &lspb.OnboardingCustomPersona{
			Description: "Custom",
			Skin:        jetboxpb.ProductSkin_PRODUCT_SKIN_NON_TECHNICAL,
			Suggestions: []*lspb.OnboardingPersonaSuggestion{{Label: "Custom 1", CustomizationId: "mp/plugin/plug-0"}},
		},
	}
	obResp, err := idx.OnboardingPersonas(ctx, obCfg)
	if err != nil {
		t.Fatalf("OnboardingPersonas: %v", err)
	}
	if len(obResp.GetPersonas()) != 1 || obResp.Personas[0].Id != "dev" || len(obResp.Personas[0].Suggestions) != 4 {
		t.Fatalf("unexpected personas: %+v", obResp.GetPersonas())
	}
	if obResp.Personas[0].Suggestions[0].CustomizationId != "mp/plugin/plug-0" {
		t.Fatalf("expected renamed customization id, got %q", obResp.Personas[0].Suggestions[0].CustomizationId)
	}
	if obResp.GetCustomPersona() == nil || len(obResp.GetCustomPersona().GetSuggestions()) != 1 {
		t.Fatalf("unexpected custom persona: %+v", obResp.GetCustomPersona())
	}
	if len(obResp.GetCustomizations()) != 3 {
		t.Fatalf("expected 3 deduplicated customizations, got %d", len(obResp.GetCustomizations()))
	}
}

func resetRAPGlobalsForTest() {
	rapMu.Lock()
	rapServed = nil
	rapLastFailed = time.Time{}
	rapNow = time.Now
	rapMu.Unlock()
}

func TestRAPIndexOperationsAndFallback(t *testing.T) {
	resetRAPGlobalsForTest()
	defer resetRAPGlobalsForTest()

	ctx, _, _ := newTestEventCtx(t)
	fallbackEntries := []*lspb.MarketplaceCustomization{
		makeTestEntry("mp", "alpha", "Alpha Fallback", "Fallback desc", "1.0.0"),
	}
	fb := NewIndex(&stubCatalog{
		name:    "mp",
		source:  "https://mp.example.com/marketplace.json",
		entries: fallbackEntries,
	})
	fb.SetShelves([]Shelf{{ID: "curated", DisplayName: "Curated", EntryIDs: []string{"mp/plugin/alpha"}, Position: 1}})

	ts := timestamppb.New(time.Date(2026, 1, 2, 3, 4, 5, 0, time.UTC))
	rapExt := &v1mainpb.CatalogExtension{
		Id:            "mp/plugin/alpha",
		Catalog:       "mp",
		Type:          v1mainpb.CatalogExtension_PLUGIN,
		Name:          "alpha",
		FirstSyncTime: ts,
		Details: &v1mainpb.CatalogExtension_Details{
			DisplayName:   "Alpha RAP",
			Description:   "From RAP",
			Version:       "2.0.0",
			ArchiveUrl:    "https://cdn.example.com/alpha-2.zip",
			ArchiveSha256: "123456",
			FormerIds:     []string{"mp/plugin/old-alpha"},
		},
		Metrics: &v1mainpb.CatalogExtension_Metrics{
			EnabledUserCount: proto.Int64(42),
		},
	}

	var failSearch atomic.Bool
	var lastOrder atomic.Int32
	searcher := func(_ context.Context, req *v1mainpb.SearchExtensionsRequest) (*v1mainpb.SearchExtensionsResponse, error) {
		if failSearch.Load() {
			return nil, errors.New("rap unavailable")
		}
		lastOrder.Store(int32(req.GetOrder()))
		if len(req.GetExcludeCategories()) > 0 {
			// "more" shelf empty
			return &v1mainpb.SearchExtensionsResponse{}, nil
		}
		return &v1mainpb.SearchExtensionsResponse{
			Extensions: []*v1mainpb.CatalogExtension{rapExt},
		}, nil
	}

	rap := NewRAPIndex(fb, searcher)
	rap.IncludeUserCount = true
	var degradedStates []bool
	rap.OnDegraded = func(d bool) { degradedStates = append(degradedStates, d) }

	// Browse uses RAP, sets UserCount & FirstSeenTime, reports degraded=false.
	resp, err := rap.Search(ctx, &lspb.SearchMarketplaceRequest{})
	if err != nil {
		t.Fatalf("RAP browse: %v", err)
	}
	if len(resp.GetGroups()) != 1 || resp.Groups[0].Id != "curated" || len(resp.GetCustomizations()) != 1 {
		t.Fatalf("unexpected RAP browse resp: %+v", resp)
	}
	if resp.Customizations[0].GetDisplayName() != "Alpha RAP" || resp.Customizations[0].GetUserCount() != 42 || !resp.Customizations[0].GetFirstSeenTime().AsTime().Equal(ts.AsTime()) {
		t.Fatalf("unexpected RAP entry fields: %+v", resp.Customizations[0])
	}

	// Sort mapping: NAME -> SearchExtensionsRequest_NAME(1).
	if _, err := rap.Search(ctx, &lspb.SearchMarketplaceRequest{Sort: lspb.MarketplaceSort_MARKETPLACE_SORT_NAME}); err != nil {
		t.Fatalf("RAP sorted search: %v", err)
	}
	if v1mainpb.SearchExtensionsRequest_Order(lastOrder.Load()) != v1mainpb.SearchExtensionsRequest_NAME {
		t.Fatalf("expected NAME order, got %v", lastOrder.Load())
	}

	// Get via RAP.
	got, err := rap.Get(ctx, "mp/plugin/alpha")
	if err != nil || got == nil || got.GetVersion() != "2.0.0" {
		t.Fatalf("RAP Get = (%+v, %v)", got, err)
	}

	// Featured via RAP resolves FormerIds.
	featResp, err := rap.Featured(ctx, []FeaturedCard{{ID: "f1", DisplayName: "F1", EntryIDs: []string{"mp/plugin/old-alpha"}}})
	if err != nil || len(featResp.GetFeatured()) != 1 || featResp.Featured[0].MemberIds[0] != "mp/plugin/alpha" {
		t.Fatalf("RAP Featured = (%+v, %v)", featResp, err)
	}

	// OnboardingPersonas via RAP resolves FormerIds.
	obResp, err := rap.OnboardingPersonas(ctx, &lspb.OnboardingPersonasConfig{
		Personas: []*lspb.OnboardingPersona{{
			Id:          "dev",
			DisplayName: "Dev",
			Skin:        jetboxpb.ProductSkin_PRODUCT_SKIN_DEVELOPER,
			Suggestions: []*lspb.OnboardingPersonaSuggestion{{Label: "Try", CustomizationId: "mp/plugin/old-alpha"}},
		}},
	})
	if err != nil || len(obResp.GetPersonas()) != 1 || obResp.Personas[0].Suggestions[0].CustomizationId != "mp/plugin/alpha" {
		t.Fatalf("RAP OnboardingPersonas = (%+v, %v)", obResp, err)
	}

	// Offset page token falls back to marketplace.json; DisableFallback returns error.
	offsetResp, err := rap.Search(ctx, &lspb.SearchMarketplaceRequest{PageToken: "0"})
	if err != nil || len(offsetResp.GetCustomizations()) != 1 || offsetResp.Customizations[0].GetDisplayName() != "Alpha Fallback" {
		t.Fatalf("offset fallback = (%+v, %v)", offsetResp, err)
	}
	rap.DisableFallback = true
	if _, err := rap.Search(ctx, &lspb.SearchMarketplaceRequest{PageToken: "0"}); err == nil {
		t.Fatal("expected error for offset token when DisableFallback=true")
	}
	rap.DisableFallback = false

	// InvalidRequestError (unknown group) does NOT trigger RAP backoff or fallback.
	var inv *InvalidRequestError
	if _, err := rap.Search(ctx, &lspb.SearchMarketplaceRequest{GroupId: "unknown"}); !errors.As(err, &inv) {
		t.Fatalf("expected InvalidRequestError, got %v", err)
	}
	if rapBackingOff() {
		t.Fatal("InvalidRequestError must not trigger RAP backoff")
	}

	// Simulate RAP outage -> automatic fallback + 30s backoff.
	failSearch.Store(true)
	fbResp, err := rap.Search(ctx, &lspb.SearchMarketplaceRequest{Query: "alpha"})
	if err != nil || len(fbResp.GetCustomizations()) != 1 || fbResp.Customizations[0].GetDisplayName() != "Alpha Fallback" {
		t.Fatalf("outage fallback = (%+v, %v)", fbResp, err)
	}
	if !rapBackingOff() {
		t.Fatal("expected RAP backoff after outage")
	}
	// While backing off, non-empty RAP page token returns error.
	if _, err := rap.Search(ctx, &lspb.SearchMarketplaceRequest{PageToken: "opaque-rap-token"}); err == nil {
		t.Fatal("expected error for opaque page token during backoff")
	}

	// Verify SearchFunc pointer & value method work via Client interface.
	var client Client = SearchFunc(rap.Search)
	if _, err := client.SearchMarketplace(ctx, &lspb.SearchMarketplaceRequest{Query: "alpha"}); err != nil {
		t.Fatalf("SearchFunc.SearchMarketplace: %v", err)
	}
	sf := SearchFunc(rap.Search)
	var ptrClient Client = &sf
	if _, err := ptrClient.SearchMarketplace(ctx, &lspb.SearchMarketplaceRequest{Query: "alpha"}); err != nil {
		t.Fatalf("(*SearchFunc).SearchMarketplace: %v", err)
	}
}

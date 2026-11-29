package marketplace

import (
	"archive/zip"
	"bytes"
	"context"
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"google.golang.org/protobuf/proto"

	configpb "lsrestored/gen/third_party/jetski/config_pb/config_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
)

type recordedEvent struct {
	name  string
	attrs map[string]string
}

func newTestEventCtx(t *testing.T) (context.Context, *[]recordedEvent, *sync.Mutex) {
	t.Helper()
	var mu sync.Mutex
	var events []recordedEvent
	ctx := WithEventRecorder(context.Background(), func(_ context.Context, name string, attrs map[string]string) {
		mu.Lock()
		defer mu.Unlock()
		cp := make(map[string]string, len(attrs))
		for k, v := range attrs {
			cp[k] = v
		}
		events = append(events, recordedEvent{name: name, attrs: cp})
	})
	return ctx, &events, &mu
}

func makeZipBytes(t *testing.T, files map[string]struct {
	content []byte
	mode    os.FileMode
}) []byte {
	t.Helper()
	var buf bytes.Buffer
	zw := zip.NewWriter(&buf)
	for name, spec := range files {
		hdr := &zip.FileHeader{
			Name:   name,
			Method: zip.Deflate,
		}
		if spec.mode != 0 {
			hdr.SetMode(spec.mode)
		}
		w, err := zw.CreateHeader(hdr)
		if err != nil {
			t.Fatalf("CreateHeader(%q): %v", name, err)
		}
		if _, err := w.Write(spec.content); err != nil {
			t.Fatalf("Write(%q): %v", name, err)
		}
	}
	if err := zw.Close(); err != nil {
		t.Fatalf("zip.Close: %v", err)
	}
	return buf.Bytes()
}

func sha256Hex(b []byte) string {
	sum := sha256.Sum256(b)
	return hex.EncodeToString(sum[:])
}

func TestBundleSyntheticAndReconcile(t *testing.T) {
	ctx := context.Background()
	tmp := t.TempDir()
	fsys := &LocalFS{AppData: tmp}

	bundleDir := FSPath{FS: fsys, Path: filepath.Join(tmp, "plugins", "my-bundle")}
	synth := &lspb.SyntheticSource{
		Name:        "my-bundle",
		DisplayName: "  My Bundle  ",
		Description: "Bundle desc",
		Logo:        "https://example.com/logo.png",
		Version:     "1.0.0",
		Repository:  "https://example.com/repo",
		MemberIds:   []string{"mp/plugin/a", "mp/plugin/b"},
	}
	if err := InstallSynthetic(ctx, synth, bundleDir); err != nil {
		t.Fatalf("InstallSynthetic: %v", err)
	}
	members, err := ReadBundleMembers(ctx, bundleDir)
	if err != nil {
		t.Fatalf("ReadBundleMembers: %v", err)
	}
	if len(members) != 2 || members[0] != "mp/plugin/a" || members[1] != "mp/plugin/b" {
		t.Fatalf("unexpected bundle members: %v", members)
	}

	// Verify InstallBundleIDs transitions.
	prev := &cortexpb.MarketplaceInstall{
		Marketplace: "mp",
		Id:          "mp/plugin/a",
		BundleIds:   []string{"bundle-1"},
	}
	if got := InstallBundleIDs(prev, "mp", "mp/plugin/a", "bundle-2", false); len(got) != 2 || got[1] != "bundle-2" {
		t.Fatalf("InstallBundleIDs add owner = %v", got)
	}
	if got := InstallBundleIDs(prev, "mp", "mp/plugin/a", "", true); got != nil {
		t.Fatalf("InstallBundleIDs standalone clear = %v", got)
	}
	if got := InstallBundleIDs(prev, "mp", "mp/plugin/a", "", false); len(got) != 1 || got[0] != "bundle-1" {
		t.Fatalf("InstallBundleIDs preserve = %v", got)
	}

	// PlanBundleReconcile covers Install, AddOwner, DropOwner, Uninstall, ForgetMissing, exclusions, and standalone.
	plugins := map[string]*configpb.PluginUserConfig{
		"bundle-1": {
			Enabled: proto.Bool(true),
			InstalledFrom: &cortexpb.MarketplaceInstall{
				Marketplace: "mp",
				Id:          "mp/plugin/bundle-1",
			},
			Bundle: &configpb.PluginBundleUserConfig{
				ExcludedPlugins: map[string]bool{"mp/plugin/excluded": true},
			},
		},
		"bundle-2": {
			Enabled: proto.Bool(false),
			InstalledFrom: &cortexpb.MarketplaceInstall{
				Marketplace: "mp",
				Id:          "mp/plugin/bundle-2",
			},
		},
		"dir-shared-add": {
			InstalledFrom: &cortexpb.MarketplaceInstall{
				Marketplace: "mp",
				Id:          "mp/plugin/add-owner",
				BundleIds:   []string{"bundle-2"},
			},
		},
		"dir-standalone": {
			InstalledFrom: &cortexpb.MarketplaceInstall{
				Marketplace: "mp",
				Id:          "mp/plugin/standalone",
			},
		},
		"dir-drop": {
			InstalledFrom: &cortexpb.MarketplaceInstall{
				Marketplace: "mp",
				Id:          "mp/plugin/old-shared",
				BundleIds:   []string{"bundle-1", "bundle-2"},
			},
		},
		"dir-uninstall": {
			InstalledFrom: &cortexpb.MarketplaceInstall{
				Marketplace: "mp",
				Id:          "mp/plugin/old-sole",
				BundleIds:   []string{"bundle-1"},
			},
		},
		"dir-missing": {
			InstalledFrom: &cortexpb.MarketplaceInstall{
				Marketplace: "mp",
				Id:          "mp/plugin/ghost",
				BundleIds:   []string{"bundle-1"},
			},
		},
	}
	onDisk := func(name string) bool { return name != "dir-missing" }
	declared := []string{
		"mp/plugin/new-one",
		"mp/plugin/new-one", // duplicate
		"mp/plugin/excluded",
		"mp/plugin/bundle-1", // self
		"mp/plugin/add-owner",
		"mp/plugin/standalone",
	}
	plan := PlanBundleReconcile(plugins, "bundle-1", declared, onDisk)
	if len(plan.Install) != 1 || plan.Install[0] != "mp/plugin/new-one" {
		t.Fatalf("plan.Install = %v", plan.Install)
	}
	if len(plan.AddOwner) != 1 || plan.AddOwner[0] != "dir-shared-add" {
		t.Fatalf("plan.AddOwner = %v", plan.AddOwner)
	}
	if len(plan.DropOwner) != 1 || plan.DropOwner[0] != "dir-drop" {
		t.Fatalf("plan.DropOwner = %v", plan.DropOwner)
	}
	if len(plan.Uninstall) != 1 || plan.Uninstall[0] != "dir-uninstall" {
		t.Fatalf("plan.Uninstall = %v", plan.Uninstall)
	}
	if len(plan.ForgetMissing) != 1 || plan.ForgetMissing[0] != "dir-missing" {
		t.Fatalf("plan.ForgetMissing = %v", plan.ForgetMissing)
	}

	// ChangeBundleOwner: adding enabled bundle-1 to plugin owned only by disabled bundle-2 flips Enabled=true.
	patch, changed := ChangeBundleOwner(plugins, plugins["dir-shared-add"], "bundle-1", true)
	if !changed || patch.Enabled == nil || !*patch.Enabled {
		t.Fatalf("ChangeBundleOwner add enabled owner: changed=%v patch=%+v", changed, patch)
	}
	// Dropping enabled bundle-1 from dir-drop (leaving disabled bundle-2) flips Enabled=false.
	patch, changed = ChangeBundleOwner(plugins, plugins["dir-drop"], "bundle-1", false)
	if !changed || patch.Enabled == nil || *patch.Enabled {
		t.Fatalf("ChangeBundleOwner drop last enabled owner: changed=%v patch=%+v", changed, patch)
	}

	// ExcludeFromOwners + SetBundleExclusion.
	exPatches := ExcludeFromOwners(plugins, []string{"bundle-1", "bundle-2"}, "mp/plugin/x")
	if len(exPatches) != 2 || !exPatches["bundle-1"].GetBundle().GetExcludedPlugins()["mp/plugin/x"] {
		t.Fatalf("ExcludeFromOwners = %+v", exPatches)
	}
	if _, ch := SetBundleExclusion(exPatches["bundle-1"], "mp/plugin/x", false); !ch {
		t.Fatal("expected SetBundleExclusion(false) to mark changed")
	}

	// BundleMemberEnabled & InstalledMemberDir.
	plugins["dir-drop"].Enabled = proto.Bool(true)
	plugins["bundle-1"].Enabled = proto.Bool(false)
	wantEnabled, shouldChange := BundleMemberEnabled(plugins, plugins["dir-drop"], "bundle-1")
	if !shouldChange || wantEnabled {
		t.Fatalf("BundleMemberEnabled = (%v, %v), want (false, true)", wantEnabled, shouldChange)
	}
	if dir := InstalledMemberDir(plugins, "bundle-1", "mp/plugin/old-shared", onDisk); dir != "dir-drop" {
		t.Fatalf("InstalledMemberDir = %q, want dir-drop", dir)
	}
}

func TestCachePathsRemoveAndPrune(t *testing.T) {
	ctx := context.Background()
	tmp := t.TempDir()
	fsys := &LocalFS{AppData: tmp}

	dir, err := CachedPluginDir(fsys, "my-mp", "my-plugin", "1.0.0")
	if err != nil {
		t.Fatalf("CachedPluginDir: %v", err)
	}
	if !strings.HasSuffix(filepath.ToSlash(dir.Path), "/cache/marketplaces/my-mp/plugins/my-plugin/1.0.0") {
		t.Fatalf("unexpected cached dir: %s", dir.Path)
	}
	if _, err := CachedPluginDir(fsys, "google3", "my-plugin", "1.0.0"); !errors.Is(err, errInvalidCachePath) {
		t.Fatalf("expected errInvalidCachePath for reserved marketplace, got %v", err)
	}
	if _, err := CachedPluginDir(fsys, "my-mp", "../bad", "1.0.0"); !errors.Is(err, errInvalidCachePath) {
		t.Fatalf("expected errInvalidCachePath for bad plugin segment, got %v", err)
	}

	// Create 3 cached versions: kept-old, unkept-old (pruned), unkept-fresh (spared).
	oldTime := time.Now().Add(-48 * time.Hour)
	for _, ver := range []string{"1.0.0", "0.9.0", "0.8.0"} {
		d, err := CachedPluginDir(fsys, "my-mp", "my-plugin", ver)
		if err != nil {
			t.Fatal(err)
		}
		if err := os.MkdirAll(d.Path, 0o755); err != nil {
			t.Fatal(err)
		}
		if ver != "0.8.0" {
			if err := os.Chtimes(d.Path, oldTime, oldTime); err != nil {
				t.Fatal(err)
			}
		}
	}

	err = PrunePluginCache(ctx, fsys, func(pv PluginVersion) bool {
		return pv.Marketplace == "my-mp" && pv.Plugin == "my-plugin" && pv.Version == "1.0.0"
	})
	if err != nil {
		t.Fatalf("PrunePluginCache: %v", err)
	}

	checkExists := func(ver string, want bool) {
		t.Helper()
		d, _ := CachedPluginDir(fsys, "my-mp", "my-plugin", ver)
		_, err := os.Stat(d.Path)
		got := err == nil
		if got != want {
			t.Errorf("version %s exists=%v, want %v", ver, got, want)
		}
	}
	checkExists("1.0.0", true)  // kept
	checkExists("0.9.0", false) // old & unkept -> pruned
	checkExists("0.8.0", true)  // fresh -> spared

	if err := RemovePluginCache(ctx, fsys, "my-mp", "../escape"); err == nil {
		t.Fatal("expected error for invalid cache path segment")
	}
	if err := RemovePluginCache(ctx, fsys, "my-mp", "my-plugin"); err != nil {
		t.Fatalf("RemovePluginCache: %v", err)
	}
	checkExists("1.0.0", false)
}

func TestManifestValidationAndRenames(t *testing.T) {
	ctx, events, mu := newTestEventCtx(t)

	if err := ValidateMarketplaceName(""); err == nil {
		t.Fatal("expected error for empty name")
	}
	if err := ValidateMarketplaceName("Bad_Name"); err == nil {
		t.Fatal("expected error for non-kebab-case name")
	}
	if err := ValidateMarketplaceName("google3"); err == nil {
		t.Fatal("expected error for reserved google3")
	}
	if err := ValidateMarketplaceName("acme-corp"); err != nil {
		t.Fatalf("unexpected error for valid name: %v", err)
	}

	raw := `{
		"name": "other-name",
		"extensions": {
			"com.google.antigravity": {
				"renames": {
					"old-plug": "good-plug",
					"same": "SAME",
					"../bad": "good-plug"
				}
			}
		},
		"plugins": [
			{
				"name": "good-plug",
				"displayName": "Good Plugin",
				"description": "Does good things",
				"version": "1.2.3",
				"source": {"url": "https://cdn.example.com/good.zip", "sha256": "ABCDEF01"},
				"author": {"name": "Alice", "url": "HTTPS://example.com/alice"},
				"homepage": {"not": "a string"},
				"repository": {"url": "https://github.com/acme/good"}
			},
			{
				"name": "good-plug",
				"version": "1.2.3",
				"source": {"url": "https://cdn.example.com/dup.zip", "sha256": "1111"}
			},
			{
				"name": "http-plug",
				"version": "1.0.0",
				"source": {"url": "http://insecure.example.com/p.zip", "sha256": "2222"}
			}
		]
	}`

	entries, renames, skipped, err := parseManifest(ctx, "acme-corp", []byte(raw), true)
	if err != nil {
		t.Fatalf("parseManifest: %v", err)
	}
	if len(entries) != 1 || skipped != 2 {
		t.Fatalf("entries=%d skipped=%d, want 1 and 2", len(entries), skipped)
	}
	e := entries[0]
	if e.GetId() != "acme-corp/plugin/good-plug" || e.GetSource().GetArchive().GetSha256() != "abcdef01" {
		t.Fatalf("unexpected entry: %+v", e)
	}
	if e.GetAuthor().GetUrl() != "https://example.com/alice" || e.GetHomepage() != "" || e.GetRepository() != "https://github.com/acme/good" {
		t.Fatalf("unexpected metadata: author=%+v homepage=%q repo=%q", e.GetAuthor(), e.GetHomepage(), e.GetRepository())
	}
	if len(renames) != 1 || renames["acme-corp/plugin/old-plug"] != "acme-corp/plugin/good-plug" {
		t.Fatalf("unexpected renames: %+v", renames)
	}
	if got := EntryNameFromID("acme-corp/plugin/good-plug"); got != "good-plug" {
		t.Fatalf("EntryNameFromID = %q", got)
	}

	mu.Lock()
	defer mu.Unlock()
	if len(*events) != 2 {
		t.Fatalf("expected 2 skipped events, got %d: %+v", len(*events), *events)
	}
}

func TestFetchUnpackAndInstallArchive(t *testing.T) {
	zipBytes := makeZipBytes(t, map[string]struct {
		content []byte
		mode    os.FileMode
	}{
		"pkg-root/plugin.json": {content: []byte(`{"name":"demo"}`), mode: 0o644},
		"pkg-root/bin/run.sh":  {content: []byte("#!/bin/sh\necho hi\n"), mode: 0o755},
	})
	wantSHA := sha256Hex(zipBytes)

	var hits atomic.Int32
	var sawNoCache atomic.Bool
	srv := httptest.NewTLSServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		n := hits.Add(1)
		if r.Header.Get("Cache-Control") == "no-cache" {
			sawNoCache.Store(true)
		}
		if r.URL.Path == "/flaky.zip" {
			if n == 1 {
				http.Error(w, "temporary", http.StatusServiceUnavailable)
				return
			}
			w.WriteHeader(http.StatusOK)
			_, _ = w.Write(zipBytes)
			return
		}
		if r.URL.Path == "/notfound.zip" {
			http.NotFound(w, r)
			return
		}
		http.Error(w, "bad path", http.StatusBadRequest)
	}))
	defer srv.Close()

	// Point archiveHTTPClient at test TLS server transport while preserving CheckRedirect.
	origTransport := archiveHTTPClient.Transport
	archiveHTTPClient.Transport = srv.Client().Transport
	defer func() { archiveHTTPClient.Transport = origTransport }()

	ctx, events, mu := newTestEventCtx(t)
	ctx = WithArchiveCaller(ctx, "unit_test")

	// 404 should NOT retry.
	_, diag, err := fetchArchiveWithDiag(ctx, srv.URL+"/notfound.zip", wantSHA)
	if err == nil || diag.Attempts != 1 || diag.HTTPStatus != 404 || diag.Reason != "http_status_error" {
		t.Fatalf("404 diag=%+v err=%v", diag, err)
	}

	// Non-HTTPS URL rejected immediately.
	_, diag, err = fetchArchiveWithDiag(ctx, "http://example.com/a.zip", wantSHA)
	if err == nil || diag.Stage != "url_validation" || diag.Reason != "non_https_url" {
		t.Fatalf("http url diag=%+v err=%v", diag, err)
	}

	// Full InstallArchive on flaky 503->200 endpoint + subsequent cache hit.
	hits.Store(0)
	tmp := t.TempDir()
	fsys := &LocalFS{AppData: tmp}
	entry := &lspb.MarketplaceCustomization{
		Marketplace: "test-mp",
		Id:          "test-mp/plugin/demo",
		Version:     "1.0.0",
	}
	src := &lspb.ArchiveSource{
		Url:    srv.URL + "/flaky.zip",
		Sha256: wantSHA,
	}
	liveDst := FSPath{FS: fsys, Path: filepath.Join(tmp, "live", "demo")}
	// Seed existing live dir to exercise atomic swap & backup cleanup.
	if err := os.MkdirAll(liveDst.Path, 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(liveDst.Path, "stale.txt"), []byte("old"), 0o644); err != nil {
		t.Fatal(err)
	}

	if err := InstallArchive(ctx, fsys, entry, src, "demo", liveDst); err != nil {
		t.Fatalf("InstallArchive: %v", err)
	}
	if !sawNoCache.Load() {
		t.Fatal("expected retry attempt to send Cache-Control: no-cache")
	}
	if _, err := os.Stat(filepath.Join(liveDst.Path, "stale.txt")); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("expected stale.txt removed on swap, got err=%v", err)
	}
	gotJSON, err := os.ReadFile(filepath.Join(liveDst.Path, "plugin.json"))
	if err != nil || string(gotJSON) != `{"name":"demo"}` {
		t.Fatalf("unpacked plugin.json = %q err=%v", string(gotJSON), err)
	}
	if runtime.GOOS != "windows" {
		info, err := os.Stat(filepath.Join(liveDst.Path, "bin", "run.sh"))
		if err != nil || info.Mode().Perm()&0o111 == 0 {
			t.Fatalf("expected executable bit on run.sh, info=%v err=%v", info, err)
		}
	}

	// Second call hits cache with zero additional HTTP calls.
	beforeHits := hits.Load()
	if _, err := CacheArchive(ctx, fsys, entry, src, "demo"); err != nil {
		t.Fatalf("second CacheArchive: %v", err)
	}
	if hits.Load() != beforeHits {
		t.Fatal("expected second CacheArchive to hit local cache")
	}

	mu.Lock()
	if len(*events) != 2 || (*events)[0].attrs["cache_status"] != "miss" || (*events)[1].attrs["cache_status"] != "hit" {
		t.Fatalf("unexpected archive fetch events: %+v", *events)
	}
	mu.Unlock()

	// Unsafe zip traversal rejected by unpackWithReason.
	badZip := makeZipBytes(t, map[string]struct {
		content []byte
		mode    os.FileMode
	}{
		"../evil.txt": {content: []byte("nope"), mode: 0o644},
	})
	reason, err := unpackWithReason(ctx, badZip, FSPath{FS: fsys, Path: filepath.Join(tmp, "bad-unpack")})
	if err == nil || reason != "invalid_zip_or_unsafe_entry" {
		t.Fatalf("expected unsafe zip rejection, got reason=%q err=%v", reason, err)
	}
}

func TestHTTPAndFileCatalogsAndLoader(t *testing.T) {
	ctx, events, mu := newTestEventCtx(t)
	tmp := t.TempDir()
	fsys := &LocalFS{AppData: tmp}
	cacheRoot, err := CacheRoot(fsys)
	if err != nil {
		t.Fatal(err)
	}

	manifestJSON := `{
		"name": "remote-mp",
		"extensions": {"com.google.antigravity": {"renames": {"legacy": "alpha"}}},
		"plugins": [{
			"name": "alpha",
			"displayName": "Alpha",
			"version": "1.0.0",
			"source": {"url": "https://cdn.example.com/alpha.zip", "sha256": "deadbeef"}
		}]
	}`

	var mode atomic.Int32 // 0=200, 1=304, 2=500
	srv := httptest.NewTLSServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch mode.Load() {
		case 0:
			w.Header().Set("ETag", `"v1"`)
			w.Header().Set("Last-Modified", "Wed, 21 Oct 2015 07:28:00 GMT")
			w.WriteHeader(http.StatusOK)
			_, _ = w.Write([]byte(manifestJSON))
		case 1:
			if r.Header.Get("If-None-Match") != `"v1"` {
				http.Error(w, "missing etag", http.StatusBadRequest)
				return
			}
			w.WriteHeader(http.StatusNotModified)
		case 2:
			http.Error(w, "down", http.StatusInternalServerError)
		}
	}))
	defer srv.Close()

	hc := &httpCatalog{
		name:      "remote-mp",
		url:       srv.URL + "/marketplace.json",
		cacheRoot: cacheRoot,
		client:    srv.Client(),
	}

	entries, err := hc.List(ctx)
	if err != nil || len(entries) != 1 {
		t.Fatalf("initial List = (%d, %v)", len(entries), err)
	}
	if target, ok, err := hc.ResolveRename(ctx, "remote-mp/plugin/legacy"); err != nil || !ok || target != "remote-mp/plugin/alpha" {
		t.Fatalf("ResolveRename = (%q, %v, %v)", target, ok, err)
	}

	// Expire in-memory TTL and test 304 Not Modified.
	hc.lastFetchedAt = time.Now().Add(-time.Minute)
	mode.Store(1)
	entries, err = hc.List(ctx)
	if err != nil || len(entries) != 1 {
		t.Fatalf("304 List = (%d, %v)", len(entries), err)
	}

	// Expire TTL and fail with 500 -> fallback to stale memory cache.
	hc.lastFetchedAt = time.Now().Add(-time.Minute)
	mode.Store(2)
	entries, err = hc.List(ctx)
	if err != nil || len(entries) != 1 {
		t.Fatalf("stale memory fallback List = (%d, %v)", len(entries), err)
	}

	// New httpCatalog instance loads from disk cache when server is down -> fallback_stale_disk_cache.
	hc2 := &httpCatalog{
		name:      "remote-mp",
		url:       srv.URL + "/marketplace.json",
		cacheRoot: cacheRoot,
		client:    srv.Client(),
	}
	entries, err = hc2.List(ctx)
	if err != nil || len(entries) != 1 {
		t.Fatalf("stale disk fallback List = (%d, %v)", len(entries), err)
	}

	mu.Lock()
	var statuses []string
	for _, ev := range *events {
		if ev.name == "marketplace_catalog_fetch" {
			statuses = append(statuses, ev.attrs["status"])
		}
	}
	mu.Unlock()
	wantStatuses := []string{"success", "not_modified_304", "fallback_stale_memory_cache", "fallback_stale_disk_cache"}
	if strings.Join(statuses, ",") != strings.Join(wantStatuses, ",") {
		t.Fatalf("catalog fetch statuses = %v, want %v", statuses, wantStatuses)
	}

	// fileCatalog + Loader + EntriesRAPEligible + fileURLPath.
	localFile := filepath.Join(tmp, "local.json")
	if err := os.WriteFile(localFile, []byte(manifestJSON), 0o644); err != nil {
		t.Fatal(err)
	}
	fc := &fileCatalog{name: "local-mp", path: localFile}
	if fc.Source() != localFile {
		t.Fatalf("fileCatalog.Source = %q", fc.Source())
	}
	fEntries, err := fc.List(ctx)
	if err != nil || len(fEntries) != 1 {
		t.Fatalf("fileCatalog.List = (%d, %v)", len(fEntries), err)
	}
	if tgt, ok, err := fc.ResolveRename(ctx, "local-mp/plugin/legacy"); err != nil || !ok || tgt != "local-mp/plugin/alpha" {
		t.Fatalf("fileCatalog.ResolveRename = (%q, %v, %v)", tgt, ok, err)
	}
	if _, ok, err := fc.ResolveRename(ctx, "other/plugin/legacy"); err != nil || ok {
		t.Fatalf("expected non-matching prefix miss")
	}

	if !EntriesRAPEligible([]string{"a=https://example.com/a.json", "b=https://example.com/b.json"}) {
		t.Fatal("expected all-https entries to be RAP eligible")
	}
	if EntriesRAPEligible([]string{"a=https://example.com/a.json", "b=file:///tmp/b.json"}) {
		t.Fatal("expected mixed file:// entry to not be RAP eligible")
	}
	if got := fileURLPath("file:///C:/plugins/m.json"); got != "C:/plugins/m.json" {
		t.Fatalf("fileURLPath Windows = %q", got)
	}
	if got := fileURLPath("file:///tmp/m.json"); got != "/tmp/m.json" {
		t.Fatalf("fileURLPath Unix = %q", got)
	}

	loader := NewLoader()
	cats := loader.Catalogs(ctx, []string{
		"mp-one=https://example.com/one.json",
		"mp-one=https://example.com/dup.json",
		"badspec",
		"mp-bad=ftp://example.com/x.json",
	}, cacheRoot)
	if len(cats) != 1 {
		t.Fatalf("Loader.Catalogs returned %d catalogs, want 1", len(cats))
	}
	// Second call reuses cached instance.
	cats2 := loader.Catalogs(ctx, []string{"mp-one=https://example.com/one.json"}, cacheRoot)
	if len(cats2) != 1 || cats2[0] != cats[0] {
		t.Fatal("expected Loader.Catalogs to reuse cached catalog instance")
	}
}

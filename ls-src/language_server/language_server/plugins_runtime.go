package language_server

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io/fs"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"slices"
	"sort"
	"strings"
	"sync"
	"time"

	"connectrpc.com/connect"
	"google.golang.org/protobuf/encoding/protojson"
	"google.golang.org/protobuf/proto"

	"lsrestored/cortex/customizations"
	"lsrestored/cortex/utils/authstore"
	"lsrestored/experiments"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	configpb "lsrestored/gen/third_party/jetski/config_pb/config_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/marketplace"
	remoteplugin "lsrestored/language_server/remote_plugin"
)

// Official Antigravity marketplace catalog specs extracted from language-server.exe.
var defaultMarketplaceSpecs = []string{
	"antigravity-plugins-official=https://www.gstatic.com/antigravity/plugins/marketplace.json",
	"antigravity-plugins-partners=https://www.gstatic.com/antigravity/plugins-partners/marketplace.json",
}

// pluginRuntime coordinates marketplace catalogs, featured caches, installed plugins,
// plugin change subscribers, and MCP hot-reload triggers.
type pluginRuntime struct {
	mu            sync.Mutex
	loader        *marketplace.Loader
	localFS       *marketplace.LocalFS
	featuredCache *marketplace.FeaturedCache
	subs          map[chan struct{}]struct{}
}

func newPluginRuntime(appDataDir string) *pluginRuntime {
	return &pluginRuntime{
		loader:  marketplace.NewLoader(),
		localFS: &marketplace.LocalFS{AppData: appDataDir},
		subs:    make(map[chan struct{}]struct{}),
	}
}

func (pr *pluginRuntime) close() {
	if pr == nil {
		return
	}
	pr.mu.Lock()
	fc := pr.featuredCache
	pr.mu.Unlock()
	if fc != nil {
		fc.Close()
	}
}

func (pr *pluginRuntime) subscribe() (<-chan struct{}, func()) {
	ch := make(chan struct{}, 8)
	pr.mu.Lock()
	if pr.subs == nil {
		pr.subs = make(map[chan struct{}]struct{})
	}
	pr.subs[ch] = struct{}{}
	pr.mu.Unlock()
	return ch, func() {
		pr.mu.Lock()
		delete(pr.subs, ch)
		pr.mu.Unlock()
	}
}

func (pr *pluginRuntime) notifyPluginsChanged() {
	if pr == nil {
		return
	}
	pr.mu.Lock()
	subs := make([]chan struct{}, 0, len(pr.subs))
	for ch := range pr.subs {
		subs = append(subs, ch)
	}
	pr.mu.Unlock()
	for _, ch := range subs {
		select {
		case ch <- struct{}{}:
		default:
		}
	}
}

// lazyFeatureProviderFactory delegates to Server.featureProviderFactory once wired.
type lazyFeatureProviderFactory struct {
	mu      sync.RWMutex
	factory experiments.FeatureProviderFactory
}

func (l *lazyFeatureProviderFactory) Set(f experiments.FeatureProviderFactory) {
	l.mu.Lock()
	l.factory = f
	l.mu.Unlock()
}

func (l *lazyFeatureProviderFactory) NewProvider(ctx context.Context, model commonpb.Model) experiments.FeatureProvider {
	l.mu.RLock()
	f := l.factory
	l.mu.RUnlock()
	if f == nil {
		return experiments.NewMendelAdapter(ctx, nil, model)
	}
	return f.NewProvider(ctx, model)
}

// remotePluginFS adapts local filesystem paths for remoteplugin.Manager.
type remotePluginFS struct {
	appDataDir string
	geminiDir  string
}

func (r *remotePluginFS) AppDataDir() (remoteplugin.FSPath, error) {
	if r.appDataDir == "" {
		return remoteplugin.FSPath{}, errors.New("appDataDir not configured")
	}
	return remoteplugin.FSPath{FS: r, Path: r.appDataDir}, nil
}
func (r *remotePluginFS) GeminiDir() (remoteplugin.FSPath, error) {
	if r.geminiDir == "" {
		return remoteplugin.FSPath{}, errors.New("geminiDir not configured")
	}
	return remoteplugin.FSPath{FS: r, Path: r.geminiDir}, nil
}
func (r *remotePluginFS) MkdirAll(_ context.Context, p string, perm fs.FileMode) error {
	return os.MkdirAll(p, perm)
}
func (r *remotePluginFS) ReadDir(_ context.Context, name string) ([]fs.DirEntry, error) {
	return os.ReadDir(name)
}
func (r *remotePluginFS) ReadFile(_ context.Context, name string) ([]byte, error) {
	return os.ReadFile(name)
}
func (r *remotePluginFS) Remove(_ context.Context, name string) error    { return os.Remove(name) }
func (r *remotePluginFS) RemoveAll(_ context.Context, p string) error    { return os.RemoveAll(p) }
func (r *remotePluginFS) Rename(_ context.Context, o, n string) error    { return os.Rename(o, n) }
func (r *remotePluginFS) Stat(_ context.Context, name string) (fs.FileInfo, error) { return os.Stat(name) }
func (r *remotePluginFS) URISchemePrefix() string                        { return "file://" }
func (r *remotePluginFS) WriteFile(_ context.Context, name string, data []byte, perm fs.FileMode) error {
	return os.WriteFile(name, data, perm)
}

// ---- Mendel Feature Provider & Marketplace Index Resolution ----

func (s *Server) currentFeatureProvider(ctx context.Context) experiments.FeatureProvider {
	if s.mendelStateCache != nil {
		if !s.mendelStateCache.Loaded() && s.authClient != nil {
			if st := s.authClient.GetAuthStatus(ctx); st != nil && st.GetHasValidAuth() {
				wait := s.mendelFlagsLoadWaitTimeout
				if wait <= 0 {
					wait = 3 * time.Second
				}
				_ = s.mendelStateCache.RefreshAndWait(ctx, wait)
			}
		}
		if s.featureProviderFactory != nil {
			return s.featureProviderFactory.NewProvider(ctx, commonpb.Model_MODEL_UNSPECIFIED)
		}
		return experiments.NewMendelAdapter(ctx, s.mendelStateCache, commonpb.Model_MODEL_UNSPECIFIED)
	}
	return experiments.NewMendelAdapter(ctx, nil, commonpb.Model_MODEL_UNSPECIFIED)
}

func (s *Server) marketplaceSpecs(ctx context.Context) []string {
	fp := s.currentFeatureProvider(ctx)
	if fp != nil {
		if list, ok := fp.GetStringList("agy-plugin-marketplaces"); ok && len(list) > 0 {
			return list
		}
		if raw, ok := fp.GetString("agy-plugin-marketplaces"); ok && strings.TrimSpace(raw) != "" {
			var parsed []string
			if json.Unmarshal([]byte(raw), &parsed) == nil && len(parsed) > 0 {
				return parsed
			}
			var parts []string
			for _, p := range strings.Split(raw, ",") {
				if p = strings.TrimSpace(p); p != "" {
					parts = append(parts, p)
				}
			}
			if len(parts) > 0 {
				return parts
			}
		}
	}
	return defaultMarketplaceSpecs
}

func (s *Server) buildKillSwitch(ctx context.Context) *marketplace.PluginKillSwitch {
	fp := s.currentFeatureProvider(ctx)
	if fp == nil {
		return nil
	}
	var cfg lspb.PluginKillSwitchConfig
	ok, err := fp.GetProto("plugin-kill-switch", &cfg)
	if err != nil || !ok || len(cfg.GetBannedPlugins()) == 0 {
		return nil
	}
	type banRule struct {
		marketplace string
		id          string
		reason      string
		verRe       *regexp.Regexp
	}
	var rules []banRule
	for _, b := range cfg.GetBannedPlugins() {
		mp := strings.TrimSpace(b.GetMarketplace())
		id := strings.TrimSpace(b.GetId())
		if mp == "" || id == "" {
			continue
		}
		reason := strings.TrimSpace(b.GetReason())
		if reason == "" {
			reason = "Disabled by plugin safety policy"
		}
		var re *regexp.Regexp
		if rawRe := strings.TrimSpace(b.GetVersionRegex()); rawRe != "" {
			re, _ = regexp.Compile(rawRe)
		}
		rules = append(rules, banRule{marketplace: mp, id: id, reason: reason, verRe: re})
	}
	if len(rules) == 0 {
		return nil
	}
	return &marketplace.PluginKillSwitch{
		CheckFunc: func(mp, id, version string) (string, bool) {
			for _, r := range rules {
				if r.marketplace == mp && r.id == id {
					if r.verRe == nil || r.verRe.MatchString(version) {
						return r.reason, true
					}
				}
			}
			return "", false
		},
	}
}

func (s *Server) marketplaceIndex(ctx context.Context) (*marketplace.Index, *marketplace.RAPIndex) {
	if s.rt == nil || s.rt.plugins == nil {
		return marketplace.NewIndex(), nil
	}
	pr := s.rt.plugins
	specs := s.marketplaceSpecs(ctx)
	cacheRoot := marketplace.FSPath{
		FS:   pr.localFS,
		Path: filepath.Join(s.rt.resolvedAppDataDir, "marketplace_response_cache"),
	}
	catalogs := pr.loader.Catalogs(ctx, specs, cacheRoot)
	idx := marketplace.NewIndex(catalogs...)

	fp := s.currentFeatureProvider(ctx)
	if fp != nil {
		var promo lspb.PluginPromotions
		if ok, err := fp.GetProto("agy-plugin-shelves", &promo); err == nil && ok {
			if shelves := marketplace.ShelvesFromProto(ctx, &promo); len(shelves) > 0 {
				idx.SetShelves(shelves)
			}
		}
	}
	if ks := s.buildKillSwitch(ctx); ks != nil {
		idx.SetKillSwitch(ks)
	}

	var rapIdx *marketplace.RAPIndex
	if s.codeAssistClient != nil && marketplace.EntriesRAPEligible(specs) {
		rapIdx = marketplace.NewRAPIndex(idx, s.codeAssistClient.SearchRemoteAgentExtensions)
		if fp != nil && fp.IsEnabled("enable-marketplace-user-count") {
			rapIdx.IncludeUserCount = true
		}
	}
	return idx, rapIdx
}

func (s *Server) searchMarketplaceInternal(ctx context.Context, req *lspb.SearchMarketplaceRequest) (*lspb.SearchMarketplaceResponse, error) {
	idx, rapIdx := s.marketplaceIndex(ctx)
	if rapIdx != nil {
		return rapIdx.Search(ctx, req)
	}
	return idx.Search(ctx, req)
}

func (s *Server) lookupMarketplaceEntry(ctx context.Context, id string) (*lspb.MarketplaceCustomization, error) {
	idx, rapIdx := s.marketplaceIndex(ctx)
	if rapIdx != nil {
		return rapIdx.Get(ctx, id)
	}
	return idx.Get(ctx, id)
}

func (s *Server) featuredMarketplaceShelves(ctx context.Context) []marketplace.FeaturedShelf {
	if s.rt == nil || s.rt.plugins == nil {
		return nil
	}
	pr := s.rt.plugins
	pr.mu.Lock()
	fc := pr.featuredCache
	if fc == nil {
		fc = marketplace.NewFeaturedCacheWithPolicy(marketplace.SearchFunc(s.searchMarketplaceInternal), marketplace.WarmPolicy{
			FetchTimeout: 5 * time.Second,
			RetryBase:    1 * time.Minute,
			RetryMax:     10 * time.Minute,
		})
		pr.featuredCache = fc
	}
	pr.mu.Unlock()
	return fc.Featured(ctx)
}

// ---- Persisted Plugin UserConfig Helpers ----

func (s *Server) userPluginsConfigSnapshot() map[string]*configpb.PluginUserConfig {
	out := make(map[string]*configpb.PluginUserConfig)
	if s.rt == nil {
		return out
	}
	s.rt.mu.RLock()
	defer s.rt.mu.RUnlock()
	for k, raw := range s.rt.pluginsConfig {
		b, err := json.Marshal(raw)
		if err != nil {
			continue
		}
		var cfg configpb.PluginUserConfig
		if pjsonUnmarshal.Unmarshal(b, &cfg) == nil {
			out[k] = &cfg
		}
	}
	return out
}

func (s *Server) setPluginUserConfig(dirName string, cfg *configpb.PluginUserConfig) {
	if s.rt == nil || dirName == "" {
		return
	}
	var m map[string]any
	if cfg != nil {
		if b, err := pjsonMarshal.Marshal(cfg); err == nil {
			_ = json.Unmarshal(b, &m)
		}
	}
	s.rt.mu.Lock()
	if s.rt.pluginsConfig == nil {
		s.rt.pluginsConfig = make(map[string]map[string]any)
	}
	if cfg == nil {
		delete(s.rt.pluginsConfig, dirName)
	} else {
		if m == nil {
			m = map[string]any{}
		}
		s.rt.pluginsConfig[dirName] = m
	}
	s.savePersistedJetboxStateLocked()
	msg := s.buildJetboxStateMessageLocked()
	subs := make([]chan map[string]any, 0, len(s.rt.stateSubs))
	for ch := range s.rt.stateSubs {
		subs = append(subs, ch)
	}
	s.rt.mu.Unlock()

	for _, ch := range subs {
		select {
		case ch <- msg:
		default:
		}
	}
}

func (s *Server) patchPluginUserConfig(dirName string, fn func(cfg *configpb.PluginUserConfig)) {
	existing := s.userPluginsConfigSnapshot()[dirName]
	if existing == nil {
		existing = &configpb.PluginUserConfig{}
	} else {
		existing = proto.Clone(existing).(*configpb.PluginUserConfig)
	}
	fn(existing)
	s.setPluginUserConfig(dirName, existing)
}

func (s *Server) buildJetboxStateMessageLocked() map[string]any {
	pluginsCopy := make(map[string]any, len(s.rt.pluginsConfig))
	for k, v := range s.rt.pluginsConfig {
		pluginsCopy[k] = v
	}
	skillsCopy := make(map[string]any, len(s.rt.skillsConfig))
	for k, v := range s.rt.skillsConfig {
		skillsCopy[k] = v
	}
	return map[string]any{
		"appState": s.rt.appState,
		"userConfig": map[string]any{
			"userSettings": s.rt.userSettings,
			"sidecars":     map[string]any{},
			"plugins":      pluginsCopy,
			"skills":       skillsCopy,
		},
	}
}

// ---- Local Plugin Discovery ----

type localPluginManifestJSON struct {
	Name             string                       `json:"name"`
	DisplayName      string                       `json:"displayName"`
	Description      string                       `json:"description"`
	Version          string                       `json:"version"`
	Logo             string                       `json:"logo"`
	Author           marketplace.PluginAuthorJSON `json:"author"`
	Homepage         marketplace.LenientString    `json:"homepage"`
	Repository       marketplace.RepoURLJSON      `json:"repository"`
	SuggestedPrompts []string                     `json:"suggestedPrompts"`
	MCPServers       map[string]json.RawMessage   `json:"mcpServers"`
	Extensions       map[string]struct {
		Bundle []string `json:"bundle"`
	} `json:"extensions"`
}

func (s *Server) globalPluginsDir() string {
	if s.rt == nil {
		return ""
	}
	if s.rt.resolvedConfigDir != "" {
		return filepath.Join(s.rt.resolvedConfigDir, "plugins")
	}
	return filepath.Join(s.rt.resolvedAppDataDir, "plugins")
}

func (s *Server) discoverPlugins(ctx context.Context, workspaceURIs []string) []*lspb.Plugin {
	if s.rt == nil {
		return nil
	}
	type scanRoot struct {
		dir      string
		isGlobal bool
		builtin  bool
		scope    cortexpb.CustomizationScope
	}
	var roots []scanRoot
	if s.rt.resolvedConfigDir != "" {
		roots = append(roots, scanRoot{
			dir:      filepath.Join(s.rt.resolvedConfigDir, "plugins"),
			isGlobal: true,
			scope:    cortexpb.CustomizationScope_CUSTOMIZATION_SCOPE_USER_GLOBAL,
		})
	}
	if s.rt.resolvedAppDataDir != "" {
		roots = append(roots,
			scanRoot{
				dir:      filepath.Join(s.rt.resolvedAppDataDir, "plugins"),
				isGlobal: true,
				scope:    cortexpb.CustomizationScope_CUSTOMIZATION_SCOPE_USER_GLOBAL,
			},
			scanRoot{
				dir:      filepath.Join(s.rt.resolvedAppDataDir, "builtin", "plugins"),
				isGlobal: true,
				builtin:  true,
				scope:    cortexpb.CustomizationScope_CUSTOMIZATION_SCOPE_USER_GLOBAL,
			},
		)
	}
	wsPaths := make([]string, 0, len(workspaceURIs)+len(s.activeWorkspaces()))
	seenWS := make(map[string]bool)
	for _, u := range workspaceURIs {
		if p := fileURIToPath(u); p != "" && !seenWS[strings.ToLower(p)] {
			seenWS[strings.ToLower(p)] = true
			wsPaths = append(wsPaths, p)
		}
	}
	for _, p := range s.activeWorkspaces() {
		if p != "" && !seenWS[strings.ToLower(p)] {
			seenWS[strings.ToLower(p)] = true
			wsPaths = append(wsPaths, p)
		}
	}
	for _, ws := range wsPaths {
		for _, sub := range []string{".agent", ".agents", ".gemini"} {
			roots = append(roots, scanRoot{
				dir:      filepath.Join(ws, sub, "plugins"),
				isGlobal: false,
				scope:    cortexpb.CustomizationScope_CUSTOMIZATION_SCOPE_WORKSPACE,
			})
		}
	}

	userCfgs := s.userPluginsConfigSnapshot()
	ks := s.buildKillSwitch(ctx)

	seenPaths := make(map[string]bool)
	var out []*lspb.Plugin
	for _, root := range roots {
		entries, err := os.ReadDir(root.dir)
		if err != nil {
			continue
		}
		for _, e := range entries {
			if !e.IsDir() || strings.HasPrefix(e.Name(), ".") {
				continue
			}
			pluginDir := filepath.Join(root.dir, e.Name())
			absDir, err := filepath.Abs(pluginDir)
			if err != nil {
				absDir = pluginDir
			}
			key := strings.ToLower(absDir)
			if seenPaths[key] {
				continue
			}
			seenPaths[key] = true

			p := loadPluginFromDir(absDir, root.isGlobal, root.builtin, root.scope, userCfgs[e.Name()], ks)
			if p != nil {
				out = append(out, p)
			}
		}
	}

	sort.Slice(out, func(i, j int) bool {
		if out[i].GetIsBuiltin() != out[j].GetIsBuiltin() {
			return !out[i].GetIsBuiltin()
		}
		return strings.ToLower(out[i].GetName()) < strings.ToLower(out[j].GetName())
	})
	return out
}

func loadPluginFromDir(
	dir string,
	isGlobal, isBuiltin bool,
	scope cortexpb.CustomizationScope,
	userCfg *configpb.PluginUserConfig,
	ks *marketplace.PluginKillSwitch,
) *lspb.Plugin {
	dirName := filepath.Base(dir)
	var manifest localPluginManifestJSON
	for _, rel := range []string{
		"plugin.json",
		filepath.Join(".claude-plugin", "plugin.json"),
		filepath.Join(".antigravity-plugin", "plugin.json"),
		"manifest.json",
	} {
		if b, err := os.ReadFile(filepath.Join(dir, rel)); err == nil {
			if json.Unmarshal(b, &manifest) == nil {
				break
			}
		}
	}

	name := strings.TrimSpace(manifest.Name)
	if name == "" {
		name = dirName
	}
	displayName := strings.TrimSpace(manifest.DisplayName)
	if displayName == "" {
		displayName = name
	}

	var readme string
	for _, rf := range []string{"README.md", "readme.md"} {
		if b, err := os.ReadFile(filepath.Join(dir, rf)); err == nil {
			readme = string(b)
			break
		}
	}

	logo := strings.TrimSpace(manifest.Logo)
	if logo != "" && !strings.HasPrefix(logo, "https://") && !strings.HasPrefix(logo, "http://") && !strings.HasPrefix(logo, "file://") && !strings.HasPrefix(logo, "data:") {
		cand := filepath.Join(dir, filepath.FromSlash(logo))
		if _, err := os.Stat(cand); err == nil {
			logo = pathToFileURI(cand)
		}
	}

	var hooksJSON string
	for _, hf := range []string{filepath.Join("hooks", "hooks.json"), "hooks.json"} {
		if b, err := os.ReadFile(filepath.Join(dir, hf)); err == nil {
			hooksJSON = string(b)
			break
		}
	}

	var bundleMembers []string
	if ext, ok := manifest.Extensions["com.google.antigravity"]; ok {
		bundleMembers = append([]string(nil), ext.Bundle...)
	}

	// Skills inside plugin
	skills := scanPluginSkills(dir, name, isBuiltin, scope, userCfg.GetInstalledFrom())
	// Rules inside plugin
	rules := scanPluginRules(dir, scope)
	// Workflows inside plugin
	workflows := scanPluginFlows(dir, name, isBuiltin, scope)
	// MCP servers inside plugin
	mcpSpecs := scanPluginMCPServers(dir, name, manifest.Version, isGlobal, manifest.MCPServers)

	disabled := false
	if userCfg != nil && userCfg.Enabled != nil {
		disabled = !*userCfg.Enabled
	}

	forceDisabled := false
	disabledReason := ""
	if ks != nil && userCfg.GetInstalledFrom() != nil {
		inst := userCfg.GetInstalledFrom()
		if reason, banned := ks.Check(inst.GetMarketplace(), inst.GetId(), inst.GetVersion()); banned {
			forceDisabled = true
			disabledReason = reason
		}
	}

	p := &lspb.Plugin{
		Name:               name,
		DisplayName:        displayName,
		Path:               pathToFileURI(dir),
		IsGlobal:           isGlobal,
		IsBuiltin:          isBuiltin,
		Description:        manifest.Description,
		Readme:             readme,
		Logo:               logo,
		Version:            manifest.Version,
		Author:             manifest.Author.Proto(),
		Homepage:           marketplace.SanitizeHTTPSURL(string(manifest.Homepage)),
		Repository:         marketplace.SanitizeHTTPSURL(string(manifest.Repository)),
		SuggestedPrompts:   manifest.SuggestedPrompts,
		HooksJson:          hooksJSON,
		Skills:             skills,
		Rules:              rules,
		Workflows:          workflows,
		McpServers:         mcpSpecs,
		Disabled:           disabled,
		ForceDisabled:      forceDisabled,
		DisabledReason:     disabledReason,
		InstalledFrom:      userCfg.GetInstalledFrom(),
		UserConfig:         userCfg,
		BundleMembers:      bundleMembers,
		CustomizationScope: scope,
	}
	return p
}

func scanPluginSkills(
	pluginDir, pluginName string,
	isBuiltin bool,
	scope cortexpb.CustomizationScope,
	installedFrom *cortexpb.MarketplaceInstall,
) []*cortexpb.WorkflowSpec {
	skillsDir := filepath.Join(pluginDir, "skills")
	entries, err := os.ReadDir(skillsDir)
	if err != nil {
		return nil
	}
	var out []*cortexpb.WorkflowSpec
	for _, e := range entries {
		if !e.IsDir() {
			continue
		}
		skillDir := filepath.Join(skillsDir, e.Name())
		skillFile := filepath.Join(skillDir, "SKILL.md")
		b, err := os.ReadFile(skillFile)
		if err != nil {
			continue
		}
		fmName, fmDesc := parseFrontmatterMeta(string(b))
		skName := e.Name()
		if fmName != "" {
			skName = fmName
		}
		out = append(out, &cortexpb.WorkflowSpec{
			Path:               skillFile,
			Name:               skName,
			DisplayName:        skName,
			Description:        fmDesc,
			Content:            string(b),
			IsBuiltin:          isBuiltin,
			BaseDir:            skillDir,
			PluginName:         pluginName,
			DiscoveredIn:       skillsDir,
			DiscoveryCategory:  cortexpb.DiscoveryCategory_DISCOVERY_CATEGORY_INSTALLED,
			InstalledFrom:      installedFrom,
			CustomizationScope: scope,
		})
	}
	return out
}

func scanPluginRules(pluginDir string, scope cortexpb.CustomizationScope) []*cortexpb.CortexMemory {
	rulesDir := filepath.Join(pluginDir, "rules")
	entries, err := os.ReadDir(rulesDir)
	if err != nil {
		return nil
	}
	var out []*cortexpb.CortexMemory
	for _, e := range entries {
		if e.IsDir() || !strings.HasSuffix(strings.ToLower(e.Name()), ".md") {
			continue
		}
		p := filepath.Join(rulesDir, e.Name())
		b, err := os.ReadFile(p)
		if err != nil {
			continue
		}
		title := strings.TrimSuffix(e.Name(), filepath.Ext(e.Name()))
		out = append(out, &cortexpb.CortexMemory{
			MemoryId:           p,
			Title:              title,
			Source:             cortexpb.CortexMemorySource_CORTEX_MEMORY_SOURCE_USER,
			AbsolutePath:       p,
			DiscoveredIn:       rulesDir,
			DiscoveryCategory:  cortexpb.DiscoveryCategory_DISCOVERY_CATEGORY_INSTALLED,
			CustomizationScope: scope,
			Memory: &cortexpb.CortexMemory_TextMemory{
				TextMemory: &cortexpb.CortexMemoryText{Content: string(b)},
			},
		})
	}
	return out
}

func scanPluginFlows(pluginDir, pluginName string, isBuiltin bool, scope cortexpb.CustomizationScope) []*cortexpb.FlowSpec {
	wfDir := filepath.Join(pluginDir, "workflows")
	entries, err := os.ReadDir(wfDir)
	if err != nil {
		return nil
	}
	var out []*cortexpb.FlowSpec
	for _, e := range entries {
		if e.IsDir() {
			continue
		}
		ext := strings.ToLower(filepath.Ext(e.Name()))
		if ext != ".md" && ext != ".py" && ext != ".json" {
			continue
		}
		p := filepath.Join(wfDir, e.Name())
		b, err := os.ReadFile(p)
		if err != nil {
			continue
		}
		_, desc := parseFrontmatterMeta(string(b))
		name := strings.TrimSuffix(e.Name(), filepath.Ext(e.Name()))
		out = append(out, &cortexpb.FlowSpec{
			Path:               p,
			Name:               name,
			Description:        desc,
			PluginName:         pluginName,
			IsBuiltin:          isBuiltin,
			DiscoveryCategory:  cortexpb.DiscoveryCategory_DISCOVERY_CATEGORY_INSTALLED,
			CustomizationScope: scope,
		})
	}
	return out
}

func expandPluginVars(s, pluginDir string) string {
	if s == "" {
		return s
	}
	r := strings.NewReplacer(
		"${CLAUDE_PLUGIN_ROOT}", pluginDir,
		"${PLUGIN_ROOT}", pluginDir,
		"${ANTIGRAVITY_PLUGIN_ROOT}", pluginDir,
	)
	return r.Replace(s)
}

func scanPluginMCPServers(
	pluginDir, pluginName, pluginVersion string,
	isGlobal bool,
	inlineServers map[string]json.RawMessage,
) []*cortexpb.McpServerSpec {
	rawServers := make(map[string]customizations.MCPServerConfig)
	cfgPathUsed := filepath.Join(pluginDir, "plugin.json")

	// 1. Parse inline mcpServers from plugin.json
	for k, raw := range inlineServers {
		var cfg customizations.MCPServerConfig
		if json.Unmarshal(raw, &cfg) == nil {
			rawServers[k] = cfg
		}
	}
	// 2. Parse .mcp.json / mcp.json / mcp_config.json
	for _, fname := range []string{".mcp.json", "mcp.json", "mcp_config.json"} {
		cand := filepath.Join(pluginDir, fname)
		b, err := os.ReadFile(cand)
		if err != nil {
			continue
		}
		var wrapped struct {
			MCPServers map[string]customizations.MCPServerConfig `json:"mcpServers"`
		}
		if json.Unmarshal(b, &wrapped) == nil && len(wrapped.MCPServers) > 0 {
			cfgPathUsed = cand
			for k, v := range wrapped.MCPServers {
				rawServers[k] = v
			}
			continue
		}
		var flat map[string]customizations.MCPServerConfig
		if json.Unmarshal(b, &flat) == nil {
			cfgPathUsed = cand
			for k, v := range flat {
				if v.Command != "" || v.EffectiveURL() != "" {
					rawServers[k] = v
				}
			}
		}
	}

	if len(rawServers) == 0 {
		return nil
	}
	names := make([]string, 0, len(rawServers))
	for k := range rawServers {
		names = append(names, k)
	}
	sort.Strings(names)

	out := make([]*cortexpb.McpServerSpec, 0, len(names))
	for _, origName := range names {
		cfg := rawServers[origName]
		args := make([]string, len(cfg.Args))
		for i, a := range cfg.Args {
			args[i] = expandPluginVars(a, pluginDir)
		}
		env := make(map[string]string, len(cfg.Env))
		for k, v := range cfg.Env {
			env[k] = expandPluginVars(v, pluginDir)
		}
		headers := make(map[string]string, len(cfg.Headers))
		for k, v := range cfg.Headers {
			headers[k] = expandPluginVars(v, pluginDir)
		}
		spec := &cortexpb.McpServerSpec{
			ServerName:         origName,
			OriginalServerName: origName,
			Command:            expandPluginVars(cfg.Command, pluginDir),
			Args:               args,
			Env:                env,
			ServerUrl:          expandPluginVars(cfg.EffectiveURL(), pluginDir),
			Headers:            headers,
			Cwd:                expandPluginVars(cfg.Cwd, pluginDir),
			Disabled:           cfg.Disabled,
			DisabledTools:      append([]string(nil), cfg.DisabledTools...),
			EnabledTools:       append([]string(nil), cfg.EnabledTools...),
			PluginName:         pluginName,
			PluginRoot:         pluginDir,
			PluginVersion:      pluginVersion,
			ConfigPath:         cfgPathUsed,
			IsGlobal:           isGlobal,
		}
		out = append(out, spec)
	}
	return out
}

func parseFrontmatterMeta(raw string) (name, desc string) {
	trimmed := strings.TrimSpace(raw)
	if !strings.HasPrefix(trimmed, "---") {
		return "", ""
	}
	rest := trimmed[3:]
	idx := strings.Index(rest, "\n---")
	if idx < 0 {
		idx = strings.Index(rest, "\r\n---")
	}
	if idx < 0 {
		return "", ""
	}
	fm := rest[:idx]
	for _, line := range strings.Split(fm, "\n") {
		line = strings.TrimSpace(line)
		lower := strings.ToLower(line)
		if strings.HasPrefix(lower, "name:") && name == "" {
			name = strings.TrimSpace(strings.Trim(line[len("name:"):], `"' `))
		} else if strings.HasPrefix(lower, "description:") && desc == "" {
			desc = strings.TrimSpace(strings.Trim(line[len("description:"):], `"' `))
		}
	}
	return name, desc
}

// discoverAllCustomizations merges global/workspace discovery with all enabled plugins'
// rules, skills, workflows, and MCP server configs.
func (s *Server) discoverAllCustomizations(ctx context.Context, workspaces []string) customizations.DiscoveryResult {
	var wsURIs []string
	for _, ws := range workspaces {
		if ws != "" {
			wsURIs = append(wsURIs, pathToFileURI(ws))
		}
	}
	plugins := s.discoverPlugins(ctx, wsURIs)

	var extraRules, extraSkills, extraWorkflows []customizations.Item
	extraMCP := make(map[string]customizations.MCPServerConfig)

	for _, p := range plugins {
		if p.GetDisabled() || p.GetForceDisabled() {
			continue
		}
		scopeStr := "plugin"
		for _, r := range p.GetRules() {
			extraRules = append(extraRules, customizations.Item{
				Name:       r.GetTitle(),
				Path:       r.GetAbsolutePath(),
				Content:    r.GetTextMemory().GetContent(),
				Scope:      scopeStr,
				PluginName: p.GetName(),
				IsBuiltin:  p.GetIsBuiltin(),
			})
		}
		for _, sk := range p.GetSkills() {
			extraSkills = append(extraSkills, customizations.Item{
				Name:        sk.GetName(),
				DisplayName: sk.GetDisplayName(),
				Description: sk.GetDescription(),
				Path:        sk.GetPath(),
				BaseDir:     sk.GetBaseDir(),
				Content:     sk.GetContent(),
				Scope:       scopeStr,
				PluginName:  p.GetName(),
				IsBuiltin:   p.GetIsBuiltin(),
			})
		}
		for _, wf := range p.GetWorkflows() {
			b, _ := os.ReadFile(wf.GetPath())
			extraWorkflows = append(extraWorkflows, customizations.Item{
				Name:        wf.GetName(),
				Description: wf.GetDescription(),
				Path:        wf.GetPath(),
				Content:     string(b),
				Scope:       scopeStr,
				PluginName:  p.GetName(),
				IsBuiltin:   p.GetIsBuiltin(),
			})
		}
		for _, m := range p.GetMcpServers() {
			srvName := m.GetServerName()
			if srvName == "" {
				continue
			}
			extraMCP[srvName] = customizations.MCPServerConfig{
				Command:            m.GetCommand(),
				Args:               append([]string(nil), m.GetArgs()...),
				Env:                m.GetEnv(),
				URL:                m.GetServerUrl(),
				Headers:            m.GetHeaders(),
				Cwd:                m.GetCwd(),
				Disabled:           m.GetDisabled(),
				DisabledTools:      append([]string(nil), m.GetDisabledTools()...),
				EnabledTools:       append([]string(nil), m.GetEnabledTools()...),
				PluginName:         p.GetName(),
				PluginRoot:         m.GetPluginRoot(),
				PluginVersion:      m.GetPluginVersion(),
				ConfigPath:         m.GetConfigPath(),
				IsGlobal:           m.GetIsGlobal(),
				OriginalServerName: m.GetOriginalServerName(),
			}
		}
	}

	// Also scan builtin skills in <appDataDir>/builtin/skills/
	if s.rt != nil && s.rt.resolvedAppDataDir != "" {
		builtinSkillsDir := filepath.Join(s.rt.resolvedAppDataDir, "builtin", "skills")
		if entries, err := os.ReadDir(builtinSkillsDir); err == nil {
			for _, e := range entries {
				if !e.IsDir() {
					continue
				}
				skFile := filepath.Join(builtinSkillsDir, e.Name(), "SKILL.md")
				if b, err := os.ReadFile(skFile); err == nil {
					fmName, fmDesc := parseFrontmatterMeta(string(b))
					skName := e.Name()
					if fmName != "" {
						skName = fmName
					}
					extraSkills = append(extraSkills, customizations.Item{
						Name:        skName,
						DisplayName: skName,
						Description: fmDesc,
						Path:        skFile,
						BaseDir:     filepath.Join(builtinSkillsDir, e.Name()),
						Content:     string(b),
						Scope:       "global",
						IsBuiltin:   true,
					})
				}
			}
		}
	}

	// Also load mcp_config.json from resolvedAppDataDir (e.g. ~/.gemini/antigravity-dev/mcp_config.json)
	if s.rt != nil && s.rt.resolvedAppDataDir != "" {
		appMCPPath := filepath.Join(s.rt.resolvedAppDataDir, "mcp_config.json")
		if b, err := os.ReadFile(appMCPPath); err == nil {
			var doc struct {
				MCPServers map[string]customizations.MCPServerConfig `json:"mcpServers"`
			}
			if json.Unmarshal(b, &doc) == nil {
				for k, v := range doc.MCPServers {
					v.ConfigPath = appMCPPath
					v.IsGlobal = true
					if v.OriginalServerName == "" {
						v.OriginalServerName = k
					}
					extraMCP[k] = v
				}
			}
		}
	}

	return customizations.DiscoverWithExtras(
		s.rt.resolvedGeminiDir,
		s.rt.resolvedConfigDir,
		workspaces,
		extraRules,
		extraSkills,
		extraWorkflows,
		extraMCP,
	)
}

func (s *Server) reloadAllMcpServers(ctx context.Context, serverName string) {
	if s.rt == nil || s.rt.mcpHub == nil {
		return
	}
	disc := s.discoverAllCustomizations(ctx, s.activeWorkspaces())
	if serverName != "" {
		cfg, ok := disc.MCPConfig[serverName]
		s.rt.mcpHub.ReloadServer(ctx, serverName, cfg, ok)
		return
	}
	s.rt.mcpHub.ReloadConfigs(ctx, disc.MCPConfig)
}

func (s *Server) notifyPluginsAndReloadMCP(ctx context.Context) {
	if s.rt != nil && s.rt.plugins != nil {
		s.rt.plugins.notifyPluginsChanged()
	}
	go func() {
		rctx, cancel := context.WithTimeout(context.Background(), 20*time.Second)
		defer cancel()
		s.reloadAllMcpServers(rctx, "")
	}()
}

// ---- Wire Remote Plugin Manager & Plugin Auth Hooks ----

func (s *Server) wirePluginRuntimeHooks() {
	if s.rt == nil {
		return
	}
	if s.codeAssistClient != nil {
		rpFS := &remotePluginFS{
			appDataDir: s.rt.resolvedAppDataDir,
			geminiDir:  s.rt.resolvedGeminiDir,
		}
		s.remotePluginCreds = remoteplugin.NewManager(
			s.codeAssistClient,
			rpFS,
			"antigravity://",
			remoteplugin.WithDeps(remoteplugin.Deps{
				LoadUserConfig: func(_ context.Context, _ remoteplugin.FileSystem) (*configpb.UserConfig, error) {
					return &configpb.UserConfig{
						Plugins: s.userPluginsConfigSnapshot(),
					}, nil
				},
				InstalledPluginAuthProviders: func(_ context.Context, _ remoteplugin.FileSystem, _ string) ([]remoteplugin.InstalledPluginAuthProvider, error) {
					return nil, nil
				},
			}),
		)
	}
	s.activeUserEmailFn = func(ctx context.Context) string {
		if s.codeAssistClient == nil {
			return ""
		}
		return s.codeAssistClient.UserEmail(ctx)
	}
	s.reloadMcpServerInBackgroundFn = func(serverName string) {
		go func() {
			rctx, cancel := context.WithTimeout(context.Background(), 20*time.Second)
			defer cancel()
			s.reloadAllMcpServers(rctx, serverName)
		}()
	}
	s.reconcileGlobalPluginMcpServersFn = func(ctx context.Context) {
		go func() {
			rctx, cancel := context.WithTimeout(context.Background(), 20*time.Second)
			defer cancel()
			s.reloadAllMcpServers(rctx, "")
		}()
	}
	s.watchPluginMcpAuthFlags()
}

// ---- Plugin & Marketplace RPC Handlers ----

func (s *Server) handleGetAllPlugins(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetAllPluginsRequest, *lspb.GetAllPluginsRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	plugins := s.discoverPlugins(ctx, creq.Msg.GetWorkspaceUris())
	writeUnaryProto(w, wp, &lspb.GetAllPluginsResponse{Plugins: plugins})
}

func (s *Server) handleGetPlugin(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetPluginRequest, *lspb.GetPluginRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	want := strings.TrimSpace(creq.Msg.GetPluginId())
	for _, p := range s.discoverPlugins(ctx, nil) {
		dirBase := filepath.Base(fileURIToPath(p.GetPath()))
		if p.GetName() == want || dirBase == want || p.GetPath() == want ||
			(p.GetInstalledFrom() != nil && p.GetInstalledFrom().GetId() == want) {
			writeUnaryProto(w, wp, &lspb.GetPluginResponse{Plugin: p})
			return
		}
	}
	writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, fmt.Errorf("plugin %q not found", want)))
}

func (s *Server) handleSubscribeToPlugins(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, _ := unmarshalProtoReq[lspb.SubscribeToPluginsRequest, *lspb.SubscribeToPluginsRequest](rawBody, wp)
	var wsURIs []string
	if creq != nil && creq.Msg != nil {
		wsURIs = creq.Msg.GetWorkspaceUris()
	}
	sw := startStream(w, wp)
	_ = sw.sendProto(&lspb.SubscribeToPluginsResponse{
		Plugins: s.discoverPlugins(ctx, wsURIs),
	})
	if s.rt == nil || s.rt.plugins == nil {
		<-ctx.Done()
		sw.end()
		return
	}
	ch, unsub := s.rt.plugins.subscribe()
	defer unsub()
	for {
		select {
		case <-ch:
			if err := sw.sendProto(&lspb.SubscribeToPluginsResponse{
				Plugins: s.discoverPlugins(ctx, wsURIs),
			}); err != nil {
				return
			}
		case <-ctx.Done():
			sw.end()
			return
		}
	}
}

func (s *Server) handleDeletePlugin(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.DeletePluginRequest, *lspb.DeletePluginRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	want := strings.TrimSpace(creq.Msg.GetPluginId())
	if want == "" {
		writeUnaryProto(w, wp, &lspb.DeletePluginResponse{Success: false, Message: "pluginId is required"})
		return
	}

	var target *lspb.Plugin
	for _, p := range s.discoverPlugins(ctx, nil) {
		dirBase := filepath.Base(fileURIToPath(p.GetPath()))
		if p.GetName() == want || dirBase == want || p.GetPath() == want ||
			(p.GetInstalledFrom() != nil && p.GetInstalledFrom().GetId() == want) {
			target = p
			break
		}
	}
	if target == nil {
		writeUnaryProto(w, wp, &lspb.DeletePluginResponse{Success: false, Message: fmt.Sprintf("plugin %q not found", want)})
		return
	}
	if target.GetIsBuiltin() {
		writeUnaryProto(w, wp, &lspb.DeletePluginResponse{Success: false, Message: "built-in plugins cannot be deleted"})
		return
	}

	dirPath := fileURIToPath(target.GetPath())
	dirName := filepath.Base(dirPath)
	unlock := marketplace.LockPlugin(dirName)
	defer unlock()

	if err := os.RemoveAll(dirPath); err != nil {
		writeUnaryProto(w, wp, &lspb.DeletePluginResponse{Success: false, Message: err.Error()})
		return
	}

	// If this plugin was owned by a bundle, record it as excluded on the bundle owner.
	allCfgs := s.userPluginsConfigSnapshot()
	if cfg := allCfgs[dirName]; cfg != nil && cfg.GetInstalledFrom() != nil && len(cfg.GetInstalledFrom().GetBundleIds()) > 0 {
		patches := marketplace.ExcludeFromOwners(allCfgs, cfg.GetInstalledFrom().GetBundleIds(), cfg.GetInstalledFrom().GetId())
		for owner, patch := range patches {
			s.patchPluginUserConfig(owner, func(c *configpb.PluginUserConfig) {
				c.Bundle = patch.GetBundle()
			})
		}
	}
	// If this plugin was itself a bundle, uninstall solely-owned members or drop bundle ownership.
	if len(target.GetBundleMembers()) > 0 {
		for name, cfg := range allCfgs {
			inst := cfg.GetInstalledFrom()
			if inst == nil || !slices.Contains(inst.GetBundleIds(), dirName) {
				continue
			}
			if len(inst.GetBundleIds()) == 1 {
				_ = os.RemoveAll(filepath.Join(s.globalPluginsDir(), name))
				s.setPluginUserConfig(name, nil)
			} else if patch, changed := marketplace.ChangeBundleOwner(allCfgs, cfg, dirName, false); changed {
				s.patchPluginUserConfig(name, func(c *configpb.PluginUserConfig) {
					c.InstalledFrom = patch.GetInstalledFrom()
					if patch.Enabled != nil {
						c.Enabled = patch.Enabled
					}
				})
			}
		}
	}

	s.setPluginUserConfig(dirName, nil)
	if inst := target.GetInstalledFrom(); inst != nil && s.rt != nil && s.rt.plugins != nil {
		_ = marketplace.RemovePluginCache(ctx, s.rt.plugins.localFS, inst.GetMarketplace(), dirName)
	}
	s.notifyPluginsAndReloadMCP(ctx)

	writeUnaryProto(w, wp, &lspb.DeletePluginResponse{Success: true, Message: "Deleted plugin " + target.GetName()})
}

func (s *Server) handleDeleteSkill(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.DeleteSkillRequest, *lspb.DeleteSkillRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	want := strings.TrimSpace(creq.Msg.GetSkillId())
	if want == "" {
		writeUnaryProto(w, wp, &lspb.DeleteSkillResponse{Success: false, Message: "skillId is required"})
		return
	}
	disc := s.discoverAllCustomizations(ctx, s.activeWorkspaces())
	for _, sk := range disc.Skills {
		if sk.IsBuiltin {
			continue
		}
		if sk.Name == want || sk.Path == want || filepath.Base(sk.BaseDir) == want {
			target := sk.BaseDir
			if target == "" {
				target = filepath.Dir(sk.Path)
			}
			if err := os.RemoveAll(target); err != nil {
				writeUnaryProto(w, wp, &lspb.DeleteSkillResponse{Success: false, Message: err.Error()})
				return
			}
			writeUnaryProto(w, wp, &lspb.DeleteSkillResponse{Success: true})
			return
		}
	}
	writeUnaryProto(w, wp, &lspb.DeleteSkillResponse{Success: false, Message: fmt.Sprintf("skill %q not found", want)})
}

func (s *Server) handleSearchMarketplace(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.SearchMarketplaceRequest, *lspb.SearchMarketplaceRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	resp, err := s.searchMarketplaceInternal(ctx, creq.Msg)
	if err != nil {
		var inv *marketplace.InvalidRequestError
		if errors.As(err, &inv) {
			writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, err))
			return
		}
		writeUnaryError(w, wp, connect.NewError(connect.CodeUnavailable, err))
		return
	}
	if resp == nil {
		resp = &lspb.SearchMarketplaceResponse{}
	}
	writeUnaryProto(w, wp, resp)
}

func (s *Server) handleGetMarketplaceCustomization(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetMarketplaceCustomizationRequest, *lspb.GetMarketplaceCustomizationRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	id := strings.TrimSpace(creq.Msg.GetId())
	entry, err := s.lookupMarketplaceEntry(ctx, id)
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeUnavailable, err))
		return
	}
	if entry == nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, fmt.Errorf("customization %q not found", id)))
		return
	}
	resp := &lspb.GetMarketplaceCustomizationResponse{
		Customization: entry,
	}
	if creq.Msg.GetIncludePreview() && entry.GetSource().GetArchive() != nil && s.rt != nil && s.rt.plugins != nil {
		dirName := marketplace.EntryNameFromID(entry.GetId())
		pctx := marketplace.WithArchiveCaller(ctx, "preview")
		if cachedDir, cerr := marketplace.CacheArchive(pctx, s.rt.plugins.localFS, entry, entry.GetSource().GetArchive(), dirName); cerr == nil {
			if localDir, lerr := cachedDir.LocalPath(); lerr == nil {
				preview := loadPluginFromDir(localDir, true, false, cortexpb.CustomizationScope_CUSTOMIZATION_SCOPE_USER_GLOBAL, nil, nil)
				if preview != nil {
					if preview.DisplayName == "" || preview.DisplayName == dirName {
						preview.DisplayName = entry.GetDisplayName()
					}
					if preview.Description == "" {
						preview.Description = entry.GetDescription()
					}
					if preview.Logo == "" {
						preview.Logo = entry.GetLogo()
					}
					resp.Preview = &lspb.GetMarketplaceCustomizationResponse_Plugin{Plugin: preview}
				}
			}
		}
	}
	writeUnaryProto(w, wp, resp)
}

func (s *Server) handleGetMarketplaceFeatured(ctx context.Context, w http.ResponseWriter, wp wireProtocol) {
	fp := s.currentFeatureProvider(ctx)
	var cards []marketplace.FeaturedCard
	if fp != nil {
		var promo lspb.CustomizationsFeaturedPromotions
		if ok, err := fp.GetProto("agy-featured-plugins", &promo); err == nil && ok {
			cards = marketplace.FeaturedCardsFromProto(ctx, &promo)
		}
	}
	idx, rapIdx := s.marketplaceIndex(ctx)
	var (
		resp *lspb.GetMarketplaceFeaturedResponse
		err  error
	)
	if len(cards) > 0 {
		if rapIdx != nil {
			resp, err = rapIdx.Featured(ctx, cards)
		} else {
			resp, err = idx.Featured(ctx, cards)
		}
		if err != nil {
			log.WarningContextf(ctx, "GetMarketplaceFeatured failed: %v", err)
			resp = &lspb.GetMarketplaceFeaturedResponse{}
		}
	} else {
		resp = &lspb.GetMarketplaceFeaturedResponse{}
	}
	writeUnaryProto(w, wp, resp)
}

func (s *Server) handleGetMarketplaceBundles(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetMarketplaceBundlesRequest, *lspb.GetMarketplaceBundlesRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	resp := &lspb.GetMarketplaceBundlesResponse{}
	seenCustom := make(map[string]bool)
	for _, id := range creq.Msg.GetIds() {
		entry, err := s.lookupMarketplaceEntry(ctx, id)
		if err != nil || entry == nil {
			continue
		}
		if !seenCustom[entry.GetId()] {
			seenCustom[entry.GetId()] = true
			resp.Customizations = append(resp.Customizations, entry)
		}
		if synth := entry.GetSource().GetSynthetic(); synth != nil {
			repo := entry.GetRepository()
			bundle := &lspb.MarketplaceBundle{
				Marketplace: entry.GetMarketplace(),
				Id:          entry.GetId(),
				DisplayName: entry.GetDisplayName(),
				Description: entry.GetDescription(),
				Logo:        entry.GetLogo(),
				MemberIds:   synth.GetMemberIds(),
				MemberCount: int32(len(synth.GetMemberIds())),
			}
			if repo != "" {
				bundle.Repository = proto.String(repo)
			}
			resp.Bundles = append(resp.Bundles, bundle)
			for _, mid := range synth.GetMemberIds() {
				if seenCustom[mid] {
					continue
				}
				if me, err := s.lookupMarketplaceEntry(ctx, mid); err == nil && me != nil {
					seenCustom[me.GetId()] = true
					resp.Customizations = append(resp.Customizations, me)
				}
			}
		}
	}
	writeUnaryProto(w, wp, resp)
}

func (s *Server) handleGetOnboardingPersonas(ctx context.Context, w http.ResponseWriter, wp wireProtocol) {
	fp := s.currentFeatureProvider(ctx)
	if fp == nil {
		writeUnaryProto(w, wp, &lspb.GetOnboardingPersonasResponse{})
		return
	}
	var cfg lspb.OnboardingPersonasConfig
	ok, err := fp.GetProto("agy-onboarding-personas", &cfg)
	if err != nil || !ok {
		writeUnaryProto(w, wp, &lspb.GetOnboardingPersonasResponse{})
		return
	}
	idx, rapIdx := s.marketplaceIndex(ctx)
	var resp *lspb.GetOnboardingPersonasResponse
	if rapIdx != nil {
		resp, err = rapIdx.OnboardingPersonas(ctx, &cfg)
	} else {
		resp, err = idx.OnboardingPersonas(ctx, &cfg)
	}
	if err != nil || resp == nil {
		resp = &lspb.GetOnboardingPersonasResponse{}
	}
	writeUnaryProto(w, wp, resp)
}

func (s *Server) installMarketplaceEntry(ctx context.Context, entry *lspb.MarketplaceCustomization, bundleOwner string, standalone bool) (string, []string, error) {
	if entry == nil {
		return "", nil, errors.New("customization entry is nil")
	}
	if s.rt == nil || s.rt.plugins == nil {
		return "", nil, errors.New("plugin runtime not initialized")
	}
	dirName := marketplace.EntryNameFromID(entry.GetId())
	if dirName == "" {
		return "", nil, fmt.Errorf("cannot determine install directory for %q", entry.GetId())
	}

	unlock := marketplace.LockPlugin(dirName)
	defer unlock()

	pluginsDir := s.globalPluginsDir()
	if err := os.MkdirAll(pluginsDir, 0o755); err != nil {
		return "", nil, err
	}
	dstPath := marketplace.FSPath{
		FS:   s.rt.plugins.localFS,
		Path: filepath.Join(pluginsDir, dirName),
	}

	switch src := entry.GetSource().GetSource().(type) {
	case *lspb.CustomizationSource_Archive:
		if err := marketplace.InstallArchive(ctx, s.rt.plugins.localFS, entry, src.Archive, dirName, dstPath); err != nil {
			return "", nil, err
		}
	case *lspb.CustomizationSource_Synthetic:
		if err := marketplace.InstallSynthetic(ctx, src.Synthetic, dstPath); err != nil {
			return "", nil, err
		}
	default:
		return "", nil, fmt.Errorf("unsupported customization source for %q", entry.GetId())
	}

	prevCfg := s.userPluginsConfigSnapshot()[dirName]
	bundleIDs := marketplace.InstallBundleIDs(prevCfg.GetInstalledFrom(), entry.GetMarketplace(), entry.GetId(), bundleOwner, standalone)
	s.patchPluginUserConfig(dirName, func(c *configpb.PluginUserConfig) {
		c.Enabled = proto.Bool(true)
		c.InstallDir = proto.String(dirName)
		c.InstalledFrom = &cortexpb.MarketplaceInstall{
			Marketplace: entry.GetMarketplace(),
			Id:          entry.GetId(),
			Version:     entry.GetVersion(),
			BundleIds:   bundleIDs,
		}
	})

	var memberDirs []string
	if members, err := marketplace.ReadBundleMembers(ctx, dstPath); err == nil && len(members) > 0 {
		plan := marketplace.PlanBundleReconcile(s.userPluginsConfigSnapshot(), dirName, members, func(name string) bool {
			_, err := os.Stat(filepath.Join(pluginsDir, name))
			return err == nil
		})
		for _, mid := range plan.Install {
			me, err := s.lookupMarketplaceEntry(ctx, mid)
			if err != nil || me == nil {
				log.WarningContextf(ctx, "Bundle %q member %q not found: %v", dirName, mid, err)
				continue
			}
			mdir, _, ierr := s.installMarketplaceEntry(ctx, me, dirName, false)
			if ierr != nil {
				log.WarningContextf(ctx, "Failed to install bundle %q member %q: %v", dirName, mid, ierr)
				continue
			}
			memberDirs = append(memberDirs, mdir)
		}
		for _, existingDir := range plan.AddOwner {
			allCfgs := s.userPluginsConfigSnapshot()
			if patch, changed := marketplace.ChangeBundleOwner(allCfgs, allCfgs[existingDir], dirName, true); changed {
				s.patchPluginUserConfig(existingDir, func(c *configpb.PluginUserConfig) {
					c.InstalledFrom = patch.GetInstalledFrom()
					if patch.Enabled != nil {
						c.Enabled = patch.Enabled
					}
				})
				memberDirs = append(memberDirs, existingDir)
			}
		}
	}

	return dirName, memberDirs, nil
}

func (s *Server) handleInstallCustomization(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.InstallCustomizationRequest, *lspb.InstallCustomizationRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	id := strings.TrimSpace(creq.Msg.GetId())
	if id == "" {
		writeUnaryProto(w, wp, &lspb.InstallCustomizationResponse{Success: false, Message: "customization id is required"})
		return
	}
	entry, err := s.lookupMarketplaceEntry(ctx, id)
	if err != nil {
		writeUnaryProto(w, wp, &lspb.InstallCustomizationResponse{Success: false, Message: err.Error()})
		return
	}
	if entry == nil {
		writeUnaryProto(w, wp, &lspb.InstallCustomizationResponse{Success: false, Message: fmt.Sprintf("customization %q not found in marketplace", id)})
		return
	}
	bundleOwner := strings.TrimSpace(creq.Msg.GetBundleId())
	dirName, memberDirs, err := s.installMarketplaceEntry(ctx, entry, bundleOwner, bundleOwner == "")
	if err != nil {
		writeUnaryProto(w, wp, &lspb.InstallCustomizationResponse{Success: false, Message: err.Error()})
		return
	}
	s.notifyPluginsAndReloadMCP(ctx)
	writeUnaryProto(w, wp, &lspb.InstallCustomizationResponse{
		Success:           true,
		Message:           "Installed " + entry.GetDisplayName(),
		InstallDir:        dirName,
		MemberInstallDirs: memberDirs,
	})
}

func (s *Server) handleIncludeBundleMember(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.IncludeBundleMemberRequest, *lspb.IncludeBundleMemberRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	bundleName := strings.TrimSpace(creq.Msg.GetBundlePluginId())
	memberID := strings.TrimSpace(creq.Msg.GetMemberCustomizationId())
	if bundleName == "" || memberID == "" {
		writeUnaryProto(w, wp, &lspb.IncludeBundleMemberResponse{Success: false, Message: "bundlePluginId and memberCustomizationId are required"})
		return
	}
	allCfgs := s.userPluginsConfigSnapshot()
	if cfg := allCfgs[bundleName]; cfg != nil {
		if patch, changed := marketplace.SetBundleExclusion(cfg, memberID, false); changed {
			s.patchPluginUserConfig(bundleName, func(c *configpb.PluginUserConfig) {
				c.Bundle = patch.GetBundle()
			})
		}
	}
	entry, err := s.lookupMarketplaceEntry(ctx, memberID)
	if err != nil || entry == nil {
		writeUnaryProto(w, wp, &lspb.IncludeBundleMemberResponse{Success: false, Message: fmt.Sprintf("member %q not found", memberID)})
		return
	}
	dirName, _, err := s.installMarketplaceEntry(ctx, entry, bundleName, false)
	if err != nil {
		writeUnaryProto(w, wp, &lspb.IncludeBundleMemberResponse{Success: false, Message: err.Error()})
		return
	}
	s.notifyPluginsAndReloadMCP(ctx)
	writeUnaryProto(w, wp, &lspb.IncludeBundleMemberResponse{Success: true, InstallDir: dirName})
}

func (s *Server) handleListRemotePlugins(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.ListRemotePluginsRequest, *lspb.ListRemotePluginsRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	if s.codeAssistClient == nil {
		writeUnaryProto(w, wp, &lspb.ListRemotePluginsResponse{})
		return
	}
	plugins, err := s.codeAssistClient.ListRemoteAgentPlugins(ctx, creq.Msg.GetReturnToApp())
	if err != nil {
		log.WarningContextf(ctx, "ListRemotePlugins failed (returning empty): %v", err)
		writeUnaryProto(w, wp, &lspb.ListRemotePluginsResponse{})
		return
	}
	writeUnaryProto(w, wp, &lspb.ListRemotePluginsResponse{Plugins: plugins})
}

func (s *Server) handleDisconnectRemotePlugin(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.DisconnectRemotePluginRequest, *lspb.DisconnectRemotePluginRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	if s.codeAssistClient == nil {
		writeUnaryProto(w, wp, &lspb.DisconnectRemotePluginResponse{})
		return
	}
	if err := s.codeAssistClient.DisconnectRemoteAgentPlugin(ctx, creq.Msg.GetPluginId(), creq.Msg.GetAccount()); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
		return
	}
	writeUnaryProto(w, wp, &lspb.DisconnectRemotePluginResponse{})
}

func (s *Server) handleGetAvailableCascadePlugins(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetAvailableCascadePluginsRequest, *lspb.GetAvailableCascadePluginsRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	if s.codeAssistClient == nil {
		writeUnaryProto(w, wp, &lspb.GetAvailableCascadePluginsResponse{})
		return
	}
	resp, err := s.codeAssistClient.GetAvailableCascadePlugins(ctx, creq.Msg)
	if err != nil || resp == nil {
		writeUnaryProto(w, wp, &lspb.GetAvailableCascadePluginsResponse{})
		return
	}
	writeUnaryProto(w, wp, resp)
}

// ---- MCP Hot-Reload & Exact Proto State Handlers ----

func (s *Server) handleGetMcpServerStates(w http.ResponseWriter, wp wireProtocol) {
	resp := &lspb.GetMcpServerStatesResponse{}
	if s.rt != nil && s.rt.mcpHub != nil {
		resp.States = s.rt.mcpHub.ProtoStates()
		resp.IsLoading = s.rt.mcpHub.IsLoading()
	}
	writeUnaryProto(w, wp, resp)
}

func (s *Server) handleSubscribeToMcpServerStates(ctx context.Context, w http.ResponseWriter, wp wireProtocol) {
	sw := startStream(w, wp)
	sendCurrent := func() error {
		resp := &lspb.SubscribeToMcpServerStatesResponse{}
		if s.rt != nil && s.rt.mcpHub != nil {
			resp.States = s.rt.mcpHub.ProtoStates()
			resp.IsLoading = s.rt.mcpHub.IsLoading()
		}
		return sw.sendProto(resp)
	}
	if err := sendCurrent(); err != nil {
		return
	}
	if s.rt == nil || s.rt.mcpHub == nil {
		<-ctx.Done()
		sw.end()
		return
	}
	ch, unsub := s.rt.mcpHub.Subscribe()
	defer unsub()
	for {
		select {
		case <-ch:
			if err := sendCurrent(); err != nil {
				return
			}
		case <-ctx.Done():
			sw.end()
			return
		}
	}
}

func (s *Server) handleRefreshMcpServers(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.RefreshMcpServersRequest, *lspb.RefreshMcpServersRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	rctx, cancel := context.WithTimeout(ctx, 25*time.Second)
	defer cancel()
	if s.rt != nil && s.rt.plugins != nil {
		s.rt.plugins.notifyPluginsChanged()
	}
	s.reloadAllMcpServers(rctx, strings.TrimSpace(creq.Msg.GetServerName()))
	writeUnaryProto(w, wp, &lspb.RefreshMcpServersResponse{})
}

func (s *Server) handleToggleMcpServer(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.ToggleMcpServerRequest, *lspb.ToggleMcpServerRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	srvName := strings.TrimSpace(creq.Msg.GetServerName())
	enabled := creq.Msg.GetEnabled()
	if srvName != "" {
		// Update global mcp_config.json if server lives there so toggle persists across restarts.
		s.persistMCPServerToggle(srvName, !enabled)
		if s.rt != nil && s.rt.mcpHub != nil {
			rctx, cancel := context.WithTimeout(ctx, 15*time.Second)
			defer cancel()
			if !s.rt.mcpHub.SetServerDisabled(rctx, srvName, !enabled) {
				s.reloadAllMcpServers(rctx, srvName)
			}
		}
	}
	writeUnaryProto(w, wp, &lspb.ToggleMcpServerResponse{})
}

func (s *Server) persistMCPServerToggle(serverName string, disabled bool) {
	if s.rt == nil {
		return
	}
	candidates := []string{
		filepath.Join(s.rt.resolvedAppDataDir, "mcp_config.json"),
		filepath.Join(s.rt.resolvedConfigDir, "mcp_config.json"),
		filepath.Join(s.rt.resolvedGeminiDir, "mcp_config.json"),
	}
	for _, ws := range s.activeWorkspaces() {
		for _, sub := range []string{".agent", ".agents", ".gemini"} {
			candidates = append(candidates, filepath.Join(ws, sub, "mcp_config.json"))
		}
	}
	for _, p := range candidates {
		b, err := os.ReadFile(p)
		if err != nil {
			continue
		}
		var doc map[string]any
		if json.Unmarshal(b, &doc) != nil {
			continue
		}
		servers, ok := doc["mcpServers"].(map[string]any)
		if !ok {
			continue
		}
		entry, exists := servers[serverName].(map[string]any)
		if !exists {
			continue
		}
		entry["disabled"] = disabled
		servers[serverName] = entry
		if out, err := json.MarshalIndent(doc, "", "  "); err == nil {
			_ = os.WriteFile(p, out, 0o644)
		}
		return
	}
}

// ---- Mendel Flags RPC Handlers ----

func (s *Server) handleGetMendelFlags(ctx context.Context, w http.ResponseWriter, wp wireProtocol) {
	fp := s.currentFeatureProvider(ctx)
	var expCfg *commonpb.ExperimentConfig
	if fp != nil {
		expCfg = fp.GetExperimentConfig()
	}
	if expCfg == nil {
		expCfg = &commonpb.ExperimentConfig{}
	}
	// Ensure core local-supported UI features (plugins + built-in Electron webview browser)
	// are enabled unless explicitly overridden to false so they work out of the box even
	// before/without remote Mendel rollout.
	defaultEnabledFlags := []string{
		"enable-plugins",
		"enable-hub-builtin-browser",
		"enable-browser-subagent-webview",
		"enable-browser-subagent-webview-ux",
		"enable-browser-subagent-webview-script",
	}
	present := make(map[string]bool, len(expCfg.Experiments))
	for _, e := range expCfg.Experiments {
		present[e.GetKeyString()] = true
	}
	var explicitOff map[string]bool
	if s.rt != nil {
		s.rt.mu.RLock()
		for k, v := range s.rt.flagOverrides {
			if b, ok := v.(bool); ok && !b {
				if explicitOff == nil {
					explicitOff = make(map[string]bool)
				}
				explicitOff[k] = true
			}
		}
		s.rt.mu.RUnlock()
	}
	for _, flag := range defaultEnabledFlags {
		if !present[flag] && !explicitOff[flag] {
			expCfg.Experiments = append(expCfg.Experiments, &commonpb.ExperimentWithVariant{
				KeyString: flag,
				Source:    commonpb.ExperimentSource_EXPERIMENT_SOURCE_LANGUAGE_SERVER,
			})
		}
	}
	writeUnaryProto(w, wp, &lspb.GetMendelFlagsResponse{
		ExperimentConfig: expCfg,
	})
}

func (s *Server) handleSetMendelFlagOverrides(w http.ResponseWriter, rawBody []byte, wp wireProtocol, reqMap map[string]any) {
	overrides := make(map[string]bool)
	if creq, err := unmarshalProtoReq[lspb.SetMendelFlagOverridesRequest, *lspb.SetMendelFlagOverridesRequest](rawBody, wp); err == nil && creq != nil && len(creq.Msg.GetOverrides()) > 0 {
		for k, v := range creq.Msg.GetOverrides() {
			overrides[k] = v
		}
	} else {
		if ovMap, ok := reqMap["overrides"].(map[string]any); ok {
			for k, v := range ovMap {
				if b, ok := v.(bool); ok {
					overrides[k] = b
				}
			}
		} else {
			for k, v := range reqMap {
				if b, ok := v.(bool); ok {
					overrides[k] = b
				}
			}
		}
	}
	if s.rt != nil {
		s.rt.mu.Lock()
		for k, v := range overrides {
			s.rt.flagOverrides[k] = v
		}
		merged := make(map[string]bool, len(s.rt.flagOverrides))
		for k, v := range s.rt.flagOverrides {
			if b, ok := v.(bool); ok {
				merged[k] = b
			}
		}
		s.rt.mu.Unlock()
		if s.mendelStateCache != nil {
			s.mendelStateCache.SetLocalOverrides(merged)
		}
	}
	writeUnaryProto(w, wp, &lspb.SetMendelFlagOverridesResponse{})
}

// ---- Agent Tool Callbacks (search_marketplace & list_plugin_accounts) ----

func (s *Server) searchMarketplaceForAgent(ctx context.Context, queries []string, kind string, limit int) (string, error) {
	if limit <= 0 {
		limit = 5
	}
	if limit > 15 {
		limit = 15
	}
	if len(queries) > 3 {
		queries = queries[:3]
	}
	if len(queries) == 0 {
		queries = []string{""}
	}
	installed := s.discoverPlugins(ctx, nil)
	installedByID := make(map[string]*lspb.Plugin)
	for _, p := range installed {
		if inst := p.GetInstalledFrom(); inst != nil && inst.GetId() != "" {
			installedByID[inst.GetId()] = p
		}
	}

	type matchItem struct {
		ID          string `json:"id"`
		Name        string `json:"name"`
		Kind        string `json:"kind"`
		Marketplace string `json:"marketplace"`
		Description string `json:"description"`
		Version     string `json:"version,omitempty"`
		Installed   bool   `json:"installed"`
		Disabled    bool   `json:"disabled,omitempty"`
	}
	seen := make(map[string]bool)
	var matches []matchItem
	for _, q := range queries {
		resp, err := s.searchMarketplaceInternal(ctx, &lspb.SearchMarketplaceRequest{Query: q})
		if err != nil || resp == nil {
			continue
		}
		for _, c := range resp.GetCustomizations() {
			if seen[c.GetId()] {
				continue
			}
			entryKind := "plugin"
			if c.GetSkill() != nil {
				entryKind = "skill"
			}
			if kind != "" && kind != "all" && kind != entryKind {
				continue
			}
			seen[c.GetId()] = true
			item := matchItem{
				ID:          c.GetId(),
				Name:        c.GetDisplayName(),
				Kind:        entryKind,
				Marketplace: c.GetMarketplace(),
				Description: c.GetDescription(),
				Version:     c.GetVersion(),
			}
			if p, ok := installedByID[c.GetId()]; ok {
				item.Installed = true
				item.Disabled = p.GetDisabled()
			}
			matches = append(matches, item)
			if len(matches) >= limit {
				break
			}
		}
		if len(matches) >= limit {
			break
		}
	}
	b, err := json.MarshalIndent(map[string]any{"results": matches, "count": len(matches)}, "", "  ")
	if err != nil {
		return "", err
	}
	return string(b), nil
}

func (s *Server) listPluginAccountsForAgent(ctx context.Context) (string, error) {
	resp, err := s.ListPluginAuthProviders(ctx, connect.NewRequest(&lspb.ListPluginAuthProvidersRequest{}))
	if err != nil {
		return "", err
	}
	b, err := protojson.MarshalOptions{Multiline: true, Indent: "  "}.Marshal(resp.Msg)
	if err != nil {
		return "", err
	}
	return string(b), nil
}

// Keep unused import check satisfied if authstore is referenced in future hooks.
var _ = authstore.NewPluginAuthStore

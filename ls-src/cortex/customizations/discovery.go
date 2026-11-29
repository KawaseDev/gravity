// Package customizations provides local discovery for Antigravity rules, skills,
// workflows, slash commands, and MCP server configurations/clients.
package customizations

import (
	"encoding/json"
	"os"
	"path/filepath"
	"sort"
	"strings"
)

// Item represents a discovered local rule, skill, or workflow file.
type Item struct {
	Name        string `json:"name"`
	DisplayName string `json:"displayName,omitempty"`
	Description string `json:"description,omitempty"`
	Path        string `json:"path"`
	BaseDir     string `json:"baseDir,omitempty"`
	Content     string `json:"content"`
	Scope       string `json:"scope"` // "global", "workspace", or "plugin"
	PluginName  string `json:"pluginName,omitempty"`
	IsBuiltin   bool   `json:"isBuiltin,omitempty"`
}

// MCPServerConfig matches Antigravity's mcp_config.json server entry schema
// (supporting both "serverUrl" and standard MCP "url").
type MCPServerConfig struct {
	Command       string            `json:"command,omitempty"`
	Args          []string          `json:"args,omitempty"`
	Env           map[string]string `json:"env,omitempty"`
	URL           string            `json:"serverUrl,omitempty"`
	AltURL        string            `json:"url,omitempty"`
	Headers       map[string]string `json:"headers,omitempty"`
	Cwd           string            `json:"cwd,omitempty"`
	Disabled      bool              `json:"disabled,omitempty"`
	DisabledTools []string          `json:"disabledTools,omitempty"`
	EnabledTools  []string          `json:"enabledTools,omitempty"`
	// Provenance fields populated during discovery (not serialized to mcp_config.json).
	PluginName         string `json:"-"`
	PluginRoot         string `json:"-"`
	PluginVersion      string `json:"-"`
	ConfigPath         string `json:"-"`
	IsGlobal           bool   `json:"-"`
	OriginalServerName string `json:"-"`
}

// EffectiveURL returns the configured HTTP/SSE endpoint URL from either serverUrl or url.
func (c MCPServerConfig) EffectiveURL() string {
	if s := strings.TrimSpace(c.URL); s != "" {
		return s
	}
	return strings.TrimSpace(c.AltURL)
}

// DiscoveryResult summarizes local customizations for a workspace + user config dirs.
type DiscoveryResult struct {
	Rules     []Item                     `json:"rules"`
	Skills    []Item                     `json:"skills"`
	Workflows []Item                     `json:"workflows"`
	MCPConfig map[string]MCPServerConfig `json:"mcpServers"`
}

// Discover scans global (geminiDir/configDir) and workspace directories for
// rules, skills, workflows, and mcp_config.json.
func Discover(geminiDir, configDir string, workspaces []string) DiscoveryResult {
	res := DiscoveryResult{
		MCPConfig: make(map[string]MCPServerConfig),
	}

	// Global roots
	globalRoots := []string{}
	if geminiDir != "" {
		globalRoots = append(globalRoots, geminiDir, filepath.Join(geminiDir, "antigravity"))
	}
	if configDir != "" {
		globalRoots = append(globalRoots, configDir)
	}
	for _, root := range globalRoots {
		res.Rules = append(res.Rules, scanMarkdownDir(filepath.Join(root, "rules"), "global")...)
		if b, err := os.ReadFile(filepath.Join(root, "GEMINI.md")); err == nil && len(strings.TrimSpace(string(b))) > 0 {
			res.Rules = append(res.Rules, Item{Name: "GEMINI.md", Path: filepath.Join(root, "GEMINI.md"), Content: string(b), Scope: "global"})
		}
		res.Skills = append(res.Skills, scanSkillsDir(filepath.Join(root, "skills"), "global")...)
		res.Workflows = append(res.Workflows, scanMarkdownDir(filepath.Join(root, "global_workflows"), "global")...)
		res.Workflows = append(res.Workflows, scanMarkdownDir(filepath.Join(root, "workflows"), "global")...)
		mergeMCPConfig(filepath.Join(root, "mcp_config.json"), true, res.MCPConfig)
	}

	// Workspace roots
	for _, ws := range workspaces {
		if ws == "" {
			continue
		}
		for _, sub := range []string{".agent", ".agents", ".gemini"} {
			base := filepath.Join(ws, sub)
			res.Rules = append(res.Rules, scanMarkdownDir(filepath.Join(base, "rules"), "workspace")...)
			res.Skills = append(res.Skills, scanSkillsDir(filepath.Join(base, "skills"), "workspace")...)
			res.Workflows = append(res.Workflows, scanMarkdownDir(filepath.Join(base, "workflows"), "workspace")...)
			mergeMCPConfig(filepath.Join(base, "mcp_config.json"), false, res.MCPConfig)
		}
		if b, err := os.ReadFile(filepath.Join(ws, "AGENTS.md")); err == nil && len(strings.TrimSpace(string(b))) > 0 {
			res.Rules = append(res.Rules, Item{Name: "AGENTS.md", Path: filepath.Join(ws, "AGENTS.md"), Content: string(b), Scope: "workspace"})
		}
	}

	res.Rules = dedupeItems(res.Rules)
	res.Skills = dedupeItems(res.Skills)
	res.Workflows = dedupeItems(res.Workflows)
	return res
}

// DiscoverWithExtras performs local discovery and merges additional plugin-contributed
// rules, skills, workflows, and MCP server configs.
func DiscoverWithExtras(
	geminiDir, configDir string,
	workspaces []string,
	extraRules, extraSkills, extraWorkflows []Item,
	extraMCP map[string]MCPServerConfig,
) DiscoveryResult {
	res := Discover(geminiDir, configDir, workspaces)
	if len(extraRules) > 0 {
		res.Rules = dedupeItems(append(res.Rules, extraRules...))
	}
	if len(extraSkills) > 0 {
		res.Skills = dedupeItems(append(res.Skills, extraSkills...))
	}
	if len(extraWorkflows) > 0 {
		res.Workflows = dedupeItems(append(res.Workflows, extraWorkflows...))
	}
	for k, v := range extraMCP {
		if _, exists := res.MCPConfig[k]; !exists {
			res.MCPConfig[k] = v
		}
	}
	return res
}

func scanMarkdownDir(dir, scope string) []Item {
	entries, err := os.ReadDir(dir)
	if err != nil {
		return nil
	}
	var out []Item
	for _, e := range entries {
		if e.IsDir() || !strings.HasSuffix(strings.ToLower(e.Name()), ".md") {
			continue
		}
		p := filepath.Join(dir, e.Name())
		b, err := os.ReadFile(p)
		if err != nil {
			continue
		}
		name := strings.TrimSuffix(e.Name(), filepath.Ext(e.Name()))
		desc, body := parseFrontmatterDescription(string(b))
		out = append(out, Item{
			Name:        name,
			Description: desc,
			Path:        p,
			Content:     body,
			Scope:       scope,
		})
	}
	return out
}

func scanSkillsDir(dir, scope string) []Item {
	entries, err := os.ReadDir(dir)
	if err != nil {
		return nil
	}
	var out []Item
	for _, e := range entries {
		if !e.IsDir() {
			continue
		}
		p := filepath.Join(dir, e.Name(), "SKILL.md")
		b, err := os.ReadFile(p)
		if err != nil {
			continue
		}
		desc, body := parseFrontmatterDescription(string(b))
		out = append(out, Item{
			Name:        e.Name(),
			Description: desc,
			Path:        p,
			BaseDir:     filepath.Join(dir, e.Name()),
			Content:     body,
			Scope:       scope,
		})
	}
	return out
}

func parseFrontmatterDescription(raw string) (desc string, content string) {
	trimmed := strings.TrimSpace(raw)
	if !strings.HasPrefix(trimmed, "---") {
		return "", raw
	}
	rest := trimmed[3:]
	idx := strings.Index(rest, "\n---")
	if idx < 0 {
		return "", raw
	}
	fm := rest[:idx]
	for _, line := range strings.Split(fm, "\n") {
		line = strings.TrimSpace(line)
		if strings.HasPrefix(strings.ToLower(line), "description:") {
			desc = strings.TrimSpace(strings.Trim(line[len("description:"):], `"' `))
			break
		}
	}
	return desc, raw
}

func mergeMCPConfig(path string, isGlobal bool, dst map[string]MCPServerConfig) {
	b, err := os.ReadFile(path)
	if err != nil {
		return
	}
	var doc struct {
		MCPServers map[string]MCPServerConfig `json:"mcpServers"`
	}
	if err := json.Unmarshal(b, &doc); err != nil {
		return
	}
	for k, v := range doc.MCPServers {
		v.ConfigPath = path
		v.IsGlobal = isGlobal
		if v.OriginalServerName == "" {
			v.OriginalServerName = k
		}
		dst[k] = v
	}
}

func dedupeItems(in []Item) []Item {
	seen := make(map[string]struct{}, len(in))
	out := make([]Item, 0, len(in))
	for _, it := range in {
		clean := filepath.Clean(it.Path)
		if _, ok := seen[clean]; ok {
			continue
		}
		seen[clean] = struct{}{}
		out = append(out, it)
	}
	sort.Slice(out, func(i, j int) bool { return out[i].Name < out[j].Name })
	return out
}

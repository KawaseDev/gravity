package language_server

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"go/ast"
	"go/parser"
	"go/printer"
	"go/token"
	"io"
	"io/fs"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"regexp"
	"sort"
	"strconv"
	"strings"
	"time"
	"unicode"

	"connectrpc.com/connect"

	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	pluginctxpb "lsrestored/gen/third_party/jetski/plugin_context_pb/plugin_context_go_proto"
	"lsrestored/language_server/code_assist_client/codeassistclient"
)

var searchSkipDirs = map[string]bool{
	".git":         true,
	".hg":          true,
	".svn":         true,
	"node_modules": true,
	"vendor":       true,
	"_work":        true,
	"dist":         true,
	"build":        true,
	"target":       true,
	"__pycache__":  true,
	".venv":        true,
	"venv":         true,
	".next":        true,
	".cache":       true,
	"bin":          true,
}

func (s *Server) allWorkspaceRoots(preferredURI string) []string {
	seen := make(map[string]bool)
	var out []string
	add := func(p string) {
		p = strings.TrimSpace(p)
		if p == "" {
			return
		}
		p = filepath.Clean(p)
		key := strings.ToLower(p)
		if seen[key] {
			return
		}
		if info, err := os.Stat(p); err == nil && info.IsDir() {
			seen[key] = true
			out = append(out, p)
		}
	}
	if preferredURI != "" {
		add(fileURIToPath(preferredURI))
	}
	if s.rt != nil {
		add(s.rt.opts.DefaultWorkDir)
		s.rt.mu.RLock()
		for _, pr := range s.rt.projects {
			if resObj, ok := pr["projectResources"].(map[string]any); ok {
				if arr, ok := resObj["resources"].([]any); ok {
					for _, raw := range arr {
						if rm, ok := raw.(map[string]any); ok {
							if u, _ := rm["folderUri"].(string); u != "" {
								add(fileURIToPath(u))
							}
						}
					}
				} else if arr, ok := resObj["resources"].([]map[string]any); ok {
					for _, rm := range arr {
						if u, _ := rm["folderUri"].(string); u != "" {
							add(fileURIToPath(u))
						}
					}
				}
			}
		}
		s.rt.mu.RUnlock()
	}
	return out
}

func matchSimpleGlob(pattern, relSlash, base string) bool {
	pattern = strings.TrimSpace(strings.ReplaceAll(pattern, "\\", "/"))
	if pattern == "" {
		return true
	}
	// Strip leading **/ for basename/suffix matching.
	trimmed := strings.TrimPrefix(pattern, "**/")
	if ok, _ := filepath.Match(trimmed, base); ok {
		return true
	}
	if ok, _ := filepath.Match(trimmed, relSlash); ok {
		return true
	}
	if ok, _ := filepath.Match(pattern, relSlash); ok {
		return true
	}
	// Prefix directory glob like "src/**"
	if strings.HasSuffix(pattern, "/**") {
		pfx := strings.TrimSuffix(pattern, "/**")
		if relSlash == pfx || strings.HasPrefix(relSlash, pfx+"/") {
			return true
		}
	}
	return false
}

// ---- SearchCode ----

func (s *Server) handleSearchCode(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.SearchCodeRequest, *lspb.SearchCodeRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	query := req.GetQuery()
	if query == "" {
		writeUnaryProto(w, wp, &lspb.SearchCodeResponse{})
		return
	}

	maxResults := int(req.GetMaxResults())
	if maxResults <= 0 || maxResults > 2000 {
		maxResults = 200
	}
	ctxLines := int(req.GetLinesContext())
	if ctxLines < 0 {
		ctxLines = 0
	}
	if ctxLines > 10 {
		ctxLines = 10
	}
	maxCols := int(req.GetMaxColumns())
	if maxCols <= 0 {
		maxCols = 500
	}

	// Build search regex respecting is_regex, case_sensitivity, whole_word.
	pattern := query
	if !req.GetIsRegex() {
		pattern = regexp.QuoteMeta(pattern)
	}
	if req.GetWholeWord() {
		pattern = `\b` + pattern + `\b`
	}
	caseInsensitive := false
	switch req.GetCaseSensitivity() {
	case lspb.CaseSensitivity_CASE_SENSITIVITY_NO:
		caseInsensitive = true
	case lspb.CaseSensitivity_CASE_SENSITIVITY_YES:
		caseInsensitive = false
	default:
		// Smart-case (AUTO / UNSPECIFIED): case-insensitive unless query has an uppercase char.
		hasUpper := false
		for _, r := range query {
			if unicode.IsUpper(r) {
				hasUpper = true
				break
			}
		}
		caseInsensitive = !hasUpper
	}
	if caseInsensitive {
		pattern = "(?i)" + pattern
	}
	re, err := regexp.Compile(pattern)
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, fmt.Errorf("invalid search pattern: %w", err)))
		return
	}

	// Determine search roots.
	wsRoot := fileURIToPath(req.GetWorkspaceUri())
	if wsRoot == "" {
		roots := s.allWorkspaceRoots("")
		if len(roots) > 0 {
			wsRoot = roots[0]
		}
	}
	if wsRoot == "" {
		writeUnaryProto(w, wp, &lspb.SearchCodeResponse{})
		return
	}
	wsURI := req.GetWorkspaceUri()
	if wsURI == "" {
		wsURI = pathToFileURI(wsRoot)
	}

	var walkRoots []string
	if len(req.GetTargetPaths()) > 0 {
		for _, tp := range req.GetTargetPaths() {
			p := fileURIToPath(tp)
			if p == "" {
				continue
			}
			if !filepath.IsAbs(p) {
				p = filepath.Join(wsRoot, p)
			}
			walkRoots = append(walkRoots, filepath.Clean(p))
		}
	} else {
		walkRoots = []string{wsRoot}
	}

	includes := append([]string(nil), req.GetIncludeGlobs()...)
	if fp := strings.TrimSpace(req.GetFilePattern()); fp != "" {
		includes = append(includes, fp)
	}
	excludes := req.GetExcludeGlobs()

	var results []*lspb.SearchCodeResult
	stopWalk := errors.New("max results reached")

	for _, root := range walkRoots {
		if len(results) >= maxResults || ctx.Err() != nil {
			break
		}
		_ = filepath.WalkDir(root, func(p string, d fs.DirEntry, walkErr error) error {
			if walkErr != nil {
				return nil
			}
			if ctx.Err() != nil || len(results) >= maxResults {
				return stopWalk
			}
			name := d.Name()
			if d.IsDir() {
				if p != root && searchSkipDirs[name] {
					return filepath.SkipDir
				}
				return nil
			}
			rel, rerr := filepath.Rel(wsRoot, p)
			if rerr != nil {
				rel = name
			}
			relSlash := filepath.ToSlash(rel)

			if len(includes) > 0 {
				matched := false
				for _, g := range includes {
					if matchSimpleGlob(g, relSlash, name) {
						matched = true
						break
					}
				}
				if !matched {
					return nil
				}
			}
			for _, g := range excludes {
				if matchSimpleGlob(g, relSlash, name) {
					return nil
				}
			}

			info, serr := d.Info()
			if serr != nil || info.Size() == 0 || info.Size() > 2<<20 {
				return nil
			}
			raw, rerr := os.ReadFile(p)
			if rerr != nil || bytes.IndexByte(raw, 0) >= 0 {
				return nil
			}

			lines := strings.Split(strings.ReplaceAll(string(raw), "\r\n", "\n"), "\n")
			absURI := pathToFileURI(p)
			relMap := map[string]string{wsURI: relSlash}

			for idx, line := range lines {
				if len(results) >= maxResults {
					return stopWalk
				}
				loc := re.FindStringIndex(line)
				if loc == nil {
					continue
				}
				snippet := line
				startCol := loc[0]
				endCol := loc[1]
				if len(snippet) > maxCols {
					if startCol < maxCols {
						snippet = snippet[:maxCols]
						if endCol > maxCols {
							endCol = maxCols
						}
					} else {
						snippet = snippet[:maxCols]
						startCol = 0
						endCol = 0
					}
				}
				var before, after []string
				if ctxLines > 0 {
					bStart := idx - ctxLines
					if bStart < 0 {
						bStart = 0
					}
					for bi := bStart; bi < idx; bi++ {
						before = append(before, lines[bi])
					}
					aEnd := idx + ctxLines + 1
					if aEnd > len(lines) {
						aEnd = len(lines)
					}
					for ai := idx + 1; ai < aEnd; ai++ {
						after = append(after, lines[ai])
					}
				}
				results = append(results, &lspb.SearchCodeResult{
					AbsoluteUri:                absURI,
					WorkspaceUrisToRelativePaths: relMap,
					LineNumber:                 int32(idx + 1),
					Snippet:                    snippet,
					MatchStartCol:              int32(startCol),
					MatchEndCol:                int32(endCol),
					ContextBefore:              before,
					ContextAfter:               after,
				})
			}
			return nil
		})
	}

	writeUnaryProto(w, wp, &lspb.SearchCodeResponse{Results: results})
}

// ---- @-Mentions & Context Providers ----

func (s *Server) handleListContextProviders(w http.ResponseWriter, wp wireProtocol) {
	providers := []*lspb.ContextProvider{
		{
			Id:                "files",
			Trigger:           "@",
			Label:             "Files",
			Description:       "Reference files in the workspace",
			DebounceMs:        80,
			SupportsMultiWord: false,
			UriPatterns:       []string{"file://"},
			Status:            pluginctxpb.ProbeStatus_PROBE_STATUS_OK,
		},
		{
			Id:                "folders",
			Trigger:           "@",
			Label:             "Folders",
			Description:       "Reference directories in the workspace",
			DebounceMs:        80,
			SupportsMultiWord: false,
			Status:            pluginctxpb.ProbeStatus_PROBE_STATUS_OK,
		},
		{
			Id:                "symbols",
			Trigger:           "@",
			Label:             "Symbols",
			Description:       "Reference functions, classes, types, and methods",
			DebounceMs:        120,
			SupportsMultiWord: false,
			Status:            pluginctxpb.ProbeStatus_PROBE_STATUS_OK,
		},
		{
			Id:                "git_commits",
			Trigger:           "@",
			Label:             "Git Commits",
			Description:       "Reference recent git commits",
			DebounceMs:        150,
			SupportsMultiWord: true,
			UriPatterns:       []string{"git://commit/"},
			Status:            pluginctxpb.ProbeStatus_PROBE_STATUS_OK,
		},
		{
			Id:                "mcp_resources",
			Trigger:           "@",
			Label:             "MCP Resources",
			Description:       "Reference resources from connected MCP servers",
			DebounceMs:        150,
			SupportsMultiWord: true,
			Status:            pluginctxpb.ProbeStatus_PROBE_STATUS_OK,
		},
		{
			Id:                "conversations",
			Trigger:           "@",
			Label:             "Conversations",
			Description:       "Reference previous Cascade conversations",
			DebounceMs:        120,
			SupportsMultiWord: true,
			UriPatterns:       []string{"conversation://"},
			Status:            pluginctxpb.ProbeStatus_PROBE_STATUS_OK,
		},
	}
	writeUnaryProto(w, wp, &lspb.ListContextProvidersResponse{Providers: providers})
}

func (s *Server) handleSearchContext(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.SearchContextRequest, *lspb.SearchContextRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	pid := strings.ToLower(strings.TrimSpace(req.GetProviderId()))
	q := strings.TrimSpace(req.GetQuery())
	qLower := strings.ToLower(q)

	var items []*lspb.ContextItem
	switch pid {
	case "", "files":
		items = s.searchWorkspaceFilesOrDirs(qLower, false, 40)
	case "folders":
		items = s.searchWorkspaceFilesOrDirs(qLower, true, 40)
	case "symbols":
		items = s.searchWorkspaceSymbolsContext(qLower, 40)
	case "git_commits":
		items = s.searchGitCommitsContext(ctx, qLower, 25)
	case "mcp_resources":
		if s.rt != nil && s.rt.mcpHub != nil {
			resList := s.rt.mcpHub.ListResources(ctx, "", q)
			for _, r := range resList {
				desc := r.ServerName
				if r.Description != "" {
					desc = r.ServerName + " — " + r.Description
				}
				items = append(items, &lspb.ContextItem{
					Uri:         r.URI,
					Label:       r.Name,
					Description: desc,
				})
			}
		}
	case "conversations":
		if s.rt != nil && s.rt.cascade != nil {
			for _, hit := range s.rt.cascade.SearchConversations(q, 25, nil) {
				items = append(items, &lspb.ContextItem{
					Uri:         "conversation://" + hit.GetCascadeId(),
					Label:       hit.GetTitle(),
					Description: hit.GetWorkspaceName(),
				})
			}
		}
	default:
		// Fallback to workspace files for unknown/custom provider IDs.
		items = s.searchWorkspaceFilesOrDirs(qLower, false, 30)
	}

	writeUnaryProto(w, wp, &lspb.SearchContextResponse{
		Ok:              true,
		Items:           items,
		CacheTtlSeconds: 15,
	})
}

func (s *Server) searchWorkspaceFilesOrDirs(qLower string, dirsOnly bool, limit int) []*lspb.ContextItem {
	roots := s.allWorkspaceRoots("")
	if len(roots) == 0 {
		return nil
	}
	type scored struct {
		item  *lspb.ContextItem
		score int
	}
	var hits []scored
	scanned := 0
	for _, root := range roots {
		_ = filepath.WalkDir(root, func(p string, d fs.DirEntry, err error) error {
			if err != nil {
				return nil
			}
			scanned++
			if scanned > 15000 {
				return filepath.SkipAll
			}
			name := d.Name()
			if d.IsDir() {
				if p != root && searchSkipDirs[name] {
					return filepath.SkipDir
				}
				if !dirsOnly || p == root {
					return nil
				}
			} else if dirsOnly {
				return nil
			}
			rel, rerr := filepath.Rel(root, p)
			if rerr != nil {
				return nil
			}
			relSlash := filepath.ToSlash(rel)
			score := fuzzyScore(qLower, strings.ToLower(name), strings.ToLower(relSlash))
			if score <= 0 {
				return nil
			}
			hits = append(hits, scored{
				item: &lspb.ContextItem{
					Uri:         pathToFileURI(p),
					Label:       name,
					Description: relSlash,
				},
				score: score,
			})
			return nil
		})
	}
	sort.Slice(hits, func(i, j int) bool {
		if hits[i].score != hits[j].score {
			return hits[i].score > hits[j].score
		}
		return len(hits[i].item.Description) < len(hits[j].item.Description)
	})
	if len(hits) > limit {
		hits = hits[:limit]
	}
	out := make([]*lspb.ContextItem, len(hits))
	for i := range hits {
		out[i] = hits[i].item
	}
	return out
}

func fuzzyScore(qLower, nameLower, pathLower string) int {
	if qLower == "" {
		return 10
	}
	if nameLower == qLower {
		return 100
	}
	if strings.HasPrefix(nameLower, qLower) {
		return 85
	}
	if strings.Contains(nameLower, qLower) {
		return 70
	}
	if strings.Contains(pathLower, qLower) {
		return 50
	}
	// Subsequence fuzzy match on path.
	qi := 0
	for i := 0; i < len(pathLower) && qi < len(qLower); i++ {
		if pathLower[i] == qLower[qi] {
			qi++
		}
	}
	if qi == len(qLower) {
		return 25
	}
	return 0
}

func (s *Server) searchGitCommitsContext(ctx context.Context, qLower string, limit int) []*lspb.ContextItem {
	roots := s.allWorkspaceRoots("")
	if len(roots) == 0 {
		return nil
	}
	repoRoot := resolveGitRoot(ctx, roots[0])
	if repoRoot == "" {
		return nil
	}
	out, _, err := runGit(ctx, repoRoot, "log", "-n", "60", "--format=%H%x1f%h%x1f%an%x1f%s")
	if err != nil {
		return nil
	}
	var items []*lspb.ContextItem
	for _, line := range strings.Split(out, "\n") {
		parts := strings.Split(strings.TrimSpace(line), "\x1f")
		if len(parts) < 4 {
			continue
		}
		sha, short, author, subj := parts[0], parts[1], parts[2], parts[3]
		if qLower != "" &&
			!strings.Contains(strings.ToLower(sha), qLower) &&
			!strings.Contains(strings.ToLower(subj), qLower) &&
			!strings.Contains(strings.ToLower(author), qLower) {
			continue
		}
		items = append(items, &lspb.ContextItem{
			Uri:         "git://commit/" + sha,
			Label:       short + " " + subj,
			Description: author,
		})
		if len(items) >= limit {
			break
		}
	}
	return items
}

func (s *Server) searchWorkspaceSymbolsContext(qLower string, limit int) []*lspb.ContextItem {
	roots := s.allWorkspaceRoots("")
	if len(roots) == 0 {
		return nil
	}
	var items []*lspb.ContextItem
	syms := collectWorkspaceSymbols(roots[0], qLower, limit)
	for _, sym := range syms {
		rel, err := filepath.Rel(roots[0], sym.FilePath)
		if err != nil {
			rel = filepath.Base(sym.FilePath)
		}
		items = append(items, &lspb.ContextItem{
			Uri:         fmt.Sprintf("%s#L%d", pathToFileURI(sym.FilePath), sym.StartLine+1),
			Label:       sym.Name,
			Description: fmt.Sprintf("%s · %s:%d", sym.Kind, filepath.ToSlash(rel), sym.StartLine+1),
		})
		if len(items) >= limit {
			break
		}
	}
	return items
}

func (s *Server) handleResolveContextUri(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.ResolveContextUriRequest, *lspb.ResolveContextUriRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	uri := strings.TrimSpace(creq.Msg.GetUri())
	if uri == "" {
		writeUnaryProto(w, wp, &lspb.ResolveContextUriResponse{Ok: false, Reason: "empty uri"})
		return
	}

	switch {
	case strings.HasPrefix(uri, "conversation://"):
		cid := strings.TrimPrefix(uri, "conversation://")
		if conv, ok := s.rt.cascade.GetConversation(cid); ok {
			writeUnaryProto(w, wp, &lspb.ResolveContextUriResponse{
				Ok: true,
				Item: &lspb.ContextItem{
					Uri:         uri,
					Label:       conv.Summary,
					Description: fmt.Sprintf("%d steps", len(conv.Steps)),
				},
			})
			return
		}
	case strings.HasPrefix(uri, "git://commit/"):
		sha := strings.TrimPrefix(uri, "git://commit/")
		roots := s.allWorkspaceRoots("")
		if len(roots) > 0 {
			if repoRoot := resolveGitRoot(ctx, roots[0]); repoRoot != "" {
				if out, _, err := runGit(ctx, repoRoot, "show", "--no-patch", "--format=%h %s", sha); err == nil {
					writeUnaryProto(w, wp, &lspb.ResolveContextUriResponse{
						Ok: true,
						Item: &lspb.ContextItem{
							Uri:         uri,
							Label:       strings.TrimSpace(out),
							Description: "Git commit " + sha,
						},
					})
					return
				}
			}
		}
	case strings.HasPrefix(strings.ToLower(uri), "file://"):
		p := fileURIToPath(uri)
		if info, err := os.Stat(p); err == nil {
			desc := p
			if roots := s.allWorkspaceRoots(""); len(roots) > 0 {
				if rel, rerr := filepath.Rel(roots[0], p); rerr == nil && !strings.HasPrefix(rel, "..") {
					desc = filepath.ToSlash(rel)
				}
			}
			if info.IsDir() {
				desc = "Folder · " + desc
			}
			writeUnaryProto(w, wp, &lspb.ResolveContextUriResponse{
				Ok: true,
				Item: &lspb.ContextItem{
					Uri:         uri,
					Label:       filepath.Base(p),
					Description: desc,
				},
			})
			return
		}
	default:
		// Check MCP resources.
		if s.rt != nil && s.rt.mcpHub != nil {
			for _, r := range s.rt.mcpHub.ListResources(ctx, "", "") {
				if r.URI == uri {
					writeUnaryProto(w, wp, &lspb.ResolveContextUriResponse{
						Ok: true,
						Item: &lspb.ContextItem{
							Uri:         r.URI,
							Label:       r.Name,
							Description: r.ServerName + " · " + r.Description,
						},
					})
					return
				}
			}
		}
	}

	writeUnaryProto(w, wp, &lspb.ResolveContextUriResponse{
		Ok:     false,
		Reason: "resource not found",
	})
}

// parseWorkspaceURL extracts (fileID, resourceKey, hintType) from a Google Workspace
// URL (docs.google.com/{document,spreadsheets,presentation}/d/<id> or
// drive.google.com/{file/d/<id>,drive/folders/<id>,open?id=<id>}), matching official
// language_server.parseWorkspaceURL (@0x143aa22e0). Unsupported hosts/paths are rejected
// without issuing any outbound HTTP request.
func parseWorkspaceURL(rawURL string) (docID, resourceKey string, hintType lspb.WorkspaceResourceType, err error) {
	u, err := url.Parse(strings.TrimSpace(rawURL))
	if err != nil {
		return "", "", lspb.WorkspaceResourceType_WORKSPACE_RESOURCE_TYPE_UNSPECIFIED, fmt.Errorf("failed to parse url: %w", err)
	}
	host := strings.ToLower(u.Hostname())
	normPath := normalizeWorkspacePath(u.Path)
	q := u.Query()
	resourceKey = q.Get("resourcekey")

	extractSegmentAfter := func(p, prefix string) string {
		if !strings.HasPrefix(p, prefix) {
			return ""
		}
		rest := strings.TrimPrefix(p, prefix)
		if idx := strings.IndexByte(rest, '/'); idx >= 0 {
			rest = rest[:idx]
		}
		return strings.TrimSpace(rest)
	}

	switch host {
	case "docs.google.com":
		switch {
		case strings.HasPrefix(normPath, "/document/d/"):
			docID = extractSegmentAfter(normPath, "/document/d/")
			hintType = lspb.WorkspaceResourceType_WORKSPACE_RESOURCE_TYPE_DOCS
		case strings.HasPrefix(normPath, "/spreadsheets/d/"):
			docID = extractSegmentAfter(normPath, "/spreadsheets/d/")
			hintType = lspb.WorkspaceResourceType_WORKSPACE_RESOURCE_TYPE_SHEETS
		case strings.HasPrefix(normPath, "/presentation/d/"):
			docID = extractSegmentAfter(normPath, "/presentation/d/")
			hintType = lspb.WorkspaceResourceType_WORKSPACE_RESOURCE_TYPE_SLIDES
		}
	case "drive.google.com":
		switch {
		case strings.HasPrefix(normPath, "/file/d/"):
			docID = extractSegmentAfter(normPath, "/file/d/")
			hintType = lspb.WorkspaceResourceType_WORKSPACE_RESOURCE_TYPE_DRIVE
		case strings.HasPrefix(normPath, "/drive/folders/"):
			docID = extractSegmentAfter(normPath, "/drive/folders/")
			hintType = lspb.WorkspaceResourceType_WORKSPACE_RESOURCE_TYPE_DRIVE
		case normPath == "/open" && q.Get("id") != "":
			docID = strings.TrimSpace(q.Get("id"))
			hintType = lspb.WorkspaceResourceType_WORKSPACE_RESOURCE_TYPE_DRIVE
		}
	}
	if docID == "" {
		return "", "", lspb.WorkspaceResourceType_WORKSPACE_RESOURCE_TYPE_UNSPECIFIED, fmt.Errorf("unsupported Workspace URL: %s", rawURL)
	}
	return docID, resourceKey, hintType, nil
}

// normalizeWorkspacePath strips optional Google multi-account prefixes like /u/0 or /a/<domain>.
func normalizeWorkspacePath(p string) string {
	if idx := strings.Index(p, "/u/"); idx >= 0 {
		rest := p[idx+3:]
		if slash := strings.IndexByte(rest, '/'); slash >= 0 {
			p = p[:idx] + rest[slash:]
		}
	}
	if strings.HasPrefix(p, "/a/") {
		rest := p[3:]
		if slash := strings.IndexByte(rest, '/'); slash >= 0 {
			p = rest[slash:]
		}
	}
	return p
}

// handleResolveWorkspaceUrlPreview mirrors official (*Server).ResolveWorkspaceUrlPreview
// (@0x143aa1cc0) + resolveDrivePreview (@0x143aa28a0): validates Google Workspace URLs
// or document IDs and queries the authenticated Google Drive v3 files metadata API
// instead of issuing unauthenticated raw HTML scrapes.
func (s *Server) handleResolveWorkspaceUrlPreview(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.ResolveWorkspaceUrlPreviewRequest, *lspb.ResolveWorkspaceUrlPreviewRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg

	var (
		docID       string
		resourceKey string
		resType     lspb.WorkspaceResourceType
	)
	switch id := req.GetIdentifier().(type) {
	case *lspb.ResolveWorkspaceUrlPreviewRequest_Url:
		if strings.TrimSpace(id.Url) == "" {
			writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, errors.New("url cannot be empty")))
			return
		}
		var perr error
		docID, resourceKey, resType, perr = parseWorkspaceURL(id.Url)
		if perr != nil {
			writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, perr))
			return
		}
	case *lspb.ResolveWorkspaceUrlPreviewRequest_DocumentId:
		docID = strings.TrimSpace(id.DocumentId)
		if docID == "" {
			writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, errors.New("document_id cannot be empty")))
			return
		}
	default:
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, errors.New("either url or document_id must be provided")))
		return
	}

	if s.authProvider == nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeFailedPrecondition, errors.New("auth provider is not available")))
		return
	}
	httpCli, err := s.authProvider.GetHTTPClient(ctx, nil)
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, fmt.Errorf("failed to get HTTP client: %w", err)))
		return
	}

	tctx, cancel := context.WithTimeout(ctx, 8*time.Second)
	defer cancel()
	driveURL := fmt.Sprintf("https://www.googleapis.com/drive/v3/files/%s?fields=name,mimeType&supportsAllDrives=true", url.PathEscape(docID))
	httpReq, err := http.NewRequestWithContext(tctx, http.MethodGet, driveURL, nil)
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
		return
	}
	httpReq.Header.Set("User-Agent", codeassistclient.UserAgent(ctx, "antigravity", s.authProvider.GetAuthMethod(), false))
	if resourceKey != "" {
		httpReq.Header.Set("X-Goog-Drive-Resource-Keys", fmt.Sprintf("%s/%s", docID, resourceKey))
	}

	resp, err := httpCli.Do(httpReq)
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeUnavailable, fmt.Errorf("drive preview request failed: %w", err)))
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(io.LimitReader(resp.Body, 256*1024))
	if resp.StatusCode != http.StatusOK {
		code := connect.CodeInternal
		switch resp.StatusCode {
		case http.StatusUnauthorized:
			code = connect.CodeUnauthenticated
		case http.StatusForbidden:
			code = connect.CodePermissionDenied
		case http.StatusNotFound:
			code = connect.CodeNotFound
		}
		writeUnaryError(w, wp, connect.NewError(code, fmt.Errorf("drive API status %d: %s", resp.StatusCode, strings.TrimSpace(string(body)))))
		return
	}

	var fileMeta struct {
		Name     string `json:"name"`
		MimeType string `json:"mimeType"`
	}
	if err := json.Unmarshal(body, &fileMeta); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, fmt.Errorf("decode drive metadata: %w", err)))
		return
	}
	if resType == lspb.WorkspaceResourceType_WORKSPACE_RESOURCE_TYPE_UNSPECIFIED {
		switch fileMeta.MimeType {
		case "application/vnd.google-apps.document":
			resType = lspb.WorkspaceResourceType_WORKSPACE_RESOURCE_TYPE_DOCS
		case "application/vnd.google-apps.spreadsheet":
			resType = lspb.WorkspaceResourceType_WORKSPACE_RESOURCE_TYPE_SHEETS
		case "application/vnd.google-apps.presentation":
			resType = lspb.WorkspaceResourceType_WORKSPACE_RESOURCE_TYPE_SLIDES
		default:
			resType = lspb.WorkspaceResourceType_WORKSPACE_RESOURCE_TYPE_DRIVE
		}
	}

	writeUnaryProto(w, wp, &lspb.ResolveWorkspaceUrlPreviewResponse{
		Title:        fileMeta.Name,
		ResourceType: resType,
	})
}

func (s *Server) handleGetInputCompletion(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetInputCompletionRequest, *lspb.GetInputCompletionRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	content := req.GetContent()
	cursor := int(req.GetCursor())
	if cursor < 0 || cursor > len(content) {
		cursor = len(content)
	}
	prefix := content[:cursor]

	// Slash command ghost-text completion at start of input.
	if strings.HasPrefix(prefix, "/") && !strings.ContainsAny(prefix, " \t\n") && len(prefix) >= 2 {
		want := strings.ToLower(strings.TrimPrefix(prefix, "/"))
		cmds := []string{"plan", "compact", "clear", "new", "help", "settings", "mcp", "plugins", "skills", "rules", "workflows", "search", "git", "diff", "fork"}
		for _, c := range cmds {
			if strings.HasPrefix(c, want) && len(c) > len(want) {
				writeUnaryProto(w, wp, &lspb.GetInputCompletionResponse{
					CompletionId: req.GetCompletionId(),
					StartOffset:  int32(cursor),
					EndOffset:    int32(cursor),
					Replacement:  c[len(want):],
				})
				return
			}
		}
	}

	writeUnaryProto(w, wp, &lspb.GetInputCompletionResponse{
		CompletionId: req.GetCompletionId(),
	})
}

func (s *Server) handleSendInputCompletionFeedback(w http.ResponseWriter, _ []byte, wp wireProtocol) {
	writeUnaryProto(w, wp, &lspb.SendInputCompletionFeedbackResponse{})
}

// ---- Editor LSP Intelligence (GetHover, GetDefinition, GetReferences) ----

type workspaceSymbol struct {
	Name      string
	Kind      string
	Signature string
	Doc       string
	FilePath  string
	StartLine int // 0-based
	StartCol  int // 0-based
	EndLine   int // 0-based
	EndCol    int // 0-based
	LineText  string
}

func isIdentRune(r rune) bool {
	return unicode.IsLetter(r) || unicode.IsDigit(r) || r == '_' || r == '$'
}

// extractIdentAt extracts the identifier covering (line0, col0) in fileText.
func extractIdentAt(lines []string, line0, col0 int) (ident string, startCol, endCol int) {
	if line0 < 0 || line0 >= len(lines) {
		return "", 0, 0
	}
	line := lines[line0]
	if len(line) == 0 {
		return "", 0, 0
	}
	runes := []rune(line)
	if col0 < 0 {
		col0 = 0
	}
	if col0 >= len(runes) {
		col0 = len(runes) - 1
	}
	// If cursor sits right after an identifier, step back 1 rune.
	if !isIdentRune(runes[col0]) && col0 > 0 && isIdentRune(runes[col0-1]) {
		col0--
	}
	if !isIdentRune(runes[col0]) {
		return "", 0, 0
	}
	s := col0
	for s > 0 && isIdentRune(runes[s-1]) {
		s--
	}
	e := col0 + 1
	for e < len(runes) && isIdentRune(runes[e]) {
		e++
	}
	return string(runes[s:e]), s, e
}

func makeLspRange(startLine, startCol, endLine, endCol int) *commonpb.Range {
	return &commonpb.Range{
		StartPosition: &commonpb.DocumentPosition{Row: uint64(max0(startLine)), Col: uint64(max0(startCol))},
		EndPosition:   &commonpb.DocumentPosition{Row: uint64(max0(endLine)), Col: uint64(max0(endCol))},
	}
}

func max0(v int) int {
	if v < 0 {
		return 0
	}
	return v
}

func parseGoFileSymbols(filePath string, src []byte) []workspaceSymbol {
	fset := token.NewFileSet()
	file, err := parser.ParseFile(fset, filePath, src, parser.ParseComments)
	if err != nil && file == nil {
		return nil
	}
	lines := strings.Split(strings.ReplaceAll(string(src), "\r\n", "\n"), "\n")
	lineAt := func(line0 int) string {
		if line0 >= 0 && line0 < len(lines) {
			return strings.TrimSpace(lines[line0])
		}
		return ""
	}
	formatNode := func(n any) string {
		var buf bytes.Buffer
		if printer.Fprint(&buf, fset, n) == nil {
			s := strings.TrimSpace(buf.String())
			if len(s) > 400 {
				s = s[:397] + "..."
			}
			return s
		}
		return ""
	}

	var syms []workspaceSymbol
	for _, decl := range file.Decls {
		switch d := decl.(type) {
		case *ast.FuncDecl:
			if d.Name == nil {
				continue
			}
			pos := fset.Position(d.Name.Pos())
			line0 := pos.Line - 1
			col0 := pos.Column - 1
			sigDecl := &ast.FuncDecl{Recv: d.Recv, Name: d.Name, Type: d.Type}
			kind := "function"
			if d.Recv != nil {
				kind = "method"
			}
			doc := ""
			if d.Doc != nil {
				doc = strings.TrimSpace(d.Doc.Text())
			}
			syms = append(syms, workspaceSymbol{
				Name:      d.Name.Name,
				Kind:      kind,
				Signature: formatNode(sigDecl),
				Doc:       doc,
				FilePath:  filePath,
				StartLine: line0,
				StartCol:  col0,
				EndLine:   line0,
				EndCol:    col0 + len(d.Name.Name),
				LineText:  lineAt(line0),
			})
		case *ast.GenDecl:
			declDoc := ""
			if d.Doc != nil {
				declDoc = strings.TrimSpace(d.Doc.Text())
			}
			for _, spec := range d.Specs {
				switch sp := spec.(type) {
				case *ast.TypeSpec:
					if sp.Name == nil {
						continue
					}
					pos := fset.Position(sp.Name.Pos())
					line0 := pos.Line - 1
					col0 := pos.Column - 1
					doc := declDoc
					if sp.Doc != nil {
						doc = strings.TrimSpace(sp.Doc.Text())
					}
					kind := "type"
					switch sp.Type.(type) {
					case *ast.StructType:
						kind = "struct"
					case *ast.InterfaceType:
						kind = "interface"
					}
					sig := "type " + formatNode(sp)
					syms = append(syms, workspaceSymbol{
						Name:      sp.Name.Name,
						Kind:      kind,
						Signature: sig,
						Doc:       doc,
						FilePath:  filePath,
						StartLine: line0,
						StartCol:  col0,
						EndLine:   line0,
						EndCol:    col0 + len(sp.Name.Name),
						LineText:  lineAt(line0),
					})
					// Also index struct fields & interface methods for hover/definition!
					if st, ok := sp.Type.(*ast.StructType); ok && st.Fields != nil {
						for _, field := range st.Fields.List {
							fType := formatNode(field.Type)
							fDoc := ""
							if field.Doc != nil {
								fDoc = strings.TrimSpace(field.Doc.Text())
							} else if field.Comment != nil {
								fDoc = strings.TrimSpace(field.Comment.Text())
							}
							for _, fn := range field.Names {
								fp := fset.Position(fn.Pos())
								fl0 := fp.Line - 1
								fc0 := fp.Column - 1
								syms = append(syms, workspaceSymbol{
									Name:      fn.Name,
									Kind:      "field",
									Signature: fmt.Sprintf("(%s) %s %s", sp.Name.Name, fn.Name, fType),
									Doc:       fDoc,
									FilePath:  filePath,
									StartLine: fl0,
									StartCol:  fc0,
									EndLine:   fl0,
									EndCol:    fc0 + len(fn.Name),
									LineText:  lineAt(fl0),
								})
							}
						}
					}
				case *ast.ValueSpec:
					kind := "var"
					if d.Tok == token.CONST {
						kind = "const"
					}
					vDoc := declDoc
					if sp.Doc != nil {
						vDoc = strings.TrimSpace(sp.Doc.Text())
					}
					sig := kind + " " + formatNode(sp)
					for _, vn := range sp.Names {
						if vn.Name == "_" {
							continue
						}
						vp := fset.Position(vn.Pos())
						vl0 := vp.Line - 1
						vc0 := vp.Column - 1
						syms = append(syms, workspaceSymbol{
							Name:      vn.Name,
							Kind:      kind,
							Signature: sig,
							Doc:       vDoc,
							FilePath:  filePath,
							StartLine: vl0,
							StartCol:  vc0,
							EndLine:   vl0,
							EndCol:    vc0 + len(vn.Name),
							LineText:  lineAt(vl0),
						})
					}
				}
			}
		}
	}
	return syms
}

var genericDeclPatterns = []struct {
	kind string
	re   *regexp.Regexp
}{
	{"function", regexp.MustCompile(`^\s*(?:export\s+)?(?:default\s+)?(?:async\s+)?function\s+([A-Za-z_$][\w$]*)`)},
	{"class", regexp.MustCompile(`^\s*(?:export\s+)?(?:default\s+)?(?:abstract\s+)?class\s+([A-Za-z_$][\w$]*)`)},
	{"interface", regexp.MustCompile(`^\s*(?:export\s+)?interface\s+([A-Za-z_$][\w$]*)`)},
	{"type", regexp.MustCompile(`^\s*(?:export\s+)?type\s+([A-Za-z_$][\w$]*)\s*(?:<[^>]*>)?\s*=`)},
	{"enum", regexp.MustCompile(`^\s*(?:export\s+)?(?:const\s+)?enum\s+([A-Za-z_$][\w$]*)`)},
	{"const", regexp.MustCompile(`^\s*(?:export\s+)?(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*(?::[^=]+)?=`)},
	{"function", regexp.MustCompile(`^\s*(?:async\s+)?def\s+([A-Za-z_][\w]*)\s*\(`)},
	{"class", regexp.MustCompile(`^\s*class\s+([A-Za-z_][\w]*)\s*[\(:]`)},
	{"function", regexp.MustCompile(`^\s*(?:pub(?:\([^)]*\))?\s+)?(?:async\s+)?fn\s+([A-Za-z_][\w]*)`)},
	{"struct", regexp.MustCompile(`^\s*(?:pub(?:\([^)]*\))?\s+)?(?:struct|trait|enum|impl)\s+([A-Za-z_][\w]*)`)},
}

func extractLeadingDoc(lines []string, line0 int) string {
	var docLines []string
	for i := line0 - 1; i >= 0 && i >= line0-12; i-- {
		t := strings.TrimSpace(lines[i])
		if t == "" {
			break
		}
		if strings.HasPrefix(t, "//") {
			docLines = append([]string{strings.TrimSpace(strings.TrimPrefix(t, "//"))}, docLines...)
		} else if strings.HasPrefix(t, "#") {
			docLines = append([]string{strings.TrimSpace(strings.TrimPrefix(t, "#"))}, docLines...)
		} else if strings.HasPrefix(t, "*") || strings.HasPrefix(t, "/*") || strings.HasSuffix(t, "*/") {
			clean := strings.TrimSpace(strings.TrimPrefix(strings.TrimPrefix(strings.TrimSuffix(t, "*/"), "/**"), "/*"))
			clean = strings.TrimSpace(strings.TrimPrefix(clean, "*"))
			if clean != "" {
				docLines = append([]string{clean}, docLines...)
			}
		} else {
			break
		}
	}
	return strings.Join(docLines, "\n")
}

func parseGenericFileSymbols(filePath string, src []byte) []workspaceSymbol {
	lines := strings.Split(strings.ReplaceAll(string(src), "\r\n", "\n"), "\n")
	var syms []workspaceSymbol
	for i, line := range lines {
		for _, dp := range genericDeclPatterns {
			m := dp.re.FindStringSubmatchIndex(line)
			if len(m) >= 4 {
				name := line[m[2]:m[3]]
				syms = append(syms, workspaceSymbol{
					Name:      name,
					Kind:      dp.kind,
					Signature: strings.TrimSpace(line),
					Doc:       extractLeadingDoc(lines, i),
					FilePath:  filePath,
					StartLine: i,
					StartCol:  m[2],
					EndLine:   i,
					EndCol:    m[3],
					LineText:  strings.TrimSpace(line),
				})
				break
			}
		}
	}
	return syms
}

func parseFileSymbols(filePath string, src []byte) []workspaceSymbol {
	ext := strings.ToLower(filepath.Ext(filePath))
	if ext == ".go" {
		return parseGoFileSymbols(filePath, src)
	}
	return parseGenericFileSymbols(filePath, src)
}

func langFenceForFile(filePath string) string {
	switch strings.ToLower(filepath.Ext(filePath)) {
	case ".go":
		return "go"
	case ".ts":
		return "typescript"
	case ".tsx":
		return "tsx"
	case ".js", ".mjs", ".cjs":
		return "javascript"
	case ".jsx":
		return "jsx"
	case ".py":
		return "python"
	case ".rs":
		return "rust"
	case ".java":
		return "java"
	case ".c", ".h":
		return "c"
	case ".cpp", ".cc", ".hpp":
		return "cpp"
	default:
		return ""
	}
}

func isCodeFileExt(ext string) bool {
	switch strings.ToLower(ext) {
	case ".go", ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".py", ".rs", ".java", ".c", ".h", ".cpp", ".cc", ".hpp", ".cs", ".rb", ".php", ".kt", ".swift":
		return true
	default:
		return false
	}
}

func collectWorkspaceSymbols(root, queryLower string, limit int) []workspaceSymbol {
	var out []workspaceSymbol
	scanned := 0
	_ = filepath.WalkDir(root, func(p string, d fs.DirEntry, err error) error {
		if err != nil {
			return nil
		}
		if d.IsDir() {
			if p != root && searchSkipDirs[d.Name()] {
				return filepath.SkipDir
			}
			return nil
		}
		if !isCodeFileExt(filepath.Ext(p)) {
			return nil
		}
		scanned++
		if scanned > 1500 || (limit > 0 && len(out) >= limit) {
			return filepath.SkipAll
		}
		info, serr := d.Info()
		if serr != nil || info.Size() == 0 || info.Size() > 1<<20 {
			return nil
		}
		raw, rerr := os.ReadFile(p)
		if rerr != nil {
			return nil
		}
		for _, sym := range parseFileSymbols(p, raw) {
			if queryLower == "" || strings.Contains(strings.ToLower(sym.Name), queryLower) {
				out = append(out, sym)
				if limit > 0 && len(out) >= limit {
					return filepath.SkipAll
				}
			}
		}
		return nil
	})
	return out
}

func (s *Server) findSymbolDefinitions(filePath, ident string) []workspaceSymbol {
	var results []workspaceSymbol
	ext := strings.ToLower(filepath.Ext(filePath))

	// 1. Check current file first (highest priority).
	if raw, err := os.ReadFile(filePath); err == nil {
		for _, sym := range parseFileSymbols(filePath, raw) {
			if sym.Name == ident {
				results = append(results, sym)
			}
		}
	}

	// 2. Check sibling files in same directory (same package in Go / nearby modules).
	dir := filepath.Dir(filePath)
	if entries, err := os.ReadDir(dir); err == nil {
		for _, e := range entries {
			if e.IsDir() {
				continue
			}
			p := filepath.Join(dir, e.Name())
			if strings.EqualFold(p, filePath) || !isCodeFileExt(filepath.Ext(p)) {
				continue
			}
			if ext == ".go" && strings.ToLower(filepath.Ext(p)) != ".go" {
				continue
			}
			raw, rerr := os.ReadFile(p)
			if rerr != nil || !bytes.Contains(raw, []byte(ident)) {
				continue
			}
			for _, sym := range parseFileSymbols(p, raw) {
				if sym.Name == ident {
					results = append(results, sym)
				}
			}
		}
	}
	if len(results) > 0 {
		return results
	}

	// 3. Walk enclosing workspace root.
	wsRoot := s.enclosingWorkspaceRoot(filePath)
	if wsRoot == "" {
		return results
	}
	identBytes := []byte(ident)
	scanned := 0
	_ = filepath.WalkDir(wsRoot, func(p string, d fs.DirEntry, err error) error {
		if err != nil {
			return nil
		}
		if d.IsDir() {
			if p != wsRoot && searchSkipDirs[d.Name()] {
				return filepath.SkipDir
			}
			return nil
		}
		if strings.EqualFold(filepath.Dir(p), dir) || !isCodeFileExt(filepath.Ext(p)) {
			return nil
		}
		scanned++
		if scanned > 2500 || len(results) >= 20 {
			return filepath.SkipAll
		}
		info, serr := d.Info()
		if serr != nil || info.Size() == 0 || info.Size() > 1<<20 {
			return nil
		}
		raw, rerr := os.ReadFile(p)
		if rerr != nil || !bytes.Contains(raw, identBytes) {
			return nil
		}
		for _, sym := range parseFileSymbols(p, raw) {
			if sym.Name == ident {
				results = append(results, sym)
			}
		}
		return nil
	})
	return results
}

func (s *Server) enclosingWorkspaceRoot(filePath string) string {
	clean := strings.ToLower(filepath.Clean(filePath))
	for _, root := range s.allWorkspaceRoots("") {
		rLower := strings.ToLower(filepath.Clean(root))
		if strings.HasPrefix(clean, rLower) {
			return root
		}
	}
	if gitRoot := resolveGitRoot(context.Background(), filepath.Dir(filePath)); gitRoot != "" {
		return gitRoot
	}
	return filepath.Dir(filePath)
}

func (s *Server) handleGetHover(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetHoverRequest, *lspb.GetHoverRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	filePath := fileURIToPath(req.GetFileUri())
	if filePath == "" {
		writeUnaryProto(w, wp, &lspb.GetHoverResponse{})
		return
	}
	if lm := s.ensureLSPManager(); lm != nil {
		lctx, cancel := context.WithTimeout(context.Background(), lspRequestTimeout)
		if cli, langID, ok := lm.ClientForFile(lctx, filePath, s.enclosingWorkspaceRoot(filePath)); ok {
			if resp, lerr := cli.Hover(lctx, filePath, pathToFileURI(filePath), langID, int(req.GetLine()), int(req.GetColumn())); lerr == nil && resp != nil && resp.GetContents() != "" {
				cancel()
				writeUnaryProto(w, wp, resp)
				return
			}
		}
		cancel()
	}
	raw, err := os.ReadFile(filePath)
	if err != nil {
		writeUnaryProto(w, wp, &lspb.GetHoverResponse{})
		return
	}
	lines := strings.Split(strings.ReplaceAll(string(raw), "\r\n", "\n"), "\n")
	line0 := int(req.GetLine())
	col0 := int(req.GetColumn())
	ident, startCol, endCol := extractIdentAt(lines, line0, col0)
	if ident == "" {
		writeUnaryProto(w, wp, &lspb.GetHoverResponse{})
		return
	}

	defs := s.findSymbolDefinitions(filePath, ident)
	if len(defs) == 0 {
		writeUnaryProto(w, wp, &lspb.GetHoverResponse{})
		return
	}

	d := defs[0]
	fence := langFenceForFile(d.FilePath)
	wsRoot := s.enclosingWorkspaceRoot(d.FilePath)
	rel := filepath.Base(d.FilePath)
	if wsRoot != "" {
		if r, rerr := filepath.Rel(wsRoot, d.FilePath); rerr == nil && !strings.HasPrefix(r, "..") {
			rel = filepath.ToSlash(r)
		}
	}

	var sb strings.Builder
	fmt.Fprintf(&sb, "```%s\n%s\n```", fence, d.Signature)
	if d.Doc != "" {
		fmt.Fprintf(&sb, "\n\n%s", d.Doc)
	}
	fmt.Fprintf(&sb, "\n\n*Defined in `%s:%d`*", rel, d.StartLine+1)

	writeUnaryProto(w, wp, &lspb.GetHoverResponse{
		Contents: sb.String(),
		Range:    makeLspRange(line0, startCol, line0, endCol),
	})
}

func (s *Server) handleGetDefinition(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetDefinitionRequest, *lspb.GetDefinitionRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	filePath := fileURIToPath(req.GetFileUri())
	if filePath == "" {
		writeUnaryProto(w, wp, &lspb.GetDefinitionResponse{})
		return
	}
	if lm := s.ensureLSPManager(); lm != nil {
		lctx, cancel := context.WithTimeout(context.Background(), lspRequestTimeout)
		if cli, langID, ok := lm.ClientForFile(lctx, filePath, s.enclosingWorkspaceRoot(filePath)); ok {
			if locs, lerr := cli.Definition(lctx, filePath, pathToFileURI(filePath), langID, int(req.GetLine()), int(req.GetColumn())); lerr == nil && len(locs) > 0 {
				cancel()
				writeUnaryProto(w, wp, &lspb.GetDefinitionResponse{Locations: locs})
				return
			}
		}
		cancel()
	}
	raw, err := os.ReadFile(filePath)
	if err != nil {
		writeUnaryProto(w, wp, &lspb.GetDefinitionResponse{})
		return
	}
	lines := strings.Split(strings.ReplaceAll(string(raw), "\r\n", "\n"), "\n")
	ident, _, _ := extractIdentAt(lines, int(req.GetLine()), int(req.GetColumn()))
	if ident == "" {
		writeUnaryProto(w, wp, &lspb.GetDefinitionResponse{})
		return
	}

	defs := s.findSymbolDefinitions(filePath, ident)
	locs := make([]*lspb.LspLocation, 0, len(defs))
	for _, d := range defs {
		locs = append(locs, &lspb.LspLocation{
			Uri:         pathToFileURI(d.FilePath),
			Range:       makeLspRange(d.StartLine, d.StartCol, d.EndLine, d.EndCol),
			LinePreview: d.LineText,
		})
	}
	writeUnaryProto(w, wp, &lspb.GetDefinitionResponse{Locations: locs})
}

func (s *Server) handleGetReferences(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetReferencesRequest, *lspb.GetReferencesRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	filePath := fileURIToPath(req.GetFileUri())
	if filePath == "" {
		writeUnaryProto(w, wp, &lspb.GetReferencesResponse{})
		return
	}
	includeDecl := true
	if req.IncludeDeclaration != nil {
		includeDecl = req.GetIncludeDeclaration()
	}
	if lm := s.ensureLSPManager(); lm != nil {
		lctx, cancel := context.WithTimeout(context.Background(), lspRequestTimeout)
		if cli, langID, ok := lm.ClientForFile(lctx, filePath, s.enclosingWorkspaceRoot(filePath)); ok {
			if locs, lerr := cli.References(lctx, filePath, pathToFileURI(filePath), langID, int(req.GetLine()), int(req.GetColumn()), includeDecl); lerr == nil && len(locs) > 0 {
				cancel()
				truncated := false
				if len(locs) > 200 {
					locs = locs[:200]
					truncated = true
				}
				writeUnaryProto(w, wp, &lspb.GetReferencesResponse{Locations: locs, Truncated: truncated})
				return
			}
		}
		cancel()
	}
	raw, err := os.ReadFile(filePath)
	if err != nil {
		writeUnaryProto(w, wp, &lspb.GetReferencesResponse{})
		return
	}
	lines := strings.Split(strings.ReplaceAll(string(raw), "\r\n", "\n"), "\n")
	reqLine := int(req.GetLine())
	ident, _, _ := extractIdentAt(lines, reqLine, int(req.GetColumn()))
	if ident == "" {
		writeUnaryProto(w, wp, &lspb.GetReferencesResponse{})
		return
	}

	// Track declaration lines if includeDeclaration == false.
	declKeys := make(map[string]bool)
	if !includeDecl {
		for _, d := range s.findSymbolDefinitions(filePath, ident) {
			declKeys[strings.ToLower(filepath.Clean(d.FilePath))+":"+strconv.Itoa(d.StartLine)] = true
		}
	}

	wsRoot := s.enclosingWorkspaceRoot(filePath)
	if wsRoot == "" {
		wsRoot = filepath.Dir(filePath)
	}
	wordRe := regexp.MustCompile(`\b` + regexp.QuoteMeta(ident) + `\b`)
	identBytes := []byte(ident)

	const maxRefs = 200
	var locs []*lspb.LspLocation
	truncated := false
	scanned := 0

	_ = filepath.WalkDir(wsRoot, func(p string, d fs.DirEntry, err error) error {
		if err != nil {
			return nil
		}
		if d.IsDir() {
			if p != wsRoot && searchSkipDirs[d.Name()] {
				return filepath.SkipDir
			}
			return nil
		}
		if !isCodeFileExt(filepath.Ext(p)) {
			return nil
		}
		scanned++
		if scanned > 3000 {
			truncated = true
			return filepath.SkipAll
		}
		info, serr := d.Info()
		if serr != nil || info.Size() == 0 || info.Size() > 1<<20 {
			return nil
		}
		data, rerr := os.ReadFile(p)
		if rerr != nil || !bytes.Contains(data, identBytes) {
			return nil
		}
		flines := strings.Split(strings.ReplaceAll(string(data), "\r\n", "\n"), "\n")
		uri := pathToFileURI(p)
		cleanP := strings.ToLower(filepath.Clean(p))
		for li, ltext := range flines {
			if !includeDecl && declKeys[cleanP+":"+strconv.Itoa(li)] {
				continue
			}
			matches := wordRe.FindAllStringIndex(ltext, -1)
			for _, m := range matches {
				if len(locs) >= maxRefs {
					truncated = true
					return filepath.SkipAll
				}
				locs = append(locs, &lspb.LspLocation{
					Uri:         uri,
					Range:       makeLspRange(li, m[0], li, m[1]),
					LinePreview: strings.TrimSpace(ltext),
				})
			}
		}
		return nil
	})

	writeUnaryProto(w, wp, &lspb.GetReferencesResponse{
		Locations: locs,
		Truncated: truncated,
	})
}

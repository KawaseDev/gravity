package language_server

import (
	"context"
	"encoding/base64"
	"errors"
	"io"
	"io/fs"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"sort"
	"strings"
	"time"

	"connectrpc.com/connect"
	"github.com/google/uuid"
	"google.golang.org/protobuf/types/known/timestamppb"

	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	projectpb "lsrestored/gen/third_party/jetski/project_pb/project_go_proto"
	vcspb "lsrestored/gen/third_party/jetski/vcs_pb/vcs_go_proto"
)

const maxReadFileChunkBytes = 4 * 1024 * 1024 // 4 MiB per chunked ReadFile call

func fileTypeFromInfo(fi os.FileInfo, lstatInfo os.FileInfo) lspb.FileType {
	if lstatInfo != nil && lstatInfo.Mode()&os.ModeSymlink != 0 {
		if fi != nil && fi.IsDir() {
			return lspb.FileType_FILE_TYPE_DIRECTORY
		}
		return lspb.FileType_FILE_TYPE_SYMLINK
	}
	if fi != nil && fi.IsDir() {
		return lspb.FileType_FILE_TYPE_DIRECTORY
	}
	return lspb.FileType_FILE_TYPE_FILE
}

func (s *Server) handleStatUri(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.StatUriRequest, *lspb.StatUriRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	p := fileURIToPath(creq.Msg.GetUri())
	if p == "" {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, errors.New("uri is required")))
		return
	}
	lfi, lerr := os.Lstat(p)
	fi, err := os.Stat(p)
	if err != nil {
		if os.IsNotExist(err) {
			writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, err))
			return
		}
		if lerr == nil {
			fi = lfi
		} else {
			writeUnaryError(w, wp, connect.NewError(connect.CodePermissionDenied, err))
			return
		}
	}
	abs, err := filepath.Abs(p)
	if err != nil {
		abs = p
	}
	ft := fileTypeFromInfo(fi, lfi)
	resp := &lspb.StatUriResponse{
		FileType:      ft,
		ModTime:       timestamppb.New(fi.ModTime()),
		NormalizedUri: pathToFileURI(abs),
		Size:          fi.Size(),
	}
	maxBytes := creq.Msg.GetMaxContentBytes()
	if !fi.IsDir() && maxBytes > 0 && fi.Size() <= maxBytes {
		if data, readErr := os.ReadFile(abs); readErr == nil {
			resp.Content = data
		}
	}
	writeUnaryProto(w, wp, resp)
}

func (s *Server) handleReadFile(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.ReadFileRequest, *lspb.ReadFileRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	p := fileURIToPath(creq.Msg.GetUri())
	if p == "" {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, errors.New("uri is required")))
		return
	}
	f, err := os.Open(p)
	if err != nil {
		if os.IsNotExist(err) {
			writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, err))
			return
		}
		writeUnaryError(w, wp, connect.NewError(connect.CodePermissionDenied, err))
		return
	}
	defer f.Close()

	fi, err := f.Stat()
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
		return
	}
	if fi.IsDir() {
		writeUnaryError(w, wp, connect.NewError(connect.CodeFailedPrecondition, errors.New("path is a directory")))
		return
	}

	var offset int64
	if creq.Msg.Offset != nil && *creq.Msg.Offset > 0 {
		offset = *creq.Msg.Offset
		if offset >= fi.Size() {
			writeUnaryProto(w, wp, &lspb.ReadFileResponse{Content: []byte{}, Truncated: false})
			return
		}
		if _, err := f.Seek(offset, io.SeekStart); err != nil {
			writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
			return
		}
	}

	var data []byte
	var truncated bool
	if creq.Msg.Offset != nil {
		buf := make([]byte, maxReadFileChunkBytes)
		n, rerr := io.ReadFull(f, buf)
		if rerr != nil && !errors.Is(rerr, io.EOF) && !errors.Is(rerr, io.ErrUnexpectedEOF) {
			writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, rerr))
			return
		}
		data = buf[:n]
		truncated = offset+int64(n) < fi.Size()
	} else {
		const maxWholeFile = 32 * 1024 * 1024
		limited := io.LimitReader(f, maxWholeFile+1)
		data, err = io.ReadAll(limited)
		if err != nil {
			writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
			return
		}
		if len(data) > maxWholeFile {
			data = data[:maxWholeFile]
			truncated = true
		}
	}

	writeUnaryProto(w, wp, &lspb.ReadFileResponse{
		Content:   data,
		Truncated: truncated,
	})
}

func (s *Server) handleWriteFile(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.WriteFileRequest, *lspb.WriteFileRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	p := fileURIToPath(creq.Msg.GetUri())
	if p == "" {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, errors.New("uri is required")))
		return
	}
	if !creq.Msg.GetOverwrite() {
		if _, err := os.Stat(p); err == nil {
			writeUnaryError(w, wp, connect.NewError(connect.CodeAlreadyExists, errors.New("file already exists")))
			return
		}
	}
	if err := os.MkdirAll(filepath.Dir(p), 0o755); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
		return
	}
	if err := os.WriteFile(p, creq.Msg.GetContent(), 0o644); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
		return
	}
	writeUnaryProto(w, wp, &lspb.WriteFileResponse{})
}

func (s *Server) handleCreateDirectory(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.CreateDirectoryRequest, *lspb.CreateDirectoryRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	p := fileURIToPath(creq.Msg.GetUri())
	if p == "" {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, errors.New("uri is required")))
		return
	}
	if err := os.MkdirAll(p, 0o755); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
		return
	}
	writeUnaryProto(w, wp, &lspb.CreateDirectoryResponse{})
}

func (s *Server) handleReadDirProto(w http.ResponseWriter, rawBody []byte, wp wireProtocol, reqMap map[string]any) {
	var rawURI string
	if creq, err := unmarshalProtoReq[lspb.ReadDirRequest, *lspb.ReadDirRequest](rawBody, wp); err == nil && creq.Msg.GetUri() != "" {
		rawURI = creq.Msg.GetUri()
	}
	if rawURI == "" {
		rawURI, _ = reqMap["uri"].(string)
	}
	if rawURI == "" {
		rawURI, _ = reqMap["path"].(string)
	}
	dir := fileURIToPath(rawURI)
	if dir == "" {
		dir = s.rt.opts.DefaultWorkDir
	}
	entries, err := os.ReadDir(dir)
	if err != nil {
		if os.IsNotExist(err) {
			writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, err))
			return
		}
		writeUnaryError(w, wp, connect.NewError(connect.CodePermissionDenied, err))
		return
	}
	out := make([]*lspb.ReadDirEntry, 0, len(entries))
	for _, e := range entries {
		full := filepath.Join(dir, e.Name())
		ft := lspb.FileType_FILE_TYPE_FILE
		if e.IsDir() {
			ft = lspb.FileType_FILE_TYPE_DIRECTORY
		} else if e.Type()&os.ModeSymlink != 0 {
			if fi, serr := os.Stat(full); serr == nil && fi.IsDir() {
				ft = lspb.FileType_FILE_TYPE_DIRECTORY
			} else {
				ft = lspb.FileType_FILE_TYPE_SYMLINK
			}
		}
		out = append(out, &lspb.ReadDirEntry{
			Uri:      pathToFileURI(full),
			FileType: ft,
		})
	}
	writeUnaryProto(w, wp, &lspb.ReadDirResponse{Entries: out})
}

func (s *Server) handleSearchFiles(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.SearchFilesRequest, *lspb.SearchFilesRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	wsURI := creq.Msg.GetWorkspaceUri()
	root := fileURIToPath(wsURI)
	if root == "" {
		root = s.rt.opts.DefaultWorkDir
	}
	if root == "" {
		root, _ = os.Getwd()
	}
	absRoot, err := filepath.Abs(root)
	if err == nil {
		root = absRoot
	}
	if wsURI == "" {
		wsURI = pathToFileURI(root)
	}
	query := strings.ToLower(strings.TrimSpace(creq.Msg.GetQuery()))
	maxResults := int(creq.Msg.GetMaxResults())
	if maxResults <= 0 || maxResults > 500 {
		maxResults = 100
	}
	includeDirs := creq.Msg.GetIncludeDirectories()

	var results []*commonpb.PathScopeItem
	_ = filepath.WalkDir(root, func(p string, d fs.DirEntry, werr error) error {
		if werr != nil {
			return nil
		}
		if p == root {
			return nil
		}
		name := d.Name()
		if d.IsDir() {
			if name == ".git" || name == "node_modules" || name == "_work" || name == ".next" || name == "dist" {
				return filepath.SkipDir
			}
			if !includeDirs {
				return nil
			}
		}
		rel, err := filepath.Rel(root, p)
		if err != nil {
			rel = name
		}
		relSlash := filepath.ToSlash(rel)
		if query != "" && !strings.Contains(strings.ToLower(relSlash), query) {
			return nil
		}
		results = append(results, &commonpb.PathScopeItem{
			AbsolutePathMigrateMeToUri: p,
			AbsoluteUri:                pathToFileURI(p),
			WorkspaceUrisToRelativePaths: map[string]string{
				wsURI: relSlash,
			},
		})
		if len(results) >= maxResults {
			return fs.SkipAll
		}
		return nil
	})
	writeUnaryProto(w, wp, &lspb.SearchFilesResponse{Results: results})
}

func (s *Server) handleGetCodeActionDiff(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetCodeActionDiffRequest, *lspb.GetCodeActionDiffRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	diff := s.rt.cascade.GetCodeActionDiff(creq.Msg.GetCascadeId(), int(creq.Msg.GetStepIndex()))
	writeUnaryProto(w, wp, &lspb.GetCodeActionDiffResponse{Diff: diff})
}

func (s *Server) handleResolveFolder(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.ResolveFolderRequest, *lspb.ResolveFolderRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	p := fileURIToPath(creq.Msg.GetFolderUri())
	if p == "" {
		writeUnaryProto(w, wp, &lspb.ResolveFolderResponse{
			ResourceType: projectpb.FolderType(3), // MISSING
		})
		return
	}
	fi, err := os.Stat(p)
	if err != nil || !fi.IsDir() {
		writeUnaryProto(w, wp, &lspb.ResolveFolderResponse{
			ResourceType: projectpb.FolderType(3), // MISSING
		})
		return
	}
	if gitRoot := resolveGitRoot(ctx, p); gitRoot != "" {
		writeUnaryProto(w, wp, &lspb.ResolveFolderResponse{
			ResourceType: projectpb.FolderType(2), // GIT_REPO
			VcsType:      vcspb.VcsType(1),        // GIT
		})
		return
	}
	writeUnaryProto(w, wp, &lspb.ResolveFolderResponse{
		ResourceType: projectpb.FolderType(4), // PLAIN_DIR
	})
}

func (s *Server) handleCreateScratchProjectFolder(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.CreateScratchProjectFolderRequest, *lspb.CreateScratchProjectFolderRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	name := strings.TrimSpace(creq.Msg.GetName())
	if name == "" {
		name = "scratch-" + uuid.NewString()[:8]
	}
	// Sanitize path separators in scratch folder name.
	name = strings.NewReplacer("/", "-", "\\", "-", "..", "-").Replace(name)
	baseDir := filepath.Join(s.rt.resolvedAppDataDir, "scratch")
	target := filepath.Join(baseDir, name)
	if err := os.MkdirAll(target, 0o755); err != nil {
		writeUnaryProto(w, wp, &lspb.CreateScratchProjectFolderResponse{
			ErrorMessage: err.Error(),
		})
		return
	}
	writeUnaryProto(w, wp, &lspb.CreateScratchProjectFolderResponse{
		FolderUri: pathToFileURI(target),
		IsGitRepo: false,
	})
}

func (s *Server) broadcastProjectUpdatedIDLocked(id string) {
	if id == "" {
		return
	}
	msg := map[string]any{"projectUpdatedId": id}
	for ch := range s.rt.projectSubs {
		select {
		case ch <- msg:
		default:
		}
	}
}

func (s *Server) handleCreateProjectV2(w http.ResponseWriter, wp wireProtocol, reqMap map[string]any) {
	var rec map[string]any
	if proj, ok := reqMap["project"].(map[string]any); ok && len(proj) > 0 {
		rec = cloneMapShallow(proj)
		id, _ := rec["id"].(string)
		if strings.TrimSpace(id) == "" {
			id = "proj-" + uuid.NewString()[:8]
			rec["id"] = id
		}
		if _, hasUpd := rec["updatedAt"]; !hasUpd {
			rec["updatedAt"] = time.Now().UTC().Format(time.RFC3339)
		}
	} else {
		// Backwards-compatible shorthand payload (used by offline V5c tests)
		id, _ := reqMap["id"].(string)
		if id == "" {
			id = "proj-" + uuid.NewString()[:8]
		}
		folder, _ := reqMap["folderUri"].(string)
		if folder == "" {
			if p, _ := reqMap["path"].(string); p != "" {
				folder = pathToFileURI(p)
			}
		}
		if folder == "" {
			folder = pathToFileURI(s.rt.opts.DefaultWorkDir)
		}
		name, _ := reqMap["name"].(string)
		if name == "" {
			name = filepath.Base(fileURIToPath(folder))
			if name == "" || name == "." {
				name = id
			}
		}
		rec = map[string]any{
			"id":        id,
			"name":      name,
			"updatedAt": time.Now().UTC().Format(time.RFC3339),
			"projectResources": map[string]any{
				"resources": []map[string]any{{"folderUri": folder}},
			},
			"environments": map[string]any{
				"environments": []map[string]any{
					{
						"id":   "env-local",
						"name": "Local",
						"resources": map[string]any{
							"resources": []map[string]any{{"folderUri": folder}},
						},
					},
				},
			},
			"projectConversations": map[string]any{
				"conversations": []map[string]any{},
			},
		}
	}

	// Write any attached seed files if provided in CreateProjectRequest.files.
	writeProjectSeedFiles(rec, reqMap["files"])

	id, _ := rec["id"].(string)
	s.rt.mu.Lock()
	replaced := false
	for i, pr := range s.rt.projects {
		if pr["id"] == id {
			s.rt.projects[i] = rec
			replaced = true
			break
		}
	}
	if !replaced {
		s.rt.projects = append(s.rt.projects, rec)
	}
	s.savePersistedProjectsLocked()
	s.broadcastProjectIDsLocked()
	s.broadcastProjectUpdatedIDLocked(id)
	s.rt.mu.Unlock()
	if s.rt.cascade != nil {
		s.rt.cascade.BackfillConversationProjects()
	}
	writeUnaryJSON(w, wp, map[string]any{"project": rec, "id": id})
}

func (s *Server) handleUpdateProject(w http.ResponseWriter, wp wireProtocol, reqMap map[string]any) {
	proj, ok := reqMap["project"].(map[string]any)
	if !ok || len(proj) == 0 {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, errors.New("project is required")))
		return
	}
	rec := cloneMapShallow(proj)
	id, _ := rec["id"].(string)
	if id == "" {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, errors.New("project.id is required")))
		return
	}
	rec["updatedAt"] = time.Now().UTC().Format(time.RFC3339)
	writeProjectSeedFiles(rec, reqMap["files"])

	s.rt.mu.Lock()
	replaced := false
	for i, pr := range s.rt.projects {
		if pr["id"] == id {
			s.rt.projects[i] = rec
			replaced = true
			break
		}
	}
	if !replaced {
		s.rt.projects = append(s.rt.projects, rec)
	}
	s.savePersistedProjectsLocked()
	s.broadcastProjectIDsLocked()
	s.broadcastProjectUpdatedIDLocked(id)
	s.rt.mu.Unlock()
	writeUnaryJSON(w, wp, map[string]any{})
}

func (s *Server) handleAddEnvironmentToProject(w http.ResponseWriter, wp wireProtocol, reqMap map[string]any) {
	projID, _ := reqMap["projectId"].(string)
	envObj, _ := reqMap["environment"].(map[string]any)
	if projID == "" || envObj == nil {
		writeUnaryJSON(w, wp, map[string]any{})
		return
	}
	s.rt.mu.Lock()
	for i, pr := range s.rt.projects {
		if pr["id"] != projID {
			continue
		}
		envsWrap, _ := pr["environments"].(map[string]any)
		if envsWrap == nil {
			envsWrap = map[string]any{}
			pr["environments"] = envsWrap
		}
		var list []any
		switch existing := envsWrap["environments"].(type) {
		case []any:
			list = existing
		case []map[string]any:
			for _, m := range existing {
				list = append(list, m)
			}
		}
		envID, _ := envObj["id"].(string)
		updated := false
		for j, item := range list {
			if em, ok := item.(map[string]any); ok && envID != "" && em["id"] == envID {
				list[j] = envObj
				updated = true
				break
			}
		}
		if !updated {
			list = append(list, envObj)
		}
		envsWrap["environments"] = list
		pr["updatedAt"] = time.Now().UTC().Format(time.RFC3339)
		s.rt.projects[i] = pr
		s.savePersistedProjectsLocked()
		s.broadcastProjectUpdatedIDLocked(projID)
		break
	}
	s.rt.mu.Unlock()
	writeUnaryJSON(w, wp, map[string]any{})
}

func writeProjectSeedFiles(proj map[string]any, rawFiles any) {
	files, ok := rawFiles.([]any)
	if !ok || len(files) == 0 {
		return
	}
	uris := extractProjectFolderURIs(proj)
	if len(uris) == 0 {
		return
	}
	root := fileURIToPath(uris[0])
	if root == "" {
		return
	}
	for _, it := range files {
		m, ok := it.(map[string]any)
		if !ok {
			continue
		}
		rel, _ := m["uri"].(string)
		if rel == "" {
			continue
		}
		var target string
		if strings.HasPrefix(strings.ToLower(rel), "file://") {
			target = fileURIToPath(rel)
		} else {
			target = filepath.Join(root, filepath.FromSlash(rel))
		}
		b64, _ := m["inlineData"].(string)
		if b64 == "" {
			continue
		}
		if raw, err := base64.StdEncoding.DecodeString(b64); err == nil {
			_ = os.MkdirAll(filepath.Dir(target), 0o755)
			_ = os.WriteFile(target, raw, 0o644)
		}
	}
}

func extractProjectFolderURIs(proj map[string]any) []string {
	var uris []string
	seen := map[string]bool{}
	add := func(u string) {
		u = strings.TrimSpace(u)
		if u != "" && !seen[u] {
			seen[u] = true
			uris = append(uris, u)
		}
	}
	scanResources := func(resWrap any) {
		rm, ok := resWrap.(map[string]any)
		if !ok {
			return
		}
		var items []any
		switch arr := rm["resources"].(type) {
		case []any:
			items = arr
		case []map[string]any:
			for _, m := range arr {
				items = append(items, m)
			}
		}
		for _, it := range items {
			im, ok := it.(map[string]any)
			if !ok {
				continue
			}
			if fu, _ := im["folderUri"].(string); fu != "" {
				add(fu)
			}
			if gf, ok := im["gitFolder"].(map[string]any); ok {
				if fu, _ := gf["folderUri"].(string); fu != "" {
					add(fu)
				}
			}
		}
	}
	scanResources(proj["projectResources"])
	if len(uris) == 0 {
		if envsWrap, ok := proj["environments"].(map[string]any); ok {
			var envs []any
			switch arr := envsWrap["environments"].(type) {
			case []any:
				envs = arr
			case []map[string]any:
				for _, m := range arr {
					envs = append(envs, m)
				}
			}
			for _, e := range envs {
				if em, ok := e.(map[string]any); ok {
					scanResources(em["resources"])
				}
			}
		}
	}
	return uris
}

func (s *Server) projectFolderURIsByID(projectID string) []string {
	if projectID == "" || s.rt == nil {
		return nil
	}
	s.rt.mu.RLock()
	defer s.rt.mu.RUnlock()
	for _, pr := range s.rt.projects {
		if pr["id"] == projectID {
			return extractProjectFolderURIs(pr)
		}
	}
	return nil
}

func normalizePathForProjectMatch(p string) string {
	p = strings.TrimSpace(p)
	if p == "" {
		return ""
	}
	if strings.HasPrefix(strings.ToLower(p), "file://") {
		p = fileURIToPath(p)
	}
	if abs, err := filepath.Abs(p); err == nil {
		p = abs
	}
	p = filepath.Clean(p)
	if runtime.GOOS == "windows" {
		p = strings.ToLower(p)
	}
	return p
}

func extractDefaultProjectEnvID(proj map[string]any) string {
	envsWrap, ok := proj["environments"].(map[string]any)
	if !ok {
		return ""
	}
	switch arr := envsWrap["environments"].(type) {
	case []any:
		for _, item := range arr {
			if em, ok := item.(map[string]any); ok {
				if id, _ := em["id"].(string); id != "" {
					return id
				}
			}
		}
	case []map[string]any:
		for _, em := range arr {
			if id, _ := em["id"].(string); id != "" {
				return id
			}
		}
	}
	return ""
}

// matchProjectByWorkspacePaths returns the (projectId, environmentId) whose configured
// folder matches any path in workspacePaths (exact cleaned path match).
func (s *Server) matchProjectByWorkspacePaths(workspacePaths []string) (string, string) {
	if s.rt == nil || len(workspacePaths) == 0 {
		return "", ""
	}
	want := make(map[string]bool, len(workspacePaths))
	for _, wp := range workspacePaths {
		if norm := normalizePathForProjectMatch(wp); norm != "" {
			want[norm] = true
		}
	}
	if len(want) == 0 {
		return "", ""
	}
	s.rt.mu.RLock()
	defer s.rt.mu.RUnlock()
	for _, pr := range s.rt.projects {
		pid, _ := pr["id"].(string)
		if pid == "" {
			continue
		}
		for _, u := range extractProjectFolderURIs(pr) {
			if want[normalizePathForProjectMatch(u)] {
				return pid, extractDefaultProjectEnvID(pr)
			}
		}
	}
	return "", ""
}

func cloneMapShallow(m map[string]any) map[string]any {
	out := make(map[string]any, len(m))
	for k, v := range m {
		out[k] = v
	}
	return out
}

func (s *Server) handleGetRepoInfosV2(ctx context.Context, w http.ResponseWriter, wp wireProtocol, reqMap map[string]any) {
	var dirs []string
	if rawList, ok := reqMap["repoUris"].([]any); ok {
		for _, item := range rawList {
			if u, ok := item.(string); ok && u != "" {
				if p := fileURIToPath(u); p != "" {
					dirs = append(dirs, p)
				}
			}
		}
	}
	if len(dirs) == 0 {
		if rawURI, _ := reqMap["workspaceUri"].(string); rawURI != "" {
			if p := fileURIToPath(rawURI); p != "" {
				dirs = append(dirs, p)
			}
		}
	}
	if len(dirs) == 0 {
		workDir := s.rt.opts.DefaultWorkDir
		if workDir == "" {
			workDir, _ = os.Getwd()
		}
		dirs = append(dirs, workDir)
	}

	repos := make([]map[string]any, 0, len(dirs))
	legacyInfos := make([]map[string]any, 0, len(dirs))
	for _, dir := range dirs {
		gctx, cancel := context.WithTimeout(ctx, 3*time.Second)
		branch := "main"
		if out, err := exec.CommandContext(gctx, "git", "-C", dir, "rev-parse", "--abbrev-ref", "HEAD").Output(); err == nil {
			if b := strings.TrimSpace(string(out)); b != "" {
				branch = b
			}
		}
		commit := ""
		if out, err := exec.CommandContext(gctx, "git", "-C", dir, "rev-parse", "--short", "HEAD").Output(); err == nil {
			commit = strings.TrimSpace(string(out))
		}
		dirty := false
		if out, err := exec.CommandContext(gctx, "git", "-C", dir, "status", "--porcelain").Output(); err == nil {
			dirty = len(strings.TrimSpace(string(out))) > 0
		}
		gitRoot := resolveGitRoot(gctx, dir)
		cancel()
		if gitRoot == "" {
			gitRoot = dir
		}
		repoURI := pathToFileURI(gitRoot)
		repoName := filepath.Base(gitRoot)
		repos = append(repos, map[string]any{
			"name":       repoName,
			"repoPath":   gitRoot,
			"repoUri":    repoURI,
			"headCommit": commit,
			"scmType":    "SCM_TYPE_GIT",
			"branches": []map[string]any{
				{
					"name":            branch,
					"isCurrentBranch": true,
					"worktreePath":    gitRoot,
				},
			},
		})
		legacyInfos = append(legacyInfos, map[string]any{
			"workspaceUri": pathToFileURI(dir),
			"gitRootUri":   repoURI,
			"currentRef":   branch,
			"targetBranch": branch,
			"headCommit":   commit,
			"isDirty":      dirty,
		})
	}
	writeUnaryJSON(w, wp, map[string]any{
		"repos":     repos,
		"repoInfos": legacyInfos,
	})
}

func (s *Server) handleWatchDirectoryV2(w http.ResponseWriter, r *http.Request, wp wireProtocol, reqMap map[string]any) {
	var watchPaths []string
	if rawList, ok := reqMap["uris"].([]any); ok {
		for _, item := range rawList {
			if u, ok := item.(string); ok && u != "" {
				if p := fileURIToPath(u); p != "" {
					watchPaths = append(watchPaths, p)
				}
			}
		}
	}
	if len(watchPaths) == 0 {
		for _, k := range []string{"uri", "path"} {
			if u, _ := reqMap[k].(string); u != "" {
				if p := fileURIToPath(u); p != "" {
					watchPaths = append(watchPaths, p)
					break
				}
			}
		}
	}
	if len(watchPaths) == 0 && s.rt.opts.DefaultWorkDir != "" {
		watchPaths = append(watchPaths, s.rt.opts.DefaultWorkDir)
	}

	sw := startStream(w, wp)
	snapshotAll := func() map[string]int64 {
		m := map[string]int64{}
		for _, target := range watchPaths {
			fi, err := os.Stat(target)
			if err != nil {
				continue
			}
			if !fi.IsDir() {
				m[target] = fi.ModTime().UnixNano() ^ fi.Size()
				continue
			}
			entries, err := os.ReadDir(target)
			if err != nil {
				continue
			}
			for _, e := range entries {
				if info, err := e.Info(); err == nil {
					full := filepath.Join(target, e.Name())
					m[full] = info.ModTime().UnixNano() ^ info.Size()
				}
			}
		}
		return m
	}

	prev := snapshotAll()
	_ = sw.sendJSON(map[string]any{"ready": true})
	ticker := time.NewTicker(400 * time.Millisecond)
	defer ticker.Stop()
	for {
		select {
		case <-r.Context().Done():
			sw.end()
			return
		case <-ticker.C:
			curr := snapshotAll()
			changedSet := map[string]bool{}
			for p, sig := range curr {
				if old, ok := prev[p]; !ok || old != sig {
					changedSet[pathToFileURI(p)] = true
				}
			}
			for p := range prev {
				if _, ok := curr[p]; !ok {
					changedSet[pathToFileURI(p)] = true
				}
			}
			prev = curr
			if len(changedSet) > 0 {
				changed := make([]string, 0, len(changedSet))
				for u := range changedSet {
					changed = append(changed, u)
				}
				sort.Strings(changed)
				if err := sw.sendJSON(map[string]any{"uri": changed}); err != nil {
					return
				}
			}
		}
	}
}

func normalizeWindowsPathFromURI(p string) string {
	if runtime.GOOS == "windows" && len(p) >= 3 && p[0] == '/' && p[2] == ':' {
		p = p[1:]
	}
	return filepath.FromSlash(p)
}

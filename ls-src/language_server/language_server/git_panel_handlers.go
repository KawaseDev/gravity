package language_server

import (
	"bytes"
	"context"
	"errors"
	"fmt"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"
	"sync"
	"time"

	"connectrpc.com/connect"
	"github.com/google/uuid"
	"google.golang.org/protobuf/proto"

	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	vcspb "lsrestored/gen/third_party/jetski/vcs_pb/vcs_go_proto"
	"lsrestored/language_server/githubdriver"
)

// gitWatchHub broadcasts instant wakeups to active WatchVersionControlState streams
// whenever a mutating Git RPC (stage/unstage/commit/discard/checkout/push) finishes.
type gitWatchHub struct {
	mu   sync.Mutex
	subs map[chan struct{}]struct{}
}

func newGitWatchHub() *gitWatchHub {
	return &gitWatchHub{subs: make(map[chan struct{}]struct{})}
}

func (h *gitWatchHub) subscribe() (<-chan struct{}, func()) {
	ch := make(chan struct{}, 4)
	h.mu.Lock()
	h.subs[ch] = struct{}{}
	h.mu.Unlock()
	return ch, func() {
		h.mu.Lock()
		delete(h.subs, ch)
		h.mu.Unlock()
	}
}

func (h *gitWatchHub) notify() {
	if h == nil {
		return
	}
	h.mu.Lock()
	defer h.mu.Unlock()
	for ch := range h.subs {
		select {
		case ch <- struct{}{}:
		default:
		}
	}
}

func (s *Server) notifyGitChanged() {
	if s.rt != nil && s.rt.gitWatch != nil {
		s.rt.gitWatch.notify()
	}
}

func runGit(ctx context.Context, dir string, args ...string) (string, string, error) {
	tctx, cancel := context.WithTimeout(ctx, 20*time.Second)
	defer cancel()
	fullArgs := append([]string{"-C", dir}, args...)
	cmd := exec.CommandContext(tctx, "git", fullArgs...)
	// Prevent git from hanging waiting for interactive terminal credentials.
	cmd.Env = append(os.Environ(), "GIT_TERMINAL_PROMPT=0")
	var stdout, stderr bytes.Buffer
	cmd.Stdout = &stdout
	cmd.Stderr = &stderr
	err := cmd.Run()
	return stdout.String(), stderr.String(), err
}

func runGitBytes(ctx context.Context, dir string, args ...string) ([]byte, string, error) {
	tctx, cancel := context.WithTimeout(ctx, 20*time.Second)
	defer cancel()
	fullArgs := append([]string{"-C", dir}, args...)
	cmd := exec.CommandContext(tctx, "git", fullArgs...)
	cmd.Env = append(os.Environ(), "GIT_TERMINAL_PROMPT=0")
	var stdout, stderr bytes.Buffer
	cmd.Stdout = &stdout
	cmd.Stderr = &stderr
	err := cmd.Run()
	return stdout.Bytes(), stderr.String(), err
}

func (s *Server) resolveGitWorkspaceRoot(ctx context.Context, workspaceURI, conversationID string) (string, error) {
	dir := fileURIToPath(workspaceURI)
	if dir == "" && conversationID != "" && s.rt != nil && s.rt.cascade != nil {
		if conv, ok := s.rt.cascade.GetConversation(conversationID); ok && len(conv.WorkspacePaths) > 0 {
			dir = conv.WorkspacePaths[0]
		}
	}
	if dir == "" && s.rt != nil && s.rt.opts.DefaultWorkDir != "" {
		dir = s.rt.opts.DefaultWorkDir
	}
	if dir == "" {
		return "", errors.New("workspace directory not specified")
	}
	if info, err := os.Stat(dir); err == nil && !info.IsDir() {
		dir = filepath.Dir(dir)
	}
	root := resolveGitRoot(ctx, dir)
	if root == "" {
		return "", fmt.Errorf("not a git repository: %s", dir)
	}
	return root, nil
}

func gitRelPath(repoRoot, uriOrPath string) string {
	p := fileURIToPath(uriOrPath)
	if p == "" {
		return ""
	}
	if filepath.IsAbs(p) {
		if rel, err := filepath.Rel(repoRoot, p); err == nil && !strings.HasPrefix(rel, "..") {
			return filepath.ToSlash(rel)
		}
	}
	return filepath.ToSlash(filepath.Clean(p))
}

func parseGitNumstatZ(raw []byte) map[string]*vcspb.VcsDiffStats {
	out := make(map[string]*vcspb.VcsDiffStats)
	if len(raw) == 0 {
		return out
	}
	parts := bytes.Split(raw, []byte{0})
	for i := 0; i < len(parts); i++ {
		rec := string(parts[i])
		if rec == "" {
			continue
		}
		fields := strings.SplitN(rec, "\t", 3)
		if len(fields) < 3 {
			continue
		}
		add, _ := strconv.Atoi(fields[0])
		del, _ := strconv.Atoi(fields[1])
		path := fields[2]
		if path == "" && i+2 < len(parts) {
			// Rename format in numstat -z: "add\tdel\t\0old\0new\0"
			path = string(parts[i+2])
			i += 2
		}
		path = filepath.ToSlash(strings.TrimSpace(path))
		if path != "" {
			out[path] = &vcspb.VcsDiffStats{
				Additions: int32(add),
				Deletions: int32(del),
			}
		}
	}
	return out
}

func gitStatusOp(code byte) vcspb.VcsFileChange_Operation {
	switch code {
	case 'A', '?':
		return vcspb.VcsFileChange_OPERATION_ADDED
	case 'M', 'T', 'U':
		return vcspb.VcsFileChange_OPERATION_MODIFIED
	case 'D':
		return vcspb.VcsFileChange_OPERATION_DELETED
	case 'R':
		return vcspb.VcsFileChange_OPERATION_RENAMED
	case 'C':
		return vcspb.VcsFileChange_OPERATION_COPIED
	default:
		return vcspb.VcsFileChange_OPERATION_UNKNOWN
	}
}

func countFileLines(path string) int32 {
	info, err := os.Stat(path)
	if err != nil || info.IsDir() || info.Size() > 2<<20 {
		return 0
	}
	b, err := os.ReadFile(path)
	if err != nil || len(b) == 0 || bytes.IndexByte(b, 0) >= 0 {
		return 0
	}
	n := bytes.Count(b, []byte{'\n'})
	if b[len(b)-1] != '\n' {
		n++
	}
	return int32(n)
}

func collectGitWorkspaceState(ctx context.Context, repoRoot string) *vcspb.VcsWorkspaceState {
	state := &vcspb.VcsWorkspaceState{
		VcsType:  vcspb.VcsType_VCS_TYPE_GIT,
		RepoPath: proto.String(repoRoot),
	}

	if out, _, err := runGit(ctx, repoRoot, "rev-parse", "--abbrev-ref", "HEAD"); err == nil {
		ref := strings.TrimSpace(out)
		if ref != "" {
			state.CurrentRef = proto.String(ref)
		}
	}
	headSHA := ""
	if out, _, err := runGit(ctx, repoRoot, "rev-parse", "HEAD"); err == nil {
		headSHA = strings.TrimSpace(out)
		if headSHA != "" {
			state.ActiveCommitId = proto.String(headSHA)
		}
	}
	if out, _, err := runGit(ctx, repoRoot, "rev-parse", "--abbrev-ref", "--symbolic-full-name", "@{u}"); err == nil {
		up := strings.TrimSpace(out)
		if up != "" {
			state.UpstreamBranch = proto.String(up)
			if ab, _, abErr := runGit(ctx, repoRoot, "rev-list", "--left-right", "--count", "HEAD...@{u}"); abErr == nil {
				parts := strings.Fields(ab)
				if len(parts) == 2 {
					ahead, _ := strconv.Atoi(parts[0])
					behind, _ := strconv.Atoi(parts[1])
					state.CommitsAhead = proto.Int32(int32(ahead))
					state.CommitsBehind = proto.Int32(int32(behind))
				}
			}
		}
	}
	if out, _, err := runGit(ctx, repoRoot, "remote"); err == nil {
		hasRemote := strings.TrimSpace(out) != ""
		state.HasPushRemote = proto.Bool(hasRemote)
	}

	// Determine target branch (origin/HEAD -> fallback main/master) and merge-base.
	targetBranch := ""
	if out, _, err := runGit(ctx, repoRoot, "symbolic-ref", "--short", "refs/remotes/origin/HEAD"); err == nil {
		targetBranch = strings.TrimSpace(out)
	} else {
		for _, cand := range []string{"origin/main", "origin/master", "main", "master"} {
			if _, _, rerr := runGit(ctx, repoRoot, "rev-parse", "--verify", "--quiet", cand); rerr == nil {
				targetBranch = cand
				break
			}
		}
	}
	if targetBranch != "" {
		state.TargetBranch = proto.String(targetBranch)
		if headSHA != "" {
			if mb, _, err := runGit(ctx, repoRoot, "merge-base", "HEAD", targetBranch); err == nil {
				mb = strings.TrimSpace(mb)
				if mb != "" {
					state.MergeBaseCommitId = proto.String(mb)
				}
			}
		}
	}

	// Collect per-file diff stats for working tree and index.
	wtRaw, _, _ := runGitBytes(ctx, repoRoot, "diff", "--numstat", "-z")
	wtStatsMap := parseGitNumstatZ(wtRaw)
	stRaw, _, _ := runGitBytes(ctx, repoRoot, "diff", "--cached", "--numstat", "-z")
	stStatsMap := parseGitNumstatZ(stRaw)

	// Parse `git status --porcelain=v1 -z -uall`.
	statusBytes, _, _ := runGitBytes(ctx, repoRoot, "status", "--porcelain=v1", "-z", "-uall")
	var conflicts []*vcspb.VcsConflictFile
	wtTotals := &vcspb.VcsDiffStats{}
	stTotals := &vcspb.VcsDiffStats{}

	tokens := bytes.Split(statusBytes, []byte{0})
	for i := 0; i < len(tokens); i++ {
		tok := tokens[i]
		if len(tok) < 4 {
			continue
		}
		x := tok[0]
		y := tok[1]
		rel := filepath.ToSlash(string(tok[3:]))
		var origRel string
		if (x == 'R' || x == 'C' || y == 'R' || y == 'C') && i+1 < len(tokens) {
			i++
			origRel = filepath.ToSlash(string(tokens[i]))
		}
		absPath := filepath.Join(repoRoot, filepath.FromSlash(rel))
		uri := pathToFileURI(absPath)

		isConflict := x == 'U' || y == 'U' || (x == 'A' && y == 'A') || (x == 'D' && y == 'D')
		if isConflict {
			conflicts = append(conflicts, &vcspb.VcsConflictFile{
				Path: rel,
				Uri:  uri,
			})
		}

		// Untracked file
		if x == '?' && y == '?' {
			lines := countFileLines(absPath)
			st := &vcspb.VcsDiffStats{Additions: lines}
			wtTotals.Additions += lines
			state.WorkingDirectoryChanges = append(state.WorkingDirectoryChanges, &vcspb.VcsFileChange{
				Uri:       uri,
				Operation: vcspb.VcsFileChange_OPERATION_ADDED,
				Stats:     st,
			})
			continue
		}

		// Staged change
		if x != ' ' && x != '?' {
			fc := &vcspb.VcsFileChange{
				Uri:       uri,
				Operation: gitStatusOp(x),
			}
			if origRel != "" {
				fc.OriginalUri = proto.String(pathToFileURI(filepath.Join(repoRoot, filepath.FromSlash(origRel))))
			}
			if st, ok := stStatsMap[rel]; ok {
				fc.Stats = st
				stTotals.Additions += st.Additions
				stTotals.Deletions += st.Deletions
			}
			state.StagedChanges = append(state.StagedChanges, fc)
		}

		// Unstaged working tree change
		if y != ' ' && y != '?' {
			fc := &vcspb.VcsFileChange{
				Uri:       uri,
				Operation: gitStatusOp(y),
			}
			if st, ok := wtStatsMap[rel]; ok {
				fc.Stats = st
				wtTotals.Additions += st.Additions
				wtTotals.Deletions += st.Deletions
			}
			state.WorkingDirectoryChanges = append(state.WorkingDirectoryChanges, fc)
		}
	}
	state.WorkingDirectoryStats = wtTotals
	state.StagedStats = stTotals

	if len(conflicts) > 0 {
		op := vcspb.VcsConflictState_OPERATION_MERGE
		gitDir := filepath.Join(repoRoot, ".git")
		if _, err := os.Stat(filepath.Join(gitDir, "rebase-merge")); err == nil {
			op = vcspb.VcsConflictState_OPERATION_REBASE
		} else if _, err := os.Stat(filepath.Join(gitDir, "rebase-apply")); err == nil {
			op = vcspb.VcsConflictState_OPERATION_REBASE
		} else if _, err := os.Stat(filepath.Join(gitDir, "CHERRY_PICK_HEAD")); err == nil {
			op = vcspb.VcsConflictState_OPERATION_CHERRY_PICK
		}
		state.ConflictState = &vcspb.VcsConflictState{
			InConflict: true,
			Operation:  op,
			Conflicts:  conflicts,
		}
	}

	// Branch changes relative to merge-base (if different from HEAD).
	if mb := state.GetMergeBaseCommitId(); mb != "" && headSHA != "" && mb != headSHA {
		branchTotals := &vcspb.VcsDiffStats{}
		brNumRaw, _, _ := runGitBytes(ctx, repoRoot, "diff", "--numstat", "-z", mb+"..HEAD")
		brStatsMap := parseGitNumstatZ(brNumRaw)
		if nsOut, _, err := runGit(ctx, repoRoot, "diff", "--name-status", "-M", mb+"..HEAD"); err == nil {
			for _, line := range strings.Split(nsOut, "\n") {
				line = strings.TrimSpace(line)
				if line == "" {
					continue
				}
				fc := parseNameStatusLine(repoRoot, line, brStatsMap)
				if fc != nil {
					state.BranchChanges = append(state.BranchChanges, fc)
					if fc.Stats != nil {
						branchTotals.Additions += fc.Stats.Additions
						branchTotals.Deletions += fc.Stats.Deletions
					}
				}
			}
		}
		state.BranchStats = branchTotals
	}

	// Recent commits log.
	if headSHA != "" {
		logOut, _, err := runGit(ctx, repoRoot, "log", "-n", "40", "--format=%H%x1f%P%x1f%an%x1f%ae%x1f%at%x1f%s%x1f%b%x1f%D%x1e")
		if err == nil && logOut != "" {
			for _, rec := range strings.Split(logOut, "\x1e") {
				rec = strings.TrimSpace(rec)
				if rec == "" {
					continue
				}
				parts := strings.Split(rec, "\x1f")
				if len(parts) < 8 {
					continue
				}
				sha := strings.TrimSpace(parts[0])
				if sha == "" {
					continue
				}
				var parents []string
				if ps := strings.TrimSpace(parts[1]); ps != "" {
					parents = strings.Fields(ps)
				}
				authorName := parts[2]
				authorEmail := parts[3]
				tsSec, _ := strconv.ParseInt(strings.TrimSpace(parts[4]), 10, 64)
				subject := strings.TrimSpace(parts[5])
				body := strings.TrimSpace(parts[6])
				refsRaw := strings.TrimSpace(parts[7])

				refs := &vcspb.VcsCommit_Refs{}
				if refsRaw != "" {
					for _, item := range strings.Split(refsRaw, ",") {
						item = strings.TrimSpace(item)
						if item == "" {
							continue
						}
						if strings.HasPrefix(item, "HEAD -> ") {
							item = strings.TrimPrefix(item, "HEAD -> ")
						}
						if item == "HEAD" {
							continue
						}
						if strings.HasPrefix(item, "tag: ") {
							refs.Tags = append(refs.Tags, strings.TrimPrefix(item, "tag: "))
						} else {
							refs.Branches = append(refs.Branches, item)
						}
					}
				}

				commit := &vcspb.VcsCommit{
					Id:        sha,
					ParentIds: parents,
					Author: &vcspb.VcsCommit_Author{
						Name:  authorName,
						Email: proto.String(authorEmail),
					},
					TimestampMs: tsSec * 1000,
					Message: &vcspb.VcsCommit_Message{
						Subject:     subject,
						Description: body,
					},
					Status: &vcspb.VcsCommit_Status{
						IsActive: sha == headSHA,
					},
					Refs: refs,
				}
				state.Commits = append(state.Commits, commit)
			}
		}
	}

	return state
}

func parseNameStatusLine(repoRoot, line string, statsMap map[string]*vcspb.VcsDiffStats) *vcspb.VcsFileChange {
	fields := strings.Split(line, "\t")
	if len(fields) < 2 {
		return nil
	}
	status := strings.TrimSpace(fields[0])
	if status == "" {
		return nil
	}
	op := gitStatusOp(status[0])
	rel := filepath.ToSlash(strings.TrimSpace(fields[1]))
	var origRel string
	if (status[0] == 'R' || status[0] == 'C') && len(fields) >= 3 {
		origRel = rel
		rel = filepath.ToSlash(strings.TrimSpace(fields[2]))
	}
	fc := &vcspb.VcsFileChange{
		Uri:       pathToFileURI(filepath.Join(repoRoot, filepath.FromSlash(rel))),
		Operation: op,
		Stats:     statsMap[rel],
	}
	if origRel != "" {
		fc.OriginalUri = proto.String(pathToFileURI(filepath.Join(repoRoot, filepath.FromSlash(origRel))))
	}
	return fc
}

func (s *Server) handleWatchVersionControlState(w http.ResponseWriter, r *http.Request, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.WatchVersionControlStateRequest, *lspb.WatchVersionControlStateRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	sw := startStream(w, wp)
	ctx := r.Context()

	repoRoot, rootErr := s.resolveGitWorkspaceRoot(ctx, req.GetWorkspaceUri(), req.GetConversationId())
	if rootErr != nil {
		_ = sw.sendProto(&lspb.WatchVersionControlStateResponse{
			State: &vcspb.VcsWorkspaceState{
				VcsType: vcspb.VcsType_VCS_TYPE_UNSPECIFIED,
			},
		})
		<-ctx.Done()
		sw.end()
		return
	}

	lastState := collectGitWorkspaceState(ctx, repoRoot)
	if err := sw.sendProto(&lspb.WatchVersionControlStateResponse{State: lastState}); err != nil {
		return
	}

	var wakeCh <-chan struct{}
	var unsub func()
	if s.rt != nil && s.rt.gitWatch != nil {
		wakeCh, unsub = s.rt.gitWatch.subscribe()
		defer unsub()
	}

	ticker := time.NewTicker(2 * time.Second)
	defer ticker.Stop()

	for {
		select {
		case <-ctx.Done():
			sw.end()
			return
		case <-wakeCh:
			next := collectGitWorkspaceState(ctx, repoRoot)
			if !proto.Equal(lastState, next) {
				lastState = next
				if err := sw.sendProto(&lspb.WatchVersionControlStateResponse{State: next}); err != nil {
					return
				}
			}
		case <-ticker.C:
			next := collectGitWorkspaceState(ctx, repoRoot)
			if !proto.Equal(lastState, next) {
				lastState = next
				if err := sw.sendProto(&lspb.WatchVersionControlStateResponse{State: next}); err != nil {
					return
				}
			}
		}
	}
}

func (s *Server) handleGetVersionControlFileContent(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetVersionControlFileContentRequest, *lspb.GetVersionControlFileContentRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	filePath := fileURIToPath(req.GetUri())
	if filePath == "" {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, errors.New("uri is required")))
		return
	}
	repoRoot, err := s.resolveGitWorkspaceRoot(ctx, req.GetUri(), req.GetConversationId())
	if err != nil {
		writeUnaryProto(w, wp, &lspb.GetVersionControlFileContentResponse{})
		return
	}
	rel := gitRelPath(repoRoot, filePath)
	var revSpec string
	switch src := req.Source.(type) {
	case *lspb.GetVersionControlFileContentRequest_Staged:
		if src.Staged {
			revSpec = ":" + rel
		} else {
			revSpec = "HEAD:" + rel
		}
	case *lspb.GetVersionControlFileContentRequest_CommitId:
		cid := strings.TrimSpace(src.CommitId)
		if cid == "" {
			cid = "HEAD"
		}
		revSpec = cid + ":" + rel
	default:
		revSpec = "HEAD:" + rel
	}

	content, _, gitErr := runGitBytes(ctx, repoRoot, "show", revSpec)
	if gitErr != nil {
		// Newly added or absent file in that revision -> return empty bytes cleanly.
		content = nil
	}
	writeUnaryProto(w, wp, &lspb.GetVersionControlFileContentResponse{
		Content: content,
	})
}

func (s *Server) handleGetCommitDetails(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetCommitDetailsRequest, *lspb.GetCommitDetailsRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	repoRoot, err := s.resolveGitWorkspaceRoot(ctx, req.GetWorkspaceUri(), "")
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeFailedPrecondition, err))
		return
	}
	cid := strings.TrimSpace(req.GetCommitId())
	if cid == "" {
		cid = "HEAD"
	}

	var parents []string
	if pOut, _, err := runGit(ctx, repoRoot, "show", "--format=%P", "--no-patch", cid); err == nil {
		parents = strings.Fields(strings.TrimSpace(pOut))
	}

	numRaw, _, _ := runGitBytes(ctx, repoRoot, "diff-tree", "--no-commit-id", "--numstat", "-z", "-r", "-M", "--root", cid)
	statsMap := parseGitNumstatZ(numRaw)

	nsOut, stderr, err := runGit(ctx, repoRoot, "diff-tree", "--no-commit-id", "--name-status", "-r", "-M", "--root", cid)
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, fmt.Errorf("git diff-tree %s: %s", cid, strings.TrimSpace(stderr))))
		return
	}

	totals := &vcspb.VcsDiffStats{}
	var files []*vcspb.VcsFileChange
	for _, line := range strings.Split(nsOut, "\n") {
		line = strings.TrimSpace(line)
		if line == "" {
			continue
		}
		if fc := parseNameStatusLine(repoRoot, line, statsMap); fc != nil {
			files = append(files, fc)
			if fc.Stats != nil {
				totals.Additions += fc.Stats.Additions
				totals.Deletions += fc.Stats.Deletions
			}
		}
	}

	writeUnaryProto(w, wp, &lspb.GetCommitDetailsResponse{
		ChangedFiles:    files,
		ParentCommitIds: parents,
		Stats:           totals,
	})
}

func (s *Server) handleGitStage(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GitStageRequest, *lspb.GitStageRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	repoRoot, err := s.resolveGitWorkspaceRoot(ctx, req.GetWorkspaceUri(), req.GetConversationId())
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeFailedPrecondition, err))
		return
	}
	args := []string{"add"}
	if len(req.GetUris()) == 0 {
		args = append(args, "-A")
	} else {
		args = append(args, "--")
		for _, u := range req.GetUris() {
			if rel := gitRelPath(repoRoot, u); rel != "" {
				args = append(args, rel)
			}
		}
	}
	if _, stderr, err := runGit(ctx, repoRoot, args...); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, fmt.Errorf("git add: %s", strings.TrimSpace(stderr))))
		return
	}
	s.notifyGitChanged()
	writeUnaryProto(w, wp, &lspb.GitStageResponse{})
}

func (s *Server) handleGitUnstage(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GitUnstageRequest, *lspb.GitUnstageRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	repoRoot, err := s.resolveGitWorkspaceRoot(ctx, req.GetWorkspaceUri(), req.GetConversationId())
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeFailedPrecondition, err))
		return
	}
	_, _, headErr := runGit(ctx, repoRoot, "rev-parse", "--verify", "--quiet", "HEAD")
	var rels []string
	for _, u := range req.GetUris() {
		if rel := gitRelPath(repoRoot, u); rel != "" {
			rels = append(rels, rel)
		}
	}
	var args []string
	if headErr != nil {
		// Unborn repository (no commits yet): unstage via rm --cached.
		args = []string{"rm", "--cached", "-r", "--ignore-unmatch", "--"}
		if len(rels) == 0 {
			args = append(args, ".")
		} else {
			args = append(args, rels...)
		}
	} else {
		args = []string{"reset", "HEAD"}
		if len(rels) > 0 {
			args = append(args, "--")
			args = append(args, rels...)
		}
	}
	if _, stderr, err := runGit(ctx, repoRoot, args...); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, fmt.Errorf("git unstage: %s", strings.TrimSpace(stderr))))
		return
	}
	s.notifyGitChanged()
	writeUnaryProto(w, wp, &lspb.GitUnstageResponse{})
}

func (s *Server) handleGitCommit(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GitCommitRequest, *lspb.GitCommitRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	repoRoot, err := s.resolveGitWorkspaceRoot(ctx, req.GetWorkspaceUri(), req.GetConversationId())
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeFailedPrecondition, err))
		return
	}
	msg := strings.TrimSpace(req.GetMessage())
	if msg == "" && !req.GetAmend() {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, errors.New("commit message cannot be empty")))
		return
	}
	args := []string{"commit"}
	if req.GetAmend() {
		args = append(args, "--amend")
		if msg == "" {
			args = append(args, "--no-edit")
		}
	}
	if msg != "" {
		args = append(args, "-m", msg)
	}
	if _, stderr, err := runGit(ctx, repoRoot, args...); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, fmt.Errorf("git commit: %s", strings.TrimSpace(stderr))))
		return
	}
	var commitID *string
	if out, _, err := runGit(ctx, repoRoot, "rev-parse", "HEAD"); err == nil {
		sha := strings.TrimSpace(out)
		if sha != "" {
			commitID = proto.String(sha)
		}
	}
	s.notifyGitChanged()
	writeUnaryProto(w, wp, &lspb.GitCommitResponse{CommitId: commitID})
}

var prURLRegexp = regexp.MustCompile(`https?://[^\s]+(?:/pull/|/merge_requests/|/compare/)[^\s]*`)

func (s *Server) handleGitPush(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GitPushRequest, *lspb.GitPushRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	repoRoot, err := s.resolveGitWorkspaceRoot(ctx, req.GetWorkspaceUri(), req.GetConversationId())
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeFailedPrecondition, err))
		return
	}
	stdout, stderr, pushErr := runGit(ctx, repoRoot, "push")
	pushMode := "default"
	if pushErr != nil && strings.Contains(stderr, "no upstream branch") {
		stdout, stderr, pushErr = runGit(ctx, repoRoot, "push", "-u", "origin", "HEAD")
		pushMode = "set_upstream"
	}
	if pushErr != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, fmt.Errorf("git push: %s", strings.TrimSpace(stderr))))
		return
	}
	combined := stdout + "\n" + stderr
	reviewURL := prURLRegexp.FindString(combined)

	remoteURL, _, _ := runGit(ctx, repoRoot, "remote", "get-url", "origin")
	remoteURL = strings.TrimSpace(remoteURL)
	remoteKind := "git"
	if strings.Contains(strings.ToLower(remoteURL), "github.com") {
		remoteKind = "github"
	} else if strings.Contains(strings.ToLower(remoteURL), "gitlab") {
		remoteKind = "gitlab"
	}
	transport := "https"
	if strings.HasPrefix(remoteURL, "git@") || strings.HasPrefix(remoteURL, "ssh://") {
		transport = "ssh"
	}

	s.notifyGitChanged()
	writeUnaryProto(w, wp, &lspb.GitPushResponse{
		ReviewUrl:  reviewURL,
		RemoteKind: remoteKind,
		Transport:  transport,
		PushMode:   pushMode,
	})
}

func (s *Server) discardGitFiles(ctx context.Context, repoRoot string, uris []string, unstagedOnly bool) error {
	_, _, headErr := runGit(ctx, repoRoot, "rev-parse", "--verify", "--quiet", "HEAD")
	hasHead := headErr == nil

	if len(uris) == 0 {
		if unstagedOnly {
			_, _, _ = runGit(ctx, repoRoot, "checkout", "--", ".")
		} else if hasHead {
			_, _, _ = runGit(ctx, repoRoot, "checkout", "HEAD", "--", ".")
		}
		_, _, _ = runGit(ctx, repoRoot, "clean", "-fd")
		return nil
	}

	for _, u := range uris {
		rel := gitRelPath(repoRoot, u)
		if rel == "" {
			continue
		}
		_, _, trackedErr := runGit(ctx, repoRoot, "ls-files", "--error-unmatch", "--", rel)
		if trackedErr != nil {
			// Untracked file: delete from disk.
			_ = os.RemoveAll(filepath.Join(repoRoot, filepath.FromSlash(rel)))
			continue
		}
		if unstagedOnly || !hasHead {
			if _, stderr, err := runGit(ctx, repoRoot, "checkout", "--", rel); err != nil && hasHead {
				return fmt.Errorf("git checkout -- %s: %s", rel, strings.TrimSpace(stderr))
			}
		} else {
			if _, stderr, err := runGit(ctx, repoRoot, "checkout", "HEAD", "--", rel); err != nil {
				// File may be staged-added (not in HEAD): unstage and delete.
				_, _, _ = runGit(ctx, repoRoot, "rm", "-f", "--", rel)
				_ = os.RemoveAll(filepath.Join(repoRoot, filepath.FromSlash(rel)))
				_ = stderr
			}
		}
	}
	return nil
}

func (s *Server) handleGitDiscard(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GitDiscardRequest, *lspb.GitDiscardRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	repoRoot, err := s.resolveGitWorkspaceRoot(ctx, req.GetWorkspaceUri(), req.GetConversationId())
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeFailedPrecondition, err))
		return
	}
	if err := s.discardGitFiles(ctx, repoRoot, req.GetUris(), req.GetUnstagedOnly()); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
		return
	}
	s.notifyGitChanged()
	writeUnaryProto(w, wp, &lspb.GitDiscardResponse{})
}

func (s *Server) handleDiscardFileChanges(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.DiscardFileChangesRequest, *lspb.DiscardFileChangesRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	repoRoot, err := s.resolveGitWorkspaceRoot(ctx, req.GetWorkspaceUri(), "")
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeFailedPrecondition, err))
		return
	}
	if err := s.discardGitFiles(ctx, repoRoot, req.GetUris(), false); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
		return
	}
	s.notifyGitChanged()
	writeUnaryProto(w, wp, &lspb.DiscardFileChangesResponse{})
}

func (s *Server) createGitWorktree(ctx context.Context, repoURIOrPath, baseBranch, wtName string) (string, string, error) {
	repoRoot, err := s.resolveGitWorkspaceRoot(ctx, repoURIOrPath, "")
	if err != nil {
		return "", "", err
	}
	name := strings.TrimSpace(wtName)
	if name == "" {
		name = "wt-" + uuid.NewString()[:8]
	}
	safeName := regexp.MustCompile(`[^a-zA-Z0-9._-]+`).ReplaceAllString(name, "-")
	safeName = strings.Trim(safeName, "-")
	if safeName == "" {
		safeName = "wt-" + uuid.NewString()[:8]
	}
	baseRoot := filepath.Join(os.TempDir(), "antigravity-worktrees")
	if s.rt != nil && s.rt.resolvedAppDataDir != "" {
		baseRoot = filepath.Join(s.rt.resolvedAppDataDir, "worktrees")
	}
	wtDir := filepath.Join(baseRoot, filepath.Base(repoRoot), safeName)
	if err := os.MkdirAll(filepath.Dir(wtDir), 0o755); err != nil {
		return "", "", err
	}

	branchName := "antigravity/" + safeName
	args := []string{"worktree", "add", "-b", branchName, wtDir}
	if strings.TrimSpace(baseBranch) != "" {
		args = append(args, strings.TrimSpace(baseBranch))
	}
	if _, stderr, err := runGit(ctx, repoRoot, args...); err != nil {
		// Retry detached if branch already exists.
		detArgs := []string{"worktree", "add", "--detach", wtDir}
		if strings.TrimSpace(baseBranch) != "" {
			detArgs = append(detArgs, strings.TrimSpace(baseBranch))
		}
		if _, stderr2, err2 := runGit(ctx, repoRoot, detArgs...); err2 != nil {
			return "", "", fmt.Errorf("git worktree add failed: %s / %s", strings.TrimSpace(stderr), strings.TrimSpace(stderr2))
		}
	}
	s.notifyGitChanged()
	return pathToFileURI(wtDir), safeName, nil
}

func (s *Server) handleCreateWorktree(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.CreateWorktreeRequest, *lspb.CreateWorktreeRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	repoLoc := req.GetRepoUri()
	if repoLoc == "" {
		repoLoc = req.GetRepoPath()
	}
	wtURI, wtName, err := s.createGitWorktree(ctx, repoLoc, req.GetBaseBranchName(), req.GetWorktreeName())
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
		return
	}
	writeUnaryProto(w, wp, &lspb.CreateWorktreeResponse{
		WorktreeDirUri: wtURI,
		WorktreeName:   wtName,
	})
}

func (s *Server) handleCheckoutCommit(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.CheckoutCommitRequest, *lspb.CheckoutCommitRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	repoRoot, err := s.resolveGitWorkspaceRoot(ctx, req.GetWorkspaceUri(), "")
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeFailedPrecondition, err))
		return
	}
	cid := strings.TrimSpace(req.GetCommitId())
	if cid == "" {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, errors.New("commit_id is required")))
		return
	}
	if _, stderr, err := runGit(ctx, repoRoot, "checkout", cid); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, fmt.Errorf("git checkout %s: %s", cid, strings.TrimSpace(stderr))))
		return
	}
	s.notifyGitChanged()
	writeUnaryProto(w, wp, &lspb.CheckoutCommitResponse{})
}

func (s *Server) handleCloneGitHubRepo(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.CloneGitHubRepoRequest, *lspb.CloneGitHubRepoRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	slug := strings.TrimSpace(req.GetRepoSlug())
	if slug == "" {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, errors.New("repo_slug is required")))
		return
	}
	cloneURL := slug
	if !strings.HasPrefix(slug, "http://") && !strings.HasPrefix(slug, "https://") && !strings.HasPrefix(slug, "git@") {
		cloneURL = "https://github.com/" + strings.TrimPrefix(slug, "/")
		if !strings.HasSuffix(cloneURL, ".git") {
			cloneURL += ".git"
		}
	}
	parentDir := fileURIToPath(req.GetParentDirUri())
	if parentDir == "" {
		home, _ := os.UserHomeDir()
		parentDir = filepath.Join(home, "Documents")
	}
	if err := os.MkdirAll(parentDir, 0o755); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
		return
	}
	repoName := strings.TrimSuffix(filepath.Base(strings.TrimSuffix(cloneURL, "/")), ".git")
	if repoName == "" || repoName == "." {
		repoName = "repo-" + uuid.NewString()[:6]
	}
	targetDir := filepath.Join(parentDir, repoName)

	tctx, cancel := context.WithTimeout(ctx, 2*time.Minute)
	defer cancel()
	cmd := exec.CommandContext(tctx, "git", "clone", cloneURL, targetDir)
	cmd.Env = append(os.Environ(), "GIT_TERMINAL_PROMPT=0")
	var stderr bytes.Buffer
	cmd.Stderr = &stderr
	if err := cmd.Run(); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, fmt.Errorf("git clone: %s", strings.TrimSpace(stderr.String()))))
		return
	}
	writeUnaryProto(w, wp, &lspb.CloneGitHubRepoResponse{
		FolderUri: pathToFileURI(targetDir),
	})
}

// handleGetGitHubPullRequests delegates PR lookup to the restored githubdriver
// (allowlisted hosts, env + sanitized `gh auth token` credentials, batched GraphQL,
// per-fingerprint caching, and rate-limit/auth-rejection backoff), matching official
// (*Server).GetGitHubPullRequests (@0x143a70d00) and gitHubPullRequestStatusProto (@0x143a71b20).
func (s *Server) handleGetGitHubPullRequests(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetGitHubPullRequestsRequest, *lspb.GetGitHubPullRequestsRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	rawRefs := creq.Msg.GetPullRequests()
	if len(rawRefs) == 0 {
		writeUnaryProto(w, wp, &lspb.GetGitHubPullRequestsResponse{})
		return
	}
	if len(rawRefs) > 25 {
		rawRefs = rawRefs[:25]
	}

	refs := make([]githubdriver.PullRequestRef, len(rawRefs))
	for i, r := range rawRefs {
		if r == nil {
			continue
		}
		host := strings.TrimSpace(r.GetHost())
		if host == "" {
			host = "github.com"
		}
		refs[i] = githubdriver.PullRequestRef{
			Host:   host,
			Owner:  r.GetOwner(),
			Repo:   r.GetRepo(),
			Number: r.GetNumber(),
		}
	}

	fetched, err := githubdriver.FetchPullRequests(ctx, refs)
	if err != nil {
		code := connect.CodeInternal
		if errors.Is(err, context.Canceled) {
			code = connect.CodeCanceled
		} else if errors.Is(err, context.DeadlineExceeded) {
			code = connect.CodeDeadlineExceeded
		}
		writeUnaryError(w, wp, connect.NewError(code, err))
		return
	}

	statuses := make([]*lspb.GitHubPullRequestStatus, 0, len(fetched))
	for _, st := range fetched {
		statuses = append(statuses, gitHubPullRequestStatusProto(st))
	}
	writeUnaryProto(w, wp, &lspb.GetGitHubPullRequestsResponse{
		Statuses: statuses,
	})
}

func gitHubPullRequestStatusProto(st githubdriver.PullRequestStatus) *lspb.GitHubPullRequestStatus {
	var pbState lspb.GitHubPullRequestState
	switch st.State {
	case githubdriver.PullRequestStateOpen:
		pbState = lspb.GitHubPullRequestState_GITHUB_PULL_REQUEST_STATE_OPEN
	case githubdriver.PullRequestStateDraft:
		pbState = lspb.GitHubPullRequestState_GITHUB_PULL_REQUEST_STATE_DRAFT
	case githubdriver.PullRequestStateMerged:
		pbState = lspb.GitHubPullRequestState_GITHUB_PULL_REQUEST_STATE_MERGED
	case githubdriver.PullRequestStateClosed:
		pbState = lspb.GitHubPullRequestState_GITHUB_PULL_REQUEST_STATE_CLOSED
	default:
		pbState = lspb.GitHubPullRequestState_GITHUB_PULL_REQUEST_STATE_UNSPECIFIED
	}

	return &lspb.GitHubPullRequestStatus{
		Ref: &lspb.GitHubPullRequestRef{
			Host:   st.Ref.Host,
			Owner:  st.Ref.Owner,
			Repo:   st.Ref.Repo,
			Number: st.Ref.Number,
		},
		Url:         st.URL,
		Title:       st.Title,
		State:       pbState,
		AuthorLogin: st.AuthorLogin,
		HeadRefName: st.HeadRefName,
		BaseRefName: st.BaseRefName,
		Body:        st.Body,
		Error:       gitHubPullRequestErrorProto(st.Error),
	}
}

func gitHubPullRequestErrorProto(e *githubdriver.PullRequestError) *lspb.GitHubPullRequestError {
	if e == nil {
		return nil
	}
	var pbCode lspb.GitHubPullRequestErrorCode
	switch e.Code {
	case githubdriver.ErrorCodeNotSignedIn:
		pbCode = lspb.GitHubPullRequestErrorCode_GITHUB_PULL_REQUEST_ERROR_CODE_NOT_SIGNED_IN
	case githubdriver.ErrorCodeCorpAuthRequired:
		pbCode = lspb.GitHubPullRequestErrorCode_GITHUB_PULL_REQUEST_ERROR_CODE_CORP_AUTH_REQUIRED
	case githubdriver.ErrorCodeNotFound:
		pbCode = lspb.GitHubPullRequestErrorCode_GITHUB_PULL_REQUEST_ERROR_CODE_NOT_FOUND
	case githubdriver.ErrorCodeRateLimited:
		pbCode = lspb.GitHubPullRequestErrorCode_GITHUB_PULL_REQUEST_ERROR_CODE_RATE_LIMITED
	case githubdriver.ErrorCodeHostNotAllowed:
		pbCode = lspb.GitHubPullRequestErrorCode_GITHUB_PULL_REQUEST_ERROR_CODE_HOST_NOT_ALLOWED
	case githubdriver.ErrorCodeUnsupported:
		pbCode = lspb.GitHubPullRequestErrorCode_GITHUB_PULL_REQUEST_ERROR_CODE_UNSUPPORTED
	case githubdriver.ErrorCodeFailed:
		pbCode = lspb.GitHubPullRequestErrorCode_GITHUB_PULL_REQUEST_ERROR_CODE_FAILED
	default:
		pbCode = lspb.GitHubPullRequestErrorCode_GITHUB_PULL_REQUEST_ERROR_CODE_UNSPECIFIED
	}

	var pbRemedy lspb.GitHubAuthRemedy
	switch e.Remedy {
	case githubdriver.AuthRemedyRunGHAuthLogin:
		pbRemedy = lspb.GitHubAuthRemedy_GITHUB_AUTH_REMEDY_RUN_GH_AUTH_LOGIN
	case githubdriver.AuthRemedyFixGHToken:
		pbRemedy = lspb.GitHubAuthRemedy_GITHUB_AUTH_REMEDY_FIX_GH_TOKEN
	case githubdriver.AuthRemedyConnectGitHubPlugin:
		pbRemedy = lspb.GitHubAuthRemedy_GITHUB_AUTH_REMEDY_CONNECT_GITHUB_PLUGIN
	case githubdriver.AuthRemedyGrantAppRepoAccess:
		pbRemedy = lspb.GitHubAuthRemedy_GITHUB_AUTH_REMEDY_GRANT_APP_REPO_ACCESS
	default:
		pbRemedy = lspb.GitHubAuthRemedy_GITHUB_AUTH_REMEDY_UNSPECIFIED
	}

	return &lspb.GitHubPullRequestError{
		Code:              pbCode,
		Message:           e.Message,
		RetryAfterSeconds: e.RetryAfterSeconds,
		Remedy:            pbRemedy,
		ActionUrl:         e.ActionURL,
	}
}

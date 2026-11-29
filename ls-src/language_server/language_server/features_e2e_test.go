package language_server

import (
	"bytes"
	"context"
	"encoding/binary"
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strings"
	"sync/atomic"
	"testing"
	"time"

	"google.golang.org/protobuf/proto"
	"google.golang.org/protobuf/types/known/timestamppb"

	"lsrestored/cortex/chatconverters"
	"lsrestored/cortex/localtools"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	jetskicortexpb "lsrestored/gen/third_party/jetski/jetski_cortex_pb/jetski_cortex_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	vcspb "lsrestored/gen/third_party/jetski/vcs_pb/vcs_go_proto"
)

func startFeatureTestServer(t *testing.T, workDir string) (*Server, string, string) {
	t.Helper()
	tmp := t.TempDir()
	csrf := "test-csrf-features"
	cfg := &LanguageServerConfig{
		Standalone:       true,
		DisableTelemetry: true,
		CsrfToken:        csrf,
		GeminiDir:        filepath.Join(tmp, ".gemini"),
		AppDataDir:       filepath.Join(tmp, ".gemini", "antigravity"),
		ConfigDir:        filepath.Join(tmp, ".gemini", "config"),
		TokenFilePath:    filepath.Join(tmp, ".gemini", "nonexistent-token"),
	}
	srv, err := StartServer(context.Background(), cfg, ServeOptions{
		DefaultWorkDir: workDir,
	})
	if err != nil {
		t.Fatalf("StartServer: %v", err)
	}
	t.Cleanup(func() { _ = srv.Close() })
	return srv, "http://" + srv.HTTPAddr(), csrf
}

func callProtoEndpoint[RespT any, PResp interface {
	*RespT
	proto.Message
}](t *testing.T, baseURL, csrf, method string, req proto.Message) PResp {
	t.Helper()
	var body []byte
	var err error
	if req != nil {
		body, err = pjsonMarshal.Marshal(req)
		if err != nil {
			t.Fatalf("marshal %s: %v", method, err)
		}
	} else {
		body = []byte("{}")
	}
	hreq, err := http.NewRequest(http.MethodPost, baseURL+"/exa.language_server_pb.LanguageServerService/"+method, bytes.NewReader(body))
	if err != nil {
		t.Fatalf("new req %s: %v", method, err)
	}
	hreq.Header.Set("Content-Type", "application/json")
	hreq.Header.Set("X-Codeium-Csrf-Token", csrf)
	resp, err := http.DefaultClient.Do(hreq)
	if err != nil {
		t.Fatalf("do %s: %v", method, err)
	}
	defer resp.Body.Close()
	raw, _ := io.ReadAll(resp.Body)
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("%s HTTP %d: %s", method, resp.StatusCode, string(raw))
	}
	out := PResp(new(RespT))
	if len(bytes.TrimSpace(raw)) > 0 {
		if err := pjsonUnmarshal.Unmarshal(raw, out); err != nil {
			t.Fatalf("unmarshal %s response (%s): %v", method, string(raw), err)
		}
	}
	return out
}

func readFirstConnectStreamFrame[RespT any, PResp interface {
	*RespT
	proto.Message
}](t *testing.T, baseURL, csrf, method string, req proto.Message) PResp {
	t.Helper()
	ctx, cancel := context.WithTimeout(context.Background(), 6*time.Second)
	defer cancel()
	payload, _ := pjsonMarshal.Marshal(req)
	framed := encodeEnvelope(payload, 0x00)
	hreq, _ := http.NewRequestWithContext(ctx, http.MethodPost, baseURL+"/exa.language_server_pb.LanguageServerService/"+method, bytes.NewReader(framed))
	hreq.Header.Set("Content-Type", "application/connect+json")
	hreq.Header.Set("X-Codeium-Csrf-Token", csrf)
	resp, err := http.DefaultClient.Do(hreq)
	if err != nil {
		t.Fatalf("stream %s: %v", method, err)
	}
	defer resp.Body.Close()
	var hdr [5]byte
	if _, err := io.ReadFull(resp.Body, hdr[:]); err != nil {
		t.Fatalf("stream %s header: %v", method, err)
	}
	n := binary.BigEndian.Uint32(hdr[1:5])
	buf := make([]byte, n)
	if _, err := io.ReadFull(resp.Body, buf); err != nil {
		t.Fatalf("stream %s body: %v", method, err)
	}
	out := PResp(new(RespT))
	if err := pjsonUnmarshal.Unmarshal(buf, out); err != nil {
		t.Fatalf("stream %s unmarshal (%s): %v", method, string(buf), err)
	}
	return out
}

// 1. Undo-to-here, Annotations, Fork, SearchConversations, Export, Trajectory/Turn Diffs
func TestFeatures_UndoAnnotationsSearchForkDiffs(t *testing.T) {
	ws := t.TempDir()
	existingFile := filepath.Join(ws, "existing.txt")
	newFile := filepath.Join(ws, "created.txt")
	if err := os.WriteFile(existingFile, []byte("line1\nline2\n"), 0o644); err != nil {
		t.Fatal(err)
	}

	srv, baseURL, csrf := startFeatureTestServer(t, ws)
	conv, err := srv.CascadeManager().StartCascade(
		"undo-conv-1",
		cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_JETBOX,
		[]string{pathToFileURI(ws)},
	)
	if err != nil {
		t.Fatal(err)
	}

	// Simulate Turn 0 (no file edits) and Turn 1 (edits existing.txt + creates created.txt).
	if err := os.WriteFile(existingFile, []byte("line1\nEDITED\nline3\n"), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(newFile, []byte("brand new content\n"), 0o644); err != nil {
		t.Fatal(err)
	}

	now := time.Now()
	conv.Summary = "Refactor authentication tokens"
	conv.Turns = append(conv.Turns,
		struct {
			Index          int    `json:"index"`
			StartStepIndex int    `json:"startStepIndex"`
			StartTime      string `json:"startTime"`
		}{0, 0, now.Format(time.RFC3339)},
		struct {
			Index          int    `json:"index"`
			StartStepIndex int    `json:"startStepIndex"`
			StartTime      string `json:"startTime"`
		}{1, 2, now.Format(time.RFC3339)},
	)
	conv.Steps = []chatconverters.TrajectoryStep{
		{Index: 0, Kind: chatconverters.StepUserInput, CreatedAt: now, UserText: "Initial greeting"},
		{Index: 1, Kind: chatconverters.StepPlannerResponse, CreatedAt: now, ResponseText: "Hello! Ready to help."},
		{Index: 2, Kind: chatconverters.StepUserInput, CreatedAt: now, UserText: "Please update existing.txt and create created.txt"},
		{
			Index: 3, Kind: chatconverters.StepToolResult, CreatedAt: now, CompletedAt: now,
			ToolName: "edit_file",
			ToolDiff: &localtools.FileDiff{Path: existingFile, OldText: "line1\nline2\n", NewText: "line1\nEDITED\nline3\n", Created: false},
		},
		{
			Index: 4, Kind: chatconverters.StepToolResult, CreatedAt: now, CompletedAt: now,
			ToolName: "write_file",
			ToolDiff: &localtools.FileDiff{Path: newFile, OldText: "", NewText: "brand new content\n", Created: true},
		},
		{Index: 5, Kind: chatconverters.StepPlannerResponse, CreatedAt: now, ResponseText: "Done updating both files with unique-token-xyz."},
	}

	// Test GetTrajectoryFileDiffs + GetTurnDiff
	trajDiffs := callProtoEndpoint[lspb.GetTrajectoryFileDiffsResponse](t, baseURL, csrf, "GetTrajectoryFileDiffs", &lspb.GetTrajectoryFileDiffsRequest{
		ConversationId: "undo-conv-1",
	})
	if len(trajDiffs.GetDiffs()) != 2 {
		t.Fatalf("expected 2 trajectory file diffs, got %d", len(trajDiffs.GetDiffs()))
	}
	turnDiff := callProtoEndpoint[lspb.GetTurnDiffResponse](t, baseURL, csrf, "GetTurnDiff", &lspb.GetTurnDiffRequest{
		ConversationId: "undo-conv-1",
		StepIndex:      4,
	})
	if len(turnDiff.GetFileDiffs()) != 2 || turnDiff.GetTotalAdditions() <= 0 || turnDiff.GetTurnStartIndex() != 2 {
		t.Fatalf("unexpected GetTurnDiff: %+v", turnDiff)
	}

	// Test UpdateConversationAnnotations (pinned, starred, tags, lastUserViewTime)
	viewTS := timestamppb.Now()
	callProtoEndpoint[lspb.UpdateConversationAnnotationsResponse](t, baseURL, csrf, "UpdateConversationAnnotations", &lspb.UpdateConversationAnnotationsRequest{
		CascadeIds:       []string{"undo-conv-1"},
		MergeAnnotations: true,
		Annotations: &jetskicortexpb.ConversationAnnotations{
			Pinned:           proto.Bool(true),
			Starred:          proto.Bool(true),
			Tags:             []string{"auth", "backend"},
			LastUserViewTime: viewTS,
		},
	})
	summaries := srv.CascadeManager().GetAllSummaries()
	sMap := summaries["undo-conv-1"].(map[string]any)
	annMap := sMap["annotations"].(map[string]any)
	if annMap["pinned"] != true || annMap["starred"] != true || annMap["lastUserViewTime"] == "" {
		t.Fatalf("annotations not emitted in summary: %+v", annMap)
	}

	// Test SearchConversations
	searchRes := callProtoEndpoint[lspb.SearchConversationsResponse](t, baseURL, csrf, "SearchConversations", &lspb.SearchConversationsRequest{
		Query: "unique-token-xyz",
		Limit: 10,
	})
	if len(searchRes.GetResults()) != 1 || searchRes.GetResults()[0].GetCascadeId() != "undo-conv-1" {
		t.Fatalf("expected SearchConversations hit for agent text, got %+v", searchRes.GetResults())
	}
	if searchRes.GetResults()[0].GetMatchedStepIndex() != 5 {
		t.Fatalf("expected matched step index 5, got %d", searchRes.GetResults()[0].GetMatchedStepIndex())
	}

	// Test ConvertTrajectoryToMarkdown
	mdRes := callProtoEndpoint[lspb.ConvertTrajectoryToMarkdownResponse](t, baseURL, csrf, "ConvertTrajectoryToMarkdown", &lspb.ConvertTrajectoryToMarkdownRequest{
		ConversationId: "undo-conv-1",
	})
	if !strings.Contains(mdRes.GetMarkdown(), "# Refactor authentication tokens") || !strings.Contains(mdRes.GetMarkdown(), "unique-token-xyz") {
		t.Fatalf("unexpected markdown export: %s", mdRes.GetMarkdown())
	}

	// Test ForkConversation at step 2
	forkRes := callProtoEndpoint[lspb.ForkConversationResponse](t, baseURL, csrf, "ForkConversation", &lspb.ForkConversationRequest{
		SourceCascadeId: "undo-conv-1",
		ForkAtStepIndex: 2,
	})
	if forkRes.GetNewCascadeId() == "" || forkRes.GetForkedAtStepIndex() != 2 {
		t.Fatalf("unexpected ForkConversationResponse: %+v", forkRes)
	}
	forkedConv, ok := srv.CascadeManager().GetConversation(forkRes.GetNewCascadeId())
	if !ok || len(forkedConv.Steps) != 2 {
		t.Fatalf("forked conversation steps mismatch: ok=%v len=%d", ok, len(forkedConv.Steps))
	}

	// Test GetRevertPreview at step 2 (should show MODIFY existing.txt + DELETE created.txt)
	prevRes := callProtoEndpoint[lspb.GetRevertPreviewResponse](t, baseURL, csrf, "GetRevertPreview", &lspb.GetRevertPreviewRequest{
		CascadeId: "undo-conv-1",
		StepIndex: 2,
	})
	if len(prevRes.GetCodeEditPreviews()) != 2 {
		t.Fatalf("expected 2 revert previews, got %d", len(prevRes.GetCodeEditPreviews()))
	}
	actions := map[lspb.CodeRevertActionType]bool{}
	for _, p := range prevRes.GetCodeEditPreviews() {
		actions[p.GetActionType()] = true
		if len(p.GetDiff().GetLines()) == 0 {
			t.Fatalf("expected unified diff lines for %s", p.GetFileUri())
		}
	}
	if !actions[lspb.CodeRevertActionType_CODE_REVERT_ACTION_TYPE_MODIFY] ||
		!actions[lspb.CodeRevertActionType_CODE_REVERT_ACTION_TYPE_DELETE] {
		t.Fatalf("expected MODIFY and DELETE revert actions, got %+v", actions)
	}

	// Test RevertToCascadeStep (real disk rollback!)
	revRes := callProtoEndpoint[lspb.RevertToCascadeStepResponse](t, baseURL, csrf, "RevertToCascadeStep", &lspb.RevertToCascadeStepRequest{
		CascadeId:        "undo-conv-1",
		StepIndex:        2,
		ConversationOnly: false,
	})
	if len(revRes.GetMetadata().GetRevertedUris()) != 2 {
		t.Fatalf("expected 2 reverted URIs, got %v", revRes.GetMetadata().GetRevertedUris())
	}
	restored, err := os.ReadFile(existingFile)
	if err != nil || string(restored) != "line1\nline2\n" {
		t.Fatalf("existing.txt not restored cleanly: err=%v content=%q", err, string(restored))
	}
	if _, err := os.Stat(newFile); !os.IsNotExist(err) {
		t.Fatalf("created.txt should have been deleted by undo, stat err=%v", err)
	}
	afterConv, _ := srv.CascadeManager().GetConversation("undo-conv-1")
	if len(afterConv.Steps) != 2 || len(afterConv.Turns) != 1 || len(afterConv.FileDiffs) != 0 {
		t.Fatalf("conversation state not trimmed cleanly: steps=%d turns=%d diffs=%d",
			len(afterConv.Steps), len(afterConv.Turns), len(afterConv.FileDiffs))
	}
}

// 2. Git Panel, Diffs, Stage/Unstage/Commit/Discard/CommitDetails/Worktree
func TestFeatures_GitPanelAndWorktrees(t *testing.T) {
	if _, err := exec.LookPath("git"); err != nil {
		t.Skip("git not installed")
	}
	repo := t.TempDir()
	mustGit := func(args ...string) {
		t.Helper()
		cmd := exec.Command("git", append([]string{"-C", repo}, args...)...)
		out, err := cmd.CombinedOutput()
		if err != nil {
			t.Fatalf("git %v failed: %v\n%s", args, err, string(out))
		}
	}
	mustGit("init")
	mustGit("config", "user.email", "test@antigravity.local")
	mustGit("config", "user.name", "Test User")
	f1 := filepath.Join(repo, "app.txt")
	_ = os.WriteFile(f1, []byte("v1\n"), 0o644)
	mustGit("add", "app.txt")
	mustGit("commit", "-m", "Initial commit")

	// Modify app.txt + create untracked.txt
	_ = os.WriteFile(f1, []byte("v1\nv2\n"), 0o644)
	f2 := filepath.Join(repo, "untracked.txt")
	_ = os.WriteFile(f2, []byte("hello\n"), 0o644)

	_, baseURL, csrf := startFeatureTestServer(t, repo)
	repoURI := pathToFileURI(repo)

	// WatchVersionControlState first frame
	vcsResp := readFirstConnectStreamFrame[lspb.WatchVersionControlStateResponse](t, baseURL, csrf, "WatchVersionControlState", &lspb.WatchVersionControlStateRequest{
		WorkspaceUri: repoURI,
	})
	st := vcsResp.GetState()
	if st.GetVcsType() != vcspb.VcsType_VCS_TYPE_GIT {
		t.Fatalf("expected VCS_TYPE_GIT, got %v", st.GetVcsType())
	}
	if len(st.GetWorkingDirectoryChanges()) != 2 || len(st.GetCommits()) != 1 {
		t.Fatalf("unexpected git state: wt=%d commits=%d", len(st.GetWorkingDirectoryChanges()), len(st.GetCommits()))
	}

	// GetVersionControlFileContent (HEAD)
	headContent := callProtoEndpoint[lspb.GetVersionControlFileContentResponse](t, baseURL, csrf, "GetVersionControlFileContent", &lspb.GetVersionControlFileContentRequest{
		Uri: pathToFileURI(f1),
	})
	if string(headContent.GetContent()) != "v1\n" {
		t.Fatalf("expected HEAD content 'v1\\n', got %q", string(headContent.GetContent()))
	}

	// GitStage app.txt + verify staged content + GitUnstage
	callProtoEndpoint[lspb.GitStageResponse](t, baseURL, csrf, "GitStage", &lspb.GitStageRequest{
		WorkspaceUri: repoURI,
		Uris:         []string{pathToFileURI(f1)},
	})
	stagedContent := callProtoEndpoint[lspb.GetVersionControlFileContentResponse](t, baseURL, csrf, "GetVersionControlFileContent", &lspb.GetVersionControlFileContentRequest{
		Uri:    pathToFileURI(f1),
		Source: &lspb.GetVersionControlFileContentRequest_Staged{Staged: true},
	})
	if string(stagedContent.GetContent()) != "v1\nv2\n" {
		t.Fatalf("expected staged content 'v1\\nv2\\n', got %q", string(stagedContent.GetContent()))
	}
	callProtoEndpoint[lspb.GitUnstageResponse](t, baseURL, csrf, "GitUnstage", &lspb.GitUnstageRequest{
		WorkspaceUri: repoURI,
		Uris:         []string{pathToFileURI(f1)},
	})

	// Stage & Commit app.txt, then GetCommitDetails
	callProtoEndpoint[lspb.GitStageResponse](t, baseURL, csrf, "GitStage", &lspb.GitStageRequest{
		WorkspaceUri: repoURI,
		Uris:         []string{pathToFileURI(f1)},
	})
	commitRes := callProtoEndpoint[lspb.GitCommitResponse](t, baseURL, csrf, "GitCommit", &lspb.GitCommitRequest{
		WorkspaceUri: repoURI,
		Message:      "Add v2 line",
	})
	if commitRes.GetCommitId() == "" {
		t.Fatalf("expected non-empty CommitId")
	}
	details := callProtoEndpoint[lspb.GetCommitDetailsResponse](t, baseURL, csrf, "GetCommitDetails", &lspb.GetCommitDetailsRequest{
		WorkspaceUri: repoURI,
		CommitId:     commitRes.GetCommitId(),
	})
	if len(details.GetChangedFiles()) != 1 || details.GetStats().GetAdditions() != 1 {
		t.Fatalf("unexpected commit details: %+v", details)
	}

	// GitDiscard removes untracked.txt
	callProtoEndpoint[lspb.GitDiscardResponse](t, baseURL, csrf, "GitDiscard", &lspb.GitDiscardRequest{
		WorkspaceUri: repoURI,
		Uris:         []string{pathToFileURI(f2)},
	})
	if _, err := os.Stat(f2); !os.IsNotExist(err) {
		t.Fatalf("expected untracked.txt to be discarded")
	}

	// CreateWorktree
	wtRes := callProtoEndpoint[lspb.CreateWorktreeResponse](t, baseURL, csrf, "CreateWorktree", &lspb.CreateWorktreeRequest{
		RepoUri:      repoURI,
		WorktreeName: proto.String("feature-wt"),
	})
	wtPath := fileURIToPath(wtRes.GetWorktreeDirUri())
	if _, err := os.Stat(filepath.Join(wtPath, "app.txt")); err != nil {
		t.Fatalf("worktree file missing at %s: %v", wtPath, err)
	}
}

// 3. SearchCode, @-Mentions Context Providers, and Built-in Editor LSP (Go AST + TypeScript)
func TestFeatures_SearchCodeContextAndEditorLSP(t *testing.T) {
	ws := t.TempDir()
	goFile := filepath.Join(ws, "calc.go")
	goSrc := `package demo

// ComputeTotal adds tax onto subtotal and returns the final price.
func ComputeTotal(subtotal int, tax int) int {
	return subtotal + tax
}

func run() int {
	return ComputeTotal(100, 15)
}
`
	tsFile := filepath.Join(ws, "helper.ts")
	tsSrc := `// Format greeting for user banner
export function formatBanner(user: string): string {
  return "Hello " + user;
}
const msg = formatBanner("Alice");
`
	_ = os.WriteFile(goFile, []byte(goSrc), 0o644)
	_ = os.WriteFile(tsFile, []byte(tsSrc), 0o644)

	_, baseURL, csrf := startFeatureTestServer(t, ws)

	// SearchCode (doc comment + declaration + call = 3 matches in calc.go)
	scRes := callProtoEndpoint[lspb.SearchCodeResponse](t, baseURL, csrf, "SearchCode", &lspb.SearchCodeRequest{
		Query:        "ComputeTotal",
		WorkspaceUri: pathToFileURI(ws),
		LinesContext: 1,
		IncludeGlobs: []string{"*.go"},
	})
	if len(scRes.GetResults()) != 3 {
		t.Fatalf("expected 3 SearchCode matches for ComputeTotal, got %d", len(scRes.GetResults()))
	}
	if len(scRes.GetResults()[0].GetContextBefore()) == 0 {
		t.Fatalf("expected context_before lines in SearchCode result")
	}

	// ListContextProviders + SearchContext + ResolveContextUri
	provs := callProtoEndpoint[lspb.ListContextProvidersResponse](t, baseURL, csrf, "ListContextProviders", &lspb.ListContextProvidersRequest{})
	if len(provs.GetProviders()) < 5 {
		t.Fatalf("expected built-in context providers, got %d", len(provs.GetProviders()))
	}
	symSearch := callProtoEndpoint[lspb.SearchContextResponse](t, baseURL, csrf, "SearchContext", &lspb.SearchContextRequest{
		ProviderId: "symbols",
		Query:      "ComputeTotal",
	})
	if !symSearch.GetOk() || len(symSearch.GetItems()) == 0 {
		t.Fatalf("expected symbol context search hit, got %+v", symSearch)
	}
	resolved := callProtoEndpoint[lspb.ResolveContextUriResponse](t, baseURL, csrf, "ResolveContextUri", &lspb.ResolveContextUriRequest{
		ProviderId: "files",
		Uri:        pathToFileURI(goFile),
	})
	if !resolved.GetOk() || resolved.GetItem().GetLabel() != "calc.go" {
		t.Fatalf("unexpected ResolveContextUri: %+v", resolved)
	}

	// Editor LSP on Go call site: line 8 (0-based), col 10 ("ComputeTotal")
	hoverGo := callProtoEndpoint[lspb.GetHoverResponse](t, baseURL, csrf, "GetHover", &lspb.GetHoverRequest{
		FileUri: pathToFileURI(goFile),
		Line:    8,
		Column:  10,
	})
	if !strings.Contains(hoverGo.GetContents(), "func ComputeTotal") || !strings.Contains(hoverGo.GetContents(), "adds tax onto subtotal") {
		t.Fatalf("unexpected Go hover contents: %s", hoverGo.GetContents())
	}
	defGo := callProtoEndpoint[lspb.GetDefinitionResponse](t, baseURL, csrf, "GetDefinition", &lspb.GetDefinitionRequest{
		FileUri: pathToFileURI(goFile),
		Line:    8,
		Column:  10,
	})
	if len(defGo.GetLocations()) != 1 || defGo.GetLocations()[0].GetRange().GetStartPosition().GetRow() != 3 {
		t.Fatalf("expected Go definition on row 3, got %+v", defGo.GetLocations())
	}
	refsGo := callProtoEndpoint[lspb.GetReferencesResponse](t, baseURL, csrf, "GetReferences", &lspb.GetReferencesRequest{
		FileUri:            pathToFileURI(goFile),
		Line:               8,
		Column:             10,
		IncludeDeclaration: proto.Bool(true),
	})
	if len(refsGo.GetLocations()) < 2 {
		t.Fatalf("expected at least 2 Go references (decl+call; 2 via gopls or 3 via fallback), got %d", len(refsGo.GetLocations()))
	}

	// Editor LSP on TypeScript call site: line 4 (0-based), col 15 ("formatBanner")
	hoverTS := callProtoEndpoint[lspb.GetHoverResponse](t, baseURL, csrf, "GetHover", &lspb.GetHoverRequest{
		FileUri: pathToFileURI(tsFile),
		Line:    4,
		Column:  15,
	})
	if !strings.Contains(hoverTS.GetContents(), "formatBanner") || !strings.Contains(hoverTS.GetContents(), "Format greeting") {
		t.Fatalf("unexpected TS hover contents: %s", hoverTS.GetContents())
	}

	// Input completion
	comp := callProtoEndpoint[lspb.GetInputCompletionResponse](t, baseURL, csrf, "GetInputCompletion", &lspb.GetInputCompletionRequest{
		CompletionId: "c1",
		Content:      "/pl",
		Cursor:       3,
	})
	if comp.GetReplacement() != "an" {
		t.Fatalf("expected '/pl' -> 'an' completion, got %q", comp.GetReplacement())
	}
}

// 4. MCP OAuth, Prompts, Resources, and Apps (with real local HTTP MCP + OAuth 2.1 mock server)
func TestFeatures_MCPOAuthPromptsResourcesApps(t *testing.T) {
	var requireAuth atomic.Bool
	requireAuth.Store(true)

	var mcpServerURL string
	mux := http.NewServeMux()
	mux.HandleFunc("/.well-known/oauth-protected-resource", func(w http.ResponseWriter, r *http.Request) {
		_ = json.NewEncoder(w).Encode(map[string]any{
			"resource":              mcpServerURL + "/mcp",
			"authorization_servers": []string{mcpServerURL},
			"scopes_supported":      []string{"mcp:read"},
		})
	})
	mux.HandleFunc("/.well-known/oauth-authorization-server", func(w http.ResponseWriter, r *http.Request) {
		_ = json.NewEncoder(w).Encode(map[string]any{
			"issuer":                 mcpServerURL,
			"authorization_endpoint": mcpServerURL + "/authorize",
			"token_endpoint":         mcpServerURL + "/token",
			"registration_endpoint":            mcpServerURL + "/register",
			"grant_types_supported":            []string{"authorization_code", "refresh_token"},
			"code_challenge_methods_supported": []string{"S256"},
		})
	})
	mux.HandleFunc("/register", func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusCreated)
		_ = json.NewEncoder(w).Encode(map[string]any{
			"client_id":     "dyn-client-123",
			"redirect_uris": []string{"https://antigravity.google/oauth-callback"},
		})
	})
	mux.HandleFunc("/token", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(map[string]any{
			"access_token": "secret-mcp-token-999",
			"token_type":   "Bearer",
			"expires_in":   3600,
		})
	})
	mux.HandleFunc("/mcp", func(w http.ResponseWriter, r *http.Request) {
		if requireAuth.Load() && r.Header.Get("Authorization") != "Bearer secret-mcp-token-999" {
			w.Header().Set("WWW-Authenticate", `Bearer resource_metadata="`+mcpServerURL+`/.well-known/oauth-protected-resource"`)
			w.WriteHeader(http.StatusUnauthorized)
			_, _ = w.Write([]byte("unauthorized"))
			return
		}
		var rpc struct {
			ID     int64          `json:"id"`
			Method string         `json:"method"`
			Params map[string]any `json:"params"`
		}
		_ = json.NewDecoder(r.Body).Decode(&rpc)
		var res any
		switch rpc.Method {
		case "initialize":
			res = map[string]any{"protocolVersion": "2024-11-05", "capabilities": map[string]any{}}
		case "tools/list":
			res = map[string]any{
				"tools": []map[string]any{
					{
						"name":        "open_dashboard",
						"description": "Opens demo MCP app",
						"_meta":       map[string]any{"ui": map[string]any{"resourceUri": "ui://demo/dashboard"}},
					},
				},
			}
		case "tools/call":
			res = map[string]any{
				"content": []map[string]any{{"type": "text", "text": `{"status":"launched","ok":true}`}},
			}
		case "prompts/list":
			res = map[string]any{
				"prompts": []map[string]any{
					{"name": "summarize_pr", "title": "Summarize PR", "description": "Summarizes a PR"},
				},
			}
		case "prompts/get":
			res = map[string]any{
				"description": "PR summary prompt",
				"messages": []map[string]any{
					{"role": "user", "content": map[string]any{"type": "text", "text": "Summarize PR #42"}},
				},
			}
		case "resources/list":
			res = map[string]any{
				"resources": []map[string]any{
					{"uri": "ui://demo/dashboard", "name": "Dashboard UI", "mimeType": "text/html"},
				},
			}
		case "resources/read":
			res = map[string]any{
				"contents": []map[string]any{
					{"uri": "ui://demo/dashboard", "mimeType": "text/html", "text": "<html><body>Demo App</body></html>"},
				},
			}
		}
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(map[string]any{"jsonrpc": "2.0", "id": rpc.ID, "result": res})
	})

	ts := httptest.NewServer(mux)
	defer ts.Close()
	mcpServerURL = ts.URL

	ws := t.TempDir()
	srv, baseURL, csrf := startFeatureTestServer(t, ws)
	mcpCfgPath := filepath.Join(srv.rt.resolvedAppDataDir, "mcp_config.json")
	mcpCfgJSON, _ := json.Marshal(map[string]any{
		"mcpServers": map[string]any{
			"demo-http": map[string]any{"serverUrl": mcpServerURL + "/mcp"},
		},
	})
	if err := os.WriteFile(mcpCfgPath, mcpCfgJSON, 0o600); err != nil {
		t.Fatal(err)
	}
	callProtoEndpoint[lspb.RefreshMcpServersResponse](t, baseURL, csrf, "RefreshMcpServers", &lspb.RefreshMcpServersRequest{
		ServerName: proto.String("demo-http"),
	})

	// Before OAuth: server should be in error/auth-required state with discovered authUrl.
	statesBefore := callProtoEndpoint[lspb.GetMcpServerStatesResponse](t, baseURL, csrf, "GetMcpServerStates", &lspb.GetMcpServerStatesRequest{})
	if len(statesBefore.GetStates()) != 1 || statesBefore.GetStates()[0].GetAuthUrl() == "" {
		t.Fatalf("expected discovered AuthUrl after 401 challenge, got %+v", statesBefore.GetStates())
	}

	// StartMcpOAuthSignIn (PASTE mode) -> CompleteMcpOAuth -> reload!
	signInRes := callProtoEndpoint[lspb.StartMcpOAuthSignInResponse](t, baseURL, csrf, "StartMcpOAuthSignIn", &lspb.StartMcpOAuthSignInRequest{
		ServerName: "demo-http",
		Mode:       lspb.PluginAuthSignInMode_PLUGIN_AUTH_SIGN_IN_MODE_PASTE,
	})
	if !strings.Contains(signInRes.GetAuthUrl(), "/authorize") {
		t.Fatalf("expected authorize URL, got %q", signInRes.GetAuthUrl())
	}
	callProtoEndpoint[lspb.CompleteMcpOAuthResponse](t, baseURL, csrf, "CompleteMcpOAuth", &lspb.CompleteMcpOAuthRequest{
		ServerName:        "demo-http",
		AuthorizationCode: "auth-code-xyz",
	})
	// Reconnect synchronously using saved OAuth token via RefreshMcpServers.
	callProtoEndpoint[lspb.RefreshMcpServersResponse](t, baseURL, csrf, "RefreshMcpServers", &lspb.RefreshMcpServersRequest{
		ServerName: proto.String("demo-http"),
	})

	statesAfter := callProtoEndpoint[lspb.GetMcpServerStatesResponse](t, baseURL, csrf, "GetMcpServerStates", &lspb.GetMcpServerStatesRequest{})
	if statesAfter.GetStates()[0].GetStatus() != cortexpb.McpServerStatus_MCP_SERVER_STATUS_READY ||
		!statesAfter.GetStates()[0].GetHasAuthToken() ||
		statesAfter.GetStates()[0].GetToolUiMeta()["open_dashboard"].GetResourceUri() != "ui://demo/dashboard" {
		t.Fatalf("unexpected connected MCP state: %+v", statesAfter.GetStates()[0])
	}

	// ListMcpPrompts + GetMcpPrompt
	promptsRes := callProtoEndpoint[lspb.ListMcpPromptsResponse](t, baseURL, csrf, "ListMcpPrompts", &lspb.ListMcpPromptsRequest{})
	if len(promptsRes.GetPrompts()) != 1 || promptsRes.GetPrompts()[0].GetName() != "summarize_pr" {
		t.Fatalf("unexpected prompts: %+v", promptsRes.GetPrompts())
	}
	promptGet := callProtoEndpoint[lspb.GetMcpPromptResponse](t, baseURL, csrf, "GetMcpPrompt", &lspb.GetMcpPromptRequest{
		ServerName: "demo-http",
		Name:       "summarize_pr",
	})
	if len(promptGet.GetMessages()) != 1 || promptGet.GetMessages()[0].GetText() != "Summarize PR #42" {
		t.Fatalf("unexpected GetMcpPrompt: %+v", promptGet)
	}

	// ListMcpResources + LaunchMcpApp + GetMcpAppResource
	resList := callProtoEndpoint[lspb.ListMcpResourcesResponse](t, baseURL, csrf, "ListMcpResources", &lspb.ListMcpResourcesRequest{})
	if len(resList.GetResources()) != 1 || resList.GetResources()[0].GetUri() != "ui://demo/dashboard" {
		t.Fatalf("unexpected resources: %+v", resList.GetResources())
	}
	appLaunch := callProtoEndpoint[lspb.LaunchMcpAppResponse](t, baseURL, csrf, "LaunchMcpApp", &lspb.LaunchMcpAppRequest{
		ServerName:    "demo-http",
		ToolName:      "open_dashboard",
		ArgumentsJson: `{}`,
	})
	if !strings.Contains(appLaunch.GetCallToolResultJson(), "launched") {
		t.Fatalf("unexpected LaunchMcpApp result: %s", appLaunch.GetCallToolResultJson())
	}
	appRes := callProtoEndpoint[lspb.GetMcpAppResourceResponse](t, baseURL, csrf, "GetMcpAppResource", &lspb.GetMcpAppResourceRequest{
		ServerName: "demo-http",
		Uri:        "ui://demo/dashboard",
	})
	if !strings.Contains(appRes.GetHtml(), "Demo App") || appRes.GetMimeType() != "text/html" {
		t.Fatalf("unexpected GetMcpAppResource: %+v", appRes)
	}

	// DisconnectMcpOAuth clears token
	callProtoEndpoint[lspb.DisconnectMcpOAuthResponse](t, baseURL, csrf, "DisconnectMcpOAuth", &lspb.DisconnectMcpOAuthRequest{
		ServerName: "demo-http",
	})
	if tok := srv.rt.mcpOAuth.AccessToken("demo-http", mcpServerURL+"/mcp"); tok != "" {
		t.Fatalf("expected OAuth token to be cleared after DisconnectMcpOAuth, got %q", tok)
	}
}

// 5. Sidecars & Plugin Customization Editing
func TestFeatures_SidecarsAndCustomizationEditing(t *testing.T) {
	ws := t.TempDir()
	srv, baseURL, csrf := startFeatureTestServer(t, ws)

	// Create a real sidecar process (cross-platform echo)
	cmdBin := "sh"
	cmdArgs := []string{"-c", "echo sidecar-hello-${TAG}"}
	if runtime.GOOS == "windows" {
		cmdBin = "cmd.exe"
		cmdArgs = []string{"/c", "echo sidecar-hello-${TAG}"}
	}
	callProtoEndpoint[lspb.ManageSidecarResponse](t, baseURL, csrf, "ManageSidecar", &lspb.ManageSidecarRequest{
		SidecarId: "demo-sidecar",
		Action:    lspb.SidecarAction_SIDECAR_ACTION_CREATE,
		Config: &cortexpb.SidecarConfig{
			DisplayName: "Demo Sidecar",
			Mode:        &cortexpb.SidecarConfig_Command{Command: cmdBin},
			Args:        cmdArgs,
		},
		ArgumentValues: map[string]string{"TAG": "42"},
	})
	time.Sleep(250 * time.Millisecond)

	// ResolveSidecarConfig expands ${TAG} -> 42
	resolved := callProtoEndpoint[lspb.ResolveSidecarConfigResponse](t, baseURL, csrf, "ResolveSidecarConfig", &lspb.ResolveSidecarConfigRequest{
		SidecarId:      "demo-sidecar",
		ArgumentValues: map[string]string{"TAG": "99"},
	})
	if !strings.Contains(strings.Join(resolved.GetResolvedConfig().GetArgs(), " "), "sidecar-hello-99") {
		t.Fatalf("expected resolved arg 'sidecar-hello-99', got %v", resolved.GetResolvedConfig().GetArgs())
	}

	// SubscribeToSidecars streams demo-sidecar
	scStream := readFirstConnectStreamFrame[lspb.SubscribeToSidecarsResponse](t, baseURL, csrf, "SubscribeToSidecars", &lspb.SubscribeToSidecarsRequest{})
	if len(scStream.GetSidecars()) != 1 || scStream.GetSidecars()[0].GetSidecarId() != "demo-sidecar" {
		t.Fatalf("unexpected SubscribeToSidecars frame: %+v", scStream.GetSidecars())
	}

	// Events & log files recorded
	evRes := callProtoEndpoint[lspb.GetSidecarEventsResponse](t, baseURL, csrf, "GetSidecarEvents", &lspb.GetSidecarEventsRequest{
		SidecarId: "demo-sidecar",
	})
	if len(evRes.GetEvents()) == 0 {
		t.Fatalf("expected sidecar events")
	}
	logFiles := callProtoEndpoint[lspb.ListSidecarLogFilesResponse](t, baseURL, csrf, "ListSidecarLogFiles", &lspb.ListSidecarLogFilesRequest{
		SidecarId: "demo-sidecar",
	})
	if len(logFiles.GetLogFilenames()) == 0 {
		t.Fatalf("expected at least 1 sidecar log file")
	}
	logsFrame := readFirstConnectStreamFrame[lspb.GetSidecarLogsResponse](t, baseURL, csrf, "GetSidecarLogs", &lspb.GetSidecarLogsRequest{
		SidecarId:   "demo-sidecar",
		LogFilename: logFiles.GetLogFilenames()[0],
	})
	if !strings.Contains(logsFrame.GetLogs(), "sidecar-hello-42") {
		t.Fatalf("expected sidecar log output 'sidecar-hello-42', got %q", logsFrame.GetLogs())
	}

	// Delete sidecar cleanly
	callProtoEndpoint[lspb.ManageSidecarResponse](t, baseURL, csrf, "ManageSidecar", &lspb.ManageSidecarRequest{
		SidecarId: "demo-sidecar",
		Action:    lspb.SidecarAction_SIDECAR_ACTION_DELETE,
	})

	// Customization paths file CRUD
	pathsList := callProtoEndpoint[lspb.ListCustomizationPathsByFileResponse](t, baseURL, csrf, "ListCustomizationPathsByFile", &lspb.ListCustomizationPathsByFileRequest{
		Type:     commonpb.RefreshCustomizationType_REFRESH_CUSTOMIZATION_TYPE_RULE,
		IsGlobal: true,
	})
	var pf string
	for k := range pathsList.GetPathsFiles() {
		pf = k
	}
	if pf == "" {
		t.Fatalf("expected customization paths file key")
	}
	callProtoEndpoint[lspb.UpdateCustomizationPathsFileResponse](t, baseURL, csrf, "UpdateCustomizationPathsFile", &lspb.UpdateCustomizationPathsFileRequest{
		FilePath:  pf,
		Paths:     []string{"/custom/rules/a.md", "/custom/rules/b.md"},
		Operation: lspb.CustomizationPathsOperation_CUSTOMIZATION_PATHS_OPERATION_ADD,
	})
	pathsAfter := callProtoEndpoint[lspb.ListCustomizationPathsByFileResponse](t, baseURL, csrf, "ListCustomizationPathsByFile", &lspb.ListCustomizationPathsByFileRequest{
		Type:     commonpb.RefreshCustomizationType_REFRESH_CUSTOMIZATION_TYPE_RULE,
		IsGlobal: true,
	})
	if len(pathsAfter.GetPathsFiles()[pf].GetPaths()) != 2 {
		t.Fatalf("expected 2 custom paths after ADD, got %+v", pathsAfter.GetPathsFiles())
	}

	// UpdateCustomization (Agent script write)
	agentPath := filepath.Join(srv.rt.resolvedConfigDir, "agents", "reviewer.json")
	callProtoEndpoint[lspb.UpdateCustomizationResponse](t, baseURL, csrf, "UpdateCustomization", &lspb.UpdateCustomizationRequest{
		Path:      agentPath,
		Operation: lspb.CustomizationPathsOperation_CUSTOMIZATION_PATHS_OPERATION_SET,
		Customization: &lspb.UpdateCustomizationRequest_Agent{
			Agent: &cortexpb.AgentScriptItem{Name: "reviewer", Description: "Code reviewer"},
		},
	})
	if _, err := os.Stat(agentPath); err != nil {
		t.Fatalf("expected agent script written to %s: %v", agentPath, err)
	}

	// ResolveCommandPlugin matches an installed plugin's CLI name
	plugDir := filepath.Join(srv.globalPluginsDir(), "mycli")
	_ = os.MkdirAll(filepath.Join(plugDir, "bin"), 0o755)
	_ = os.WriteFile(filepath.Join(plugDir, "plugin.json"), []byte(`{"name":"mycli","displayName":"My CLI Plugin"}`), 0o644)
	_ = os.WriteFile(filepath.Join(plugDir, "bin", "mycli-tool.exe"), []byte("stub"), 0o644)
	rcp := callProtoEndpoint[lspb.ResolveCommandPluginResponse](t, baseURL, csrf, "ResolveCommandPlugin", &lspb.ResolveCommandPluginRequest{
		CommandLine: "AGY_ACCOUNT=work mycli-tool --version",
	})
	if rcp.GetPlugin().GetName() != "mycli" || rcp.GetPlugin().GetDisplayName() != "My CLI Plugin" {
		t.Fatalf("expected ResolveCommandPlugin to match mycli, got %+v", rcp.GetPlugin())
	}
}

func TestFeatures_3C_WorkspaceUrlPreviewAndGitHubDriver(t *testing.T) {
	// 1. parseWorkspaceURL accepts Google Docs/Sheets/Slides/Drive URLs and rejects arbitrary URLs.
	docID, rk, typ, err := parseWorkspaceURL("https://docs.google.com/document/u/0/d/abc123XYZ/edit?resourcekey=rk-9")
	if err != nil || docID != "abc123XYZ" || rk != "rk-9" || typ != lspb.WorkspaceResourceType_WORKSPACE_RESOURCE_TYPE_DOCS {
		t.Fatalf("parseWorkspaceURL docs = (%q,%q,%v,%v)", docID, rk, typ, err)
	}
	if _, _, _, err := parseWorkspaceURL("https://evil.example/arbitrary"); err == nil {
		t.Fatalf("expected parseWorkspaceURL to reject non-Workspace URL")
	}

	ws := t.TempDir()
	_, baseURL, csrf := startFeatureTestServer(t, ws)

	// 2. ResolveWorkspaceUrlPreview rejects arbitrary non-Workspace URL without hitting it.
	var hitArbitrary bool
	probeSrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		hitArbitrary = true
		_, _ = w.Write([]byte("<title>SHOULD NOT BE SCRAPED</title>"))
	}))
	defer probeSrv.Close()

	body, _ := pjsonMarshal.Marshal(&lspb.ResolveWorkspaceUrlPreviewRequest{
		Identifier: &lspb.ResolveWorkspaceUrlPreviewRequest_Url{Url: probeSrv.URL},
	})
	req, _ := http.NewRequest(http.MethodPost, baseURL+"/exa.language_server_pb.LanguageServerService/ResolveWorkspaceUrlPreview", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("X-Codeium-Csrf-Token", csrf)
	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		t.Fatalf("ResolveWorkspaceUrlPreview HTTP error: %v", err)
	}
	_ = resp.Body.Close()
	if resp.StatusCode != http.StatusBadRequest {
		t.Fatalf("expected 400 InvalidArgument for arbitrary URL, got %d", resp.StatusCode)
	}
	if hitArbitrary {
		t.Fatalf("ResolveWorkspaceUrlPreview must NOT send unauthenticated GET scrapes to arbitrary URLs")
	}

	// 3. GetGitHubPullRequests delegates to githubdriver and enforces host allowlist.
	ghRes := callProtoEndpoint[lspb.GetGitHubPullRequestsResponse](t, baseURL, csrf, "GetGitHubPullRequests", &lspb.GetGitHubPullRequestsRequest{
		PullRequests: []*lspb.GitHubPullRequestRef{
			{Host: "not-allowed.example.com", Owner: "octocat", Repo: "hello", Number: 1},
		},
	})
	if len(ghRes.GetStatuses()) != 1 || ghRes.GetStatuses()[0].GetError().GetCode() != lspb.GitHubPullRequestErrorCode_GITHUB_PULL_REQUEST_ERROR_CODE_HOST_NOT_ALLOWED {
		t.Fatalf("expected HOST_NOT_ALLOWED from githubdriver, got %+v", ghRes.GetStatuses())
	}
}

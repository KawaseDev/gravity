package engine

import (
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"time"

	"github.com/google/uuid"
	"google.golang.org/protobuf/proto"
	"google.golang.org/protobuf/types/known/timestamppb"

	"lsrestored/cortex/chatconverters"
	"lsrestored/cortex/localtools"
	"lsrestored/cortex/permissions"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	jetskicortexpb "lsrestored/gen/third_party/jetski/jetski_cortex_pb/jetski_cortex_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
)

// ConversationAnnotations persists all user-facing sidebar/conversation metadata
// (pinning, archiving, unread tracking, tags, grouping, starred, project link).
type ConversationAnnotations struct {
	Title                   string            `json:"title,omitempty"`
	Tags                    []string          `json:"tags,omitempty"`
	Archived                bool              `json:"archived,omitempty"`
	ArchivalStatusTimestamp string            `json:"archivalStatusTimestamp,omitempty"`
	Starred                 bool              `json:"starred,omitempty"`
	LastUserViewTime        string            `json:"lastUserViewTime,omitempty"`
	MarkedAsUnread          bool              `json:"markedAsUnread,omitempty"`
	Pinned                  bool              `json:"pinned,omitempty"`
	ConversationGroupID     string            `json:"conversationGroupId,omitempty"`
	SensitivityLevel        string            `json:"sensitivityLevel,omitempty"`
	SideQuestionCascadeIDs  []string          `json:"sideQuestionCascadeIds,omitempty"`
	SideQuestionTitles      map[string]string `json:"sideQuestionTitles,omitempty"`
	PlanExecute             *bool             `json:"planExecute,omitempty"`
	ProjectID               string            `json:"projectId,omitempty"`
}

// Clone returns a deep copy of ConversationAnnotations.
func (a ConversationAnnotations) Clone() ConversationAnnotations {
	out := a
	if len(a.Tags) > 0 {
		out.Tags = append([]string(nil), a.Tags...)
	}
	if len(a.SideQuestionCascadeIDs) > 0 {
		out.SideQuestionCascadeIDs = append([]string(nil), a.SideQuestionCascadeIDs...)
	}
	if len(a.SideQuestionTitles) > 0 {
		out.SideQuestionTitles = make(map[string]string, len(a.SideQuestionTitles))
		for k, v := range a.SideQuestionTitles {
			out.SideQuestionTitles[k] = v
		}
	}
	if a.PlanExecute != nil {
		v := *a.PlanExecute
		out.PlanExecute = &v
	}
	return out
}

func buildAnnotationsJSON(c *Conversation) map[string]any {
	ann := map[string]any{}
	a := c.Annotations
	if a.Title != "" {
		ann["title"] = a.Title
	}
	if len(a.Tags) > 0 {
		ann["tags"] = append([]string(nil), a.Tags...)
	}
	if a.Archived {
		ann["archived"] = true
	}
	if a.ArchivalStatusTimestamp != "" {
		ann["archivalStatusTimestamp"] = a.ArchivalStatusTimestamp
	}
	if a.Starred {
		ann["starred"] = true
	}
	if a.LastUserViewTime != "" {
		ann["lastUserViewTime"] = a.LastUserViewTime
	}
	if a.MarkedAsUnread {
		ann["markedAsUnread"] = true
	}
	if a.Pinned {
		ann["pinned"] = true
	}
	if a.ConversationGroupID != "" {
		ann["conversationGroupId"] = a.ConversationGroupID
	}
	if a.SensitivityLevel != "" {
		ann["sensitivityLevel"] = a.SensitivityLevel
	}
	if len(a.SideQuestionCascadeIDs) > 0 {
		ann["sideQuestionCascadeIds"] = append([]string(nil), a.SideQuestionCascadeIDs...)
	}
	if len(a.SideQuestionTitles) > 0 {
		m := make(map[string]string, len(a.SideQuestionTitles))
		for k, v := range a.SideQuestionTitles {
			m[k] = v
		}
		ann["sideQuestionTitles"] = m
	}
	if a.PlanExecute != nil {
		ann["planExecute"] = *a.PlanExecute
	}
	if a.ProjectID != "" {
		ann["projectId"] = a.ProjectID
	}
	if c.PermissionPreset != "" {
		ann["permissionPreset"] = string(c.PermissionPreset)
	}
	return ann
}

// ApplyConversationAnnotations updates persisted ConversationAnnotations on cascadeID
// (supporting both partial merge and full replacement) and broadcasts the updated summary.
func (m *Manager) ApplyConversationAnnotations(
	cascadeID string,
	pb *jetskicortexpb.ConversationAnnotations,
	merge bool,
) bool {
	if pb == nil || cascadeID == "" {
		return false
	}
	m.mu.Lock()
	conv, ok := m.convs[cascadeID]
	if !ok {
		m.mu.Unlock()
		return false
	}

	if !merge {
		conv.Annotations = ConversationAnnotations{}
		conv.PermissionPreset = permissions.PresetUnspecified
	}

	contentChanged := false
	if pb.Title != nil {
		t := strings.TrimSpace(pb.GetTitle())
		conv.Annotations.Title = t
		if t != "" {
			conv.Summary = t
		}
		contentChanged = true
	}
	if len(pb.GetTags()) > 0 || !merge {
		conv.Annotations.Tags = append([]string(nil), pb.GetTags()...)
		contentChanged = true
	}
	if pb.Archived != nil {
		conv.Annotations.Archived = pb.GetArchived()
		if pb.GetArchivalStatusTimestamp() != nil {
			conv.Annotations.ArchivalStatusTimestamp = pb.GetArchivalStatusTimestamp().AsTime().UTC().Format(time.RFC3339Nano)
		} else {
			conv.Annotations.ArchivalStatusTimestamp = time.Now().UTC().Format(time.RFC3339Nano)
		}
	} else if pb.GetArchivalStatusTimestamp() != nil {
		conv.Annotations.ArchivalStatusTimestamp = pb.GetArchivalStatusTimestamp().AsTime().UTC().Format(time.RFC3339Nano)
	}
	if pb.Starred != nil {
		conv.Annotations.Starred = pb.GetStarred()
	}
	if pb.GetLastUserViewTime() != nil {
		conv.Annotations.LastUserViewTime = pb.GetLastUserViewTime().AsTime().UTC().Format(time.RFC3339Nano)
		if pb.MarkedAsUnread == nil {
			conv.Annotations.MarkedAsUnread = false
		}
	}
	if pb.MarkedAsUnread != nil {
		conv.Annotations.MarkedAsUnread = pb.GetMarkedAsUnread()
	}
	if pb.Pinned != nil {
		conv.Annotations.Pinned = pb.GetPinned()
	}
	if pb.ConversationGroupId != nil {
		conv.Annotations.ConversationGroupID = pb.GetConversationGroupId()
	}
	if pb.SensitivityLevel != nil {
		conv.Annotations.SensitivityLevel = pb.GetSensitivityLevel().String()
	}
	if len(pb.GetSideQuestionCascadeIds()) > 0 || !merge {
		conv.Annotations.SideQuestionCascadeIDs = append([]string(nil), pb.GetSideQuestionCascadeIds()...)
	}
	if len(pb.GetSideQuestionTitles()) > 0 {
		if conv.Annotations.SideQuestionTitles == nil {
			conv.Annotations.SideQuestionTitles = make(map[string]string)
		}
		for k, v := range pb.GetSideQuestionTitles() {
			conv.Annotations.SideQuestionTitles[k] = v
		}
	}
	if pb.PlanExecute != nil {
		v := pb.GetPlanExecute()
		conv.Annotations.PlanExecute = &v
	}
	if pb.ProjectId != nil {
		pid := strings.TrimSpace(pb.GetProjectId())
		conv.Annotations.ProjectID = pid
		if pid != "" {
			conv.ProjectID = pid
		}
		contentChanged = true
	}
	if pb.PermissionPreset != nil {
		conv.PermissionPreset = permissions.NormalizePreset(pb.GetPermissionPreset().String())
	}
	// Note: viewing a conversation (updating lastUserViewTime/pinned/archived) should NOT
	// bump UpdatedAt, otherwise simply clicking an older conversation would jump it to top.
	if contentChanged {
		conv.UpdatedAt = time.Now().UTC().Format(time.RFC3339)
	}
	m.mu.Unlock()

	m.saveConversation(conv)
	m.broadcastConversation(conv)
	return true
}

// revertFilePlan captures the net disk rollback operation for one file.
type revertFilePlan struct {
	Path        string
	URI         string
	WasCreated  bool
	RestoreText string
	LastNewText string
}

// computeRevertPlans inspects steps[stepIndex:] and computes the exact earliest pre-edit state
// of every file modified at or after stepIndex.
func computeRevertPlans(steps []chatconverters.TrajectoryStep, stepIndex int) []*revertFilePlan {
	if stepIndex < 0 {
		stepIndex = 0
	}
	if stepIndex >= len(steps) {
		return nil
	}
	byPath := make(map[string]*revertFilePlan)
	var order []string
	for i := stepIndex; i < len(steps); i++ {
		fd := steps[i].ToolDiff
		if fd == nil || strings.TrimSpace(fd.Path) == "" {
			continue
		}
		cleanPath := filepath.Clean(fd.Path)
		key := strings.ToLower(cleanPath)
		plan, exists := byPath[key]
		if !exists {
			plan = &revertFilePlan{
				Path:        cleanPath,
				URI:         pathToFileURI(cleanPath),
				WasCreated:  fd.Created,
				RestoreText: fd.OldText,
				LastNewText: fd.NewText,
			}
			byPath[key] = plan
			order = append(order, key)
		} else {
			plan.LastNewText = fd.NewText
		}
	}
	out := make([]*revertFilePlan, 0, len(order))
	for _, k := range order {
		out = append(out, byPath[k])
	}
	return out
}

// GetRevertPreview previews the exact file modifications/deletions that reverting
// cascadeID to stepIndex would perform on disk.
func (m *Manager) GetRevertPreview(cascadeID string, stepIndex int) ([]*lspb.CodeEditRevertPreview, error) {
	m.mu.RLock()
	conv, ok := m.convs[cascadeID]
	if !ok {
		m.mu.RUnlock()
		return nil, fmt.Errorf("cascade %q not found", cascadeID)
	}
	stepsCopy := append([]chatconverters.TrajectoryStep(nil), conv.Steps...)
	m.mu.RUnlock()

	plans := computeRevertPlans(stepsCopy, stepIndex)
	previews := make([]*lspb.CodeEditRevertPreview, 0, len(plans))
	for _, p := range plans {
		diskBytes, err := os.ReadFile(p.Path)
		existsOnDisk := err == nil
		currentText := string(diskBytes)

		var action lspb.CodeRevertActionType
		var targetText string
		if p.WasCreated {
			if !existsOnDisk {
				// Already absent on disk; nothing to delete.
				continue
			}
			action = lspb.CodeRevertActionType_CODE_REVERT_ACTION_TYPE_DELETE
			targetText = ""
		} else {
			targetText = p.RestoreText
			if existsOnDisk {
				if currentText == targetText {
					continue
				}
				action = lspb.CodeRevertActionType_CODE_REVERT_ACTION_TYPE_MODIFY
			} else {
				action = lspb.CodeRevertActionType_CODE_REVERT_ACTION_TYPE_CREATE
			}
		}

		block := buildUnifiedDiffBlock(&localtools.FileDiff{
			Path:    p.Path,
			OldText: currentText,
			NewText: targetText,
			Created: !existsOnDisk && !p.WasCreated,
		})
		var udiff = block.GetUnifiedDiff()
		previews = append(previews, &lspb.CodeEditRevertPreview{
			FileUri:    p.URI,
			Diff:       udiff,
			ActionType: action,
		})
	}
	return previews, nil
}

// RevertToCascadeStepEx cancels any active turn, rolls back file edits on disk (unless
// conversationOnly is true), truncates steps/turns/diffs back to stepIndex, persists, and broadcasts.
func (m *Manager) RevertToCascadeStepEx(
	cascadeID string,
	stepIndex int,
	conversationOnly bool,
) (*cortexpb.RevertMetadata, error) {
	m.CancelCascadeInvocation(cascadeID)

	m.mu.Lock()
	conv, ok := m.convs[cascadeID]
	if !ok {
		m.mu.Unlock()
		return nil, fmt.Errorf("cascade %q not found", cascadeID)
	}
	if stepIndex < 0 {
		stepIndex = 0
	}
	if stepIndex > len(conv.Steps) {
		stepIndex = len(conv.Steps)
	}
	plans := computeRevertPlans(conv.Steps, stepIndex)
	m.mu.Unlock()

	var revertedURIs []string
	if !conversationOnly && len(plans) > 0 {
		// Roll back in reverse discovery order so dependent creations/edits unwind cleanly.
		for i := len(plans) - 1; i >= 0; i-- {
			p := plans[i]
			if p.WasCreated {
				if err := os.Remove(p.Path); err == nil || os.IsNotExist(err) {
					revertedURIs = append(revertedURIs, p.URI)
				}
			} else {
				perm := os.FileMode(0o644)
				if info, serr := os.Stat(p.Path); serr == nil {
					perm = info.Mode().Perm()
				}
				if err := os.MkdirAll(filepath.Dir(p.Path), 0o755); err == nil {
					if err := os.WriteFile(p.Path, []byte(p.RestoreText), perm); err == nil {
						revertedURIs = append(revertedURIs, p.URI)
					}
				}
			}
		}
	}

	m.mu.Lock()
	conv, ok = m.convs[cascadeID]
	if !ok {
		m.mu.Unlock()
		return nil, fmt.Errorf("cascade %q not found", cascadeID)
	}
	if stepIndex < len(conv.Steps) {
		conv.Steps = conv.Steps[:stepIndex]
	}
	// Trim Turns whose StartStepIndex >= stepIndex.
	keptTurns := conv.Turns[:0]
	for _, t := range conv.Turns {
		if t.StartStepIndex < stepIndex {
			keptTurns = append(keptTurns, t)
		}
	}
	conv.Turns = append([]TurnInfo(nil), keptTurns...)
	// Rebuild FileDiffs from surviving steps.
	var keptDiffs []localtools.FileDiff
	for _, st := range conv.Steps {
		if st.ToolDiff != nil {
			keptDiffs = append(keptDiffs, *st.ToolDiff)
		}
	}
	conv.FileDiffs = keptDiffs
	if len(conv.CompactedAtStepIndices) > 0 {
		keptCompact := conv.CompactedAtStepIndices[:0]
		for _, idx := range conv.CompactedAtStepIndices {
			if int(idx) < stepIndex {
				keptCompact = append(keptCompact, idx)
			}
		}
		if len(keptCompact) > 0 {
			conv.CompactedAtStepIndices = append([]int32(nil), keptCompact...)
		} else {
			conv.CompactedAtStepIndices = nil
		}
	}
	if conv.ContextUsage != nil && conv.ContextUsage.LastUsageStepIndex >= stepIndex {
		conv.ContextUsage = nil
	}
	conv.PendingInteraction = nil
	conv.PendingMessages = nil
	conv.Status = StatusIdle
	conv.UpdatedAt = time.Now().UTC().Format(time.RFC3339)
	// Refresh LastUserInputTime to the newest surviving user step.
	conv.LastUserInputTime = conv.CreatedAt
	for i := len(conv.Steps) - 1; i >= 0; i-- {
		if conv.Steps[i].Kind == chatconverters.StepUserInput && !conv.Steps[i].CreatedAt.IsZero() {
			conv.LastUserInputTime = conv.Steps[i].CreatedAt.UTC().Format(time.RFC3339)
			break
		}
	}
	m.mu.Unlock()

	m.saveConversation(conv)
	m.broadcastConversation(conv)
	return &cortexpb.RevertMetadata{RevertedUris: revertedURIs}, nil
}

// ForkConversation duplicates sourceCascadeID up to forkAtStep (exclusive, or full length if <= 0)
// into a brand-new persisted conversation, optionally binding it to a new workspace/worktree.
func (m *Manager) ForkConversation(
	sourceCascadeID string,
	forkAtStep int,
	targetWorkspaceURIs []string,
	targetProjectID string,
	targetEnvID string,
) (*Conversation, int, error) {
	src, ok := m.GetConversation(sourceCascadeID)
	if !ok {
		return nil, 0, fmt.Errorf("source cascade %q not found", sourceCascadeID)
	}
	cut := forkAtStep
	if cut <= 0 || cut > len(src.Steps) {
		cut = len(src.Steps)
	}

	wsURIs := append([]string(nil), src.WorkspaceURIs...)
	wsPaths := append([]string(nil), src.WorkspacePaths...)
	if len(targetWorkspaceURIs) > 0 {
		wsURIs = append([]string(nil), targetWorkspaceURIs...)
		wsPaths = wsPaths[:0]
		for _, u := range wsURIs {
			if p := fileURIToPath(u); p != "" {
				wsPaths = append(wsPaths, p)
			}
		}
	}
	projID := targetProjectID
	envID := targetEnvID
	if projID == "" {
		if len(targetWorkspaceURIs) > 0 && m.cfg.ProjectIDResolver != nil && len(wsPaths) > 0 {
			projID, envID = m.cfg.ProjectIDResolver(wsPaths)
		}
		if projID == "" {
			projID = src.ProjectID
			envID = src.EnvironmentID
		}
	}

	now := time.Now().UTC().Format(time.RFC3339)
	newSteps := make([]chatconverters.TrajectoryStep, cut)
	copy(newSteps, src.Steps[:cut])
	var newTurns []TurnInfo
	for _, t := range src.Turns {
		if t.StartStepIndex < cut {
			newTurns = append(newTurns, t)
		}
	}
	var newDiffs []localtools.FileDiff
	for _, st := range newSteps {
		if st.ToolDiff != nil {
			newDiffs = append(newDiffs, *st.ToolDiff)
		}
	}

	summary := strings.TrimSpace(src.Summary)
	if summary == "" {
		summary = "Forked Conversation"
	} else if !strings.HasSuffix(summary, "(Fork)") {
		summary = summary + " (Fork)"
	}

	forked := &Conversation{
		ID:                uuid.NewString(),
		TrajectoryID:      uuid.NewString(),
		Source:            src.Source,
		WorkspaceURIs:     wsURIs,
		WorkspacePaths:    wsPaths,
		ProjectID:         projID,
		EnvironmentID:     envID,
		Summary:           summary,
		CreatedAt:         now,
		UpdatedAt:         now,
		LastUserInputTime: now,
		Status:            StatusIdle,
		LastModel:         src.LastModel,
		Turns:             newTurns,
		Steps:             newSteps,
		FileDiffs:         newDiffs,
		TurnCounter:       len(newTurns),
		PermissionPreset:  src.PermissionPreset,
		SessionGrants:     src.SessionGrants.Clone(),
		ParentCascadeID:   src.ID,
		EnableSwarmTools:  src.EnableSwarmTools,
	}

	m.mu.Lock()
	m.convs[forked.ID] = forked
	m.mu.Unlock()

	m.saveConversation(forked)
	m.broadcastConversation(forked)
	return forked, cut, nil
}

// SearchConversations searches all conversations across titles, workspace names,
// user messages, and agent responses, returning ranked matches with highlight offsets.
func (m *Manager) SearchConversations(
	query string,
	limit int,
	filters *lspb.SearchConversationsFilters,
) []*lspb.ConversationSearchResult {
	if limit <= 0 {
		limit = 50
	}
	q := strings.TrimSpace(query)
	qLower := strings.ToLower(q)

	m.mu.RLock()
	convs := make([]*Conversation, 0, len(m.convs))
	for _, c := range m.convs {
		convs = append(convs, c)
	}
	m.mu.RUnlock()

	type scored struct {
		res   *lspb.ConversationSearchResult
		score int
		ts    time.Time
	}
	var hits []scored

	archivedOnly := filters != nil && filters.GetArchivedOnly()
	includeSide := filters != nil && filters.GetIncludeSideQuestions()

	for _, c := range convs {
		if archivedOnly && !c.Annotations.Archived {
			continue
		}
		if !archivedOnly && c.Annotations.Archived && q == "" {
			continue
		}
		if !includeSide && c.ParentCascadeID != "" && c.SwarmID != "" {
			continue
		}

		wsName := ""
		if len(c.WorkspacePaths) > 0 {
			wsName = filepath.Base(c.WorkspacePaths[0])
		}
		modTime := parseTimeFallback(c.UpdatedAt, c.CreatedAt)
		needsAttn := c.PendingInteraction != nil || c.Annotations.MarkedAsUnread

		if qLower == "" {
			snippet := firstUserPreview(c)
			hits = append(hits, scored{
				res: &lspb.ConversationSearchResult{
					CascadeId:        c.ID,
					Title:            c.Summary,
					WorkspaceName:    wsName,
					Snippet:          snippet,
					LastModifiedTime: timestamppb.New(modTime),
					NeedsAttention:   needsAttn,
					MatchSource:      lspb.MatchSource_MATCH_SOURCE_TITLE,
					Archived:         c.Annotations.Archived,
				},
				score: 1,
				ts:    modTime,
			})
			continue
		}

		titleRanges := findAllMatchRanges(c.Summary, qLower)
		wsRanges := findAllMatchRanges(wsName, qLower)

		bestSource := lspb.MatchSource_MATCH_SOURCE_UNSPECIFIED
		score := 0
		snippet := ""
		var snippetRanges []*lspb.StringMatchRange
		var matchedStep *int32

		if len(titleRanges) > 0 {
			bestSource = lspb.MatchSource_MATCH_SOURCE_TITLE
			score = 100
			snippet = firstUserPreview(c)
		}
		if len(wsRanges) > 0 && score < 80 {
			bestSource = lspb.MatchSource_MATCH_SOURCE_WORKSPACE
			score = 80
			if snippet == "" {
				snippet = firstUserPreview(c)
			}
		}

		// Search user steps first, then agent responses.
		for i := len(c.Steps) - 1; i >= 0; i-- {
			st := c.Steps[i]
			switch st.Kind {
			case chatconverters.StepUserInput:
				if idx := strings.Index(strings.ToLower(st.UserText), qLower); idx >= 0 {
					if score < 70 || bestSource == lspb.MatchSource_MATCH_SOURCE_TITLE {
						s, ranges := buildSnippetAround(st.UserText, qLower, idx, 160)
						snippet = s
						snippetRanges = ranges
						idx32 := int32(i)
						matchedStep = &idx32
						if score < 70 {
							bestSource = lspb.MatchSource_MATCH_SOURCE_USER
							score = 70
						}
					}
				}
			case chatconverters.StepPlannerResponse:
				if idx := strings.Index(strings.ToLower(st.ResponseText), qLower); idx >= 0 {
					if score < 50 {
						s, ranges := buildSnippetAround(st.ResponseText, qLower, idx, 160)
						snippet = s
						snippetRanges = ranges
						idx32 := int32(i)
						matchedStep = &idx32
						bestSource = lspb.MatchSource_MATCH_SOURCE_AGENT
						score = 50
					}
				}
			}
			if score >= 70 && matchedStep != nil {
				break
			}
		}

		if score == 0 {
			continue
		}
		if c.Annotations.Pinned {
			score += 5
		}
		hits = append(hits, scored{
			res: &lspb.ConversationSearchResult{
				CascadeId:          c.ID,
				Title:              c.Summary,
				WorkspaceName:      wsName,
				Snippet:            snippet,
				LastModifiedTime:   timestamppb.New(modTime),
				NeedsAttention:     needsAttn,
				TitleMatchRanges:   titleRanges,
				SnippetMatchRanges: snippetRanges,
				MatchSource:        bestSource,
				Archived:           c.Annotations.Archived,
				MatchedStepIndex:   matchedStep,
			},
			score: score,
			ts:    modTime,
		})
	}

	sort.Slice(hits, func(i, j int) bool {
		if hits[i].score != hits[j].score {
			return hits[i].score > hits[j].score
		}
		return hits[i].ts.After(hits[j].ts)
	})
	if len(hits) > limit {
		hits = hits[:limit]
	}
	out := make([]*lspb.ConversationSearchResult, len(hits))
	for i := range hits {
		out[i] = hits[i].res
	}
	return out
}

func firstUserPreview(c *Conversation) string {
	for _, st := range c.Steps {
		if st.Kind == chatconverters.StepUserInput && strings.TrimSpace(st.UserText) != "" {
			s := strings.TrimSpace(strings.ReplaceAll(st.UserText, "\n", " "))
			if len(s) > 160 {
				s = s[:157] + "..."
			}
			return s
		}
	}
	return ""
}

func findAllMatchRanges(text, qLower string) []*lspb.StringMatchRange {
	if text == "" || qLower == "" {
		return nil
	}
	lower := strings.ToLower(text)
	var out []*lspb.StringMatchRange
	off := 0
	for {
		idx := strings.Index(lower[off:], qLower)
		if idx < 0 {
			break
		}
		start := off + idx
		end := start + len(qLower)
		out = append(out, &lspb.StringMatchRange{
			StartOffset:        int32(start),
			EndOffsetExclusive: int32(end),
		})
		off = end
		if len(out) >= 16 {
			break
		}
	}
	return out
}

func buildSnippetAround(text, qLower string, matchByteIdx, maxLen int) (string, []*lspb.StringMatchRange) {
	clean := strings.ReplaceAll(strings.ReplaceAll(text, "\r\n", " "), "\n", " ")
	start := matchByteIdx - maxLen/3
	if start < 0 {
		start = 0
	}
	end := start + maxLen
	if end > len(clean) {
		end = len(clean)
	}
	prefix := ""
	if start > 0 {
		prefix = "..."
	}
	suffix := ""
	if end < len(clean) {
		suffix = "..."
	}
	snippet := prefix + clean[start:end] + suffix
	return snippet, findAllMatchRanges(snippet, qLower)
}

func parseTimeFallback(primary, fallback string) time.Time {
	for _, raw := range []string{primary, fallback} {
		if raw == "" {
			continue
		}
		if t, err := time.Parse(time.RFC3339Nano, raw); err == nil {
			return t
		}
		if t, err := time.Parse(time.RFC3339, raw); err == nil {
			return t
		}
	}
	return time.Now().UTC()
}

// ConvertTrajectoryToMarkdown exports a conversation as a clean Markdown transcript.
func (m *Manager) ConvertTrajectoryToMarkdown(cascadeID string) (string, error) {
	c, ok := m.GetConversation(cascadeID)
	if !ok {
		return "", fmt.Errorf("cascade %q not found", cascadeID)
	}
	var sb strings.Builder
	title := c.Summary
	if title == "" {
		title = "Conversation " + c.ID
	}
	fmt.Fprintf(&sb, "# %s\n\n", title)
	fmt.Fprintf(&sb, "- **Conversation ID**: `%s`\n", c.ID)
	fmt.Fprintf(&sb, "- **Created**: %s\n", c.CreatedAt)
	if len(c.WorkspacePaths) > 0 {
		fmt.Fprintf(&sb, "- **Workspace**: `%s`\n", c.WorkspacePaths[0])
	}
	sb.WriteString("\n---\n\n")

	for _, st := range c.Steps {
		switch st.Kind {
		case chatconverters.StepUserInput:
			sb.WriteString("## User\n\n")
			sb.WriteString(strings.TrimSpace(st.UserText))
			sb.WriteString("\n\n")
		case chatconverters.StepPlannerResponse:
			if strings.TrimSpace(st.ResponseText) != "" || strings.TrimSpace(st.Thinking) != "" {
				sb.WriteString("## Assistant\n\n")
				if strings.TrimSpace(st.Thinking) != "" {
					sb.WriteString("<details>\n<summary>Thought Process</summary>\n\n")
					sb.WriteString(strings.TrimSpace(st.Thinking))
					sb.WriteString("\n\n</details>\n\n")
				}
				if strings.TrimSpace(st.ResponseText) != "" {
					sb.WriteString(strings.TrimSpace(st.ResponseText))
					sb.WriteString("\n\n")
				}
			}
		case chatconverters.StepToolResult:
			fmt.Fprintf(&sb, "### Tool: `%s`\n\n", st.ToolName)
			if strings.TrimSpace(st.ToolArgsJSON) != "" {
				var pretty map[string]any
				if json.Unmarshal([]byte(st.ToolArgsJSON), &pretty) == nil {
					if b, err := json.MarshalIndent(pretty, "", "  "); err == nil {
						fmt.Fprintf(&sb, "```json\n%s\n```\n\n", string(b))
					}
				}
			}
			if out := strings.TrimSpace(st.ToolOutput); out != "" {
				if len(out) > 4000 {
					out = out[:4000] + "\n... (truncated)"
				}
				fmt.Fprintf(&sb, "```text\n%s\n```\n\n", out)
			}
		}
	}
	return sb.String(), nil
}

// GetTrajectoryFileDiffs aggregates all model-edited file diffs across cascadeID.
func (m *Manager) GetTrajectoryFileDiffs(cascadeID string, filterURIs []string) ([]*cortexpb.TrajectoryFileDiff, []string) {
	c, ok := m.GetConversation(cascadeID)
	if !ok {
		return nil, filterURIs
	}
	filterSet := make(map[string]bool, len(filterURIs))
	for _, u := range filterURIs {
		filterSet[strings.ToLower(filepath.Clean(fileURIToPath(u)))] = true
	}

	type agg struct {
		uri       string
		path      string
		orig      string
		mod       string
		firstStep uint32
		lastStep  uint32
		lastMod   time.Time
		artifact  bool
	}
	byKey := make(map[string]*agg)
	var order []string
	brainDir := ""
	if m.cfg.AppDataDir != "" {
		brainDir = strings.ToLower(filepath.Clean(filepath.Join(m.cfg.AppDataDir, "brain")))
	}

	for i, st := range c.Steps {
		if st.ToolDiff == nil || strings.TrimSpace(st.ToolDiff.Path) == "" {
			continue
		}
		clean := filepath.Clean(st.ToolDiff.Path)
		key := strings.ToLower(clean)
		if len(filterSet) > 0 && !filterSet[key] {
			continue
		}
		a, exists := byKey[key]
		ts := st.CompletedAt
		if ts.IsZero() {
			ts = st.CreatedAt
		}
		if !exists {
			isArt := brainDir != "" && strings.HasPrefix(key, brainDir)
			a = &agg{
				uri:       pathToFileURI(clean),
				path:      clean,
				orig:      st.ToolDiff.OldText,
				mod:       st.ToolDiff.NewText,
				firstStep: uint32(i),
				lastStep:  uint32(i),
				lastMod:   ts,
				artifact:  isArt,
			}
			byKey[key] = a
			order = append(order, key)
		} else {
			a.mod = st.ToolDiff.NewText
			a.lastStep = uint32(i)
			if !ts.IsZero() {
				a.lastMod = ts
			}
		}
	}

	out := make([]*cortexpb.TrajectoryFileDiff, 0, len(order))
	for _, key := range order {
		a := byKey[key]
		h := sha256.Sum256([]byte(a.orig))
		out = append(out, &cortexpb.TrajectoryFileDiff{
			Uri:                  a.uri,
			OriginalContent:      a.orig,
			ModifiedContent:      a.mod,
			IsArtifactFile:       a.artifact,
			LastModifiedAt:       timestamppb.New(a.lastMod),
			HasModelEdited:       true,
			FirstTouchedStepIndex: proto.Uint32(a.firstStep),
			LastTouchedStepIndex:  proto.Uint32(a.lastStep),
			IsNoop:               a.orig == a.mod,
			OriginalContentHash:  h[:],
		})
	}
	return out, nil
}

// GetTurnDiff computes the file diffs for the conversation turn containing stepIndex.
func (m *Manager) GetTurnDiff(
	cascadeID string,
	stepIndex uint32,
	statsOnly bool,
	filterURIs []string,
) (*lspb.GetTurnDiffResponse, error) {
	c, ok := m.GetConversation(cascadeID)
	if !ok {
		return nil, fmt.Errorf("cascade %q not found", cascadeID)
	}
	n := len(c.Steps)
	if n == 0 {
		return &lspb.GetTurnDiffResponse{FileDiffs: map[string]*lspb.FileDiffData{}}, nil
	}

	idx := int(stepIndex)
	if idx >= n {
		idx = n - 1
	}
	// Walk back to the enclosing user input step.
	turnStart := 0
	for i := idx; i >= 0; i-- {
		if c.Steps[i].Kind == chatconverters.StepUserInput {
			turnStart = i
			break
		}
	}
	// Walk forward to the next user input step.
	turnEnd := n
	for i := turnStart + 1; i < n; i++ {
		if c.Steps[i].Kind == chatconverters.StepUserInput {
			turnEnd = i
			break
		}
	}

	filterSet := make(map[string]bool, len(filterURIs))
	for _, u := range filterURIs {
		filterSet[strings.ToLower(filepath.Clean(fileURIToPath(u)))] = true
	}
	brainDir := ""
	if m.cfg.AppDataDir != "" {
		brainDir = strings.ToLower(filepath.Clean(filepath.Join(m.cfg.AppDataDir, "brain")))
	}

	type agg struct {
		uri      string
		orig     string
		mod      string
		created  bool
		artifact bool
	}
	byKey := make(map[string]*agg)
	for i := turnStart; i < turnEnd; i++ {
		fd := c.Steps[i].ToolDiff
		if fd == nil || strings.TrimSpace(fd.Path) == "" {
			continue
		}
		clean := filepath.Clean(fd.Path)
		key := strings.ToLower(clean)
		if len(filterSet) > 0 && !filterSet[key] {
			continue
		}
		if a, exists := byKey[key]; exists {
			a.mod = fd.NewText
		} else {
			byKey[key] = &agg{
				uri:      pathToFileURI(clean),
				orig:     fd.OldText,
				mod:      fd.NewText,
				created:  fd.Created,
				artifact: brainDir != "" && strings.HasPrefix(key, brainDir),
			}
		}
	}

	fileDiffs := make(map[string]*lspb.FileDiffData, len(byKey))
	var totalAdd, totalDel int32
	for _, a := range byKey {
		add, del := computeDiffCounts(&localtools.FileDiff{
			OldText: a.orig,
			NewText: a.mod,
			Created: a.created,
		})
		totalAdd += int32(add)
		totalDel += int32(del)
		data := &lspb.FileDiffData{
			Additions:      int32(add),
			Deletions:      int32(del),
			IsArtifactFile: a.artifact,
		}
		if !statsOnly {
			data.OriginalContents = a.orig
			data.ModifiedContents = a.mod
		}
		fileDiffs[a.uri] = data
	}

	var userInput *cortexpb.CortexStepUserInput
	if turnStart < n && c.Steps[turnStart].Kind == chatconverters.StepUserInput {
		userInput = &cortexpb.CortexStepUserInput{
			UserResponse: c.Steps[turnStart].UserText,
			Items: []*commonpb.TextOrScopeItem{
				{Chunk: &commonpb.TextOrScopeItem_Text{Text: c.Steps[turnStart].UserText}},
			},
		}
	}

	return &lspb.GetTurnDiffResponse{
		FileDiffs:             fileDiffs,
		TotalAdditions:        totalAdd,
		TotalDeletions:        totalDel,
		UserInput:             userInput,
		TurnStartIndex:        int32(turnStart),
		TurnEndIndexExclusive: int32(turnEnd),
	}, nil
}

// UpsertSummaryFromExternal updates or creates a lightweight conversation summary
// when the frontend writes directly via JetboxWriteSummary.
func (m *Manager) UpsertSummaryFromExternal(cascadeID string, summary *jetskicortexpb.CascadeTrajectorySummary) {
	if cascadeID == "" || summary == nil {
		return
	}
	m.mu.Lock()
	conv, exists := m.convs[cascadeID]
	if !exists {
		now := time.Now().UTC().Format(time.RFC3339)
		var wsURIs, wsPaths []string
		for _, ws := range summary.GetWorkspaces() {
			if u := ws.GetWorkspaceFolderAbsoluteUri(); u != "" {
				wsURIs = append(wsURIs, u)
				if p := fileURIToPath(u); p != "" {
					wsPaths = append(wsPaths, p)
				}
			}
		}
		conv = &Conversation{
			ID:                cascadeID,
			TrajectoryID:      summary.GetTrajectoryId(),
			Source:            cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_JETBOX,
			WorkspaceURIs:     wsURIs,
			WorkspacePaths:    wsPaths,
			Summary:           summary.GetSummary(),
			CreatedAt:         now,
			UpdatedAt:         now,
			LastUserInputTime: now,
			Status:            StatusIdle,
		}
		if conv.TrajectoryID == "" {
			conv.TrajectoryID = uuid.NewString()
		}
		if tm := summary.GetTrajectoryMetadata(); tm != nil {
			conv.ProjectID = tm.GetProjectId()
			conv.EnvironmentID = tm.GetEnvironmentId()
		}
		m.convs[cascadeID] = conv
	} else {
		if s := strings.TrimSpace(summary.GetSummary()); s != "" {
			conv.Summary = s
		}
		if tm := summary.GetTrajectoryMetadata(); tm != nil {
			if tm.GetProjectId() != "" {
				conv.ProjectID = tm.GetProjectId()
			}
			if tm.GetEnvironmentId() != "" {
				conv.EnvironmentID = tm.GetEnvironmentId()
			}
		}
		conv.UpdatedAt = time.Now().UTC().Format(time.RFC3339)
	}
	m.mu.Unlock()
	if ann := summary.GetAnnotations(); ann != nil {
		m.ApplyConversationAnnotations(cascadeID, ann, true)
		return
	}
	m.saveConversation(conv)
	m.broadcastConversation(conv)
}

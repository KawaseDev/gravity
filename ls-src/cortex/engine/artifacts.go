package engine

import (
	"fmt"
	"io/fs"
	"path/filepath"
	"sort"
	"strings"
	"time"

	"lsrestored/cortex/localtools"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
)

// ArtifactSnapshotEntry mirrors exa.cortex_pb.ArtifactSnapshot for UI state streaming
// (AgentStateUpdate.artifactSnapshotsUpdate) and prompt context (# Artifacts).
type ArtifactSnapshotEntry struct {
	Name       string                       `json:"artifactName"`
	Path       string                       `json:"-"`
	URI        string                       `json:"artifactAbsoluteUri"`
	LastEdited time.Time                    `json:"-"`
	Metadata   *localtools.ArtifactMetadata `json:"artifactMetadata,omitempty"`
}

func (m *Manager) conversationArtifactDirs(conv *Conversation) (brainBase, convDir, rootDir string) {
	if m == nil || m.cfg.AppDataDir == "" || conv == nil {
		return "", "", ""
	}
	brainBase = filepath.Join(m.cfg.AppDataDir, "brain")
	convDir = filepath.Join(brainBase, conv.ID)
	if conv.ParentCascadeID != "" {
		rootID := m.resolveRootConversationID(conv.ID)
		if rootID != "" && rootID != conv.ID {
			rootDir = filepath.Join(brainBase, rootID)
		}
	}
	return brainBase, convDir, rootDir
}

func (m *Manager) resolveRootConversationID(cascadeID string) string {
	m.mu.RLock()
	defer m.mu.RUnlock()
	cur := cascadeID
	visited := make(map[string]bool)
	for cur != "" && !visited[cur] {
		visited[cur] = true
		c := m.convs[cur]
		if c == nil || c.ParentCascadeID == "" {
			return cur
		}
		cur = c.ParentCascadeID
	}
	return cascadeID
}

// scanConversationArtifacts enumerates live artifacts inside <appDataDir>/brain/<cascadeID>/
// sorted by most recently edited first (mirroring GetAllArtifactsSnapshotsInDirNoContent @0x140cedd60).
func scanConversationArtifacts(appDataDir, cascadeID string) []ArtifactSnapshotEntry {
	if appDataDir == "" || cascadeID == "" {
		return nil
	}
	dir := filepath.Join(appDataDir, "brain", cascadeID)
	var entries []ArtifactSnapshotEntry
	_ = filepath.WalkDir(dir, func(p string, d fs.DirEntry, err error) error {
		if err != nil {
			return nil
		}
		if d.IsDir() {
			if p != dir {
				name := strings.ToLower(d.Name())
				if name == ".system_generated" || name == ".user_uploaded" || name == "browser_sandbox" || name == "scratch" {
					return filepath.SkipDir
				}
			}
			return nil
		}
		if localtools.IsSkippedArtifactSubpath(p) {
			return nil
		}
		info, ierr := d.Info()
		if ierr != nil {
			return nil
		}
		meta, _ := localtools.ReadArtifactMetadataFile(p)
		rel, rerr := filepath.Rel(dir, p)
		name := filepath.Base(p)
		if rerr == nil && rel != "" {
			name = filepath.ToSlash(rel)
		}
		baseName := strings.TrimSuffix(name, filepath.Ext(name))
		entries = append(entries, ArtifactSnapshotEntry{
			Name:       baseName,
			Path:       p,
			URI:        pathToFileURI(p),
			LastEdited: info.ModTime().UTC(),
			Metadata:   meta,
		})
		return nil
	})
	sort.SliceStable(entries, func(i, j int) bool {
		if !entries[i].LastEdited.Equal(entries[j].LastEdited) {
			return entries[i].LastEdited.After(entries[j].LastEdited)
		}
		return entries[i].URI < entries[j].URI
	})
	return entries
}

// formatArtifactsPromptSection mirrors DefaultSerializer.appendArtifactSnapshots (@0x141e35080).
func formatArtifactsPromptSection(entries []ArtifactSnapshotEntry) string {
	if len(entries) == 0 {
		return ""
	}
	var sb strings.Builder
	fmt.Fprintf(&sb, "# Artifacts\nYou have the %d following artifacts written to the artifacts directory:\n", len(entries))
	for _, e := range entries {
		fmt.Fprintf(&sb, "[ARTIFACT: %s]\nPath: %s\nLast Edited: %s\n", e.Name, e.URI, e.LastEdited.Format(time.RFC3339))
		if e.Metadata != nil && e.Metadata.Summary != "" {
			fmt.Fprintf(&sb, "Summary: %s\n", e.Metadata.Summary)
		}
	}
	return strings.TrimRight(sb.String(), "\n")
}

// buildArtifactSnapshotsUpdateJSON builds AgentStateUpdate.artifactSnapshotsUpdate.
func buildArtifactSnapshotsUpdateJSON(appDataDir, cascadeID string) map[string]any {
	entries := scanConversationArtifacts(appDataDir, cascadeID)
	if len(entries) == 0 {
		return nil
	}
	indices := make([]int, len(entries))
	snaps := make([]map[string]any, len(entries))
	for i, e := range entries {
		indices[i] = i
		obj := map[string]any{
			"artifactName":        e.Name,
			"artifactAbsoluteUri": e.URI,
			"lastEdited":          e.LastEdited.Format(time.RFC3339Nano),
		}
		if e.Metadata != nil {
			obj["artifactMetadata"] = artifactMetaToJSON(e.Metadata)
		}
		snaps[i] = obj
	}
	return map[string]any{
		"indices":           indices,
		"artifactSnapshots": snaps,
		"totalLength":       len(snaps),
	}
}

func artifactMetaToJSON(meta *localtools.ArtifactMetadata) map[string]any {
	if meta == nil {
		return nil
	}
	out := map[string]any{
		"userFacing":      meta.UserFacing,
		"requestFeedback": meta.RequestFeedback,
	}
	if meta.Summary != "" {
		out["summary"] = meta.Summary
	}
	if meta.CreatedAt != "" {
		out["createdAt"] = meta.CreatedAt
	}
	if meta.UpdatedAt != "" {
		out["updatedAt"] = meta.UpdatedAt
	}
	if meta.Version > 0 {
		out["version"] = meta.Version
	}
	return out
}

// processUserReviewComments handles artifact approvals (clicking "Proceed" on a plan),
// inline artifact comments, file diff comments, and file comments submitted via
// SendUserCascadeMessage (mirroring buildOutputStringForArtifactComments @0x141a09980).
func processUserReviewComments(
	artifactComments []*commonpb.ArtifactComment,
	fileDiffComments []*commonpb.FileDiffComment,
	fileComments []*commonpb.FileComment,
) string {
	var sections []string

	if len(artifactComments) > 0 {
		byURI := make(map[string][]*commonpb.ArtifactComment)
		var uris []string
		for _, c := range artifactComments {
			if c == nil {
				continue
			}
			uri := strings.TrimSpace(c.GetArtifactUri())
			if uri == "" {
				uri = "(artifact)"
			}
			if _, ok := byURI[uri]; !ok {
				uris = append(uris, uri)
			}
			byURI[uri] = append(byURI[uri], c)
			if c.GetApprovalStatus() == commonpb.ArtifactApprovalStatus_ARTIFACT_APPROVAL_STATUS_APPROVED {
				if p := fileURIToPath(uri); p != "" {
					_ = localtools.ClearArtifactFeedbackRequest(p)
				}
			}
		}
		sort.Strings(uris)
		for _, uri := range uris {
			var lines []string
			approved := false
			for _, c := range byURI[uri] {
				if c.GetApprovalStatus() == commonpb.ArtifactApprovalStatus_ARTIFACT_APPROVAL_STATUS_APPROVED {
					approved = true
				}
				if txt := strings.TrimSpace(c.GetComment()); txt != "" {
					lines = append(lines, fmt.Sprintf("- Comment: %s", txt))
				}
			}
			header := fmt.Sprintf("User feedback on artifact %s:", uri)
			if approved {
				header = fmt.Sprintf("User approved artifact %s (Proceed).", uri)
			}
			if len(lines) > 0 {
				sections = append(sections, header+"\n"+strings.Join(lines, "\n"))
			} else {
				sections = append(sections, header)
			}
		}
	}

	if len(fileDiffComments) > 0 {
		var lines []string
		for _, c := range fileDiffComments {
			if c == nil {
				continue
			}
			for _, info := range c.GetDiffCommentInfos() {
				if txt := strings.TrimSpace(info.GetComment()); txt != "" {
					lines = append(lines, fmt.Sprintf("- %s: %s", c.GetFileUri(), txt))
				}
			}
		}
		if len(lines) > 0 {
			sections = append(sections, "User comments on file diffs:\n"+strings.Join(lines, "\n"))
		}
	}

	if len(fileComments) > 0 {
		var lines []string
		for _, c := range fileComments {
			if c == nil {
				continue
			}
			for _, info := range c.GetFileCommentInfos() {
				if txt := strings.TrimSpace(info.GetComment()); txt != "" {
					lines = append(lines, fmt.Sprintf("- %s: %s", c.GetFileUri(), txt))
				}
			}
		}
		if len(lines) > 0 {
			sections = append(sections, "User comments on files:\n"+strings.Join(lines, "\n"))
		}
	}

	return strings.Join(sections, "\n\n")
}

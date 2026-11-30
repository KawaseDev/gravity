package engine

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"time"

	"lsrestored/cortex/chatconverters"
	"lsrestored/cortex/localtools"
	diffpb "lsrestored/gen/third_party/jetski/diff_action_pb/diff_action_go_proto"
)

// GetCodeActionDiff builds a unified DiffBlock for a write_file / edit_file step
// so clicking the +N -M badge in the Antigravity UI opens the real diff viewer.
func (m *Manager) GetCodeActionDiff(cascadeID string, stepIndex int) *diffpb.DiffBlock {
	m.mu.RLock()
	defer m.mu.RUnlock()
	conv, ok := m.convs[cascadeID]
	if !ok || stepIndex < 0 || stepIndex >= len(conv.Steps) {
		return nil
	}
	st := conv.Steps[stepIndex]
	if st.ToolDiff == nil {
		return nil
	}
	return buildUnifiedDiffBlock(st.ToolDiff)
}

func buildUnifiedDiffBlock(fd *localtools.FileDiff) *diffpb.DiffBlock {
	if fd == nil {
		return nil
	}
	oldLines := splitLines(fd.OldText)
	newLines := splitLines(fd.NewText)

	// Trim common prefix and suffix to build a clean unified diff block.
	prefix := 0
	for prefix < len(oldLines) && prefix < len(newLines) && oldLines[prefix] == newLines[prefix] {
		prefix++
	}
	oldEnd := len(oldLines)
	newEnd := len(newLines)
	for oldEnd > prefix && newEnd > prefix && oldLines[oldEnd-1] == newLines[newEnd-1] {
		oldEnd--
		newEnd--
	}

	var lines []*diffpb.UnifiedDiff_UnifiedDiffLine
	for i := 0; i < prefix; i++ {
		lines = append(lines, &diffpb.UnifiedDiff_UnifiedDiffLine{
			Text: oldLines[i],
			Type: diffpb.UnifiedDiffLineType_UNIFIED_DIFF_LINE_TYPE_UNCHANGED,
		})
	}
	for i := prefix; i < oldEnd; i++ {
		lines = append(lines, &diffpb.UnifiedDiff_UnifiedDiffLine{
			Text: oldLines[i],
			Type: diffpb.UnifiedDiffLineType_UNIFIED_DIFF_LINE_TYPE_DELETE,
		})
	}
	for i := prefix; i < newEnd; i++ {
		lines = append(lines, &diffpb.UnifiedDiff_UnifiedDiffLine{
			Text: newLines[i],
			Type: diffpb.UnifiedDiffLineType_UNIFIED_DIFF_LINE_TYPE_INSERT,
		})
	}
	for i := oldEnd; i < len(oldLines); i++ {
		lines = append(lines, &diffpb.UnifiedDiff_UnifiedDiffLine{
			Text: oldLines[i],
			Type: diffpb.UnifiedDiffLineType_UNIFIED_DIFF_LINE_TYPE_UNCHANGED,
		})
	}

	return &diffpb.DiffBlock{
		StartLine: 1,
		EndLine:   int32(maxInt(len(newLines), 1)),
		UnifiedDiff: &diffpb.UnifiedDiff{
			Lines: lines,
		},
	}
}

func computeDiffCounts(fd *localtools.FileDiff) (additions, deletions int) {
	if fd == nil {
		return 0, 0
	}
	oldLines := splitLines(fd.OldText)
	newLines := splitLines(fd.NewText)
	if fd.Created || fd.OldText == "" {
		return len(newLines), 0
	}
	prefix := 0
	for prefix < len(oldLines) && prefix < len(newLines) && oldLines[prefix] == newLines[prefix] {
		prefix++
	}
	oldEnd := len(oldLines)
	newEnd := len(newLines)
	for oldEnd > prefix && newEnd > prefix && oldLines[oldEnd-1] == newLines[newEnd-1] {
		oldEnd--
		newEnd--
	}
	return newEnd - prefix, oldEnd - prefix
}

func splitLines(s string) []string {
	if s == "" {
		return nil
	}
	s = strings.ReplaceAll(s, "\r\n", "\n")
	lines := strings.Split(s, "\n")
	if len(lines) > 0 && lines[len(lines)-1] == "" {
		lines = lines[:len(lines)-1]
	}
	return lines
}

func maxInt(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func buildAgentStateUpdateJSON(c *Conversation) map[string]any {
	indices := make([]int, len(c.Steps))
	stepsJSON := make([]map[string]any, len(c.Steps))
	lastStepType := "CORTEX_STEP_TYPE_UNSPECIFIED"

	workDir := ""
	if len(c.WorkspacePaths) > 0 {
		workDir = c.WorkspacePaths[0]
	}

	for i, st := range c.Steps {
		indices[i] = i
		createdTS := st.CreatedAt.UTC().Format(time.RFC3339Nano)
		viewableTime := st.ViewableAt
		if viewableTime.IsZero() {
			viewableTime = st.CreatedAt
		}
		viewableTS := viewableTime.UTC().Format(time.RFC3339Nano)

		baseMeta := map[string]any{
			"createdAt":  createdTS,
			"viewableAt": viewableTS,
			"sourceTrajectoryStepInfo": map[string]any{
				"trajectoryId": c.TrajectoryID,
				"cascadeId":    c.ID,
				"stepIndex":    i,
			},
		}
		if !st.CompletedAt.IsZero() {
			baseMeta["completedAt"] = st.CompletedAt.UTC().Format(time.RFC3339Nano)
		}

		switch st.Kind {
		case chatconverters.StepSystemMessage:
			baseMeta["completedAt"] = createdTS
			baseMeta["source"] = "CORTEX_STEP_SOURCE_SYSTEM"
			if st.IsInterruptingStep {
				baseMeta["isInterruptingStep"] = true
			}
			sysObj := map[string]any{
				"message": st.UserText,
			}
			if st.SystemSenderID != "" {
				sysObj["agentMessage"] = map[string]any{
					"sender":    st.SystemSenderID,
					"recipient": c.ID,
					"content":   st.UserText,
				}
			}
			titlePrefix := "Message from"
			var titleParts []map[string]any
			if st.SystemSenderID != "" && st.SystemSenderID != "system" && st.SystemSenderID != "swarm" {
				titleParts = []map[string]any{{
					"agent": map[string]any{
						"conversationId": st.SystemSenderID,
						"title":          st.SystemSenderTitle,
						"subtitle":       st.SystemSenderSubtitle,
					},
				}}
			} else if st.SystemDisplayTitle != "" {
				titlePrefix = ""
				titleParts = []map[string]any{{"text": st.SystemDisplayTitle}}
			} else {
				titlePrefix = ""
				titleParts = []map[string]any{{"text": "System message"}}
			}
			ri := map[string]any{
				"titleParts": titleParts,
			}
			if titlePrefix != "" {
				ri["titlePrefix"] = titlePrefix
			}
			sysObj["renderInfo"] = ri
			stepsJSON[i] = map[string]any{
				"type":          "CORTEX_STEP_TYPE_SYSTEM_MESSAGE",
				"status":        "CORTEX_STEP_STATUS_DONE",
				"metadata":      baseMeta,
				"systemMessage": sysObj,
			}
			lastStepType = "CORTEX_STEP_TYPE_SYSTEM_MESSAGE"

		case chatconverters.StepUserInput:
			baseMeta["completedAt"] = createdTS
			baseMeta["source"] = "CORTEX_STEP_SOURCE_USER_EXPLICIT"
			if st.IsInterruptingStep {
				baseMeta["isInterruptingStep"] = true
			}
			var itemsVal any = []map[string]any{{"text": st.UserText}}
			if len(st.UserItemsJSON) > 0 {
				var parsed []any
				if err := json.Unmarshal(st.UserItemsJSON, &parsed); err == nil && len(parsed) > 0 {
					itemsVal = parsed
				}
			}
			uiObj := map[string]any{
				"userResponse": st.UserText,
				"items":        itemsVal,
			}
			if st.ClientMessageID != "" {
				uiObj["clientMessageId"] = st.ClientMessageID
			}
			if len(st.Tags) > 0 {
				uiObj["tags"] = st.Tags
			}
			if len(st.Media) > 0 {
				mediaOut := make([]map[string]any, 0, len(st.Media))
				for _, ma := range st.Media {
					mObj := map[string]any{"mimeType": ma.MIMEType}
					if ma.URI != "" {
						mObj["uri"] = ma.URI
					}
					if ma.DisplayName != "" {
						mObj["description"] = ma.DisplayName
					}
					mediaOut = append(mediaOut, mObj)
				}
				uiObj["media"] = mediaOut
			}
			stepsJSON[i] = map[string]any{
				"type":      "CORTEX_STEP_TYPE_USER_INPUT",
				"status":    "CORTEX_STEP_STATUS_DONE",
				"metadata":  baseMeta,
				"userInput": uiObj,
			}
			lastStepType = "CORTEX_STEP_TYPE_USER_INPUT"

		case chatconverters.StepPlannerResponse:
			stepStatus := "CORTEX_STEP_STATUS_DONE"
			if c.Status == StatusRunning && i == len(c.Steps)-1 && st.CompletedAt.IsZero() {
				stepStatus = "CORTEX_STEP_STATUS_GENERATING"
			}
			baseMeta["generatorModel"] = c.LastModel.String()
			if stepStatus == "CORTEX_STEP_STATUS_DONE" && st.CompletedAt.IsZero() {
				baseMeta["completedAt"] = createdTS
			}
			var tcs []map[string]any
			for _, tc := range st.ToolCalls {
				tcs = append(tcs, map[string]any{
					"id":            tc.ID,
					"name":          tc.Name,
					"argumentsJson": tc.ArgumentsJSON,
				})
			}
			pr := map[string]any{
				"thinking": st.Thinking,
				"response": st.ResponseText,
			}
			if st.ResponseText != "" {
				pr["modifiedResponse"] = st.ResponseText
			}
			if st.ThinkingDurationMs > 0 {
				pr["thinkingDuration"] = fmt.Sprintf("%.3fs", float64(st.ThinkingDurationMs)/1000.0)
			}
			if len(tcs) > 0 {
				pr["toolCalls"] = tcs
			}
			stepsJSON[i] = map[string]any{
				"type":            "CORTEX_STEP_TYPE_PLANNER_RESPONSE",
				"status":          stepStatus,
				"metadata":        baseMeta,
				"plannerResponse": pr,
			}
			lastStepType = "CORTEX_STEP_TYPE_PLANNER_RESPONSE"

		case chatconverters.StepToolResult:
			stepObj, stType := buildTypedToolStepJSON(st, baseMeta, workDir)
			stepsJSON[i] = stepObj
			lastStepType = stType

		case chatconverters.StepClassifierBlocked:
			baseMeta["completedAt"] = createdTS
			baseMeta["source"] = "CORTEX_STEP_SOURCE_MODEL"
			stepsJSON[i] = map[string]any{
				"type":     "CORTEX_STEP_TYPE_ERROR_MESSAGE",
				"status":   "CORTEX_STEP_STATUS_DONE",
				"metadata": baseMeta,
				"errorMessage": map[string]any{
					"shouldShowUser":  true,
					"shouldShowModel": false,
					"error": map[string]any{
						"userErrorMessage": "Output classifier triggered",
						"shortError":       "Output classifier triggered",
						"fullError":        "output_classifier_triggered",
						"isBenign":         true,
					},
				},
			}
			lastStepType = "CORTEX_STEP_TYPE_ERROR_MESSAGE"

		case chatconverters.StepCheckpoint:
			baseMeta["completedAt"] = createdTS
			baseMeta["source"] = "CORTEX_STEP_SOURCE_SYSTEM"
			cpObj := map[string]any{}
			if cp := st.Checkpoint; cp != nil {
				cpObj["checkpointIndex"] = cp.CheckpointIndex
				cpObj["includedStepIndexStart"] = cp.IncludedStepIndexStart
				cpObj["includedStepIndexEnd"] = cp.IncludedStepIndexEnd
				if cp.UserIntent != "" {
					cpObj["userIntent"] = cp.UserIntent
				}
				if cp.SessionSummary != "" {
					cpObj["sessionSummary"] = cp.SessionSummary
				}
				if cp.CodeChangeSummary != "" {
					cpObj["codeChangeSummary"] = cp.CodeChangeSummary
				}
				if cp.ModelSummarizationFailed {
					cpObj["modelSummarizationFailed"] = true
				}
				if cp.UsedFallbackSummary {
					cpObj["usedFallbackSummary"] = true
				}
				if len(cp.CapturedUserRequests) > 0 {
					capReqs := make([]map[string]any, 0, len(cp.CapturedUserRequests))
					for _, r := range cp.CapturedUserRequests {
						capReqs = append(capReqs, map[string]any{"text": r})
					}
					cpObj["capturedUserRequests"] = capReqs
				}
			}
			stepsJSON[i] = map[string]any{
				"type":       "CORTEX_STEP_TYPE_CHECKPOINT",
				"status":     "CORTEX_STEP_STATUS_DONE",
				"metadata":   baseMeta,
				"checkpoint": cpObj,
			}
			lastStepType = "CORTEX_STEP_TYPE_CHECKPOINT"
		}
	}

	trajMeta := map[string]any{
		"createdAt":     c.CreatedAt,
		"workspaceUris": c.WorkspaceURIs,
	}
	if c.ProjectID != "" {
		trajMeta["projectId"] = c.ProjectID
	}
	if c.EnvironmentID != "" {
		trajMeta["environmentId"] = c.EnvironmentID
	}
	if c.ParentCascadeID != "" {
		trajMeta["parentConversationId"] = c.ParentCascadeID
	}
	if c.SubagentSpec != nil {
		trajMeta["subagentSpec"] = map[string]any{
			"typeName": c.SubagentSpec.TypeName,
			"role":     c.SubagentSpec.Role,
		}
	}

	fullyIdle := c.Status == StatusIdle
	upd := map[string]any{
		"conversationId":     c.ID,
		"trajectoryId":       c.TrajectoryID,
		"status":             c.Status,
		"executableStatus":   c.Status,
		"executorLoopStatus": c.Status,
		"fullyIdle":          fullyIdle,
		"turnsUpdate": map[string]any{
			"turns":       c.Turns,
			"totalLength": len(c.Turns),
		},
		"mainTrajectoryUpdate": map[string]any{
			"trajectoryType": "CORTEX_TRAJECTORY_TYPE_CASCADE",
			"status":         c.Status,
			"lastStepType":   lastStepType,
			"fullyIdle":      fullyIdle,
			"metadata":       trajMeta,
			"stepsUpdate": map[string]any{
				"indices":     indices,
				"steps":       stepsJSON,
				"totalLength": len(stepsJSON),
				"pageBounds":  map[string]any{"startIndex": 0, "endIndexExclusive": len(stepsJSON)},
			},
		},
	}
	pendingIdx := make([]int, len(c.PendingMessages))
	pendingOut := make([]map[string]any, len(c.PendingMessages))
	for i, pm := range c.PendingMessages {
		pendingIdx[i] = i
		pendingOut[i] = pm.ToAgentMessageJSON()
	}
	upd["pendingAgentMessagesUpdate"] = map[string]any{
		"indices":              pendingIdx,
		"pendingAgentMessages": pendingOut,
		"totalLength":          len(pendingOut),
	}
	if len(c.FileDiffs) > 0 {
		dIdx := make([]int, len(c.FileDiffs))
		diffsOut := make([]map[string]any, len(c.FileDiffs))
		for i, fd := range c.FileDiffs {
			dIdx[i] = i
			entry := map[string]any{
				"uri":             pathToFileURI(fd.Path),
				"path":            fd.Path,
				"originalContent": fd.OldText,
				"modifiedContent": fd.NewText,
				"oldText":         fd.OldText,
				"newText":         fd.NewText,
				"created":         fd.Created,
				"isArtifactFile":  fd.IsArtifactFile,
				"hasModelEdited":  true,
			}
			if fd.Timestamp != "" {
				entry["lastModifiedAt"] = fd.Timestamp
				entry["timestamp"] = fd.Timestamp
			}
			diffsOut[i] = entry
		}
		upd["trajectoryFileDiffsUpdate"] = map[string]any{
			"indices":             dIdx,
			"trajectoryFileDiffs": diffsOut,
			"totalLength":         len(diffsOut),
		}
	}
	termReason := c.LastTerminationReason
	if termReason == "" {
		termReason = "EXECUTOR_TERMINATION_REASON_UNSPECIFIED"
	}
	lastIdx := len(c.Steps) - 1
	if lastIdx < 0 {
		lastIdx = 0
	}
	upd["executorMetadata"] = map[string]any{
		"terminationReason": termReason,
		"lastStepIdx":       lastIdx,
	}
	if len(c.CompactedAtStepIndices) > 0 {
		upd["compactionInfo"] = map[string]any{
			"compactedAtStepIndices": c.CompactedAtStepIndices,
		}
	}
	if cu := c.ContextUsage; cu != nil && cu.MaxContextTokens > 0 {
		var groups []map[string]any
		if cu.SystemPromptTokens > 0 {
			groups = append(groups, map[string]any{
				"name":      "System prompt",
				"type":      "TOKEN_TYPE_SYSTEM_PROMPT",
				"source":    "TOKEN_SOURCE_SYSTEM",
				"numTokens": cu.SystemPromptTokens,
			})
		}
		if cu.ToolsTokens > 0 {
			groups = append(groups, map[string]any{
				"name":      "Tools",
				"type":      "TOKEN_TYPE_TOOLS",
				"source":    "TOKEN_SOURCE_SYSTEM",
				"numTokens": cu.ToolsTokens,
			})
		}
		if cu.ChatMessagesTokens > 0 {
			groups = append(groups, map[string]any{
				"name":      "Chat messages",
				"type":      "TOKEN_TYPE_CHAT_MESSAGES",
				"source":    "TOKEN_SOURCE_USER",
				"numTokens": cu.ChatMessagesTokens,
			})
		}
		cw := map[string]any{
			"generatorMetadataIndex":   cu.GeneratorMetadataIndex,
			"lastStepIndex":            cu.LastUsageStepIndex,
			"estimatedTokensUsed":      cu.EstimatedTokensUsed,
			"maxContextTokens":         cu.MaxContextTokens,
			"estimatedAfterCompaction": cu.EstimatedAfterCompaction,
		}
		if len(groups) > 0 {
			cw["tokenGroups"] = groups
		}
		upd["contextWindowUsage"] = cw
	}
	if c.PendingInteraction != nil {
		upd["pendingInteraction"] = c.PendingInteraction
	}
	return map[string]any{"update": upd}
}

func buildTypedToolStepJSON(st chatconverters.TrajectoryStep, baseMeta map[string]any, workDir string) (map[string]any, string) {
	args := map[string]any{}
	if strings.TrimSpace(st.ToolArgsJSON) != "" {
		_ = json.Unmarshal([]byte(st.ToolArgsJSON), &args)
	}

	baseMeta["toolCall"] = map[string]any{
		"id":            st.ToolCallID,
		"name":          st.ToolName,
		"argumentsJson": st.ToolArgsJSON,
	}
	if summary := argString(args, "toolSummary", "ToolSummary"); summary != "" {
		baseMeta["toolSummary"] = summary
	}

	status := "CORTEX_STEP_STATUS_DONE"
	if st.ToolWaiting {
		status = "CORTEX_STEP_STATUS_WAITING"
	} else if st.ToolRunning {
		status = "CORTEX_STEP_STATUS_RUNNING"
	} else if st.ToolCanceled {
		status = "CORTEX_STEP_STATUS_CANCELED"
	} else if st.ToolIsError {
		status = "CORTEX_STEP_STATUS_ERROR"
	}
	if !st.ToolRunning && !st.ToolWaiting && baseMeta["completedAt"] == nil {
		baseMeta["completedAt"] = baseMeta["createdAt"]
	}

	step := map[string]any{
		"status":   status,
		"metadata": baseMeta,
	}
	if st.ToolWaiting && st.WaitingPermission != nil {
		wp := st.WaitingPermission
		persistType := "PERSIST_SUGGESTION_TYPE_SUGGESTED"
		if wp.PersistBlocked {
			persistType = "PERSIST_SUGGESTION_TYPE_BLOCKED"
		}
		permSpec := map[string]any{
			"resource": map[string]any{
				"action": wp.Action,
				"target": wp.Target,
			},
			"persistSuggestionType": persistType,
		}
		if wp.SuggestedPersistPattern != "" {
			permSpec["suggestedPersistPattern"] = wp.SuggestedPersistPattern
		}
		if wp.Reason != "" {
			permSpec["reason"] = wp.Reason
		}
		if wp.ActionDescription != "" {
			permSpec["actionDescription"] = wp.ActionDescription
		}
		if wp.ShellName != "" {
			permSpec["shellName"] = wp.ShellName
		}
		if wp.TriggerType != "" {
			ts := map[string]any{"type": wp.TriggerType}
			if wp.TriggerDetail != "" {
				ts["detail"] = wp.TriggerDetail
			}
			permSpec["triggerSource"] = ts
		}
		step["requestedInteraction"] = map[string]any{
			"permission": permSpec,
		}
	}
	if st.ToolIsError && !st.ToolRunning && !st.ToolWaiting {
		shortErr := strings.TrimSpace(st.ToolOutput)
		if len(shortErr) > 240 {
			shortErr = shortErr[:240]
		}
		step["error"] = map[string]any{
			"shortError":       shortErr,
			"userErrorMessage": shortErr,
			"fullError":        st.ToolOutput,
		}
	}

	switch {
	case st.ToolName == "read_file" || st.ToolName == "view_file":
		p := resolveToolPath(argString(args, "Path", "AbsolutePath", "path"), workDir)
		startLine := argInt(args, "StartLine", "start_line", "startLine")
		endLine := argInt(args, "EndLine", "end_line", "endLine")
		numLines := len(splitLines(st.ToolOutput))
		vf := map[string]any{
			"absolutePathUri": pathToFileURI(p),
			"rawContent":      st.ToolOutput,
			"numLines":        numLines,
			"numBytes":        len(st.ToolOutput),
		}
		if startLine > 0 {
			vf["startLine"] = startLine
		}
		if endLine > 0 {
			vf["endLine"] = endLine
		}
		step["type"] = "CORTEX_STEP_TYPE_VIEW_FILE"
		step["viewFile"] = vf
		return step, "CORTEX_STEP_TYPE_VIEW_FILE"

	case st.ToolName == "list_dir":
		dir := resolveToolPath(argString(args, "DirectoryPath", "Path", "path"), workDir)
		var results []map[string]any
		if entries, err := os.ReadDir(dir); err == nil {
			for _, e := range entries {
				var sz uint64
				if fi, err := e.Info(); err == nil && !e.IsDir() {
					sz = uint64(fi.Size())
				}
				results = append(results, map[string]any{
					"name":      e.Name(),
					"isDir":     e.IsDir(),
					"sizeBytes": sz,
				})
			}
		}
		step["type"] = "CORTEX_STEP_TYPE_LIST_DIRECTORY"
		step["listDirectory"] = map[string]any{
			"directoryPathUri": pathToFileURI(dir),
			"results":          results,
		}
		return step, "CORTEX_STEP_TYPE_LIST_DIRECTORY"

	case st.ToolName == "write_file" || st.ToolName == "edit_file" ||
		st.ToolName == "write_to_file" || st.ToolName == "replace_file_content" || st.ToolName == "multi_replace_file_content":
		p := resolveToolPath(argString(args, "Path", "TargetFile", "path"), workDir)
		if st.ToolDiff != nil && st.ToolDiff.Path != "" {
			p = st.ToolDiff.Path
		}
		overwrite := st.ToolName != "write_file" && st.ToolName != "write_to_file"
		if st.ToolDiff != nil {
			overwrite = !st.ToolDiff.Created
		} else if ow, ok := args["Overwrite"].(bool); ok && ow {
			overwrite = true
		}
		adds, dels := computeDiffCounts(st.ToolDiff)
		ca := map[string]any{
			"actionSpec": map[string]any{
				"createFile": map[string]any{
					"path": map[string]any{
						"absoluteUri":                pathToFileURI(p),
						"absolutePathMigrateMeToUri": p,
					},
					"overwrite": overwrite,
				},
			},
		}
		if adds > 0 || dels > 0 {
			ca["diffStats"] = map[string]any{
				"additions": adds,
				"deletions": dels,
			}
		}
		if st.IsArtifactFile || (st.ToolDiff != nil && st.ToolDiff.IsArtifactFile) {
			ca["isArtifactFile"] = true
		}
		if st.ArtifactVersion > 0 {
			ca["artifactVersion"] = st.ArtifactVersion
		}
		if st.ArtifactMeta != nil {
			ca["artifactMetadata"] = artifactMetaToJSON(st.ArtifactMeta)
		}
		step["type"] = "CORTEX_STEP_TYPE_CODE_ACTION"
		step["codeAction"] = ca
		return step, "CORTEX_STEP_TYPE_CODE_ACTION"

	case st.ToolName == "run_command":
		cmdLine := argString(args, "CommandLine", "commandLine", "command")
		cwd := argString(args, "Cwd", "cwd")
		if cwd == "" {
			cwd = workDir
		}
		shellName := "sh"
		if runtime.GOOS == "windows" {
			shellName = "powershell"
		}
		rc := map[string]any{
			"commandLine":         cmdLine,
			"proposedCommandLine": cmdLine,
			"cwd":                 cwd,
			"shellName":           shellName,
			"shouldAutoRun":       true,
		}
		if st.ToolCommandID != "" {
			rc["commandId"] = st.ToolCommandID
		}
		if !st.ToolRunning {
			rc["exitCode"] = st.ToolExitCode
			rc["combinedOutput"] = map[string]any{
				"full": st.ToolOutput,
			}
		}
		step["type"] = "CORTEX_STEP_TYPE_RUN_COMMAND"
		step["runCommand"] = rc
		return step, "CORTEX_STEP_TYPE_RUN_COMMAND"

	case st.ToolName == "grep_search":
		p := resolveToolPath(argString(args, "SearchPath", "Path", "path"), workDir)
		q := argString(args, "Query", "query")
		step["type"] = "CORTEX_STEP_TYPE_GREP_SEARCH"
		step["grepSearch"] = map[string]any{
			"searchPathUri": pathToFileURI(p),
			"query":         q,
			"rawOutput":     st.ToolOutput,
			"totalResults":  len(splitLines(st.ToolOutput)),
		}
		return step, "CORTEX_STEP_TYPE_GREP_SEARCH"

	case st.ToolName == "find_by_name":
		dir := resolveToolPath(argString(args, "SearchDirectory", "Path", "path"), workDir)
		pat := argString(args, "Pattern", "pattern")
		step["type"] = "CORTEX_STEP_TYPE_FIND"
		step["find"] = map[string]any{
			"searchDirectory": dir,
			"pattern":         pat,
			"rawOutput":       st.ToolOutput,
			"totalResults":    len(splitLines(st.ToolOutput)),
		}
		return step, "CORTEX_STEP_TYPE_FIND"

	case st.ToolName == "search_web":
		q := argString(args, "query", "Query")
		dom := argString(args, "domain", "Domain")
		step["type"] = "CORTEX_STEP_TYPE_SEARCH_WEB"
		step["searchWeb"] = map[string]any{
			"query":   q,
			"domain":  dom,
			"summary": st.ToolOutput,
		}
		return step, "CORTEX_STEP_TYPE_SEARCH_WEB"

	case strings.HasPrefix(st.ToolName, "mcp_") || st.ToolName == "call_mcp_tool":
		serverName := argString(args, "ServerName", "serverName")
		toolDisplayName := argString(args, "ToolName", "toolName")
		if serverName == "" {
			rest := strings.TrimPrefix(st.ToolName, "mcp_")
			if idx := strings.Index(rest, "_"); idx > 0 {
				serverName = rest[:idx]
				if toolDisplayName == "" {
					toolDisplayName = rest[idx+1:]
				}
			} else {
				serverName = "mcp"
				if toolDisplayName == "" {
					toolDisplayName = st.ToolName
				}
			}
		}
		if toolDisplayName == "" {
			toolDisplayName = st.ToolName
		}
		mt := map[string]any{
			"serverName": serverName,
			"toolCall": map[string]any{
				"id":            st.ToolCallID,
				"name":          toolDisplayName,
				"argumentsJson": st.ToolArgsJSON,
			},
		}
		if !st.ToolRunning && st.ToolOutput != "" {
			mt["resultString"] = st.ToolOutput
		}
		step["type"] = "CORTEX_STEP_TYPE_MCP_TOOL"
		step["mcpTool"] = mt
		return step, "CORTEX_STEP_TYPE_MCP_TOOL"

	case st.ToolName == "ask_question":
		var qList []map[string]any
		for _, q := range st.WaitingQuestions {
			opts := make([]map[string]any, 0, len(q.Options))
			for _, o := range q.Options {
				opts = append(opts, map[string]any{"id": o.ID, "text": o.Text})
			}
			qList = append(qList, map[string]any{
				"question":      q.Question,
				"options":       opts,
				"isMultiSelect": q.IsMultiSelect,
			})
		}
		step["type"] = "CORTEX_STEP_TYPE_ASK_QUESTION"
		step["askQuestion"] = map[string]any{
			"questions": qList,
		}
		if st.ToolWaiting && len(qList) > 0 {
			step["requestedInteraction"] = map[string]any{
				"askQuestion": map[string]any{
					"questions": qList,
				},
			}
		}
		return step, "CORTEX_STEP_TYPE_ASK_QUESTION"

	case st.ToolName == "invoke_subagent":
		subSpecs := make([]map[string]any, 0, len(st.SubagentLaunches))
		subResults := make([]map[string]any, 0, len(st.SubagentLaunches))
		if len(st.SubagentLaunches) > 0 {
			for _, rec := range st.SubagentLaunches {
				specObj := map[string]any{
					"typeName":      rec.TypeName,
					"role":          rec.Role,
					"initialPrompt": rec.InitialPrompt,
				}
				if rec.Model != "" {
					specObj["modelOption"] = rec.Model
				}
				if rec.Fork {
					specObj["fork"] = true
				}
				subSpecs = append(subSpecs, specObj)
				resObj := map[string]any{
					"conversationId": rec.ConversationID,
				}
				if len(rec.WorkspaceURIs) > 0 {
					resObj["workspaceUris"] = rec.WorkspaceURIs
				}
				subResults = append(subResults, resObj)
			}
		} else {
			typeName := argString(args, "TypeName", "typeName", "type_name")
			role := argString(args, "Role", "role")
			if role == "" {
				role = typeName
			}
			if typeName == "" {
				typeName = "subagent"
			}
			subSpecs = append(subSpecs, map[string]any{
				"typeName":      typeName,
				"role":          role,
				"initialPrompt": argString(args, "Prompt", "prompt"),
			})
		}
		step["type"] = "CORTEX_STEP_TYPE_INVOKE_SUBAGENT"
		step["invokeSubagent"] = map[string]any{
			"subagents": subSpecs,
			"results":   subResults,
		}
		return step, "CORTEX_STEP_TYPE_INVOKE_SUBAGENT"

	default:
		strArgs := make(map[string]string, len(args))
		for k, v := range args {
			if s, ok := v.(string); ok {
				strArgs[k] = s
			} else if b, err := json.Marshal(v); err == nil {
				strArgs[k] = string(b)
			}
		}
		prefix := "Ran"
		if st.ToolRunning {
			prefix = "Running"
		}
		title := st.ToolName
		iconName := ""
		categoryName := ""
		var titleParts []map[string]any
		var contentBlocks []map[string]any

		switch st.ToolName {
		case "define_subagent":
			name := argString(args, "Name", "name")
			prefix = "Defined subagent"
			if st.ToolRunning {
				prefix = "Defining subagent"
			}
			if name != "" {
				title = name
			}
			iconName = "robot_2"
			categoryName = "actions"
			if desc := argString(args, "Description", "description"); desc != "" {
				contentBlocks = append(contentBlocks, map[string]any{"markdown": desc})
			}

		case "manage_subagents":
			act := strings.ToLower(argString(args, "Action", "action"))
			iconName = "robot_2"
			categoryName = "actions"
			switch act {
			case "kill", "kill_all":
				prefix = "Killed"
				if st.ToolRunning {
					prefix = "Killing"
				}
				if len(st.ToolRenderAgents) == 1 {
					titleParts = []map[string]any{{"agent": map[string]any{
						"conversationId": st.ToolRenderAgents[0].ConversationID,
						"title":          st.ToolRenderAgents[0].Title,
						"subtitle":       st.ToolRenderAgents[0].Subtitle,
					}}}
				} else if len(st.ToolRenderAgents) > 1 {
					title = fmt.Sprintf("%d subagents", len(st.ToolRenderAgents))
					for _, ag := range st.ToolRenderAgents {
						contentBlocks = append(contentBlocks, map[string]any{"agent": map[string]any{
							"conversationId": ag.ConversationID,
							"title":          ag.Title,
							"subtitle":       ag.Subtitle,
						}})
					}
				} else {
					title = "subagents"
				}
			case "list_peers":
				prefix = "Listed"
				if st.ToolRunning {
					prefix = "Listing"
				}
				title = fmt.Sprintf("%d peer subagent(s)", len(st.ToolRenderAgents))
				for _, ag := range st.ToolRenderAgents {
					contentBlocks = append(contentBlocks, map[string]any{"agent": map[string]any{
						"conversationId": ag.ConversationID,
						"title":          ag.Title,
						"subtitle":       ag.Subtitle,
					}})
				}
			default:
				prefix = "Listed"
				if st.ToolRunning {
					prefix = "Listing"
				}
				title = fmt.Sprintf("%d active subagent(s)", len(st.ToolRenderAgents))
				for _, ag := range st.ToolRenderAgents {
					contentBlocks = append(contentBlocks, map[string]any{"agent": map[string]any{
						"conversationId": ag.ConversationID,
						"title":          ag.Title,
						"subtitle":       ag.Subtitle,
					}})
				}
			}

		case "send_message":
			prefix = "Messaged"
			if st.ToolRunning {
				prefix = "Messaging"
			}
			if len(st.ToolRenderAgents) == 1 {
				titleParts = []map[string]any{{"agent": map[string]any{
					"conversationId": st.ToolRenderAgents[0].ConversationID,
					"title":          st.ToolRenderAgents[0].Title,
					"subtitle":       st.ToolRenderAgents[0].Subtitle,
				}}}
			} else if len(st.ToolRenderAgents) > 1 {
				title = fmt.Sprintf("%d subagents", len(st.ToolRenderAgents))
				for _, ag := range st.ToolRenderAgents {
					contentBlocks = append(contentBlocks, map[string]any{"agent": map[string]any{
						"conversationId": ag.ConversationID,
						"title":          ag.Title,
						"subtitle":       ag.Subtitle,
					}})
				}
			} else if rec := argString(args, "Recipient", "recipient"); rec != "" {
				title = rec
			}
			if msg := argString(args, "Message", "message"); msg != "" {
				contentBlocks = append(contentBlocks, map[string]any{"markdown": msg})
			}

		case "swarm":
			act := strings.ToLower(argString(args, "action"))
			name := argString(args, "name", "title")
			iconName = "robot_2"
			categoryName = "actions"
			switch act {
			case "add":
				prefix = "Added"
				if st.ToolRunning {
					prefix = "Adding"
				}
				if len(st.ToolRenderAgents) == 1 {
					titleParts = []map[string]any{{"agent": map[string]any{
						"conversationId": st.ToolRenderAgents[0].ConversationID,
						"title":          st.ToolRenderAgents[0].Title,
						"subtitle":       st.ToolRenderAgents[0].Subtitle,
					}}}
				} else if len(st.ToolRenderAgents) > 1 {
					title = fmt.Sprintf("%d swarm workers", len(st.ToolRenderAgents))
					for _, ag := range st.ToolRenderAgents {
						contentBlocks = append(contentBlocks, map[string]any{"agent": map[string]any{
							"conversationId": ag.ConversationID,
							"title":          ag.Title,
							"subtitle":       ag.Subtitle,
						}})
					}
				} else if name != "" {
					title = name
				} else {
					title = "swarm worker"
				}
				if brief := argString(args, "brief"); brief != "" {
					contentBlocks = append(contentBlocks, map[string]any{"markdown": brief})
				}
			case "kill":
				prefix = "Killed"
				if st.ToolRunning {
					prefix = "Killing"
				}
				if len(st.ToolRenderAgents) == 1 {
					titleParts = []map[string]any{{"agent": map[string]any{
						"conversationId": st.ToolRenderAgents[0].ConversationID,
						"title":          st.ToolRenderAgents[0].Title,
						"subtitle":       st.ToolRenderAgents[0].Subtitle,
					}}}
				} else if name != "" {
					title = name
				} else {
					title = "swarm worker"
				}
			case "title":
				prefix = "Named swarm"
				if st.ToolRunning {
					prefix = "Naming swarm"
				}
				if name != "" {
					title = name
				}
			case "model":
				prefix = "Switched model"
				if st.ToolRunning {
					prefix = "Switching model"
				}
				if name != "" {
					title = name
				}
			default:
				if name != "" {
					title = fmt.Sprintf("swarm %s (%s)", act, name)
				} else if act != "" {
					title = fmt.Sprintf("swarm %s", act)
				}
			}

		case "post_message":
			prefix = "Posted to swarm board"
			if st.ToolRunning {
				prefix = "Posting to swarm board"
			}
			title = ""
			if txt := argString(args, "text", "message"); txt != "" {
				contentBlocks = append(contentBlocks, map[string]any{"markdown": txt})
			}

		case "read_board":
			prefix = "Read"
			if st.ToolRunning {
				prefix = "Reading"
			}
			title = "swarm board"

		case "swarm_wait":
			prefix = "Waiting"
			title = "for swarm board messages"

		case "webview_browser":
			act := strings.ToLower(argString(args, "action", "Action"))
			u := argString(args, "url")
			iconName = "language"
			categoryName = "actions"
			switch act {
			case "open", "navigate", "new_tab", "new-tab":
				prefix = "Opened"
				if st.ToolRunning {
					prefix = "Opening"
				}
				if u != "" {
					title = u
				} else {
					title = "browser page"
				}
			case "click", "click-pixel", "dblclick-pixel":
				prefix = "Clicked"
				if st.ToolRunning {
					prefix = "Clicking"
				}
				if uid := argString(args, "uid"); uid != "" {
					title = uid
				} else {
					title = "page element"
				}
			case "fill", "type":
				prefix = "Typed"
				if st.ToolRunning {
					prefix = "Typing"
				}
				if uid := argString(args, "uid"); uid != "" {
					title = "into " + uid
				} else {
					title = "into browser"
				}
			case "snapshot", "capture", "get_state", "get-state":
				prefix = "Inspected"
				if st.ToolRunning {
					prefix = "Inspecting"
				}
				title = "browser page"
			case "scroll":
				prefix = "Scrolled"
				if st.ToolRunning {
					prefix = "Scrolling"
				}
				if dir := argString(args, "direction"); dir != "" {
					title = "page " + dir
				} else {
					title = "page"
				}
			default:
				prefix = "Browser"
				if act != "" {
					title = act
				} else {
					title = "action"
				}
			}
		}

		if len(titleParts) == 0 && title != "" {
			titleParts = []map[string]any{{"text": title}}
		}
		renderInfo := map[string]any{
			"titlePrefix": prefix,
			"titleParts":  titleParts,
			"showOnError": true,
		}
		if iconName != "" {
			renderInfo["icon"] = iconName
		}
		if categoryName != "" {
			renderInfo["category"] = categoryName
		}
		if len(contentBlocks) == 0 && !st.ToolRunning && strings.TrimSpace(st.ToolOutput) != "" {
			out := st.ToolOutput
			if len(out) > 4000 {
				out = out[:4000] + "\n... (truncated)"
			}
			contentBlocks = []map[string]any{{"markdown": out}}
		}
		if len(contentBlocks) > 0 {
			renderInfo["contentBlocks"] = contentBlocks
		}
		step["type"] = "CORTEX_STEP_TYPE_GENERIC"
		step["generic"] = map[string]any{
			"args": strArgs,
			"result": map[string]any{
				"result":         st.ToolOutput,
				"stepRenderInfo": renderInfo,
			},
		}
		return step, "CORTEX_STEP_TYPE_GENERIC"
	}
}

func argString(args map[string]any, keys ...string) string {
	for _, k := range keys {
		if v, ok := args[k]; ok && v != nil {
			if s, ok := v.(string); ok && strings.TrimSpace(s) != "" {
				return strings.TrimSpace(s)
			}
		}
	}
	return ""
}

func argInt(args map[string]any, keys ...string) int {
	for _, k := range keys {
		if v, ok := args[k]; ok && v != nil {
			switch n := v.(type) {
			case float64:
				return int(n)
			case int:
				return n
			}
		}
	}
	return 0
}

func resolveToolPath(raw, workDir string) string {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return workDir
	}
	if strings.HasPrefix(strings.ToLower(raw), "file://") {
		raw = fileURIToPath(raw)
	}
	if !filepath.IsAbs(raw) && workDir != "" {
		return filepath.Join(workDir, raw)
	}
	return filepath.Clean(raw)
}

// buildWaitingStepsSummary produces CortexTrajectoryStepWithIndex entries for any
// currently waiting permission or ask_question steps so the sidebar highlights them.
func buildWaitingStepsSummary(c *Conversation) []map[string]any {
	var out []map[string]any
	workDir := ""
	if len(c.WorkspacePaths) > 0 {
		workDir = c.WorkspacePaths[0]
	}
	for i, st := range c.Steps {
		if st.Kind != chatconverters.StepToolResult || !st.ToolWaiting {
			continue
		}
		createdTS := st.CreatedAt.UTC().Format(time.RFC3339Nano)
		baseMeta := map[string]any{
			"createdAt":  createdTS,
			"viewableAt": createdTS,
			"sourceTrajectoryStepInfo": map[string]any{
				"trajectoryId": c.TrajectoryID,
				"cascadeId":    c.ID,
				"stepIndex":    i,
			},
		}
		stepObj, _ := buildTypedToolStepJSON(st, baseMeta, workDir)
		out = append(out, map[string]any{
			"step":      stepObj,
			"stepIndex": i,
		})
	}
	return out
}

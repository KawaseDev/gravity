package language_server

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"fmt"
	"io"
	"mime"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"time"

	"connectrpc.com/connect"
	"google.golang.org/protobuf/proto"

	"lsrestored/cortex/customizations"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
)

// ---- Media Artifact Upload & Deletion (Fixes "Media upload failed after 3 attempts") ----

func mediaExtensionFromMIME(mimeType, fallbackURI string) string {
	mt := strings.ToLower(strings.TrimSpace(mimeType))
	if semi := strings.Index(mt, ";"); semi >= 0 {
		mt = strings.TrimSpace(mt[:semi])
	}
	switch mt {
	case "image/png":
		return ".png"
	case "image/jpeg", "image/jpg":
		return ".jpg"
	case "image/webp":
		return ".webp"
	case "image/gif":
		return ".gif"
	case "image/svg+xml":
		return ".svg"
	case "application/pdf":
		return ".pdf"
	case "audio/mpeg", "audio/mp3":
		return ".mp3"
	case "audio/wav", "audio/x-wav":
		return ".wav"
	case "audio/webm":
		return ".webm"
	case "video/mp4":
		return ".mp4"
	case "video/webm":
		return ".webm"
	}
	if fallbackURI != "" {
		if ext := filepath.Ext(fileURIToPath(fallbackURI)); ext != "" && len(ext) <= 10 {
			return strings.ToLower(ext)
		}
	}
	if exts, err := mime.ExtensionsByType(mt); err == nil && len(exts) > 0 {
		return exts[0]
	}
	return ".bin"
}

func randomHexSuffix(nBytes int) string {
	b := make([]byte, nBytes)
	_, _ = rand.Read(b)
	return hex.EncodeToString(b)
}

func (s *Server) mediaArtifactsDir() string {
	if s.rt == nil || s.rt.resolvedAppDataDir == "" {
		return filepath.Join(os.TempDir(), "antigravity_media")
	}
	return filepath.Join(s.rt.resolvedAppDataDir, "brain", "media")
}

func (s *Server) handleSaveMediaAsArtifact(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.SaveMediaAsArtifactRequest, *lspb.SaveMediaAsArtifactRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	media := creq.Msg.GetMedia()
	if media == nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, fmt.Errorf("media payload is required")))
		return
	}

	dir := s.mediaArtifactsDir()
	if err := os.MkdirAll(dir, 0o755); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
		return
	}

	data := media.GetInlineData()
	srcURI := strings.TrimSpace(media.GetUri())
	if len(data) == 0 && srcURI != "" {
		srcPath := fileURIToPath(srcURI)
		if srcPath == "" {
			writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, fmt.Errorf("invalid media uri %q", srcURI)))
			return
		}
		f, err := os.Open(srcPath)
		if err != nil {
			writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, fmt.Errorf("open media source %q: %w", srcPath, err)))
			return
		}
		data, err = io.ReadAll(io.LimitReader(f, 50<<20))
		_ = f.Close()
		if err != nil {
			writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
			return
		}
	}
	if len(data) == 0 {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, fmt.Errorf("media has neither inlineData nor readable uri")))
		return
	}

	ext := mediaExtensionFromMIME(media.GetMimeType(), srcURI)
	filename := fmt.Sprintf("media_%d_%s%s", time.Now().UnixMilli(), randomHexSuffix(4), ext)
	destPath := filepath.Join(dir, filename)
	if err := os.WriteFile(destPath, data, 0o600); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
		return
	}

	writeUnaryProto(w, wp, &lspb.SaveMediaAsArtifactResponse{
		Uri: pathToFileURI(destPath),
	})
}

func (s *Server) handleDeleteMediaArtifact(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.DeleteMediaArtifactRequest, *lspb.DeleteMediaArtifactRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	rawURI := strings.TrimSpace(creq.Msg.GetUri())
	if rawURI == "" {
		writeUnaryProto(w, wp, &lspb.DeleteMediaArtifactResponse{Success: true})
		return
	}
	target := fileURIToPath(rawURI)
	mediaDir, _ := filepath.Abs(s.mediaArtifactsDir())
	absTarget, err := filepath.Abs(target)
	if err != nil {
		writeUnaryProto(w, wp, &lspb.DeleteMediaArtifactResponse{Success: false, ErrorMessage: err.Error()})
		return
	}
	rel, err := filepath.Rel(mediaDir, absTarget)
	if err != nil || rel == ".." || strings.HasPrefix(rel, ".."+string(filepath.Separator)) {
		writeUnaryProto(w, wp, &lspb.DeleteMediaArtifactResponse{Success: false, ErrorMessage: "uri is outside media artifacts directory"})
		return
	}
	if err := os.Remove(absTarget); err != nil && !os.IsNotExist(err) {
		writeUnaryProto(w, wp, &lspb.DeleteMediaArtifactResponse{Success: false, ErrorMessage: err.Error()})
		return
	}
	writeUnaryProto(w, wp, &lspb.DeleteMediaArtifactResponse{Success: true})
}

// ---- Official System Slash Commands & Customizations RPCs ----

type builtinSlashCommandSpec struct {
	Name            string
	Title           string
	Description     string
	Icon            string
	ModelFacingText string
	Arguments       []*lspb.SlashCommandArgument
}

var officialSystemSlashCommands = []builtinSlashCommandSpec{
	{
		Name:        "plan",
		Title:       "Plan",
		Description: "Plan a complex task carefully step-by-step before executing edits.",
		Icon:        "edit_note",
		ModelFacingText: "Enter Planning Mode: carefully analyze the codebase and requirements, produce a clear step-by-step implementation plan covering architecture, files to change, risks, and verification, and align with the user before making edits unless asked to proceed directly.",
	},
	{
		Name:        "goal",
		Title:       "Goal Mode",
		Description: "Run a long-running task thoroughly and do not stop until the goal is fully achieved and verified.",
		Icon:        "rocket_launch",
		ModelFacingText: "Enter Goal Mode: commit to completing the user's entire goal end-to-end. Break the work into clear milestones, execute every step thoroughly, fix all failures or regressions you encounter, and rigorously verify the final result before stopping.",
	},
	{
		Name:        "compact",
		Title:       "Compact Conversation",
		Description: "Compact the conversation now (summarize history to free up the context window).",
		Icon:        "cleaning_services",
		ModelFacingText: "Conversation history has been compacted into a concise summary to free up context window space. Acknowledge the compaction briefly and continue assisting the user.",
	},
	{
		Name:        "schedule",
		Title:       "Schedule Task",
		Description: "Run an instruction on a recurring schedule or as a one-time timer.",
		Icon:        "schedule",
		ModelFacingText: "Set up a scheduled task or one-time timer using the `schedule` tool according to the user's request. Confirm the schedule expression or duration and the prompt that will trigger.",
	},
	{
		Name:        "browser",
		Title:       "Browser",
		Description: "Browse the web, search online, or interact with web applications.",
		Icon:        "language",
		ModelFacingText: "Handle the user's web browsing or online research request using `search_web` or browser automation tools as appropriate.",
	},
	{
		Name:        "grill-me",
		Title:       "Grill Me",
		Description: "Align on a plan through an interactive interview to resolve open design decisions.",
		Icon:        "quiz",
		ModelFacingText: "Interview the user thoroughly to stress-test their plan and resolve ambiguities, edge cases, trade-offs, and hidden assumptions. Ask focused, high-leverage questions (using `ask_question` or concise numbered questions) one batch at a time before proposing a final design.",
	},
	{
		Name:        "swarm",
		Title:       "Swarm",
		Description: "Start or coordinate a native swarm of agents collaborating on a shared message board.",
		Icon:        "hub",
		ModelFacingText: "Activate Swarm mode: set a concise swarm title with `swarm{action:\"title\"}`, decompose the task into clean workstreams, spawn workers with `swarm{action:\"add\", name, brief, workspace}`, coordinate via `post_message`, `read_board`, and `swarm_wait`, and synthesize/verify the final result.",
	},
	{
		Name:        "teamwork",
		Title:       "Teamwork (Swarm)",
		Description: "Coordinate a team of autonomous swarm agents working in parallel on a large project.",
		Icon:        "hub",
		ModelFacingText: "Activate Teamwork / Swarm mode: decompose the task into independent workstreams, spawn specialized workers via the `swarm` tool with clear ownership briefs, coordinate progress on the shared message board via `post_message`, `read_board`, and `swarm_wait`, and synthesize/verify the combined result.",
	},
	{
		Name:        "learn",
		Title:       "Learn",
		Description: "Reflect on recent successes or corrections to capture reusable skills or rules.",
		Icon:        "lightbulb",
		ModelFacingText: "Reflect on the current conversation, corrections, or setup discoveries and distill reusable patterns into a clean skill (`SKILL.md`) or rule (`.md`) file in the user's customizations directory so future sessions benefit automatically.",
	},
	{
		Name:        "boost",
		Title:       "Boost",
		Description: "Deep thinking, strategic planning, multiple perspectives, and rigorous verification.",
		Icon:        "bolt",
		ModelFacingText: "Activate Boost Mode: think deeply from first principles, consider multiple architectural approaches and edge cases, write clean production-grade code, and perform rigorous end-to-end verification before concluding.",
	},
	{
		Name:        "plugin",
		Title:       "Plugins",
		Description: "Browse, install, manage, or create Antigravity plugins.",
		Icon:        "extension",
		ModelFacingText: "Help the user discover, install, configure, or author Antigravity plugins (use `search_marketplace` and `list_plugin_accounts` where helpful).",
	},
	{
		Name:        "help",
		Title:       "Help",
		Description: "Show available commands, shortcuts, and how to configure Antigravity.",
		Icon:        "help",
		ModelFacingText: "Answer the user's question about Antigravity commands, customizations, plugins, MCP servers, or shortcuts concisely and clearly.",
	},
}

func lookupBuiltinSlashCommand(name string) (builtinSlashCommandSpec, bool) {
	norm := strings.ToLower(strings.TrimPrefix(strings.TrimSpace(name), "/"))
	for _, c := range officialSystemSlashCommands {
		if c.Name == norm {
			return c, true
		}
	}
	return builtinSlashCommandSpec{}, false
}

func (s *Server) workspacesFromURIs(uris []string) []string {
	var out []string
	seen := make(map[string]bool)
	for _, u := range uris {
		if p := fileURIToPath(u); p != "" && !seen[strings.ToLower(p)] {
			seen[strings.ToLower(p)] = true
			out = append(out, p)
		}
	}
	for _, p := range s.activeWorkspaces() {
		if p != "" && !seen[strings.ToLower(p)] {
			seen[strings.ToLower(p)] = true
			out = append(out, p)
		}
	}
	return out
}

func itemToWorkflowSpec(it customizations.Item) *cortexpb.WorkflowSpec {
	scope := cortexpb.CustomizationScope_CUSTOMIZATION_SCOPE_USER_GLOBAL
	cat := cortexpb.DiscoveryCategory_DISCOVERY_CATEGORY_CONFIG
	if it.Scope == "workspace" {
		scope = cortexpb.CustomizationScope_CUSTOMIZATION_SCOPE_WORKSPACE
		cat = cortexpb.DiscoveryCategory_DISCOVERY_CATEGORY_WORKSPACE
	} else if it.PluginName != "" {
		cat = cortexpb.DiscoveryCategory_DISCOVERY_CATEGORY_INSTALLED
	}
	if it.IsBuiltin {
		cat = cortexpb.DiscoveryCategory_DISCOVERY_CATEGORY_BUILTIN
	}
	display := it.DisplayName
	if display == "" {
		display = it.Name
	}
	var memScope *cortexpb.CortexMemoryScope
	if it.Scope == "workspace" {
		memScope = &cortexpb.CortexMemoryScope{
			Scope: &cortexpb.CortexMemoryScope_LocalScope{
				LocalScope: &cortexpb.CortexMemoryLocalScope{
					BaseDirUris: []string{pathToFileURI(filepath.Dir(it.Path))},
				},
			},
		}
	} else {
		memScope = &cortexpb.CortexMemoryScope{
			Scope: &cortexpb.CortexMemoryScope_GlobalScope{
				GlobalScope: &cortexpb.CortexMemoryGlobalScope{
					AbsoluteFilePath: it.Path,
				},
			},
		}
	}
	return &cortexpb.WorkflowSpec{
		Path:               it.Path,
		Name:               it.Name,
		DisplayName:        display,
		Description:        it.Description,
		Content:            it.Content,
		IsBuiltin:          it.IsBuiltin,
		Scope:              memScope,
		BaseDir:            it.BaseDir,
		PluginName:         it.PluginName,
		DiscoveredIn:       filepath.Dir(it.Path),
		DiscoveryCategory:  cat,
		CustomizationScope: scope,
	}
}

func itemToCortexMemory(it customizations.Item) *cortexpb.CortexMemory {
	scope := cortexpb.CustomizationScope_CUSTOMIZATION_SCOPE_USER_GLOBAL
	cat := cortexpb.DiscoveryCategory_DISCOVERY_CATEGORY_CONFIG
	var memScope *cortexpb.CortexMemoryScope
	if it.Scope == "workspace" {
		scope = cortexpb.CustomizationScope_CUSTOMIZATION_SCOPE_WORKSPACE
		cat = cortexpb.DiscoveryCategory_DISCOVERY_CATEGORY_WORKSPACE
		memScope = &cortexpb.CortexMemoryScope{
			Scope: &cortexpb.CortexMemoryScope_LocalScope{
				LocalScope: &cortexpb.CortexMemoryLocalScope{
					BaseDirUris: []string{pathToFileURI(filepath.Dir(it.Path))},
				},
			},
		}
	} else {
		memScope = &cortexpb.CortexMemoryScope{
			Scope: &cortexpb.CortexMemoryScope_GlobalScope{
				GlobalScope: &cortexpb.CortexMemoryGlobalScope{
					AbsoluteFilePath: it.Path,
				},
			},
		}
	}
	if it.PluginName != "" {
		cat = cortexpb.DiscoveryCategory_DISCOVERY_CATEGORY_INSTALLED
	}
	return &cortexpb.CortexMemory{
		MemoryId:           it.Path,
		Title:              it.Name,
		Source:             cortexpb.CortexMemorySource_CORTEX_MEMORY_SOURCE_USER,
		Scope:              memScope,
		AbsolutePath:       it.Path,
		DiscoveredIn:       filepath.Dir(it.Path),
		DiscoveryCategory:  cat,
		CustomizationScope: scope,
		Memory: &cortexpb.CortexMemory_TextMemory{
			TextMemory: &cortexpb.CortexMemoryText{Content: it.Content},
		},
	}
}

func (s *Server) handleGetAllWorkflows(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetAllWorkflowsRequest, *lspb.GetAllWorkflowsRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	disc := s.discoverAllCustomizations(ctx, s.workspacesFromURIs(creq.Msg.GetWorkspaceUris()))
	out := make([]*cortexpb.WorkflowSpec, 0, len(disc.Workflows))
	for _, wf := range disc.Workflows {
		out = append(out, itemToWorkflowSpec(wf))
	}
	writeUnaryProto(w, wp, &lspb.GetAllWorkflowsResponse{Workflows: out})
}

func (s *Server) handleGetAllSkills(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetAllSkillsRequest, *lspb.GetAllSkillsRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	disc := s.discoverAllCustomizations(ctx, s.workspacesFromURIs(creq.Msg.GetWorkspaceUris()))
	out := make([]*cortexpb.WorkflowSpec, 0, len(disc.Skills))
	for _, sk := range disc.Skills {
		out = append(out, itemToWorkflowSpec(sk))
	}
	writeUnaryProto(w, wp, &lspb.GetAllSkillsResponse{Skills: out})
}

func (s *Server) handleGetAllRules(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetAllRulesRequest, *lspb.GetAllRulesRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	disc := s.discoverAllCustomizations(ctx, s.workspacesFromURIs(creq.Msg.GetWorkspaceUris()))
	out := make([]*cortexpb.CortexMemory, 0, len(disc.Rules))
	for _, r := range disc.Rules {
		out = append(out, itemToCortexMemory(r))
	}
	writeUnaryProto(w, wp, &lspb.GetAllRulesResponse{Memories: out})
}

func (s *Server) handleGetSlashCommands(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetSlashCommandsRequest, *lspb.GetSlashCommandsRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}

	cmds := make([]*lspb.SlashCommandDefinition, 0, len(officialSystemSlashCommands)+16)
	seen := make(map[string]bool)

	// 1. Official built-in system slash commands (/plan, /goal, /compact, /schedule, /browser, /grill-me, /teamwork, /learn, /boost, /plugin, /help)
	for _, sc := range officialSystemSlashCommands {
		seen[sc.Name] = true
		cmds = append(cmds, &lspb.SlashCommandDefinition{
			Info: &commonpb.SlashCommandInfo{
				Name:            sc.Name,
				DisplayName:     sc.Title,
				ModelFacingText: sc.ModelFacingText,
				Type:            commonpb.SlashCommandType_SLASH_COMMAND_TYPE_SYSTEM,
				Icon:            sc.Icon,
			},
			Title:       sc.Title,
			Description: sc.Description,
			Arguments:   sc.Arguments,
		})
	}

	// 2. Discovered workflows & skills (global, workspace, builtin, and enabled plugins)
	disc := s.discoverAllCustomizations(ctx, s.workspacesFromURIs(creq.Msg.GetWorkspaceUris()))
	for _, wf := range disc.Workflows {
		key := strings.ToLower(wf.Name)
		if key == "" || seen[key] {
			continue
		}
		seen[key] = true
		defPath := wf.Path
		desc := wf.Description
		if desc == "" {
			desc = "Workflow: " + wf.Name
		}
		cmds = append(cmds, &lspb.SlashCommandDefinition{
			Info: &commonpb.SlashCommandInfo{
				Name:           wf.Name,
				DisplayName:    wf.Name,
				Type:           commonpb.SlashCommandType_SLASH_COMMAND_TYPE_SYSTEM,
				Icon:           "play_arrow",
				DefinitionPath: proto.String(defPath),
			},
			Title:       wf.Name,
			Description: desc,
		})
	}
	for _, sk := range disc.Skills {
		key := strings.ToLower(sk.Name)
		if key == "" || seen[key] {
			continue
		}
		seen[key] = true
		defPath := sk.Path
		desc := sk.Description
		if desc == "" {
			desc = "Skill: " + sk.Name
		}
		info := &commonpb.SlashCommandInfo{
			Name:           sk.Name,
			DisplayName:    sk.Name,
			Type:           commonpb.SlashCommandType_SLASH_COMMAND_TYPE_SKILL,
			Icon:           "code_blocks",
			DefinitionPath: proto.String(defPath),
		}
		if sk.PluginName != "" {
			info.Plugin = &commonpb.PluginRef{Name: sk.PluginName}
		}
		cmds = append(cmds, &lspb.SlashCommandDefinition{
			Info:        info,
			Title:       sk.Name,
			Description: desc,
		})
	}

	writeUnaryProto(w, wp, &lspb.GetSlashCommandsResponse{Commands: cmds})
}

func (s *Server) handleGetAgentScripts(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetAgentScriptsRequest, *lspb.GetAgentScriptsRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	_ = creq
	writeUnaryProto(w, wp, &lspb.GetAgentScriptsResponse{})
}

func (s *Server) handleCreateCustomizationFile(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.CreateCustomizationFileRequest, *lspb.CreateCustomizationFileRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	name := strings.TrimSpace(creq.Msg.GetFileName())
	if name == "" {
		name = "untitled"
	}
	name = strings.TrimSuffix(name, ".md")
	baseDir := s.rt.resolvedConfigDir
	if ws := fileURIToPath(creq.Msg.GetWorkspaceUri()); ws != "" {
		baseDir = filepath.Join(ws, ".agent")
	}
	var targetPath, template string
	switch creq.Msg.GetFileType() {
	case lspb.CustomizationFileType_CUSTOMIZATION_FILE_TYPE_SKILLS,
		lspb.CustomizationFileType_CUSTOMIZATION_FILE_TYPE_GLOBAL_SKILLS:
		dirBase := baseDir
		if creq.Msg.GetFileType() == lspb.CustomizationFileType_CUSTOMIZATION_FILE_TYPE_GLOBAL_SKILLS {
			dirBase = s.rt.resolvedConfigDir
		}
		targetPath = filepath.Join(dirBase, "skills", name, "SKILL.md")
		template = fmt.Sprintf("---\nname: %s\ndescription: Describe what this skill does\n---\n\n# %s\n\nInstructions here.\n", name, name)
	case lspb.CustomizationFileType_CUSTOMIZATION_FILE_TYPE_WORKFLOWS,
		lspb.CustomizationFileType_CUSTOMIZATION_FILE_TYPE_GLOBAL_WORKFLOWS,
		lspb.CustomizationFileType_CUSTOMIZATION_FILE_TYPE_FLOWS:
		dirBase := baseDir
		if creq.Msg.GetFileType() == lspb.CustomizationFileType_CUSTOMIZATION_FILE_TYPE_GLOBAL_WORKFLOWS {
			dirBase = s.rt.resolvedConfigDir
		}
		targetPath = filepath.Join(dirBase, "workflows", name+".md")
		template = "---\ndescription: Describe this workflow\n---\n\n1. Step one\n"
	case lspb.CustomizationFileType_CUSTOMIZATION_FILE_TYPE_PLUGIN,
		lspb.CustomizationFileType_CUSTOMIZATION_FILE_TYPE_GLOBAL_PLUGIN:
		dirBase := baseDir
		if creq.Msg.GetFileType() == lspb.CustomizationFileType_CUSTOMIZATION_FILE_TYPE_GLOBAL_PLUGIN {
			dirBase = s.rt.resolvedConfigDir
		}
		targetPath = filepath.Join(dirBase, "plugins", name, "plugin.json")
		template = fmt.Sprintf("{\n  \"name\": %q,\n  \"displayName\": %q,\n  \"version\": \"1.0.0\",\n  \"description\": \"Custom plugin\"\n}\n", name, name)
	case lspb.CustomizationFileType_CUSTOMIZATION_FILE_TYPE_MCP:
		targetPath = filepath.Join(s.rt.resolvedAppDataDir, "mcp_config.json")
		template = "{\n  \"mcpServers\": {}\n}\n"
	default:
		targetPath = filepath.Join(baseDir, "rules", name+".md")
		template = fmt.Sprintf("# %s\n\nAdd your rules here.\n", name)
	}
	if err := os.MkdirAll(filepath.Dir(targetPath), 0o755); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
		return
	}
	if _, err := os.Stat(targetPath); os.IsNotExist(err) {
		if err := os.WriteFile(targetPath, []byte(template), 0o644); err != nil {
			writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
			return
		}
	}
	writeUnaryProto(w, wp, &lspb.CreateCustomizationFileResponse{FilePath: targetPath})
}

// resolveSlashCommandPrompt expands structured or inline slash commands (e.g. /plan, /compact, /teamwork,
// or discovered skill/workflow commands) into actionable execution directives for the Cascade engine.
func (s *Server) resolveSlashCommandPrompt(ctx context.Context, cascadeID, rawText string, slashNames []string) (promptText string, compactNow bool, enableSwarm bool) {
	detected := append([]string(nil), slashNames...)
	trimmed := strings.TrimSpace(rawText)
	if strings.HasPrefix(trimmed, "/") {
		fields := strings.Fields(trimmed)
		if len(fields) > 0 {
			cmd := strings.TrimPrefix(fields[0], "/")
			if cmd != "" && !containsFold(detected, cmd) {
				detected = append(detected, cmd)
			}
		}
	}
	if len(detected) == 0 {
		return rawText, false, false
	}

	var directives []string
	var disc *customizations.DiscoveryResult
	ensureDisc := func() *customizations.DiscoveryResult {
		if disc == nil {
			ws := s.activeWorkspaces()
			if s.rt != nil && s.rt.cascade != nil {
				if conv, ok := s.rt.cascade.GetConversation(cascadeID); ok && len(conv.WorkspacePaths) > 0 {
					ws = conv.WorkspacePaths
				}
			}
			d := s.discoverAllCustomizations(ctx, ws)
			disc = &d
		}
		return disc
	}

	for _, name := range detected {
		norm := strings.ToLower(strings.TrimPrefix(strings.TrimSpace(name), "/"))
		if norm == "compact" {
			// Handled natively inside engine.runAgentLoop (matching official
			// oneharness/internal/hooks.manualCompactionRequested @0x141e47ee0).
			compactNow = true
			continue
		}
		if norm == "teamwork" {
			enableSwarm = true
		}
		if spec, ok := lookupBuiltinSlashCommand(norm); ok {
			directives = append(directives, fmt.Sprintf("[Slash command /%s active]: %s", spec.Name, spec.ModelFacingText))
			continue
		}
		d := ensureDisc()
		matched := false
		for _, wf := range d.Workflows {
			if strings.EqualFold(wf.Name, norm) {
				directives = append(directives, fmt.Sprintf("[Workflow /%s (%s)]:\n%s", wf.Name, wf.Path, wf.Content))
				matched = true
				break
			}
		}
		if !matched {
			for _, sk := range d.Skills {
				if strings.EqualFold(sk.Name, norm) {
					directives = append(directives, fmt.Sprintf("[Skill /%s (%s)]:\n%s", sk.Name, sk.Path, sk.Content))
					break
				}
			}
		}
	}

	if len(directives) == 0 {
		return rawText, compactNow, enableSwarm
	}
	if strings.TrimSpace(rawText) == "" {
		return strings.Join(directives, "\n\n"), compactNow, enableSwarm
	}
	return strings.Join(directives, "\n\n") + "\n\n" + rawText, compactNow, enableSwarm
}

func containsFold(slice []string, want string) bool {
	for _, s := range slice {
		if strings.EqualFold(s, want) {
			return true
		}
	}
	return false
}

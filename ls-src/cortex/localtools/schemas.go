// Package localtools provides the official Antigravity tool declarations (exact
// schemas verified against language-server.exe's outbound streamGenerateContent)
// and a clean-room workspace-confined local tool executor for the Cascade engine.
package localtools

import (
	"fmt"
	"runtime"

	chatpb "lsrestored/gen/third_party/jetski/chat_pb/chat_go_proto"
)

// ToolSpec holds a tool's wire name, description, and JSON Schema parameters.
type ToolSpec struct {
	Name        string
	Description string
	JSONSchema  string
}

// DefaultToolSpecs returns the exact 10 default Antigravity tool declarations
// emitted by official language-server.exe in streamGenerateContent requests.
func DefaultToolSpecs() []ToolSpec {
	shellName := "sh"
	if runtime.GOOS == "windows" {
		shellName = "powershell"
	}
	return []ToolSpec{
		{
			Name:        "read_file",
			Description: "Read the contents of a text, image, or pdf file. Each read returns at most 800 lines or 46080 bytes.",
			JSONSchema: `{
  "type": "object",
  "properties": {
    "ByteOffset": {"type": "integer", "description": "Byte offset into the line range. Use to continue reading when content is truncated by the byte limit."},
    "EndLine": {"type": "integer", "description": "End line to read (inclusive). Omit to read until the end of the file, within the per-read limits."},
    "Path": {"type": "string", "description": "The absolute path of the file to read."},
    "StartLine": {"type": "integer", "description": "Start line to read (inclusive). Omit to read from the beginning of the file."}
  },
  "required": ["Path"]
}`,
		},
		{
			Name: "run_command",
			Description: fmt.Sprintf(
				"Execute a command in the workspace. Operating System: %s. Shell: %s. Each command runs in a new session (working directory changes and environment variables do not persist across calls). Commands that do not finish within the specified wait time continue running in the background as tasks; the system will notify you when they finish, so do not poll their status or set timers to check on them.",
				runtime.GOOS, shellName,
			),
			JSONSchema: `{
  "type": "object",
  "properties": {
    "CommandLine": {"type": "string", "description": "The exact command line string to execute."},
    "IsDaemon": {"type": "boolean", "description": "Set to true for long-running support processes that are meant to keep running in the background indefinitely and are not expected to finish on their own (e.g., dev servers, file watchers, tunnels). Leave false (the default) for normal commands that are expected to terminate."},
    "WaitMsBeforeAsync": {"type": "integer", "description": "Milliseconds to wait for the command to finish before backgrounding it (500 to 10000). Set to a larger value (e.g. 5000-10000) for commands expected to finish synchronously; set to 500 for commands intended to run in the background."},
    "toolSummary": {"type": "string", "description": "Brief 2-5 word noun phrase describing the command task. Capitalize like a sentence. Some examples: 'Git status check', 'Unit test execution', 'Package build', 'Dev server startup'."}
  },
  "required": ["CommandLine", "toolSummary", "WaitMsBeforeAsync"]
}`,
		},
		{
			Name:        "manage_task",
			Description: "Manage the background tasks of this conversation: 'list' the running tasks, check a task's 'status' and recent log output, 'send_input' to a running task, or 'kill' one. Refer to tasks by the TaskId that 'list' reports; keep task references human-readable when talking to the user.",
			JSONSchema: `{
  "type": "object",
  "properties": {
    "Action": {"type": "string", "description": "'list' reports the running tasks; the other actions operate on the task named in TaskId.", "enum": ["list", "kill", "status", "send_input"]},
    "Input": {"type": "string", "description": "Input to deliver to the task. Required for 'send_input'."},
    "TaskId": {"type": "string", "description": "Task to manage, as reported by 'list'. Required for 'kill', 'status' and 'send_input'."}
  },
  "required": ["Action"]
}`,
		},
		{
			Name:        "send_message",
			Description: "Send a message to another agent, such as a subagent or a peer. Not a channel to the user.",
			JSONSchema: `{
  "type": "object",
  "properties": {
    "Message": {"type": "string", "description": "Content of the message.", "minLength": 1},
    "Recipient": {"type": "string", "description": "Conversation ID of the agent to message.", "minLength": 1}
  },
  "required": ["Recipient", "Message"]
}`,
		},
		{
			Name:        "schedule",
			Description: "Schedule a one-shot timer (DurationSeconds) or a recurring cron job (CronExpression) that notifies you via Prompt. This tool call runs as a background task and returns immediately; end your turn (call no more tools) to wait for notifications. A timer with a TimerCondition is cancelled early by a matching message, which is itself your wakeup. Set IsDaemon only for a cron that should keep firing after the current task is done. Set ExactTiming only when a cron must fire at the exact wall-clock time without jitter. Use the manage_task tool to cancel active schedules, and never use a shell sleep command as a timer.",
			JSONSchema: `{
  "type": "object",
  "properties": {
    "CronExpression": {"type": "string", "description": "Standard 5-field cron expression for a recurring schedule (e.g. '*/5 * * * *' for every 5 minutes). Mutually exclusive with DurationSeconds."},
    "DurationSeconds": {"type": "integer", "description": "Seconds to wait for a one-shot timer. Mutually exclusive with CronExpression."},
    "ExactTiming": {"type": "boolean", "description": "Cron only. Set true only when the user explicitly requires the schedule to fire at the exact wall-clock time without jitter. Leave false (the default) for polling, monitoring, or periodic tasks so triggers are jittered to avoid load spikes."},
    "IsDaemon": {"type": "boolean", "description": "Cron only. Set true only for an independent standing job that should keep firing after the current task is done."},
    "MaxIterations": {"type": "integer", "description": "Cron only. Maximum number of triggers before the schedule stops; defaults to unlimited."},
    "Prompt": {"type": "string", "description": "Message sent to you as a high-priority notification when the timer fires or the cron triggers."},
    "TimerCondition": {"type": "string", "description": "Timer only. Cancels the timer early when a matching message arrives: 'never' (default), 'any' (any message), or a sender ID (a message from that subagent or background task)."}
  },
  "required": ["Prompt"]
}`,
		},
		{
			Name:        "write_file",
			Description: "Create a new file with the given contents, or append to an existing file when Append is true. Parent directories are created automatically. Fails if the file already exists unless Overwrite or Append is true. When creating an artifact, always provide ArtifactMetadata. When creating non-artifact files, do not provide it.",
			JSONSchema: `{
  "type": "object",
  "properties": {
    "Append": {"type": "boolean", "description": "Whether to append Content to the end of the file (creating the file if it does not exist). Cannot be combined with Overwrite=true."},
    "ArtifactMetadata": {
      "type": "object",
      "description": "Metadata that defines artifact properties. ONLY provide when creating an artifact file in the artifact directory. Omit this field when creating non-artifact files.",
      "properties": {
        "RequestFeedback": {"type": "boolean", "description": "Whether to request user feedback on this artifact if its contents are executable (e.g., a plan). The user is given a 'Proceed' button to execute it."},
        "Summary": {"type": "string", "description": "Detailed multi-line summary of the artifact's contents and purpose."},
        "UserFacing": {"type": "boolean", "description": "Whether this artifact should be presented to the user."}
      },
      "required": ["Summary", "UserFacing", "RequestFeedback"]
    },
    "Content": {"type": "string", "description": "The full contents to write to the file."},
    "Overwrite": {"type": "boolean", "description": "Whether to overwrite an existing file, replacing its entire contents."},
    "Path": {"type": "string", "description": "The absolute path of the file to create.", "minLength": 1}
  },
  "required": ["Path", "Content"]
}`,
		},
		{
			Name:        "edit_file",
			Description: "Use this tool to edit an existing file. Follow these rules:\n1. Use this tool for a single contiguous block of edits. To edit multiple non-adjacent regions, make separate calls.\n2. Target must exactly match existing file text, including whitespace. Replacement must be a complete drop-in replacement for the Target.\n3. If Target appears multiple times in the file, every occurrence is replaced.",
			JSONSchema: `{
  "type": "object",
  "properties": {
    "ArtifactMetadata": {
      "type": "object",
      "description": "Metadata updates if updating an artifact file in the artifact directory. Omit this field when editing non-artifact files. Should be updated if the content is changing meaningfully.",
      "properties": {
        "RequestFeedback": {"type": "boolean", "description": "Whether to request user feedback on this artifact if its contents are executable (e.g., a plan). The user is given a 'Proceed' button to execute it."},
        "Summary": {"type": "string", "description": "Detailed multi-line summary of the artifact's contents and purpose."},
        "UserFacing": {"type": "boolean", "description": "Whether this artifact should be presented to the user."}
      },
      "required": ["Summary", "UserFacing", "RequestFeedback"]
    },
    "Path": {"type": "string", "description": "The absolute path of the file to modify.", "minLength": 1},
    "Replacement": {"type": "string", "description": "The content to replace the target with. Leave empty to delete the target."},
    "Target": {"type": "string", "description": "The exact string to be replaced. This must be the exact character-sequence to be replaced, including whitespace. Be very careful to include any leading whitespace otherwise this will not work at all. If the string appears multiple times in the file, every occurrence is replaced.", "minLength": 1}
  },
  "required": ["Path", "Target", "Replacement"]
}`,
		},
		{
			Name:        "generate_image",
			Description: "Generate an image, or edit existing images, from a text prompt.",
			JSONSchema: `{
  "type": "object",
  "properties": {
    "AspectRatio": {"type": "string", "description": "Defaults to 1:1.", "enum": ["1:1", "2:3", "3:2", "3:4", "4:3", "9:16", "16:9"]},
    "ImageName": {"type": "string", "description": "Short descriptive name for the saved file.", "minLength": 1},
    "ImagePaths": {"type": "array", "description": "Images to edit, combine, or use as references.", "items": {"type": "string"}, "maxItems": 3},
    "Prompt": {"type": "string", "description": "What the image should depict, or how to edit the given images.", "minLength": 1}
  },
  "required": ["Prompt", "ImageName"]
}`,
		},
		{
			Name:        "search_web",
			Description: "Performs a web search for a given query. Returns a summary of relevant information along with URL citations.",
			JSONSchema: `{
  "type": "object",
  "properties": {
    "domain": {"type": "string", "description": "Optional domain to recommend the search prioritize"},
    "query": {"type": "string"}
  },
  "required": ["query"]
}`,
		},
		{
			Name:        "ask_question",
			Description: "Ask the user one or more multiple-choice questions, e.g. to clarify requirements, and wait for the answers. Don't use it for trivial yes/no questions; ask those in plain text.",
			JSONSchema: `{
  "type": "object",
  "properties": {
    "questions": {
      "type": "array",
      "minItems": 1,
      "items": {
        "type": "object",
        "properties": {
          "is_multi_select": {"type": "boolean", "description": "Whether the user can select several options."},
          "options": {"type": "array", "description": "Answers to choose from, unnumbered and without an 'Other' option; the UI adds both. Put a recommended answer first, prefixed with '(Recommended)'.", "items": {"type": "string"}, "minItems": 2},
          "question": {"type": "string", "description": "The question, without 'select all that apply' or similar; the UI adds that.", "minLength": 1}
        },
        "required": ["question", "options"]
      }
    }
  },
  "required": ["questions"]
}`,
		},
	}
}

// PluginToolSpecs returns Antigravity's built-in marketplace and plugin account tool declarations.
func PluginToolSpecs() []ToolSpec {
	return []ToolSpec{
		{
			Name:        "search_marketplace",
			Description: "Searches the Agent Marketplace catalog for plugins and skills by keyword, returning matches in relevance order with their id, name, kind, description, and install status.",
			JSONSchema: `{
  "type": "object",
  "properties": {
    "kind": {"type": "string", "description": "Which kind of entry to return. Defaults to plugin.", "enum": ["plugin", "skill", "all"]},
    "limit": {"type": "integer", "description": "Maximum number of results to return. Defaults to 5, at most 15."},
    "queries": {"type": "array", "description": "One to three short keyword variants in a single call.", "items": {"type": "string"}}
  },
  "required": ["queries"]
}`,
		},
		{
			Name:        "list_plugin_accounts",
			Description: "List the accounts the user has connected for installed plugins: each plugin's auth providers, their sign-in status, the identity signed in as, and the CLIs they power.",
			JSONSchema: `{
  "type": "object",
  "properties": {}
}`,
		},
	}
}

// LiveStatusToolSpecs returns Antigravity's live progress tools (update_focus, update_steps),
// exposed only when gated on by active Mendel experiment flags.
func LiveStatusToolSpecs() []ToolSpec {
	return []ToolSpec{
		{
			Name:        "update_focus",
			Description: "Updates the live status summary shown to the user while tool calls are collapsed.",
			JSONSchema: `{
  "type": "object",
  "properties": {
    "focus": {"type": "string", "description": "Concise present-participle phrase (3-8 words) describing the high-level task you are currently working on."}
  },
  "required": ["focus"]
}`,
		},
		{
			Name:        "update_steps",
			Description: "Shows the user a live checklist of the steps you are carrying out.",
			JSONSchema: `{
  "type": "object",
  "properties": {
    "steps": {
      "type": "array",
      "description": "The full ordered list of steps (at most 12). Replaces any previous list.",
      "items": {
        "type": "object",
        "properties": {
          "status": {"type": "string", "enum": ["pending", "in_progress", "done", "skipped", "failed"], "description": "Current status of the step."},
          "title": {"type": "string", "description": "Short imperative title of the step (2-6 words)."}
        },
        "required": ["title", "status"]
      }
    }
  },
  "required": ["steps"]
}`,
		},
	}
}

// MCPResourceToolSpecs returns Antigravity's MCP resource tools (list_resources, read_resource),
// exposed only when one or more MCP servers are actively connected.
func MCPResourceToolSpecs() []ToolSpec {
	return []ToolSpec{
		{
			Name:        "list_resources",
			Description: "Lists the available resources from an MCP server.",
			JSONSchema: `{
  "type": "object",
  "properties": {
    "ServerName": {"type": "string", "description": "Name of the MCP server to list available resources from."}
  },
  "required": ["ServerName"]
}`,
		},
		{
			Name:        "read_resource",
			Description: "Retrieves a specified resource's contents.",
			JSONSchema: `{
  "type": "object",
  "properties": {
    "ServerName": {"type": "string", "description": "Name of the MCP server to read the resource from."},
    "Uri": {"type": "string", "description": "Unique identifier for the resource."}
  },
  "required": ["ServerName", "Uri"]
}`,
		},
	}
}

// SubagentToolSpecs returns the exact official Antigravity subagent tool
// declarations recovered from language-server.exe:
//   - define_subagent  (DefineSubagentTool @0x1423bf9e0 / @0x1423bfa00)
//   - invoke_subagent  (InvokeSubagentTool @0x1423ca1c0)
//   - manage_subagents (ManageSubagentsTool @0x1423d0080 / @0x1423d00c0)
func SubagentToolSpecs(allowListPeers bool) []ToolSpec {
	manageDesc := "Manage the direct subagents of this conversation. 'list' reports each one's conversationId (the id used to kill or message it) and live state. Killing a subagent also kills its descendants and deletes their branched workspaces; logs and artifacts are preserved."
	manageSchema := `{
  "type": "object",
  "properties": {
    "Action": {"type": "string", "description": "'list' reports active direct subagents; 'kill' terminates the subagents named in ConversationIds; 'kill_all' terminates all.", "enum": ["list", "kill", "kill_all"]},
    "ConversationIds": {"type": "array", "description": "Subagents to kill. Required for 'kill'.", "items": {"type": "string"}}
  },
  "required": ["Action"]
}`
	if allowListPeers {
		manageDesc = "Manage the direct subagents of this conversation, or discover sibling subagents. 'list' reports each direct subagent's conversationId (the id used to kill or message it) and live state. 'list_peers' reports active sibling subagents sharing the same parent conversation. Killing a subagent also kills its descendants and deletes their branched workspaces; logs and artifacts are preserved."
		manageSchema = `{
  "type": "object",
  "properties": {
    "Action": {"type": "string", "description": "'list' lists active direct subagents; 'list_peers' lists active sibling subagents sharing the same parent conversation; 'kill' terminates the subagents named in ConversationIds; 'kill_all' terminates all.", "enum": ["list", "list_peers", "kill", "kill_all"]},
    "ConversationIds": {"type": "array", "description": "Subagents to kill. Required for 'kill'.", "items": {"type": "string"}}
  },
  "required": ["Action"]
}`
	}

	return []ToolSpec{
		{
			Name:        "define_subagent",
			Description: "Define a new subagent type that can then be invoked repeatedly. Subagents always have tools to research the codebase and to communicate with other agents.",
			JSONSchema: `{
  "type": "object",
  "properties": {
    "Description": {"type": "string", "description": "What this subagent does and when it should be used."},
    "EnableMCPTools": {"type": "boolean", "description": "Grant access to MCP tools."},
    "EnableSubagentTools": {"type": "boolean", "description": "Grant tools to define and invoke its own subagents."},
    "EnableWriteTools": {"type": "boolean", "description": "Grant tools to create and edit files, and run commands."},
    "Name": {"type": "string", "description": "Unique name used to invoke the subagent."},
    "SystemPrompt": {"type": "string", "description": "System prompt for the subagent."}
  },
  "required": ["Name", "Description", "SystemPrompt"]
}`,
		},
		{
			Name: "invoke_subagent",
			Description: "Launch a subagent. It runs in the background with its own prompt and sends you a message when it completes or needs guidance; there is no need to poll.\n\n" +
				"Guidelines:\n" +
				"* The subagent is identified by the conversationId returned; message it with the send_message tool.\n" +
				"* Multiple subagents may share a type name; each still gets a unique conversationId.\n" +
				"* If a task continues an existing subagent's work, message that subagent instead of launching a new one.",
			JSONSchema: `{
  "type": "object",
  "properties": {
    "Count": {"type": "integer", "minimum": 1, "maximum": 10, "description": "Optional number of identical worker instances to spawn from this spec (1 to 10). When Count > 1, each instance receives an indexed role ('<Role> [1/Count]', ..., '<Role> [Count/Count]') and a '[Worker i of Count]' header (e.g. '[Worker 1 of 10]') prepended to its Prompt."},
    "Fork": {"type": "boolean", "description": "If true, the subagent forks your conversation history up to this point. Set only when the task depends on your past reasoning; defaults to false."},
    "Model": {"type": "string", "description": "Model for the subagent. 'inherit' (default): Uses your model. Default to 'inherit' unless the user explicitly requests a different model. 'flash_lite': The lightest, fastest model for trivial or high-volume tasks. 'flash': A lighter, faster model for simple tasks. 'pro': A larger model for complex work.", "enum": ["inherit", "flash_lite", "flash", "pro"]},
    "Prompt": {"type": "string", "description": "A clear, actionable task description for the subagent. Be specific about what the subagent should do and what information it should return."},
    "Role": {"type": "string", "description": "A 2-5 word description of the subagent's role. Should read similar to a job title, e.g. 'Codebase Researcher', 'Database Debugger', etc. Should also be detailed enough to distinguish between different subagents who might share similar purposes."},
    "TypeName": {"type": "string", "description": "Type name of the subagent to invoke."},
    "Workspace": {"type": "string", "description": "Workspace mode for the subagent. 'inherit' (default) uses the same workspace as the parent. 'branch' creates a new isolated workspace branched or cloned from the parent. 'share' creates a new workspace sharing the parent's underlying repository directory (similar to a git worktree or Mercurial 'hg share'), allowing independent branching without duplicating storage. If omitted, defaults to 'inherit'."}
  },
  "required": ["TypeName", "Role", "Prompt"]
}`,
		},
		{
			Name:        "manage_subagents",
			Description: manageDesc,
			JSONSchema:  manageSchema,
		},
	}
}

// ReadOnlyToolSpecs returns the read-only research/communication subset of base tools
// (used by the built-in `research` subagent and custom subagents without write tools).
func ReadOnlyToolSpecs() []ToolSpec {
	var out []ToolSpec
	for _, s := range DefaultToolSpecs() {
		switch s.Name {
		case "read_file", "run_command", "manage_task", "send_message", "search_web":
			out = append(out, s)
		}
	}
	return out
}

// WriteToolSpecs returns write_file and edit_file specs.
func WriteToolSpecs() []ToolSpec {
	var out []ToolSpec
	for _, s := range DefaultToolSpecs() {
		if s.Name == "write_file" || s.Name == "edit_file" {
			out = append(out, s)
		}
	}
	return out
}

// ImageGeneratorToolSpecs returns the focused toolset for the built-in `image-generator` subagent.
func ImageGeneratorToolSpecs() []ToolSpec {
	var out []ToolSpec
	for _, s := range DefaultToolSpecs() {
		switch s.Name {
		case "read_file", "generate_image", "send_message":
			out = append(out, s)
		}
	}
	return out
}

// WebviewBrowserToolSpec returns the exact official `webview_browser` tool spec
// recovered from language-server.exe (@0x14409c113 / @0x1442ed18b).
func WebviewBrowserToolSpec() ToolSpec {
	return ToolSpec{
		Name:        "webview_browser",
		Description: "Interact with the built-in webview browser using screenshot-first perception and a 3-Tier Auxiliary Interactive DOM HUD. Supported actions: 'open', 'navigate', 'snapshot', 'click', 'fill', 'type', 'press', 'hover', 'scroll', 'select_option', 'get_state', 'wait', 'back', 'forward', 'reload', 'new_tab', 'close_tab', 'activate_tab', 'list_tabs', 'capture', 'batch', and 'script'. Prefer targeting interactive elements by 'uid' from the HUD when available; otherwise use normalized viewport coordinates (x, y in [0, 1000]). After each call, the latest PNG screenshot and 3-Tier Auxiliary Interactive DOM HUD are automatically returned so you can inspect the page; use the optional 'observations' field to persist key facts read from the current page before navigating away.",
		JSONSchema:  `{"type":"object","properties":{"action":{"type":"string","enum":["open","navigate","snapshot","click","fill","type","press","hover","scroll","select_option","get_state","wait","back","forward","reload","new_tab","close_tab","activate_tab","list_tabs","capture","batch","script"],"description":"Browser action to execute."},"url":{"type":"string","description":"Target URL for 'open', 'navigate', or 'new_tab'."},"pageId":{"type":"string","description":"Optional tab/page ID to target."},"tabId":{"type":"string","description":"Alias for pageId."},"uid":{"type":"string","description":"Element UID from the DOM HUD."},"x":{"type":"number","description":"Normalized horizontal viewport coordinate in [0, 1000]."},"y":{"type":"number","description":"Normalized vertical viewport coordinate in [0, 1000]."},"value":{"type":"string","description":"Input value for 'fill' or 'select_option'."},"text":{"type":"string","description":"Text to type ('type') or wait for ('wait')."},"key":{"type":"string","description":"Key name for 'press' (e.g. 'Enter', 'Escape', 'Tab')."},"modifiers":{"type":"array","items":{"type":"string"},"description":"Optional modifier keys (e.g. 'Control', 'Shift', 'Alt', 'Meta')."},"button":{"type":"string","description":"Mouse button for 'click' ('left', 'right', 'middle')."},"clickCount":{"type":"integer","description":"Click count (e.g. 2 for double click)."},"dblClick":{"type":"boolean","description":"Double click when true."},"direction":{"type":"string","enum":["up","down","left","right"],"description":"Scroll direction for 'scroll'."},"amount":{"type":"number","description":"Scroll amount for 'scroll'."},"deltaX":{"type":"number","description":"Horizontal scroll delta."},"deltaY":{"type":"number","description":"Vertical scroll delta."},"ms":{"type":"integer","description":"Wait duration or timeout in milliseconds."},"timeoutMs":{"type":"integer","description":"Optional timeout in milliseconds."},"fullPage":{"type":"boolean","description":"Capture full page screenshot."},"verbose":{"type":"boolean","description":"Verbose DOM snapshot."},"background":{"type":"boolean","description":"Open or activate tab in background."},"steps":{"type":"array","items":{"type":"object"},"description":"Ordered array of browser action objects for 'batch'."},"code":{"type":"string","description":"JavaScript snippet for 'script' when scripts are supported."},"observations":{"type":"string","description":"Optional summary of key facts observed on the current page."}},"required":["action"]}`,
	}
}

// BrowserSubagentToolSpecs returns the sandboxed toolset for the built-in `browser` subagent:
// webview_browser, sandbox-restricted read_file, and send_message (no shell or write tools).
func BrowserSubagentToolSpecs() []ToolSpec {
	out := []ToolSpec{WebviewBrowserToolSpec()}
	for _, s := range DefaultToolSpecs() {
		if s.Name == "read_file" || s.Name == "send_message" {
			out = append(out, s)
		}
	}
	return out
}

// ChatToolDefinitionsFromSpecs converts an explicit slice of ToolSpecs into wire definitions,
// deduplicating by tool name while preserving order.
func ChatToolDefinitionsFromSpecs(specs []ToolSpec) []*chatpb.ChatToolDefinition {
	seen := make(map[string]struct{}, len(specs))
	out := make([]*chatpb.ChatToolDefinition, 0, len(specs))
	for _, s := range specs {
		if s.Name == "" {
			continue
		}
		if _, dup := seen[s.Name]; dup {
			continue
		}
		seen[s.Name] = struct{}{}
		out = append(out, &chatpb.ChatToolDefinition{
			Name:             s.Name,
			Description:      s.Description,
			JsonSchemaString: s.JSONSchema,
		})
	}
	return out
}

// DefaultChatToolDefinitions builds []*chatpb.ChatToolDefinition for the default 10
// official tools plus any extra dynamically provided specs (e.g. MCP tools).
func DefaultChatToolDefinitions(extra ...ToolSpec) []*chatpb.ChatToolDefinition {
	specs := DefaultToolSpecs()
	specs = append(specs, extra...)
	return ChatToolDefinitionsFromSpecs(specs)
}

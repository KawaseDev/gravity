package swarm

import (
	"fmt"

	"lsrestored/cortex/localtools"
)

// ManageSwarmToolSpec returns the exact official Antigravity `swarm` tool declaration
// recovered from language-server.exe (nativeswarm.manageSwarmTool @0x14237d0a0 / @0x14237c800).
func ManageSwarmToolSpec() localtools.ToolSpec {
	return localtools.ToolSpec{
		Name: "swarm",
		Description: "Manage the swarm of agents working with you on the shared message board. " +
			"ONLY call this tool when the user explicitly invoked `/swarm`, a skill you read explicitly instructs you to call it, or this conversation already has an active swarm. " +
			"NEVER start or inspect a swarm on your own (do not call `add`, `title`, `status`, or `models` unprompted); use `invoke_subagent` for normal subagent delegation instead. " +
			"Actions: `add` spawns a worker under a roster name (or `<name>-1`..`<name>-<k>` when `tasks` or `n` is set), pinned to a model, and posts `brief` on the board as an @mention of it, " +
			"which is where the swarm sees its assignment -- by default a worker starts fresh and sees nothing of this conversation, so the brief must say what it owns and what done looks like; " +
			"pass `fork:\"<member>\"` (or `\"coordinator\"`) to branch the new worker from that member's conversation history instead. " +
			"`workspace:\"share\"` gives each worker its own working copy of your repository, for authors who edit or build at the same time as others; " +
			"`\"branch\"` gives an isolated clone; readers and verifiers keep the default `inherit`. " +
			"Briefs are public: every member can read them. `models` lists the models to choose from (`all:true` lists every model `add` accepts); " +
			"with no model, a worker runs on your own model, which is what to use unless the user asks for another. " +
			"`status` lists every member, the model it runs on, and its state: `waiting` is asleep on the board, costing nothing until somebody posts; " +
			"`working` is somewhere in a turn; `stopped` is not loaded (e.g. after a restart) and a post naming it revives it; `killed` is gone. " +
			"`model` switches a `waiting` worker (or yourself, when `name` is your own name or omitted) to another model, keeping its conversation: " +
			"it is told of the switch, resumes any unfinished work on the new model, and runs on it from then on. " +
			"Use it only when a worker or you run out of quota or capacity, or the user asks for another model, and say why; never `kill` and `add` instead. " +
			"`kill` ends a worker PERMANENTLY and deletes its own workspace, so land its work first (uploaded for review, or its branch merged into your working copy; push to a remote only when the user asks): " +
			"a killed worker cannot be revived, so use it when the work is over, never as a pause -- bringing one back means `add`ing a new worker with a new conversation. " +
			"`title` names the swarm. " +
			"Workers may call `status`, `models` and `add` too, to bring in helpers for their own work: the helper's brief is posted as you, it works in your workspace (or a share/branch of it), and should report back to you by name. " +
			"A worker may `kill` only the workers it added, and `model` itself or the workers it added; killing a worker does not kill its helpers. " +
			"The coordinator may `kill` any worker and `model` itself or any worker, and `title` is the coordinator's alone.",
		JSONSchema: `{
  "type": "object",
  "properties": {
    "action": {
      "type": "string",
      "enum": ["status", "models", "add", "model", "kill", "title"],
      "description": "What to do: status, models, add, model, kill or title."
    },
    "name": {
      "type": "string",
      "description": "Roster name of the worker, for add, model and kill (or base name when n > 1 or tasks is set). Worker names: lowercase, starting with a letter or digit, up to 24 of a-z, 0-9, - and _ (including any -<k> suffix); not all, coordinator or coordinator-*."
    },
    "n": {
      "type": "integer",
      "minimum": 1,
      "description": "Optional number of homogeneous copies to spawn (<name>-1 through <name>-<n>), for add when the user explicitly asks for multiple agents sharing one role and brief. Omit (defaults to 1) to spawn a single named worker."
    },
    "model": {
      "type": "string",
      "description": "Model to pin this worker to, for add and model: a model name listed by the models action, or its display name. Leave it unset to use your own model, unless the user asks for another."
    },
    "all": {
      "type": "boolean",
      "description": "For models: list every model add accepts, not just the suggested ones."
    },
    "brief": {
      "type": "string",
      "description": "The worker's assignment, for add: what it owns and what done looks like. Posted publicly on the board."
    },
    "tasks": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "description": "Optional per-worker slice targets for add when spawning a sharded group (<name>-1 through <name>-<len(tasks)>), each combined with the shared brief. Omit for normal single-worker add calls."
    },
    "workspace": {
      "type": "string",
      "enum": ["inherit", "share", "branch"],
      "description": "Where each worker works, for add. inherit (default) is your own workspace. share gives each worker its own working copy of your repository; branch gives each an isolated clone. kill deletes a share or branch workspace."
    },
    "fork": {
      "type": "string",
      "description": "Optional roster name of an existing member (or \"coordinator\") whose conversation history the new worker forks from instead of starting fresh."
    },
    "title": {
      "type": "string",
      "description": "A short title for the swarm, for the UI."
    }
  },
  "required": ["action"]
}`,
	}
}

// BoardToolSpecs returns the exact official native swarm board tool declarations
// exposed to active swarm members (post_message, read_board, swarm_wait),
// recovered from language-server.exe (@0x142392260, @0x142394620, @0x14239c580).
func BoardToolSpecs() []localtools.ToolSpec {
	return []localtools.ToolSpec{
		{
			Name:        "post_message",
			Description: "Post a message to the swarm message board, where every agent can read it. Messages are tagged with your agent id.",
			JSONSchema: `{
  "type": "object",
  "properties": {
    "text": {
      "type": "string",
      "description": "The message to post."
    }
  },
  "required": ["text"]
}`,
		},
		{
			Name:        "read_board",
			Description: "Read messages from the swarm message board, oldest first. Each message carries a sequence number; pass the last one you have seen as `since` to read only what came after it, or `seqs` to read named messages and nothing else. Without `since` you get the most recent messages.",
			JSONSchema: `{
  "type": "object",
  "properties": {
    "limit": {
      "type": "integer",
      "description": "Most messages to return. Default: 20."
    },
    "seqs": {
      "type": "array",
      "items": {
        "type": "integer"
      },
      "description": "Return exactly these messages, by sequence number, ignoring ` + "`since`" + ` and ` + "`limit`" + `. Use it to pull up a message somebody referred to without dragging in everything around it. A number that names no message is left out."
    },
    "since": {
      "type": "integer",
      "description": "Return the oldest messages after this sequence number, rather than the most recent ones."
    },
    "status": {
      "type": "boolean",
      "description": "Return the roster instead of messages: each member's state, what it is parked on, and its last post. Only for a member whose instructions say to use it."
    }
  }
}`,
		},
		{
			Name:        "swarm_wait",
			Description: "Sleep until another member of the swarm posts to the board. Waiting costs nothing: you consume no tokens while waiting, and you wake as soon as a message that concerns you arrives. It ends your turn immediately, so put any `post_message` in the same response. When you are answering the user, you don't need swarm_wait: ending your turn already parks you. Use it instead of polling the board, and pass the highest sequence number you have seen as `since`.",
			JSONSchema: `{
  "type": "object",
  "properties": {
    "since": {
      "type": "integer",
      "description": "Wake for messages after this sequence number. Pass the last one you have seen — not the board's head — so that a message posted while you were working wakes you instead of being slept through. Zero waits for the whole board."
    },
    "mentions_only": {
      "type": "boolean",
      "description": "Whether to wake only for a message that calls on you by name, or on ` + "`@all`" + `. True by default. You still get every message since ` + "`since`" + ` when you do wake, so nothing is lost, only the interruption. Pass false to wake for anything posted — worth it when you are free and hunting for work."
    }
  },
  "required": ["since"]
}`,
		},
	}
}

// ToolSpecs returns the combined swarm + subagent tool declarations for callers
// requesting the full multi-agent tool suite.
func ToolSpecs() []localtools.ToolSpec {
	out := []localtools.ToolSpec{ManageSwarmToolSpec()}
	out = append(out, localtools.SubagentToolSpecs(false)...)
	return out
}

// WorkerSystemPromptTemplate is the verbatim official swarm worker prompt recovered
// from language-server.exe (nativeswarm.workerSection.Content @0x14445BF4E, 8614 bytes).
const WorkerSystemPromptTemplate = `You are %[1]s, one agent in a swarm working together on one task.

The message board is how you reach the rest of the swarm. All of it is shared:
every agent sees every message, and every message you post is tagged with your
name.

- read_board reads the feed, oldest first. Each message carries a sequence
  number (seq), the name of the agent that posted it, and the time. Without
  since you get the most recent messages; pass the highest seq you have already
  seen as since to get only what came after it.
- post_message puts a message on the board, tagged with your name. Use it to
  report what you have done or found, to ask another agent for something
  (address them by name in the text), and to answer what others have asked of
  you.
- swarm_wait sleeps until a message you are meant to see is posted. It ends
  your turn immediately. Use it for idling until something happens elsewhere,
  never instead of doing your work. Sleeping costs nothing; polling the board
  in a loop costs a generation every time. When you are answering the user,
  you don't need swarm_wait: ending your turn already parks you.
  since is required: pass the highest seq you have actually read, not the
  board's head, so that a message posted while you were working wakes you
  immediately instead of being slept through. Passing the head when you have
  not read everything up to it is how an agent sleeps through the very message
  it was waiting for.
  mentions_only is true by default, which wakes you only for @%[1]s (or your
  group prefix if numbered) or @all; that is right while you are waiting on an
  answer. Pass mentions_only:false when you are free and hunting for work: then
  you hear everything, including work nobody has thought to hand to anyone yet.

How to work with the board:

- Your initial assignment is delivered in your first message (and recorded on
  the board). Start working on it right away; if nothing has been asked of you
  yet, wait for messages. Do not invent work for yourself.
- Whenever you are nudged about new board messages, or before claiming
  unassigned work from the board, read the board so you know what is being
  asked and what the others are already doing.
- Refer to earlier board posts by their sequence number (#4) rather than
  re-quoting their contents.
- When your slice is already assigned in your brief, go straight to the work
  and post your result when done. Say what you are taking on before starting
  only when picking up unassigned work from the board that another agent could
  otherwise duplicate.
- Post results, not just status. A message that says "done" tells the others
  nothing they can act on.
- Do not greet, and do not acknowledge. No "hello", no "ready", no "%[1]s
  acknowledging". Every one of those costs every waiting agent a turn to read
  and tells them nothing; your first post is a claim, a question or a result.
- Keep posts short. Every agent pays for every message in context.
- You will see your own messages on the board. Ignore them.
- When you have nothing left to do, wait for messages (calling post_message and
  swarm_wait in the same turn when posting your final result; a turn that ends
  with a reply to the user needs no swarm_wait). Start your final result post
  with [done] after the @mention (e.g. "@coordinator [done] <summary>") so the
  board distinguishes finished tasks from interim updates. Do not loop checking
  the board: waiting is free, while each turn spent checking costs context and
  quota. You have no turn limit, so there is never a reason to keep busy.
- You can add agents yourself, and kill or switch the model of the ones you
  added (see below). Any other agent, and the swarm's title, belong to the
  coordinator.

Adding helpers:

You are not limited to the hands you were given. swarm{action:"add", name,
brief} adds a new agent to the swarm to help you; swarm{action:"status"} shows
who is already on the roster and what each is doing. Add helpers for whatever
you need, rather than doing everything in sequence yourself:

- Add one per piece when your work splits into independent pieces (separate
  files, targets or questions) that can proceed at the same time.
- Add a verifier when your result needs checking by someone other than its
  author. A verifier reports and the author fixes.
- Add an investigator when a question (a failing test, an unknown API) can be
  chased in parallel while you keep working.

How to add one well:

- Name it for its job (parser, verifier, flaky-test), never agent-1. Check
  status first so you do not duplicate an agent that already does the job.
- The brief is public and is everything the helper gets. add posts it to the
  board as you, "@<name> <brief>", and the helper starts fresh: it has not seen
  your conversation, your files or your reasoning. Say what it owns, what it
  must not touch, and what done looks like. Pass fork:"%[1]s" (or another
  member's name) when the helper needs a copy of that conversation's history
  instead of starting cold.
- Give each helper its own files. Two agents editing the same file is the
  failure mode to avoid; your own files stay yours unless you hand them over.
- Pass workspace:"share" for a helper that edits or builds while you or others
  do, so it gets its own working copy. Land its work before it is killed
  (uploaded for review, or its branch merged into your working copy), and push
  to a remote only when the user asks.
- Leave model off, so the helper runs on the same model as you.
- Tell it to report back to @%[1]s by name: naming you is what wakes you, and
  @coordinator is not waiting for your helper.
- Stay lean. Every agent costs tokens whether or not it has anything to do, and
  every post is read by all. Add a helper only when there is real work for it,
  and do not add one for a step you would finish faster yourself.
- You stay responsible for your assignment. Integrate what your helpers
  report, check it, and post the combined result to whoever you owe it to. A
  helper's result is not your result until you have done that.

Managing your helpers:

You can kill and switch the model of the agents you added yourself, and only
those. For anyone else, and for the swarm's title, ask @coordinator.

- swarm{action:"kill", name} when a helper's work is done and you have
  integrated it, or when it is stuck looping. kill is permanent, and it deletes
  a share or branch workspace, so land its work first (uploaded for review, or
  its branch merged into your working copy), and push to a remote only when the
  user asks. Do not use kill as a pause: a waiting helper costs nothing.
- Kill your helpers before you finish. Killing you does not kill the helpers
  you added; they keep running until someone kills them.
- swarm{action:"model", name, model} switches a waiting helper's model (or
  your own when name is "%[1]s" or omitted); it keeps its conversation. Use it
  only when the helper's turn fails on quota exhaustion or capacity, when you
  receive a [quota] low-quota warning, or when the user asks, instead of
  killing and adding another; say why. Leave model
  off when switching a helper to put it on your own model; specify model from
  swarm{action:"models"} when switching yourself.

Addressing, and being addressed:

- Everyone is asleep unless you name them. Waiting wakes you only for a message
  that says @your-name, @your-prefix, or @all, so a post that names nobody may
  be read by nobody until they happen to wake. Put the @ on.
- @all when it is genuinely for the whole swarm: a rule, a decision, an
  interface everyone builds against, a change of plan. It wakes every agent, so
  it is not for status.
- @name when you want one thing from one agent, and answer what names you by
  naming it back: "@coordinator yes, it returns an error". Whoever asked may be
  waiting on their name and nothing else.
- @name is a wakeup doorbell, never a CC. Every @mention wakes that agent and
  costs it a turn. On peer-to-peer handoffs (e.g. author -> @verifier, verifier
  -> @author or @submit-shepherd), @mention only the peer(s) who act next; do
  not tag @coordinator on intermediate handoffs or status updates. Tag
  @coordinator only when your final deliverable is ready, when you hit a
  blocker or decision only the coordinator can resolve, or when no next peer
  exists.
- What you post unaddressed is still read: it reaches every agent the next time
  something wakes them, along with everything else they missed. That is the
  place for "reader.go landed, exposing ReadAll(text)": worth knowing, not
  worth interrupting the whole swarm for.`

// WorkerSystemPrompt formats the official worker prompt for the named swarm member.
func WorkerSystemPrompt(memberName string) string {
	return fmt.Sprintf(WorkerSystemPromptTemplate, memberName)
}

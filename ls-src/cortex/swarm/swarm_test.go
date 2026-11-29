package swarm

import (
	"context"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"sync"
	"testing"
	"time"

	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
)

func TestSwarmWorktreesMentionsAndSchedule(t *testing.T) {
	repo := t.TempDir()
	dataDir := t.TempDir()

	// Initialize a real local git repo so workspace="share" exercises git worktree!
	if _, err := exec.LookPath("git"); err == nil {
		for _, args := range [][]string{
			{"init"},
			{"config", "user.email", "test@example.com"},
			{"config", "user.name", "Test"},
		} {
			c := exec.Command("git", args...)
			c.Dir = repo
			_ = c.Run()
		}
		_ = os.WriteFile(filepath.Join(repo, "README.md"), []byte("# swarm repo\n"), 0o644)
		c := exec.Command("git", "add", ".")
		c.Dir = repo
		_ = c.Run()
		c = exec.Command("git", "commit", "-m", "init")
		c.Dir = repo
		_ = c.Run()
	} else {
		_ = os.WriteFile(filepath.Join(repo, "README.md"), []byte("# swarm repo\n"), 0o644)
	}

	var mu sync.Mutex
	wakes := map[string][]string{}
	wakeCh := make(chan string, 16)

	sw := NewSwarm("swarm-1", "", repo, dataDir, "coord-conv", commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
		func(_ *Swarm, m *Member, prompt string) {
			mu.Lock()
			wakes[m.Name] = append(wakes[m.Name], prompt)
			mu.Unlock()
			wakeCh <- m.Name
		}, nil)
	defer sw.Close()

	// 1. Coordinator sets title and spawns 2 sharded workers in git worktrees
	if _, err := sw.HandleSwarmTool(context.Background(), "coordinator", map[string]any{
		"action": "title",
		"title":  "Parallel Audit Swarm",
	}); err != nil {
		t.Fatalf("title failed: %v", err)
	}
	out, err := sw.HandleSwarmTool(context.Background(), "coordinator", map[string]any{
		"action":    "add",
		"name":      "worker",
		"brief":     "Inspect assigned file",
		"workspace": "share",
		"tasks":     []any{"slice-A", "slice-B"},
	})
	if err != nil || !strings.Contains(out, "worker-1") || !strings.Contains(out, "worker-2") {
		t.Fatalf("add failed: err=%v out=%s", err, out)
	}

	// Wait for both workers to wake
	gotWakes := map[string]bool{}
	deadline := time.After(3 * time.Second)
	for len(gotWakes) < 2 {
		select {
		case n := <-wakeCh:
			gotWakes[n] = true
		case <-deadline:
			t.Fatalf("timed out waiting for worker wakeups, got=%v", gotWakes)
		}
	}

	// Verify both worktrees contain README.md and are isolated directories
	w1Dir := sw.Members["worker-1"].WorkDir
	w2Dir := sw.Members["worker-2"].WorkDir
	if w1Dir == w2Dir || w1Dir == repo {
		t.Fatalf("expected distinct worktrees, got repo=%s w1=%s w2=%s", repo, w1Dir, w2Dir)
	}
	if _, err := os.Stat(filepath.Join(w1Dir, "README.md")); err != nil {
		t.Fatalf("worker-1 worktree missing README.md: %v", err)
	}

	// 2. Worker-1 @mentions coordinator -> coordinator wakes
	sw.PostMessage("worker-1", "", "@coordinator slice-A done")
	select {
	case n := <-wakeCh:
		if n != "coordinator" {
			t.Fatalf("expected coordinator wakeup, got %s", n)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("coordinator did not wake on @coordinator mention")
	}

	// 3. Ownership check: worker-1 cannot kill worker-2
	if _, err := sw.HandleSwarmTool(context.Background(), "worker-1", map[string]any{
		"action": "kill",
		"name":   "worker-2",
	}); err == nil {
		t.Fatal("expected ownership error when worker-1 tries to kill worker-2")
	}

	// 4. Coordinator kills worker-1 -> worktree removed
	if _, err := sw.HandleSwarmTool(context.Background(), "coordinator", map[string]any{
		"action": "kill",
		"name":   "worker-1",
	}); err != nil {
		t.Fatalf("coordinator kill failed: %v", err)
	}
	if _, err := os.Stat(w1Dir); !os.IsNotExist(err) {
		t.Fatalf("expected worker-1 worktree %s to be deleted", w1Dir)
	}

	// 5. Schedule 1-second timer wakes coordinator
	if _, err := sw.Schedule("coordinator", map[string]any{
		"DurationSeconds": 1,
		"Prompt":          "timer fired!",
	}); err != nil {
		t.Fatalf("Schedule failed: %v", err)
	}
	select {
	case n := <-wakeCh:
		if n != "coordinator" {
			t.Fatalf("expected timer to wake coordinator, got %s", n)
		}
	case <-time.After(3 * time.Second):
		t.Fatal("timed out waiting for scheduled timer wakeup")
	}
}

func TestSwarmBoardPostReadWaitHooksAndReload(t *testing.T) {
	repo := t.TempDir()
	dataDir := t.TempDir()

	var mu sync.Mutex
	wakes := make(chan string, 32)
	var killedNames []string
	var switchedModels []string

	sw := NewSwarm("swarm-board-1", "Board Test", repo, dataDir, "coord-conv", commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
		func(_ *Swarm, m *Member, _ string) {
			wakes <- m.Name
		}, nil)
	defer sw.Close()

	sw.SetLifecycleHooks(
		func(_ *Swarm, m *Member) {
			mu.Lock()
			killedNames = append(killedNames, m.Name)
			mu.Unlock()
		},
		func(_ *Swarm, m *Member, _, newModel commonpb.Model, _ string) {
			mu.Lock()
			switchedModels = append(switchedModels, m.Name+":"+ModelShortName(newModel))
			mu.Unlock()
		},
	)

	// Add 2 sharded workers under base name "worker"
	if _, err := sw.HandleSwarmTool(context.Background(), "coordinator", map[string]any{
		"action": "add",
		"name":   "worker",
		"brief":  "work on tasks",
		"tasks":  []any{"t1", "t2"},
	}); err != nil {
		t.Fatalf("add failed: %v", err)
	}
	// Drain initial 2 add wakeups
	for i := 0; i < 2; i++ {
		select {
		case <-wakes:
		case <-time.After(2 * time.Second):
			t.Fatalf("timed out waiting for initial wake %d", i)
		}
	}

	// post_message returns "Posted #N."
	postOut, err := sw.HandlePostMessage("worker-1", map[string]any{"text": "initial update"})
	if err != nil || !strings.HasPrefix(postOut, "Posted #") {
		t.Fatalf("HandlePostMessage: err=%v out=%q", err, postOut)
	}
	headAfterPost := sw.HeadSeq()
	if headAfterPost < 2 {
		t.Fatalf("expected HeadSeq >= 2, got %d", headAfterPost)
	}

	// read_board with since=0 returns messages, and status=true returns status markdown table
	readOut, err := sw.HandleReadBoard("coordinator", map[string]any{"since": float64(0)})
	if err != nil {
		t.Fatalf("HandleReadBoard(since=0): %v", err)
	}
	if !strings.Contains(readOut, "initial update") {
		t.Fatalf("read_board(since=0) missing message content:\n%s", readOut)
	}
	statusOut, err := sw.HandleReadBoard("coordinator", map[string]any{"status": true})
	if err != nil {
		t.Fatalf("HandleReadBoard(status=true): %v", err)
	}
	if !strings.Contains(statusOut, "| member | state | parked | last post |") || !strings.Contains(statusOut, "worker-1") {
		t.Fatalf("read_board(status=true) missing status table:\n%s", statusOut)
	}

	// read_board with specific seqs
	seqsOut, err := sw.HandleReadBoard("coordinator", map[string]any{"seqs": []any{float64(headAfterPost)}})
	if err != nil || !strings.Contains(seqsOut, "initial update") {
		t.Fatalf("read_board(seqs): err=%v out=%q", err, seqsOut)
	}

	// swarm_wait when caught up -> parks worker-1 (endTurn=true)
	waitOut, endTurn, err := sw.HandleSwarmWait("worker-1", map[string]any{"since": float64(headAfterPost), "mentions_only": true})
	if err != nil || !endTurn {
		t.Fatalf("expected worker-1 to park: err=%v endTurn=%v out=%q", err, endTurn, waitOut)
	}
	// Park worker-2 with mentions_only=false so unaddressed posts wake it
	_, endTurn2, err := sw.HandleSwarmWait("worker-2", map[string]any{"since": float64(headAfterPost), "mentions_only": false})
	if err != nil || !endTurn2 {
		t.Fatalf("expected worker-2 to park: err=%v endTurn=%v", err, endTurn2)
	}

	// Unaddressed post wakes worker-2 (mentions_only=false) but NOT worker-1 (mentions_only=true)
	if _, err := sw.HandlePostMessage("coordinator", map[string]any{"text": "general status broadcast"}); err != nil {
		t.Fatalf("HandlePostMessage unaddressed: %v", err)
	}
	select {
	case who := <-wakes:
		if who != "worker-2" {
			t.Fatalf("expected worker-2 to wake on unaddressed post, got %s", who)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("worker-2 did not wake on unaddressed post with mentions_only=false")
	}

	// swarm_wait when behind (since=0) returns unread messages immediately with endTurn=false
	immOut, immEndTurn, err := sw.HandleSwarmWait("worker-2", map[string]any{"since": float64(0)})
	if err != nil || immEndTurn || !strings.Contains(immOut, "general status broadcast") {
		t.Fatalf("expected immediate return when behind: err=%v endTurn=%v out=%q", err, immEndTurn, immOut)
	}

	// Group-prefix @worker mention wakes both worker-1 and worker-2
	sw.SetMemberState("worker-2", StateWaiting)
	if _, err := sw.HandlePostMessage("coordinator", map[string]any{"text": "@worker sync up now"}); err != nil {
		t.Fatalf("HandlePostMessage @worker: %v", err)
	}
	groupWakes := map[string]bool{}
	deadline := time.After(2 * time.Second)
	for len(groupWakes) < 2 {
		select {
		case who := <-wakes:
			groupWakes[who] = true
		case <-deadline:
			t.Fatalf("expected @worker to wake both worker-1 and worker-2, got %v", groupWakes)
		}
	}

	// Model switch fires hook
	sw.SetMemberState("worker-1", StateWaiting)
	if _, err := sw.HandleSwarmTool(context.Background(), "coordinator", map[string]any{
		"action": "model",
		"name":   "worker-1",
		"model":  "flash",
	}); err != nil {
		t.Fatalf("model switch failed: %v", err)
	}
	mu.Lock()
	if len(switchedModels) != 1 || !strings.HasPrefix(switchedModels[0], "worker-1:") {
		t.Fatalf("expected model switch hook for worker-1, got %v", switchedModels)
	}
	mu.Unlock()

	// Kill fires hook
	if _, err := sw.HandleSwarmTool(context.Background(), "coordinator", map[string]any{
		"action": "kill",
		"name":   "worker-1",
	}); err != nil {
		t.Fatalf("kill failed: %v", err)
	}
	mu.Lock()
	if len(killedNames) != 1 || killedNames[0] != "worker-1" {
		t.Fatalf("expected kill hook for worker-1, got %v", killedNames)
	}
	mu.Unlock()

	// Verify official WorkerSystemPrompt renders member name
	wp := WorkerSystemPrompt("worker-2")
	if !strings.Contains(wp, "You are worker-2, one agent in a swarm working together on one task.") || !strings.Contains(wp, "post_message") || !strings.Contains(wp, "swarm_wait") {
		t.Fatalf("WorkerSystemPrompt missing expected official sections: %q", wp[:200])
	}

	// Verify LoadSwarm restores persisted board state & sequenced messages from disk
	reloaded, err := LoadSwarm(dataDir, "swarm-board-1", nil, nil)
	if err != nil {
		t.Fatalf("LoadSwarm failed: %v", err)
	}
	if reloaded.Title != "Board Test" || reloaded.NextSeq != sw.HeadSeq() || len(reloaded.Messages) != len(sw.Messages) {
		t.Fatalf("reloaded swarm mismatch: title=%q seq=%d/%d msgs=%d/%d",
			reloaded.Title, reloaded.NextSeq, sw.HeadSeq(), len(reloaded.Messages), len(sw.Messages))
	}
	if m, ok := reloaded.LookupMember("worker-1"); !ok || m.State != StateKilled {
		t.Fatalf("expected reloaded worker-1 state=killed, got ok=%v m=%+v", ok, m)
	}
}

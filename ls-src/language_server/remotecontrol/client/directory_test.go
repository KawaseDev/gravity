package client

import (
	"context"
	"errors"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"google.golang.org/protobuf/proto"
	"google.golang.org/protobuf/types/known/timestamppb"

	api_go_proto "lsrestored/gen/devtools/jetski/boq/api/proto/api_go_proto"
)

type fakeClock struct {
	mu      sync.Mutex
	now     time.Time
	timers  []*fakeTimer
	timerCh chan *fakeTimer
}

func newFakeClock(start time.Time) *fakeClock {
	return &fakeClock{
		now:     start,
		timerCh: make(chan *fakeTimer, 16),
	}
}

func (c *fakeClock) Now() time.Time {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.now
}

func (c *fakeClock) Advance(d time.Duration) {
	c.mu.Lock()
	c.now = c.now.Add(d)
	c.mu.Unlock()
}

func (c *fakeClock) NewTimer(d time.Duration) Timer {
	c.mu.Lock()
	ft := &fakeTimer{
		ch:      make(chan time.Time, 1),
		resets:  []time.Duration{d},
		resetCh: make(chan time.Duration, 16),
		active:  true,
	}
	c.timers = append(c.timers, ft)
	c.mu.Unlock()
	c.timerCh <- ft
	return ft
}

type fakeTimer struct {
	mu      sync.Mutex
	ch      chan time.Time
	resets  []time.Duration
	resetCh chan time.Duration
	active  bool
	stopped bool
}

func (ft *fakeTimer) C() <-chan time.Time { return ft.ch }

func (ft *fakeTimer) Stop() bool {
	ft.mu.Lock()
	defer ft.mu.Unlock()
	was := ft.active
	ft.active = false
	ft.stopped = true
	return was
}

func (ft *fakeTimer) Reset(d time.Duration) bool {
	ft.mu.Lock()
	was := ft.active
	ft.active = true
	ft.resets = append(ft.resets, d)
	ft.mu.Unlock()
	ft.resetCh <- d
	return was
}

func (ft *fakeTimer) Fire(t time.Time) {
	ft.mu.Lock()
	ft.active = false
	ft.mu.Unlock()
	ft.ch <- t
}

type fakeLister struct {
	mu    sync.Mutex
	fn    func(context.Context, *api_go_proto.ListInstancesRequest) (*api_go_proto.ListInstancesResponse, error)
	calls int
}

func (l *fakeLister) ListInstances(ctx context.Context, req *api_go_proto.ListInstancesRequest) (*api_go_proto.ListInstancesResponse, error) {
	l.mu.Lock()
	l.calls++
	fn := l.fn
	l.mu.Unlock()
	return fn(ctx, req)
}

func makeDetails(uuid, name, version string, status api_go_proto.InstanceStatus, meshReady *bool, updated time.Time) *api_go_proto.ListInstancesResponse_InstanceDetails {
	d := &api_go_proto.ListInstancesResponse_InstanceDetails{
		Uuid:   proto.String(uuid),
		Status: &status,
		Metadata: &api_go_proto.InstanceMetadata{
			Name:            proto.String(name),
			Version:         proto.String(version),
			WebrtcMeshReady: meshReady,
		},
	}
	if !updated.IsZero() {
		d.StatusLastUpdatedAt = timestamppb.New(updated)
	}
	return d
}

func TestNewInstanceDirectory_ValidationAndDefaults(t *testing.T) {
	if _, err := NewInstanceDirectory(InstanceDirectoryConfig{}); err == nil || err.Error() != "InstanceDirectoryConfig.Lister is required" {
		t.Fatalf("expected nil Lister error, got %v", err)
	}

	dir, err := NewInstanceDirectory(InstanceDirectoryConfig{
		Lister:      &fakeLister{},
		BackoffBase: 20 * time.Second,
		BackoffMax:  10 * time.Second,
		StartIdle:   true,
	})
	if err != nil {
		t.Fatalf("NewInstanceDirectory: %v", err)
	}
	if dir.Active() {
		t.Fatalf("expected Active() == false when StartIdle == true")
	}
	if dir.activeInterval != 5*time.Second || dir.idleInterval != 60*time.Second {
		t.Fatalf("unexpected default intervals: active=%v idle=%v", dir.activeInterval, dir.idleInterval)
	}
	if dir.backoffMax != 20*time.Second {
		t.Fatalf("expected backoffMax clamped to backoffBase (20s), got %v", dir.backoffMax)
	}
	if dir.identityProbeTimeout != 5*time.Second {
		t.Fatalf("unexpected identityProbeTimeout: %v", dir.identityProbeTimeout)
	}
}

func TestInstanceDirectory_PollDiffSortAndOverrides(t *testing.T) {
	clk := newFakeClock(time.Date(2026, 3, 15, 10, 0, 0, 0, time.UTC))
	meshTrue := true
	meshFalse := false

	var resp *api_go_proto.ListInstancesResponse
	lister := &fakeLister{
		fn: func(ctx context.Context, req *api_go_proto.ListInstancesRequest) (*api_go_proto.ListInstancesResponse, error) {
			if req.GetProject() != "p1" {
				t.Errorf("project = %q, want p1", req.GetProject())
			}
			return resp, nil
		},
	}

	dir, err := NewInstanceDirectory(InstanceDirectoryConfig{
		Lister:             lister,
		Project:            "p1",
		SelfInstanceID:     "static-self",
		SelfInstanceIDFunc: func() string { return " self-id " },
		MinVersion:         "1.2.0",
		Clock:              clk,
	})
	if err != nil {
		t.Fatalf("NewInstanceDirectory: %v", err)
	}

	var events []DirectoryEvent
	unsub := dir.Subscribe(func(ev DirectoryEvent) {
		// Mutate received event to verify subscriber isolation / deep copy.
		if len(ev.Instances) > 0 && ev.Instances[0].WebRTCMeshReady != nil {
			*ev.Instances[0].WebRTCMeshReady = false
		}
		events = append(events, ev)
	})
	// Nil subscribe must be safe.
	dir.Subscribe(nil)()

	t1 := clk.Now()
	resp = &api_go_proto.ListInstancesResponse{
		MaxConnectedInstances: proto.Int32(4),
		Instances: []*api_go_proto.ListInstancesResponse_InstanceDetails{
			nil,
			makeDetails("  ", "empty", "1.5.0", api_go_proto.InstanceStatus_INSTANCE_STATUS_CONNECTED, nil, t1),
			makeDetails("self-id", "Self", "1.5.0", api_go_proto.InstanceStatus_INSTANCE_STATUS_CONNECTED, nil, t1),
			makeDetails("u-off", "Alpha", "1.5.0", api_go_proto.InstanceStatus_INSTANCE_STATUS_DISCONNECTED, nil, t1),
			makeDetails("u-old", "beta", "1.1.9-v2", api_go_proto.InstanceStatus_INSTANCE_STATUS_CONNECTED, nil, t1),
			makeDetails("u-on2", "Charlie", "1.2.0-v1", api_go_proto.InstanceStatus_INSTANCE_STATUS_IDLE, &meshTrue, t1),
			// Duplicate UUID should be ignored (first wins).
			makeDetails("u-on2", "Duplicate", "9.9.9", api_go_proto.InstanceStatus_INSTANCE_STATUS_CONNECTED, &meshFalse, t1),
		},
	}

	if err := dir.PollOnce(context.Background()); err != nil {
		t.Fatalf("PollOnce #1: %v", err)
	}
	if dir.MaxConnectedInstances() != 4 {
		t.Fatalf("MaxConnectedInstances = %d, want 4", dir.MaxConnectedInstances())
	}
	list := dir.Instances()
	if len(list) != 3 {
		t.Fatalf("len(Instances) = %d, want 3: %+v", len(list), list)
	}
	// Non-offline sorted by lower(Name): beta (update-required), Charlie (online), then Alpha (offline).
	if list[0].UUID != "u-old" || list[0].State != InstanceStateUpdateRequired {
		t.Fatalf("list[0] = %+v", list[0])
	}
	if list[1].UUID != "u-on2" || list[1].State != InstanceStateOnline || list[1].Name != "Charlie" {
		t.Fatalf("list[1] = %+v", list[1])
	}
	if list[1].WebRTCMeshReady == nil || !*list[1].WebRTCMeshReady {
		t.Fatalf("expected cloned WebRTCMeshReady=true unaffected by subscriber mutation")
	}
	if list[2].UUID != "u-off" || list[2].State != InstanceStateOffline {
		t.Fatalf("list[2] = %+v", list[2])
	}
	if len(events) != 1 || len(events[0].Added) != 3 {
		t.Fatalf("expected 1 add event with 3 items, got %+v", events)
	}

	// Second poll with only StatusLastUpdatedAt changed must NOT emit event.
	t2 := t1.Add(10 * time.Second)
	resp = &api_go_proto.ListInstancesResponse{
		Instances: []*api_go_proto.ListInstancesResponse_InstanceDetails{
			makeDetails("u-off", "Alpha", "1.5.0", api_go_proto.InstanceStatus_INSTANCE_STATUS_DISCONNECTED, nil, t2),
			makeDetails("u-old", "beta", "1.1.9-v2", api_go_proto.InstanceStatus_INSTANCE_STATUS_CONNECTED, nil, t2),
			makeDetails("u-on2", "Charlie", "1.2.0-v1", api_go_proto.InstanceStatus_INSTANCE_STATUS_IDLE, &meshTrue, t2),
		},
	}
	if err := dir.PollOnce(context.Background()); err != nil {
		t.Fatalf("PollOnce #2: %v", err)
	}
	if len(events) != 1 {
		t.Fatalf("expected no event when only StatusLastUpdatedAt changed, got %d events", len(events))
	}

	// Local overrides.
	if dir.MarkConnecting("missing") {
		t.Fatalf("expected false for unknown uuid")
	}
	if !dir.MarkConnecting("u-off") || len(events) != 1 {
		t.Fatalf("MarkConnecting on offline should be no-op")
	}
	if !dir.MarkConnecting("u-old") || len(events) != 1 {
		t.Fatalf("MarkConnecting on update-required should be no-op")
	}
	if !dir.MarkConnecting("u-on2") || len(events) != 2 {
		t.Fatalf("expected MarkConnecting event on u-on2")
	}
	if inst, ok := dir.Instance("u-on2"); !ok || inst.State != InstanceStateConnecting {
		t.Fatalf("expected connecting state, got %+v", inst)
	}
	if !dir.MarkNotResponding("u-on2") || len(events) != 3 {
		t.Fatalf("expected MarkNotResponding event on u-on2")
	}
	if inst, _ := dir.Instance("u-on2"); inst.State != InstanceStateNotResponding {
		t.Fatalf("expected not-responding state, got %+v", inst)
	}
	// Poll keeps override while online.
	if err := dir.PollOnce(context.Background()); err != nil {
		t.Fatalf("PollOnce #3: %v", err)
	}
	if inst, _ := dir.Instance("u-on2"); inst.State != InstanceStateNotResponding {
		t.Fatalf("expected override preserved across poll, got %+v", inst)
	}
	if !dir.MarkOnline("u-on2") || len(events) != 4 {
		t.Fatalf("expected MarkOnline event")
	}
	if inst, _ := dir.Instance("u-on2"); inst.State != InstanceStateOnline {
		t.Fatalf("expected online state, got %+v", inst)
	}

	// Unsubscribe (idempotent) and verify removal event not delivered after unsub.
	unsub()
	unsub()
	resp = &api_go_proto.ListInstancesResponse{}
	if err := dir.PollOnce(context.Background()); err != nil {
		t.Fatalf("PollOnce #4: %v", err)
	}
	if len(events) != 4 {
		t.Fatalf("expected no events after unsubscribe, got %d", len(events))
	}
	if len(dir.Instances()) != 0 {
		t.Fatalf("expected 0 instances after removal")
	}
}

func TestInstanceDirectory_IdentityProbingCachingAndBackoff(t *testing.T) {
	clk := newFakeClock(time.Date(2026, 3, 15, 10, 0, 0, 0, time.UTC))

	var probeCalls atomic.Int32
	var inFlight atomic.Int32
	var maxInFlight atomic.Int32
	var failProbe atomic.Bool

	var resp *api_go_proto.ListInstancesResponse
	dir, err := NewInstanceDirectory(InstanceDirectoryConfig{
		Lister: &fakeLister{
			fn: func(ctx context.Context, req *api_go_proto.ListInstancesRequest) (*api_go_proto.ListInstancesResponse, error) {
				return resp, nil
			},
		},
		Clock: clk,
		ResolveIdentity: func(ctx context.Context, d *api_go_proto.ListInstancesResponse_InstanceDetails) (ServerIdentity, error) {
			cur := inFlight.Add(1)
			defer inFlight.Add(-1)
			for {
				prev := maxInFlight.Load()
				if cur <= prev || maxInFlight.CompareAndSwap(prev, cur) {
					break
				}
			}
			probeCalls.Add(1)
			switch d.GetUuid() {
			case "cli-term":
				return ServerIdentity{SubclientType: "cli", AntigravityHub: false}, nil
			case "cli-hub":
				return ServerIdentity{SubclientType: "cli", AntigravityHub: true}, nil
			case "flaky":
				if failProbe.Load() {
					return ServerIdentity{}, errors.New("probe timeout")
				}
				return ServerIdentity{SubclientType: "desktop"}, nil
			default:
				return ServerIdentity{SubclientType: "desktop"}, nil
			}
		},
	})
	if err != nil {
		t.Fatalf("NewInstanceDirectory: %v", err)
	}

	failProbe.Store(true)
	resp = &api_go_proto.ListInstancesResponse{
		Instances: []*api_go_proto.ListInstancesResponse_InstanceDetails{
			makeDetails("cli-term", "CLI", "1.0.0", api_go_proto.InstanceStatus_INSTANCE_STATUS_CONNECTED, nil, time.Time{}),
			makeDetails("cli-hub", "Hub", "1.0.0", api_go_proto.InstanceStatus_INSTANCE_STATUS_CONNECTED, nil, time.Time{}),
			makeDetails("flaky", "Flaky", "1.0.0", api_go_proto.InstanceStatus_INSTANCE_STATUS_CONNECTED, nil, time.Time{}),
			makeDetails("offline-unknown", "UnknownOff", "1.0.0", api_go_proto.InstanceStatus_INSTANCE_STATUS_DISCONNECTED, nil, time.Time{}),
		},
	}

	if err := dir.PollOnce(context.Background()); err != nil {
		t.Fatalf("PollOnce #1: %v", err)
	}
	// cli-term hidden (CLI non-hub), offline-unknown hidden (offline & uncached); cli-hub and flaky visible.
	if _, ok := dir.Instance("cli-term"); ok {
		t.Fatalf("expected cli-term hidden")
	}
	if _, ok := dir.Instance("offline-unknown"); ok {
		t.Fatalf("expected offline-unknown hidden")
	}
	if inst, ok := dir.Instance("cli-hub"); !ok || !inst.AntigravityHub || inst.SubclientType != "cli" {
		t.Fatalf("expected cli-hub visible with identity, got %+v", inst)
	}
	if inst, ok := dir.Instance("flaky"); !ok || inst.SubclientType != "" {
		t.Fatalf("expected flaky visible with empty identity on probe failure, got %+v", inst)
	}
	if probeCalls.Load() != 3 {
		t.Fatalf("probeCalls = %d, want 3", probeCalls.Load())
	}

	// Second poll 10s later: cli-term & cli-hub cached; flaky in 30s probe backoff -> 0 new probes!
	clk.Advance(10 * time.Second)
	if err := dir.PollOnce(context.Background()); err != nil {
		t.Fatalf("PollOnce #2: %v", err)
	}
	if probeCalls.Load() != 3 {
		t.Fatalf("expected cached/backed-off probes skipped, got %d total calls", probeCalls.Load())
	}

	// Advance past 30s backoff and allow flaky probe to succeed; take cli-hub offline (stays visible because cached!).
	clk.Advance(25 * time.Second)
	failProbe.Store(false)
	resp = &api_go_proto.ListInstancesResponse{
		Instances: []*api_go_proto.ListInstancesResponse_InstanceDetails{
			makeDetails("cli-term", "CLI", "1.0.0", api_go_proto.InstanceStatus_INSTANCE_STATUS_DISCONNECTED, nil, time.Time{}),
			makeDetails("cli-hub", "Hub", "1.0.0", api_go_proto.InstanceStatus_INSTANCE_STATUS_DISCONNECTED, nil, time.Time{}),
			makeDetails("flaky", "Flaky", "1.0.0", api_go_proto.InstanceStatus_INSTANCE_STATUS_CONNECTED, nil, time.Time{}),
		},
	}
	if err := dir.PollOnce(context.Background()); err != nil {
		t.Fatalf("PollOnce #3: %v", err)
	}
	if probeCalls.Load() != 4 {
		t.Fatalf("expected 1 retry probe for flaky, got %d", probeCalls.Load())
	}
	if inst, ok := dir.Instance("flaky"); !ok || inst.SubclientType != "desktop" {
		t.Fatalf("expected flaky identity resolved, got %+v", inst)
	}
	if inst, ok := dir.Instance("cli-hub"); !ok || inst.State != InstanceStateOffline || !inst.AntigravityHub {
		t.Fatalf("expected cached offline cli-hub still visible, got %+v", inst)
	}
	if _, ok := dir.Instance("cli-term"); ok {
		t.Fatalf("expected cached offline cli-term still hidden")
	}
}

func TestInstanceDirectory_RunBackoffAndWake(t *testing.T) {
	clk := newFakeClock(time.Date(2026, 3, 15, 10, 0, 0, 0, time.UTC))
	pollDone := make(chan int, 16)

	var errMu sync.Mutex
	var nextErr error
	setErr := func(e error) {
		errMu.Lock()
		nextErr = e
		errMu.Unlock()
	}
	lister := &fakeLister{
		fn: func(ctx context.Context, req *api_go_proto.ListInstancesRequest) (*api_go_proto.ListInstancesResponse, error) {
			errMu.Lock()
			err := nextErr
			errMu.Unlock()
			if err != nil {
				pollDone <- -1
				return nil, err
			}
			pollDone <- 1
			return &api_go_proto.ListInstancesResponse{}, nil
		},
	}

	dir, err := NewInstanceDirectory(InstanceDirectoryConfig{
		Lister:         lister,
		ActiveInterval: 5 * time.Second,
		IdleInterval:   60 * time.Second,
		BackoffBase:    5 * time.Second,
		BackoffMax:     20 * time.Second,
		Clock:          clk,
	})
	if err != nil {
		t.Fatalf("NewInstanceDirectory: %v", err)
	}

	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	runErrCh := make(chan error, 1)
	go func() {
		runErrCh <- dir.Run(ctx)
	}()

	// Initial poll succeeds -> timer created with activeInterval (5s).
	if got := <-pollDone; got != 1 {
		t.Fatalf("expected initial poll success")
	}
	ft := <-clk.timerCh
	if ft.resets[0] != 5*time.Second {
		t.Fatalf("initial timer delay = %v, want 5s", ft.resets[0])
	}

	// Switch to idle after 2s -> timer rescheduled to 60s - 2s = 58s.
	clk.Advance(2 * time.Second)
	dir.SetActive(false)
	if d := <-ft.resetCh; d != 58*time.Second {
		t.Fatalf("idle reschedule delay = %v, want 58s", d)
	}

	// Advance 4s (total 6s since last poll >= 5s activeInterval) and switch active -> polls immediately!
	clk.Advance(4 * time.Second)
	setErr(&APIError{
		Op:         "ListInstances",
		Code:       "RESOURCE_EXHAUSTED",
		RetryDelay: 12 * time.Second,
		Kind:       ErrRateLimited,
	})
	dir.SetActive(true)
	if got := <-pollDone; got != -1 {
		t.Fatalf("expected error poll on immediate wake")
	}
	// Backoff=5s, base=5s, RetryDelay=12s -> max is 12s!
	if d := <-ft.resetCh; d != 12*time.Second {
		t.Fatalf("retry-after delay = %v, want 12s", d)
	}
	if !errors.Is(dir.LastError(), ErrRateLimited) {
		t.Fatalf("LastError = %v, want ErrRateLimited", dir.LastError())
	}

	// Next poll fails with plain error -> consecutiveErrors=2 -> backoff=10s (RetryDelay cleared).
	setErr(errors.New("network blip"))
	clk.Advance(12 * time.Second)
	ft.Fire(clk.Now())
	if got := <-pollDone; got != -1 {
		t.Fatalf("expected second error poll")
	}
	if d := <-ft.resetCh; d != 10*time.Second {
		t.Fatalf("second error backoff = %v, want 10s", d)
	}

	// Third consecutive failure -> backoff=20s (capped at BackoffMax).
	clk.Advance(10 * time.Second)
	ft.Fire(clk.Now())
	if got := <-pollDone; got != -1 {
		t.Fatalf("expected third error poll")
	}
	if d := <-ft.resetCh; d != 20*time.Second {
		t.Fatalf("third error backoff = %v, want 20s", d)
	}

	// Recovery resets error and returns to activeInterval (5s).
	setErr(nil)
	clk.Advance(20 * time.Second)
	ft.Fire(clk.Now())
	if got := <-pollDone; got != 1 {
		t.Fatalf("expected recovery poll")
	}
	if d := <-ft.resetCh; d != 5*time.Second {
		t.Fatalf("recovery delay = %v, want 5s", d)
	}
	if dir.LastError() != nil {
		t.Fatalf("expected LastError() == nil after recovery, got %v", dir.LastError())
	}

	// Cancel context -> Run returns context.Canceled cleanly.
	cancel()
	if err := <-runErrCh; !errors.Is(err, context.Canceled) {
		t.Fatalf("Run err = %v, want context.Canceled", err)
	}
}

func TestNormalizeSemverAndIsVersionBelow(t *testing.T) {
	if v, ok := normalizeSemver(" 1.2.3-v2 "); !ok || v != "v1.2.3" {
		t.Fatalf("normalizeSemver(' 1.2.3-v2 ') = (%q, %v)", v, ok)
	}
	if v, ok := normalizeSemver("v1.2.3-v1"); !ok || v != "v1.2.3" {
		t.Fatalf("normalizeSemver('v1.2.3-v1') = (%q, %v)", v, ok)
	}
	if _, ok := normalizeSemver("v1"); ok {
		t.Fatalf("expected version without dot to be rejected")
	}
	if !isVersionBelow("1.2.0-rc.1", "1.2.0") {
		t.Fatalf("expected prerelease below release")
	}
	if isVersionBelow("1.2.0", "1.2.0") {
		t.Fatalf("expected equal versions not below")
	}
	if isVersionBelow("dev", "1.2.0") {
		t.Fatalf("expected invalid version not below")
	}
}

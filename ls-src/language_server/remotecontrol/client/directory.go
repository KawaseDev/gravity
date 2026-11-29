package client

import (
	"cmp"
	"context"
	"errors"
	"slices"
	"strings"
	"sync"
	"time"

	"google.golang.org/protobuf/proto"

	api_go_proto "lsrestored/gen/devtools/jetski/boq/api/proto/api_go_proto"
)

// InstanceState represents the effective UI/connection state of a tracked remote instance.
type InstanceState string

const (
	InstanceStateOnline         InstanceState = "online"
	InstanceStateOffline        InstanceState = "offline"
	InstanceStateConnecting     InstanceState = "connecting"
	InstanceStateNotResponding  InstanceState = "not-responding"
	InstanceStateUpdateRequired InstanceState = "update-required"
)

const (
	defaultActivePollInterval   = 5 * time.Second
	defaultIdlePollInterval     = 60 * time.Second
	defaultBackoffBase          = 5 * time.Second
	defaultBackoffMax           = 60 * time.Second
	defaultIdentityProbeTimeout = 5 * time.Second
	identityProbeMaxConcurrency = 8
	identityProbeBackoffBase    = 30 * time.Second
	identityProbeBackoffMax     = 5 * time.Minute
)

// InstanceLister lists remote instances from the backend control plane.
type InstanceLister interface {
	ListInstances(context.Context, *api_go_proto.ListInstancesRequest) (*api_go_proto.ListInstancesResponse, error)
}

// Clock abstracts time operations for InstanceDirectory polling and backoff.
type Clock interface {
	NewTimer(time.Duration) Timer
	Now() time.Time
}

// Timer abstracts *time.Timer for deterministic testing.
type Timer interface {
	C() <-chan time.Time
	Reset(time.Duration) bool
	Stop() bool
}

type realClock struct{}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.realClock.Now @0x143101b60 pclntab_size=32 conf=high
// Folded compiler artifact: (*realClock).Now @0x14310d8a0 pclntab_size=64
func (realClock) Now() time.Time {
	return time.Now()
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.realClock.NewTimer @0x143101b80 pclntab_size=128 conf=high
// Folded compiler artifact: (*realClock).NewTimer @0x14310d800 pclntab_size=160
func (realClock) NewTimer(d time.Duration) Timer {
	return &realTimer{t: time.NewTimer(d)}
}

type realTimer struct {
	t *time.Timer
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*realTimer).C @0x143101c00 pclntab_size=32 conf=high
func (rt *realTimer) C() <-chan time.Time {
	return rt.t.C
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*realTimer).Stop @0x143101c20 pclntab_size=64 conf=high
func (rt *realTimer) Stop() bool {
	return rt.t.Stop()
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*realTimer).Reset @0x143101c60 pclntab_size=64 conf=high
func (rt *realTimer) Reset(d time.Duration) bool {
	return rt.t.Reset(d)
}

// Instance describes a tracked remote language server instance.
type Instance struct {
	UUID                string
	Name                string
	Version             string
	SupportsChunking    bool
	WebRTCMeshReady     *bool
	ServerStatus        api_go_proto.InstanceStatus
	StatusLastUpdatedAt time.Time
	State               InstanceState
	SubclientType       string
	AntigravityHub      bool
}

// DirectoryEvent captures a diff emitted to InstanceDirectory subscribers on change.
type DirectoryEvent struct {
	Instances []Instance
	Added     []Instance
	Updated   []Instance
	Removed   []Instance
}

// InstanceDirectoryConfig configures NewInstanceDirectory.
// Struct name and Lister field name confirmed by error string "InstanceDirectoryConfig.Lister is required" @0x1441e222a.
// UNCERTAIN(remaining config field names not in RTTI since passed by value; field offsets and types verified from NewInstanceDirectory @0x143101ca0 and InstanceDirectory RTTI)
type InstanceDirectoryConfig struct {
	Lister               InstanceLister
	Project              string
	ActiveInterval       time.Duration
	IdleInterval         time.Duration
	BackoffBase          time.Duration
	BackoffMax           time.Duration
	StartIdle            bool
	SelfInstanceID       string
	SelfInstanceIDFunc   func() string
	MinVersion           string
	IsVersionSupported   func(string) bool
	ResolveIdentity      func(context.Context, *api_go_proto.ListInstancesResponse_InstanceDetails) (ServerIdentity, error)
	IdentityProbeTimeout time.Duration
	Clock                Clock
}

type trackedEntry struct {
	inst          Instance
	localOverride InstanceState
}

type cachedIdentity struct {
	version  string
	identity ServerIdentity
}

type identityProbeFailure struct {
	failures int
	retryAt  time.Time
}

type dedupedInstance struct {
	uuid    string
	details *api_go_proto.ListInstancesResponse_InstanceDetails
}

type probeOutcome struct {
	uuid     string
	version  string
	identity ServerIdentity
	err      error
}

type subscriber struct {
	id uint64
	fn func(DirectoryEvent)
}

// InstanceDirectory polls ListInstances, resolves server identities, applies version/local-state
// rules, and notifies subscribers of changes.
type InstanceDirectory struct {
	lister               InstanceLister
	project              string
	activeInterval       time.Duration
	idleInterval         time.Duration
	backoffBase          time.Duration
	backoffMax           time.Duration
	selfInstanceID       string
	selfInstanceIDFunc   func() string
	minVersion           string
	isVersionSupported   func(string) bool
	resolveIdentity      func(context.Context, *api_go_proto.ListInstancesResponse_InstanceDetails) (ServerIdentity, error)
	identityProbeTimeout time.Duration
	clock                Clock

	pollMu   sync.Mutex
	notifyMu sync.Mutex
	wakeCh   chan struct{}

	mu                    sync.RWMutex
	active                bool
	lastPollAt            time.Time
	consecutiveErrors     int
	lastErr               error
	lastRetryDelay        time.Duration
	maxConnectedInstances int32
	entries               map[string]*trackedEntry
	identityCache         map[string]cachedIdentity
	identityFailures      map[string]identityProbeFailure
	nextSubscriberID      uint64
	subscribers           []subscriber
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.NewInstanceDirectory @0x143101ca0 pclntab_size=800 conf=high
func NewInstanceDirectory(cfg InstanceDirectoryConfig) (*InstanceDirectory, error) {
	if cfg.Lister == nil {
		return nil, errors.New("InstanceDirectoryConfig.Lister is required")
	}

	activeInterval := cfg.ActiveInterval
	if activeInterval <= 0 {
		activeInterval = defaultActivePollInterval
	}
	idleInterval := cfg.IdleInterval
	if idleInterval <= 0 {
		idleInterval = defaultIdlePollInterval
	}
	backoffBase := cfg.BackoffBase
	if backoffBase <= 0 {
		backoffBase = defaultBackoffBase
	}
	backoffMax := cfg.BackoffMax
	if backoffMax <= 0 {
		backoffMax = defaultBackoffMax
	}
	if backoffMax < backoffBase {
		backoffMax = backoffBase
	}
	identityProbeTimeout := cfg.IdentityProbeTimeout
	if identityProbeTimeout <= 0 {
		identityProbeTimeout = defaultIdentityProbeTimeout
	}
	clock := cfg.Clock
	if clock == nil {
		clock = realClock{}
	}

	return &InstanceDirectory{
		lister:               cfg.Lister,
		project:              cfg.Project,
		activeInterval:       activeInterval,
		idleInterval:         idleInterval,
		backoffBase:          backoffBase,
		backoffMax:           backoffMax,
		selfInstanceID:       cfg.SelfInstanceID,
		selfInstanceIDFunc:   cfg.SelfInstanceIDFunc,
		minVersion:           cfg.MinVersion,
		isVersionSupported:   cfg.IsVersionSupported,
		resolveIdentity:      cfg.ResolveIdentity,
		identityProbeTimeout: identityProbeTimeout,
		clock:                clock,
		wakeCh:               make(chan struct{}, 1),
		active:               !cfg.StartIdle,
		entries:              make(map[string]*trackedEntry),
		identityCache:        make(map[string]cachedIdentity),
		identityFailures:     make(map[string]identityProbeFailure),
	}, nil
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).Run @0x143101fc0 pclntab_size=960 conf=high
// Folded compiler artifact: (*InstanceDirectory).Run.deferwrap1 @0x143108320 pclntab_size=64
func (d *InstanceDirectory) Run(ctx context.Context) error {
	_ = d.PollOnce(ctx)
	if ctx.Err() != nil {
		return ctx.Err()
	}

	timer := d.clock.NewTimer(d.nextPollDelay())
	defer timer.Stop()

	for {
		select {
		case <-ctx.Done():
			return ctx.Err()
		case <-timer.C():
			_ = d.PollOnce(ctx)
			if ctx.Err() != nil {
				return ctx.Err()
			}
			timer.Reset(d.nextPollDelay())
		case <-d.wakeCh:
			if !timer.Stop() {
				select {
				case <-timer.C():
				default:
				}
			}
			delay := d.rescheduledDelay()
			if delay > 0 {
				timer.Reset(delay)
				continue
			}
			_ = d.PollOnce(ctx)
			if ctx.Err() != nil {
				return ctx.Err()
			}
			timer.Reset(d.nextPollDelay())
		}
	}
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).PollOnce @0x143102380 pclntab_size=960 conf=high
// Folded compiler artifact: (*InstanceDirectory).PollOnce.deferwrap1 @0x143108360 pclntab_size=64
func (d *InstanceDirectory) PollOnce(ctx context.Context) error {
	d.pollMu.Lock()
	defer d.pollMu.Unlock()

	req := &api_go_proto.ListInstancesRequest{}
	if d.project != "" {
		req.Project = proto.String(d.project)
	}

	resp, err := d.lister.ListInstances(ctx, req)
	if err != nil {
		if ctx.Err() != nil {
			return ctx.Err()
		}
		d.recordPollError(err)
		return err
	}

	deduped := deduplicateAndFilterSelf(resp.GetInstances(), d.currentSelfInstanceID())
	identities, hidden := d.resolveIdentities(ctx, deduped)
	if ctx.Err() != nil {
		return ctx.Err()
	}

	d.applyPollSnapshot(deduped, resp.GetMaxConnectedInstances(), identities, hidden)
	return nil
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).SetActive @0x143102740 pclntab_size=160 conf=high
func (d *InstanceDirectory) SetActive(active bool) {
	d.mu.Lock()
	prev := d.active
	d.active = active
	d.mu.Unlock()
	if prev != active {
		d.signalWake()
	}
}

// signalWake sends a non-blocking wake signal to Run. Inlined in SetActive.
func (d *InstanceDirectory) signalWake() {
	select {
	case d.wakeCh <- struct{}{}:
	default:
	}
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).Active @0x1431027e0 pclntab_size=192 conf=high
// Folded compiler artifact: (*InstanceDirectory).Active.deferwrap1 @0x1431083a0 pclntab_size=64
func (d *InstanceDirectory) Active() bool {
	d.mu.RLock()
	defer d.mu.RUnlock()
	return d.active
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).Instances @0x1431028a0 pclntab_size=224 conf=high
// Folded compiler artifact: (*InstanceDirectory).Instances.deferwrap1 @0x1431083e0 pclntab_size=64
func (d *InstanceDirectory) Instances() []Instance {
	d.mu.RLock()
	defer d.mu.RUnlock()
	return d.sortedInstancesLocked()
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).Instance @0x143102980 pclntab_size=832 conf=high
// Folded compiler artifact: (*InstanceDirectory).Instance.deferwrap1 @0x143108420 pclntab_size=64
func (d *InstanceDirectory) Instance(uuid string) (Instance, bool) {
	d.mu.RLock()
	defer d.mu.RUnlock()
	entry, ok := d.entries[uuid]
	if !ok {
		return Instance{}, false
	}
	return cloneInstance(entry.inst), true
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).MaxConnectedInstances @0x143102cc0 pclntab_size=192 conf=high
// Folded compiler artifact: (*InstanceDirectory).MaxConnectedInstances.deferwrap1 @0x143108460 pclntab_size=64
func (d *InstanceDirectory) MaxConnectedInstances() int32 {
	d.mu.RLock()
	defer d.mu.RUnlock()
	return d.maxConnectedInstances
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).LastError @0x143102d80 pclntab_size=224 conf=high
// Folded compiler artifact: (*InstanceDirectory).LastError.deferwrap1 @0x1431084a0 pclntab_size=64
func (d *InstanceDirectory) LastError() error {
	d.mu.RLock()
	defer d.mu.RUnlock()
	return d.lastErr
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).MarkConnecting @0x143102e60 pclntab_size=96 conf=high
func (d *InstanceDirectory) MarkConnecting(uuid string) bool {
	return d.applyLocalOverride(uuid, InstanceStateConnecting)
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).MarkNotResponding @0x143102ec0 pclntab_size=96 conf=high
func (d *InstanceDirectory) MarkNotResponding(uuid string) bool {
	return d.applyLocalOverride(uuid, InstanceStateNotResponding)
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).MarkOnline @0x143102f20 pclntab_size=96 conf=high
func (d *InstanceDirectory) MarkOnline(uuid string) bool {
	return d.applyLocalOverride(uuid, "")
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).Subscribe @0x143102f80 pclntab_size=384 conf=high
// Folded compiler artifacts:
//
//	(*InstanceDirectory).Subscribe.func1 @0x143108ce0 pclntab_size=32
//	(*InstanceDirectory).Subscribe.func2 @0x1431084e0 pclntab_size=576
//	(*InstanceDirectory).Subscribe.func2.deferwrap1 @0x143108720 pclntab_size=64
func (d *InstanceDirectory) Subscribe(fn func(DirectoryEvent)) func() {
	if fn == nil {
		return func() {}
	}
	d.mu.Lock()
	d.nextSubscriberID++
	id := d.nextSubscriberID
	d.subscribers = append(d.subscribers, subscriber{id: id, fn: fn})
	d.mu.Unlock()

	return func() {
		d.mu.Lock()
		defer d.mu.Unlock()
		for i := range d.subscribers {
			if d.subscribers[i].id == id {
				copy(d.subscribers[i:], d.subscribers[i+1:])
				d.subscribers[len(d.subscribers)-1] = subscriber{}
				d.subscribers = d.subscribers[:len(d.subscribers)-1]
				return
			}
		}
	}
}

// copySubscribersLocked returns a snapshot slice of registered subscribers.
// Inlined in applyPollSnapshot and applyLocalOverride.
func (d *InstanceDirectory) copySubscribersLocked() []subscriber {
	if len(d.subscribers) == 0 {
		return nil
	}
	subs := make([]subscriber, len(d.subscribers))
	copy(subs, d.subscribers)
	return subs
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).currentSelfInstanceID @0x143103100 pclntab_size=96 conf=high
func (d *InstanceDirectory) currentSelfInstanceID() string {
	if d.selfInstanceIDFunc != nil {
		if id := strings.TrimSpace(d.selfInstanceIDFunc()); id != "" {
			return id
		}
	}
	return strings.TrimSpace(d.selfInstanceID)
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).recordPollError @0x143103160 pclntab_size=416 conf=high
// Folded compiler artifact: (*InstanceDirectory).recordPollError.deferwrap1 @0x143108760 pclntab_size=64
func (d *InstanceDirectory) recordPollError(err error) {
	d.mu.Lock()
	defer d.mu.Unlock()

	d.lastPollAt = d.clock.Now()
	d.consecutiveErrors++
	d.lastErr = err
	d.lastRetryDelay = 0

	var apiErr *APIError
	if errors.As(err, &apiErr) && apiErr.RetryDelay > 0 {
		d.lastRetryDelay = apiErr.RetryDelay
	}
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).nextPollDelay @0x143103300 pclntab_size=192 conf=high
// Folded compiler artifact: (*InstanceDirectory).nextPollDelay.deferwrap1 @0x1431087a0 pclntab_size=64
func (d *InstanceDirectory) nextPollDelay() time.Duration {
	d.mu.RLock()
	defer d.mu.RUnlock()
	return d.nextPollDelayLocked()
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).nextPollDelayLocked @0x1431033c0 pclntab_size=128 conf=high
func (d *InstanceDirectory) nextPollDelayLocked() time.Duration {
	base := d.idleInterval
	if d.active {
		base = d.activeInterval
	}
	if d.consecutiveErrors <= 0 {
		return base
	}

	backoff := d.backoffBase
	for n := d.consecutiveErrors; n > 1; n-- {
		if backoff > d.backoffMax-backoff {
			backoff = d.backoffMax
			break
		}
		backoff *= 2
	}
	if backoff > d.backoffMax {
		backoff = d.backoffMax
	}

	delay := base
	if backoff > delay {
		delay = backoff
	}
	if d.lastRetryDelay > delay {
		delay = d.lastRetryDelay
	}
	return delay
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).rescheduledDelay @0x143103440 pclntab_size=384 conf=high
// Folded compiler artifact: (*InstanceDirectory).rescheduledDelay.deferwrap1 @0x1431087e0 pclntab_size=64
func (d *InstanceDirectory) rescheduledDelay() time.Duration {
	d.mu.RLock()
	defer d.mu.RUnlock()

	delay := d.nextPollDelayLocked()
	if d.lastPollAt.IsZero() {
		return delay
	}
	elapsed := d.clock.Now().Sub(d.lastPollAt)
	if elapsed <= 0 {
		return delay
	}
	if elapsed >= delay {
		return 0
	}
	return delay - elapsed
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.deduplicateAndFilterSelf @0x1431035c0 pclntab_size=960 conf=high
func deduplicateAndFilterSelf(instances []*api_go_proto.ListInstancesResponse_InstanceDetails, selfID string) []dedupedInstance {
	seen := make(map[string]struct{}, len(instances))
	var out []dedupedInstance
	for _, details := range instances {
		if details == nil {
			continue
		}
		uuid := strings.TrimSpace(details.GetUuid())
		if uuid == "" {
			continue
		}
		if selfID != "" && uuid == selfID {
			continue
		}
		if _, dup := seen[uuid]; dup {
			continue
		}
		seen[uuid] = struct{}{}
		out = append(out, dedupedInstance{
			uuid:    uuid,
			details: details,
		})
	}
	return out
}

func isOnlineServerStatus(status api_go_proto.InstanceStatus) bool {
	return status == api_go_proto.InstanceStatus_INSTANCE_STATUS_CONNECTED ||
		status == api_go_proto.InstanceStatus_INSTANCE_STATUS_IDLE
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).resolveIdentities @0x143103980 pclntab_size=4032 conf=high
// Folded compiler artifacts:
//
//	(*InstanceDirectory).resolveIdentities.gowrap1 @0x143108820 pclntab_size=64
//	(*InstanceDirectory).resolveIdentities.func1 @0x143108860 pclntab_size=640
//	(*InstanceDirectory).resolveIdentities.func1.1 @0x143108ae0 pclntab_size=64
//	(*InstanceDirectory).resolveIdentities.func1.deferwrap1 @0x143108b20 pclntab_size=64
func (d *InstanceDirectory) resolveIdentities(ctx context.Context, items []dedupedInstance) (map[string]ServerIdentity, map[string]bool) {
	if d.resolveIdentity == nil {
		return nil, nil
	}

	now := d.clock.Now()
	identities := make(map[string]ServerIdentity, len(items))
	hidden := make(map[string]bool)
	var toProbe []dedupedInstance

	for _, item := range items {
		version := item.details.GetMetadata().GetVersion()
		if isOnlineServerStatus(item.details.GetStatus()) {
			d.mu.RLock()
			cached, hasCached := d.identityCache[item.uuid]
			failure, hasFailure := d.identityFailures[item.uuid]
			d.mu.RUnlock()

			if hasCached && cached.version == version {
				if IsCLITerminalSession(cached.identity.SubclientType, cached.identity.AntigravityHub) {
					hidden[item.uuid] = true
				} else {
					identities[item.uuid] = cached.identity
				}
				continue
			}
			if hasFailure && now.Before(failure.retryAt) {
				continue
			}
			toProbe = append(toProbe, item)
			continue
		}

		d.mu.Lock()
		delete(d.identityFailures, item.uuid)
		cached, hasCached := d.identityCache[item.uuid]
		d.mu.Unlock()

		if hasCached {
			if IsCLITerminalSession(cached.identity.SubclientType, cached.identity.AntigravityHub) {
				hidden[item.uuid] = true
			} else {
				identities[item.uuid] = cached.identity
			}
		} else {
			hidden[item.uuid] = true
		}
	}

	if len(toProbe) == 0 || ctx.Err() != nil {
		return identities, hidden
	}

	outcomes := make([]probeOutcome, len(toProbe))
	sem := make(chan struct{}, identityProbeMaxConcurrency)
	var wg sync.WaitGroup

	for i, item := range toProbe {
		select {
		case sem <- struct{}{}:
		case <-ctx.Done():
			goto wait
		}
		if ctx.Err() != nil {
			<-sem
			break
		}
		wg.Add(1)
		go func(idx int, target dedupedInstance) {
			defer wg.Done()
			defer func() { <-sem }()

			probeCtx, cancel := context.WithTimeout(ctx, d.identityProbeTimeout)
			defer cancel()

			identity, err := d.resolveIdentity(probeCtx, target.details)
			outcomes[idx] = probeOutcome{
				uuid:     target.uuid,
				version:  target.details.GetMetadata().GetVersion(),
				identity: identity,
				err:      err,
			}
		}(i, item)
	}

wait:
	wg.Wait()
	if ctx.Err() != nil {
		return identities, hidden
	}

	now = d.clock.Now()
	d.mu.Lock()
	for _, o := range outcomes {
		if o.uuid == "" {
			continue
		}
		if o.err != nil {
			failures := d.identityFailures[o.uuid].failures + 1
			backoff := identityProbeBackoffBase
			for n := failures; n > 1; n-- {
				if backoff > identityProbeBackoffMax-backoff {
					backoff = identityProbeBackoffMax
					break
				}
				backoff *= 2
			}
			if backoff > identityProbeBackoffMax {
				backoff = identityProbeBackoffMax
			}
			d.identityFailures[o.uuid] = identityProbeFailure{
				failures: failures,
				retryAt:  now.Add(backoff),
			}
			continue
		}

		delete(d.identityFailures, o.uuid)
		d.identityCache[o.uuid] = cachedIdentity{
			version:  o.version,
			identity: o.identity,
		}
		if IsCLITerminalSession(o.identity.SubclientType, o.identity.AntigravityHub) {
			hidden[o.uuid] = true
		} else {
			identities[o.uuid] = o.identity
		}
	}
	d.mu.Unlock()

	return identities, hidden
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).applyPollSnapshot @0x143104940 pclntab_size=5152 conf=high
// Folded compiler artifact: (*InstanceDirectory).applyPollSnapshot.deferwrap1 @0x143108b60 pclntab_size=64
func (d *InstanceDirectory) applyPollSnapshot(items []dedupedInstance, maxConnected int32, identities map[string]ServerIdentity, hidden map[string]bool) {
	d.notifyMu.Lock()
	defer d.notifyMu.Unlock()

	d.mu.Lock()
	d.lastPollAt = d.clock.Now()
	d.consecutiveErrors = 0
	d.lastErr = nil
	d.lastRetryDelay = 0
	if maxConnected > 0 {
		d.maxConnectedInstances = maxConnected
	}

	seen := make(map[string]struct{}, len(items))
	onlineSeen := make(map[string]struct{}, len(items))
	nextEntries := make(map[string]*trackedEntry, len(items))

	var added []Instance
	var updated []Instance
	var removed []Instance

	for _, item := range items {
		seen[item.uuid] = struct{}{}
		if isOnlineServerStatus(item.details.GetStatus()) {
			onlineSeen[item.uuid] = struct{}{}
		}
		if hidden[item.uuid] {
			continue
		}

		prev := d.entries[item.uuid]
		entry := d.buildEntry(item.uuid, item.details, prev, identities[item.uuid])
		nextEntries[item.uuid] = entry

		if prev == nil {
			added = append(added, cloneInstance(entry.inst))
		} else if !instancesEqual(prev.inst, entry.inst) {
			updated = append(updated, cloneInstance(entry.inst))
		}
	}

	for uuid, prev := range d.entries {
		if _, ok := nextEntries[uuid]; !ok {
			removed = append(removed, cloneInstance(prev.inst))
		}
	}

	for uuid := range d.identityCache {
		if _, ok := seen[uuid]; !ok {
			delete(d.identityCache, uuid)
		}
	}
	for uuid := range d.identityFailures {
		if _, ok := onlineSeen[uuid]; !ok {
			delete(d.identityFailures, uuid)
		}
	}

	d.entries = nextEntries

	if len(added) == 0 && len(updated) == 0 && len(removed) == 0 {
		d.mu.Unlock()
		return
	}

	sortInstances(added)
	sortInstances(updated)
	sortInstances(removed)

	event := DirectoryEvent{
		Instances: d.sortedInstancesLocked(),
		Added:     added,
		Updated:   updated,
		Removed:   removed,
	}
	subs := d.copySubscribersLocked()
	d.mu.Unlock()

	notifySubscribers(subs, event)
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).buildEntry @0x143105d60 pclntab_size=1184 conf=high
func (d *InstanceDirectory) buildEntry(uuid string, details *api_go_proto.ListInstancesResponse_InstanceDetails, prev *trackedEntry, identity ServerIdentity) *trackedEntry {
	var name string
	var version string
	var supportsChunking bool
	var webRTCMeshReady *bool
	if meta := details.GetMetadata(); meta != nil {
		name = meta.GetName()
		version = meta.GetVersion()
		supportsChunking = meta.GetSupportsChunking()
		if meta.WebrtcMeshReady != nil {
			v := *meta.WebrtcMeshReady
			webRTCMeshReady = &v
		}
	}

	var statusLastUpdatedAt time.Time
	if ts := details.GetStatusLastUpdatedAt(); ts != nil {
		statusLastUpdatedAt = ts.AsTime()
	}

	inst := Instance{
		UUID:                uuid,
		Name:                name,
		Version:             version,
		SupportsChunking:    supportsChunking,
		WebRTCMeshReady:     webRTCMeshReady,
		ServerStatus:        details.GetStatus(),
		StatusLastUpdatedAt: statusLastUpdatedAt,
		SubclientType:       identity.SubclientType,
		AntigravityHub:      identity.AntigravityHub,
	}

	entry := &trackedEntry{inst: inst}
	if prev != nil {
		entry.localOverride = prev.localOverride
	}
	entry.inst.State = d.deriveState(entry)
	return entry
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).deriveState @0x143106200 pclntab_size=480 conf=high
func (d *InstanceDirectory) deriveState(entry *trackedEntry) InstanceState {
	if !isOnlineServerStatus(entry.inst.ServerStatus) {
		entry.localOverride = ""
		return InstanceStateOffline
	}
	if d.isVersionSupported != nil {
		if !d.isVersionSupported(entry.inst.Version) {
			entry.localOverride = ""
			return InstanceStateUpdateRequired
		}
	} else if d.minVersion != "" {
		if isVersionBelow(entry.inst.Version, d.minVersion) {
			entry.localOverride = ""
			return InstanceStateUpdateRequired
		}
	}
	switch entry.localOverride {
	case InstanceStateConnecting:
		return InstanceStateConnecting
	case InstanceStateNotResponding:
		return InstanceStateNotResponding
	default:
		return InstanceStateOnline
	}
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).applyLocalOverride @0x1431063e0 pclntab_size=2016 conf=high
// Folded compiler artifact: (*InstanceDirectory).applyLocalOverride.deferwrap1 @0x143108ba0 pclntab_size=64
func (d *InstanceDirectory) applyLocalOverride(uuid string, override InstanceState) bool {
	d.notifyMu.Lock()
	defer d.notifyMu.Unlock()

	d.mu.Lock()
	entry, ok := d.entries[uuid]
	if !ok {
		d.mu.Unlock()
		return false
	}

	prevState := entry.inst.State
	switch override {
	case "":
		entry.localOverride = ""
	case InstanceStateConnecting:
		if prevState == InstanceStateOffline || prevState == InstanceStateUpdateRequired {
			d.mu.Unlock()
			return true
		}
		entry.localOverride = InstanceStateConnecting
	case InstanceStateNotResponding:
		if prevState == InstanceStateOffline {
			d.mu.Unlock()
			return true
		}
		entry.localOverride = InstanceStateNotResponding
	}

	nextState := d.deriveState(entry)
	entry.inst.State = nextState
	if nextState == prevState {
		d.mu.Unlock()
		return true
	}

	event := DirectoryEvent{
		Instances: d.sortedInstancesLocked(),
		Updated:   []Instance{cloneInstance(entry.inst)},
	}
	subs := d.copySubscribersLocked()
	d.mu.Unlock()

	notifySubscribers(subs, event)
	return true
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.(*InstanceDirectory).sortedInstancesLocked @0x143106bc0 pclntab_size=928 conf=high
func (d *InstanceDirectory) sortedInstancesLocked() []Instance {
	out := make([]Instance, 0, len(d.entries))
	for _, entry := range d.entries {
		out = append(out, cloneInstance(entry.inst))
	}
	sortInstances(out)
	return out
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.notifySubscribers @0x143106f60 pclntab_size=384 conf=high
func notifySubscribers(subs []subscriber, event DirectoryEvent) {
	for _, sub := range subs {
		sub.fn(cloneEvent(event))
	}
}

func cloneInstance(inst Instance) Instance {
	if inst.WebRTCMeshReady != nil {
		v := *inst.WebRTCMeshReady
		inst.WebRTCMeshReady = &v
	}
	return inst
}

func cloneInstances(src []Instance) []Instance {
	if len(src) == 0 {
		return nil
	}
	dst := make([]Instance, len(src))
	for i := range src {
		dst[i] = cloneInstance(src[i])
	}
	return dst
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.cloneEvent @0x1431070e0 pclntab_size=3424 conf=high
func cloneEvent(event DirectoryEvent) DirectoryEvent {
	return DirectoryEvent{
		Instances: cloneInstances(event.Instances),
		Added:     cloneInstances(event.Added),
		Updated:   cloneInstances(event.Updated),
		Removed:   cloneInstances(event.Removed),
	}
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.sortInstances @0x143107e40 pclntab_size=128 conf=high
// Folded compiler artifact: sortInstances.func1 @0x143108be0 pclntab_size=256
func sortInstances(instances []Instance) {
	slices.SortFunc(instances, func(a, b Instance) int {
		aOffline := a.State == InstanceStateOffline
		bOffline := b.State == InstanceStateOffline
		if aOffline != bOffline {
			if !aOffline {
				return -1
			}
			return 1
		}
		if c := cmp.Compare(strings.ToLower(a.Name), strings.ToLower(b.Name)); c != 0 {
			return c
		}
		return cmp.Compare(a.UUID, b.UUID)
	})
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.instancesEqual @0x143107ec0 pclntab_size=448 conf=high
func instancesEqual(a, b Instance) bool {
	if a.UUID != b.UUID ||
		a.Name != b.Name ||
		a.Version != b.Version ||
		a.SupportsChunking != b.SupportsChunking ||
		a.ServerStatus != b.ServerStatus ||
		a.State != b.State ||
		a.SubclientType != b.SubclientType ||
		a.AntigravityHub != b.AntigravityHub {
		return false
	}
	if (a.WebRTCMeshReady == nil) != (b.WebRTCMeshReady == nil) {
		return false
	}
	if a.WebRTCMeshReady != nil && *a.WebRTCMeshReady != *b.WebRTCMeshReady {
		return false
	}
	return true
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.isVersionBelow @0x143108080 pclntab_size=192 conf=high
func isVersionBelow(version, minVersion string) bool {
	nv, ok := normalizeSemver(version)
	if !ok {
		return false
	}
	nmin, ok := normalizeSemver(minVersion)
	if !ok {
		return false
	}
	return semverCompare(nv, nmin) < 0
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.normalizeSemver @0x143108140 pclntab_size=352 conf=high
func normalizeSemver(raw string) (string, bool) {
	v := strings.TrimSpace(raw)
	if v == "" {
		return "", false
	}
	if strings.HasSuffix(v, "-v2") || strings.HasSuffix(v, "-v1") {
		v = v[:len(v)-3]
	}
	if !strings.Contains(v, ".") {
		return "", false
	}
	if !strings.HasPrefix(v, "v") {
		v = "v" + v
	}
	if !semverIsValid(v) {
		return "", false
	}
	return v, true
}

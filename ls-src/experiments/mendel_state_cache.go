package experiments

import (
	"context"
	"errors"
	"fmt"
	"maps"
	"slices"
	"sync"
	"time"

	v1internal_go_proto "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_go_proto"
	v1internal_prediction_service_go_proto "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	codeium_common_go_proto "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/language_server/constants"
	"lsrestored/models/model_config"
)

const (
	onDemandCooldown    = 3 * time.Second // 0xb2d05e00 ns
	onDemandPollTimeout = 5 * time.Second // 0x12a05f200 ns
)

// MendelClient is the upstream RPC surface polled by MendelStateCache.
type MendelClient interface {
	FetchAvailableModels(ctx context.Context) (*v1internal_prediction_service_go_proto.FetchAvailableModelsResponse, error)
	ListExperiments(ctx context.Context, req *v1internal_go_proto.ListExperimentsRequest) (*v1internal_go_proto.ListExperimentsResponse, error)
}

// MendelStateCache polls ListExperiments and FetchAvailableModels and caches effective
// per-model Mendel flag maps, experiment IDs, and local boolean overrides.
type MendelStateCache struct {
	mu                     sync.RWMutex
	pollMu                 sync.Mutex
	experimentFlags        map[string]*v1internal_go_proto.ListExperimentsResponse_Flag
	modelFlags             map[string]map[string]*v1internal_go_proto.ListExperimentsResponse_Flag
	modelIgnoreExperiments map[string][]string
	experimentIDs          []int32
	modelExperimentIDs     []int32
	effectiveFlagsCache    map[string]map[string]*v1internal_go_proto.ListExperimentsResponse_Flag
	localOverrides         map[string]bool
	pollingInterval        time.Duration
	client                 MendelClient
	now                    func() time.Time
	stopCtx                context.Context
	stopCancel             context.CancelFunc
	stopped                bool
	inFlightPolls          int
	onDemandDone           chan struct{}
	onDemandCooldownUntil  time.Time
	pollEpochDone          chan struct{}
	wg                     sync.WaitGroup
	updateChannel          string
	updateListeners        []func()
	readyCh                chan struct{}
	readyOnce              sync.Once
	loadedCh               chan struct{}
	loadedOnce             sync.Once
	started                bool
}

// orig: google3/third_party/jetski/experiments/experiments.NewMendelStateCache @0x141a2aa00 pclntab_size=672 conf=high
func NewMendelStateCache(client MendelClient, pollingInterval time.Duration, updateChannel string) *MendelStateCache {
	if isNil(client) {
		client = nil
	}
	stopCtx, stopCancel := context.WithCancel(context.Background())
	c := &MendelStateCache{
		experimentFlags:        make(map[string]*v1internal_go_proto.ListExperimentsResponse_Flag),
		modelFlags:             make(map[string]map[string]*v1internal_go_proto.ListExperimentsResponse_Flag),
		modelIgnoreExperiments: make(map[string][]string),
		effectiveFlagsCache:    make(map[string]map[string]*v1internal_go_proto.ListExperimentsResponse_Flag),
		pollingInterval:        pollingInterval,
		client:                 client,
		now:                    time.Now,
		stopCtx:                stopCtx,
		stopCancel:             stopCancel,
		pollEpochDone:          make(chan struct{}),
		updateChannel:          updateChannel,
		readyCh:                make(chan struct{}),
		loadedCh:               make(chan struct{}),
	}
	c.recomputeEffectiveFlagsLocked()
	return c
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelStateCache).Start @0x141a2aca0 pclntab_size=256 conf=high
// Folded artifacts:
//   - (*MendelStateCache).Start.func1 @0x141a2e300 pclntab_size=128
//   - (*MendelStateCache).Start.func1.deferwrap1 @0x141a2e380 pclntab_size=64
func (c *MendelStateCache) Start(ctx context.Context) {
	c.mu.Lock()
	if c.stopped || c.started {
		c.mu.Unlock()
		return
	}
	c.started = true
	c.wg.Add(1)
	c.mu.Unlock()

	go func() {
		defer c.wg.Done()
		c.pollLoop(ctx)
	}()
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelStateCache).WaitForReady @0x141a2ada0 pclntab_size=288 conf=high
func (c *MendelStateCache) WaitForReady(ctx context.Context) error {
	if !c.isStarted() {
		return nil
	}
	select {
	case <-c.readyCh:
		return nil
	default:
	}
	select {
	case <-c.readyCh:
		return nil
	case <-ctx.Done():
		return ctx.Err()
	}
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelStateCache).WaitForLoaded @0x141a2aec0 pclntab_size=288 conf=high
func (c *MendelStateCache) WaitForLoaded(ctx context.Context) error {
	if !c.isStarted() {
		return nil
	}
	select {
	case <-c.loadedCh:
		return nil
	default:
	}
	select {
	case <-c.loadedCh:
		return nil
	case <-ctx.Done():
		return ctx.Err()
	}
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelStateCache).Loaded @0x141a2afe0 pclntab_size=96 conf=high
func (c *MendelStateCache) Loaded() bool {
	select {
	case <-c.loadedCh:
		return true
	default:
		return false
	}
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelStateCache).RefreshAndWait @0x141a2b040 pclntab_size=2720 conf=high
// Folded artifacts:
//   - (*MendelStateCache).RefreshAndWait.func1 @0x141a2e3c0 pclntab_size=192
//   - (*MendelStateCache).RefreshAndWait.func1.deferwrap1 @0x141a2e480 pclntab_size=64
func (c *MendelStateCache) RefreshAndWait(ctx context.Context, timeout time.Duration) error {
	if c == nil || c.Loaded() {
		return nil
	}
	c.mu.Lock()
	if c.Loaded() || !c.started || c.stopped || c.client == nil {
		c.mu.Unlock()
		return nil
	}
	if err := ctx.Err(); err != nil {
		c.mu.Unlock()
		return err
	}
	if c.now().Before(c.onDemandCooldownUntil) {
		c.mu.Unlock()
		return nil
	}

	waitCtx, cancel := context.WithTimeout(ctx, timeout)
	defer cancel()

	for attempt := 0; attempt < 2; attempt++ {
		var waitCh chan struct{}
		var waitedForExistingPoll bool
		if c.onDemandDone != nil {
			waitCh = c.onDemandDone
			c.mu.Unlock()
		} else if c.inFlightPolls > 0 && attempt == 0 {
			waitCh = c.pollEpochDone
			c.mu.Unlock()
			waitedForExistingPoll = true
		} else {
			done := make(chan struct{})
			c.onDemandDone = done
			c.inFlightPolls++
			c.wg.Add(1)
			c.mu.Unlock()

			pollCtx := context.WithoutCancel(ctx)
			go func() {
				defer c.wg.Done()
				reqCtx, reqCancel := c.withStopTimeout(pollCtx, onDemandPollTimeout)
				defer reqCancel()
				c.runPoll(reqCtx, done)
			}()
			waitCh = done
		}

		select {
		case <-c.loadedCh:
			return nil
		case <-c.stopCtx.Done():
			if c.Loaded() {
				return nil
			}
			return ctx.Err()
		case <-waitCtx.Done():
			if c.Loaded() {
				return nil
			}
			if errors.Is(waitCtx.Err(), context.DeadlineExceeded) {
				c.mu.Lock()
				if !c.Loaded() {
					c.onDemandCooldownUntil = c.now().Add(onDemandCooldown)
				}
				c.mu.Unlock()
			}
			return ctx.Err()
		case <-waitCh:
			if c.Loaded() {
				return nil
			}
			if !waitedForExistingPoll {
				return ctx.Err()
			}
			c.mu.Lock()
			if c.Loaded() {
				c.mu.Unlock()
				return nil
			}
			if c.stopped {
				c.mu.Unlock()
				return ctx.Err()
			}
			if err := ctx.Err(); err != nil {
				c.mu.Unlock()
				return err
			}
			if c.now().Before(c.onDemandCooldownUntil) {
				c.mu.Unlock()
				return nil
			}
			if waitCtx.Err() != nil {
				if errors.Is(waitCtx.Err(), context.DeadlineExceeded) {
					c.onDemandCooldownUntil = c.now().Add(onDemandCooldown)
				}
				c.mu.Unlock()
				return ctx.Err()
			}
		}
	}
	return ctx.Err()
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelStateCache).Stop @0x141a2bae0 pclntab_size=96 conf=high
// Folded artifact:
//   - (*MendelStateCache).Stop-fm @0x1439af1a0 pclntab_size=64
func (c *MendelStateCache) Stop() {
	c.mu.Lock()
	c.stopped = true
	c.stopCancel()
	c.mu.Unlock()
	c.wg.Wait()
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelStateCache).isStarted @0x141a2bb40 pclntab_size=192 conf=high
// Folded artifact:
//   - (*MendelStateCache).isStarted.deferwrap1 @0x141a2e4c0 pclntab_size=64
func (c *MendelStateCache) isStarted() bool {
	c.mu.RLock()
	defer c.mu.RUnlock()
	return c.started
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelStateCache).pollLoop @0x141a2bc00 pclntab_size=608 conf=high
// Folded artifacts:
//   - (*MendelStateCache).pollLoop.func1 @0x141a2e540 pclntab_size=128
//   - (*MendelStateCache).pollLoop.func1.1 @0x141a2e5c0 pclntab_size=64
//   - (*MendelStateCache).pollLoop.deferwrap1 @0x141a2e500 pclntab_size=64
func (c *MendelStateCache) pollLoop(ctx context.Context) {
	defer func() {
		c.mu.Lock()
		c.readyOnce.Do(func() {
			close(c.readyCh)
		})
		c.mu.Unlock()
	}()

	pollCtx, cancel := c.withStopTimeout(ctx, 0)
	defer cancel()
	if pollCtx.Err() != nil {
		return
	}

	ticker := time.NewTicker(c.pollingInterval)
	defer ticker.Stop()

	c.Poll(pollCtx)

	for {
		select {
		case <-pollCtx.Done():
			return
		case <-ticker.C:
			if pollCtx.Err() != nil {
				return
			}
			c.Poll(pollCtx)
		}
	}
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelStateCache).GetEffectiveFlags @0x141a2be60 pclntab_size=192 conf=high
// Folded artifact:
//   - (*MendelStateCache).GetEffectiveFlags.deferwrap1 @0x141a2e600 pclntab_size=64
func (c *MendelStateCache) GetEffectiveFlags(model codeium_common_go_proto.Model) map[string]*v1internal_go_proto.ListExperimentsResponse_Flag {
	c.mu.RLock()
	defer c.mu.RUnlock()
	return c.getEffectiveFlags(model)
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelStateCache).getEffectiveExperimentIDsLocked @0x141a2bf20 pclntab_size=352 conf=high
func (c *MendelStateCache) getEffectiveExperimentIDsLocked() []int32 {
	idSet := make(map[int32]struct{})
	for _, id := range c.experimentIDs {
		idSet[id] = struct{}{}
	}
	for _, id := range c.modelExperimentIDs {
		idSet[id] = struct{}{}
	}
	ids := make([]int32, 0, len(idSet))
	for id := range idSet {
		ids = append(ids, id)
	}
	slices.Sort(ids)
	return ids
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelStateCache).AddUpdateListener @0x141a2c080 pclntab_size=320 conf=high
func (c *MendelStateCache) AddUpdateListener(listener func()) {
	c.mu.Lock()
	if c.stopped {
		c.mu.Unlock()
		return
	}
	c.updateListeners = append(c.updateListeners, listener)
	ready := false
	select {
	case <-c.readyCh:
		ready = true
	default:
	}
	c.mu.Unlock()
	if ready {
		listener()
	}
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelStateCache).SetLocalOverrides @0x141a2c1c0 pclntab_size=416 conf=high
func (c *MendelStateCache) SetLocalOverrides(overrides map[string]bool) {
	c.mu.Lock()
	c.localOverrides = maps.Clone(overrides)
	var listeners []func()
	if !c.stopped {
		listeners = make([]func(), len(c.updateListeners))
		copy(listeners, c.updateListeners)
	}
	c.mu.Unlock()

	select {
	case <-c.readyCh:
		for _, listener := range listeners {
			listener()
		}
	default:
	}
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelStateCache).getEffectiveFlagsAndOverrides @0x141a2c360 pclntab_size=416 conf=high
// Folded artifact:
//   - (*MendelStateCache).getEffectiveFlagsAndOverrides.deferwrap1 @0x141a2e640 pclntab_size=64
func (c *MendelStateCache) getEffectiveFlagsAndOverrides(model codeium_common_go_proto.Model) (
	map[string]*v1internal_go_proto.ListExperimentsResponse_Flag,
	[]int32,
	map[string]bool,
	bool,
) {
	c.mu.RLock()
	defer c.mu.RUnlock()
	return c.getEffectiveFlags(model), c.getEffectiveExperimentIDsLocked(), c.localOverrides, c.Loaded()
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelStateCache).Poll @0x141a2c500 pclntab_size=288 conf=high
// Folded artifact:
//   - (*MendelStateCache).Poll.deferwrap1 @0x141a2e680 pclntab_size=64
func (c *MendelStateCache) Poll(ctx context.Context) {
	c.mu.Lock()
	if c.stopped {
		c.mu.Unlock()
		return
	}
	c.inFlightPolls++
	c.wg.Add(1)
	c.mu.Unlock()
	defer c.wg.Done()

	pollCtx, cancel := c.withStopTimeout(ctx, 0)
	defer cancel()

	c.runPoll(pollCtx, nil)
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelStateCache).runPoll @0x141a2c620 pclntab_size=192 conf=high
// Folded artifacts:
//   - (*MendelStateCache).runPoll.func1 @0x141a2e6c0 pclntab_size=320
//   - (*MendelStateCache).runPoll.func1.deferwrap1 @0x141a2e800 pclntab_size=64
func (c *MendelStateCache) runPoll(ctx context.Context, onDemandDone chan struct{}) {
	var listeners []func()
	func() {
		c.pollMu.Lock()
		defer c.pollMu.Unlock()
		listeners = c.pollLocked(ctx, onDemandDone)
	}()
	for _, listener := range listeners {
		listener()
	}
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelStateCache).pollLocked @0x141a2c6e0 pclntab_size=3296 conf=high
// Folded artifacts:
//   - (*MendelStateCache).pollLocked.func1 @0x141a2e8c0 pclntab_size=256
//   - (*MendelStateCache).pollLocked.func1.deferwrap1 @0x141a2e9c0 pclntab_size=64
//   - (*MendelStateCache).pollLocked.func2 @0x141a2e880 pclntab_size=64
//   - (*MendelStateCache).pollLocked.func3 @0x141a2e840 pclntab_size=64
func (c *MendelStateCache) pollLocked(ctx context.Context, onDemandDone chan struct{}) []func() {
	if onDemandDone != nil && (c.Loaded() || ctx.Err() != nil) {
		c.mu.Lock()
		c.finishPollLocked(onDemandDone)
		c.mu.Unlock()
		return nil
	}

	var (
		expResp    *v1internal_go_proto.ListExperimentsResponse
		expErr     error
		modelsResp *v1internal_prediction_service_go_proto.FetchAvailableModelsResponse
		modelsErr  error
	)

	if c.client != nil {
		req := &v1internal_go_proto.ListExperimentsRequest{}
		if c.updateChannel != "" {
			req.Metadata = &v1internal_go_proto.ClientMetadata{
				UpdateChannel: c.updateChannel,
			}
		}

		var wg sync.WaitGroup
		wg.Add(1)
		go func() {
			defer wg.Done()
			expResp, expErr = c.client.ListExperiments(ctx, req)
		}()
		modelsResp, modelsErr = c.client.FetchAvailableModels(ctx)
		wg.Wait()

		if expErr != nil && !errors.Is(expErr, constants.ErrNotLoggedIn) && !errors.Is(expErr, context.Canceled) {
			ReportErrorContextFn(ctx, fmt.Errorf("Failed to poll ListExperiments: %w", expErr))
		}
		if modelsErr != nil && !errors.Is(modelsErr, constants.ErrNotLoggedIn) && !errors.Is(modelsErr, context.Canceled) {
			ReportErrorContextFn(ctx, fmt.Errorf("Failed to poll FetchAvailableModels: %w", modelsErr))
		}
	}

	newExperimentFlags := make(map[string]*v1internal_go_proto.ListExperimentsResponse_Flag)
	newModelFlags := make(map[string]map[string]*v1internal_go_proto.ListExperimentsResponse_Flag)
	newModelIgnoreExperiments := make(map[string][]string)
	var newExperimentIDs []int32
	var newModelExperimentIDs []int32

	if expResp != nil && expErr == nil {
		for _, flag := range expResp.Flags {
			newExperimentFlags[flag.GetName()] = flag
		}
		newExperimentIDs = expResp.GetExperimentIds()
	} else {
		c.mu.RLock()
		for k, v := range c.experimentFlags {
			newExperimentFlags[k] = v
		}
		newExperimentIDs = c.experimentIDs
		c.mu.RUnlock()
	}

	if modelsResp != nil && modelsErr == nil {
		newModelFlags, newModelIgnoreExperiments, newModelExperimentIDs = parseModelData(modelsResp)
	} else {
		c.mu.RLock()
		for k, v := range c.modelFlags {
			newModelFlags[k] = v
		}
		for k, v := range c.modelIgnoreExperiments {
			newModelIgnoreExperiments[k] = v
		}
		newModelExperimentIDs = c.modelExperimentIDs
		c.mu.RUnlock()
	}

	c.mu.Lock()
	c.experimentFlags = newExperimentFlags
	c.modelFlags = newModelFlags
	c.modelIgnoreExperiments = newModelIgnoreExperiments
	c.experimentIDs = newExperimentIDs
	c.modelExperimentIDs = newModelExperimentIDs
	c.recomputeEffectiveFlagsLocked()
	if c.client != nil && expResp != nil && expErr == nil {
		c.loadedOnce.Do(func() {
			close(c.loadedCh)
		})
	}
	c.readyOnce.Do(func() {
		close(c.readyCh)
	})
	c.finishPollLocked(onDemandDone)
	var listeners []func()
	if !c.stopped {
		listeners = make([]func(), len(c.updateListeners))
		copy(listeners, c.updateListeners)
	}
	c.mu.Unlock()
	return listeners
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelStateCache).finishPollLocked @0x141a2d3c0 pclntab_size=352 conf=high
func (c *MendelStateCache) finishPollLocked(onDemandDone chan struct{}) {
	c.inFlightPolls--
	if onDemandDone != nil {
		if !c.Loaded() {
			c.onDemandCooldownUntil = c.now().Add(onDemandCooldown)
		}
		if c.onDemandDone == onDemandDone {
			c.onDemandDone = nil
		}
		close(onDemandDone)
	}
	close(c.pollEpochDone)
	c.pollEpochDone = make(chan struct{})
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelStateCache).withStopTimeout @0x141a2d520 pclntab_size=288 conf=high
// Folded artifact:
//   - (*MendelStateCache).withStopTimeout.func1 @0x141a2ea00 pclntab_size=64
func (c *MendelStateCache) withStopTimeout(ctx context.Context, timeout time.Duration) (context.Context, context.CancelFunc) {
	var (
		childCtx context.Context
		cancel   context.CancelFunc
	)
	if timeout > 0 {
		childCtx, cancel = context.WithTimeout(ctx, timeout)
	} else {
		childCtx, cancel = context.WithCancel(ctx)
	}
	stop := context.AfterFunc(c.stopCtx, cancel)
	return childCtx, func() {
		stop()
		cancel()
	}
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelStateCache).recomputeEffectiveFlagsLocked @0x141a2d640 pclntab_size=1568 conf=high
func (c *MendelStateCache) recomputeEffectiveFlagsLocked() {
	cache := make(map[string]map[string]*v1internal_go_proto.ListExperimentsResponse_Flag)

	baseFlags := make(map[string]*v1internal_go_proto.ListExperimentsResponse_Flag, len(c.experimentFlags))
	for k, v := range c.experimentFlags {
		baseFlags[k] = v
	}
	cache[""] = baseFlags
	cache[codeium_common_go_proto.Model_MODEL_UNSPECIFIED.String()] = baseFlags

	models := make(map[string]struct{})
	for m := range c.modelFlags {
		models[m] = struct{}{}
	}
	for m := range c.modelIgnoreExperiments {
		models[m] = struct{}{}
	}

	for m := range models {
		mFlags := c.modelFlags[m]
		merged := make(map[string]*v1internal_go_proto.ListExperimentsResponse_Flag, len(baseFlags)+len(mFlags))
		for k, v := range baseFlags {
			merged[k] = v
		}
		for k, v := range mFlags {
			merged[k] = v
		}
		for _, ignored := range c.modelIgnoreExperiments[m] {
			delete(merged, ignored)
		}
		cache[m] = merged
	}

	c.effectiveFlagsCache = cache
}

// orig: google3/third_party/jetski/experiments/experiments.(*MendelStateCache).getEffectiveFlags @0x141a2dc60 pclntab_size=160 conf=high
func (c *MendelStateCache) getEffectiveFlags(model codeium_common_go_proto.Model) map[string]*v1internal_go_proto.ListExperimentsResponse_Flag {
	if flags, ok := c.effectiveFlagsCache[model.String()]; ok {
		return flags
	}
	return c.effectiveFlagsCache[codeium_common_go_proto.Model_MODEL_UNSPECIFIED.String()]
}

// orig: google3/third_party/jetski/experiments/experiments.parseModelData @0x141a2dd00 pclntab_size=1536 conf=high
func parseModelData(resp *v1internal_prediction_service_go_proto.FetchAvailableModelsResponse) (
	map[string]map[string]*v1internal_go_proto.ListExperimentsResponse_Flag,
	map[string][]string,
	[]int32,
) {
	modelFlags := make(map[string]map[string]*v1internal_go_proto.ListExperimentsResponse_Flag)
	modelIgnoreExperiments := make(map[string][]string)
	modelExperimentIDs := resp.GetExperimentIds()
	sharedExperiments := resp.GetSharedModelExperiments()

	for _, details := range resp.GetModels() {
		modelKey := details.GetModel().String()
		if ignoreNames := details.GetIgnoreExperimentNames(); len(ignoreNames) > 0 {
			modelIgnoreExperiments[modelKey] = ignoreNames
		}
		if details.GetModelExperiments() == nil && len(details.GetModelExperimentIds()) == 0 {
			continue
		}
		experiments := model_config.ModelExperiments(details, sharedExperiments)
		modelFlags[modelKey] = make(map[string]*v1internal_go_proto.ListExperimentsResponse_Flag)
		for name, val := range experiments {
			if val == nil {
				continue
			}
			flag := &v1internal_go_proto.ListExperimentsResponse_Flag{
				Name: name,
			}
			switch v := val.Value.(type) {
			case *v1internal_prediction_service_go_proto.ExperimentValue_BoolValue:
				flag.Value = &v1internal_go_proto.ListExperimentsResponse_Flag_BoolValue{BoolValue: v.BoolValue}
			case *v1internal_prediction_service_go_proto.ExperimentValue_FloatValue:
				flag.Value = &v1internal_go_proto.ListExperimentsResponse_Flag_FloatValue{FloatValue: v.FloatValue}
			case *v1internal_prediction_service_go_proto.ExperimentValue_IntValue:
				flag.Value = &v1internal_go_proto.ListExperimentsResponse_Flag_IntValue{IntValue: v.IntValue}
			case *v1internal_prediction_service_go_proto.ExperimentValue_StringValue:
				flag.Value = &v1internal_go_proto.ListExperimentsResponse_Flag_StringValue{StringValue: v.StringValue}
			default:
				continue
			}
			modelFlags[modelKey][name] = flag
		}
	}

	return modelFlags, modelIgnoreExperiments, modelExperimentIDs
}

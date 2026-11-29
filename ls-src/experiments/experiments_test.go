package experiments

import (
	"context"
	"encoding/json"
	"errors"
	"slices"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	v1internal_go_proto "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_go_proto"
	v1internal_prediction_service_go_proto "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	codeium_common_go_proto "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/language_server/constants"
)

type fakeMendelClient struct {
	mu           sync.Mutex
	expFn        func(ctx context.Context, req *v1internal_go_proto.ListExperimentsRequest) (*v1internal_go_proto.ListExperimentsResponse, error)
	modelsFn     func(ctx context.Context) (*v1internal_prediction_service_go_proto.FetchAvailableModelsResponse, error)
	expCalls     atomic.Int32
	modelsCalls  atomic.Int32
	lastExpReq   *v1internal_go_proto.ListExperimentsRequest
}

func (f *fakeMendelClient) ListExperiments(ctx context.Context, req *v1internal_go_proto.ListExperimentsRequest) (*v1internal_go_proto.ListExperimentsResponse, error) {
	f.expCalls.Add(1)
	f.mu.Lock()
	f.lastExpReq = req
	fn := f.expFn
	f.mu.Unlock()
	if fn != nil {
		return fn(ctx, req)
	}
	return &v1internal_go_proto.ListExperimentsResponse{}, nil
}

func (f *fakeMendelClient) FetchAvailableModels(ctx context.Context) (*v1internal_prediction_service_go_proto.FetchAvailableModelsResponse, error) {
	f.modelsCalls.Add(1)
	f.mu.Lock()
	fn := f.modelsFn
	f.mu.Unlock()
	if fn != nil {
		return fn(ctx)
	}
	return &v1internal_prediction_service_go_proto.FetchAvailableModelsResponse{}, nil
}

type embeddedClientWrapper struct {
	*fakeMendelClient
}

type customChecker struct{}

func (customChecker) IsEnabled(string) bool { return true }

type customLoadedChecker struct{ loaded bool }

func (c customLoadedChecker) IsEnabled(string) bool { return false }
func (c customLoadedChecker) Loaded() bool          { return c.loaded }

func withCapturedErrors(t *testing.T) *[]error {
	t.Helper()
	var mu sync.Mutex
	var captured []error
	orig := ReportErrorContextFn
	ReportErrorContextFn = func(_ context.Context, err error) {
		mu.Lock()
		captured = append(captured, err)
		mu.Unlock()
	}
	t.Cleanup(func() {
		ReportErrorContextFn = orig
	})
	return &captured
}

func TestNoOpFeatureProviderAndIsLoaded(t *testing.T) {
	factory := &NoOpFeatureProviderFactory{}
	p := factory.NewProvider(context.Background(), codeium_common_go_proto.Model_MODEL_UNSPECIFIED)
	if p.IsEnabled("any") {
		t.Fatal("expected IsEnabled=false")
	}
	if v, ok := p.GetBool("any"); v || ok {
		t.Fatalf("expected GetBool=(false,false), got (%v,%v)", v, ok)
	}
	if ok, err := p.GetProto("any", &codeium_common_go_proto.ExperimentConfig{}); ok || err != nil {
		t.Fatalf("expected GetProto=(false,nil), got (%v,%v)", ok, err)
	}
	if v, ok := p.GetString("any"); v != "" || ok {
		t.Fatalf("expected GetString=(\"\",false), got (%q,%v)", v, ok)
	}
	if v, ok := p.GetInt("any"); v != 0 || ok {
		t.Fatalf("expected GetInt=(0,false), got (%d,%v)", v, ok)
	}
	if v, ok := p.GetStringList("any"); v != nil || ok {
		t.Fatalf("expected GetStringList=(nil,false), got (%v,%v)", v, ok)
	}
	if cfg := p.GetExperimentConfig(); cfg != nil {
		t.Fatalf("expected nil ExperimentConfig, got %v", cfg)
	}
	if ids := p.GetExperimentIDs(); ids != nil {
		t.Fatalf("expected nil ExperimentIDs, got %v", ids)
	}

	if IsLoaded(nil) {
		t.Fatal("IsLoaded(nil) should be false")
	}
	if IsLoaded(p) {
		t.Fatal("IsLoaded(*NoOpFeatureProvider) should be false")
	}
	var nilAdapter *MendelAdapter
	if IsLoaded(nilAdapter) {
		t.Fatal("IsLoaded((*MendelAdapter)(nil)) should be false")
	}
	if IsLoaded(&MendelAdapter{loaded: false}) {
		t.Fatal("IsLoaded(unloaded MendelAdapter) should be false")
	}
	if !IsLoaded(&MendelAdapter{loaded: true}) {
		t.Fatal("IsLoaded(loaded MendelAdapter) should be true")
	}
	if !IsLoaded(customChecker{}) {
		t.Fatal("IsLoaded(custom provider without Loaded()) should default to true")
	}
	if IsLoaded(customLoadedChecker{loaded: false}) {
		t.Fatal("IsLoaded(customLoadedChecker{false}) should be false")
	}
	if !IsLoaded(customLoadedChecker{loaded: true}) {
		t.Fatal("IsLoaded(customLoadedChecker{true}) should be true")
	}
}

func TestMendelAdapterFlagEvaluationAndConfig(t *testing.T) {
	resp := &v1internal_go_proto.ListExperimentsResponse{
		ExperimentIds: []int32{101, 202},
		Flags: []*v1internal_go_proto.ListExperimentsResponse_Flag{
			{Name: "bool_true", Value: &v1internal_go_proto.ListExperimentsResponse_Flag_BoolValue{BoolValue: true}},
			{Name: "bool_false", Value: &v1internal_go_proto.ListExperimentsResponse_Flag_BoolValue{BoolValue: false}},
			{Name: "int_zero", Value: &v1internal_go_proto.ListExperimentsResponse_Flag_IntValue{IntValue: 0}},
			{Name: "int_val", Value: &v1internal_go_proto.ListExperimentsResponse_Flag_IntValue{IntValue: 42}},
			{Name: "float_val", Value: &v1internal_go_proto.ListExperimentsResponse_Flag_FloatValue{FloatValue: 1.5}},
			{Name: "str_val", Value: &v1internal_go_proto.ListExperimentsResponse_Flag_StringValue{StringValue: "hello"}},
			{Name: "str_empty", Value: &v1internal_go_proto.ListExperimentsResponse_Flag_StringValue{StringValue: ""}},
			{Name: "proto_ok", Value: &v1internal_go_proto.ListExperimentsResponse_Flag_StringValue{StringValue: `{"devMode":true,"unknownField":123}`}},
			{Name: "proto_bad", Value: &v1internal_go_proto.ListExperimentsResponse_Flag_StringValue{StringValue: `{not-json`}},
			{Name: "list_ok", Value: &v1internal_go_proto.ListExperimentsResponse_Flag_StringListValue{
				StringListValue: &v1internal_go_proto.ListExperimentsResponse_Flag_StringList{Values: []string{"a", "b"}},
			}},
			{Name: "list_nil", Value: &v1internal_go_proto.ListExperimentsResponse_Flag_StringListValue{StringListValue: nil}},
			{Name: "int32_list", Value: &v1internal_go_proto.ListExperimentsResponse_Flag_Int32ListValue{
				Int32ListValue: &v1internal_go_proto.ListExperimentsResponse_Flag_Int32List{Values: []int32{1, 2}},
			}},
			{Name: "unset_val"},
		},
	}

	p := NewMendelAdapterFromResponse(resp)
	if !IsLoaded(p) {
		t.Fatal("expected NewMendelAdapterFromResponse(non-nil) to be loaded")
	}
	if IsLoaded(NewMendelAdapterFromResponse(nil)) {
		t.Fatal("expected NewMendelAdapterFromResponse(nil) not to be loaded")
	}
	if !slices.Equal(p.GetExperimentIDs(), []int32{101, 202}) {
		t.Fatalf("unexpected experiment IDs: %v", p.GetExperimentIDs())
	}

	if !p.IsEnabled("bool_true") || p.IsEnabled("bool_false") || p.IsEnabled("missing") || p.IsEnabled("unset_val") {
		t.Fatal("unexpected IsEnabled for bool/missing/unset")
	}
	for _, k := range []string{"int_zero", "int_val", "float_val", "str_val", "str_empty", "list_ok", "list_nil", "int32_list"} {
		if !p.IsEnabled(k) {
			t.Fatalf("expected non-bool set flag %q to report IsEnabled=true", k)
		}
	}

	if v, ok := p.GetBool("bool_true"); !v || !ok {
		t.Fatalf("GetBool(bool_true) = (%v,%v)", v, ok)
	}
	if v, ok := p.GetBool("bool_false"); v || !ok {
		t.Fatalf("GetBool(bool_false) = (%v,%v)", v, ok)
	}
	if v, ok := p.GetBool("int_val"); v || ok {
		t.Fatalf("GetBool(int_val) = (%v,%v)", v, ok)
	}
	if v, ok := p.GetInt("int_val"); v != 42 || !ok {
		t.Fatalf("GetInt(int_val) = (%d,%v)", v, ok)
	}
	if v, ok := p.GetString("str_val"); v != "hello" || !ok {
		t.Fatalf("GetString(str_val) = (%q,%v)", v, ok)
	}
	if v, ok := p.GetStringList("list_ok"); !ok || !slices.Equal(v, []string{"a", "b"}) {
		t.Fatalf("GetStringList(list_ok) = (%v,%v)", v, ok)
	}
	if v, ok := p.GetStringList("list_nil"); ok || v != nil {
		t.Fatalf("GetStringList(list_nil) = (%v,%v), want (nil,false)", v, ok)
	}

	// GetProto edge cases
	cfg := &codeium_common_go_proto.ExperimentConfig{}
	if ok, err := p.GetProto("missing", cfg); ok || err != nil {
		t.Fatalf("GetProto(missing) = (%v,%v)", ok, err)
	}
	if ok, err := p.GetProto("int_val", cfg); ok || err == nil {
		t.Fatalf("GetProto(int_val) = (%v,%v), want (false,err)", ok, err)
	}
	if ok, err := p.GetProto("str_empty", cfg); ok || err != nil {
		t.Fatalf("GetProto(str_empty) = (%v,%v), want (false,nil)", ok, err)
	}
	if ok, err := p.GetProto("proto_ok", cfg); !ok || err != nil || !cfg.DevMode {
		t.Fatalf("GetProto(proto_ok) = (%v,%v,devMode=%v)", ok, err, cfg.DevMode)
	}
	if ok, err := p.GetProto("proto_bad", &codeium_common_go_proto.ExperimentConfig{}); !ok || err == nil {
		t.Fatalf("GetProto(proto_bad) = (%v,%v), want (true,err)", ok, err)
	}

	// GetExperimentConfig conversion
	expCfg := p.GetExperimentConfig()
	byKey := make(map[string]*codeium_common_go_proto.ExperimentWithVariant)
	for _, e := range expCfg.GetExperiments() {
		byKey[e.GetKeyString()] = e
		if e.GetSource() != codeium_common_go_proto.ExperimentSource_EXPERIMENT_SOURCE_LANGUAGE_SERVER {
			t.Fatalf("unexpected source for %q: %v", e.GetKeyString(), e.GetSource())
		}
	}
	if !byKey["bool_false"].GetDisabled() || byKey["bool_true"].GetDisabled() {
		t.Fatal("unexpected Disabled flag in ExperimentConfig")
	}
	if got := byKey["int_val"].GetString_(); got != "42" {
		t.Fatalf("int_val payload = %q, want 42", got)
	}
	if got := byKey["float_val"].GetString_(); got != "1.5" {
		t.Fatalf("float_val payload = %q, want 1.5", got)
	}
	if got := byKey["str_val"].GetString_(); got != "hello" {
		t.Fatalf("str_val payload = %q, want hello", got)
	}
	var decoded []string
	if err := json.Unmarshal([]byte(byKey["list_ok"].GetJson()), &decoded); err != nil || !slices.Equal(decoded, []string{"a", "b"}) {
		t.Fatalf("list_ok json payload = %q (err=%v)", byKey["list_ok"].GetJson(), err)
	}
}

func TestMendelStateCachePollingModelResolutionAndOverrides(t *testing.T) {
	errs := withCapturedErrors(t)

	client := &fakeMendelClient{
		expFn: func(_ context.Context, req *v1internal_go_proto.ListExperimentsRequest) (*v1internal_go_proto.ListExperimentsResponse, error) {
			return &v1internal_go_proto.ListExperimentsResponse{
				ExperimentIds: []int32{30, 10},
				Flags: []*v1internal_go_proto.ListExperimentsResponse_Flag{
					{Name: "global_flag", Value: &v1internal_go_proto.ListExperimentsResponse_Flag_BoolValue{BoolValue: true}},
					{Name: "overridden_by_model", Value: &v1internal_go_proto.ListExperimentsResponse_Flag_StringValue{StringValue: "global"}},
					{Name: "ignored_by_model", Value: &v1internal_go_proto.ListExperimentsResponse_Flag_BoolValue{BoolValue: true}},
				},
			}, nil
		},
		modelsFn: func(_ context.Context) (*v1internal_prediction_service_go_proto.FetchAvailableModelsResponse, error) {
			return &v1internal_prediction_service_go_proto.FetchAvailableModelsResponse{
				ExperimentIds: []int32{20, 10},
				SharedModelExperiments: map[string]*v1internal_prediction_service_go_proto.ModelExperiments{
					"shared-1": {
						Experiments: map[string]*v1internal_prediction_service_go_proto.ExperimentValue{
							"shared_int": {Value: &v1internal_prediction_service_go_proto.ExperimentValue_IntValue{IntValue: 7}},
						},
					},
				},
				Models: map[string]*v1internal_prediction_service_go_proto.ModelDetails{
					"gemini-flash": {
						Model:                 codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH,
						ModelExperimentIds:    []string{"shared-1"},
						IgnoreExperimentNames: []string{"ignored_by_model"},
						ModelExperiments: &v1internal_prediction_service_go_proto.ModelExperiments{
							Experiments: map[string]*v1internal_prediction_service_go_proto.ExperimentValue{
								"overridden_by_model": {Value: &v1internal_prediction_service_go_proto.ExperimentValue_StringValue{StringValue: "model-specific"}},
								"model_float":         {Value: &v1internal_prediction_service_go_proto.ExperimentValue_FloatValue{FloatValue: 2.25}},
								"model_bool":          {Value: &v1internal_prediction_service_go_proto.ExperimentValue_BoolValue{BoolValue: true}},
							},
						},
					},
				},
			}, nil
		},
	}

	cache := NewMendelStateCache(client, time.Hour, "stable")
	var listenerCalls atomic.Int32
	listenerCh := make(chan struct{}, 8)
	cache.AddUpdateListener(func() {
		listenerCalls.Add(1)
		listenerCh <- struct{}{}
	})
	if listenerCalls.Load() != 0 {
		t.Fatal("listener should not fire before cache is ready")
	}

	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	cache.Start(ctx)
	defer cache.Stop()

	if err := cache.WaitForLoaded(ctx); err != nil {
		t.Fatalf("WaitForLoaded failed: %v", err)
	}
	if !cache.Loaded() {
		t.Fatal("expected cache.Loaded() == true")
	}
	if client.lastExpReq.GetMetadata().GetUpdateChannel() != "stable" {
		t.Fatalf("UpdateChannel = %q, want stable", client.lastExpReq.GetMetadata().GetUpdateChannel())
	}
	// Listeners are invoked by runPoll immediately after pollLocked closes loadedCh and releases locks.
	select {
	case <-listenerCh:
	case <-time.After(time.Second):
		t.Fatal("timed out waiting for initial poll listener callback")
	}
	if listenerCalls.Load() != 1 {
		t.Fatalf("expected 1 listener call after initial poll, got %d", listenerCalls.Load())
	}

	// Listener registered after ready fires immediately
	var lateListenerCalls atomic.Int32
	cache.AddUpdateListener(func() { lateListenerCalls.Add(1) })
	if lateListenerCalls.Load() != 1 {
		t.Fatalf("expected late listener to fire immediately, got %d", lateListenerCalls.Load())
	}

	factory := NewMendelFactory(cache)
	flashProvider := factory.NewProvider(ctx, codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH)
	if !IsLoaded(flashProvider) {
		t.Fatal("expected flashProvider to be loaded")
	}
	if !slices.Equal(flashProvider.GetExperimentIDs(), []int32{10, 20, 30}) {
		t.Fatalf("merged/sorted experiment IDs = %v, want [10 20 30]", flashProvider.GetExperimentIDs())
	}
	if !flashProvider.IsEnabled("global_flag") || !flashProvider.IsEnabled("model_bool") {
		t.Fatal("expected global_flag and model_bool enabled")
	}
	if flashProvider.IsEnabled("ignored_by_model") {
		t.Fatal("expected ignored_by_model to be removed for flash model")
	}
	if v, ok := flashProvider.GetString("overridden_by_model"); !ok || v != "model-specific" {
		t.Fatalf("overridden_by_model = (%q,%v), want model-specific", v, ok)
	}
	if v, ok := flashProvider.GetInt("shared_int"); !ok || v != 7 {
		t.Fatalf("shared_int = (%d,%v), want 7", v, ok)
	}

	// Unconfigured model falls back to MODEL_UNSPECIFIED base flags
	unspecProvider := factory.NewProvider(ctx, codeium_common_go_proto.Model_MODEL_UNSPECIFIED)
	if !unspecProvider.IsEnabled("ignored_by_model") {
		t.Fatal("expected ignored_by_model to remain enabled on MODEL_UNSPECIFIED")
	}
	if v, ok := unspecProvider.GetString("overridden_by_model"); !ok || v != "global" {
		t.Fatalf("MODEL_UNSPECIFIED overridden_by_model = (%q,%v), want global", v, ok)
	}

	// Local overrides: visible via NewMendelAdapter, omitted by NewCurrentPolledMendelAdapter
	overrideInput := map[string]bool{"global_flag": false, "local_only": true}
	cache.SetLocalOverrides(overrideInput)
	overrideInput["local_only"] = false // mutate caller map to verify cloning

	withOverrides := NewMendelAdapter(ctx, cache, codeium_common_go_proto.Model_MODEL_UNSPECIFIED)
	if withOverrides.IsEnabled("global_flag") {
		t.Fatal("expected local override to disable global_flag")
	}
	if v, ok := withOverrides.GetBool("local_only"); !ok || !v {
		t.Fatalf("expected cloned local_only=true, got (%v,%v)", v, ok)
	}

	polledOnly := NewCurrentPolledMendelAdapter(cache)
	if !polledOnly.IsEnabled("global_flag") || polledOnly.IsEnabled("local_only") {
		t.Fatal("expected NewCurrentPolledMendelAdapter to ignore local overrides")
	}

	// Subsequent poll failure retains previous cached flags
	client.mu.Lock()
	client.expFn = func(context.Context, *v1internal_go_proto.ListExperimentsRequest) (*v1internal_go_proto.ListExperimentsResponse, error) {
		return nil, errors.New("backend unavailable")
	}
	client.modelsFn = func(context.Context) (*v1internal_prediction_service_go_proto.FetchAvailableModelsResponse, error) {
		return nil, constants.ErrNotLoggedIn
	}
	client.mu.Unlock()

	cache.Poll(ctx)
	flagsAfterErr := cache.GetEffectiveFlags(codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH)
	if flagsAfterErr["overridden_by_model"].GetStringValue() != "model-specific" {
		t.Fatalf("expected cached flags preserved on poll error, got %v", flagsAfterErr)
	}
	// Only backend error should be reported; ErrNotLoggedIn must be suppressed.
	if len(*errs) != 1 {
		t.Fatalf("expected 1 reported error (ErrNotLoggedIn suppressed), got %d: %v", len(*errs), *errs)
	}
}

func TestMendelStateCacheRefreshAndWaitCooldownAndCoalescing(t *testing.T) {
	_ = withCapturedErrors(t)

	var currentTime atomic.Int64
	baseTime := time.Date(2026, 1, 1, 0, 0, 0, 0, time.UTC)
	currentTime.Store(baseTime.UnixNano())

	blockPoll := make(chan struct{})
	var failFirst atomic.Bool
	failFirst.Store(true)

	client := &fakeMendelClient{
		expFn: func(ctx context.Context, _ *v1internal_go_proto.ListExperimentsRequest) (*v1internal_go_proto.ListExperimentsResponse, error) {
			if failFirst.Load() {
				return nil, constants.ErrNotLoggedIn
			}
			select {
			case <-blockPoll:
			case <-ctx.Done():
				return nil, ctx.Err()
			}
			return &v1internal_go_proto.ListExperimentsResponse{
				Flags: []*v1internal_go_proto.ListExperimentsResponse_Flag{
					{Name: "fresh_flag", Value: &v1internal_go_proto.ListExperimentsResponse_Flag_BoolValue{BoolValue: true}},
				},
			}, nil
		},
	}

	cache := NewMendelStateCache(client, time.Hour, "")
	cache.now = func() time.Time { return time.Unix(0, currentTime.Load()) }

	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	cache.Start(ctx)
	defer cache.Stop()

	// Initial poll fails with ErrNotLoggedIn -> ready, but NOT loaded.
	if err := cache.WaitForReady(ctx); err != nil {
		t.Fatalf("WaitForReady failed: %v", err)
	}
	if cache.Loaded() {
		t.Fatal("expected cache not loaded after ErrNotLoggedIn")
	}

	// Trigger RefreshAndWait while client still fails -> sets 3s cooldown and returns nil (ctx not cancelled).
	if err := cache.RefreshAndWait(ctx, time.Second); err != nil {
		t.Fatalf("RefreshAndWait returned error on non-cancelled ctx: %v", err)
	}
	callsAfterFirstRefresh := client.expCalls.Load()

	// Within 3s cooldown, RefreshAndWait returns immediately without polling again.
	currentTime.Store(baseTime.Add(2 * time.Second).UnixNano())
	if err := cache.RefreshAndWait(ctx, time.Second); err != nil {
		t.Fatalf("RefreshAndWait during cooldown returned error: %v", err)
	}
	if client.expCalls.Load() != callsAfterFirstRefresh {
		t.Fatalf("expected no poll during cooldown, calls went %d -> %d", callsAfterFirstRefresh, client.expCalls.Load())
	}

	// Advance past cooldown and unblock successful response; verify concurrent callers coalesce.
	currentTime.Store(baseTime.Add(4 * time.Second).UnixNano())
	failFirst.Store(false)

	var wg sync.WaitGroup
	providers := make([]FeatureProvider, 2)
	errs := make([]error, 2)
	for i := 0; i < 2; i++ {
		wg.Add(1)
		go func(idx int) {
			defer wg.Done()
			providers[idx], errs[idx] = NewPolledMendelAdapter(ctx, cache, 2*time.Second)
		}(i)
	}

	// Wait until the single on-demand poll is in flight, then release it.
	deadline := time.Now().Add(time.Second)
	for client.expCalls.Load() == callsAfterFirstRefresh && time.Now().Before(deadline) {
		time.Sleep(2 * time.Millisecond)
	}
	close(blockPoll)
	wg.Wait()

	for i := 0; i < 2; i++ {
		if errs[i] != nil {
			t.Fatalf("caller %d error: %v", i, errs[i])
		}
		if !IsLoaded(providers[i]) || !providers[i].IsEnabled("fresh_flag") {
			t.Fatalf("caller %d expected loaded provider with fresh_flag enabled", i)
		}
	}
	if got := client.expCalls.Load() - callsAfterFirstRefresh; got != 1 {
		t.Fatalf("expected concurrent RefreshAndWait calls to coalesce to 1 poll, got %d", got)
	}
}

func TestNewMendelStateCacheTypedNilClient(t *testing.T) {
	var typedNil *fakeMendelClient
	cache := NewMendelStateCache(typedNil, time.Hour, "")
	if cache.client != nil {
		t.Fatal("expected typed-nil client to be normalized to nil")
	}

	wrappedNil := embeddedClientWrapper{fakeMendelClient: nil}
	cache2 := NewMendelStateCache(wrappedNil, time.Hour, "")
	if cache2.client != nil {
		t.Fatal("expected embedded typed-nil client struct to be normalized to nil")
	}

	// Nil cache safety
	if p := NewMendelAdapter(context.Background(), nil, codeium_common_go_proto.Model_MODEL_UNSPECIFIED); IsLoaded(p) {
		t.Fatal("expected NewMendelAdapter(nil) not loaded")
	}
	if p := NewCurrentPolledMendelAdapter(nil); IsLoaded(p) {
		t.Fatal("expected NewCurrentPolledMendelAdapter(nil) not loaded")
	}
	var nilCache *MendelStateCache
	if err := nilCache.RefreshAndWait(context.Background(), time.Second); err != nil {
		t.Fatalf("expected nilCache.RefreshAndWait = nil, got %v", err)
	}
}

func TestMendelStateCacheRefreshWaitsForInFlightPollThenRetriesAndTimeoutCooldown(t *testing.T) {
	_ = withCapturedErrors(t)

	// Part 1: existing in-flight periodic poll finishes without loading -> attempt 1 launches on-demand poll -> succeeds.
	periodicEntered := make(chan struct{})
	releasePeriodic := make(chan struct{})
	var callNum atomic.Int32

	client := &fakeMendelClient{
		expFn: func(ctx context.Context, _ *v1internal_go_proto.ListExperimentsRequest) (*v1internal_go_proto.ListExperimentsResponse, error) {
			n := callNum.Add(1)
			if n == 1 {
				close(periodicEntered)
				<-releasePeriodic
				return nil, constants.ErrNotLoggedIn
			}
			return &v1internal_go_proto.ListExperimentsResponse{
				Flags: []*v1internal_go_proto.ListExperimentsResponse_Flag{
					{Name: "second_attempt_flag", Value: &v1internal_go_proto.ListExperimentsResponse_Flag_BoolValue{BoolValue: true}},
				},
			}, nil
		},
	}

	cache := NewMendelStateCache(client, time.Hour, "")
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	cache.Start(ctx)
	defer cache.Stop()

	<-periodicEntered

	refreshDone := make(chan error, 1)
	go func() {
		refreshDone <- cache.RefreshAndWait(ctx, 2*time.Second)
	}()

	// Let RefreshAndWait attach to pollEpochDone while call 1 is still in flight.
	time.Sleep(15 * time.Millisecond)
	close(releasePeriodic)

	if err := <-refreshDone; err != nil {
		t.Fatalf("RefreshAndWait after in-flight poll failed: %v", err)
	}
	if !cache.Loaded() {
		t.Fatal("expected cache to load on attempt 1 follow-up on-demand poll")
	}
	if p := NewCurrentPolledMendelAdapter(cache); !p.IsEnabled("second_attempt_flag") {
		t.Fatal("expected second_attempt_flag enabled")
	}

	// Part 2: RefreshAndWait timeout sets 3s cooldown and returns nil (caller ctx not cancelled),
	// whereas a cancelled caller ctx returns context.Canceled.
	hangCh := make(chan struct{})
	slowClient := &fakeMendelClient{
		expFn: func(ctx context.Context, _ *v1internal_go_proto.ListExperimentsRequest) (*v1internal_go_proto.ListExperimentsResponse, error) {
			select {
			case <-hangCh:
				return nil, constants.ErrNotLoggedIn
			case <-ctx.Done():
				return nil, ctx.Err()
			}
		},
	}
	baseTime := time.Date(2026, 2, 1, 0, 0, 0, 0, time.UTC)
	slowCache := NewMendelStateCache(slowClient, time.Hour, "")
	slowCache.now = func() time.Time { return baseTime }

	// WaitForReady / WaitForLoaded return nil immediately if not started.
	if err := slowCache.WaitForReady(ctx); err != nil {
		t.Fatalf("WaitForReady before Start: %v", err)
	}
	if err := slowCache.WaitForLoaded(ctx); err != nil {
		t.Fatalf("WaitForLoaded before Start: %v", err)
	}

	slowCache.Start(ctx)
	defer func() {
		close(hangCh)
		slowCache.Stop()
	}()

	// WaitForReady respects caller ctx cancellation while initial poll hangs.
	cancelCtx, cancelWait := context.WithCancel(ctx)
	cancelWait()
	if err := slowCache.WaitForReady(cancelCtx); !errors.Is(err, context.Canceled) {
		t.Fatalf("expected context.Canceled from WaitForReady, got %v", err)
	}
	if err := slowCache.WaitForLoaded(cancelCtx); !errors.Is(err, context.Canceled) {
		t.Fatalf("expected context.Canceled from WaitForLoaded, got %v", err)
	}

	// RefreshAndWait with short timeout -> returns nil on live parent ctx, sets 3s cooldown.
	if err := slowCache.RefreshAndWait(ctx, 20*time.Millisecond); err != nil {
		t.Fatalf("expected nil from RefreshAndWait timeout on live parent ctx, got %v", err)
	}
	slowCache.mu.RLock()
	cooldownUntil := slowCache.onDemandCooldownUntil
	slowCache.mu.RUnlock()
	if !cooldownUntil.Equal(baseTime.Add(onDemandCooldown)) {
		t.Fatalf("onDemandCooldownUntil = %v, want %v", cooldownUntil, baseTime.Add(onDemandCooldown))
	}

	// Cancelled caller ctx returns context.Canceled from RefreshAndWait.
	if err := slowCache.RefreshAndWait(cancelCtx, time.Second); !errors.Is(err, context.Canceled) {
		t.Fatalf("expected context.Canceled from RefreshAndWait, got %v", err)
	}
}

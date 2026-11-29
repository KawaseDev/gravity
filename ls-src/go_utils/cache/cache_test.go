package cache

import (
	"context"
	"errors"
	"sync"
	"sync/atomic"
	"testing"
	"time"
)

func TestCacheSetPeekGetCachedClear(t *testing.T) {
	c := NewCache[string]("test", 50*time.Millisecond, nil)

	if _, ok := c.GetCached(); ok {
		t.Fatal("expected empty cache miss")
	}
	if _, _, ok := c.Peek(); ok {
		t.Fatal("expected empty peek miss")
	}

	ts := time.Now().Add(-100 * time.Millisecond)
	c.SetWithTime("stale", ts)

	if _, ok := c.GetCached(); ok {
		t.Fatal("expected expired entry not returned by GetCached")
	}
	val, gotTS, ok := c.Peek()
	if !ok || val != "stale" || !gotTS.Equal(ts) {
		t.Fatalf("Peek() = (%q, %v, %v), want (stale, %v, true)", val, gotTS, ok, ts)
	}

	c.Set("fresh")
	if v, ok := c.GetCached(); !ok || v != "fresh" {
		t.Fatalf("GetCached() = (%q, %v), want (fresh, true)", v, ok)
	}

	c.Clear()
	if _, _, ok := c.Peek(); ok {
		t.Fatal("expected empty cache after Clear")
	}

	if _, err := c.ForceRefresh(context.Background()); err == nil || err.Error() != "cache(test): no fetch function configured" {
		t.Fatalf("expected no fetch function error, got %v", err)
	}
}

func TestCacheSingleflightAndStaleWhileRevalidate(t *testing.T) {
	var calls atomic.Int32
	started := make(chan struct{})
	release := make(chan struct{})

	c := NewCache[*int]("sf", 30*time.Millisecond, func(ctx context.Context) (*int, error) {
		n := int(calls.Add(1))
		if n == 1 {
			close(started)
			<-release
		}
		return &n, nil
	})

	var wg sync.WaitGroup
	results := make([]int, 4)
	for i := range results {
		wg.Add(1)
		go func(idx int) {
			defer wg.Done()
			v, err := c.Get(context.Background())
			if err != nil {
				t.Errorf("Get failed: %v", err)
				return
			}
			results[idx] = *v
		}(i)
	}

	<-started
	time.Sleep(15 * time.Millisecond)
	close(release)
	wg.Wait()

	if calls.Load() != 1 {
		t.Fatalf("expected 1 singleflight call, got %d", calls.Load())
	}
	for i, r := range results {
		if r != 1 {
			t.Fatalf("caller %d got %d, want 1", i, r)
		}
	}

	// Force entry stale and ensure Get returns stale value while triggering background refresh.
	v1 := 1
	c.SetWithTime(&v1, time.Now().Add(-time.Second))
	got, err := c.Get(context.Background())
	if err != nil || *got != 1 {
		t.Fatalf("stale Get = (%v, %v), want (1, nil)", got, err)
	}
	deadline := time.Now().Add(time.Second)
	for time.Now().Before(deadline) {
		if cur, ok := c.GetCached(); ok && *cur == 2 {
			return
		}
		time.Sleep(5 * time.Millisecond)
	}
	t.Fatal("expected background refresh to update cached value to 2")
}

func TestCacheFailureBackoffEvictAndIgnoredErrors(t *testing.T) {
	errBenign := errors.New("not applicable")
	errForbidden := errors.New("forbidden")
	errTransient := errors.New("transient")

	var reported atomic.Int32
	prevReporter := ReportErrorFunc
	ReportErrorFunc = func(ctx context.Context, err error) {
		reported.Add(1)
	}
	t.Cleanup(func() { ReportErrorFunc = prevReporter })

	var nextErr atomic.Value
	var calls atomic.Int32
	nextErr.Store(errBenign)

	c := NewCache[string](
		"opts",
		20*time.Millisecond,
		func(ctx context.Context) (string, error) {
			calls.Add(1)
			if e, ok := nextErr.Load().(error); ok && e != nil {
				return "", e
			}
			return "ok", nil
		},
		WithFailureBackoff[string](200*time.Millisecond),
		WithIgnoredReportErrors[string](errBenign),
		WithEvictOnError[string](func(err error) bool { return errors.Is(err, errForbidden) }),
	)

	// Cold miss with benign error: recorded in failureBackoff, not reported.
	if _, err := c.Get(context.Background()); !errors.Is(err, errBenign) {
		t.Fatalf("expected errBenign, got %v", err)
	}
	if reported.Load() != 0 {
		t.Fatalf("expected benign error not reported, got %d", reported.Load())
	}
	// Second cold miss during failureBackoff returns cached error without calling fetchFunc.
	if _, err := c.Get(context.Background()); !errors.Is(err, errBenign) {
		t.Fatalf("expected cached errBenign, got %v", err)
	}
	if calls.Load() != 1 {
		t.Fatalf("expected fetchFunc skipped during failureBackoff, calls=%d", calls.Load())
	}

	// ForceRefresh bypasses failureBackoff; transient error triggers ReportErrorFunc.
	nextErr.Store(errTransient)
	if _, err := c.ForceRefresh(context.Background()); !errors.Is(err, errTransient) {
		t.Fatalf("expected errTransient, got %v", err)
	}
	if reported.Load() != 1 {
		t.Fatalf("expected 1 reported error, got %d", reported.Load())
	}

	// GetFresh with stale entry + non-evicting error falls back to stale entry.
	c.SetWithTime("cached-v1", time.Now().Add(-time.Second))
	if v, err := c.GetFresh(context.Background()); err != nil || v != "cached-v1" {
		t.Fatalf("GetFresh fallback = (%q, %v), want (cached-v1, nil)", v, err)
	}

	// GetFresh with stale entry + evicting error evicts cache and returns error.
	c.SetWithTime("cached-v2", time.Now().Add(-time.Second))
	nextErr.Store(errForbidden)
	if _, err := c.GetFresh(context.Background()); !errors.Is(err, errForbidden) {
		t.Fatalf("expected errForbidden, got %v", err)
	}
	if _, _, ok := c.Peek(); ok {
		t.Fatal("expected cache evicted on errForbidden")
	}
}

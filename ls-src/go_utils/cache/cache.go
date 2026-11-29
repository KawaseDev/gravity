// Package cache provides a generic, lock-free-read single-entry TTL cache with
// singleflight refresh deduplication, stale-while-revalidate background refresh,
// failure backoff, and configurable error eviction/reporting behavior.
//
// Restored from google3/third_party/jetski/go_utils/cache/cache.
// Observed generic shapes in binary:
//   - [go.shape.*uint8] (covers 8 pointer instantiations: *AdminControls,
//     *FetchAdminControlsResponse, *LoadCodeAssistResponse, *FetchUserInfoResponse,
//     *FetchAvailableModelsResponse, *RetrieveUserQuotaSummaryResponse,
//     *codeassistclient.peopleAPIUserInfo, *language_server_go_proto.AuthResult)
//   - [go.shape.[]*codeassistclient.RemoteAgentModelOption] (covers 1 slice instantiation)
package cache

import (
	"context"
	"errors"
	"fmt"
	"sync/atomic"
	"time"

	"lsrestored/internal/shim/log"
)

const maxStaleRefreshBackoff = 30 * time.Second

// ReportErrorFunc is invoked when a non-benign singleflight refresh fails.
// In the original binary, forceRefresh checks whether err already wraps an
// *errorreport.withEventID with non-nil eventID (via cockroachdb/errors errutil.As)
// and otherwise calls errorreport.ReportErrorContext(ctx, err).
// Defaults to nil (no-op) until go_utils/errorreport is restored and wired in.
var ReportErrorFunc func(ctx context.Context, err error)

// FetchFunc fetches a fresh value of type T.
type FetchFunc[T any] func(ctx context.Context) (T, error)

// Option configures a Cache during construction.
type Option[T any] func(*Cache[T])

type cachedEntry[T any] struct {
	value     T
	timestamp time.Time
}

type refreshFailure struct {
	err error
	at  time.Time
}

// Cache caches a single value of type T with a TTL and singleflight-deduplicated refresh.
// Mirrors cache.Cache[T] (size=88: key +0x00, cachedValue +0x10, lastFailure +0x18,
// group +0x20, ttl +0x30, failureBackoff +0x38, fetchFunc +0x40,
// isBenignError +0x48, evictOnError +0x50).
type Cache[T any] struct {
	key            string
	cachedValue    atomic.Pointer[cachedEntry[T]]
	lastFailure    atomic.Pointer[refreshFailure]
	group          singleflightGroup
	ttl            time.Duration
	failureBackoff time.Duration
	fetchFunc      FetchFunc[T]
	isBenignError  func(error) bool
	evictOnError   func(error) bool
}

// NewCache creates a new Cache with the given key, TTL, optional fetch function, and options.
// Folded instantiations: NewCache[go.shape.[]*codeassistclient.RemoteAgentModelOption] @0x142dbfd80 (288).
// orig: google3/third_party/jetski/go_utils/cache/cache.NewCache[go.shape.*uint8] @0x142dbfea0 pclntab_size=288 conf=high
func NewCache[T any](key string, ttl time.Duration, fetchFunc FetchFunc[T], opts ...Option[T]) *Cache[T] {
	c := &Cache[T]{
		key:       key,
		ttl:       ttl,
		fetchFunc: fetchFunc,
	}
	for _, opt := range opts {
		opt(c)
	}
	return c
}

// WithFailureBackoff configures how long a failed refresh error is cached on cold-cache misses.
// Note: outer generic constructor was inlined at call sites; closure .func1 is emitted in pclntab.
// Folded instantiations: WithFailureBackoff[go.shape.[]*codeassistclient.RemoteAgentModelOption].func1 @0x142db5a80 (32).
// orig: google3/third_party/jetski/go_utils/cache/cache.WithFailureBackoff[go.shape.*uint8].func1 @0x142db5a00 pclntab_size=32 conf=high
func WithFailureBackoff[T any](d time.Duration) Option[T] {
	return func(c *Cache[T]) {
		c.failureBackoff = d
	}
}

// WithEvictOnError configures a predicate that evicts any cached entry (and disables stale
// fallback in GetFresh) when a refresh fails with a matching error.
// Note: outer generic constructor was inlined at call sites; closure .func1 is emitted in pclntab.
// orig: google3/third_party/jetski/go_utils/cache/cache.WithEvictOnError[go.shape.*uint8].func1 @0x142db5a20 pclntab_size=96 conf=high
func WithEvictOnError[T any](fn func(error) bool) Option[T] {
	return func(c *Cache[T]) {
		c.evictOnError = fn
	}
}

// WithIgnoredReportErrors marks errors matching any target via errors.Is as benign so
// refresh failures are logged at V(2) instead of Warning and are not sent to error reporting.
// Note: outer generic constructor was inlined at call sites; closures .func1 and .func1.1 are emitted.
// Folded closures: WithIgnoredReportErrors[go.shape.*uint8].func1.1 @0x142db5960 (160).
// orig: google3/third_party/jetski/go_utils/cache/cache.WithIgnoredReportErrors[go.shape.*uint8].func1 @0x142db5880 pclntab_size=224 conf=high
func WithIgnoredReportErrors[T any](errs ...error) Option[T] {
	return func(c *Cache[T]) {
		c.isBenignError = func(err error) bool {
			for _, target := range errs {
				if errors.Is(err, target) {
					return true
				}
			}
			return false
		}
	}
}

// Set stores value in the cache with the current timestamp and clears any recorded failure.
// Folded instantiations: slice shape @0x142dbd4e0 (288), 9 concrete method wrappers.
// orig: google3/third_party/jetski/go_utils/cache/cache.(*Cache[go.shape.*uint8]).Set @0x142dbe2c0 pclntab_size=256 conf=high
func (c *Cache[T]) Set(value T) {
	c.SetWithTime(value, time.Now())
}

// SetWithTime stores value in the cache with an explicit timestamp and clears any recorded failure.
// Folded instantiations: slice shape @0x142dbd3a0 (320), 9 concrete method wrappers.
// orig: google3/third_party/jetski/go_utils/cache/cache.(*Cache[go.shape.*uint8]).SetWithTime @0x142dbe1a0 pclntab_size=288 conf=high
func (c *Cache[T]) SetWithTime(value T, timestamp time.Time) {
	c.cachedValue.Store(&cachedEntry[T]{
		value:     value,
		timestamp: timestamp,
	})
	c.lastFailure.Store(nil)
}

// GetCached returns the cached value if present and within TTL, without triggering a refresh.
// Folded instantiations: slice shape @0x142dbd320 (128), 9 concrete method wrappers.
// orig: google3/third_party/jetski/go_utils/cache/cache.(*Cache[go.shape.*uint8]).GetCached @0x142dbe120 pclntab_size=128 conf=high
func (c *Cache[T]) GetCached() (T, bool) {
	entry := c.cachedValue.Load()
	if entry == nil || time.Since(entry.timestamp) >= c.ttl {
		var zero T
		return zero, false
	}
	return entry.value, true
}

// Peek returns the cached value and its timestamp if any entry is stored (even if stale).
// Note: generic shape was inlined at call sites; 9 concrete method wrappers are emitted in pclntab
// (0x142dc78c0, 0x142dc7c80, 0x142dc8040, 0x142dc8400, 0x142dc87c0, 0x142dc8b80,
// 0x142dc8fa0, 0x142dc9360, 0x14322a400).
// orig: google3/third_party/jetski/go_utils/cache/cache.(*Cache[*google3/google/internal/cloud/code/v1internal/v1internal_prediction_service_go_proto.RetrieveUserQuotaSummaryResponse]).Peek @0x142dc78c0 pclntab_size=64 conf=high
func (c *Cache[T]) Peek() (T, time.Time, bool) {
	entry := c.cachedValue.Load()
	if entry == nil {
		var zero T
		return zero, time.Time{}, false
	}
	return entry.value, entry.timestamp, true
}

// Get returns a fresh cached value, returns a stale value while triggering a background refresh
// (unless in failure backoff), or blocks on a synchronous refresh on cache miss.
// Folded instantiations: slice shape @0x142dbcba0 (960), 9 concrete method wrappers.
// orig: google3/third_party/jetski/go_utils/cache/cache.(*Cache[go.shape.*uint8]).Get @0x142dbd9c0 pclntab_size=928 conf=high
func (c *Cache[T]) Get(ctx context.Context) (T, error) {
	entry := c.cachedValue.Load()
	if entry == nil {
		if c.failureBackoff > 0 {
			if lastFail := c.lastFailure.Load(); lastFail != nil && lastFail.err != nil && time.Since(lastFail.at) < c.failureBackoff {
				var zero T
				return zero, lastFail.err
			}
		}
		log.V(2).InfoContextf(ctx, "Cache(%s): Cache miss, forcing refresh", c.key)
		return c.forceRefresh(ctx)
	}

	if time.Since(entry.timestamp) < c.ttl {
		log.V(2).InfoContextf(ctx, "Cache(%s): Returning fresh value from cache", c.key)
		return entry.value, nil
	}

	if !c.inFailureBackoff() {
		log.V(2).InfoContextf(ctx, "Cache(%s): Returning stale value from cache, triggering background refresh", c.key)
		c.backgroundRefresh()
	}
	return entry.value, nil
}

// GetFresh returns a fresh cached value if within TTL; otherwise performs a synchronous refresh,
// falling back to a stale cached entry during failure backoff or when a refresh error does not
// satisfy evictOnError.
// Folded instantiations: slice shape @0x142dbc8a0 (768), 9 concrete method wrappers.
// orig: google3/third_party/jetski/go_utils/cache/cache.(*Cache[go.shape.*uint8]).GetFresh @0x142dbd6e0 pclntab_size=736 conf=high
func (c *Cache[T]) GetFresh(ctx context.Context) (T, error) {
	entry := c.cachedValue.Load()
	if entry != nil && time.Since(entry.timestamp) < c.ttl {
		log.V(2).InfoContextf(ctx, "Cache(%s): Returning fresh value from cache", c.key)
		return entry.value, nil
	}

	if entry == nil && c.failureBackoff > 0 {
		if lastFail := c.lastFailure.Load(); lastFail != nil && lastFail.err != nil && time.Since(lastFail.at) < c.failureBackoff {
			var zero T
			return zero, lastFail.err
		}
	}

	if entry != nil && c.inFailureBackoff() {
		return entry.value, nil
	}

	val, err := c.forceRefresh(ctx)
	if err != nil {
		if entry != nil && (c.evictOnError == nil || !c.evictOnError(err)) {
			return entry.value, nil
		}
		var zero T
		return zero, err
	}
	return val, nil
}

// ForceRefresh clears any recorded failure backoff and synchronously refreshes the cache.
// Folded instantiations: slice shape @0x142dbd0a0 (128), 9 concrete method wrappers.
// orig: google3/third_party/jetski/go_utils/cache/cache.(*Cache[go.shape.*uint8]).ForceRefresh @0x142dbdea0 pclntab_size=128 conf=high
func (c *Cache[T]) ForceRefresh(ctx context.Context) (T, error) {
	c.lastFailure.Store(nil)
	return c.forceRefresh(ctx)
}

// Clear removes both the cached entry and any recorded refresh failure.
// Folded instantiations: slice shape @0x142dbc840 (96), 9 concrete method wrappers.
// orig: google3/third_party/jetski/go_utils/cache/cache.(*Cache[go.shape.*uint8]).Clear @0x142dbd680 pclntab_size=96 conf=high
func (c *Cache[T]) Clear() {
	c.cachedValue.Store(nil)
	c.lastFailure.Store(nil)
}

// ClearAndRefresh clears the cache and triggers an asynchronous background refresh.
// Folded instantiations: slice shape @0x142dbc7c0 (128), 9 concrete method wrappers.
// orig: google3/third_party/jetski/go_utils/cache/cache.(*Cache[go.shape.*uint8]).ClearAndRefresh @0x142dbd600 pclntab_size=128 conf=high
func (c *Cache[T]) ClearAndRefresh() {
	c.Clear()
	c.backgroundRefresh()
}

// inFailureBackoff reports whether a recent refresh failure occurred within min(ttl, 30s).
// Folded instantiations: slice shape @0x142dbcf60 (128).
// orig: google3/third_party/jetski/go_utils/cache/cache.(*Cache[go.shape.*uint8]).inFailureBackoff @0x142dbdd60 pclntab_size=128 conf=high
func (c *Cache[T]) inFailureBackoff() bool {
	lastFail := c.lastFailure.Load()
	if lastFail == nil {
		return false
	}
	backoff := min(c.ttl, maxStaleRefreshBackoff)
	return time.Since(lastFail.at) < backoff
}

// backgroundRefresh spawns a goroutine to refresh the cache using context.Background().
// Folded instantiations & closures: slice shape @0x142dbcfe0 (192),
// backgroundRefresh.func1 [*uint8] @0x142dbb780 (256), slice @0x142dbb040 (256).
// orig: google3/third_party/jetski/go_utils/cache/cache.(*Cache[go.shape.*uint8]).backgroundRefresh @0x142dbdde0 pclntab_size=192 conf=high
func (c *Cache[T]) backgroundRefresh() {
	ctx := context.Background()
	go func() {
		if _, err := c.forceRefresh(ctx); err != nil {
			log.WarningContextf(ctx, "Failed to refresh cache in background: %v", err)
		}
	}()
}

// forceRefresh executes fetchFunc through singleflight, updating cachedValue or lastFailure.
// Folded instantiations & closures: slice shape @0x142dbd120 (512),
// forceRefresh.func1 [*uint8] @0x142dbb880 (1504), slice @0x142dbb140 (1600).
// orig: google3/third_party/jetski/go_utils/cache/cache.(*Cache[go.shape.*uint8]).forceRefresh @0x142dbdf20 pclntab_size=512 conf=high
func (c *Cache[T]) forceRefresh(ctx context.Context) (T, error) {
	if c.fetchFunc == nil {
		var zero T
		return zero, fmt.Errorf("cache(%s): no fetch function configured", c.key)
	}

	result, err, _ := c.group.Do(fmt.Sprintf("refresh-%s", c.key), func() (any, error) {
		log.V(2).InfoContextf(ctx, "Cache(%s): Starting singleflight refresh", c.key)
		val, err := c.fetchFunc(ctx)
		if err != nil {
			if c.evictOnError != nil && c.evictOnError(err) {
				c.cachedValue.Store(nil)
			}
			c.lastFailure.Store(&refreshFailure{
				err: err,
				at:  time.Now(),
			})
			if c.isBenignError != nil && c.isBenignError(err) {
				log.V(2).InfoContextf(ctx, "Cache(%s): Singleflight refresh not applicable: %v", c.key, err)
				return nil, err
			}
			log.WarningContextf(ctx, "Cache(%s): Singleflight refresh failed: %v", c.key, err)
			if ReportErrorFunc != nil {
				// Original binary checks errutil.As(err, &withEventID) && withEventID.eventID != nil
				// before calling errorreport.ReportErrorContext(ctx, err).
				ReportErrorFunc(ctx, err)
			}
			return nil, err
		}

		c.Set(val)
		return val, nil
	})
	if err != nil {
		var zero T
		return zero, err
	}
	return result.(T), nil
}

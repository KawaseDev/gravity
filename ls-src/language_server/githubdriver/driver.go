package githubdriver

import (
	"context"
	"errors"
	"fmt"
	"math"
	"net/http"
	"sort"
	"strings"
	"sync"
	"time"

	"golang.org/x/sync/errgroup"
	"golang.org/x/sync/singleflight"
)

const (
	maxRefsPerFetch             = 25
	maxConcurrentGraphQLCalls   = 6
	singleGraphQLCallTimeout    = 15 * time.Second
	rejectedAuthTTL             = 10 * time.Minute
	maxRejectedAuthEntries      = 2048
	maxPRCacheEntries           = 2048
	openPRCacheTTL              = 60 * time.Second
	closedPRCacheTTL            = 10 * time.Minute
	notFoundPRCacheTTL          = 30 * time.Second
	failedPRCacheTTL            = 15 * time.Second
	defaultGraphQLRateLimitWait = 60 * time.Second
	minBackoffWait              = 1 * time.Second
	maxBackoffWait              = 15 * time.Minute
)

// hostGraphQLHTTPFunc performs a single GraphQL HTTP POST for a host (@0x14a0dfcf8).
type hostGraphQLHTTPFunc func(ctx context.Context, cfg HostConfig, token string, payload []byte) (int, http.Header, []byte, error)

// backoffKey indexes per-(host, token fingerprint) rate-limit and rejected-auth state (@0x14a1575a0, size=32).
type backoffKey struct {
	host        string
	fingerprint string
}

// rejectedAuthEntry stores a cached rejected-auth error and its expiry (@0x14a157750, size=32).
type rejectedAuthEntry struct {
	err       *PullRequestError
	expiresAt time.Time
}

// prCacheKey indexes cached PullRequestStatus entries by token fingerprint and canonical ref (@0x14a1576c0, size=72).
type prCacheKey struct {
	fingerprint string
	ref         PullRequestRef
}

// prCacheEntry stores a cached PullRequestStatus and its expiry (@0x14a157630, size=192).
type prCacheEntry struct {
	status    PullRequestStatus
	expiresAt time.Time
}

// hostBatch groups deduplicated pull request refs belonging to a single host (@0x14a383168, size=168).
type hostBatch struct {
	cfg            HostConfig
	uniqueRefs     []PullRequestRef
	indicesByPRKey map[PullRequestRef][]int
}

// driver coordinates GitHub GraphQL pull request fetching, caching, concurrency,
// authentication retries, and rate-limit backoff (@0x14a7fe2a8, size=80).
type driver struct {
	creds        *credentialManager
	httpDo       hostGraphQLHTTPFunc
	now          func() time.Time
	sem          chan struct{}
	prSF         singleflight.Group
	mu           sync.Mutex
	prCache      map[prCacheKey]prCacheEntry
	backoffUntil map[backoffKey]time.Time
	rejectedAuth map[backoffKey]rejectedAuthEntry
}

// newDriver constructs a driver with production defaults.
// Inlined into githubdriver.init (@0x1438a34e0); folds closure newDriver.func1 (@0x1438ae7c0, size=128).
func newDriver() *driver {
	d := &driver{
		httpDo:       doHostGraphQLHTTP,
		now:          time.Now,
		sem:          make(chan struct{}, maxConcurrentGraphQLCalls),
		prCache:      make(map[prCacheKey]prCacheEntry),
		backoffUntil: make(map[backoffKey]time.Time),
		rejectedAuth: make(map[backoffKey]rejectedAuthEntry),
	}
	d.creds = &credentialManager{
		cache: make(map[sourceCacheKey]cachedSourceResult),
		now:   d.now,
		isRejected: func(host, fingerprint string) bool {
			return d.rejectedAuthError(host, fingerprint) != nil
		},
	}
	return d
}

func clonePRError(err *PullRequestError) *PullRequestError {
	if err == nil {
		return nil
	}
	cp := *err
	return &cp
}

func clonePRStatus(st PullRequestStatus) PullRequestStatus {
	st.Error = clonePRError(st.Error)
	return st
}

func authRejectedError(cfg HostConfig, source CredentialSource) *PullRequestError {
	msg := cfg.AuthRejectedMessage
	if msg == "" {
		msg = fmt.Sprintf("GitHub authentication failed for %s.", cfg.Host)
	}
	return &PullRequestError{
		Code:    ErrorCodeNotSignedIn,
		Message: msg,
		Remedy:  authFailureRemedy(cfg, source),
	}
}

func prCacheTTL(st PullRequestStatus) time.Duration {
	if st.Error != nil {
		switch st.Error.Code {
		case ErrorCodeNotFound:
			return notFoundPRCacheTTL
		case ErrorCodeFailed:
			return failedPRCacheTTL
		default:
			return 0
		}
	}
	switch st.State {
	case PullRequestStateOpen, PullRequestStateDraft:
		return openPRCacheTTL
	case PullRequestStateMerged, PullRequestStateClosed:
		return closedPRCacheTTL
	default:
		return openPRCacheTTL
	}
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.FetchPullRequests @0x1438a58a0 pclntab_size=128 conf=high
func FetchPullRequests(ctx context.Context, refs []PullRequestRef) ([]PullRequestStatus, error) {
	return defaultDriver.fetchPullRequests(ctx, refs)
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.(*driver).fetchPullRequests @0x1438a5920 pclntab_size=3968 conf=high
// Folded closure: (*driver).fetchPullRequests.func1 @0x1438aeec0 pclntab_size=1728
func (d *driver) fetchPullRequests(ctx context.Context, refs []PullRequestRef) ([]PullRequestStatus, error) {
	if err := ctx.Err(); err != nil {
		return nil, err
	}
	if len(refs) == 0 {
		return nil, nil
	}
	if len(refs) > maxRefsPerFetch {
		refs = refs[:maxRefsPerFetch]
	}

	results := make([]PullRequestStatus, len(refs))
	normalizedRefs := make([]PullRequestRef, len(refs))
	batches := make(map[string]*hostBatch)

	for i, ref := range refs {
		normRef, valErr := validateRef(ref)
		normalizedRefs[i] = normRef
		if valErr != nil {
			results[i] = PullRequestStatus{
				Ref:   normRef,
				Error: valErr,
			}
			continue
		}
		cfg, ok := lookupHostConfig(normRef.Host)
		if !ok {
			results[i] = PullRequestStatus{
				Ref: normRef,
				Error: &PullRequestError{
					Code:    ErrorCodeUnsupported,
					Message: fmt.Sprintf("GitHub host %s is not supported in this build.", normRef.Host),
				},
			}
			continue
		}
		batch := batches[normRef.Host]
		if batch == nil {
			batch = &hostBatch{
				cfg:            cfg,
				indicesByPRKey: make(map[PullRequestRef][]int),
			}
			batches[normRef.Host] = batch
		}
		key := normRef.CanonicalKey()
		if _, exists := batch.indicesByPRKey[key]; !exists {
			batch.uniqueRefs = append(batch.uniqueRefs, normRef)
		}
		batch.indicesByPRKey[key] = append(batch.indicesByPRKey[key], i)
	}

	var resultsMu sync.Mutex
	eg, egCtx := errgroup.WithContext(ctx)
	for _, batch := range batches {
		batch := batch
		eg.Go(func() error {
			hostResults, err := d.fetchHostPullRequests(egCtx, batch.cfg, batch.uniqueRefs)
			if err != nil {
				return err
			}
			resultsMu.Lock()
			for key, indices := range batch.indicesByPRKey {
				st := hostResults[key]
				for _, idx := range indices {
					cp := clonePRStatus(st)
					cp.Ref = normalizedRefs[idx]
					results[idx] = cp
				}
			}
			resultsMu.Unlock()
			return nil
		})
	}
	if err := eg.Wait(); err != nil {
		return nil, err
	}
	return results, nil
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.(*driver).resolveHostCredential @0x1438a68a0 pclntab_size=896 conf=high
func (d *driver) resolveHostCredential(ctx context.Context, cfg HostConfig) (resolvedCredential, bool, *PullRequestError, error) {
	cred, fromCache, prErr, err := d.creds.resolve(ctx, cfg)
	if err != nil || prErr != nil {
		return resolvedCredential{}, fromCache, prErr, err
	}
	if rejErr := d.rejectedAuthError(cfg.Host, cred.fingerprint); rejErr != nil {
		d.creds.capTTL(cfg.Host, credentialShortCacheTTL)
		return resolvedCredential{}, fromCache, sourceAdjustedAuthError(cfg, cred.source, rejErr), nil
	}
	return cred, fromCache, nil, nil
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.(*driver).fetchHostPullRequests @0x1438a6c20 pclntab_size=4064 conf=high
// Folded closure: (*driver).fetchHostPullRequests.func1 @0x1438af580 pclntab_size=448
func (d *driver) fetchHostPullRequests(ctx context.Context, cfg HostConfig, refs []PullRequestRef) (map[PullRequestRef]PullRequestStatus, error) {
	results := make(map[PullRequestRef]PullRequestStatus, len(refs))

	cred, fromCache, prErr, err := d.resolveHostCredential(ctx, cfg)
	if err != nil {
		return nil, err
	}
	if prErr != nil {
		for _, ref := range refs {
			results[ref.CanonicalKey()] = PullRequestStatus{
				Ref:   ref,
				Error: clonePRError(prErr),
			}
		}
		return results, nil
	}

	misses := d.collectPRCacheHits(cred.fingerprint, refs, results)
	if len(misses) == 0 {
		return results, nil
	}

	if backoffErr := d.activeBackoffError(cfg.Host, cred.fingerprint); backoffErr != nil {
		for _, ref := range misses {
			results[ref.CanonicalKey()] = PullRequestStatus{
				Ref:   ref,
				Error: clonePRError(backoffErr),
			}
		}
		return results, nil
	}

	sfKey := buildPRSingleflightKey(cfg.Host, cred.fingerprint, misses)
	ch := d.prSF.DoChan(sfKey, func() (any, error) {
		return d.executePRBatchWithAuthRetry(context.WithoutCancel(ctx), cfg, cred, fromCache, misses), nil
	})

	select {
	case res := <-ch:
		if res.Err != nil {
			return nil, res.Err
		}
		fetched := res.Val.(map[PullRequestRef]PullRequestStatus)
		for k, st := range fetched {
			results[k] = clonePRStatus(st)
		}
		return results, nil
	case <-ctx.Done():
		return nil, ctx.Err()
	}
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.(*driver).executePRBatchWithAuthRetry @0x1438a7c00 pclntab_size=4640 conf=high
func (d *driver) executePRBatchWithAuthRetry(ctx context.Context, cfg HostConfig, cred resolvedCredential, credFromCache bool, refs []PullRequestRef) map[PullRequestRef]PullRequestStatus {
	out := make(map[PullRequestRef]PullRequestStatus, len(refs))

	payload, err := ghgraphqlBuildPullRequestBatchQuery(refs)
	if err != nil {
		encodeErr := &PullRequestError{
			Code:    ErrorCodeFailed,
			Message: fmt.Sprintf("Failed to encode GraphQL query for %s.", cfg.Host),
		}
		for _, ref := range refs {
			out[ref.CanonicalKey()] = PullRequestStatus{
				Ref:   ref,
				Error: clonePRError(encodeErr),
			}
		}
		return out
	}

	body, usedCred, prErr := d.doAuthenticatedGraphQL(ctx, cfg, cred, credFromCache, payload)
	if prErr != nil {
		for _, ref := range refs {
			st := PullRequestStatus{
				Ref:   ref,
				Error: clonePRError(prErr),
			}
			out[ref.CanonicalKey()] = st
			if prErr.Code == ErrorCodeFailed && d.rejectedAuthError(cfg.Host, usedCred.fingerprint) == nil {
				d.storePRCache(usedCred.fingerprint, st, failedPRCacheTTL)
			}
		}
		return out
	}

	statuses, batchErr := ghgraphqlParsePullRequestBatchResponse(cfg.Host, refs, body)
	if batchErr != nil {
		if batchErr.Code == ErrorCodeRateLimited {
			batchErr = d.recordBackoff(cfg.Host, usedCred.fingerprint, defaultGraphQLRateLimitWait)
		}
		for _, ref := range refs {
			st := PullRequestStatus{
				Ref:   ref,
				Error: clonePRError(batchErr),
			}
			out[ref.CanonicalKey()] = st
			if batchErr.Code == ErrorCodeFailed {
				d.storePRCache(usedCred.fingerprint, st, failedPRCacheTTL)
			}
		}
		return out
	}

	for _, st := range statuses {
		ttl := prCacheTTL(st)
		if ttl > 0 {
			d.storePRCache(usedCred.fingerprint, st, ttl)
		} else if st.Error != nil && st.Error.Code == ErrorCodeRateLimited {
			st.Error = d.recordBackoff(cfg.Host, usedCred.fingerprint, defaultGraphQLRateLimitWait)
		}
		out[st.Ref.CanonicalKey()] = st
	}
	return out
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.(*driver).doAuthenticatedGraphQL @0x1438a8e20 pclntab_size=4864 conf=high
func (d *driver) doAuthenticatedGraphQL(ctx context.Context, cfg HostConfig, cred resolvedCredential, credFromCache bool, payload []byte) ([]byte, resolvedCredential, *PullRequestError) {
	statusCode, header, body, prErr := d.doSingleGraphQLCall(ctx, cfg, cred.token, payload)
	if prErr != nil {
		return nil, cred, prErr
	}

	if statusCode == http.StatusUnauthorized {
		d.recordRejectedAuth(cfg.Host, cred.fingerprint, authRejectedError(cfg, cred.source))
		if credFromCache {
			d.creds.invalidate(cfg.Host)
			freshCred, _, freshPRErr, freshErr := d.creds.resolve(ctx, cfg)
			if freshErr == nil {
				if freshPRErr != nil {
					return nil, cred, freshPRErr
				}
				if freshCred.token != "" && freshCred.fingerprint != cred.fingerprint {
					if rejErr := d.rejectedAuthError(cfg.Host, freshCred.fingerprint); rejErr != nil {
						d.creds.capTTL(cfg.Host, credentialShortCacheTTL)
						return nil, freshCred, sourceAdjustedAuthError(cfg, freshCred.source, rejErr)
					}
					cred = freshCred
					statusCode, header, body, prErr = d.doSingleGraphQLCall(ctx, cfg, cred.token, payload)
					if prErr != nil {
						return nil, cred, prErr
					}
					if statusCode == http.StatusUnauthorized {
						d.recordRejectedAuth(cfg.Host, cred.fingerprint, authRejectedError(cfg, cred.source))
						d.creds.capTTL(cfg.Host, credentialShortCacheTTL)
					}
				}
			}
		} else {
			d.creds.capTTL(cfg.Host, credentialShortCacheTTL)
		}
	}

	if statusCode == http.StatusUnauthorized {
		return nil, cred, authRejectedError(cfg, cred.source)
	}
	if statusCode == http.StatusTooManyRequests || (statusCode == http.StatusForbidden && ghgraphqlIsHTTPForbiddenRateLimited(header, body)) {
		wait := ghgraphqlParseRateLimitWait(header, d.now())
		return nil, cred, d.recordBackoff(cfg.Host, cred.fingerprint, wait)
	}
	if statusCode == http.StatusForbidden {
		forbiddenErr := &PullRequestError{
			Code:    ErrorCodeFailed,
			Message: fmt.Sprintf("Access to %s was forbidden; check your GitHub token scopes.", cfg.Host),
			Remedy:  authFailureRemedy(cfg, cred.source),
		}
		d.recordRejectedAuth(cfg.Host, cred.fingerprint, forbiddenErr)
		d.creds.capTTL(cfg.Host, credentialShortCacheTTL)
		return nil, cred, forbiddenErr
	}
	if statusCode >= 300 && statusCode < 400 {
		return nil, cred, &PullRequestError{
			Code:    ErrorCodeFailed,
			Message: fmt.Sprintf("Unexpected redirect from %s GraphQL endpoint.", cfg.Host),
		}
	}
	if statusCode >= 200 && statusCode < 300 {
		return body, cred, nil
	}
	return nil, cred, &PullRequestError{
		Code:    ErrorCodeFailed,
		Message: fmt.Sprintf("GitHub API on %s returned HTTP %d.", cfg.Host, statusCode),
	}
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.(*driver).doSingleGraphQLCall @0x1438aa120 pclntab_size=2176 conf=high
// Folded closure: (*driver).doSingleGraphQLCall.func1 @0x1438af740 pclntab_size=64
func (d *driver) doSingleGraphQLCall(ctx context.Context, cfg HostConfig, token string, payload []byte) (int, http.Header, []byte, *PullRequestError) {
	callCtx, cancel := context.WithTimeout(ctx, singleGraphQLCallTimeout)
	defer cancel()

	select {
	case d.sem <- struct{}{}:
		defer func() { <-d.sem }()
	case <-callCtx.Done():
		return 0, nil, nil, &PullRequestError{
			Code:    ErrorCodeFailed,
			Message: fmt.Sprintf("Timed out waiting to query %s.", cfg.Host),
		}
	}

	statusCode, header, body, err := d.httpDo(callCtx, cfg, token, payload)
	if err != nil {
		var prErr *PullRequestError
		if errors.As(err, &prErr) {
			return 0, nil, nil, prErr
		}
		if callCtx.Err() != nil {
			return 0, nil, nil, &PullRequestError{
				Code:    ErrorCodeFailed,
				Message: fmt.Sprintf("Timed out querying %s.", cfg.Host),
			}
		}
		return 0, nil, nil, &PullRequestError{
			Code:    ErrorCodeFailed,
			Message: fmt.Sprintf("Failed to reach %s GraphQL API.", cfg.Host),
		}
	}
	return statusCode, header, body, nil
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.sourceAdjustedAuthError @0x1438aa9a0 pclntab_size=352 conf=high
func sourceAdjustedAuthError(cfg HostConfig, source CredentialSource, err *PullRequestError) *PullRequestError {
	if err == nil {
		return nil
	}
	cp := clonePRError(err)
	cp.Remedy = authFailureRemedy(cfg, source)
	return cp
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.(*driver).rejectedAuthError @0x1438aab00 pclntab_size=672 conf=high
func (d *driver) rejectedAuthError(host, fingerprint string) *PullRequestError {
	if fingerprint == "" {
		return nil
	}
	key := backoffKey{
		host:        ghgraphqlNormalizeHost(host),
		fingerprint: fingerprint,
	}
	now := d.now()
	d.mu.Lock()
	entry, ok := d.rejectedAuth[key]
	if !ok {
		d.mu.Unlock()
		return nil
	}
	if !now.Before(entry.expiresAt) {
		delete(d.rejectedAuth, key)
		d.mu.Unlock()
		return nil
	}
	d.mu.Unlock()
	return clonePRError(entry.err)
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.(*driver).recordRejectedAuth @0x1438aada0 pclntab_size=1152 conf=high
func (d *driver) recordRejectedAuth(host, fingerprint string, err *PullRequestError) {
	if fingerprint == "" || err == nil {
		return
	}
	key := backoffKey{
		host:        ghgraphqlNormalizeHost(host),
		fingerprint: fingerprint,
	}
	now := d.now()
	d.mu.Lock()
	if len(d.rejectedAuth) >= maxRejectedAuthEntries {
		for k, entry := range d.rejectedAuth {
			if !now.Before(entry.expiresAt) {
				delete(d.rejectedAuth, k)
			}
		}
		if len(d.rejectedAuth) >= maxRejectedAuthEntries {
			for k := range d.rejectedAuth {
				delete(d.rejectedAuth, k)
				break
			}
		}
	}
	d.rejectedAuth[key] = rejectedAuthEntry{
		err:       clonePRError(err),
		expiresAt: now.Add(rejectedAuthTTL),
	}
	d.mu.Unlock()
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.(*driver).activeBackoffError @0x1438ab220 pclntab_size=992 conf=high
func (d *driver) activeBackoffError(host, fingerprint string) *PullRequestError {
	key := backoffKey{
		host:        ghgraphqlNormalizeHost(host),
		fingerprint: fingerprint,
	}
	now := d.now()
	d.mu.Lock()
	until, ok := d.backoffUntil[key]
	if !ok {
		d.mu.Unlock()
		return nil
	}
	if !now.Before(until) {
		delete(d.backoffUntil, key)
		d.mu.Unlock()
		return nil
	}
	d.mu.Unlock()

	retryAfter := int32(math.Ceil(until.Sub(now).Seconds()))
	if retryAfter < 1 {
		retryAfter = 1
	}
	return &PullRequestError{
		Code:              ErrorCodeRateLimited,
		Message:           fmt.Sprintf("GitHub API rate limit active for %s; retry in %ds.", host, retryAfter),
		RetryAfterSeconds: retryAfter,
	}
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.(*driver).recordBackoff @0x1438ab600 pclntab_size=1152 conf=high
func (d *driver) recordBackoff(host, fingerprint string, wait time.Duration) *PullRequestError {
	if wait < minBackoffWait {
		wait = minBackoffWait
	}
	if wait > maxBackoffWait {
		wait = maxBackoffWait
	}
	normHost := ghgraphqlNormalizeHost(host)
	key := backoffKey{
		host:        normHost,
		fingerprint: fingerprint,
	}
	now := d.now()
	until := now.Add(wait)
	d.mu.Lock()
	if existing, ok := d.backoffUntil[key]; ok && existing.After(until) {
		until = existing
	}
	d.backoffUntil[key] = until
	d.mu.Unlock()

	retryAfter := int32(math.Ceil(until.Sub(now).Seconds()))
	if retryAfter < 1 {
		retryAfter = 1
	}
	return &PullRequestError{
		Code:              ErrorCodeRateLimited,
		Message:           fmt.Sprintf("GitHub API rate limit exceeded on %s; retry in %ds.", normHost, retryAfter),
		RetryAfterSeconds: retryAfter,
	}
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.(*driver).collectPRCacheHits @0x1438aba80 pclntab_size=2016 conf=high
// Folded deferwrap: (*driver).collectPRCacheHits.deferwrap1 @0x1438af780 pclntab_size=64
func (d *driver) collectPRCacheHits(fingerprint string, refs []PullRequestRef, results map[PullRequestRef]PullRequestStatus) []PullRequestRef {
	now := d.now()
	var misses []PullRequestRef
	d.mu.Lock()
	defer d.mu.Unlock()
	for _, ref := range refs {
		canon := ref.CanonicalKey()
		key := prCacheKey{fingerprint: fingerprint, ref: canon}
		entry, ok := d.prCache[key]
		if ok && now.Before(entry.expiresAt) {
			results[canon] = clonePRStatus(entry.status)
			continue
		}
		if ok {
			delete(d.prCache, key)
		}
		misses = append(misses, ref)
	}
	return misses
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.(*driver).storePRCache @0x1438ac260 pclntab_size=2272 conf=high
// Folded deferwrap: (*driver).storePRCache.deferwrap1 @0x1438af7c0 pclntab_size=64
func (d *driver) storePRCache(fingerprint string, status PullRequestStatus, ttl time.Duration) {
	if ttl <= 0 {
		return
	}
	now := d.now()
	d.mu.Lock()
	defer d.mu.Unlock()
	if len(d.prCache) >= maxPRCacheEntries {
		for k, entry := range d.prCache {
			if !now.Before(entry.expiresAt) {
				delete(d.prCache, k)
			}
		}
		if len(d.prCache) >= maxPRCacheEntries {
			var oldestKey prCacheKey
			var oldestExp time.Time
			first := true
			for k, entry := range d.prCache {
				if first || entry.expiresAt.Before(oldestExp) {
					oldestKey = k
					oldestExp = entry.expiresAt
					first = false
				}
			}
			if !first {
				delete(d.prCache, oldestKey)
			}
		}
	}
	key := prCacheKey{
		fingerprint: fingerprint,
		ref:         status.Ref.CanonicalKey(),
	}
	d.prCache[key] = prCacheEntry{
		status:    clonePRStatus(status),
		expiresAt: now.Add(ttl),
	}
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.buildPRSingleflightKey @0x1438acb40 pclntab_size=1664 conf=high
// Folded closure: buildPRSingleflightKey.func1 @0x1438af800 pclntab_size=352
func buildPRSingleflightKey(host, fingerprint string, refs []PullRequestRef) string {
	canonical := make([]PullRequestRef, len(refs))
	for i, ref := range refs {
		canonical[i] = ref.CanonicalKey()
	}
	sort.Slice(canonical, func(i, j int) bool {
		if canonical[i].Owner != canonical[j].Owner {
			return canonical[i].Owner < canonical[j].Owner
		}
		if canonical[i].Repo != canonical[j].Repo {
			return canonical[i].Repo < canonical[j].Repo
		}
		return canonical[i].Number < canonical[j].Number
	})
	var b strings.Builder
	b.WriteString(ghgraphqlNormalizeHost(host))
	b.WriteByte('|')
	b.WriteString(fingerprint)
	for _, ref := range canonical {
		fmt.Fprintf(&b, "|%s/%s#%d", ref.Owner, ref.Repo, ref.Number)
	}
	return b.String()
}

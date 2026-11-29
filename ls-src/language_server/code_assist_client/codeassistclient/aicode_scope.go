package codeassistclient

import (
	"context"
	"errors"
	"net/http"
	"strings"
	"sync/atomic"
	"time"

	"lsrestored/cortex/utils"
	"lsrestored/internal/shim/log"
)

const (
	aicodeOAuthScope    = "https://www.googleapis.com/auth/aicode"
	aicodeScopeCooldown = time.Hour
)

var (
	signOutMissingAICodeScope       atomic.Bool
	aicodeScopeNow                  = time.Now
	errNoUpdatableAICodeScopeStore  = errors.New("no updatable token storage set for the AICode scope sign-out record")
)

// isAICodeInsufficientScopeError reports whether err wraps an HTTP 403 ACCESS_TOKEN_SCOPE_INSUFFICIENT error.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.isAICodeInsufficientScopeError @0x142d4ae00 pclntab_size=192 conf=high
func isAICodeInsufficientScopeError(err error) bool {
	var httpErr *utils.HTTPError
	if !errors.As(err, &httpErr) || httpErr == nil {
		return false
	}
	return httpErr.StatusCode == http.StatusForbidden &&
		strings.Contains(httpErr.Body, "ACCESS_TOKEN_SCOPE_INSUFFICIENT")
}

// markAICodeScopeMissing puts personal-consumer AICode traffic into a 1-hour CCPA fallback cooldown
// and notifies the missing-scope remediation callback once per session.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).markAICodeScopeMissing @0x142d4aec0 pclntab_size=768 conf=high
func (c *CodeAssistClient) markAICodeScopeMissing(ctx context.Context) {
	mode, err := c.AuthProvider.ResolveAuthMode(ctx)
	if err != nil || mode != "personal_consumer" {
		return
	}
	now := aicodeScopeNow()
	c.aicodeScopeMu.Lock()
	c.aicodeScopeCooldownUntil = now.Add(aicodeScopeCooldown)
	alreadyReported := c.aicodeScopeReported
	c.aicodeScopeReported = true
	var cb func(context.Context)
	if !alreadyReported {
		c.aicodeScopeMissing = true
		cb = c.onMissingAICodeScope
	}
	c.aicodeScopeMu.Unlock()

	if alreadyReported {
		return
	}
	log.Warningf("OAuth token lacks %s; routing AICode traffic to CCPA for %v", aicodeOAuthScope, aicodeScopeCooldown)
	c.runAICodeScopeCallback(context.WithoutCancel(ctx), func(cbCtx context.Context) {
		c.recordAnalyticsEvent(cbCtx, "aicode_oauth_scope_status", map[string]string{
			"has_aicode_scope":   "false",
			"detection_source":   "aicode_403",
			"remediation_action": "ccpa_cooldown",
		})
		if cb != nil {
			cb(cbCtx)
		}
	})
}

// claimAICodeScopeFallbackReport marks the scope missing and claims a single fallback report per cooldown window.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).claimAICodeScopeFallbackReport @0x142d4b1c0 pclntab_size=480 conf=high
func (c *CodeAssistClient) claimAICodeScopeFallbackReport(ctx context.Context) bool {
	c.markAICodeScopeMissing(ctx)
	now := aicodeScopeNow()
	c.aicodeScopeMu.Lock()
	defer c.aicodeScopeMu.Unlock()
	if !now.Before(c.aicodeScopeCooldownUntil) || now.Before(c.aicodeScopeFallbackReportedUntil) {
		return false
	}
	c.aicodeScopeFallbackReportedUntil = c.aicodeScopeCooldownUntil
	return true
}

// isInAICodeScopeCooldown reports whether AICode traffic is currently routed to CCPA due to missing scope.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).isInAICodeScopeCooldown @0x142d4b3a0 pclntab_size=256 conf=high
func (c *CodeAssistClient) isInAICodeScopeCooldown() bool {
	c.aicodeScopeMu.Lock()
	defer c.aicodeScopeMu.Unlock()
	return aicodeScopeNow().Before(c.aicodeScopeCooldownUntil)
}

// resetAICodeScopeState clears all AICode scope cooldown/missing flags and advances auth & credential epochs.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).resetAICodeScopeState @0x142d4b4a0 pclntab_size=384 conf=high
func (c *CodeAssistClient) resetAICodeScopeState() (uint64, uint64) {
	c.aicodeScopeMu.Lock()
	defer c.aicodeScopeMu.Unlock()
	credEpoch := c.credentialEpoch.Add(1)
	authEpoch := c.authEpoch.Add(1)
	c.aicodeScopeCooldownUntil = time.Time{}
	c.aicodeScopeFallbackReportedUntil = time.Time{}
	c.aicodeScopeReported = false
	c.aicodeScopeMissing = false
	c.aicodeLocationBlocked = false
	c.aicodeLocationAppliedSeq = c.aicodeLocationNextSeq
	c.aicodeLocationBlockSeq = c.aicodeLocationNextSeq
	c.aicodeScopeRemediationsRecorded = nil
	c.aicodeScopeSignOutAttemptedLoaded = false
	return credEpoch, authEpoch
}

// SetSignOutMissingAICodeScope enables or disables automatic one-time sign-out when the aicode scope is missing.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.SetSignOutMissingAICodeScope @0x142d4c3c0 pclntab_size=32 conf=high
func SetSignOutMissingAICodeScope(v bool) {
	signOutMissingAICodeScope.Store(v)
}

// SignOutMissingAICodeScope reports whether automatic one-time sign-out for missing aicode scope is enabled.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.SignOutMissingAICodeScope @0x142d4c3e0 pclntab_size=32 conf=high
func SignOutMissingAICodeScope() bool {
	return signOutMissingAICodeScope.Load()
}

// SetOnMissingAICodeScope registers a callback triggered when a missing aicode OAuth scope is detected.
// If the scope was already detected missing earlier in this session, the callback fires immediately.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).SetOnMissingAICodeScope @0x142d4c400 pclntab_size=256 conf=high
func (c *CodeAssistClient) SetOnMissingAICodeScope(cb func(context.Context)) {
	c.aicodeScopeMu.Lock()
	c.onMissingAICodeScope = cb
	alreadyMissing := c.aicodeScopeMissing
	c.aicodeScopeMu.Unlock()
	if alreadyMissing {
		c.runAICodeScopeCallback(context.Background(), cb)
	}
}

// TriggerMissingAICodeScopeCheck invokes the registered missing-scope callback if missing scope was detected.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).TriggerMissingAICodeScopeCheck @0x142d4c500 pclntab_size=320 conf=high
func (c *CodeAssistClient) TriggerMissingAICodeScopeCheck(ctx context.Context) {
	c.aicodeScopeMu.Lock()
	cb := c.onMissingAICodeScope
	missing := c.aicodeScopeMissing
	c.aicodeScopeMu.Unlock()
	if !missing {
		return
	}
	c.runAICodeScopeCallback(context.WithoutCancel(ctx), cb)
}

// runAICodeScopeCallback executes cb asynchronously tracked by aicodeScopeCallbacks.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).runAICodeScopeCallback @0x142d4c640 pclntab_size=256 conf=high
func (c *CodeAssistClient) runAICodeScopeCallback(ctx context.Context, cb func(context.Context)) {
	if cb == nil {
		return
	}
	c.aicodeScopeCallbacks.Add(1)
	go func() {
		defer c.aicodeScopeCallbacks.Done()
		cb(ctx)
	}()
}

// AwaitAICodeScopeCallbacks blocks until all pending missing-scope callbacks finish.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).AwaitAICodeScopeCallbacks @0x142d4c740 pclntab_size=64 conf=high
func (c *CodeAssistClient) AwaitAICodeScopeCallbacks() {
	c.aicodeScopeCallbacks.Wait()
}

// SetAICodeScopeTokenStorage configures the TokenStorage used to persist AICodeScopeSignOutAttemptedAt.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).SetAICodeScopeTokenStorage @0x142d4c780 pclntab_size=320 conf=high
func (c *CodeAssistClient) SetAICodeScopeTokenStorage(storage TokenStorage) {
	c.aicodeScopeMu.Lock()
	defer c.aicodeScopeMu.Unlock()
	if c.aicodeScopeTokenStorage == storage {
		return
	}
	c.aicodeScopeTokenStorage = storage
	c.aicodeScopeSignOutAttempted = false
	c.aicodeScopeSignOutAttemptedLoaded = false
}

// IsAICodeScopeMissing reports whether the current session detected a missing aicode OAuth scope.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).IsAICodeScopeMissing @0x142d4c8c0 pclntab_size=192 conf=high
func (c *CodeAssistClient) IsAICodeScopeMissing() bool {
	c.aicodeScopeMu.Lock()
	defer c.aicodeScopeMu.Unlock()
	return c.aicodeScopeMissing
}

// RecordAICodeScopeRemediationEvent records an analytics event for a remediation action once per action key.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).RecordAICodeScopeRemediationEvent @0x142d4c980 pclntab_size=640 conf=high
func (c *CodeAssistClient) RecordAICodeScopeRemediationEvent(ctx context.Context, action string) {
	c.aicodeScopeMu.Lock()
	if c.aicodeScopeRemediationsRecorded == nil {
		c.aicodeScopeRemediationsRecorded = make(map[string]bool)
	}
	already := c.aicodeScopeRemediationsRecorded[action]
	c.aicodeScopeRemediationsRecorded[action] = true
	c.aicodeScopeMu.Unlock()
	if already {
		return
	}
	c.recordAnalyticsEvent(ctx, "aicode_oauth_scope_status", map[string]string{
		"has_aicode_scope":   "false",
		"detection_source":   "aicode_403",
		"remediation_action": action,
	})
}

// recordAICodeScopeReSignIn records a "re_signed_in" analytics event asynchronously if missing scope was active.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).recordAICodeScopeReSignIn @0x142d4cc00 pclntab_size=448 conf=high
func (c *CodeAssistClient) recordAICodeScopeReSignIn() {
	c.aicodeScopeMu.Lock()
	shouldRecord := c.aicodeScopeMissing && !c.aicodeScopeRemediationsRecorded["re_signed_in"]
	if shouldRecord {
		if c.aicodeScopeRemediationsRecorded == nil {
			c.aicodeScopeRemediationsRecorded = make(map[string]bool)
		}
		c.aicodeScopeRemediationsRecorded["re_signed_in"] = true
	}
	c.aicodeScopeMu.Unlock()
	if !shouldRecord {
		return
	}
	c.runAICodeScopeCallback(context.Background(), func(ctx context.Context) {
		c.recordAnalyticsEvent(ctx, "aicode_oauth_scope_status", map[string]string{
			"has_aicode_scope":   "false",
			"detection_source":   "aicode_403",
			"remediation_action": "re_signed_in",
		})
	})
}

// HasAttemptedAICodeScopeSignOut reports whether one-time automatic sign-out for missing aicode scope
// has already been attempted (checked in memory and lazily loaded from StoredToken.AICodeScopeSignOutAttemptedAt).
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).HasAttemptedAICodeScopeSignOut @0x142d4cdc0 pclntab_size=448 conf=high
func (c *CodeAssistClient) HasAttemptedAICodeScopeSignOut() bool {
	c.aicodeScopeMu.Lock()
	storage := c.aicodeScopeTokenStorage
	attempted := c.aicodeScopeSignOutAttempted
	loaded := c.aicodeScopeSignOutAttemptedLoaded
	missing := c.aicodeScopeMissing
	c.aicodeScopeMu.Unlock()

	if attempted {
		return true
	}
	if !missing || loaded || storage == nil {
		return false
	}
	stored, err := storage.LoadStoredToken()
	if err != nil {
		return false
	}
	hasTimestamp := stored != nil && stored.AICodeScopeSignOutAttemptedAt != 0
	c.aicodeScopeMu.Lock()
	c.aicodeScopeSignOutAttemptedLoaded = true
	if hasTimestamp {
		c.aicodeScopeSignOutAttempted = true
	}
	c.aicodeScopeMu.Unlock()
	return hasTimestamp
}

// MarkAICodeScopeSignOutAttempted persists the Unix timestamp of the one-time sign-out attempt into StoredToken.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).MarkAICodeScopeSignOutAttempted @0x142d4cf80 pclntab_size=544 conf=high
func (c *CodeAssistClient) MarkAICodeScopeSignOutAttempted() error {
	c.aicodeScopeMu.Lock()
	storage := c.aicodeScopeTokenStorage
	c.aicodeScopeMu.Unlock()

	updater, ok := storage.(StoredTokenUpdater)
	if !ok {
		return errNoUpdatableAICodeScopeStore
	}
	nowUnix := aicodeScopeNow().Unix()
	err := updater.UpdateStoredToken(func(st *StoredToken) {
		if st.AICodeScopeSignOutAttemptedAt == 0 {
			st.AICodeScopeSignOutAttemptedAt = nowUnix
		}
	})
	c.aicodeScopeMu.Lock()
	c.aicodeScopeSignOutAttempted = true
	c.aicodeScopeSignOutAttemptedLoaded = true
	c.aicodeScopeMissing = false
	c.aicodeScopeMu.Unlock()
	return err
}

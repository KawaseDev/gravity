package codeassistclient

import (
	"context"
	"sync/atomic"
	"time"

	"golang.org/x/sync/singleflight"

	"lsrestored/cortex/utils/authstore"
)

// package-level atomic flag cleared in ClearCaches (@0x14c8d4be8).
var clearedOnSignOutFlag atomic.Bool

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*aicodeConfigCache).Clear @0x142d3d980 pclntab_size=256 conf=high
func (c *aicodeConfigCache) Clear() {
	if c == nil {
		return
	}
	c.mu.Lock()
	c.cached = nil
	c.group = &singleflight.Group{}
	if c.currentEpoch != nil {
		c.groupEpoch = c.currentEpoch()
	}
	c.mu.Unlock()
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*vertex3PProbeCache).Clear @0x142dafe20 pclntab_size=192 conf=high
// deferwrap1 folded inline.
func (c *vertex3PProbeCache) Clear() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.gen++
	clear(c.entries)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*gcpProjectDiscoveryCache).Clear @0x142d71600 pclntab_size=256 conf=high
// deferwrap1 folded inline.
func (c *gcpProjectDiscoveryCache) Clear() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.gen++
	c.credKey = ""
	clear(c.pages)
	c.expiresAt = time.Time{}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).resetBundleDirDeniedState @0x142dab2e0 pclntab_size=224 conf=high
func (c *CodeAssistClient) resetBundleDirDeniedState() {
	c.bundleDirDeniedMu.Lock()
	c.bundleDirDeniedUntil = time.Time{}
	c.bundleDirDeniedErr = nil
	c.bundleDirDeniedMu.Unlock()
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).recordAnalyticsEvent @0x142d68be0 pclntab_size=320 conf=high
func (c *CodeAssistClient) recordAnalyticsEvent(ctx context.Context, eventName string, attributes map[string]string) {
	c.analyticsEventRecorderMu.RLock()
	recorder := c.analyticsEventRecorder
	c.analyticsEventRecorderMu.RUnlock()
	if recorder != nil {
		recorder(ctx, eventName, attributes)
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).onTokenChangedAtEpoch @0x142d676e0 pclntab_size=96 conf=high
func (c *CodeAssistClient) onTokenChangedAtEpoch() (uint64, uint64) {
	credEpoch, authEpoch := c.tokenChangedAtEpoch()
	c.resetCaches(false)
	return credEpoch, authEpoch
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).onTokenChanged-fm @0x142dca420 pclntab_size=64 conf=high
func (c *CodeAssistClient) onTokenChanged() {
	c.onTokenChangedAtEpoch()
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).TokenChanged @0x142d67740 pclntab_size=64 conf=high
func (c *CodeAssistClient) TokenChanged() {
	c.tokenChangedAtEpoch()
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).tokenChangedAtEpoch @0x142d677a0 pclntab_size=384 conf=high
func (c *CodeAssistClient) tokenChangedAtEpoch() (uint64, uint64) {
	c.recordAICodeScopeReSignIn()
	credEpoch, authEpoch := c.resetAICodeScopeState()
	c.aicodeConfigCache.Clear()
	c.resetBundleDirDeniedState()

	c.telemetryMu.Lock()
	c.authGen++
	c.backendUserSettings = nil
	c.telemetryDisabledPersisted = false
	c.telemetryPersistDone = nil
	c.telemetryMu.Unlock()

	c.gcpProjectCache.Clear()
	c.lastPureCCPALoad.Store(nil)
	c.shadowCallAICodeFetchLicenses.Store(false)
	c.useAICodeFetchLicenses.Store(false)
	c.lastPureCCPAModels.Store(nil)
	c.shadowModelsDiffEnabled.Store(false)
	return credEpoch, authEpoch
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).resetCaches @0x142d67960 pclntab_size=384 conf=high
func (c *CodeAssistClient) resetCaches(bumpAuthEpoch bool) {
	if bumpAuthEpoch {
		c.authEpoch.Add(1)
	}
	c.aicodeConfigCache.Clear()
	c.lastPureCCPALoad.Store(nil)
	c.lastPureCCPAModels.Store(nil)
	c.vertex3PProbeCache.Clear()
	c.gcpProjectCache.Clear()
	if c.remoteAgentModelsCache != nil {
		c.remoteAgentModelsCache.Clear()
	}
	c.userInfoCache.ClearAndRefresh()
	c.availableModelsCache.ClearAndRefresh()
	c.peopleInfoCache.ClearAndRefresh()
	c.signedOut.Store(false)
	c.loadCodeAssistResponseCache.ClearAndRefresh()
	c.fetchAdminControlsCache.ClearAndRefresh()
	c.fetchBAICAdminControlsCache.ClearAndRefresh()
	c.retrieveUserQuotaSummaryCache.ClearAndRefresh()
}

// ResetCaches clears all caches, triggers refreshes, and bumps authEpoch.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).ResetCaches @0x142d67920 pclntab_size=64 conf=high
func (c *CodeAssistClient) ResetCaches() {
	c.resetCaches(true)
}

// ClearCaches clears all cached user/model/license/admin/quota state on sign-out without
// triggering background refreshes.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).ClearCaches @0x142d67ae0 pclntab_size=576 conf=high
func (c *CodeAssistClient) ClearCaches() {
	c.resetAICodeScopeState()
	c.aicodeConfigCache.Clear()
	c.closeVoiceConn()

	c.telemetryMu.Lock()
	c.authGen++
	c.backendUserSettings = nil
	c.telemetryDisabledPersisted = false
	c.telemetryPersistDone = nil
	c.signedOut.Store(true)
	c.telemetryMu.Unlock()

	c.resetBundleDirDeniedState()
	clearedOnSignOutFlag.Store(false)

	c.userInfoCache.Clear()
	c.availableModelsCache.Clear()
	c.peopleInfoCache.Clear()
	c.loadCodeAssistResponseCache.Clear()
	c.fetchAdminControlsCache.Clear()
	c.fetchBAICAdminControlsCache.Clear()
	c.retrieveUserQuotaSummaryCache.Clear()

	authstore.ClearSavedScope()

	if c.remoteAgentModelsCache != nil {
		c.remoteAgentModelsCache.Clear()
	}
	c.gcpProjectCache.Clear()
	c.lastPureCCPALoad.Store(nil)
	c.shadowCallAICodeFetchLicenses.Store(false)
	c.useAICodeFetchLicenses.Store(false)
	c.aicodeHandoffDone.Store(false)

	if c.baicTelemetry.initialized.Load() && c.baicTelemetry.tracker != nil {
		c.baicTelemetry.tracker.clear()
	}
	c.lastPureCCPAModels.Store(nil)
	c.shadowModelsDiffEnabled.Store(false)
}

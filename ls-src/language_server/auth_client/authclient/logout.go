package authclient

import (
	"context"

	"lsrestored/internal/shim/log"
)

// Logout cancels any in-flight login, discards an uncommitted candidate token if present without an
// active login, or otherwise ends the active authenticated session and removes stored credentials.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).Logout @0x14321b120 pclntab_size=224 conf=high
func (c *AuthClient) Logout(ctx context.Context) error {
	wasInFlight := c.isLoginInFlight()
	c.CancelLogin(ctx)
	if !wasInFlight && c.getUncommittedCandidateTokenKey() != "" {
		c.discardUncommittedCandidateToken(ctx)
		return nil
	}
	c.endSession(ctx, "logout_requested", "logout_rpc", nil)
	return nil
}

// endSession clears all in-memory auth state, caches, and persisted credentials while recording
// session-end telemetry.
// Folded deferwrap: (*AuthClient).endSession.deferwrap1 @0x1432298c0 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).endSession @0x14321b200 pclntab_size=800 conf=high
func (c *AuthClient) endSession(ctx context.Context, reason, stage string, causeErr error) {
	c.storageSyncMu.Lock()
	defer c.storageSyncMu.Unlock()

	c.recordSessionEnd(ctx, reason, stage, causeErr)
	c.authMutationSeq.Add(1)
	c.discardStartupAuthResult()
	c.setLastSyncedTokenKey("")
	c.getAuthStatusCache().Clear()

	c.authProvider.SetTokenInfo(nil)
	c.authProvider.SetWIFProvider("")
	c.clearADCSession()
	c.clearInMemoryEnterpriseMetadata()
	if c.codeAssistClient != nil {
		c.codeAssistClient.ClearCaches()
	}

	if c.tokenStorage != nil {
		if err := c.tokenStorage.RemoveToken(); err != nil {
			log.WarningContextf(ctx, "Failed to remove token from keyring: %v", err)
		}
	}
}

// evictInMemoryAuth clears in-memory auth state and caches without removing credentials from
// persistent storage (used when storage already lost/changed the token externally).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).evictInMemoryAuth @0x14321aea0 pclntab_size=384 conf=high
func (c *AuthClient) evictInMemoryAuth(ctx context.Context, reason, stage string) {
	c.recordSessionEnd(ctx, reason, stage, nil)
	c.authMutationSeq.Add(1)
	c.discardStartupAuthResult()
	c.setLastSyncedTokenKey("")
	c.getAuthStatusCache().Clear()

	c.authProvider.SetTokenInfo(nil)
	c.authProvider.SetWIFProvider("")
	c.clearADCSession()
	c.clearInMemoryEnterpriseMetadata()
	if c.codeAssistClient != nil {
		c.codeAssistClient.ClearCaches()
	}
}

// clearInMemoryEnterpriseMetadata resets cached project, location, and user tier on authProvider.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).clearInMemoryEnterpriseMetadata @0x14321b020 pclntab_size=128 conf=high
func (c *AuthClient) clearInMemoryEnterpriseMetadata() {
	c.authProvider.SetProjectID("")
	c.authProvider.SetLocation("")
	c.authProvider.SetUserTier("", "")
}

// clearEnterpriseMetadata clears persisted project/region and user tier metadata in tokenStorage.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).clearEnterpriseMetadata @0x14321b0a0 pclntab_size=128 conf=high
func (c *AuthClient) clearEnterpriseMetadata() {
	if c.tokenStorage == nil {
		return
	}
	_ = c.tokenStorage.SaveProjectAndRegion("", "")
	_ = c.tokenStorage.SaveUserTier("", "")
}

// handleLicenseInvalidated responds to server-side enterprise license invalidation by clearing
// cached auth status and persisted enterprise metadata when no active project/tier remains.
// Folded deferwrap: (*AuthClient).handleLicenseInvalidated.deferwrap1 @0x143229980 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).handleLicenseInvalidated @0x14321c500 pclntab_size=384 conf=high
func (c *AuthClient) handleLicenseInvalidated(ctx context.Context) {
	c.storageSyncMu.Lock()
	defer c.storageSyncMu.Unlock()

	tier, _ := c.authProvider.GetUserTier()
	if tier != "" {
		return
	}
	if proj, _ := c.authProvider.GetCAICProject(ctx); proj != "" {
		return
	}
	c.discardStartupAuthResult()
	c.getAuthStatusCache().Clear()
	if c.tokenStorage != nil && c.getUncommittedCandidateTokenKey() == "" {
		c.clearEnterpriseMetadata()
	}
}

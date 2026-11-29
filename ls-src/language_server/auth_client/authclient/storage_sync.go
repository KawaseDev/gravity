package authclient

import (
	"context"
	"strings"

	"golang.org/x/oauth2"
	"google.golang.org/protobuf/types/known/timestamppb"

	"lsrestored/admin_controls/admincontrols"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/code_assist_client/codeassistclient"
)

// getWriterID returns this AuthClient's lazily generated process-unique writer identifier used
// to coordinate refreshed token writes across concurrent processes.
// Folded deferwrap: (*AuthClient).getWriterID.deferwrap1 @0x143229640 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).getWriterID @0x143217fe0 pclntab_size=256 conf=high
func (c *AuthClient) getWriterID() string {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.writerID == "" {
		c.writerID = generateState()
	}
	return c.writerID
}

// applyStoredToken applies an externally updated StoredToken into memory, resetting caches if
// admitted by admin policy, and returns whether it was applied.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).applyStoredToken @0x1432180e0 pclntab_size=320 conf=high
func (c *AuthClient) applyStoredToken(ctx context.Context, stored *codeassistclient.StoredToken) bool {
	if !c.hydrateStoredToken(ctx, stored) {
		return false
	}
	c.authMutationSeq.Add(1)
	c.discardStartupAuthResult()
	c.setUncommittedCandidateTokenKey("")
	c.getAuthStatusCache().Clear()
	if c.codeAssistClient != nil {
		c.codeAssistClient.ResetCaches(true)
	}
	return true
}

// normalizeStoredToken verifies whether stored is admitted by adminSettings and returns its
// clamped SessionSelection, admission bool, and rejection reason.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).normalizeStoredToken @0x143218220 pclntab_size=704 conf=high
func (c *AuthClient) normalizeStoredToken(stored *codeassistclient.StoredToken) (admincontrols.SessionSelection, bool, string) {
	if stored == nil || stored.Token == nil {
		return admincontrols.SessionSelection{}, false, "no stored token"
	}
	isBusiness := stored.AuthMethod == "gcp"
	if ok, reason := c.adminSettings.AdmitSession(isBusiness, stored.WIFProvider); !ok {
		return admincontrols.SessionSelection{}, false, reason
	}
	if isBusiness {
		clamped := c.adminSettings.ClampSession(admincontrols.SessionSelection{
			WIFProvider:     stored.WIFProvider,
			ProjectID:       stored.ProjectID,
			Location:        stored.Region,
			UserTier:        stored.UserTier,
			TierDisplayName: stored.TierDisplayName,
		})
		return clamped, true, ""
	}
	return admincontrols.SessionSelection{
		WIFProvider: stored.WIFProvider,
	}, true, ""
}

// ignoreRejectedStoredToken logs that a stored token violates the active admin policy, preserves
// SavedWIFProvider if present, and records the storage key so we don't repeatedly retry it.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).ignoreRejectedStoredToken @0x1432184e0 pclntab_size=512 conf=high
func (c *AuthClient) ignoreRejectedStoredToken(ctx context.Context, stored *codeassistclient.StoredToken, reason string) {
	log.WarningContextf(ctx, "Ignoring stored token because %s", reason)
	if stored != nil {
		if savedWIF := stored.SavedWIFProvider; savedWIF != "" {
			c.authProvider.SetSavedWIFProvider(savedWIF)
		} else if stored.WIFProvider != "" {
			c.authProvider.SetSavedWIFProvider(stored.WIFProvider)
		}
		if stored.Token != nil {
			c.setLastSyncedStorageKey(tokenKeyFromOAuth2(stored.Token))
		}
	}
}

// getLastSyncedTokenKey returns lastSyncedTokenKey if it belongs to the active tokenStorage.
// Folded deferwrap: (*AuthClient).getLastSyncedTokenKey.deferwrap1 @0x143229680 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).getLastSyncedTokenKey @0x143218e80 pclntab_size=288 conf=high
func (c *AuthClient) getLastSyncedTokenKey() string {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.lastSyncedStorage != c.tokenStorage {
		return ""
	}
	return c.lastSyncedTokenKey
}

// getLastSyncedStorageKey returns lastSyncedStorageKey if it belongs to the active tokenStorage.
// Folded deferwrap: (*AuthClient).getLastSyncedStorageKey.deferwrap1 @0x1432296c0 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).getLastSyncedStorageKey @0x143218fa0 pclntab_size=320 conf=high
func (c *AuthClient) getLastSyncedStorageKey() string {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.lastSyncedStorage != c.tokenStorage {
		return ""
	}
	return c.lastSyncedStorageKey
}

// setLastSyncedTokenKey sets both lastSyncedTokenKey and lastSyncedStorageKey for the current storage.
// Folded deferwrap: (*AuthClient).setLastSyncedTokenKey.deferwrap1 @0x143229700 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).setLastSyncedTokenKey @0x1432190e0 pclntab_size=352 conf=high
func (c *AuthClient) setLastSyncedTokenKey(key string) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.lastSyncedTokenKey = key
	c.lastSyncedStorageKey = key
	c.lastSyncedStorage = c.tokenStorage
}

// setLastSyncedStorageKey updates only lastSyncedStorageKey for the current storage.
// Folded deferwrap: (*AuthClient).setLastSyncedStorageKey.deferwrap1 @0x143229740 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).setLastSyncedStorageKey @0x143219240 pclntab_size=320 conf=high
func (c *AuthClient) setLastSyncedStorageKey(key string) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.lastSyncedStorageKey = key
	c.lastSyncedStorage = c.tokenStorage
}

// setLastSyncedInMemoryTokenKey updates only lastSyncedTokenKey for the current storage.
// Folded deferwrap: (*AuthClient).setLastSyncedInMemoryTokenKey.deferwrap1 @0x143229780 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).setLastSyncedInMemoryTokenKey @0x143219380 pclntab_size=320 conf=high
func (c *AuthClient) setLastSyncedInMemoryTokenKey(key string) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.lastSyncedTokenKey = key
	c.lastSyncedStorage = c.tokenStorage
}

// hasExternalStorageChange reports whether persistent storage currently holds a different token
// key than lastSyncedStorageKey.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).hasExternalStorageChange @0x1432199c0 pclntab_size=288 conf=high
func (c *AuthClient) hasExternalStorageChange() bool {
	if c.tokenStorage == nil {
		return false
	}
	stored, err := c.tokenStorage.LoadStoredToken()
	if err != nil {
		return false
	}
	var storedKey string
	if stored != nil && stored.Token != nil {
		storedKey = tokenKeyFromOAuth2(stored.Token)
	}
	return storedKey != c.getLastSyncedStorageKey()
}

// hasStoredMetadataChanged compares stored's normalized authMethod/WIF/enterprise coordinates
// against the current in-memory authProvider state.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).hasStoredMetadataChanged @0x14321a7c0 pclntab_size=1312 conf=high
func (c *AuthClient) hasStoredMetadataChanged(ctx context.Context, stored *codeassistclient.StoredToken) bool {
	if stored == nil || stored.Token == nil {
		return false
	}
	clamped, ok, _ := c.normalizeStoredToken(stored)
	if !ok {
		return false
	}
	info := c.authProvider.OAuthTokenInfo()
	isBusiness := stored.AuthMethod == "gcp"
	if info == nil || info.GetIsGcpTos() != isBusiness {
		return true
	}
	if normalizeWIFResource(c.authProvider.GetWIFProvider()) != normalizeWIFResource(clamped.WIFProvider) {
		return true
	}
	if !isBusiness {
		curProj, _ := c.authProvider.GetCAICProject(ctx)
		curLoc, _ := c.authProvider.GetGCPLocation(ctx)
		curTier, curDisp := c.authProvider.GetUserTier()
		return curProj != "" || curLoc != "" || curTier != "" || curDisp != ""
	}
	curProj, _ := c.authProvider.GetCAICProject(ctx)
	curLoc, _ := c.authProvider.GetGCPLocation(ctx)
	curTier, curDisp := c.authProvider.GetUserTier()
	return curProj != clamped.ProjectID ||
		!strings.EqualFold(curLoc, clamped.Location) ||
		curTier != clamped.UserTier ||
		curDisp != clamped.TierDisplayName
}

// onTokenRefreshed is installed as AntigravityHubAuthProvider.OnTokenRefreshed. It coordinates
// persisting refreshed OAuth tokens to storage while respecting external logout, external token
// changes, admin policy rejections, and cross-process WriterID ownership.
// Folded artifacts:
//   - (*AuthClient).onTokenRefreshed.deferwrap1 @0x143229840 (size 64)
//   - (*AuthClient).onTokenRefreshed-fm @0x14322a6e0 (size 64)
//
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).onTokenRefreshed @0x143219ae0 pclntab_size=3296 conf=high
func (c *AuthClient) onTokenRefreshed(tok *oauth2.Token) {
	if tok == nil || tok.AccessToken == "" || c.authProvider == nil {
		return
	}

	c.storageSyncMu.Lock()
	defer c.storageSyncMu.Unlock()

	ctx := context.Background()
	current := c.authProvider.OAuthTokenInfo()
	if current == nil {
		return
	}

	currentKey := tokenKeyFromInfo(current)
	lastSynced := c.getLastSyncedTokenKey()
	matchesLastSynced := c.tokenStorage != nil && lastSynced != "" && lastSynced == currentKey

	refreshToken := tok.RefreshToken
	if refreshToken == "" {
		refreshToken = current.GetRefreshToken()
	}
	tokenType := tok.TokenType
	if tokenType == "" {
		tokenType = current.GetTokenType()
	}
	newInfo := &lspb.OAuthTokenInfo{
		AccessToken:  tok.AccessToken,
		TokenType:    tokenType,
		RefreshToken: refreshToken,
		Expiry:       timestamppb.New(tok.Expiry),
		IsGcpTos:     current.GetIsGcpTos(),
	}
	newTok := oauthTokenFromInfo(newInfo)
	newKey := tokenKeyFromInfo(newInfo)

	if matchesLastSynced {
		stored, err := c.tokenStorage.LoadStoredToken()
		if err != nil {
			log.Warningf("Skipping refreshed token save because stored token could not be verified: %v", err)
		} else if stored == nil || stored.Token == nil {
			log.V(1).Infof("Skipping refreshed token save because token was removed from storage externally")
			c.evictInMemoryAuth(ctx, "stored_token_missing", "token_refresh")
			return
		} else {
			storedKey := tokenKeyFromOAuth2(stored.Token)
			storageChanged := storedKey != c.getLastSyncedStorageKey()
			metadataChanged := c.hasStoredMetadataChanged(ctx, stored)
			if storageChanged || metadataChanged {
				if c.applyStoredToken(ctx, stored) {
					log.V(1).Infof("Skipping refreshed token save because stored token changed externally")
					return
				}
				if storageChanged {
					log.V(1).Infof("Skipping refreshed token save because storage holds a token the admin policy rejects")
				}
			} else if stored.WriterID != "" && stored.WriterID != c.getWriterID() {
				log.V(1).Infof("Skipping refreshed token save because another process is the active token writer")
			} else {
				authMethod := "consumer"
				if current.GetIsGcpTos() {
					authMethod = "gcp"
				}
				opts := []codeassistclient.SaveTokenOption{
					codeassistclient.WithWIFProvider(c.authProvider.GetWIFProvider()),
					codeassistclient.WithWriterID(c.getWriterID()),
				}
				if err := c.tokenStorage.SaveToken(newTok, authMethod, opts...); err != nil {
					log.Warningf("Failed to save refreshed token to storage: %v", err)
				} else {
					c.setLastSyncedTokenKey(newKey)
				}
			}
		}
	}

	c.discardStartupAuthResult()
	c.getAuthStatusCache().Clear()
	c.authProvider.SetTokenInfo(newInfo)

	if matchesLastSynced {
		c.setLastSyncedInMemoryTokenKey(newKey)
	} else if c.getUncommittedCandidateTokenKey() != "" {
		c.setUncommittedCandidateTokenKey(newKey)
	}
}

// syncWithStoredToken reconciles in-memory auth state with persistent tokenStorage so logins,
// logouts, license/project updates, or token refreshes performed by sibling processes propagate.
// Folded deferwrap: (*AuthClient).syncWithStoredToken.deferwrap1 @0x143229900 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).syncWithStoredToken @0x14321b6c0 pclntab_size=2592 conf=high
func (c *AuthClient) syncWithStoredToken(ctx context.Context) {
	if c.tokenStorage == nil || c.authProvider == nil || c.adminPolicyErr != nil || c.authProvider.GetAuthMethod() == "adc" {
		return
	}

	c.storageSyncMu.Lock()
	defer c.storageSyncMu.Unlock()

	if c.isLoginInFlight() {
		return
	}

	current := c.authProvider.OAuthTokenInfo()
	currentKey := tokenKeyFromInfo(current)
	lastSynced := c.getLastSyncedTokenKey()
	if currentKey != lastSynced {
		if c.getUncommittedCandidateTokenKey() == "" || !c.hasExternalStorageChange() {
			return
		}
	}

	stored, err := c.tokenStorage.LoadStoredToken()
	if err != nil {
		log.WarningContextf(ctx, "Failed to load stored token during sync: %v", err)
		c.recordStorageUnreadable(ctx, "storage_sync")
		return
	}

	if stored != nil {
		if savedWIF := stored.SavedWIFProvider; savedWIF != "" {
			c.authProvider.SetSavedWIFProvider(savedWIF)
		} else if stored.WIFProvider != "" {
			c.authProvider.SetSavedWIFProvider(stored.WIFProvider)
		}
	}

	if stored == nil || stored.Token == nil {
		if currentKey != "" {
			c.evictInMemoryAuth(ctx, "stored_token_missing", "storage_sync")
		} else {
			c.setLastSyncedTokenKey("")
		}
		return
	}

	if _, ok, reason := c.normalizeStoredToken(stored); !ok {
		if tokenKeyFromOAuth2(stored.Token) != c.getLastSyncedStorageKey() {
			c.ignoreRejectedStoredToken(ctx, stored, reason)
		}
		return
	}

	storedKey := tokenKeyFromOAuth2(stored.Token)
	if storedKey != c.getLastSyncedStorageKey() {
		c.applyStoredToken(ctx, stored)
		return
	}

	if c.hasStoredMetadataChanged(ctx, stored) {
		c.applyStoredToken(ctx, stored)
		return
	}

	if current != nil && stored.Token.AccessToken != "" && stored.Token.AccessToken != current.GetAccessToken() {
		var curExpiry = current.GetExpiry().AsTime()
		if current.GetExpiry() == nil || stored.Token.Expiry.After(curExpiry) {
			updated := &lspb.OAuthTokenInfo{
				AccessToken:  stored.Token.AccessToken,
				TokenType:    stored.Token.TokenType,
				RefreshToken: stored.Token.RefreshToken,
				Expiry:       timestamppb.New(stored.Token.Expiry),
				IsGcpTos:     current.GetIsGcpTos(),
			}
			c.authProvider.SetTokenInfo(updated)
			c.setLastSyncedTokenKey(storedKey)
		}
	}
}

// tryRestoreToken attempts to restore credentials from ADC first, falling back to tokenStorage.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).tryRestoreToken @0x143224220 pclntab_size=128 conf=high
func (c *AuthClient) tryRestoreToken(ctx context.Context) {
	if c.tryRestoreAdcToken(ctx) {
		return
	}
	c.tryRestoreStoredToken(ctx)
}

// tryRestoreStoredToken loads any saved token from tokenStorage and hydrates authProvider state.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).tryRestoreStoredToken @0x1432242a0 pclntab_size=1088 conf=high
func (c *AuthClient) tryRestoreStoredToken(ctx context.Context) {
	if c.tokenStorage == nil {
		return
	}
	stored, err := c.tokenStorage.LoadStoredToken()
	if err != nil {
		log.WarningContextf(ctx, "Failed to load saved token from storage: %v", err)
		c.recordStorageUnreadable(ctx, "startup_restore")
		return
	}
	if stored == nil {
		return
	}
	if stored.SavedWIFProvider != "" {
		c.authProvider.SetSavedWIFProvider(stored.SavedWIFProvider)
	} else if stored.WIFProvider != "" {
		c.authProvider.SetSavedWIFProvider(stored.WIFProvider)
	}
	if stored.Token == nil {
		return
	}
	c.hydrateStoredToken(ctx, stored)
}

// hydrateStoredToken validates stored against admin policy, clamps enterprise coordinates,
// persists any policy-clamped deltas back to storage, populates authProvider, and updates sync keys.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).hydrateStoredToken @0x1432246e0 pclntab_size=3584 conf=high
func (c *AuthClient) hydrateStoredToken(ctx context.Context, stored *codeassistclient.StoredToken) bool {
	clamped, ok, reason := c.normalizeStoredToken(stored)
	if !ok {
		c.ignoreRejectedStoredToken(ctx, stored, reason)
		return false
	}

	if stored.SavedWIFProvider != "" {
		c.authProvider.SetSavedWIFProvider(stored.SavedWIFProvider)
	} else if clamped.WIFProvider != "" {
		c.authProvider.SetSavedWIFProvider(clamped.WIFProvider)
	}
	c.authProvider.SetWIFProvider(clamped.WIFProvider)

	isGCP := stored.AuthMethod == "gcp"
	if isGCP && c.tokenStorage != nil {
		if clamped.ProjectID != stored.ProjectID || !strings.EqualFold(clamped.Location, stored.Region) {
			if err := c.tokenStorage.SaveProjectAndRegion(clamped.ProjectID, clamped.Location); err != nil {
				log.WarningContextf(ctx, "Failed to persist the admin policy's project and location: %v", err)
			}
		}
		if clamped.UserTier != stored.UserTier || clamped.TierDisplayName != stored.TierDisplayName {
			if err := c.tokenStorage.SaveUserTier(clamped.UserTier, clamped.TierDisplayName); err != nil {
				log.WarningContextf(ctx, "Failed to persist the admin policy's license tier: %v", err)
			}
		}
	}

	log.V(1).InfoContextf(
		ctx,
		"Restored saved token from storage: authMethod=%s projectID=%q region=%q userTier=%q wifProvider=%q",
		stored.AuthMethod,
		clamped.ProjectID,
		clamped.Location,
		clamped.UserTier,
		clamped.WIFProvider,
	)

	prevKey := tokenKeyFromInfo(c.authProvider.OAuthTokenInfo())
	storedKey := tokenKeyFromOAuth2(stored.Token)

	info := &lspb.OAuthTokenInfo{
		AccessToken:  stored.Token.AccessToken,
		TokenType:    stored.Token.TokenType,
		RefreshToken: stored.Token.RefreshToken,
		Expiry:       timestamppb.New(stored.Token.Expiry),
		IsGcpTos:     isGCP,
	}
	c.authProvider.SetTokenInfo(info)
	if storedKey != prevKey {
		c.telemetry.sessionStarted()
	}

	if isGCP {
		c.authProvider.SetProjectID(clamped.ProjectID)
		c.authProvider.SetLocation(clamped.Location)
		c.authProvider.SetUserTier(clamped.UserTier, clamped.TierDisplayName)
	} else {
		c.clearInMemoryEnterpriseMetadata()
		if stored.ProjectID != "" || stored.Region != "" || stored.UserTier != "" || stored.TierDisplayName != "" {
			c.clearEnterpriseMetadata()
		}
	}

	c.authProvider.UpdateEndpointURL(isGCP, c.isGoogleInternal, nil)
	c.setLastSyncedTokenKey(storedKey)
	return true
}

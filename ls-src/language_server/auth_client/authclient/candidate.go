package authclient

import (
	"context"
	"time"

	"golang.org/x/oauth2"

	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/code_assist_client/codeassistclient"
)

// tokenKeyFromInfo computes the canonical sync key for an OAuthTokenInfo ("r:<refresh>" or "a:<access>").
func tokenKeyFromInfo(info *lspb.OAuthTokenInfo) string {
	if info == nil {
		return ""
	}
	if rt := info.GetRefreshToken(); rt != "" {
		return "r:" + rt
	}
	if at := info.GetAccessToken(); at != "" {
		return "a:" + at
	}
	return ""
}

// tokenKeyFromOAuth2 computes the canonical sync key for an oauth2.Token ("r:<refresh>" or "a:<access>").
func tokenKeyFromOAuth2(tok *oauth2.Token) string {
	if tok == nil {
		return ""
	}
	if tok.RefreshToken != "" {
		return "r:" + tok.RefreshToken
	}
	if tok.AccessToken != "" {
		return "a:" + tok.AccessToken
	}
	return ""
}

// oauthTokenFromInfo converts an *lspb.OAuthTokenInfo into an *oauth2.Token.
func oauthTokenFromInfo(info *lspb.OAuthTokenInfo) *oauth2.Token {
	if info == nil {
		return nil
	}
	var expiry time.Time
	if ts := info.GetExpiry(); ts != nil {
		expiry = ts.AsTime()
	}
	return &oauth2.Token{
		AccessToken:  info.GetAccessToken(),
		TokenType:    info.GetTokenType(),
		RefreshToken: info.GetRefreshToken(),
		Expiry:       expiry,
	}
}

// retainsCandidateTokenForRemediation reports whether an unvalidated candidate token should remain
// staged in memory so the user can complete a remediation step (project or license selection).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.retainsCandidateTokenForRemediation @0x143212bc0 pclntab_size=256 conf=high
func retainsCandidateTokenForRemediation(res *lspb.AuthResult) bool {
	if res == nil || res.GetHasValidAuth() {
		return false
	}
	return res.GetProjectRequired() != nil || res.GetLicenseRequired() != nil
}

// stageCandidateTokenForValidation installs a newly acquired candidate token in memory prior to
// validation without persisting it to storage yet, guarding against canceled or superseded sessions.
// Folded deferwrap: (*AuthClient).stageCandidateTokenForValidation.deferwrap1 @0x143229580 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).stageCandidateTokenForValidation @0x143216e00 pclntab_size=1056 conf=high
func (c *AuthClient) stageCandidateTokenForValidation(
	ctx context.Context,
	sessionID int64,
	tokenInfo *lspb.OAuthTokenInfo,
	isBusiness bool,
	wifProvider string,
) (uint64, error) {
	c.storageSyncMu.Lock()
	defer c.storageSyncMu.Unlock()

	if err := context.Cause(ctx); err != nil {
		return 0, err
	}
	if !c.isLoginSessionCurrent(sessionID) {
		return 0, context.Canceled
	}

	prevInfo := c.authProvider.OAuthTokenInfo()
	seq := c.authMutationSeq.Add(1)
	c.discardStartupAuthResult()
	c.setUncommittedCandidateTokenKey(tokenKeyFromInfo(tokenInfo))
	c.clearADCSession()
	c.authProvider.SetTokenInfo(tokenInfo)
	if c.codeAssistClient != nil {
		c.codeAssistClient.TokenChanged()
	}
	c.telemetry.sessionStarted()
	c.authProvider.SetWIFProvider(wifProvider)
	if wifProvider != "" {
		c.authProvider.SetSavedWIFProvider(wifProvider)
	}
	c.authProvider.SetUserTier("", "")
	if !isBusiness || prevInfo != nil {
		c.authProvider.SetProjectID("")
		c.authProvider.SetLocation("")
	}
	return seq, nil
}

// evictCandidateAndRestoreLocked clears the uncommitted candidate token and attempts to restore
// the previously persisted token from storage (caller must hold storageSyncMu).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).evictCandidateAndRestoreLocked @0x143217220 pclntab_size=160 conf=high
func (c *AuthClient) evictCandidateAndRestoreLocked(ctx context.Context) {
	c.setUncommittedCandidateTokenKey("")
	c.authProvider.SetTokenInfo(nil)
	c.authProvider.SetWIFProvider("")
	c.clearInMemoryEnterpriseMetadata()
	c.setLastSyncedTokenKey("")
	c.tryRestoreToken(ctx)
}

// abortCanceledLoginLocked cleans up a staged candidate token when validation finishes after
// cancellation, superseding, or concurrent auth mutation (caller must hold storageSyncMu).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).abortCanceledLoginLocked @0x1432172c0 pclntab_size=352 conf=high
func (c *AuthClient) abortCanceledLoginLocked(ctx context.Context, stageSeq uint64, candidate *lspb.OAuthTokenInfo) *lspb.AuthResult {
	if c.authMutationSeq.Load() == stageSeq || c.authProvider.OAuthTokenInfo() == candidate {
		c.evictCandidateAndRestoreLocked(ctx)
	} else if c.authProvider.OAuthTokenInfo() == nil {
		c.clearInMemoryEnterpriseMetadata()
	}

	err := context.Cause(ctx)
	if err == nil {
		err = ctx.Err()
	}
	if err == nil {
		err = context.Canceled
	}
	return buildErrorResp(err)
}

// finalizeLoginAfterValidate commits a valid candidate token to storage, retains it for
// project/license remediation, or evicts and restores the previous session on failure/cancel.
// Folded deferwrap: (*AuthClient).finalizeLoginAfterValidate.deferwrap1 @0x1432295c0 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).finalizeLoginAfterValidate @0x143217420 pclntab_size=1184 conf=high
func (c *AuthClient) finalizeLoginAfterValidate(
	ctx context.Context,
	sessionID int64,
	stageSeq uint64,
	oauthTok *oauth2.Token,
	candidate *lspb.OAuthTokenInfo,
	isBusiness bool,
	resp *lspb.AuthResult,
) *lspb.AuthResult {
	c.storageSyncMu.Lock()
	defer c.storageSyncMu.Unlock()

	if context.Cause(ctx) != nil || ctx.Err() != nil || !c.isLoginSessionCurrent(sessionID) || c.authMutationSeq.Load() != stageSeq {
		return c.abortCanceledLoginLocked(ctx, stageSeq, candidate)
	}

	if resp != nil {
		resp.WifProvider = c.authProvider.GetSavedWIFProvider()
	}

	if resp != nil && resp.GetHasValidAuth() {
		c.persistLoginTokenLocked(ctx, oauthTok, isBusiness)
		if c.codeAssistClient != nil {
			c.codeAssistClient.ResetCaches(true)
		}
	} else if !retainsCandidateTokenForRemediation(resp) {
		c.clearActiveLogin(sessionID)
		c.evictCandidateAndRestoreLocked(ctx)
	}

	c.authMutationSeq.Add(1)
	c.discardStartupAuthResult()
	if resp != nil && (resp.GetHasValidAuth() || resp.GetProjectRequired() != nil || resp.GetLicenseRequired() != nil) {
		c.getAuthStatusCache().Set(resp)
	} else {
		c.getAuthStatusCache().Clear()
	}
	return resp
}

// persistLoginToken acquires storageSyncMu and persists oauthTok via persistLoginTokenLocked.
// Folded deferwrap: (*AuthClient).persistLoginToken.deferwrap1 @0x143229600 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).persistLoginToken @0x1432178c0 pclntab_size=288 conf=high
func (c *AuthClient) persistLoginToken(ctx context.Context, oauthTok *oauth2.Token, isBusiness bool) {
	c.storageSyncMu.Lock()
	defer c.storageSyncMu.Unlock()
	c.persistLoginTokenLocked(ctx, oauthTok, isBusiness)
}

// persistLoginTokenLocked saves oauthTok, WIF provider, writer ID, and (for business) enterprise
// metadata to tokenStorage, updating lastSyncedTokenKey and clearing uncommittedCandidateTokenKey.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).persistLoginTokenLocked @0x1432179e0 pclntab_size=1536 conf=high
func (c *AuthClient) persistLoginTokenLocked(ctx context.Context, oauthTok *oauth2.Token, isBusiness bool) {
	c.setUncommittedCandidateTokenKey("")
	if c.tokenStorage == nil || oauthTok == nil {
		return
	}

	opts := []codeassistclient.SaveTokenOption{
		codeassistclient.WithWIFProvider(c.authProvider.GetWIFProvider()),
		codeassistclient.WithWriterID(c.getWriterID()),
	}

	authMethod := "consumer"
	if isBusiness {
		authMethod = "gcp"
		projectID, _ := c.authProvider.GetCAICProject(ctx)
		location, _ := c.authProvider.GetGCPLocation(ctx)
		userTier, tierDisplayName := c.authProvider.GetUserTier()
		opts = append(opts, codeassistclient.WithEnterpriseMetadata(codeassistclient.EnterpriseMetadata{
			ProjectID:       projectID,
			Region:          location,
			UserTier:        userTier,
			TierDisplayName: tierDisplayName,
		}))
	}

	if err := c.tokenStorage.SaveToken(oauthTok, authMethod, opts...); err != nil {
		log.WarningContextf(ctx, "Failed to persist token to keyring: %v", err)
		c.setLastSyncedTokenKey("")
		return
	}

	if !isBusiness {
		c.clearInMemoryEnterpriseMetadata()
	}
	c.setLastSyncedTokenKey(tokenKeyFromOAuth2(oauthTok))
}

// persistGCPSelectionLocked persists an updated enterprise project/location/tier choice, either
// committing a staged uncommitted candidate token or updating the existing stored entry in place.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).persistGCPSelectionLocked @0x1432186e0 pclntab_size=1952 conf=high
func (c *AuthClient) persistGCPSelectionLocked(ctx context.Context, tokenInfo *lspb.OAuthTokenInfo, meta codeassistclient.EnterpriseMetadata) {
	if c.tokenStorage == nil {
		return
	}

	if c.authProvider.GetAuthMethod() == "adc" {
		if err := c.tokenStorage.SaveProjectAndRegion(meta.ProjectID, meta.Region); err != nil {
			log.WarningContextf(ctx, "Failed to persist ADC project and region: %v", err)
		}
		if err := c.tokenStorage.SaveUserTier(meta.UserTier, meta.TierDisplayName); err != nil {
			log.WarningContextf(ctx, "Failed to persist ADC user tier: %v", err)
		}
		return
	}

	if c.getUncommittedCandidateTokenKey() != "" && tokenInfo != nil {
		tok := oauthTokenFromInfo(tokenInfo)
		opts := []codeassistclient.SaveTokenOption{
			codeassistclient.WithWIFProvider(c.authProvider.GetWIFProvider()),
			codeassistclient.WithWriterID(c.getWriterID()),
			codeassistclient.WithEnterpriseMetadata(meta),
		}
		if err := c.tokenStorage.SaveToken(tok, "gcp", opts...); err != nil {
			log.WarningContextf(ctx, "Failed to persist candidate enterprise token: %v", err)
			c.setLastSyncedTokenKey("")
		} else {
			c.setLastSyncedTokenKey(tokenKeyFromInfo(tokenInfo))
		}
		c.setUncommittedCandidateTokenKey("")
		return
	}

	if err := c.tokenStorage.SaveProjectAndRegion(meta.ProjectID, meta.Region); err != nil {
		log.WarningContextf(ctx, "Failed to persist project and region: %v", err)
	}
	if err := c.tokenStorage.SaveUserTier(meta.UserTier, meta.TierDisplayName); err != nil {
		log.WarningContextf(ctx, "Failed to persist user tier: %v", err)
	}
}

// setUncommittedCandidateTokenKey stores the key of the currently staged uncommitted candidate token.
// Folded deferwrap: (*AuthClient).setUncommittedCandidateTokenKey.deferwrap1 @0x1432297c0 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).setUncommittedCandidateTokenKey @0x1432194c0 pclntab_size=320 conf=high
func (c *AuthClient) setUncommittedCandidateTokenKey(key string) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.uncommittedCandidateTokenKey = key
}

// getUncommittedCandidateTokenKey returns the key of any staged uncommitted candidate token.
// Folded deferwrap: (*AuthClient).getUncommittedCandidateTokenKey.deferwrap1 @0x143229800 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).getUncommittedCandidateTokenKey @0x143219600 pclntab_size=224 conf=high
func (c *AuthClient) getUncommittedCandidateTokenKey() string {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.uncommittedCandidateTokenKey
}

// discardUncommittedCandidateToken evicts an uncommitted candidate token under storageSyncMu and
// restores any previously persisted token from storage.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).discardUncommittedCandidateToken @0x1432196e0 pclntab_size=256 conf=high
func (c *AuthClient) discardUncommittedCandidateToken(ctx context.Context) {
	c.storageSyncMu.Lock()
	defer c.storageSyncMu.Unlock()
	if c.getUncommittedCandidateTokenKey() == "" {
		return
	}
	c.authMutationSeq.Add(1)
	c.discardStartupAuthResult()
	c.getAuthStatusCache().Clear()
	c.evictCandidateAndRestoreLocked(ctx)
}

// persistUncommittedCandidateToken commits a staged candidate token to storage after validation
// succeeds.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).persistUncommittedCandidateToken @0x1432197e0 pclntab_size=480 conf=high
func (c *AuthClient) persistUncommittedCandidateToken(ctx context.Context) {
	c.storageSyncMu.Lock()
	defer c.storageSyncMu.Unlock()
	if c.getUncommittedCandidateTokenKey() == "" {
		return
	}
	info := c.authProvider.OAuthTokenInfo()
	if info == nil || info.GetAccessToken() == "" {
		c.setUncommittedCandidateTokenKey("")
		return
	}
	c.persistLoginTokenLocked(ctx, oauthTokenFromInfo(info), info.GetIsGcpTos())
}

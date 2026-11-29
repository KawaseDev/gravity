package authclient

import (
	"context"
	"encoding/json"
	"os"
	"path/filepath"
	"runtime"

	"golang.org/x/oauth2/google"

	"lsrestored/admin_controls/admincontrols"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
)

// clearADCSession clears ADC auth method and external token source state if currently in ADC mode.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).clearADCSession @0x143211f40 pclntab_size=96 conf=high
func (c *AuthClient) clearADCSession() {
	if c.authProvider != nil && c.authProvider.GetAuthMethod() == "adc" {
		c.authProvider.SetAuthMethod("")
		c.authProvider.SetTokenSource(nil)
	}
}

// isAdcEnabled reports whether ADC authentication is enabled via AGY_ADC_AUTH or
// AGY_CDE_SEAMLESS_AUTH environment variables (or user settings when config loader is wired).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).isAdcEnabled @0x143211fa0 pclntab_size=256 conf=high
func (c *AuthClient) isAdcEnabled(ctx context.Context) bool {
	if os.Getenv("AGY_ADC_AUTH") == "true" {
		return true
	}
	return os.Getenv("AGY_CDE_SEAMLESS_AUTH") == "true"
}

// getProjectAndLocationFromADC reads quota_project_id and location from the ADC JSON file
// pointed to by GOOGLE_APPLICATION_CREDENTIALS or the default gcloud ADC path.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).getProjectAndLocationFromADC @0x1432120a0 pclntab_size=448 conf=high
func (c *AuthClient) getProjectAndLocationFromADC(ctx context.Context) (string, string) {
	adcPath := os.Getenv("GOOGLE_APPLICATION_CREDENTIALS")
	if adcPath == "" {
		if runtime.GOOS == "windows" {
			if appData := os.Getenv("APPDATA"); appData != "" {
				adcPath = filepath.Join(appData, "gcloud", "application_default_credentials.json")
			}
		} else {
			if home, err := os.UserHomeDir(); err == nil && home != "" {
				adcPath = filepath.Join(home, ".config", "gcloud", "application_default_credentials.json")
			}
		}
	}
	if adcPath == "" {
		return "", ""
	}

	var data []byte
	var err error
	if c.fileSystem != nil {
		data, err = c.fileSystem.ReadFile(ctx, adcPath)
	} else {
		data, err = os.ReadFile(adcPath)
	}
	if err != nil {
		return "", ""
	}

	var parsed adcFile
	if err := json.Unmarshal(data, &parsed); err != nil {
		log.WarningContextf(ctx, "Failed to unmarshal ADC file: %v", err)
		return "", ""
	}
	return parsed.QuotaProjectID, parsed.Location
}

// initCdeSeamlessAuth attempts initial CDE seamless license/project resolution during ADC restore.
// Folded method value: (*AuthClient).resolveCdeSeamlessLicenseAndProject-fm @0x14322a8e0 (size 352).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).initCdeSeamlessAuth @0x143212260 pclntab_size=288 conf=high
func (c *AuthClient) initCdeSeamlessAuth(ctx context.Context) {
	if c.restoreStoredManagedAdcSelection(ctx) {
		return
	}
	c.resolveAndApplyLicense(ctx, c.resolveCdeSeamlessLicenseAndProject)
}

// tryRestoreAdcToken attempts to load Google Application Default Credentials when ADC is enabled,
// enforcing MDM WIF lock checks on external_account credentials and restoring managed ADC
// project/location/license selections.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).tryRestoreAdcToken @0x143212380 pclntab_size=1728 conf=high
func (c *AuthClient) tryRestoreAdcToken(ctx context.Context) bool {
	if !c.isAdcEnabled(ctx) {
		return false
	}

	log.InfoContextf(ctx, "Attempting to load ADC credentials for Hub Mode")
	scopes := make([]string, len(baseOAuthScopes))
	copy(scopes, baseOAuthScopes)

	creds, err := findDefaultCredentials(ctx, google.CredentialsParams{
		Scopes: scopes,
	})
	if err != nil || creds == nil {
		log.WarningContextf(ctx, "Failed to load ADC credentials: %v", err)
		return false
	}

	if !c.adminSettings.ADCCredentialSatisfiesWIFLock(creds.JSON) {
		log.WarningContextf(ctx, "Ignoring ADC credentials: MDM locks sign-in to WIF provider %q and the ADC credential is not an external_account credential for it", c.adminSettings.EffectiveWIFProvider())
		return false
	}

	c.authProvider.SetAuthMethod("adc")
	c.authProvider.SetTokenSource(creds.TokenSource)
	// Template @0x144a11be0: OAuthTokenInfo{IsGcpTos: true}.
	c.authProvider.SetTokenInfo(&lspb.OAuthTokenInfo{
		IsGcpTos: true,
	})
	c.telemetry.sessionStarted()

	if c.isManagedAdc() {
		if os.Getenv("AGY_CDE_SEAMLESS_AUTH") == "true" && c.adminSettings.EffectiveGCPProjectID() == "" {
			c.initCdeSeamlessAuth(ctx)
		} else {
			c.restoreManagedAdcSelection(ctx)
		}
		return true
	}

	projectID := creds.ProjectID
	location := ""
	adcProj, adcLoc := c.getProjectAndLocationFromADC(ctx)
	if projectID == "" {
		projectID = adcProj
	}
	if adcLoc != "" {
		location = adcLoc
	}
	if projectID != "" {
		c.authProvider.SetProjectID(projectID)
	}
	if location != "" {
		c.authProvider.SetLocation(location)
	}
	return true
}

// isManagedAdc reports whether the active ADC session is managed by CDE seamless auth or MDM
// enterprise/project policy locks.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).isManagedAdc @0x14321db60 pclntab_size=288 conf=high
func (c *AuthClient) isManagedAdc() bool {
	if c.authProvider == nil || c.authProvider.GetAuthMethod() != "adc" {
		return false
	}
	if os.Getenv("AGY_CDE_SEAMLESS_AUTH") == "true" {
		return true
	}
	return c.adminSettings.EffectiveGCPProjectID() != "" ||
		c.adminSettings.EffectiveLicenseType() == admincontrols.LicenseTypeEnterprise
}

// restoreManagedAdcSelection applies MDM-locked project/location defaults or restores a saved
// managed ADC project/tier choice from tokenStorage.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).restoreManagedAdcSelection @0x14321fea0 pclntab_size=320 conf=high
func (c *AuthClient) restoreManagedAdcSelection(ctx context.Context) {
	if lockedProject := c.adminSettings.EffectiveGCPProjectID(); lockedProject != "" {
		loc := c.adminSettings.EffectiveGCPLocation()
		if loc == "" {
			loc = "global"
		}
		c.authProvider.SetProjectID(lockedProject)
		c.authProvider.SetLocation(loc)
		c.authProvider.SetUserTier("", "")
		return
	}
	c.restoreStoredManagedAdcSelection(ctx)
}

// restoreStoredManagedAdcSelection loads saved project/region/userTier metadata from tokenStorage
// for a managed ADC session and clamps it against adminSettings.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).restoreStoredManagedAdcSelection @0x14321ffe0 pclntab_size=768 conf=high
func (c *AuthClient) restoreStoredManagedAdcSelection(ctx context.Context) bool {
	if c.tokenStorage == nil {
		return false
	}
	stored, err := c.tokenStorage.LoadStoredToken()
	if err != nil || stored == nil {
		return false
	}

	clamped := c.adminSettings.ClampSession(admincontrols.SessionSelection{
		WIFProvider:     stored.WIFProvider,
		ProjectID:       stored.ProjectID,
		Location:        stored.Region,
		UserTier:        stored.UserTier,
		TierDisplayName: stored.TierDisplayName,
	})
	if clamped.ProjectID == "" {
		return false
	}
	if clamped.UserTier == "" && c.adminSettings.EffectiveLicenseType() != admincontrols.LicenseTypePayGo {
		return false
	}
	c.authProvider.SetProjectID(clamped.ProjectID)
	c.authProvider.SetLocation(clamped.Location)
	c.authProvider.SetUserTier(clamped.UserTier, clamped.TierDisplayName)
	return true
}

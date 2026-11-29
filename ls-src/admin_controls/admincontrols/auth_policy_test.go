package admincontrols

import (
	"context"
	"errors"
	"fmt"
	"strings"
	"testing"
)

func boolPtr(b bool) *bool { return &b }

func TestEffectiveConsumerLoginDisabled(t *testing.T) {
	var nilSettings *AdminSettings
	if nilSettings.EffectiveConsumerLoginDisabled() {
		t.Fatal("nil settings should not disable consumer login")
	}
	if (&AdminSettings{}).EffectiveConsumerLoginDisabled() {
		t.Fatal("nil AuthControls should not disable consumer login")
	}
	if (&AdminSettings{AuthControls: &AuthControlsConfig{DisableConsumerLogin: boolPtr(false)}}).EffectiveConsumerLoginDisabled() {
		t.Fatal("explicit false without locks should not disable consumer login")
	}
	if !(&AdminSettings{AuthControls: &AuthControlsConfig{DisableConsumerLogin: boolPtr(true)}}).EffectiveConsumerLoginDisabled() {
		t.Fatal("explicit true should disable consumer login")
	}
	// Whitespace-only lock fields do not count as an onboarding lock.
	if (&AdminSettings{AuthControls: &AuthControlsConfig{
		DisableConsumerLogin: boolPtr(false),
		WIFProvider:          "  \t ",
		GCPProjectID:         " ",
		GCPLocation:          "\n",
		LicenseType:          " ",
	}}).EffectiveConsumerLoginDisabled() {
		t.Fatal("whitespace-only fields should not trigger onboarding lock")
	}
	// Any non-empty onboarding lock disables consumer login even if DisableConsumerLogin is explicitly false.
	cases := []AuthControlsConfig{
		{DisableConsumerLogin: boolPtr(false), WIFProvider: "projects/1/locations/global/workloadIdentityPools/p/providers/id"},
		{DisableConsumerLogin: boolPtr(false), GCPProjectID: "my-proj"},
		{DisableConsumerLogin: boolPtr(false), GCPLocation: "us-central1"},
		{DisableConsumerLogin: boolPtr(false), LicenseType: LicenseTypePayGo},
	}
	for i, cfg := range cases {
		s := &AdminSettings{AuthControls: &cfg}
		if !s.EffectiveConsumerLoginDisabled() {
			t.Fatalf("case %d: expected onboarding lock to disable consumer login", i)
		}
	}
}

func TestWIFNormalizationAndADCLock(t *testing.T) {
	s := &AdminSettings{AuthControls: &AuthControlsConfig{
		WIFProvider: "  //iam.googleapis.com/projects/123/locations/global/workloadIdentityPools/pool/providers/prov  ",
	}}
	want := "projects/123/locations/global/workloadIdentityPools/pool/providers/prov"
	if got := s.EffectiveWIFProvider(); got != want {
		t.Fatalf("EffectiveWIFProvider() = %q, want %q", got, want)
	}
	if got := normalizeWIFResource("/projects/123"); got != "projects/123" {
		t.Fatalf("normalizeWIFResource single leading slash = %q", got)
	}
	// Single TrimPrefix("/") only strips one leading slash.
	if got := normalizeWIFResource("//other.example/x"); got != "/other.example/x" {
		t.Fatalf("normalizeWIFResource double slash = %q", got)
	}
	if !s.WIFProviderSatisfiesLock("/" + want) {
		t.Fatal("leading slash provider should satisfy lock")
	}
	if s.WIFProviderSatisfiesLock("projects/999/locations/global/workloadIdentityPools/pool/providers/prov") {
		t.Fatal("mismatched provider should fail lock")
	}
	if got := s.SessionWIFProvider("other"); got != want {
		t.Fatalf("SessionWIFProvider = %q, want locked %q", got, want)
	}
	if got := (&AdminSettings{}).SessionWIFProvider("session-wif"); got != "session-wif" {
		t.Fatalf("unlocked SessionWIFProvider = %q, want session-wif", got)
	}

	// ADC credential identity checks.
	extCred := []byte(`{"type":"external_account","audience":"//iam.googleapis.com/` + want + `"}`)
	if !s.ADCCredentialSatisfiesWIFLock(extCred) {
		t.Fatal("external_account matching audience should satisfy WIF lock")
	}
	extUserCred := []byte(`{"type":"external_account_authorized_user","audience":"/` + want + `"}`)
	if !s.ADCCredentialSatisfiesWIFLock(extUserCred) {
		t.Fatal("external_account_authorized_user matching audience should satisfy WIF lock")
	}
	authUserCred := []byte(`{"type":"authorized_user","audience":"//iam.googleapis.com/` + want + `"}`)
	if s.ADCCredentialSatisfiesWIFLock(authUserCred) {
		t.Fatal("authorized_user must not satisfy WIF lock")
	}
	if s.ADCCredentialSatisfiesWIFLock([]byte(`{invalid`)) {
		t.Fatal("invalid JSON must not satisfy WIF lock")
	}
	if !(&AdminSettings{}).ADCCredentialSatisfiesWIFLock([]byte(`{invalid`)) {
		t.Fatal("unlocked settings should short-circuit ADCCredentialSatisfiesWIFLock to true")
	}
}

func TestAdmitSession(t *testing.T) {
	s := &AdminSettings{AuthControls: &AuthControlsConfig{
		WIFProvider: "//iam.googleapis.com/projects/1/locations/global/workloadIdentityPools/p/providers/a",
	}}
	ok, reason := s.AdmitSession(false, "")
	if ok || reason != "consumer login is disabled by MDM policy" {
		t.Fatalf("consumer session = (%v, %q)", ok, reason)
	}
	ok, reason = s.AdmitSession(true, "projects/1/locations/global/workloadIdentityPools/p/providers/a")
	if !ok || reason != "" {
		t.Fatalf("matching business session = (%v, %q)", ok, reason)
	}
	ok, reason = s.AdmitSession(true, "projects/2/providers/b")
	wantReason := `WIF provider "projects/2/providers/b" does not match MDM-locked WIF provider "projects/1/locations/global/workloadIdentityPools/p/providers/a"`
	if ok || reason != wantReason {
		t.Fatalf("mismatched business session = (%v, %q), want %q", ok, reason, wantReason)
	}
}

func TestClampSessionAndNeedsEnterpriseLicense(t *testing.T) {
	// Project mismatch clears tier; location case-insensitive match preserves tier and canonicalizes case.
	s := &AdminSettings{AuthControls: &AuthControlsConfig{
		GCPProjectID: "proj-a",
		GCPLocation:  "US-CENTRAL1",
		WIFProvider:  "//iam.googleapis.com/projects/1/providers/wif",
	}}
	got := s.ClampSession(SessionSelection{
		WIFProvider:     "old-wif",
		ProjectID:       "proj-a",
		Location:        "us-central1",
		UserTier:        "tier-ent",
		TierDisplayName: "Enterprise",
	})
	if got.ProjectID != "proj-a" || got.Location != "US-CENTRAL1" || got.UserTier != "tier-ent" || got.TierDisplayName != "Enterprise" || got.WIFProvider != "projects/1/providers/wif" {
		t.Fatalf("unexpected clamped session: %+v", got)
	}
	gotMismatch := s.ClampSession(SessionSelection{
		ProjectID:       "proj-b",
		Location:        "us-central1",
		UserTier:        "tier-ent",
		TierDisplayName: "Enterprise",
	})
	if gotMismatch.ProjectID != "proj-a" || gotMismatch.UserTier != "" || gotMismatch.TierDisplayName != "" {
		t.Fatalf("project mismatch should clear tier: %+v", gotMismatch)
	}

	// PayGo clears tier; Enterprise with empty tier & no locked project clears ProjectID.
	paygo := &AdminSettings{AuthControls: &AuthControlsConfig{LicenseType: LicenseTypePayGo}}
	gotPayGo := paygo.ClampSession(SessionSelection{ProjectID: "p1", UserTier: "t1", TierDisplayName: "T1"})
	if gotPayGo.ProjectID != "p1" || gotPayGo.UserTier != "" || gotPayGo.TierDisplayName != "" {
		t.Fatalf("paygo clamp = %+v", gotPayGo)
	}

	ent := &AdminSettings{AuthControls: &AuthControlsConfig{LicenseType: LicenseTypeEnterprise}}
	gotEnt := ent.ClampSession(SessionSelection{ProjectID: "p1"})
	if gotEnt.ProjectID != "" {
		t.Fatalf("enterprise clamp without tier or locked project should clear ProjectID: %+v", gotEnt)
	}
	if !ent.NeedsEnterpriseLicense(gotEnt) {
		t.Fatal("NeedsEnterpriseLicense should be true when licenseType=enterprise and UserTier is empty")
	}
	if ent.NeedsEnterpriseLicense(SessionSelection{UserTier: "tier-1"}) {
		t.Fatal("NeedsEnterpriseLicense should be false when UserTier is non-empty")
	}
}

func TestCheckLicenseAndSeatAndLicenseAllowed(t *testing.T) {
	s := &AdminSettings{AuthControls: &AuthControlsConfig{
		GCPProjectID: "locked-proj",
		GCPLocation:  "europe-west1",
		LicenseType:  LicenseTypeEnterprise,
	}}
	// Empty project/location are filled from locks.
	proj, loc, err := s.CheckLicenseSelection("tier-1", "", "")
	if err != nil || proj != "locked-proj" || loc != "europe-west1" {
		t.Fatalf("CheckLicenseSelection empty fill = (%q, %q, %v)", proj, loc, err)
	}
	// Empty userTier rejected under enterprise lock.
	if _, _, err := s.CheckLicenseSelection("", "locked-proj", "europe-west1"); err == nil || !strings.Contains(err.Error(), "an enterprise license is required") {
		t.Fatalf("expected enterprise required error, got %v", err)
	}
	// Wrong project rejected.
	if _, _, err := s.CheckSeatAssignment("other-proj", "europe-west1"); err == nil || !strings.Contains(err.Error(), `GCP project "other-proj" is not permitted`) {
		t.Fatalf("expected project error, got %v", err)
	}
	// Case-insensitive location accepted and canonicalized.
	proj, loc, err = s.CheckSeatAssignment("locked-proj", "EUROPE-WEST1")
	if err != nil || proj != "locked-proj" || loc != "europe-west1" {
		t.Fatalf("CheckSeatAssignment EqualFold = (%q, %q, %v)", proj, loc, err)
	}
	// LicenseAllowed requires non-empty exact match on locked project and EqualFold on locked location.
	if !s.LicenseAllowed("locked-proj", "EUROPE-WEST1") {
		t.Fatal("LicenseAllowed should allow matching project and EqualFold location")
	}
	if s.LicenseAllowed("", "europe-west1") {
		t.Fatal("LicenseAllowed must reject empty project when project locked")
	}

	paygo := &AdminSettings{AuthControls: &AuthControlsConfig{LicenseType: LicenseTypePayGo}}
	if paygo.LicenseAllowed("p", "global") {
		t.Fatal("LicenseAllowed must return false when licenseType=paygo")
	}
	if _, _, err := paygo.CheckLicenseSelection("tier-1", "p", "global"); err == nil || !strings.Contains(err.Error(), "enterprise license selection is disabled") {
		t.Fatalf("expected paygo selection error, got %v", err)
	}
	if _, _, err := paygo.CheckSeatAssignment("p", "global"); err == nil || !strings.Contains(err.Error(), "enterprise license assignment is disabled") {
		t.Fatalf("expected paygo seat assignment error, got %v", err)
	}
}

func TestResolveLockedSeat(t *testing.T) {
	ctx := context.Background()
	s := &AdminSettings{AuthControls: &AuthControlsConfig{
		GCPProjectID: "proj-1",
		LicenseType:  LicenseTypeEnterprise,
	}}

	// Single allowed license fills empty Location with "global".
	lic, outcome := s.ResolveLockedSeat(ctx, SeatLookup{
		FetchLicenses: func(context.Context) ([]License, error) {
			return []License{
				{UserTier: "", ProjectID: "proj-1"}, // ignored: empty UserTier
				{UserTier: "t-other", ProjectID: "proj-2"},
				{UserTier: "t-ok", TierDisplayName: "Ent", ProjectID: "proj-1", Location: ""},
			}, nil
		},
	})
	if outcome != SeatResolved || lic.UserTier != "t-ok" || lic.Location != "global" {
		t.Fatalf("single match = (%+v, %v)", lic, outcome)
	}

	// Multiple allowed licenses -> SeatAmbiguous.
	_, outcome = s.ResolveLockedSeat(ctx, SeatLookup{
		FetchLicenses: func(context.Context) ([]License, error) {
			return []License{
				{UserTier: "t1", ProjectID: "proj-1"},
				{UserTier: "t2", ProjectID: "proj-1"},
			}, nil
		},
	})
	if outcome != SeatAmbiguous {
		t.Fatalf("multiple matches outcome = %v, want SeatAmbiguous", outcome)
	}

	// Fetch error falls through to SelfAssign when LicenseType == enterprise; ProjectID is overwritten to lockedProject.
	lic, outcome = s.ResolveLockedSeat(ctx, SeatLookup{
		FetchLicenses: func(context.Context) ([]License, error) {
			return nil, errors.New("rpc fail")
		},
		SelfAssign: func(_ context.Context, proj, loc string) (License, error) {
			if proj != "proj-1" || loc != "global" {
				t.Fatalf("SelfAssign args = (%q, %q)", proj, loc)
			}
			return License{UserTier: "t-self", ProjectID: "ignored-proj", Location: ""}, nil
		},
	})
	if outcome != SeatResolved || lic.UserTier != "t-self" || lic.ProjectID != "proj-1" || lic.Location != "global" {
		t.Fatalf("self-assign = (%+v, %v)", lic, outcome)
	}
}

func TestAuthPolicy(t *testing.T) {
	// Zero value fails closed.
	var unwired AuthPolicy
	if !unwired.Blocked() || unwired.Settings() != nil || !errors.Is(unwired.BlockErr(), errAuthPolicyNotWired) {
		t.Fatalf("zero AuthPolicy should fail closed: blocked=%v settings=%v err=%v", unwired.Blocked(), unwired.Settings(), unwired.BlockErr())
	}
	if msg := (&unwired).BlockedMessage(); !strings.Contains(msg, "could not be applied") || !strings.Contains(msg, "report it as a bug") {
		t.Fatalf("unexpected unwired BlockedMessage: %q", msg)
	}

	// Wrapped ErrInvalidMDMSettings fails closed with admin_settings.json message.
	mdmErr := fmt.Errorf("%w: bad json", ErrInvalidMDMSettings)
	blocked := AuthPolicyFromLoad(&AdminSettings{}, mdmErr)
	if !blocked.Blocked() || blocked.Settings() != nil || !errors.Is(blocked.BlockErr(), ErrInvalidMDMSettings) {
		t.Fatalf("MDM error should fail closed: blocked=%v settings=%v err=%v", blocked.Blocked(), blocked.Settings(), blocked.BlockErr())
	}
	if msg := blocked.BlockedMessage(); !strings.Contains(msg, "admin_settings.json") || !strings.Contains(msg, "Contact your IT administrator") {
		t.Fatalf("unexpected MDM BlockedMessage: %q", msg)
	}

	// Non-MDM error returns UnmanagedAuthPolicy (wired, unblocked, nil settings).
	nonMDM := AuthPolicyFromLoad(&AdminSettings{CACertPath: "/tmp/ca.pem"}, errors.New("user config parse error"))
	if nonMDM.Blocked() || nonMDM.Settings() != nil || nonMDM.BlockErr() != nil || nonMDM.BlockedMessage() != "" {
		t.Fatalf("non-MDM error should return UnmanagedAuthPolicy: blocked=%v settings=%v err=%v", nonMDM.Blocked(), nonMDM.Settings(), nonMDM.BlockErr())
	}

	// Nil error returns wired policy with settings.
	cfg := &AdminSettings{AuthControls: &AuthControlsConfig{DisableConsumerLogin: boolPtr(true)}}
	okPol := AuthPolicyFromLoad(cfg, nil)
	if okPol.Blocked() || okPol.Settings() != cfg || okPol.BlockErr() != nil || okPol.BlockedMessage() != "" {
		t.Fatalf("nil error should return active settings: blocked=%v settings=%v err=%v", okPol.Blocked(), okPol.Settings(), okPol.BlockErr())
	}
}

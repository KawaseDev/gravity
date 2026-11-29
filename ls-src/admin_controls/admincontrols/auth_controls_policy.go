package admincontrols

import (
	"cmp"
	"context"
	"fmt"
	"strings"
)

// UNCERTAIN(whether license type values were named constants or inline string literals; exact strings "paygo" and "enterprise" verified in ClampSession, NeedsEnterpriseLicense, CheckLicenseSelection, CheckSeatAssignment, LicenseAllowed, ResolveLockedSeat)
const (
	LicenseTypePayGo      = "paygo"
	LicenseTypeEnterprise = "enterprise"
)

// SessionSelection carries the active enterprise/GCP session coordinates subject to MDM clamping.
type SessionSelection struct {
	WIFProvider     string
	ProjectID       string
	Location        string
	UserTier        string
	TierDisplayName string
}

// License represents an enterprise license seat returned by license lookup or self-assignment.
type License struct {
	UserTier        string
	TierDisplayName string
	ProjectID       string
	Location        string
}

// SeatLookup supplies callbacks for ResolveLockedSeat to list existing seats and self-assign one.
type SeatLookup struct {
	FetchLicenses func(context.Context) ([]License, error)
	SelfAssign    func(context.Context, string, string) (License, error)
}

// SeatOutcome describes the result of ResolveLockedSeat.
type SeatOutcome int

// UNCERTAIN(original constant identifier names stripped; integer values 0, 1, 2 verified from ResolveLockedSeat @0x141b258e0 and authclient.(*AuthClient).resolveMDMLicenseAndProject @0x14321f560)
const (
	SeatUnresolved SeatOutcome = 0
	SeatResolved   SeatOutcome = 1
	SeatAmbiguous  SeatOutcome = 2
)

// orig: google3/third_party/jetski/admin_controls/admincontrols.(*AdminSettings).WIFProviderSatisfiesLock @0x141b24bc0 pclntab_size=192 conf=high
func (s *AdminSettings) WIFProviderSatisfiesLock(provider string) bool {
	locked := s.EffectiveWIFProvider()
	if locked == "" {
		return true
	}
	return normalizeWIFResource(provider) == locked
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.(*AdminSettings).SessionWIFProvider @0x141b24c80 pclntab_size=192 conf=high
func (s *AdminSettings) SessionWIFProvider(provider string) string {
	return cmp.Or(s.EffectiveWIFProvider(), provider)
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.(*AdminSettings).AdmitSession @0x141b24d40 pclntab_size=352 conf=high
func (s *AdminSettings) AdmitSession(isBusiness bool, wifProvider string) (bool, string) {
	if !isBusiness {
		if s.EffectiveConsumerLoginDisabled() {
			return false, "consumer login is disabled by MDM policy"
		}
		return true, ""
	}
	if !s.WIFProviderSatisfiesLock(wifProvider) {
		return false, fmt.Sprintf("WIF provider %q does not match MDM-locked WIF provider %q", wifProvider, s.EffectiveWIFProvider())
	}
	return true, ""
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.(*AdminSettings).ClampSession @0x141b24ea0 pclntab_size=640 conf=high
func (s *AdminSettings) ClampSession(sel SessionSelection) SessionSelection {
	if lockedProject := s.EffectiveGCPProjectID(); lockedProject != "" {
		if sel.ProjectID != lockedProject {
			sel.UserTier = ""
			sel.TierDisplayName = ""
		}
		sel.ProjectID = lockedProject
	}
	if lockedLocation := s.EffectiveGCPLocation(); lockedLocation != "" {
		if !strings.EqualFold(sel.Location, lockedLocation) {
			sel.UserTier = ""
			sel.TierDisplayName = ""
		}
		sel.Location = lockedLocation
	}
	switch s.EffectiveLicenseType() {
	case LicenseTypePayGo:
		sel.UserTier = ""
		sel.TierDisplayName = ""
	case LicenseTypeEnterprise:
		if sel.UserTier == "" && s.EffectiveGCPProjectID() == "" {
			sel.ProjectID = ""
		}
	}
	sel.WIFProvider = s.SessionWIFProvider(sel.WIFProvider)
	return sel
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.(*AdminSettings).NeedsEnterpriseLicense @0x141b25120 pclntab_size=96 conf=high
func (s *AdminSettings) NeedsEnterpriseLicense(sel SessionSelection) bool {
	return s.EffectiveLicenseType() == LicenseTypeEnterprise && sel.UserTier == ""
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.(*AdminSettings).checkProjectAndLocation @0x141b25180 pclntab_size=832 conf=high
func (s *AdminSettings) checkProjectAndLocation(projectID, location string) (string, string, error) {
	if lockedProject := s.EffectiveGCPProjectID(); lockedProject != "" {
		if projectID != "" && projectID != lockedProject {
			return "", "", fmt.Errorf("GCP project %q is not permitted by administrator policy (required: %q)", projectID, lockedProject)
		}
		projectID = lockedProject
	}
	if lockedLocation := s.EffectiveGCPLocation(); lockedLocation != "" {
		if location != "" && !strings.EqualFold(location, lockedLocation) {
			return "", "", fmt.Errorf("GCP location %q is not permitted by administrator policy (required: %q)", location, lockedLocation)
		}
		location = lockedLocation
	}
	return projectID, location, nil
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.(*AdminSettings).CheckLicenseSelection @0x141b254c0 pclntab_size=448 conf=high
func (s *AdminSettings) CheckLicenseSelection(userTier, projectID, location string) (string, string, error) {
	switch s.EffectiveLicenseType() {
	case LicenseTypePayGo:
		if userTier != "" {
			return "", "", fmt.Errorf("enterprise license selection is disabled by administrator policy; pay-as-you-go billing is required")
		}
	case LicenseTypeEnterprise:
		if userTier == "" {
			return "", "", fmt.Errorf("pay-as-you-go billing is disabled by administrator policy; an enterprise license is required")
		}
	}
	return s.checkProjectAndLocation(projectID, location)
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.(*AdminSettings).CheckSeatAssignment @0x141b25680 pclntab_size=256 conf=high
func (s *AdminSettings) CheckSeatAssignment(projectID, location string) (string, string, error) {
	if s.EffectiveLicenseType() == LicenseTypePayGo {
		return "", "", fmt.Errorf("enterprise license assignment is disabled by administrator policy; pay-as-you-go billing is required")
	}
	return s.checkProjectAndLocation(projectID, location)
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.(*AdminSettings).LicenseAllowed @0x141b25780 pclntab_size=352 conf=high
func (s *AdminSettings) LicenseAllowed(projectID, location string) bool {
	if s.EffectiveLicenseType() == LicenseTypePayGo {
		return false
	}
	if lockedProject := s.EffectiveGCPProjectID(); lockedProject != "" && projectID != lockedProject {
		return false
	}
	if lockedLocation := s.EffectiveGCPLocation(); lockedLocation != "" && !strings.EqualFold(location, lockedLocation) {
		return false
	}
	return true
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.(*AdminSettings).ResolveLockedSeat @0x141b258e0 pclntab_size=2272 conf=high
func (s *AdminSettings) ResolveLockedSeat(ctx context.Context, lookup SeatLookup) (License, SeatOutcome) {
	lockedProject := s.EffectiveGCPProjectID()
	if lockedProject == "" || s.EffectiveLicenseType() == LicenseTypePayGo {
		return License{}, SeatUnresolved
	}
	targetLocation := cmp.Or(s.EffectiveGCPLocation(), "global")

	if lookup.FetchLicenses != nil {
		if licenses, err := lookup.FetchLicenses(ctx); err == nil {
			var matching []License
			for _, lic := range licenses {
				if lic.UserTier == "" {
					continue
				}
				if !s.LicenseAllowed(lic.ProjectID, lic.Location) {
					continue
				}
				matching = append(matching, lic)
			}
			switch len(matching) {
			case 1:
				lic := matching[0]
				lic.Location = cmp.Or(lic.Location, targetLocation)
				return lic, SeatResolved
			case 0:
				// Fall through to self-assignment if enterprise license type is locked.
			default:
				return License{}, SeatAmbiguous
			}
		}
	}

	if s.EffectiveLicenseType() != LicenseTypeEnterprise || lookup.SelfAssign == nil {
		return License{}, SeatUnresolved
	}
	assigned, err := lookup.SelfAssign(ctx, lockedProject, targetLocation)
	if err != nil || assigned.UserTier == "" {
		return License{}, SeatUnresolved
	}
	assigned.ProjectID = lockedProject
	assigned.Location = cmp.Or(assigned.Location, targetLocation)
	if !s.LicenseAllowed(assigned.ProjectID, assigned.Location) {
		return License{}, SeatUnresolved
	}
	return assigned, SeatResolved
}

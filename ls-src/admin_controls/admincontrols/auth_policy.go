package admincontrols

import (
	"errors"
	"fmt"
)

// ErrInvalidMDMSettings is returned/wrapped when the MDM admin_settings.json policy
// file is invalid and sign-in must fail closed.
// UNCERTAIN(original exported identifier name stripped; sentinel error value "invalid MDM admin settings" @0x14c756ce0 verified and referenced via errors.Is in AuthPolicyFromLoad, WithMDMError.func1, loadEffectiveSettings, and language_server.pluginsDisabledAtStartup)
var ErrInvalidMDMSettings = errors.New("invalid MDM admin settings")

// errAuthPolicyNotWired is the fail-closed error returned by a zero-value AuthPolicy (wired == false).
// UNCERTAIN(original unexported identifier name stripped; sentinel error value "the admin policy was not passed to this sign-in surface" @0x14c756d00 verified)
var errAuthPolicyNotWired = errors.New("the admin policy was not passed to this sign-in surface")

// UnmanagedAuthPolicy is an explicitly wired open policy (no MDM settings, not blocked).
// UNCERTAIN(original identifier name stripped; global AuthPolicy{wired: true} @0x14c7b14e0 verified as return value in AuthPolicyFromLoad for non-MDM load errors)
var UnmanagedAuthPolicy = AuthPolicy{wired: true}

// AuthPolicy carries the loaded MDM sign-in policy. Its zero value fails closed
// (wired == false) so sign-in surfaces that forget to pass a policy block sign-in.
type AuthPolicy struct {
	settings *AdminSettings
	loadErr  error
	wired    bool
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.AuthPolicyFromLoad @0x141b261c0 pclntab_size=192 conf=high
func AuthPolicyFromLoad(settings *AdminSettings, err error) AuthPolicy {
	if errors.Is(err, ErrInvalidMDMSettings) {
		return AuthPolicy{loadErr: err, wired: true}
	}
	if err != nil {
		return UnmanagedAuthPolicy
	}
	return AuthPolicy{settings: settings, wired: true}
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.AuthPolicy.Settings @0x141b26280 pclntab_size=64 conf=high
// synthesized ptr wrapper: google3/third_party/jetski/admin_controls/admincontrols.(*AuthPolicy).Settings @0x141b2c1a0 pclntab_size=64
func (p AuthPolicy) Settings() *AdminSettings {
	if p.Blocked() {
		return nil
	}
	return p.settings
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.AuthPolicy.BlockErr @0x141b262c0 pclntab_size=64 conf=high
// synthesized ptr wrapper: google3/third_party/jetski/admin_controls/admincontrols.(*AuthPolicy).BlockErr @0x141b2c0c0 pclntab_size=64
func (p AuthPolicy) BlockErr() error {
	if !p.wired {
		return errAuthPolicyNotWired
	}
	return p.loadErr
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.AuthPolicy.Blocked @0x141b26300 pclntab_size=64 conf=high
// synthesized ptr wrapper: google3/third_party/jetski/admin_controls/admincontrols.(*AuthPolicy).Blocked @0x141b2c100 pclntab_size=64
func (p AuthPolicy) Blocked() bool {
	return p.BlockErr() != nil
}

// orig: google3/third_party/jetski/admin_controls/admincontrols.AuthPolicy.BlockedMessage @0x141b26340 pclntab_size=320 conf=high
// synthesized ptr wrapper: google3/third_party/jetski/admin_controls/admincontrols.(*AuthPolicy).BlockedMessage @0x141b2c140 pclntab_size=96
func (p AuthPolicy) BlockedMessage() string {
	err := p.BlockErr()
	if err == nil {
		return ""
	}
	if errors.Is(err, errAuthPolicyNotWired) {
		return fmt.Sprintf("Sign-in is blocked because the administrator policy could not be applied: %v. Restart Antigravity; if this persists, report it as a bug.", err)
	}
	return fmt.Sprintf("Sign-in is blocked because your administrator's policy file (admin_settings.json) is invalid: %v. Contact your IT administrator.", err)
}

package sandboxproxy

import (
	"errors"
	"slices"
	"strings"

	"lsrestored/cortex/utils/authstore"
	netboxpb "lsrestored/gen/third_party/jetski/project_pb/netbox_config_go_proto"
)

// legacyCredential holds a retired OAuth2 credential slot configuration used for fallback
// until the user signs into the primary credential slot.
// Original type @0x14a378818 (size=168).
type legacyCredential struct {
	storageKey string
	config     OAuth2Config
	hosts      []string
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.canonicalHosts @0x141456840 pclntab_size=480 conf=high
func canonicalHosts(hosts []string) []string {
	var out []string
	for _, h := range hosts {
		h = strings.ToLower(strings.TrimSpace(h))
		if h != "" {
			out = append(out, h)
		}
	}
	return out
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.ruleHosts @0x141456a20 pclntab_size=384 conf=high
func ruleHosts(rules []*netboxpb.NetboxRule) []string {
	out := make([]string, 0, len(rules))
	for _, r := range rules {
		h := strings.ToLower(strings.TrimSpace(r.GetHost()))
		if h != "" {
			out = append(out, h)
		}
	}
	return out
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.hostCoveredBy @0x141456ba0 pclntab_size=224 conf=high
func hostCoveredBy(host string, patterns []string) bool {
	h := strings.ToLower(strings.TrimSpace(host))
	if h == "" {
		return false
	}
	for _, pat := range patterns {
		if hostMatches(h, pat) {
			return true
		}
	}
	return false
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.LegacyHostsIntersectPrimary @0x141456c80 pclntab_size=416 conf=high
func LegacyHostsIntersectPrimary(primaryHosts, legacyHosts []string) bool {
	primary := canonicalHosts(primaryHosts)
	if len(primary) == 0 {
		return false
	}
	if len(legacyHosts) == 0 {
		return true
	}
	legacy := canonicalHosts(legacyHosts)
	if len(legacy) == 0 {
		return false
	}
	for _, p := range primary {
		if hostCoveredBy(p, legacy) {
			return true
		}
	}
	for _, l := range legacy {
		if hostCoveredBy(l, primary) {
			return true
		}
	}
	return false
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.legacyCredentials @0x141456e20 pclntab_size=3456 conf=high
func legacyCredentials(auth *netboxpb.NetboxAuth) []legacyCredential {
	primaryOAuth := auth.GetOauth2()
	if primaryOAuth == nil || len(auth.GetLegacyOauth2Credentials()) == 0 {
		return nil
	}
	primaryHosts := ruleHosts(auth.GetRules())
	if len(primaryHosts) == 0 {
		return nil
	}

	seen := map[string]bool{
		credentialKey(auth): true,
	}

	var out []legacyCredential
	for _, entry := range auth.GetLegacyOauth2Credentials() {
		o := entry.GetOauth2()
		if o == nil || o.GetClientId() == "" {
			continue
		}
		provider := o.GetProvider()
		if provider == netboxpb.OAuth2Config_UNSPECIFIED {
			provider = primaryOAuth.GetProvider()
		}
		authURL := o.GetAuthUrl()
		tokenURL := o.GetTokenUrl()
		if provider == netboxpb.OAuth2Config_CUSTOM {
			if authURL == "" {
				authURL = primaryOAuth.GetAuthUrl()
			}
			if tokenURL == "" {
				tokenURL = primaryOAuth.GetTokenUrl()
			}
		}

		var hosts []string
		var rules []*netboxpb.NetboxRule
		if entryHosts := entry.GetHosts(); len(entryHosts) > 0 {
			if !LegacyHostsIntersectPrimary(primaryHosts, entryHosts) {
				continue
			}
			hosts = canonicalHosts(entryHosts)
			rules = make([]*netboxpb.NetboxRule, len(entryHosts))
			for i, h := range entryHosts {
				rules[i] = &netboxpb.NetboxRule{Host: h}
			}
		} else {
			hosts = primaryHosts
			rules = auth.GetRules()
		}

		synth := &netboxpb.NetboxAuth{
			Rules: rules,
			Auth: &netboxpb.NetboxAuth_Oauth2{
				Oauth2: &netboxpb.OAuth2Config{
					Provider:     provider,
					ClientId:     o.GetClientId(),
					ClientSecret: o.GetClientSecret(),
					Scopes:       slices.Clone(o.GetScopes()),
					AuthUrl:      authURL,
					TokenUrl:     tokenURL,
				},
			},
		}
		key := credentialKey(synth)
		if seen[key] {
			continue
		}
		seen[key] = true

		cfg, ok := convertAuthConfig(synth).(OAuth2Config)
		if !ok {
			continue
		}
		out = append(out, legacyCredential{
			storageKey: key,
			config:     cfg,
			hosts:      slices.Clone(hosts),
		})
	}
	return out
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.legacyStorageKeys @0x141457ba0 pclntab_size=192 conf=high
func legacyStorageKeys(auth *netboxpb.NetboxAuth) []string {
	creds := legacyCredentials(auth)
	if len(creds) == 0 {
		return nil
	}
	keys := make([]string, len(creds))
	for i, c := range creds {
		keys[i] = c.storageKey
	}
	return keys
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.hasDirectSecretChecked @0x141457c60 pclntab_size=192 conf=high
func hasDirectSecretChecked(key string, store authstore.Store) (bool, error) {
	val, err := store.Get(key)
	if err != nil {
		if errors.Is(err, authstore.ErrNotFound) {
			return false, nil
		}
		return false, err
	}
	return val != "", nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.resolveActiveAccounts @0x141457d20 pclntab_size=1152 conf=high
func resolveActiveAccounts(primaryBase string, legacy []legacyCredential, host string, filterHost bool, store authstore.Store) (string, []Account, *legacyCredential, error) {
	accts, err := storedAccountsChecked(primaryBase, store)
	if err != nil {
		return primaryBase, nil, nil, err
	}
	if len(accts) > 0 {
		return primaryBase, accts, nil, nil
	}
	for i := range legacy {
		lc := &legacy[i]
		laccts, lerr := storedAccountsChecked(lc.storageKey, store)
		if lerr != nil {
			return primaryBase, nil, nil, lerr
		}
		if len(laccts) == 0 {
			continue
		}
		hasDirect, derr := hasDirectSecretChecked(primaryBase, store)
		if derr != nil {
			return primaryBase, nil, nil, derr
		}
		if hasDirect {
			return primaryBase, nil, nil, nil
		}
		if filterHost && !hostCoveredBy(host, lc.hosts) {
			return primaryBase, nil, nil, nil
		}
		return lc.storageKey, laccts, lc, nil
	}
	return primaryBase, nil, nil, nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.activeAccountBase @0x1414581a0 pclntab_size=256 conf=high
func activeAccountBase(auth *netboxpb.NetboxAuth, store authstore.Store) (string, error) {
	base, _, _, err := resolveActiveAccounts(credentialKey(auth), legacyCredentials(auth), "", false, store)
	return base, err
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.activeAccounts @0x1414582a0 pclntab_size=256 conf=high
func activeAccounts(auth *netboxpb.NetboxAuth, store authstore.Store) ([]Account, error) {
	_, accts, _, err := resolveActiveAccounts(credentialKey(auth), legacyCredentials(auth), "", false, store)
	return accts, err
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.activeAccountOAuth @0x1414583a0 pclntab_size=1632 conf=high
func activeAccountOAuth(auth *netboxpb.NetboxAuth, host string, filterHost bool, store authstore.Store) (string, OAuth2Config, error) {
	primaryOAuth, ok := convertAuthConfig(auth).(OAuth2Config)
	if !ok {
		return "", OAuth2Config{}, nil
	}
	_, accts, activeLegacy, err := resolveActiveAccounts(credentialKey(auth), legacyCredentials(auth), host, filterHost, store)
	if err != nil || len(accts) == 0 {
		return "", OAuth2Config{}, err
	}
	chosen := accts[0]
	for _, a := range accts {
		if a.Default {
			chosen = a
			break
		}
	}
	cfg := primaryOAuth
	if activeLegacy != nil {
		cfg = activeLegacy.config
	}
	return chosen.StorageKey, cfg, nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.retireLegacyKeys @0x141458a00 pclntab_size=1312 conf=high
func retireLegacyKeys(legacyKeys []string, store authstore.Store) error {
	var errs []error
	for _, base := range legacyKeys {
		ids, lerr := listAccountIDsChecked(base, store)
		if lerr != nil {
			errs = append(errs, lerr)
			continue
		}
		for _, id := range ids {
			if serr := signOutSlot(base, id, store); serr != nil {
				errs = append(errs, serr)
			}
		}
	}
	return errors.Join(errs...)
}

package sandboxproxy

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"maps"
	"net/http"
	"slices"
	"strings"

	"golang.org/x/oauth2"

	"lsrestored/cortex/utils/authstore"
	netboxpb "lsrestored/gen/third_party/jetski/project_pb/netbox_config_go_proto"
)

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.cloneAuthRules @0x14144bfc0 pclntab_size=2688 conf=high
func cloneAuthRules(rules []AuthRule) []AuthRule {
	if len(rules) == 0 {
		return nil
	}
	out := make([]AuthRule, len(rules))
	for i, r := range rules {
		cp := r
		cp.Env = maps.Clone(r.Env)
		cp.CLIs = slices.Clone(r.CLIs)
		cp.legacyHosts = slices.Clone(r.legacyHosts)
		if o, ok := r.Config.(OAuth2Config); ok {
			o.Scopes = slices.Clone(o.Scopes)
			cp.Config = o
		}
		if len(r.legacy) > 0 {
			cp.legacy = make([]legacyCredential, len(r.legacy))
			for j, lc := range r.legacy {
				lcCopy := lc
				lcCopy.config.Scopes = slices.Clone(lc.config.Scopes)
				lcCopy.hosts = slices.Clone(lc.hosts)
				cp.legacy[j] = lcCopy
			}
		}
		out[i] = cp
	}
	return out
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.MatchingCLIRules @0x14144ca40 pclntab_size=1344 conf=high
func MatchingCLIRules(cfg *netboxpb.NetboxConfig, cli string) ([]AuthRule, error) {
	if cfg == nil || cli == "" {
		return nil, nil
	}
	authRules := authRulesFromConfig(cfg)
	var matched []AuthRule
	for _, r := range authRules {
		if r.Delivery != "env" || !slices.Contains(r.CLIs, cli) {
			continue
		}
		dup := false
		for _, existing := range matched {
			if existing.Name == r.Name {
				dup = true
				break
			}
		}
		if !dup {
			matched = append(matched, r)
		}
	}
	return cloneAuthRules(matched), nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.resolveCLIRules @0x14144cf80 pclntab_size=1888 conf=high
func resolveCLIRules(rules []AuthRule, store authstore.Store, cli, accountHint string) ([]AuthRule, error) {
	if len(rules) == 0 {
		return nil, nil
	}
	cloned := cloneAuthRules(rules)
	origKeys := make([]string, len(cloned))
	for i := range cloned {
		origKeys[i] = cloned[i].StorageKey
	}
	if err := resolveAccountsWithHostFilter(cloned, accountHint, cli, store, false); err != nil {
		return nil, err
	}
	var resolved []AuthRule
	for i, r := range cloned {
		if r.StorageKey != origKeys[i] {
			resolved = append(resolved, r)
			continue
		}
		secret, err := store.Get(r.StorageKey)
		if err == nil && secret != "" {
			resolved = append(resolved, r)
			continue
		}
		if errors.Is(err, authstore.ErrUnknownUser) {
			return nil, err
		}
		if r.Optional {
			continue
		}
		return nil, &cliNotSignedInError{
			needsAuthError: newCLINeedsAuthError(r, "not signed in"),
		}
	}
	if len(resolved) == 0 {
		return nil, nil
	}
	return resolved, nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.expandResolvedCLIRules @0x14144d6e0 pclntab_size=2240 conf=high
func expandResolvedCLIRules(ctx context.Context, rules []AuthRule, store authstore.Store) (map[string]string, error) {
	cache := newDefaultNeedsAuthCache()
	for _, r := range rules {
		scopedKey := userScopedKey(store, r.StorageKey)
		if entry, blocked := cache.Blocked(scopedKey); blocked {
			if storedFingerprint(store, r.StorageKey) == entry.CredHash {
				return nil, newCLINeedsAuthError(r, entry.Reason)
			}
			cache.Clear(scopedKey)
		}
	}

	env := make(map[string]string)
	for _, r := range rules {
		for k, tmpl := range r.Env {
			if _, exists := env[k]; exists {
				continue
			}
			val, err := expandEnvTemplate(ctx, tmpl, r, store)
			if err != nil {
				if errors.Is(err, ErrRemoteUnavailable) {
					return nil, fmt.Errorf("%s: %w", r.Name, err)
				}
				if !errors.Is(err, authstore.ErrUnknownUser) && ctx.Err() == nil {
					cache.Mark(userScopedKey(store, r.StorageKey), err.Error(), storedFingerprint(store, r.StorageKey))
				}
				return nil, newCLINeedsAuthError(r, err.Error())
			}
			env[k] = val
		}
	}
	return env, nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.CLIEnvForRules @0x14144dfa0 pclntab_size=416 conf=high
func CLIEnvForRules(ctx context.Context, rules []AuthRule, store authstore.Store, cli, accountHint string) (map[string]string, error) {
	if len(rules) == 0 {
		return nil, nil
	}
	pinned, err := authstore.PinnedScope(store)
	if err != nil {
		return nil, err
	}
	resolved, err := resolveCLIRules(rules, pinned, cli, accountHint)
	if err != nil || len(resolved) == 0 {
		return nil, err
	}
	return expandResolvedCLIRules(ctx, resolved, pinned)
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.CLIEnv @0x14144e140 pclntab_size=320 conf=high
func CLIEnv(ctx context.Context, cfg *netboxpb.NetboxConfig, store authstore.Store, cli, accountHint string) (map[string]string, error) {
	rules, err := MatchingCLIRules(cfg, cli)
	if err != nil || len(rules) == 0 {
		return nil, err
	}
	return CLIEnvForRules(ctx, rules, store, cli, accountHint)
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.newCLINeedsAuthError @0x14144e280 pclntab_size=288 conf=high
func newCLINeedsAuthError(rule AuthRule, reason string) *needsAuthError {
	_, accountID := splitAccountKey(rule.StorageKey)
	_, isOAuth := rule.Config.(OAuth2Config)
	return &needsAuthError{
		name:      rule.Name,
		reason:    reason,
		oauth:     isOAuth,
		accountID: accountID,
	}
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.SignInTarget @0x14144e3a0 pclntab_size=160 conf=high
func SignInTarget(err error) (name, accountID string, ok bool) {
	var authErr *needsAuthError
	if errors.As(err, &authErr) && authErr.oauth {
		return authErr.name, authErr.accountID, true
	}
	return "", "", false
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.WithSignInURL @0x14144e440 pclntab_size=480 conf=high
func WithSignInURL(err error, signInURL string) error {
	if signInURL == "" {
		return err
	}
	var authErr *needsAuthError
	if !errors.As(err, &authErr) {
		return err
	}
	cp := *authErr
	cp.signInURL = signInURL
	var cliErr *cliNotSignedInError
	if errors.As(err, &cliErr) {
		return &cliNotSignedInError{needsAuthError: &cp}
	}
	return &cp
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.RefreshCLIEnvForRules @0x14144e620 pclntab_size=2016 conf=high
func RefreshCLIEnvForRules(ctx context.Context, rules []AuthRule, store authstore.Store, cli, accountHint string) (map[string]string, error) {
	if len(rules) == 0 {
		return nil, nil
	}
	pinned, err := authstore.PinnedScope(store)
	if err != nil {
		return nil, err
	}
	resolved, err := resolveCLIRules(rules, pinned, cli, accountHint)
	if err != nil {
		return nil, err
	}
	cache := newDefaultNeedsAuthCache()
	for _, r := range resolved {
		deleteCachedTokenSource(r.StorageKey, pinned)
		oauthCfg, isOAuth := r.Config.(OAuth2Config)
		if !isOAuth || !canForceRefresh(pinned, r.StorageKey) {
			continue
		}
		fpBefore, err := oauthCfg.forceRefresh(ctx, r.StorageKey, pinned)
		if err != nil {
			if errors.Is(err, ErrRemoteUnavailable) {
				return nil, fmt.Errorf("%s: %w", r.Name, err)
			}
			if errors.Is(err, authstore.ErrUnknownUser) {
				return nil, err
			}
			if isPermanentRefreshFailure(err) {
				if storedFingerprint(pinned, r.StorageKey) == fpBefore {
					cache.Mark(userScopedKey(pinned, r.StorageKey), err.Error(), fpBefore)
				}
			}
			return nil, newCLINeedsAuthError(r, err.Error())
		}
	}
	return expandResolvedCLIRules(ctx, resolved, pinned)
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.canForceRefresh @0x14144ee00 pclntab_size=288 conf=high
func canForceRefresh(store authstore.Store, key string) bool {
	raw, err := store.Get(key)
	if err != nil || raw == "" {
		return false
	}
	if _, ok := parseRemoteSlot(raw); ok {
		return true
	}
	var tok oauth2.Token
	if err := json.Unmarshal([]byte(raw), &tok); err != nil {
		return false
	}
	return tok.RefreshToken != ""
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.storedFingerprint @0x14144ef20 pclntab_size=128 conf=high
func storedFingerprint(store authstore.Store, key string) string {
	raw, err := store.Get(key)
	if err != nil {
		return ""
	}
	return credFingerprint(raw)
}

// accountTokenSource implements oauth2.TokenSource backed by an OAuth2Config and authstore slot.
// Original type @0x14a3786c8 (size=160).
type accountTokenSource struct {
	oauth OAuth2Config
	key   string
	store authstore.Store
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.defaultAccountTokenSource @0x14144efa0 pclntab_size=1248 conf=high
func defaultAccountTokenSource(auth *netboxpb.NetboxAuth, host string, filterHost bool, store authstore.Store) (oauth2.TokenSource, error) {
	if _, ok := convertAuthConfig(auth).(OAuth2Config); !ok {
		return nil, fmt.Errorf("provider does not use OAuth")
	}
	if store == nil {
		var err error
		store, err = authstore.NewPluginAuthStore()
		if err != nil {
			return nil, err
		}
	}
	key, oauthCfg, err := activeAccountOAuth(auth, host, filterHost, store)
	if err != nil {
		return nil, err
	}
	if key == "" {
		return nil, ErrNotSignedIn
	}
	return &accountTokenSource{
		oauth: oauthCfg,
		key:   key,
		store: store,
	}, nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*accountTokenSource).Token @0x14144f480 pclntab_size=320 conf=high
func (s *accountTokenSource) Token() (*oauth2.Token, error) {
	ts, err := s.oauth.cachedTokenSource(context.Background(), s.key, s.store)
	if err != nil {
		return nil, err
	}
	return ts.Token()
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.DefaultAccountHeader @0x14144f5c0 pclntab_size=544 conf=high
func DefaultAccountHeader(auth *netboxpb.NetboxAuth, store authstore.Store) (http.Header, error) {
	cfg := convertAuthConfig(auth)
	if cfg == nil {
		return nil, fmt.Errorf("auth entry declares no credential mechanism")
	}
	if _, isOAuth := cfg.(OAuth2Config); isOAuth {
		return nil, fmt.Errorf("provider uses OAuth; use DefaultAccountTokenSource")
	}
	key, resolvedStore, err := defaultAccountKeyForHost(auth, "", false, store)
	if err != nil {
		return nil, err
	}
	req := &http.Request{Header: make(http.Header)}
	if err := cfg.Inject(req, key, resolvedStore, nil); err != nil {
		return nil, err
	}
	return req.Header, nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.EnvCredential @0x14144f7e0 pclntab_size=1472 conf=high
func EnvCredential(auth *netboxpb.NetboxAuth, store authstore.Store) (map[string]string, error) {
	if auth.GetDelivery() != "env" || len(auth.GetEnv()) == 0 {
		return nil, fmt.Errorf("provider does not deliver its credential through env")
	}
	if auth.GetOauth2() != nil {
		return nil, fmt.Errorf("provider uses OAuth; only api_key providers can fill env vars")
	}
	for name, tmpl := range auth.GetEnv() {
		if strings.Contains(tmpl, "{access_token}") {
			return nil, fmt.Errorf("env var %s: {access_token} requires an oauth2 provider", name)
		}
	}
	key, resolvedStore, err := defaultAccountKeyForHost(auth, "", false, store)
	if err != nil {
		return nil, err
	}
	rule := AuthRule{
		StorageKey: key,
		Config:     convertAuthConfig(auth),
	}
	out := make(map[string]string, len(auth.GetEnv()))
	for name, tmpl := range auth.GetEnv() {
		val, err := expandEnvTemplate(context.Background(), tmpl, rule, resolvedStore)
		if errors.Is(err, authstore.ErrNotFound) {
			return nil, ErrNotSignedIn
		}
		if err != nil {
			return nil, err
		}
		out[name] = val
	}
	return out, nil
}

// Folded artifact: defaultAccountRejectionMarker.func1 @0x1414729c0 (pclntab_size=256).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.defaultAccountRejectionMarker @0x14144fda0 pclntab_size=288 conf=high
func defaultAccountRejectionMarker(auth *netboxpb.NetboxAuth, host string, filterHost bool, store authstore.Store) (func(reason string), error) {
	key, resolvedStore, err := defaultAccountKeyForHost(auth, host, filterHost, store)
	if err != nil {
		return nil, err
	}
	return func(reason string) {
		raw, err := resolvedStore.Get(key)
		scopedKey := userScopedKey(resolvedStore, key)
		var secret string
		if err == nil {
			secret = raw
		}
		markNeedsAuthGlobal(scopedKey, reason, credFingerprint(secret))
	}, nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.defaultAccountKeyForHost @0x14144fec0 pclntab_size=800 conf=high
func defaultAccountKeyForHost(auth *netboxpb.NetboxAuth, host string, filterHost bool, store authstore.Store) (string, authstore.Store, error) {
	if store == nil {
		var err error
		store, err = authstore.NewPluginAuthStore()
		if err != nil {
			return "", nil, err
		}
	}
	_, accts, _, err := resolveActiveAccounts(credentialKey(auth), legacyCredentials(auth), host, filterHost, store)
	if err != nil {
		return "", nil, err
	}
	if len(accts) == 0 {
		return "", nil, ErrNotSignedIn
	}
	chosen := accts[0]
	for _, a := range accts {
		if a.Default {
			chosen = a
			break
		}
	}
	return chosen.StorageKey, store, nil
}

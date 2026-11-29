package sandboxproxy

import (
	"context"
	"fmt"
	"time"

	"lsrestored/cortex/utils/authstore"
	netboxpb "lsrestored/gen/third_party/jetski/project_pb/netbox_config_go_proto"
	"lsrestored/internal/shim/log"
)

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.convertAuthConfig @0x1414707c0 pclntab_size=1024 conf=high
func convertAuthConfig(auth *netboxpb.NetboxAuth) AuthConfig {
	if h := auth.GetHeaderAuth(); h != nil {
		return HeaderAuthConfig{
			Header:      h.GetHeader(),
			ValuePrefix: h.GetValuePrefix(),
		}
	}
	if auth.GetTokenAuth() != nil {
		return HeaderAuthConfig{
			Header:      "Authorization",
			ValuePrefix: "Bearer ",
		}
	}
	if o := auth.GetOauth2(); o != nil {
		provider := OAuth2ProviderCustom
		switch o.GetProvider() {
		case netboxpb.OAuth2Config_GOOGLE:
			provider = OAuth2ProviderGoogle
		case netboxpb.OAuth2Config_GITHUB:
			provider = OAuth2ProviderGitHub
		}
		return OAuth2Config{
			Provider:     provider,
			ClientID:     o.GetClientId(),
			ClientSecret: o.GetClientSecret(),
			Scopes:       o.GetScopes(),
			AuthURL:      o.GetAuthUrl(),
			TokenURL:     o.GetTokenUrl(),
		}
	}
	if auth.GetBasicAuth() != nil {
		return BasicAuthConfig{}
	}
	return nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.SignIn @0x141470bc0 pclntab_size=288 conf=high
func SignIn(auth *netboxpb.NetboxAuth, secret, accountID string, ui UI) (string, error) {
	store, err := authstore.NewPluginAuthStore()
	if err != nil {
		return "", err
	}
	return signIn(auth, secret, accountID, ui, store)
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.signIn @0x141470ce0 pclntab_size=2208 conf=high
func signIn(auth *netboxpb.NetboxAuth, secret, accountID string, ui UI, store authstore.Store) (string, error) {
	pinned, err := authstore.PinnedScope(store)
	if err != nil {
		return "", err
	}
	base := credentialKey(auth)
	if accountID == "" {
		accountID = defaultAccountID(base, pinned)
	}
	if accountID == "" {
		accountID = newAccountID(base, pinned)
	}
	key := base + "@" + accountID
	cfg := convertAuthConfig(auth)

	if oauthCfg, ok := cfg.(OAuth2Config); ok {
		if secret != "" {
			ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
			defer cancel()
			if err := defaultSignInBroker.completePaste(ctx, key, secret, pinned); err != nil {
				return "", err
			}
		} else {
			if err := oauthCfg.performOAuthFlow(key, pinned, ui); err != nil {
				return "", err
			}
		}
	} else {
		if secret == "" {
			return "", fmt.Errorf("a secret is required to sign in to a non-OAuth provider")
		}
		deleteCachedTokenSource(key, pinned)
		if err := pinned.Set(key, secret); err != nil {
			return "", err
		}
	}

	clearNeedsAuthGlobal(userScopedKey(pinned, key))
	defaultSignInBroker.clearLastError(base, pinned)
	storeIdentityBestEffort(auth, key, pinned)

	finalID, err := commitAccount(base, accountID, pinned)
	if err != nil {
		return "", err
	}
	if err := retireLegacyKeys(legacyStorageKeys(auth), pinned); err != nil {
		log.Warningf("Failed to retire legacy credential slots for %s: %v", base, err)
	}
	return finalID, nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.SignOut @0x141471580 pclntab_size=192 conf=high
func SignOut(auth *netboxpb.NetboxAuth, accountID string) error {
	store, err := authstore.NewPluginAuthStore()
	if err != nil {
		return err
	}
	return signOut(auth, accountID, store)
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.signOut @0x141471640 pclntab_size=2048 conf=high
func signOut(auth *netboxpb.NetboxAuth, accountID string, store authstore.Store) error {
	pinned, err := authstore.PinnedScope(store)
	if err != nil {
		return err
	}
	primaryBase := credentialKey(auth)
	legacy := legacyCredentials(auth)

	var (
		activeBase string
		accounts   []Account
		legacyKeys []string
	)
	if len(legacy) > 0 {
		activeBase, accounts, _, err = resolveActiveAccounts(primaryBase, legacy, "", false, pinned)
		if err != nil {
			return err
		}
		legacyKeys = make([]string, len(legacy))
		for i, lc := range legacy {
			legacyKeys[i] = lc.storageKey
		}
	} else {
		activeBase = primaryBase
	}

	if accountID == "" {
		if len(legacy) > 0 {
			var chosen Account
			var hasChosen bool
			for _, a := range accounts {
				if a.Default {
					chosen = a
					hasChosen = true
					break
				}
			}
			if !hasChosen && len(accounts) > 0 {
				chosen = accounts[0]
				hasChosen = true
			}
			if !hasChosen {
				defaultSignInBroker.clearLastError(primaryBase, pinned)
				return nil
			}
			accountID = chosen.ID
		} else {
			accountID = defaultAccountID(activeBase, pinned)
			if accountID == "" {
				defaultSignInBroker.clearLastError(primaryBase, pinned)
				return nil
			}
		}
	}

	if len(legacyKeys) > 0 && (len(accounts) == 0 || (len(accounts) == 1 && accounts[0].ID == accountID)) {
		var otherLegacy []string
		for _, k := range legacyKeys {
			if k != activeBase {
				otherLegacy = append(otherLegacy, k)
			}
		}
		if err := retireLegacyKeys(otherLegacy, pinned); err != nil {
			return err
		}
	}

	if err := signOutSlot(activeBase, accountID, pinned); err != nil {
		return err
	}
	if activeBase != primaryBase {
		defaultSignInBroker.clearLastError(primaryBase, pinned)
	}
	return nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.signOutSlot @0x141471e40 pclntab_size=480 conf=high
func signOutSlot(base, accountID string, store authstore.Store) error {
	key := base + "@" + accountID
	deleteCachedTokenSource(key, store)
	_ = store.Delete(key + "_IDENTITY")
	_ = store.Delete(key + "_LABEL")
	if err := store.Delete(key); err != nil {
		return err
	}
	clearNeedsAuthGlobal(userScopedKey(store, key))
	defaultSignInBroker.clearLastError(base, store)
	return removeAccountID(base, accountID, store)
}

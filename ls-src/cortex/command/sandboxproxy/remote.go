package sandboxproxy

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"time"

	"golang.org/x/oauth2"

	"lsrestored/cortex/utils/authstore"
	netboxpb "lsrestored/gen/third_party/jetski/project_pb/netbox_config_go_proto"
	"lsrestored/internal/shim/log"
)

// remoteSlot is the JSON payload persisted in authstore for a server-managed remote OAuth account.
// Original type @0x14a443188 / remoteSlot (size=88).
type remoteSlot struct {
	AccessToken    string    `json:"access_token,omitempty"`
	TokenType      string    `json:"token_type,omitempty"`
	Expiry         time.Time `json:"expiry,omitzero"`
	RemotePluginID string    `json:"remote_plugin_id"`
	RemoteAccount  string    `json:"remote_account,omitempty"`
}

// remoteTokenSource implements oauth2.TokenSource by fetching access tokens from the registered
// RemoteCredentialSource and caching them back into the slot.
// Original type @0x14a4425c0 (size=64).
type remoteTokenSource struct {
	key   string
	store authstore.Store
	cred  RemoteCredential
}

// Folded artifact: SetRemoteCredentialSource.deferwrap1 @0x1414745c0 (pclntab_size=64).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.SetRemoteCredentialSource @0x14146d300 pclntab_size=224 conf=high
func SetRemoteCredentialSource(src RemoteCredentialSource) {
	remoteCredMu.Lock()
	defer remoteCredMu.Unlock()
	remoteCredSource = src
}

// Folded artifact: currentRemoteCredentialSource.deferwrap1 @0x141474600 (pclntab_size=64).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.currentRemoteCredentialSource @0x14146d3e0 pclntab_size=224 conf=high
func currentRemoteCredentialSource() RemoteCredentialSource {
	remoteCredMu.RLock()
	defer remoteCredMu.RUnlock()
	return remoteCredSource
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.parseRemoteSlot @0x14146d4c0 pclntab_size=352 conf=high
func parseRemoteSlot(raw string) (remoteSlot, bool) {
	var slot remoteSlot
	if err := json.Unmarshal([]byte(raw), &slot); err != nil || slot.RemotePluginID == "" {
		return remoteSlot{}, false
	}
	return slot, true
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.saveRemoteSlot @0x14146d620 pclntab_size=448 conf=high
func saveRemoteSlot(store authstore.Store, key string, cred RemoteCredential, tok *oauth2.Token) error {
	slot := remoteSlot{
		RemotePluginID: cred.PluginID,
		RemoteAccount:  cred.Account,
	}
	if tok != nil {
		slot.AccessToken = tok.AccessToken
		slot.TokenType = tok.TokenType
		slot.Expiry = tok.Expiry
	}
	data, err := json.Marshal(slot)
	if err != nil {
		return err
	}
	return store.Set(key, string(data))
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.fetchRemoteToken @0x14146d7e0 pclntab_size=1536 conf=high
func fetchRemoteToken(ctx context.Context, store authstore.Store, key string, cred RemoteCredential, forceRefresh bool) (*oauth2.Token, error) {
	src := currentRemoteCredentialSource()
	if src == nil {
		return nil, fmt.Errorf("%w: %s is signed in through the server", ErrRemoteUnavailable, key)
	}
	callCtx, cancel := context.WithTimeout(ctx, 30*time.Second)
	defer cancel()

	tok, err := src.AccessToken(callCtx, cred, forceRefresh)
	if err != nil {
		if (errors.Is(err, context.DeadlineExceeded) || errors.Is(err, context.Canceled)) && !errors.Is(err, ErrRemoteUnavailable) {
			err = fmt.Errorf("%w: %w", ErrRemoteUnavailable, err)
		}
		return nil, fmt.Errorf("getting a token for %s from the server: %w", key, err)
	}
	if tok == nil || tok.AccessToken == "" {
		return nil, fmt.Errorf("the server returned no token for %s", key)
	}
	_ = saveRemoteSlot(store, key, cred, tok)
	return tok, nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*remoteTokenSource).Token @0x14146dde0 pclntab_size=128 conf=high
func (r *remoteTokenSource) Token() (*oauth2.Token, error) {
	return fetchRemoteToken(context.Background(), r.store, r.key, r.cred, false)
}

// Folded artifact: SyncRemoteAccounts.func1 @0x141474640 (pclntab_size=448).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.SyncRemoteAccounts @0x14146de60 pclntab_size=3168 conf=high
func SyncRemoteAccounts(ctx context.Context, auth *netboxpb.NetboxAuth, remotePluginID string, accounts []string, store authstore.Store) (changed bool, err error) {
	if remotePluginID == "" && len(accounts) != 0 {
		return false, errors.New("a server plugin ID is required for its accounts")
	}
	if _, ok := convertAuthConfig(auth).(OAuth2Config); !ok {
		return false, errors.New("only OAuth providers can be signed in through the server")
	}
	if store == nil {
		store, err = authstore.NewPluginAuthStore()
		if err != nil {
			return false, err
		}
	}
	pinned, err := authstore.PinnedScope(store)
	if err != nil {
		return false, err
	}
	base := credentialKey(auth)
	want := make(map[string]bool, len(accounts))
	for _, a := range accounts {
		want[a] = true
	}
	kept := make(map[string]bool)
	retiredLegacy := false
	legacyKeys := legacyStorageKeys(auth)

	defer func() {
		if len(legacyKeys) > 0 && !retiredLegacy && changed && len(kept) > 0 {
			if retireErr := retireLegacyKeys(legacyKeys, pinned); retireErr != nil {
				log.Warningf("Failed to retire legacy credential slots for %s: %v", base, retireErr)
			}
		}
	}()

	ids, _ := listAccountIDsChecked(base, pinned)
	for _, id := range ids {
		key := base + "@" + id
		raw, err := pinned.Get(key)
		if err != nil {
			continue
		}
		slot, ok := parseRemoteSlot(raw)
		if !ok {
			continue
		}
		keep := slot.RemotePluginID == remotePluginID && want[slot.RemoteAccount] && !kept[slot.RemoteAccount]
		if keep {
			kept[slot.RemoteAccount] = true
			if _, blocked := NeedsAuthState(key, pinned); blocked {
				cred := RemoteCredential{
					PluginID: slot.RemotePluginID,
					Account:  slot.RemoteAccount,
				}
				if _, fetchErr := fetchRemoteToken(ctx, pinned, key, cred, true); fetchErr == nil {
					deleteCachedTokenSource(key, pinned)
					clearNeedsAuthGlobal(userScopedKey(pinned, key))
					changed = true
				}
			}
			continue
		}
		if len(legacyKeys) > 0 && !retiredLegacy {
			if err := retireLegacyKeys(legacyKeys, pinned); err != nil {
				return changed, err
			}
			retiredLegacy = true
		}
		if err := signOutSlot(base, id, pinned); err != nil {
			return changed, err
		}
		changed = true
	}

	for _, acct := range accounts {
		if kept[acct] {
			continue
		}
		kept[acct] = true
		id := newAccountID(base, pinned)
		key := base + "@" + id
		deleteCachedTokenSource(key, pinned)
		cred := RemoteCredential{
			PluginID: remotePluginID,
			Account:  acct,
		}
		if err := saveRemoteSlot(pinned, key, cred, nil); err != nil {
			return changed, err
		}
		if acct != "" {
			if err := pinned.Set(key+"_IDENTITY", acct); err != nil {
				return changed, err
			}
		}
		if err := registerAccountID(base, id, pinned); err != nil {
			return changed, err
		}
		clearNeedsAuthGlobal(userScopedKey(pinned, key))
		changed = true
	}
	return changed, nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.AccountRemoteCredential @0x14146eac0 pclntab_size=448 conf=high
func AccountRemoteCredential(storageKey string, store authstore.Store) (RemoteCredential, bool) {
	if store == nil {
		var err error
		store, err = authstore.NewPluginAuthStore()
		if err != nil {
			return RemoteCredential{}, false
		}
	}
	raw, err := store.Get(storageKey)
	if err != nil {
		return RemoteCredential{}, false
	}
	slot, ok := parseRemoteSlot(raw)
	if !ok {
		return RemoteCredential{}, false
	}
	return RemoteCredential{
		PluginID: slot.RemotePluginID,
		Account:  slot.RemoteAccount,
	}, true
}

package sandboxproxy

import (
	"encoding/json"
	"errors"
	"fmt"
	"slices"
	"strconv"
	"strings"
	"unicode"
	"unicode/utf8"

	"lsrestored/cortex/utils/authstore"
	netboxpb "lsrestored/gen/third_party/jetski/project_pb/netbox_config_go_proto"
	"lsrestored/internal/shim/log"
)

const maxAccountLabelRunes = 40

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.splitAccountKey @0x1414445e0 pclntab_size=192 conf=high
func splitAccountKey(key string) (base, accountID string) {
	idx := strings.LastIndex(key, "@")
	if idx < 0 {
		return key, ""
	}
	return key[:idx], key[idx+1:]
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.listAccountIDsChecked @0x1414446a0 pclntab_size=672 conf=high
func listAccountIDsChecked(base string, store authstore.Store) ([]string, error) {
	raw, err := store.Get(base + "_ACCOUNTS")
	if err != nil {
		if errors.Is(err, authstore.ErrNotFound) {
			return nil, nil
		}
		return nil, err
	}
	if raw == "" {
		return nil, nil
	}
	var ids []string
	if err := json.Unmarshal([]byte(raw), &ids); err != nil {
		return nil, fmt.Errorf("corrupted accounts index %s: %w", base+"_ACCOUNTS", err)
	}
	return ids, nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.checkUserKnown @0x141444940 pclntab_size=224 conf=high
func checkUserKnown(base string, store authstore.Store) error {
	_, err := store.Get(base + "_ACCOUNTS")
	if errors.Is(err, authstore.ErrUnknownUser) {
		return err
	}
	return nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.saveAccountIDs @0x141444a20 pclntab_size=384 conf=high
func saveAccountIDs(base string, store authstore.Store, ids []string) error {
	key := base + "_ACCOUNTS"
	if len(ids) == 0 {
		return store.Delete(key)
	}
	data, err := json.Marshal(ids)
	if err != nil {
		return err
	}
	return store.Set(key, string(data))
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.registerAccountID @0x141444ba0 pclntab_size=448 conf=high
func registerAccountID(base, accountID string, store authstore.Store) error {
	ids, err := listAccountIDsChecked(base, store)
	if err != nil {
		return err
	}
	if slices.Contains(ids, accountID) {
		return nil
	}
	ids = append(ids, accountID)
	return saveAccountIDs(base, store, ids)
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.removeAccountID @0x141444d60 pclntab_size=768 conf=high
func removeAccountID(base, accountID string, store authstore.Store) error {
	ids, err := listAccountIDsChecked(base, store)
	if err != nil {
		return err
	}
	filtered := make([]string, 0, len(ids))
	for _, id := range ids {
		if id != accountID {
			filtered = append(filtered, id)
		}
	}
	if len(filtered) == len(ids) {
		return nil
	}
	clearDefault := len(filtered) == 0
	if !clearDefault {
		def, err := store.Get(base + "_DEFAULT")
		if err == nil && def == accountID {
			clearDefault = true
		}
	}
	if clearDefault {
		if err := store.Delete(base + "_DEFAULT"); err != nil {
			return err
		}
	}
	return saveAccountIDs(base, store, filtered)
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.adoptAccountIdentity @0x141445060 pclntab_size=1600 conf=high
func adoptAccountIdentity(base, accountID string, store authstore.Store) string {
	slotKey := base + "@" + accountID
	identity, err := store.Get(slotKey + "_IDENTITY")
	if err != nil || identity == "" {
		return accountID
	}

	ids, _ := listAccountIDsChecked(base, store)
	var existingID string
	var existingKey string
	for _, other := range ids {
		if other == accountID {
			continue
		}
		k := base + "@" + other
		otherID, err := store.Get(k + "_IDENTITY")
		if err == nil && strings.EqualFold(identity, otherID) {
			existingID = other
			existingKey = k
			break
		}
	}
	if existingID == "" {
		return accountID
	}

	secret, err := store.Get(slotKey)
	if err != nil || secret == "" {
		return accountID
	}

	wasDefault := defaultAccountID(base, store) == accountID

	deleteCachedTokenSource(existingKey, store)
	if err := store.Set(existingKey, secret); err != nil {
		return accountID
	}
	if err := store.Set(existingKey+"_IDENTITY", identity); err != nil {
		return accountID
	}
	if label, err := store.Get(slotKey + "_LABEL"); err == nil && label != "" {
		if existingLabel, err := store.Get(existingKey + "_LABEL"); err != nil || existingLabel == "" {
			_ = store.Set(existingKey+"_LABEL", label)
		}
	}

	deleteCachedTokenSource(slotKey, store)
	if err := store.Delete(slotKey); err != nil {
		return existingID
	}
	if err := store.Delete(slotKey + "_IDENTITY"); err != nil {
		return existingID
	}
	_ = store.Delete(slotKey + "_LABEL")
	if err := removeAccountID(base, accountID, store); err != nil {
		return existingID
	}
	if wasDefault {
		_ = store.Set(base+"_DEFAULT", existingID)
	}
	return existingID
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.commitAccount @0x1414456a0 pclntab_size=256 conf=high
func commitAccount(base, accountID string, store authstore.Store) (string, error) {
	adopted := adoptAccountIdentity(base, accountID, store)
	if adopted != accountID {
		return adopted, nil
	}
	return accountID, registerAccountID(base, accountID, store)
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.newAccountID @0x1414457a0 pclntab_size=416 conf=high
func newAccountID(base string, store authstore.Store) string {
	ids, _ := listAccountIDsChecked(base, store)
	used := make(map[string]bool, len(ids))
	for _, id := range ids {
		used[id] = true
	}
	for n := 1; ; n++ {
		cand := strconv.Itoa(n)
		if !used[cand] {
			return cand
		}
	}
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.NewAccountID @0x141445940 pclntab_size=224 conf=high
func NewAccountID(auth *netboxpb.NetboxAuth, store authstore.Store) (string, error) {
	if store == nil {
		var err error
		store, err = authstore.NewPluginAuthStore()
		if err != nil {
			return "", err
		}
	}
	return newAccountID(credentialKey(auth), store), nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.ListAccounts @0x141445a20 pclntab_size=192 conf=high
func ListAccounts(auth *netboxpb.NetboxAuth, store authstore.Store) ([]Account, error) {
	if store == nil {
		var err error
		store, err = authstore.NewPluginAuthStore()
		if err != nil {
			return nil, err
		}
	}
	return activeAccounts(auth, store)
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.storedAccountsChecked @0x141445ae0 pclntab_size=1376 conf=high
func storedAccountsChecked(base string, store authstore.Store) ([]Account, error) {
	ids, err := listAccountIDsChecked(base, store)
	if err != nil {
		return nil, err
	}
	var accounts []Account
	for _, id := range ids {
		slotKey := base + "@" + id
		secret, err := store.Get(slotKey)
		if err != nil {
			if errors.Is(err, authstore.ErrNotFound) {
				continue
			}
			return nil, err
		}
		if secret == "" {
			continue
		}
		identity, _ := store.Get(slotKey + "_IDENTITY")
		label, _ := store.Get(slotKey + "_LABEL")
		alias := identity
		if alias == "" {
			alias = "account-" + id
		}
		accounts = append(accounts, Account{
			ID:         id,
			Alias:      alias,
			Identity:   identity,
			Label:      label,
			StorageKey: slotKey,
		})
	}
	if len(accounts) == 0 {
		return nil, nil
	}
	defID, err := store.Get(base + "_DEFAULT")
	if err != nil {
		defID = ""
	}
	defIdx := -1
	for i := range accounts {
		if accounts[i].ID == defID {
			defIdx = i
			break
		}
	}
	if defIdx < 0 {
		defIdx = 0
	}
	accounts[defIdx].Default = true
	return accounts, nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.defaultAccountID @0x141446040 pclntab_size=384 conf=high
func defaultAccountID(base string, store authstore.Store) string {
	accounts, _ := storedAccountsChecked(base, store)
	for _, acct := range accounts {
		if acct.Default {
			return acct.ID
		}
	}
	if len(accounts) > 0 {
		return accounts[0].ID
	}
	return ""
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.SetDefaultAccount @0x1414461c0 pclntab_size=224 conf=high
func SetDefaultAccount(auth *netboxpb.NetboxAuth, accountID string) error {
	store, err := authstore.NewPluginAuthStore()
	if err != nil {
		return err
	}
	base, err := activeAccountBase(auth, store)
	if err != nil {
		return err
	}
	return setDefaultAccount(base, accountID, store)
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.setDefaultAccount @0x1414462a0 pclntab_size=192 conf=high
func setDefaultAccount(base, accountID string, store authstore.Store) error {
	if err := checkAccount(base, accountID, store); err != nil {
		return err
	}
	return store.Set(base+"_DEFAULT", accountID)
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.checkAccount @0x141446360 pclntab_size=832 conf=high
func checkAccount(base, accountID string, store authstore.Store) error {
	secret, err := store.Get(base + "@" + accountID)
	if err != nil || secret == "" {
		if errors.Is(err, authstore.ErrUnknownUser) {
			return err
		}
		return fmt.Errorf("account %q: %w", accountID, ErrAccountNotFound)
	}
	ids, _ := listAccountIDsChecked(base, store)
	if !slices.Contains(ids, accountID) {
		return fmt.Errorf("account %q: %w", accountID, ErrAccountNotFound)
	}
	return nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.SetAccountLabel @0x1414466a0 pclntab_size=288 conf=high
func SetAccountLabel(auth *netboxpb.NetboxAuth, accountID, label string) error {
	store, err := authstore.NewPluginAuthStore()
	if err != nil {
		return err
	}
	base, err := activeAccountBase(auth, store)
	if err != nil {
		return err
	}
	return setAccountLabel(base, accountID, label, store)
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.setAccountLabel @0x1414467c0 pclntab_size=992 conf=high
func setAccountLabel(base, accountID, label string, store authstore.Store) error {
	label = strings.TrimSpace(label)
	if utf8.RuneCountInString(label) > maxAccountLabelRunes {
		return fmt.Errorf("%w: longer than %d characters", ErrInvalidAccountLabel, maxAccountLabelRunes)
	}
	if strings.IndexFunc(label, unicode.IsControl) >= 0 {
		return fmt.Errorf("%w: contains control characters", ErrInvalidAccountLabel)
	}
	if err := checkAccount(base, accountID, store); err != nil {
		return err
	}
	labelKey := base + "@" + accountID + "_LABEL"
	if label == "" {
		return store.Delete(labelKey)
	}
	return store.Set(labelKey, label)
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.accountMatches @0x141446ba0 pclntab_size=192 conf=high
func accountMatches(a Account, hint string) bool {
	if strings.EqualFold(hint, a.Alias) {
		return true
	}
	if a.Identity != "" && strings.EqualFold(hint, a.Identity) {
		return true
	}
	return hint == a.ID
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.resolveCacheKey @0x141446c60 pclntab_size=992 conf=high
func resolveCacheKey(base string, legacy []legacyCredential) string {
	if len(legacy) == 0 {
		return base
	}
	var b strings.Builder
	b.WriteString(base)
	for _, lc := range legacy {
		b.WriteByte(0)
		b.WriteString(lc.storageKey)
	}
	return b.String()
}

// accountHintNoMatchError is returned when AGY_ACCOUNT matches no signed-in account.
// Original type size=16.
type accountHintNoMatchError struct {
	msg string
}

// Folded autogenerated pointer-receiver wrapper: (*accountHintNoMatchError).Error @0x14147ae60 (pclntab_size=32).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.accountHintNoMatchError.Error @0x141447040 pclntab_size=32 conf=high
func (e accountHintNoMatchError) Error() string {
	return e.msg
}

// Folded autogenerated pointer-receiver wrapper: (*accountHintNoMatchError).Is @0x14147ae80 (pclntab_size=128).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.accountHintNoMatchError.Is @0x141447060 pclntab_size=128 conf=high
func (e accountHintNoMatchError) Is(target error) bool {
	return target == ErrAccountHintNoMatch
}

// resolvedAccount caches the selected storage key and optional legacy credential for a resolveCacheKey.
// Original type size=24.
type resolvedAccount struct {
	storageKey string
	legacy     *legacyCredential
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.resolveAccountsWithHostFilter @0x1414470e0 pclntab_size=5792 conf=high
func resolveAccountsWithHostFilter(rules []AuthRule, hint, cli string, store authstore.Store, filterByHost bool) error {
	cache := make(map[string]resolvedAccount)
	var (
		matched      bool
		allAvailable []string
		cliAvailable []string
		firstErr     error
	)

	for i := range rules {
		r := rules[i]
		ck := resolveCacheKey(r.StorageKey, r.legacy)
		res, ok := cache[ck]
		if !ok {
			_, accts, legacy, err := resolveActiveAccounts(r.StorageKey, r.legacy, "", false, store)
			if err != nil {
				if errors.Is(err, authstore.ErrUnknownUser) {
					if hint != "" {
						return err
					}
				} else {
					if !filterByHost {
						return err
					}
					if firstErr == nil {
						firstErr = err
					}
					log.Warningf("Failed to resolve accounts for %s (%s): %v", r.Name, r.StorageKey, err)
				}
				accts = nil
				legacy = nil
			}

			var selectedKey string
			for _, acct := range accts {
				if !slices.Contains(allAvailable, acct.Alias) {
					allAvailable = append(allAvailable, acct.Alias)
				}
				if cli != "" && slices.Contains(r.CLIs, cli) && !slices.Contains(cliAvailable, acct.Alias) {
					cliAvailable = append(cliAvailable, acct.Alias)
				}
				if selectedKey == "" && hint != "" && accountMatches(acct, hint) {
					selectedKey = acct.StorageKey
					matched = true
				}
			}

			if selectedKey == "" && len(accts) > 0 {
				var chosen Account
				chosenIdx := -1
				for j := range accts {
					if accts[j].Default {
						chosenIdx = j
						break
					}
				}
				if chosenIdx >= 0 {
					chosen = accts[chosenIdx]
				} else {
					chosen = accts[0]
				}
				selectedKey = chosen.StorageKey
			}

			res = resolvedAccount{
				storageKey: selectedKey,
				legacy:     legacy,
			}
			cache[ck] = res
		}

		apply := false
		if res.storageKey != "" {
			if res.legacy != nil && filterByHost {
				apply = hostCoveredBy(r.Host, res.legacy.hosts)
			} else {
				apply = true
			}
		}
		if apply {
			rules[i].StorageKey = res.storageKey
			if res.legacy != nil {
				cfg := res.legacy.config
				cfg.Interactive = false
				if orig, ok := rules[i].Config.(OAuth2Config); ok {
					cfg.ExpectedEmail = orig.ExpectedEmail
				}
				rules[i].Config = cfg
				rules[i].usingLegacy = true
				rules[i].legacyHosts = slices.Clone(res.legacy.hosts)
			}
		}
	}

	if hint == "" || matched {
		return nil
	}
	if firstErr != nil {
		return firstErr
	}
	if len(allAvailable) > 0 {
		avail := allAvailable
		if len(cliAvailable) > 0 {
			avail = cliAvailable
		}
		return accountHintNoMatchError{
			msg: fmt.Sprintf("AGY_ACCOUNT=%q matches no signed-in account; available accounts: %s", hint, strings.Join(avail, ", ")),
		}
	}
	if len(rules) > 0 {
		if err := checkUserKnown(rules[0].StorageKey, store); err != nil {
			return err
		}
	}
	return accountHintNoMatchError{
		msg: fmt.Sprintf("AGY_ACCOUNT=%q matches no signed-in account (none are signed in); connect an account in the Plugins Manager (or with /plugin in the CLI)", hint),
	}
}

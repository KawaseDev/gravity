package authstore

import (
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"sync"

	"lsrestored/internal/shim/log"
)

const credentialScopeEnvVar = "ANTIGRAVITY_CREDENTIAL_SCOPE"

// ErrUnknownUser is returned when a user-scoped credential operation is attempted
// before the signed-in user identity can be resolved.
// Original global @ 0x14c7556c0: "signed-in user is not known yet".
// UNCERTAIN(exported sentinel variable name was stripped; error text is exact and mirrors type unknownUserStore)
var ErrUnknownUser = errors.New("signed-in user is not known yet")

var (
	userIDResolverMu sync.RWMutex          // glob @ 0x14c87ffe0
	userIDResolver   func() (string, bool) // glob @ 0x14c87fff8

	saveScopeMu    sync.Mutex // glob @ 0x14c880000
	lastSavedScope string     // glob @ 0x14c880008 / 0x14c880010
	hasSavedScope  bool       // glob @ 0x14c880018
)

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.SetUserIDResolver @0x1411c9520 pclntab_size=192 conf=high
func SetUserIDResolver(fn func() (string, bool)) {
	userIDResolverMu.Lock()
	defer userIDResolverMu.Unlock()
	userIDResolver = fn
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.UserScope @0x1411c95e0 pclntab_size=256 conf=high
func UserScope() (string, bool) {
	userIDResolverMu.RLock()
	resolver := userIDResolver
	userIDResolverMu.RUnlock()

	if resolver != nil {
		if userID, ok := resolver(); ok {
			scope := scopeForUserID(userID)
			saveScope(scope)
			return scope, true
		}
		return savedScope()
	}

	if scope, ok := os.LookupEnv(credentialScopeEnvVar); ok {
		return scope, true
	}
	if scope, ok := savedScope(); ok {
		return scope, true
	}
	return "", true
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.scopeForUserID @0x1411c96e0 pclntab_size=352 conf=high
func scopeForUserID(userID string) string {
	if userID == "" {
		return ""
	}
	sum := sha256.Sum256([]byte(userID))
	return "u" + hex.EncodeToString(sum[:])[:16]
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.scopeFilePath @0x1411c9840 pclntab_size=128 conf=high
func scopeFilePath() (string, error) {
	dir, err := userConfigDir()
	if err != nil {
		return "", err
	}
	return filepath.Join(dir, "antigravity", "credential-user-scope"), nil
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.saveScope @0x1411c98c0 pclntab_size=704 conf=high
func saveScope(scope string) {
	saveScopeMu.Lock()
	defer saveScopeMu.Unlock()

	if hasSavedScope && lastSavedScope == scope {
		return
	}
	path, err := scopeFilePath()
	if err != nil {
		return
	}
	if scope == "" {
		err = os.Remove(path)
		if errors.Is(err, os.ErrNotExist) {
			err = nil
		}
	} else {
		err = writeFileAtomic(path, []byte(scope))
	}
	if err != nil {
		log.Warningf("Failed to save the credential user scope: %v", err)
		return
	}
	lastSavedScope = scope
	hasSavedScope = true
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.savedScope @0x1411c9b80 pclntab_size=96 conf=high
func savedScope() (string, bool) {
	path, err := scopeFilePath()
	if err != nil {
		return "", false
	}
	data, err := os.ReadFile(path)
	if err != nil {
		return "", false
	}
	scope := strings.TrimSpace(string(data))
	return scope, scope != ""
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.ClearSavedScope @0x1411c9be0 pclntab_size=448 conf=high
func ClearSavedScope() {
	saveScopeMu.Lock()
	defer saveScopeMu.Unlock()

	lastSavedScope = ""
	hasSavedScope = false
	path, err := scopeFilePath()
	if err != nil {
		return
	}
	if err := os.Remove(path); err != nil && !errors.Is(err, os.ErrNotExist) {
		log.Warningf("Failed to clear the credential user scope: %v", err)
	}
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.writeFileAtomic @0x1411c9da0 pclntab_size=672 conf=high
func writeFileAtomic(path string, data []byte) error {
	if err := os.MkdirAll(filepath.Dir(path), 0o700); err != nil {
		return err
	}
	tmp, err := os.CreateTemp(filepath.Dir(path), "."+filepath.Base(path)+"-*")
	if err != nil {
		return err
	}
	tmpName := tmp.Name()
	defer os.Remove(tmpName)

	if _, err := tmp.Write(data); err != nil {
		tmp.Close()
		return err
	}
	if err := tmp.Close(); err != nil {
		return err
	}
	return os.Rename(tmpName, path)
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.WithUserScope @inlined pclntab_size=0 conf=high
func WithUserScope(inner Store) Store {
	return userScopedStore{inner: inner}
}

// userScopedStore dynamically resolves the active user scope on each operation.
// Original type @ 0x14a58eb70 (size=16: inner Store @0).
type userScopedStore struct {
	inner Store
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.userScopedStore.PinnedScope @0x1411ca040 pclntab_size=224 conf=high
func (u userScopedStore) PinnedScope() (Store, error) {
	scope, ok := UserScope()
	if !ok {
		return nil, ErrUnknownUser
	}
	if scope == "" {
		return u.inner, nil
	}
	return scopedStore{
		inner:  u.inner,
		prefix: scope + "/",
	}, nil
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.userScopedStore.current @inlined pclntab_size=0 conf=high
func (u userScopedStore) current() Store {
	s, err := u.PinnedScope()
	if err != nil {
		return unknownUserStore{}
	}
	return s
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.userScopedStore.ScopedKey @0x1411ca120 pclntab_size=256 conf=high
func (u userScopedStore) ScopedKey(key string) string {
	return ScopedKey(u.current(), key)
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.userScopedStore.Get @0x1411ca220 pclntab_size=128 conf=high
func (u userScopedStore) Get(key string) (string, error) {
	return u.current().Get(key)
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.userScopedStore.Set @0x1411ca2a0 pclntab_size=192 conf=high
func (u userScopedStore) Set(key, value string) error {
	return u.current().Set(key, value)
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.userScopedStore.Delete @0x1411ca360 pclntab_size=128 conf=high
func (u userScopedStore) Delete(key string) error {
	return u.current().Delete(key)
}

// unknownUserStore rejects all secret operations when the signed-in user is not known yet.
// Original type @ 0x14a302490 (size=0).
type unknownUserStore struct{}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.unknownUserStore.ScopedKey @0x1411ca3e0 pclntab_size=96 conf=high
func (unknownUserStore) ScopedKey(key string) string {
	return "?/" + key
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.unknownUserStore.Get @0x1411ca440 pclntab_size=224 conf=high
func (unknownUserStore) Get(key string) (string, error) {
	return "", fmt.Errorf("%w: cannot read %s", ErrUnknownUser, key)
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.unknownUserStore.Set @0x1411ca520 pclntab_size=256 conf=high
func (unknownUserStore) Set(key, _ string) error {
	return fmt.Errorf("%w: cannot write %s", ErrUnknownUser, key)
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.unknownUserStore.Delete @0x1411ca620 pclntab_size=224 conf=high
func (unknownUserStore) Delete(key string) error {
	return fmt.Errorf("%w: cannot delete %s", ErrUnknownUser, key)
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.PinnedScope @0x1411ca700 pclntab_size=224 conf=high
func PinnedScope(s Store) (Store, error) {
	if p, ok := s.(interface{ PinnedScope() (Store, error) }); ok {
		return p.PinnedScope()
	}
	return s, nil
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.ScopedKey @inlined pclntab_size=0 conf=high
func ScopedKey(s Store, key string) string {
	if sc, ok := s.(interface{ ScopedKey(string) string }); ok {
		return sc.ScopedKey(key)
	}
	return key
}

// scopedStore prefixes every key with prefix before delegating to inner.
// Original type @ 0x14a555d20 (size=32: inner Store @0, prefix string @16).
type scopedStore struct {
	inner  Store
	prefix string
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.scopedStore.ScopedKey @0x1411ca7e0 pclntab_size=288 conf=high
func (s scopedStore) ScopedKey(key string) string {
	return ScopedKey(s.inner, s.prefix+key)
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.scopedStore.Get @0x1411ca900 pclntab_size=160 conf=high
func (s scopedStore) Get(key string) (string, error) {
	return s.inner.Get(s.prefix + key)
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.scopedStore.Set @0x1411ca9a0 pclntab_size=224 conf=high
func (s scopedStore) Set(key, value string) error {
	return s.inner.Set(s.prefix+key, value)
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.scopedStore.Delete @0x1411caa80 pclntab_size=160 conf=high
func (s scopedStore) Delete(key string) error {
	return s.inner.Delete(s.prefix + key)
}

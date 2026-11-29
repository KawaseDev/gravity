// Package authstore provides credential storage backed by the OS keyring with
// file-based overflow/fallback and per-user credential scoping.
package authstore

import (
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"sync"

	"lsrestored/internal/shim/log"
)

const (
	pluginKeychainService = "antigravity.plugins"
	keychainProbeKey      = "agy-keychain-probe"
)

// ErrNotFound is returned when a secret key does not exist in the store.
// Original global @ 0x14c7556b0: "secret not found".
var ErrNotFound = errors.New("secret not found")

// useKeychain controls whether OS keyring probing is attempted before falling
// back to file-based storage.
// UNCERTAIN(0x14abe934c is a 1-byte bool var initialized to 0x01 in the Windows binary, read only in newUnscopedPluginAuthStore; exact identifier and whether initialized as literal true or platform check e.g. runtime.GOOS == "darwin" || runtime.GOOS == "windows" is uncertain)
var useKeychain = true

// Store is the secret key-value storage interface.
// Original type @ 0x149fb0da8.
type Store interface {
	Get(key string) (string, error)
	Set(key, value string) error
	Delete(key string) error
}

// keychainStore delegates secret storage to the active OS keyring provider.
// Original type @ 0x14a14dc10 (size=0).
type keychainStore struct{}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.keychainStore.Get @0x1411c7480 pclntab_size=576 conf=high
func (keychainStore) Get(key, service string) (string, error) {
	val, err := activeKeyring.Get(service, key)
	if err != nil {
		if errors.Is(err, errKeyringNotFound) {
			return "", fmt.Errorf("%w: %s", ErrNotFound, key)
		}
		return "", fmt.Errorf("keychain get %s: %w", key, err)
	}
	return val, nil
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.keychainStore.Set @0x1411c76c0 pclntab_size=384 conf=high
func (keychainStore) Set(key, value, service string) error {
	if err := activeKeyring.Set(service, key, value); err != nil {
		return fmt.Errorf("keychain set %s: %w", key, err)
	}
	return nil
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.keychainStore.Delete @0x1411c7840 pclntab_size=352 conf=high
func (keychainStore) Delete(key, service string) error {
	if err := activeKeyring.Delete(service, key); err != nil {
		if errors.Is(err, errKeyringNotFound) {
			return nil
		}
		return fmt.Errorf("keychain delete %s: %w", key, err)
	}
	return nil
}

// pluginKeychain binds keychainStore to the "antigravity.plugins" service name.
// Original type @ 0x14a3797d8 (size=0).
type pluginKeychain struct {
	keychain keychainStore
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.pluginKeychain.Get @0x1411c79a0 pclntab_size=96 conf=high
func (p pluginKeychain) Get(key string) (string, error) {
	return p.keychain.Get(key, pluginKeychainService)
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.pluginKeychain.Set @0x1411c7a00 pclntab_size=96 conf=high
func (p pluginKeychain) Set(key, value string) error {
	return p.keychain.Set(key, value, pluginKeychainService)
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.pluginKeychain.Delete @0x1411c7a60 pclntab_size=96 conf=high
func (p pluginKeychain) Delete(key string) error {
	return p.keychain.Delete(key, pluginKeychainService)
}

// overflowStore writes secrets to primary (OS keyring) and spills oversized
// secrets (keyring.ErrSetDataTooBig) into overflow (fileStore).
// Original type @ 0x14a4a2d48 (size=32).
type overflowStore struct {
	primary  Store
	overflow Store
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.overflowStore.Get @0x1411c7ac0 pclntab_size=288 conf=high
func (o overflowStore) Get(key string) (string, error) {
	val, err := o.primary.Get(key)
	if errors.Is(err, ErrNotFound) {
		return o.overflow.Get(key)
	}
	return val, err
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.overflowStore.Set @0x1411c7be0 pclntab_size=896 conf=high
func (o overflowStore) Set(key, value string) error {
	err := o.primary.Set(key, value)
	if errors.Is(err, errKeyringSetDataTooBig) {
		log.Warningf("Secret %s (%d bytes) is too big for the OS credential manager; storing it in the secrets file instead", key, len(value))
		if err := o.overflow.Set(key, value); err != nil {
			return err
		}
		return o.primary.Delete(key)
	}
	if err != nil {
		return err
	}
	if err := o.overflow.Delete(key); err != nil {
		log.Warningf("Failed to remove the overflow copy of secret %s: %v", key, err)
	}
	return nil
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.overflowStore.Delete @0x1411c7f60 pclntab_size=672 conf=high
func (o overflowStore) Delete(key string) error {
	err1 := o.primary.Delete(key)
	err2 := o.overflow.Delete(key)
	return errors.Join(err1, err2)
}

var (
	keychainMu      sync.Mutex // glob @ 0x14c8d6ae0
	keychainChecked bool       // glob @ 0x14c8d6ae8
	keychainOK      bool       // glob @ 0x14c8d6ae9
)

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.keychainAvailable @0x1411c8200 pclntab_size=480 conf=high
func keychainAvailable() bool {
	keychainMu.Lock()
	defer keychainMu.Unlock()

	if !keychainChecked {
		_, err := activeKeyring.Get(pluginKeychainService, keychainProbeKey)
		keychainOK = err == nil || errors.Is(err, errKeyringNotFound)
		if !keychainOK {
			log.Warningf("OS credential manager unavailable (%v); falling back to file-based secret storage", err)
		}
		keychainChecked = true
	}
	return keychainOK
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.NewPluginAuthStore @0x1411c83e0 pclntab_size=96 conf=high
func NewPluginAuthStore() (Store, error) {
	s, err := newUnscopedPluginAuthStore()
	if err != nil {
		return nil, err
	}
	return WithUserScope(s), nil
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.newUnscopedPluginAuthStore @0x1411c8440 pclntab_size=352 conf=high
func newUnscopedPluginAuthStore() (Store, error) {
	path, err := pluginFallbackPath()
	if err != nil {
		return nil, err
	}
	if useKeychain && keychainAvailable() {
		return overflowStore{
			primary:  pluginKeychain{},
			overflow: NewFileStore(path),
		}, nil
	}
	log.Infof("Using file-based secret storage at %s", path)
	return NewFileStore(path), nil
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.pluginFallbackPath @0x1411c85a0 pclntab_size=256 conf=high
func pluginFallbackPath() (string, error) {
	dir, err := userConfigDir()
	if err != nil {
		return "", fmt.Errorf("cannot determine user config dir for secret storage: %w", err)
	}
	return filepath.Join(dir, "antigravity", "plugin-secrets.json"), nil
}

// fileLocks shares a per-cleaned-path mutex across fileStore instances.
// Original global @ 0x14c8818a0.
var fileLocks sync.Map

// fileStore persists secrets as a JSON object on disk.
// Original type @ 0x14a14db80 (size=24: mu *sync.Mutex @0, path string @8).
type fileStore struct {
	mu   *sync.Mutex
	path string
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.NewFileStore @0x1411c86a0 pclntab_size=320 conf=high
func NewFileStore(path string) Store {
	clean := filepath.Clean(path)
	mu, _ := fileLocks.LoadOrStore(clean, &sync.Mutex{})
	return &fileStore{
		mu:   mu.(*sync.Mutex),
		path: path,
	}
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.(*fileStore).load @0x1411c87e0 pclntab_size=544 conf=high
func (f *fileStore) load() (map[string]json.RawMessage, error) {
	data, err := os.ReadFile(f.path)
	if err != nil {
		if errors.Is(err, os.ErrNotExist) {
			return make(map[string]json.RawMessage), nil
		}
		return nil, err
	}
	entries := make(map[string]json.RawMessage)
	if err := json.Unmarshal(data, &entries); err != nil {
		return nil, fmt.Errorf("corrupted secret store %s: %w", f.path, err)
	}
	return entries, nil
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.(*fileStore).save @0x1411c8a00 pclntab_size=832 conf=high
func (f *fileStore) save(entries map[string]json.RawMessage) error {
	data, err := json.MarshalIndent(entries, "", "  ")
	if err != nil {
		return err
	}
	if err := os.MkdirAll(filepath.Dir(f.path), 0o700); err != nil {
		return fmt.Errorf("failed to create secret storage dir: %w", err)
	}
	tmp, err := os.CreateTemp(filepath.Dir(f.path), "."+filepath.Base(f.path)+"-*")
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
	return os.Rename(tmpName, f.path)
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.encodeValue @0x1411c8d40 pclntab_size=224 conf=high
func encodeValue(value string) (json.RawMessage, error) {
	trimmed := strings.TrimSpace(value)
	if len(trimmed) > 0 && trimmed[0] == '{' && json.Valid([]byte(trimmed)) {
		return json.RawMessage(trimmed), nil
	}
	return json.Marshal(value)
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.decodeValue @0x1411c8e20 pclntab_size=224 conf=high
func decodeValue(raw json.RawMessage) string {
	var s string
	if err := json.Unmarshal(raw, &s); err == nil {
		return s
	}
	return string(raw)
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.(*fileStore).Get @0x1411c8f00 pclntab_size=672 conf=high
func (f *fileStore) Get(key string) (string, error) {
	f.mu.Lock()
	defer f.mu.Unlock()

	entries, err := f.load()
	if err != nil {
		return "", err
	}
	raw, ok := entries[key]
	if !ok {
		return "", fmt.Errorf("%w: %s", ErrNotFound, key)
	}
	return decodeValue(raw), nil
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.(*fileStore).Set @0x1411c91a0 pclntab_size=512 conf=high
func (f *fileStore) Set(key, value string) error {
	raw, err := encodeValue(value)
	if err != nil {
		return err
	}
	f.mu.Lock()
	defer f.mu.Unlock()

	entries, err := f.load()
	if err != nil {
		return err
	}
	entries[key] = raw
	return f.save(entries)
}

// orig: google3/third_party/jetski/cortex/utils/authstore/authstore.(*fileStore).Delete @0x1411c93a0 pclntab_size=384 conf=high
func (f *fileStore) Delete(key string) error {
	f.mu.Lock()
	defer f.mu.Unlock()

	entries, err := f.load()
	if err != nil {
		return err
	}
	if _, ok := entries[key]; !ok {
		return nil
	}
	delete(entries, key)
	return f.save(entries)
}

package authstore

import (
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"testing"
)

// mockKeyring implements keyringBackend entirely in memory with optional
// Windows Credential Manager size enforcement (2560-byte secret, 512-byte service).
type mockKeyring struct {
	mu              sync.Mutex
	items           map[string]string // targetName = service + ":" + user
	maxSecretBytes  int
	maxServiceBytes int
	getErr          error
	setErr          error
	deleteErr       error
	getCalls        [][2]string
	setCalls        [][3]string
	deleteCalls     [][2]string
}

func newMockKeyring() *mockKeyring {
	return &mockKeyring{
		items:           make(map[string]string),
		maxSecretBytes:  windowsKeychainMaxSecretBytes,
		maxServiceBytes: windowsKeychainMaxServiceBytes,
	}
}

func (m *mockKeyring) target(service, user string) string {
	return service + ":" + user
}

func (m *mockKeyring) Get(service, user string) (string, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.getCalls = append(m.getCalls, [2]string{service, user})
	if m.getErr != nil {
		return "", m.getErr
	}
	v, ok := m.items[m.target(service, user)]
	if !ok {
		return "", errKeyringNotFound
	}
	return v, nil
}

func (m *mockKeyring) Set(service, user, password string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.setCalls = append(m.setCalls, [3]string{service, user, password})
	if m.setErr != nil {
		return m.setErr
	}
	if m.maxSecretBytes > 0 && len(password) > m.maxSecretBytes {
		return errKeyringSetDataTooBig
	}
	if m.maxServiceBytes > 0 && len(service) >= m.maxServiceBytes {
		return errKeyringSetDataTooBig
	}
	m.items[m.target(service, user)] = password
	return nil
}

func (m *mockKeyring) Delete(service, user string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.deleteCalls = append(m.deleteCalls, [2]string{service, user})
	if m.deleteErr != nil {
		return m.deleteErr
	}
	k := m.target(service, user)
	if _, ok := m.items[k]; !ok {
		return errKeyringNotFound
	}
	delete(m.items, k)
	return nil
}

// setupIsolatedEnv isolates all package globals, environment variables, and
// config directories into t.TempDir() so tests never touch real OS keyrings or profiles.
func setupIsolatedEnv(t *testing.T, kr keyringBackend) string {
	t.Helper()
	cfgDir := t.TempDir()

	// Defense in depth: redirect standard config env vars as well as userConfigDir.
	t.Setenv("AppData", cfgDir)
	t.Setenv("XDG_CONFIG_HOME", cfgDir)
	t.Setenv("HOME", cfgDir)

	origEnvVal, origEnvSet := os.LookupEnv(credentialScopeEnvVar)
	_ = os.Unsetenv(credentialScopeEnvVar)

	origKeyring := activeKeyring
	origUseKeychain := useKeychain
	origUserConfigDir := userConfigDir

	userIDResolverMu.Lock()
	origResolver := userIDResolver
	userIDResolver = nil
	userIDResolverMu.Unlock()

	keychainMu.Lock()
	origChecked, origOK := keychainChecked, keychainOK
	keychainChecked, keychainOK = false, false
	keychainMu.Unlock()

	saveScopeMu.Lock()
	origLastScope, origHasScope := lastSavedScope, hasSavedScope
	lastSavedScope, hasSavedScope = "", false
	saveScopeMu.Unlock()

	activeKeyring = kr
	useKeychain = true
	userConfigDir = func() (string, error) { return cfgDir, nil }

	t.Cleanup(func() {
		activeKeyring = origKeyring
		useKeychain = origUseKeychain
		userConfigDir = origUserConfigDir

		userIDResolverMu.Lock()
		userIDResolver = origResolver
		userIDResolverMu.Unlock()

		keychainMu.Lock()
		keychainChecked, keychainOK = origChecked, origOK
		keychainMu.Unlock()

		saveScopeMu.Lock()
		lastSavedScope, hasSavedScope = origLastScope, origHasScope
		saveScopeMu.Unlock()

		if origEnvSet {
			_ = os.Setenv(credentialScopeEnvVar, origEnvVal)
		} else {
			_ = os.Unsetenv(credentialScopeEnvVar)
		}
	})
	return cfgDir
}

func TestFileStoreRoundTripAndEncoding(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "sub", "plugin-secrets.json")
	s := NewFileStore(path)

	// Missing file -> ErrNotFound.
	if _, err := s.Get("missing"); !errors.Is(err, ErrNotFound) {
		t.Fatalf("Get on missing file: got %v, want ErrNotFound", err)
	}

	// Delete on missing file is a no-op and does not create the file.
	if err := s.Delete("missing"); err != nil {
		t.Fatalf("Delete on missing file: %v", err)
	}
	if _, err := os.Stat(path); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("expected file not to be created by Delete, stat err=%v", err)
	}

	// Store plain string, JSON object, whitespace-padded JSON object, invalid brace string, and empty string.
	cases := map[string]string{
		"api_key":      "sk-plain-secret-123",
		"oauth_token":  `{"access_token":"abc","refresh_token":"xyz"}`,
		"padded_json":  "  \n {\"token\": \"padded\"} \t ",
		"broken_brace": "{not valid json",
		"empty_val":    "",
		"json_array":   "[1,2,3]",
	}
	for k, v := range cases {
		if err := s.Set(k, v); err != nil {
			t.Fatalf("Set(%q): %v", k, err)
		}
	}

	// Verify on-disk encoding: valid JSON objects are stored as nested JSON objects (not quoted strings).
	rawBytes, err := os.ReadFile(path)
	if err != nil {
		t.Fatalf("ReadFile: %v", err)
	}
	var disk map[string]json.RawMessage
	if err := json.Unmarshal(rawBytes, &disk); err != nil {
		t.Fatalf("Unmarshal disk file: %v", err)
	}
	if !strings.HasPrefix(string(disk["oauth_token"]), "{") {
		t.Errorf("expected oauth_token stored as JSON object, got %s", disk["oauth_token"])
	}
	if !strings.HasPrefix(string(disk["padded_json"]), "{") {
		t.Errorf("expected padded_json stored as JSON object, got %s", disk["padded_json"])
	}
	if !strings.HasPrefix(string(disk["api_key"]), `"`) {
		t.Errorf("expected api_key stored as JSON string, got %s", disk["api_key"])
	}
	if !strings.HasPrefix(string(disk["broken_brace"]), `"`) {
		t.Errorf("expected broken_brace stored as JSON string, got %s", disk["broken_brace"])
	}
	if !strings.HasPrefix(string(disk["json_array"]), `"`) {
		t.Errorf("expected json_array stored as JSON string, got %s", disk["json_array"])
	}

	// Verify Get decodes all values cleanly.
	gotPlain, err := s.Get("api_key")
	if err != nil || gotPlain != "sk-plain-secret-123" {
		t.Fatalf("Get(api_key) = (%q, %v)", gotPlain, err)
	}
	gotBroken, err := s.Get("broken_brace")
	if err != nil || gotBroken != "{not valid json" {
		t.Fatalf("Get(broken_brace) = (%q, %v)", gotBroken, err)
	}
	gotEmpty, err := s.Get("empty_val")
	if err != nil || gotEmpty != "" {
		t.Fatalf("Get(empty_val) = (%q, %v)", gotEmpty, err)
	}
	gotArr, err := s.Get("json_array")
	if err != nil || gotArr != "[1,2,3]" {
		t.Fatalf("Get(json_array) = (%q, %v)", gotArr, err)
	}
	gotObj, err := s.Get("oauth_token")
	if err != nil {
		t.Fatalf("Get(oauth_token): %v", err)
	}
	var tok map[string]string
	if err := json.Unmarshal([]byte(gotObj), &tok); err != nil || tok["access_token"] != "abc" || tok["refresh_token"] != "xyz" {
		t.Fatalf("decoded oauth_token mismatch: %q (err=%v)", gotObj, err)
	}

	// Verify Delete removes key and leaves no stray temp files.
	if err := s.Delete("api_key"); err != nil {
		t.Fatalf("Delete(api_key): %v", err)
	}
	if _, err := s.Get("api_key"); !errors.Is(err, ErrNotFound) {
		t.Fatalf("Get after Delete: got %v, want ErrNotFound", err)
	}
	entries, err := os.ReadDir(filepath.Dir(path))
	if err != nil {
		t.Fatalf("ReadDir: %v", err)
	}
	if len(entries) != 1 || entries[0].Name() != "plugin-secrets.json" {
		t.Errorf("unexpected files in dir after atomic save: %v", entries)
	}
}

func TestFileStoreCorruptedJSON(t *testing.T) {
	path := filepath.Join(t.TempDir(), "secrets.json")
	if err := os.WriteFile(path, []byte("{corrupt"), 0o600); err != nil {
		t.Fatal(err)
	}
	s := NewFileStore(path)
	_, err := s.Get("k")
	if err == nil || !strings.Contains(err.Error(), "corrupted secret store") {
		t.Fatalf("expected corrupted secret store error, got %v", err)
	}
}

func TestFileStoreSharedMutexConcurrency(t *testing.T) {
	dir := t.TempDir()
	path1 := filepath.Join(dir, "secrets.json")
	path2 := filepath.Join(dir, ".", "sub", "..", "secrets.json")
	s1 := NewFileStore(path1)
	s2 := NewFileStore(path2)

	fs1 := s1.(*fileStore)
	fs2 := s2.(*fileStore)
	if fs1.mu != fs2.mu {
		t.Fatalf("expected equivalent cleaned paths to share *sync.Mutex")
	}

	var wg sync.WaitGroup
	for i := 0; i < 16; i++ {
		wg.Add(1)
		go func(n int) {
			defer wg.Done()
			st := s1
			if n%2 == 1 {
				st = s2
			}
			key := fmt.Sprintf("k-%d", n)
			if err := st.Set(key, fmt.Sprintf("v-%d", n)); err != nil {
				t.Errorf("Set(%s): %v", key, err)
			}
		}(i)
	}
	wg.Wait()

	for i := 0; i < 16; i++ {
		key := fmt.Sprintf("k-%d", i)
		want := fmt.Sprintf("v-%d", i)
		got, err := s1.Get(key)
		if err != nil || got != want {
			t.Errorf("Get(%s) = (%q, %v), want (%q, nil)", key, got, err, want)
		}
	}
}

func TestPluginKeychainAndKeychainStoreErrors(t *testing.T) {
	mk := newMockKeyring()
	setupIsolatedEnv(t, mk)

	pk := pluginKeychain{}
	if err := pk.Set("my-account", "secret-val"); err != nil {
		t.Fatalf("Set: %v", err)
	}
	if len(mk.setCalls) != 1 || mk.setCalls[0][0] != "antigravity.plugins" || mk.setCalls[0][1] != "my-account" || mk.setCalls[0][2] != "secret-val" {
		t.Fatalf("unexpected keyring Set call: %+v", mk.setCalls)
	}

	got, err := pk.Get("my-account")
	if err != nil || got != "secret-val" {
		t.Fatalf("Get = (%q, %v)", got, err)
	}

	// Missing key maps errKeyringNotFound -> ErrNotFound.
	_, err = pk.Get("absent")
	if !errors.Is(err, ErrNotFound) {
		t.Fatalf("Get(absent) = %v, want ErrNotFound", err)
	}

	// Delete missing key returns nil.
	if err := pk.Delete("absent"); err != nil {
		t.Fatalf("Delete(absent) = %v, want nil", err)
	}

	// Delete existing key succeeds.
	if err := pk.Delete("my-account"); err != nil {
		t.Fatalf("Delete(my-account) = %v", err)
	}
	if _, err := pk.Get("my-account"); !errors.Is(err, ErrNotFound) {
		t.Fatalf("Get after Delete = %v, want ErrNotFound", err)
	}

	// Non-NotFound backend errors are wrapped with exact prefixes.
	boom := errors.New("backend boom")
	mk.getErr = boom
	if _, err := pk.Get("k1"); !errors.Is(err, boom) || !strings.HasPrefix(err.Error(), "keychain get k1: ") {
		t.Fatalf("unexpected Get error: %v", err)
	}
	mk.getErr = nil

	mk.setErr = boom
	if err := pk.Set("k2", "v"); !errors.Is(err, boom) || !strings.HasPrefix(err.Error(), "keychain set k2: ") {
		t.Fatalf("unexpected Set error: %v", err)
	}
	mk.setErr = nil

	mk.deleteErr = boom
	if err := pk.Delete("k3"); !errors.Is(err, boom) || !strings.HasPrefix(err.Error(), "keychain delete k3: ") {
		t.Fatalf("unexpected Delete error: %v", err)
	}
}

type failingDeleteStore struct {
	Store
	delErr error
}

func (f failingDeleteStore) Delete(key string) error {
	if f.delErr != nil {
		return f.delErr
	}
	return f.Store.Delete(key)
}

func TestOverflowStoreMigrationAndFallback(t *testing.T) {
	mk := newMockKeyring()
	cfgDir := setupIsolatedEnv(t, mk)

	overflowPath := filepath.Join(cfgDir, "antigravity", "plugin-secrets.json")
	fs := NewFileStore(overflowPath)
	ov := overflowStore{primary: pluginKeychain{}, overflow: fs}

	// 1. Secret at exact Windows limit (2560 bytes) stays in primary keychain.
	atLimit := strings.Repeat("a", windowsKeychainMaxSecretBytes)
	if err := ov.Set("tok", atLimit); err != nil {
		t.Fatalf("Set at limit: %v", err)
	}
	if got, err := ov.Get("tok"); err != nil || got != atLimit {
		t.Fatalf("Get at limit: err=%v len=%d", err, len(got))
	}
	if _, err := fs.Get("tok"); !errors.Is(err, ErrNotFound) {
		t.Fatalf("expected overflow file not to hold at-limit secret, err=%v", err)
	}

	// 2. Oversized secret (2561 bytes) spills to overflow file and removes stale primary entry.
	tooBig := strings.Repeat("b", windowsKeychainMaxSecretBytes+1)
	if err := ov.Set("tok", tooBig); err != nil {
		t.Fatalf("Set tooBig: %v", err)
	}
	if _, err := (pluginKeychain{}).Get("tok"); !errors.Is(err, ErrNotFound) {
		t.Fatalf("expected stale primary entry to be deleted after overflow, err=%v", err)
	}
	if got, err := fs.Get("tok"); err != nil || got != tooBig {
		t.Fatalf("expected overflow file to store oversized secret, err=%v len=%d", err, len(got))
	}
	if got, err := ov.Get("tok"); err != nil || got != tooBig {
		t.Fatalf("overflowStore.Get should fall back to overflow on ErrNotFound, err=%v len=%d", err, len(got))
	}

	// 3. Shrinking secret back below limit migrates back to primary and deletes overflow copy.
	if err := ov.Set("tok", "small-again"); err != nil {
		t.Fatalf("Set small-again: %v", err)
	}
	if got, err := (pluginKeychain{}).Get("tok"); err != nil || got != "small-again" {
		t.Fatalf("expected primary to hold migrated small secret: (%q, %v)", got, err)
	}
	if _, err := fs.Get("tok"); !errors.Is(err, ErrNotFound) {
		t.Fatalf("expected overflow copy to be removed after primary write, err=%v", err)
	}

	// 4. Overflow cleanup error after primary Set succeeds is logged and ignored (returns nil).
	ovWarn := overflowStore{
		primary:  pluginKeychain{},
		overflow: failingDeleteStore{Store: fs, delErr: errors.New("cleanup failed")},
	}
	if err := ovWarn.Set("tok", "still-ok"); err != nil {
		t.Fatalf("Set with overflow delete error should still return nil, got %v", err)
	}

	// 5. Primary Get error other than ErrNotFound is NOT masked by overflow fallback.
	if err := fs.Set("fallback-key", "from-file"); err != nil {
		t.Fatal(err)
	}
	mk.getErr = errors.New("keychain locked")
	if _, err := ov.Get("fallback-key"); err == nil || !strings.Contains(err.Error(), "keychain locked") {
		t.Fatalf("expected primary non-NotFound error to propagate, got %v", err)
	}
	mk.getErr = nil

	// 6. Delete removes from BOTH primary and overflow and joins errors.
	if err := ov.Delete("tok"); err != nil {
		t.Fatalf("Delete(tok): %v", err)
	}
	if _, err := ov.Get("tok"); !errors.Is(err, ErrNotFound) {
		t.Fatalf("Get after Delete: %v", err)
	}

	delErr1 := errors.New("primary delete err")
	delErr2 := errors.New("overflow delete err")
	mk.deleteErr = delErr1
	ovErr := overflowStore{
		primary:  pluginKeychain{},
		overflow: failingDeleteStore{Store: fs, delErr: delErr2},
	}
	joined := ovErr.Delete("x")
	if !errors.Is(joined, delErr1) || !errors.Is(joined, delErr2) {
		t.Fatalf("expected errors.Join of both delete errors, got %v", joined)
	}
}

func TestKeychainAvailableAndNewPluginAuthStoreFallback(t *testing.T) {
	t.Run("stub backend falls back to file store", func(t *testing.T) {
		cfgDir := setupIsolatedEnv(t, stubKeyringBackend{})
		s, err := newUnscopedPluginAuthStore()
		if err != nil {
			t.Fatalf("newUnscopedPluginAuthStore: %v", err)
		}
		fs, ok := s.(*fileStore)
		if !ok {
			t.Fatalf("expected *fileStore fallback, got %T", s)
		}
		wantPath := filepath.Join(cfgDir, "antigravity", "plugin-secrets.json")
		if fs.path != wantPath {
			t.Errorf("fallback path = %q, want %q", fs.path, wantPath)
		}
	})

	t.Run("mock keyring available uses overflowStore and caches probe", func(t *testing.T) {
		mk := newMockKeyring()
		setupIsolatedEnv(t, mk)

		s1, err := newUnscopedPluginAuthStore()
		if err != nil {
			t.Fatalf("newUnscopedPluginAuthStore #1: %v", err)
		}
		if _, ok := s1.(overflowStore); !ok {
			t.Fatalf("expected overflowStore when keyring available, got %T", s1)
		}
		if len(mk.getCalls) != 1 || mk.getCalls[0][0] != "antigravity.plugins" || mk.getCalls[0][1] != "agy-keychain-probe" {
			t.Fatalf("unexpected probe calls: %+v", mk.getCalls)
		}

		// Second call must reuse cached keychainAvailable result without re-probing.
		s2, err := newUnscopedPluginAuthStore()
		if err != nil {
			t.Fatalf("newUnscopedPluginAuthStore #2: %v", err)
		}
		if _, ok := s2.(overflowStore); !ok {
			t.Fatalf("expected overflowStore #2, got %T", s2)
		}
		if len(mk.getCalls) != 1 {
			t.Errorf("expected probe to be cached, got %d probe calls", len(mk.getCalls))
		}
	})

	t.Run("useKeychain=false skips probe", func(t *testing.T) {
		mk := newMockKeyring()
		setupIsolatedEnv(t, mk)
		useKeychain = false

		s, err := newUnscopedPluginAuthStore()
		if err != nil {
			t.Fatalf("newUnscopedPluginAuthStore: %v", err)
		}
		if _, ok := s.(*fileStore); !ok {
			t.Fatalf("expected *fileStore when useKeychain=false, got %T", s)
		}
		if len(mk.getCalls) != 0 {
			t.Errorf("expected zero keyring probes when useKeychain=false, got %d", len(mk.getCalls))
		}
	})

	t.Run("userConfigDir error propagates wrapped", func(t *testing.T) {
		setupIsolatedEnv(t, newMockKeyring())
		dirErr := errors.New("no config dir")
		userConfigDir = func() (string, error) { return "", dirErr }

		_, err := NewPluginAuthStore()
		if !errors.Is(err, dirErr) || !strings.Contains(err.Error(), "cannot determine user config dir for secret storage") {
			t.Fatalf("unexpected error: %v", err)
		}
	})

	t.Run("NewPluginAuthStore wraps with userScopedStore", func(t *testing.T) {
		setupIsolatedEnv(t, newMockKeyring())
		s, err := NewPluginAuthStore()
		if err != nil {
			t.Fatalf("NewPluginAuthStore: %v", err)
		}
		if _, ok := s.(userScopedStore); !ok {
			t.Fatalf("expected userScopedStore, got %T", s)
		}
	})
}

func TestUserScopeResolutionAndPersistence(t *testing.T) {
	cfgDir := setupIsolatedEnv(t, newMockKeyring())
	scopePath := filepath.Join(cfgDir, "antigravity", "credential-user-scope")

	// Exact scopeForUserID format check.
	if got := scopeForUserID(""); got != "" {
		t.Fatalf("scopeForUserID(\"\") = %q, want \"\"", got)
	}
	sum := sha256.Sum256([]byte("user-alice"))
	wantAlice := "u" + hex.EncodeToString(sum[:])[:16]
	if got := scopeForUserID("user-alice"); got != wantAlice {
		t.Fatalf("scopeForUserID(user-alice) = %q, want %q", got, wantAlice)
	}

	// 1. No resolver, no env, no saved file -> ("", true) unscoped.
	if sc, ok := UserScope(); !ok || sc != "" {
		t.Fatalf("no resolver/env/file: got (%q, %v), want (\"\", true)", sc, ok)
	}

	// 2. Resolver returns ("user-alice", true) -> saves to disk & returns (wantAlice, true).
	currentUser, known := "user-alice", true
	SetUserIDResolver(func() (string, bool) { return currentUser, known })

	sc, ok := UserScope()
	if !ok || sc != wantAlice {
		t.Fatalf("resolver known: got (%q, %v), want (%q, true)", sc, ok, wantAlice)
	}
	diskScope, err := os.ReadFile(scopePath)
	if err != nil || string(diskScope) != wantAlice {
		t.Fatalf("saved scope file = (%q, %v), want %q", string(diskScope), err, wantAlice)
	}

	// 3. Resolver transitions to unknown -> falls back to saved scope file on disk.
	known = false
	if sc, ok := UserScope(); !ok || sc != wantAlice {
		t.Fatalf("resolver unknown with saved file: got (%q, %v), want (%q, true)", sc, ok, wantAlice)
	}

	// 4. ClearSavedScope removes disk file and resets cache -> resolver unknown now returns ("", false).
	ClearSavedScope()
	if _, err := os.Stat(scopePath); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("expected scope file removed, stat err=%v", err)
	}
	if sc, ok := UserScope(); ok || sc != "" {
		t.Fatalf("resolver unknown after ClearSavedScope: got (%q, %v), want (\"\", false)", sc, ok)
	}

	// 5. Resolver returns ("", true) -> removes saved file and returns ("", true).
	currentUser, known = "user-alice", true
	_, _ = UserScope() // recreate file
	currentUser, known = "", true
	if sc, ok := UserScope(); !ok || sc != "" {
		t.Fatalf("resolver empty user known: got (%q, %v), want (\"\", true)", sc, ok)
	}
	if _, err := os.Stat(scopePath); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("expected scope file removed on empty scope, stat err=%v", err)
	}

	// 6. Resolver nil: env var precedence over saved file, including explicit empty string.
	currentUser, known = "user-alice", true
	_, _ = UserScope() // write wantAlice to disk
	SetUserIDResolver(nil)

	// Without env var, reads saved file.
	if sc, ok := UserScope(); !ok || sc != wantAlice {
		t.Fatalf("nil resolver with saved file: got (%q, %v), want (%q, true)", sc, ok, wantAlice)
	}

	// Non-empty env var overrides saved file.
	t.Setenv(credentialScopeEnvVar, "ucustom0123456789")
	if sc, ok := UserScope(); !ok || sc != "ucustom0123456789" {
		t.Fatalf("nil resolver with env var: got (%q, %v), want (\"ucustom0123456789\", true)", sc, ok)
	}

	// Explicit empty env var ("") STILL overrides saved file (os.LookupEnv semantics).
	t.Setenv(credentialScopeEnvVar, "")
	if sc, ok := UserScope(); !ok || sc != "" {
		t.Fatalf("nil resolver with empty env var: got (%q, %v), want (\"\", true)", sc, ok)
	}
}

func TestScopedStorePinnedScopeAndMultiUserIsolation(t *testing.T) {
	mk := newMockKeyring()
	setupIsolatedEnv(t, mk)

	store, err := NewPluginAuthStore()
	if err != nil {
		t.Fatalf("NewPluginAuthStore: %v", err)
	}

	// Unknown user rejects Get/Set/Delete and ScopedKey prefixes "?/".
	user, known := "", false
	SetUserIDResolver(func() (string, bool) { return user, known })

	if _, err := PinnedScope(store); !errors.Is(err, ErrUnknownUser) {
		t.Fatalf("PinnedScope when unknown: got %v, want ErrUnknownUser", err)
	}
	if got := ScopedKey(store, "mcp:tok"); got != "?/mcp:tok" {
		t.Fatalf("ScopedKey when unknown = %q, want \"?/mcp:tok\"", got)
	}
	if _, err := store.Get("mcp:tok"); !errors.Is(err, ErrUnknownUser) || !strings.Contains(err.Error(), "cannot read mcp:tok") {
		t.Fatalf("Get when unknown: %v", err)
	}
	if err := store.Set("mcp:tok", "v"); !errors.Is(err, ErrUnknownUser) || !strings.Contains(err.Error(), "cannot write mcp:tok") {
		t.Fatalf("Set when unknown: %v", err)
	}
	if err := store.Delete("mcp:tok"); !errors.Is(err, ErrUnknownUser) || !strings.Contains(err.Error(), "cannot delete mcp:tok") {
		t.Fatalf("Delete when unknown: %v", err)
	}

	// Switch to Alice, write a credential, and pin Alice's scope.
	user, known = "alice@example.com", true
	aliceScope := scopeForUserID(user)
	if got := ScopedKey(store, "github"); got != aliceScope+"/github" {
		t.Fatalf("ScopedKey(alice) = %q, want %q", got, aliceScope+"/github")
	}
	if err := store.Set("github", "alice-token"); err != nil {
		t.Fatalf("Set(alice): %v", err)
	}
	pinnedAlice, err := PinnedScope(store)
	if err != nil {
		t.Fatalf("PinnedScope(alice): %v", err)
	}

	// Switch active user to Bob: store now isolates Bob's credentials from Alice's.
	user = "bob@example.com"
	bobScope := scopeForUserID(user)
	if _, err := store.Get("github"); !errors.Is(err, ErrNotFound) {
		t.Fatalf("Bob should not see Alice's token, got err=%v", err)
	}
	// Store oversized secret for Bob to exercise scoped overflow + keyring together.
	bobBig := strings.Repeat("Z", windowsKeychainMaxSecretBytes+100)
	if err := store.Set("github", bobBig); err != nil {
		t.Fatalf("Set(bob big): %v", err)
	}
	if got, err := store.Get("github"); err != nil || got != bobBig {
		t.Fatalf("Get(bob big): err=%v len=%d", err, len(got))
	}

	// Pinned Alice store STILL reads and writes Alice's scope even while Bob is signed in.
	if got, err := pinnedAlice.Get("github"); err != nil || got != "alice-token" {
		t.Fatalf("pinnedAlice.Get = (%q, %v), want (\"alice-token\", nil)", got, err)
	}
	if err := pinnedAlice.Delete("github"); err != nil {
		t.Fatalf("pinnedAlice.Delete: %v", err)
	}
	// Bob's token is untouched by deleting from pinnedAlice.
	if got, err := store.Get("github"); err != nil || got != bobBig {
		t.Fatalf("Bob's token should remain intact after pinnedAlice.Delete, err=%v", err)
	}

	// PinnedScope on plain store and nil store returns as-is.
	plain := NewFileStore(filepath.Join(t.TempDir(), "plain.json"))
	if p, err := PinnedScope(plain); err != nil || p != plain {
		t.Fatalf("PinnedScope(plain) = (%v, %v)", p, err)
	}
	if got := ScopedKey(plain, "k"); got != "k" {
		t.Fatalf("ScopedKey(plain, k) = %q, want \"k\"", got)
	}
	if p, err := PinnedScope(nil); err != nil || p != nil {
		t.Fatalf("PinnedScope(nil) = (%v, %v)", p, err)
	}

	// Nested scopedStore composes prefixes cleanly in ScopedKey.
	nested := scopedStore{
		inner:  scopedStore{inner: plain, prefix: bobScope + "/"},
		prefix: "sub/",
	}
	if got := ScopedKey(nested, "leaf"); got != bobScope+"/sub/leaf" {
		t.Fatalf("nested ScopedKey = %q, want %q", got, bobScope+"/sub/leaf")
	}
}

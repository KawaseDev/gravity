package sandboxproxy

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
	"time"

	"lsrestored/cortex/utils/authstore"
	"lsrestored/internal/shim/log"
)

// needsAuthError describes an authentication requirement surfaced to the caller/agent.
// Original type @0x14a45c320 (size=72).
type needsAuthError struct {
	name      string
	reason    string
	signInURL string
	reconnect bool
	oauth     bool
	accountID string
}

// needsAuthEntry is a persisted record in the needs-auth cache JSON file.
// Original type @0x14a4a2748 (size=80).
type needsAuthEntry struct {
	Reason    string    `json:"reason"`
	CredHash  string    `json:"credHash"`
	FirstSeen time.Time `json:"firstSeen"`
	ExpiresAt time.Time `json:"expiresAt"`
}

// needsAuthCache caches negative authentication results on disk to prevent repeated failures.
// Original type @0x14a4a2688 (size=40).
type needsAuthCache struct {
	mu      sync.Mutex
	path    string
	ttl     time.Duration
	entries map[string]needsAuthEntry
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*needsAuthError).Error @0x141453640 pclntab_size=1184 conf=high
func (e *needsAuthError) Error() string {
	catalogID, _, _ := strings.Cut(e.name, "/")
	catalogID = strings.TrimSuffix(catalogID, " (git)")
	card := fmt.Sprintf(`<plugin-card catalog-id="%s"></plugin-card>`, catalogID)
	if e.reconnect {
		return fmt.Sprintf(
			"%s needs to be reconnected (%s). Show the user this card on its own line:\n%s\nAlso ask them to reconnect %s on the Customizations page (or with /plugin in the CLI), then send a new message",
			e.name, e.reason, card, e.name,
		)
	}
	if e.signInURL != "" {
		return fmt.Sprintf(
			"%s needs authentication (%s). Show the user this card on its own line:\n%s\nAsk them to sign in to %s, then try again. Only if the card can't be shown, give them this sign-in link instead: %s",
			e.name, e.reason, card, e.name, e.signInURL,
		)
	}
	return fmt.Sprintf(
		"%s needs authentication (%s). Show the user this card on its own line:\n%s\nAsk them to sign in to %s, then try again. Only if the card can't be shown, ask them to sign in to %s in the Plugins Manager (or with /plugin in the CLI) instead",
		e.name, e.reason, card, e.name, e.name,
	)
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.credFingerprint @0x141453ae0 pclntab_size=320 conf=high
func credFingerprint(secret string) string {
	if secret == "" {
		return ""
	}
	sum := sha256.Sum256([]byte(secret))
	return hex.EncodeToString(sum[:])
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.defaultNeedsAuthCachePath @0x141453c20 pclntab_size=128 conf=high
func defaultNeedsAuthCachePath() string {
	dir, err := os.UserConfigDir()
	if err != nil {
		return ""
	}
	return filepath.Join(dir, "antigravity", "needs-auth-cache.json")
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*needsAuthCache).load @0x141453ca0 pclntab_size=1056 conf=high
func (c *needsAuthCache) load() {
	if c.path == "" {
		return
	}
	data, err := os.ReadFile(c.path)
	if err != nil {
		if !errors.Is(err, os.ErrNotExist) {
			log.Warningf("Failed to read needs-auth cache %s: %v", c.path, err)
		}
		return
	}
	if err := json.Unmarshal(data, &c.entries); err != nil {
		log.Warningf("Corrupted needs-auth cache %s: %v", c.path, err)
		c.entries = make(map[string]needsAuthEntry)
		return
	}
	now := time.Now()
	pruned := false
	for k, e := range c.entries {
		if now.After(e.ExpiresAt) {
			delete(c.entries, k)
			pruned = true
		}
	}
	if pruned {
		c.save()
	}
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*needsAuthCache).save @0x1414540c0 pclntab_size=1984 conf=high
func (c *needsAuthCache) save() {
	if c.path == "" {
		return
	}
	dir := filepath.Dir(c.path)
	if err := os.MkdirAll(dir, 0o700); err != nil {
		log.Warningf("Failed to create needs-auth cache dir: %v", err)
		return
	}
	data, err := json.MarshalIndent(c.entries, "", "  ")
	if err != nil {
		log.Warningf("Failed to marshal needs-auth cache: %v", err)
		return
	}
	tmp, err := os.CreateTemp(dir, ".needs-auth-cache-*")
	if err != nil {
		log.Warningf("Failed to create needs-auth cache temp file: %v", err)
		return
	}
	tmpName := tmp.Name()
	_, writeErr := tmp.Write(data)
	if writeErr == nil {
		writeErr = tmp.Chmod(0o600)
	}
	closeErr := tmp.Close()
	if err := errors.Join(writeErr, closeErr); err != nil {
		log.Warningf("Failed to write needs-auth cache %s: %v", c.path, err)
		_ = os.Remove(tmpName)
		return
	}
	if err := os.Rename(tmpName, c.path); err != nil {
		log.Warningf("Failed to write needs-auth cache %s: %v", c.path, err)
		_ = os.Remove(tmpName)
	}
}

// Folded artifact: (*needsAuthCache).Blocked.deferwrap1 @0x141472b80 (pclntab_size=64).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*needsAuthCache).Blocked @0x141454880 pclntab_size=736 conf=high
func (c *needsAuthCache) Blocked(key string) (needsAuthEntry, bool) {
	c.mu.Lock()
	defer c.mu.Unlock()

	e, ok := c.entries[key]
	if !ok {
		return needsAuthEntry{}, false
	}
	if time.Now().After(e.ExpiresAt) {
		delete(c.entries, key)
		c.save()
		return needsAuthEntry{}, false
	}
	return e, true
}

// Folded artifact: (*needsAuthCache).Mark.deferwrap1 @0x141472bc0 (pclntab_size=64).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*needsAuthCache).Mark @0x141454b60 pclntab_size=832 conf=high
func (c *needsAuthCache) Mark(key, reason, credHash string) {
	c.mu.Lock()
	defer c.mu.Unlock()

	now := time.Now()
	firstSeen := now
	if prev, ok := c.entries[key]; ok {
		firstSeen = prev.FirstSeen
	}
	c.entries[key] = needsAuthEntry{
		Reason:    reason,
		CredHash:  credHash,
		FirstSeen: firstSeen,
		ExpiresAt: now.Add(c.ttl),
	}
	c.save()
}

// Folded artifact: (*needsAuthCache).Clear.deferwrap1 @0x141472c00 (pclntab_size=64).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*needsAuthCache).Clear @0x141454ea0 pclntab_size=288 conf=high
func (c *needsAuthCache) Clear(key string) {
	c.mu.Lock()
	defer c.mu.Unlock()

	if _, ok := c.entries[key]; ok {
		delete(c.entries, key)
		c.save()
	}
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.NeedsAuthState @0x141454fc0 pclntab_size=672 conf=high
func NeedsAuthState(storageKey string, store authstore.Store) (reason string, blocked bool) {
	cache := newDefaultNeedsAuthCache()
	cacheKey := storageKey
	if store != nil {
		cacheKey = userScopedKey(store, storageKey)
	}
	entry, ok := cache.Blocked(cacheKey)
	if !ok {
		return "", false
	}
	var raw string
	if store != nil {
		if v, err := store.Get(storageKey); err == nil {
			raw = v
		}
	}
	if credFingerprint(raw) != entry.CredHash {
		return "", false
	}
	return entry.Reason, true
}

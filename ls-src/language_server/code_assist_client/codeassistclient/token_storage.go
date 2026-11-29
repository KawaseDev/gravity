package codeassistclient

import (
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"runtime"
	"sync"
	"time"

	"golang.org/x/oauth2"

	"lsrestored/internal/shim/log"
)

const (
	keyringServiceName = "gemini"
	keyringMarkerTTL   = time.Hour
	bypassDetectTimeout = 1500 * time.Millisecond
)

var (
	// keyringTimeout matches global @0x14abe98a8 (5s).
	keyringTimeout = 5 * time.Second

	// keyringTimeoutMarkerEnabled / disableKeyringWritesOnUnavailable match .bss bools
	// @0x14c8d408c and @0x14c8d408d (false on Windows, enabled on Linux).
	keyringTimeoutMarkerEnabled       = runtime.GOOS == "linux"
	disableKeyringWritesOnUnavailable = runtime.GOOS == "linux"

	errKeyringWritesDisabled        = errors.New("keyring writes disabled after an earlier keyring write failure")
	ErrStoredTokenUpdateUnsupported = errors.New("token storage cannot update the stored token in place")

	// ErrKeyringNotFound and ErrKeyringSetDataTooBig mirror github.com/zalando/go-keyring sentinels.
	ErrKeyringNotFound      = errors.New("secret not found in keyring")
	ErrKeyringSetDataTooBig = errors.New("data passed to Set was too big")

	detectors = []envDetector{
		androidDetector{goos: runtime.GOOS},
		sshDetector{goos: runtime.GOOS},
		wslDetector{},
		containerDetector{},
		dbusDetector{},
	}
)

// keyringBackend abstracts OS keyring access.
// By default we bind an isolated in-memory store so restored code/tests NEVER read or
// modify the host user's real Windows Credential Manager / macOS Keychain / Linux Secret Service.
// The original binary links github.com/zalando/go-keyring (service "gemini").
type keyringBackend interface {
	Get(service, user string) (string, error)
	Set(service, user, secret string) error
	Delete(service, user string) error
}

type memoryKeyring struct {
	mu      sync.Mutex
	entries map[string]string
}

func newMemoryKeyring() *memoryKeyring {
	return &memoryKeyring{entries: make(map[string]string)}
}

func (m *memoryKeyring) key(service, user string) string { return service + "\x00" + user }

func (m *memoryKeyring) Get(service, user string) (string, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	v, ok := m.entries[m.key(service, user)]
	if !ok {
		return "", ErrKeyringNotFound
	}
	return v, nil
}

func (m *memoryKeyring) Set(service, user, secret string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.entries[m.key(service, user)] = secret
	return nil
}

func (m *memoryKeyring) Delete(service, user string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if _, ok := m.entries[m.key(service, user)]; !ok {
		return ErrKeyringNotFound
	}
	delete(m.entries, m.key(service, user))
	return nil
}

var activeKeyring keyringBackend = newMemoryKeyring()

// SetKeyringBackend replaces the process-wide keyring backend (for tests / offline harnesses).
func SetKeyringBackend(b keyringBackend) (restore func()) {
	prev := activeKeyring
	activeKeyring = b
	return func() { activeKeyring = prev }
}

// WithWIFProvider configures the WIF provider written by SaveToken.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.WithWIFProvider.func1 @0x142db6f40 pclntab_size=96 conf=high
func WithWIFProvider(provider string) SaveTokenOption {
	p := provider
	return func(cfg *SaveTokenConfig) {
		cfg.WIFProvider = &p
	}
}

// WithWriterID configures the writer ID recorded by SaveToken for cross-process sync.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.WithWriterID.func1 @0x142db6fa0 pclntab_size=96 conf=high
func WithWriterID(writerID string) SaveTokenOption {
	w := writerID
	return func(cfg *SaveTokenConfig) {
		cfg.WriterID = &w
	}
}

// WithEnterpriseMetadata configures the project/region/tier metadata persisted by SaveToken.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.WithEnterpriseMetadata.func1 @0x142db9ce0 pclntab_size=96 conf=high
func WithEnterpriseMetadata(meta EnterpriseMetadata) SaveTokenOption {
	m := meta
	return func(cfg *SaveTokenConfig) {
		cfg.EnterpriseMetadata = &m
	}
}

// IsEmpty reports whether StoredToken carries neither a token nor any persisted metadata.
// Note: AuthMethod alone does not count as non-empty.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StoredToken).IsEmpty @0x142da4aa0 pclntab_size=96 conf=high
func (s *StoredToken) IsEmpty() bool {
	return s.Token == nil &&
		s.IDTokenEmail == "" &&
		s.WIFProvider == "" &&
		s.SavedWIFProvider == "" &&
		s.ProjectID == "" &&
		s.Region == "" &&
		s.UserTier == "" &&
		s.TierDisplayName == "" &&
		s.WriterID == "" &&
		s.AICodeScopeSignOutAttemptedAt == 0
}

// KeptOnSignOut returns the reduced StoredToken preserved across sign-out and whether any
// preserved field is non-zero. Only SavedWIFProvider (promoted from WIFProvider if empty)
// and AICodeScopeSignOutAttemptedAt survive sign-out; all credentials and account/project
// metadata are cleared.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StoredToken).KeptOnSignOut @0x142da4b00 pclntab_size=160 conf=high
func (s *StoredToken) KeptOnSignOut() (StoredToken, bool) {
	savedWIF := s.SavedWIFProvider
	if savedWIF == "" {
		savedWIF = s.WIFProvider
	}
	kept := StoredToken{
		SavedWIFProvider:              savedWIF,
		AICodeScopeSignOutAttemptedAt: s.AICodeScopeSignOutAttemptedAt,
	}
	return kept, kept.SavedWIFProvider != "" || kept.AICodeScopeSignOutAttemptedAt != 0
}

// RememberIDToken extracts the email claim from token's "id_token" extra field into IDTokenEmail.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StoredToken).RememberIDToken @0x142da4ba0 pclntab_size=224 conf=high
func (s *StoredToken) RememberIDToken(token *oauth2.Token) {
	if token == nil {
		return
	}
	idToken, _ := token.Extra("id_token").(string)
	if idToken == "" {
		return
	}
	claims, err := parseIDToken(idToken)
	if err == nil && claims != nil {
		s.IDTokenEmail = claims.Email
	}
}

// UnmarshalJSON decodes StoredToken and backfills IDTokenEmail from legacy "id_token" JSON fields.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StoredToken).UnmarshalJSON @0x142da4c80 pclntab_size=928 conf=high
func (s *StoredToken) UnmarshalJSON(data []byte) error {
	type plain StoredToken
	var aux struct {
		plain
		LegacyIDToken string `json:"id_token,omitempty"`
	}
	if err := json.Unmarshal(data, &aux); err != nil {
		return err
	}
	*s = StoredToken(aux.plain)
	if s.IDTokenEmail == "" && aux.LegacyIDToken != "" {
		if claims, err := parseIDToken(aux.LegacyIDToken); err == nil && claims != nil {
			s.IDTokenEmail = claims.Email
		}
	}
	return nil
}

// ApplyToken updates StoredToken fields according to authMethod and SaveTokenConfig.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*StoredToken).ApplyToken @0x142da5020 pclntab_size=736 conf=high
func (s *StoredToken) ApplyToken(token *oauth2.Token, authMethod string, cfg SaveTokenConfig) {
	s.Token = token
	s.AuthMethod = authMethod
	s.RememberIDToken(token)

	if authMethod == "consumer" {
		s.ProjectID = ""
		s.Region = ""
		s.UserTier = ""
		s.TierDisplayName = ""
	} else if cfg.EnterpriseMetadata != nil {
		s.ProjectID = cfg.EnterpriseMetadata.ProjectID
		s.Region = cfg.EnterpriseMetadata.Region
		s.UserTier = cfg.EnterpriseMetadata.UserTier
		s.TierDisplayName = cfg.EnterpriseMetadata.TierDisplayName
	}

	if cfg.WIFProvider != nil {
		s.WIFProvider = *cfg.WIFProvider
		if *cfg.WIFProvider != "" {
			s.SavedWIFProvider = *cfg.WIFProvider
		}
	} else {
		s.WIFProvider = ""
	}

	if cfg.WriterID != nil {
		s.WriterID = *cfg.WriterID
	}
}

// ---- KeyringTokenStorage ----

// KeyringTokenStorage persists StoredToken JSON in the OS keyring under service "gemini".
type KeyringTokenStorage struct {
	user string
}

// NewKeyringTokenStorage creates a keyring-backed TokenStorage for the given account name.
func NewKeyringTokenStorage(user string) *KeyringTokenStorage {
	return &KeyringTokenStorage{user: user}
}

// UpdateStoredToken loads, mutates, and persists the StoredToken JSON in the keyring.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*KeyringTokenStorage).UpdateStoredToken @0x142da5300 pclntab_size=448 conf=high
func (k *KeyringTokenStorage) UpdateStoredToken(update func(*StoredToken)) error {
	stored, err := k.LoadStoredToken()
	if err != nil {
		stored = &StoredToken{}
	}
	if stored == nil {
		stored = &StoredToken{}
	}
	update(stored)
	data, err := json.Marshal(stored)
	if err != nil {
		return fmt.Errorf("failed to marshal token: %w", err)
	}
	if err := activeKeyring.Set(keyringServiceName, k.user, string(data)); err != nil {
		return fmt.Errorf("failed to save token to keyring: %w", err)
	}
	return nil
}

// SaveToken persists a token and optional metadata into the keyring.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*KeyringTokenStorage).SaveToken @0x142da54c0 pclntab_size=288 conf=high
func (k *KeyringTokenStorage) SaveToken(token *oauth2.Token, authMethod string, opts ...SaveTokenOption) error {
	var cfg SaveTokenConfig
	for _, opt := range opts {
		if opt != nil {
			opt(&cfg)
		}
	}
	return k.UpdateStoredToken(func(s *StoredToken) {
		s.ApplyToken(token, authMethod, cfg)
	})
}

// LoadStoredToken reads and decodes StoredToken from the keyring (with raw oauth2.Token fallback).
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*KeyringTokenStorage).LoadStoredToken @0x142da55e0 pclntab_size=640 conf=high
func (k *KeyringTokenStorage) LoadStoredToken() (*StoredToken, error) {
	raw, err := activeKeyring.Get(keyringServiceName, k.user)
	if err != nil {
		if errors.Is(err, ErrKeyringNotFound) {
			return nil, nil
		}
		return nil, fmt.Errorf("failed to load token from keyring: %w", err)
	}

	var stored StoredToken
	if err := json.Unmarshal([]byte(raw), &stored); err == nil && !stored.IsEmpty() {
		if stored.SavedWIFProvider == "" && stored.WIFProvider != "" {
			stored.SavedWIFProvider = stored.WIFProvider
		}
		return &stored, nil
	}

	var tok oauth2.Token
	if err := json.Unmarshal([]byte(raw), &tok); err != nil {
		return nil, fmt.Errorf("failed to unmarshal token from keyring: %w", err)
	}
	return &StoredToken{Token: &tok}, nil
}

// LoadToken loads the token and selected enterprise fields from the keyring.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*KeyringTokenStorage).LoadToken @0x142da5860 pclntab_size=128 conf=high
func (k *KeyringTokenStorage) LoadToken() (*oauth2.Token, string, string, string, string, error) {
	stored, err := k.LoadStoredToken()
	if err != nil || stored == nil {
		return nil, "", "", "", "", err
	}
	return stored.Token, stored.AuthMethod, stored.ProjectID, stored.Region, stored.UserTier, nil
}

// SaveProjectAndRegion updates ProjectID and Region in the keyring entry.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*KeyringTokenStorage).SaveProjectAndRegion @0x142da58e0 pclntab_size=160 conf=high
func (k *KeyringTokenStorage) SaveProjectAndRegion(projectID, region string) error {
	return k.UpdateStoredToken(func(s *StoredToken) {
		s.ProjectID = projectID
		s.Region = region
	})
}

// SaveUserTier updates UserTier and TierDisplayName in the keyring entry.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*KeyringTokenStorage).SaveUserTier @0x142da5980 pclntab_size=160 conf=high
func (k *KeyringTokenStorage) SaveUserTier(tier, displayName string) error {
	return k.UpdateStoredToken(func(s *StoredToken) {
		s.UserTier = tier
		s.TierDisplayName = displayName
	})
}

// RemoveToken clears active credentials from the keyring while preserving KeptOnSignOut fields if present.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*KeyringTokenStorage).RemoveToken @0x142da5a20 pclntab_size=512 conf=high
func (k *KeyringTokenStorage) RemoveToken() error {
	stored, err := k.LoadStoredToken()
	if err == nil && stored != nil {
		if kept, ok := stored.KeptOnSignOut(); ok {
			return k.UpdateStoredToken(func(s *StoredToken) {
				*s = kept
			})
		}
	}
	if err := activeKeyring.Delete(keyringServiceName, k.user); err != nil && !errors.Is(err, ErrKeyringNotFound) {
		return fmt.Errorf("failed to remove token from keyring: %w", err)
	}
	return nil
}

// ---- fileTokenStorage ----

// fileTokenStorage persists StoredToken JSON to a user-private file (0600).
type fileTokenStorage struct {
	filePath string
}

// NewFileTokenStorage creates a file-backed TokenStorage at ~/.gemini/jetski-standalone-oauth-token.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.NewFileTokenStorage @0x142da5c20 pclntab_size=320 conf=high
func NewFileTokenStorage() (*fileTokenStorage, error) {
	home, err := os.UserHomeDir()
	if err != nil {
		return nil, fmt.Errorf("failed to get home directory: %w", err)
	}
	return &fileTokenStorage{
		filePath: filepath.Join(home, ".gemini", "jetski-standalone-oauth-token"),
	}, nil
}

// NewFileTokenStorageWithPath creates a file-backed TokenStorage at an explicit path (useful for tests).
func NewFileTokenStorageWithPath(path string) *fileTokenStorage {
	return &fileTokenStorage{filePath: path}
}

// UpdateStoredToken loads, mutates, and atomically writes StoredToken JSON to disk.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*fileTokenStorage).UpdateStoredToken @0x142da5d60 pclntab_size=800 conf=high
func (f *fileTokenStorage) UpdateStoredToken(update func(*StoredToken)) error {
	stored, err := f.LoadStoredToken()
	if err != nil || stored == nil {
		stored = &StoredToken{}
	}
	update(stored)
	data, err := json.Marshal(stored)
	if err != nil {
		return fmt.Errorf("failed to marshal token: %w", err)
	}
	dir := filepath.Dir(f.filePath)
	if err := os.MkdirAll(dir, 0o700); err != nil {
		return fmt.Errorf("failed to create token directory: %w", err)
	}
	tmpPath := f.filePath + ".tmp"
	if err := os.WriteFile(tmpPath, data, 0o600); err != nil {
		return fmt.Errorf("failed to write token file: %w", err)
	}
	if err := os.Rename(tmpPath, f.filePath); err != nil {
		_ = os.Remove(tmpPath)
		return fmt.Errorf("failed to rename token file: %w", err)
	}
	return nil
}

// SaveToken persists a token and optional metadata to disk.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*fileTokenStorage).SaveToken @0x142da6080 pclntab_size=288 conf=high
func (f *fileTokenStorage) SaveToken(token *oauth2.Token, authMethod string, opts ...SaveTokenOption) error {
	var cfg SaveTokenConfig
	for _, opt := range opts {
		if opt != nil {
			opt(&cfg)
		}
	}
	return f.UpdateStoredToken(func(s *StoredToken) {
		s.ApplyToken(token, authMethod, cfg)
	})
}

// LoadStoredToken reads and decodes StoredToken from disk (with raw oauth2.Token fallback).
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*fileTokenStorage).LoadStoredToken @0x142da61a0 pclntab_size=896 conf=high
func (f *fileTokenStorage) LoadStoredToken() (*StoredToken, error) {
	data, err := os.ReadFile(f.filePath)
	if err != nil {
		if os.IsNotExist(err) {
			return nil, nil
		}
		return nil, fmt.Errorf("failed to read token file: %w", err)
	}

	var stored StoredToken
	if err := json.Unmarshal(data, &stored); err == nil && !stored.IsEmpty() {
		if stored.SavedWIFProvider == "" && stored.WIFProvider != "" {
			stored.SavedWIFProvider = stored.WIFProvider
		}
		return &stored, nil
	}

	var tok oauth2.Token
	if err := json.Unmarshal(data, &tok); err != nil {
		return nil, fmt.Errorf("failed to unmarshal token from file: %w", err)
	}
	return &StoredToken{Token: &tok}, nil
}

// LoadToken loads the token and selected enterprise fields from disk.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*fileTokenStorage).LoadToken @0x142da6520 pclntab_size=128 conf=high
func (f *fileTokenStorage) LoadToken() (*oauth2.Token, string, string, string, string, error) {
	stored, err := f.LoadStoredToken()
	if err != nil || stored == nil {
		return nil, "", "", "", "", err
	}
	return stored.Token, stored.AuthMethod, stored.ProjectID, stored.Region, stored.UserTier, nil
}

// SaveProjectAndRegion updates ProjectID and Region on disk.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*fileTokenStorage).SaveProjectAndRegion @0x142da65a0 pclntab_size=160 conf=high
func (f *fileTokenStorage) SaveProjectAndRegion(projectID, region string) error {
	return f.UpdateStoredToken(func(s *StoredToken) {
		s.ProjectID = projectID
		s.Region = region
	})
}

// SaveUserTier updates UserTier and TierDisplayName on disk.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*fileTokenStorage).SaveUserTier @0x142da6640 pclntab_size=160 conf=high
func (f *fileTokenStorage) SaveUserTier(tier, displayName string) error {
	return f.UpdateStoredToken(func(s *StoredToken) {
		s.UserTier = tier
		s.TierDisplayName = displayName
	})
}

// RemoveToken clears active credentials from disk while preserving KeptOnSignOut fields if present.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*fileTokenStorage).RemoveToken @0x142da66e0 pclntab_size=480 conf=high
func (f *fileTokenStorage) RemoveToken() error {
	stored, err := f.LoadStoredToken()
	if err == nil && stored != nil {
		if kept, ok := stored.KeptOnSignOut(); ok {
			return f.UpdateStoredToken(func(s *StoredToken) {
				*s = kept
			})
		}
	}
	if err := os.Remove(f.filePath); err != nil && !os.IsNotExist(err) {
		return fmt.Errorf("failed to remove token file: %w", err)
	}
	return nil
}

// ---- Environment Detectors ----

type detectResult struct {
	detected bool
	name     string
}

// shouldBypassKeyring runs all environment detectors concurrently with a 1.5s timeout.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.shouldBypassKeyring @0x142d83100 pclntab_size=800 conf=high
func shouldBypassKeyring() (bool, string) {
	ch := make(chan detectResult, len(detectors))
	for _, det := range detectors {
		d := det
		go func() {
			ch <- detectResult{
				detected: d.Detect(),
				name:     d.Name(),
			}
		}()
	}
	timer := time.NewTimer(bypassDetectTimeout)
	defer timer.Stop()
	for range len(detectors) {
		select {
		case res := <-ch:
			if res.detected {
				return true, res.name
			}
		case <-timer.C:
			return false, "detection timeout"
		}
	}
	return false, ""
}

// ---- compositeTokenStorage ----

type loadResult struct {
	token      *oauth2.Token
	authMethod string
	projectID  string
	region     string
	userTier   string
	err        error
}

type storedTokenResult struct {
	stored *StoredToken
	err    error
}

type compositeTokenStorage struct {
	keyringStorage        TokenStorage
	fileStorage           TokenStorage
	needsEnvDetect        bool
	detectOnce            sync.Once
	mu                    sync.RWMutex
	useFileStatic         bool
	keyringWritesDisabled bool
	markerPath            string
	onKeyringError        func(string)
}

// forceFileFromEnv returns true if AGY_CLI_FORCE_FILE_TOKEN_STORAGE is "true" or "1".
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.forceFileFromEnv @0x142d694c0 pclntab_size=96 conf=high
func forceFileFromEnv() bool {
	v := os.Getenv("AGY_CLI_FORCE_FILE_TOKEN_STORAGE")
	return v == "true" || v == "1"
}

// NewCompositeTokenStorage builds a keyring-first TokenStorage with file fallback and split-state healing.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.NewCompositeTokenStorage @0x142d69b00 pclntab_size=544 conf=high
func NewCompositeTokenStorage(
	keyringStorage TokenStorage,
	fileStorage TokenStorage,
	markerPath string,
	forceFile bool,
	onKeyringError func(string),
) TokenStorage {
	useFile := forceFile || forceFileFromEnv()
	if forceFile {
		log.Infof("Using file-based token storage because the caller requested it")
	} else if useFile {
		log.Infof("Using file-based token storage because %s is set", "AGY_CLI_FORCE_FILE_TOKEN_STORAGE")
	}
	return &compositeTokenStorage{
		keyringStorage: keyringStorage,
		fileStorage:    fileStorage,
		needsEnvDetect: !useFile,
		useFileStatic:  useFile,
		markerPath:     markerPath,
		onKeyringError: onKeyringError,
	}
}

// DefaultKeyringMarkerPath returns ~/.gemini/cache/<service>-keyring-unavailable.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.DefaultKeyringMarkerPath @0x142d69d20 pclntab_size=448 conf=high
func DefaultKeyringMarkerPath(service string) string {
	home, err := os.UserHomeDir()
	if err != nil {
		log.Warningf("Failed to get user home directory for keyring marker: %v", err)
		return ""
	}
	return filepath.Join(home, ".gemini", "cache", service+"-keyring-unavailable")
}

// keyringRecentlyUnavailable returns true if markerPath exists and is younger than 1 hour.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.keyringRecentlyUnavailable @0x142d69ee0 pclntab_size=736 conf=high
func keyringRecentlyUnavailable(markerPath string) bool {
	info, err := os.Stat(markerPath)
	if err != nil {
		if !errors.Is(err, os.ErrNotExist) {
			log.Warningf("failed to stat keyring timeout marker %s: %v", markerPath, err)
		}
		return false
	}
	if time.Since(info.ModTime()) < keyringMarkerTTL {
		return true
	}
	if err := os.Remove(markerPath); err != nil && !errors.Is(err, os.ErrNotExist) {
		log.Warningf("failed to remove stale keyring timeout marker %s: %v", markerPath, err)
	}
	return false
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).detectEnvironment @0x142d69520 pclntab_size=416 conf=high
func (c *compositeTokenStorage) detectEnvironment() {
	if bypass, reason := shouldBypassKeyring(); bypass {
		c.setUseFileStatic(true)
		log.Infof("Using file-based token storage because %s detected", reason)
		return
	}
	if keyringTimeoutMarkerEnabled && c.markerPath != "" && keyringRecentlyUnavailable(c.markerPath) {
		c.setUseFileStatic(true)
		log.Infof("Using file-based token storage because a keyring timeout was recorded within the last %v", keyringMarkerTTL)
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).isUseFileStatic @0x142d696c0 pclntab_size=256 conf=high
func (c *compositeTokenStorage) isUseFileStatic() bool {
	if c.needsEnvDetect {
		c.detectOnce.Do(c.detectEnvironment)
	}
	c.mu.RLock()
	defer c.mu.RUnlock()
	return c.useFileStatic
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).setUseFileStatic @0x142d697c0 pclntab_size=160 conf=high
func (c *compositeTokenStorage) setUseFileStatic(v bool) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.useFileStatic = v
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).areKeyringWritesDisabled @0x142d69860 pclntab_size=192 conf=high
func (c *compositeTokenStorage) areKeyringWritesDisabled() bool {
	c.mu.RLock()
	defer c.mu.RUnlock()
	return c.keyringWritesDisabled
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).disableKeyringWrites @0x142d69920 pclntab_size=416 conf=high
func (c *compositeTokenStorage) disableKeyringWrites(op string, err error) {
	c.mu.Lock()
	prev := c.keyringWritesDisabled
	c.keyringWritesDisabled = true
	c.mu.Unlock()
	if !prev {
		log.Warningf("Keyring %s failed (%v); using file-based token storage for writes for the rest of this process", op, err)
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).useFileIfKeyringWritesDisabled @0x142d69ac0 pclntab_size=64 conf=high
func (c *compositeTokenStorage) useFileIfKeyringWritesDisabled() {
	if c.areKeyringWritesDisabled() {
		c.setUseFileStatic(true)
	}
}

func (c *compositeTokenStorage) recordKeyringError(op string) {
	if c.onKeyringError != nil {
		c.onKeyringError(op)
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).memoizeKeyringTimeout @0x142d6a1c0 pclntab_size=1568 conf=high
func (c *compositeTokenStorage) memoizeKeyringTimeout() {
	if !keyringTimeoutMarkerEnabled || c.markerPath == "" {
		return
	}
	dir := filepath.Dir(c.markerPath)
	if err := os.MkdirAll(dir, 0o755); err != nil {
		log.Warningf("failed to create keyring marker directory: %v", err)
		return
	}
	tmp, err := os.CreateTemp(dir, "keyring-marker-*")
	if err != nil {
		log.Warningf("failed to create temporary keyring marker file: %v", err)
		return
	}
	tmpName := tmp.Name()
	ts := time.Now().UTC().Format(time.RFC3339)
	if _, err := tmp.Write([]byte(ts)); err != nil {
		_ = tmp.Close()
		_ = os.Remove(tmpName)
		log.Warningf("failed to write keyring marker: %v", err)
		return
	}
	if err := tmp.Close(); err != nil {
		_ = os.Remove(tmpName)
		log.Warningf("failed to close temporary keyring marker file: %v", err)
		return
	}
	if err := os.Chmod(tmpName, 0o600); err != nil {
		_ = os.Remove(tmpName)
		log.Warningf("failed to set permissions on temporary keyring marker file: %v", err)
		return
	}
	if err := os.Rename(tmpName, c.markerPath); err != nil {
		_ = os.Remove(tmpName)
		log.Warningf("failed to rename keyring marker file: %v", err)
		return
	}
	c.setUseFileStatic(true)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.isKeyringUnavailableWriteError @0x142d6c780 pclntab_size=128 conf=high
func isKeyringUnavailableWriteError(err error) bool {
	if errors.Is(err, ErrStoredTokenUpdateUnsupported) {
		return false
	}
	return !errors.Is(err, ErrKeyringSetDataTooBig)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).runKeyringWrite @0x142d6c800 pclntab_size=1376 conf=high
func (c *compositeTokenStorage) runKeyringWrite(opName, metricOp string, fn func() error) (timedOut bool, err error) {
	ch := make(chan error, 1)
	go func() {
		ch <- fn()
	}()
	timer := time.NewTimer(keyringTimeout)
	defer timer.Stop()
	select {
	case err = <-ch:
		if err != nil {
			log.Warningf("Failed keyring %s, falling back to file when applicable: %v", opName, err)
			c.recordKeyringError(metricOp)
		}
		return false, err
	case <-timer.C:
		log.Warningf("Keyring %s timed out after %v", opName, keyringTimeout)
		c.recordKeyringError(metricOp)
		c.memoizeKeyringTimeout()
		return true, fmt.Errorf("keyring %s timed out after %v", opName, keyringTimeout)
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).writeKeyring @0x142d6c640 pclntab_size=320 conf=high
func (c *compositeTokenStorage) writeKeyring(opName, metricOp string, fn func() error) (bool, error) {
	if c.areKeyringWritesDisabled() {
		return false, errKeyringWritesDisabled
	}
	timedOut, err := c.runKeyringWrite(opName, metricOp, fn)
	if err != nil && disableKeyringWritesOnUnavailable && isKeyringUnavailableWriteError(err) {
		c.disableKeyringWrites(opName, err)
	}
	return timedOut, err
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).loadFromKeyring @0x142d6cd60 pclntab_size=1024 conf=high
func (c *compositeTokenStorage) loadFromKeyring() (*StoredToken, bool) {
	ch := make(chan storedTokenResult, 1)
	go func() {
		stored, err := c.keyringStorage.LoadStoredToken()
		ch <- storedTokenResult{stored: stored, err: err}
	}()
	timer := time.NewTimer(keyringTimeout)
	defer timer.Stop()
	select {
	case res := <-ch:
		if res.err == nil {
			if res.stored != nil && !res.stored.IsEmpty() {
				return res.stored, true
			}
			return nil, false
		}
		log.Warningf("Failed to load stored token from keyring, falling back to file: %v", res.err)
		c.recordKeyringError("load_stored")
		return nil, false
	case <-timer.C:
		log.Warningf("Keyring LoadStoredToken timed out after %v, falling back to file storage", keyringTimeout)
		c.recordKeyringError("load_stored")
		c.memoizeKeyringTimeout()
		return nil, false
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).peekKeyringStoredToken @0x142d6d160 pclntab_size=544 conf=high
func (c *compositeTokenStorage) peekKeyringStoredToken() (*StoredToken, bool) {
	ch := make(chan storedTokenResult, 1)
	go func() {
		stored, err := c.keyringStorage.LoadStoredToken()
		ch <- storedTokenResult{stored: stored, err: err}
	}()
	timer := time.NewTimer(keyringTimeout)
	defer timer.Stop()
	select {
	case res := <-ch:
		if res.err != nil {
			return nil, false
		}
		return res.stored, false
	case <-timer.C:
		c.memoizeKeyringTimeout()
		return nil, true
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).removeKeyringQuietly @0x142d6d460 pclntab_size=736 conf=high
func (c *compositeTokenStorage) removeKeyringQuietly() {
	ch := make(chan error, 1)
	go func() {
		ch <- c.keyringStorage.RemoveToken()
	}()
	timer := time.NewTimer(keyringTimeout)
	defer timer.Stop()
	select {
	case err := <-ch:
		if err != nil {
			log.Warningf("Failed to clear stale keyring credential after file fallback: %v", err)
		}
	case <-timer.C:
		log.Warningf("Keyring RemoveToken timed out after %v while clearing stale credential", keyringTimeout)
		c.memoizeKeyringTimeout()
	}
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.purgeTokenStorage @0x142d6d380 pclntab_size=224 conf=high
func purgeTokenStorage(s TokenStorage) error {
	if updater, ok := s.(StoredTokenUpdater); ok {
		_ = updater.UpdateStoredToken(func(st *StoredToken) {
			*st = StoredToken{}
		})
	}
	return s.RemoveToken()
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.tokenForNonUpdaterWrite @0x142d6c380 pclntab_size=704 conf=high
func tokenForNonUpdaterWrite(stored, existing *StoredToken) *oauth2.Token {
	if stored.Token == nil {
		return nil
	}
	if idTok, _ := stored.Token.Extra("id_token").(string); idTok != "" {
		return stored.Token
	}
	var existingEmail string
	if existing != nil {
		existingEmail = existing.IDTokenEmail
	}
	if stored.IDTokenEmail == "" && existingEmail == "" {
		return stored.Token
	}
	payload, err := json.Marshal(OIDCClaims{Email: stored.IDTokenEmail})
	if err != nil {
		return stored.Token
	}
	synthIDToken := "eyJhbGciOiJub25lIn0." + base64.RawURLEncoding.EncodeToString(payload) + "."
	tokCopy := *stored.Token
	return tokCopy.WithExtra(map[string]any{"id_token": synthIDToken})
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.writeStoredTokenTo @0x142d6bd40 pclntab_size=1600 conf=high
func writeStoredTokenTo(target TokenStorage, stored *StoredToken) error {
	if updater, ok := target.(StoredTokenUpdater); ok {
		return updater.UpdateStoredToken(func(dst *StoredToken) {
			*dst = *stored
		})
	}
	existing, _ := target.LoadStoredToken()
	tok := tokenForNonUpdaterWrite(stored, existing)
	opts := []SaveTokenOption{WithWIFProvider(stored.WIFProvider)}
	if stored.WriterID != "" || (existing != nil && existing.WriterID != "") {
		opts = append(opts, WithWriterID(stored.WriterID))
	}
	if stored.WIFProvider == "" && stored.SavedWIFProvider != "" && (existing == nil || existing.SavedWIFProvider == "") {
		if err := target.SaveToken(tok, stored.AuthMethod, WithWIFProvider(stored.SavedWIFProvider)); err != nil {
			return err
		}
	}
	if err := target.SaveToken(tok, stored.AuthMethod, opts...); err != nil {
		return err
	}
	existingHasProjOrReg := existing != nil && (existing.ProjectID != "" || existing.Region != "")
	if stored.AuthMethod == "consumer" || stored.ProjectID != "" || stored.Region != "" || existingHasProjOrReg {
		if err := target.SaveProjectAndRegion(stored.ProjectID, stored.Region); err != nil {
			return err
		}
	}
	existingHasTier := existing != nil && (existing.UserTier != "" || existing.TierDisplayName != "")
	if stored.AuthMethod == "consumer" || stored.UserTier != "" || stored.TierDisplayName != "" || existingHasTier {
		if err := target.SaveUserTier(stored.UserTier, stored.TierDisplayName); err != nil {
			return err
		}
	}
	return nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.keptSignOutState @0x142d6e180 pclntab_size=576 conf=high
func keptSignOutState(fileState, keyringState *StoredToken) StoredToken {
	var base StoredToken
	if keyringState != nil {
		base, _ = keyringState.KeptOnSignOut()
	}
	merged := mergeSignOutState(&base, fileState)
	if merged != nil {
		return *merged
	}
	return base
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.mergeSignOutState @0x142d6e3c0 pclntab_size=640 conf=high
func mergeSignOutState(base, extra *StoredToken) *StoredToken {
	if base == nil || extra == nil {
		return base
	}
	kept, ok := extra.KeptOnSignOut()
	if !ok {
		return base
	}
	out := *base
	if out.SavedWIFProvider == "" && kept.SavedWIFProvider != "" {
		out.SavedWIFProvider = kept.SavedWIFProvider
	}
	if out.AICodeScopeSignOutAttemptedAt == 0 && kept.AICodeScopeSignOutAttemptedAt != 0 {
		out.AICodeScopeSignOutAttemptedAt = kept.AICodeScopeSignOutAttemptedAt
	}
	return &out
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.healSplitKeyringToken @0x142d6ed20 pclntab_size=640 conf=high
func healSplitKeyringToken(keyringState, fileState *StoredToken) *StoredToken {
	if keyringState == nil || fileState == nil || fileState.Token != nil {
		return keyringState
	}
	if keyringState.AuthMethod != "gcp" {
		return keyringState
	}
	if keyringState.ProjectID != "" && keyringState.UserTier != "" {
		return keyringState
	}
	out := *keyringState
	if out.ProjectID == "" && fileState.ProjectID != "" {
		out.ProjectID = fileState.ProjectID
		if out.Region == "" {
			out.Region = fileState.Region
		}
	}
	sameProject := fileState.ProjectID == "" || out.ProjectID == fileState.ProjectID
	if out.UserTier == "" && fileState.UserTier != "" && sameProject {
		out.UserTier = fileState.UserTier
		out.TierDisplayName = fileState.TierDisplayName
	}
	return &out
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.mergeMissingFromTokenlessKeyring @0x142d6efa0 pclntab_size=736 conf=high
func mergeMissingFromTokenlessKeyring(fileState, keyringState *StoredToken) *StoredToken {
	if keyringState == nil || keyringState.IsEmpty() {
		return fileState
	}
	merged := mergeSignOutState(fileState, keyringState)
	out := *merged
	if out.AuthMethod != "gcp" {
		return &out
	}
	if out.ProjectID == "" && keyringState.ProjectID != "" {
		out.ProjectID = keyringState.ProjectID
		if out.Region == "" {
			out.Region = keyringState.Region
		}
	}
	sameProject := keyringState.ProjectID == "" || out.ProjectID == keyringState.ProjectID
	if out.UserTier == "" && keyringState.UserTier != "" && sameProject {
		out.UserTier = keyringState.UserTier
		out.TierDisplayName = keyringState.TierDisplayName
	}
	return &out
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.resolveSaveTokenBase @0x142d6dec0 pclntab_size=704 conf=high
func resolveSaveTokenBase(fileState, keyringState *StoredToken) StoredToken {
	if keyringState != nil && keyringState.Token != nil {
		return *healSplitKeyringToken(keyringState, fileState)
	}
	if fileState != nil && fileState.Token != nil {
		return *mergeMissingFromTokenlessKeyring(fileState, keyringState)
	}
	return keptSignOutState(fileState, keyringState)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.restoreFileStorageAfterFailedMigration @0x142d6eba0 pclntab_size=224 conf=high
func restoreFileStorageAfterFailedMigration(fileStorage TokenStorage, prevFile *StoredToken, prevErr error) {
	if prevErr != nil {
		return
	}
	if prevFile == nil || prevFile.IsEmpty() {
		_ = purgeTokenStorage(fileStorage)
		return
	}
	_ = writeStoredTokenTo(fileStorage, prevFile)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).healKeyringTokenFromFile @0x142d6ec80 pclntab_size=160 conf=high
func (c *compositeTokenStorage) healKeyringTokenFromFile(keyringState *StoredToken) *StoredToken {
	if keyringState == nil || keyringState.AuthMethod != "gcp" {
		return keyringState
	}
	if keyringState.ProjectID != "" && keyringState.UserTier != "" {
		return keyringState
	}
	fileState, err := c.fileStorage.LoadStoredToken()
	if err != nil {
		return keyringState
	}
	return healSplitKeyringToken(keyringState, fileState)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).keyringStateToMigrate @0x142d6eac0 pclntab_size=224 conf=high
func (c *compositeTokenStorage) keyringStateToMigrate(keyringState, fileState *StoredToken) *StoredToken {
	if c.areKeyringWritesDisabled() && fileState != nil && fileState.Token != nil {
		if keyringState == nil || keyringState.Token == nil || fileState.Token.Expiry.After(keyringState.Token.Expiry) {
			return mergeMissingFromTokenlessKeyring(fileState, keyringState)
		}
	}
	return healSplitKeyringToken(keyringState, fileState)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).fileOwnsActiveToken @0x142d6e740 pclntab_size=128 conf=high
func (c *compositeTokenStorage) fileOwnsActiveToken() bool {
	fileState, err := c.fileStorage.LoadStoredToken()
	if err != nil || fileState == nil || fileState.Token == nil {
		return false
	}
	keyringState, timedOut := c.peekKeyringStoredToken()
	if timedOut {
		return true
	}
	return keyringState == nil || keyringState.Token == nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).shouldUpdateFileDirectly @0x142d6e7c0 pclntab_size=224 conf=high
func (c *compositeTokenStorage) shouldUpdateFileDirectly() bool {
	keyringState, ok := c.loadFromKeyring()
	if !ok {
		return true
	}
	if keyringState.Token != nil {
		return false
	}
	fileState, err := c.fileStorage.LoadStoredToken()
	if err != nil || fileState == nil {
		return false
	}
	return !fileState.IsEmpty()
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).migrateKeyringAndApplyFileMetadata @0x142d6e8a0 pclntab_size=544 conf=high
func (c *compositeTokenStorage) migrateKeyringAndApplyFileMetadata(timedOut bool, applyFile func() error) error {
	var keyringState *StoredToken
	var peekTimedOut bool
	if !timedOut {
		keyringState, peekTimedOut = c.peekKeyringStoredToken()
	}
	prevFile, prevErr := c.fileStorage.LoadStoredToken()
	migrated := false
	if keyringState != nil && !keyringState.IsEmpty() {
		stateToWrite := c.keyringStateToMigrate(keyringState, prevFile)
		if err := writeStoredTokenTo(c.fileStorage, stateToWrite); err != nil {
			return err
		}
		migrated = true
	}
	if err := applyFile(); err != nil {
		if migrated {
			restoreFileStorageAfterFailedMigration(c.fileStorage, prevFile, prevErr)
		}
		return err
	}
	if !timedOut && keyringState != nil && !keyringState.IsEmpty() {
		c.removeKeyringQuietly()
	}
	if !timedOut && !peekTimedOut {
		c.useFileIfKeyringWritesDisabled()
	}
	return nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).fallbackSaveTokenToFile @0x142d6d740 pclntab_size=736 conf=high
func (c *compositeTokenStorage) fallbackSaveTokenToFile(
	timedOut bool,
	token *oauth2.Token,
	authMethod string,
	opts ...SaveTokenOption,
) error {
	var keyringState *StoredToken
	var peekTimedOut bool
	if !timedOut {
		keyringState, peekTimedOut = c.peekKeyringStoredToken()
	}
	prevFile, prevErr := c.fileStorage.LoadStoredToken()
	migrated := false
	if keyringState != nil && !keyringState.IsEmpty() {
		healed := healSplitKeyringToken(keyringState, prevFile)
		if err := writeStoredTokenTo(c.fileStorage, healed); err != nil {
			return err
		}
		migrated = true
	}
	if err := c.fileStorage.SaveToken(token, authMethod, opts...); err != nil {
		if migrated {
			restoreFileStorageAfterFailedMigration(c.fileStorage, prevFile, prevErr)
		}
		return err
	}
	if !timedOut && keyringState != nil && !keyringState.IsEmpty() {
		c.removeKeyringQuietly()
	}
	if !timedOut && !peekTimedOut {
		c.useFileIfKeyringWritesDisabled()
	}
	return nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).saveTokenWithExistingFileState @0x142d6da20 pclntab_size=1184 conf=high
func (c *compositeTokenStorage) saveTokenWithExistingFileState(
	fileState *StoredToken,
	token *oauth2.Token,
	authMethod string,
	opts ...SaveTokenOption,
) error {
	keyringState, timedOut := c.peekKeyringStoredToken()
	if timedOut {
		c.recordKeyringError("save")
		return c.fileStorage.SaveToken(token, authMethod, opts...)
	}
	merged := resolveSaveTokenBase(fileState, keyringState)
	var cfg SaveTokenConfig
	for _, opt := range opts {
		if opt != nil {
			opt(&cfg)
		}
	}
	merged.ApplyToken(token, authMethod, cfg)

	writeTimedOut, err := c.writeKeyring("SaveToken", "save", func() error {
		return writeStoredTokenTo(c.keyringStorage, &merged)
	})
	if err == nil {
		_ = purgeTokenStorage(c.fileStorage)
		return nil
	}
	if err := writeStoredTokenTo(c.fileStorage, &merged); err != nil {
		return err
	}
	if !writeTimedOut && keyringState != nil && !keyringState.IsEmpty() {
		c.removeKeyringQuietly()
	}
	if !writeTimedOut {
		c.useFileIfKeyringWritesDisabled()
	}
	return nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).saveMetadata @0x142d6e640 pclntab_size=256 conf=high
func (c *compositeTokenStorage) saveMetadata(
	opName, metricOp string,
	keyringFn func() error,
	fileFn func() error,
) error {
	if c.isUseFileStatic() || c.fileOwnsActiveToken() {
		return fileFn()
	}
	timedOut, err := c.writeKeyring(opName, metricOp, keyringFn)
	if err == nil {
		return nil
	}
	return c.migrateKeyringAndApplyFileMetadata(timedOut, fileFn)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).SaveToken @0x142d6a7e0 pclntab_size=640 conf=high
func (c *compositeTokenStorage) SaveToken(token *oauth2.Token, authMethod string, opts ...SaveTokenOption) error {
	if c.isUseFileStatic() {
		return c.fileStorage.SaveToken(token, authMethod, opts...)
	}
	if fileState, err := c.fileStorage.LoadStoredToken(); err == nil && fileState != nil && !fileState.IsEmpty() {
		return c.saveTokenWithExistingFileState(fileState, token, authMethod, opts...)
	}
	timedOut, err := c.writeKeyring("SaveToken", "save", func() error {
		return c.keyringStorage.SaveToken(token, authMethod, opts...)
	})
	if err != nil {
		return c.fallbackSaveTokenToFile(timedOut, token, authMethod, opts...)
	}
	return nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).LoadToken @0x142d6aa60 pclntab_size=2784 conf=high
func (c *compositeTokenStorage) LoadToken() (*oauth2.Token, string, string, string, string, error) {
	if c.isUseFileStatic() {
		return c.fileStorage.LoadToken()
	}
	ch := make(chan loadResult, 1)
	go func() {
		tok, authMethod, proj, reg, tier, err := c.keyringStorage.LoadToken()
		ch <- loadResult{
			token:      tok,
			authMethod: authMethod,
			projectID:  proj,
			region:     reg,
			userTier:   tier,
			err:        err,
		}
	}()
	timer := time.NewTimer(keyringTimeout)
	defer timer.Stop()

	var tokenlessKeyring *StoredToken
	select {
	case res := <-ch:
		if res.err == nil && res.token != nil {
			healed := c.healKeyringTokenFromFile(&StoredToken{
				Token:      res.token,
				AuthMethod: res.authMethod,
				ProjectID:  res.projectID,
				Region:     res.region,
				UserTier:   res.userTier,
			})
			return healed.Token, healed.AuthMethod, healed.ProjectID, healed.Region, healed.UserTier, nil
		}
		if res.err != nil {
			log.Warningf("Failed to load token from keyring, falling back to file: %v", res.err)
			c.recordKeyringError("load")
		} else if res.projectID != "" || res.region != "" || res.userTier != "" {
			tokenlessKeyring = &StoredToken{
				ProjectID: res.projectID,
				Region:    res.region,
				UserTier:  res.userTier,
			}
		}
	case <-timer.C:
		log.Warningf("Keyring LoadToken timed out after %v, falling back to file storage", keyringTimeout)
		c.recordKeyringError("load")
		c.memoizeKeyringTimeout()
	}

	tok, authMethod, proj, reg, tier, err := c.fileStorage.LoadToken()
	if err != nil || tok == nil || tokenlessKeyring == nil || authMethod != "gcp" || (proj != "" && tier != "") {
		return tok, authMethod, proj, reg, tier, err
	}
	merged := &StoredToken{
		Token:      tok,
		AuthMethod: authMethod,
		ProjectID:  proj,
		Region:     reg,
		UserTier:   tier,
	}
	if merged.ProjectID == "" && tokenlessKeyring.ProjectID != "" {
		merged.ProjectID = tokenlessKeyring.ProjectID
		if merged.Region == "" {
			merged.Region = tokenlessKeyring.Region
		}
	}
	sameProject := tokenlessKeyring.ProjectID == "" || merged.ProjectID == tokenlessKeyring.ProjectID
	if merged.UserTier == "" && tokenlessKeyring.UserTier != "" && sameProject {
		merged.UserTier = tokenlessKeyring.UserTier
		merged.TierDisplayName = tokenlessKeyring.TierDisplayName
	}
	return merged.Token, merged.AuthMethod, merged.ProjectID, merged.Region, merged.UserTier, nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).SaveUserTier @0x142d6b540 pclntab_size=352 conf=high
func (c *compositeTokenStorage) SaveUserTier(tier, displayName string) error {
	return c.saveMetadata(
		"SaveUserTier",
		"save_user_tier",
		func() error { return c.keyringStorage.SaveUserTier(tier, displayName) },
		func() error { return c.fileStorage.SaveUserTier(tier, displayName) },
	)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).SaveProjectAndRegion @0x142d6b8e0 pclntab_size=352 conf=high
func (c *compositeTokenStorage) SaveProjectAndRegion(projectID, region string) error {
	return c.saveMetadata(
		"SaveProjectAndRegion",
		"save_project_region",
		func() error { return c.keyringStorage.SaveProjectAndRegion(projectID, region) },
		func() error { return c.fileStorage.SaveProjectAndRegion(projectID, region) },
	)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).RemoveToken @0x142d6b6a0 pclntab_size=576 conf=high
func (c *compositeTokenStorage) RemoveToken() error {
	if c.isUseFileStatic() {
		return c.fileStorage.RemoveToken()
	}
	_, keyringErr := c.runKeyringWrite("RemoveToken", "remove", func() error {
		return c.keyringStorage.RemoveToken()
	})
	fileErr := c.fileStorage.RemoveToken()
	if keyringErr != nil && fileErr != nil {
		return fmt.Errorf("failed to remove token from both keyring (%v) and file (%v)", keyringErr, fileErr)
	}
	if fileErr != nil {
		log.Warningf("Failed to remove token from file: %v", fileErr)
	}
	return nil
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).LoadStoredToken @0x142d6ba40 pclntab_size=256 conf=high
func (c *compositeTokenStorage) LoadStoredToken() (*StoredToken, error) {
	if c.isUseFileStatic() {
		return c.fileStorage.LoadStoredToken()
	}
	keyringState, ok := c.loadFromKeyring()
	if ok && keyringState.Token != nil {
		return c.healKeyringTokenFromFile(keyringState), nil
	}
	fileState, err := c.fileStorage.LoadStoredToken()
	if err == nil && fileState != nil && fileState.Token != nil {
		return mergeMissingFromTokenlessKeyring(fileState, keyringState), nil
	}
	if ok {
		return mergeSignOutState(keyringState, fileState), nil
	}
	return fileState, err
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*compositeTokenStorage).UpdateStoredToken @0x142d6bb40 pclntab_size=512 conf=high
func (c *compositeTokenStorage) UpdateStoredToken(update func(*StoredToken)) error {
	if c.isUseFileStatic() || c.shouldUpdateFileDirectly() {
		updater, ok := c.fileStorage.(StoredTokenUpdater)
		if !ok {
			return ErrStoredTokenUpdateUnsupported
		}
		return updater.UpdateStoredToken(update)
	}
	timedOut, err := c.writeKeyring("UpdateStoredToken", "update_stored", func() error {
		updater, ok := c.keyringStorage.(StoredTokenUpdater)
		if !ok {
			return ErrStoredTokenUpdateUnsupported
		}
		return updater.UpdateStoredToken(update)
	})
	if err == nil {
		return nil
	}
	if errors.Is(err, ErrStoredTokenUpdateUnsupported) {
		return err
	}
	return c.migrateKeyringAndApplyFileMetadata(timedOut, func() error {
		updater, ok := c.fileStorage.(StoredTokenUpdater)
		if !ok {
			return ErrStoredTokenUpdateUnsupported
		}
		return updater.UpdateStoredToken(update)
	})
}

package sandboxproxy

import (
	"bytes"
	"context"
	"crypto/rand"
	"encoding/hex"
	"errors"
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"sync"

	"lsrestored/cortex/utils/authstore"
	"lsrestored/internal/shim/log"
)

const envHandlePrefix = "agy-h-"

// envFileAuthStore implements authstore.Store backed by a local .env file.
// Original type @0x14a441f80 (size=24).
type envFileAuthStore struct {
	mu   sync.Mutex
	path string
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.findEnvFile @0x1414501e0 pclntab_size=320 conf=high
func findEnvFile() (string, error) {
	dir, err := os.Getwd()
	if err != nil {
		return "", err
	}
	for {
		candidate := filepath.Join(dir, ".env")
		if _, err := os.Stat(candidate); err == nil {
			return candidate, nil
		}
		parent := filepath.Dir(dir)
		if parent == dir {
			break
		}
		dir = parent
	}
	home, err := os.UserHomeDir()
	if err != nil {
		return "", err
	}
	return filepath.Join(home, ".env"), nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.LoadEnvValues @0x141450320 pclntab_size=832 conf=high
func LoadEnvValues(keys []string) (map[string]string, error) {
	if len(keys) == 0 {
		return nil, nil
	}
	path, err := findEnvFile()
	if err != nil {
		return nil, fmt.Errorf("failed to locate .env file: %w", err)
	}
	data, err := os.ReadFile(path)
	if err != nil {
		if errors.Is(err, os.ErrNotExist) {
			return nil, nil
		}
		return nil, fmt.Errorf("failed to read .env file %s: %w", path, err)
	}
	var out map[string]string
	for _, key := range keys {
		val, _, _, err := searchEnv(data, key)
		if err != nil {
			continue
		}
		if out == nil {
			out = make(map[string]string)
		}
		out[key] = val
	}
	return out, nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.newEnvAuthStore @0x141450660 pclntab_size=320 conf=high
func newEnvAuthStore() (*envFileAuthStore, error) {
	path, err := findEnvFile()
	if err != nil {
		return nil, err
	}
	log.Infof("Using .env auth store at %s", path)
	return &envFileAuthStore{path: path}, nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.parseLine @0x1414507a0 pclntab_size=544 conf=high
func parseLine(line []byte) (key, val string, ok bool) {
	line = bytes.TrimSpace(line)
	if len(line) == 0 || line[0] == '#' {
		return "", "", false
	}
	if len(line) >= len("export ") && string(line[:len("export ")]) == "export " {
		line = line[len("export "):]
	}
	line = bytes.TrimSpace(line)
	idx := bytes.IndexByte(line, '=')
	if idx == -1 {
		return "", "", false
	}
	key = string(bytes.TrimSpace(line[:idx]))
	val = string(bytes.Trim(bytes.TrimSpace(line[idx+1:]), `"'`))
	return key, val, true
}

// Folded artifact: (*envFileAuthStore).Get.deferwrap1 @0x141472ac0 (pclntab_size=64).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*envFileAuthStore).Get @0x1414509c0 pclntab_size=928 conf=high
func (s *envFileAuthStore) Get(key string) (string, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	data, err := os.ReadFile(s.path)
	if err != nil {
		if errors.Is(err, os.ErrNotExist) {
			return "", fmt.Errorf("%w in .env: %s", authstore.ErrNotFound, key)
		}
		return "", err
	}
	val, _, _, err := searchEnv(data, key)
	if err != nil {
		return "", fmt.Errorf("%w in .env: %s", authstore.ErrNotFound, key)
	}
	return val, nil
}

// Folded artifact: (*envFileAuthStore).Set.deferwrap1 @0x141472b00 (pclntab_size=64).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*envFileAuthStore).Set @0x141450d60 pclntab_size=1472 conf=high
func (s *envFileAuthStore) Set(key, val string) error {
	s.mu.Lock()
	defer s.mu.Unlock()

	data, err := os.ReadFile(s.path)
	if err != nil && !errors.Is(err, os.ErrNotExist) {
		return err
	}
	line := fmt.Sprintf("%s=%s\n", key, val)
	var out []byte
	if _, start, end, err := searchEnv(data, key); err == nil {
		out = append(out, data[:start]...)
		out = append(out, line...)
		out = append(out, data[end:]...)
	} else {
		out = append(out, data...)
		if len(out) > 0 && out[len(out)-1] != '\n' {
			out = append(out, '\n')
		}
		out = append(out, line...)
	}
	return os.WriteFile(s.path, out, 0o600)
}

// Folded artifact: (*envFileAuthStore).Delete.deferwrap1 @0x141472b40 (pclntab_size=64).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*envFileAuthStore).Delete @0x141451320 pclntab_size=864 conf=high
func (s *envFileAuthStore) Delete(key string) error {
	s.mu.Lock()
	defer s.mu.Unlock()

	data, err := os.ReadFile(s.path)
	if err != nil {
		if errors.Is(err, os.ErrNotExist) {
			return nil
		}
		return err
	}
	_, start, end, err := searchEnv(data, key)
	if err != nil {
		return nil
	}
	var out []byte
	out = append(out, data[:start]...)
	out = append(out, data[end:]...)
	return os.WriteFile(s.path, out, 0o600)
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.searchEnv @0x141451680 pclntab_size=608 conf=high
func searchEnv(data []byte, key string) (val string, start, end int, err error) {
	for offset := 0; offset < len(data); {
		nl := bytes.IndexByte(data[offset:], '\n')
		lineEnd := offset + nl
		if nl == -1 {
			lineEnd = len(data)
		}
		if k, v, ok := parseLine(data[offset:lineEnd]); ok && k == key {
			if nl != -1 {
				lineEnd++
			}
			return v, offset, lineEnd, nil
		}
		if nl == -1 {
			break
		}
		offset = lineEnd + 1
	}
	return "", 0, 0, fmt.Errorf("key not found in .env data")
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.newEnvHandle @0x1414518e0 pclntab_size=352 conf=high
func newEnvHandle() string {
	var buf [16]byte
	if _, err := rand.Read(buf[:]); err != nil {
		panic(fmt.Sprintf("crypto/rand failed: %v", err))
	}
	return envHandlePrefix + hex.EncodeToString(buf[:])
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.buildEnvVarHandles @0x141451a40 pclntab_size=576 conf=high
func buildEnvVarHandles(rules []AuthRule) map[string]string {
	handles := make(map[string]string)
	for _, r := range rules {
		if r.Delivery != "env" {
			continue
		}
		for envName := range r.Env {
			k := r.StorageKey + "\x00" + envName
			if _, ok := handles[k]; !ok {
				handles[k] = newEnvHandle()
			}
		}
	}
	return handles
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.headersContain @0x141453180 pclntab_size=352 conf=high
func headersContain(h http.Header, needle string, authOnly bool) bool {
	for k, vals := range h {
		if authOnly && k != "Authorization" {
			continue
		}
		for _, v := range vals {
			if strings.Contains(v, needle) {
				return true
			}
		}
	}
	return false
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.expandEnvTemplate @0x1414532e0 pclntab_size=864 conf=high
func expandEnvTemplate(ctx context.Context, tmpl string, rule AuthRule, store authstore.Store) (string, error) {
	out := tmpl
	if strings.Contains(out, "{access_token}") {
		oauthCfg, ok := rule.Config.(OAuth2Config)
		if !ok {
			return "", fmt.Errorf("{access_token} requires an oauth2 auth config")
		}
		tok, err := oauthCfg.getToken(ctx, rule.StorageKey, store)
		if err != nil {
			return "", err
		}
		out = strings.ReplaceAll(out, "{access_token}", tok)
	}
	if strings.Contains(out, "{key}") {
		secret, err := store.Get(rule.StorageKey)
		if err != nil {
			return "", err
		}
		out = strings.ReplaceAll(out, "{key}", secret)
	}
	return out, nil
}

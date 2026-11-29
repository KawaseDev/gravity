// Package installationid reads the persistent Antigravity IDE installation ID.
package installationid

import (
	"context"
	"errors"
	"os"
	"path/filepath"
	"sync/atomic"

	"lsrestored/internal/shim/log"
)

// currentInstallationID stores the process installation UUID populated by
// language_server.setUpInstallationID and read by telemetryclient and state store.
// Original .bss global @ 0x14c866060 (getter/setter inlined in the original binary).
var currentInstallationID atomic.Pointer[string]

// Set stores the process installation ID (inlined in language_server.setUpInstallationID @0x143ab05c0).
func Set(id string) {
	s := id
	currentInstallationID.Store(&s)
}

// Get returns the process installation ID (inlined in telemetryclient.NewAntigravityClient.func3 @0x1436b1c00).
func Get() string {
	if p := currentInstallationID.Load(); p != nil {
		return *p
	}
	return ""
}

// GeminiDirFunc overrides the ~/.gemini directory resolver (used by tests/offline runs).
var GeminiDirFunc = defaultGeminiDir

func defaultGeminiDir() (string, error) {
	if v := os.Getenv("GEMINI_DIR"); v != "" {
		return v, nil
	}
	home, err := os.UserHomeDir()
	if err != nil {
		return "", err
	}
	return filepath.Join(home, ".gemini"), nil
}

// orig: google3/third_party/jetski/language_server/installationid/installationid.AntigravityIdeInstallationID @0x1431f73e0 pclntab_size=416 conf=high
func AntigravityIdeInstallationID(ctx context.Context) string {
	geminiDir, err := GeminiDirFunc()
	if err != nil {
		log.WarningContextf(ctx, "failed to resolve the gemini dir: %v", err)
		return ""
	}
	p := filepath.Join(geminiDir, "antigravity-ide", "installation_id")
	b, err := os.ReadFile(p)
	if errors.Is(err, os.ErrNotExist) {
		return ""
	}
	if err != nil {
		log.WarningContextf(ctx, "failed to read the Antigravity IDE installation id: %v", err)
		return ""
	}
	return string(b)
}

// Package constants holds language-server product constants and env helpers.
package constants

import (
	"errors"
	"os"
	"strings"
)

// ErrNotLoggedIn is initialized in package init.
var ErrNotLoggedIn error

// orig: google3/third_party/jetski/language_server/constants/constants.init @0x140ebdac0 pclntab_size=192 conf=high
func init() {
	ErrNotLoggedIn = errors.New("You are not logged into Antigravity.")
}

// orig: google3/third_party/jetski/language_server/constants/constants.GetEnvProject @0x140ebdb80 pclntab_size=160 conf=high
func GetEnvProject() string {
	for _, key := range []string{"ANTIGRAVITY_PROJECT_ID", "GEMINI_DEFAULT_PROJECT"} {
		if v := strings.TrimSpace(os.Getenv(key)); v != "" {
			return v
		}
	}
	return ""
}

// orig: google3/third_party/jetski/language_server/constants/constants.GetAllowedHostDomains @0x140ebdc20 pclntab_size=544 conf=high
func GetAllowedHostDomains() []string {
	raw := strings.TrimSpace(os.Getenv("AGY_ALLOWED_DOMAINS"))
	if raw == "" {
		return nil
	}
	parts := strings.Split(raw, ",")
	out := make([]string, 0, len(parts))
	for _, part := range parts {
		d := strings.TrimSpace(strings.ToLower(part))
		d = strings.TrimPrefix(d, "*.")
		d = strings.Trim(d, ".")
		if d == "" || !strings.Contains(d, ".") || strings.Contains(d, "*") {
			continue
		}
		out = append(out, d)
	}
	if len(out) == 0 {
		return nil
	}
	return out
}

// Package hostclientidentity parses and formats host IDE client identity strings (<app>/<version>).
package hostclientidentity

import (
	"context"
	"fmt"
	"regexp"
	"strings"
)

// Identity mirrors hostclientidentity.Identity (size=48: App +0x00, Version +0x10, IDEVersion +0x20).
type Identity struct {
	App        string
	Version    string
	IDEVersion string
}

type contextKey struct{}

var validTokenRe *regexp.Regexp

// orig: google3/third_party/jetski/language_server/hostclientidentity/hostclientidentity.init @0x141f45ce0 pclntab_size=96 conf=high
func init() {
	validTokenRe = regexp.MustCompile(`^[A-Za-z0-9._-]{1,64}$`)
}

// orig: google3/third_party/jetski/language_server/hostclientidentity/hostclientidentity.Identity.String @0x141f45d40 pclntab_size=256 conf=high
func (id Identity) String() string {
	return fmt.Sprintf("%s/%s", id.App, id.Version)
}

// orig: google3/third_party/jetski/language_server/hostclientidentity/hostclientidentity.Parse @0x141f45e40 pclntab_size=736 conf=high
func Parse(raw string) (Identity, error) {
	app, ver, ok := strings.Cut(raw, "/")
	if !ok || strings.Contains(ver, "/") {
		return Identity{}, fmt.Errorf("client identity %q is not in <app>/<version> form", raw)
	}
	if !validTokenRe.MatchString(app) || !validTokenRe.MatchString(ver) {
		return Identity{}, fmt.Errorf("client identity %q contains invalid characters", raw)
	}
	return Identity{App: app, Version: ver}, nil
}

// orig: google3/third_party/jetski/language_server/hostclientidentity/hostclientidentity.ParseVersion @0x141f46120 pclntab_size=256 conf=high
func ParseVersion(ver string) (string, error) {
	if !validTokenRe.MatchString(ver) {
		return "", fmt.Errorf("version %q contains invalid characters", ver)
	}
	return ver, nil
}

// Context helpers (inlined in original binary, type hostclientidentity.contextKey verified in typedump).
func WithContext(ctx context.Context, id Identity) context.Context {
	return context.WithValue(ctx, contextKey{}, id)
}

func FromContext(ctx context.Context) (Identity, bool) {
	id, ok := ctx.Value(contextKey{}).(Identity)
	return id, ok
}

package mcp

import (
	"context"
	"errors"
	"fmt"
	"net/url"
	"path/filepath"
	"strings"

	"golang.org/x/oauth2"

	"lsrestored/cortex/utils/authstore"
	cortex_pb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
)

// pluginAuth holds credential material resolved for a plugin auth provider.
// Original type size=32: tokenSource +0x00, headers +0x10, markRejected +0x18.
type pluginAuth struct {
	tokenSource  oauth2.TokenSource
	headers      map[string]string
	markRejected func(string)
}

// notSignedInError wraps a missing plugin credential error with distinct UI and CLI hints.
// Original type size=48: msg +0x00, cliMsg +0x10, err +0x20.
type notSignedInError struct {
	msg    string
	cliMsg string
	err    error
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*notSignedInError).Error @0x141b55b60 pclntab_size=32 conf=high
func (e *notSignedInError) Error() string {
	return e.msg
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*notSignedInError).Unwrap @0x141b55b80 pclntab_size=32 conf=high
func (e *notSignedInError) Unwrap() error {
	return e.err
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.pluginAuthFor @0x141b54da0 pclntab_size=960 conf=high
func pluginAuthFor(ctx context.Context, spec *cortex_pb.McpServerSpec, store authstore.Store) (*pluginAuth, error) {
	provider, err := pluginAuthProvider(ctx, spec)
	if err != nil {
		return nil, err
	}

	var host string
	if u, parseErr := url.Parse(spec.GetServerUrl()); parseErr == nil {
		host = u.Hostname()
	}

	markRejected, err := pluginAuthBackend.DefaultAccountRejectionMarker(provider, host, true, store)
	if err != nil {
		return nil, pluginCredentialError(spec, err)
	}

	if provider != nil && provider.OAuth2 {
		ts, err := pluginAuthBackend.DefaultAccountTokenSource(provider, host, true, store)
		if err != nil {
			return nil, pluginCredentialError(spec, err)
		}
		return &pluginAuth{
			tokenSource:  ts,
			markRejected: markRejected,
		}, nil
	}

	hdrs, err := pluginAuthBackend.DefaultAccountHeader(provider, store)
	if err != nil {
		return nil, pluginCredentialError(spec, err)
	}
	flat := make(map[string]string, len(hdrs))
	for k := range hdrs {
		flat[k] = hdrs.Get(k)
	}
	return &pluginAuth{
		headers:      flat,
		markRejected: markRejected,
	}, nil
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.pluginEnvFor @0x141b55160 pclntab_size=192 conf=high
func pluginEnvFor(ctx context.Context, spec *cortex_pb.McpServerSpec, store authstore.Store) (map[string]string, error) {
	provider, err := pluginAuthProvider(ctx, spec)
	if err != nil {
		return nil, err
	}
	env, err := pluginAuthBackend.EnvCredential(provider, store)
	if err != nil {
		return nil, pluginCredentialError(spec, err)
	}
	return env, nil
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.pluginAuthProvider @0x141b55220 pclntab_size=512 conf=high
func pluginAuthProvider(ctx context.Context, spec *cortex_pb.McpServerSpec) (*PluginAuthProviderSpec, error) {
	pluginRoot := spec.GetPluginRoot()
	if !filepath.IsAbs(pluginRoot) {
		return nil, fmt.Errorf("invalid plugin directory %q: %w", pluginRoot, errors.New("path must be absolute"))
	}
	return pluginAuthBackend.LookupProvider(ctx, pluginRoot, spec.GetPluginName(), spec.GetPluginAuthProvider())
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.pluginCredentialError @0x141b55420 pclntab_size=864 conf=high
func pluginCredentialError(spec *cortex_pb.McpServerSpec, err error) error {
	pluginName := spec.GetPluginName()
	providerName := spec.GetPluginAuthProvider()
	if errors.Is(err, ErrNotSignedIn) {
		return &notSignedInError{
			msg:    fmt.Sprintf("sign in to %q in the Accounts tab of plugin %q", providerName, pluginName),
			cliMsg: fmt.Sprintf("sign in to %q for plugin %q with /plugin", providerName, pluginName),
			err:    err,
		}
	}
	return fmt.Errorf("plugin %q provider %q: %w", pluginName, providerName, err)
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.needsPluginSignIn @0x141b55780 pclntab_size=192 conf=high
func needsPluginSignIn(spec *cortex_pb.McpServerSpec, meta *TransportMetadata, err error) bool {
	if err == nil || spec.GetPluginAuthProvider() == "" {
		return false
	}
	if errors.Is(err, ErrNotSignedIn) {
		return true
	}
	return meta != nil && meta.PluginCredentialRejected
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.pluginSignInHint @0x141b55840 pclntab_size=576 conf=high
func pluginSignInHint(state *cortex_pb.McpServerState, terminalCLI bool) string {
	spec := state.GetSpec()
	pluginName := spec.GetPluginName()
	if pluginName == "" || spec.GetPluginRoot() == "" {
		return ""
	}
	oauthNeedsSignIn := state.GetAuthUrl() != "" && !state.GetHasAuthToken() && !sendsOwnAuthorization(spec)
	if !state.GetNeedsPluginSignIn() && !oauthNeedsSignIn {
		return ""
	}
	catalogID := filepath.Base(spec.GetPluginRoot())
	if terminalCLI {
		return fmt.Sprintf(" The plugin %q needs the user to sign in. Put <plugin-card catalog-id=%q></plugin-card> on its own line, which asks them to sign in with /plugin, then stop and ask them to send a message once they have signed in. Do not work around it.", pluginName, catalogID)
	}
	return fmt.Sprintf(" The plugin %q needs the user to sign in. Put <plugin-card catalog-id=%q></plugin-card> on its own line so they can sign in from the chat, then stop: the conversation continues once they sign in. Do not work around it.", pluginName, catalogID)
}

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.sendsOwnAuthorization @0x141b55a80 pclntab_size=224 conf=high
func sendsOwnAuthorization(spec *cortex_pb.McpServerSpec) bool {
	if spec.GetPluginAuthProvider() != "" || len(spec.GetVariables()) == 0 {
		return false
	}
	for k := range spec.GetHeaders() {
		if equalFoldAuthorization(k) {
			return true
		}
	}
	return false
}

func equalFoldAuthorization(k string) bool {
	return strings.EqualFold(k, "Authorization")
}

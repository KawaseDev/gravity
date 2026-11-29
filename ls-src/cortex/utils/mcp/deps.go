// Package mcp restores the M3.f MCP OAuth, credential storage, plugin auth,
// remote OAuth, and Streamable HTTP auth-transport subset of
// google3/third_party/jetski/cortex/utils/mcp/mcp.
//
// Non-OAuth MCP manager/subprocess/tool-config logic is explicitly OUT-per-M3.f.
package mcp

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"reflect"

	"golang.org/x/oauth2"

	"lsrestored/cortex/utils/authstore"
	cortex_pb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
)

// Sentinel errors initialized in init() (plus shared package sentinels from
// sandboxproxy / remote OAuth boundaries).
var (
	// glob @0x14c86ff50 (initialized in mcp.init)
	errOAuthClientIDRequired error
	// glob @0x14c86ff60 (initialized in mcp.init)
	errNoPendingAuth error
	// glob @0x14c86ff80 (initialized in mcp.init)
	errNoRemoteSignIn error

	// ErrServerUnavailable matches the sentinel error @0x14c7555d0 ("the server is temporarily unavailable")
	// checked with errors.Is in startSignIn, connectRemote, and remoteToken.
	// UNCERTAIN(defined outside cortex/utils/mcp/mcp in original binary, likely remote OAuth / cloud client package; mirrored here as package sentinel)
	ErrServerUnavailable = errors.New("the server is temporarily unavailable")

	// ErrNotSignedIn matches the sentinel error @0x14c7555a0 ("no signed-in account")
	// checked with errors.Is in pluginCredentialError and needsPluginSignIn (originally sandboxproxy.ErrNotSignedIn).
	// UNCERTAIN(originally exported by cortex/command/sandboxproxy which is not yet restored; mirrored here)
	ErrNotSignedIn = errors.New("no signed-in account")
)

// Package-level hooks matching mutable globals in the binary for testability.
var (
	// oauthHTTPClient matches http.DefaultClient @0x14c750f08.
	oauthHTTPClient = http.DefaultClient
	// newPluginAuthStore wraps authstore.NewPluginAuthStore (called by newOAuthManager).
	newPluginAuthStore = authstore.NewPluginAuthStore
)

// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.init @0x141b3a460 pclntab_size=768 conf=high
func init() {
	errOAuthClientIDRequired = errors.New("OAuth client ID required: server supports neither client ID metadata documents nor dynamic client registration")
	errNoPendingAuth = errors.New("no pending auth state for server")
	errNoRemoteSignIn = errors.New("the MCP server has no sign-in on the server")
	// Note: errLoadingAlreadyInProgress (@0x14c86ff70) and compileRefJSONSchema OnceValues
	// (@0x14c867530, init.func1 @0x141b5be00) are OUT-per-M3.f.

	figmaClientID := "WPjiIBOlI6Snc0EeAjsit7" // secret: .rdata 0x14411e0e8 len 22
	if v := os.Getenv("ANTIGRAVITY_MCP_OAUTH_FIGMA_CLIENT_ID"); v != "" {
		figmaClientID = v
	}
	figmaClientSecret := "X4eQuSWcuHc5yvjsNaIgxdD5EfozMt" // secret: .rdata 0x1441868ec len 30
	if v := os.Getenv("ANTIGRAVITY_MCP_OAUTH_FIGMA_CLIENT_SECRET"); v != "" {
		figmaClientSecret = v
	}
	preRegisteredClientsByIssuer = map[string]preRegisteredClient{
		"https://api.figma.com": {
			clientID:     figmaClientID,
			clientSecret: figmaClientSecret,
		},
	}

	payDevClientID := "1098991175725-mdu1oe5cbbe1ckggsebobh94toiap657.apps.googleusercontent.com" // secret: .rdata 0x14425de23 len 73
	if v := os.Getenv("ANTIGRAVITY_MCP_OAUTH_PAYDEV_CLIENT_ID"); v != "" {
		payDevClientID = v
	}
	payDevClientSecret := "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" // secret: .rdata 0x1441b261f len 35
	if v := os.Getenv("ANTIGRAVITY_MCP_OAUTH_PAYDEV_CLIENT_SECRET"); v != "" {
		payDevClientSecret = v
	}
	preRegisteredClientsByServerURL = map[string]preRegisteredClient{
		"https://paydeveloper.googleapis.com/mcp": {
			clientID:     payDevClientID,
			clientSecret: payDevClientSecret,
		},
	}
}

// McpServerAuthProviderType represents the JSON schema enum for MCP server auth providers.
type McpServerAuthProviderType string

const (
	// McpServerAuthProviderTypeGoogleCredentials enables GCP ADC credential forwarding.
	McpServerAuthProviderTypeGoogleCredentials McpServerAuthProviderType = "google_credentials"
)

// glob @0x14c76e190
var enumValues_McpServerAuthProviderType = []any{
	"google_credentials",
}

// UnmarshalJSON implements json.Unmarshaler for McpServerAuthProviderType,
// restricting values to enumValues_McpServerAuthProviderType.
// orig: google3/third_party/jetski/cortex/utils/mcp/mcp.(*McpServerAuthProviderType).UnmarshalJSON @0x141b3a760 pclntab_size=608 conf=high
func (j *McpServerAuthProviderType) UnmarshalJSON(value []byte) error {
	var v string
	if err := json.Unmarshal(value, &v); err != nil {
		return err
	}
	ok := false
	for _, expected := range enumValues_McpServerAuthProviderType {
		if reflect.DeepEqual(v, expected) {
			ok = true
			break
		}
	}
	if !ok {
		return fmt.Errorf("invalid value (expected one of %#v): %#v", enumValues_McpServerAuthProviderType, v)
	}
	*j = McpServerAuthProviderType(v)
	return nil
}

// --- Thin package-local stand-ins for external packages not restored in M3.f ---

// FSPath is a minimal local stand-in for google3/third_party/oneharness/internal/fs.Path
// supporting only the methods used by tokenStore (IsZero, Join, ReadFile, WriteFile, MaybeMakeFile).
type FSPath struct {
	path string
}

// LocalPath constructs an FSPath backed by a local filesystem path.
func LocalPath(p string) FSPath {
	return FSPath{path: p}
}

// IsZero reports whether the path is unset.
func (p FSPath) IsZero() bool {
	return p.path == ""
}

// Join appends elem to p using filepath.Join.
func (p FSPath) Join(elem ...string) FSPath {
	parts := append([]string{p.path}, elem...)
	return FSPath{path: filepath.Join(parts...)}
}

// ReadFile reads the contents of p from disk.
func (p FSPath) ReadFile(_ context.Context) ([]byte, error) {
	return os.ReadFile(p.path)
}

// WriteFile writes data to p with permissions perm.
func (p FSPath) WriteFile(_ context.Context, data []byte, perm os.FileMode) error {
	return os.WriteFile(p.path, data, perm)
}

// maybeMakeFile mirrors fs.MaybeMakeFile by ensuring parent directories exist.
func maybeMakeFile(_ context.Context, p FSPath, perm os.FileMode) error {
	if err := os.MkdirAll(filepath.Dir(p.path), 0o700); err != nil {
		return err
	}
	f, err := os.OpenFile(p.path, os.O_CREATE|os.O_WRONLY, perm)
	if err != nil {
		return err
	}
	return f.Close()
}

// Transport is a minimal stand-in for github.com/modelcontextprotocol/go-sdk/mcp.Transport.
type Transport interface {
	mcpTransport()
}

// StreamableClientTransport is a minimal stand-in for
// github.com/modelcontextprotocol/go-sdk/mcp.StreamableClientTransport.
type StreamableClientTransport struct {
	Endpoint             string
	HTTPClient           *http.Client
	DisableStandaloneSSE bool
}

func (*StreamableClientTransport) mcpTransport() {}

// ClientSession is a minimal stand-in for github.com/modelcontextprotocol/go-sdk/mcp.ClientSession.
type ClientSession struct {
	CloseFunc func() error
}

// Close closes the client session if a CloseFunc is configured.
func (s *ClientSession) Close() error {
	if s != nil && s.CloseFunc != nil {
		return s.CloseFunc()
	}
	return nil
}

// ConnectFunc connects an MCP ClientSession over a Transport.
type ConnectFunc func(context.Context, Transport) (*ClientSession, error)

// TransportMetadata captures authentication and subprocess metadata from a Connect attempt.
// Original type @ types_google3.json (size=56: WWWAuthenticateHeader +0x00,
// HasAuthToken +0x10, AuthURL +0x18, PluginCredentialRejected +0x28, Cmd +0x30).
type TransportMetadata struct {
	WWWAuthenticateHeader    string
	HasAuthToken             bool
	AuthURL                  string
	PluginCredentialRejected bool
	Cmd                      *exec.Cmd
}

// RemoteOAuth delegates MCP server OAuth token retrieval and sign-in to a remote backend.
// Original interface methods verified from types_google3.json and disassembly.
type RemoteOAuth interface {
	Handles(ctx context.Context, spec *cortex_pb.McpServerSpec) bool
	AccessToken(ctx context.Context, spec *cortex_pb.McpServerSpec, forceRefresh bool) (*oauth2.Token, error)
	StartSignIn(ctx context.Context, spec *cortex_pb.McpServerSpec, forceNew bool) (string, error)
	SignOut(ctx context.Context, spec *cortex_pb.McpServerSpec) error
}

// PluginAuthProviderSpec is a minimal stand-in for project_pb.NetboxAuth (returned by
// cortex/utils.PluginAuthProviderAt and consumed by sandboxproxy).
type PluginAuthProviderSpec struct {
	Name   string
	OAuth2 bool
}

// PluginAuthBackend abstracts the external cortex/utils.PluginAuthProviderAt and
// cortex/command/sandboxproxy credential functions so plugin_auth.go is self-contained
// and fully testable without importing unrestored packages.
type PluginAuthBackend interface {
	LookupProvider(ctx context.Context, pluginRoot, pluginName, providerName string) (*PluginAuthProviderSpec, error)
	DefaultAccountRejectionMarker(provider *PluginAuthProviderSpec, host string, allowRefresh bool, store authstore.Store) (func(string), error)
	DefaultAccountTokenSource(provider *PluginAuthProviderSpec, host string, allowRefresh bool, store authstore.Store) (oauth2.TokenSource, error)
	DefaultAccountHeader(provider *PluginAuthProviderSpec, store authstore.Store) (http.Header, error)
	EnvCredential(provider *PluginAuthProviderSpec, store authstore.Store) (map[string]string, error)
}

type unavailablePluginAuthBackend struct{}

func (unavailablePluginAuthBackend) LookupProvider(_ context.Context, _, _, providerName string) (*PluginAuthProviderSpec, error) {
	return nil, fmt.Errorf("plugin auth provider %q lookup unavailable (unrestored dependency)", providerName)
}

func (unavailablePluginAuthBackend) DefaultAccountRejectionMarker(*PluginAuthProviderSpec, string, bool, authstore.Store) (func(string), error) {
	return nil, errors.New("sandboxproxy unavailable (unrestored dependency)")
}

func (unavailablePluginAuthBackend) DefaultAccountTokenSource(*PluginAuthProviderSpec, string, bool, authstore.Store) (oauth2.TokenSource, error) {
	return nil, errors.New("sandboxproxy unavailable (unrestored dependency)")
}

func (unavailablePluginAuthBackend) DefaultAccountHeader(*PluginAuthProviderSpec, authstore.Store) (http.Header, error) {
	return nil, errors.New("sandboxproxy unavailable (unrestored dependency)")
}

func (unavailablePluginAuthBackend) EnvCredential(*PluginAuthProviderSpec, authstore.Store) (map[string]string, error) {
	return nil, errors.New("sandboxproxy unavailable (unrestored dependency)")
}

// pluginAuthBackend can be replaced by callers or tests to supply the
// sandboxproxy + utils.PluginAuthProviderAt implementation.
var pluginAuthBackend PluginAuthBackend = unavailablePluginAuthBackend{}

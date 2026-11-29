// Package plugincli restores google3/third_party/jetski/language_server/plugincli/plugincli
// from language-server.exe.
//
// It implements the `language-server plugin-cli <name> [args...]` entrypoint used by
// plugin CLI shims to resolve the real executable outside ANTIGRAVITY_PLUGIN_SHIM_DIR,
// inject OAuth/credential environment variables via sandboxproxy, optionally wrap the
// child process in a local MITM credential proxy, and attach interactive OAuth sign-in
// URLs via the LanguageServerService.StartPluginAuthSignIn gRPC RPC when auth is required.
package plugincli

import (
	"context"
	"crypto/ecdsa"
	"crypto/elliptic"
	"crypto/rand"
	"crypto/x509"
	"crypto/x509/pkix"
	"errors"
	"fmt"
	"io"
	"maps"
	"math/big"
	"net/url"
	"os"
	"strings"
	"sync"
	"time"

	"google.golang.org/grpc"
	"google.golang.org/grpc/credentials/insecure"

	"lsrestored/cortex/utils/authstore"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	netboxpb "lsrestored/gen/third_party/jetski/project_pb/netbox_config_go_proto"
)

// LogSeverity mirrors google3/base/go/logsink.Severity.
type LogSeverity int8

const (
	LogSeverityInfo    LogSeverity = 0
	LogSeverityWarning LogSeverity = 1
	LogSeverityError   LogSeverity = 2
	LogSeverityFatal   LogSeverity = 3
)

// LogMeta mirrors google3/base/go/logsink.Meta (@0x14a7ffb08, size=96).
type LogMeta struct {
	Context  context.Context
	Time     time.Time
	File     string
	Line     int
	Depth    int
	Severity LogSeverity
	Verbose  bool
	Thread   int64
}

// LogTextSink mirrors google3/base/go/logsink.Text (@0x14aa32ce0 itab target).
type LogTextSink interface {
	Emit(*LogMeta, []byte) (int, error)
	Enabled(*LogMeta) bool
}

// logTextSinksMu guards logTextSinks, which mirrors the google3/base/go/logsink
// text sink slice global @0x14c875dc0 replaced in Handle.
var (
	logTextSinksMu sync.Mutex
	logTextSinks   []LogTextSink
)

func setLogTextSinks(sinks []LogTextSink) {
	logTextSinksMu.Lock()
	defer logTextSinksMu.Unlock()
	logTextSinks = sinks
}

// LocalCertRoot mirrors google3/devtools/ai/sandbox/localcert.Root (@0x14a166ff0, size=16).
type LocalCertRoot struct {
	key  *ecdsa.PrivateKey
	cert *x509.Certificate
}

// Cert returns the DER-encoded root CA certificate bytes, mirroring
// google3/devtools/ai/sandbox/localcert.(*Root).Cert.
func (r *LocalCertRoot) Cert() []byte {
	if r == nil || r.cert == nil {
		return nil
	}
	return r.cert.Raw
}

// defaultNewLocalCert mirrors google3/devtools/ai/sandbox/localcert.New @0x14115ca80.
func defaultNewLocalCert(commonName string) (*LocalCertRoot, error) {
	key, err := ecdsa.GenerateKey(elliptic.P256(), rand.Reader)
	if err != nil {
		return nil, fmt.Errorf("localcert: generating key: %w", err)
	}
	serialLimit := new(big.Int).Lsh(big.NewInt(1), 128)
	serial, err := rand.Int(rand.Reader, serialLimit)
	if err != nil {
		return nil, fmt.Errorf("localcert: generating serial: %w", err)
	}
	now := time.Now()
	tmpl := &x509.Certificate{
		SerialNumber:          serial,
		Subject:               pkix.Name{CommonName: commonName},
		NotBefore:             now.Add(-time.Hour),
		NotAfter:              now.Add(24 * time.Hour),
		KeyUsage:              x509.KeyUsageCertSign | x509.KeyUsageCRLSign,
		BasicConstraintsValid: true,
		IsCA:                  true,
	}
	der, err := x509.CreateCertificate(rand.Reader, tmpl, tmpl, &key.PublicKey, key)
	if err != nil {
		return nil, fmt.Errorf("localcert: creating certificate: %w", err)
	}
	cert, err := x509.ParseCertificate(der)
	if err != nil {
		return nil, fmt.Errorf("localcert: parsing certificate: %w", err)
	}
	return &LocalCertRoot{key: key, cert: cert}, nil
}

// ProxyConfig captures the exact subset of fields populated by plugincli.withCredentialProxy
// in the 280-byte options struct passed to sandboxproxy.New (@0x14146ede0).
type ProxyConfig struct {
	Root        *LocalCertRoot         // offset +0x00
	Config      *netboxpb.NetboxConfig // offset +0x08
	AllowExprs  []string               // offset +0x18
	InvokedCLI  string                 // offset +0x58
	AccountHint string                 // offset +0xa8
	// KeepClientCreds maps to offset +0xf3, forwarded to celEnforcer.keepClientCreds.
	KeepClientCreds bool
	// UNCERTAIN(exact Go field name at offset +0xf4 in sandboxproxy.New options struct is
	// absent from types_all.json and dead-code-eliminated in Windows sandboxproxy.New; both
	// plugincli.withCredentialProxy and command.(*goRunner).Run set +0xf3 and +0xf4 to true
	// for credential-only proxies alongside exebox.WithoutRPCProxyEnv)
	DisableRPCProxy bool
}

// ProxyServer is the minimal lifecycle interface matching
// google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*Server).
type ProxyServer interface {
	Start() (*url.URL, error)
	Stop(context.Context) error
}

// SandboxProxyAdapter hooks the calls plugincli makes into
// google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy (pending restoration).
// Replace DefaultSandboxProxy once cortex/command/sandboxproxy is restored.
type SandboxProxyAdapter interface {
	NewAuthStore(cfg *netboxpb.NetboxConfig) (authstore.Store, error)
	CLIEnv(ctx context.Context, cfg *netboxpb.NetboxConfig, store authstore.Store, name, accountHint string) (map[string]string, error)
	SignInTarget(err error) (target string, accountID string, ok bool)
	WithSignInURL(err error, signInURL string) error
	NewProxy(cfg *ProxyConfig) (ProxyServer, error)
}

// DirFSAdapter hooks the calls plugincli makes into
// google3/third_party/oneharness/internal/fs/{fs,local} and
// google3/third_party/jetski/cortex/utils/utils.LoadNetboxConfig (pending restoration).
type DirFSAdapter interface {
	SetGeminiDir(dir string)
	SetConfigRelDir(dir string)
	SetAppDataRelDir(dir string)
	ResolveGeminiDir() (string, error)
	LoadNetboxConfig(ctx context.Context, geminiDir string, includePlugins bool) (*netboxpb.NetboxConfig, error)
}

// ErrSandboxProxyUnwired is returned by the default adapter when cortex/command/sandboxproxy
// has not yet been wired into plugincli.
var ErrSandboxProxyUnwired = errors.New("sandboxproxy adapter not wired")

// ErrDirFSUnwired is returned by the default DirFS adapter when oneharness fs/utils
// netbox config loading has not yet been wired into plugincli.
var ErrDirFSUnwired = errors.New("dir/netbox adapter not wired")

type unwiredSandboxProxy struct{}

func (unwiredSandboxProxy) NewAuthStore(*netboxpb.NetboxConfig) (authstore.Store, error) {
	return nil, ErrSandboxProxyUnwired
}

func (unwiredSandboxProxy) CLIEnv(context.Context, *netboxpb.NetboxConfig, authstore.Store, string, string) (map[string]string, error) {
	return nil, ErrSandboxProxyUnwired
}

func (unwiredSandboxProxy) SignInTarget(error) (string, string, bool) {
	return "", "", false
}

func (unwiredSandboxProxy) WithSignInURL(err error, _ string) error {
	return err
}

func (unwiredSandboxProxy) NewProxy(*ProxyConfig) (ProxyServer, error) {
	return nil, ErrSandboxProxyUnwired
}

type defaultDirFS struct {
	mu            sync.Mutex
	geminiDir     string
	configRelDir  string
	appDataRelDir string
}

func (d *defaultDirFS) SetGeminiDir(dir string) {
	d.mu.Lock()
	defer d.mu.Unlock()
	d.geminiDir = dir
}

func (d *defaultDirFS) SetConfigRelDir(dir string) {
	d.mu.Lock()
	defer d.mu.Unlock()
	d.configRelDir = dir
}

func (d *defaultDirFS) SetAppDataRelDir(dir string) {
	d.mu.Lock()
	defer d.mu.Unlock()
	d.appDataRelDir = dir
}

func (d *defaultDirFS) ResolveGeminiDir() (string, error) {
	d.mu.Lock()
	dir := d.geminiDir
	d.mu.Unlock()
	if dir != "" {
		return dir, nil
	}
	home, err := os.UserHomeDir()
	if err != nil {
		return "", err
	}
	return home, nil
}

func (d *defaultDirFS) LoadNetboxConfig(context.Context, string, bool) (*netboxpb.NetboxConfig, error) {
	return nil, ErrDirFSUnwired
}

// Package-level dependency hooks (initialized to production defaults; replaceable by
// integration wiring or unit tests).
var (
	sandboxProxy SandboxProxyAdapter = unwiredSandboxProxy{}
	dirFS        DirFSAdapter        = &defaultDirFS{}
	newLocalCert                     = defaultNewLocalCert

	// Process I/O and exit hooks defaulting to standard os primitives.
	stdinReader  io.Reader = os.Stdin
	stdoutWriter io.Writer = os.Stdout
	stderrWriter io.Writer = os.Stderr
	osExit                 = os.Exit
	osEnviron              = os.Environ
)

// SetSandboxProxy wires the sandboxproxy implementation once cortex/command/sandboxproxy
// is restored. Passing nil resets to the unwired default.
func SetSandboxProxy(a SandboxProxyAdapter) {
	if a == nil {
		sandboxProxy = unwiredSandboxProxy{}
		return
	}
	sandboxProxy = a
}

// SetDirFS wires the oneharness FS and LoadNetboxConfig implementation once restored.
// Passing nil resets to the default adapter.
func SetDirFS(a DirFSAdapter) {
	if a == nil {
		dirFS = &defaultDirFS{}
		return
	}
	dirFS = a
}

// signInLinkTimeout matches the 3s timeout read from .rodata @0x14abe9ba0 (3000000000 ns)
// in plugincli.withSignInLink.
const signInLinkTimeout = 3 * time.Second

// startPluginAuthSignInMethod matches the gRPC full method path built in
// (*languageServerServiceClient).StartPluginAuthSignIn @0x141f8f500:
// "/" + "exa.language_server_pb.LanguageServerService" + "/StartPluginAuthSignIn".
const startPluginAuthSignInMethod = "/exa.language_server_pb.LanguageServerService/StartPluginAuthSignIn"

// dialLanguageServer opens an insecure gRPC client connection to addr, matching
// plugincli.withSignInLink @0x143b0c416..0x143b0c4cb.
func dialLanguageServer(addr string) (*grpc.ClientConn, error) {
	return grpc.NewClient(addr, grpc.WithTransportCredentials(insecure.NewCredentials()))
}

// invokeStartPluginAuthSignIn calls StartPluginAuthSignIn on conn with grpc.StaticMethod(),
// matching language_server_go_grpc.(*languageServerServiceClient).StartPluginAuthSignIn @0x141f8f500.
func invokeStartPluginAuthSignIn(ctx context.Context, conn *grpc.ClientConn, req *lspb.StartPluginAuthSignInRequest) (*lspb.StartPluginAuthSignInResponse, error) {
	resp := new(lspb.StartPluginAuthSignInResponse)
	if err := conn.Invoke(ctx, startPluginAuthSignInMethod, req, resp, grpc.StaticMethod()); err != nil {
		return nil, err
	}
	return resp, nil
}

// exeboxEnvVars mirrors google3/devtools/ai/sandbox/exebox.EnvVars @0x141164000.
func exeboxEnvVars(proxyURL, caCertPath string) map[string]string {
	dest := strings.TrimPrefix(proxyURL, "http://")
	if idx := strings.LastIndex(dest, "@"); idx >= 0 {
		dest = dest[idx+1:]
	}
	return map[string]string{
		"RPC_PROXY_HEADER_AS_EXTENSION":           "true",
		"RPC_DEFAULT_CAN_USE_UDP":                 "false",
		"SERVER_AUTHORIZATION_ENABLED_ASK_TO_USE": "false",
		"HTTP_PROXY":                       proxyURL,
		"http_proxy":                       proxyURL,
		"HTTPS_PROXY":                      proxyURL,
		"https_proxy":                      proxyURL,
		"RPC_PROXY_DEST_OVERRIDE":          dest,
		"CURL_CA_BUNDLE":                   caCertPath,
		"GIT_SSL_CAINFO":                   caCertPath,
		"NODE_EXTRA_CA_CERTS":              caCertPath,
		"npm_config_cafile":                caCertPath,
		"PIP_CERT":                         caCertPath,
		"REQUESTS_CA_BUNDLE":               caCertPath,
		"SSL_CERT_FILE":                    caCertPath,
		"GRPC_DEFAULT_SSL_ROOTS_FILE_PATH": caCertPath,
		"AWS_CA_BUNDLE":                    caCertPath,
	}
}

// exeboxWithoutRPCProxyEnv mirrors google3/devtools/ai/sandbox/exebox.WithoutRPCProxyEnv @0x141164640.
func exeboxWithoutRPCProxyEnv(env map[string]string) map[string]string {
	out := maps.Clone(env)
	for k := range out {
		if strings.HasPrefix(k, "RPC_") || k == "SERVER_AUTHORIZATION_ENABLED_ASK_TO_USE" {
			delete(out, k)
		}
	}
	return out
}

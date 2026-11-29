package plugincli

import (
	"context"
	"encoding/pem"
	"errors"
	"fmt"
	"net"
	"net/http"
	"net/url"
	"os"
	"os/exec"
	"path/filepath"
	"slices"
	"strings"

	"google.golang.org/grpc/metadata"
	"google.golang.org/protobuf/proto"

	"lsrestored/cortex/utils/authstore"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	netboxpb "lsrestored/gen/third_party/jetski/project_pb/netbox_config_go_proto"
)

// errorSink mirrors plugincli.errorSink (@0x14a06fce8, size=0), implementing
// google3/base/go/logsink.Text (@0x14aa32ce0) so Handle suppresses non-error logs.
type errorSink struct{}

// orig: google3/third_party/jetski/language_server/plugincli/plugincli.errorSink.Enabled @0x143b0df60 pclntab_size=32 conf=high
// Compiler-generated pointer wrapper folded: (*errorSink).Enabled @0x143b0e200 pclntab_size=32.
func (errorSink) Enabled(m *LogMeta) bool {
	return m.Severity >= LogSeverityError
}

// orig: google3/third_party/jetski/language_server/plugincli/plugincli.errorSink.Emit @0x143b0df80 pclntab_size=96 conf=high
// Compiler-generated pointer wrapper folded: (*errorSink).Emit @0x143b0e180 pclntab_size=128.
func (errorSink) Emit(_ *LogMeta, msg []byte) (int, error) {
	return stderrWriter.Write(msg)
}

// orig: google3/third_party/jetski/language_server/plugincli/plugincli.Handle @0x143b0bc80 pclntab_size=1600 conf=high
func Handle(name string, args []string) {
	setLogTextSinks([]LogTextSink{errorSink{}})
	setDirsFromEnv()
	env := osEnviron()
	ignoreCommandProxy()

	cfg, store, err := load(context.Background())
	if err != nil {
		fmt.Fprintf(stderrWriter, "%s: %v\n", name, err)
		osExit(1)
		return
	}

	bin, childEnv, err := prepare(context.Background(), cfg, store, name, env)
	if err != nil {
		fmt.Fprintf(stderrWriter, "%s: %v\n", name, withSignInLink(err, env))
		if errors.Is(err, exec.ErrNotFound) {
			osExit(127)
			return
		}
		osExit(1)
		return
	}

	childEnv, cleanup := withCredentialProxy(cfg, name, childEnv)
	argv := append([]string{name}, args...)
	code := run(bin, argv, childEnv)
	cleanup()

	if code != 0 {
		if _, err := sandboxProxy.CLIEnv(context.Background(), cfg, store, name, envValue(childEnv, "AGY_ACCOUNT")); err != nil {
			fmt.Fprintf(stderrWriter, "%s: %v\n", name, withSignInLink(err, env))
		}
	}
	osExit(code)
}

// orig: google3/third_party/jetski/language_server/plugincli/plugincli.withSignInLink @0x143b0c2c0 pclntab_size=1344 conf=high
// Folded compiler artifact: withSignInLink.deferwrap1 @0x143b0dfe0 pclntab_size=64 (deferred conn.Close).
func withSignInLink(err error, env []string) error {
	target, accountID, ok := sandboxProxy.SignInTarget(err)
	if !ok {
		return err
	}
	plugin, provider, hasSlash := strings.Cut(target, "/")
	addr := envValue(env, "ANTIGRAVITY_LS_ADDRESS")
	if !hasSlash || addr == "" {
		return err
	}
	addr = strings.TrimPrefix(addr, "http://")
	addr = strings.TrimPrefix(addr, "https://")

	conn, dialErr := dialLanguageServer(addr)
	if dialErr != nil {
		return err
	}
	defer conn.Close()

	ctx, cancel := context.WithTimeout(context.Background(), signInLinkTimeout)
	defer cancel()
	ctx = metadata.AppendToOutgoingContext(ctx, "x-codeium-csrf-token", envValue(env, "ANTIGRAVITY_CSRF_TOKEN"))

	resp, rpcErr := invokeStartPluginAuthSignIn(ctx, conn, &lspb.StartPluginAuthSignInRequest{
		Plugin:    plugin,
		Provider:  provider,
		AccountId: accountID,
	})
	if rpcErr != nil {
		return err
	}
	return sandboxProxy.WithSignInURL(err, resp.GetAuthUrl())
}

// orig: google3/third_party/jetski/language_server/plugincli/plugincli.ignoreCommandProxy @0x143b0c800 pclntab_size=352 conf=high
func ignoreCommandProxy() {
	u, err := url.Parse(os.Getenv("HTTPS_PROXY"))
	if err != nil {
		return
	}
	host := u.Hostname()
	if host != "localhost" && !net.ParseIP(host).IsLoopback() {
		return
	}
	for k := range exeboxEnvVars("", "") {
		_ = os.Unsetenv(k)
	}
	if t, ok := http.DefaultTransport.(*http.Transport); ok {
		t.Proxy = nil
	}
}

// orig: google3/third_party/jetski/language_server/plugincli/plugincli.withCredentialProxy @0x143b0c960 pclntab_size=1280 conf=high
// Folded closures:
//   - withCredentialProxy.func1 @0x143b0e160 pclntab_size=32 (no-op cleanup func() {})
//   - withCredentialProxy.func2 @0x143b0e020 pclntab_size=96 (cleanup stopping proxy and removing CA file)
func withCredentialProxy(cfg *netboxpb.NetboxConfig, name string, env []string) ([]string, func()) {
	noop := func() {}

	proxyCfg := cliCredentialConfig(cfg, name)
	if proxyCfg == nil {
		return env, noop
	}
	root, err := newLocalCert("Antigravity plugin CLI")
	if err != nil {
		return env, noop
	}
	account := envValue(env, "AGY_ACCOUNT")
	srv, err := sandboxProxy.NewProxy(&ProxyConfig{
		Root:            root,
		Config:          proxyCfg,
		AllowExprs:      []string{"true"},
		InvokedCLI:      name,
		AccountHint:     account,
		KeepClientCreds: true,
		DisableRPCProxy: true,
	})
	if err != nil {
		return env, noop
	}
	proxyURL, err := srv.Start()
	if err != nil {
		_ = srv.Stop(context.Background())
		return env, noop
	}
	caPEM := pem.EncodeToMemory(&pem.Block{
		Type:  "CERTIFICATE",
		Bytes: root.Cert(),
	})
	caPath, err := writeTemp("agy-plugin-cli-ca-*.pem", caPEM)
	if err != nil {
		_ = srv.Stop(context.Background())
		return env, noop
	}
	for k, v := range exeboxWithoutRPCProxyEnv(exeboxEnvVars(proxyURL.String(), caPath)) {
		env = setEnv(env, k, v)
	}
	bg := context.Background()
	return env, func() {
		_ = srv.Stop(bg)
		_ = os.Remove(caPath)
	}
}

// orig: google3/third_party/jetski/language_server/plugincli/plugincli.cliCredentialConfig @0x143b0ce60 pclntab_size=928 conf=high
func cliCredentialConfig(cfg *netboxpb.NetboxConfig, cli string) *netboxpb.NetboxConfig {
	out := &netboxpb.NetboxConfig{
		SecretStorage: cfg.GetSecretStorage(),
	}
	for name, auth := range cfg.GetAuth() {
		if auth.GetDelivery() != "env" {
			continue
		}
		if auth.GetOauth2() == nil {
			continue
		}
		if !slices.Contains(auth.GetClis(), cli) {
			continue
		}
		cloned := proto.Clone(auth).(*netboxpb.NetboxAuth)
		cloned.Delivery = ""
		cloned.Env = nil
		if out.Auth == nil {
			out.Auth = make(map[string]*netboxpb.NetboxAuth)
		}
		out.Auth[name] = cloned
	}
	if len(out.GetAuth()) == 0 {
		return nil
	}
	return out
}

// orig: google3/third_party/jetski/language_server/plugincli/plugincli.writeTemp @0x143b0d200 pclntab_size=320 conf=high
func writeTemp(pattern string, data []byte) (string, error) {
	f, err := os.CreateTemp("", pattern)
	if err != nil {
		return "", err
	}
	_, writeErr := f.Write(data)
	closeErr := f.Close()
	if writeErr == nil {
		writeErr = closeErr
	}
	if writeErr != nil {
		_ = os.Remove(f.Name())
		return "", writeErr
	}
	return f.Name(), nil
}

// orig: google3/third_party/jetski/language_server/plugincli/plugincli.setDirsFromEnv @0x143b0d340 pclntab_size=160 conf=high
func setDirsFromEnv() {
	if dir := os.Getenv("ANTIGRAVITY_GEMINI_DIR"); dir != "" {
		dirFS.SetGeminiDir(dir)
	}
	if dir := os.Getenv("ANTIGRAVITY_CONFIG_REL_DIR"); dir != "" {
		dirFS.SetConfigRelDir(dir)
	}
	if dir := os.Getenv("JETSKI_APP_DATA_DIR"); dir != "" {
		dirFS.SetAppDataRelDir(dir)
	}
}

// orig: google3/third_party/jetski/language_server/plugincli/plugincli.load @0x143b0d3e0 pclntab_size=320 conf=high
func load(ctx context.Context) (*netboxpb.NetboxConfig, authstore.Store, error) {
	geminiDir, err := dirFS.ResolveGeminiDir()
	if err != nil {
		return nil, nil, fmt.Errorf("resolving the Gemini dir: %v", err)
	}
	cfg, err := dirFS.LoadNetboxConfig(ctx, geminiDir, true)
	if err != nil {
		return nil, nil, err
	}
	store, err := sandboxProxy.NewAuthStore(cfg)
	if err != nil {
		return nil, nil, err
	}
	return cfg, store, nil
}

// orig: google3/third_party/jetski/language_server/plugincli/plugincli.prepare @0x143b0d520 pclntab_size=928 conf=high
func prepare(ctx context.Context, cfg *netboxpb.NetboxConfig, store authstore.Store, name string, env []string) (string, []string, error) {
	shimDir := envValue(env, "ANTIGRAVITY_PLUGIN_SHIM_DIR")
	cleanPath := withoutDir(envValue(env, "PATH"), shimDir)

	bin, err := lookPath(name, cleanPath)
	if err != nil {
		return "", nil, err
	}
	if shimDir != "" && sameDir(filepath.Dir(bin), shimDir) {
		return "", nil, fmt.Errorf("found only the plugin shim on PATH, not the real executable")
	}

	cliEnv, err := sandboxProxy.CLIEnv(ctx, cfg, store, name, envValue(env, "AGY_ACCOUNT"))
	if err != nil {
		return "", nil, err
	}

	childEnv := setEnv(env, "PATH", cleanPath)
	for k, v := range cliEnv {
		childEnv = setEnv(childEnv, k, v)
	}
	return bin, childEnv, nil
}

// orig: google3/third_party/jetski/language_server/plugincli/plugincli.lookPath @0x143b0d8c0 pclntab_size=544 conf=high
func lookPath(name, pathEnv string) (string, error) {
	for _, dir := range filepath.SplitList(pathEnv) {
		if dir == "" {
			continue
		}
		base := filepath.Join(dir, name)
		for _, cand := range executableNames(base) {
			info, err := os.Stat(cand)
			if err != nil || info.IsDir() {
				continue
			}
			return cand, nil
		}
	}
	return "", fmt.Errorf("%w: no %q executable on PATH", exec.ErrNotFound, name)
}

// orig: google3/third_party/jetski/language_server/plugincli/plugincli.withoutDir @0x143b0dae0 pclntab_size=192 conf=high
// Folded closure: withoutDir.func1 @0x143b0e080 pclntab_size=96.
func withoutDir(pathEnv, dir string) string {
	if dir == "" {
		return pathEnv
	}
	parts := filepath.SplitList(pathEnv)
	parts = slices.DeleteFunc(parts, func(p string) bool {
		return sameDir(p, dir)
	})
	return strings.Join(parts, string(os.PathListSeparator))
}

// orig: google3/third_party/jetski/language_server/plugincli/plugincli.sameDir @0x143b0dba0 pclntab_size=160 conf=high
// Note: Windows binary constant-folds case-insensitive directory comparison via strings.EqualFold.
func sameDir(a, b string) bool {
	return strings.EqualFold(filepath.Clean(a), filepath.Clean(b))
}

// orig: google3/third_party/jetski/language_server/plugincli/plugincli.envValue @0x143b0dc40 pclntab_size=224 conf=high
// Note: Windows binary constant-folds case-insensitive env key matching via strings.EqualFold.
func envValue(env []string, key string) string {
	for i := len(env) - 1; i >= 0; i-- {
		k, v, ok := strings.Cut(env[i], "=")
		if ok && strings.EqualFold(k, key) {
			return v
		}
	}
	return ""
}

// orig: google3/third_party/jetski/language_server/plugincli/plugincli.setEnv @0x143b0dd20 pclntab_size=576 conf=high
// Folded closure: setEnv.func1 @0x143b0e0e0 pclntab_size=128.
// Note: Windows binary constant-folds case-insensitive env key matching via strings.EqualFold.
func setEnv(env []string, key, value string) []string {
	out := slices.Clone(env)
	out = slices.DeleteFunc(out, func(entry string) bool {
		k, _, _ := strings.Cut(entry, "=")
		return strings.EqualFold(k, key)
	})
	return append(out, key+"="+value)
}

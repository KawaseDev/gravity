package plugincli

import (
	"bytes"
	"context"
	"crypto/x509"
	"encoding/json"
	"encoding/pem"
	"errors"
	"fmt"
	"io"
	"net"
	"net/http"
	"net/url"
	"os"
	"os/exec"
	"path/filepath"
	"reflect"
	"strconv"
	"strings"
	"testing"

	"google.golang.org/grpc"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/metadata"
	"google.golang.org/grpc/status"

	"lsrestored/cortex/utils/authstore"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	netboxpb "lsrestored/gen/third_party/jetski/project_pb/netbox_config_go_proto"
)

func TestMain(m *testing.M) {
	if os.Getenv("PLUGINCLI_TEST_HELPER") == "1" {
		if dumpPath := os.Getenv("PLUGINCLI_TEST_DUMP_FILE"); dumpPath != "" {
			payload := struct {
				Args []string `json:"args"`
				Env  []string `json:"env"`
			}{
				Args: os.Args,
				Env:  os.Environ(),
			}
			b, _ := json.Marshal(payload)
			_ = os.WriteFile(dumpPath, b, 0o600)
		}
		if msg := os.Getenv("PLUGINCLI_TEST_STDOUT"); msg != "" {
			_, _ = io.WriteString(os.Stdout, msg)
		}
		code, _ := strconv.Atoi(os.Getenv("PLUGINCLI_TEST_EXIT_CODE"))
		os.Exit(code)
	}
	os.Exit(m.Run())
}

// installFakeCLI places a runnable copy of the test binary as <name>.exe in dir.
// A copy (not a hardlink) is used so Windows does not lock the file against TempDir cleanup.
func installFakeCLI(t *testing.T, dir, name string) string {
	t.Helper()
	exe, err := os.Executable()
	if err != nil {
		t.Fatalf("os.Executable: %v", err)
	}
	dst := filepath.Join(dir, name+".exe")
	src, err := os.Open(exe)
	if err != nil {
		t.Fatalf("open test executable: %v", err)
	}
	defer src.Close()
	out, err := os.OpenFile(dst, os.O_CREATE|os.O_WRONLY|os.O_TRUNC, 0o755)
	if err != nil {
		t.Fatalf("create fake cli: %v", err)
	}
	if _, err := io.Copy(out, src); err != nil {
		_ = out.Close()
		t.Fatalf("copy fake cli: %v", err)
	}
	if err := out.Close(); err != nil {
		t.Fatalf("close fake cli: %v", err)
	}
	return dst
}

type fakeProxyServer struct {
	startURL  *url.URL
	startErr  error
	stopErr   error
	stopCount int
	stopCtxs  []context.Context
}

func (f *fakeProxyServer) Start() (*url.URL, error) {
	if f.startErr != nil {
		return nil, f.startErr
	}
	return f.startURL, nil
}

func (f *fakeProxyServer) Stop(ctx context.Context) error {
	f.stopCount++
	f.stopCtxs = append(f.stopCtxs, ctx)
	return f.stopErr
}

type fakeSandboxProxy struct {
	newAuthStoreFn func(cfg *netboxpb.NetboxConfig) (authstore.Store, error)
	cliEnvFn       func(ctx context.Context, cfg *netboxpb.NetboxConfig, store authstore.Store, name, accountHint string) (map[string]string, error)
	signInTargetFn func(err error) (string, string, bool)
	withSignInFn   func(err error, signInURL string) error
	newProxyFn     func(cfg *ProxyConfig) (ProxyServer, error)
}

func (f *fakeSandboxProxy) NewAuthStore(cfg *netboxpb.NetboxConfig) (authstore.Store, error) {
	if f.newAuthStoreFn != nil {
		return f.newAuthStoreFn(cfg)
	}
	return nil, nil
}

func (f *fakeSandboxProxy) CLIEnv(ctx context.Context, cfg *netboxpb.NetboxConfig, store authstore.Store, name, accountHint string) (map[string]string, error) {
	if f.cliEnvFn != nil {
		return f.cliEnvFn(ctx, cfg, store, name, accountHint)
	}
	return nil, nil
}

func (f *fakeSandboxProxy) SignInTarget(err error) (string, string, bool) {
	if f.signInTargetFn != nil {
		return f.signInTargetFn(err)
	}
	return "", "", false
}

func (f *fakeSandboxProxy) WithSignInURL(err error, signInURL string) error {
	if f.withSignInFn != nil {
		return f.withSignInFn(err, signInURL)
	}
	return err
}

func (f *fakeSandboxProxy) NewProxy(cfg *ProxyConfig) (ProxyServer, error) {
	if f.newProxyFn != nil {
		return f.newProxyFn(cfg)
	}
	return nil, errors.New("unexpected NewProxy")
}

type fakeDirFS struct {
	geminiDir      string
	configRelDir   string
	appDataRelDir  string
	resolveDir     string
	resolveErr     error
	loadCfg        *netboxpb.NetboxConfig
	loadErr        error
	loadedDir      string
	loadedIncluded bool
}

func (f *fakeDirFS) SetGeminiDir(dir string)     { f.geminiDir = dir }
func (f *fakeDirFS) SetConfigRelDir(dir string)  { f.configRelDir = dir }
func (f *fakeDirFS) SetAppDataRelDir(dir string) { f.appDataRelDir = dir }
func (f *fakeDirFS) ResolveGeminiDir() (string, error) {
	if f.resolveErr != nil {
		return "", f.resolveErr
	}
	return f.resolveDir, nil
}
func (f *fakeDirFS) LoadNetboxConfig(_ context.Context, geminiDir string, includePlugins bool) (*netboxpb.NetboxConfig, error) {
	f.loadedDir = geminiDir
	f.loadedIncluded = includePlugins
	return f.loadCfg, f.loadErr
}

type stubStore struct{}

func (stubStore) Get(string) (string, error) { return "", authstore.ErrNotFound }
func (stubStore) Set(string, string) error   { return nil }
func (stubStore) Delete(string) error        { return nil }

func TestEnvValue(t *testing.T) {
	env := []string{
		"MALFORMED_NO_EQUALS",
		"Path=C:\\first",
		"FOO=bar=baz",
		"path=C:\\second",
		"EMPTY=",
	}
	if got := envValue(env, "PATH"); got != `C:\second` {
		t.Fatalf("envValue(PATH) = %q, want %q", got, `C:\second`)
	}
	if got := envValue(env, "foo"); got != "bar=baz" {
		t.Fatalf("envValue(foo) = %q, want %q", got, "bar=baz")
	}
	if got := envValue(env, "EMPTY"); got != "" {
		t.Fatalf("envValue(EMPTY) = %q, want empty", got)
	}
	if got := envValue(env, "MALFORMED_NO_EQUALS"); got != "" {
		t.Fatalf("envValue(MALFORMED_NO_EQUALS) = %q, want empty", got)
	}
	if got := envValue(env, "MISSING"); got != "" {
		t.Fatalf("envValue(MISSING) = %q, want empty", got)
	}
}

func TestSetEnv(t *testing.T) {
	orig := []string{"Path=C:\\old1", "KEEP=1", "path=C:\\old2", "BARE"}
	snapshot := append([]string(nil), orig...)

	got := setEnv(orig, "PATH", `C:\new`)
	if !reflect.DeepEqual(orig, snapshot) {
		t.Fatalf("setEnv mutated input slice: got %v, want %v", orig, snapshot)
	}
	want := []string{"KEEP=1", "BARE", `PATH=C:\new`}
	if !reflect.DeepEqual(got, want) {
		t.Fatalf("setEnv = %v, want %v", got, want)
	}

	// Entries without '=' still match via strings.Cut(entry, "=").
	gotBare := setEnv(orig, "bare", "val")
	if envValue(gotBare, "BARE") != "val" {
		t.Fatalf("setEnv(bare) did not replace bare entry: %v", gotBare)
	}

	// Nil and empty slices work cleanly.
	if gotNil := setEnv(nil, "K", "V"); !reflect.DeepEqual(gotNil, []string{"K=V"}) {
		t.Fatalf("setEnv(nil) = %v, want [K=V]", gotNil)
	}
	if gotEmpty := setEnv([]string{}, "K", "V"); !reflect.DeepEqual(gotEmpty, []string{"K=V"}) {
		t.Fatalf("setEnv(empty) = %v, want [K=V]", gotEmpty)
	}
}

func TestSameDirAndWithoutDir(t *testing.T) {
	if !sameDir(`C:\Tools\Shims\`, `c:\tools\sub\..\shims`) {
		t.Fatal("sameDir expected case-insensitive clean equality")
	}
	if sameDir(`C:\Tools\Shims`, `C:\Tools\Real`) {
		t.Fatal("sameDir expected false for different dirs")
	}

	sep := string(os.PathListSeparator)
	pathEnv := strings.Join([]string{`C:\Shims\`, `C:\Real`, `c:\shims`, `C:\Other`}, sep)
	if got := withoutDir(pathEnv, ""); got != pathEnv {
		t.Fatalf("withoutDir(empty dir) = %q, want unchanged %q", got, pathEnv)
	}
	got := withoutDir(pathEnv, `C:\Shims`)
	want := strings.Join([]string{`C:\Real`, `C:\Other`}, sep)
	if got != want {
		t.Fatalf("withoutDir = %q, want %q", got, want)
	}
}

func TestPathextNamesAndExecutableNames(t *testing.T) {
	// Empty PATHEXT falls back to defaultPATHEXT [.com .exe .bat .cmd].
	gotDefault := pathextNames(`C:\bin\gh`, ";;;")
	wantDefault := []string{`C:\bin\gh.com`, `C:\bin\gh.exe`, `C:\bin\gh.bat`, `C:\bin\gh.cmd`}
	if !reflect.DeepEqual(gotDefault, wantDefault) {
		t.Fatalf("pathextNames default = %v, want %v", gotDefault, wantDefault)
	}

	// Path with existing extension includes exact path first, then appends lowercased PATHEXT entries.
	gotExt := pathextNames(`C:\bin\tool.py`, ".EXE;;.CMD")
	wantExt := []string{`C:\bin\tool.py`, `C:\bin\tool.py.exe`, `C:\bin\tool.py.cmd`}
	if !reflect.DeepEqual(gotExt, wantExt) {
		t.Fatalf("pathextNames with ext = %v, want %v", gotExt, wantExt)
	}

	t.Setenv("PATHEXT", ".BAT;.EXE")
	gotEnv := executableNames(`C:\bin\cli`)
	wantEnv := []string{`C:\bin\cli.bat`, `C:\bin\cli.exe`}
	if !reflect.DeepEqual(gotEnv, wantEnv) {
		t.Fatalf("executableNames = %v, want %v", gotEnv, wantEnv)
	}
}

func TestLookPath(t *testing.T) {
	t.Setenv("PATHEXT", ".EXE;.CMD")
	dir1 := t.TempDir()
	dir2 := t.TempDir()

	// Create a directory named "mycli.exe" in dir1 to ensure directories are skipped.
	if err := os.Mkdir(filepath.Join(dir1, "mycli.exe"), 0o755); err != nil {
		t.Fatalf("mkdir: %v", err)
	}
	// Create actual file in dir2.
	wantBin := filepath.Join(dir2, "mycli.cmd")
	if err := os.WriteFile(wantBin, []byte("@echo ok\r\n"), 0o755); err != nil {
		t.Fatalf("write file: %v", err)
	}

	sep := string(os.PathListSeparator)
	pathEnv := strings.Join([]string{"", dir1, dir2}, sep)
	got, err := lookPath("mycli", pathEnv)
	if err != nil {
		t.Fatalf("lookPath unexpected error: %v", err)
	}
	if got != wantBin {
		t.Fatalf("lookPath = %q, want %q", got, wantBin)
	}

	_, err = lookPath("nonexistent_tool_xyz", pathEnv)
	if !errors.Is(err, exec.ErrNotFound) {
		t.Fatalf("lookPath missing error = %v, want wrapping exec.ErrNotFound", err)
	}
	wantSubstr := `no "nonexistent_tool_xyz" executable on PATH`
	if !strings.Contains(err.Error(), wantSubstr) {
		t.Fatalf("lookPath error %q missing substring %q", err.Error(), wantSubstr)
	}
}

func TestWriteTemp(t *testing.T) {
	data := []byte("-----BEGIN CERTIFICATE-----\nTEST\n-----END CERTIFICATE-----\n")
	path, err := writeTemp("agy-plugin-cli-test-*.pem", data)
	if err != nil {
		t.Fatalf("writeTemp: %v", err)
	}
	defer os.Remove(path)

	if !strings.HasPrefix(filepath.Base(path), "agy-plugin-cli-test-") || !strings.HasSuffix(path, ".pem") {
		t.Fatalf("unexpected temp filename: %s", path)
	}
	got, err := os.ReadFile(path)
	if err != nil {
		t.Fatalf("ReadFile: %v", err)
	}
	if !bytes.Equal(got, data) {
		t.Fatalf("temp file contents = %q, want %q", got, data)
	}
}

func TestCliCredentialConfig(t *testing.T) {
	if got := cliCredentialConfig(nil, "gh"); got != nil {
		t.Fatalf("cliCredentialConfig(nil) = %v, want nil", got)
	}

	storage := &netboxpb.NetboxConfig_KeychainStorage{
		KeychainStorage: &netboxpb.KeychainSecretStorage{},
	}
	cfg := &netboxpb.NetboxConfig{
		SecretStorage: storage,
		Auth: map[string]*netboxpb.NetboxAuth{
			"plugin/github": {
				Delivery: "env",
				Env:      map[string]string{"GH_TOKEN": "token"},
				Clis:     []string{"gh", "git"},
				Auth: &netboxpb.NetboxAuth_Oauth2{
					Oauth2: &netboxpb.OAuth2Config{
						Provider: netboxpb.OAuth2Config_GITHUB,
						ClientId: "test-client",
					},
				},
			},
			"plugin/header-only": {
				Delivery: "header",
				Clis:     []string{"gh"},
				Auth: &netboxpb.NetboxAuth_Oauth2{
					Oauth2: &netboxpb.OAuth2Config{ClientId: "skip-delivery"},
				},
			},
			"plugin/non-oauth": {
				Delivery: "env",
				Clis:     []string{"gh"},
				Auth: &netboxpb.NetboxAuth_BasicAuth{
					BasicAuth: &netboxpb.BasicAuthConfig{},
				},
			},
			"plugin/other-cli": {
				Delivery: "env",
				Clis:     []string{"gcloud"},
				Auth: &netboxpb.NetboxAuth_Oauth2{
					Oauth2: &netboxpb.OAuth2Config{ClientId: "skip-cli"},
				},
			},
		},
	}

	got := cliCredentialConfig(cfg, "gh")
	if got == nil {
		t.Fatal("cliCredentialConfig(gh) returned nil")
	}
	if got.GetSecretStorage() != storage {
		t.Fatalf("SecretStorage was not preserved: %v", got.GetSecretStorage())
	}
	if len(got.Auth) != 1 {
		t.Fatalf("len(Auth) = %d, want 1 (%v)", len(got.Auth), got.Auth)
	}
	cloned := got.Auth["plugin/github"]
	if cloned == nil {
		t.Fatal("missing plugin/github in filtered config")
	}
	if cloned.Delivery != "" {
		t.Fatalf("cloned.Delivery = %q, want empty", cloned.Delivery)
	}
	if cloned.Env != nil {
		t.Fatalf("cloned.Env = %v, want nil", cloned.Env)
	}
	if cloned.GetOauth2().GetClientId() != "test-client" {
		t.Fatalf("cloned OAuth2 ClientId = %q, want test-client", cloned.GetOauth2().GetClientId())
	}
	// Ensure original NetboxAuth was NOT mutated.
	orig := cfg.Auth["plugin/github"]
	if orig.Delivery != "env" || orig.Env["GH_TOKEN"] != "token" {
		t.Fatalf("original NetboxAuth mutated: delivery=%q env=%v", orig.Delivery, orig.Env)
	}

	if none := cliCredentialConfig(cfg, "unmatched"); none != nil {
		t.Fatalf("cliCredentialConfig(unmatched) = %v, want nil", none)
	}
}

func TestWithCredentialProxy(t *testing.T) {
	origProxy := sandboxProxy
	origCert := newLocalCert
	t.Cleanup(func() {
		sandboxProxy = origProxy
		newLocalCert = origCert
	})

	matchingCfg := &netboxpb.NetboxConfig{
		Auth: map[string]*netboxpb.NetboxAuth{
			"p/oauth": {
				Delivery: "env",
				Env:      map[string]string{"TOKEN": "x"},
				Clis:     []string{"gh"},
				Auth: &netboxpb.NetboxAuth_Oauth2{
					Oauth2: &netboxpb.OAuth2Config{ClientId: "cid"},
				},
			},
		},
	}

	t.Run("noop when no matching rules", func(t *testing.T) {
		env := []string{"FOO=bar"}
		gotEnv, cleanup := withCredentialProxy(matchingCfg, "other", env)
		defer cleanup()
		if !reflect.DeepEqual(gotEnv, env) {
			t.Fatalf("gotEnv = %v, want %v", gotEnv, env)
		}
	})

	t.Run("starts proxy writes PEM CA sets non-RPC env and cleans up", func(t *testing.T) {
		var capturedCfg *ProxyConfig
		var capturedCN string
		newLocalCert = func(cn string) (*LocalCertRoot, error) {
			capturedCN = cn
			return defaultNewLocalCert(cn)
		}
		proxyURL, _ := url.Parse("http://127.0.0.1:43210")
		fakeSrv := &fakeProxyServer{startURL: proxyURL}
		sandboxProxy = &fakeSandboxProxy{
			newProxyFn: func(cfg *ProxyConfig) (ProxyServer, error) {
				capturedCfg = cfg
				return fakeSrv, nil
			},
		}

		inEnv := []string{"AGY_ACCOUNT=acct-1", "HTTPS_PROXY=http://old:1", "KEEP=yes"}
		outEnv, cleanup := withCredentialProxy(matchingCfg, "gh", inEnv)

		if capturedCN != "Antigravity plugin CLI" {
			t.Fatalf("localcert CN = %q, want %q", capturedCN, "Antigravity plugin CLI")
		}
		if capturedCfg == nil {
			t.Fatal("NewProxy was not called")
		}
		if !reflect.DeepEqual(capturedCfg.AllowExprs, []string{"true"}) {
			t.Fatalf("AllowExprs = %v, want [true]", capturedCfg.AllowExprs)
		}
		if capturedCfg.InvokedCLI != "gh" || capturedCfg.AccountHint != "acct-1" {
			t.Fatalf("InvokedCLI=%q AccountHint=%q", capturedCfg.InvokedCLI, capturedCfg.AccountHint)
		}
		if !capturedCfg.KeepClientCreds || !capturedCfg.DisableRPCProxy {
			t.Fatalf("KeepClientCreds=%v DisableRPCProxy=%v, want both true", capturedCfg.KeepClientCreds, capturedCfg.DisableRPCProxy)
		}

		for _, k := range []string{"HTTP_PROXY", "http_proxy", "HTTPS_PROXY", "https_proxy"} {
			if got := envValue(outEnv, k); got != proxyURL.String() {
				t.Fatalf("%s = %q, want %q", k, got, proxyURL.String())
			}
		}
		caPath := envValue(outEnv, "SSL_CERT_FILE")
		if caPath == "" {
			t.Fatal("SSL_CERT_FILE not set")
		}
		for _, k := range []string{
			"CURL_CA_BUNDLE", "GIT_SSL_CAINFO", "NODE_EXTRA_CA_CERTS",
			"npm_config_cafile", "PIP_CERT", "REQUESTS_CA_BUNDLE",
			"SSL_CERT_FILE", "GRPC_DEFAULT_SSL_ROOTS_FILE_PATH", "AWS_CA_BUNDLE",
		} {
			if got := envValue(outEnv, k); got != caPath {
				t.Fatalf("%s = %q, want %q", k, got, caPath)
			}
		}
		// RPC proxy env vars must be stripped by WithoutRPCProxyEnv.
		for _, k := range []string{
			"RPC_PROXY_HEADER_AS_EXTENSION", "RPC_DEFAULT_CAN_USE_UDP",
			"RPC_PROXY_DEST_OVERRIDE", "SERVER_AUTHORIZATION_ENABLED_ASK_TO_USE",
		} {
			if got := envValue(outEnv, k); got != "" {
				t.Fatalf("unexpected RPC env var %s=%q", k, got)
			}
		}

		// Verify CA PEM file is a valid self-signed x509 certificate.
		pemBytes, err := os.ReadFile(caPath)
		if err != nil {
			t.Fatalf("read CA file %s: %v", caPath, err)
		}
		blk, _ := pem.Decode(pemBytes)
		if blk == nil || blk.Type != "CERTIFICATE" {
			t.Fatalf("invalid PEM block: %+v", blk)
		}
		cert, err := x509.ParseCertificate(blk.Bytes)
		if err != nil {
			t.Fatalf("ParseCertificate: %v", err)
		}
		if cert.Subject.CommonName != "Antigravity plugin CLI" {
			t.Fatalf("cert CN = %q, want %q", cert.Subject.CommonName, "Antigravity plugin CLI")
		}

		cleanup()
		if fakeSrv.stopCount != 1 {
			t.Fatalf("stopCount = %d, want 1", fakeSrv.stopCount)
		}
		if _, err := os.Stat(caPath); !os.IsNotExist(err) {
			t.Fatalf("CA file %s still exists after cleanup (err=%v)", caPath, err)
		}
	})

	t.Run("start error stops server and returns original env", func(t *testing.T) {
		newLocalCert = defaultNewLocalCert
		fakeSrv := &fakeProxyServer{startErr: errors.New("bind failed")}
		sandboxProxy = &fakeSandboxProxy{
			newProxyFn: func(*ProxyConfig) (ProxyServer, error) {
				return fakeSrv, nil
			},
		}
		inEnv := []string{"KEEP=1"}
		outEnv, cleanup := withCredentialProxy(matchingCfg, "gh", inEnv)
		cleanup()
		if fakeSrv.stopCount != 1 {
			t.Fatalf("stopCount = %d, want 1 on Start error", fakeSrv.stopCount)
		}
		if !reflect.DeepEqual(outEnv, inEnv) {
			t.Fatalf("outEnv = %v, want %v", outEnv, inEnv)
		}
	})
}

func TestIgnoreCommandProxy(t *testing.T) {
	origDefault := http.DefaultTransport
	t.Cleanup(func() { http.DefaultTransport = origDefault })

	t.Run("ignores non-loopback proxy", func(t *testing.T) {
		tr := &http.Transport{Proxy: http.ProxyFromEnvironment}
		http.DefaultTransport = tr
		t.Setenv("HTTPS_PROXY", "http://corp-proxy.example.com:8080")
		t.Setenv("CURL_CA_BUNDLE", "/tmp/ca.pem")

		ignoreCommandProxy()

		if os.Getenv("HTTPS_PROXY") != "http://corp-proxy.example.com:8080" {
			t.Fatalf("HTTPS_PROXY should remain set, got %q", os.Getenv("HTTPS_PROXY"))
		}
		if os.Getenv("CURL_CA_BUNDLE") != "/tmp/ca.pem" {
			t.Fatalf("CURL_CA_BUNDLE should remain set, got %q", os.Getenv("CURL_CA_BUNDLE"))
		}
		if tr.Proxy == nil {
			t.Fatal("Transport.Proxy should not be cleared for non-loopback proxy")
		}
	})

	for _, proxyURL := range []string{"http://localhost:8080", "http://127.0.0.1:9000", "http://[::1]:9000"} {
		t.Run("clears loopback proxy "+proxyURL, func(t *testing.T) {
			tr := &http.Transport{Proxy: http.ProxyFromEnvironment}
			http.DefaultTransport = tr
			for k := range exeboxEnvVars("", "") {
				t.Setenv(k, "sentinel")
			}
			t.Setenv("HTTPS_PROXY", proxyURL)
			t.Setenv("UNRELATED_VAR", "stay")

			ignoreCommandProxy()

			for k := range exeboxEnvVars("", "") {
				if v, ok := os.LookupEnv(k); ok {
					t.Fatalf("env var %s still set (%q) after ignoreCommandProxy", k, v)
				}
			}
			if os.Getenv("UNRELATED_VAR") != "stay" {
				t.Fatalf("UNRELATED_VAR was cleared")
			}
			if tr.Proxy != nil {
				t.Fatal("http.DefaultTransport.(*http.Transport).Proxy was not set to nil")
			}
		})
	}
}

type fakeSignInServer interface {
	StartPluginAuthSignIn(context.Context, *lspb.StartPluginAuthSignInRequest) (*lspb.StartPluginAuthSignInResponse, error)
}

type fakeSignInHandler struct {
	fn func(context.Context, *lspb.StartPluginAuthSignInRequest) (*lspb.StartPluginAuthSignInResponse, error)
}

func (h *fakeSignInHandler) StartPluginAuthSignIn(ctx context.Context, req *lspb.StartPluginAuthSignInRequest) (*lspb.StartPluginAuthSignInResponse, error) {
	return h.fn(ctx, req)
}

func startFakeLanguageServerGRPC(t *testing.T, fn func(context.Context, *lspb.StartPluginAuthSignInRequest) (*lspb.StartPluginAuthSignInResponse, error)) string {
	t.Helper()
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatalf("listen: %v", err)
	}
	srv := grpc.NewServer()
	srv.RegisterService(&grpc.ServiceDesc{
		ServiceName: "exa.language_server_pb.LanguageServerService",
		HandlerType: (*fakeSignInServer)(nil),
		Methods: []grpc.MethodDesc{
			{
				MethodName: "StartPluginAuthSignIn",
				Handler: func(svc any, ctx context.Context, dec func(any) error, interceptor grpc.UnaryServerInterceptor) (any, error) {
					req := new(lspb.StartPluginAuthSignInRequest)
					if err := dec(req); err != nil {
						return nil, err
					}
					return svc.(fakeSignInServer).StartPluginAuthSignIn(ctx, req)
				},
			},
		},
	}, &fakeSignInHandler{fn: fn})
	go func() { _ = srv.Serve(ln) }()
	t.Cleanup(func() {
		srv.Stop()
		_ = ln.Close()
	})
	return ln.Addr().String()
}

func TestWithSignInLink(t *testing.T) {
	origProxy := sandboxProxy
	t.Cleanup(func() { sandboxProxy = origProxy })

	baseErr := errors.New("not signed in")

	t.Run("returns original error when SignInTarget returns ok=false", func(t *testing.T) {
		sandboxProxy = &fakeSandboxProxy{
			signInTargetFn: func(error) (string, string, bool) { return "", "", false },
		}
		if got := withSignInLink(baseErr, nil); got != baseErr {
			t.Fatalf("got %v, want %v", got, baseErr)
		}
	})

	t.Run("returns original error when target has no slash or LS address empty", func(t *testing.T) {
		sandboxProxy = &fakeSandboxProxy{
			signInTargetFn: func(error) (string, string, bool) { return "noslash", "a1", true },
		}
		if got := withSignInLink(baseErr, []string{"ANTIGRAVITY_LS_ADDRESS=127.0.0.1:1"}); got != baseErr {
			t.Fatalf("expected baseErr when target lacks slash, got %v", got)
		}
		sandboxProxy = &fakeSandboxProxy{
			signInTargetFn: func(error) (string, string, bool) { return "plug/prov", "a1", true },
		}
		if got := withSignInLink(baseErr, nil); got != baseErr {
			t.Fatalf("expected baseErr when LS address empty, got %v", got)
		}
	})

	t.Run("invokes StartPluginAuthSignIn with CSRF token and attaches URL", func(t *testing.T) {
		var gotCSRF string
		var gotReq *lspb.StartPluginAuthSignInRequest
		addr := startFakeLanguageServerGRPC(t, func(ctx context.Context, req *lspb.StartPluginAuthSignInRequest) (*lspb.StartPluginAuthSignInResponse, error) {
			if md, ok := metadata.FromIncomingContext(ctx); ok {
				vals := md.Get("x-codeium-csrf-token")
				if len(vals) > 0 {
					gotCSRF = vals[0]
				}
			}
			gotReq = req
			return &lspb.StartPluginAuthSignInResponse{
				AuthUrl: "https://auth.example.test/signin?state=xyz",
			}, nil
		})

		sandboxProxy = &fakeSandboxProxy{
			signInTargetFn: func(error) (string, string, bool) {
				return "myplugin/github", "acct-42", true
			},
			withSignInFn: func(err error, u string) error {
				return fmt.Errorf("%w (sign in: %s)", err, u)
			},
		}

		for _, prefix := range []string{"http://", "https://", ""} {
			gotCSRF = ""
			gotReq = nil
			env := []string{
				"ANTIGRAVITY_LS_ADDRESS=" + prefix + addr,
				"ANTIGRAVITY_CSRF_TOKEN=csrf-secret-123",
			}
			got := withSignInLink(baseErr, env)
			if gotCSRF != "csrf-secret-123" {
				t.Fatalf("prefix %q: CSRF header = %q, want csrf-secret-123", prefix, gotCSRF)
			}
			if gotReq == nil || gotReq.Plugin != "myplugin" || gotReq.Provider != "github" || gotReq.AccountId != "acct-42" {
				t.Fatalf("prefix %q: unexpected req %+v", prefix, gotReq)
			}
			if !strings.Contains(got.Error(), "https://auth.example.test/signin?state=xyz") {
				t.Fatalf("prefix %q: expected sign-in URL in error, got %q", prefix, got.Error())
			}
		}
	})

	t.Run("returns original error when RPC fails", func(t *testing.T) {
		addr := startFakeLanguageServerGRPC(t, func(context.Context, *lspb.StartPluginAuthSignInRequest) (*lspb.StartPluginAuthSignInResponse, error) {
			return nil, status.Error(codes.Unavailable, "down")
		})
		sandboxProxy = &fakeSandboxProxy{
			signInTargetFn: func(error) (string, string, bool) { return "p/g", "a", true },
			withSignInFn: func(err error, u string) error {
				t.Fatalf("WithSignInURL should not be called on RPC error")
				return err
			},
		}
		got := withSignInLink(baseErr, []string{"ANTIGRAVITY_LS_ADDRESS=" + addr})
		if got != baseErr {
			t.Fatalf("got %v, want %v", got, baseErr)
		}
	})
}

func TestSetDirsFromEnvAndLoad(t *testing.T) {
	origDirFS := dirFS
	origProxy := sandboxProxy
	t.Cleanup(func() {
		dirFS = origDirFS
		sandboxProxy = origProxy
	})

	fakeFS := &fakeDirFS{resolveDir: `C:\gemini`}
	dirFS = fakeFS

	t.Setenv("ANTIGRAVITY_GEMINI_DIR", `C:\custom\gemini`)
	t.Setenv("ANTIGRAVITY_CONFIG_REL_DIR", "")
	t.Setenv("JETSKI_APP_DATA_DIR", `AppData\Jetski`)
	setDirsFromEnv()

	if fakeFS.geminiDir != `C:\custom\gemini` {
		t.Fatalf("geminiDir = %q", fakeFS.geminiDir)
	}
	if fakeFS.configRelDir != "" {
		t.Fatalf("configRelDir should remain empty, got %q", fakeFS.configRelDir)
	}
	if fakeFS.appDataRelDir != `AppData\Jetski` {
		t.Fatalf("appDataRelDir = %q", fakeFS.appDataRelDir)
	}

	// load error formatting for ResolveGeminiDir.
	fakeFS.resolveErr = errors.New("no home")
	if _, _, err := load(context.Background()); err == nil || err.Error() != "resolving the Gemini dir: no home" {
		t.Fatalf("load resolve error = %v, want 'resolving the Gemini dir: no home'", err)
	}

	// load happy path passes includePlugins=true and calls NewAuthStore.
	fakeFS.resolveErr = nil
	wantCfg := &netboxpb.NetboxConfig{Verbose: true}
	fakeFS.loadCfg = wantCfg
	sandboxProxy = &fakeSandboxProxy{
		newAuthStoreFn: func(cfg *netboxpb.NetboxConfig) (authstore.Store, error) {
			if cfg != wantCfg {
				t.Fatalf("NewAuthStore received unexpected cfg")
			}
			return stubStore{}, nil
		},
	}
	cfg, store, err := load(context.Background())
	if err != nil {
		t.Fatalf("load: %v", err)
	}
	if cfg != wantCfg || store == nil {
		t.Fatalf("load returned cfg=%v store=%v", cfg, store)
	}
	if fakeFS.loadedDir != `C:\gemini` || !fakeFS.loadedIncluded {
		t.Fatalf("LoadNetboxConfig called with dir=%q includePlugins=%v", fakeFS.loadedDir, fakeFS.loadedIncluded)
	}
}

func TestPrepare(t *testing.T) {
	origProxy := sandboxProxy
	t.Cleanup(func() { sandboxProxy = origProxy })
	t.Setenv("PATHEXT", ".EXE")

	shimDir := t.TempDir()
	realDir := t.TempDir()
	if err := os.WriteFile(filepath.Join(shimDir, "gh.exe"), []byte("shim"), 0o755); err != nil {
		t.Fatalf("write shim: %v", err)
	}
	realBin := filepath.Join(realDir, "gh.exe")
	if err := os.WriteFile(realBin, []byte("real"), 0o755); err != nil {
		t.Fatalf("write real: %v", err)
	}

	var gotAcct string
	sandboxProxy = &fakeSandboxProxy{
		cliEnvFn: func(_ context.Context, _ *netboxpb.NetboxConfig, _ authstore.Store, name, accountHint string) (map[string]string, error) {
			gotAcct = accountHint
			if name != "gh" {
				t.Fatalf("CLIEnv name = %q, want gh", name)
			}
			return map[string]string{"GH_TOKEN": "tok-abc"}, nil
		},
	}

	sep := string(os.PathListSeparator)
	env := []string{
		"ANTIGRAVITY_PLUGIN_SHIM_DIR=" + shimDir,
		"PATH=" + shimDir + sep + realDir,
		"AGY_ACCOUNT=work",
	}
	bin, childEnv, err := prepare(context.Background(), &netboxpb.NetboxConfig{}, stubStore{}, "gh", env)
	if err != nil {
		t.Fatalf("prepare: %v", err)
	}
	if bin != realBin {
		t.Fatalf("bin = %q, want %q", bin, realBin)
	}
	if gotAcct != "work" {
		t.Fatalf("CLIEnv accountHint = %q, want work", gotAcct)
	}
	if envValue(childEnv, "PATH") != realDir {
		t.Fatalf("child PATH = %q, want %q", envValue(childEnv, "PATH"), realDir)
	}
	if envValue(childEnv, "GH_TOKEN") != "tok-abc" {
		t.Fatalf("child GH_TOKEN = %q, want tok-abc", envValue(childEnv, "GH_TOKEN"))
	}

	// If only shim exists on PATH, withoutDir removes shimDir so lookPath returns exec.ErrNotFound.
	envShimOnly := []string{
		"ANTIGRAVITY_PLUGIN_SHIM_DIR=" + shimDir,
		"PATH=" + shimDir,
	}
	_, _, err = prepare(context.Background(), &netboxpb.NetboxConfig{}, stubStore{}, "gh", envShimOnly)
	if !errors.Is(err, exec.ErrNotFound) {
		t.Fatalf("prepare shim-only err = %v, want exec.ErrNotFound", err)
	}

	// Guard check: if lookPath still resolves inside shimDir (e.g. relative name matching shimDir),
	// prepare rejects it with the exact shim-only error message.
	parentDir := filepath.Dir(shimDir)
	relName := filepath.Join(filepath.Base(shimDir), "gh")
	envParent := []string{
		"ANTIGRAVITY_PLUGIN_SHIM_DIR=" + shimDir,
		"PATH=" + parentDir,
	}
	_, _, err = prepare(context.Background(), &netboxpb.NetboxConfig{}, stubStore{}, relName, envParent)
	if err == nil || err.Error() != "found only the plugin shim on PATH, not the real executable" {
		t.Fatalf("prepare shim-guard err = %v, want exact shim error", err)
	}
}

func TestErrorSink(t *testing.T) {
	origStderr := stderrWriter
	t.Cleanup(func() { stderrWriter = origStderr })

	var buf bytes.Buffer
	stderrWriter = &buf

	var sink errorSink
	if sink.Enabled(&LogMeta{Severity: LogSeverityInfo}) {
		t.Fatal("expected Enabled=false for Info")
	}
	if sink.Enabled(&LogMeta{Severity: LogSeverityWarning}) {
		t.Fatal("expected Enabled=false for Warning")
	}
	if !sink.Enabled(&LogMeta{Severity: LogSeverityError}) {
		t.Fatal("expected Enabled=true for Error")
	}
	if !sink.Enabled(&LogMeta{Severity: LogSeverityFatal}) {
		t.Fatal("expected Enabled=true for Fatal")
	}

	n, err := sink.Emit(&LogMeta{Severity: LogSeverityError}, []byte("boom\n"))
	if err != nil || n != 5 || buf.String() != "boom\n" {
		t.Fatalf("Emit returned n=%d err=%v buf=%q", n, err, buf.String())
	}
}

func TestRunAndHandleEndToEnd(t *testing.T) {
	origDirFS := dirFS
	origProxy := sandboxProxy
	origStderr := stderrWriter
	origStdout := stdoutWriter
	origExit := osExit
	origEnviron := osEnviron
	t.Cleanup(func() {
		dirFS = origDirFS
		sandboxProxy = origProxy
		stderrWriter = origStderr
		stdoutWriter = origStdout
		osExit = origExit
		osEnviron = origEnviron
	})

	t.Setenv("PATHEXT", ".EXE")
	realDir := t.TempDir()
	shimDir := t.TempDir()
	installFakeCLI(t, realDir, "demo")
	dumpFile := filepath.Join(t.TempDir(), "dump.json")

	proxyURL, _ := url.Parse("http://127.0.0.1:44444")

	t.Run("Handle success executes child with proxy and cleans up", func(t *testing.T) {
		var stderrBuf, stdoutBuf bytes.Buffer
		stderrWriter = &stderrBuf
		stdoutWriter = &stdoutBuf
		exitCode := -1
		osExit = func(code int) { exitCode = code }

		cfg := &netboxpb.NetboxConfig{
			Auth: map[string]*netboxpb.NetboxAuth{
				"p/demo": {
					Delivery: "env",
					Clis:     []string{"demo"},
					Auth: &netboxpb.NetboxAuth_Oauth2{
						Oauth2: &netboxpb.OAuth2Config{ClientId: "c1"},
					},
				},
			},
		}
		dirFS = &fakeDirFS{resolveDir: t.TempDir(), loadCfg: cfg}
		fakeSrv := &fakeProxyServer{startURL: proxyURL}
		cliEnvCalls := 0
		sandboxProxy = &fakeSandboxProxy{
			newAuthStoreFn: func(*netboxpb.NetboxConfig) (authstore.Store, error) { return stubStore{}, nil },
			cliEnvFn: func(context.Context, *netboxpb.NetboxConfig, authstore.Store, string, string) (map[string]string, error) {
				cliEnvCalls++
				return map[string]string{"DEMO_TOKEN": "injected"}, nil
			},
			newProxyFn: func(*ProxyConfig) (ProxyServer, error) { return fakeSrv, nil },
		}

		osEnviron = func() []string {
			return []string{
				"PLUGINCLI_TEST_HELPER=1",
				"PLUGINCLI_TEST_DUMP_FILE=" + dumpFile,
				"PLUGINCLI_TEST_STDOUT=hello-cli",
				"PLUGINCLI_TEST_EXIT_CODE=0",
				"ANTIGRAVITY_PLUGIN_SHIM_DIR=" + shimDir,
				"PATH=" + shimDir + string(os.PathListSeparator) + realDir,
			}
		}

		Handle("demo", []string{"status", "--json"})

		if exitCode != 0 {
			t.Fatalf("exitCode = %d, stderr=%q", exitCode, stderrBuf.String())
		}
		if stdoutBuf.String() != "hello-cli" {
			t.Fatalf("stdout = %q, want hello-cli", stdoutBuf.String())
		}
		if fakeSrv.stopCount != 1 {
			t.Fatalf("proxy stopCount = %d, want 1", fakeSrv.stopCount)
		}
		if cliEnvCalls != 1 {
			t.Fatalf("CLIEnv calls = %d, want 1 (no re-check on exit 0)", cliEnvCalls)
		}

		b, err := os.ReadFile(dumpFile)
		if err != nil {
			t.Fatalf("read dump: %v", err)
		}
		var dumped struct {
			Args []string `json:"args"`
			Env  []string `json:"env"`
		}
		if err := json.Unmarshal(b, &dumped); err != nil {
			t.Fatalf("unmarshal dump: %v", err)
		}
		if len(dumped.Args) != 3 || dumped.Args[1] != "status" || dumped.Args[2] != "--json" {
			t.Fatalf("child args = %v", dumped.Args)
		}
		if envValue(dumped.Env, "DEMO_TOKEN") != "injected" {
			t.Fatalf("child missing DEMO_TOKEN")
		}
		if envValue(dumped.Env, "HTTPS_PROXY") != proxyURL.String() {
			t.Fatalf("child HTTPS_PROXY = %q, want %q", envValue(dumped.Env, "HTTPS_PROXY"), proxyURL.String())
		}
	})

	t.Run("Handle non-zero child exit re-checks CLIEnv and prints sign-in link", func(t *testing.T) {
		var stderrBuf bytes.Buffer
		stderrWriter = &stderrBuf
		exitCode := -1
		osExit = func(code int) { exitCode = code }

		dirFS = &fakeDirFS{resolveDir: t.TempDir(), loadCfg: &netboxpb.NetboxConfig{}}
		cliEnvCalls := 0
		sandboxProxy = &fakeSandboxProxy{
			newAuthStoreFn: func(*netboxpb.NetboxConfig) (authstore.Store, error) { return stubStore{}, nil },
			cliEnvFn: func(context.Context, *netboxpb.NetboxConfig, authstore.Store, string, string) (map[string]string, error) {
				cliEnvCalls++
				if cliEnvCalls == 1 {
					return nil, nil
				}
				return nil, errors.New("token expired")
			},
			signInTargetFn: func(error) (string, string, bool) { return "", "", false },
		}
		osEnviron = func() []string {
			return []string{
				"PLUGINCLI_TEST_HELPER=1",
				"PLUGINCLI_TEST_EXIT_CODE=42",
				"PATH=" + realDir,
			}
		}

		Handle("demo", nil)

		if exitCode != 42 {
			t.Fatalf("exitCode = %d, want 42", exitCode)
		}
		if cliEnvCalls != 2 {
			t.Fatalf("CLIEnv calls = %d, want 2", cliEnvCalls)
		}
		if !strings.Contains(stderrBuf.String(), "demo: token expired") {
			t.Fatalf("stderr = %q, want post-exit auth message", stderrBuf.String())
		}
	})

	t.Run("Handle exits 127 when executable not found", func(t *testing.T) {
		var stderrBuf bytes.Buffer
		stderrWriter = &stderrBuf
		exitCode := -1
		osExit = func(code int) { exitCode = code }

		dirFS = &fakeDirFS{resolveDir: t.TempDir(), loadCfg: &netboxpb.NetboxConfig{}}
		sandboxProxy = &fakeSandboxProxy{
			newAuthStoreFn: func(*netboxpb.NetboxConfig) (authstore.Store, error) { return stubStore{}, nil },
		}
		osEnviron = func() []string {
			return []string{"PATH=" + t.TempDir()}
		}

		Handle("missing-cli", nil)

		if exitCode != 127 {
			t.Fatalf("exitCode = %d, want 127", exitCode)
		}
		if !strings.Contains(stderrBuf.String(), `missing-cli:`) || !strings.Contains(stderrBuf.String(), `no "missing-cli" executable on PATH`) {
			t.Fatalf("unexpected stderr: %q", stderrBuf.String())
		}
	})

	t.Run("Handle exits 1 on load error", func(t *testing.T) {
		var stderrBuf bytes.Buffer
		stderrWriter = &stderrBuf
		exitCode := -1
		osExit = func(code int) { exitCode = code }

		dirFS = &fakeDirFS{resolveErr: errors.New("bad dir")}
		osEnviron = func() []string { return nil }

		Handle("demo", nil)

		if exitCode != 1 {
			t.Fatalf("exitCode = %d, want 1", exitCode)
		}
		if !strings.Contains(stderrBuf.String(), "demo: resolving the Gemini dir: bad dir") {
			t.Fatalf("unexpected stderr: %q", stderrBuf.String())
		}
	})

	t.Run("Handle exits 1 on non-ErrNotFound prepare error", func(t *testing.T) {
		var stderrBuf bytes.Buffer
		stderrWriter = &stderrBuf
		exitCode := -1
		osExit = func(code int) { exitCode = code }

		dirFS = &fakeDirFS{resolveDir: t.TempDir(), loadCfg: &netboxpb.NetboxConfig{}}
		sandboxProxy = &fakeSandboxProxy{
			newAuthStoreFn: func(*netboxpb.NetboxConfig) (authstore.Store, error) { return stubStore{}, nil },
			cliEnvFn: func(context.Context, *netboxpb.NetboxConfig, authstore.Store, string, string) (map[string]string, error) {
				return nil, errors.New("needs auth")
			},
			signInTargetFn: func(error) (string, string, bool) { return "", "", false },
		}
		osEnviron = func() []string {
			return []string{"PATH=" + realDir}
		}

		Handle("demo", nil)

		if exitCode != 1 {
			t.Fatalf("exitCode = %d, want 1", exitCode)
		}
		if !strings.Contains(stderrBuf.String(), "demo: needs auth") {
			t.Fatalf("unexpected stderr: %q", stderrBuf.String())
		}
	})

	t.Run("run prints error and returns 1 when binary fails to start", func(t *testing.T) {
		var stderrBuf bytes.Buffer
		stderrWriter = &stderrBuf

		code := run(filepath.Join(t.TempDir(), "does-not-exist.exe"), []string{"bad"}, nil)
		if code != 1 {
			t.Fatalf("run exit code = %d, want 1", code)
		}
		if !strings.HasPrefix(stderrBuf.String(), "bad: ") {
			t.Fatalf("unexpected stderr: %q", stderrBuf.String())
		}
	})
}

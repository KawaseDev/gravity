package githubdriver

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"os/exec"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"time"
)

// TestHelperGHProcess acts as a fake `gh` CLI executable when GO_WANT_GH_HELPER=1.
func TestHelperGHProcess(t *testing.T) {
	if os.Getenv("GO_WANT_GH_HELPER") != "1" {
		return
	}
	mode := os.Getenv("GH_HELPER_MODE")
	switch mode {
	case "ok":
		fmt.Print("  ghp_cliToken_12345 \n")
		os.Exit(0)
	case "check_env":
		// Verify blocked env vars were stripped and GH_PROMPT_DISABLED=1 + extra env exist.
		for _, k := range []string{"GH_TOKEN", "GITHUB_TOKEN", "GH_DEBUG", "GH_HOST", "GH_ENTERPRISE_TOKEN", "GITHUB_ENTERPRISE_TOKEN"} {
			if os.Getenv(k) != "" {
				fmt.Fprintf(os.Stderr, "leaked %s", k)
				os.Exit(2)
			}
		}
		if os.Getenv("GH_PROMPT_DISABLED") != "1" {
			os.Exit(3)
		}
		if os.Getenv("EXTRA_TEST_KEY") != "extra_val" {
			os.Exit(4)
		}
		fmt.Print("ghp_env_verified")
		os.Exit(0)
	case "overflow":
		fmt.Print(strings.Repeat("a", maxTokenLen+10))
		os.Exit(0)
	case "invalid_chars":
		fmt.Print("bad token with space")
		os.Exit(0)
	case "exit_err":
		os.Exit(1)
	case "sleep":
		time.Sleep(2 * time.Second)
		os.Exit(0)
	default:
		os.Exit(99)
	}
}

type fakeClock struct {
	mu  sync.Mutex
	now time.Time
}

func newFakeClock(t time.Time) *fakeClock {
	return &fakeClock{now: t}
}

func (c *fakeClock) Now() time.Time {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.now
}

func (c *fakeClock) Advance(d time.Duration) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.now = c.now.Add(d)
}

func newTestDriver(clk *fakeClock, httpDo hostGraphQLHTTPFunc) *driver {
	d := newDriver()
	d.now = clk.Now
	d.creds.now = clk.Now
	if httpDo != nil {
		d.httpDo = httpDo
	}
	return d
}

func snapshotHostConfigs(t *testing.T) {
	t.Helper()
	hostConfigsMu.RLock()
	saved := make(map[string]HostConfig, len(hostConfigs))
	for k, v := range hostConfigs {
		saved[k] = v
	}
	hostConfigsMu.RUnlock()
	t.Cleanup(func() {
		hostConfigsMu.Lock()
		hostConfigs = saved
		hostConfigsMu.Unlock()
	})
}

func TestInitRegistersGitHubCom(t *testing.T) {
	cfg, ok := lookupHostConfig("GitHub.COM")
	if !ok {
		t.Fatalf("expected github.com to be registered by init")
	}
	if cfg.Host != "github.com" {
		t.Fatalf("Host = %q, want github.com", cfg.Host)
	}
	if cfg.GraphQLEndpoint != "https://api.github.com/graphql" {
		t.Fatalf("GraphQLEndpoint = %q", cfg.GraphQLEndpoint)
	}
	if len(cfg.CredentialSources) != 2 || len(cfg.CredentialSourceKinds) != 2 {
		t.Fatalf("expected 2 credential sources/kinds, got %d/%d", len(cfg.CredentialSources), len(cfg.CredentialSourceKinds))
	}
	if cfg.sourceKind(0) != CredentialSourceEnv || cfg.sourceKind(1) != CredentialSourceCLI || cfg.sourceKind(2) != CredentialSourceUnknown {
		t.Fatalf("unexpected source kinds: %v", cfg.CredentialSourceKinds)
	}
	if cfg.NotSignedInRemedy != AuthRemedyRunGHAuthLogin {
		t.Fatalf("NotSignedInRemedy = %v, want RunGHAuthLogin", cfg.NotSignedInRemedy)
	}
	if cfg.NotSignedInMessage != "Not signed in to github.com. Set GH_TOKEN or run 'gh auth login'." {
		t.Fatalf("NotSignedInMessage = %q", cfg.NotSignedInMessage)
	}
	if cfg.AuthRejectedMessage != "GitHub authentication failed for github.com. Update GH_TOKEN or run 'gh auth login'." {
		t.Fatalf("AuthRejectedMessage = %q", cfg.AuthRejectedMessage)
	}
	if defaultHTTPTransport == nil {
		t.Fatalf("expected defaultHTTPTransport to be initialized")
	}
	if defaultHTTPTransport.TLSHandshakeTimeout != 10*time.Second || defaultHTTPTransport.ResponseHeaderTimeout != 15*time.Second {
		t.Fatalf("unexpected transport timeouts: tls=%v header=%v", defaultHTTPTransport.TLSHandshakeTimeout, defaultHTTPTransport.ResponseHeaderTimeout)
	}
	if defaultDriver == nil || defaultDriver.creds == nil || cap(defaultDriver.sem) != 6 {
		t.Fatalf("unexpected defaultDriver state")
	}
}

func TestRegisterHostConfigValidationAndDefensiveCopy(t *testing.T) {
	snapshotHostConfigs(t)

	expectPanic := func(name string, fn func(), wantSubstr string) {
		t.Helper()
		defer func() {
			r := recover()
			if r == nil {
				t.Fatalf("%s: expected panic containing %q, got nil", name, wantSubstr)
			}
			if !strings.Contains(fmt.Sprint(r), wantSubstr) {
				t.Fatalf("%s: panic %q does not contain %q", name, r, wantSubstr)
			}
		}()
		fn()
	}

	expectPanic("non-allowlisted host", func() {
		RegisterHostConfig(HostConfig{
			Host:            "evil.example.com",
			GraphQLEndpoint: "https://evil.example.com/graphql",
		})
	}, `githubdriver: cannot register non-allowlisted host "evil.example.com"`)

	for _, bad := range []string{
		"http://api.github.com/graphql",
		"https:///graphql",
		"https://user:pass@api.github.com/graphql",
		"://bad-url",
	} {
		bad := bad
		expectPanic("bad endpoint "+bad, func() {
			RegisterHostConfig(HostConfig{
				Host:            "depot.code.corp.goog",
				GraphQLEndpoint: bad,
			})
		}, `githubdriver: invalid https GraphQL endpoint`)
	}

	sources := []HostCredentialSource{
		func(context.Context, string) (string, *PullRequestError, error) { return "tok1", nil, nil },
	}
	kinds := []CredentialSource{CredentialSourceEnv}
	RegisterHostConfig(HostConfig{
		Host:                  "  DEPOT.CODE.CORP.GOOG ",
		GraphQLEndpoint:       "https://depot.code.corp.goog/graphql",
		CredentialSources:     sources,
		CredentialSourceKinds: kinds,
	})
	// Mutate caller slices after registration to verify defensive copy.
	sources[0] = nil
	kinds[0] = CredentialSourceCLI

	got, ok := lookupHostConfig("depot.code.corp.goog")
	if !ok {
		t.Fatalf("expected depot.code.corp.goog to be registered")
	}
	if got.Host != "depot.code.corp.goog" || got.CredentialSources[0] == nil || got.sourceKind(0) != CredentialSourceEnv {
		t.Fatalf("defensive copy failed: %+v", got)
	}

	// Mismatched CredentialSourceKinds length should clear kinds to nil.
	RegisterHostConfig(HostConfig{
		Host:                  "depot.code.corp.goog",
		GraphQLEndpoint:       "https://depot.code.corp.goog/graphql",
		CredentialSources:     []HostCredentialSource{func(context.Context, string) (string, *PullRequestError, error) { return "", nil, nil }},
		CredentialSourceKinds: []CredentialSource{CredentialSourceEnv, CredentialSourceCLI},
	})
	got, _ = lookupHostConfig("depot.code.corp.goog")
	if got.CredentialSourceKinds != nil {
		t.Fatalf("expected nil CredentialSourceKinds on length mismatch, got %v", got.CredentialSourceKinds)
	}
}

func TestValidateRef(t *testing.T) {
	norm, err := validateRef(PullRequestRef{Host: " GitHub.COM ", Owner: " Octo-Cat ", Repo: " hello.world_1 ", Number: 42})
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if norm.Host != "github.com" || norm.Owner != "Octo-Cat" || norm.Repo != "hello.world_1" || norm.Number != 42 {
		t.Fatalf("unexpected normalized ref: %+v", norm)
	}

	cases := []struct {
		name     string
		ref      PullRequestRef
		wantCode ErrorCode
		wantMsg  string
	}{
		{
			name:     "disallowed host",
			ref:      PullRequestRef{Host: "gitlab.com", Owner: "a", Repo: "b", Number: 1},
			wantCode: ErrorCodeHostNotAllowed,
			wantMsg:  "Host is not allowed; only github.com and depot.code.corp.goog are supported.",
		},
		{
			name:     "dot owner",
			ref:      PullRequestRef{Host: "github.com", Owner: ".", Repo: "b", Number: 1},
			wantCode: ErrorCodeFailed,
			wantMsg:  "Invalid GitHub repository owner or name.",
		},
		{
			name:     "dotdot repo",
			ref:      PullRequestRef{Host: "github.com", Owner: "a", Repo: "foo..bar", Number: 1},
			wantCode: ErrorCodeFailed,
			wantMsg:  "Invalid GitHub repository owner or name.",
		},
		{
			name:     "too long owner",
			ref:      PullRequestRef{Host: "github.com", Owner: strings.Repeat("a", 101), Repo: "b", Number: 1},
			wantCode: ErrorCodeFailed,
			wantMsg:  "Invalid GitHub repository owner or name.",
		},
		{
			name:     "zero number",
			ref:      PullRequestRef{Host: "depot.code.corp.goog", Owner: "a", Repo: "b", Number: 0},
			wantCode: ErrorCodeFailed,
			wantMsg:  "Invalid pull request number; must be a positive integer.",
		},
		{
			name:     "negative number",
			ref:      PullRequestRef{Host: "github.com", Owner: "a", Repo: "b", Number: -5},
			wantCode: ErrorCodeFailed,
			wantMsg:  "Invalid pull request number; must be a positive integer.",
		},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			_, prErr := validateRef(tc.ref)
			if prErr == nil || prErr.Code != tc.wantCode || prErr.Message != tc.wantMsg {
				t.Fatalf("got %+v, want code=%v msg=%q", prErr, tc.wantCode, tc.wantMsg)
			}
		})
	}
}

func TestAuthFailureRemedy(t *testing.T) {
	ghCfg := HostConfig{Host: "GitHub.com", NotSignedInRemedy: AuthRemedyConnectGitHubPlugin}
	if got := authFailureRemedy(ghCfg, CredentialSourceEnv); got != AuthRemedyFixGHToken {
		t.Fatalf("env remedy = %v, want FixGHToken", got)
	}
	if got := authFailureRemedy(ghCfg, CredentialSourceCLI); got != AuthRemedyRunGHAuthLogin {
		t.Fatalf("cli remedy = %v, want RunGHAuthLogin", got)
	}
	if got := authFailureRemedy(ghCfg, CredentialSourceUnknown); got != AuthRemedyConnectGitHubPlugin {
		t.Fatalf("unknown remedy = %v, want ConnectGitHubPlugin", got)
	}
	ghDefault := HostConfig{Host: "github.com"}
	if got := authFailureRemedy(ghDefault, CredentialSourceUnknown); got != AuthRemedyRunGHAuthLogin {
		t.Fatalf("default github.com remedy = %v, want RunGHAuthLogin", got)
	}

	corpCfg := HostConfig{Host: "depot.code.corp.goog", NotSignedInRemedy: AuthRemedyGrantAppRepoAccess}
	if got := authFailureRemedy(corpCfg, CredentialSourceEnv); got != AuthRemedyGrantAppRepoAccess {
		t.Fatalf("corp remedy = %v, want GrantAppRepoAccess", got)
	}
}

func TestTokenFingerprint(t *testing.T) {
	got := tokenFingerprint(" GitHub.COM ", "secret_tok")
	sum := sha256.Sum256([]byte("github.com\x00secret_tok"))
	want := hex.EncodeToString(sum[:16])
	if got != want || len(got) != 32 {
		t.Fatalf("got %q, want %q", got, want)
	}
	if tokenFingerprint("depot.code.corp.goog", "secret_tok") == got {
		t.Fatalf("fingerprints must be host-scoped")
	}
}

func TestBoundedBuffer(t *testing.T) {
	b := &boundedBuffer{limit: 5}
	n, err := b.Write([]byte("abc"))
	if n != 3 || err != nil || b.overflow || b.buf.String() != "abc" {
		t.Fatalf("unexpected state after first write: n=%d err=%v overflow=%v buf=%q", n, err, b.overflow, b.buf.String())
	}
	n, err = b.Write([]byte("defgh"))
	if n != 5 || err != nil || !b.overflow || b.buf.String() != "abcde" {
		t.Fatalf("unexpected state after overflow write: n=%d err=%v overflow=%v buf=%q", n, err, b.overflow, b.buf.String())
	}
	n, err = b.Write([]byte("xyz"))
	if n != 3 || err != nil || !b.overflow || b.buf.String() != "abcde" {
		t.Fatalf("unexpected state after post-overflow write: n=%d err=%v overflow=%v buf=%q", n, err, b.overflow, b.buf.String())
	}
}

func TestBuildSanitizedGHCLIEnv(t *testing.T) {
	base := []string{
		"PATH=/usr/bin",
		"GH_TOKEN=bad1",
		"github_token=bad2",
		"GH_DEBUG=api",
		"GH_PROMPT_DISABLED=0",
		"GH_ENTERPRISE_TOKEN=bad3",
		"GITHUB_ENTERPRISE_TOKEN=bad4",
		"GH_HOST=corp",
		"CUSTOM_KEY=old",
		"MALFORMED_NO_EQUALS",
		"=LEADING_EQUALS",
		"HOME=/home/user",
	}
	extra := []string{"CUSTOM_KEY=new", "ADDED=1"}
	got := buildSanitizedGHCLIEnv(base, extra)
	envMap := make(map[string]string)
	for _, entry := range got {
		k, v, ok := strings.Cut(entry, "=")
		if !ok {
			t.Fatalf("unexpected entry without '=': %q", entry)
		}
		envMap[strings.ToUpper(k)] = v
	}
	for _, blocked := range []string{"GH_TOKEN", "GITHUB_TOKEN", "GH_DEBUG", "GH_ENTERPRISE_TOKEN", "GITHUB_ENTERPRISE_TOKEN", "GH_HOST"} {
		if _, exists := envMap[blocked]; exists {
			t.Fatalf("blocked key %s should have been stripped", blocked)
		}
	}
	if envMap["GH_PROMPT_DISABLED"] != "1" {
		t.Fatalf("GH_PROMPT_DISABLED = %q, want 1", envMap["GH_PROMPT_DISABLED"])
	}
	if envMap["CUSTOM_KEY"] != "new" || envMap["ADDED"] != "1" || envMap["PATH"] != "/usr/bin" || envMap["HOME"] != "/home/user" {
		t.Fatalf("unexpected sanitized env: %v", got)
	}
}

func TestGitHubComEnvTokenSource(t *testing.T) {
	t.Setenv("GH_TOKEN", "  tok_primary  ")
	t.Setenv("GITHUB_TOKEN", "tok_fallback")

	tok, prErr, err := githubComEnvTokenSource(context.Background(), "GitHub.com")
	if err != nil || prErr != nil || tok != "tok_primary" {
		t.Fatalf("got (%q, %v, %v), want tok_primary", tok, prErr, err)
	}

	t.Setenv("GH_TOKEN", "   ")
	tok, prErr, err = githubComEnvTokenSource(context.Background(), "github.com")
	if err != nil || prErr != nil || tok != "tok_fallback" {
		t.Fatalf("got (%q, %v, %v), want tok_fallback", tok, prErr, err)
	}

	tok, prErr, err = githubComEnvTokenSource(context.Background(), "depot.code.corp.goog")
	if err != nil || prErr != nil || tok != "" {
		t.Fatalf("non-github host should return empty, got (%q, %v, %v)", tok, prErr, err)
	}
}

func TestRunGHAuthTokenAndCLISource(t *testing.T) {
	origLookPath := ghLookPath
	origTimeout := ghCLITimeout
	origCmd := jexecCommandHost
	origEnv := osEnviron
	t.Cleanup(func() {
		ghLookPath = origLookPath
		ghCLITimeout = origTimeout
		jexecCommandHost = origCmd
		osEnviron = origEnv
	})

	// 1. Canceled context returns immediately.
	canceledCtx, cancel := context.WithCancel(context.Background())
	cancel()
	if _, err := runGHAuthToken(canceledCtx, []string{"auth", "token"}, nil); !errors.Is(err, context.Canceled) {
		t.Fatalf("expected context.Canceled, got %v", err)
	}

	// 2. Missing `gh` executable returns "", nil.
	ghLookPath = func(string) (string, error) { return "", exec.ErrNotFound }
	if tok, err := runGHAuthToken(context.Background(), []string{"auth", "token"}, nil); tok != "" || err != nil {
		t.Fatalf("missing gh: got (%q, %v), want empty nil", tok, err)
	}

	// Helper to wire subprocess to TestHelperGHProcess.
	useHelper := func(mode string, extraBaseEnv ...string) {
		ghLookPath = func(string) (string, error) { return os.Args[0], nil }
		osEnviron = func() []string {
			return append([]string{"GO_WANT_GH_HELPER=1", "GH_HELPER_MODE=" + mode}, extraBaseEnv...)
		}
		jexecCommandHost = func(ctx context.Context, name string, _ ...string) *jexecCmd {
			return &jexecCmd{
				Cmd:  exec.CommandContext(ctx, name, "-test.run=^TestHelperGHProcess$"),
				host: true,
			}
		}
	}

	// 3. Valid token trimmed.
	useHelper("ok")
	tok, err := runGHAuthToken(context.Background(), []string{"auth", "token"}, nil)
	if err != nil || tok != "ghp_cliToken_12345" {
		t.Fatalf("ok mode: got (%q, %v)", tok, err)
	}

	// 4. Sanitized env verified inside child process.
	useHelper("check_env", "GH_TOKEN=leaked", "GITHUB_TOKEN=leaked", "GH_DEBUG=1", "GH_HOST=evil")
	tok, err = runGHAuthToken(context.Background(), []string{"auth", "token"}, []string{"EXTRA_TEST_KEY=extra_val"})
	if err != nil || tok != "ghp_env_verified" {
		t.Fatalf("check_env mode: got (%q, %v)", tok, err)
	}

	// 5. Overflow (>4096 bytes) rejected.
	useHelper("overflow")
	if tok, err = runGHAuthToken(context.Background(), nil, nil); tok != "" || err != nil {
		t.Fatalf("overflow mode: got (%q, %v), want empty nil", tok, err)
	}

	// 6. Non-printable/space chars rejected.
	useHelper("invalid_chars")
	if tok, err = runGHAuthToken(context.Background(), nil, nil); tok != "" || err != nil {
		t.Fatalf("invalid_chars mode: got (%q, %v), want empty nil", tok, err)
	}

	// 7. Non-zero exit without context timeout returns "", nil.
	useHelper("exit_err")
	if tok, err = runGHAuthToken(context.Background(), nil, nil); tok != "" || err != nil {
		t.Fatalf("exit_err mode: got (%q, %v), want empty nil", tok, err)
	}

	// 8. Subprocess timeout translates via githubComCLITokenSource to PullRequestError.
	useHelper("sleep")
	ghCLITimeout = 100 * time.Millisecond
	tok, prErr, err := githubComCLITokenSource(context.Background(), "github.com")
	if err != nil || tok != "" || prErr == nil || prErr.Code != ErrorCodeFailed ||
		prErr.Message != "Timed out running 'gh auth token' for github.com." {
		t.Fatalf("cli timeout: got (%q, %+v, %v)", tok, prErr, err)
	}

	// Non-github host ignored by githubComCLITokenSource.
	tok, prErr, err = githubComCLITokenSource(context.Background(), "depot.code.corp.goog")
	if tok != "" || prErr != nil || err != nil {
		t.Fatalf("non-github cli source: got (%q, %+v, %v)", tok, prErr, err)
	}
}

func TestCredentialManagerCachingSingleflightAndCapTTL(t *testing.T) {
	clk := newFakeClock(time.Date(2026, 5, 1, 12, 0, 0, 0, time.UTC))
	rejectedFPs := map[string]bool{}
	cm := &credentialManager{
		cache: make(map[sourceCacheKey]cachedSourceResult),
		now:   clk.Now,
		isRejected: func(host, fp string) bool {
			return rejectedFPs[host+"|"+fp]
		},
	}

	// Disallowed host rejected.
	_, _, prErr, err := cm.resolve(context.Background(), HostConfig{Host: "bad.host"})
	if err != nil || prErr == nil || prErr.Code != ErrorCodeHostNotAllowed || prErr.Message != "Host is not allowed." {
		t.Fatalf("disallowed host: got (%+v, %v)", prErr, err)
	}

	// Env source is never cached; CLI source is cached for 5m.
	var envCalls, cliCalls atomic.Int32
	envVal := ""
	cliVal := "ghp_cli_v1"
	cfg := HostConfig{
		Host: "github.com",
		CredentialSources: []HostCredentialSource{
			func(context.Context, string) (string, *PullRequestError, error) {
				envCalls.Add(1)
				return envVal, nil, nil
			},
			func(context.Context, string) (string, *PullRequestError, error) {
				cliCalls.Add(1)
				return cliVal, nil, nil
			},
		},
		CredentialSourceKinds: []CredentialSource{CredentialSourceEnv, CredentialSourceCLI},
	}

	cred, fromCache, prErr, err := cm.resolve(context.Background(), cfg)
	if err != nil || prErr != nil || fromCache || cred.token != "ghp_cli_v1" || cred.source != CredentialSourceCLI {
		t.Fatalf("first resolve: cred=%+v fromCache=%v prErr=%v err=%v", cred, fromCache, prErr, err)
	}
	if envCalls.Load() != 1 || cliCalls.Load() != 1 {
		t.Fatalf("calls = %d/%d, want 1/1", envCalls.Load(), cliCalls.Load())
	}

	// Second call hits CLI cache, still invokes env source because env is uncached.
	cred, fromCache, prErr, err = cm.resolve(context.Background(), cfg)
	if err != nil || prErr != nil || !fromCache || cred.token != "ghp_cli_v1" {
		t.Fatalf("second resolve: cred=%+v fromCache=%v prErr=%v err=%v", cred, fromCache, prErr, err)
	}
	if envCalls.Load() != 2 || cliCalls.Load() != 1 {
		t.Fatalf("calls = %d/%d, want 2/1", envCalls.Load(), cliCalls.Load())
	}

	// capTTL must NOT shorten a valid, non-rejected cached token!
	cm.capTTL("github.com", 15*time.Second)
	clk.Advance(30 * time.Second)
	cred, fromCache, _, _ = cm.resolve(context.Background(), cfg)
	if !fromCache || cliCalls.Load() != 1 {
		t.Fatalf("capTTL unexpectedly shortened non-rejected token: fromCache=%v cliCalls=%d", fromCache, cliCalls.Load())
	}

	// Once marked rejected, capTTL MUST shorten its remaining TTL to 15s.
	rejectedFPs["github.com|"+cred.fingerprint] = true
	cm.capTTL("github.com", 15*time.Second)
	clk.Advance(16 * time.Second)
	cliVal = "ghp_cli_v2"
	cred, fromCache, _, _ = cm.resolve(context.Background(), cfg)
	if fromCache || cred.token != "ghp_cli_v2" || cliCalls.Load() != 2 {
		t.Fatalf("expected re-resolve after capTTL expiry: cred=%+v fromCache=%v cliCalls=%d", cred, fromCache, cliCalls.Load())
	}

	// Invalidate forces immediate re-fetch.
	cm.invalidate("GitHub.COM")
	cliVal = ""
	_, fromCache, prErr, err = cm.resolve(context.Background(), cfg)
	if err != nil || fromCache || prErr == nil || prErr.Code != ErrorCodeNotSignedIn || prErr.Message != "Not signed in to github.com." || prErr.Remedy != AuthRemedyRunGHAuthLogin {
		t.Fatalf("empty resolve: fromCache=%v prErr=%+v err=%v", fromCache, prErr, err)
	}
	// Empty CLI result is cached for 15s; next resolve reports anyFromCache=true.
	_, fromCache, prErr, err = cm.resolve(context.Background(), cfg)
	if err != nil || !fromCache || prErr == nil || prErr.Code != ErrorCodeNotSignedIn {
		t.Fatalf("cached empty resolve: fromCache=%v prErr=%+v err=%v", fromCache, prErr, err)
	}

	// Singleflight with first caller canceling does not cancel underlying fetch for second caller.
	cm.invalidate("github.com")
	started := make(chan struct{})
	release := make(chan struct{})
	var sfCalls atomic.Int32
	sfCfg := HostConfig{
		Host: "github.com",
		CredentialSources: []HostCredentialSource{
			func(ctx context.Context, _ string) (string, *PullRequestError, error) {
				sfCalls.Add(1)
				close(started)
				<-release
				if ctx.Err() != nil {
					return "", nil, ctx.Err()
				}
				return "ghp_sf_shared", nil, nil
			},
		},
		CredentialSourceKinds: []CredentialSource{CredentialSourceCLI},
	}

	ctx1, cancel1 := context.WithCancel(context.Background())
	errCh1 := make(chan error, 1)
	go func() {
		_, _, _, e := cm.resolve(ctx1, sfCfg)
		errCh1 <- e
	}()
	<-started

	resCh2 := make(chan resolvedCredential, 1)
	go func() {
		c, _, _, _ := cm.resolve(context.Background(), sfCfg)
		resCh2 <- c
	}()
	// Give goroutine 2 a moment to join singleflight.
	time.Sleep(25 * time.Millisecond)
	cancel1()
	if e := <-errCh1; !errors.Is(e, context.Canceled) {
		t.Fatalf("caller 1 expected context.Canceled, got %v", e)
	}
	close(release)
	c2 := <-resCh2
	if c2.token != "ghp_sf_shared" || sfCalls.Load() != 1 {
		t.Fatalf("caller 2 got %+v with sfCalls=%d", c2, sfCalls.Load())
	}
}

func TestDriverEndToEndTLSServer(t *testing.T) {
	snapshotHostConfigs(t)

	var seenAuth, seenUA, seenCT, seenAccept string
	var reqCount atomic.Int32
	srv := httptest.NewTLSServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		reqCount.Add(1)
		seenAuth = r.Header.Get("Authorization")
		seenUA = r.Header.Get("User-Agent")
		seenCT = r.Header.Get("Content-Type")
		seenAccept = r.Header.Get("Accept")

		var payload RequestPayload
		if err := json.NewDecoder(r.Body).Decode(&payload); err != nil {
			http.Error(w, err.Error(), http.StatusBadRequest)
			return
		}
		if r.URL.Path == "/redirect" {
			http.Redirect(w, r, "https://other.example/graphql", http.StatusFound)
			return
		}
		if r.URL.Path == "/oversize" {
			w.WriteHeader(http.StatusOK)
			_, _ = w.Write(make([]byte, ghgraphqlMaxResponseBytes+10))
			return
		}
		w.Header().Set("Content-Type", "application/json")
		resp := `{
			"data": {
				"pr0": {"pullRequest": {
					"title": "Add feature",
					"url": "https://github.com/Octo/Repo/pull/1",
					"state": "OPEN",
					"isDraft": true,
					"headRefName": "feat",
					"baseRefName": "main",
					"body": "hello\r\nworld",
					"author": {"login": "octocat"}
				}},
				"pr1": {"pullRequest": {
					"title": "Merged PR",
					"url": "https://evil.example/hijack",
					"state": "MERGED",
					"isDraft": false,
					"headRefName": "fix",
					"baseRefName": "main",
					"body": "done",
					"author": {"login": "alice"}
				}},
				"pr2": null
			},
			"errors": [
				{"type": "NOT_FOUND", "path": ["pr2"], "message": "Could not resolve to a Repository"}
			]
		}`
		_, _ = io.WriteString(w, resp)
	}))
	defer srv.Close()

	RegisterHostConfig(HostConfig{
		Host:            "github.com",
		GraphQLEndpoint: srv.URL + "/graphql",
		Transport:       srv.Client().Transport,
		CredentialSources: []HostCredentialSource{
			func(context.Context, string) (string, *PullRequestError, error) {
				return "ghp_valid_token", nil, nil
			},
		},
		CredentialSourceKinds: []CredentialSource{CredentialSourceEnv},
	})
	// Ensure depot.code.corp.goog is NOT registered to test ErrorCodeUnsupported.
	hostConfigsMu.Lock()
	delete(hostConfigs, "depot.code.corp.goog")
	hostConfigsMu.Unlock()

	clk := newFakeClock(time.Date(2026, 5, 1, 12, 0, 0, 0, time.UTC))
	d := newTestDriver(clk, doHostGraphQLHTTP)

	refs := []PullRequestRef{
		{Host: "github.com", Owner: "Octo", Repo: "Repo", Number: 1},
		{Host: "GITHUB.COM", Owner: "octo", Repo: "repo", Number: 1}, // duplicate with different case
		{Host: "github.com", Owner: "Octo", Repo: "Repo", Number: 2},
		{Host: "github.com", Owner: "Octo", Repo: "MissingRepo", Number: 3},
		{Host: "depot.code.corp.goog", Owner: "team", Repo: "proj", Number: 4},
		{Host: "evil.com", Owner: "x", Repo: "y", Number: 5},
	}

	got, err := d.fetchPullRequests(context.Background(), refs)
	if err != nil {
		t.Fatalf("fetchPullRequests error: %v", err)
	}
	if len(got) != len(refs) {
		t.Fatalf("len(got) = %d, want %d", len(got), len(refs))
	}
	if reqCount.Load() != 1 {
		t.Fatalf("expected 1 batched GraphQL request, got %d", reqCount.Load())
	}
	if seenAuth != "Bearer ghp_valid_token" || seenUA != "jetski-language-server" ||
		seenCT != "application/json" || seenAccept != "application/json" {
		t.Fatalf("unexpected headers: auth=%q ua=%q ct=%q accept=%q", seenAuth, seenUA, seenCT, seenAccept)
	}

	// Ref 0 & 1 deduplicated, preserving original case per slot.
	if got[0].Error != nil || got[0].State != PullRequestStateDraft || got[0].AuthorLogin != "octocat" || got[0].Body != "hello\nworld" || got[0].Ref.Owner != "Octo" {
		t.Fatalf("unexpected got[0]: %+v", got[0])
	}
	if got[1].Error != nil || got[1].State != PullRequestStateDraft || got[1].Ref.Owner != "octo" || got[1].Ref.Repo != "repo" {
		t.Fatalf("unexpected got[1]: %+v", got[1])
	}
	// Ref 2 had evil URL -> sanitized to canonical URL.
	if got[2].Error != nil || got[2].State != PullRequestStateMerged || got[2].URL != "https://github.com/Octo/Repo/pull/2" {
		t.Fatalf("unexpected got[2]: %+v", got[2])
	}
	// Ref 3 had null repo -> NotFound + RepositoryNotFound.
	if got[3].Error == nil || got[3].Error.Code != ErrorCodeNotFound || !got[3].Error.RepositoryNotFound {
		t.Fatalf("unexpected got[3]: %+v", got[3])
	}
	// Ref 4 unregistered allowlisted host -> Unsupported.
	if got[4].Error == nil || got[4].Error.Code != ErrorCodeUnsupported || got[4].Error.Message != "GitHub host depot.code.corp.goog is not supported in this build." {
		t.Fatalf("unexpected got[4]: %+v", got[4])
	}
	// Ref 5 non-allowlisted host -> HostNotAllowed.
	if got[5].Error == nil || got[5].Error.Code != ErrorCodeHostNotAllowed {
		t.Fatalf("unexpected got[5]: %+v", got[5])
	}

	// Verify 25-ref truncation.
	many := make([]PullRequestRef, 30)
	for i := range many {
		many[i] = PullRequestRef{Host: "github.com", Owner: "Octo", Repo: "Repo", Number: 1}
	}
	truncGot, err := d.fetchPullRequests(context.Background(), many)
	if err != nil || len(truncGot) != 25 {
		t.Fatalf("truncation: len=%d err=%v, want 25 nil", len(truncGot), err)
	}
	// All 25 hit PR cache -> still 1 HTTP request!
	if reqCount.Load() != 1 {
		t.Fatalf("expected cache hit on truncated batch, reqCount=%d", reqCount.Load())
	}

	// Redirect must NOT be followed.
	RegisterHostConfig(HostConfig{
		Host:            "github.com",
		GraphQLEndpoint: srv.URL + "/redirect",
		Transport:       srv.Client().Transport,
		CredentialSources: []HostCredentialSource{
			func(context.Context, string) (string, *PullRequestError, error) { return "ghp_redir", nil, nil },
		},
		CredentialSourceKinds: []CredentialSource{CredentialSourceEnv},
	})
	redirGot, err := d.fetchPullRequests(context.Background(), []PullRequestRef{{Host: "github.com", Owner: "a", Repo: "b", Number: 9}})
	if err != nil || len(redirGot) != 1 || redirGot[0].Error == nil || redirGot[0].Error.Message != "Unexpected redirect from github.com GraphQL endpoint." {
		t.Fatalf("redirect test: got %+v err=%v", redirGot, err)
	}

	// Oversized response rejected by PostGraphQL.
	RegisterHostConfig(HostConfig{
		Host:            "github.com",
		GraphQLEndpoint: srv.URL + "/oversize",
		Transport:       srv.Client().Transport,
		CredentialSources: []HostCredentialSource{
			func(context.Context, string) (string, *PullRequestError, error) { return "ghp_oversize", nil, nil },
		},
		CredentialSourceKinds: []CredentialSource{CredentialSourceEnv},
	})
	overGot, err := d.fetchPullRequests(context.Background(), []PullRequestRef{{Host: "github.com", Owner: "a", Repo: "b", Number: 10}})
	if err != nil || len(overGot) != 1 || overGot[0].Error == nil || overGot[0].Error.Message != "GraphQL response from github.com exceeded maximum size." {
		t.Fatalf("oversize test: got %+v err=%v", overGot, err)
	}
}

func TestDriverAuth401RetryForbiddenAndRejectedAuth(t *testing.T) {
	snapshotHostConfigs(t)

	clk := newFakeClock(time.Date(2026, 5, 1, 12, 0, 0, 0, time.UTC))
	var cliTok atomic.Value
	cliTok.Store("ghp_stale")
	var envTok atomic.Value
	envTok.Store("")

	RegisterHostConfig(HostConfig{
		Host:            "github.com",
		GraphQLEndpoint: "https://api.github.com/graphql",
		CredentialSources: []HostCredentialSource{
			func(context.Context, string) (string, *PullRequestError, error) {
				return envTok.Load().(string), nil, nil
			},
			func(context.Context, string) (string, *PullRequestError, error) {
				return cliTok.Load().(string), nil, nil
			},
		},
		CredentialSourceKinds: []CredentialSource{CredentialSourceEnv, CredentialSourceCLI},
		NotSignedInRemedy:     AuthRemedyRunGHAuthLogin,
		AuthRejectedMessage:   "GitHub authentication failed for github.com. Update GH_TOKEN or run 'gh auth login'.",
	})

	var calls []string
	d := newTestDriver(clk, func(_ context.Context, _ HostConfig, token string, _ []byte) (int, http.Header, []byte, error) {
		calls = append(calls, token)
		switch token {
		case "ghp_stale":
			return http.StatusUnauthorized, http.Header{}, nil, nil
		case "ghp_fresh":
			return http.StatusOK, http.Header{}, []byte(`{"data":{"pr0":{"pullRequest":{"title":"OK","url":"https://github.com/o/r/pull/1","state":"OPEN","isDraft":false,"headRefName":"h","baseRefName":"b","body":""}}}}`), nil
		case "ghp_forbidden":
			return http.StatusForbidden, http.Header{}, []byte(`{"message":"Resource not accessible"}`), nil
		default:
			return http.StatusUnauthorized, http.Header{}, nil, nil
		}
	})

	// Prime credential cache with ghp_stale, then make it return ghp_fresh on refresh.
	cfg, _ := lookupHostConfig("github.com")
	_, fromCache, _, _ := d.creds.resolve(context.Background(), cfg)
	if fromCache {
		t.Fatalf("expected uncached initial resolve")
	}
	cliTok.Store("ghp_fresh")

	// Fetch uses cached ghp_stale -> 401 -> invalidates -> resolves ghp_fresh -> succeeds!
	res, err := d.fetchPullRequests(context.Background(), []PullRequestRef{{Host: "github.com", Owner: "o", Repo: "r", Number: 1}})
	if err != nil || len(res) != 1 || res[0].Error != nil || res[0].Title != "OK" {
		t.Fatalf("401 refresh retry failed: res=%+v err=%v", res, err)
	}
	if len(calls) != 2 || calls[0] != "ghp_stale" || calls[1] != "ghp_fresh" {
		t.Fatalf("unexpected HTTP token sequence: %v", calls)
	}

	// Now present the previously rejected ghp_stale via ENV -> short-circuits with FixGHToken remedy and NO HTTP call!
	calls = nil
	envTok.Store("ghp_stale")
	res, err = d.fetchPullRequests(context.Background(), []PullRequestRef{{Host: "github.com", Owner: "o", Repo: "r", Number: 2}})
	if err != nil || len(res) != 1 || res[0].Error == nil || res[0].Error.Code != ErrorCodeNotSignedIn || res[0].Error.Remedy != AuthRemedyFixGHToken {
		t.Fatalf("expected source-adjusted rejected auth error (FixGHToken), got %+v err=%v", res, err)
	}
	if len(calls) != 0 {
		t.Fatalf("expected 0 HTTP calls for already-rejected token, got %v", calls)
	}

	// HTTP 403 non-rate-limited -> ErrorCodeFailed, records rejected auth, NOT stored in PR cache.
	envTok.Store("ghp_forbidden")
	res, err = d.fetchPullRequests(context.Background(), []PullRequestRef{{Host: "github.com", Owner: "o", Repo: "r", Number: 3}})
	if err != nil || len(res) != 1 || res[0].Error == nil || res[0].Error.Code != ErrorCodeFailed ||
		res[0].Error.Message != "Access to github.com was forbidden; check your GitHub token scopes." ||
		res[0].Error.Remedy != AuthRemedyFixGHToken {
		t.Fatalf("unexpected 403 result: %+v err=%v", res, err)
	}
	if len(d.prCache) != 1 { // only PR #1 from ghp_fresh should be cached
		t.Fatalf("403 forbidden error should not be stored in prCache, got len=%d", len(d.prCache))
	}

	// Rejected auth 2048 eviction bound.
	for i := 0; i < maxRejectedAuthEntries+10; i++ {
		d.recordRejectedAuth("github.com", fmt.Sprintf("fp_%d", i), &PullRequestError{Code: ErrorCodeNotSignedIn, Message: "bad"})
	}
	if len(d.rejectedAuth) > maxRejectedAuthEntries {
		t.Fatalf("rejectedAuth exceeded max entries: %d", len(d.rejectedAuth))
	}
}

func TestDriverRateLimitAndBackoff(t *testing.T) {
	snapshotHostConfigs(t)

	clk := newFakeClock(time.Date(2026, 5, 1, 12, 0, 0, 0, time.UTC))
	RegisterHostConfig(HostConfig{
		Host:            "github.com",
		GraphQLEndpoint: "https://api.github.com/graphql",
		CredentialSources: []HostCredentialSource{
			func(context.Context, string) (string, *PullRequestError, error) { return "ghp_rl", nil, nil },
		},
		CredentialSourceKinds: []CredentialSource{CredentialSourceEnv},
	})

	var httpCalls atomic.Int32
	mode := "429"
	d := newTestDriver(clk, func(_ context.Context, _ HostConfig, _ string, _ []byte) (int, http.Header, []byte, error) {
		httpCalls.Add(1)
		switch mode {
		case "429":
			h := http.Header{}
			h.Set("Retry-After", "45")
			return http.StatusTooManyRequests, h, nil, nil
		case "403_rl":
			h := http.Header{}
			h.Set("X-RateLimit-Remaining", "0")
			h.Set("X-RateLimit-Reset", fmt.Sprintf("%d", clk.Now().Add(20*time.Second).Unix()))
			return http.StatusForbidden, h, []byte(`{"message":"API rate limit exceeded"}`), nil
		case "gql_rl":
			return http.StatusOK, http.Header{}, []byte(`{"data":null,"errors":[{"type":"RATE_LIMITED","message":"slow down"}]}`), nil
		default:
			return http.StatusOK, http.Header{}, []byte(`{"data":{"pr0":{"pullRequest":{"title":"Recovered","url":"https://github.com/o/r/pull/1","state":"OPEN"}}}}`), nil
		}
	})

	// 1. 429 triggers 45s backoff.
	ref := []PullRequestRef{{Host: "github.com", Owner: "o", Repo: "r", Number: 1}}
	res, err := d.fetchPullRequests(context.Background(), ref)
	if err != nil || res[0].Error == nil || res[0].Error.Code != ErrorCodeRateLimited || res[0].Error.RetryAfterSeconds != 45 ||
		res[0].Error.Message != "GitHub API rate limit exceeded on github.com; retry in 45s." {
		t.Fatalf("429 result: %+v err=%v", res[0].Error, err)
	}

	// 2. Active backoff short-circuits without HTTP call.
	clk.Advance(10 * time.Second)
	res, err = d.fetchPullRequests(context.Background(), ref)
	if err != nil || res[0].Error == nil || res[0].Error.Code != ErrorCodeRateLimited || res[0].Error.RetryAfterSeconds != 35 ||
		res[0].Error.Message != "GitHub API rate limit active for github.com; retry in 35s." {
		t.Fatalf("active backoff result: %+v err=%v", res[0].Error, err)
	}
	if httpCalls.Load() != 1 {
		t.Fatalf("expected active backoff to skip HTTP, calls=%d", httpCalls.Load())
	}

	// 3. Advance past backoff -> 403 with X-RateLimit-Remaining: 0 treated as rate limit.
	clk.Advance(36 * time.Second)
	mode = "403_rl"
	res, err = d.fetchPullRequests(context.Background(), ref)
	if err != nil || res[0].Error == nil || res[0].Error.Code != ErrorCodeRateLimited || res[0].Error.RetryAfterSeconds != 20 {
		t.Fatalf("403 rate limit result: %+v err=%v", res[0].Error, err)
	}

	// 4. Advance past backoff -> GraphQL top-level RATE_LIMITED triggers 60s backoff.
	clk.Advance(21 * time.Second)
	mode = "gql_rl"
	res, err = d.fetchPullRequests(context.Background(), ref)
	if err != nil || res[0].Error == nil || res[0].Error.Code != ErrorCodeRateLimited || res[0].Error.RetryAfterSeconds != 60 {
		t.Fatalf("gql rate limit result: %+v err=%v", res[0].Error, err)
	}

	// 5. Clamping & monotonic max in recordBackoff.
	errClampLow := d.recordBackoff("github.com", "fp_clamp", 100*time.Millisecond)
	if errClampLow.RetryAfterSeconds != 1 {
		t.Fatalf("min clamp = %d, want 1", errClampLow.RetryAfterSeconds)
	}
	errClampHigh := d.recordBackoff("github.com", "fp_clamp", 2*time.Hour)
	if errClampHigh.RetryAfterSeconds != 900 {
		t.Fatalf("max clamp = %d, want 900", errClampHigh.RetryAfterSeconds)
	}
	// Recording shorter wait retains existing 900s deadline.
	errShorter := d.recordBackoff("github.com", "fp_clamp", 5*time.Second)
	if errShorter.RetryAfterSeconds != 900 {
		t.Fatalf("monotonic backoff = %d, want 900", errShorter.RetryAfterSeconds)
	}
}

func TestDriverPRCacheTTLsAndEviction(t *testing.T) {
	clk := newFakeClock(time.Date(2026, 5, 1, 12, 0, 0, 0, time.UTC))
	d := newTestDriver(clk, nil)

	if got := prCacheTTL(PullRequestStatus{State: PullRequestStateOpen}); got != 60*time.Second {
		t.Fatalf("open TTL = %v", got)
	}
	if got := prCacheTTL(PullRequestStatus{State: PullRequestStateDraft}); got != 60*time.Second {
		t.Fatalf("draft TTL = %v", got)
	}
	if got := prCacheTTL(PullRequestStatus{State: PullRequestStateMerged}); got != 10*time.Minute {
		t.Fatalf("merged TTL = %v", got)
	}
	if got := prCacheTTL(PullRequestStatus{State: PullRequestStateClosed}); got != 10*time.Minute {
		t.Fatalf("closed TTL = %v", got)
	}
	if got := prCacheTTL(PullRequestStatus{Error: &PullRequestError{Code: ErrorCodeNotFound}}); got != 30*time.Second {
		t.Fatalf("notfound TTL = %v", got)
	}
	if got := prCacheTTL(PullRequestStatus{Error: &PullRequestError{Code: ErrorCodeFailed}}); got != 15*time.Second {
		t.Fatalf("failed TTL = %v", got)
	}
	if got := prCacheTTL(PullRequestStatus{Error: &PullRequestError{Code: ErrorCodeRateLimited}}); got != 0 {
		t.Fatalf("ratelimited TTL = %v, want 0", got)
	}

	// Fill cache to 2048 with earliest expiry on #0, verify #0 is evicted when adding #2048.
	for i := 0; i < maxPRCacheEntries; i++ {
		ref := PullRequestRef{Host: "github.com", Owner: "o", Repo: "r", Number: int32(i + 1)}
		ttl := time.Duration(i+10) * time.Second
		d.storePRCache("fp1", PullRequestStatus{Ref: ref, State: PullRequestStateOpen}, ttl)
	}
	d.storePRCache("fp1", PullRequestStatus{
		Ref:   PullRequestRef{Host: "github.com", Owner: "o", Repo: "r", Number: 9999},
		State: PullRequestStateMerged,
	}, 10*time.Minute)

	if len(d.prCache) != maxPRCacheEntries {
		t.Fatalf("cache len = %d, want %d", len(d.prCache), maxPRCacheEntries)
	}
	out := make(map[PullRequestRef]PullRequestStatus)
	misses := d.collectPRCacheHits("fp1", []PullRequestRef{
		{Host: "github.com", Owner: "o", Repo: "r", Number: 1},
		{Host: "github.com", Owner: "o", Repo: "r", Number: 9999},
	}, out)
	if len(misses) != 1 || misses[0].Number != 1 {
		t.Fatalf("expected earliest entry #1 evicted and #9999 present, misses=%+v", misses)
	}
}

func TestDriverSingleGraphQLCallAndBuildSingleflightKey(t *testing.T) {
	clk := newFakeClock(time.Date(2026, 5, 1, 12, 0, 0, 0, time.UTC))
	d := newTestDriver(clk, func(_ context.Context, _ HostConfig, _ string, _ []byte) (int, http.Header, []byte, error) {
		return 0, nil, nil, errors.New("dial tcp: refused")
	})
	cfg := HostConfig{Host: "github.com", GraphQLEndpoint: "https://api.github.com/graphql"}

	// Transport error.
	_, _, _, prErr := d.doSingleGraphQLCall(context.Background(), cfg, "tok", []byte(`{}`))
	if prErr == nil || prErr.Code != ErrorCodeFailed || prErr.Message != "Failed to reach github.com GraphQL API." {
		t.Fatalf("transport err: got %+v", prErr)
	}

	// Wrapped PullRequestError passes through via errors.As.
	wantPRErr := &PullRequestError{Code: ErrorCodeHostNotAllowed, Message: "Host is not allowed."}
	d.httpDo = func(context.Context, HostConfig, string, []byte) (int, http.Header, []byte, error) {
		return 0, nil, nil, fmt.Errorf("wrap: %w", wantPRErr)
	}
	_, _, _, prErr = d.doSingleGraphQLCall(context.Background(), cfg, "tok", []byte(`{}`))
	if prErr == nil || prErr.Code != ErrorCodeHostNotAllowed {
		t.Fatalf("wrapped prErr: got %+v", prErr)
	}

	// Context timeout inside httpDo -> "Timed out querying %s."
	d.httpDo = func(ctx context.Context, _ HostConfig, _ string, _ []byte) (int, http.Header, []byte, error) {
		<-ctx.Done()
		return 0, nil, nil, ctx.Err()
	}
	shortCtx, cancel := context.WithTimeout(context.Background(), 20*time.Millisecond)
	defer cancel()
	_, _, _, prErr = d.doSingleGraphQLCall(shortCtx, cfg, "tok", []byte(`{}`))
	if prErr == nil || prErr.Message != "Timed out querying github.com." {
		t.Fatalf("query timeout: got %+v", prErr)
	}

	// Saturated semaphore -> "Timed out waiting to query %s."
	for i := 0; i < cap(d.sem); i++ {
		d.sem <- struct{}{}
	}
	semCtx, semCancel := context.WithTimeout(context.Background(), 20*time.Millisecond)
	defer semCancel()
	_, _, _, prErr = d.doSingleGraphQLCall(semCtx, cfg, "tok", []byte(`{}`))
	for i := 0; i < cap(d.sem); i++ {
		<-d.sem
	}
	if prErr == nil || prErr.Message != "Timed out waiting to query github.com." {
		t.Fatalf("semaphore timeout: got %+v", prErr)
	}

	// HTTP 500 formatting.
	d.httpDo = func(context.Context, HostConfig, string, []byte) (int, http.Header, []byte, error) {
		return http.StatusInternalServerError, http.Header{}, nil, nil
	}
	_, _, prErr = d.doAuthenticatedGraphQL(context.Background(), cfg, resolvedCredential{token: "t", fingerprint: "fp"}, false, []byte(`{}`))
	if prErr == nil || prErr.Code != ErrorCodeFailed || prErr.Message != "GitHub API on github.com returned HTTP 500." {
		t.Fatalf("http 500: got %+v", prErr)
	}

	// Singleflight key is deterministic and order/case-independent.
	k1 := buildPRSingleflightKey("GitHub.com", "fp123", []PullRequestRef{
		{Host: "github.com", Owner: "B", Repo: "r2", Number: 10},
		{Host: "github.com", Owner: "a", Repo: "r1", Number: 2},
		{Host: "github.com", Owner: "A", Repo: "R1", Number: 1},
	})
	k2 := buildPRSingleflightKey("github.com", "fp123", []PullRequestRef{
		{Host: "github.com", Owner: "a", Repo: "r1", Number: 1},
		{Host: "github.com", Owner: "b", Repo: "R2", Number: 10},
		{Host: "github.com", Owner: "a", Repo: "r1", Number: 2},
	})
	wantKey := "github.com|fp123|a/r1#1|a/r1#2|b/r2#10"
	if k1 != wantKey || k2 != wantKey {
		t.Fatalf("keys mismatch: k1=%q k2=%q want=%q", k1, k2, wantKey)
	}
}

func TestFetchPullRequestsExportedMultiHostAndEdgeBranches(t *testing.T) {
	snapshotHostConfigs(t)
	origDriver := defaultDriver
	t.Cleanup(func() { defaultDriver = origDriver })

	clk := newFakeClock(time.Date(2026, 5, 1, 12, 0, 0, 0, time.UTC))
	var hostHits sync.Map
	defaultDriver = newTestDriver(clk, func(_ context.Context, cfg HostConfig, token string, _ []byte) (int, http.Header, []byte, error) {
		hostHits.Store(cfg.Host, token)
		if cfg.Host == "depot.code.corp.goog" {
			// Alias-level GraphQL RATE_LIMITED error.
			return http.StatusOK, http.Header{}, []byte(`{"data":{"pr0":null},"errors":[{"type":"RATE_LIMITED","message":"rate limit","path":["pr0"]}]}`), nil
		}
		return http.StatusOK, http.Header{}, []byte(`{"data":{"pr0":{"pullRequest":{"title":"Public PR","url":"https://github.com/o/r/pull/7","state":"CLOSED"}}}}`), nil
	})

	RegisterHostConfig(HostConfig{
		Host:            "github.com",
		GraphQLEndpoint: "https://api.github.com/graphql",
		CredentialSources: []HostCredentialSource{
			func(context.Context, string) (string, *PullRequestError, error) { return "tok_pub", nil, nil },
		},
		CredentialSourceKinds: []CredentialSource{CredentialSourceEnv},
	})
	RegisterHostConfig(HostConfig{
		Host:            "depot.code.corp.goog",
		GraphQLEndpoint: "https://depot.code.corp.goog/graphql",
		CredentialSources: []HostCredentialSource{
			func(context.Context, string) (string, *PullRequestError, error) { return "tok_corp", nil, nil },
		},
		CredentialSourceKinds: []CredentialSource{CredentialSourceEnv},
	})

	// Empty slice returns nil, nil.
	if got, err := FetchPullRequests(context.Background(), nil); got != nil || err != nil {
		t.Fatalf("empty refs: got (%v, %v), want nil, nil", got, err)
	}

	// Canceled ctx returns ctx.Err().
	cctx, cancel := context.WithCancel(context.Background())
	cancel()
	if _, err := FetchPullRequests(cctx, []PullRequestRef{{Host: "github.com", Owner: "o", Repo: "r", Number: 1}}); !errors.Is(err, context.Canceled) {
		t.Fatalf("canceled ctx: got %v, want context.Canceled", err)
	}

	// Concurrent multi-host fetch through exported FetchPullRequests.
	got, err := FetchPullRequests(context.Background(), []PullRequestRef{
		{Host: "github.com", Owner: "o", Repo: "r", Number: 7},
		{Host: "depot.code.corp.goog", Owner: "c", Repo: "p", Number: 8},
	})
	if err != nil || len(got) != 2 {
		t.Fatalf("multi-host fetch: got=%+v err=%v", got, err)
	}
	if got[0].Error != nil || got[0].State != PullRequestStateClosed || got[0].Title != "Public PR" {
		t.Fatalf("github.com slot: %+v", got[0])
	}
	if got[1].Error == nil || got[1].Error.Code != ErrorCodeRateLimited || got[1].Error.RetryAfterSeconds != 60 {
		t.Fatalf("depot alias rate limit slot: %+v", got[1])
	}
	if v, _ := hostHits.Load("github.com"); v != "tok_pub" {
		t.Fatalf("github.com token = %v", v)
	}
	if v, _ := hostHits.Load("depot.code.corp.goog"); v != "tok_corp" {
		t.Fatalf("depot token = %v", v)
	}

	// 401 refresh resolves to a DIFFERENT token that was ALREADY rejected -> short-circuits without 2nd HTTP call.
	d := newTestDriver(clk, func(_ context.Context, _ HostConfig, _ string, _ []byte) (int, http.Header, []byte, error) {
		return http.StatusUnauthorized, http.Header{}, nil, nil
	})
	badFP := tokenFingerprint("github.com", "tok_already_bad")
	d.recordRejectedAuth("github.com", badFP, &PullRequestError{Code: ErrorCodeNotSignedIn, Message: "rejected"})
	tokSeq := 0
	cfg := HostConfig{
		Host:            "github.com",
		GraphQLEndpoint: "https://api.github.com/graphql",
		CredentialSources: []HostCredentialSource{
			func(context.Context, string) (string, *PullRequestError, error) {
				tokSeq++
				if tokSeq == 1 {
					return "tok_first_401", nil, nil
				}
				return "tok_already_bad", nil, nil
			},
		},
		CredentialSourceKinds: []CredentialSource{CredentialSourceCLI},
	}
	cred, _, _, _ := d.creds.resolve(context.Background(), cfg)
	var calls int
	d.httpDo = func(_ context.Context, _ HostConfig, _ string, _ []byte) (int, http.Header, []byte, error) {
		calls++
		return http.StatusUnauthorized, http.Header{}, nil, nil
	}
	_, usedCred, prErr := d.doAuthenticatedGraphQL(context.Background(), cfg, cred, true, []byte(`{}`))
	if calls != 1 || usedCred.token != "tok_already_bad" || prErr == nil || prErr.Code != ErrorCodeNotSignedIn || prErr.Remedy != AuthRemedyRunGHAuthLogin {
		t.Fatalf("already-rejected refresh: calls=%d usedCred=%+v prErr=%+v", calls, usedCred, prErr)
	}
}

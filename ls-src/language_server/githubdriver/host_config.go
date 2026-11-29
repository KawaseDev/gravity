package githubdriver

import (
	"context"
	"errors"
	"fmt"
	"net"
	"net/http"
	"net/url"
	"os"
	"strings"
	"sync"
	"time"
)

// CredentialSource classifies how a host credential was obtained.
// Mirrors githubdriver.CredentialSource (@0x149d201d0, int).
type CredentialSource int

const (
	CredentialSourceUnknown CredentialSource = 0
	CredentialSourceEnv     CredentialSource = 1
	CredentialSourceCLI     CredentialSource = 2
)

// HostCredentialSource resolves a bearer token for a normalized GitHub host.
// Mirrors githubdriver.HostCredentialSource (@0x149f41b90).
type HostCredentialSource func(ctx context.Context, host string) (string, *PullRequestError, error)

// HostConfig configures GraphQL transport and credential resolution for an allowlisted host.
// Mirrors githubdriver.HostConfig (@0x14a7e9718, size=136).
type HostConfig struct {
	Host                  string
	GraphQLEndpoint       string
	Transport             http.RoundTripper
	CredentialSources     []HostCredentialSource
	CredentialSourceKinds []CredentialSource
	NotSignedInRemedy     AuthRemedy
	NotSignedInMessage    string
	AuthRejectedMessage   string
}

func (c HostConfig) sourceKind(idx int) CredentialSource {
	if idx >= 0 && idx < len(c.CredentialSourceKinds) {
		return c.CredentialSourceKinds[idx]
	}
	return CredentialSourceUnknown
}

const (
	githubComHost          = "github.com"
	depotCodeCorpGoogHost  = "depot.code.corp.goog"
	githubComGraphQLEndpnt = "https://api.github.com/graphql"
	graphQLUserAgent       = "jetski-language-server"
)

var (
	// hostConfigsMu guards hostConfigs (@0x14c8d87f0).
	hostConfigsMu sync.RWMutex
	// hostConfigs stores registered allowlisted host configs (@0x14c867fe8).
	hostConfigs map[string]HostConfig
	// defaultHTTPTransport is the fallback RoundTripper for GraphQL calls (@0x14c867ff0).
	defaultHTTPTransport *http.Transport
	// defaultDriver is the package-level driver used by FetchPullRequests (@0x14c867fe0).
	defaultDriver *driver
)

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.init @0x1438a34e0 pclntab_size=544 conf=high
func init() {
	hostConfigs = make(map[string]HostConfig)
	defaultHTTPTransport = newDefaultHTTPTransport()
	defaultDriver = newDriver()
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.init.0 @0x1438adf20 pclntab_size=416 conf=high
func init() {
	RegisterHostConfig(HostConfig{
		Host:            githubComHost,
		GraphQLEndpoint: githubComGraphQLEndpnt,
		CredentialSources: []HostCredentialSource{
			githubComEnvTokenSource,
			githubComCLITokenSource,
		},
		CredentialSourceKinds: []CredentialSource{
			CredentialSourceEnv,
			CredentialSourceCLI,
		},
		NotSignedInRemedy:   AuthRemedyRunGHAuthLogin,
		NotSignedInMessage:  "Not signed in to github.com. Set GH_TOKEN or run 'gh auth login'.",
		AuthRejectedMessage: "GitHub authentication failed for github.com. Update GH_TOKEN or run 'gh auth login'.",
	})
}

func isAllowedHost(host string) bool {
	switch ghgraphqlNormalizeHost(host) {
	case githubComHost, depotCodeCorpGoogHost:
		return true
	default:
		return false
	}
}

func defaultNotSignedInRemedy(cfg HostConfig) AuthRemedy {
	if cfg.NotSignedInRemedy != AuthRemedyUnspecified {
		return cfg.NotSignedInRemedy
	}
	if ghgraphqlNormalizeHost(cfg.Host) == githubComHost {
		return AuthRemedyRunGHAuthLogin
	}
	return AuthRemedyUnspecified
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.newDefaultHTTPTransport @0x1438ad1c0 pclntab_size=480 conf=high
func newDefaultHTTPTransport() *http.Transport {
	var tr *http.Transport
	if base, ok := http.DefaultTransport.(*http.Transport); ok && base != nil {
		tr = base.Clone()
	} else {
		tr = &http.Transport{
			Proxy: http.ProxyFromEnvironment,
		}
	}
	dialer := &net.Dialer{
		Timeout:   10 * time.Second,
		KeepAlive: 30 * time.Second,
	}
	tr.DialContext = dialer.DialContext
	tr.TLSHandshakeTimeout = 10 * time.Second
	tr.ResponseHeaderTimeout = 15 * time.Second
	return tr
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.RegisterHostConfig @0x1438ad3a0 pclntab_size=928 conf=high
func RegisterHostConfig(cfg HostConfig) {
	host := ghgraphqlNormalizeHost(cfg.Host)
	if !isAllowedHost(host) {
		panic(fmt.Sprintf("githubdriver: cannot register non-allowlisted host %q", cfg.Host))
	}
	if !isValidGraphQLEndpoint(cfg.GraphQLEndpoint) {
		panic(fmt.Sprintf("githubdriver: invalid https GraphQL endpoint %q for host %q", cfg.GraphQLEndpoint, host))
	}
	cfg.Host = host
	sourcesCopy := make([]HostCredentialSource, len(cfg.CredentialSources))
	copy(sourcesCopy, cfg.CredentialSources)
	cfg.CredentialSources = sourcesCopy
	if len(cfg.CredentialSourceKinds) == len(cfg.CredentialSources) && len(cfg.CredentialSources) > 0 {
		kindsCopy := make([]CredentialSource, len(cfg.CredentialSourceKinds))
		copy(kindsCopy, cfg.CredentialSourceKinds)
		cfg.CredentialSourceKinds = kindsCopy
	} else {
		cfg.CredentialSourceKinds = nil
	}
	hostConfigsMu.Lock()
	hostConfigs[host] = cfg
	hostConfigsMu.Unlock()
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.authFailureRemedy @0x1438ad740 pclntab_size=224 conf=high
func authFailureRemedy(cfg HostConfig, source CredentialSource) AuthRemedy {
	if ghgraphqlNormalizeHost(cfg.Host) != githubComHost {
		return cfg.NotSignedInRemedy
	}
	switch source {
	case CredentialSourceEnv:
		return AuthRemedyFixGHToken
	case CredentialSourceCLI:
		return AuthRemedyRunGHAuthLogin
	default:
		return defaultNotSignedInRemedy(cfg)
	}
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.lookupHostConfig @0x1438ad820 pclntab_size=672 conf=high
func lookupHostConfig(host string) (HostConfig, bool) {
	normHost := ghgraphqlNormalizeHost(host)
	hostConfigsMu.RLock()
	cfg, ok := hostConfigs[normHost]
	hostConfigsMu.RUnlock()
	return cfg, ok
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.isValidGraphQLEndpoint @0x1438adac0 pclntab_size=160 conf=high
func isValidGraphQLEndpoint(raw string) bool {
	u, err := url.Parse(raw)
	if err != nil {
		return false
	}
	return u.Scheme == "https" && u.Hostname() != "" && u.User == nil
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.doHostGraphQLHTTP @0x1438adb60 pclntab_size=960 conf=high
func doHostGraphQLHTTP(ctx context.Context, cfg HostConfig, token string, payload []byte) (int, http.Header, []byte, error) {
	if !isAllowedHost(cfg.Host) {
		return 0, nil, nil, &PullRequestError{
			Code:    ErrorCodeHostNotAllowed,
			Message: "Host is not allowed.",
		}
	}
	if !isValidGraphQLEndpoint(cfg.GraphQLEndpoint) {
		return 0, nil, nil, &PullRequestError{
			Code:    ErrorCodeFailed,
			Message: fmt.Sprintf("Invalid GraphQL endpoint configured for %s.", cfg.Host),
		}
	}
	transport := cfg.Transport
	if transport == nil {
		transport = defaultHTTPTransport
	}
	return ghgraphqlPostGraphQL(ctx, graphQLPostRequest{
		Host:      cfg.Host,
		Endpoint:  cfg.GraphQLEndpoint,
		Token:     token,
		UserAgent: graphQLUserAgent,
		Transport: transport,
	}, payload)
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.githubComEnvTokenSource @0x1438ae0c0 pclntab_size=224 conf=high
func githubComEnvTokenSource(_ context.Context, host string) (string, *PullRequestError, error) {
	if ghgraphqlNormalizeHost(host) != githubComHost {
		return "", nil, nil
	}
	if token := strings.TrimSpace(os.Getenv("GH_TOKEN")); token != "" {
		return token, nil, nil
	}
	return strings.TrimSpace(os.Getenv("GITHUB_TOKEN")), nil, nil
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.githubComCLITokenSource @0x1438ae1a0 pclntab_size=480 conf=high
func githubComCLITokenSource(ctx context.Context, host string) (string, *PullRequestError, error) {
	if ghgraphqlNormalizeHost(host) != githubComHost {
		return "", nil, nil
	}
	token, err := runGHAuthToken(ctx, []string{"auth", "token", "--hostname", githubComHost}, nil)
	if err != nil {
		if ctx.Err() == nil && errors.Is(err, context.DeadlineExceeded) {
			return "", &PullRequestError{
				Code:    ErrorCodeFailed,
				Message: "Timed out running 'gh auth token' for github.com.",
			}, nil
		}
		return "", nil, err
	}
	return token, nil, nil
}

// orig: google3/third_party/jetski/language_server/githubdriver/githubdriver.validateRef @0x1438ae380 pclntab_size=1088 conf=high
func validateRef(ref PullRequestRef) (PullRequestRef, *PullRequestError) {
	normalized := PullRequestRef{
		Host:   ghgraphqlNormalizeHost(ref.Host),
		Owner:  strings.TrimSpace(ref.Owner),
		Repo:   strings.TrimSpace(ref.Repo),
		Number: ref.Number,
	}
	if !isAllowedHost(normalized.Host) {
		return normalized, &PullRequestError{
			Code:    ErrorCodeHostNotAllowed,
			Message: "Host is not allowed; only github.com and depot.code.corp.goog are supported.",
		}
	}
	if !ghgraphqlIsValidIdentifier(normalized.Owner) || !ghgraphqlIsValidIdentifier(normalized.Repo) {
		return normalized, &PullRequestError{
			Code:    ErrorCodeFailed,
			Message: "Invalid GitHub repository owner or name.",
		}
	}
	if normalized.Number <= 0 {
		return normalized, &PullRequestError{
			Code:    ErrorCodeFailed,
			Message: "Invalid pull request number; must be a positive integer.",
		}
	}
	return normalized, nil
}

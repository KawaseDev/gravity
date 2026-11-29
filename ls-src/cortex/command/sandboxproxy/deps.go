// Package sandboxproxy implements the M3.f plugin OAuth2, multi-account,
// credential-store, identity-probing, remote-credential sync, and CLI
// environment injection subsystem of the Antigravity sandbox proxy.
//
// Restored from google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.
// Out of scope per M3.f: CEL policy enforcer (*celEnforcer, lazyMap), HTTP MITM
// proxy server (*Server, New), and audit logger (*AuditLogger, *ScopedAuditLogger).
package sandboxproxy

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"fmt"
	"net/http"
	"os"
	"slices"
	"sort"
	"strings"
	"sync"
	"time"

	"golang.org/x/oauth2"
	"golang.org/x/oauth2/github"
	"golang.org/x/oauth2/google"
	"golang.org/x/sync/singleflight"

	"lsrestored/cortex/utils/authstore"
	netboxpb "lsrestored/gen/third_party/jetski/project_pb/netbox_config_go_proto"
)

// OAuth2Provider identifies the OAuth2 endpoint preset for a plugin.
// Original type @0x149d1da70 (string, size=16).
type OAuth2Provider string

const (
	OAuth2ProviderGoogle OAuth2Provider = "google"
	OAuth2ProviderGitHub OAuth2Provider = "github"
	OAuth2ProviderCustom OAuth2Provider = "custom"
)

// UI abstracts browser opening for interactive OAuth2 flows.
// Original type @0x149ee0400.
type UI interface {
	OpenBrowser(url string) error
}

// AuthConfig injects stored credentials for a plugin into an outgoing HTTP request.
// Original type @0x149ee0330.
type AuthConfig interface {
	Inject(req *http.Request, key string, store authstore.Store, ui UI) error
}

// HeaderAuthConfig injects a secret into an arbitrary HTTP header with an optional prefix.
// Original type @0x14a3022b0 (size=32).
type HeaderAuthConfig struct {
	Header      string
	ValuePrefix string
}

// BasicAuthConfig injects HTTP Basic authentication credentials stored as "user:pass".
// Original type @0x149e005f0 (size=0).
type BasicAuthConfig struct{}

// OAuth2Config describes an OAuth2 credential provider for a plugin.
// Original type @0x14a8bef28 (size=128).
type OAuth2Config struct {
	Provider      OAuth2Provider
	ClientID      string
	ClientSecret  string
	Scopes        []string
	AuthURL       string
	TokenURL      string
	Interactive   bool
	ExpectedEmail string
}

// oauth2ConfigMock is the subset of *oauth2.Config used by OAuth2 flows,
// permitting test substitution via newOAuth2Config.
// Original type @0x149fb0970.
type oauth2ConfigMock interface {
	AuthCodeURL(state string, opts ...oauth2.AuthCodeOption) string
	Exchange(ctx context.Context, code string, opts ...oauth2.AuthCodeOption) (*oauth2.Token, error)
	TokenSource(ctx context.Context, t *oauth2.Token) oauth2.TokenSource
}

// Account represents a signed-in plugin account stored in an authstore.Store.
// Original type @0x14a681d58 (size=88).
type Account struct {
	ID         string
	Alias      string
	Identity   string
	Label      string
	StorageKey string
	Default    bool
}

// AuthRule pairs a credential configuration with its host/path/CLI matching metadata.
// Original type @0x14a8d17e8 (size=224).
type AuthRule struct {
	Name          string
	StorageKey    string
	Host          string
	Path          string
	Config        AuthConfig
	Delivery      string
	Env           map[string]string
	ImplicitAllow bool
	CLIs          []string
	Identity      *netboxpb.IdentityProbeConfig
	Optional      bool
	BasicUser     string

	legacy      []legacyCredential
	usingLegacy bool
	legacyHosts []string
}

// RemoteCredential identifies a remote-managed credential slot.
// Original type @0x14a14cbc0 (size=32).
type RemoteCredential struct {
	PluginID string
	Account  string
}

// RemoteCredentialSource supplies OAuth2 access tokens managed by a remote plugin service.
// Original type @0x149ee0398.
type RemoteCredentialSource interface {
	AccessToken(ctx context.Context, cred RemoteCredential, forceRefresh bool) (*oauth2.Token, error)
}

// SignInOption configures StartOAuthSignIn.
type SignInOption func(*signInOptions)

// signInOptions holds options applied by SignInOption functions.
// Original type size=16.
type signInOptions struct {
	expectedEmail string
}

// WithExpectedEmail sets the email address expected (e.g. as login_hint) for the sign-in flow.
// Folded artifact: WithExpectedEmail.func1 @0x141474bc0 (pclntab_size=96).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.WithExpectedEmail @inlined pclntab_size=0 conf=high
func WithExpectedEmail(email string) SignInOption {
	return func(o *signInOptions) {
		o.expectedEmail = strings.TrimSpace(email)
	}
}

// Sentinel errors laid out contiguously in .data at 0x14c755570..0x14c7555d0.
var (
	// ErrAccountNotFound is returned when an account ID does not exist in the store.
	// Original global @0x14c755570.
	// UNCERTAIN(exported sentinel variable name was stripped; error text is exact)
	ErrAccountNotFound = errors.New("no signed-in account with this ID")

	// ErrInvalidAccountLabel is returned when an account label violates length or character rules.
	// Original global @0x14c755580.
	// UNCERTAIN(exported sentinel variable name was stripped; error text is exact)
	ErrInvalidAccountLabel = errors.New("invalid account label")

	// ErrAccountHintNoMatch is matched via errors.Is by accountHintNoMatchError.
	// Original global @0x14c755590.
	// UNCERTAIN(exported sentinel variable name was stripped; error text is exact)
	ErrAccountHintNoMatch = errors.New("account hint matched no signed-in account")

	// ErrNotSignedIn is returned when no credential/account is signed in for a provider.
	// Original global @0x14c7555a0.
	// UNCERTAIN(exported sentinel variable name was stripped; error text is exact)
	ErrNotSignedIn = errors.New("no signed-in account")

	// errSignInLinkExpired is sent on a pendingSignIn.done channel when the sign-in link expires.
	// Original global @0x14c7555b0.
	errSignInLinkExpired = errors.New("sign-in link expired")

	// errSignInLinkInvalid is returned when completing an unknown or expired OAuth state.
	// Original global @0x14c7555c0.
	errSignInLinkInvalid = errors.New("this sign-in link is no longer valid")

	// ErrRemoteUnavailable indicates a transient remote credential server failure.
	// Original global @0x14c7555d0.
	// UNCERTAIN(exported sentinel variable name was stripped; error text is exact and matches language_server/remote_plugin)
	ErrRemoteUnavailable = errors.New("the server is temporarily unavailable")
)

const (
	defaultNeedsAuthCacheTTL = 20 * time.Minute
	pasteRedirectURL         = "https://antigravity.google/oauth-callback"
)

// Package-level globals initialized at package load time (0x14c7510f8..0x14c751110 and caches).
var (
	// markNeedsAuthGlobal records a needs-auth entry in the persistent cache.
	// Folded artifact: init.func1 @0x141472020 (pclntab_size=352).
	// Original global @0x14c7510f8.
	markNeedsAuthGlobal = func(key, reason, credHash string) {
		c := newDefaultNeedsAuthCache()
		c.Mark(key, reason, credHash)
	}

	// newOAuth2Config constructs the oauth2ConfigMock used by OAuth2 flows.
	// Folded artifact: init.func2 @0x141472180 (pclntab_size=832).
	// Original global @0x14c751100.
	newOAuth2Config = func(c OAuth2Config, redirectURL string) oauth2ConfigMock {
		return &oauth2.Config{
			ClientID:     c.ClientID,
			ClientSecret: c.ClientSecret,
			Scopes:       c.Scopes,
			Endpoint:     c.endpoint(),
			RedirectURL:  redirectURL,
		}
	}

	// defaultSignInBroker coordinates interactive loopback and paste OAuth2 sign-in flows.
	// Original global @0x14c751108 / backing struct @0x14c883e08.
	defaultSignInBroker = &signInBroker{}

	// clearNeedsAuthGlobal clears a needs-auth entry from the persistent cache.
	// Folded artifact: init.func3 @0x1414724c0 (pclntab_size=256).
	// Original global @0x14c751110.
	clearNeedsAuthGlobal = func(key string) {
		c := newDefaultNeedsAuthCache()
		c.Clear(key)
	}

	// tokenSourceCache caches *cachedTokenEntry keyed by userScopedKey(store, key).
	tokenSourceCache sync.Map

	// refreshGroup deduplicates concurrent forceRefresh operations per scoped key.
	refreshGroup singleflight.Group

	remoteCredMu     sync.RWMutex
	remoteCredSource RemoteCredentialSource
)

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.init @0x141444460 pclntab_size=384 conf=high
func init() {
	defaultSignInBroker.loopback.Port = os.Getenv("AGY_PLUGIN_AUTH_CALLBACK_PORT")
	// Note: AuditLogPath and AuditLogVerbose flags declared in the original init()
	// belong to AuditLogger (OUT-per-M3.f) and are intentionally omitted here.
}

func newDefaultNeedsAuthCache() *needsAuthCache {
	c := &needsAuthCache{
		path:    defaultNeedsAuthCachePath(),
		ttl:     defaultNeedsAuthCacheTTL,
		entries: make(map[string]needsAuthEntry),
	}
	c.load()
	return c
}

// endpoint returns the oauth2.Endpoint for this OAuth2Config.
// Inlined in original binary (listed in OAuth2Config method table).
func (c OAuth2Config) endpoint() oauth2.Endpoint {
	switch c.Provider {
	case OAuth2ProviderGoogle:
		return google.Endpoint
	case OAuth2ProviderGitHub:
		return github.Endpoint
	case OAuth2ProviderCustom:
		return oauth2.Endpoint{
			AuthURL:  c.AuthURL,
			TokenURL: c.TokenURL,
		}
	default:
		return oauth2.Endpoint{}
	}
}

// oauth2Config constructs an oauth2ConfigMock via the replaceable newOAuth2Config hook.
// Inlined in original binary (listed in OAuth2Config method table).
func (c OAuth2Config) oauth2Config(redirectURL string) oauth2ConfigMock {
	return newOAuth2Config(c, redirectURL)
}

// credentialKey derives the stable base storage key for a NetboxAuth entry.
// Inlined from google3/third_party/jetski/cortex/command/sandboxproxy/credentialkey/credentialkey.Key @0x1411de320 (pclntab_size=1856)
// and credentialkey.canonicalHosts @0x1411debc0 (pclntab_size=928) to stay within the single assigned package directory.
func credentialKey(auth *netboxpb.NetboxAuth) string {
	var hosts []string
	if auth != nil {
		for _, r := range auth.GetRules() {
			h := strings.ToLower(strings.TrimSpace(r.GetHost()))
			if h != "" {
				hosts = append(hosts, h)
			}
		}
	}
	slices.Sort(hosts)
	hosts = slices.Compact(hosts)

	var kind string
	var parts []string
	switch {
	case auth.GetOauth2() != nil:
		o := auth.GetOauth2()
		scopes := slices.Clone(o.GetScopes())
		slices.Sort(scopes)
		kind = "oauth2"
		parts = []string{
			o.GetProvider().String(),
			o.GetClientId(),
			o.GetAuthUrl(),
			o.GetTokenUrl(),
			strings.Join(scopes, " "),
		}
	case auth.GetHeaderAuth() != nil:
		h := auth.GetHeaderAuth()
		kind = "apikey"
		parts = []string{
			strings.ToLower(h.GetHeader()),
			h.GetValuePrefix(),
		}
	case auth.GetTokenAuth() != nil:
		kind = "apikey"
		parts = []string{"authorization", "Bearer "}
	case auth.GetBasicAuth() != nil:
		kind = "basic"
	default:
		kind = "unknown"
	}

	payload := kind + "\n" + strings.Join(parts, "\n") + "\n" + strings.Join(hosts, ",")
	sum := sha256.Sum256([]byte(payload))
	return fmt.Sprintf("%s:%s", kind, hex.EncodeToString(sum[:])[:16])
}

// authRulesFromConfig extracts the sorted AuthRule slice from a NetboxConfig.
// Mirrors the auth-extraction portion of convertRuleEnforcerConfig @0x14146c140
// (the CEL allow/deny rule compilation half of convertRuleEnforcerConfig is OUT-per-M3.f).
func authRulesFromConfig(cfg *netboxpb.NetboxConfig) []AuthRule {
	if cfg == nil {
		return nil
	}
	authMap := cfg.GetAuth()
	if len(authMap) == 0 {
		return nil
	}

	names := make([]string, 0, len(authMap))
	for name := range authMap {
		names = append(names, name)
	}
	sort.Strings(names)

	envMode := true
	switch cfg.GetSecretStorage().(type) {
	case *netboxpb.NetboxConfig_KeychainStorage, *netboxpb.NetboxConfig_InMemoryStorage:
		envMode = false
	}

	var out []AuthRule
	for _, name := range names {
		auth := authMap[name]
		ac := convertAuthConfig(auth)
		if ac == nil {
			continue
		}

		var storageKey string
		var legacy []legacyCredential
		if envMode {
			storageKey = name
		} else {
			storageKey = credentialKey(auth)
			legacy = legacyCredentials(auth)
		}

		rules := auth.GetRules()
		if len(rules) == 0 {
			out = append(out, AuthRule{
				Name:       name,
				StorageKey: storageKey,
				Config:     ac,
				Delivery:   auth.GetDelivery(),
				Env:        auth.GetEnv(),
				CLIs:       auth.GetClis(),
				Optional:   auth.GetOptional(),
				legacy:     legacy,
			})
			continue
		}

		basicUsers := auth.GetBasicAuthUsers()
		for _, r := range rules {
			ar := AuthRule{
				Name:          name,
				StorageKey:    storageKey,
				Host:          r.GetHost(),
				Path:          r.GetPath(),
				Config:        ac,
				Delivery:      auth.GetDelivery(),
				Env:           auth.GetEnv(),
				ImplicitAllow: auth.GetImplicitAllow(),
				CLIs:          auth.GetClis(),
				Identity:      auth.GetIdentity(),
				Optional:      auth.GetOptional(),
				legacy:        legacy,
			}
			if user, ok := basicUsers[r.GetHost()]; ok {
				ar.BasicUser = user
				ar.Delivery = ""
				ar.Env = nil
			}
			out = append(out, ar)
		}
	}
	return out
}

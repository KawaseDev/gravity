package sandboxproxy

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"slices"
	"strings"
	"sync"
	"time"

	"golang.org/x/oauth2"

	"lsrestored/cortex/utils/authstore"
	"lsrestored/cortex/utils/mcp/oauth"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	netboxpb "lsrestored/gen/third_party/jetski/project_pb/netbox_config_go_proto"
	"lsrestored/internal/shim/log"
)

const signInFlowTTL = 10 * time.Minute

// signInBroker manages pending loopback and paste OAuth2 sign-in flows.
// Original type @0x14a56f710 (size=104).
type signInBroker struct {
	loopback   oauth.LoopbackServer
	mu         sync.Mutex
	pending    map[string]*pendingSignIn
	byKey      map[string]*pendingSignIn
	paste      map[string]*pendingPaste
	lastErrors map[string]string
}

// pendingSignIn tracks an in-flight loopback OAuth2 authorization flow.
// Original type @0x14a8e4370 (size=232).
type pendingSignIn struct {
	state         string
	verifier      string
	url           string
	base          string
	accountID     string
	key           string
	dedupeKey     string
	conf          oauth2ConfigMock
	store         authstore.Store
	expires       time.Time
	identity      *netboxpb.IdentityProbeConfig
	done          chan error
	claimed       bool
	expectedEmail string
	legacyKeys    []string
}

// pendingPaste tracks a pending manual copy-paste OAuth2 code flow.
// Original type @0x14a443188 (size=56).
type pendingPaste struct {
	verifier string
	conf     oauth2ConfigMock
	expires  time.Time
}

// Folded artifact: (*signInBroker).lastErrorFor.deferwrap1 @0x141473620 (pclntab_size=64).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*signInBroker).lastErrorFor @0x14145d200 pclntab_size=352 conf=high
func (b *signInBroker) lastErrorFor(base string, store authstore.Store) string {
	scopedBase := userScopedKey(store, base)
	b.mu.Lock()
	defer b.mu.Unlock()
	return b.lastErrors[scopedBase]
}

// Folded artifact: (*signInBroker).clearLastError.deferwrap1 @0x141473660 (pclntab_size=64).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*signInBroker).clearLastError @0x14145d360 pclntab_size=288 conf=high
func (b *signInBroker) clearLastError(base string, store authstore.Store) {
	scopedBase := userScopedKey(store, base)
	b.mu.Lock()
	defer b.mu.Unlock()
	delete(b.lastErrors, scopedBase)
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.StartOAuthSignIn @0x14145d480 pclntab_size=1408 conf=high
func StartOAuthSignIn(auth *netboxpb.NetboxAuth, accountID string, mode lspb.PluginAuthSignInMode, opts ...SignInOption) (authURL, resolvedAccountID string, done <-chan error, err error) {
	oauthCfg, ok := convertAuthConfig(auth).(OAuth2Config)
	if !ok {
		return "", "", nil, fmt.Errorf("provider does not use OAuth; sign in by pasting the secret instead")
	}
	var o signInOptions
	for _, fn := range opts {
		if fn != nil {
			fn(&o)
		}
	}
	if o.expectedEmail != "" {
		oauthCfg.ExpectedEmail = o.expectedEmail
	}
	store, err := authstore.NewPluginAuthStore()
	if err != nil {
		return "", "", nil, err
	}
	pinned, err := authstore.PinnedScope(store)
	if err != nil {
		return "", "", nil, err
	}
	base := credentialKey(auth)
	if accountID == "" {
		accountID = defaultAccountID(base, pinned)
	}
	if accountID == "" {
		accountID = newAccountID(base, pinned)
	}
	if mode == lspb.PluginAuthSignInMode_PLUGIN_AUTH_SIGN_IN_MODE_PASTE {
		u, err := defaultSignInBroker.beginPaste(base+"@"+accountID, oauthCfg, pinned)
		if err != nil {
			return "", "", nil, err
		}
		return u, accountID, nil, nil
	}
	u, ch, err := defaultSignInBroker.begin(base, accountID, oauthCfg, auth.GetIdentity(), legacyStorageKeys(auth), pinned)
	if err != nil {
		return "", "", nil, err
	}
	return u, accountID, ch, nil
}

// Folded artifact: (*signInBroker).pendingBases.deferwrap1 @0x1414736a0 (pclntab_size=64).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*signInBroker).pendingBases @0x14145da00 pclntab_size=512 conf=high
func (b *signInBroker) pendingBases(store authstore.Store) map[string]bool {
	b.mu.Lock()
	defer b.mu.Unlock()

	b.sweepLocked()
	out := make(map[string]bool)
	for _, p := range b.pending {
		if userScopedKey(p.store, p.base) == userScopedKey(store, p.base) {
			out[p.base] = true
		}
	}
	return out
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.newPKCEFlow @0x14145dc00 pclntab_size=1472 conf=high
func newPKCEFlow(c OAuth2Config, redirectURL, expectedEmail string) (state, verifier, authURL string, conf oauth2ConfigMock, err error) {
	state = rand.Text()
	var buf [32]byte
	if _, err := rand.Read(buf[:]); err != nil {
		return "", "", "", nil, fmt.Errorf("failed to generate code verifier: %w", err)
	}
	verifier = base64.RawURLEncoding.EncodeToString(buf[:])
	sum := sha256.Sum256([]byte(verifier))
	challenge := base64.RawURLEncoding.EncodeToString(sum[:])

	conf = newOAuth2Config(c, redirectURL)
	opts := []oauth2.AuthCodeOption{
		oauth2.AccessTypeOffline,
		oauth2.SetAuthURLParam("prompt", "consent"),
		oauth2.SetAuthURLParam("code_challenge", challenge),
		oauth2.SetAuthURLParam("code_challenge_method", "S256"),
	}
	if expectedEmail != "" && c.IsGoogle() {
		opts = append(opts, oauth2.SetAuthURLParam("login_hint", expectedEmail))
	}
	authURL = conf.AuthCodeURL(state, opts...)
	return state, verifier, authURL, conf, nil
}

func appendUniqueNonEmpty(dst []string, items ...string) []string {
	for _, s := range items {
		if s == "" || slices.Contains(dst, s) {
			continue
		}
		dst = append(dst, s)
	}
	return dst
}

// Folded artifacts:
//   - (*signInBroker).begin.func1 @0x141473740 (pclntab_size=128)
//   - (*signInBroker).begin.func2 @0x1414736e0 (pclntab_size=96)
//   - (*signInBroker).begin.deferwrap1 @0x1414737c0 (pclntab_size=64)
//
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*signInBroker).begin @0x14145e1c0 pclntab_size=7040 conf=high
func (b *signInBroker) begin(base, accountID string, cfg OAuth2Config, identity *netboxpb.IdentityProbeConfig, legacyKeys []string, store authstore.Store) (string, <-chan error, error) {
	key := base + "@" + accountID
	pinned, err := authstore.PinnedScope(store)
	if err != nil {
		return "", nil, err
	}
	dedupeKey := userScopedKey(pinned, key)
	if cfg.endpoint().AuthURL == "" {
		return "", nil, fmt.Errorf("unsupported OAuth provider: %q", cfg.Provider)
	}
	scopedBase := userScopedKey(pinned, base)

	b.mu.Lock()
	defer b.mu.Unlock()

	b.sweepLocked()
	delete(b.lastErrors, scopedBase)

	expectedEmail := strings.TrimSpace(cfg.ExpectedEmail)
	if existing, ok := b.byKey[dedupeKey]; ok {
		if strings.EqualFold(existing.expectedEmail, expectedEmail) {
			existing.legacyKeys = appendUniqueNonEmpty(existing.legacyKeys, legacyKeys...)
			return existing.url, existing.done, nil
		}
		if expectedEmail == "" && existing.expectedEmail != "" {
			existing.legacyKeys = appendUniqueNonEmpty(existing.legacyKeys, legacyKeys...)
			return existing.url, existing.done, nil
		}
		if existing.expectedEmail == "" && expectedEmail != "" {
			existing.legacyKeys = appendUniqueNonEmpty(existing.legacyKeys, legacyKeys...)
			var merged []string
			merged = appendUniqueNonEmpty(merged, legacyKeys...)
			merged = appendUniqueNonEmpty(merged, existing.legacyKeys...)
			legacyKeys = merged
			delete(b.byKey, dedupeKey)
		} else {
			superseded := fmt.Errorf("sign-in flow superseded by new request")
			for st, p := range b.pending {
				if p.dedupeKey == dedupeKey && !p.claimed {
					delete(b.pending, st)
					select {
					case p.done <- superseded:
					default:
					}
				}
			}
			delete(b.byKey, dedupeKey)
		}
	}

	redirectURL, err := b.loopback.CallbackURL()
	if err != nil {
		return "", nil, err
	}
	state, verifier, authURL, conf, err := newPKCEFlow(cfg, redirectURL, expectedEmail)
	if err != nil {
		return "", nil, err
	}

	expires := time.Now().Add(signInFlowTTL)
	p := &pendingSignIn{
		state:         state,
		verifier:      verifier,
		url:           authURL,
		base:          base,
		accountID:     accountID,
		key:           key,
		dedupeKey:     dedupeKey,
		conf:          conf,
		store:         pinned,
		expires:       expires,
		identity:      identity,
		done:          make(chan error, 1),
		expectedEmail: expectedEmail,
		legacyKeys:    slices.Clone(legacyKeys),
	}
	if b.pending == nil {
		b.pending = make(map[string]*pendingSignIn)
		b.byKey = make(map[string]*pendingSignIn)
	}
	b.pending[state] = p
	b.byKey[dedupeKey] = p

	b.loopback.Add(state, &oauth.LoopbackFlow{
		Expires: expires,
		Complete: func(ctx context.Context, code string) error {
			return b.complete(ctx, p, code)
		},
		Done: func(err error) {
			b.finish(p, err)
		},
	})
	return p.url, p.done, nil
}

// Folded artifact: (*signInBroker).beginPaste.deferwrap1 @0x141473800 (pclntab_size=64).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*signInBroker).beginPaste @0x14145fd40 pclntab_size=1888 conf=high
func (b *signInBroker) beginPaste(key string, cfg OAuth2Config, store authstore.Store) (string, error) {
	if cfg.endpoint().AuthURL == "" {
		return "", fmt.Errorf("unsupported OAuth provider: %q", cfg.Provider)
	}
	expectedEmail := strings.TrimSpace(cfg.ExpectedEmail)
	_, verifier, authURL, conf, err := newPKCEFlow(cfg, pasteRedirectURL, expectedEmail)
	if err != nil {
		return "", err
	}
	base, _ := splitAccountKey(key)
	scopedBase := userScopedKey(store, base)
	scopedKey := userScopedKey(store, key)

	b.mu.Lock()
	defer b.mu.Unlock()

	b.sweepLocked()
	delete(b.lastErrors, scopedBase)
	if b.paste == nil {
		b.paste = make(map[string]*pendingPaste)
	}
	b.paste[scopedKey] = &pendingPaste{
		verifier: verifier,
		conf:     conf,
		expires:  time.Now().Add(signInFlowTTL),
	}
	return authURL, nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*signInBroker).completePaste @0x1414604a0 pclntab_size=1504 conf=high
func (b *signInBroker) completePaste(ctx context.Context, key, code string, store authstore.Store) error {
	code = strings.TrimSpace(code)
	if code == "" {
		return fmt.Errorf("authorization code is required")
	}
	scopedKey := userScopedKey(store, key)

	b.mu.Lock()
	b.sweepLocked()
	entry, ok := b.paste[scopedKey]
	b.mu.Unlock()
	if !ok {
		return fmt.Errorf("no pending sign-in for %s; start sign-in again", key)
	}

	tok, err := entry.conf.Exchange(ctx, code, oauth2.SetAuthURLParam("code_verifier", entry.verifier))
	if err != nil {
		return fmt.Errorf("OAuth token exchange failed: %w", err)
	}
	data, err := json.Marshal(tok)
	if err != nil {
		return fmt.Errorf("failed to marshal OAuth token: %w", err)
	}

	b.mu.Lock()
	if b.paste[scopedKey] == entry {
		delete(b.paste, scopedKey)
	}
	b.mu.Unlock()

	deleteCachedTokenSource(key, store)
	return store.Set(key, string(data))
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*signInBroker).sweepLocked @0x141460a80 pclntab_size=608 conf=high
func (b *signInBroker) sweepLocked() {
	now := time.Now()
	for st, p := range b.pending {
		if !p.claimed && now.After(p.expires) {
			p.done <- errSignInLinkExpired
			delete(b.pending, st)
			if b.byKey[p.dedupeKey] == p {
				delete(b.byKey, p.dedupeKey)
			}
		}
	}
	for k, entry := range b.paste {
		if now.After(entry.expires) {
			delete(b.paste, k)
		}
	}
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*signInBroker).complete @0x141460ce0 pclntab_size=1728 conf=high
func (b *signInBroker) complete(ctx context.Context, p *pendingSignIn, code string) error {
	if !b.claim(p) {
		return errSignInLinkInvalid
	}
	tok, err := p.conf.Exchange(ctx, code, oauth2.SetAuthURLParam("code_verifier", p.verifier))
	if err != nil {
		return fmt.Errorf("OAuth token exchange failed: %w", err)
	}
	data, err := json.Marshal(tok)
	if err != nil {
		return fmt.Errorf("failed to marshal OAuth token: %w", err)
	}
	deleteCachedTokenSource(p.key, p.store)
	if err := p.store.Set(p.key, string(data)); err != nil {
		return fmt.Errorf("failed to store OAuth token: %w", err)
	}
	if err := storeIdentityWithBearer(p.identity, tok.AccessToken, p.key, p.store); err != nil {
		log.Warningf("Failed to fetch account identity after sign-in (display only): %v", err)
	}
	if _, err := commitAccount(p.base, p.accountID, p.store); err != nil {
		return fmt.Errorf("failed to register signed-in account: %w", err)
	}
	if err := retireLegacyKeys(p.legacyKeys, p.store); err != nil {
		log.Warningf("Failed to retire legacy credential slots for %s: %v", p.base, err)
	}
	return nil
}

// Folded artifact: (*signInBroker).claim.deferwrap1 @0x141473840 (pclntab_size=64).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*signInBroker).claim @0x1414613a0 pclntab_size=352 conf=high
func (b *signInBroker) claim(p *pendingSignIn) bool {
	b.mu.Lock()
	defer b.mu.Unlock()

	if b.pending[p.state] != p {
		return false
	}
	p.claimed = true
	if b.byKey[p.dedupeKey] == p {
		delete(b.byKey, p.dedupeKey)
	}
	return true
}

// Folded artifact: (*signInBroker).finish.deferwrap1 @0x141473880 (pclntab_size=64).
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.(*signInBroker).finish @0x141461500 pclntab_size=1312 conf=high
func (b *signInBroker) finish(p *pendingSignIn, err error) {
	scopedBase := userScopedKey(p.store, p.base)

	b.mu.Lock()
	defer b.mu.Unlock()

	if b.pending[p.state] != p {
		return
	}
	if err != nil {
		if b.lastErrors == nil {
			b.lastErrors = make(map[string]string)
		}
		b.lastErrors[scopedBase] = err.Error()
	} else {
		delete(b.lastErrors, scopedBase)
	}

	toFinish := []*pendingSignIn{p}
	for _, other := range b.pending {
		if other != p && other.dedupeKey == p.dedupeKey && !other.claimed {
			toFinish = append(toFinish, other)
		}
	}
	for _, q := range toFinish {
		delete(b.pending, q.state)
		if b.byKey[q.dedupeKey] == q {
			delete(b.byKey, q.dedupeKey)
		}
		select {
		case q.done <- err:
		default:
		}
	}
}

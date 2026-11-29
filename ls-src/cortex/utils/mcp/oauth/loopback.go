// Package oauth implements MCP OAuth 2.1 metadata discovery (RFC 9728 / RFC 8414 / OIDC),
// dynamic client registration (RFC 7591), scope selection, and a local loopback HTTP
// callback server for browser-based authorization code sign-in flows.
//
// Restored from google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.
package oauth

import (
	"context"
	"errors"
	"fmt"
	"net"
	"net/http"
	"net/url"
	"os"
	"sync"
	"syscall"
	"time"

	"lsrestored/internal/shim/log"
)

const (
	// wsaeaddrinuse is Windows Winsock WSAEADDRINUSE (10048). On Windows,
	// syscall.EADDRINUSE is a synthetic POSIX value (0x20000002) that Winsock
	// does not return, so both values are checked.
	wsaeaddrinuse = syscall.Errno(10048)

	callbackReadHeaderTimeout = 10 * time.Second
	callbackExchangeTimeout   = 30 * time.Second
)

// listenFunc is the listener constructor used by listenLoopback; overridden in tests.
// Matches package-level funcval global @0x14c7526d8 initialized to net.Listen.
var listenFunc = net.Listen

// LoopbackFlow tracks an in-flight browser OAuth authorization flow waiting for
// a redirect callback to LoopbackServer.
// Struct layout matches oauth.LoopbackFlow (size=56: Key +0x00, Expires +0x10,
// Complete +0x28, Done +0x30).
type LoopbackFlow struct {
	Key      string
	Expires  time.Time
	Complete func(context.Context, string) error
	Done     func(error)
}

// LoopbackServer manages a lazily-started loopback HTTP server serving /callback
// for pending OAuth authorization code flows keyed by OAuth state.
// Struct layout matches oauth.LoopbackServer (size=64: Port +0x00, mu +0x10,
// srv +0x18, served +0x20, url +0x28, flows +0x38).
type LoopbackServer struct {
	Port string

	mu     sync.Mutex
	srv    *http.Server
	served chan struct{}
	url    string
	flows  map[string]*LoopbackFlow
}

// orig: google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.isAddrInUse @0x1411da500 pclntab_size=128 conf=high
func isAddrInUse(err error) bool {
	return errors.Is(err, syscall.EADDRINUSE) || errors.Is(err, wsaeaddrinuse)
}

// orig: google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.listenLoopback @0x1411da580 pclntab_size=1408 conf=high
func listenLoopback(port string) (net.Listener, error) {
	ln, err := listenFunc("tcp", net.JoinHostPort("127.0.0.1", port))
	if err == nil {
		return ln, nil
	}
	if port != "0" && isAddrInUse(err) {
		return nil, err
	}
	ln, err6 := listenFunc("tcp", net.JoinHostPort("::1", port))
	if err6 != nil {
		return nil, errors.Join(err, err6)
	}
	log.Infof("OAuth callback listener fell back to IPv6 loopback %s: %v", ln.Addr(), err)
	return ln, nil
}

// CallbackURL starts the loopback callback HTTP server if not already running
// and returns its http://<addr>/callback redirect URI.
// Folded artifacts: CallbackURL.func1 @0x1411dd760 (288), CallbackURL.func1.deferwrap1 @0x1411dd880 (64),
// CallbackURL.deferwrap1 @0x1411dd8c0 (64), handleCallback-fm @0x1411de2c0 (96).
// orig: google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.(*LoopbackServer).CallbackURL @0x1411dab00 pclntab_size=1056 conf=high
func (s *LoopbackServer) CallbackURL() (string, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	if s.srv != nil {
		return s.url, nil
	}

	port := s.Port
	if port == "" {
		port = "0"
	}
	ln, err := listenLoopback(port)
	if err != nil {
		return "", fmt.Errorf("failed to start the OAuth callback listener: %w", err)
	}

	mux := http.NewServeMux()
	mux.HandleFunc("/callback", s.handleCallback)
	srv := &http.Server{
		Handler:           mux,
		ReadHeaderTimeout: callbackReadHeaderTimeout,
	}
	served := make(chan struct{})
	go func() {
		defer close(served)
		if err := srv.Serve(ln); !errors.Is(err, http.ErrServerClosed) {
			log.Errorf("OAuth callback server failed: %v", err)
		}
	}()

	s.srv = srv
	s.served = served
	s.url = fmt.Sprintf("http://%s/callback", ln.Addr())
	return s.url, nil
}

// Add registers a pending OAuth flow under state, sweeping expired flows and
// evicting any prior pending flows sharing the same non-empty Key.
// Folded artifacts: Add.deferwrap1 @0x1411dd900 (64).
// orig: google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.(*LoopbackServer).Add @0x1411daf20 pclntab_size=608 conf=high
func (s *LoopbackServer) Add(state string, flow *LoopbackFlow) {
	s.mu.Lock()
	defer s.mu.Unlock()

	s.sweepLocked()
	if s.flows == nil {
		s.flows = make(map[string]*LoopbackFlow)
	}
	if flow.Key != "" {
		for k, existing := range s.flows {
			if existing.Key == flow.Key {
				delete(s.flows, k)
			}
		}
	}
	s.flows[state] = flow
}

// Close shuts down the loopback HTTP server if running, waits for Serve to exit,
// and clears all pending flows.
// orig: google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.(*LoopbackServer).Close @0x1411db180 pclntab_size=288 conf=high
func (s *LoopbackServer) Close() error {
	s.mu.Lock()
	srv := s.srv
	served := s.served
	s.srv = nil
	s.served = nil
	s.url = ""
	s.flows = nil
	s.mu.Unlock()

	if srv == nil {
		return nil
	}
	err := srv.Close()
	<-served
	return err
}

// orig: google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.(*LoopbackServer).sweepLocked @0x1411db2a0 pclntab_size=288 conf=high
func (s *LoopbackServer) sweepLocked() {
	now := time.Now()
	for state, flow := range s.flows {
		if now.After(flow.Expires) {
			delete(s.flows, state)
		}
	}
}

// Folded artifacts: claim.deferwrap1 @0x1411dd940 (64).
// orig: google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.(*LoopbackServer).claim @0x1411db3c0 pclntab_size=352 conf=high
func (s *LoopbackServer) claim(state string) *LoopbackFlow {
	s.mu.Lock()
	defer s.mu.Unlock()

	s.sweepLocked()
	flow, ok := s.flows[state]
	if !ok {
		return nil
	}
	delete(s.flows, state)
	return flow
}

// orig: google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.(*LoopbackServer).handleCallback @0x1411db520 pclntab_size=448 conf=high
func (s *LoopbackServer) handleCallback(w http.ResponseWriter, r *http.Request) {
	q := r.URL.Query()
	flow := s.claim(q.Get("state"))
	if flow == nil {
		http.Error(w, "This sign-in link is no longer valid. Start the sign-in again.", http.StatusBadRequest)
		return
	}

	err := completeFlow(r.Context(), flow, q)
	if flow.Done != nil {
		flow.Done(err)
	}
	if err != nil {
		http.Error(w, "Sign-in failed: "+err.Error(), http.StatusBadRequest)
		return
	}
	http.Redirect(w, r, successURL(), http.StatusFound)
}

// orig: google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.completeFlow @0x1411db6e0 pclntab_size=608 conf=high
func completeFlow(ctx context.Context, flow *LoopbackFlow, q url.Values) error {
	code := q.Get("code")
	if code == "" {
		errMsg := q.Get("error")
		if errMsg == "" {
			errMsg = "no authorization code received"
		}
		return fmt.Errorf("OAuth error: %s", errMsg)
	}

	exchangeCtx, cancel := context.WithTimeout(context.WithoutCancel(ctx), callbackExchangeTimeout)
	defer cancel()
	return flow.Complete(exchangeCtx, code)
}

// orig: google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.successURL @0x1411db940 pclntab_size=128 conf=high
func successURL() string {
	app := os.Getenv("ANTIGRAVITY_AUTH_SUCCESS_APP")
	if app == "" {
		app = "antigravity"
	}
	return "https://antigravity.google/auth-success?app=" + url.QueryEscape(app)
}

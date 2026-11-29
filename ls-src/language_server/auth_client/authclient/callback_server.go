package authclient

import (
	"context"
	"crypto/subtle"
	"errors"
	"fmt"
	"net"
	"net/http"
	"net/url"
	"strings"
	"sync"
	"time"

	"golang.org/x/oauth2"

	"lsrestored/internal/shim/log"
)

// sendCallbackResult attempts a non-blocking send of res onto ch.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.sendCallbackResult @0x14320e2e0 pclntab_size=128 conf=high
func sendCallbackResult(ch chan<- callbackResult, res callbackResult) {
	select {
	case ch <- res:
	default:
	}
}

// listenLoopbackDualStackWith binds a localhost callback port on both IPv4 (127.0.0.1) and IPv6
// ([::1]) when possible, retrying up to 3 times on port collision and falling back to
// localhost:0 or IPv4-only if dual-stack is unavailable.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.listenLoopbackDualStackWith @0x14320e600 pclntab_size=1472 conf=high
func listenLoopbackDualStackWith(listen func(network, address string) (net.Listener, error)) ([]net.Listener, int, string, error) {
	const maxAttempts = 3
	for attempt := 0; attempt < maxAttempts; attempt++ {
		ln4, err4 := listen("tcp4", "127.0.0.1:0")
		if err4 != nil {
			lnFallback, errFallback := listen("tcp", "localhost:0")
			if errFallback != nil {
				return nil, 0, "", fmt.Errorf("failed to start local server: %w", errFallback)
			}
			port := lnFallback.Addr().(*net.TCPAddr).Port
			return []net.Listener{lnFallback}, port, "localhost_fallback", nil
		}

		port := ln4.Addr().(*net.TCPAddr).Port
		ln6, err6 := listen("tcp6", fmt.Sprintf("[::1]:%d", port))
		if err6 == nil {
			return []net.Listener{ln4, ln6}, port, "dual_stack", nil
		}

		if attempt == maxAttempts-1 {
			return []net.Listener{ln4}, port, "ipv4_only", nil
		}
		_ = ln4.Close()
	}
	return nil, 0, "", fmt.Errorf("failed to bind loopback listener")
}

// closeListeners closes every non-nil listener in listeners.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.closeListeners @0x14320ebc0 pclntab_size=128 conf=high
func closeListeners(listeners []net.Listener) {
	for _, ln := range listeners {
		if ln != nil {
			_ = ln.Close()
		}
	}
}

// newCallbackServer creates a short-lived loopback HTTP server with conservative header/read
// timeouts, keep-alives disabled, and connection tracking so shutdown never hangs on idle sockets.
// Folded method value: (*callbackServer).onConnState-fm @0x14322a720 (size 96).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.newCallbackServer @0x14320ec40 pclntab_size=384 conf=high
func newCallbackServer(handler http.Handler) *callbackServer {
	cs := &callbackServer{
		newConns: make(map[net.Conn]struct{}),
	}
	srv := &http.Server{
		Handler:           handler,
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       5 * time.Second,
		ConnState:         cs.onConnState,
	}
	srv.SetKeepAlivesEnabled(false)
	cs.server = srv
	return cs
}

// onConnState tracks StateNew connections so shutdown can close lingering pre-request sockets.
// Folded deferwrap: (*callbackServer).onConnState.deferwrap1 @0x143227be0 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*callbackServer).onConnState @0x14320edc0 pclntab_size=320 conf=high
func (s *callbackServer) onConnState(conn net.Conn, state http.ConnState) {
	s.mu.Lock()
	defer s.mu.Unlock()

	if state == http.StateNew {
		if s.closing {
			_ = conn.Close()
			return
		}
		s.newConns[conn] = struct{}{}
		return
	}
	delete(s.newConns, conn)
}

// shutdown marks the callback server closing, closes tracked StateNew connections, attempts a 2s
// graceful HTTP shutdown, and finally calls Close().
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*callbackServer).shutdown @0x14320ef00 pclntab_size=544 conf=high
func (s *callbackServer) shutdown() {
	s.mu.Lock()
	s.closing = true
	conns := make([]net.Conn, 0, len(s.newConns))
	for conn := range s.newConns {
		conns = append(conns, conn)
	}
	clear(s.newConns)
	s.mu.Unlock()

	for _, conn := range conns {
		_ = conn.Close()
	}

	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
	defer cancel()
	_ = s.server.Shutdown(ctx)
	_ = s.server.Close()
}

// serveCallbackListeners launches one Serve goroutine per listener.
// Folded closure: serveCallbackListeners.func1 @0x143227c20 (size 288).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.serveCallbackListeners @0x14320f120 pclntab_size=320 conf=high
func serveCallbackListeners(ctx context.Context, srv *http.Server, listeners []net.Listener) {
	for _, ln := range listeners {
		l := ln
		go func() {
			if err := srv.Serve(l); err != nil && !errors.Is(err, http.ErrServerClosed) {
				log.WarningContextf(ctx, "OAuth callback HTTP server error: %v", err)
			}
		}()
	}
}

// createAuthCallbackHandler constructs the loopback /auth/callback HTTP handler.
// Note: parent function was inlined into (*BrowserTokenAcquirer).AcquireToken in the binary;
// its closures survive in pclntab:
//   - createAuthCallbackHandler.func1 @0x1432284c0 (size 256)
//   - createAuthCallbackHandler.func2 @0x143227d80 (size 1856)
//   - createAuthCallbackHandler.func2.1 @0x143227aa0 (size 256)
//   - createAuthCallbackHandler.func2.1.deferwrap1 @0x143227ba0 (size 64)
//
// orig: google3/third_party/jetski/language_server/auth_client/authclient.createAuthCallbackHandler.func2 @0x143227d80 pclntab_size=1856 conf=high
func createAuthCallbackHandler(
	expectedState string,
	resultCh chan<- callbackResult,
	exchange func(code string) (*oauth2.Token, error),
) http.HandlerFunc {
	var (
		mu              sync.Mutex
		handled         bool
		exchangeStarted bool
		exchangeDone    = make(chan struct{})
		exchangedToken  *oauth2.Token
		exchangeErr     error
	)

	// createAuthCallbackHandler.func1 @0x1432284c0
	failCallback := func(w http.ResponseWriter, body string, res callbackResult) {
		http.Error(w, body, http.StatusBadRequest)
		mu.Lock()
		alreadyHandled := handled
		handled = true
		mu.Unlock()
		if !alreadyHandled {
			sendCallbackResult(resultCh, res)
		}
	}

	// createAuthCallbackHandler.func2 @0x143227d80
	return func(w http.ResponseWriter, r *http.Request) {
		if r.Body != nil {
			r.Body = http.MaxBytesReader(w, r.Body, maxCallbackBody)
		}

		state := r.FormValue("state")
		if expectedState == "" || subtle.ConstantTimeCompare([]byte(state), []byte(expectedState)) != 1 {
			failCallback(w, "Invalid state parameter", callbackResult{
				err:     fmt.Errorf("invalid state parameter"),
				failure: callbackFailureStateMismatch,
			})
			return
		}

		if oauthErr := strings.TrimSpace(r.FormValue("error")); oauthErr != "" {
			errDesc := strings.TrimSpace(r.FormValue("error_description"))
			cbErr := formatOAuthCallbackError(oauthErr, errDesc)
			failCallback(w, cbErr.Error(), callbackResult{
				err:        cbErr,
				failure:    callbackFailureOAuthError,
				oauthError: oauthErr,
			})
			return
		}

		code := r.FormValue("code")
		if code == "" {
			failCallback(w, "No authorization code in callback", callbackResult{
				err:     fmt.Errorf("no authorization code in callback"),
				failure: callbackFailureNoCode,
			})
			return
		}

		mu.Lock()
		if handled && !exchangeStarted {
			mu.Unlock()
			http.Error(w, "Sign-in session is no longer active. Please start sign-in again.", http.StatusConflict)
			return
		}
		isDuplicate := exchangeStarted
		exchangeStarted = true
		handled = true
		mu.Unlock()

		if isDuplicate {
			select {
			case <-r.Context().Done():
				return
			case <-exchangeDone:
			}
		} else {
			// createAuthCallbackHandler.func2.1 @0x143227aa0 (+ deferwrap1 @0x143227ba0)
			func() {
				defer close(exchangeDone)
				exchangedToken, exchangeErr = exchange(code)
			}()
		}

		if exchangeErr != nil {
			http.Error(
				w,
				"Sign-in failed while exchanging authorization code. Return to Antigravity for details and try again.",
				http.StatusBadGateway,
			)
			if !isDuplicate {
				sendCallbackResult(resultCh, callbackResult{
					code:    code,
					err:     loopbackExchangeError{err: exchangeErr},
					failure: callbackFailureExchangeError,
				})
			}
			return
		}

		successURL := authSuccessRedirectPrefix + url.QueryEscape(AuthSuccessAppName())
		http.Redirect(w, r, successURL, http.StatusFound)
		if !isDuplicate {
			sendCallbackResult(resultCh, callbackResult{
				code:  code,
				token: exchangedToken,
			})
		}
	}
}

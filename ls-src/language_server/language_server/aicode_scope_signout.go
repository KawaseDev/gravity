package language_server

import (
	"context"
	"sync/atomic"
	"time"

	"connectrpc.com/connect"

	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/auth_client/authclient"
	"lsrestored/language_server/code_assist_client/codeassistclient"
)

const (
	defaultAICodeScopeSignOutPollInterval = 60 * time.Second
	aiCodeOAuthScope                      = "https://www.googleapis.com/auth/aicode"
)

// signOutMissingAICodeScopeGate mirrors the process-wide flag @0x14c8d4194 set during server startup.
var signOutMissingAICodeScopeGate atomic.Bool

// SetSignOutMissingAICodeScopeEnabled enables or disables automatic idle sign-out when the auth/aicode scope is missing.
func SetSignOutMissingAICodeScopeEnabled(enabled bool) {
	signOutMissingAICodeScopeGate.Store(enabled)
}

// wireMissingAICodeScopeSignOut connects CodeAssistClient's token storage and missing-scope callback to the Server.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).wireMissingAICodeScopeSignOut @0x143a2f940 pclntab_size=224 conf=high
func (s *Server) wireMissingAICodeScopeSignOut() {
	if s == nil || s.codeAssistClient == nil {
		return
	}
	if ac, ok := s.authClient.(*authclient.AuthClient); ok && ac != nil {
		s.codeAssistClient.SetAICodeScopeTokenStorage(ac.TokenStorage())
	}
	s.codeAssistClient.SetOnMissingAICodeScope(s.evaluateAICodeScopeSignOut)
}

// canSignOutMissingAICodeScope reports whether the server is in an interactive personal-consumer
// desktop mode eligible for one-time forced sign-out when auth/aicode is absent.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).canSignOutMissingAICodeScope @0x143a2fa20 pclntab_size=352 conf=high
func (s *Server) canSignOutMissingAICodeScope(ctx context.Context) bool {
	if s == nil || s.codeAssistClient == nil || s.authClient == nil || s.authProvider == nil {
		return false
	}
	if cfg := s.config; cfg != nil {
		if cfg.IsStaging {
			return false
		}
		if cfg.CLI && !cfg.AntigravityHub {
			return false
		}
		if cfg.Headless || cfg.UseStubbyAuth {
			return false
		}
		if cfg.Standalone && !cfg.AntigravityHub {
			return false
		}
	}
	if !signOutMissingAICodeScopeGate.Load() && !codeassistclient.SignOutMissingAICodeScope() {
		return false
	}
	hasToken, isGCP, _, _, wifProvider := s.authClient.HasAuthToken(ctx)
	if !hasToken || isGCP || wifProvider != "" {
		return false
	}
	mode, err := s.authProvider.ResolveAuthMode(ctx)
	if err != nil {
		return false
	}
	return mode == codeassistclient.AuthModePersonalConsumer
}

// isIdleForAICodeScopeSignOut reports whether all cascades are fully idle so sign-out will not interrupt active work.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).isIdleForAICodeScopeSignOut @0x143a2fb80 pclntab_size=96 conf=high
func (s *Server) isIdleForAICodeScopeSignOut() bool {
	if s.aicodeScopeIsIdle != nil {
		return s.aicodeScopeIsIdle()
	}
	if s.cascadeManager == nil {
		return true
	}
	return s.cascadeManager.IsAllFullyIdle()
}

// evaluateAICodeScopeSignOut decides whether to sign out immediately, defer until idle, or skip if already attempted.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).evaluateAICodeScopeSignOut @0x143a2fbe0 pclntab_size=288 conf=high
func (s *Server) evaluateAICodeScopeSignOut(ctx context.Context) {
	if ctx == nil {
		ctx = s.ctx
	}
	if ctx == nil {
		ctx = context.Background()
	}
	if !s.codeAssistClient.IsAICodeScopeMissing() || !s.canSignOutMissingAICodeScope(ctx) {
		return
	}
	if s.codeAssistClient.HasAttemptedAICodeScopeSignOut() {
		s.codeAssistClient.RecordAICodeScopeRemediationEvent(ctx, "skipped_already_attempted")
		return
	}
	if s.isIdleForAICodeScopeSignOut() {
		s.signOutMissingAICodeScopeOnce(ctx)
		return
	}
	s.awaitAICodeScopeSignOut()
}

// awaitAICodeScopeSignOut starts at most one background poller that waits for cascade idleness before signing out.
// Folded closure: (*Server).awaitAICodeScopeSignOut.func1 @0x143ade280 (size 608).
// orig: google3/third_party/jetski/language_server/language_server.(*Server).awaitAICodeScopeSignOut @0x143a2fd00 pclntab_size=256 conf=high
func (s *Server) awaitAICodeScopeSignOut() {
	if !s.aicodeScopeSignOutWaiting.CompareAndSwap(false, true) {
		return
	}
	interval := s.aicodeScopeSignOutPollInterval
	if interval <= 0 {
		interval = defaultAICodeScopeSignOutPollInterval
	}
	ctx := s.ctx
	if ctx == nil {
		ctx = context.Background()
	}
	go func() {
		defer s.aicodeScopeSignOutWaiting.Store(false)
		ticker := time.NewTicker(interval)
		defer ticker.Stop()
		for {
			select {
			case <-ctx.Done():
				return
			case <-ticker.C:
				if !s.codeAssistClient.IsAICodeScopeMissing() || !s.canSignOutMissingAICodeScope(ctx) {
					return
				}
				if s.codeAssistClient.HasAttemptedAICodeScopeSignOut() {
					return
				}
				if s.isIdleForAICodeScopeSignOut() {
					s.signOutMissingAICodeScopeOnce(ctx)
					return
				}
			}
		}
	}()
}

// signOutMissingAICodeScopeOnce serializes the remediation sign-out so it runs at most once.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).signOutMissingAICodeScopeOnce @0x143a2fe00 pclntab_size=256 conf=high
func (s *Server) signOutMissingAICodeScopeOnce(ctx context.Context) {
	s.aicodeScopeSignOutMu.Lock()
	defer s.aicodeScopeSignOutMu.Unlock()
	if s.codeAssistClient.HasAttemptedAICodeScopeSignOut() {
		return
	}
	s.signOutMissingAICodeScope(ctx)
}

// signOutMissingAICodeScope persists the one-time attempt marker, records telemetry, and invokes AuthLogout.
// orig: google3/third_party/jetski/language_server/language_server.(*Server).signOutMissingAICodeScope @0x143a2ff00 pclntab_size=768 conf=high
func (s *Server) signOutMissingAICodeScope(ctx context.Context) {
	if err := s.codeAssistClient.MarkAICodeScopeSignOutAttempted(); err != nil {
		log.WarningContextf(ctx, "Not signing out the user whose token lacks %s: failed to record the sign-out: %v", aiCodeOAuthScope, err)
		return
	}
	s.codeAssistClient.RecordAICodeScopeRemediationEvent(ctx, "signed_out")
	log.InfoContextf(ctx, "Signing out personal consumer user whose token lacks %s so the next sign-in grants it", aiCodeOAuthScope)
	if _, err := s.AuthLogout(ctx, connect.NewRequest(&lspb.AuthLogoutRequest{})); err != nil {
		log.ErrorContextf(ctx, "Failed to sign out the user whose token lacks %s: %v", aiCodeOAuthScope, err)
	}
}

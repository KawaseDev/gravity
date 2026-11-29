package authclient

import (
	"context"
	"encoding/json"
	"errors"
	"math"
	"strconv"
	"time"

	"golang.org/x/oauth2"

	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/code_assist_client/codeassistclient"
)

const maxPendingAnalyticsEvents = 16

// swapLogged updates the deduplicated log signature at *slot and reports whether it changed.
// Folded deferwrap: (*sessionTelemetry).swapLogged.deferwrap1 @0x143229f20 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*sessionTelemetry).swapLogged @0x1432203e0 pclntab_size=320 conf=high
func (t *sessionTelemetry) swapLogged(slot *string, next string) bool {
	t.mu.Lock()
	defer t.mu.Unlock()
	if *slot == next {
		return false
	}
	*slot = next
	return true
}

// logHasAuthTokenChange logs [auth-status] rpc=has_auth_token only when hasToken changes.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*sessionTelemetry).logHasAuthTokenChange @0x143220520 pclntab_size=224 conf=high
func (t *sessionTelemetry) logHasAuthTokenChange(ctx context.Context, hasToken bool) {
	sig := strconv.FormatBool(hasToken)
	if t.swapLogged(&t.loggedHasToken, sig) {
		log.InfoContextf(ctx, "[auth-status] rpc=has_auth_token has_token=%t", hasToken)
	}
}

// setRecorder installs an AnalyticsEventRecorder and flushes any buffered early events asynchronously.
// Folded artifacts:
//   - (*sessionTelemetry).setRecorder.deferwrap1 @0x143229fe0 (size 64)
//   - (*sessionTelemetry).setRecorder.gowrap2 @0x143229fa0 (size 64)
//
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*sessionTelemetry).setRecorder @0x1432254e0 pclntab_size=512 conf=high
func (t *sessionTelemetry) setRecorder(recorder codeassistclient.AnalyticsEventRecorder) {
	t.mu.Lock()
	t.recorder = recorder
	var pending []analyticsEvent
	if recorder != nil && len(t.pending) > 0 {
		pending = t.pending
		t.pending = nil
	}
	t.mu.Unlock()

	for _, ev := range pending {
		go recorder(context.Background(), ev.eventType, ev.extra)
	}
}

// record dispatches an analytics event asynchronously if a recorder is installed, or buffers up
// to 16 events until setRecorder is called.
// Folded artifacts:
//   - (*sessionTelemetry).record.deferwrap1 @0x14322a060 (size 64)
//   - (*sessionTelemetry).record.gowrap2 @0x14322a020 (size 64)
//
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*sessionTelemetry).record @0x1432256e0 pclntab_size=768 conf=high
func (t *sessionTelemetry) record(ctx context.Context, eventType string, attrs map[string]string) {
	t.mu.Lock()
	recorder := t.recorder
	if recorder == nil {
		if len(t.pending) < maxPendingAnalyticsEvents {
			t.pending = append(t.pending, analyticsEvent{
				eventType: eventType,
				extra:     attrs,
			})
		}
		t.mu.Unlock()
		return
	}
	t.mu.Unlock()

	go recorder(context.WithoutCancel(ctx), eventType, attrs)
}

// sessionStarted records the start timestamp of an authenticated in-process session.
// Folded deferwrap: (*sessionTelemetry).sessionStarted.deferwrap1 @0x14322a0a0 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*sessionTelemetry).sessionStarted @0x1432259e0 pclntab_size=224 conf=high
func (t *sessionTelemetry) sessionStarted() {
	t.mu.Lock()
	defer t.mu.Unlock()
	t.sessionStart = nowFunc()
}

// takeSessionAge returns and resets the elapsed duration since sessionStarted.
// Folded deferwrap: (*sessionTelemetry).takeSessionAge.deferwrap1 @0x14322a0e0 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*sessionTelemetry).takeSessionAge @0x143225ac0 pclntab_size=320 conf=high
func (t *sessionTelemetry) takeSessionAge() (time.Duration, bool) {
	t.mu.Lock()
	defer t.mu.Unlock()
	if t.sessionStart.IsZero() {
		return 0, false
	}
	age := nowFunc().Sub(t.sessionStart)
	t.sessionStart = time.Time{}
	return age, true
}

// keyringFailed records a keyring operation failure and emits a deduplicated "error" telemetry
// event per operation.
// Folded method value: (*sessionTelemetry).keyringFailed-fm @0x14322a680 (size 96).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*sessionTelemetry).keyringFailed @0x143225c00 pclntab_size=640 conf=high
func (t *sessionTelemetry) keyringFailed(op string) {
	t.mu.Lock()
	t.keyringErrorOp = op
	t.keyringErrorAt = nowFunc()
	if t.reportedKeyringOps == nil {
		t.reportedKeyringOps = make(map[string]bool)
	}
	alreadyReported := t.reportedKeyringOps[op]
	t.reportedKeyringOps[op] = true
	t.mu.Unlock()

	if !alreadyReported {
		t.record(context.Background(), "error", map[string]string{
			"title":     "Keyring error: " + op,
			"operation": op,
		})
	}
}

// lastKeyringError returns the last keyring failure op and its age in milliseconds.
// Folded deferwrap: (*sessionTelemetry).lastKeyringError.deferwrap1 @0x14322a120 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*sessionTelemetry).lastKeyringError @0x143225e80 pclntab_size=288 conf=high
func (t *sessionTelemetry) lastKeyringError() (string, time.Duration, bool) {
	t.mu.Lock()
	defer t.mu.Unlock()
	if t.keyringErrorOp == "" || t.keyringErrorAt.IsZero() {
		return "", 0, false
	}
	return t.keyringErrorOp, nowFunc().Sub(t.keyringErrorAt), true
}

// addKeyringError appends keyring_error_op and keyring_error_age_ms if a keyring error was recorded.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*sessionTelemetry).addKeyringError @0x143225fa0 pclntab_size=352 conf=high
func (t *sessionTelemetry) addKeyringError(attrs map[string]string) {
	op, age, ok := t.lastKeyringError()
	if !ok {
		return
	}
	attrs["keyring_error_op"] = op
	attrs["keyring_error_age_ms"] = strconv.FormatInt(age.Milliseconds(), 10)
}

// SetAnalyticsEventRecorder wires the analytics recorder into AuthClient's session telemetry.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).SetAnalyticsEventRecorder @0x143226100 pclntab_size=64 conf=high
func (c *AuthClient) SetAnalyticsEventRecorder(recorder codeassistclient.AnalyticsEventRecorder) {
	c.telemetry.setRecorder(recorder)
}

// recordAuthStatus logs deduplicated [auth-status] transitions and records auth_status_check
// analytics on non-cache-hit failures (or startup wait timeouts).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).recordAuthStatus @0x143220600 pclntab_size=1184 conf=high
func (c *AuthClient) recordAuthStatus(ctx context.Context, diag authStatusDiag, res *lspb.AuthResult) {
	valid := res != nil && res.GetHasValidAuth()
	attrs := map[string]string{
		"rpc":   "get_auth_status",
		"valid": strconv.FormatBool(valid),
	}
	var reason string
	if !valid {
		reason = authStatusReasonOf(res, diag.err, diag.hadToken, diag.startupWaitTimeout)
		attrs["reason"] = reason
		addErrorStatus(attrs, diag.err)
	}

	sig := formatFields(attrs)
	if c.telemetry.swapLogged(&c.telemetry.loggedAuthStatus, sig) {
		logAttrs := make(map[string]string, len(attrs)+1)
		for k, v := range attrs {
			logAttrs[k] = v
		}
		logAttrs["ms"] = strconv.FormatInt(nowFunc().Sub(diag.start).Milliseconds(), 10)
		log.InfoContextf(ctx, "[auth-status]%s", formatFields(logAttrs))
	}

	if !valid && (!diag.cacheHit || diag.startupWaitTimeout) && reason != "no_token" && reason != "client_canceled" {
		if diag.startupWaitTimeout {
			attrs["startup_wait_timeout"] = "true"
		}
		c.telemetry.record(ctx, "auth_status_check", attrs)
	}
}

// recordSessionEnd emits an auth_session_ended analytics event with reason, stage, auth_type,
// process_session_age_sec, OAuth error metadata, and any recent keyring error metadata.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).recordSessionEnd @0x143226140 pclntab_size=800 conf=high
func (c *AuthClient) recordSessionEnd(ctx context.Context, reason, stage string, err error) {
	attrs := map[string]string{
		"reason":    reason,
		"stage":     stage,
		"auth_type": c.authType(),
	}
	if age, ok := c.telemetry.takeSessionAge(); ok {
		sec := int64(math.Round(float64(age) / 1e9))
		attrs["process_session_age_sec"] = strconv.FormatInt(sec, 10)
	}
	addOAuthError(attrs, err)
	c.telemetry.addKeyringError(attrs)
	c.telemetry.record(ctx, "auth_session_ended", attrs)
}

// addOAuthError extracts sanitized OAuth2 error_code, error_subtype, and http_status from err.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.addOAuthError @0x143226460 pclntab_size=800 conf=high
func addOAuthError(attrs map[string]string, err error) {
	if err == nil {
		return
	}
	var retrieveErr *oauth2.RetrieveError
	if !errors.As(err, &retrieveErr) {
		return
	}
	if retrieveErr.ErrorCode != "" {
		if knownOAuthTokenErrors[retrieveErr.ErrorCode] {
			attrs["oauth_error"] = retrieveErr.ErrorCode
		} else {
			attrs["oauth_error"] = "other"
		}
	}
	if retrieveErr.Response != nil && retrieveErr.Response.StatusCode > 0 {
		attrs["http_status"] = strconv.Itoa(retrieveErr.Response.StatusCode)
	}
	if len(retrieveErr.Body) > 0 {
		var body struct {
			ErrorSubtype string `json:"error_subtype"`
		}
		if json.Unmarshal(retrieveErr.Body, &body) == nil && body.ErrorSubtype != "" {
			if knownOAuthErrorSubtypes[body.ErrorSubtype] {
				attrs["oauth_error_subtype"] = body.ErrorSubtype
			} else {
				attrs["oauth_error_subtype"] = "other"
			}
		}
	}
}

// recordStorageUnreadable emits an auth_storage_unreadable analytics event with cause and any
// recorded keyring error metadata.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).recordStorageUnreadable @0x143226780 pclntab_size=288 conf=high
func (c *AuthClient) recordStorageUnreadable(ctx context.Context, cause string) {
	attrs := map[string]string{
		"cause": cause,
	}
	c.telemetry.addKeyringError(attrs)
	c.telemetry.record(ctx, "auth_storage_unreadable", attrs)
}

// authType classifies the current session authentication mode for telemetry.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*AuthClient).authType @0x1432268a0 pclntab_size=224 conf=high
func (c *AuthClient) authType() string {
	if c.authProvider != nil {
		if c.authProvider.GetAuthMethod() == "adc" {
			return "adc"
		}
		if c.authProvider.GetWIFProvider() != "" {
			return "wif"
		}
	}
	if c.isGoogleInternal {
		return "internal"
	}
	if c.authProvider != nil {
		if info := c.authProvider.OAuthTokenInfo(); info != nil && info.GetIsGcpTos() {
			return "enterprise"
		}
	}
	return "consumer"
}

package authclient

import (
	"context"
	"errors"
	"fmt"
	"maps"
	"slices"
	"strconv"
	"strings"

	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/internal/shim/log"
)

// newLoginAttempt creates a new loginAttempt initialized with monotonic ID, start time, and
// initial fields ("started", auth_type, headless, is_business, has_wif).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.newLoginAttempt @0x143221c80 pclntab_size=256 conf=high
func newLoginAttempt(authType string, isBusiness, headless, hasWIF bool) *loginAttempt {
	id := loginAttemptCounter.Add(1)
	a := &loginAttempt{
		id:    id,
		start: nowFunc(),
		fields: map[string]string{
			"last_step":   string(stepStarted),
			"auth_type":   authType,
			"is_business": strconv.FormatBool(isBusiness),
			"headless":    strconv.FormatBool(headless),
			"has_wif":     strconv.FormatBool(hasWIF),
		},
	}
	return a
}

// note records additional fields and advances last_step monotonically according to loginStepOrder,
// emitting a structured [auth-login] log line while the attempt is not finished.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*loginAttempt).note @0x143221d80 pclntab_size=1600 conf=high
func (a *loginAttempt) note(step loginStep, fields map[string]string) {
	if a == nil {
		return
	}
	a.mu.Lock()
	if a.finished {
		a.mu.Unlock()
		return
	}
	for k, v := range fields {
		a.fields[k] = v
	}
	if step != "" {
		cur := loginStep(a.fields["last_step"])
		if stepRank(step) >= stepRank(cur) {
			a.fields["last_step"] = string(step)
		}
	}
	id := a.id
	a.mu.Unlock()

	if step != "" {
		log.Infof("[auth-login] attempt=%d step=%s%s", id, step, formatFields(fields))
	} else {
		log.Infof("[auth-login] attempt=%d%s", id, formatFields(fields))
	}
}

func stepRank(step loginStep) int {
	for i, s := range loginStepOrder {
		if s == step {
			return i
		}
	}
	return -1
}

// logFailure logs a step failure warning if the attempt has not finished.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*loginAttempt).logFailure @0x1432223c0 pclntab_size=448 conf=high
func (a *loginAttempt) logFailure(stepName string, err error) {
	if a == nil || err == nil || a.isFinished() {
		return
	}
	log.Warningf("[auth-login] attempt=%d %s=failed err=%v", a.id, stepName, err)
}

// isFinished reports whether finish has already been called on a.
// Folded deferwrap: (*loginAttempt).isFinished.deferwrap1 @0x143229f60 (size 64).
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*loginAttempt).isFinished @0x143222580 pclntab_size=192 conf=high
func (a *loginAttempt) isFinished() bool {
	if a == nil {
		return true
	}
	a.mu.Lock()
	defer a.mu.Unlock()
	return a.finished
}

// listenerFailed records a loopback listener bind failure.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*loginAttempt).listenerFailed @0x143222640 pclntab_size=416 conf=high
func (a *loginAttempt) listenerFailed(err error) {
	if a == nil {
		return
	}
	a.logFailure("listener_bind", err)
	a.note("", map[string]string{
		"session_mode":  "loopback",
		"listener_mode": "failed",
	})
}

// browserOpened records how the browser launch was attempted and whether it succeeded or failed.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*loginAttempt).browserOpened @0x1432227e0 pclntab_size=512 conf=high
func (a *loginAttempt) browserOpened(via string, err error) {
	if a == nil {
		return
	}
	result := "ok"
	if err != nil {
		result = "failed"
		a.logFailure("browser_open_result", err)
	}
	a.note(stepBrowserOpenRequested, map[string]string{
		"browser_open_via":    via,
		"browser_open_result": result,
	})
}

// callbackReceived records arrival of a loopback callback or OOB submission, capturing latency
// and sanitized callback failure / OAuth error codes.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*loginAttempt).callbackReceived @0x1432229e0 pclntab_size=896 conf=high
func (a *loginAttempt) callbackReceived(res callbackResult) {
	if a == nil {
		return
	}
	elapsed := nowFunc().Sub(a.start)
	a.mu.Lock()
	if a.toCallback == 0 {
		a.toCallback = elapsed
	}
	toCallbackMs := a.toCallback.Milliseconds()
	a.mu.Unlock()

	fields := map[string]string{
		"ms_to_callback": strconv.FormatInt(toCallbackMs, 10),
	}
	if res.failure != "" {
		fields["callback_error"] = string(res.failure)
	} else {
		fields["callback_error"] = ""
	}
	if res.oauthError != "" {
		if knownOAuthCallbackErrors[res.oauthError] {
			fields["callback_oauth_error"] = res.oauthError
		} else {
			fields["callback_oauth_error"] = "other"
		}
	} else {
		fields["callback_oauth_error"] = ""
	}
	a.note(stepCallbackReceived, fields)
}

// codeExchanged records successful authorization code exchange and elapsed milliseconds.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*loginAttempt).codeExchanged @0x143222d60 pclntab_size=384 conf=high
func (a *loginAttempt) codeExchanged() {
	if a == nil {
		return
	}
	ms := nowFunc().Sub(a.start).Milliseconds()
	a.note(stepCodeExchanged, map[string]string{
		"ms_code_exchanged": strconv.FormatInt(ms, 10),
	})
}

// validated records completion of token validation and elapsed milliseconds.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*loginAttempt).validated @0x143222ee0 pclntab_size=384 conf=high
func (a *loginAttempt) validated() {
	if a == nil {
		return
	}
	ms := nowFunc().Sub(a.start).Milliseconds()
	a.note(stepValidated, map[string]string{
		"ms_validated": strconv.FormatInt(ms, 10),
	})
}

// noteErrorStatus attaches HTTP/OAuth/network error metadata from err to the attempt and logs it.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*loginAttempt).noteErrorStatus @0x143223060 pclntab_size=672 conf=high
func (a *loginAttempt) noteErrorStatus(err error) {
	if a == nil || err == nil {
		return
	}
	attrs := make(map[string]string)
	addErrorStatus(attrs, err)

	a.mu.Lock()
	if a.finished {
		a.mu.Unlock()
		return
	}
	a.lastErr = err
	for k, v := range attrs {
		a.fields[k] = v
	}
	id := a.id
	a.mu.Unlock()

	if len(attrs) > 0 {
		log.Infof("[auth-login] attempt=%d%s", id, formatFields(attrs))
	}
}

// finish marks the attempt finished, computes final outcome and timing fields, logs a final
// [auth-login] done summary line, and returns the telemetry attribute map.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*loginAttempt).finish @0x143223300 pclntab_size=1376 conf=high
func (a *loginAttempt) finish(res *lspb.AuthResult, causeErr error) map[string]string {
	if a == nil {
		return nil
	}
	a.mu.Lock()
	a.finished = true
	lastErr := a.lastErr
	out := make(map[string]string, len(a.fields)+4)
	for k, v := range a.fields {
		if v != "" {
			out[k] = v
		}
	}
	id := a.id
	start := a.start
	a.mu.Unlock()

	outcome := loginOutcomeOf(res, causeErr)
	out["outcome"] = outcome
	out["ms_total"] = strconv.FormatInt(nowFunc().Sub(start).Milliseconds(), 10)
	if fk := failureKind(res); fk != "" {
		out["failure_kind"] = fk
	}
	if _, ok := out["last_step"]; !ok {
		out["last_step"] = string(stepStarted)
	}

	errForStatus := causeErr
	if errForStatus == nil {
		errForStatus = lastErr
	}
	if errForStatus != nil {
		addErrorStatus(out, errForStatus)
	}

	log.Infof("[auth-login] attempt=%d done%s", id, formatFields(out))
	return out
}

// loginOutcomeOf classifies a completed login attempt into "success", "superseded", "canceled",
// "timeout", or "error".
// orig: google3/third_party/jetski/language_server/auth_client/authclient.loginOutcomeOf @0x143223860 pclntab_size=288 conf=high
func loginOutcomeOf(res *lspb.AuthResult, err error) string {
	if res != nil && res.GetHasValidAuth() {
		return "success"
	}
	if errors.Is(err, errLoginSuperseded) {
		return "superseded"
	}
	if errors.Is(err, errLoginCanceled) || errors.Is(err, context.Canceled) {
		return "canceled"
	}
	if errors.Is(err, context.DeadlineExceeded) {
		return "timeout"
	}
	return "error"
}

// failureKind returns the protobuf oneof field name set in res.FailureDetails, or "" if unset.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.failureKind @0x143223980 pclntab_size=192 conf=high
func failureKind(res *lspb.AuthResult) string {
	if res == nil {
		return ""
	}
	m := res.ProtoReflect()
	oneof := m.Descriptor().Oneofs().ByName("failure_details")
	if oneof == nil {
		return ""
	}
	fd := m.WhichOneof(oneof)
	if fd == nil {
		return ""
	}
	return string(fd.Name())
}

// formatFields formats fields in deterministic sorted key order as " k=v".
// orig: google3/third_party/jetski/language_server/auth_client/authclient.formatFields @0x143223a40 pclntab_size=416 conf=high
func formatFields(fields map[string]string) string {
	if len(fields) == 0 {
		return ""
	}
	var b strings.Builder
	for _, k := range slices.Sorted(maps.Keys(fields)) {
		v := fields[k]
		if v == "" {
			continue
		}
		_, _ = fmt.Fprintf(&b, " %s=%s", k, v)
	}
	return b.String()
}

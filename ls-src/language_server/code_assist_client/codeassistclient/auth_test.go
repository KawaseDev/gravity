package codeassistclient

import (
	"context"
	"encoding/base64"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"strings"
	"sync/atomic"
	"testing"
	"time"

	"golang.org/x/oauth2"
	"google.golang.org/protobuf/encoding/protojson"
	"google.golang.org/protobuf/types/known/anypb"
	"google.golang.org/protobuf/types/known/timestamppb"

	"lsrestored/cortex/utils"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_go_proto"
	jetskipb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_jetski_service_go_proto"
	longrunningpb "lsrestored/gen/google/longrunning/operations_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/language_server/constants"
)

func makeTestIDToken(claims map[string]any) string {
	hdr := base64.RawURLEncoding.EncodeToString([]byte(`{"alg":"RS256","typ":"JWT"}`))
	raw, _ := json.Marshal(claims)
	pay := base64.RawURLEncoding.EncodeToString(raw)
	return hdr + "." + pay + ".sig"
}

func TestStoredTokenKeptOnSignOutAndFileStorage(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "token.json")
	fs := NewFileTokenStorageWithPath(path)

	idTok := makeTestIDToken(map[string]any{
		"sub":   "12345",
		"email": "user@example.com",
		"name":  "Test User",
	})
	tok := (&oauth2.Token{
		AccessToken:  "access-1",
		RefreshToken: "refresh-1",
		TokenType:    "Bearer",
		Expiry:       time.Now().Add(time.Hour).Round(time.Second),
	}).WithExtra(map[string]any{"id_token": idTok})

	if err := fs.SaveToken(tok, "gcp",
		WithWIFProvider("projects/1/locations/global/workforcePools/p/providers/idp"),
		WithWriterID("writer-A"),
		WithEnterpriseMetadata(EnterpriseMetadata{
			ProjectID:       "proj-1",
			Region:          "us",
			UserTier:        "enterprise-tier",
			TierDisplayName: "Gemini Enterprise",
		}),
	); err != nil {
		t.Fatalf("SaveToken: %v", err)
	}

	st, err := fs.LoadStoredToken()
	if err != nil {
		t.Fatalf("LoadStoredToken: %v", err)
	}
	if st.IDTokenEmail != "user@example.com" {
		t.Errorf("IDTokenEmail = %q, want user@example.com", st.IDTokenEmail)
	}
	if st.ProjectID != "proj-1" || st.Region != "us" || st.UserTier != "enterprise-tier" {
		t.Errorf("enterprise metadata mismatch: %+v", st)
	}

	// Mark AICode scope sign-out attempted and verify KeptOnSignOut preserves ONLY
	// SavedWIFProvider + AICodeScopeSignOutAttemptedAt (and clears everything else).
	st.SavedWIFProvider = "saved-wif"
	st.AICodeScopeSignOutAttemptedAt = 1700000000
	kept, ok := st.KeptOnSignOut()
	if !ok {
		t.Fatal("KeptOnSignOut returned !ok")
	}
	if kept.Token != nil || kept.AuthMethod != "" || kept.IDTokenEmail != "" ||
		kept.WIFProvider != "" || kept.ProjectID != "" || kept.Region != "" ||
		kept.UserTier != "" || kept.TierDisplayName != "" || kept.WriterID != "" {
		t.Errorf("KeptOnSignOut leaked sensitive/session fields: %+v", kept)
	}
	if kept.SavedWIFProvider != "saved-wif" || kept.AICodeScopeSignOutAttemptedAt != 1700000000 {
		t.Errorf("KeptOnSignOut dropped kept fields: %+v", kept)
	}

	if err := fs.RemoveToken(); err != nil {
		t.Fatalf("RemoveToken: %v", err)
	}
	after, err := fs.LoadStoredToken()
	if err != nil {
		t.Fatalf("LoadStoredToken after remove: %v", err)
	}
	if after != nil && after.Token != nil {
		t.Errorf("expected token cleared after RemoveToken, got %+v", after)
	}
}

func TestRefreshingTokenSourceSingleflightAndInvalidate(t *testing.T) {
	var calls atomic.Int32
	baseNow := time.Date(2026, 11, 28, 12, 0, 0, 0, time.UTC)

	rts := &refreshingTokenSource{
		defaultCtx:  context.Background(),
		earlyExpiry: 5 * time.Minute,
		now:         func() time.Time { return baseNow },
		tok: &oauth2.Token{
			AccessToken:  "old-access",
			RefreshToken: "ref-1",
			TokenType:    "Bearer",
			Expiry:       baseNow.Add(30 * time.Minute),
		},
		refresh: func(ctx context.Context, refreshToken string) (*oauth2.Token, error) {
			n := calls.Add(1)
			return &oauth2.Token{
				AccessToken:  "new-access-" + string(rune('0'+n)),
				RefreshToken: refreshToken,
				TokenType:    "Bearer",
				Expiry:       baseNow.Add(time.Hour),
			}, nil
		},
	}

	// Still valid (> 5m left): returns cached token without refreshing.
	tok1, err := rts.Token()
	if err != nil || tok1.AccessToken != "old-access" || calls.Load() != 0 {
		t.Fatalf("unexpected initial token: tok=%+v err=%v calls=%d", tok1, err, calls.Load())
	}

	// InvalidateToken triggers refresh on next Token() call.
	rts.InvalidateToken("old-access")
	tok2, err := rts.Token()
	if err != nil || tok2.AccessToken != "new-access-1" || calls.Load() != 1 {
		t.Fatalf("unexpected refreshed token: tok=%+v err=%v calls=%d", tok2, err, calls.Load())
	}

	// Stale invalidation for already-replaced token is ignored.
	rts.InvalidateToken("old-access")
	tok3, err := rts.Token()
	if err != nil || tok3.AccessToken != "new-access-1" || calls.Load() != 1 {
		t.Fatalf("stale invalidation caused extra refresh: tok=%+v err=%v calls=%d", tok3, err, calls.Load())
	}
}

func TestAntigravityHubAuthProviderModesAndMintAICode(t *testing.T) {
	tokenSrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if err := r.ParseForm(); err != nil {
			http.Error(w, err.Error(), http.StatusBadRequest)
			return
		}
		if r.Form.Get("grant_type") != "refresh_token" || r.Form.Get("scope") != aicodeScopeURL {
			http.Error(w, "unexpected form", http.StatusBadRequest)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		_, _ = w.Write([]byte(`{"access_token":"downscoped-aicode-tok","token_type":"Bearer","expires_in":3600,"scope":"https://www.googleapis.com/auth/aicode"}`))
	}))
	defer tokenSrv.Close()

	p := NewAntigravityHubAuthProvider(defaultDailyCloudCodeURL, false, defaultDailyCloudCodeURL)
	p.tokenURLOverride = tokenSrv.URL
	p.baseHTTPClient = tokenSrv.Client()

	// Personal consumer token -> MintAICodeAccessToken exchanges refresh token.
	p.SetTokenInfo(&lspb.OAuthTokenInfo{
		AccessToken:  "hub-access",
		RefreshToken: "hub-refresh",
		TokenType:    "Bearer",
		Expiry:       timestamppb.New(time.Now().Add(time.Hour)),
		IsGcpTos:     false,
	})
	mode, err := p.ResolveAuthMode(context.Background())
	if err != nil || mode != AuthModePersonalConsumer {
		t.Fatalf("ResolveAuthMode = (%q, %v), want personal_consumer", mode, err)
	}
	minted, err := p.MintAICodeAccessToken(context.Background())
	if err != nil || minted.AccessToken != "downscoped-aicode-tok" {
		t.Fatalf("MintAICodeAccessToken = (%+v, %v)", minted, err)
	}

	// Business licensed enterprise mode + header stamping + license invalidation callback.
	p.SetTokenInfo(&lspb.OAuthTokenInfo{
		AccessToken:  "ent-access",
		RefreshToken: "ent-refresh",
		TokenType:    "Bearer",
		Expiry:       timestamppb.New(time.Now().Add(time.Hour)),
		IsGcpTos:     true,
	})
	p.SetAuthMethod("gcp")
	p.SetProjectID("my-ent-proj")
	p.SetLocation("us")
	p.SetUserTier("enterprise-tier", "Gemini Enterprise")
	mode, err = p.ResolveAuthMode(context.Background())
	if err != nil || mode != AuthModeBusinessLicensedEnterprise {
		t.Fatalf("enterprise ResolveAuthMode = (%q, %v)", mode, err)
	}
	req, _ := http.NewRequest(http.MethodGet, "https://businessaicode.googleapis.com/v1beta:fetchLicenses", nil)
	p.SetHTTPHeaders(req)
	if got := req.Header.Get("X-Goog-User-Project"); got != "my-ent-proj" {
		t.Errorf("X-Goog-User-Project = %q, want my-ent-proj", got)
	}

	var invalidatedTier string
	p.OnLicenseInvalidated = func(tier string) { invalidatedTier = tier }
	if p.InvalidateEnterpriseLicense("other-tier") {
		t.Errorf("expected mismatching tier invalidation to return false")
	}
	if !p.InvalidateEnterpriseLicense("enterprise-tier") {
		t.Errorf("expected matching tier invalidation to return true")
	}
	if invalidatedTier != "enterprise-tier" {
		t.Errorf("invalidatedTier = %q, want enterprise-tier", invalidatedTier)
	}
	if tier, _ := p.GetUserTier(); tier != "" {
		t.Errorf("expected cleared userTier after invalidation, got %q", tier)
	}
}

func TestEndpointsAndURLHostForLocation(t *testing.T) {
	if got := urlHostForLocation("businessaicode", "global"); got != "businessaicode.googleapis.com" {
		t.Errorf("global host = %q", got)
	}
	if got := urlHostForLocation("businessaicode", "us-central1"); got != "us-central1-businessaicode.googleapis.com" {
		t.Errorf("regional host = %q", got)
	}
	if got := urlHostForLocation("businessaicode", "eu"); got != "businessaicode.eu.rep.googleapis.com" {
		t.Errorf("multi-region host = %q", got)
	}

	if got := mapCCPAEndpointToAICode(defaultProdCloudCodeURL); got != defaultAICodeEndpoint {
		t.Errorf("prod map = %q", got)
	}
	if got := mapCCPAEndpointToAICode(autopushCCPAEndpoint); got != autopushAICodeEndpoint {
		t.Errorf("autopush map = %q", got)
	}
	if got := mapCCPAEndpointToAICode("https://custom.local:8443/"); got != "https://custom.local:8443" {
		t.Errorf("custom map = %q", got)
	}

	SetUseAicodePreprodEndpoint(true)
	defer SetUseAicodePreprodEndpoint(false)
	if got := mapCCPAEndpointToAICode(preprodDailyCCPAEndpoint); got != preprodAICodeEndpoint {
		t.Errorf("preprod map = %q, want %q", got, preprodAICodeEndpoint)
	}
}

func TestOfflineSearchGCPProjectsSelfAssignAndOnboard(t *testing.T) {
	var onboardPolls atomic.Int32
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch {
		case r.URL.Path == "/v3/projects:search":
			if got := r.Header.Get("X-Goog-User-Project"); got != "" {
				t.Errorf("CRM request must strip X-Goog-User-Project, got %q", got)
			}
			w.Header().Set("Content-Type", "application/json")
			_, _ = w.Write([]byte(`{"projects":[{"projectId":"Zeta-Proj","displayName":" Zeta "},{"projectId":"alpha-1","displayName":"Alpha 1"},{"projectId":"alpha-1","displayName":""}]}`))

		case strings.HasSuffix(r.URL.Path, ":selfAssignLicense"):
			body, _ := io.ReadAll(r.Body)
			if !strings.Contains(string(body), `"projects/p1/locations/us"`) {
				t.Errorf("unexpected selfAssignLicense body: %s", string(body))
			}
			w.Header().Set("Content-Type", "application/json")
			_, _ = w.Write([]byte(`{"license":{"userTier":"enterprise-pro"}}`))

		case r.URL.Path == "/v1internal:onboardUser":
			op := &longrunningpb.Operation{
				Name: "operations/op-42",
				Done: false,
			}
			b, _ := protojson.Marshal(op)
			w.Header().Set("Content-Type", "application/json")
			_, _ = w.Write(b)

		case r.URL.Path == "/v1internal/operations/op-42":
			onboardPolls.Add(1)
			respAny, _ := anypb.New(&v1internalpb.OnboardUserResponse{
				CloudaicompanionProject: &v1internalpb.Project{Id: "onboarded-proj"},
			})
			op := &longrunningpb.Operation{
				Name:   "operations/op-42",
				Done:   true,
				Result: &longrunningpb.Operation_Response{Response: respAny},
			}
			b, _ := protojson.Marshal(op)
			w.Header().Set("Content-Type", "application/json")
			_, _ = w.Write(b)

		case r.URL.Path == "/v1internal:loadCodeAssist":
			w.Header().Set("Content-Type", "application/json")
			_, _ = w.Write([]byte(`{"cloudaicompanionProject":"ccpa-proj","paidTier":{"id":"g1-pro-tier","name":"Pro","usesGcpTos":false}}`))

		case r.URL.Path == "/v1internal:fetchUserInfo":
			w.Header().Set("Content-Type", "application/json")
			_, _ = w.Write([]byte(`{"userSettings":{"telemetryEnabled":true},"userTags":["dogfood"],"regionCode":"US"}`))

		default:
			http.NotFound(w, r)
		}
	}))
	defer srv.Close()

	t.Setenv("CRM_ENDPOINT_URL", srv.URL)
	t.Setenv("BAICODE_MANAGEMENT_ENDPOINT_URL", srv.URL)

	auth := NewAntigravityHubAuthProvider(srv.URL, false, srv.URL)
	auth.baseHTTPClient = srv.Client()
	auth.SetTokenInfo(&lspb.OAuthTokenInfo{
		AccessToken:  "test-token",
		RefreshToken: "test-refresh",
		TokenType:    "Bearer",
		Expiry:       timestamppb.New(time.Now().Add(time.Hour)),
	})
	client := NewCodeAssistClient(auth, false)

	// 1. SearchGCPProjects: normalizes, sorts, deduplicates, strips X-Goog-User-Project.
	searchResp, err := client.SearchGCPProjects(context.Background(), "", 100, "", false)
	if err != nil {
		t.Fatalf("SearchGCPProjects: %v", err)
	}
	if len(searchResp.Projects) != 2 || searchResp.Projects[0].ProjectId != "alpha-1" || searchResp.Projects[1].ProjectId != "zeta-proj" {
		t.Fatalf("unexpected sorted/dedup projects: %+v", searchResp.Projects)
	}
	// Cached prefix filter served from complete "" page without network hit.
	filtered, err := client.SearchGCPProjects(context.Background(), "alpha", 100, "", false)
	if err != nil || len(filtered.Projects) != 1 || filtered.Projects[0].ProjectId != "alpha-1" {
		t.Fatalf("cached prefix filter mismatch: %+v err=%v", filtered, err)
	}

	// 2. SelfAssignLicense rejects regional locations (with '-') and succeeds for multi-region.
	if _, err := client.SelfAssignLicense(context.Background(), "p1", "us-central1"); err == nil {
		t.Fatal("expected SelfAssignLicense to reject regional location us-central1")
	}
	if _, err := client.SelfAssignLicense(context.Background(), "p1", "us"); err != nil {
		t.Fatalf("SelfAssignLicense(us): %v", err)
	}

	// 3. OnboardUser polls LRO until done and unmarshals Any.
	onboardResp, err := client.OnboardUser(context.Background(), "free-tier", "")
	if err != nil {
		t.Fatalf("OnboardUser: %v", err)
	}
	if onboardResp.GetCloudaicompanionProject().GetId() != "onboarded-proj" || onboardPolls.Load() != 1 {
		t.Fatalf("unexpected OnboardUser result: %+v polls=%d", onboardResp, onboardPolls.Load())
	}

	// 4. FetchLoadCodeAssistResponse + FetchUserInfo + TelemetryLocked masking.
	loadResp, err := client.FetchLoadCodeAssistResponse(context.Background())
	if err != nil || loadResp.GetCloudaicompanionProject() != "ccpa-proj" {
		t.Fatalf("FetchLoadCodeAssistResponse: %+v err=%v", loadResp, err)
	}
	client.SetTelemetryLocked(true)
	ui, err := client.FetchUserInfo(context.Background(), true)
	if err != nil {
		t.Fatalf("FetchUserInfo: %v", err)
	}
	if ui.GetUserSettings().GetTelemetryEnabled() || !ui.GetUserSettings().GetUserDataCollectionForceDisabled() {
		t.Errorf("telemetry lock masking failed: %+v", ui.GetUserSettings())
	}
	if _, err := client.SetUserSettings(context.Background(), &jetskipb.UserSettings{TelemetryEnabled: true}); !errors.Is(err, errTelemetryLocked) {
		t.Errorf("expected errTelemetryLocked, got %v", err)
	}
}

func TestAICodeFallbackAndPolicyErrorClassification(t *testing.T) {
	policyErr := &utils.HTTPError{
		StatusCode: http.StatusForbidden,
		Body:       `{"error":{"status":"PERMISSION_DENIED","details":[{"@type":"type.googleapis.com/google.rpc.ErrorInfo","reason":"AI_POLICY_REQUIRED","metadata":{"pa_id":"policy-99"}}]}}`,
	}
	id, ok := extractAIPolicyRequiredID(policyErr)
	if !ok || id != "policy-99" {
		t.Fatalf("extractAIPolicyRequiredID = (%q, %v)", id, ok)
	}
	if !shouldSkipJetskiFallback(policyErr) {
		t.Error("expected shouldSkipJetskiFallback=true for AI_POLICY_REQUIRED")
	}

	scopeErr := &utils.HTTPError{
		StatusCode: http.StatusForbidden,
		Body:       `{"error":{"status":"PERMISSION_DENIED","message":"ACCESS_TOKEN_SCOPE_INSUFFICIENT"}}`,
	}
	if !isMissingAICodeOAuthScope(scopeErr) {
		t.Error("expected isMissingAICodeOAuthScope=true")
	}
	if isBackendPermissionDeniedError(scopeErr) {
		t.Error("ACCESS_TOKEN_SCOPE_INSUFFICIENT must NOT be treated as backend permission denied")
	}

	auth := NewAntigravityHubAuthProvider(defaultDailyCloudCodeURL, false, defaultDailyCloudCodeURL)
	auth.SetTokenInfo(&lspb.OAuthTokenInfo{
		AccessToken: "tok",
		Expiry:      timestamppb.New(time.Now().Add(time.Hour)),
	})
	client := NewCodeAssistClient(auth, false)

	// Missing scope triggers CCPA fallback and puts client into 1h cooldown.
	var fellBack bool
	res, err := callAICodeWithCCPAFallback(
		context.Background(),
		client,
		"jetski_service:fetchUserInfo",
		true,
		shouldSkipJetskiFallback,
		true,
		func(ctx context.Context) (string, error) { return "", scopeErr },
		func(ctx context.Context) (string, error) { fellBack = true; return "ccpa-ok", nil },
	)
	if err != nil || !fellBack || res != "ccpa-ok" {
		t.Fatalf("fallback failed: res=%q fellBack=%v err=%v", res, fellBack, err)
	}
	if !client.isInAICodeScopeCooldown() || !client.IsAICodeScopeMissing() {
		t.Error("expected client to enter AICode scope cooldown after scopeErr")
	}

	// Verify HostAuthProvider returns ErrNotLoggedIn when hostBridge is nil.
	hostAuth := NewHostAuthProvider(nil, defaultDailyCloudCodeURL, defaultDailyCloudCodeURL)
	if _, _, err := hostAuth.GetTokenSource(context.Background()); !errors.Is(err, constants.ErrNotLoggedIn) {
		t.Errorf("expected ErrNotLoggedIn, got %v", err)
	}
}

func TestOAuthClientSecretDefaultsAndOverrides(t *testing.T) {
	origConsumer := OverrideOAuthClientSecret
	origBusiness := OverrideBusinessOAuthClientSecret
	t.Cleanup(func() {
		OverrideOAuthClientSecret = origConsumer
		OverrideBusinessOAuthClientSecret = origBusiness
	})

	OverrideOAuthClientSecret = ""
	OverrideBusinessOAuthClientSecret = ""
	t.Setenv("ANTIGRAVITY_OAUTH_CLIENT_SECRET", "")
	t.Setenv("ANTIGRAVITY_BUSINESS_OAUTH_CLIENT_SECRET", "")

	// 1. Recovered .rdata defaults (len 35 each).
	if got := consumerOAuthClientSecret(); got != defaultConsumerOAuthClientSecret || len(got) != 35 {
		t.Fatalf("default consumer secret len=%d, want 35 (defaultConsumerOAuthClientSecret)", len(got))
	}
	if got := businessOAuthClientSecret(); got != defaultBusinessOAuthClientSecret || len(got) != 35 {
		t.Fatalf("default business secret len=%d, want 35 (defaultBusinessOAuthClientSecret)", len(got))
	}
	if cfg := getOAuth2Config(); cfg.ClientID != defaultConsumerOAuthClientID || cfg.ClientSecret != defaultConsumerOAuthClientSecret {
		t.Fatalf("getOAuth2Config did not use recovered consumer defaults")
	}
	if cfg := getBusinessOAuth2Config(); cfg.ClientID != defaultBusinessOAuthClientID || cfg.ClientSecret != defaultBusinessOAuthClientSecret {
		t.Fatalf("getBusinessOAuth2Config did not use recovered business defaults")
	}

	// 2. Env overrides default.
	t.Setenv("ANTIGRAVITY_OAUTH_CLIENT_SECRET", "env-consumer-secret")
	t.Setenv("ANTIGRAVITY_BUSINESS_OAUTH_CLIENT_SECRET", "env-business-secret")
	if got := consumerOAuthClientSecret(); got != "env-consumer-secret" {
		t.Fatalf("env consumer secret = %q, want env-consumer-secret", got)
	}
	if got := businessOAuthClientSecret(); got != "env-business-secret" {
		t.Fatalf("env business secret = %q, want env-business-secret", got)
	}

	// 3. Explicit Override* flag var takes precedence over env.
	OverrideOAuthClientSecret = "flag-consumer-secret"
	OverrideBusinessOAuthClientSecret = "flag-business-secret"
	if got := consumerOAuthClientSecret(); got != "flag-consumer-secret" {
		t.Fatalf("override consumer secret = %q, want flag-consumer-secret", got)
	}
	if got := businessOAuthClientSecret(); got != "flag-business-secret" {
		t.Fatalf("override business secret = %q, want flag-business-secret", got)
	}
}

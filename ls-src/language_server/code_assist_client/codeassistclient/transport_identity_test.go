package codeassistclient

import (
	"context"
	"crypto/tls"
	"encoding/base64"
	"encoding/json"
	"net/http"
	"net/url"
	"strings"
	"testing"

	aiplatformpb "lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/language_server/hostclientidentity"
)

func TestStripHTTP2NextProto(t *testing.T) {
	in := []string{"h2", "http/1.1", "H2"}
	got := stripHTTP2NextProto(in)
	if len(got) != 1 || got[0] != "http/1.1" {
		t.Fatalf("stripHTTP2NextProto(%v) = %v, want [http/1.1]", in, got)
	}
	if len(in) != 3 || in[0] != "h2" {
		t.Fatalf("stripHTTP2NextProto mutated input slice: %v", in)
	}
}

func TestNewCloudCodeTransportDisablesHTTP2(t *testing.T) {
	base := &http.Transport{
		TLSClientConfig: &tls.Config{
			NextProtos: []string{"h2", "http/1.1"},
		},
	}
	tr := newCloudCodeTransport(base, false, customCAFileState{})
	if tr.TLSNextProto == nil || len(tr.TLSNextProto) != 0 {
		t.Fatalf("expected non-nil empty TLSNextProto map")
	}
	if tr.MaxIdleConnsPerHost != 100 {
		t.Fatalf("MaxIdleConnsPerHost = %d, want 100", tr.MaxIdleConnsPerHost)
	}
	if tr.Protocols == nil || !tr.Protocols.HTTP1() || tr.Protocols.HTTP2() {
		t.Fatalf("expected HTTP/1-only Protocols, got %+v", tr.Protocols)
	}
	for _, p := range tr.TLSClientConfig.NextProtos {
		if strings.EqualFold(p, "h2") {
			t.Fatalf("h2 still in NextProtos: %v", tr.TLSClientConfig.NextProtos)
		}
	}
}

func TestUserAgentFormatting(t *testing.T) {
	origSub := SubclientType
	origHost := HostPath
	origProxy := ProxyClient
	origCL := buildCLOverride
	defer func() {
		SubclientType = origSub
		HostPath = origHost
		ProxyClient = origProxy
		buildCLOverride = origCL
		SetUserAgentNameOverride("")
	}()

	SubclientType = "hub"
	HostPath = ""
	ProxyClient = ""
	buildCLOverride = 1031268331

	ctx := hostclientidentity.WithContext(context.Background(), hostclientidentity.Identity{
		App:        "vscode",
		Version:    "1.2.3",
		IDEVersion: "1.99.0",
	})
	ctx = WithRequestPurpose(ctx, "chat")

	ua := userAgent(ctx, "", "oauth", true)
	for _, want := range []string{
		"antigravity/vscode/",
		"aidev_client",
		"cl=1031268331",
		"auth_method=oauth",
		"datacollection_opt_in=false",
		"host_path=vscode/1.99.0",
		"proxy_client=antigravity/hub",
		"purpose=chat",
	} {
		if !strings.Contains(ua, want) {
			t.Errorf("userAgent=%q missing %q", ua, want)
		}
	}

	if got := (&StubbyAuthProvider{}).GetUserAgentName(); got != "antigravity" {
		t.Errorf("StubbyAuthProvider.GetUserAgentName = %q", got)
	}
	SetUserAgentNameOverride("custom-agent")
	if got := (&CLIAuthProvider{}).GetUserAgentName(); got != "custom-agent" {
		t.Errorf("CLIAuthProvider.GetUserAgentName = %q", got)
	}
	if got := (&StubbyAuthProvider{}).GetUserAgentName(); got != "antigravity" {
		t.Errorf("StubbyAuthProvider should ignore override, got %q", got)
	}
}

func TestStreamIDAndVertexHeaders(t *testing.T) {
	origSub := SubclientType
	defer func() { SubclientType = origSub }()
	SubclientType = "ide"

	sid := getStreamID("ide", true)
	if sid != "antigravity.ide.env_prod.tier_paid" {
		t.Fatalf("getStreamID = %q", sid)
	}
	encoded := createStreamIDMetadata(sid)
	raw, err := base64.StdEncoding.DecodeString(encoded)
	if err != nil {
		t.Fatalf("decode stream id: %v", err)
	}
	if len(raw) != len(sid)+2 || raw[0] != 0x0a || int(raw[1]) != len(sid) || string(raw[2:]) != sid {
		t.Fatalf("unexpected protobuf wire bytes: %x", raw)
	}

	req, _ := http.NewRequest(http.MethodPost, "https://cloudcode-pa.googleapis.com/v1internal:streamGenerateContent", nil)
	SetGatewayStreamIDHeader(req, "https://gateway.example.com")
	if req.Header.Get("X-Goog-Ext-525006001-bin") == "" {
		t.Fatalf("missing X-Goog-Ext-525006001-bin")
	}

	addVertexAILabelsHeader(req, &commonpb.ModelInfo{ApiProvider: commonpb.APIProvider_API_PROVIDER_ANTHROPIC_VERTEX})
	lblHdr := req.Header.Get("X-Vertex-AI-Labels")
	if lblHdr == "" {
		t.Fatalf("missing X-Vertex-AI-Labels")
	}
	lblJSON, err := base64.RawURLEncoding.DecodeString(lblHdr)
	if err != nil {
		t.Fatalf("decode X-Vertex-AI-Labels: %v", err)
	}
	var m map[string]string
	if err := json.Unmarshal(lblJSON, &m); err != nil {
		t.Fatalf("unmarshal labels: %v", err)
	}
	if m["client"] != "antigravity-ide" || m["goog-originating-service-id"] != "a153-a454-6272" {
		t.Fatalf("unexpected labels: %v", m)
	}

	vreq := &aiplatformpb.GenerateContentRequest{}
	setVertexAILabels(vreq)
	if vreq.Labels["goog-originating-logical-product-id"] != "48c6cd67-05ce-4112-a170-ad8e0c7c136c" {
		t.Fatalf("unexpected vreq.Labels: %v", vreq.Labels)
	}
}

func TestAICodeAndHostClassifiers(t *testing.T) {
	u1, _ := url.Parse("https://aicode.googleapis.com/v1main/foo")
	if !isAICodeRequestURL(u1) {
		t.Errorf("expected aicode.googleapis.com to match")
	}
	u2, _ := url.Parse("https://cloudcode-pa.googleapis.com/v1internal:generateContent")
	if isAICodeRequestURL(u2) {
		t.Errorf("cloudcode-pa should not match isAICodeRequestURL")
	}
	if !isNonAICodeGoogleHost("us-central1-aiplatform.googleapis.com") {
		t.Errorf("expected regional aiplatform to be non-aicode")
	}
	if !isProdEndpoint("https://cloudcode-pa.googleapis.com") {
		t.Errorf("expected prod endpoint")
	}
	if isProdEndpoint("https://autopush-cloudcode-pa.sandbox.googleapis.com") {
		t.Errorf("expected non-prod endpoint")
	}
}

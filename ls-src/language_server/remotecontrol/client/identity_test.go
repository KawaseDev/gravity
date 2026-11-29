package client

import (
	"context"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"google.golang.org/protobuf/encoding/protojson"

	api_go_proto "lsrestored/gen/devtools/jetski/boq/api/proto/api_go_proto"
)

func TestIsCLITerminalSession(t *testing.T) {
	tests := []struct {
		subclient string
		hub       bool
		want      bool
	}{
		{"cli", false, true},
		{"  CLI \t", false, true},
		{"cli", true, false},
		{"desktop", false, false},
		{"", false, false},
	}
	for _, tc := range tests {
		if got := IsCLITerminalSession(tc.subclient, tc.hub); got != tc.want {
			t.Errorf("IsCLITerminalSession(%q, %v) = %v, want %v", tc.subclient, tc.hub, got, tc.want)
		}
	}
}

func TestParseServerIdentityPayload(t *testing.T) {
	id, err := parseServerIdentityPayload(nil)
	if err != nil || id != (ServerIdentity{}) {
		t.Fatalf("empty payload = (%+v, %v)", id, err)
	}

	id, err = parseServerIdentityPayload([]byte(`{"config":{"subclientType":"cli","antigravityHub":true,"unknownField":42}}`))
	if err != nil {
		t.Fatalf("valid payload err: %v", err)
	}
	if id.SubclientType != "cli" || !id.AntigravityHub {
		t.Fatalf("unexpected identity: %+v", id)
	}

	id, err = parseServerIdentityPayload([]byte(`{}`))
	if err != nil || id != (ServerIdentity{}) {
		t.Fatalf("missing config = (%+v, %v)", id, err)
	}

	if _, err := parseServerIdentityPayload([]byte(`{not-json`)); err == nil || !strings.Contains(err.Error(), "decoding GetServerConfiguration response:") {
		t.Fatalf("expected decode error, got %v", err)
	}
}

func TestFetchServerIdentity(t *testing.T) {
	if _, err := FetchServerIdentity(context.Background(), nil, "u1"); err == nil || err.Error() != "FetchServerIdentity: apiClient is required" {
		t.Fatalf("nil apiClient err = %v", err)
	}

	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path != "/v1internal:proxyCommand" {
			t.Errorf("path = %s", r.URL.Path)
		}
		raw, _ := io.ReadAll(r.Body)
		var req api_go_proto.ProxyCommandRequest
		if err := protojson.Unmarshal(raw, &req); err != nil {
			t.Errorf("unmarshal req: %v", err)
		}
		if req.GetTargetInstanceUuid() != "target-42" {
			t.Errorf("target = %q", req.GetTargetInstanceUuid())
		}
		if req.GetRpcPath() != "/exa.language_server_pb.LanguageServerService/GetServerConfiguration" {
			t.Errorf("rpcPath = %q", req.GetRpcPath())
		}
		if string(req.GetPayload()) != "{}" {
			t.Errorf("payload = %q", string(req.GetPayload()))
		}
		if req.GetHeaders()["Content-Type"] != "application/json" {
			t.Errorf("headers = %+v", req.GetHeaders())
		}

		resp := &api_go_proto.ProxyCommandResponse{
			Payload: []byte(`{"config":{"subclientType":"desktop","antigravityHub":false}}`),
		}
		b, _ := protojson.Marshal(resp)
		_, _ = w.Write(b)
	}))
	defer srv.Close()

	c, err := NewAPIClient(APIClientConfig{BaseURL: srv.URL, HTTPClient: srv.Client()})
	if err != nil {
		t.Fatalf("NewAPIClient: %v", err)
	}

	id, err := FetchServerIdentity(context.Background(), c, "target-42")
	if err != nil {
		t.Fatalf("FetchServerIdentity: %v", err)
	}
	if id.SubclientType != "desktop" || id.AntigravityHub {
		t.Fatalf("unexpected ServerIdentity: %+v", id)
	}
}

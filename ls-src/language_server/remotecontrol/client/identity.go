package client

import (
	"context"
	"errors"
	"fmt"
	"strings"

	"google.golang.org/protobuf/encoding/protojson"
	"google.golang.org/protobuf/proto"

	api_go_proto "lsrestored/gen/devtools/jetski/boq/api/proto/api_go_proto"
	language_server_go_proto "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
)

const getServerConfigurationRPCPath = "/exa.language_server_pb.LanguageServerService/GetServerConfiguration"

// ServerIdentity identifies the subclient type and hub mode reported by a remote language server.
type ServerIdentity struct {
	SubclientType  string
	AntigravityHub bool
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.IsCLITerminalSession @0x1431016c0 pclntab_size=128 conf=high
func IsCLITerminalSession(subclientType string, antigravityHub bool) bool {
	return strings.EqualFold(strings.TrimSpace(subclientType), "cli") && !antigravityHub
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.FetchServerIdentity @0x143101740 pclntab_size=640 conf=high
func FetchServerIdentity(ctx context.Context, apiClient *APIClient, targetInstanceUUID string) (ServerIdentity, error) {
	if apiClient == nil {
		return ServerIdentity{}, errors.New("FetchServerIdentity: apiClient is required")
	}

	req := &api_go_proto.ProxyCommandRequest{
		TargetInstanceUuid: proto.String(targetInstanceUUID),
		RpcPath:            proto.String(getServerConfigurationRPCPath),
		Payload:            []byte("{}"),
		Headers:            map[string]string{"Content-Type": "application/json"},
	}

	resp, err := apiClient.ProxyCommand(ctx, req)
	if err != nil {
		return ServerIdentity{}, err
	}
	return parseServerIdentityPayload(resp.GetPayload())
}

// orig: google3/third_party/jetski/language_server/remotecontrol/client/client.parseServerIdentityPayload @0x1431019c0 pclntab_size=416 conf=high
func parseServerIdentityPayload(payload []byte) (ServerIdentity, error) {
	if len(payload) == 0 {
		return ServerIdentity{}, nil
	}

	resp := &language_server_go_proto.GetServerConfigurationResponse{}
	if err := (protojson.UnmarshalOptions{DiscardUnknown: true}).Unmarshal(payload, resp); err != nil {
		return ServerIdentity{}, fmt.Errorf("decoding GetServerConfiguration response: %v", err)
	}

	cfg := resp.GetConfig()
	if cfg == nil {
		return ServerIdentity{}, nil
	}
	return ServerIdentity{
		SubclientType:  cfg.GetSubclientType(),
		AntigravityHub: cfg.GetAntigravityHub(),
	}, nil
}

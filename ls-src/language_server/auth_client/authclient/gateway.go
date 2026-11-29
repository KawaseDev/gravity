package authclient

import (
	"context"
	"errors"

	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
)

// GetAuthStatus always returns valid enterprise gateway auth in gateway mode.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*GatewayAuthClient).GetAuthStatus @0x143221ae0 pclntab_size=64 conf=high
func (*GatewayAuthClient) GetAuthStatus(context.Context) *lspb.AuthResult {
	return &lspb.AuthResult{
		HasValidAuth: true,
		IsGcpTos:     true,
		AuthMode:     lspb.AuthResult_AUTH_MODE_ENTERPRISE_GATEWAY,
	}
}

// Login always returns valid enterprise gateway auth in gateway mode.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*GatewayAuthClient).Login @0x143221b20 pclntab_size=64 conf=high
func (*GatewayAuthClient) Login(context.Context, bool, []string, bool, *lspb.WifLoginInfo) *lspb.AuthResult {
	return &lspb.AuthResult{
		HasValidAuth: true,
		IsGcpTos:     true,
		AuthMode:     lspb.AuthResult_AUTH_MODE_ENTERPRISE_GATEWAY,
	}
}

// Logout is disabled in enterprise gateway mode.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*GatewayAuthClient).Logout @0x143221b60 pclntab_size=96 conf=high
func (*GatewayAuthClient) Logout(context.Context) error {
	return errors.New("logout is disabled in enterprise gateway mode")
}

// HasAuthToken reports valid GCP-TOS auth with no local project/location/tier in gateway mode.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*GatewayAuthClient).HasAuthToken @0x143221bc0 pclntab_size=32 conf=high
func (*GatewayAuthClient) HasAuthToken(context.Context) (bool, bool, string, string, string) {
	return true, true, "", "", ""
}

// ValidateProject always returns valid enterprise gateway auth in gateway mode.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*GatewayAuthClient).ValidateProject @0x143221be0 pclntab_size=64 conf=high
func (*GatewayAuthClient) ValidateProject(context.Context, string, string) *lspb.AuthResult {
	return &lspb.AuthResult{
		HasValidAuth: true,
		IsGcpTos:     true,
		AuthMode:     lspb.AuthResult_AUTH_MODE_ENTERPRISE_GATEWAY,
	}
}

// GetGrantedScopes returns an empty scope list in gateway mode.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*GatewayAuthClient).GetGrantedScopes @0x143221c20 pclntab_size=32 conf=high
func (*GatewayAuthClient) GetGrantedScopes(context.Context, bool) ([]string, error) {
	return []string{}, nil
}

// SelectLicense always returns valid enterprise gateway auth in gateway mode.
// orig: google3/third_party/jetski/language_server/auth_client/authclient.(*GatewayAuthClient).SelectLicense @0x143221c40 pclntab_size=64 conf=high
func (*GatewayAuthClient) SelectLicense(context.Context, string, string, string, string) (*lspb.AuthResult, error) {
	return &lspb.AuthResult{
		HasValidAuth: true,
		IsGcpTos:     true,
		AuthMode:     lspb.AuthResult_AUTH_MODE_ENTERPRISE_GATEWAY,
	}, nil
}

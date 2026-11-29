package oauth

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"regexp"
	"slices"
	"strings"
)

const maxResponseBodyBytes = 1 << 20

// orig: google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.init @0x1411da4a0 pclntab_size=96 conf=high
var challengeParamRe = regexp.MustCompile(`(\w+)="([^"]*)"`)

// ProtectedResourceMetadata represents RFC 9728 OAuth 2.0 Protected Resource Metadata.
// Struct layout matches oauth.ProtectedResourceMetadata (size=64: Resource +0x00,
// AuthorizationServers +0x10, ScopesSupported +0x28).
type ProtectedResourceMetadata struct {
	Resource             string   `json:"resource"`
	AuthorizationServers []string `json:"authorization_servers,omitempty"`
	ScopesSupported      []string `json:"scopes_supported,omitempty"`
}

// AuthServerMetadata represents RFC 8414 / OIDC Authorization Server Metadata.
// Struct layout matches oauth.AuthServerMetadata (size=184).
type AuthServerMetadata struct {
	Issuer                            string   `json:"issuer"`
	AuthorizationEndpoint             string   `json:"authorization_endpoint"`
	TokenEndpoint                     string   `json:"token_endpoint"`
	RegistrationEndpoint              string   `json:"registration_endpoint,omitempty"`
	RevocationEndpoint                string   `json:"revocation_endpoint,omitempty"`
	ClientIDMetadataDocumentSupported bool     `json:"client_id_metadata_document_supported,omitempty"`
	TokenEndpointAuthMethodsSupported []string `json:"token_endpoint_auth_methods_supported,omitempty"`
	CodeChallengeMethodsSupported     []string `json:"code_challenge_methods_supported,omitempty"`
	GrantTypesSupported               []string `json:"grant_types_supported,omitempty"`
	ScopesSupported                   []string `json:"scopes_supported,omitempty"`
}

// ClientRegistrationMetadata represents RFC 7591 Dynamic Client Registration request metadata.
// Struct layout matches oauth.ClientRegistrationMetadata (size=120).
type ClientRegistrationMetadata struct {
	RedirectURIs            []string `json:"redirect_uris"`
	TokenEndpointAuthMethod string   `json:"token_endpoint_auth_method,omitempty"`
	GrantTypes              []string `json:"grant_types,omitempty"`
	ResponseTypes           []string `json:"response_types,omitempty"`
	ClientName              string   `json:"client_name,omitempty"`
	ApplicationType         string   `json:"application_type,omitempty"`
}

// ClientRegistrationResponse represents RFC 7591 Dynamic Client Registration response payload.
// Struct layout matches oauth.ClientRegistrationResponse (size=152).
type ClientRegistrationResponse struct {
	ClientRegistrationMetadata
	ClientID     string `json:"client_id"`
	ClientSecret string `json:"client_secret,omitempty"`
}

// RegistrationError represents a non-200/201 error response from an RFC 7591
// Dynamic Client Registration endpoint.
// Struct layout matches oauth.RegistrationError (size=56).
type RegistrationError struct {
	StatusCode  int
	Code        string
	Description string
	Body        string
}

// orig: google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.(*RegistrationError).Error @0x1411db9c0 pclntab_size=288 conf=high
func (e *RegistrationError) Error() string {
	if e.Code != "" {
		return fmt.Sprintf("registration failed: %s (%s)", e.Code, e.Description)
	}
	return fmt.Sprintf("registration failed with status %d: %s", e.StatusCode, e.Body)
}

// NormalizeURL strips default HTTPS port 443 and trailing slashes from rawURL.
// orig: google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.NormalizeURL @0x1411dbae0 pclntab_size=288 conf=high
func NormalizeURL(rawURL string) string {
	u, err := url.Parse(rawURL)
	if err != nil {
		return strings.TrimRight(rawURL, "/")
	}
	if u.Scheme == "https" && u.Port() == "443" {
		u.Host = u.Hostname()
	}
	return strings.TrimRight(u.String(), "/")
}

// CanonicalResourceURI returns the RFC 8707 canonical resource URI by stripping
// any fragment and trailing slashes from the path component.
// orig: google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.CanonicalResourceURI @0x1411dbc00 pclntab_size=224 conf=high
func CanonicalResourceURI(rawURL string) string {
	u, err := url.Parse(rawURL)
	if err != nil {
		return rawURL
	}
	u.Fragment = ""
	u.Path = strings.TrimRight(u.Path, "/")
	return u.String()
}

// SelectScopes clones requested scopes and appends "offline_access" if requested
// is non-empty, supported includes "offline_access", and requested does not already
// include it.
// orig: google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.SelectScopes @0x1411dbce0 pclntab_size=672 conf=high
func SelectScopes(requested, supported []string) []string {
	scopes := slices.Clone(requested)
	if len(scopes) > 0 && slices.Contains(supported, "offline_access") && !slices.Contains(scopes, "offline_access") {
		scopes = append(scopes, "offline_access")
	}
	return scopes
}

// RegisterClient performs RFC 7591 OAuth 2.0 Dynamic Client Registration.
// Folded artifacts: RegisterClient.deferwrap1 @0x1411dd980 (64).
// orig: google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.RegisterClient @0x1411dbf80 pclntab_size=2880 conf=high
func RegisterClient(ctx context.Context, client *http.Client, registrationEndpoint string, metadata *ClientRegistrationMetadata) (*ClientRegistrationResponse, error) {
	bodyBytes, err := json.Marshal(metadata)
	if err != nil {
		return nil, fmt.Errorf("failed to marshal client metadata: %w", err)
	}

	req, err := http.NewRequestWithContext(ctx, http.MethodPost, registrationEndpoint, bytes.NewReader(bodyBytes))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Accept", "application/json")

	resp, err := client.Do(req)
	if err != nil {
		return nil, fmt.Errorf("registration request failed: %w", err)
	}
	defer resp.Body.Close()

	respBody, err := io.ReadAll(io.LimitReader(resp.Body, maxResponseBodyBytes))
	if err != nil {
		return nil, fmt.Errorf("failed to read registration response: %w", err)
	}

	if resp.StatusCode != http.StatusCreated && resp.StatusCode != http.StatusOK {
		if resp.StatusCode == http.StatusBadRequest {
			var regErr struct {
				ErrorCode   string `json:"error"`
				Description string `json:"error_description"`
			}
			if err := json.Unmarshal(respBody, &regErr); err == nil && regErr.ErrorCode != "" {
				return nil, &RegistrationError{
					StatusCode:  resp.StatusCode,
					Code:        regErr.ErrorCode,
					Description: regErr.Description,
				}
			}
		}
		return nil, &RegistrationError{
			StatusCode: resp.StatusCode,
			Body:       string(respBody),
		}
	}

	var regResp ClientRegistrationResponse
	if err := json.Unmarshal(respBody, &regResp); err != nil {
		return nil, fmt.Errorf("failed to decode registration response: %s: %w", string(respBody), err)
	}
	if regResp.ClientID == "" {
		return nil, errors.New("registration response missing required client_id")
	}
	return &regResp, nil
}

// orig: google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.prmMetadataURLs @0x1411dcac0 pclntab_size=832 conf=high
func prmMetadataURLs(serverURL, wwwAuth string) []string {
	var urls []string
	if wwwAuth != "" {
		if metaURL := ExtractChallengeParam(wwwAuth, "resource_metadata"); metaURL != "" {
			urls = append(urls, metaURL)
		}
	}

	u, err := url.Parse(serverURL)
	if err != nil {
		return urls
	}
	if u.Path != "" && u.Path != "/" {
		u.Path = "/.well-known/oauth-protected-resource/" + strings.TrimLeft(u.Path, "/")
		urls = append(urls, u.String())
	}
	u.Path = "/.well-known/oauth-protected-resource"
	urls = append(urls, u.String())
	return urls
}

// DiscoverProtectedResourceMetadata probes RFC 9728 Protected Resource Metadata
// URLs for serverURL (starting with any resource_metadata parameter in wwwAuth)
// and returns the first metadata document whose normalized Resource matches serverURL.
// If wwwAuth includes a scope parameter, it overrides ScopesSupported.
// orig: google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.DiscoverProtectedResourceMetadata @0x1411dce00 pclntab_size=544 conf=high
func DiscoverProtectedResourceMetadata(ctx context.Context, client *http.Client, serverURL, wwwAuth string) *ProtectedResourceMetadata {
	var challengeScope string
	if wwwAuth != "" {
		challengeScope = ExtractChallengeParam(wwwAuth, "scope")
	}

	for _, metaURL := range prmMetadataURLs(serverURL, wwwAuth) {
		prm, err := getJSON[ProtectedResourceMetadata](ctx, client, metaURL)
		if err != nil || prm == nil || NormalizeURL(prm.Resource) != NormalizeURL(serverURL) {
			continue
		}
		if challengeScope != "" {
			prm.ScopesSupported = strings.Fields(challengeScope)
		}
		return prm
	}
	return nil
}

// ExtractChallengeParam extracts a quoted parameter value from a WWW-Authenticate
// header using case-insensitive parameter name matching.
// orig: google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.ExtractChallengeParam @0x1411dd020 pclntab_size=256 conf=high
func ExtractChallengeParam(header, param string) string {
	for _, m := range challengeParamRe.FindAllStringSubmatch(header, -1) {
		if strings.EqualFold(m[1], param) {
			return m[2]
		}
	}
	return ""
}

// orig: google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.authServerMetadataURLs @0x1411dd120 pclntab_size=1056 conf=high
func authServerMetadataURLs(issuer string) []string {
	u, err := url.Parse(issuer)
	if err != nil {
		return nil
	}
	if u.Path == "" || u.Path == "/" {
		var urls []string
		u.Path = "/.well-known/oauth-authorization-server"
		urls = append(urls, u.String())
		u.Path = "/.well-known/openid-configuration"
		urls = append(urls, u.String())
		return urls
	}

	origPath := u.Path
	var urls []string
	u.Path = "/.well-known/oauth-authorization-server/" + strings.TrimLeft(origPath, "/")
	urls = append(urls, u.String())
	u.Path = "/.well-known/openid-configuration/" + strings.TrimLeft(origPath, "/")
	urls = append(urls, u.String())
	u.Path = "/" + strings.Trim(origPath, "/") + "/.well-known/openid-configuration"
	urls = append(urls, u.String())
	return urls
}

// DiscoverAuthServerMetadata discovers RFC 8414 / OIDC authorization server
// metadata for issuer and verifies that PKCE (code_challenge_methods_supported)
// is advertised.
// orig: google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.DiscoverAuthServerMetadata @0x1411dd540 pclntab_size=544 conf=high
func DiscoverAuthServerMetadata(ctx context.Context, client *http.Client, issuer string) (*AuthServerMetadata, error) {
	issuer = NormalizeURL(issuer)
	for _, metaURL := range authServerMetadataURLs(issuer) {
		meta, err := getJSON[AuthServerMetadata](ctx, client, metaURL)
		if err != nil || meta == nil || meta.Issuer == "" {
			continue
		}
		if len(meta.CodeChallengeMethodsSupported) == 0 {
			return nil, fmt.Errorf("authorization server at %s does not implement PKCE", issuer)
		}
		return meta, nil
	}
	return nil, fmt.Errorf("no authorization server metadata found for %s", issuer)
}

// Folded instantiations & artifacts:
//   - getJSON[go.shape.struct { Resource string ... }] @0x1411dde20 (992)
//   - getJSON[go.shape.a19b044e...].deferwrap1 @0x1411dd9c0 (64)
//   - getJSON[go.shape.struct { Resource string ... }].deferwrap1 @0x1411dda00 (64)
// orig: google3/third_party/jetski/cortex/utils/mcp/oauth/oauth.getJSON[go.shape.a19b044e4f4f6620b2be19327ebd4d02f4f7f6f2c8983db101bc3d8c58344edf] @0x1411dda40 pclntab_size=992 conf=high
func getJSON[T any](ctx context.Context, client *http.Client, rawURL string) (*T, error) {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, rawURL, nil)
	if err != nil {
		return nil, err
	}
	resp, err := client.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("HTTP %d from %s", resp.StatusCode, rawURL)
	}
	var result T
	if err := json.NewDecoder(io.LimitReader(resp.Body, maxResponseBodyBytes)).Decode(&result); err != nil {
		return nil, err
	}
	return &result, nil
}

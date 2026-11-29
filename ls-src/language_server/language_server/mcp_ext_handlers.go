package language_server

import (
	"context"
	"crypto/rand"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"time"

	"connectrpc.com/connect"
	"golang.org/x/oauth2"
	"google.golang.org/protobuf/proto"

	"lsrestored/cortex/utils/mcp"
	"lsrestored/cortex/utils/mcp/oauth"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
)

const (
	mcpOAuthPasteCallbackURL  = "https://antigravity.google/oauth-callback"
	mcpOAuthClientMetadataURL = "https://antigravity.google/oauth/client-metadata.json"
	mcpOAuthGoogleIssuer      = "https://accounts.google.com"
	mcpOAuthClientName        = "Google Antigravity"
)

type persistedMcpOAuthCreds struct {
	ClientID     string           `json:"client_id,omitempty"`
	ClientSecret string           `json:"client_secret,omitempty"`
	TokenURL     string           `json:"token_url,omitempty"`
	AuthStyle    oauth2.AuthStyle `json:"auth_style,omitempty"`
	Token        *oauth2.Token    `json:"token"`
}

type pendingMcpOAuthFlow struct {
	ServerName   string
	ServerURL    string
	AuthURL      string
	CodeVerifier string
	State        string
	TokenURL     string
	ClientID     string
	ClientSecret string
	RedirectURL  string
	AuthStyle    oauth2.AuthStyle
}

// mcpOAuthService coordinates RFC 9728 / RFC 8414 / RFC 7591 / PKCE OAuth 2.1 flows
// (including official pre-registered Figma/PayDev clients and proxy/CA-aware HTTP
// transport) and isolated per-AppDataDir token storage for HTTP MCP servers.
type mcpOAuthService struct {
	mu                sync.Mutex
	storePath         string
	httpClientFactory func(endpointURL string) *http.Client
	loopback          oauth.LoopbackServer
	challenges        map[string]string
	pending           map[string]*pendingMcpOAuthFlow
	onCompleted       func(serverName string)
}

func newMcpOAuthService(appDataDir string, httpClientFactory func(endpointURL string) *http.Client, onCompleted func(serverName string)) *mcpOAuthService {
	return &mcpOAuthService{
		storePath:         filepath.Join(appDataDir, "mcp_oauth_tokens.json"),
		httpClientFactory: httpClientFactory,
		challenges:        make(map[string]string),
		pending:           make(map[string]*pendingMcpOAuthFlow),
		onCompleted:       onCompleted,
	}
}

func (m *mcpOAuthService) httpClientFor(endpointURL string) *http.Client {
	if m != nil && m.httpClientFactory != nil {
		if cli := m.httpClientFactory(endpointURL); cli != nil {
			return cli
		}
	}
	return &http.Client{Timeout: 15 * time.Second}
}

func (m *mcpOAuthService) Close() {
	if m == nil {
		return
	}
	_ = m.loopback.Close()
}

func (m *mcpOAuthService) loadAllLocked() map[string]*persistedMcpOAuthCreds {
	out := make(map[string]*persistedMcpOAuthCreds)
	if m.storePath == "" {
		return out
	}
	raw, err := os.ReadFile(m.storePath)
	if err != nil {
		return out
	}
	_ = json.Unmarshal(raw, &out)
	return out
}

func (m *mcpOAuthService) saveAllLocked(all map[string]*persistedMcpOAuthCreds) error {
	if m.storePath == "" {
		return nil
	}
	if err := os.MkdirAll(filepath.Dir(m.storePath), 0o755); err != nil {
		return err
	}
	raw, err := json.MarshalIndent(all, "", "  ")
	if err != nil {
		return err
	}
	return os.WriteFile(m.storePath, raw, 0o600)
}

func (m *mcpOAuthService) AccessToken(serverName, serverURL string) string {
	if m == nil || serverURL == "" {
		return ""
	}
	m.mu.Lock()
	all := m.loadAllLocked()
	norm := oauth.NormalizeURL(serverURL)
	creds := all[norm]
	if creds == nil {
		creds = all[serverName]
	}
	m.mu.Unlock()
	if creds == nil || creds.Token == nil {
		return ""
	}
	// Refresh automatically if expired and we have a refresh token.
	if !creds.Token.Valid() && creds.Token.RefreshToken != "" && creds.TokenURL != "" {
		cfg := &oauth2.Config{
			ClientID:     creds.ClientID,
			ClientSecret: creds.ClientSecret,
			Endpoint: oauth2.Endpoint{
				TokenURL:  creds.TokenURL,
				AuthStyle: creds.AuthStyle,
			},
		}
		tctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		tctx = context.WithValue(tctx, oauth2.HTTPClient, m.httpClientFor(creds.TokenURL))
		fresh, err := cfg.TokenSource(tctx, creds.Token).Token()
		cancel()
		if err == nil && fresh != nil && fresh.AccessToken != "" {
			creds.Token = fresh
			m.mu.Lock()
			all := m.loadAllLocked()
			all[norm] = creds
			_ = m.saveAllLocked(all)
			m.mu.Unlock()
		}
	}
	return creds.Token.AccessToken
}

func (m *mcpOAuthService) RecordChallenge(ctx context.Context, serverName, serverURL, wwwAuth string) string {
	if m == nil || serverURL == "" {
		return ""
	}
	m.mu.Lock()
	m.challenges[serverName] = wwwAuth
	m.mu.Unlock()
	// Best-effort discovery so GetMcpServerStates exposes an authUrl when available.
	flow, err := m.prepareFlow(ctx, serverName, serverURL, false)
	if err != nil || flow == nil {
		return ""
	}
	m.mu.Lock()
	m.pending[serverName] = flow
	m.mu.Unlock()
	return flow.AuthURL
}

func (m *mcpOAuthService) prepareFlow(ctx context.Context, serverName, serverURL string, useLoopback bool) (*pendingMcpOAuthFlow, error) {
	m.mu.Lock()
	wwwAuth := m.challenges[serverName]
	m.mu.Unlock()

	httpCli := m.httpClientFor(serverURL)
	prm := oauth.DiscoverProtectedResourceMetadata(ctx, httpCli, serverURL, wwwAuth)
	if prm == nil || len(prm.AuthorizationServers) == 0 {
		return nil, fmt.Errorf("MCP server %q does not publish OAuth protected resource metadata", serverName)
	}
	issuer := prm.AuthorizationServers[0]
	asMeta, err := oauth.DiscoverAuthServerMetadata(ctx, m.httpClientFor(issuer), issuer)
	if err != nil {
		return nil, fmt.Errorf("OAuth authorization server metadata discovery failed: %w", err)
	}

	var loopbackURL string
	if useLoopback {
		if cb, cbErr := m.loopback.CallbackURL(); cbErr == nil && cb != "" {
			loopbackURL = cb
		}
	}

	// Follow exact official discoverOAuthConfig precedence (@0x141b41a40):
	// 1. Official pre-registered OAuth client (e.g. Figma, PayDev MCP + env overrides)
	// 2. Client ID Metadata Document URL (when advertised by AS)
	// 3. Dynamic Client Registration (RFC 7591) with loopback + paste fallback
	var clientID, clientSecret, redirectURL string
	if preID, preSecret, ok := mcp.LookupPreRegisteredClient(serverURL, issuer); ok {
		clientID = preID
		clientSecret = preSecret
		redirectURL = mcpOAuthPasteCallbackURL
	} else if asMeta.ClientIDMetadataDocumentSupported {
		clientID = mcpOAuthClientMetadataURL
		redirectURL = mcpOAuthPasteCallbackURL
	} else if asMeta.RegistrationEndpoint != "" {
		regClient := m.httpClientFor(asMeta.RegistrationEndpoint)
		grantTypes := []string{"authorization_code"}
		for _, gt := range asMeta.GrantTypesSupported {
			if gt == "refresh_token" {
				grantTypes = append(grantTypes, "refresh_token")
				break
			}
		}
		if len(asMeta.GrantTypesSupported) == 0 {
			grantTypes = append(grantTypes, "refresh_token")
		}
		var regResp *oauth.ClientRegistrationResponse
		var regErr error
		if loopbackURL != "" {
			for _, uris := range [][]string{{loopbackURL, mcpOAuthPasteCallbackURL}, {loopbackURL}} {
				meta := &oauth.ClientRegistrationMetadata{
					RedirectURIs:            uris,
					TokenEndpointAuthMethod: "none",
					GrantTypes:              grantTypes,
					ResponseTypes:           []string{"code"},
					ClientName:              mcpOAuthClientName,
					ApplicationType:         "native",
				}
				regResp, regErr = oauth.RegisterClient(ctx, regClient, asMeta.RegistrationEndpoint, meta)
				if regErr == nil {
					redirectURL = loopbackURL
					break
				}
				var rerr *oauth.RegistrationError
				if !errors.As(regErr, &rerr) || rerr.StatusCode != http.StatusBadRequest {
					return nil, fmt.Errorf("dynamic OAuth client registration failed: %w", regErr)
				}
			}
		}
		if regResp == nil {
			meta := &oauth.ClientRegistrationMetadata{
				RedirectURIs:            []string{mcpOAuthPasteCallbackURL},
				TokenEndpointAuthMethod: "none",
				GrantTypes:              grantTypes,
				ResponseTypes:           []string{"code"},
				ClientName:              mcpOAuthClientName,
			}
			regResp, regErr = oauth.RegisterClient(ctx, regClient, asMeta.RegistrationEndpoint, meta)
			if regErr != nil {
				return nil, fmt.Errorf("dynamic OAuth client registration failed: %w", regErr)
			}
			redirectURL = mcpOAuthPasteCallbackURL
		}
		clientID = regResp.ClientID
		clientSecret = regResp.ClientSecret
	} else {
		return nil, errors.New("OAuth client ID required: server supports neither client ID metadata documents nor dynamic client registration")
	}

	authStyle := oauth2.AuthStyleInParams
	if clientSecret != "" {
		for _, method := range asMeta.TokenEndpointAuthMethodsSupported {
			if method == "client_secret_basic" {
				authStyle = oauth2.AuthStyleInHeader
				break
			}
			if method == "client_secret_post" {
				authStyle = oauth2.AuthStyleInParams
				break
			}
		}
	}

	verifier := oauth2.GenerateVerifier()
	var stateBytes [16]byte
	_, _ = rand.Read(stateBytes[:])
	state := hex.EncodeToString(stateBytes[:])

	scopes := oauth.SelectScopes(prm.ScopesSupported, asMeta.ScopesSupported)
	cfg := &oauth2.Config{
		ClientID:     clientID,
		ClientSecret: clientSecret,
		Endpoint: oauth2.Endpoint{
			AuthURL:   asMeta.AuthorizationEndpoint,
			TokenURL:  asMeta.TokenEndpoint,
			AuthStyle: authStyle,
		},
		RedirectURL: redirectURL,
		Scopes:      scopes,
	}
	opts := []oauth2.AuthCodeOption{
		oauth2.S256ChallengeOption(verifier),
		oauth2.SetAuthURLParam("resource", oauth.CanonicalResourceURI(serverURL)),
	}
	if oauth.NormalizeURL(issuer) == mcpOAuthGoogleIssuer {
		opts = append(opts,
			oauth2.SetAuthURLParam("access_type", "offline"),
			oauth2.SetAuthURLParam("prompt", "consent"),
		)
	}
	authURL := cfg.AuthCodeURL(state, opts...)

	return &pendingMcpOAuthFlow{
		ServerName:   serverName,
		ServerURL:    serverURL,
		AuthURL:      authURL,
		CodeVerifier: verifier,
		State:        state,
		TokenURL:     asMeta.TokenEndpoint,
		ClientID:     clientID,
		ClientSecret: clientSecret,
		RedirectURL:  redirectURL,
		AuthStyle:    authStyle,
	}, nil
}

func (m *mcpOAuthService) exchangeAndSave(ctx context.Context, flow *pendingMcpOAuthFlow, code string) error {
	cfg := &oauth2.Config{
		ClientID:     flow.ClientID,
		ClientSecret: flow.ClientSecret,
		Endpoint: oauth2.Endpoint{
			TokenURL:  flow.TokenURL,
			AuthStyle: flow.AuthStyle,
		},
		RedirectURL: flow.RedirectURL,
	}
	ctx = context.WithValue(ctx, oauth2.HTTPClient, m.httpClientFor(flow.TokenURL))
	tok, err := cfg.Exchange(
		ctx,
		code,
		oauth2.VerifierOption(flow.CodeVerifier),
		oauth2.SetAuthURLParam("resource", oauth.CanonicalResourceURI(flow.ServerURL)),
	)
	if err != nil {
		return err
	}
	m.mu.Lock()
	all := m.loadAllLocked()
	all[oauth.NormalizeURL(flow.ServerURL)] = &persistedMcpOAuthCreds{
		ClientID:     flow.ClientID,
		ClientSecret: flow.ClientSecret,
		TokenURL:     flow.TokenURL,
		AuthStyle:    flow.AuthStyle,
		Token:        tok,
	}
	err = m.saveAllLocked(all)
	delete(m.pending, flow.ServerName)
	m.mu.Unlock()
	if err != nil {
		return err
	}
	if m.onCompleted != nil {
		m.onCompleted(flow.ServerName)
	}
	return nil
}

func (m *mcpOAuthService) StartSignIn(ctx context.Context, serverName, serverURL string, reqMode lspb.PluginAuthSignInMode) (string, lspb.PluginAuthSignInMode, error) {
	wantRedirect := reqMode != lspb.PluginAuthSignInMode_PLUGIN_AUTH_SIGN_IN_MODE_PASTE
	flow, err := m.prepareFlow(ctx, serverName, serverURL, wantRedirect)
	if err != nil {
		return "", lspb.PluginAuthSignInMode_PLUGIN_AUTH_SIGN_IN_MODE_UNSPECIFIED, err
	}
	m.mu.Lock()
	m.pending[serverName] = flow
	m.mu.Unlock()

	actualMode := lspb.PluginAuthSignInMode_PLUGIN_AUTH_SIGN_IN_MODE_PASTE
	if wantRedirect && strings.HasPrefix(flow.RedirectURL, "http://127.0.0.1:") || strings.HasPrefix(flow.RedirectURL, "http://[::1]:") {
		actualMode = lspb.PluginAuthSignInMode_PLUGIN_AUTH_SIGN_IN_MODE_REDIRECT
		m.loopback.Add(flow.State, &oauth.LoopbackFlow{
			Key:     serverName,
			Expires: time.Now().Add(10 * time.Minute),
			Complete: func(exCtx context.Context, code string) error {
				return m.exchangeAndSave(exCtx, flow, code)
			},
		})
	}
	return flow.AuthURL, actualMode, nil
}

func (m *mcpOAuthService) CompleteSignIn(ctx context.Context, serverName, code string) error {
	m.mu.Lock()
	flow := m.pending[serverName]
	m.mu.Unlock()
	if flow == nil {
		return fmt.Errorf("no pending OAuth sign-in flow for MCP server %q", serverName)
	}
	return m.exchangeAndSave(ctx, flow, strings.TrimSpace(code))
}

func (m *mcpOAuthService) Disconnect(serverName, serverURL string) error {
	m.mu.Lock()
	delete(m.pending, serverName)
	all := m.loadAllLocked()
	if serverURL != "" {
		delete(all, oauth.NormalizeURL(serverURL))
	}
	delete(all, serverName)
	err := m.saveAllLocked(all)
	m.mu.Unlock()
	if m.onCompleted != nil {
		m.onCompleted(serverName)
	}
	return err
}

// ---- MCP OAuth RPC Handlers ----

func (s *Server) handleStartMcpOAuthSignIn(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.StartMcpOAuthSignInRequest, *lspb.StartMcpOAuthSignInRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	name := strings.TrimSpace(creq.Msg.GetServerName())
	cfg, ok := s.rt.mcpHub.ServerConfig(name)
	if !ok || cfg.EffectiveURL() == "" {
		writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, fmt.Errorf("HTTP MCP server %q not found", name)))
		return
	}
	authURL, mode, err := s.rt.mcpOAuth.StartSignIn(ctx, name, cfg.EffectiveURL(), creq.Msg.GetMode())
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeFailedPrecondition, err))
		return
	}
	writeUnaryProto(w, wp, &lspb.StartMcpOAuthSignInResponse{
		AuthUrl: authURL,
		Mode:    mode,
	})
}

func (s *Server) handleCompleteMcpOAuth(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.CompleteMcpOAuthRequest, *lspb.CompleteMcpOAuthRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	if err := s.rt.mcpOAuth.CompleteSignIn(ctx, creq.Msg.GetServerName(), creq.Msg.GetAuthorizationCode()); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, err))
		return
	}
	writeUnaryProto(w, wp, &lspb.CompleteMcpOAuthResponse{})
}

func (s *Server) handleDisconnectMcpOAuth(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.DisconnectMcpOAuthRequest, *lspb.DisconnectMcpOAuthRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	name := creq.Msg.GetServerName()
	serverURL := ""
	if cfg, ok := s.rt.mcpHub.ServerConfig(name); ok {
		serverURL = cfg.EffectiveURL()
	}
	if err := s.rt.mcpOAuth.Disconnect(name, serverURL); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
		return
	}
	writeUnaryProto(w, wp, &lspb.DisconnectMcpOAuthResponse{})
}

// ---- MCP Prompts, Resources & Apps RPC Handlers ----

func (s *Server) handleListMcpPrompts(ctx context.Context, w http.ResponseWriter, wp wireProtocol) {
	if s.rt == nil || s.rt.mcpHub == nil {
		writeUnaryProto(w, wp, &lspb.ListMcpPromptsResponse{})
		return
	}
	prompts := s.rt.mcpHub.ListPrompts(ctx)
	out := make([]*cortexpb.McpPromptSpec, 0, len(prompts))
	for _, p := range prompts {
		args := make([]*commonpb.McpPromptArgument, 0, len(p.Arguments))
		for _, a := range p.Arguments {
			args = append(args, &commonpb.McpPromptArgument{
				Name:        a.Name,
				Description: a.Description,
				Required:    a.Required,
			})
		}
		out = append(out, &cortexpb.McpPromptSpec{
			ServerName:  p.ServerName,
			Name:        p.Name,
			Title:       p.Title,
			Description: p.Description,
			Arguments:   args,
		})
	}
	writeUnaryProto(w, wp, &lspb.ListMcpPromptsResponse{Prompts: out})
}

func (s *Server) handleGetMcpPrompt(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetMcpPromptRequest, *lspb.GetMcpPromptRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	res, err := s.rt.mcpHub.GetPrompt(ctx, req.GetServerName(), req.GetName(), req.GetArguments())
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, err))
		return
	}
	msgs := make([]*commonpb.McpPromptMessage, 0, len(res.Messages))
	for _, m := range res.Messages {
		pm := &commonpb.McpPromptMessage{Role: m.Role}
		switch m.ContentType {
		case "image":
			rawBytes, _ := base64.StdEncoding.DecodeString(m.DataBase64)
			pm.Content = &commonpb.McpPromptMessage_Media{
				Media: &commonpb.Media{
					MimeType: m.MimeType,
					Payload:  &commonpb.Media_InlineData{InlineData: rawBytes},
				},
			}
		case "resource":
			rc := &commonpb.McpResourceContent{Uri: m.ResourceURI}
			if m.Text != "" {
				rc.Data = &commonpb.McpResourceContent_Text{
					Text: &commonpb.TextData{Text: m.Text, MimeType: m.MimeType},
				}
			} else if m.DataBase64 != "" {
				rawBytes, _ := base64.StdEncoding.DecodeString(m.DataBase64)
				rc.Data = &commonpb.McpResourceContent_MediaContent{
					MediaContent: &commonpb.Media{
						MimeType: m.MimeType,
						Payload:  &commonpb.Media_InlineData{InlineData: rawBytes},
					},
				}
			}
			pm.Content = &commonpb.McpPromptMessage_Resource{Resource: rc}
		default:
			pm.Content = &commonpb.McpPromptMessage_Text{Text: m.Text}
		}
		msgs = append(msgs, pm)
	}
	writeUnaryProto(w, wp, &lspb.GetMcpPromptResponse{
		Description: res.Description,
		Messages:    msgs,
	})
}

func (s *Server) handleListMcpResources(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.ListMcpResourcesRequest, *lspb.ListMcpResourcesRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	if s.rt == nil || s.rt.mcpHub == nil {
		writeUnaryProto(w, wp, &lspb.ListMcpResourcesResponse{})
		return
	}
	items := s.rt.mcpHub.ListResources(ctx, creq.Msg.GetServerName(), creq.Msg.GetQuery())
	out := make([]*commonpb.McpResourceItem, 0, len(items))
	for _, r := range items {
		it := &commonpb.McpResourceItem{
			Uri:        r.URI,
			Name:       r.Name,
			ServerName: r.ServerName,
		}
		if r.Description != "" {
			it.Description = proto.String(r.Description)
		}
		if r.MimeType != "" {
			it.MimeType = proto.String(r.MimeType)
		}
		out = append(out, it)
	}
	writeUnaryProto(w, wp, &lspb.ListMcpResourcesResponse{Resources: out})
}

func (s *Server) handleLaunchMcpApp(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.LaunchMcpAppRequest, *lspb.LaunchMcpAppRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	if req.GetServerName() == "" || req.GetToolName() == "" {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, errors.New("server_name and tool_name are required")))
		return
	}
	resJSON, err := s.rt.mcpHub.CallToolRawByServer(ctx, req.GetServerName(), req.GetToolName(), req.GetArgumentsJson())
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
		return
	}
	writeUnaryProto(w, wp, &lspb.LaunchMcpAppResponse{
		CallToolResultJson: resJSON,
	})
}

func (s *Server) handleCallMcpAppTool(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.CallMcpAppToolRequest, *lspb.CallMcpAppToolRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	resJSON, err := s.rt.mcpHub.CallToolRawByServer(ctx, req.GetServerName(), req.GetToolName(), req.GetArgumentsJson())
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
		return
	}
	writeUnaryProto(w, wp, &lspb.CallMcpAppToolResponse{
		CallToolResultJson: resJSON,
	})
}

func (s *Server) handleGetMcpAppResource(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetMcpAppResourceRequest, *lspb.GetMcpAppResourceRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	res, err := s.rt.mcpHub.ReadResource(ctx, req.GetServerName(), req.GetUri())
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, err))
		return
	}
	html := res.Text
	if html == "" && res.BlobBase64 != "" {
		if decoded, decErr := base64.StdEncoding.DecodeString(res.BlobBase64); decErr == nil {
			html = string(decoded)
		}
	}
	mime := res.MimeType
	if mime == "" {
		mime = "text/html"
	}
	writeUnaryProto(w, wp, &lspb.GetMcpAppResourceResponse{
		Html:     html,
		MimeType: mime,
		MetaJson: res.MetaJSON,
	})
}

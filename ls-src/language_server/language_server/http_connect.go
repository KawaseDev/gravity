package language_server

import (
	"context"
	"crypto/subtle"
	"encoding/base64"
	"encoding/binary"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strings"
	"time"

	"connectrpc.com/connect"
	"github.com/google/uuid"
	"google.golang.org/protobuf/encoding/protojson"
	"google.golang.org/protobuf/proto"

	"lsrestored/cortex/chatconverters"
	"lsrestored/cortex/engine"
	apipb "lsrestored/gen/devtools/jetski/boq/api/proto/api_go_proto"
	jetskipb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_jetski_service_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	configpb "lsrestored/gen/third_party/jetski/config_pb/config_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/language_server/code_assist_client/codeassistclient"
	"lsrestored/language_server/marketplace"
	"lsrestored/language_server/metadata_provider"
	"lsrestored/language_server/remotecontrol"
	"lsrestored/models/model_config"
)

var (
	pjsonMarshal   = protojson.MarshalOptions{UseProtoNames: false, EmitUnpopulated: false}
	pjsonUnmarshal = protojson.UnmarshalOptions{DiscardUnknown: true}
)

type wireProtocol int

const (
	protoConnectJSON wireProtocol = iota
	protoConnectProto
	protoGRPCWebJSON
	protoGRPCWebProto
	protoConnectStreamJSON
	protoConnectStreamProto
)

func detectWireProtocol(r *http.Request) wireProtocol {
	ct := strings.ToLower(r.Header.Get("Content-Type"))
	switch {
	case strings.Contains(ct, "grpc-web+proto"):
		return protoGRPCWebProto
	case strings.Contains(ct, "grpc-web"):
		return protoGRPCWebJSON
	case strings.Contains(ct, "connect+proto"):
		return protoConnectStreamProto
	case strings.Contains(ct, "connect+json"):
		return protoConnectStreamJSON
	case strings.Contains(ct, "application/proto") || strings.Contains(ct, "application/protobuf"):
		return protoConnectProto
	default:
		return protoConnectJSON
	}
}

func encodeEnvelope(payload []byte, flags byte) []byte {
	frame := make([]byte, 5+len(payload))
	frame[0] = flags
	binary.BigEndian.PutUint32(frame[1:5], uint32(len(payload)))
	copy(frame[5:], payload)
	return frame
}

func unwrapRequestBytes(raw []byte, wp wireProtocol) []byte {
	if (wp == protoGRPCWebJSON || wp == protoGRPCWebProto || wp == protoConnectStreamJSON || wp == protoConnectStreamProto) && len(raw) >= 5 {
		n := binary.BigEndian.Uint32(raw[1:5])
		if int(5+n) <= len(raw) {
			return raw[5 : 5+n]
		}
	}
	return raw
}

func writeUnaryError(w http.ResponseWriter, wp wireProtocol, err error) {
	code := connect.CodeInternal
	httpStatus := http.StatusInternalServerError
	msg := err.Error()
	var ce *connect.Error
	if errors.As(err, &ce) {
		code = ce.Code()
		msg = ce.Message()
		switch code {
		case connect.CodeInvalidArgument:
			httpStatus = http.StatusBadRequest
		case connect.CodeFailedPrecondition:
			httpStatus = http.StatusBadRequest
		case connect.CodeUnauthenticated:
			httpStatus = http.StatusUnauthorized
		case connect.CodePermissionDenied:
			httpStatus = http.StatusForbidden
		case connect.CodeNotFound:
			httpStatus = http.StatusNotFound
		case connect.CodeUnimplemented:
			httpStatus = http.StatusNotFound
		}
	}
	if wp == protoGRPCWebJSON || wp == protoGRPCWebProto {
		ct := "application/grpc-web+json"
		if wp == protoGRPCWebProto {
			ct = "application/grpc-web+proto"
		}
		trailer := encodeEnvelope([]byte(fmt.Sprintf("grpc-status: %d\r\ngrpc-message: %s\r\n", int(code), url.PathEscape(msg))), 0x80)
		w.Header().Set("Content-Type", ct)
		w.Header().Set("Cache-Control", "no-store")
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write(trailer)
		return
	}
	if wp == protoConnectStreamJSON || wp == protoConnectStreamProto {
		ct := "application/connect+json"
		if wp == protoConnectStreamProto {
			ct = "application/connect+proto"
		}
		endPayload, _ := json.Marshal(map[string]any{
			"error": map[string]string{
				"code":    code.String(),
				"message": msg,
			},
		})
		w.Header().Set("Content-Type", ct)
		w.Header().Set("Cache-Control", "no-store")
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write(encodeEnvelope(endPayload, 0x02))
		return
	}
	body, _ := json.Marshal(map[string]string{
		"code":    code.String(),
		"message": msg,
	})
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Cache-Control", "no-store")
	w.WriteHeader(httpStatus)
	_, _ = w.Write(body)
}

func writeUnaryProto(w http.ResponseWriter, wp wireProtocol, msg proto.Message) {
	switch wp {
	case protoConnectProto:
		b, err := proto.Marshal(msg)
		if err != nil {
			writeUnaryError(w, wp, err)
			return
		}
		w.Header().Set("Content-Type", "application/proto")
		w.Header().Set("Cache-Control", "no-store")
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write(b)
	case protoGRPCWebProto:
		b, err := proto.Marshal(msg)
		if err != nil {
			writeUnaryError(w, wp, err)
			return
		}
		frame := encodeEnvelope(b, 0x00)
		trailer := encodeEnvelope([]byte("grpc-status: 0\r\n"), 0x80)
		w.Header().Set("Content-Type", "application/grpc-web+proto")
		w.Header().Set("Cache-Control", "no-store")
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write(frame)
		_, _ = w.Write(trailer)
	case protoGRPCWebJSON:
		b, err := pjsonMarshal.Marshal(msg)
		if err != nil {
			writeUnaryError(w, wp, err)
			return
		}
		frame := encodeEnvelope(b, 0x00)
		trailer := encodeEnvelope([]byte("grpc-status: 0\r\n"), 0x80)
		w.Header().Set("Content-Type", "application/grpc-web+json")
		w.Header().Set("Cache-Control", "no-store")
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write(frame)
		_, _ = w.Write(trailer)
	default:
		b, err := pjsonMarshal.Marshal(msg)
		if err != nil {
			writeUnaryError(w, wp, err)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.Header().Set("Cache-Control", "no-store")
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write(b)
	}
}

func writeUnaryJSON(w http.ResponseWriter, wp wireProtocol, obj any) {
	b, err := json.Marshal(obj)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	if wp == protoGRPCWebJSON || wp == protoGRPCWebProto {
		frame := encodeEnvelope(b, 0x00)
		trailer := encodeEnvelope([]byte("grpc-status: 0\r\n"), 0x80)
		w.Header().Set("Content-Type", "application/grpc-web+json")
		w.Header().Set("Cache-Control", "no-store")
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write(frame)
		_, _ = w.Write(trailer)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Cache-Control", "no-store")
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write(b)
}

type streamWriter struct {
	w       http.ResponseWriter
	flusher http.Flusher
	wp      wireProtocol
}

func startStream(w http.ResponseWriter, wp wireProtocol) *streamWriter {
	fl, _ := w.(http.Flusher)
	ct := "application/connect+json"
	switch wp {
	case protoConnectStreamProto, protoConnectProto:
		ct = "application/connect+proto"
	case protoGRPCWebProto:
		ct = "application/grpc-web+proto"
	case protoGRPCWebJSON:
		ct = "application/grpc-web+json"
	}
	w.Header().Set("Content-Type", ct)
	w.Header().Set("Cache-Control", "no-store")
	w.WriteHeader(http.StatusOK)
	if fl != nil {
		fl.Flush()
	}
	return &streamWriter{w: w, flusher: fl, wp: wp}
}

func (sw *streamWriter) sendJSON(obj any) error {
	b, err := json.Marshal(obj)
	if err != nil {
		return err
	}
	if _, err := sw.w.Write(encodeEnvelope(b, 0x00)); err != nil {
		return err
	}
	if sw.flusher != nil {
		sw.flusher.Flush()
	}
	return nil
}

func (sw *streamWriter) sendProto(msg proto.Message) error {
	var (
		b   []byte
		err error
	)
	if sw.wp == protoConnectProto || sw.wp == protoConnectStreamProto || sw.wp == protoGRPCWebProto {
		b, err = proto.Marshal(msg)
	} else {
		b, err = pjsonMarshal.Marshal(msg)
	}
	if err != nil {
		return err
	}
	if _, err := sw.w.Write(encodeEnvelope(b, 0x00)); err != nil {
		return err
	}
	if sw.flusher != nil {
		sw.flusher.Flush()
	}
	return nil
}

func (sw *streamWriter) end() {
	if sw.wp == protoGRPCWebJSON || sw.wp == protoGRPCWebProto {
		_, _ = sw.w.Write(encodeEnvelope([]byte("grpc-status: 0\r\n"), 0x80))
	} else {
		_, _ = sw.w.Write(encodeEnvelope([]byte("{}"), 0x02))
	}
	if sw.flusher != nil {
		sw.flusher.Flush()
	}
}

func unmarshalProtoReq[T any, PT interface {
	*T
	proto.Message
}](raw []byte, wp wireProtocol) (*connect.Request[T], error) {
	msg := PT(new(T))
	payload := unwrapRequestBytes(raw, wp)
	if len(payload) > 0 {
		if wp == protoConnectProto || wp == protoConnectStreamProto || wp == protoGRPCWebProto {
			if err := proto.Unmarshal(payload, msg); err != nil {
				return nil, connect.NewError(connect.CodeInvalidArgument, err)
			}
		} else {
			trimmed := strings.TrimSpace(string(payload))
			if trimmed != "" && trimmed != "{}" {
				if err := pjsonUnmarshal.Unmarshal(payload, msg); err != nil {
					return nil, connect.NewError(connect.CodeInvalidArgument, err)
				}
			}
		}
	}
	return connect.NewRequest(msg), nil
}

func callProtoRPC[ReqT any, PReq interface {
	*ReqT
	proto.Message
}, RespT any, PResp interface {
	*RespT
	proto.Message
}](
	ctx context.Context,
	w http.ResponseWriter,
	raw []byte,
	wp wireProtocol,
	fn func(context.Context, *connect.Request[ReqT]) (*connect.Response[RespT], error),
) {
	creq, err := unmarshalProtoReq[ReqT, PReq](raw, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	resp, err := fn(ctx, creq)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	var out proto.Message
	if resp != nil && resp.Msg != nil {
		out = PResp(resp.Msg)
	} else {
		out = PResp(new(RespT))
	}
	writeUnaryProto(w, wp, out)
}

func (s *Server) newHTTPHandler() http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// CORS headers for local dev / Electron frontend origins
		if origin := r.Header.Get("Origin"); origin != "" {
			w.Header().Set("Access-Control-Allow-Origin", origin)
			w.Header().Set("Access-Control-Allow-Credentials", "true")
			w.Header().Set("Access-Control-Allow-Headers", "Content-Type, X-Codeium-Csrf-Token, X-Antigravity-Csrf-Token, Authorization, Connect-Protocol-Version, X-Grpc-Web")
			w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
		}
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}

		p := r.URL.Path
		switch {
		case p == "/healthz":
			w.WriteHeader(http.StatusOK)
			_, _ = w.Write([]byte("ok"))
			return
		case p == "/artifact" && r.Method == http.MethodGet:
			s.handleServeArtifact(w, r)
			return
		case strings.HasPrefix(p, "/static/artifacts/") && r.Method == http.MethodGet:
			s.handleServeStaticArtifact(w, r)
			return
		case p == "/clearcut_proxy":
			body, _ := io.ReadAll(io.LimitReader(r.Body, 32<<20))
			s.handleUpstreamClearcutForwarding(w, r, body)
			return
		case p == "/auth/mint":
			csrf := ""
			if s.config != nil {
				csrf = s.config.CsrfToken
			}
			s.authMintHandlerFor(csrf)(w, r)
			return
		case p == "/auth" && r.Method == http.MethodPost:
			csrf := ""
			if s.config != nil {
				csrf = s.config.CsrfToken
			}
			if s.config != nil && s.config.RequireAuthenticatedUIBootstrap {
				s.authHandlerFor(csrf)(w, r)
				return
			}
			writeUnaryJSON(w, detectWireProtocol(r), map[string]any{"ok": true, "csrfToken": csrf})
			return
		}

		// ConnectRPC / gRPC-Web procedure dispatch: /<pkg.ServiceName>/<MethodName>
		if r.Method == http.MethodPost && isRPCProcedurePath(p) {
			if !s.verifyCSRF(r) {
				writeUnaryError(w, detectWireProtocol(r), connect.NewError(connect.CodeUnauthenticated, errors.New("invalid csrf token")))
				return
			}
			// Return CodeUnimplemented for ActuatorService so Electron Hub immediately
			// falls back to SubscribeToAgentBrowserRequests without a 10s no-ack delay.
			if strings.Contains(p, "ActuatorService/") {
				writeUnaryError(w, detectWireProtocol(r), connect.NewError(connect.CodeUnimplemented, errors.New("ActuatorService unimplemented")))
				return
			}
			idx := strings.LastIndex(p, "/")
			method := p[idx+1:]
			s.dispatchRPC(w, r, method)
			return
		}

		// Optional static SPA bundle serving (for launching restored web/dist or app/dist directly)
		if s.rt != nil && s.rt.opts.WebDistDir != "" {
			s.serveStaticSPA(w, r, s.rt.opts.WebDistDir)
			return
		}
		http.NotFound(w, r)
	})
}

func isRPCProcedurePath(p string) bool {
	if !strings.HasPrefix(p, "/") {
		return false
	}
	parts := strings.Split(strings.TrimPrefix(p, "/"), "/")
	return len(parts) == 2 && strings.Contains(parts[0], ".") && len(parts[1]) > 0
}

func (s *Server) verifyCSRF(r *http.Request) bool {
	if s.config == nil || s.config.CsrfToken == "" {
		return true
	}
	for _, hdr := range []string{"X-Codeium-Csrf-Token", "X-Antigravity-Csrf-Token"} {
		if got := r.Header.Get(hdr); got != "" && subtle.ConstantTimeCompare([]byte(got), []byte(s.config.CsrfToken)) == 1 {
			return true
		}
	}
	if s.bootstrapTokenManager != nil {
		if tok := strings.TrimPrefix(r.Header.Get("Authorization"), "Bearer "); tok != "" {
			if s.bootstrapTokenManager.ValidateAndBurn(tok) {
				return true
			}
		}
	}
	return false
}

func (s *Server) dispatchRPC(w http.ResponseWriter, r *http.Request, method string) {
	wp := detectWireProtocol(r)
	rawBody, err := io.ReadAll(io.LimitReader(r.Body, 32<<20))
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	ctx := r.Context()

	// 1. All restored protobuf Auth, Account & Plugin Auth RPCs
	switch method {
	case "HasAuthToken":
		callProtoRPC[lspb.HasAuthTokenRequest, *lspb.HasAuthTokenRequest, lspb.HasAuthTokenResponse, *lspb.HasAuthTokenResponse](ctx, w, rawBody, wp, s.HasAuthToken)
		return
	case "GetAuthStatus":
		callProtoRPC[lspb.GetAuthStatusRequest, *lspb.GetAuthStatusRequest, lspb.GetAuthStatusResponse, *lspb.GetAuthStatusResponse](ctx, w, rawBody, wp, s.GetAuthStatus)
		return
	case "Login":
		callProtoRPC[lspb.LoginRequest, *lspb.LoginRequest, lspb.LoginResponse, *lspb.LoginResponse](ctx, w, rawBody, wp, s.Login)
		return
	case "GetLoginSession":
		callProtoRPC[lspb.GetLoginSessionRequest, *lspb.GetLoginSessionRequest, lspb.GetLoginSessionResponse, *lspb.GetLoginSessionResponse](ctx, w, rawBody, wp, s.GetLoginSession)
		return
	case "CancelLogin":
		callProtoRPC[lspb.CancelLoginRequest, *lspb.CancelLoginRequest, lspb.CancelLoginResponse, *lspb.CancelLoginResponse](ctx, w, rawBody, wp, s.CancelLogin)
		return
	case "SwitchLoginToAuthCode":
		callProtoRPC[lspb.SwitchLoginToAuthCodeRequest, *lspb.SwitchLoginToAuthCodeRequest, lspb.SwitchLoginToAuthCodeResponse, *lspb.SwitchLoginToAuthCodeResponse](ctx, w, rawBody, wp, s.SwitchLoginToAuthCode)
		return
	case "SubmitLoginAuthCode":
		callProtoRPC[lspb.SubmitLoginAuthCodeRequest, *lspb.SubmitLoginAuthCodeRequest, lspb.SubmitLoginAuthCodeResponse, *lspb.SubmitLoginAuthCodeResponse](ctx, w, rawBody, wp, s.SubmitLoginAuthCode)
		return
	case "AuthLogout":
		callProtoRPC[lspb.AuthLogoutRequest, *lspb.AuthLogoutRequest, lspb.AuthLogoutResponse, *lspb.AuthLogoutResponse](ctx, w, rawBody, wp, s.AuthLogout)
		return
	case "GetHubOAuthAccessToken":
		callProtoRPC[lspb.GetHubOAuthAccessTokenRequest, *lspb.GetHubOAuthAccessTokenRequest, lspb.GetHubOAuthAccessTokenResponse, *lspb.GetHubOAuthAccessTokenResponse](ctx, w, rawBody, wp, s.GetHubOAuthAccessToken)
		return
	case "ValidateProject":
		callProtoRPC[lspb.ValidateProjectRequest, *lspb.ValidateProjectRequest, lspb.ValidateProjectResponse, *lspb.ValidateProjectResponse](ctx, w, rawBody, wp, s.ValidateProject)
		return
	case "ListLicenses":
		callProtoRPC[lspb.ListLicensesRequest, *lspb.ListLicensesRequest, lspb.ListLicensesResponse, *lspb.ListLicensesResponse](ctx, w, rawBody, wp, s.ListLicenses)
		return
	case "SelectLicense":
		callProtoRPC[lspb.SelectLicenseRequest, *lspb.SelectLicenseRequest, lspb.SelectLicenseResponse, *lspb.SelectLicenseResponse](ctx, w, rawBody, wp, s.SelectLicense)
		return
	case "SelfAssignLicense":
		callProtoRPC[lspb.SelfAssignLicenseRequest, *lspb.SelfAssignLicenseRequest, lspb.SelfAssignLicenseResponse, *lspb.SelfAssignLicenseResponse](ctx, w, rawBody, wp, s.SelfAssignLicense)
		return
	case "SearchGcpProjects":
		callProtoRPC[lspb.SearchGcpProjectsRequest, *lspb.SearchGcpProjectsRequest, lspb.SearchGcpProjectsResponse, *lspb.SearchGcpProjectsResponse](ctx, w, rawBody, wp, s.SearchGcpProjects)
		return
	case "GetUserStatus":
		callProtoRPC[lspb.GetUserStatusRequest, *lspb.GetUserStatusRequest, lspb.GetUserStatusResponse, *lspb.GetUserStatusResponse](ctx, w, rawBody, wp, s.GetUserStatus)
		return
	case "GetLoadCodeAssist":
		callProtoRPC[lspb.GetLoadCodeAssistRequest, *lspb.GetLoadCodeAssistRequest, lspb.GetLoadCodeAssistResponse, *lspb.GetLoadCodeAssistResponse](ctx, w, rawBody, wp, s.GetLoadCodeAssist)
		return
	case "RetrieveUserQuotaSummary":
		callProtoRPC[lspb.RetrieveUserQuotaSummaryRequest, *lspb.RetrieveUserQuotaSummaryRequest, lspb.RetrieveUserQuotaSummaryResponse, *lspb.RetrieveUserQuotaSummaryResponse](ctx, w, rawBody, wp, s.RetrieveUserQuotaSummary)
		return
	case "ClaimBankedQuotaReset":
		callProtoRPC[lspb.ClaimBankedQuotaResetRequest, *lspb.ClaimBankedQuotaResetRequest, lspb.ClaimBankedQuotaResetResponse, *lspb.ClaimBankedQuotaResetResponse](ctx, w, rawBody, wp, s.ClaimBankedQuotaReset)
		return
	case "FetchUserInfo":
		var us *jetskipb.UserSettings
		if s.codeAssistClient != nil {
			if resp, err := s.codeAssistClient.FetchUserInfo(ctx, false); err == nil && resp != nil {
				us = resp.GetUserSettings()
			}
		}
		if us == nil {
			us = &jetskipb.UserSettings{TelemetryEnabled: false}
		}
		writeUnaryProto(w, wp, &jetskipb.FetchUserInfoResponse{UserSettings: us})
		return
	case "SetUserInfo":
		var reqProto jetskipb.FetchUserInfoResponse
		if len(unwrapRequestBytes(rawBody, wp)) > 0 {
			if wp == protoConnectProto || wp == protoGRPCWebProto {
				_ = proto.Unmarshal(unwrapRequestBytes(rawBody, wp), &reqProto)
			} else {
				_ = pjsonUnmarshal.Unmarshal(unwrapRequestBytes(rawBody, wp), &reqProto)
			}
		}
		us := reqProto.GetUserSettings()
		if us == nil {
			us = &jetskipb.UserSettings{}
		}
		if s.codeAssistClient != nil {
			if resp, err := s.codeAssistClient.SetUserInfo(ctx, us); err == nil && resp != nil && resp.GetUserSettings() != nil {
				us = resp.GetUserSettings()
			}
		}
		writeUnaryProto(w, wp, &jetskipb.FetchUserInfoResponse{UserSettings: us})
		return
	case "ListPluginAuthProviders":
		callProtoRPC[lspb.ListPluginAuthProvidersRequest, *lspb.ListPluginAuthProvidersRequest, lspb.ListPluginAuthProvidersResponse, *lspb.ListPluginAuthProvidersResponse](ctx, w, rawBody, wp, s.ListPluginAuthProviders)
		return
	case "SignInPluginAuthProvider":
		callProtoRPC[lspb.SignInPluginAuthProviderRequest, *lspb.SignInPluginAuthProviderRequest, lspb.SignInPluginAuthProviderResponse, *lspb.SignInPluginAuthProviderResponse](ctx, w, rawBody, wp, s.SignInPluginAuthProvider)
		return
	case "SignOutPluginAuthProvider":
		callProtoRPC[lspb.SignOutPluginAuthProviderRequest, *lspb.SignOutPluginAuthProviderRequest, lspb.SignOutPluginAuthProviderResponse, *lspb.SignOutPluginAuthProviderResponse](ctx, w, rawBody, wp, s.SignOutPluginAuthProvider)
		return
	case "SetDefaultPluginAuthAccount":
		callProtoRPC[lspb.SetDefaultPluginAuthAccountRequest, *lspb.SetDefaultPluginAuthAccountRequest, lspb.SetDefaultPluginAuthAccountResponse, *lspb.SetDefaultPluginAuthAccountResponse](ctx, w, rawBody, wp, s.SetDefaultPluginAuthAccount)
		return
	case "SetPluginAuthAccountLabel":
		callProtoRPC[lspb.SetPluginAuthAccountLabelRequest, *lspb.SetPluginAuthAccountLabelRequest, lspb.SetPluginAuthAccountLabelResponse, *lspb.SetPluginAuthAccountLabelResponse](ctx, w, rawBody, wp, s.SetPluginAuthAccountLabel)
		return
	case "StartPluginAuthSignIn":
		callProtoRPC[lspb.StartPluginAuthSignInRequest, *lspb.StartPluginAuthSignInRequest, lspb.StartPluginAuthSignInResponse, *lspb.StartPluginAuthSignInResponse](ctx, w, rawBody, wp, s.StartPluginAuthSignIn)
		return
	}

	// Parse JSON request body for local/frontend RPCs
	var reqMap map[string]any
	payload := unwrapRequestBytes(rawBody, wp)
	if len(payload) > 0 {
		_ = json.Unmarshal(payload, &reqMap)
	}
	if reqMap == nil {
		reqMap = map[string]any{}
	}

	// 2. Frontend Server / Config / Model / Experiment / Workspace / Cascade / Customizations RPCs
	switch method {
	case "AuthPolicy":
		settings := s.authPolicy.Settings()
		writeUnaryJSON(w, wp, map[string]any{
			"consumerLoginDisabled": settings.EffectiveConsumerLoginDisabled(),
		})
	case "Heartbeat", "GetStatus":
		writeUnaryJSON(w, wp, map[string]any{})
	case "Exit":
		writeUnaryJSON(w, wp, map[string]any{})
		go func() {
			time.Sleep(50 * time.Millisecond)
			_ = s.Close()
		}()
	case "GetLocalUserInfo":
		home, _ := os.UserHomeDir()
		user := os.Getenv("USERNAME")
		if user == "" {
			user = os.Getenv("USER")
		}
		writeUnaryJSON(w, wp, map[string]any{
			"username":    user,
			"homeDirUri":  pathToFileURI(home),
			"machineType": runtime.GOOS,
		})
	case "GetServerConfiguration":
		writeUnaryJSON(w, wp, map[string]any{
			"config": map[string]any{
				"devMode":                 s.config.DevMode,
				"isGoogleEnvironment":     s.config.IsGoogleInternal,
				"standalone":              s.config.Standalone,
				"isJetski":                true,
				"antigravityHub":          s.config.AntigravityHub,
				"appDataDir":              s.config.AppDataDir,
				"subclientType":           codeassistclient.SubclientType,
				"sandboxAvailable":        false,
				"maxNumTrackedWorkspaces": 20,
			},
		})
	case "GetCascadeModelConfigs":
		var cfgData *commonpb.CascadeModelConfigData
		if s.platformClient != nil {
			if st, err := s.platformClient.GetUserStatus(ctx, false); err == nil && st != nil {
				cfgData = st.GetUserStatus().GetCascadeModelConfigData()
			}
		} else if s.codeAssistClient != nil {
			if st, err := s.codeAssistClient.GetUserStatus(ctx, false); err == nil && st != nil {
				cfgData = st.GetUserStatus().GetCascadeModelConfigData()
			}
		}
		resp := &lspb.GetCascadeModelConfigsResponse{}
		if cfgData != nil {
			resp.ClientModelConfigs = cfgData.GetClientModelConfigs()
			resp.ClientModelSorts = cfgData.GetClientModelSorts()
			resp.DefaultOverrideModelConfig = cfgData.GetDefaultOverrideModelConfig()
		}
		writeUnaryProto(w, wp, resp)
	case "GetCommandModelConfigs":
		var cfgData *commonpb.CascadeModelConfigData
		if s.platformClient != nil {
			if st, err := s.platformClient.GetUserStatus(ctx, false); err == nil && st != nil {
				cfgData = st.GetUserStatus().GetCascadeModelConfigData()
			}
		} else if s.codeAssistClient != nil {
			if st, err := s.codeAssistClient.GetUserStatus(ctx, false); err == nil && st != nil {
				cfgData = st.GetUserStatus().GetCascadeModelConfigData()
			}
		}
		resp := &lspb.GetCommandModelConfigsResponse{}
		if cfgData != nil {
			resp.ClientModelConfigs = cfgData.GetClientModelConfigs()
		}
		writeUnaryProto(w, wp, resp)
	case "GetMendelFlags", "GetExperiments", "GetFeatureFlags":
		s.handleGetMendelFlags(ctx, w, wp)
	case "SetMendelFlagOverrides":
		s.handleSetMendelFlagOverrides(w, rawBody, wp, reqMap)
	case "JetboxSubscribeToState":
		s.handleJetboxSubscribeToState(w, r, wp)
	case "JetboxWriteState":
		s.handleJetboxWriteState(w, wp, reqMap)
	case "JetboxReadAppState":
		s.rt.mu.RLock()
		st := s.buildJetboxStateMessageLocked()
		s.rt.mu.RUnlock()
		writeUnaryJSON(w, wp, map[string]any{"appState": st["appState"]})
	case "JetboxReadUserConfig":
		s.rt.mu.RLock()
		st := s.buildJetboxStateMessageLocked()
		s.rt.mu.RUnlock()
		writeUnaryJSON(w, wp, map[string]any{"userConfig": st["userConfig"]})
	case "GetBypassSettings":
		s.handleGetBypassSettings(w, wp)
	case "SetBypassSettings":
		s.handleSetBypassSettings(w, wp, reqMap)
	case "GetModelCompactionSettings":
		s.handleGetModelCompactionSettings(ctx, w, wp, reqMap)
	case "SetModelCompactionSettings":
		s.handleSetModelCompactionSettings(ctx, w, wp, reqMap)
	case "ListProjects":
		s.rt.mu.RLock()
		ids := make([]string, 0, len(s.rt.projects))
		for _, pr := range s.rt.projects {
			if id, _ := pr["id"].(string); id != "" {
				ids = append(ids, id)
			}
		}
		s.rt.mu.RUnlock()
		writeUnaryJSON(w, wp, map[string]any{"projectIds": ids})
	case "ReadProjects":
		s.rt.mu.RLock()
		projs := append([]map[string]any(nil), s.rt.projects...)
		s.rt.mu.RUnlock()
		writeUnaryJSON(w, wp, map[string]any{
			"projects":      projs,
			"notFoundIds":   []string{},
			"failedIds":     []string{},
			"errorMessages": map[string]string{},
		})
	case "ReadProject":
		var found map[string]any
		wantID, _ := reqMap["id"].(string)
		s.rt.mu.RLock()
		for _, pr := range s.rt.projects {
			if pr["id"] == wantID || found == nil {
				found = pr
				if pr["id"] == wantID {
					break
				}
			}
		}
		s.rt.mu.RUnlock()
		writeUnaryJSON(w, wp, map[string]any{"project": found})
	case "CreateProject":
		s.handleCreateProjectV2(w, wp, reqMap)
	case "UpdateProject":
		s.handleUpdateProject(w, wp, reqMap)
	case "AddEnvironmentToProject":
		s.handleAddEnvironmentToProject(w, wp, reqMap)
	case "CreateScratchProjectFolder":
		s.handleCreateScratchProjectFolder(w, rawBody, wp)
	case "DeleteProject":
		s.handleDeleteProject(w, wp, reqMap)
	case "ResolveFolder":
		s.handleResolveFolder(ctx, w, rawBody, wp)
	case "ProjectUpdatesStream":
		s.handleProjectUpdatesStream(w, r, wp)
	case "GetWorkspaceInfos":
		workDir := s.rt.opts.DefaultWorkDir
		if workDir == "" {
			workDir, _ = os.Getwd()
		}
		uri := pathToFileURI(workDir)
		gitRoot := resolveGitRoot(ctx, workDir)
		if gitRoot == "" {
			gitRoot = workDir
		}
		writeUnaryJSON(w, wp, map[string]any{
			"workspaceInfos": []map[string]any{{"workspaceUri": uri, "gitRootUri": pathToFileURI(gitRoot)}},
		})
	case "GetRepoInfos":
		s.handleGetRepoInfosV2(ctx, w, wp, reqMap)
	case "StatUri":
		s.handleStatUri(w, rawBody, wp)
	case "ReadFile":
		s.handleReadFile(w, rawBody, wp)
	case "WriteFile":
		s.handleWriteFile(w, rawBody, wp)
	case "CreateDirectory":
		s.handleCreateDirectory(w, rawBody, wp)
	case "ReadDir":
		s.handleReadDirProto(w, rawBody, wp, reqMap)
	case "SearchFiles":
		s.handleSearchFiles(w, rawBody, wp)
	case "GetCodeActionDiff":
		s.handleGetCodeActionDiff(w, rawBody, wp)
	case "StartCascade":
		s.handleStartCascade(w, wp, reqMap)
	case "SendUserCascadeMessage":
		s.handleSendUserCascadeMessage(ctx, w, rawBody, wp, reqMap)
	case "DeleteAgentMessage":
		s.handleDeleteAgentMessage(w, rawBody, wp, reqMap)
	case "SendAgentMessage":
		s.handleSendAgentMessage(ctx, w, rawBody, wp, reqMap)
	case "SendAllQueuedMessages":
		s.handleSendAllQueuedMessages(ctx, w, rawBody, wp, reqMap)
	case "DeleteQueuedUserInputStep":
		s.handleDeleteQueuedUserInputStep(w, rawBody, wp, reqMap)
	case "CancelCascadeInvocation":
		var id string
		var notifyParent bool
		if creq, err := unmarshalProtoReq[lspb.CancelCascadeInvocationRequest, *lspb.CancelCascadeInvocationRequest](rawBody, wp); err == nil && creq.Msg != nil {
			id = creq.Msg.GetCascadeId()
			notifyParent = creq.Msg.GetNotifyParent()
		}
		if id == "" {
			id, _ = reqMap["cascadeId"].(string)
		}
		if id == "" {
			id, _ = reqMap["conversationId"].(string)
		}
		if !notifyParent {
			if np, ok := reqMap["notifyParent"].(bool); ok {
				notifyParent = np
			}
		}
		if id != "" {
			s.rt.cascade.CancelCascadeInvocationWithNotify(id, notifyParent)
		}
		writeUnaryProto(w, wp, &lspb.CancelCascadeInvocationResponse{})
	case "ForceStopCascadeTree":
		var id string
		if creq, err := unmarshalProtoReq[lspb.ForceStopCascadeTreeRequest, *lspb.ForceStopCascadeTreeRequest](rawBody, wp); err == nil && creq.Msg != nil {
			id = creq.Msg.GetConversationId()
		}
		if id == "" {
			id, _ = reqMap["conversationId"].(string)
		}
		if id == "" {
			id, _ = reqMap["cascadeId"].(string)
		}
		var stopped []string
		if id != "" {
			stopped = s.rt.cascade.ForceStopCascadeTree(id)
		}
		writeUnaryProto(w, wp, &lspb.ForceStopCascadeTreeResponse{
			StoppedConversationIds: stopped,
		})
	case "GetAllCascadeTrajectories":
		writeUnaryJSON(w, wp, map[string]any{"trajectorySummaries": s.rt.cascade.GetAllSummaries()})
	case "GetCascadeTrajectory":
		id, _ := reqMap["cascadeId"].(string)
		conv, ok := s.rt.cascade.GetConversation(id)
		if !ok {
			writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, fmt.Errorf("cascade %q not found", id)))
			return
		}
		upd, _ := s.rt.cascade.BuildAgentStateUpdateJSON(id)
		writeUnaryJSON(w, wp, map[string]any{
			"cascadeId":    conv.ID,
			"trajectoryId": conv.TrajectoryID,
			"status":       conv.Status,
			"summary":      conv.Summary,
			"steps":        conv.Steps,
			"fileDiffs":    conv.FileDiffs,
			"stateUpdate":  upd,
		})
	case "DeleteCascadeTrajectory":
		if id, _ := reqMap["cascadeId"].(string); id != "" {
			s.rt.cascade.DeleteCascadeTrajectory(id)
		}
		writeUnaryJSON(w, wp, map[string]any{})
	case "GetRevertPreview":
		s.handleGetRevertPreview(w, rawBody, wp)
	case "RevertToCascadeStep":
		s.handleRevertToCascadeStep(w, rawBody, wp)
	case "UpdateConversationAnnotations":
		s.handleUpdateConversationAnnotations(w, rawBody, wp)
	case "SearchConversations":
		s.handleSearchConversations(w, rawBody, wp)
	case "ForkConversation":
		s.handleForkConversation(ctx, w, rawBody, wp)
	case "ConvertTrajectoryToMarkdown":
		s.handleConvertTrajectoryToMarkdown(w, rawBody, wp)
	case "JetboxWriteSummary":
		s.handleJetboxWriteSummary(w, rawBody, wp)
	case "JetboxDeleteSummary":
		s.handleJetboxDeleteSummary(w, rawBody, wp)
	case "GetTrajectoryFileDiffs":
		s.handleGetTrajectoryFileDiffs(w, rawBody, wp)
	case "GetTurnDiff":
		s.handleGetTurnDiff(w, rawBody, wp)
	case "WatchVersionControlState":
		s.handleWatchVersionControlState(w, r, rawBody, wp)
	case "GetVersionControlFileContent":
		s.handleGetVersionControlFileContent(ctx, w, rawBody, wp)
	case "GetCommitDetails":
		s.handleGetCommitDetails(ctx, w, rawBody, wp)
	case "GitStage":
		s.handleGitStage(ctx, w, rawBody, wp)
	case "GitUnstage":
		s.handleGitUnstage(ctx, w, rawBody, wp)
	case "GitCommit":
		s.handleGitCommit(ctx, w, rawBody, wp)
	case "GitPush":
		s.handleGitPush(ctx, w, rawBody, wp)
	case "GitDiscard":
		s.handleGitDiscard(ctx, w, rawBody, wp)
	case "DiscardFileChanges":
		s.handleDiscardFileChanges(ctx, w, rawBody, wp)
	case "CreateWorktree":
		s.handleCreateWorktree(ctx, w, rawBody, wp)
	case "CheckoutCommit":
		s.handleCheckoutCommit(ctx, w, rawBody, wp)
	case "CloneGitHubRepo":
		s.handleCloneGitHubRepo(ctx, w, rawBody, wp)
	case "GetGitHubPullRequests":
		s.handleGetGitHubPullRequests(ctx, w, rawBody, wp)
	case "SearchCode":
		s.handleSearchCode(ctx, w, rawBody, wp)
	case "ListContextProviders":
		s.handleListContextProviders(w, wp)
	case "SearchContext":
		s.handleSearchContext(ctx, w, rawBody, wp)
	case "ResolveContextUri":
		s.handleResolveContextUri(ctx, w, rawBody, wp)
	case "ResolveWorkspaceUrlPreview":
		s.handleResolveWorkspaceUrlPreview(ctx, w, rawBody, wp)
	case "GetInputCompletion":
		s.handleGetInputCompletion(w, rawBody, wp)
	case "SendInputCompletionFeedback":
		s.handleSendInputCompletionFeedback(w, rawBody, wp)
	case "GetHover":
		s.handleGetHover(w, rawBody, wp)
	case "GetDefinition":
		s.handleGetDefinition(w, rawBody, wp)
	case "GetReferences":
		s.handleGetReferences(w, rawBody, wp)
	case "HandleCascadeUserInteraction":
		s.handleCascadeUserInteractionV2(w, rawBody, wp, reqMap)
	case "GetPermissionSettings":
		s.handleGetPermissionSettings(w, wp)
	case "UpdatePermissionSettings":
		s.handleUpdatePermissionSettings(w, rawBody, wp)
	case "JetboxSubscribeToSummaries":
		s.handleSubscribeSummaries(w, r, wp)
	case "StreamAgentStateUpdates", "StreamCascadeReactiveUpdates":
		s.handleStreamAgentState(w, r, wp, reqMap)
	case "StreamTerminalShellCommand":
		s.handleStreamTerminalShellCommand(w, r, wp, reqMap)
	case "CreateTerminal":
		s.handleCreateTerminal(w, rawBody, wp)
	case "ListTerminals":
		s.handleListTerminals(w, rawBody, wp)
	case "SendTerminalInput":
		s.handleSendTerminalInput(w, rawBody, wp)
	case "StreamTerminalOutput":
		s.handleStreamTerminalOutput(w, r, rawBody, wp)
	case "CloseTerminal":
		s.handleCloseTerminal(w, rawBody, wp)
	case "RunCommand":
		s.handleRunCommandRPC(ctx, w, rawBody, wp)
	case "ValidateTerminalSetupScript":
		s.handleValidateTerminalSetupScript(ctx, w, rawBody, wp)
	case "ListBackgroundTasks":
		tasks := s.rt.cascade.ListRunningBackgroundTasks()
		writeUnaryProto(w, wp, &lspb.ListBackgroundTasksResponse{Tasks: tasks})
	case "SubscribeToAgentBrowserRequests":
		s.handleSubscribeToAgentBrowserRequests(w, r, rawBody, wp)
	case "UpdateAgentBrowserSubscription":
		s.handleUpdateAgentBrowserSubscription(w, rawBody, wp)
	case "FulfillAgentBrowserRequest":
		s.handleFulfillAgentBrowserRequest(w, rawBody, wp)
	case "SetBrowserOpenConversation":
		s.handleSetBrowserOpenConversation(w, rawBody, wp)
	case "SkipBrowserSubagent":
		s.handleSkipBrowserSubagent(w, rawBody, wp)
	case "ListPages":
		s.handleListPages(ctx, w, wp)
	case "FocusUserPage":
		s.handleFocusUserPage(ctx, w, rawBody, wp)
	case "OpenUrl":
		s.handleOpenUrl(ctx, w, rawBody, wp)
	case "CaptureScreenshot":
		s.handleCaptureScreenshot(ctx, w, rawBody, wp)
	case "CaptureConsoleLogs":
		s.handleCaptureConsoleLogs(ctx, w, rawBody, wp)
	case "CheckDevToolsActivePort":
		s.handleCheckDevToolsActivePort(w, rawBody, wp)
	case "HandleScreenRecording":
		s.handleScreenRecording(w, rawBody, wp)
	case "SaveMediaAsArtifact":
		s.handleSaveMediaAsArtifact(w, rawBody, wp)
	case "DeleteMediaArtifact":
		s.handleDeleteMediaArtifact(w, rawBody, wp)
	case "GetAllRules":
		s.handleGetAllRules(ctx, w, rawBody, wp)
	case "GetAllSkills":
		s.handleGetAllSkills(ctx, w, rawBody, wp)
	case "GetAllWorkflows":
		s.handleGetAllWorkflows(ctx, w, rawBody, wp)
	case "GetSlashCommands":
		s.handleGetSlashCommands(ctx, w, rawBody, wp)
	case "GetAgentScripts":
		s.handleGetAgentScripts(ctx, w, rawBody, wp)
	case "CreateCustomizationFile":
		s.handleCreateCustomizationFile(w, rawBody, wp)
	case "GetMcpServerStates":
		s.handleGetMcpServerStates(w, wp)
	case "SubscribeToMcpServerStates":
		s.handleSubscribeToMcpServerStates(ctx, w, wp)
	case "RefreshMcpServers":
		s.handleRefreshMcpServers(ctx, w, rawBody, wp)
	case "ToggleMcpServer":
		s.handleToggleMcpServer(ctx, w, rawBody, wp)
	case "StartMcpOAuthSignIn":
		s.handleStartMcpOAuthSignIn(ctx, w, rawBody, wp)
	case "CompleteMcpOAuth":
		s.handleCompleteMcpOAuth(ctx, w, rawBody, wp)
	case "DisconnectMcpOAuth":
		s.handleDisconnectMcpOAuth(w, rawBody, wp)
	case "ListMcpPrompts":
		s.handleListMcpPrompts(ctx, w, wp)
	case "GetMcpPrompt":
		s.handleGetMcpPrompt(ctx, w, rawBody, wp)
	case "ListMcpResources":
		s.handleListMcpResources(ctx, w, rawBody, wp)
	case "LaunchMcpApp":
		s.handleLaunchMcpApp(ctx, w, rawBody, wp)
	case "CallMcpAppTool":
		s.handleCallMcpAppTool(ctx, w, rawBody, wp)
	case "GetMcpAppResource":
		s.handleGetMcpAppResource(ctx, w, rawBody, wp)
	case "GetAllPlugins", "ListAgentPlugins":
		s.handleGetAllPlugins(ctx, w, rawBody, wp)
	case "GetPlugin":
		s.handleGetPlugin(ctx, w, rawBody, wp)
	case "SubscribeToPlugins":
		s.handleSubscribeToPlugins(ctx, w, rawBody, wp)
	case "DeletePlugin":
		s.handleDeletePlugin(ctx, w, rawBody, wp)
	case "DeleteSkill":
		s.handleDeleteSkill(ctx, w, rawBody, wp)
	case "SearchMarketplace":
		s.handleSearchMarketplace(ctx, w, rawBody, wp)
	case "GetMarketplaceCustomization":
		s.handleGetMarketplaceCustomization(ctx, w, rawBody, wp)
	case "GetMarketplaceFeatured":
		s.handleGetMarketplaceFeatured(ctx, w, wp)
	case "GetMarketplaceBundles":
		s.handleGetMarketplaceBundles(ctx, w, rawBody, wp)
	case "GetOnboardingPersonas":
		s.handleGetOnboardingPersonas(ctx, w, wp)
	case "InstallCustomization":
		s.handleInstallCustomization(ctx, w, rawBody, wp)
	case "IncludeBundleMember":
		s.handleIncludeBundleMember(ctx, w, rawBody, wp)
	case "ListRemotePlugins":
		s.handleListRemotePlugins(ctx, w, rawBody, wp)
	case "DisconnectRemotePlugin":
		s.handleDisconnectRemotePlugin(ctx, w, rawBody, wp)
	case "GetAvailableCascadePlugins":
		s.handleGetAvailableCascadePlugins(ctx, w, rawBody, wp)
	case "GetBuildWithGooglePlugins", "ListBuildWithGooglePlugins":
		s.handleGetBuildWithGooglePlugins(ctx, w, wp)
	case "DownloadBuildWithGooglePlugin":
		s.handleDownloadBuildWithGooglePlugin(ctx, w, rawBody, wp)
	case "UpdateCustomization":
		s.handleUpdateCustomization(ctx, w, rawBody, wp)
	case "ListCustomizationPathsByFile":
		s.handleListCustomizationPathsByFile(w, rawBody, wp)
	case "UpdateCustomizationPathsFile":
		s.handleUpdateCustomizationPathsFile(w, rawBody, wp)
	case "ResolveCommandPlugin":
		s.handleResolveCommandPlugin(ctx, w, rawBody, wp)
	case "GetSwarmState":
		id, _ := reqMap["cascadeId"].(string)
		writeUnaryJSON(w, wp, map[string]any{"swarm": s.rt.cascade.GetSwarmOverview(id)})
	case "SwarmAction":
		id, _ := reqMap["cascadeId"].(string)
		out, snap, err := s.rt.cascade.HandleSwarmRPC(ctx, id, reqMap)
		if err != nil {
			writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, err))
			return
		}
		writeUnaryJSON(w, wp, map[string]any{"output": out, "swarm": snap})
	case "SendSwarmMessage":
		id, _ := reqMap["cascadeId"].(string)
		recipient, _ := reqMap["recipient"].(string)
		body, _ := reqMap["message"].(string)
		msg, err := s.rt.cascade.PostSwarmMessage(id, recipient, body)
		if err != nil {
			writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, err))
			return
		}
		writeUnaryJSON(w, wp, map[string]any{"message": msg, "swarm": s.rt.cascade.GetSwarmOverview(id)})
	case "GetRemoteControlStatus", "GetRemoteControlInfo":
		st := s.GetRemoteControlStatus()
		writeUnaryJSON(w, wp, map[string]any{
			"active":         st.Active,
			"connected":      st.Connected,
			"enabled":        st.Active,
			"proxyServerUrl": st.ProxyServerURL,
			"instanceId":     st.InstanceID,
			"instanceName":   st.InstanceName,
			"lastError":      st.LastError,
			"dispatchedRpcs": st.DispatchedRPCs,
		})
	case "StartRemoteControl":
		proxyURL, _ := reqMap["proxyServerUrl"].(string)
		instName, _ := reqMap["instanceName"].(string)
		if err := s.StartRemoteControl(ctx, proxyURL, instName); err != nil {
			writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, err))
			return
		}
		writeUnaryJSON(w, wp, s.GetRemoteControlStatus())
	case "StopRemoteControl":
		s.stopRemoteControlConnectionAfterLogout()
		writeUnaryJSON(w, wp, s.GetRemoteControlStatus())
	case "ListRemoteInstances":
		proxyURL, _ := reqMap["proxyServerUrl"].(string)
		if proxyURL == "" && s.config != nil {
			proxyURL = s.config.ProxyServerURL
		}
		if proxyURL == "" {
			writeUnaryJSON(w, wp, map[string]any{"instances": []any{}})
			return
		}
		cli, err := s.newRemoteControlAPIClient(proxyURL)
		if err != nil {
			writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
			return
		}
		resp, err := cli.ListInstances(ctx, &apipb.ListInstancesRequest{})
		if err != nil {
			writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
			return
		}
		writeUnaryProto(w, wp, resp)
	case "UpdateRemoteInstanceName":
		name, _ := reqMap["name"].(string)
		proxyURL := ""
		if s.config != nil {
			proxyURL = s.config.ProxyServerURL
		}
		if err := remotecontrol.UpdateInstanceMetadata(ctx, proxyURL, s.ensureInstanceID(), name, s.authProvider); err != nil {
			writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, err))
			return
		}
		writeUnaryJSON(w, wp, map[string]any{"ok": true})
	case "GetSidecars":
		s.handleGetSidecars(ctx, w, wp)
	case "SubscribeToSidecars":
		s.handleSubscribeToSidecars(ctx, w, wp)
	case "ManageSidecar":
		s.handleManageSidecar(w, rawBody, wp)
	case "ResolveSidecarConfig":
		s.handleResolveSidecarConfig(w, rawBody, wp)
	case "GetSidecarEvents":
		s.handleGetSidecarEvents(w, rawBody, wp)
	case "GetSidecarLogs":
		s.handleGetSidecarLogs(ctx, w, rawBody, wp)
	case "ListSidecarLogFiles":
		s.handleListSidecarLogFiles(w, rawBody, wp)
	case "ListTriggers",
		"RecordAnalyticsEvent", "FetchAdminControls", "GetCascadeNuxes",
		"GetCustomizationStates":
		writeUnaryJSON(w, wp, map[string]any{})
	case "WatchDirectory":
		s.handleWatchDirectoryV2(w, r, wp, reqMap)
	default:
		if wp == protoConnectStreamJSON {
			sw := startStream(w, wp)
			_ = sw.sendJSON(map[string]any{})
			sw.end()
			return
		}
		writeUnaryJSON(w, wp, map[string]any{})
	}
}

func (s *Server) activeWorkspaces() []string {
	ws := []string{}
	if s.rt != nil && s.rt.opts.DefaultWorkDir != "" {
		ws = append(ws, s.rt.opts.DefaultWorkDir)
	}
	return ws
}

func (s *Server) handleJetboxSubscribeToState(w http.ResponseWriter, r *http.Request, wp wireProtocol) {
	sw := startStream(w, wp)
	ch := make(chan map[string]any, 16)
	s.rt.mu.Lock()
	s.rt.stateSubs[ch] = struct{}{}
	initMsg := s.buildJetboxStateMessageLocked()
	s.rt.mu.Unlock()
	defer func() {
		s.rt.mu.Lock()
		delete(s.rt.stateSubs, ch)
		s.rt.mu.Unlock()
	}()
	_ = sw.sendJSON(initMsg)
	for {
		select {
		case msg := <-ch:
			if err := sw.sendJSON(msg); err != nil {
				return
			}
		case <-r.Context().Done():
			sw.end()
			return
		}
	}
}

func (s *Server) bypassSettings() (inputBypass, outputBypass, jailbreak bool) {
	if s == nil || s.rt == nil {
		return false, false, false
	}
	s.rt.mu.RLock()
	defer s.rt.mu.RUnlock()
	in, _ := s.rt.userSettings["inputClassifierBypass"].(bool)
	out, _ := s.rt.userSettings["outputClassifierBypass"].(bool)
	jb, _ := s.rt.userSettings["jailbreak"].(bool)
	return in, out, jb
}

func (s *Server) handleGetBypassSettings(w http.ResponseWriter, wp wireProtocol) {
	in, out, jb := s.bypassSettings()
	writeUnaryJSON(w, wp, map[string]any{
		"inputClassifierBypass":  in,
		"outputClassifierBypass": out,
		"jailbreak":              jb,
	})
}

func (s *Server) handleSetBypassSettings(w http.ResponseWriter, wp wireProtocol, reqMap map[string]any) {
	s.rt.mu.Lock()
	if s.rt.userSettings == nil {
		s.rt.userSettings = make(map[string]any)
	}
	if v, ok := reqMap["inputClassifierBypass"].(bool); ok {
		s.rt.userSettings["inputClassifierBypass"] = v
	}
	if v, ok := reqMap["outputClassifierBypass"].(bool); ok {
		s.rt.userSettings["outputClassifierBypass"] = v
	}
	if v, ok := reqMap["jailbreak"].(bool); ok {
		s.rt.userSettings["jailbreak"] = v
	}
	s.savePersistedJetboxStateLocked()
	in, _ := s.rt.userSettings["inputClassifierBypass"].(bool)
	out, _ := s.rt.userSettings["outputClassifierBypass"].(bool)
	jb, _ := s.rt.userSettings["jailbreak"].(bool)
	msg := s.buildJetboxStateMessageLocked()
	subs := make([]chan map[string]any, 0, len(s.rt.stateSubs))
	for ch := range s.rt.stateSubs {
		subs = append(subs, ch)
	}
	s.rt.mu.Unlock()
	for _, ch := range subs {
		select {
		case ch <- msg:
		default:
		}
	}
	writeUnaryJSON(w, wp, map[string]any{
		"inputClassifierBypass":  in,
		"outputClassifierBypass": out,
		"jailbreak":              jb,
	})
}

func (s *Server) handleJetboxWriteState(w http.ResponseWriter, wp wireProtocol, reqMap map[string]any) {
	var rcToggle *bool
	var touchedPlugins []string
	s.rt.mu.Lock()
	if st, ok := reqMap["appState"].(map[string]any); ok {
		for k, v := range st {
			s.rt.appState[k] = v
		}
	}
	if uc, ok := reqMap["userConfig"].(map[string]any); ok {
		if us, ok := uc["userSettings"].(map[string]any); ok {
			for k, v := range us {
				s.rt.userSettings[k] = v
				if k == "remoteControlEnabled" {
					if b, ok := v.(bool); ok {
						val := b
						rcToggle = &val
					}
				}
			}
			normalizePermissionUserSettings(s.rt.userSettings, us)
		}
		if pm, ok := uc["plugins"].(map[string]any); ok {
			if s.rt.pluginsConfig == nil {
				s.rt.pluginsConfig = make(map[string]map[string]any)
			}
			for pluginKey, rawVal := range pm {
				touchedPlugins = append(touchedPlugins, pluginKey)
				patchMap, ok := rawVal.(map[string]any)
				if !ok {
					continue
				}
				existing := s.rt.pluginsConfig[pluginKey]
				if existing == nil {
					existing = map[string]any{}
				}
				for fk, fv := range patchMap {
					existing[fk] = fv
				}
				s.rt.pluginsConfig[pluginKey] = existing
			}
		}
		if sm, ok := uc["skills"].(map[string]any); ok {
			if s.rt.skillsConfig == nil {
				s.rt.skillsConfig = make(map[string]map[string]any)
			}
			for skillKey, rawVal := range sm {
				if patchMap, ok := rawVal.(map[string]any); ok {
					existing := s.rt.skillsConfig[skillKey]
					if existing == nil {
						existing = map[string]any{}
					}
					for fk, fv := range patchMap {
						existing[fk] = fv
					}
					s.rt.skillsConfig[skillKey] = existing
				}
			}
		}
	}
	s.savePersistedJetboxStateLocked()
	msg := s.buildJetboxStateMessageLocked()
	subs := make([]chan map[string]any, 0, len(s.rt.stateSubs))
	for ch := range s.rt.stateSubs {
		subs = append(subs, ch)
	}
	s.rt.mu.Unlock()

	// Propagate bundle enabled/disabled toggle to its owned members.
	if len(touchedPlugins) > 0 {
		allCfgs := s.userPluginsConfigSnapshot()
		for _, bundleKey := range touchedPlugins {
			for memberKey, memberCfg := range allCfgs {
				if memberKey == bundleKey {
					continue
				}
				if enabled, changed := marketplace.BundleMemberEnabled(allCfgs, memberCfg, bundleKey); changed {
					s.patchPluginUserConfig(memberKey, func(c *configpb.PluginUserConfig) {
						c.Enabled = proto.Bool(enabled)
					})
				}
			}
		}
		s.notifyPluginsAndReloadMCP(context.Background())
	}

	if rcToggle != nil {
		if *rcToggle {
			_ = s.StartRemoteControl(context.Background(), "", "")
		} else {
			s.stopRemoteControlConnectionAfterLogout()
		}
	}
	for _, ch := range subs {
		select {
		case ch <- msg:
		default:
		}
	}
	writeUnaryJSON(w, wp, map[string]any{})
}

func (s *Server) broadcastProjectIDsLocked() {
	ids := make([]string, 0, len(s.rt.projects))
	for _, pr := range s.rt.projects {
		if id, _ := pr["id"].(string); id != "" {
			ids = append(ids, id)
		}
	}
	msg := map[string]any{"projectList": map[string]any{"projectIds": ids}}
	for ch := range s.rt.projectSubs {
		select {
		case ch <- msg:
		default:
		}
	}
}

func (s *Server) handleCreateProject(w http.ResponseWriter, wp wireProtocol, reqMap map[string]any) {
	id, _ := reqMap["id"].(string)
	if id == "" {
		id = "proj-" + uuid.NewString()[:8]
	}
	folder, _ := reqMap["folderUri"].(string)
	if folder == "" {
		if p, _ := reqMap["path"].(string); p != "" {
			folder = pathToFileURI(p)
		}
	}
	if folder == "" {
		folder = pathToFileURI(s.rt.opts.DefaultWorkDir)
	}
	name, _ := reqMap["name"].(string)
	if name == "" {
		name = filepath.Base(fileURIToPath(folder))
		if name == "" || name == "." {
			name = id
		}
	}
	rec := map[string]any{
		"id":        id,
		"name":      name,
		"updatedAt": time.Now().UTC().Format(time.RFC3339),
		"projectResources": map[string]any{
			"resources": []map[string]any{{"folderUri": folder}},
		},
		"environments": map[string]any{
			"environments": []map[string]any{
				{
					"id":   "env-local",
					"name": "Local",
					"resources": map[string]any{
						"resources": []map[string]any{{"folderUri": folder}},
					},
				},
			},
		},
		"projectConversations": map[string]any{
			"conversations": []map[string]any{},
		},
	}
	s.rt.mu.Lock()
	replaced := false
	for i, pr := range s.rt.projects {
		if pr["id"] == id {
			s.rt.projects[i] = rec
			replaced = true
			break
		}
	}
	if !replaced {
		s.rt.projects = append(s.rt.projects, rec)
	}
	s.savePersistedProjectsLocked()
	s.broadcastProjectIDsLocked()
	s.rt.mu.Unlock()
	writeUnaryJSON(w, wp, map[string]any{"project": rec, "id": id})
}

func (s *Server) handleDeleteProject(w http.ResponseWriter, wp wireProtocol, reqMap map[string]any) {
	id, _ := reqMap["id"].(string)
	s.rt.mu.Lock()
	kept := make([]map[string]any, 0, len(s.rt.projects))
	for _, pr := range s.rt.projects {
		if pr["id"] != id {
			kept = append(kept, pr)
		}
	}
	s.rt.projects = kept
	s.savePersistedProjectsLocked()
	s.broadcastProjectIDsLocked()
	s.rt.mu.Unlock()
	writeUnaryJSON(w, wp, map[string]any{})
}

func (s *Server) handleProjectUpdatesStream(w http.ResponseWriter, r *http.Request, wp wireProtocol) {
	sw := startStream(w, wp)
	ch := make(chan map[string]any, 16)
	s.rt.mu.Lock()
	s.rt.projectSubs[ch] = struct{}{}
	ids := make([]string, 0, len(s.rt.projects))
	for _, pr := range s.rt.projects {
		if id, _ := pr["id"].(string); id != "" {
			ids = append(ids, id)
		}
	}
	s.rt.mu.Unlock()
	defer func() {
		s.rt.mu.Lock()
		delete(s.rt.projectSubs, ch)
		s.rt.mu.Unlock()
	}()
	_ = sw.sendJSON(map[string]any{"projectList": map[string]any{"projectIds": ids}})
	for {
		select {
		case msg := <-ch:
			if err := sw.sendJSON(msg); err != nil {
				return
			}
		case <-r.Context().Done():
			sw.end()
			return
		}
	}
}

func resolveGitRoot(ctx context.Context, dir string) string {
	gctx, cancel := context.WithTimeout(ctx, 3*time.Second)
	defer cancel()
	out, err := exec.CommandContext(gctx, "git", "-C", dir, "rev-parse", "--show-toplevel").Output()
	if err != nil {
		return ""
	}
	return strings.TrimSpace(string(out))
}

func (s *Server) handleGetRepoInfos(ctx context.Context, w http.ResponseWriter, wp wireProtocol, reqMap map[string]any) {
	workDir := ""
	if rawURI, _ := reqMap["workspaceUri"].(string); rawURI != "" {
		workDir = fileURIToPath(rawURI)
	}
	if workDir == "" {
		workDir = s.rt.opts.DefaultWorkDir
	}
	if workDir == "" {
		workDir, _ = os.Getwd()
	}

	gctx, cancel := context.WithTimeout(ctx, 3*time.Second)
	defer cancel()
	branch := "main"
	if out, err := exec.CommandContext(gctx, "git", "-C", workDir, "rev-parse", "--abbrev-ref", "HEAD").Output(); err == nil {
		if b := strings.TrimSpace(string(out)); b != "" {
			branch = b
		}
	}
	commit := ""
	if out, err := exec.CommandContext(gctx, "git", "-C", workDir, "rev-parse", "--short", "HEAD").Output(); err == nil {
		commit = strings.TrimSpace(string(out))
	}
	dirty := false
	if out, err := exec.CommandContext(gctx, "git", "-C", workDir, "status", "--porcelain").Output(); err == nil {
		dirty = len(strings.TrimSpace(string(out))) > 0
	}
	gitRoot := resolveGitRoot(gctx, workDir)
	if gitRoot == "" {
		gitRoot = workDir
	}
	writeUnaryJSON(w, wp, map[string]any{
		"repoInfos": []map[string]any{{
			"workspaceUri": pathToFileURI(workDir),
			"gitRootUri":   pathToFileURI(gitRoot),
			"currentRef":   branch,
			"targetBranch": branch,
			"headCommit":   commit,
			"isDirty":      dirty,
		}},
	})
}

func (s *Server) handleWatchDirectory(w http.ResponseWriter, r *http.Request, wp wireProtocol, reqMap map[string]any) {
	dir, _ := reqMap["path"].(string)
	if dir == "" {
		dir, _ = reqMap["uri"].(string)
	}
	if dir != "" {
		dir = fileURIToPath(dir)
	}
	if dir == "" {
		dir = s.rt.opts.DefaultWorkDir
	}
	sw := startStream(w, wp)
	snapshotDir := func() map[string]int64 {
		m := map[string]int64{}
		entries, err := os.ReadDir(dir)
		if err != nil {
			return m
		}
		for _, e := range entries {
			if info, err := e.Info(); err == nil {
				m[e.Name()] = info.ModTime().UnixNano() ^ info.Size()
			}
		}
		return m
	}
	prev := snapshotDir()
	_ = sw.sendJSON(map[string]any{"ready": true, "path": dir})
	ticker := time.NewTicker(250 * time.Millisecond)
	defer ticker.Stop()
	for {
		select {
		case <-r.Context().Done():
			sw.end()
			return
		case <-ticker.C:
			curr := snapshotDir()
			var events []map[string]any
			for name, sig := range curr {
				if old, ok := prev[name]; !ok {
					events = append(events, map[string]any{"path": filepath.Join(dir, name), "type": "created"})
				} else if old != sig {
					events = append(events, map[string]any{"path": filepath.Join(dir, name), "type": "modified"})
				}
			}
			for name := range prev {
				if _, ok := curr[name]; !ok {
					events = append(events, map[string]any{"path": filepath.Join(dir, name), "type": "deleted"})
				}
			}
			prev = curr
			if len(events) > 0 {
				if err := sw.sendJSON(map[string]any{"events": events}); err != nil {
					return
				}
			}
		}
	}
}

func fileURIToPath(raw string) string {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return ""
	}
	if !strings.HasPrefix(strings.ToLower(raw), "file://") {
		return filepath.Clean(raw)
	}
	// Strip query/fragment if present and normalize backslashes before url.Parse.
	if idx := strings.IndexAny(raw, "?#"); idx >= 0 {
		raw = raw[:idx]
	}
	u, err := url.Parse(strings.ReplaceAll(raw, "\\", "/"))
	if err != nil {
		return ""
	}
	p := u.Path
	if unesc, uerr := url.PathUnescape(p); uerr == nil {
		p = unesc
	}
	if runtime.GOOS == "windows" && u.Host != "" && !strings.EqualFold(u.Host, "localhost") {
		// Handle file://c:/... or UNC file://server/share/...
		if len(u.Host) == 2 && u.Host[1] == ':' {
			return filepath.Clean(filepath.FromSlash(u.Host + p))
		}
		return filepath.Clean(`\\` + u.Host + filepath.FromSlash(p))
	}
	return filepath.Clean(normalizeWindowsPathFromURI(p))
}

func (s *Server) handleReadDir(w http.ResponseWriter, wp wireProtocol, reqMap map[string]any) {
	dir, _ := reqMap["path"].(string)
	if dir == "" {
		dir, _ = reqMap["uri"].(string)
	}
	if dir == "" {
		dir = s.rt.opts.DefaultWorkDir
	}
	if strings.HasPrefix(strings.ToLower(dir), "file://") {
		if u, err := url.Parse(dir); err == nil {
			p := u.Path
			if runtime.GOOS == "windows" && len(p) >= 3 && p[0] == '/' && p[2] == ':' {
				p = p[1:]
			}
			dir = filepath.FromSlash(p)
		}
	}
	entries, err := os.ReadDir(dir)
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, err))
		return
	}
	out := make([]map[string]any, 0, len(entries))
	for _, e := range entries {
		out = append(out, map[string]any{"name": e.Name(), "isDirectory": e.IsDir()})
	}
	writeUnaryJSON(w, wp, map[string]any{"entries": out})
}

func (s *Server) handleStartCascade(w http.ResponseWriter, wp wireProtocol, reqMap map[string]any) {
	src := parseTrajectorySource(reqMap["source"])
	if src == cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_UNSPECIFIED {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, errors.New("CortexTrajectorySource is unspecified")))
		return
	}
	cascadeID, _ := reqMap["cascadeId"].(string)
	var wsURIs []string
	for _, key := range []string{"overrideWorkspaceUris", "workspaceUris"} {
		if rawList, ok := reqMap[key].([]any); ok && len(rawList) > 0 {
			for _, item := range rawList {
				if str, ok := item.(string); ok && str != "" {
					wsURIs = append(wsURIs, str)
				}
			}
			if len(wsURIs) > 0 {
				break
			}
		}
	}
	var projectID, envID string
	if pec, ok := reqMap["projectEnvConfig"].(map[string]any); ok {
		projectID, _ = pec["projectId"].(string)
		envID, _ = pec["environmentId"].(string)
		if len(wsURIs) == 0 && projectID != "" && projectID != "outside-of-project" {
			wsURIs = append(wsURIs, s.projectFolderURIsByID(projectID)...)
		}
	}
	if projectID == "" {
		projectID, _ = reqMap["projectId"].(string)
	}
	conv, err := s.rt.cascade.StartCascadeWithProject(cascadeID, src, wsURIs, projectID, envID)
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, err))
		return
	}
	if enableSwarm, _ := reqMap["enableSwarm"].(bool); enableSwarm {
		s.rt.cascade.SetSwarmEnabled(conv.ID, true)
	}
	resp := map[string]any{"cascadeId": conv.ID}
	if conv.ProjectID != "" && conv.ProjectID != "outside-of-project" && len(conv.WorkspaceURIs) > 0 {
		resp["projectEnvInfo"] = map[string]any{
			"workspaceUris": conv.WorkspaceURIs,
		}
	}
	writeUnaryJSON(w, wp, resp)
}

func parseMessageDeliveryStrategy(v any) cortexpb.MessageDeliveryStrategy {
	switch x := v.(type) {
	case string:
		if val, ok := cortexpb.MessageDeliveryStrategy_value[x]; ok {
			return cortexpb.MessageDeliveryStrategy(val)
		}
		if strings.EqualFold(x, "WHEN_IDLE") {
			return cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_WHEN_IDLE
		}
		if strings.EqualFold(x, "NEXT_INVOCATION") {
			return cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_NEXT_INVOCATION
		}
	case float64:
		return cortexpb.MessageDeliveryStrategy(int32(x))
	case int32:
		return cortexpb.MessageDeliveryStrategy(x)
	case int:
		return cortexpb.MessageDeliveryStrategy(x)
	}
	return cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_UNSPECIFIED
}

func (s *Server) handleSendUserCascadeMessage(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol, reqMap map[string]any) {
	var pbReq *lspb.SendUserCascadeMessageRequest
	if creq, err := unmarshalProtoReq[lspb.SendUserCascadeMessageRequest, *lspb.SendUserCascadeMessageRequest](rawBody, wp); err == nil && creq != nil && creq.Msg != nil {
		pbReq = creq.Msg
	}

	cascadeID := ""
	if pbReq != nil {
		cascadeID = pbReq.GetCascadeId()
	}
	if cascadeID == "" {
		cascadeID, _ = reqMap["cascadeId"].(string)
	}

	var parts []string
	var slashNames []string
	var media []chatconverters.MediaAttachment

	extractMediaBytes := func(mimeType, uriStr, displayName string, raw []byte) {
		if len(raw) == 0 && uriStr != "" {
			if p := fileURIToPath(uriStr); p != "" {
				if data, err := os.ReadFile(p); err == nil && len(data) > 0 {
					raw = data
				}
			}
		}
		if len(raw) == 0 && uriStr == "" {
			return
		}
		if mimeType == "" && len(raw) > 0 {
			mimeType = http.DetectContentType(raw)
		}
		if mimeType == "" {
			mimeType = "application/octet-stream"
		}
		media = append(media, chatconverters.MediaAttachment{
			MIMEType:    mimeType,
			Data:        raw,
			URI:         uriStr,
			DisplayName: displayName,
		})
	}

	extractMedia := func(sub map[string]any) {
		mimeType, _ := sub["mimeType"].(string)
		uriStr, _ := sub["uri"].(string)
		displayName, _ := sub["displayName"].(string)
		if displayName == "" {
			displayName, _ = sub["description"].(string)
		}
		b64, _ := sub["inlineData"].(string)
		if b64 == "" {
			b64, _ = sub["data"].(string)
		}
		var raw []byte
		if b64 != "" {
			if decoded, err := base64.StdEncoding.DecodeString(b64); err == nil && len(decoded) > 0 {
				raw = decoded
			}
		}
		extractMediaBytes(mimeType, uriStr, displayName, raw)
	}

	if items, ok := reqMap["items"].([]any); ok {
		for _, it := range items {
			m, ok := it.(map[string]any)
			if !ok {
				continue
			}
			if txt, _ := m["text"].(string); txt != "" {
				parts = append(parts, txt)
			}
			// Extract structured slash command chips (items[].item.slashCommand)
			if scopeItem, ok := m["item"].(map[string]any); ok {
				if sc, ok := scopeItem["slashCommand"].(map[string]any); ok {
					if info, ok := sc["info"].(map[string]any); ok {
						if name, _ := info["name"].(string); name != "" {
							slashNames = append(slashNames, name)
							parts = append(parts, "/"+strings.TrimPrefix(name, "/"))
						}
					}
				}
			}
			// Support inline multimodal attachments in both item.inlineData and item.media shapes.
			for _, key := range []string{"inlineData", "media"} {
				if sub, ok := m[key].(map[string]any); ok {
					extractMedia(sub)
				}
			}
		}
	} else if pbReq != nil && len(pbReq.GetItems()) > 0 {
		for _, it := range pbReq.GetItems() {
			if txt := it.GetText(); txt != "" {
				parts = append(parts, txt)
			}
			if sc := it.GetItem().GetSlashCommand(); sc != nil && sc.GetInfo() != nil {
				if name := sc.GetInfo().GetName(); name != "" {
					slashNames = append(slashNames, name)
					parts = append(parts, "/"+strings.TrimPrefix(name, "/"))
				}
			}
		}
	}

	// Top-level media array (used by SaveMediaAsArtifact + Agent Manager uploads).
	if rawMedia, ok := reqMap["media"].([]any); ok {
		for _, it := range rawMedia {
			if sub, ok := it.(map[string]any); ok {
				extractMedia(sub)
			}
		}
	} else if pbReq != nil && len(pbReq.GetMedia()) > 0 {
		for _, m := range pbReq.GetMedia() {
			extractMediaBytes(m.GetMimeType(), m.GetUri(), m.GetDescription(), m.GetInlineData())
		}
	}
	// Legacy images array fallback.
	if rawImages, ok := reqMap["images"].([]any); ok {
		for _, it := range rawImages {
			if sub, ok := it.(map[string]any); ok {
				extractMedia(sub)
			}
		}
	}

	// Preserve raw items JSON so StepUserInput renders rich mentions/chips faithfully.
	var itemsJSON json.RawMessage
	if rawItems, ok := reqMap["items"]; ok {
		if b, err := json.Marshal(rawItems); err == nil {
			itemsJSON = b
		}
	} else if pbReq != nil && len(pbReq.GetItems()) > 0 {
		var rawItems []json.RawMessage
		for _, it := range pbReq.GetItems() {
			if b, err := pjsonMarshal.Marshal(it); err == nil {
				rawItems = append(rawItems, b)
			}
		}
		if len(rawItems) > 0 {
			if b, err := json.Marshal(rawItems); err == nil {
				itemsJSON = b
			}
		}
	}

	deliveryStrategy := cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_UNSPECIFIED
	if pbReq != nil {
		deliveryStrategy = pbReq.GetDeliveryStrategy()
	}
	if deliveryStrategy == cortexpb.MessageDeliveryStrategy_MESSAGE_DELIVERY_STRATEGY_UNSPECIFIED {
		deliveryStrategy = parseMessageDeliveryStrategy(reqMap["deliveryStrategy"])
	}

	clientMessageID := ""
	if pbReq != nil {
		clientMessageID = pbReq.GetClientMessageId()
	}
	if clientMessageID == "" {
		clientMessageID, _ = reqMap["clientMessageId"].(string)
	}

	var tags []string
	if pbReq != nil && len(pbReq.GetTags()) > 0 {
		tags = append([]string(nil), pbReq.GetTags()...)
	} else if rawTags, ok := reqMap["tags"].([]any); ok {
		for _, t := range rawTags {
			if ts, ok := t.(string); ok && ts != "" {
				tags = append(tags, ts)
			}
		}
	}

	rawUserText := strings.Join(parts, " ")
	expandedPrompt, _, enableSwarm := s.resolveSlashCommandPrompt(ctx, cascadeID, rawUserText, slashNames)
	modelPrompt := ""
	if expandedPrompt != rawUserText {
		modelPrompt = expandedPrompt
	}
	if enableSwarm {
		s.rt.cascade.SetSwarmEnabled(cascadeID, true)
	}
	model := s.extractRequestedModel(ctx, reqMap)
	if model == commonpb.Model_MODEL_UNSPECIFIED && pbReq != nil && pbReq.GetCascadeConfig().GetPlannerConfig() != nil {
		pc := pbReq.GetCascadeConfig().GetPlannerConfig()
		if m := pc.GetPlanModel(); m != commonpb.Model_MODEL_UNSPECIFIED {
			model = m
		} else if m := pc.GetRequestedModel().GetModel(); m != commonpb.Model_MODEL_UNSPECIFIED {
			model = m
		}
	}
	var maxGenInv int32
	if pbReq != nil && pbReq.GetCascadeConfig().GetExecutorConfig() != nil {
		maxGenInv = pbReq.GetCascadeConfig().GetExecutorConfig().GetMaxGeneratorInvocations()
	}
	if maxGenInv == 0 {
		if cc, ok := reqMap["cascadeConfig"].(map[string]any); ok {
			if ec, ok := cc["executorConfig"].(map[string]any); ok {
				if v, ok := ec["maxGeneratorInvocations"].(float64); ok {
					maxGenInv = int32(v)
				}
			}
		}
	}
	requireApproval, _ := reqMap["requireApproval"].(bool)

	opts := engine.SendMessageOptions{
		UserText:                rawUserText,
		ModelPrompt:             modelPrompt,
		ItemsJSON:               itemsJSON,
		Media:                   media,
		Tags:                    tags,
		Model:                   model,
		MaxGeneratorInvocations: maxGenInv,
		RequireApproval:         requireApproval,
		DeliveryStrategy:        deliveryStrategy,
		ClientMessageID:         clientMessageID,
	}
	if pbReq != nil {
		opts.Items = pbReq.GetItems()
		opts.ProtoMedia = pbReq.GetMedia()
		opts.ArtifactComments = pbReq.GetArtifactComments()
		opts.FileDiffComments = pbReq.GetFileDiffComments()
		opts.FileComments = pbReq.GetFileComments()
	}

	if err := s.rt.cascade.SendUserCascadeMessageWithOptions(ctx, cascadeID, opts); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, err))
		return
	}
	writeUnaryProto(w, wp, &lspb.SendUserCascadeMessageResponse{})
}

func (s *Server) handleDeleteAgentMessage(w http.ResponseWriter, rawBody []byte, wp wireProtocol, reqMap map[string]any) {
	var messageID, recipient string
	if creq, err := unmarshalProtoReq[lspb.DeleteAgentMessageRequest, *lspb.DeleteAgentMessageRequest](rawBody, wp); err == nil && creq != nil && creq.Msg != nil {
		messageID = creq.Msg.GetMessageId()
		recipient = creq.Msg.GetRecipient()
	}
	if messageID == "" {
		messageID, _ = reqMap["messageId"].(string)
	}
	if recipient == "" {
		recipient, _ = reqMap["recipient"].(string)
	}
	if messageID == "" || recipient == "" {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, errors.New("message_id and recipient are required")))
		return
	}
	s.rt.cascade.DeleteAgentMessage(recipient, messageID)
	writeUnaryProto(w, wp, &lspb.DeleteAgentMessageResponse{})
}

func (s *Server) handleSendAgentMessage(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol, reqMap map[string]any) {
	var content, recipient, senderID string
	if creq, err := unmarshalProtoReq[lspb.SendAgentMessageRequest, *lspb.SendAgentMessageRequest](rawBody, wp); err == nil && creq != nil && creq.Msg != nil {
		content = creq.Msg.GetContent()
		recipient = creq.Msg.GetRecipient()
		senderID = creq.Msg.GetSenderId()
	}
	if content == "" {
		content, _ = reqMap["content"].(string)
	}
	if recipient == "" {
		recipient, _ = reqMap["recipient"].(string)
	}
	if senderID == "" {
		senderID, _ = reqMap["senderId"].(string)
	}
	if recipient == "" {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, errors.New("recipient is required")))
		return
	}
	if err := s.rt.cascade.SendAgentMessage(ctx, recipient, senderID, content); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, err))
		return
	}
	writeUnaryProto(w, wp, &lspb.SendAgentMessageResponse{})
}

func (s *Server) handleSendAllQueuedMessages(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol, reqMap map[string]any) {
	var cascadeID string
	var model commonpb.Model
	if creq, err := unmarshalProtoReq[lspb.SendAllQueuedMessagesRequest, *lspb.SendAllQueuedMessagesRequest](rawBody, wp); err == nil && creq != nil && creq.Msg != nil {
		cascadeID = creq.Msg.GetCascadeId()
		if pc := creq.Msg.GetCascadeConfig().GetPlannerConfig(); pc != nil {
			if m := pc.GetPlanModel(); m != commonpb.Model_MODEL_UNSPECIFIED {
				model = m
			} else if m := pc.GetRequestedModel().GetModel(); m != commonpb.Model_MODEL_UNSPECIFIED {
				model = m
			}
		}
	}
	if cascadeID == "" {
		cascadeID, _ = reqMap["cascadeId"].(string)
	}
	if model == commonpb.Model_MODEL_UNSPECIFIED {
		model = s.extractRequestedModel(ctx, reqMap)
	}
	if err := s.rt.cascade.SendAllQueuedMessages(ctx, cascadeID, model); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, err))
		return
	}
	writeUnaryProto(w, wp, &lspb.SendAllQueuedMessagesResponse{})
}

func (s *Server) handleDeleteQueuedUserInputStep(w http.ResponseWriter, rawBody []byte, wp wireProtocol, reqMap map[string]any) {
	var cascadeID string
	var stepIdx int
	if creq, err := unmarshalProtoReq[lspb.DeleteQueuedUserInputStepRequest, *lspb.DeleteQueuedUserInputStepRequest](rawBody, wp); err == nil && creq != nil && creq.Msg != nil {
		cascadeID = creq.Msg.GetCascadeId()
		stepIdx = int(creq.Msg.GetStepIndex())
	}
	if cascadeID == "" {
		cascadeID, _ = reqMap["cascadeId"].(string)
	}
	if stepIdx == 0 {
		if f, ok := reqMap["stepIndex"].(float64); ok {
			stepIdx = int(f)
		}
	}
	s.rt.cascade.DeleteQueuedUserInputStep(cascadeID, stepIdx)
	writeUnaryProto(w, wp, &lspb.DeleteQueuedUserInputStepResponse{})
}

func (s *Server) handleSubscribeSummaries(w http.ResponseWriter, r *http.Request, wp wireProtocol) {
	sw := startStream(w, wp)
	ch, unsub := s.rt.cascade.SubscribeSummaries()
	defer unsub()
	for {
		select {
		case msg := <-ch:
			if err := sw.sendJSON(msg); err != nil {
				return
			}
		case <-r.Context().Done():
			sw.end()
			return
		}
	}
}

func (s *Server) handleStreamAgentState(w http.ResponseWriter, r *http.Request, wp wireProtocol, reqMap map[string]any) {
	sw := startStream(w, wp)
	convID, _ := reqMap["conversationId"].(string)
	if convID == "" {
		convID, _ = reqMap["cascadeId"].(string)
	}
	if convID == "" {
		<-r.Context().Done()
		sw.end()
		return
	}
	ch, unsub := s.rt.cascade.SubscribeAgentState(convID)
	defer unsub()
	for {
		select {
		case msg := <-ch:
			if err := sw.sendJSON(msg); err != nil {
				return
			}
		case <-r.Context().Done():
			sw.end()
			return
		}
	}
}

func (s *Server) handleStreamTerminalShellCommand(w http.ResponseWriter, r *http.Request, wp wireProtocol, reqMap map[string]any) {
	sw := startStream(w, wp)
	taskID, _ := reqMap["taskId"].(string)
	if taskID == "" {
		taskID, _ = reqMap["commandId"].(string)
	}
	task, ok := s.rt.cascade.GetTask(taskID)
	if !ok {
		_ = sw.sendJSON(map[string]any{})
		sw.end()
		return
	}
	ch, unsub := task.Subscribe()
	defer unsub()
	for {
		select {
		case chunk := <-ch:
			if err := sw.sendJSON(map[string]any{"output": chunk}); err != nil {
				return
			}
		case <-time.After(100 * time.Millisecond):
			_, fin, code, _ := task.Snapshot()
			if fin {
				_ = sw.sendJSON(map[string]any{"done": true, "exitCode": code})
				sw.end()
				return
			}
		case <-r.Context().Done():
			sw.end()
			return
		}
	}
}

func (s *Server) handleServeArtifact(w http.ResponseWriter, r *http.Request) {
	rawURI := strings.TrimSpace(r.URL.Query().Get("uri"))
	if rawURI == "" {
		http.Error(w, "missing uri", http.StatusBadRequest)
		return
	}
	target := fileURIToPath(rawURI)
	if target == "" {
		http.Error(w, "invalid uri", http.StatusBadRequest)
		return
	}
	abs, err := filepath.Abs(target)
	if err != nil {
		http.Error(w, "invalid path", http.StatusBadRequest)
		return
	}
	// Restrict artifact serving to AppDataDir or active workspace roots.
	allowed := []string{}
	if s.rt != nil {
		if s.rt.resolvedAppDataDir != "" {
			allowed = append(allowed, s.rt.resolvedAppDataDir)
		}
		allowed = append(allowed, s.activeWorkspaces()...)
	}
	permitted := false
	for _, root := range allowed {
		if rootAbs, err := filepath.Abs(root); err == nil {
			if rel, err := filepath.Rel(rootAbs, abs); err == nil && rel != ".." && !strings.HasPrefix(rel, ".."+string(filepath.Separator)) {
				permitted = true
				break
			}
		}
	}
	if !permitted {
		http.Error(w, "Forbidden", http.StatusForbidden)
		return
	}
	w.Header().Set("Cache-Control", "no-store")
	http.ServeFile(w, r, abs)
}

func (s *Server) handleServeStaticArtifact(w http.ResponseWriter, r *http.Request) {
	if s.config != nil && s.config.CsrfToken != "" {
		qCSRF := r.URL.Query().Get("csrf")
		if subtle.ConstantTimeCompare([]byte(qCSRF), []byte(s.config.CsrfToken)) != 1 && !s.verifyCSRF(r) {
			http.Error(w, "Unauthorized", http.StatusUnauthorized)
			return
		}
	}
	relPath := strings.TrimPrefix(r.URL.Path, "/static/artifacts/")
	if relPath == "" {
		http.NotFound(w, r)
		return
	}
	cleanRel := filepath.Clean(filepath.FromSlash(relPath))
	if filepath.IsAbs(cleanRel) || cleanRel == ".." || strings.HasPrefix(cleanRel, ".."+string(filepath.Separator)) {
		http.Error(w, "Forbidden", http.StatusForbidden)
		return
	}

	var brainRoots []string
	if s.rt != nil {
		if s.rt.resolvedAppDataDir != "" {
			brainRoots = append(brainRoots, filepath.Join(s.rt.resolvedAppDataDir, "brain"))
		}
		if s.rt.resolvedGeminiDir != "" {
			altBrain := filepath.Join(s.rt.resolvedGeminiDir, "gravity", "brain")
			if len(brainRoots) == 0 || !strings.EqualFold(brainRoots[0], altBrain) {
				brainRoots = append(brainRoots, altBrain)
			}
		}
	}
	for _, root := range brainRoots {
		rootAbs, err := filepath.Abs(root)
		if err != nil {
			continue
		}
		cand := filepath.Join(rootAbs, cleanRel)
		abs, err := filepath.Abs(cand)
		if err != nil {
			continue
		}
		rel, err := filepath.Rel(rootAbs, abs)
		if err != nil || rel == ".." || strings.HasPrefix(rel, ".."+string(filepath.Separator)) {
			continue
		}
		if fi, err := os.Stat(abs); err == nil && !fi.IsDir() {
			w.Header().Set("Cache-Control", "no-store")
			http.ServeFile(w, r, abs)
			return
		}
	}
	http.NotFound(w, r)
}

func (s *Server) serveStaticSPA(w http.ResponseWriter, r *http.Request, distDir string) {
	cleanDist, err := filepath.Abs(distDir)
	if err != nil {
		http.NotFound(w, r)
		return
	}
	rel := strings.TrimPrefix(r.URL.Path, "/")
	if rel == "" {
		rel = "index.html"
	}
	cand := filepath.Clean(filepath.Join(cleanDist, filepath.FromSlash(rel)))
	if !strings.HasPrefix(cand, cleanDist) {
		http.Error(w, "Forbidden", http.StatusForbidden)
		return
	}
	fi, err := os.Stat(cand)
	if err != nil || fi.IsDir() {
		cand = filepath.Join(cleanDist, "index.html")
	}
	if strings.HasSuffix(strings.ToLower(cand), ".html") {
		raw, err := os.ReadFile(cand)
		if err != nil {
			http.NotFound(w, r)
			return
		}
		requireBootstrap := s.config != nil && s.config.RequireAuthenticatedUIBootstrap
		csrf := ""
		if s.config != nil && !requireBootstrap {
			csrf = s.config.CsrfToken
		}
		appCfg, _ := json.Marshal(map[string]any{
			"csrfToken":                       csrf,
			"requireAuthenticatedUiBootstrap": requireBootstrap,
			"productName":                     "gravity",
			"appVersion":                      metadata_provider.SafeGetMetadata().GetIdeVersion(),
			"releaseChannel":                  s.releaseChannel(),
			"devMode":                         s.config != nil && s.config.DevMode,
		})
		var inject string
		if requireBootstrap {
			inject = fmt.Sprintf("<script>\nwindow.__APP_CONFIG__ = %s;\n</script>\n</head>", string(appCfg))
		} else {
			inject = fmt.Sprintf(
				"<script>\nwindow.__APP_CONFIG__ = %s;\ntry { localStorage.setItem(\"agy_session_csrf_token\", %q); } catch {}\n</script>\n</head>",
				string(appCfg), csrf,
			)
		}
		html := strings.Replace(string(raw), "</head>", inject, 1)
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		w.Header().Set("Cache-Control", "no-store")
		_, _ = w.Write([]byte(html))
		return
	}
	switch strings.ToLower(filepath.Ext(cand)) {
	case ".js", ".mjs":
		w.Header().Set("Content-Type", "application/javascript; charset=utf-8")
	case ".css":
		w.Header().Set("Content-Type", "text/css; charset=utf-8")
	case ".svg":
		w.Header().Set("Content-Type", "image/svg+xml")
	case ".json":
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
	case ".wasm":
		w.Header().Set("Content-Type", "application/wasm")
	}
	http.ServeFile(w, r, cand)
}

func parseTrajectorySource(v any) cortexpb.CortexTrajectorySource {
	switch x := v.(type) {
	case string:
		if val, ok := cortexpb.CortexTrajectorySource_value[x]; ok {
			return cortexpb.CortexTrajectorySource(val)
		}
	case float64:
		return cortexpb.CortexTrajectorySource(int32(x))
	}
	return cortexpb.CortexTrajectorySource_CORTEX_TRAJECTORY_SOURCE_UNSPECIFIED
}

func parseModelEnumValue(v any) commonpb.Model {
	switch x := v.(type) {
	case string:
		if val, ok := commonpb.Model_value[x]; ok {
			return commonpb.Model(val)
		}
	case float64:
		if int32(x) != 0 {
			return commonpb.Model(int32(x))
		}
	}
	return commonpb.Model_MODEL_UNSPECIFIED
}

func (s *Server) extractRequestedModel(ctx context.Context, reqMap map[string]any) commonpb.Model {
	cc, _ := reqMap["cascadeConfig"].(map[string]any)
	pc, _ := cc["plannerConfig"].(map[string]any)

	// 1. Primary Agent v2 field: cascadeConfig.plannerConfig.planModel
	if m := parseModelEnumValue(pc["planModel"]); m != commonpb.Model_MODEL_UNSPECIFIED {
		return m
	}

	// 2. Legacy field: cascadeConfig.plannerConfig.requestedModel.{model,alias}
	if rm, ok := pc["requestedModel"].(map[string]any); ok {
		if m := parseModelEnumValue(rm["model"]); m != commonpb.Model_MODEL_UNSPECIFIED {
			return m
		}
		if aliasVal, ok := rm["alias"]; ok && aliasVal != nil {
			aliasStr := fmt.Sprint(aliasVal)
			if info, err := model_config.GetModelInfoFromNameWithContext(ctx, aliasStr); err == nil && info.GetModelId() != commonpb.Model_MODEL_UNSPECIFIED {
				return info.GetModelId()
			}
		}
	}

	// 3. Explicit modelName string on plannerConfig
	if name, _ := pc["modelName"].(string); strings.TrimSpace(name) != "" {
		if info, err := model_config.GetModelInfoFromNameWithContext(ctx, strings.TrimSpace(name)); err == nil && info.GetModelId() != commonpb.Model_MODEL_UNSPECIFIED {
			return info.GetModelId()
		}
	}

	// 4. Direct top-level fallbacks (planModel / model)
	if m := parseModelEnumValue(reqMap["planModel"]); m != commonpb.Model_MODEL_UNSPECIFIED {
		return m
	}
	if m := parseModelEnumValue(reqMap["model"]); m != commonpb.Model_MODEL_UNSPECIFIED {
		return m
	}
	return commonpb.Model_MODEL_UNSPECIFIED
}

package language_server

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"os"
	"strconv"
	"strings"
	"time"

	"github.com/google/uuid"
	"google.golang.org/protobuf/proto"

	apipb "lsrestored/gen/devtools/jetski/boq/api/proto/api_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/code_assist_client/codeassistclient"
	"lsrestored/language_server/remotecontrol"
	rcclient "lsrestored/language_server/remotecontrol/client"
)

var defaultRemoteControlAllowedPrefixes = []string{
	"/exa.language_server_pb.LanguageServerService/",
	"/exa.jetski_pb.",
	"/healthz",
}

// RemoteProxyEnvelope is the JSON payload carried over the reverse-control
// StreamProxyCommand relay channel for remote RPC dispatch.
type RemoteProxyEnvelope struct {
	RequestID string            `json:"requestId"`
	RpcPath   string            `json:"rpcPath"`
	Method    string            `json:"method,omitempty"`
	Headers   map[string]string `json:"headers,omitempty"`
	Body      json.RawMessage   `json:"body,omitempty"`
	BodyText  string            `json:"bodyText,omitempty"`
}

// RemoteControlStatus describes the current state of the remote control relay daemon.
type RemoteControlStatus struct {
	Active         bool   `json:"active"`
	Connected      bool   `json:"connected"`
	ProxyServerURL string `json:"proxyServerUrl,omitempty"`
	InstanceID     string `json:"instanceId,omitempty"`
	InstanceName   string `json:"instanceName,omitempty"`
	LastError      string `json:"lastError,omitempty"`
	DispatchedRPCs int64  `json:"dispatchedRpcs"`
}

func (s *Server) newRemoteControlAPIClient(proxyURL string) (*rcclient.APIClient, error) {
	httpClient := codeassistclient.CreateCloudCodeHTTPClient(proxyURL)
	var authProv rcclient.AuthProvider
	if s.authProvider != nil {
		authProv = s.authProvider
	}
	return rcclient.NewAPIClient(rcclient.APIClientConfig{
		BaseURL:      proxyURL,
		HTTPClient:   httpClient,
		AuthProvider: authProv,
	})
}

func (s *Server) ensureInstanceID() string {
	if s.config != nil && s.config.InstanceID != "" {
		return s.config.InstanceID
	}
	s.remoteControlMu.Lock()
	defer s.remoteControlMu.Unlock()
	if s.config != nil {
		if s.config.InstanceID == "" {
			s.config.InstanceID = uuid.NewString()
		}
		return s.config.InstanceID
	}
	return uuid.NewString()
}

// StartRemoteControl starts the persistent, auto-reconnecting reverse-control relay daemon
// pointing at proxyURL (falling back to cfg.ProxyServerURL) and dispatching inbound remote
// RPC calls through remotecontrol.WrapWithRouteAllowlist to this Server's Connect handler.
func (s *Server) StartRemoteControl(ctx context.Context, proxyURL, instanceName string) error {
	if proxyURL == "" && s.config != nil {
		proxyURL = s.config.ProxyServerURL
	}
	proxyURL = strings.TrimSpace(proxyURL)
	if proxyURL == "" {
		return fmt.Errorf("proxy_server_url is not configured")
	}
	instanceID := s.ensureInstanceID()
	if instanceName == "" {
		if host, err := os.Hostname(); err == nil && host != "" {
			instanceName = host
		} else {
			instanceName = "antigravity-local"
		}
	}

	apiClient, err := s.newRemoteControlAPIClient(proxyURL)
	if err != nil {
		return err
	}

	// Stop any existing relay cleanly before starting a new one.
	s.stopRemoteControlConnectionAfterLogout()

	baseCtx := s.ctx
	if baseCtx == nil {
		baseCtx = context.Background()
	}
	rcCtx, cancel := context.WithCancel(baseCtx)
	done := make(chan struct{})

	s.remoteControlMu.Lock()
	s.remoteControlCancel = cancel
	s.remoteControlDone = done
	s.remoteControlSessionActive.Store(true)
	if s.rt != nil {
		s.rt.rcStatus = RemoteControlStatus{
			Active:         true,
			ProxyServerURL: proxyURL,
			InstanceID:     instanceID,
			InstanceName:   instanceName,
		}
	}
	s.remoteControlMu.Unlock()

	allowedHandler := remotecontrol.WrapWithRouteAllowlist(s.newHTTPHandler(), defaultRemoteControlAllowedPrefixes)

	go func() {
		defer func() {
			// Best-effort unregister on clean shutdown/logout.
			delCtx, delCancel := context.WithTimeout(context.Background(), 3*time.Second)
			_ = remotecontrol.DeleteInstance(delCtx, proxyURL, instanceID, s.authProvider)
			delCancel()

			s.remoteControlMu.Lock()
			s.remoteControlSessionActive.Store(false)
			if s.rt != nil {
				s.rt.rcStatus.Active = false
				s.rt.rcStatus.Connected = false
			}
			s.remoteControlMu.Unlock()
			close(done)
		}()

		// Register/update instance metadata once on startup.
		regCtx, regCancel := context.WithTimeout(rcCtx, 5*time.Second)
		_ = remotecontrol.UpdateInstanceMetadata(regCtx, proxyURL, instanceID, instanceName, s.authProvider)
		regCancel()

		backoff := 200 * time.Millisecond
		for {
			if rcCtx.Err() != nil {
				return
			}
			s.setRemoteControlConnected(true, "")
			listenReq := &apipb.ProxyCommandRequest{
				TargetInstanceUuid: proto.String(instanceID),
				RpcPath:            proto.String("/relay/listen"),
				Headers: map[string]string{
					"x-instance-name": instanceName,
				},
			}
			err := apiClient.StreamProxyCommand(rcCtx, listenReq, func(chunk *apipb.ProxyCommandResponse) error {
				backoff = 200 * time.Millisecond
				if chunk == nil || len(chunk.GetPayload()) == 0 {
					return nil
				}
				return s.dispatchRemoteProxyChunk(rcCtx, apiClient, instanceID, allowedHandler, chunk)
			})
			if rcCtx.Err() != nil {
				return
			}
			errMsg := ""
			if err != nil {
				errMsg = err.Error()
				log.Warningf("[remote-control-%s] relay stream disconnected: %v", instanceID, err)
			}
			s.setRemoteControlConnected(false, errMsg)

			t := time.NewTimer(backoff)
			select {
			case <-rcCtx.Done():
				t.Stop()
				return
			case <-t.C:
			}
			if backoff < 5*time.Second {
				backoff *= 2
			}
		}
	}()

	return nil
}

func (s *Server) setRemoteControlConnected(connected bool, lastErr string) {
	s.remoteControlMu.Lock()
	if s.rt != nil {
		s.rt.rcStatus.Connected = connected
		s.rt.rcStatus.LastError = lastErr
	}
	s.remoteControlMu.Unlock()
}

func (s *Server) dispatchRemoteProxyChunk(
	ctx context.Context,
	apiClient *rcclient.APIClient,
	instanceID string,
	allowedHandler http.Handler,
	chunk *apipb.ProxyCommandResponse,
) error {
	var env RemoteProxyEnvelope
	if err := json.Unmarshal(chunk.GetPayload(), &env); err != nil {
		return nil // ignore keepalive/non-envelope frames
	}
	if env.RpcPath == "" {
		return nil
	}
	if !strings.HasPrefix(env.RpcPath, "/") {
		env.RpcPath = "/" + env.RpcPath
	}
	method := env.Method
	if method == "" {
		method = http.MethodPost
	}
	var bodyBytes []byte
	if len(env.Body) > 0 {
		bodyBytes = env.Body
	} else if env.BodyText != "" {
		bodyBytes = []byte(env.BodyText)
	}

	localReq, err := http.NewRequestWithContext(ctx, method, "http://127.0.0.1"+env.RpcPath, bytes.NewReader(bodyBytes))
	if err != nil {
		return nil
	}
	for k, v := range env.Headers {
		localReq.Header.Set(k, v)
	}
	if localReq.Header.Get("Content-Type") == "" {
		localReq.Header.Set("Content-Type", "application/json")
	}
	if s.config != nil && s.config.CsrfToken != "" {
		localReq.Header.Set("X-Codeium-Csrf-Token", s.config.CsrfToken)
	}
	localReq.Header.Set("X-Jetski-Via-Remote-Control", "true")
	localReq.Header.Set("X-Jetski-Remote-Control-Transport", "relay")

	rec := httptest.NewRecorder()
	allowedHandler.ServeHTTP(rec, localReq)
	respRes := rec.Result()
	respBody := rec.Body.Bytes()

	s.remoteControlMu.Lock()
	if s.rt != nil {
		s.rt.rcStatus.DispatchedRPCs++
	}
	s.remoteControlMu.Unlock()

	replyHdrs := map[string]string{
		"x-request-id":  env.RequestID,
		"x-http-status": strconv.Itoa(respRes.StatusCode),
		"content-type":  respRes.Header.Get("Content-Type"),
	}
	_, _ = apiClient.ProxyCommand(ctx, &apipb.ProxyCommandRequest{
		TargetInstanceUuid: proto.String(instanceID),
		RpcPath:            proto.String("/relay/respond"),
		Payload:            respBody,
		Headers:            replyHdrs,
	})
	return nil
}

// GetRemoteControlStatus returns a snapshot of the remote control relay status.
func (s *Server) GetRemoteControlStatus() RemoteControlStatus {
	s.remoteControlMu.Lock()
	defer s.remoteControlMu.Unlock()
	if s.rt == nil {
		return RemoteControlStatus{}
	}
	return s.rt.rcStatus
}

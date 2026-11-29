package codeassistclient

import (
	"bufio"
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"
	"sync/atomic"

	"google.golang.org/protobuf/encoding/protojson"
	"google.golang.org/protobuf/proto"
	"google.golang.org/protobuf/reflect/protoreflect"
	"google.golang.org/protobuf/reflect/protoregistry"

	"lsrestored/cortex/utils"
	rapb "lsrestored/gen/google/gca/aicode/v1main_remote_agent_proxy_go_proto"
	jetskicortexpb "lsrestored/gen/third_party/jetski/jetski_cortex_pb/jetski_cortex_go_proto"
	jetskirapb "lsrestored/gen/third_party/jetski/remote_agent_proxy_pb/remote_agent_proxy_go_proto"
	"lsrestored/internal/shim/log"
)

const defaultAICodeRemoteBaseURL = "https://aicode.googleapis.com"

// remoteAgentUberProxySSOEnabled matches atomic uint32 @0x14c8d41ac.
var remoteAgentUberProxySSOEnabled atomic.Uint32

// RemoteAgentStateFrame is a decoded frame from the remote-agent state watch stream.
// Layout verified in typedump (size=40: Update +0x00, ResumeToken +0x08, PendingAgentMessagesSequenceNumber +0x18, Truncation +0x20).
type RemoteAgentStateFrame struct {
	Update                             *jetskicortexpb.AgentStateUpdate
	ResumeToken                        string
	PendingAgentMessagesSequenceNumber int64
	Truncation                         *rapb.TrajectoryTruncation
}

// scottyStartError wraps an error from the Scotty resumable upload start handshake.
type scottyStartError struct {
	err error
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*scottyStartError).Error @0x142d9b000 pclntab_size=64 conf=high
func (e *scottyStartError) Error() string {
	if e == nil || e.err == nil {
		return ""
	}
	return e.err.Error()
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*scottyStartError).Unwrap @0x142d9b040 pclntab_size=32 conf=high
func (e *scottyStartError) Unwrap() error {
	if e == nil {
		return nil
	}
	return e.err
}

// getAICodeRemoteURL constructs <AICODE_ENDPOINT_URL or https://aicode.googleapis.com>/v1alpha/remote:<method>.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.getAICodeRemoteURL @0x142d89640 pclntab_size=256 conf=high
func getAICodeRemoteURL(method string) string {
	base := os.Getenv("AICODE_ENDPOINT_URL")
	if base == "" {
		base = defaultAICodeRemoteBaseURL
	}
	return base + "/v1alpha/remote:" + method
}

// remoteAgentBaseURL resolves the base URL for remote-agent proxy requests.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).remoteAgentBaseURL @0x142d89740 pclntab_size=128 conf=high
func (c *CodeAssistClient) remoteAgentBaseURL() string {
	if env := os.Getenv("AICODE_ENDPOINT_URL"); env != "" {
		return env
	}
	if c != nil && remoteAgentUberProxySSOEnabled.Load() != 0 {
		// In the Windows binary the SSO gate check resolves back to defaultAICodeRemoteBaseURL
		// unless overridden by AICODE_ENDPOINT_URL.
		_ = c.isGoogleInternal
	}
	return defaultAICodeRemoteBaseURL
}

// getRemoteAgentURL builds <remoteAgentBaseURL>/v1alpha/remote:<method>.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).getRemoteAgentURL @0x142d897c0 pclntab_size=160 conf=high
func (c *CodeAssistClient) getRemoteAgentURL(method string) string {
	return strings.TrimRight(c.remoteAgentBaseURL(), "/") + "/v1alpha/remote:" + method
}

// SetRemoteAgentUberProxySSOEnabled toggles the global UberProxy SSO gate for remote-agent calls.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.SetRemoteAgentUberProxySSOEnabled @0x142d89860 pclntab_size=224 conf=high
func SetRemoteAgentUberProxySSOEnabled(enabled bool) {
	var nv uint32
	if enabled {
		nv = 1
	}
	prev := remoteAgentUberProxySSOEnabled.Swap(nv) != 0
	if prev != enabled {
		log.Infof("Remote agent UberProxy SSO gate changed: %t -> %t", prev, enabled)
	}
}

// remoteAgentEndpoint builds a remote-agent endpoint URL with single-valued query parameters.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).remoteAgentEndpoint @0x142d89b00 pclntab_size=576 conf=high
func (c *CodeAssistClient) remoteAgentEndpoint(method string, params map[string]string) string {
	vals := make(url.Values, len(params))
	for k, v := range params {
		vals[k] = []string{v}
	}
	return c.remoteAgentEndpointValues(method, vals)
}

// remoteAgentEndpointValues builds a remote-agent endpoint URL with multi-valued url.Values.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).remoteAgentEndpointValues @0x142d89d40 pclntab_size=160 conf=high
func (c *CodeAssistClient) remoteAgentEndpointValues(method string, params url.Values) string {
	u := c.getRemoteAgentURL(method)
	if len(params) == 0 {
		return u
	}
	return u + "?" + params.Encode()
}

// RemoteAgentErrorStatus extracts the Google API JSON error status string (e.g. "NOT_FOUND",
// "UNIMPLEMENTED") from an *utils.HTTPError body.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.RemoteAgentErrorStatus @0x142d8c140 pclntab_size=288 conf=high
func RemoteAgentErrorStatus(err error) string {
	var httpErr *utils.HTTPError
	if !errors.As(err, &httpErr) || httpErr == nil {
		return ""
	}
	var env struct {
		Error struct {
			Status string `json:"status"`
		} `json:"error"`
	}
	if uerr := json.Unmarshal([]byte(httpErr.Body), &env); uerr != nil {
		return ""
	}
	return env.Error.Status
}

// decodeRemoteAgentStateFrame unmarshals a protojson StreamAgentStateResponse frame into a
// RemoteAgentStateFrame.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.decodeRemoteAgentStateFrame @0x142d8c800 pclntab_size=576 conf=high
func decodeRemoteAgentStateFrame(data []byte) (*RemoteAgentStateFrame, error) {
	var raw rapb.StreamAgentStateUpdatesResponse
	if err := (protojson.UnmarshalOptions{DiscardUnknown: true}).Unmarshal(data, &raw); err != nil {
		return nil, fmt.Errorf("decoding remote agent state frame: %w", err)
	}
	return &RemoteAgentStateFrame{
		Update:                             raw.GetUpdate(),
		ResumeToken:                        raw.GetResumeToken(),
		PendingAgentMessagesSequenceNumber: raw.GetPendingAgentMessagesSequenceNumber(),
		Truncation:                         raw.GetMainTrajectoryTruncation(),
	}, nil
}

// readWatchTopicsStream reads SSE/NDJSON WatchTopicsResponse frames from scanner and invokes
// emit for each decoded frame.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.readWatchTopicsStream @0x142d8cba0 pclntab_size=800 conf=high
func readWatchTopicsStream(
	scanner *bufio.Scanner,
	hdr http.Header,
	label string,
	emit func(*rapb.WatchTopicsResponse) bool,
) error {
	for scanner.Scan() {
		chunk := toStreamResponseChunk(scanner.Text())
		if chunk.DataChunk == "" || chunk.DataChunk == "[DONE]" {
			continue
		}
		if err := checkInBandSSEError(chunk.DataChunk, hdr); err != nil {
			return err
		}
		msg := &rapb.WatchTopicsResponse{}
		if err := (protojson.UnmarshalOptions{DiscardUnknown: true}).Unmarshal([]byte(chunk.DataChunk), msg); err != nil {
			return fmt.Errorf("decoding %s frame: %w", label, err)
		}
		if !emit(msg) {
			return nil
		}
	}
	return scanner.Err()
}

// getRemoteAgentProto performs a GET request to a remote-agent endpoint and decodes JSON into out.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).getRemoteAgentProto @0x142d8ed80 pclntab_size=224 conf=high
func (c *CodeAssistClient) getRemoteAgentProto(ctx context.Context, method string, params map[string]string, out proto.Message) error {
	targetURL := c.remoteAgentEndpoint(method, params)
	resp, err := c.getCodeAssistBackendRequest(ctx, targetURL)
	if err != nil {
		return err
	}
	return decodeRemoteAgentResponse(resp, method, out)
}

// getRemoteAgentProtoValues performs a GET request with url.Values and decodes JSON into out.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).getRemoteAgentProtoValues @0x142d8ee60 pclntab_size=224 conf=high
func (c *CodeAssistClient) getRemoteAgentProtoValues(ctx context.Context, method string, params url.Values, out proto.Message) error {
	targetURL := c.remoteAgentEndpointValues(method, params)
	resp, err := c.getCodeAssistBackendRequest(ctx, targetURL)
	if err != nil {
		return err
	}
	return decodeRemoteAgentResponse(resp, method, out)
}

// postRemoteAgentProto marshals req as protojson, POSTs to a remote-agent endpoint, and decodes out.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).postRemoteAgentProto @0x142d8ef40 pclntab_size=480 conf=high
func (c *CodeAssistClient) postRemoteAgentProto(ctx context.Context, method string, params map[string]string, req, out proto.Message) error {
	var body []byte
	var err error
	if req != nil {
		body, err = protojson.Marshal(req)
		if err != nil {
			return err
		}
	}
	targetURL := c.remoteAgentEndpoint(method, params)
	resp, err := c.postHTTPRequest(ctx, targetURL, bytes.NewReader(body))
	if err != nil {
		return err
	}
	return decodeRemoteAgentResponse(resp, method, out)
}

// decodeRemoteAgentResponse reads resp, checks status, and unmarshals protojson into out.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.decodeRemoteAgentResponse @0x142d8f120 pclntab_size=448 conf=high
func decodeRemoteAgentResponse(resp *http.Response, method string, out proto.Message) error {
	body, err := readRemoteAgentResponse(resp)
	if err != nil {
		return err
	}
	if out == nil || len(bytes.TrimSpace(body)) == 0 {
		return nil
	}
	if err := (protojson.UnmarshalOptions{
		DiscardUnknown: true,
		Resolver:       v1alphaOperationResolver{},
	}).Unmarshal(body, out); err != nil {
		return fmt.Errorf("decoding %s response: %w", method, err)
	}
	return nil
}

// readRemoteAgentResponse drains and closes resp.Body, returning *utils.HTTPError on non-2xx.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.readRemoteAgentResponse @0x142d8f2e0 pclntab_size=864 conf=high
func readRemoteAgentResponse(resp *http.Response) ([]byte, error) {
	defer resp.Body.Close()
	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, err
	}
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return nil, &utils.HTTPError{
			StatusCode:  resp.StatusCode,
			Body:        string(body),
			TraceID:     resp.Header.Get("x-cloudaicompanion-trace-id"),
			SherlogLink: resp.Header.Get("x-goog-sherlog-Link"),
		}
	}
	return body, nil
}

// v1alphaOperationResolver resolves google.gca.aicode.v1alpha.* Any URLs against
// google.gca.aicode.v1main.* types registered in protoregistry.GlobalTypes.
type v1alphaOperationResolver struct{}

const (
	aicodeV1AlphaTypePrefix = "type.googleapis.com/google.gca.aicode.v1alpha."
	aicodeV1MainTypePrefix  = "type.googleapis.com/google.gca.aicode.v1main."
)

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.v1alphaOperationResolver.FindMessageByName @0x142d95540 pclntab_size=96 conf=high
func (v1alphaOperationResolver) FindMessageByName(message protoreflect.FullName) (protoreflect.MessageType, error) {
	return protoregistry.GlobalTypes.FindMessageByName(message)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.v1alphaOperationResolver.FindMessageByURL @0x142d955a0 pclntab_size=256 conf=high
func (v1alphaOperationResolver) FindMessageByURL(url string) (protoreflect.MessageType, error) {
	if strings.HasPrefix(url, aicodeV1AlphaTypePrefix) {
		mapped := aicodeV1MainTypePrefix + strings.TrimPrefix(url, aicodeV1AlphaTypePrefix)
		if mt, err := protoregistry.GlobalTypes.FindMessageByURL(mapped); err == nil {
			return mt, nil
		}
	}
	return protoregistry.GlobalTypes.FindMessageByURL(url)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.v1alphaOperationResolver.FindExtensionByName @0x142d956a0 pclntab_size=96 conf=high
func (v1alphaOperationResolver) FindExtensionByName(field protoreflect.FullName) (protoreflect.ExtensionType, error) {
	return protoregistry.GlobalTypes.FindExtensionByName(field)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.v1alphaOperationResolver.FindExtensionByNumber @0x142d95700 pclntab_size=96 conf=high
func (v1alphaOperationResolver) FindExtensionByNumber(message protoreflect.FullName, field protoreflect.FieldNumber) (protoreflect.ExtensionType, error) {
	return protoregistry.GlobalTypes.FindExtensionByNumber(message, field)
}

// UploadRemoteAgentProjectFile uploads a project file via inline JSON POST to remote:uploadProjectFile.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).UploadRemoteAgentProjectFile @0x142d9aee0 pclntab_size=288 conf=high
func (c *CodeAssistClient) UploadRemoteAgentProjectFile(ctx context.Context, req *rapb.UploadProjectFileRequest) (*rapb.ProjectResource, error) {
	var resp rapb.UploadProjectFileResponse
	if err := c.postRemoteAgentProto(ctx, "uploadProjectFile", nil, req, &resp); err != nil {
		return nil, err
	}
	if resp.GetResource() == nil {
		return nil, fmt.Errorf("uploadProjectFile returned no resource")
	}
	return resp.GetResource(), nil
}

// UploadRemoteAgentProjectFileScotty uploads a project file using Google's two-step Scotty
// resumable upload protocol at <remoteAgentBaseURL>/upload/v1alpha/remote:uploadProjectFile.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).UploadRemoteAgentProjectFileScotty @0x142d9b060 pclntab_size=4000 conf=high
func (c *CodeAssistClient) UploadRemoteAgentProjectFileScotty(ctx context.Context, req *rapb.UploadProjectFileRequest) (*rapb.ProjectResource, error) {
	if req == nil {
		return nil, fmt.Errorf("uploadProjectFile request is nil")
	}
	payload := req.GetInlineContent()
	if len(payload) == 0 {
		payload = req.GetContent()
	}
	mimeType := strings.TrimSpace(req.GetMimeType())
	if mimeType == "" {
		mimeType = "application/octet-stream"
	}

	startURL := strings.TrimRight(c.remoteAgentBaseURL(), "/") + "/upload/v1alpha/remote:uploadProjectFile"
	metaReq := proto.Clone(req).(*rapb.UploadProjectFileRequest)
	metaReq.Content = nil
	metaReq.Source = nil
	metaBytes, err := protojson.Marshal(metaReq)
	if err != nil {
		return nil, err
	}

	httpClient, err := c.remoteAgentHTTPClientWithCallback(ctx, startURL, nil)
	if err != nil {
		return nil, err
	}

	// Step 1: Scotty resumable start handshake.
	startHTTPReq, err := http.NewRequestWithContext(ctx, http.MethodPost, startURL, bytes.NewReader(metaBytes))
	if err != nil {
		return nil, err
	}
	c.setHeaders(startHTTPReq)
	startHTTPReq.Header.Set("X-Goog-Upload-Protocol", "resumable")
	startHTTPReq.Header.Set("X-Goog-Upload-Command", "start")
	startHTTPReq.Header.Set("X-Goog-Upload-Header-Content-Length", strconv.FormatInt(int64(len(payload)), 10))
	startHTTPReq.Header.Set("X-Goog-Upload-Header-Content-Type", mimeType)

	startResp, err := httpClient.Do(startHTTPReq)
	if err != nil {
		return nil, &scottyStartError{err: err}
	}
	printDebugInfo(startHTTPReq, startResp, c.isGoogleInternal)
	if _, err := readRemoteAgentResponse(startResp); err != nil {
		if isScottyRouteUnavailable(startResp.Header, err) {
			return nil, &scottyStartError{err: err}
		}
		return nil, err
	}

	uploadURL := strings.TrimSpace(startResp.Header.Get("X-Goog-Upload-URL"))
	if uploadURL == "" {
		return nil, &scottyStartError{err: fmt.Errorf("uploadProjectFile Scotty start response missing X-Goog-Upload-URL")}
	}
	if err := validateSameOriginUploadURL(startURL, uploadURL); err != nil {
		return nil, err
	}

	// Step 2: Upload bytes & finalize.
	uploadReq, err := http.NewRequestWithContext(ctx, http.MethodPost, uploadURL, bytes.NewReader(payload))
	if err != nil {
		return nil, err
	}
	c.setHeaders(uploadReq)
	uploadReq.Header.Set("Content-Type", mimeType)
	uploadReq.Header.Set("X-Goog-Upload-Offset", "0")
	uploadReq.Header.Set("X-Goog-Upload-Command", "upload, finalize")

	uploadResp, err := httpClient.Do(uploadReq)
	if err != nil {
		return nil, err
	}
	printDebugInfo(uploadReq, uploadResp, c.isGoogleInternal)
	var parsed rapb.UploadProjectFileResponse
	if err := decodeRemoteAgentResponse(uploadResp, "uploadProjectFile", &parsed); err != nil {
		return nil, err
	}
	if parsed.GetResource() == nil {
		return nil, fmt.Errorf("uploadProjectFile returned no resource")
	}
	return parsed.GetResource(), nil
}

// validateSameOriginUploadURL ensures the Scotty upload URL matches the scheme and host of startURL.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.validateSameOriginUploadURL @0x142d9c000 pclntab_size=864 conf=high
func validateSameOriginUploadURL(startURL, uploadURL string) error {
	su, err := url.Parse(startURL)
	if err != nil || su.Scheme == "" || su.Host == "" {
		return fmt.Errorf("invalid Scotty start URL %q: %w", startURL, err)
	}
	uu, err := url.Parse(uploadURL)
	if err != nil || uu.Scheme == "" || uu.Host == "" {
		return fmt.Errorf("invalid Scotty upload URL %q", uploadURL)
	}
	if !strings.EqualFold(su.Scheme, uu.Scheme) || !strings.EqualFold(su.Host, uu.Host) {
		return fmt.Errorf("Scotty upload URL origin %s://%s does not match %s://%s", uu.Scheme, uu.Host, su.Scheme, su.Host)
	}
	return nil
}

// isScottyRouteUnavailable reports whether a failed Scotty start response indicates the upload
// route is unavailable (no X-Goog-Upload-Status header and 404/405/501 or NOT_FOUND/UNIMPLEMENTED).
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.isScottyRouteUnavailable @0x142d9c360 pclntab_size=256 conf=high
func isScottyRouteUnavailable(hdr http.Header, err error) bool {
	if strings.TrimSpace(hdr.Get("X-Goog-Upload-Status")) != "" {
		return false
	}
	switch RemoteAgentErrorStatus(err) {
	case "NOT_FOUND", "UNIMPLEMENTED":
		return true
	}
	var httpErr *utils.HTTPError
	if errors.As(err, &httpErr) && httpErr != nil {
		switch httpErr.StatusCode {
		case http.StatusNotFound, http.StatusMethodNotAllowed, http.StatusNotImplemented:
			return true
		}
	}
	return false
}

// ListRemoteAgentAvailableModels queries GET /v1alpha/remote:listAvailableModels.
// (Thin helper retained because fetchRemoteAgentModels calls it directly.)
func (c *CodeAssistClient) ListRemoteAgentAvailableModels(ctx context.Context, projectID string) (*rapb.ListAvailableModelsResponse, error) {
	var params map[string]string
	if projectID != "" {
		params = map[string]string{"projectId": projectID}
	}
	var out rapb.ListAvailableModelsResponse
	if err := c.getRemoteAgentProto(ctx, "listAvailableModels", params, &out); err != nil {
		return nil, err
	}
	return &out, nil
}

// ListRemoteAgentModels returns the cached list of remote-agent model options.
func (c *CodeAssistClient) ListRemoteAgentModels(ctx context.Context) ([]*RemoteAgentModelOption, error) {
	return c.remoteAgentModelsCache.Get(ctx)
}

// GenerateRemoteAgentPluginAccessToken mints a remote plugin access token.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).GenerateRemoteAgentPluginAccessToken @0x142d9ab20 pclntab_size=480 conf=high
func (c *CodeAssistClient) GenerateRemoteAgentPluginAccessToken(ctx context.Context, pluginID, account string, forceRefresh bool) (*rapb.GeneratePluginAccessTokenResponse, error) {
	req := &rapb.GeneratePluginAccessTokenRequest{
		PluginId:     pluginID,
		Account:      account,
		ForceRefresh: forceRefresh,
	}
	var out rapb.GeneratePluginAccessTokenResponse
	if err := c.postRemoteAgentProto(ctx, "generatePluginAccessToken", nil, req, &out); err != nil {
		return nil, err
	}
	return &out, nil
}

// SearchRemoteAgentExtensions queries GET /v1alpha/remote:searchExtensions for marketplace discovery.
func (c *CodeAssistClient) SearchRemoteAgentExtensions(ctx context.Context, req *rapb.SearchExtensionsRequest) (*rapb.SearchExtensionsResponse, error) {
	vals := url.Values{}
	if req != nil {
		if req.GetQuery() != "" {
			vals.Set("query", req.GetQuery())
		}
		for _, cat := range req.GetCatalogs() {
			vals.Add("catalogs", cat)
		}
		for _, c := range req.GetCategories() {
			vals.Add("categories", c)
		}
		for _, ex := range req.GetExcludeCategories() {
			vals.Add("excludeCategories", ex)
		}
		for _, id := range req.GetExtensionIds() {
			vals.Add("extensionIds", id)
		}
		if req.GetOrder() != 0 {
			vals.Set("order", req.GetOrder().String())
		}
		if req.GetPageSize() > 0 {
			vals.Set("pageSize", strconv.Itoa(int(req.GetPageSize())))
		}
		if req.GetPageToken() != "" {
			vals.Set("pageToken", req.GetPageToken())
		}
	}
	var out rapb.SearchExtensionsResponse
	if err := c.getRemoteAgentProtoValues(ctx, "searchExtensions", vals, &out); err != nil {
		return nil, err
	}
	return &out, nil
}

// ListRemoteAgentPlugins queries GET /v1alpha/remote:listPlugins.
func (c *CodeAssistClient) ListRemoteAgentPlugins(ctx context.Context, returnToApp string) ([]*jetskirapb.PluginInfo, error) {
	var params map[string]string
	if returnToApp != "" {
		params = map[string]string{"returnToApp": returnToApp}
	}
	var out rapb.ListPluginsResponse
	if err := c.getRemoteAgentProto(ctx, "listPlugins", params, &out); err != nil {
		return nil, err
	}
	return out.GetPlugins(), nil
}

// DisconnectRemoteAgentPlugin invokes POST /v1alpha/remote:disconnectPlugin.
func (c *CodeAssistClient) DisconnectRemoteAgentPlugin(ctx context.Context, pluginID, account string) error {
	req := &rapb.DisconnectPluginRequest{
		PluginId: pluginID,
		Account:  account,
	}
	var out rapb.DisconnectPluginResponse
	return c.postRemoteAgentProto(ctx, "disconnectPlugin", nil, req, &out)
}

// ListRemoteAgentPluginInstallations queries GET /v1alpha/remote:listPluginInstallations.
func (c *CodeAssistClient) ListRemoteAgentPluginInstallations(ctx context.Context) ([]*rapb.PluginInstallation, error) {
	var out rapb.ListPluginInstallationsResponse
	if err := c.getRemoteAgentProto(ctx, "listPluginInstallations", nil, &out); err != nil {
		return nil, err
	}
	return out.GetInstallations(), nil
}

// StartRemoteAgentLocalPluginSignIn invokes POST /v1alpha/remote:startLocalPluginSignIn.
func (c *CodeAssistClient) StartRemoteAgentLocalPluginSignIn(ctx context.Context, req *rapb.StartLocalPluginSignInRequest) (*rapb.StartLocalPluginSignInResponse, error) {
	var out rapb.StartLocalPluginSignInResponse
	if err := c.postRemoteAgentProto(ctx, "startLocalPluginSignIn", nil, req, &out); err != nil {
		return nil, err
	}
	return &out, nil
}

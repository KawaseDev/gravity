package ccpahttp

import (
	"bytes"
	"context"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strings"
	"time"

	"google.golang.org/genproto/googleapis/rpc/errdetails"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
	"google.golang.org/protobuf/encoding/protojson"
	"google.golang.org/protobuf/types/known/durationpb"

	"lsrestored/cortex/utils"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	"lsrestored/model_api/transports"
)

const (
	defaultBaseURL             = "https://cloudcode-pa.googleapis.com"
	apiVersion                 = "v1internal"
	defaultIdleTimeout         = 10 * time.Minute // 0x8bb2c97000 ns
	defaultUnaryTimeout        = 10 * time.Minute // 0x8bb2c97000 ns
	defaultCatalogFetchTimeout = 20 * time.Second // 0x4a817c800 ns
)

// Config configures a CCPA HTTP/SSE Transport.
// Reconstructed from New (@0x142576b00) and codeassistclient.newCCPAHTTPTransport (128 bytes).
type Config struct {
	BaseURL        string
	BaseURLFunc    func(context.Context) string
	Project        string
	ProjectFunc    func(context.Context) (string, error)
	UserAgent      string
	HTTPClient     *http.Client
	HTTPClientFunc func(context.Context) (*http.Client, error)
	// UNCERTAIN(Config is not in runtime type table; field name for http.RoundTripper at offset +0x50 inferred as RoundTripper)
	RoundTripper http.RoundTripper
	Headers      http.Header
	SetHeaders   func(context.Context, *http.Request) error
	IdleTimeout  time.Duration
	EvalMode     bool
}

// Transport executes Cloud Code Private API v1internal unary, streaming SSE, and model
// catalog HTTP calls, implementing transports.ProtoTransport.
// Exact layout from binary type table (@0x14a8a6130, size=128).
type Transport struct {
	baseURL             string
	baseURLFunc         func(context.Context) string
	project             string
	projectFunc         func(context.Context) (string, error)
	userAgent           string
	httpClient          *http.Client
	httpClientFunc      func(context.Context) (*http.Client, error)
	headers             http.Header
	setHeaders          func(context.Context, *http.Request) error
	idleTimeout         time.Duration
	unaryTimeout        time.Duration
	catalogFetchTimeout time.Duration
	evalMode            bool
}

var _ transports.ProtoTransport[*v1internalpb.GenerateContentRequest, *v1internalpb.GenerateContentResponse] = (*Transport)(nil)

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.New @0x142576b00 pclntab_size=1536 conf=high
func New(cfg Config) (*Transport, error) {
	baseURL := strings.TrimRight(strings.TrimSpace(cfg.BaseURL), "/")
	if baseURL == "" && cfg.BaseURLFunc == nil {
		baseURL = defaultBaseURL
	}
	if baseURL != "" {
		u, err := url.Parse(baseURL)
		if err != nil || u.Scheme == "" || u.Host == "" {
			return nil, fmt.Errorf("ccpahttp: invalid BaseURL %q", cfg.BaseURL)
		}
	}

	client := cfg.HTTPClient
	if client == nil && cfg.HTTPClientFunc == nil {
		if cfg.RoundTripper != nil {
			client = &http.Client{Transport: cfg.RoundTripper}
		} else {
			client = &http.Client{}
		}
	}

	idleTimeout := cfg.IdleTimeout
	if idleTimeout == 0 {
		idleTimeout = defaultIdleTimeout
	}

	var headers http.Header
	if len(cfg.Headers) > 0 {
		headers = cfg.Headers.Clone()
	}

	return &Transport{
		baseURL:             baseURL,
		baseURLFunc:         cfg.BaseURLFunc,
		project:             cfg.Project,
		projectFunc:         cfg.ProjectFunc,
		userAgent:           cfg.UserAgent,
		httpClient:          client,
		httpClientFunc:      cfg.HTTPClientFunc,
		headers:             headers,
		setHeaders:          cfg.SetHeaders,
		idleTimeout:         idleTimeout,
		unaryTimeout:        defaultUnaryTimeout,
		catalogFetchTimeout: defaultCatalogFetchTimeout,
		evalMode:            cfg.EvalMode,
	}, nil
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.httpStatusOK @inlined(transport.go) pclntab_size=0 conf=high
func httpStatusOK(code int) bool {
	return code >= http.StatusOK && code < http.StatusMultipleChoices
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.(*Transport).Stream @0x142577100 pclntab_size=2176 conf=high
func (t *Transport) Stream(
	ctx context.Context,
	meta transports.CallMetadata,
	req *v1internalpb.GenerateContentRequest,
) (transports.ProtoReceiver[*v1internalpb.GenerateContentResponse], error) {
	if req == nil {
		return nil, errors.New("ccpahttp: GenerateContentRequest is nil")
	}

	stamped, meta, err := t.prepareEnvelope(ctx, meta, req)
	if err != nil {
		return nil, err
	}

	body, err := MarshalRequest(stamped)
	if err != nil {
		return nil, fmt.Errorf("ccpahttp: marshal request: %w", err)
	}

	endpoint, err := t.endpointURL(ctx, "streamGenerateContent", map[string]string{"alt": "sse"})
	if err != nil {
		return nil, err
	}

	httpReq, err := t.newPostRequest(ctx, endpoint, meta, body)
	if err != nil {
		return nil, err
	}

	client, err := t.clientForCall(ctx)
	if err != nil {
		return nil, normalizeHTTPError(err, false)
	}

	resp, err := sendStreamRequestWithIdleTimeout(client, httpReq, t.idleTimeout)
	if err != nil {
		return nil, normalizeHTTPError(err, false)
	}

	if !httpStatusOK(resp.StatusCode) {
		// Folded defer wrapper (*Transport).Stream.deferwrap1 @0x14257ac00 (pclntab_size=64).
		defer resp.Body.Close()
		respBody, err := io.ReadAll(resp.Body)
		if err != nil {
			return nil, normalizeHTTPError(fmt.Errorf("failed to read response body: %w", err), false)
		}
		return nil, normalizeHTTPError(httpErrorFromResponse(resp, respBody), false)
	}

	return newSSEReceiver(resp, normalizeHTTPError), nil
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.(*Transport).Unary @0x142577980 pclntab_size=2720 conf=high
func (t *Transport) Unary(
	ctx context.Context,
	meta transports.CallMetadata,
	req *v1internalpb.GenerateContentRequest,
) (*v1internalpb.GenerateContentResponse, error) {
	if req == nil {
		return nil, errors.New("ccpahttp: GenerateContentRequest is nil")
	}

	callCtx, cancel := context.WithTimeout(ctx, t.unaryTimeout)
	defer cancel()

	stamped, meta, err := t.prepareEnvelope(callCtx, meta, req)
	if err != nil {
		return nil, normalizeCallError(ctx, callCtx, t.unaryTimeout, err)
	}

	body, err := MarshalRequest(stamped)
	if err != nil {
		return nil, fmt.Errorf("ccpahttp: marshal request: %w", err)
	}

	endpoint, err := t.endpointURL(callCtx, "generateContent", nil)
	if err != nil {
		return nil, err
	}

	httpReq, err := t.newPostRequest(callCtx, endpoint, meta, body)
	if err != nil {
		return nil, normalizeCallError(ctx, callCtx, t.unaryTimeout, err)
	}

	client, err := t.clientForCall(callCtx)
	if err != nil {
		return nil, normalizeCallError(ctx, callCtx, t.unaryTimeout, err)
	}

	resp, err := client.Do(httpReq)
	if err != nil {
		return nil, normalizeCallError(ctx, callCtx, t.unaryTimeout, fmt.Errorf("request failed: %w", err))
	}
	// Folded defer wrapper (*Transport).Unary.deferwrap1 @0x14257ac40 (pclntab_size=64).
	defer resp.Body.Close()

	respBody, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, normalizeCallError(ctx, callCtx, t.unaryTimeout, fmt.Errorf("failed to read response body: %w", err))
	}

	if !httpStatusOK(resp.StatusCode) {
		return nil, normalizeHTTPError(httpErrorFromResponse(resp, respBody), false)
	}

	out := &v1internalpb.GenerateContentResponse{}
	if err := (protojson.UnmarshalOptions{DiscardUnknown: true}).Unmarshal(respBody, out); err != nil {
		return nil, fmt.Errorf("ccpahttp: unmarshal response: %w", err)
	}
	return out, nil
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.(*Transport).FetchAvailableModels @0x142578420 pclntab_size=2432 conf=high
func (t *Transport) FetchAvailableModels(ctx context.Context) (*v1internalpb.FetchAvailableModelsResponse, error) {
	callCtx, cancel := context.WithTimeout(ctx, t.catalogFetchTimeout)
	defer cancel()

	project, err := t.resolveProject(callCtx, "")
	if err != nil {
		return nil, normalizeCallError(ctx, callCtx, t.catalogFetchTimeout, err)
	}

	body, err := protojson.Marshal(&v1internalpb.FetchAvailableModelsRequest{
		Project: project,
	})
	if err != nil {
		return nil, fmt.Errorf("ccpahttp: marshal FetchAvailableModels request: %w", err)
	}

	endpoint, err := t.endpointURL(callCtx, "fetchAvailableModels", nil)
	if err != nil {
		return nil, err
	}

	httpReq, err := t.newPostRequest(callCtx, endpoint, transports.CallMetadata{Project: project}, body)
	if err != nil {
		return nil, normalizeCallError(ctx, callCtx, t.catalogFetchTimeout, err)
	}

	client, err := t.clientForCall(callCtx)
	if err != nil {
		return nil, normalizeCallError(ctx, callCtx, t.catalogFetchTimeout, err)
	}

	resp, err := client.Do(httpReq)
	if err != nil {
		return nil, normalizeCallError(ctx, callCtx, t.catalogFetchTimeout, fmt.Errorf("FetchAvailableModels failed: %w", err))
	}
	// Folded defer wrapper (*Transport).FetchAvailableModels.deferwrap1 @0x14257ac80 (pclntab_size=64).
	defer resp.Body.Close()

	respBody, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, normalizeCallError(ctx, callCtx, t.catalogFetchTimeout, fmt.Errorf("FetchAvailableModels failed: %w", err))
	}

	if !httpStatusOK(resp.StatusCode) {
		return nil, normalizeHTTPError(httpErrorFromResponse(resp, respBody), false)
	}

	out := &v1internalpb.FetchAvailableModelsResponse{}
	if err := (protojson.UnmarshalOptions{DiscardUnknown: true}).Unmarshal(respBody, out); err != nil {
		return nil, fmt.Errorf("ccpahttp: unmarshal FetchAvailableModels response: %w", err)
	}
	return out, nil
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.(*Transport).ClassifyTransportError @0x142578da0 pclntab_size=384 conf=high
func (t *Transport) ClassifyTransportError(err error) transports.ClassifyErrorResult {
	if err == nil {
		return transports.ClassifyErrorResult{}
	}
	evalMode := t != nil && t.evalMode
	res := classifyAPIErrorStrictMidStream(err, evalMode)
	if userErrorNumber := extractUserErrorNumber(err); userErrorNumber != "" {
		res.UserErrorNumber = userErrorNumber
	}
	return res
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.(*Transport).resolveProject @0x142578f20 pclntab_size=160 conf=high
func (t *Transport) resolveProject(ctx context.Context, override string) (string, error) {
	if override != "" {
		return override, nil
	}
	if t.projectFunc != nil {
		return t.projectFunc(ctx)
	}
	return t.project, nil
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.(*Transport).prepareEnvelope @0x142578fc0 pclntab_size=448 conf=high
func (t *Transport) prepareEnvelope(
	ctx context.Context,
	meta transports.CallMetadata,
	req *v1internalpb.GenerateContentRequest,
) (*v1internalpb.GenerateContentRequest, transports.CallMetadata, error) {
	project, err := t.resolveProject(ctx, meta.Project)
	if err != nil {
		return nil, meta, normalizeHTTPError(err, false)
	}
	meta.Project = project
	return shallowCloneAndStamp(req, project, t.userAgent, meta.Model, meta.RequestID), meta, nil
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.(*Transport).endpointURL @0x142579180 pclntab_size=1088 conf=high
func (t *Transport) endpointURL(ctx context.Context, method string, query map[string]string) (string, error) {
	base := t.baseURL
	if t.baseURLFunc != nil {
		if dynamic := strings.TrimRight(strings.TrimSpace(t.baseURLFunc(ctx)), "/"); dynamic != "" {
			base = dynamic
		}
	}
	if base == "" {
		base = defaultBaseURL
	}

	rawURL := fmt.Sprintf("%s/%s:%s", base, apiVersion, method)
	if len(query) == 0 {
		return rawURL, nil
	}

	u, err := url.Parse(rawURL)
	if err != nil {
		return "", fmt.Errorf("ccpahttp: invalid endpoint URL %q: %w", rawURL, err)
	}
	q := u.Query()
	for k, v := range query {
		q.Set(k, v)
	}
	u.RawQuery = q.Encode()
	return u.String(), nil
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.(*Transport).newPostRequest @0x1425795c0 pclntab_size=2080 conf=high
func (t *Transport) newPostRequest(
	ctx context.Context,
	endpoint string,
	meta transports.CallMetadata,
	body []byte,
) (*http.Request, error) {
	reqCtx := transports.WithContext(ctx, meta)
	httpReq, err := http.NewRequestWithContext(reqCtx, http.MethodPost, endpoint, bytes.NewReader(body))
	if err != nil {
		return nil, fmt.Errorf("ccpahttp: build HTTP request: %w", err)
	}

	httpReq.Header.Set("Content-Type", "application/json")
	if t.userAgent != "" {
		httpReq.Header.Set("User-Agent", t.userAgent)
	}
	for k, vals := range t.headers {
		httpReq.Header.Del(k)
		for _, v := range vals {
			httpReq.Header.Add(k, v)
		}
	}
	for k, v := range meta.Headers {
		httpReq.Header.Set(k, v)
	}
	if t.setHeaders != nil {
		if err := t.setHeaders(reqCtx, httpReq); err != nil {
			return nil, normalizeHTTPError(err, false)
		}
	}
	return httpReq, nil
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.(*Transport).clientForCall @0x142579de0 pclntab_size=192 conf=high
func (t *Transport) clientForCall(ctx context.Context) (*http.Client, error) {
	if t.httpClientFunc != nil {
		client, err := t.httpClientFunc(ctx)
		if err != nil {
			return nil, err
		}
		if client == nil {
			return nil, errors.New("ccpahttp: HTTPClientFunc returned nil *http.Client")
		}
		return client, nil
	}
	return t.httpClient, nil
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.isInternalTimeoutCause @0x142579ea0 pclntab_size=160 conf=high
func isInternalTimeoutCause(err error) bool {
	return errors.Is(err, context.DeadlineExceeded) ||
		errors.Is(err, context.Canceled) ||
		errors.Is(err, io.ErrUnexpectedEOF)
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.normalizeCallError @0x142579f40 pclntab_size=608 conf=high
func normalizeCallError(parentCtx, callCtx context.Context, timeout time.Duration, err error) error {
	if err == nil {
		return nil
	}
	if parentCtx.Err() == nil && errors.Is(callCtx.Err(), context.DeadlineExceeded) && isInternalTimeoutCause(err) {
		return &transports.TransportError{
			Code:  codes.DeadlineExceeded,
			Cause: fmt.Errorf("%v (timed out after %v)", err, timeout),
		}
	}
	return normalizeHTTPError(err, false)
}

// orig: google3/third_party/jetski/model_api/transports/ccpahttp/ccpahttp.normalizeHTTPError @0x14257a1a0 pclntab_size=1728 conf=high
func normalizeHTTPError(err error, midStream bool) error {
	if err == nil {
		return nil
	}
	var existing *transports.TransportError
	if errors.As(err, &existing) && existing != nil {
		if midStream && !transports.IsMidStreamError(err) {
			return transports.MarkMidStream(err)
		}
		return err
	}

	var httpErr *utils.HTTPError
	if errors.As(err, &httpErr) && httpErr != nil {
		te := &transports.TransportError{
			HTTPStatus:  httpErr.StatusCode,
			IsMidStream: midStream || httpErr.IsMidStream,
			Cause:       err,
		}
		if st := httpErrorGRPCStatus(httpErr); st != nil && st.Code() != codes.Unknown {
			te.Code = st.Code()
		}
		if rpcStatus := rpcStatusFromBody(httpErr.Body); rpcStatus != nil {
			te.Message = rpcStatus.GetMessage()
			for _, detail := range rpcStatus.GetDetails() {
				if detail == nil {
					continue
				}
				switch detail.GetTypeUrl() {
				case "type.googleapis.com/google.rpc.ErrorInfo":
					if te.ErrorInfo == nil {
						var info errdetails.ErrorInfo
						if err := detail.UnmarshalTo(&info); err == nil {
							te.ErrorInfo = &info
						}
					}
				case "type.googleapis.com/google.rpc.RetryInfo":
					if te.RetryInfo == nil {
						var retry errdetails.RetryInfo
						if err := detail.UnmarshalTo(&retry); err == nil {
							te.RetryInfo = &retry
						}
					}
				}
			}
		}
		if te.RetryInfo == nil {
			if delay, ok := extractRetryDelayFromError(err); ok {
				te.RetryInfo = &errdetails.RetryInfo{
					RetryDelay: durationpb.New(delay),
				}
			}
		}
		return te
	}

	code := codes.Unknown
	switch {
	case errors.Is(err, context.Canceled):
		code = codes.Canceled
	case errors.Is(err, context.DeadlineExceeded):
		code = codes.DeadlineExceeded
	default:
		if st, ok := status.FromError(err); ok {
			code = st.Code()
		}
	}
	return &transports.TransportError{
		Code:        code,
		IsMidStream: midStream,
		Cause:       err,
	}
}

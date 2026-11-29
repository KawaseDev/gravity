// Package modelapiccpa restores google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.
//
// Original source files in pclntab:
//   - third_party/jetski/language_server/modelapiccpa/client.go
//   - third_party/jetski/language_server/modelapiccpa/experiments.go
//   - third_party/jetski/language_server/modelapiccpa/keepalive.go
package modelapiccpa

import (
	"context"
	"errors"
	"net/http"
	"strings"
	"time"

	"connectrpc.com/connect"
	"google.golang.org/genproto/googleapis/rpc/errdetails"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"

	"lsrestored/cortex/utils"
	"lsrestored/experiments"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	"lsrestored/go_utils/neterr"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/code_assist_client/codeassistclient"
	"lsrestored/model_api/transports"
	"lsrestored/modelapiinterface"
)

// GenerateStreamRequest aliases codeassistclient.GenerateStreamRequest directly (RTTI @0x14a8a0988, size=152).
type GenerateStreamRequest = codeassistclient.GenerateStreamRequest

var _ CodeAssistBackend = (*codeassistclient.CodeAssistClient)(nil)

// codeAssistBackend abstracts the exact *codeassistclient.CodeAssistClient
// methods invoked by modelapiccpa (verified from RTTI @0x149313df0 and calls
// in NewModelAPIClient, Generate, and the 8 delegation methods).
// Embeds experiments.MendelClient because NewModelAPIClient passes the backend
// directly to newLazyMendelResolver (itab @0x14aa30b70).
type codeAssistBackend interface {
	experiments.MendelClient
	GenerateStream(ctx context.Context, req *GenerateStreamRequest) (modelapiinterface.ModelResponseStream, error)
	GetImageGeneration(ctx context.Context, req *modelapiinterface.ImageGenerationRequest) (*modelapiinterface.ImageGenerationResponse, error)
	GetVideoSummarization(ctx context.Context, req *modelapiinterface.VideoSummarizationRequest) (*modelapiinterface.VideoSummarizationResponse, error)
	GetWebSearchResults(ctx context.Context, req *modelapiinterface.WebSearchRequest) (*modelapiinterface.WebSearchResponse, error)
	AnalyzeVideo(ctx context.Context, req *modelapiinterface.VideoUnderstandingRequest) (*modelapiinterface.VideoUnderstandingResponse, error)
	GetModelInfos(ctx context.Context) ([]*commonpb.ModelInfo, error)
	GetCascadeModelConfigData(ctx context.Context) (*commonpb.CascadeModelConfigData, error)
	GetDeprecatedModelReroute(ctx context.Context, model commonpb.Model) (commonpb.Model, error)
	GetCommitMessageModelEnum(ctx context.Context) (commonpb.Model, error)
}

// CodeAssistBackend is the exported alias of codeAssistBackend so external
// wiring (e.g. language_server/setUpClients) and tests can reference it cleanly.
type CodeAssistBackend = codeAssistBackend

// Sibling-package hooks for helpers in packages not yet restored under ls-src:
//   - ReportErrorFn: google3/third_party/jetski/go_utils/errorreport/errorreport.ReportError @0x140b6d360
//   - ClassifyAPIErrorFn: google3/third_party/jetski/cortex/utils/utils.isRetryableAPIError @0x1419d05e0
//   - GeneratorErrorToDetailsFn: google3/third_party/jetski/cortex/utils/utils.GeneratorErrorToDetails @0x1419cba00
var (
	ReportErrorFn = func(err error) {
		if err == nil || errors.Is(err, context.Canceled) {
			return
		}
		log.Error(err)
	}

	ClassifyAPIErrorFn = defaultClassifyAPIError

	GeneratorErrorToDetailsFn = defaultGeneratorErrorToDetails
)

const (
	defaultMaxRetryDelay       = 4 * time.Minute
	defaultMidStreamMessage    = "The stream was interrupted. Please continue the task you were working on."
	defaultDeadlineExceededMsg = "Shorten your output to avoid hitting the context deadline timeout again. If you've failed multiple times, generate an even shorter output."
	defaultResourceExhausted   = "The model API is currently overloaded and may experience intermittent errors."
	defaultInternalErrorMsg    = "The model encountered an internal error."
	defaultUnavailableMsg      = "The model is currently unreachable."
	defaultTransientBackendMsg = "The model backend had a brief, transient interruption and is retrying automatically. Continue exactly where you left off; do not mention this interruption in your response."
)

// defaultClassifyAPIError provides an offline local mirror of the core paths of
// google3/third_party/jetski/cortex/utils/utils.isRetryableAPIError (@0x1419d05e0),
// delegating to lsrestored/model_api/transports and lsrestored/go_utils/neterr.
func defaultClassifyAPIError(err error, evalMode, strictMidStream bool) modelapiinterface.ClassifyErrorResult {
	if err == nil || errors.Is(err, context.Canceled) || neterr.IsTLSCertError(err) {
		return modelapiinterface.ClassifyErrorResult{}
	}

	isMidStream := isMidStreamError(err)

	// Hard quota / billing / spend-cap / validation rejections are never retryable.
	if hasAnyErrorInfoReason(err, func(reason string) bool {
		return transports.IsHardBillingOrSpendCapReason(reason) ||
			reason == "QUOTA_EXHAUSTED" ||
			reason == "VALIDATION_REQUIRED"
	}) || transports.IsGeminiAPIHardQuotaError(err) || transports.HasTransportHardQuotaStatus(err) {
		return modelapiinterface.ClassifyErrorResult{}
	}

	var httpErr *utils.HTTPError
	if errors.As(err, &httpErr) && httpErr != nil && transports.IsHardQuotaStatus(httpErr.StatusCode, err.Error()) {
		return modelapiinterface.ClassifyErrorResult{}
	}

	// MODEL_CAPACITY_EXHAUSTED obeys transports.CapacityRetryPolicy (implemented by *ModelAwareError)
	// or mid-stream interruption (verified in utils.isRetryableAPIError @0x1419d1420..0x1419d162b).
	if hasAnyErrorInfoReason(err, func(r string) bool { return r == "MODEL_CAPACITY_EXHAUSTED" }) {
		var policy transports.CapacityRetryPolicy
		allowRetry := errors.As(err, &policy) && policy != nil && policy.ShouldRetryModelCapacityExhausted()
		if !allowRetry && !isMidStream {
			return modelapiinterface.ClassifyErrorResult{}
		}
		res := modelapiinterface.ClassifyErrorResult{IsRetryable: true}
		if isMidStream {
			res.ModelGuidanceMessage = defaultMidStreamMessage
		}
		return applyDefaultRetryDelay(err, res)
	}

	// TransportError classification via restored transports.ClassifyTransportStatus.
	if res, handled := transports.ClassifyTransportStatus(err, evalMode, strictMidStream, isMidStream); handled {
		return modelapiinterface.ClassifyErrorResult{
			IsRetryable:          res.IsRetryable,
			ModelGuidanceMessage: res.ModelGuidanceMessage,
			MinimumSleepDuration: res.MinimumSleepDuration,
			UserErrorNumber:      res.UserErrorNumber,
		}
	}

	// Incomplete envelope unexpected EOF.
	if transports.IsIncompleteEnvelopeUnexpectedEOF(err) {
		return modelapiinterface.ClassifyErrorResult{
			IsRetryable:          true,
			ModelGuidanceMessage: defaultUnavailableMsg,
		}
	}

	// Context deadline exceeded.
	if errors.Is(err, context.DeadlineExceeded) {
		if isMidStream {
			return applyDefaultRetryDelay(err, modelapiinterface.ClassifyErrorResult{
				IsRetryable:          true,
				ModelGuidanceMessage: defaultMidStreamMessage,
			})
		}
		return modelapiinterface.ClassifyErrorResult{
			IsRetryable:          true,
			ModelGuidanceMessage: defaultDeadlineExceededMsg,
		}
	}

	// *utils.HTTPError fallback.
	if httpErr != nil {
		if isMidStream && !strictMidStream {
			switch httpErr.StatusCode {
			case http.StatusRequestTimeout, http.StatusTooManyRequests, http.StatusInternalServerError,
				http.StatusBadGateway, http.StatusServiceUnavailable, http.StatusGatewayTimeout:
				return applyDefaultRetryDelay(err, modelapiinterface.ClassifyErrorResult{
					IsRetryable:          true,
					ModelGuidanceMessage: defaultMidStreamMessage,
				})
			}
		}
		msg, retryable := transports.HTTPStatusCodeToMessageAndRetryable(httpErr.StatusCode)
		if !retryable {
			return modelapiinterface.ClassifyErrorResult{}
		}
		return applyDefaultRetryDelay(err, modelapiinterface.ClassifyErrorResult{
			IsRetryable:          true,
			ModelGuidanceMessage: msg,
		})
	}

	// gRPC status fallback.
	if st, ok := status.FromError(err); ok && st.Code() != codes.OK && st.Code() != codes.Unknown {
		msg, retryable := transports.ErrorCodeToMessageAndRetryable(st.Code(), evalMode)
		if !retryable {
			return modelapiinterface.ClassifyErrorResult{}
		}
		return applyDefaultRetryDelay(err, modelapiinterface.ClassifyErrorResult{
			IsRetryable:          true,
			ModelGuidanceMessage: msg,
		})
	}

	// Transient network / plain-text 502 errors.
	if neterr.IsNetworkError(err) || transports.IsPlainText502Error(err) {
		if isMidStream {
			return applyDefaultRetryDelay(err, modelapiinterface.ClassifyErrorResult{
				IsRetryable:          true,
				ModelGuidanceMessage: defaultMidStreamMessage,
			})
		}
		return modelapiinterface.ClassifyErrorResult{
			IsRetryable:          true,
			ModelGuidanceMessage: defaultUnavailableMsg,
		}
	}

	return modelapiinterface.ClassifyErrorResult{}
}

func isMidStreamError(err error) bool {
	if transports.IsMidStreamError(err) {
		return true
	}
	var httpErr *utils.HTTPError
	if errors.As(err, &httpErr) && httpErr != nil && httpErr.IsMidStream {
		return true
	}
	return false
}

func applyDefaultRetryDelay(err error, res modelapiinterface.ClassifyErrorResult) modelapiinterface.ClassifyErrorResult {
	delay, ok := transports.ExtractRetryDelay(err)
	if !ok {
		return res
	}
	if delay > defaultMaxRetryDelay {
		return modelapiinterface.ClassifyErrorResult{}
	}
	if delay > res.MinimumSleepDuration {
		res.MinimumSleepDuration = delay
	}
	return res
}

func hasAnyErrorInfoReason(err error, match func(string) bool) bool {
	if err == nil {
		return false
	}
	if st, ok := status.FromError(err); ok {
		for _, d := range st.Details() {
			if ei, ok := d.(*errdetails.ErrorInfo); ok && match(ei.GetReason()) {
				return true
			}
		}
	}
	if te, ok := transports.AsTransportError(err); ok {
		for cur := te; cur != nil; {
			if cur.ErrorInfo != nil && match(cur.ErrorInfo.GetReason()) {
				return true
			}
			cur, _ = transports.AsTransportError(cur.Cause)
		}
	}
	var cErr *connect.Error
	if errors.As(err, &cErr) && cErr != nil {
		for _, d := range cErr.Details() {
			if lastSegment(d.Type()) == "google.rpc.ErrorInfo" {
				if val, err := d.Value(); err == nil {
					if ei, ok := val.(*errdetails.ErrorInfo); ok && match(ei.GetReason()) {
						return true
					}
				}
			}
		}
	}
	return false
}

// defaultGeneratorErrorToDetails mirrors the UserErrorNumber extraction path of
// google3/third_party/jetski/cortex/utils/utils.GeneratorErrorToDetails (@0x1419cba00)
// and utils.extractErrorNumberFromError (@0x1419cb500).
func defaultGeneratorErrorToDetails(err error) *cortexpb.CortexErrorDetails {
	if err == nil {
		return nil
	}
	return &cortexpb.CortexErrorDetails{
		FullError:       err.Error(),
		UserErrorNumber: extractErrorNumberFromError(err),
	}
}

func extractErrorNumberFromError(err error) string {
	if err == nil {
		return ""
	}
	var cErr *connect.Error
	if errors.As(err, &cErr) && cErr != nil {
		for _, d := range cErr.Details() {
			if lastSegment(d.Type()) != "google.rpc.ErrorInfo" {
				continue
			}
			val, vErr := d.Value()
			if vErr != nil {
				continue
			}
			if ei, ok := val.(*errdetails.ErrorInfo); ok {
				if num, ok := ei.GetMetadata()["error_number"]; ok {
					return num
				}
			}
		}
	}
	if st, ok := status.FromError(err); ok {
		for _, d := range st.Details() {
			if ei, ok := d.(*errdetails.ErrorInfo); ok {
				if num, ok := ei.GetMetadata()["error_number"]; ok {
					return num
				}
			}
		}
	}
	if te, ok := transports.AsTransportError(err); ok {
		for cur := te; cur != nil; {
			if cur.ErrorInfo != nil {
				if num, ok := cur.ErrorInfo.GetMetadata()["error_number"]; ok && num != "" {
					return num
				}
			}
			cur, _ = transports.AsTransportError(cur.Cause)
		}
	}
	return ""
}

func lastSegment(typeURL string) string {
	if idx := strings.LastIndexByte(typeURL, '/'); idx >= 0 {
		return typeURL[idx+1:]
	}
	return typeURL
}

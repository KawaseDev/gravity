// Package videounderstanding provides request validation, CCPA request construction,
// video-capable model selection, stream text collection, and error-driven fallback
// orchestration for video understanding calls.
//
// Original source file in pclntab:
//   - google3/third_party/jetski/model_api/common/videounderstanding/videounderstanding.go
package videounderstanding

import (
	"context"
	"errors"
	"fmt"
	"maps"
	"slices"
	"strings"
	"time"

	"google.golang.org/genproto/googleapis/rpc/errdetails"
	"google.golang.org/grpc/codes"
	grpcstatus "google.golang.org/grpc/status"
	"google.golang.org/protobuf/proto"
	"google.golang.org/protobuf/types/known/durationpb"

	contentpb "lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	aiplatformpredpb "lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/model_api/transports"
	"lsrestored/modelapiinterface"
)

// UNCERTAIN(constant identifier names are compile-time inlined and absent from stripped symbols; exact string/numeric values verified from .rdata and instruction immediates)
const (
	defaultVideoMIMEType    = "video/mp4"           // .rdata @0x14400ba80 len 9
	ccpaVideoRequestType    = "video_summarization" // .rdata @0x1440e6b42 len 19
	maxVideoModelCandidates = 3                     // SelectVideoModelIDsFiltered cap & limit
)

// Candidate describes a candidate video-capable model for fallback execution.
// Exact layout from binary RTTI (@0x14a161b90, size=24, align=8).
type Candidate struct {
	ID              string // +0x00
	SupportsAgentic bool   // +0x10
}

// CCPARequestParams holds the inputs for constructing a CCPA v1internal
// GenerateContentRequest for video understanding.
//
// UNCERTAIN(struct and field identifier names are absent from binary RTTI because this struct is only passed by value and never boxed; exact 160-byte layout, field offsets +0x00..+0x99, types, and caller/callee mappings are verified 100% from NewCCPARequest and codeassistclient.(*CodeAssistClient).streamVideoUnderstanding)
type CCPARequestParams struct {
	Project        string         // +0x00
	RequestID      string         // +0x10
	Model          string         // +0x20
	UserAgent      string         // +0x30
	VideoURI       string         // +0x40
	MIMEType       string         // +0x50
	SystemPrompt   string         // +0x60
	Prompt         string         // +0x70
	StartOffset    *time.Duration // +0x80
	EndOffset      *time.Duration // +0x88
	FPS            *float64       // +0x90
	Agentic        bool           // +0x98
	HighResolution bool           // +0x99
}

// inspectedError holds normalized classification fields extracted from an error.
//
// UNCERTAIN(unexported struct and field identifier names are absent from stripped symbols; exact 48-byte layout and register packing verified from inspectError, isAccountWideDenial, isHardQuotaError, ShouldFallbackFromAgentic, and ShouldTryFallbackModel)
type inspectedError struct {
	code         codes.Code // +0x00
	reason       string     // +0x08
	isMidStream  bool       // +0x18
	isHardQuota  bool       // +0x19
	lowerMessage string     // +0x20
}

// orig: google3/third_party/jetski/model_api/common/videounderstanding/videounderstanding.ValidateRequest @0x142560de0 pclntab_size=384 conf=high
func ValidateRequest(req *modelapiinterface.VideoUnderstandingRequest) (string, error) {
	if req == nil {
		return "", errors.New("video understanding request is nil")
	}
	if strings.TrimSpace(req.VideoURI) == "" {
		return "", errors.New("video understanding request has empty video URI")
	}
	if strings.TrimSpace(req.Prompt) == "" {
		return "", errors.New("video understanding request has empty prompt")
	}
	if err := modelapiinterface.ValidateVideoClipAndFPS(req.StartOffset, req.EndOffset, req.FPS); err != nil {
		return "", err
	}
	mimeType := strings.TrimSpace(req.MIMEType)
	if mimeType == "" {
		mimeType = defaultVideoMIMEType
	}
	return mimeType, nil
}

// orig: google3/third_party/jetski/model_api/common/videounderstanding/videounderstanding.NewCCPARequest @0x142560f60 pclntab_size=2496 conf=high
func NewCCPARequest(params CCPARequestParams) (*v1internalpb.GenerateContentRequest, bool, error) {
	videoURI := strings.TrimSpace(params.VideoURI)
	if videoURI == "" {
		return nil, false, errors.New("video URI cannot be empty")
	}
	prompt := strings.TrimSpace(params.Prompt)
	if prompt == "" {
		return nil, false, errors.New("video prompt cannot be empty")
	}
	if err := modelapiinterface.ValidateVideoClipAndFPS(params.StartOffset, params.EndOffset, params.FPS); err != nil {
		return nil, false, err
	}
	mimeType := strings.TrimSpace(params.MIMEType)
	if mimeType == "" {
		mimeType = defaultVideoMIMEType
	}

	hasVideoMetadata := params.StartOffset != nil || params.EndOffset != nil || params.FPS != nil
	useAgentic := params.Agentic && !hasVideoMetadata

	videoPart := &contentpb.Part{
		Data: &contentpb.Part_FileData{
			FileData: &contentpb.FileData{
				MimeType: mimeType,
				FileUri:  videoURI,
			},
		},
	}

	if useAgentic {
		videoPart.MediaProcessing = contentpb.Part_AGENTIC
	} else {
		if hasVideoMetadata {
			videoMeta := &contentpb.VideoMetadata{}
			if params.StartOffset != nil {
				videoMeta.StartOffset = durationpb.New(*params.StartOffset)
			}
			if params.EndOffset != nil {
				videoMeta.EndOffset = durationpb.New(*params.EndOffset)
			}
			if params.FPS != nil {
				videoMeta.Fps = *params.FPS
			}
			videoPart.Metadata = &contentpb.Part_VideoMetadata{
				VideoMetadata: videoMeta,
			}
		}
		if params.HighResolution {
			videoPart.MediaResolution = &contentpb.Part_MediaResolution{
				Value: &contentpb.Part_MediaResolution_Level_{
					Level: contentpb.Part_MediaResolution_MEDIA_RESOLUTION_HIGH,
				},
			}
		}
	}

	innerReq := &aiplatformpredpb.GenerateContentRequest{
		Contents: []*contentpb.Content{
			{
				Role: "user",
				Parts: []*contentpb.Part{
					videoPart,
					{
						Data: &contentpb.Part_Text{
							Text: prompt,
						},
					},
				},
			},
		},
		GenerationConfig: &contentpb.GenerationConfig{
			CandidateCount: proto.Int32(1),
		},
	}

	if systemPrompt := strings.TrimSpace(params.SystemPrompt); systemPrompt != "" {
		innerReq.SystemInstruction = &contentpb.Content{
			Role: "user",
			Parts: []*contentpb.Part{
				{
					Data: &contentpb.Part_Text{
						Text: systemPrompt,
					},
				},
			},
		}
	}

	req := &v1internalpb.GenerateContentRequest{
		Project:     params.Project,
		RequestId:   params.RequestID,
		Model:       params.Model,
		UserAgent:   params.UserAgent,
		RequestType: ccpaVideoRequestType,
		Request:     innerReq,
	}
	return req, useAgentic, nil
}

// orig: google3/third_party/jetski/model_api/common/videounderstanding/videounderstanding.ResolvePreferredModelID @0x142561920 pclntab_size=640 conf=high
func ResolvePreferredModelID(
	resp *v1internalpb.FetchAvailableModelsResponse,
	preferredModel commonpb.Model,
	mimeType string,
	filter func(string, *v1internalpb.ModelDetails) bool,
) string {
	if preferredModel == commonpb.Model_MODEL_UNSPECIFIED {
		return ""
	}
	if strings.TrimSpace(mimeType) == "" {
		mimeType = defaultVideoMIMEType
	}
	var best string
	for id, details := range resp.GetModels() {
		if details == nil || details.Model != preferredModel || !IsVideoModelDetails(id, details, mimeType) {
			continue
		}
		if filter != nil && !filter(id, details) {
			continue
		}
		if best == "" || id < best {
			best = id
		}
	}
	return best
}

// orig: google3/third_party/jetski/model_api/common/videounderstanding/videounderstanding.isDisabledModel @0x142561ba0 pclntab_size=160 conf=high
func isDisabledModel(modelID string, details *v1internalpb.ModelDetails) bool {
	if details == nil || modelID == "" || details.Disabled {
		return true
	}
	return strings.HasSuffix(strings.ToLower(modelID), "-disabled")
}

// orig: google3/third_party/jetski/model_api/common/videounderstanding/videounderstanding.IsVideoModelDetails @0x142561c40 pclntab_size=480 conf=high
func IsVideoModelDetails(modelID string, details *v1internalpb.ModelDetails, mimeType string) bool {
	if isDisabledModel(modelID, details) {
		return false
	}
	provider := details.GetApiProvider()
	if provider != commonpb.APIProvider_API_PROVIDER_GOOGLE_VERTEX &&
		provider != commonpb.APIProvider_API_PROVIDER_GOOGLE_GEMINI {
		return false
	}
	normalized := strings.ToLower(strings.TrimSpace(mimeType))
	if normalized == "" {
		normalized = defaultVideoMIMEType
	}
	baseType, _, _ := strings.Cut(normalized, ";")
	baseType = strings.TrimSpace(baseType)
	if baseType == "" || baseType == "application/octet-stream" {
		return false
	}
	if supported := details.GetSupportedMimeTypes(); len(supported) > 0 && mimeMapMatches(supported, normalized, baseType) {
		return true
	}
	return details.GetSupportsVideo() && strings.HasPrefix(baseType, "video/")
}

// orig: google3/third_party/jetski/model_api/common/videounderstanding/videounderstanding.mimeMapMatches @0x142561e20 pclntab_size=736 conf=high
func mimeMapMatches(supported map[string]bool, normalized, baseType string) bool {
	if supported["*/*"] || supported[normalized] || supported[baseType] {
		return true
	}
	var wildcard string
	if prefix, _, ok := strings.Cut(baseType, "/"); ok {
		wildcard = prefix + "/*"
		if supported[wildcard] {
			return true
		}
	}
	for rawKey, allowed := range supported {
		if !allowed {
			continue
		}
		key := strings.ToLower(strings.TrimSpace(rawKey))
		if key == "*/*" || key == normalized || key == baseType {
			return true
		}
		if wildcard != "" && key == wildcard {
			return true
		}
	}
	return false
}

// orig: google3/third_party/jetski/model_api/common/videounderstanding/videounderstanding.SelectVideoModelIDsFiltered @0x142562100 pclntab_size=1984 conf=high
func SelectVideoModelIDsFiltered(
	resp *v1internalpb.FetchAvailableModelsResponse,
	preferredModelID string,
	mimeType string,
	filter func(string, *v1internalpb.ModelDetails) bool,
) []string {
	models := resp.GetModels()
	if len(models) == 0 {
		return nil
	}
	if strings.TrimSpace(mimeType) == "" {
		mimeType = defaultVideoMIMEType
	}

	seenIDs := make(map[string]bool)
	seenFamilies := make(map[string]bool)
	selected := make([]string, 0, maxVideoModelCandidates)

	// Folded compiler artifact:
	// orig: google3/third_party/jetski/model_api/common/videounderstanding/videounderstanding.SelectVideoModelIDsFiltered.func1 @0x142564900 pclntab_size=640 conf=high
	add := func(id string) {
		if id == "" || seenIDs[id] || len(selected) >= maxVideoModelCandidates {
			return
		}
		details := models[id]
		if !IsVideoModelDetails(id, details, mimeType) {
			return
		}
		if filter != nil && !filter(id, details) {
			return
		}
		family := modelFamilyKey(id)
		if seenFamilies[family] {
			return
		}
		seenIDs[id] = true
		seenFamilies[family] = true
		selected = append(selected, id)
	}

	add(preferredModelID)

	tiered := resp.GetTieredModelIds()
	for _, id := range tiered.GetFlash() {
		add(id)
	}
	for _, id := range tiered.GetFlashLite() {
		add(id)
	}
	for _, id := range resp.GetWebSearchModelIds() {
		add(id)
	}

	var sortModelIDs []string
	for _, sort := range resp.GetAgentModelSorts() {
		for _, group := range sort.GetGroups() {
			sortModelIDs = append(sortModelIDs, group.GetModelIds()...)
		}
	}
	for _, id := range sortModelIDs {
		if strings.Contains(strings.ToLower(id), "flash") {
			add(id)
		}
	}
	for _, id := range sortModelIDs {
		add(id)
	}

	if len(selected) < maxVideoModelCandidates {
		allIDs := slices.Sorted(maps.Keys(models))
		for _, id := range allIDs {
			if strings.Contains(strings.ToLower(id), "flash") {
				add(id)
			}
		}
		for _, id := range allIDs {
			add(id)
		}
	}

	return selected
}

// orig: google3/third_party/jetski/model_api/common/videounderstanding/videounderstanding.modelFamilyKey @0x1425628c0 pclntab_size=480 conf=high
func modelFamilyKey(modelID string) string {
	key := strings.ToLower(strings.TrimSpace(modelID))
	suffixes := []string{
		"-thinking",
		"-extra-low",
		"-minimal",
		"-low",
		"-medium",
		"-xhigh",
		"-high",
		"-max",
	}
	for {
		stripped := false
		for _, suffix := range suffixes {
			if trimmed, ok := strings.CutSuffix(key, suffix); ok && trimmed != "" {
				key = trimmed
				stripped = true
				break
			}
		}
		if !stripped {
			return key
		}
	}
}

// orig: google3/third_party/jetski/model_api/common/videounderstanding/videounderstanding.inspectError @0x142562aa0 pclntab_size=736 conf=high
func inspectError(err error) inspectedError {
	info := inspectedError{
		isHardQuota:  transports.HasTransportHardQuotaStatus(err) || transports.IsGeminiAPIHardQuotaError(err),
		lowerMessage: strings.ToLower(err.Error()),
	}
	if te, ok := transports.AsTransportError(err); ok {
		info.code = te.CanonicalCode()
		info.isMidStream = te.IsMidStreamError()
		info.reason = strings.ToUpper(strings.TrimSpace(te.ErrorInfoReason()))
	}
	if st, ok := grpcstatus.FromError(err); ok {
		if (info.code == codes.OK || info.code == codes.Unknown) && st.Code() != codes.OK && st.Code() != codes.Unknown {
			info.code = st.Code()
		}
		if info.reason == "" {
			for _, detail := range st.Details() {
				if ei, ok := detail.(*errdetails.ErrorInfo); ok && ei.GetReason() != "" {
					info.reason = strings.ToUpper(strings.TrimSpace(ei.GetReason()))
					break
				}
			}
		}
	}
	return info
}

// orig: google3/third_party/jetski/model_api/common/videounderstanding/videounderstanding.isMediaSpecificError @0x142562d80 pclntab_size=352 conf=high
func isMediaSpecificError(lowerMessage string) bool {
	markers := []string{
		"private video",
		"video is private",
		"video is unavailable",
		"video not found",
		"video has been removed",
		"cannot access video",
		"permission denied to access video",
		"drm",
	}
	for _, marker := range markers {
		if strings.Contains(lowerMessage, marker) {
			return true
		}
	}
	return false
}

// orig: google3/third_party/jetski/model_api/common/videounderstanding/videounderstanding.isAgenticUnsupportedMessage @0x142562ee0 pclntab_size=288 conf=high
func isAgenticUnsupportedMessage(lowerMessage string) bool {
	markers := []string{
		"media_processing",
		"mediaprocessing",
		"agentic",
		"video_understanding",
		"load_video",
	}
	for _, marker := range markers {
		if strings.Contains(lowerMessage, marker) {
			return true
		}
	}
	return false
}

// orig: google3/third_party/jetski/model_api/common/videounderstanding/videounderstanding.isAccountWideDenial @0x142563000 pclntab_size=992 conf=high
func isAccountWideDenial(info inspectedError) bool {
	if transports.IsHardBillingOrSpendCapReason(info.reason) {
		return true
	}
	switch info.reason {
	case "BILLING_DISABLED",
		"CONSUMER_INVALID",
		"SERVICE_DISABLED",
		"USER_PROJECT_DENIED",
		"VALIDATION_REQUIRED",
		"ACCOUNT_STATE_INVALID",
		"LOCATION_NOT_ELIGIBLE",
		"SECURITY_POLICY_VIOLATED":
		return true
	}
	markers := []string{
		"validation_required",
		"location_not_eligible",
		"security_policy_violated",
		"service_disabled",
		"billing_disabled",
		"user_project_denied",
	}
	for _, marker := range markers {
		if strings.Contains(info.lowerMessage, marker) {
			return true
		}
	}
	return false
}

// orig: google3/third_party/jetski/model_api/common/videounderstanding/videounderstanding.isHardQuotaError @0x1425633e0 pclntab_size=672 conf=high
func isHardQuotaError(info inspectedError) bool {
	if info.reason == "MODEL_CAPACITY_EXHAUSTED" {
		return false
	}
	if info.isHardQuota || transports.IsHardBillingOrSpendCapReason(info.reason) {
		return true
	}
	if info.reason == "QUOTA_EXHAUSTED" || info.reason == "RATE_LIMIT_EXCEEDED" {
		return true
	}
	if strings.Contains(info.lowerMessage, "model_capacity_exhausted") ||
		strings.Contains(info.lowerMessage, "model capacity") {
		return false
	}
	return strings.Contains(info.lowerMessage, "quota")
}

// orig: google3/third_party/jetski/model_api/common/videounderstanding/videounderstanding.ShouldFallbackFromAgentic @0x142563680 pclntab_size=704 conf=high
func ShouldFallbackFromAgentic(err error) bool {
	if err == nil || errors.Is(err, context.Canceled) || errors.Is(err, context.DeadlineExceeded) {
		return false
	}
	info := inspectError(err)
	if info.isMidStream || isMediaSpecificError(info.lowerMessage) {
		return false
	}
	switch info.code {
	case codes.Unimplemented:
		return true
	case codes.InvalidArgument:
		return isAgenticUnsupportedMessage(info.lowerMessage)
	case codes.OK, codes.Unknown:
		if strings.Contains(info.lowerMessage, "unimplemented") ||
			strings.Contains(info.lowerMessage, "http 501") ||
			strings.Contains(info.lowerMessage, "status: 501") {
			return true
		}
		if !isAgenticUnsupportedMessage(info.lowerMessage) {
			return false
		}
		return strings.Contains(info.lowerMessage, "400") ||
			strings.Contains(info.lowerMessage, "invalid_argument") ||
			strings.Contains(info.lowerMessage, "invalid argument") ||
			strings.Contains(info.lowerMessage, "not supported") ||
			strings.Contains(info.lowerMessage, "unsupported")
	default:
		return false
	}
}

// orig: google3/third_party/jetski/model_api/common/videounderstanding/videounderstanding.ShouldTryFallbackModel @0x142563940 pclntab_size=1184 conf=high
func ShouldTryFallbackModel(err error) bool {
	if err == nil || errors.Is(err, context.Canceled) || errors.Is(err, context.DeadlineExceeded) {
		return false
	}
	info := inspectError(err)
	if info.isMidStream || info.isHardQuota || isMediaSpecificError(info.lowerMessage) {
		return false
	}
	if isAccountWideDenial(info) {
		return false
	}
	switch info.code {
	case codes.Canceled, codes.DeadlineExceeded, codes.Unauthenticated:
		return false
	case codes.Unavailable, codes.PermissionDenied:
		return true
	case codes.ResourceExhausted:
		return !isHardQuotaError(info)
	case codes.NotFound:
		return !strings.Contains(info.lowerMessage, "file not found")
	case codes.InvalidArgument:
		return strings.Contains(info.lowerMessage, "does not support") ||
			strings.Contains(info.lowerMessage, "unsupported mime") ||
			strings.Contains(info.lowerMessage, "unsupported media")
	default:
		if strings.Contains(info.lowerMessage, "unauthenticated") ||
			strings.Contains(info.lowerMessage, "http 401") ||
			strings.Contains(info.lowerMessage, "status: 401") {
			return false
		}
		if strings.Contains(info.lowerMessage, "model_capacity_exhausted") ||
			strings.Contains(info.lowerMessage, "model capacity") ||
			strings.Contains(info.lowerMessage, "503") ||
			strings.Contains(info.lowerMessage, "service unavailable") ||
			strings.Contains(info.lowerMessage, "model not found") ||
			strings.Contains(info.lowerMessage, "not_found") ||
			strings.Contains(info.lowerMessage, "does not support") ||
			strings.Contains(info.lowerMessage, "unsupported mime") {
			return true
		}
		if strings.Contains(info.lowerMessage, "resource_exhausted") ||
			strings.Contains(info.lowerMessage, "429") {
			return !isHardQuotaError(info)
		}
		return false
	}
}

// orig: google3/third_party/jetski/model_api/common/videounderstanding/videounderstanding.CollectStreamText @0x142563de0 pclntab_size=1408 conf=high
func CollectStreamText(stream modelapiinterface.ModelResponseStream) (string, error) {
	if stream == nil {
		return "", errors.New("video analysis stream is nil")
	}
	var (
		sb              strings.Builder
		lastStopReason  commonpb.StopReason
		lastStopMessage string
		sawChunk        bool
	)
	for stream.Receive() {
		chunk := stream.Msg()
		if chunk == nil {
			continue
		}
		if chunk.DeltaText != "" {
			sb.WriteString(chunk.DeltaText)
		}
		if chunk.StopReason != commonpb.StopReason_STOP_REASON_UNSPECIFIED {
			lastStopReason = chunk.StopReason
			if msg := strings.TrimSpace(chunk.StopMessage); msg != "" {
				lastStopMessage = msg
			}
		}
		sawChunk = true
	}
	if err := stream.Err(); err != nil {
		if sawChunk {
			return "", transports.MarkMidStream(err)
		}
		return "", err
	}
	if lastStopReason == commonpb.StopReason_STOP_REASON_CONTENT_FILTER {
		if lastStopMessage != "" {
			return "", fmt.Errorf("video analysis blocked by content filter: %s", lastStopMessage)
		}
		return "", errors.New("video analysis blocked by content filter")
	}
	if lastStopReason == commonpb.StopReason_STOP_REASON_ERROR {
		if lastStopMessage != "" {
			return "", fmt.Errorf("video analysis terminated with model error: %s", lastStopMessage)
		}
		return "", errors.New("video analysis terminated with model error")
	}
	text := strings.TrimSpace(sb.String())
	if text == "" {
		if lastStopMessage != "" {
			return "", fmt.Errorf("model returned an empty video analysis response (%s)", lastStopMessage)
		}
		return "", errors.New("model returned an empty video analysis response")
	}
	return text, nil
}

// orig: google3/third_party/jetski/model_api/common/videounderstanding/videounderstanding.RunWithFallback @0x142564360 pclntab_size=1440 conf=high
func RunWithFallback(
	ctx context.Context,
	candidates []Candidate,
	agenticRequested bool,
	hasVideoMetadata bool,
	allowModelFallback bool,
	invoke func(ctx context.Context, idx int, modelID string, useAgentic bool) (string, error),
) (*modelapiinterface.VideoUnderstandingResponse, error) {
	if len(candidates) == 0 {
		return nil, errors.New("no video-capable models are available")
	}
	if !allowModelFallback {
		candidates = candidates[:1]
	}

	var lastErr error
	for i, candidate := range candidates {
		useAgentic := agenticRequested && !hasVideoMetadata && candidate.SupportsAgentic
		text, err := invoke(ctx, i, candidate.ID, useAgentic)
		if err != nil && useAgentic && ShouldFallbackFromAgentic(err) {
			log.V(2).InfoContextf(ctx, "AnalyzeVideo: retrying %s in static mode after agentic error: %v", candidate.ID, err)
			text, err = invoke(ctx, i, candidate.ID, false)
		}
		if err == nil {
			return &modelapiinterface.VideoUnderstandingResponse{
				Text:      text,
				ModelUsed: candidate.ID,
			}, nil
		}
		lastErr = err
		if i+1 >= len(candidates) || !ShouldTryFallbackModel(err) {
			return nil, err
		}
		log.V(2).InfoContextf(ctx, "AnalyzeVideo: retrying fallback model after %s error: %v", candidate.ID, err)
	}
	return nil, lastErr
}

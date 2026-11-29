// Package modelapiinterface defines optional capability interfaces, request/response
// structs, wrapper-unwrapping helpers, and video/generation utilities for ModelAPI clients.
//
// Original source files in pclntab:
//   - google3/third_party/jetski/modelapiinterface/interfaces.go
//   - google3/third_party/jetski/modelapiinterface/helpers.go
package modelapiinterface

import (
	"context"
	"fmt"
	"math"
	"time"

	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
)

// Video clip validation bounds extracted from .rdata:
//   - 0x1449d03a8: 0x1a3185c50000 ns = 28800s = 8 * time.Hour
//   - 0x1449d03b0: 0x4014000000000000 = 5.0
//
// UNCERTAIN(constant identifier names are compile-time inlined and not present in stripped symbols; exact numeric values verified from .rdata)
const (
	MaxVideoOffset = 8 * time.Hour
	MaxVideoFPS    = 5.0
)

// Wrapper is implemented by ModelAPI wrappers so capability helpers can traverse
// decorator chains via unwrapAs (RTTI @0x149ee1440).
type Wrapper interface {
	Unwrap() ModelAPI
}

// ModelInfosClient provides available model metadata (RTTI @0x149ee11d0).
type ModelInfosClient interface {
	GetModelInfos(ctx context.Context) ([]*commonpb.ModelInfo, error)
}

// CascadeModelConfigClient provides Cascade model configuration data (RTTI @0x149ee1098).
type CascadeModelConfigClient interface {
	GetCascadeModelConfigData(ctx context.Context) (*commonpb.CascadeModelConfigData, error)
}

// ModelRerouteClient resolves deprecated model enums to their replacement model (RTTI @0x149ee1238).
type ModelRerouteClient interface {
	GetDeprecatedModelReroute(ctx context.Context, model commonpb.Model) (commonpb.Model, error)
}

// CommitMessageModelClient selects the model enum used for commit message generation (RTTI @0x149ee1100).
type CommitMessageModelClient interface {
	GetCommitMessageModelEnum(ctx context.Context) (commonpb.Model, error)
}

// ImageGenerationRequest describes an image generation request (RTTI @0x14a683a68, size=88).
type ImageGenerationRequest struct {
	Prompt       string
	Model        commonpb.Model
	InputMedia   []*commonpb.Media
	TrajectoryID string
	StepIndex    int32
	AspectRatio  string
}

// ImageGenerationResponse carries a generated image and model name (RTTI @0x14a150760, size=24).
type ImageGenerationResponse struct {
	GeneratedMedia *commonpb.Media
	ModelName      string
}

// ImageGenerationClient supports image generation (RTTI @0x149ee1168).
type ImageGenerationClient interface {
	GetImageGeneration(ctx context.Context, req *ImageGenerationRequest) (*ImageGenerationResponse, error)
}

// VideoSummarizationRequest carries raw video bytes for summarization (RTTI @0x14a37c088, size=48).
type VideoSummarizationRequest struct {
	VideoBytes []byte
	MIMEType   string
	ChatModel  commonpb.Model
}

// VideoSummarizationResponse carries a video summary (RTTI @0x149fb2ba8, size=16).
type VideoSummarizationResponse struct {
	Summary string
}

// VideoSummarizationClient supports video summarization (RTTI @0x149ee12a0).
type VideoSummarizationClient interface {
	GetVideoSummarization(ctx context.Context, req *VideoSummarizationRequest) (*VideoSummarizationResponse, error)
}

// VideoUnderstandingRequest describes a video analysis request (RTTI @0x14a8364d8, size=96).
type VideoUnderstandingRequest struct {
	VideoURI       string
	MIMEType       string
	SystemPrompt   string
	Prompt         string
	StartOffset    *time.Duration
	EndOffset      *time.Duration
	FPS            *float64
	Agentic        bool
	HighResolution bool
	PreferredModel commonpb.Model
}

// VideoUnderstandingResponse carries video analysis output (RTTI @0x14a1507f0, size=32).
type VideoUnderstandingResponse struct {
	Text      string
	ModelUsed string
}

// VideoUnderstandingClient supports video analysis (RTTI @0x149ee1308).
type VideoUnderstandingClient interface {
	AnalyzeVideo(ctx context.Context, req *VideoUnderstandingRequest) (*VideoUnderstandingResponse, error)
}

// WebFetchRequest describes a web URL fetch request (RTTI @0x14a150880, size=24).
type WebFetchRequest struct {
	URL       string
	LiveFetch bool
}

// WebFetchResponse carries fetched web page content (RTTI @0x149fb2c20, size=16).
type WebFetchResponse struct {
	Content string
}

// WebFetchClient supports fetching a web URL (RTTI @0x149ee1370).
type WebFetchClient interface {
	FetchWebURL(ctx context.Context, req *WebFetchRequest) (*WebFetchResponse, error)
}

// WebSearchRequest describes a web search request (RTTI @0x14a4a4008, size=48).
type WebSearchRequest struct {
	Query                   string
	Model                   commonpb.Model
	CustomModelInfoOverride *commonpb.ModelInfo
	Domain                  string
}

// WebSearchResponse carries web search results and summary (RTTI @0x14a150910, size=40).
type WebSearchResponse struct {
	Results []*commonpb.KnowledgeBaseItem
	Summary string
}

// WebSearchClient supports web search queries (RTTI @0x149ee13d8).
type WebSearchClient interface {
	GetWebSearchResults(ctx context.Context, req *WebSearchRequest) (*WebSearchResponse, error)
}

// orig: google3/third_party/jetski/modelapiinterface/modelapiinterface.ValidateVideoClipAndFPS @0x141dd08c0 pclntab_size=928 conf=high
func ValidateVideoClipAndFPS(startOffset, endOffset *time.Duration, fps *float64) error {
	if startOffset != nil {
		if *startOffset < 0 || *startOffset > MaxVideoOffset {
			return fmt.Errorf("start offset %s must be between 0s and %s", *startOffset, MaxVideoOffset)
		}
	}
	if endOffset != nil {
		if *endOffset <= 0 || *endOffset > MaxVideoOffset {
			return fmt.Errorf("end offset %s must be greater than 0s and at most %s", *endOffset, MaxVideoOffset)
		}
	}
	if startOffset != nil && endOffset != nil && *endOffset <= *startOffset {
		return fmt.Errorf("end offset (%s) must be greater than start offset (%s)", *endOffset, *startOffset)
	}
	if fps != nil {
		f := *fps
		if math.IsNaN(f) || math.IsInf(f, 0) || f <= 0 || f > MaxVideoFPS {
			return fmt.Errorf("fps must be in (0, %.1f], got %v", MaxVideoFPS, f)
		}
	}
	return nil
}

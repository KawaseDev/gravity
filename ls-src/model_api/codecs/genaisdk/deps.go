// Package genaisdk implements the Google GenAI SDK codec for Gemini API and Vertex AI backends.
//
// Original source files in pclntab:
//   - google3/third_party/jetski/model_api/codecs/genaisdk/codec.go
//   - google3/third_party/jetski/model_api/codecs/genaisdk/request.go
//   - google3/third_party/jetski/model_api/codecs/genaisdk/response.go
//   - google3/third_party/jetski/model_api/codecs/genaisdk/vertex.go
//   - google3/third_party/jetski/model_api/codecs/genaisdk/web.go
package genaisdk

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"fmt"
	"net/http"
	"strings"

	"connectrpc.com/connect"
	"google.golang.org/genai"

	"lsrestored/cortex/utils"
	contentpb "lsrestored/gen/learning/genai/api/interactions/proto/content_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/go_utils/neterr"
	"lsrestored/model_api/transports"
	"lsrestored/modelapiinterface"
)

// Compile-time interface assertions verified from itabs.json & RTTI.
var (
	_ modelapiinterface.ModelAPI                 = (*Client)(nil)
	_ modelapiinterface.ModelInfosClient         = (*Client)(nil)
	_ modelapiinterface.CascadeModelConfigClient = (*Client)(nil)
	_ modelapiinterface.ImageGenerationClient    = (*Client)(nil)
	_ modelapiinterface.WebSearchClient          = (*Client)(nil)
	_ modelapiinterface.ModelResponseStream      = (*modelResponseStream)(nil)
	_ GenAIClientInterface                       = (*genai.Models)(nil)
)

// ReportErrorFn hooks google3/third_party/jetski/go_utils/errorreport.ReportError,
// which is not yet restored in ls-src. Callers or tests may override it.
var ReportErrorFn = func(err error) {}

// ClassifyAPIErrorFn hooks google3/third_party/jetski/cortex/utils.isRetryableAPIError
// (the full 10KB implementation in cortex/utils is not yet restored in ls-src).
// The default implementation mirrors the core retryability behavior for genai.APIError,
// HTTP/transport status errors, TLS/network errors, deadlines, and mid-stream errors.
var ClassifyAPIErrorFn = defaultClassifyAPIError

// withConnectCodeError adapts google3/third_party/jetski/go_utils/errorreport.withConnectCode
// (RTTI itab @0x14a9d8850).
type withConnectCodeError struct {
	err  error
	code connect.Code
}

func (e *withConnectCodeError) Error() string {
	if e == nil || e.err == nil {
		return ""
	}
	return e.err.Error()
}

func (e *withConnectCodeError) Unwrap() error {
	if e == nil {
		return nil
	}
	return e.err
}

// ConnectCode returns the attached ConnectRPC status code.
func (e *withConnectCodeError) ConnectCode() connect.Code {
	if e == nil {
		return 0
	}
	return e.code
}

// withConnectCode attaches a ConnectRPC status code to a non-nil error.
func withConnectCode(err error, code connect.Code) error {
	if err == nil {
		return nil
	}
	return &withConnectCodeError{err: err, code: code}
}

// midStreamError adapts google3/third_party/jetski/cortex/utils.midStreamError
// (Error @0x141a17e60, Unwrap @0x1419ce380), tagging errors observed after at
// least one chunk has already been emitted from a response stream.
type midStreamError struct {
	err error
}

func (e midStreamError) Error() string {
	return e.err.Error()
}

func (e midStreamError) Unwrap() error {
	return e.err
}

// defaultClassifyAPIError is a faithful local adapter for
// cortex/utils.isRetryableAPIError(err, false, false) until cortex/utils is restored.
// UNCERTAIN(cortex/utils.isRetryableAPIError @0x1419d05e0 is 10080 bytes and lives in another unrestored package; this adapter covers TLS, network, deadline, midStreamError, genai.APIError, HTTPError, and TransportError cases and can be wired via ClassifyAPIErrorFn)
func defaultClassifyAPIError(err error, _ bool, _ bool) modelapiinterface.ClassifyErrorResult {
	if err == nil {
		return modelapiinterface.ClassifyErrorResult{}
	}
	if neterr.IsTLSCertError(err) {
		return modelapiinterface.ClassifyErrorResult{IsRetryable: false}
	}
	if errors.Is(err, context.Canceled) {
		return modelapiinterface.ClassifyErrorResult{IsRetryable: false}
	}
	if errors.Is(err, context.DeadlineExceeded) {
		return modelapiinterface.ClassifyErrorResult{
			IsRetryable:          true,
			ModelGuidanceMessage: "Shorten your output to avoid hitting the context deadline timeout again. If you've failed multiple times, generate an even shorter output.",
		}
	}

	var apiErr genai.APIError
	if errors.As(err, &apiErr) {
		switch apiErr.Code {
		case http.StatusTooManyRequests,
			http.StatusRequestTimeout,
			http.StatusInternalServerError,
			http.StatusBadGateway,
			http.StatusServiceUnavailable,
			http.StatusGatewayTimeout:
			return modelapiinterface.ClassifyErrorResult{IsRetryable: true}
		default:
			return modelapiinterface.ClassifyErrorResult{IsRetryable: false}
		}
	}

	var httpErr *utils.HTTPError
	if errors.As(err, &httpErr) {
		switch httpErr.StatusCode {
		case http.StatusTooManyRequests,
			http.StatusRequestTimeout,
			http.StatusInternalServerError,
			http.StatusBadGateway,
			http.StatusServiceUnavailable,
			http.StatusGatewayTimeout:
			return modelapiinterface.ClassifyErrorResult{IsRetryable: true}
		default:
			return modelapiinterface.ClassifyErrorResult{IsRetryable: false}
		}
	}

	var midErr midStreamError
	isMidStream := errors.As(err, &midErr)

	if res, handled := transports.ClassifyTransportStatus(err, false, false, isMidStream); handled {
		return modelapiinterface.ClassifyErrorResult{
			IsRetryable:          res.IsRetryable,
			ModelGuidanceMessage: res.ModelGuidanceMessage,
			MinimumSleepDuration: res.MinimumSleepDuration,
			UserErrorNumber:      res.UserErrorNumber,
		}
	}

	if neterr.IsNetworkError(err) {
		return modelapiinterface.ClassifyErrorResult{IsRetryable: true}
	}

	if isMidStream {
		return modelapiinterface.ClassifyErrorResult{
			IsRetryable:          true,
			ModelGuidanceMessage: "The stream was interrupted. Please continue the task you were working on.",
		}
	}

	return modelapiinterface.ClassifyErrorResult{IsRetryable: false}
}

// interactionsMediaDetails matches google3/third_party/jetski/cortex/utils/media.InteractionsMediaDetails
// (RTTI @0x14a59e020, size=80).
type interactionsMediaDetails struct {
	MIMEType    string
	URI         string
	Data        []byte
	DisplayName string
	Resolution  contentpb.MediaResolution
}

// appendReferenceOnlyText adapts cortex/utils/media.AppendReferenceOnlyText (@0x140be89c0, size=32).
// In this binary build, AppendReferenceOnlyText iterates over media with no mutations and returns text unchanged.
func appendReferenceOnlyText(text string, media []*commonpb.Media) string {
	for range media {
	}
	return text
}

// baseMimeType adapts cortex/utils/media.BaseMimeType (@0x140be6fe0, size=96).
func baseMimeType(mimeType string) string {
	base, _, _ := strings.Cut(mimeType, ";")
	return strings.ToLower(strings.TrimSpace(base))
}

// deterministicMediaDisplayName adapts cortex/utils/media.DeterministicMediaDisplayName (@0x140be6d20, size=704).
func deterministicMediaDisplayName(index int, mimeType, uri string, data []byte) string {
	h := sha256.New()
	fmt.Fprintf(h, "%d:%s:%s:", index, mimeType, uri)
	_, _ = h.Write(data)
	sum := h.Sum(nil)
	return hex.EncodeToString(sum[:16])
}

// isWildcardMimeType adapts learning/genai/api/interactions/go/mime_types.IsWildcardMimeType (@0x140bd3480, size=128).
func isWildcardMimeType(mimeType string) bool {
	base := baseMimeType(mimeType)
	if len(base) >= 2 && base[len(base)-2:] == "/*" {
		return true
	}
	return base == "*"
}

// Legacy enum-to-MIME lookup tables extracted verbatim from binary .data/.rdata:
//   - imageMimeTypes @0x14c78f340 -> 0x14c7e7fe8 (len 10)
//   - audioMimeTypes @0x14c78f300 -> 0x14c7eff98 (len 15)
//   - documentMimeTypes @0x14c78f320 -> 0x14c7ebc20 (len 12)
//   - videoMimeTypes @0x14c78f360 -> 0x14c7e9dc0 (len 11)
var (
	imageMimeTypes = map[contentpb.ImageContent_MimeType]string{
		contentpb.ImageContent_TYPE_PNG:                  "image/png",
		contentpb.ImageContent_TYPE_JPEG:                 "image/jpeg",
		contentpb.ImageContent_TYPE_WEBP:                 "image/webp",
		contentpb.ImageContent_TYPE_HEIC:                 "image/heic",
		contentpb.ImageContent_TYPE_HEIF:                 "image/heif",
		contentpb.ImageContent_TYPE_GIF:                  "image/gif",
		contentpb.ImageContent_TYPE_BMP:                  "image/bmp",
		contentpb.ImageContent_TYPE_TIFF:                 "image/tiff",
		contentpb.ImageContent_TYPE_VIDEO_FRAME_JPEG2000: "video/videoframe/jpeg2000",
		contentpb.ImageContent_TYPE_VIDEO_JPEG2000:       "video/jpeg2000",
	}
	audioMimeTypes = map[contentpb.AudioContent_MimeType]string{
		1:  "audio/wav",
		2:  "audio/mp3",
		3:  "audio/aiff",
		4:  "audio/aac",
		5:  "audio/ogg",
		6:  "audio/flac",
		7:  "audio/mpeg",
		8:  "audio/m4a",
		9:  "audio/l16",
		10: "audio/s16le",
		11: "audio/opus",
		12: "audio/alaw",
		13: "audio/mulaw",
		14: "video/audio/s16le",
		15: "audio/webm",
	}
	documentMimeTypes = map[contentpb.DocumentContent_MimeType]string{
		1:  "application/pdf",
		2:  "text/csv",
		3:  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
		4:  "application/vnd.ms-powerpoint",
		5:  "application/vnd.oasis.opendocument.presentation",
		6:  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
		7:  "application/msword",
		8:  "application/vnd.openxmlformats-officedocument.wordprocessingml.template",
		9:  "application/vnd.oasis.opendocument.text",
		10: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
		11: "application/vnd.ms-excel",
		12: "application/vnd.oasis.opendocument.spreadsheet",
	}
	videoMimeTypes = map[contentpb.VideoContent_MimeType]string{
		1:  "video/mp4",
		2:  "video/mpeg",
		3:  "video/mpg",
		4:  "video/mov",
		5:  "video/avi",
		6:  "video/x-flv",
		7:  "video/webm",
		8:  "video/wmv",
		9:  "video/3gpp",
		10: "video/vnd.youtube.yt",
		11: "video/jpeg2000",
	}
)

// extractInteractionsMedia adapts cortex/utils/media.ExtractInteractionsMedia (@0x140be94c0, size=2592).
func extractInteractionsMedia(c *contentpb.Content) (*interactionsMediaDetails, error) {
	if c == nil {
		return nil, errors.New("unhandled Content type: nil")
	}
	if img := c.GetImage(); img != nil {
		mimeType := strings.TrimSpace(img.GetMimeTypeString())
		if mimeType == "" || isWildcardMimeType(mimeType) {
			mimeType = imageMimeTypes[img.GetMimeType()]
		}
		return &interactionsMediaDetails{
			MIMEType:    mimeType,
			URI:         img.GetUri(),
			Data:        img.GetData(),
			DisplayName: img.GetName(),
			Resolution:  img.GetResolution(),
		}, nil
	}
	if aud := c.GetAudio(); aud != nil {
		mimeType := strings.TrimSpace(aud.GetMimeTypeString())
		if mimeType == "" || isWildcardMimeType(mimeType) {
			mimeType = audioMimeTypes[aud.GetMimeType()]
		}
		return &interactionsMediaDetails{
			MIMEType:    mimeType,
			URI:         aud.GetUri(),
			Data:        aud.GetData(),
			DisplayName: aud.GetName(),
		}, nil
	}
	if doc := c.GetDocument(); doc != nil {
		mimeType := strings.TrimSpace(doc.GetMimeTypeString())
		if mimeType == "" || isWildcardMimeType(mimeType) {
			mimeType = documentMimeTypes[doc.GetMimeType()]
		}
		return &interactionsMediaDetails{
			MIMEType:    mimeType,
			URI:         doc.GetUri(),
			Data:        doc.GetData(),
			DisplayName: doc.GetName(),
			Resolution:  doc.GetResolution(),
		}, nil
	}
	if vid := c.GetVideo(); vid != nil {
		mimeType := strings.TrimSpace(vid.GetMimeTypeString())
		if mimeType == "" || isWildcardMimeType(mimeType) {
			mimeType = videoMimeTypes[vid.GetMimeType()]
		}
		return &interactionsMediaDetails{
			MIMEType:    mimeType,
			URI:         vid.GetUri(),
			Data:        vid.GetData(),
			DisplayName: vid.GetName(),
			Resolution:  vid.GetResolution(),
		}, nil
	}
	return nil, fmt.Errorf("unhandled Content type: %T", c.GetType())
}

package ccpa

// This file provides local mirrors of small helpers originally imported from
// packages not yet restored under ls-src:
//   - google3/third_party/jetski/go_utils/errorreport/errorreport (WithConnectCode)
//   - google3/third_party/jetski/cortex/modelapi/safetysignals/safetysignals (ToCustomExtensions)
//   - google3/third_party/jetski/cortex/utils/media/media (AppendReferenceOnlyText,
//     ExtractInteractionsMedia, DeterministicMediaDisplayName)
//
// Every behavior and lookup table below was verified directly against the
// disassembly of language-server.exe. When the upstream packages are restored,
// these helpers can be replaced by direct imports.

import (
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"fmt"
	"strings"

	"connectrpc.com/connect"
	"google.golang.org/protobuf/proto"

	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	icontentpb "lsrestored/gen/learning/genai/api/interactions/proto/content_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	safetysignalsextpb "lsrestored/gen/third_party/jetski/cortex/modelapi/proto/safety_signals_extension_go_proto"
	customextpb "lsrestored/gen/third_party/jetski/cortex_pb/custom_extensions_go_proto"
)

// withConnectCode mirrors google3/third_party/jetski/go_utils/errorreport/errorreport.withConnectCode
// (RTTI size=24: +0x00 cause error, +0x10 code connect.Code).
type withConnectCode struct {
	cause error
	code  connect.Code
}

func (e *withConnectCode) Error() string {
	return e.cause.Error()
}

func (e *withConnectCode) Unwrap() error {
	return e.cause
}

func (e *withConnectCode) Cause() error {
	return e.cause
}

// ConnectCode returns the attached Connect RPC status code.
func (e *withConnectCode) ConnectCode() connect.Code {
	return e.code
}

// wrapInvalidArgument mirrors errorreport.WithConnectCode(err, connect.CodeInvalidArgument)
// which is inlined throughout codecs/ccpa with connect.CodeInvalidArgument (3).
func wrapInvalidArgument(err error) error {
	if err == nil {
		return nil
	}
	return &withConnectCode{
		cause: err,
		code:  connect.CodeInvalidArgument,
	}
}

// safetySignalsToCustomExtensions mirrors
// google3/third_party/jetski/cortex/modelapi/safetysignals/safetysignals.ToCustomExtensions
// (@0x1420caf20, size=160).
func safetySignalsToCustomExtensions(signals *v1internalpb.GenerateContentResponse_Metadata_SafetySignals) *customextpb.CustomExtensions {
	if proto.Size(signals) == 0 {
		return nil
	}
	ext := &customextpb.CustomExtensions{}
	proto.SetExtension(ext, safetysignalsextpb.E_SafetySignals, signals)
	return ext
}

// appendReferenceOnlyText mirrors
// google3/third_party/jetski/cortex/utils/media/media.AppendReferenceOnlyText
// (@0x140be89c0, size=32).
// In the binary this function iterates over the media slice with an empty body
// and returns text unchanged.
func appendReferenceOnlyText(text string, media []*commonpb.Media) string {
	for range media {
	}
	return text
}

// deterministicMediaDisplayName mirrors
// google3/third_party/jetski/cortex/utils/media/media.DeterministicMediaDisplayName
// (@0x140be6d20, size=704).
func deterministicMediaDisplayName(index int, mimeType, uri string, data []byte) string {
	h := sha256.New()
	_, _ = fmt.Fprintf(h, "%d:%s:%s:", index, mimeType, uri)
	_, _ = h.Write(data)
	sum := h.Sum(nil)
	return hex.EncodeToString(sum[:16])
}

// interactionsMediaDetails mirrors
// google3/third_party/jetski/cortex/utils/media/media.InteractionsMediaDetails
// (RTTI size=80).
type interactionsMediaDetails struct {
	MIMEType    string
	URI         string
	Data        []byte
	DisplayName string
	Resolution  icontentpb.MediaResolution
}

// Exact MIME lookup tables verified from binary globals:
//   - image:    0x14c78f340 -> 0x14c7e7fe8 (10 entries)
//   - audio:    0x14c78f300 -> 0x14c7eff98 (15 entries)
//   - document: 0x14c78f320 -> 0x14c7ebc20 (12 entries)
//   - video:    0x14c78f360 -> 0x14c7e9dc0 (11 entries)
var (
	imageMimeTypes = map[icontentpb.ImageContent_MimeType]string{
		icontentpb.ImageContent_TYPE_PNG:                  "image/png",
		icontentpb.ImageContent_TYPE_JPEG:                 "image/jpeg",
		icontentpb.ImageContent_TYPE_WEBP:                 "image/webp",
		icontentpb.ImageContent_TYPE_HEIC:                 "image/heic",
		icontentpb.ImageContent_TYPE_HEIF:                 "image/heif",
		icontentpb.ImageContent_TYPE_GIF:                  "image/gif",
		icontentpb.ImageContent_TYPE_BMP:                  "image/bmp",
		icontentpb.ImageContent_TYPE_TIFF:                 "image/tiff",
		icontentpb.ImageContent_TYPE_VIDEO_FRAME_JPEG2000: "video/videoframe/jpeg2000",
		icontentpb.ImageContent_TYPE_VIDEO_JPEG2000:       "video/jpeg2000",
	}
	audioMimeTypes = map[icontentpb.AudioContent_MimeType]string{
		icontentpb.AudioContent_TYPE_WAV:               "audio/wav",
		icontentpb.AudioContent_TYPE_MP3:               "audio/mp3",
		icontentpb.AudioContent_TYPE_AIFF:              "audio/aiff",
		icontentpb.AudioContent_TYPE_AAC:               "audio/aac",
		icontentpb.AudioContent_TYPE_OGG:               "audio/ogg",
		icontentpb.AudioContent_TYPE_FLAC:              "audio/flac",
		icontentpb.AudioContent_TYPE_MPEG:              "audio/mpeg",
		icontentpb.AudioContent_TYPE_M4A:               "audio/m4a",
		icontentpb.AudioContent_TYPE_L16:               "audio/l16",
		icontentpb.AudioContent_TYPE_S16LE:             "audio/s16le",
		icontentpb.AudioContent_TYPE_OPUS:              "audio/opus",
		icontentpb.AudioContent_TYPE_ALAW:              "audio/alaw",
		icontentpb.AudioContent_TYPE_MULAW:             "audio/mulaw",
		icontentpb.AudioContent_TYPE_VIDEO_AUDIO_S16LE: "video/audio/s16le",
		icontentpb.AudioContent_TYPE_WEBM:              "audio/webm",
	}
	documentMimeTypes = map[icontentpb.DocumentContent_MimeType]string{
		icontentpb.DocumentContent_TYPE_PDF:  "application/pdf",
		icontentpb.DocumentContent_TYPE_CSV:  "text/csv",
		icontentpb.DocumentContent_TYPE_PPTX: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
		icontentpb.DocumentContent_TYPE_PPT:  "application/vnd.ms-powerpoint",
		icontentpb.DocumentContent_TYPE_ODP:  "application/vnd.oasis.opendocument.presentation",
		icontentpb.DocumentContent_TYPE_DOCX: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
		icontentpb.DocumentContent_TYPE_DOC:  "application/msword",
		icontentpb.DocumentContent_TYPE_DOTX: "application/vnd.openxmlformats-officedocument.wordprocessingml.template",
		icontentpb.DocumentContent_TYPE_ODT:  "application/vnd.oasis.opendocument.text",
		icontentpb.DocumentContent_TYPE_XLSX: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
		icontentpb.DocumentContent_TYPE_XLS:  "application/vnd.ms-excel",
		icontentpb.DocumentContent_TYPE_ODS:  "application/vnd.oasis.opendocument.spreadsheet",
	}
	videoMimeTypes = map[icontentpb.VideoContent_MimeType]string{
		icontentpb.VideoContent_TYPE_MP4:       "video/mp4",
		icontentpb.VideoContent_TYPE_MPEG:      "video/mpeg",
		icontentpb.VideoContent_TYPE_MPG:       "video/mpg",
		icontentpb.VideoContent_TYPE_MOV:       "video/mov",
		icontentpb.VideoContent_TYPE_AVI:       "video/avi",
		icontentpb.VideoContent_TYPE_X_FLV:     "video/x-flv",
		icontentpb.VideoContent_TYPE_WEBM:      "video/webm",
		icontentpb.VideoContent_TYPE_WMV:       "video/wmv",
		icontentpb.VideoContent_TYPE_3GPP:      "video/3gpp",
		icontentpb.VideoContent_TYPE_YT_BEYOND: "video/vnd.youtube.yt",
		icontentpb.VideoContent_TYPE_JPEG2000:  "video/jpeg2000",
	}
)

func isWildcardMimeType(mime string) bool {
	return mime == "*/*" || strings.HasSuffix(mime, "/*")
}

func resolveMimeString[E comparable](mimeStr string, enumVal E, table map[E]string) string {
	trimmed := strings.TrimSpace(mimeStr)
	if trimmed != "" && !isWildcardMimeType(trimmed) {
		return trimmed
	}
	return table[enumVal]
}

// extractInteractionsMedia mirrors
// google3/third_party/jetski/cortex/utils/media/media.ExtractInteractionsMedia
// (@0x140be94c0, size=2592).
func extractInteractionsMedia(c *icontentpb.Content) (*interactionsMediaDetails, error) {
	if c == nil {
		return nil, errors.New("nil Content")
	}
	if img := c.GetImage(); img != nil {
		return &interactionsMediaDetails{
			MIMEType:    resolveMimeString(img.GetMimeTypeString(), img.GetMimeType(), imageMimeTypes),
			URI:         img.GetUri(),
			Data:        img.GetData(),
			DisplayName: img.GetName(),
			Resolution:  img.GetResolution(),
		}, nil
	}
	if audio := c.GetAudio(); audio != nil {
		return &interactionsMediaDetails{
			MIMEType:    resolveMimeString(audio.GetMimeTypeString(), audio.GetMimeType(), audioMimeTypes),
			URI:         audio.GetUri(),
			Data:        audio.GetData(),
			DisplayName: audio.GetName(),
		}, nil
	}
	if doc := c.GetDocument(); doc != nil {
		return &interactionsMediaDetails{
			MIMEType:    resolveMimeString(doc.GetMimeTypeString(), doc.GetMimeType(), documentMimeTypes),
			URI:         doc.GetUri(),
			Data:        doc.GetData(),
			DisplayName: doc.GetName(),
			Resolution:  doc.GetResolution(),
		}, nil
	}
	if video := c.GetVideo(); video != nil {
		return &interactionsMediaDetails{
			MIMEType:    resolveMimeString(video.GetMimeTypeString(), video.GetMimeType(), videoMimeTypes),
			URI:         video.GetUri(),
			Data:        video.GetData(),
			DisplayName: video.GetName(),
			Resolution:  video.GetResolution(),
		}, nil
	}
	return nil, fmt.Errorf("unhandled Content type: %T", c.GetType())
}

package localtools

import (
	"bytes"
	"encoding/binary"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"time"
)

const (
	maxBinaryMediaBytes = 50 * 1024 * 1024 // 50 MiB safety limit for multimodal read_file
	maxPNGDimension     = 32768
)

// MediaAttachment carries inline binary media produced by multimodal tools
// (such as read_file on images/PDFs/audio/video or browser screenshots).
type MediaAttachment struct {
	MIMEType string `json:"mimeType"`
	Data     []byte `json:"data"`
}

// ArtifactMetadata mirrors exa.codeium_common_pb.ArtifactMetadata persisted in
// <artifactPath>.metadata.json (matching official artifacts.updateArtifactMetadata @0x140cf5680).
type ArtifactMetadata struct {
	Summary         string `json:"summary,omitempty"`
	CreatedAt       string `json:"createdAt,omitempty"`
	UpdatedAt       string `json:"updatedAt,omitempty"`
	Version         int64  `json:"version,omitempty"`
	RequestFeedback bool   `json:"requestFeedback,omitempty"`
	UserFacing      bool   `json:"userFacing,omitempty"`
}

var extToMediaMIME = map[string]string{
	".png":  "image/png",
	".jpg":  "image/jpeg",
	".jpeg": "image/jpeg",
	".gif":  "image/gif",
	".webp": "image/webp",
	".bmp":  "image/bmp",
	".tif":  "image/tiff",
	".tiff": "image/tiff",
	".ico":  "image/x-icon",
	".pdf":  "application/pdf",
	".mp3":  "audio/mpeg",
	".wav":  "audio/wav",
	".ogg":  "audio/ogg",
	".oga":  "audio/ogg",
	".flac": "audio/flac",
	".aac":  "audio/aac",
	".m4a":  "audio/mp4",
	".weba": "audio/webm",
	".mp4":  "video/mp4",
	".m4v":  "video/x-m4v",
	".mov":  "video/quicktime",
	".webm": "video/webm",
	".3gp":  "video/3gpp",
	".3g2":  "video/3gpp2",
}

func isSupportedMultimodalMIME(mime string) bool {
	return strings.HasPrefix(mime, "image/") ||
		strings.HasPrefix(mime, "audio/") ||
		strings.HasPrefix(mime, "video/") ||
		mime == "application/pdf"
}

// detectMediaMIMEType determines whether data/path is a binary file and its MIME type,
// mirroring ReadFileTool.scanFile / executeBinary (@0x1423dfd60).
func detectMediaMIMEType(path string, data []byte) (mime string, isBinary bool) {
	ext := strings.ToLower(filepath.Ext(path))
	if m, ok := extToMediaMIME[ext]; ok {
		return m, true
	}
	if len(data) == 0 {
		return "", false
	}
	// Check well-known magic headers even if extension is missing/custom.
	switch {
	case bytes.HasPrefix(data, []byte{0x89, 'P', 'N', 'G', '\r', '\n', 0x1a, '\n'}):
		return "image/png", true
	case bytes.HasPrefix(data, []byte{0xff, 0xd8, 0xff}):
		return "image/jpeg", true
	case bytes.HasPrefix(data, []byte("GIF87a")) || bytes.HasPrefix(data, []byte("GIF89a")):
		return "image/gif", true
	case len(data) >= 12 && bytes.HasPrefix(data, []byte("RIFF")) && bytes.Equal(data[8:12], []byte("WEBP")):
		return "image/webp", true
	case bytes.HasPrefix(data, []byte("%PDF-")):
		return "application/pdf", true
	case bytes.HasPrefix(data, []byte{0x1a, 0x45, 0xdf, 0xa3}):
		return "video/webm", true
	case len(data) >= 12 && bytes.Equal(data[4:8], []byte("ftyp")):
		return "video/mp4", true
	}
	// Detect generic non-text binary files via NUL byte in first 8 KiB.
	sample := data
	if len(sample) > 8192 {
		sample = sample[:8192]
	}
	if bytes.IndexByte(sample, 0) >= 0 {
		detected := http.DetectContentType(sample)
		if idx := strings.IndexByte(detected, ';'); idx >= 0 {
			detected = strings.TrimSpace(detected[:idx])
		}
		return detected, true
	}
	return "", false
}

// ValidateBinaryMedia validates magic headers and bounds matching official
// cortex/utils/media.ValidateBinaryMedia (@0x140be76e0).
func ValidateBinaryMedia(mime string, data []byte) error {
	if len(data) == 0 {
		return errors.New("file is empty")
	}
	if len(data) > maxBinaryMediaBytes {
		return fmt.Errorf("file size %d exceeds maximum supported media size (%d bytes)", len(data), maxBinaryMediaBytes)
	}
	switch mime {
	case "image/png":
		if len(data) < 24 || !bytes.HasPrefix(data, []byte{0x89, 'P', 'N', 'G', '\r', '\n', 0x1a, '\n'}) {
			return errors.New("data is not a PNG (bad magic bytes)")
		}
		if !bytes.Equal(data[12:16], []byte("IHDR")) {
			return errors.New("PNG missing IHDR header")
		}
		w := binary.BigEndian.Uint32(data[16:20])
		h := binary.BigEndian.Uint32(data[20:24])
		if w == 0 || h == 0 || w > maxPNGDimension || h > maxPNGDimension {
			return fmt.Errorf("PNG IHDR size %dx%d is out of range", w, h)
		}
	case "image/jpeg":
		if len(data) < 3 || !bytes.HasPrefix(data, []byte{0xff, 0xd8, 0xff}) {
			return errors.New("data is not a JPEG (bad magic bytes)")
		}
	case "image/gif":
		if len(data) < 6 || (!bytes.HasPrefix(data, []byte("GIF87a")) && !bytes.HasPrefix(data, []byte("GIF89a"))) {
			return errors.New("data is not a GIF (bad magic bytes)")
		}
	case "image/webp":
		if len(data) < 12 || !bytes.HasPrefix(data, []byte("RIFF")) || !bytes.Equal(data[8:12], []byte("WEBP")) {
			return errors.New("data is not a WebP image (bad magic bytes)")
		}
	case "image/bmp":
		if len(data) < 2 || !bytes.HasPrefix(data, []byte("BM")) {
			return errors.New("data is not a BMP image (bad magic bytes)")
		}
	case "image/tiff":
		if len(data) < 4 || (!bytes.HasPrefix(data, []byte("II*\x00")) && !bytes.HasPrefix(data, []byte("MM\x00*"))) {
			return errors.New("data is not a TIFF image (bad magic bytes)")
		}
	case "image/x-icon":
		if len(data) < 6 || !(data[0] == 0 && data[1] == 0 && (data[2] == 1 || data[2] == 2) && data[3] == 0) {
			return errors.New("data is not an ICO image (bad magic bytes)")
		}
	case "application/pdf":
		if !bytes.HasPrefix(data, []byte("%PDF-")) {
			return errors.New("data is not a PDF (missing %PDF- header)")
		}
	case "audio/mp4", "audio/m4a", "audio/x-m4a", "video/mp4", "video/x-m4v", "video/quicktime", "video/3gpp", "video/3gpp2":
		if len(data) < 8 || !bytes.Equal(data[4:8], []byte("ftyp")) {
			return errors.New("invalid ISO BMFF container (missing ftyp box)")
		}
	case "audio/webm", "video/webm":
		if len(data) < 4 || !bytes.HasPrefix(data, []byte{0x1a, 0x45, 0xdf, 0xa3}) {
			return errors.New("invalid WebM container (missing EBML header)")
		}
	}
	return nil
}

// ArtifactMetadataPath returns the official sidecar metadata path
// (<dir>/<filename>.metadata.json) matching getArtifactMetadataPath (@0x140cf2b20).
func ArtifactMetadataPath(artifactPath string) string {
	return filepath.Join(filepath.Dir(artifactPath), filepath.Base(artifactPath)+".metadata.json")
}

// ParseArtifactMetadataArg parses the optional ArtifactMetadata object from write_file / edit_file args.
func ParseArtifactMetadataArg(args map[string]any) (*ArtifactMetadata, bool) {
	raw, ok := args["ArtifactMetadata"]
	if !ok || raw == nil {
		raw, ok = args["artifactMetadata"]
		if !ok || raw == nil {
			return nil, false
		}
	}
	m, ok := raw.(map[string]any)
	if !ok || len(m) == 0 {
		return nil, false
	}
	meta := &ArtifactMetadata{
		Summary:         strings.TrimSpace(strArgAny(m, "Summary", "summary")),
		RequestFeedback: boolArgAny(m, "RequestFeedback", "requestFeedback"),
		UserFacing:      boolArgAny(m, "UserFacing", "userFacing"),
	}
	// If none of the fields are set at all, treat as omitted.
	_, hasUF := m["UserFacing"]
	if !hasUF {
		_, hasUF = m["userFacing"]
	}
	_, hasRF := m["RequestFeedback"]
	if !hasRF {
		_, hasRF = m["requestFeedback"]
	}
	if meta.Summary == "" && !hasUF && !hasRF {
		return nil, false
	}
	return meta, true
}

func strArgAny(m map[string]any, keys ...string) string {
	for _, k := range keys {
		if v, ok := m[k].(string); ok && v != "" {
			return v
		}
	}
	return ""
}

func boolArgAny(m map[string]any, keys ...string) bool {
	for _, k := range keys {
		if v, ok := m[k].(bool); ok {
			return v
		}
	}
	return false
}

func pathWithinDir(target, dir string) bool {
	if target == "" || dir == "" {
		return false
	}
	absTarget, err1 := filepath.Abs(target)
	absDir, err2 := filepath.Abs(dir)
	if err1 != nil || err2 != nil {
		return false
	}
	rel, err := filepath.Rel(absDir, absTarget)
	if err != nil {
		return false
	}
	relSlash := filepath.ToSlash(rel)
	return relSlash != "." && relSlash != ".." && !strings.HasPrefix(relSlash, "../")
}

// ValidateArtifactEdit mirrors oneharness/internal/tools.validateArtifactEdit (@0x1423c5a20).
func ValidateArtifactEdit(targetPath string, meta *ArtifactMetadata, brainBaseDir, convArtifactDir, rootArtifactDir string) (isArtifact bool, err error) {
	inConvDir := pathWithinDir(targetPath, convArtifactDir)
	inRootDir := rootArtifactDir != "" && pathWithinDir(targetPath, rootArtifactDir)

	if brainBaseDir != "" && pathWithinDir(targetPath, brainBaseDir) {
		if inConvDir || inRootDir {
			return true, nil
		}
		if convArtifactDir != "" {
			return false, fmt.Errorf("files must be written to the correct artifact directory: %s", convArtifactDir)
		}
		return false, errors.New("files must be written to the correct artifact directory")
	}

	if meta != nil {
		if convArtifactDir != "" {
			return false, fmt.Errorf("ArtifactMetadata was provided but %s is not a valid artifact path; artifacts must be in %s/", targetPath, convArtifactDir)
		}
		return false, fmt.Errorf("ArtifactMetadata was provided but %s is not a valid artifact path", targetPath)
	}
	return false, nil
}

// ReadArtifactMetadataFile reads <artifactPath>.metadata.json if it exists.
func ReadArtifactMetadataFile(artifactPath string) (*ArtifactMetadata, error) {
	raw, err := os.ReadFile(ArtifactMetadataPath(artifactPath))
	if err != nil {
		return nil, err
	}
	var m ArtifactMetadata
	if err := json.Unmarshal(raw, &m); err != nil {
		return nil, err
	}
	return &m, nil
}

// UpdateArtifactMetadataFile merges update into <artifactPath>.metadata.json, preserving
// createdAt, updating updatedAt, and incrementing version (mirroring updateArtifactMetadata @0x140cf5680).
func UpdateArtifactMetadataFile(artifactPath string, update *ArtifactMetadata, isNewFile bool) (*ArtifactMetadata, error) {
	nowStr := time.Now().UTC().Format(time.RFC3339Nano)
	existing, err := ReadArtifactMetadataFile(artifactPath)
	var cur ArtifactMetadata
	if err == nil && existing != nil {
		cur = *existing
	}
	if cur.CreatedAt == "" || isNewFile {
		if cur.CreatedAt == "" {
			cur.CreatedAt = nowStr
		}
	}
	cur.UpdatedAt = nowStr
	cur.Version++

	if update != nil {
		if update.Summary != "" {
			cur.Summary = update.Summary
		}
		cur.UserFacing = update.UserFacing
		cur.RequestFeedback = update.RequestFeedback
	} else if existing == nil {
		// Default artifact created without explicit metadata inside brain/<convID>
		cur.UserFacing = false
	}

	// Skip writing sidecar metadata for system/scratch/browser_sandbox paths.
	if IsSkippedArtifactSubpath(artifactPath) {
		return &cur, nil
	}

	metaPath := ArtifactMetadataPath(artifactPath)
	if err := os.MkdirAll(filepath.Dir(metaPath), 0o755); err != nil {
		return &cur, err
	}
	raw, err := json.MarshalIndent(&cur, "", "  ")
	if err != nil {
		return &cur, err
	}
	if err := os.WriteFile(metaPath, raw, 0o644); err != nil {
		return &cur, err
	}
	return &cur, nil
}

// ClearArtifactFeedbackRequest sets requestFeedback=false in <artifactPath>.metadata.json
// after the user approves / clicks Proceed on the artifact.
func ClearArtifactFeedbackRequest(artifactPath string) error {
	existing, err := ReadArtifactMetadataFile(artifactPath)
	if err != nil || existing == nil || !existing.RequestFeedback {
		return nil
	}
	existing.RequestFeedback = false
	existing.UpdatedAt = time.Now().UTC().Format(time.RFC3339Nano)
	raw, err := json.MarshalIndent(existing, "", "  ")
	if err != nil {
		return err
	}
	return os.WriteFile(ArtifactMetadataPath(artifactPath), raw, 0o644)
}

// IsSkippedArtifactSubpath mirrors artifacts.isSkippedArtifactPath (@0x140cf06e0):
// skips metadata sidecars, version backups, scratch scripts, browser sandbox, and system dirs.
func IsSkippedArtifactSubpath(p string) bool {
	norm := strings.ToLower(filepath.ToSlash(p))
	base := strings.ToLower(filepath.Base(p))
	if strings.HasSuffix(base, ".metadata.json") || strings.Contains(base, ".resolved") {
		return true
	}
	for _, seg := range []string{"/.system_generated/", "/.user_uploaded/", "/browser_sandbox/", "/scratch/"} {
		if strings.Contains(norm, seg) {
			return true
		}
	}
	return false
}

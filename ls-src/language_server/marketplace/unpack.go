package marketplace

import (
	"archive/zip"
	"bytes"
	"context"
	"fmt"
	"io"
	"io/fs"
	"strings"
)

const (
	maxArchiveFiles = 10000     // rodata @0x1449d0390
	maxUnpackedSize = 256 << 20 // 256 MiB, rodata @0x1449d0398
)

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.unpackWithReason @0x14313a5a0 pclntab_size=2272 conf=high
func unpackWithReason(ctx context.Context, data []byte, destDir FSPath) (string, error) {
	zr, err := newSafeZipReader(bytes.NewReader(data), int64(len(data)))
	if err != nil {
		return "invalid_zip_or_unsafe_entry", fmt.Errorf("failed to read archive: %w", err)
	}
	if len(zr.File) > maxArchiveFiles {
		return "too_many_files", fmt.Errorf("archive holds more than %d files", maxArchiveFiles)
	}

	names := make([]string, len(zr.File))
	for i, f := range zr.File {
		names[i] = normalizeArchiveName(f.Name)
	}
	root := archiveRoot(names)

	var remaining int64 = maxUnpackedSize
	for i, f := range zr.File {
		rel := strings.TrimPrefix(names[i], root)
		if rel == "" {
			continue
		}
		target := destDir.Join(rel)
		if f.FileInfo().IsDir() {
			if err := target.MkdirAll(ctx, 0o755); err != nil {
				return "fs_error", fmt.Errorf("failed to create directory for %q: %w", rel, err)
			}
			continue
		}
		if err := target.Dir().MkdirAll(ctx, 0o755); err != nil {
			return "fs_error", fmt.Errorf("failed to create directory for %q: %w", rel, err)
		}
		content, err := readArchiveFile(f, remaining)
		if err != nil {
			reason := "invalid_zip_or_unsafe_entry"
			if strings.Contains(err.Error(), "unpacks to more than") {
				reason = "unpacked_too_large"
			}
			return reason, err
		}
		remaining -= int64(len(content))

		perm := fs.FileMode(0o644)
		if f.Mode()&0o111 != 0 {
			perm = 0o755
		}
		if err := target.WriteFile(ctx, content, perm); err != nil {
			return "fs_error", fmt.Errorf("failed to write %q: %w", rel, err)
		}
	}
	return "", nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.readArchiveFile @0x14313ae80 pclntab_size=992 conf=high
func readArchiveFile(f *zip.File, remaining int64) ([]byte, error) {
	rc, err := f.Open()
	if err != nil {
		return nil, fmt.Errorf("failed to open %q in archive: %w", f.Name, err)
	}
	// Folds readArchiveFile.deferwrap1 @0x14313d900 (size=64).
	defer rc.Close()

	data, err := io.ReadAll(io.LimitReader(rc, remaining+1))
	if err != nil {
		return nil, fmt.Errorf("failed to read %q in archive: %w", f.Name, err)
	}
	if int64(len(data)) > remaining {
		return nil, fmt.Errorf("archive unpacks to more than %d bytes", maxUnpackedSize)
	}
	return data, nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.archiveRoot @0x14313b260 pclntab_size=288 conf=high
func archiveRoot(names []string) string {
	var root string
	for _, name := range names {
		if name == "" {
			continue
		}
		idx := strings.Index(name, "/")
		if idx < 0 {
			return ""
		}
		prefix := name[:idx+1]
		if root == "" {
			root = prefix
		} else if root != prefix {
			return ""
		}
	}
	return root
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.normalizeArchiveName @0x14313b380 pclntab_size=128 conf=high
func normalizeArchiveName(name string) string {
	name = strings.ReplaceAll(name, `\`, `/`)
	return strings.TrimPrefix(name, "./")
}

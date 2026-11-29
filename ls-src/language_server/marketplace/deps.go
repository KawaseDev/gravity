// Package marketplace restores google3/third_party/jetski/language_server/marketplace/marketplace
// from language-server.exe.
//
// Stand-in types and helpers in this file mirror unrestored sibling packages
// (oneharness/internal/fs, cortex/customizations, marketplaceinterface, and
// security/safearchive/zip) so the package builds and tests standalone.
package marketplace

import (
	"archive/zip"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"io/fs"
	"net/url"
	"os"
	"path"
	"path/filepath"
	"regexp"
	"strings"
	"unicode"

	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
)

// ---------------------------------------------------------------------------
// marketplaceinterface stand-ins
// ---------------------------------------------------------------------------

// Client mirrors google3/third_party/jetski/language_server/marketplace/marketplaceinterface.Client.
type Client interface {
	SearchMarketplace(ctx context.Context, req *lspb.SearchMarketplaceRequest) (*lspb.SearchMarketplaceResponse, error)
}

// FeaturedPlugins mirrors marketplaceinterface.FeaturedPlugins.
type FeaturedPlugins interface {
	Featured(ctx context.Context) []FeaturedShelf
}

// FeaturedShelf mirrors marketplaceinterface.FeaturedShelf (size=56).
type FeaturedShelf struct {
	Name        string
	Description string
	Plugins     []FeaturedPlugin
}

// FeaturedPlugin mirrors marketplaceinterface.FeaturedPlugin (size=64).
type FeaturedPlugin struct {
	Marketplace string
	ID          string
	Name        string
	Description string
}

// ---------------------------------------------------------------------------
// oneharness/internal/fs and jetski/fs stand-ins
// ---------------------------------------------------------------------------

// ErrNotExist mirrors google3/third_party/jetski/fs/fs.ErrNotExist (@0x14c86fc80).
// Wrapping os.ErrNotExist lets errors.Is match both ErrNotExist and os.ErrNotExist.
var ErrNotExist = os.ErrNotExist

// FileSystem mirrors google3/third_party/oneharness/internal/fs/fs.FileSystem.
type FileSystem interface {
	AppDataDir() (FSPath, error)
	LocalPath(p string) (string, error)
	MkdirAll(ctx context.Context, p string, perm fs.FileMode) error
	ReadDir(ctx context.Context, name string) ([]fs.DirEntry, error)
	ReadFile(ctx context.Context, name string) ([]byte, error)
	Remove(ctx context.Context, name string) error
	RemoveAll(ctx context.Context, p string) error
	Rename(ctx context.Context, oldpath, newpath string) error
	Stat(ctx context.Context, name string) (fs.FileInfo, error)
	WriteFile(ctx context.Context, name string, data []byte, perm fs.FileMode) error
	AtomicWrite(ctx context.Context, name string, data []byte, perm fs.FileMode) error
	CopyDir(ctx context.Context, src, dst string) error
}

// FSPath mirrors google3/third_party/oneharness/internal/fs/fs.Path (size=32).
type FSPath struct {
	FS   FileSystem
	Path string
}

// String implements fmt.Stringer.
func (p FSPath) String() string { return p.Path }

// Join joins path segments onto p using the same filesystem.
func (p FSPath) Join(elem ...string) FSPath {
	parts := make([]string, 0, len(elem)+1)
	parts = append(parts, p.Path)
	parts = append(parts, elem...)
	return FSPath{FS: p.FS, Path: filepath.Join(parts...)}
}

// Dir returns the parent directory of p.
func (p FSPath) Dir() FSPath {
	return FSPath{FS: p.FS, Path: filepath.Dir(p.Path)}
}

// Name returns the base filename of p.
func (p FSPath) Name() string {
	return filepath.Base(p.Path)
}

// LocalPath resolves p to a local OS filesystem path.
func (p FSPath) LocalPath() (string, error) {
	if p.FS == nil {
		return p.Path, nil
	}
	return p.FS.LocalPath(p.Path)
}

// Stat stats p on its backing filesystem.
func (p FSPath) Stat(ctx context.Context) (fs.FileInfo, error) {
	if p.FS == nil {
		return os.Stat(p.Path)
	}
	return p.FS.Stat(ctx, p.Path)
}

// ReadFile reads p from its backing filesystem.
func (p FSPath) ReadFile(ctx context.Context) ([]byte, error) {
	if p.FS == nil {
		return os.ReadFile(p.Path)
	}
	return p.FS.ReadFile(ctx, p.Path)
}

// ReadDir lists directory entries in p.
func (p FSPath) ReadDir(ctx context.Context) ([]fs.DirEntry, error) {
	if p.FS == nil {
		return os.ReadDir(p.Path)
	}
	return p.FS.ReadDir(ctx, p.Path)
}

// WriteFile writes data to p.
func (p FSPath) WriteFile(ctx context.Context, data []byte, perm fs.FileMode) error {
	if p.FS == nil {
		return os.WriteFile(p.Path, data, perm)
	}
	return p.FS.WriteFile(ctx, p.Path, data, perm)
}

// AtomicWrite writes data atomically to p.
func (p FSPath) AtomicWrite(ctx context.Context, data []byte, perm fs.FileMode) error {
	if p.FS == nil {
		return atomicWriteLocal(p.Path, data, perm)
	}
	return p.FS.AtomicWrite(ctx, p.Path, data, perm)
}

// MkdirAll creates directory p and any parents.
func (p FSPath) MkdirAll(ctx context.Context, perm fs.FileMode) error {
	if p.FS == nil {
		return os.MkdirAll(p.Path, perm)
	}
	return p.FS.MkdirAll(ctx, p.Path, perm)
}

// Remove deletes a single file or empty directory p.
func (p FSPath) Remove(ctx context.Context) error {
	if p.FS == nil {
		return os.Remove(p.Path)
	}
	return p.FS.Remove(ctx, p.Path)
}

// RemoveAll deletes p and all children.
func (p FSPath) RemoveAll(ctx context.Context) error {
	if p.FS == nil {
		return os.RemoveAll(p.Path)
	}
	return p.FS.RemoveAll(ctx, p.Path)
}

// CopyDir recursively copies directory p to dst.
func (p FSPath) CopyDir(ctx context.Context, dst FSPath) error {
	if p.FS == nil {
		return copyDirLocal(p.Path, dst.Path)
	}
	return p.FS.CopyDir(ctx, p.Path, dst.Path)
}

// renamePath mirrors oneharness/internal/fs.Rename(ctx, old, new).
func renamePath(ctx context.Context, oldPath, newPath FSPath) error {
	if oldPath.FS == nil {
		return os.Rename(oldPath.Path, newPath.Path)
	}
	return oldPath.FS.Rename(ctx, oldPath.Path, newPath.Path)
}

// LocalFS is a standard OS-backed implementation of FileSystem for tests and
// local operation.
type LocalFS struct {
	AppData string
}

func (l *LocalFS) AppDataDir() (FSPath, error) {
	if l.AppData == "" {
		return FSPath{}, errors.New("app data directory not configured")
	}
	return FSPath{FS: l, Path: l.AppData}, nil
}

func (l *LocalFS) LocalPath(p string) (string, error) { return p, nil }
func (l *LocalFS) MkdirAll(_ context.Context, p string, perm fs.FileMode) error {
	return os.MkdirAll(p, perm)
}
func (l *LocalFS) ReadDir(_ context.Context, name string) ([]fs.DirEntry, error) {
	return os.ReadDir(name)
}
func (l *LocalFS) ReadFile(_ context.Context, name string) ([]byte, error) {
	return os.ReadFile(name)
}
func (l *LocalFS) Remove(_ context.Context, name string) error { return os.Remove(name) }
func (l *LocalFS) RemoveAll(_ context.Context, p string) error { return os.RemoveAll(p) }
func (l *LocalFS) Rename(_ context.Context, o, n string) error { return os.Rename(o, n) }
func (l *LocalFS) Stat(_ context.Context, name string) (fs.FileInfo, error) {
	return os.Stat(name)
}
func (l *LocalFS) WriteFile(_ context.Context, name string, data []byte, perm fs.FileMode) error {
	return os.WriteFile(name, data, perm)
}
func (l *LocalFS) AtomicWrite(_ context.Context, name string, data []byte, perm fs.FileMode) error {
	return atomicWriteLocal(name, data, perm)
}
func (l *LocalFS) CopyDir(_ context.Context, src, dst string) error {
	return copyDirLocal(src, dst)
}

func atomicWriteLocal(dst string, data []byte, perm fs.FileMode) error {
	dir := filepath.Dir(dst)
	tmp, err := os.CreateTemp(dir, ".tmp-*")
	if err != nil {
		return err
	}
	tmpName := tmp.Name()
	if _, err := tmp.Write(data); err != nil {
		_ = tmp.Close()
		_ = os.Remove(tmpName)
		return err
	}
	if err := tmp.Chmod(perm); err != nil {
		_ = tmp.Close()
		_ = os.Remove(tmpName)
		return err
	}
	if err := tmp.Close(); err != nil {
		_ = os.Remove(tmpName)
		return err
	}
	if err := os.Rename(tmpName, dst); err != nil {
		_ = os.Remove(tmpName)
		return err
	}
	return nil
}

func copyDirLocal(src, dst string) error {
	return filepath.WalkDir(src, func(p string, d fs.DirEntry, err error) error {
		if err != nil {
			return err
		}
		rel, err := filepath.Rel(src, p)
		if err != nil {
			return err
		}
		target := filepath.Join(dst, rel)
		if d.IsDir() {
			return os.MkdirAll(target, 0o755)
		}
		info, err := d.Info()
		if err != nil {
			return err
		}
		if info.Mode()&os.ModeSymlink != 0 {
			linkTarget, err := os.Readlink(p)
			if err != nil {
				return err
			}
			return os.Symlink(linkTarget, target)
		}
		in, err := os.Open(p)
		if err != nil {
			return err
		}
		defer in.Close()
		out, err := os.OpenFile(target, os.O_CREATE|os.O_WRONLY|os.O_TRUNC, info.Mode().Perm())
		if err != nil {
			return err
		}
		_, copyErr := io.Copy(out, in)
		closeErr := out.Close()
		if copyErr != nil {
			return copyErr
		}
		return closeErr
	})
}

// ---------------------------------------------------------------------------
// cortex/customizations stand-ins (behavior verified from binary)
// ---------------------------------------------------------------------------

// kebabCaseRe mirrors customizations kebab-case regexp global @0x14c867310.
var kebabCaseRe = regexp.MustCompile(`^[a-z0-9]+(-[a-z0-9]+)*$`)

// SanitizeHTTPSURL mirrors customizations.SanitizeHTTPSURL.
func SanitizeHTTPSURL(s string) string {
	s = strings.TrimSpace(s)
	if len(s) < 8 || !strings.EqualFold(s[:8], "https://") {
		return ""
	}
	s = "https://" + s[8:]
	u, err := url.Parse(s)
	if err != nil || u.Scheme != "https" || u.Hostname() == "" {
		return ""
	}
	return s
}

// PluginAuthorJSON mirrors customizations.PluginAuthorJSON.
type PluginAuthorJSON struct {
	Name string `json:"name"`
	URL  string `json:"url"`
}

// Proto mirrors customizations.PluginAuthorJSON.Proto.
func (a PluginAuthorJSON) Proto() *cortexpb.PluginAuthor {
	name := strings.TrimSpace(a.Name)
	if name == "" {
		return nil
	}
	return &cortexpb.PluginAuthor{
		Name: name,
		Url:  SanitizeHTTPSURL(a.URL),
	}
}

// LenientString mirrors customizations.LenientString: accepts JSON strings and
// silently yields "" for other valid JSON values (null, objects, numbers, arrays).
type LenientString string

// UnmarshalJSON implements json.Unmarshaler.
func (ls *LenientString) UnmarshalJSON(b []byte) error {
	var s string
	if err := json.Unmarshal(b, &s); err == nil {
		*ls = LenientString(s)
		return nil
	} else if json.Valid(b) {
		*ls = ""
		return nil
	} else {
		return err
	}
}

// RepoURLJSON mirrors customizations.RepoURLJSON: accepts either a JSON string
// or an object with a "url" field.
type RepoURLJSON string

// UnmarshalJSON implements json.Unmarshaler.
func (r *RepoURLJSON) UnmarshalJSON(b []byte) error {
	trimmed := strings.TrimSpace(string(b))
	if strings.HasPrefix(trimmed, `"`) {
		var s string
		if err := json.Unmarshal(b, &s); err != nil {
			return err
		}
		*r = RepoURLJSON(s)
		return nil
	}
	if strings.HasPrefix(trimmed, `{`) {
		var obj struct {
			URL LenientString `json:"url"`
		}
		if err := json.Unmarshal(b, &obj); err != nil {
			return err
		}
		*r = RepoURLJSON(obj.URL)
		return nil
	}
	if json.Valid(b) {
		*r = ""
		return nil
	}
	var s string
	return json.Unmarshal(b, &s)
}

// PluginKillSwitch mirrors customizations.PluginKillSwitch.
type PluginKillSwitch struct {
	// CheckFunc allows callers and tests to inject custom kill-switch rules.
	// When nil, Banned maps "marketplace|id" or "marketplace|id|version" -> reason.
	CheckFunc func(marketplace, id, version string) (string, bool)
	Banned    map[string]string
}

// Check mirrors (*customizations.PluginKillSwitch).Check.
func (ks *PluginKillSwitch) Check(marketplace, id, version string) (string, bool) {
	if ks == nil || marketplace == "" || id == "" {
		return "", false
	}
	if ks.CheckFunc != nil {
		return ks.CheckFunc(marketplace, id, version)
	}
	if ks.Banned == nil {
		return "", false
	}
	if reason, ok := ks.Banned[marketplace+"|"+id+"|"+version]; ok {
		return reason, true
	}
	if reason, ok := ks.Banned[marketplace+"|"+id]; ok {
		return reason, true
	}
	return "", false
}

// PluginManifest mirrors the subset of customizations.PluginManifest read by
// ReadBundleMembers (+0xb8 BundleMembers []string).
type PluginManifest struct {
	BundleMembers []string
}

// ReadPluginManifest mirrors customizations.ReadPluginManifest.
func ReadPluginManifest(ctx context.Context, dir FSPath) (*PluginManifest, error) {
	data, err := dir.Join("plugin.json").ReadFile(ctx)
	if err != nil {
		return nil, err
	}
	var raw bundleManifestJSON
	if err := json.Unmarshal(data, &raw); err != nil {
		return nil, err
	}
	var members []string
	if ext, ok := raw.Extensions["com.google.antigravity"]; ok {
		members = ext.Bundle
	}
	return &PluginManifest{BundleMembers: members}, nil
}

// ---------------------------------------------------------------------------
// google3/security/safearchive/zip stand-in (behavior verified from binary)
// ---------------------------------------------------------------------------

// safeZipReader mirrors google3/security/safearchive/zip.Reader.
type safeZipReader struct {
	File []*zip.File
}

// newSafeZipReader mirrors google3/security/safearchive/zip.NewReader with its
// default security policy (path sanitization, no traversal / absolute paths /
// symlinks / case-insensitive collisions / Windows 8.3 short-name spoofing).
func newSafeZipReader(r io.ReaderAt, size int64) (*safeZipReader, error) {
	zr, err := zip.NewReader(r, size)
	if err != nil {
		return nil, err
	}
	seenLower := make(map[string]struct{}, len(zr.File))
	for _, f := range zr.File {
		if f.Mode()&os.ModeSymlink != 0 {
			return nil, fmt.Errorf("unsafe symlink entry %q in archive", f.Name)
		}
		if f.Mode()&(os.ModeDevice|os.ModeCharDevice|os.ModeNamedPipe|os.ModeSocket) != 0 {
			return nil, fmt.Errorf("unsafe special file %q in archive", f.Name)
		}
		clean, err := sanitizeZipPath(f.Name)
		if err != nil {
			return nil, err
		}
		lower := strings.ToLower(clean)
		if _, dup := seenLower[lower]; dup {
			return nil, fmt.Errorf("case-insensitive duplicate entry %q in archive", f.Name)
		}
		seenLower[lower] = struct{}{}
	}
	return &safeZipReader{File: zr.File}, nil
}

var windowsShortNameRe = regexp.MustCompile(`~[0-9]+(\.|$)`)

func sanitizeZipPath(raw string) (string, error) {
	if raw == "" {
		return "", errors.New("empty archive entry name")
	}
	if strings.ContainsRune(raw, '\x00') {
		return "", fmt.Errorf("null byte in archive entry %q", raw)
	}
	p := strings.ReplaceAll(raw, `\`, `/`)
	if strings.HasPrefix(p, "/") {
		return "", fmt.Errorf("absolute path %q in archive", raw)
	}
	// Reject Windows drive letters like C:...
	if len(p) >= 2 && unicode.IsLetter(rune(p[0])) && p[1] == ':' {
		return "", fmt.Errorf("drive-letter path %q in archive", raw)
	}
	p = strings.TrimPrefix(p, "./")
	for _, seg := range strings.Split(p, "/") {
		if seg == ".." {
			return "", fmt.Errorf("path traversal %q in archive", raw)
		}
		if windowsShortNameRe.MatchString(seg) {
			return "", fmt.Errorf("unsafe short filename %q in archive", raw)
		}
	}
	cleaned := path.Clean(p)
	if cleaned == ".." || strings.HasPrefix(cleaned, "../") || strings.HasPrefix(cleaned, "/") {
		return "", fmt.Errorf("unsafe cleaned path %q in archive", raw)
	}
	return cleaned, nil
}

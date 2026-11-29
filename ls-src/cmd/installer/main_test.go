package main

import (
	"archive/zip"
	"os"
	"path/filepath"
	"testing"
)

func TestInstallerParseArgsAndZipExtraction(t *testing.T) {
	opts := parseArgs([]string{"/S", `/D=C:\Custom\Antigravity`, "-no-launch", "-no-shortcuts", "-no-registry"})
	if !opts.silent || !opts.noLaunch || !opts.noShortcuts || !opts.noRegistry {
		t.Fatalf("unexpected parsed flags: %+v", opts)
	}
	if opts.installDir != `C:\Custom\Antigravity` {
		t.Fatalf("installDir = %q, want C:\\Custom\\Antigravity", opts.installDir)
	}

	// Create a valid payload zip and verify extraction.
	tmp := t.TempDir()
	zipPath := filepath.Join(tmp, "payload.zip")
	zf, err := os.Create(zipPath)
	if err != nil {
		t.Fatal(err)
	}
	zw := zip.NewWriter(zf)
	w1, _ := zw.Create("Antigravity.exe")
	_, _ = w1.Write([]byte("MZfake-exe"))
	w2, _ := zw.Create("resources/web/index.html")
	_, _ = w2.Write([]byte("<html>Antigravity</html>"))
	if err := zw.Close(); err != nil {
		t.Fatal(err)
	}
	_ = zf.Close()

	dest := filepath.Join(tmp, "installed")
	files, total, err := extractZipPayload(zipPath, dest)
	if err != nil {
		t.Fatalf("extractZipPayload failed: %v", err)
	}
	if files != 2 || total == 0 {
		t.Fatalf("files=%d total=%d, want 2 files", files, total)
	}
	if got, err := os.ReadFile(filepath.Join(dest, "resources", "web", "index.html")); err != nil || string(got) != "<html>Antigravity</html>" {
		t.Fatalf("extracted index.html mismatch: got=%q err=%v", string(got), err)
	}

	// Verify ZipSlip traversal entries are rejected.
	badZip := filepath.Join(tmp, "bad.zip")
	bf, _ := os.Create(badZip)
	bw := zip.NewWriter(bf)
	wb, _ := bw.Create("../evil.txt")
	_, _ = wb.Write([]byte("nope"))
	_ = bw.Close()
	_ = bf.Close()
	if _, _, err := extractZipPayload(badZip, filepath.Join(tmp, "dest2")); err == nil {
		t.Fatal("expected ZipSlip traversal error, got nil")
	}
}

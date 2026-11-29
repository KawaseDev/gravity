// Command installer implements the standalone Windows installer & uninstaller
// for Antigravity Desktop. When packaged by scripts/build-installer.ps1, the
// compressed application bundle (Antigravity.exe, Electron runtime, resources/app,
// resources/bin/language_server.exe, resources/web) is appended as a standard ZIP
// payload directly to this PE executable, creating a single self-extracting
// Antigravity-Setup-<version>-x64.exe.
package main

import (
	"archive/zip"
	"debug/pe"
	"errors"
	"flag"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"strings"
)

var (
	appName    = "Antigravity"
	appVersion = "2.34.0"
	appUserID  = "com.google.antigravity"
)

type installOptions struct {
	installDir  string
	payloadPath string
	silent      bool
	uninstall   bool
	noLaunch    bool
	noShortcuts bool
	noRegistry  bool
}

func defaultInstallDir() string {
	if local := strings.TrimSpace(os.Getenv("LOCALAPPDATA")); local != "" {
		return filepath.Join(local, "Programs", appName)
	}
	home, _ := os.UserHomeDir()
	return filepath.Join(home, "Programs", appName)
}

func parseArgs(args []string) installOptions {
	// Support NSIS-style /S and /D=... flags in addition to standard Go flags.
	var norm []string
	var nsisDir string
	for i := 0; i < len(args); i++ {
		a := args[i]
		switch {
		case strings.EqualFold(a, "/S"):
			norm = append(norm, "-silent")
		case strings.HasPrefix(strings.ToUpper(a), "/D="):
			nsisDir = strings.Trim(a[3:], `"`)
		default:
			norm = append(norm, a)
		}
	}

	fs := flag.NewFlagSet("antigravity-setup", flag.ContinueOnError)
	var opts installOptions
	fs.StringVar(&opts.installDir, "install-dir", "", "Target installation directory")
	fs.StringVar(&opts.payloadPath, "payload", "", "Optional external zip payload path (defaults to embedded self-extracting payload)")
	fs.BoolVar(&opts.silent, "silent", false, "Run silently without interactive prompts")
	fs.BoolVar(&opts.uninstall, "uninstall", false, "Uninstall Antigravity from the target directory")
	fs.BoolVar(&opts.noLaunch, "no-launch", false, "Do not launch Antigravity after installation")
	fs.BoolVar(&opts.noShortcuts, "no-shortcuts", false, "Skip creating Start Menu and Desktop shortcuts")
	fs.BoolVar(&opts.noRegistry, "no-registry", false, "Skip registering Add/Remove Programs and antigravity:// protocol")
	_ = fs.Parse(norm)

	if opts.installDir == "" && nsisDir != "" {
		opts.installDir = nsisDir
	}
	if opts.installDir == "" {
		if opts.uninstall {
			if exe, err := os.Executable(); err == nil {
				dir := filepath.Dir(exe)
				if _, serr := os.Stat(filepath.Join(dir, "Antigravity.exe")); serr == nil {
					opts.installDir = dir
				}
			}
		}
		if opts.installDir == "" {
			opts.installDir = defaultInstallDir()
		}
	}
	return opts
}

func main() {
	opts := parseArgs(os.Args[1:])
	// If invoked as Uninstall.exe without explicit flags, default to uninstall mode.
	if exe, err := os.Executable(); err == nil {
		if strings.EqualFold(filepath.Base(exe), "Uninstall.exe") && !opts.uninstall && opts.payloadPath == "" {
			opts.uninstall = true
		}
	}

	var err error
	if opts.uninstall {
		err = runUninstall(opts)
	} else {
		err = runInstall(opts)
	}
	if err != nil {
		fmt.Fprintf(os.Stderr, "%s Setup error: %v\n", appName, err)
		if !opts.silent {
			showMessageBox(appName+" Setup", fmt.Sprintf("Operation failed:\n\n%v", err), true)
		}
		os.Exit(1)
	}
}

func runInstall(opts installOptions) error {
	exePath, err := os.Executable()
	if err != nil {
		return fmt.Errorf("locate installer executable: %w", err)
	}
	payloadZip := opts.payloadPath
	if payloadZip == "" {
		payloadZip = exePath
	}

	installDir, err := filepath.Abs(opts.installDir)
	if err != nil {
		return fmt.Errorf("resolve install directory: %w", err)
	}

	if !opts.silent {
		ok := confirmInstallDialog(
			fmt.Sprintf("%s %s Setup", appName, appVersion),
			fmt.Sprintf("Install %s %s to:\n\n%s\n\nClick OK to continue.", appName, appVersion, installDir),
		)
		if !ok {
			return nil
		}
	}

	fmt.Printf("Installing %s %s into %s ...\n", appName, appVersion, installDir)
	stopRunningProcesses(installDir)

	if err := os.MkdirAll(installDir, 0o755); err != nil {
		return fmt.Errorf("create install directory: %w", err)
	}
	fileCount, totalBytes, err := extractZipPayload(payloadZip, installDir)
	if err != nil {
		return err
	}
	fmt.Printf("Extracted %d files (%.1f MB).\n", fileCount, float64(totalBytes)/(1024*1024))

	// Ensure standalone Uninstall.exe exists (normally bundled cleanly inside the archive).
	uninstallExe := filepath.Join(installDir, "Uninstall.exe")
	if _, statErr := os.Stat(uninstallExe); statErr != nil {
		if err := writeUninstallerStub(exePath, uninstallExe); err != nil {
			fmt.Fprintf(os.Stderr, "warning: could not write Uninstall.exe: %v\n", err)
		}
	}

	mainExe := filepath.Join(installDir, "Antigravity.exe")
	iconPath := filepath.Join(installDir, "resources", "app", "icon.ico")
	if _, err := os.Stat(iconPath); err != nil {
		iconPath = mainExe
	}

	if !opts.noShortcuts {
		if err := createDesktopAndStartMenuShortcuts(mainExe, iconPath, installDir); err != nil {
			fmt.Fprintf(os.Stderr, "warning: shortcut creation failed: %v\n", err)
		}
	}
	if !opts.noRegistry {
		if err := registerWindowsIntegration(installDir, mainExe, iconPath, uninstallExe, totalBytes); err != nil {
			fmt.Fprintf(os.Stderr, "warning: registry registration failed: %v\n", err)
		}
	}

	fmt.Printf("%s %s installed successfully!\n", appName, appVersion)
	if !opts.noLaunch {
		if _, err := os.Stat(mainExe); err == nil {
			_ = launchInstalledApp(mainExe)
		}
	}
	return nil
}

func runUninstall(opts installOptions) error {
	installDir, err := filepath.Abs(opts.installDir)
	if err != nil {
		return err
	}
	if !opts.silent {
		ok := confirmInstallDialog(
			fmt.Sprintf("Uninstall %s", appName),
			fmt.Sprintf("Remove %s from:\n\n%s\n\nUser conversations in %%USERPROFILE%%\\.gemini will be kept. Continue?", appName, installDir),
		)
		if !ok {
			return nil
		}
	}

	fmt.Printf("Uninstalling %s from %s ...\n", appName, installDir)
	stopRunningProcesses(installDir)

	if !opts.noShortcuts {
		removeDesktopAndStartMenuShortcuts()
	}
	if !opts.noRegistry {
		unregisterWindowsIntegration()
	}

	if err := removeInstallDir(installDir); err != nil {
		return err
	}
	fmt.Printf("%s uninstalled successfully.\n", appName)
	if !opts.silent {
		showMessageBox(appName+" Uninstall", appName+" has been uninstalled.", false)
	}
	return nil
}

func extractZipPayload(zipPath, destDir string) (int, int64, error) {
	zr, err := zip.OpenReader(zipPath)
	if err != nil {
		return 0, 0, fmt.Errorf("open installer payload %q: %w", zipPath, err)
	}
	defer zr.Close()

	cleanDest := filepath.Clean(destDir)
	var files int
	var total int64

	for _, f := range zr.File {
		rel := filepath.Clean(filepath.FromSlash(f.Name))
		if rel == "." || rel == "" {
			continue
		}
		target := filepath.Join(cleanDest, rel)
		if !strings.HasPrefix(strings.ToLower(target), strings.ToLower(cleanDest+string(filepath.Separator))) &&
			!strings.EqualFold(target, cleanDest) {
			return files, total, fmt.Errorf("illegal path in installer archive: %q", f.Name)
		}
		if f.FileInfo().IsDir() {
			if err := os.MkdirAll(target, 0o755); err != nil {
				return files, total, err
			}
			continue
		}
		if err := os.MkdirAll(filepath.Dir(target), 0o755); err != nil {
			return files, total, err
		}
		rc, err := f.Open()
		if err != nil {
			return files, total, err
		}
		out, err := os.OpenFile(target, os.O_CREATE|os.O_WRONLY|os.O_TRUNC, f.Mode()|0o644)
		if err != nil {
			rc.Close()
			return files, total, err
		}
		n, copyErr := io.Copy(out, rc)
		closeErr := out.Close()
		rc.Close()
		if copyErr != nil {
			return files, total, copyErr
		}
		if closeErr != nil {
			return files, total, closeErr
		}
		files++
		total += n
	}
	if files == 0 {
		return 0, 0, errors.New("installer payload archive contains no files")
	}
	return files, total, nil
}

// writeUninstallerStub copies only the PE executable portion of selfPath (excluding any
// appended ZIP payload) to dstPath so Uninstall.exe stays tiny (~3 MB).
func writeUninstallerStub(selfPath, dstPath string) error {
	peEnd, err := computePEEndOffset(selfPath)
	if err != nil || peEnd <= 0 {
		return err
	}
	in, err := os.Open(selfPath)
	if err != nil {
		return err
	}
	defer in.Close()

	out, err := os.OpenFile(dstPath, os.O_CREATE|os.O_WRONLY|os.O_TRUNC, 0o755)
	if err != nil {
		return err
	}
	_, copyErr := io.CopyN(out, in, peEnd)
	closeErr := out.Close()
	if copyErr != nil {
		return copyErr
	}
	return closeErr
}

func computePEEndOffset(path string) (int64, error) {
	f, err := pe.Open(path)
	if err != nil {
		return 0, err
	}
	defer f.Close()
	var maxEnd int64
	for _, sec := range f.Sections {
		end := int64(sec.Offset) + int64(sec.Size)
		if end > maxEnd {
			maxEnd = end
		}
	}
	return maxEnd, nil
}

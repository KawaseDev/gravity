//go:build windows

package main

import (
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"syscall"
	"unsafe"
)

var (
	user32          = syscall.NewLazyDLL("user32.dll")
	procMessageBoxW = user32.NewProc("MessageBoxW")
)

const (
	mbOK              = 0x00000000
	mbOKCancel        = 0x00000001
	mbIconError       = 0x00000010
	mbIconInformation = 0x00000040
	idOK              = 1
)

func showMessageBox(title, body string, isErr bool) {
	tPtr, _ := syscall.UTF16PtrFromString(title)
	bPtr, _ := syscall.UTF16PtrFromString(body)
	flags := uintptr(mbOK | mbIconInformation)
	if isErr {
		flags = uintptr(mbOK | mbIconError)
	}
	_, _, _ = procMessageBoxW.Call(0, uintptr(unsafe.Pointer(bPtr)), uintptr(unsafe.Pointer(tPtr)), flags)
}

func confirmInstallDialog(title, body string) bool {
	tPtr, _ := syscall.UTF16PtrFromString(title)
	bPtr, _ := syscall.UTF16PtrFromString(body)
	ret, _, _ := procMessageBoxW.Call(0, uintptr(unsafe.Pointer(bPtr)), uintptr(unsafe.Pointer(tPtr)), uintptr(mbOKCancel|mbIconInformation))
	return ret == idOK
}

func stopRunningProcesses(installDir string) {
	// Best-effort stop any running Antigravity.exe / language_server.exe located under installDir.
	norm := strings.ReplaceAll(strings.ToLower(filepath.Clean(installDir)), "'", "''")
	ps := fmt.Sprintf(`$dir = '%s'; Get-CimInstance Win32_Process | Where-Object { $_.ExecutablePath -and $_.ExecutablePath.ToLower().StartsWith($dir) } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }`, norm)
	cmd := exec.Command("powershell.exe", "-NoProfile", "-NonInteractive", "-WindowStyle", "Hidden", "-Command", ps)
	_ = cmd.Run()
}

func createDesktopAndStartMenuShortcuts(mainExe, iconPath, workDir string) error {
	startMenu := filepath.Join(os.Getenv("APPDATA"), "Microsoft", "Windows", "Start Menu", "Programs", appName+".lnk")
	desktop := filepath.Join(os.Getenv("USERPROFILE"), "Desktop", appName+".lnk")
	esc := func(s string) string { return strings.ReplaceAll(s, "'", "''") }
	ps := fmt.Sprintf(`
$ws = New-Object -ComObject WScript.Shell
foreach ($lnk in @('%s', '%s')) {
    $dir = Split-Path -Parent $lnk
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
    $s = $ws.CreateShortcut($lnk)
    $s.TargetPath = '%s'
    $s.WorkingDirectory = '%s'
    $s.IconLocation = '%s,0'
    $s.Description = '%s'
    $s.Save()
}
`, esc(startMenu), esc(desktop), esc(mainExe), esc(workDir), esc(iconPath), esc(appName))
	cmd := exec.Command("powershell.exe", "-NoProfile", "-NonInteractive", "-WindowStyle", "Hidden", "-Command", ps)
	if out, err := cmd.CombinedOutput(); err != nil {
		return fmt.Errorf("%w: %s", err, strings.TrimSpace(string(out)))
	}
	return nil
}

func removeDesktopAndStartMenuShortcuts() {
	for _, p := range []string{
		filepath.Join(os.Getenv("APPDATA"), "Microsoft", "Windows", "Start Menu", "Programs", appName+".lnk"),
		filepath.Join(os.Getenv("USERPROFILE"), "Desktop", appName+".lnk"),
	} {
		_ = os.Remove(p)
	}
}

func registerWindowsIntegration(installDir, mainExe, iconPath, uninstallExe string, totalBytes int64) error {
	uninstallKey := `HKCU\Software\Microsoft\Windows\CurrentVersion\Uninstall\` + appName
	estKB := fmt.Sprintf("%d", totalBytes/1024)
	cmds := [][]string{
		{"add", uninstallKey, "/v", "DisplayName", "/t", "REG_SZ", "/d", appName, "/f"},
		{"add", uninstallKey, "/v", "DisplayVersion", "/t", "REG_SZ", "/d", appVersion, "/f"},
		{"add", uninstallKey, "/v", "Publisher", "/t", "REG_SZ", "/d", "Google", "/f"},
		{"add", uninstallKey, "/v", "InstallLocation", "/t", "REG_SZ", "/d", installDir, "/f"},
		{"add", uninstallKey, "/v", "DisplayIcon", "/t", "REG_SZ", "/d", iconPath, "/f"},
		{"add", uninstallKey, "/v", "UninstallString", "/t", "REG_SZ", "/d", fmt.Sprintf(`"%s" -uninstall`, uninstallExe), "/f"},
		{"add", uninstallKey, "/v", "QuietUninstallString", "/t", "REG_SZ", "/d", fmt.Sprintf(`"%s" -uninstall -silent`, uninstallExe), "/f"},
		{"add", uninstallKey, "/v", "EstimatedSize", "/t", "REG_DWORD", "/d", estKB, "/f"},
		{"add", uninstallKey, "/v", "NoModify", "/t", "REG_DWORD", "/d", "1", "/f"},
		{"add", uninstallKey, "/v", "NoRepair", "/t", "REG_DWORD", "/d", "1", "/f"},
		// Register antigravity:// URL protocol handler
		{"add", `HKCU\Software\Classes\antigravity`, "/ve", "/t", "REG_SZ", "/d", "URL:Antigravity Protocol", "/f"},
		{"add", `HKCU\Software\Classes\antigravity`, "/v", "URL Protocol", "/t", "REG_SZ", "/d", "", "/f"},
		{"add", `HKCU\Software\Classes\antigravity\DefaultIcon`, "/ve", "/t", "REG_SZ", "/d", fmt.Sprintf(`"%s",0`, iconPath), "/f"},
		{"add", `HKCU\Software\Classes\antigravity\shell\open\command`, "/ve", "/t", "REG_SZ", "/d", fmt.Sprintf(`"%s" "%%1"`, mainExe), "/f"},
	}
	for _, args := range cmds {
		cmd := exec.Command("reg.exe", args...)
		if out, err := cmd.CombinedOutput(); err != nil {
			return fmt.Errorf("reg %v: %w (%s)", args, err, strings.TrimSpace(string(out)))
		}
	}
	return nil
}

func unregisterWindowsIntegration() {
	for _, key := range []string{
		`HKCU\Software\Microsoft\Windows\CurrentVersion\Uninstall\` + appName,
		`HKCU\Software\Classes\antigravity`,
	} {
		_ = exec.Command("reg.exe", "delete", key, "/f").Run()
	}
}

func launchInstalledApp(mainExe string) error {
	cmd := exec.Command(mainExe)
	cmd.Dir = filepath.Dir(mainExe)
	return cmd.Start()
}

func removeInstallDir(installDir string) error {
	// If running from Uninstall.exe inside installDir, schedule self-deletion after exit.
	selfExe, _ := os.Executable()
	selfAbs, _ := filepath.Abs(selfExe)
	cleanDir := filepath.Clean(installDir)
	if strings.HasPrefix(strings.ToLower(selfAbs), strings.ToLower(cleanDir+string(filepath.Separator))) {
		// Remove everything except selfExe right now, then spawn a detached cmd to remove installDir.
		entries, _ := os.ReadDir(cleanDir)
		for _, e := range entries {
			p := filepath.Join(cleanDir, e.Name())
			if strings.EqualFold(p, selfAbs) {
				continue
			}
			_ = os.RemoveAll(p)
		}
		cmd := exec.Command("cmd.exe", "/c", fmt.Sprintf(`ping 127.0.0.1 -n 3 > nul & rmdir /s /q "%s"`, cleanDir))
		cmd.Dir = os.TempDir()
		_ = cmd.Start()
		return nil
	}
	return os.RemoveAll(cleanDir)
}

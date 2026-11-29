//go:build !windows

package main

import (
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
)

func showMessageBox(title, body string, isErr bool) {
	if isErr {
		fmt.Fprintf(os.Stderr, "[%s] %s\n", title, body)
	} else {
		fmt.Printf("[%s] %s\n", title, body)
	}
}

func confirmInstallDialog(title, body string) bool {
	fmt.Printf("[%s] %s\n", title, body)
	return true
}

func stopRunningProcesses(installDir string) {}

func createDesktopAndStartMenuShortcuts(mainExe, iconPath, workDir string) error { return nil }

func removeDesktopAndStartMenuShortcuts() {}

func registerWindowsIntegration(installDir, mainExe, iconPath, uninstallExe string, totalBytes int64) error {
	return nil
}

func unregisterWindowsIntegration() {}

func launchInstalledApp(mainExe string) error {
	cmd := exec.Command(mainExe)
	cmd.Dir = filepath.Dir(mainExe)
	return cmd.Start()
}

func removeInstallDir(installDir string) error {
	return os.RemoveAll(installDir)
}

package codeassistclient

import (
	"context"
	"os"
	"os/exec"
	"strings"
	"time"
)

// envDetector checks whether the current runtime environment lacks a usable OS keyring.
type envDetector interface {
	Name() string
	Detect() bool
}

type containerDetector struct{}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.containerDetector.Name @0x142d83420 pclntab_size=32 conf=high
func (containerDetector) Name() string { return "container environment" }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.containerDetector.Detect @0x142d83440 pclntab_size=256 conf=high
func (containerDetector) Detect() bool {
	if _, err := os.Stat("/.dockerenv"); err == nil {
		return true
	}
	data, err := os.ReadFile("/proc/1/cgroup")
	if err != nil {
		return false
	}
	content := string(data)
	return strings.Contains(content, "docker") ||
		strings.Contains(content, "containerd") ||
		strings.Contains(content, "kubepods")
}

type dbusDetector struct{}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.dbusDetector.Name @0x142d83540 pclntab_size=32 conf=high
func (dbusDetector) Name() string { return "no D-Bus session bus" }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.dbusDetector.Detect @0x142d83560 pclntab_size=32 conf=high
func (dbusDetector) Detect() bool {
	// On Windows builds, dbusDetector.Detect compiles directly to `return false`.
	return false
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.probeDarwinKeychainUnlocked @0x142d83580 pclntab_size=192 conf=high
func probeDarwinKeychainUnlocked() bool {
	ctx, cancel := context.WithTimeout(context.Background(), time.Second)
	defer cancel()
	return exec.CommandContext(ctx, "/usr/bin/security", "show-keychain-info").Run() == nil
}

type sshDetector struct {
	goos string
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.sshDetector.Name @0x142d83640 pclntab_size=32 conf=high
func (sshDetector) Name() string { return "SSH session" }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.sshDetector.Detect @0x142d83660 pclntab_size=192 conf=high
func (d sshDetector) Detect() bool {
	if os.Getenv("SSH_TTY") == "" && os.Getenv("SSH_CLIENT") == "" && os.Getenv("SSH_CONNECTION") == "" {
		return false
	}
	if d.goos == "darwin" {
		return !probeDarwinKeychainUnlocked()
	}
	return true
}

type androidDetector struct {
	goos string
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.androidDetector.Name @0x142d83720 pclntab_size=32 conf=high
func (androidDetector) Name() string { return "Android (no OS keyring)" }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.androidDetector.Detect @0x142d83740 pclntab_size=64 conf=high
func (d androidDetector) Detect() bool {
	return d.goos == "android"
}

type wslDetector struct{}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.wslDetector.Name @0x142d83780 pclntab_size=32 conf=high
func (wslDetector) Name() string { return "WSL environment" }

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.wslDetector.Detect @0x142d837a0 pclntab_size=224 conf=high
func (wslDetector) Detect() bool {
	if os.Getenv("WSL_DISTRO_NAME") != "" || os.Getenv("WSL_INTEROP") != "" {
		return true
	}
	data, err := os.ReadFile("/proc/sys/kernel/osrelease")
	if err != nil {
		return false
	}
	lower := strings.ToLower(string(data))
	return strings.Contains(lower, "microsoft") || strings.Contains(lower, "wsl")
}

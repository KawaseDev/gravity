//go:build !windows

package language_server

import (
	"errors"
	"io"
	"os"
	"os/exec"
	"path/filepath"
	"syscall"
)

type ptyProcess interface {
	Read(p []byte) (int, error)
	Write(p []byte) (int, error)
	Resize(cols, rows int) error
	Wait() (int, error)
	Close() error
	PID() int
	Title() string
}

type unixShellProcess struct {
	cmd   *exec.Cmd
	stdin io.WriteCloser
	pr    *io.PipeReader
	pw    *io.PipeWriter
	title string
}

func spawnInteractivePTY(cwd string, cols, rows int) (ptyProcess, error) {
	_ = cols
	_ = rows
	shell := os.Getenv("SHELL")
	if shell == "" {
		if _, err := exec.LookPath("/bin/bash"); err == nil {
			shell = "/bin/bash"
		} else {
			shell = "/bin/sh"
		}
	}
	cmd := exec.Command(shell)
	if cwd != "" {
		if fi, err := os.Stat(cwd); err == nil && fi.IsDir() {
			cmd.Dir = cwd
		}
	}
	cmd.Env = append(os.Environ(), "TERM=xterm-256color", "COLORTERM=truecolor")
	cmd.SysProcAttr = &syscall.SysProcAttr{Setsid: true}
	pr, pw := io.Pipe()
	cmd.Stdout = pw
	cmd.Stderr = pw
	stdin, err := cmd.StdinPipe()
	if err != nil {
		return nil, err
	}
	if err := cmd.Start(); err != nil {
		return nil, err
	}
	return &unixShellProcess{
		cmd:   cmd,
		stdin: stdin,
		pr:    pr,
		pw:    pw,
		title: filepath.Base(shell),
	}, nil
}

func (u *unixShellProcess) Read(b []byte) (int, error)  { return u.pr.Read(b) }
func (u *unixShellProcess) Write(b []byte) (int, error) { return u.stdin.Write(b) }
func (u *unixShellProcess) Resize(cols, rows int) error { return nil }
func (u *unixShellProcess) Title() string               { return u.title }
func (u *unixShellProcess) PID() int {
	if u.cmd != nil && u.cmd.Process != nil {
		return u.cmd.Process.Pid
	}
	return 0
}
func (u *unixShellProcess) Wait() (int, error) {
	err := u.cmd.Wait()
	_ = u.pw.Close()
	if err != nil {
		var ee *exec.ExitError
		if errors.As(err, &ee) {
			return ee.ExitCode(), nil
		}
		return 1, err
	}
	return 0, nil
}
func (u *unixShellProcess) Close() error {
	if u.cmd != nil && u.cmd.Process != nil {
		_ = syscall.Kill(-u.cmd.Process.Pid, syscall.SIGKILL)
		_ = u.cmd.Process.Kill()
	}
	_ = u.stdin.Close()
	_ = u.pw.Close()
	_ = u.pr.Close()
	return nil
}

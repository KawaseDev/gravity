//go:build windows

package language_server

import (
	"errors"
	"fmt"
	"io"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strings"
	"sync"
	"syscall"
	"unsafe"

	"golang.org/x/sys/windows"
)

const (
	procThreadAttributePseudoconsole = 0x00020016
	extendedStartupinfoPresent       = 0x00080000
)

var (
	kernel32DLL                      = windows.NewLazySystemDLL("kernel32.dll")
	procCreatePseudoConsole          = kernel32DLL.NewProc("CreatePseudoConsole")
	procResizePseudoConsole          = kernel32DLL.NewProc("ResizePseudoConsole")
	procClosePseudoConsole           = kernel32DLL.NewProc("ClosePseudoConsole")
	procInitializeProcThreadAttrList = kernel32DLL.NewProc("InitializeProcThreadAttributeList")
	procUpdateProcThreadAttribute    = kernel32DLL.NewProc("UpdateProcThreadAttribute")
	procDeleteProcThreadAttrList     = kernel32DLL.NewProc("DeleteProcThreadAttributeList")
)

type startupInfoEx struct {
	StartupInfo   windows.StartupInfo
	AttributeList uintptr
}

type ptyProcess interface {
	Read(p []byte) (int, error)
	Write(p []byte) (int, error)
	Resize(cols, rows int) error
	Wait() (int, error)
	Close() error
	PID() int
	Title() string
}

type conptyProcess struct {
	hPC      windows.Handle
	inWrite  *os.File
	outRead  *os.File
	procH    windows.Handle
	threadH  windows.Handle
	pid      int
	title    string
	closeMu  sync.Mutex
	closed   bool
	waitOnce sync.Once
	exitCode int
	waitErr  error
}

func resolveDefaultShellWindows() (exePath, cmdLine, title string) {
	// Prefer a direct Win32 PowerShell 7 installation (skip MSIX WindowsApps alias stubs,
	// whose launcher process exits immediately after spawning the store host).
	if pwsh, err := exec.LookPath("pwsh.exe"); err == nil && !strings.Contains(strings.ToLower(pwsh), `\windowsapps\`) {
		return pwsh, fmt.Sprintf(`"%s" -NoLogo`, pwsh), "pwsh"
	}
	if ps, err := exec.LookPath("powershell.exe"); err == nil {
		return ps, fmt.Sprintf(`"%s" -NoLogo`, ps), "powershell"
	}
	comspec := os.Getenv("COMSPEC")
	if comspec == "" {
		comspec = "cmd.exe"
	}
	return comspec, fmt.Sprintf(`"%s"`, comspec), strings.TrimSuffix(filepath.Base(comspec), filepath.Ext(comspec))
}

func packCoord(cols, rows int) uintptr {
	if cols <= 0 {
		cols = 120
	}
	if rows <= 0 {
		rows = 30
	}
	return uintptr(uint32(uint16(cols)) | (uint32(uint16(rows)) << 16))
}

func spawnInteractivePTY(cwd string, cols, rows int) (ptyProcess, error) {
	if p, err := spawnConPTY(cwd, cols, rows); err == nil {
		return p, nil
	}
	return spawnPipedShellFallback(cwd)
}

func spawnConPTY(cwd string, cols, rows int) (*conptyProcess, error) {
	if err := procCreatePseudoConsole.Find(); err != nil {
		return nil, err
	}
	if cols <= 0 {
		cols = 120
	}
	if rows <= 0 {
		rows = 30
	}

	// Create two anonymous pipes:
	//   ptyInRead   <-- inWrite  (host writes user keystrokes -> ConPTY reads)
	//   outRead     <-- ptyOutWrite (ConPTY writes VT output -> host reads)
	var ptyInRead, hostInWrite windows.Handle
	if err := windows.CreatePipe(&ptyInRead, &hostInWrite, nil, 0); err != nil {
		return nil, fmt.Errorf("CreatePipe(in): %w", err)
	}
	var hostOutRead, ptyOutWrite windows.Handle
	if err := windows.CreatePipe(&hostOutRead, &ptyOutWrite, nil, 0); err != nil {
		_ = windows.CloseHandle(ptyInRead)
		_ = windows.CloseHandle(hostInWrite)
		return nil, fmt.Errorf("CreatePipe(out): %w", err)
	}

	var hPC windows.Handle
	r1, _, callErr := procCreatePseudoConsole.Call(
		packCoord(cols, rows),
		uintptr(ptyInRead),
		uintptr(ptyOutWrite),
		0,
		uintptr(unsafe.Pointer(&hPC)),
	)
	// ConPTY duplicates the pipe ends it uses; close our copies of the console-side ends.
	_ = windows.CloseHandle(ptyInRead)
	_ = windows.CloseHandle(ptyOutWrite)
	if r1 != 0 {
		_ = windows.CloseHandle(hostInWrite)
		_ = windows.CloseHandle(hostOutRead)
		return nil, fmt.Errorf("CreatePseudoConsole failed: HRESULT=0x%x (%v)", r1, callErr)
	}

	// Prepare PROC_THREAD_ATTRIBUTE_LIST with PROC_THREAD_ATTRIBUTE_PSEUDOCONSOLE.
	var attrListSize uintptr
	_, _, _ = procInitializeProcThreadAttrList.Call(0, 1, 0, uintptr(unsafe.Pointer(&attrListSize)))
	if attrListSize == 0 {
		attrListSize = 64
	}
	attrBuf := make([]byte, attrListSize)
	attrPtr := uintptr(unsafe.Pointer(&attrBuf[0]))
	ok, _, err := procInitializeProcThreadAttrList.Call(attrPtr, 1, 0, uintptr(unsafe.Pointer(&attrListSize)))
	if ok == 0 {
		_, _, _ = procClosePseudoConsole.Call(uintptr(hPC))
		_ = windows.CloseHandle(hostInWrite)
		_ = windows.CloseHandle(hostOutRead)
		return nil, fmt.Errorf("InitializeProcThreadAttributeList: %w", err)
	}
	defer procDeleteProcThreadAttrList.Call(attrPtr)

	ok, _, err = procUpdateProcThreadAttribute.Call(
		attrPtr,
		0,
		procThreadAttributePseudoconsole,
		uintptr(hPC),
		unsafe.Sizeof(hPC),
		0,
		0,
	)
	if ok == 0 {
		_, _, _ = procClosePseudoConsole.Call(uintptr(hPC))
		_ = windows.CloseHandle(hostInWrite)
		_ = windows.CloseHandle(hostOutRead)
		return nil, fmt.Errorf("UpdateProcThreadAttribute: %w", err)
	}

	_, cmdLine, title := resolveDefaultShellWindows()
	cmdUTF16, err := windows.UTF16PtrFromString(cmdLine)
	if err != nil {
		_, _, _ = procClosePseudoConsole.Call(uintptr(hPC))
		_ = windows.CloseHandle(hostInWrite)
		_ = windows.CloseHandle(hostOutRead)
		return nil, err
	}
	var cwdUTF16 *uint16
	if cwd != "" {
		if fi, statErr := os.Stat(cwd); statErr == nil && fi.IsDir() {
			cwdUTF16, _ = windows.UTF16PtrFromString(cwd)
		}
	}

	var siEx startupInfoEx
	siEx.StartupInfo.Cb = uint32(unsafe.Sizeof(siEx))
	// Set STARTF_USESTDHANDLES with zero StdInput/StdOutput/StdError so the child
	// attaches its stdio to the ConPTY pseudo-console rather than inheriting any
	// redirected pipes from the parent process (matches Microsoft ConPTY / node-pty).
	siEx.StartupInfo.Flags = windows.STARTF_USESTDHANDLES
	siEx.AttributeList = attrPtr

	envBlock := buildWindowsEnvBlock(map[string]string{
		"TERM":      "xterm-256color",
		"COLORTERM": "truecolor",
	})
	var envPtr *uint16
	if len(envBlock) > 0 {
		envPtr = &envBlock[0]
	}

	var pi windows.ProcessInformation
	flags := uint32(extendedStartupinfoPresent | windows.CREATE_UNICODE_ENVIRONMENT)
	err = windows.CreateProcess(
		nil,
		cmdUTF16,
		nil,
		nil,
		false,
		flags,
		envPtr,
		cwdUTF16,
		&siEx.StartupInfo,
		&pi,
	)
	runtime.KeepAlive(attrBuf)
	runtime.KeepAlive(envBlock)
	if err != nil {
		_, _, _ = procClosePseudoConsole.Call(uintptr(hPC))
		_ = windows.CloseHandle(hostInWrite)
		_ = windows.CloseHandle(hostOutRead)
		return nil, fmt.Errorf("CreateProcess(ConPTY): %w", err)
	}

	return &conptyProcess{
		hPC:     hPC,
		inWrite: os.NewFile(uintptr(hostInWrite), "conpty-in"),
		outRead: os.NewFile(uintptr(hostOutRead), "conpty-out"),
		procH:   pi.Process,
		threadH: pi.Thread,
		pid:     int(pi.ProcessId),
		title:   title,
	}, nil
}

func buildWindowsEnvBlock(overrides map[string]string) []uint16 {
	env := make(map[string]string)
	var keys []string
	for _, kv := range os.Environ() {
		if idx := strings.IndexByte(kv, '='); idx > 0 {
			k := kv[:idx]
			v := kv[idx+1:]
			env[strings.ToUpper(k)] = k + "=" + v
			keys = append(keys, strings.ToUpper(k))
		}
	}
	for k, v := range overrides {
		uk := strings.ToUpper(k)
		if _, exists := env[uk]; !exists {
			keys = append(keys, uk)
		}
		env[uk] = k + "=" + v
	}
	var block []uint16
	seen := make(map[string]bool, len(keys))
	for _, uk := range keys {
		if seen[uk] {
			continue
		}
		seen[uk] = true
		u16, err := windows.UTF16FromString(env[uk])
		if err == nil {
			block = append(block, u16...)
		}
	}
	block = append(block, 0)
	return block
}

func (c *conptyProcess) Read(p []byte) (int, error) {
	return c.outRead.Read(p)
}

func (c *conptyProcess) Write(p []byte) (int, error) {
	c.closeMu.Lock()
	closed := c.closed
	c.closeMu.Unlock()
	if closed {
		return 0, io.ErrClosedPipe
	}
	return c.inWrite.Write(p)
}

func (c *conptyProcess) Resize(cols, rows int) error {
	c.closeMu.Lock()
	defer c.closeMu.Unlock()
	if c.closed || c.hPC == 0 {
		return nil
	}
	r1, _, err := procResizePseudoConsole.Call(uintptr(c.hPC), packCoord(cols, rows))
	if r1 != 0 {
		return fmt.Errorf("ResizePseudoConsole: 0x%x (%v)", r1, err)
	}
	return nil
}

func (c *conptyProcess) Wait() (int, error) {
	c.waitOnce.Do(func() {
		_, err := windows.WaitForSingleObject(c.procH, windows.INFINITE)
		if err != nil {
			c.exitCode = -1
			c.waitErr = err
		} else {
			var code uint32
			if gerr := windows.GetExitCodeProcess(c.procH, &code); gerr != nil {
				c.exitCode = -1
				c.waitErr = gerr
			} else {
				c.exitCode = int(int32(code))
			}
		}
		// Close the pseudo console so outRead gets EOF cleanly after child exits.
		c.closeMu.Lock()
		if c.hPC != 0 {
			_, _, _ = procClosePseudoConsole.Call(uintptr(c.hPC))
			c.hPC = 0
		}
		c.closeMu.Unlock()
	})
	return c.exitCode, c.waitErr
}

func (c *conptyProcess) Close() error {
	c.closeMu.Lock()
	if c.closed {
		c.closeMu.Unlock()
		return nil
	}
	c.closed = true
	hPC := c.hPC
	c.hPC = 0
	procH := c.procH
	threadH := c.threadH
	c.closeMu.Unlock()

	if procH != 0 {
		_ = windows.TerminateProcess(procH, 1)
	}
	if hPC != 0 {
		_, _, _ = procClosePseudoConsole.Call(uintptr(hPC))
	}
	if c.inWrite != nil {
		_ = c.inWrite.Close()
	}
	if c.outRead != nil {
		_ = c.outRead.Close()
	}
	if threadH != 0 {
		_ = windows.CloseHandle(threadH)
	}
	if procH != 0 {
		_ = windows.CloseHandle(procH)
	}
	return nil
}

func (c *conptyProcess) PID() int      { return c.pid }
func (c *conptyProcess) Title() string { return c.title }

// Fallback piped shell (only used if ConPTY is unavailable).
type pipedShellProcess struct {
	cmd   *exec.Cmd
	stdin io.WriteCloser
	pr    *io.PipeReader
	pw    *io.PipeWriter
	title string
}

func spawnPipedShellFallback(cwd string) (*pipedShellProcess, error) {
	exe, _, title := resolveDefaultShellWindows()
	cmd := exec.Command(exe)
	cmd.SysProcAttr = &syscall.SysProcAttr{HideWindow: true}
	if cwd != "" {
		cmd.Dir = cwd
	}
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
	return &pipedShellProcess{cmd: cmd, stdin: stdin, pr: pr, pw: pw, title: title}, nil
}

func (p *pipedShellProcess) Read(b []byte) (int, error)  { return p.pr.Read(b) }
func (p *pipedShellProcess) Write(b []byte) (int, error) { return p.stdin.Write(b) }
func (p *pipedShellProcess) Resize(cols, rows int) error { return nil }
func (p *pipedShellProcess) PID() int {
	if p.cmd != nil && p.cmd.Process != nil {
		return p.cmd.Process.Pid
	}
	return 0
}
func (p *pipedShellProcess) Title() string { return p.title }
func (p *pipedShellProcess) Wait() (int, error) {
	err := p.cmd.Wait()
	_ = p.pw.Close()
	if err != nil {
		var ee *exec.ExitError
		if errors.As(err, &ee) {
			return ee.ExitCode(), nil
		}
		return 1, err
	}
	return 0, nil
}
func (p *pipedShellProcess) Close() error {
	if p.cmd != nil && p.cmd.Process != nil {
		_ = p.cmd.Process.Kill()
	}
	_ = p.stdin.Close()
	_ = p.pw.Close()
	_ = p.pr.Close()
	return nil
}

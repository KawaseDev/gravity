package plugincli

import (
	"errors"
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
)

// defaultPATHEXT mirrors the default Windows PATHEXT slice stored at .data @0x14c780970
// (backing array @0x14c7c78c0, len=4): [".com", ".exe", ".bat", ".cmd"].
var defaultPATHEXT = []string{".com", ".exe", ".bat", ".cmd"}

// orig: google3/third_party/jetski/language_server/plugincli/plugincli.run @0x143b0b600 pclntab_size=672 conf=high
func run(bin string, argv, env []string) int {
	cmd := exec.Command(bin, argv[1:]...)
	cmd.Env = env
	cmd.Stdin = stdinReader
	cmd.Stdout = stdoutWriter
	cmd.Stderr = stderrWriter
	err := cmd.Run()
	var exitErr *exec.ExitError
	if errors.As(err, &exitErr) {
		return exitErr.ExitCode()
	}
	if err != nil {
		fmt.Fprintf(stderrWriter, "%s: %v\n", argv[0], err)
		return 1
	}
	return 0
}

// orig: google3/third_party/jetski/language_server/plugincli/plugincli.executableNames @0x143b0b8a0 pclntab_size=96 conf=high
func executableNames(path string) []string {
	return pathextNames(path, os.Getenv("PATHEXT"))
}

// orig: google3/third_party/jetski/language_server/plugincli/plugincli.pathextNames @0x143b0b900 pclntab_size=896 conf=high
func pathextNames(path, pathext string) []string {
	var exts []string
	for _, ext := range strings.Split(pathext, ";") {
		if ext == "" {
			continue
		}
		exts = append(exts, strings.ToLower(ext))
	}
	if len(exts) == 0 {
		exts = defaultPATHEXT
	}
	var names []string
	if filepath.Ext(path) != "" {
		names = []string{path}
	}
	for _, ext := range exts {
		names = append(names, path+ext)
	}
	return names
}

// Command tlsoverlay generates a Go -overlay JSON file that removes Go 1.27's
// temporary middlebox workaround omitting ML-DSA (0x0904..0x0906) from TLS
// extension 0x0032 (signature_algorithms_cert) in $GOROOT/src/crypto/tls/common.go,
// making Go 1.27's ClientHello byte-for-byte identical (including length, JA3,
// JA4, and all 12 extensions) to official language-server.exe (go1.28-20261102-RC01).
//
// Usage:
//
//	go run ./tools/tlsoverlay
//	go build -overlay=_work/tlsoverlay/overlay.json ./...
//	go test  -overlay=_work/tlsoverlay/overlay.json ./verify/...
package main

import (
	"bytes"
	"encoding/json"
	"flag"
	"fmt"
	"os"
	"path/filepath"
	"regexp"
	"runtime"
)

type goOverlay struct {
	Replace map[string]string `json:"Replace"`
}

// Matches Go 1.27's hardcoded ML-DSA signature_algorithms_cert exclusion
// inside isDisabledSignatureAlgorithm (see https://go.dev/issue/82536).
var mldsaIsCertGuard = regexp.MustCompile(
	`(?m)(case MLDSA44, MLDSA65, MLDSA87:\r?\n)` +
		`(?:[ \t]*//[^\r\n]*\r?\n)*` +
		`[ \t]*if isCert \{\r?\n[ \t]*return true\r?\n[ \t]*\}\r?\n`,
)

func main() {
	outDir := flag.String("out", filepath.Join("_work", "tlsoverlay"), "directory for generated overlay.json and patched common.go")
	flag.Parse()

	absOutDir, err := filepath.Abs(*outDir)
	if err != nil {
		fatalf("resolve out dir: %v", err)
	}
	if err := os.MkdirAll(absOutDir, 0o755); err != nil {
		fatalf("mkdir %s: %v", absOutDir, err)
	}

	origPath := filepath.Join(runtime.GOROOT(), "src", "crypto", "tls", "common.go")
	origBytes, err := os.ReadFile(origPath)
	if err != nil {
		fatalf("read %s: %v", origPath, err)
	}

	ov := goOverlay{Replace: map[string]string{}}
	if mldsaIsCertGuard.Match(origBytes) {
		patched := mldsaIsCertGuard.ReplaceAll(origBytes, []byte("${1}"))
		if bytes.Equal(patched, origBytes) {
			fatalf("pattern matched %s but produced no change", origPath)
		}
		patchedPath := filepath.Join(absOutDir, "common.go")
		if err := os.WriteFile(patchedPath, patched, 0o644); err != nil {
			fatalf("write %s: %v", patchedPath, err)
		}
		ov.Replace[origPath] = patchedPath
		fmt.Fprintf(os.Stderr, "tlsoverlay: patched %s -> %s (%s)\n", origPath, patchedPath, runtime.Version())
	} else {
		fmt.Fprintf(os.Stderr, "tlsoverlay: %s does not have Go 1.27 ML-DSA isCert guard; emitting empty overlay (%s)\n", origPath, runtime.Version())
	}

	overlayJSON, err := json.MarshalIndent(ov, "", "  ")
	if err != nil {
		fatalf("marshal overlay: %v", err)
	}
	overlayPath := filepath.Join(absOutDir, "overlay.json")
	if err := os.WriteFile(overlayPath, append(overlayJSON, '\n'), 0o644); err != nil {
		fatalf("write %s: %v", overlayPath, err)
	}
	fmt.Println(overlayPath)
}

func fatalf(format string, args ...any) {
	fmt.Fprintf(os.Stderr, "tlsoverlay: "+format+"\n", args...)
	os.Exit(1)
}

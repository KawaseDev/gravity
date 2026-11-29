package localtools

import (
	"bytes"
	"context"
	"encoding/json"
	"image"
	"image/color"
	"image/png"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func makeValidTestPNG(t *testing.T) []byte {
	t.Helper()
	img := image.NewRGBA(image.Rect(0, 0, 4, 4))
	for y := 0; y < 4; y++ {
		for x := 0; x < 4; x++ {
			img.Set(x, y, color.RGBA{R: 0x42, G: 0x85, B: 0xF4, A: 0xFF})
		}
	}
	var buf bytes.Buffer
	if err := png.Encode(&buf, img); err != nil {
		t.Fatalf("png.Encode: %v", err)
	}
	return buf.Bytes()
}

func TestReadFileMultimodalAndValidation(t *testing.T) {
	ws := t.TempDir()
	ex := NewExecutor(ws)

	pngBytes := makeValidTestPNG(t)
	pngPath := filepath.Join(ws, "logo.png")
	if err := os.WriteFile(pngPath, pngBytes, 0o644); err != nil {
		t.Fatal(err)
	}
	pdfBytes := []byte("%PDF-1.4\n1 0 obj\n<<>>\nendobj\n%%EOF\n")
	pdfPath := filepath.Join(ws, "spec.pdf")
	if err := os.WriteFile(pdfPath, pdfBytes, 0o644); err != nil {
		t.Fatal(err)
	}
	corruptPNGPath := filepath.Join(ws, "broken.png")
	if err := os.WriteFile(corruptPNGPath, []byte("not-a-real-png"), 0o644); err != nil {
		t.Fatal(err)
	}
	binPath := filepath.Join(ws, "blob.bin")
	if err := os.WriteFile(binPath, []byte{0x00, 0x01, 0x02, 0x03, 0x00, 0xFF}, 0o644); err != nil {
		t.Fatal(err)
	}

	// 1. Valid PNG returns inline MediaAttachment
	argsPNG, _ := json.Marshal(map[string]any{"Path": pngPath})
	res := ex.Execute(context.Background(), "read_file", string(argsPNG))
	if res.IsError {
		t.Fatalf("read_file PNG failed: %s", res.Output)
	}
	if len(res.Media) != 1 || res.Media[0].MIMEType != "image/png" || !bytes.Equal(res.Media[0].Data, pngBytes) {
		t.Fatalf("expected inline image/png media, got %+v", res.Media)
	}

	// 2. Valid PDF returns inline MediaAttachment
	argsPDF, _ := json.Marshal(map[string]any{"Path": pdfPath})
	res = ex.Execute(context.Background(), "read_file", string(argsPDF))
	if res.IsError {
		t.Fatalf("read_file PDF failed: %s", res.Output)
	}
	if len(res.Media) != 1 || res.Media[0].MIMEType != "application/pdf" {
		t.Fatalf("expected inline application/pdf media, got %+v", res.Media)
	}

	// 3. Corrupt PNG is rejected
	argsCorrupt, _ := json.Marshal(map[string]any{"Path": corruptPNGPath})
	res = ex.Execute(context.Background(), "read_file", string(argsCorrupt))
	if !res.IsError {
		t.Fatalf("expected corrupt PNG error, got success: %s", res.Output)
	}

	// 4. Unsupported binary file is rejected cleanly
	argsBin, _ := json.Marshal(map[string]any{"Path": binPath})
	res = ex.Execute(context.Background(), "read_file", string(argsBin))
	if !res.IsError || !strings.Contains(strings.ToLower(res.Output), "binary") {
		t.Fatalf("expected unsupported binary error, got err=%v output=%q", res.IsError, res.Output)
	}
}

func TestReadFileBrowserSandboxIsolation(t *testing.T) {
	ws := t.TempDir()
	artDir := t.TempDir()
	sbRoot := filepath.Join(artDir, "browser_sandbox")
	refsDir := filepath.Join(sbRoot, "references")
	uploadsDir := filepath.Join(sbRoot, "uploads")
	_ = os.MkdirAll(refsDir, 0o755)
	_ = os.MkdirAll(uploadsDir, 0o755)

	secretFile := filepath.Join(ws, "secret.txt")
	refFile := filepath.Join(refsDir, "guide.txt")
	uploadFile := filepath.Join(uploadsDir, "staged.txt")
	_ = os.WriteFile(secretFile, []byte("workspace-secret"), 0o644)
	_ = os.WriteFile(refFile, []byte("reference-ok"), 0o644)
	_ = os.WriteFile(uploadFile, []byte("upload-secret"), 0o644)

	ex := NewExecutor(ws)
	ex.ReadFileSandboxRoots = []string{refsDir}
	ex.ReadFileDeniedRoots = []string{uploadsDir}

	// Allowed: references/
	argsRef, _ := json.Marshal(map[string]any{"Path": refFile})
	res := ex.Execute(context.Background(), "read_file", string(argsRef))
	if res.IsError || !strings.Contains(res.Output, "reference-ok") {
		t.Fatalf("expected references read to succeed, got err=%v out=%q", res.IsError, res.Output)
	}

	// Denied: uploads/
	argsUp, _ := json.Marshal(map[string]any{"Path": uploadFile})
	res = ex.Execute(context.Background(), "read_file", string(argsUp))
	if !res.IsError {
		t.Fatalf("expected uploads read to be denied, got %q", res.Output)
	}

	// Denied: workspace outside sandbox
	argsWS, _ := json.Marshal(map[string]any{"Path": secretFile})
	res = ex.Execute(context.Background(), "read_file", string(argsWS))
	if !res.IsError {
		t.Fatalf("expected workspace read to be denied for browser sandbox, got %q", res.Output)
	}
}

func TestArtifactWriteEditAndMetadataValidation(t *testing.T) {
	ws := t.TempDir()
	brainBase := t.TempDir()
	convArtDir := filepath.Join(brainBase, "conv-1")
	otherArtDir := filepath.Join(brainBase, "conv-2")
	_ = os.MkdirAll(convArtDir, 0o755)
	_ = os.MkdirAll(otherArtDir, 0o755)

	ex := NewExecutor(ws)
	ex.AllowApprovedOutsideRoots = true
	ex.BrainBaseDir = brainBase
	ex.ArtifactDir = convArtDir
	ex.RootArtifactDir = convArtDir

	planPath := filepath.Join(convArtDir, "implementation_plan.md")

	// 1. Writing outside artifact dir WITH ArtifactMetadata fails with exact official message
	wsFile := filepath.Join(ws, "app.txt")
	rawOutMeta, _ := json.Marshal(map[string]any{
		"Path":    wsFile,
		"Content": "hello",
		"ArtifactMetadata": map[string]any{
			"Summary":         "Should fail",
			"UserFacing":      true,
			"RequestFeedback": false,
		},
	})
	res := ex.Execute(context.Background(), "write_file", string(rawOutMeta))
	if !res.IsError || !strings.Contains(res.Output, "not a valid artifact path") {
		t.Fatalf("expected invalid artifact path error, got err=%v out=%q", res.IsError, res.Output)
	}

	// 2. Writing into another conversation's brain dir fails with exact official message
	otherPlan := filepath.Join(otherArtDir, "other.md")
	rawOther, _ := json.Marshal(map[string]any{
		"Path":    otherPlan,
		"Content": "nope",
		"ArtifactMetadata": map[string]any{
			"Summary":         "Other conv",
			"UserFacing":      true,
			"RequestFeedback": false,
		},
	})
	res = ex.Execute(context.Background(), "write_file", string(rawOther))
	if !res.IsError || !strings.Contains(res.Output, "correct artifact directory") {
		t.Fatalf("expected other conversation artifact dir error, got err=%v out=%q", res.IsError, res.Output)
	}

	// 3. Valid write_file inside ArtifactDir creates <path>.metadata.json with version=1
	rawOK, _ := json.Marshal(map[string]any{
		"Path":    planPath,
		"Content": "# Plan\nStep 1\n",
		"ArtifactMetadata": map[string]any{
			"Summary":         "Implementation plan for review",
			"UserFacing":      true,
			"RequestFeedback": true,
		},
	})
	res = ex.Execute(context.Background(), "write_file", string(rawOK))
	if res.IsError {
		t.Fatalf("valid artifact write failed: %s", res.Output)
	}
	if !res.IsArtifactFile || res.ArtifactVersion != 1 || res.ArtifactMeta == nil || !res.ArtifactMeta.RequestFeedback {
		t.Fatalf("unexpected artifact exec result: %+v", res)
	}
	meta, err := ReadArtifactMetadataFile(planPath)
	if err != nil {
		t.Fatalf("ReadArtifactMetadataFile: %v", err)
	}
	if meta.Version != 1 || meta.Summary != "Implementation plan for review" || !meta.UserFacing || !meta.RequestFeedback {
		t.Fatalf("unexpected metadata file contents: %+v", meta)
	}

	// 5. edit_file increments version to 2
	rawEdit, _ := json.Marshal(map[string]any{
		"Path":        planPath,
		"Target":      "Step 1",
		"Replacement": "Step 1 (updated)",
		"ArtifactMetadata": map[string]any{
			"Summary":         "Updated plan",
			"UserFacing":      true,
			"RequestFeedback": true,
		},
	})
	res = ex.Execute(context.Background(), "edit_file", string(rawEdit))
	if res.IsError || !res.IsArtifactFile || res.ArtifactVersion != 2 {
		t.Fatalf("artifact edit failed: err=%v ver=%d out=%q", res.IsError, res.ArtifactVersion, res.Output)
	}

	// 6. ClearArtifactFeedbackRequest sets requestFeedback=false without clobbering version
	if err := ClearArtifactFeedbackRequest(planPath); err != nil {
		t.Fatalf("ClearArtifactFeedbackRequest: %v", err)
	}
	meta2, err := ReadArtifactMetadataFile(planPath)
	if err != nil {
		t.Fatal(err)
	}
	if meta2.RequestFeedback || meta2.Version != 2 {
		t.Fatalf("expected requestFeedback=false and version=2, got %+v", meta2)
	}
}

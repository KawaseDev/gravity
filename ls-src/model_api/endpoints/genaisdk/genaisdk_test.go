package genaisdk

import (
	"net/http"
	"strings"
	"testing"

	"google.golang.org/genai"

	codec "lsrestored/model_api/codecs/genaisdk"
)

func TestNewGeminiValidationAndDefaultHTTPClient(t *testing.T) {
	defaultFactory := func() *http.Client { return http.DefaultClient }
	if _, err := newGemini(codec.Config{
		Backend: genai.BackendGeminiAPI,
		Project: "p",
	}, defaultFactory); err == nil || !strings.Contains(err.Error(), "Project/Location require BackendVertexAI") {
		t.Fatalf("expected Project/Location error, got %v", err)
	}
	if _, err := newGemini(codec.Config{
		Backend: genai.Backend(99),
	}, defaultFactory); err == nil || !strings.Contains(err.Error(), "unsupported backend 99") {
		t.Fatalf("expected unsupported backend error, got %v", err)
	}

	called := false
	custom := &http.Client{}
	cli, err := newGemini(codec.Config{
		Backend:  genai.BackendVertexAI,
		Project:  "p",
		Location: "us-central1",
	}, func() *http.Client {
		called = true
		return custom
	})
	if err != nil || cli == nil {
		t.Fatalf("newGemini VertexAI failed: (%v, %v)", cli, err)
	}
	if !called {
		t.Fatalf("expected defaultHTTPClient factory to be called when cfg.HTTPClient is nil")
	}

	// Explicit HTTPClient skips factory.
	called = false
	cli2, err := newGemini(codec.Config{
		Backend:    genai.BackendGeminiAPI,
		HTTPClient: custom,
	}, func() *http.Client {
		called = true
		return &http.Client{}
	})
	if err != nil || cli2 == nil || called {
		t.Fatalf("expected factory skipped when HTTPClient set: (%v, %v, called=%v)", cli2, err, called)
	}
}

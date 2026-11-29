package genaisdk

import (
	"fmt"
	"net/http"

	"google.golang.org/genai"

	codec "lsrestored/model_api/codecs/genaisdk"
	"lsrestored/modelapiinterface"
)

// NewGemini constructs a GenAI SDK ModelAPI client using defaultHTTPClient when cfg.HTTPClient is nil.
// (Inlined wrapper in callers of newGemini @0x143254780.)
func NewGemini(cfg codec.Config) (modelapiinterface.ModelAPI, error) {
	return newGemini(cfg, func() *http.Client { return http.DefaultClient })
}

// newGemini validates cfg.Backend against cfg.Project/cfg.Location, applies defaultHTTPClient
// when cfg.HTTPClient is nil, and returns a new GenAI SDK ModelAPI client.
// orig: google3/third_party/jetski/model_api/endpoints/genaisdk/genaisdk.newGemini @0x143254780 pclntab_size=640 conf=high
func newGemini(cfg codec.Config, defaultHTTPClient func() *http.Client) (modelapiinterface.ModelAPI, error) {
	switch cfg.Backend {
	case genai.BackendUnspecified, genai.BackendGeminiAPI:
		if cfg.Project != "" || cfg.Location != "" {
			return nil, fmt.Errorf("genaisdk.NewGemini: Project/Location require BackendVertexAI (got backend %d)", cfg.Backend)
		}
	case genai.BackendVertexAI:
	default:
		return nil, fmt.Errorf("genaisdk.NewGemini: unsupported backend %d", cfg.Backend)
	}
	if cfg.HTTPClient == nil {
		cfg.HTTPClient = defaultHTTPClient()
	}
	return codec.New(cfg), nil
}

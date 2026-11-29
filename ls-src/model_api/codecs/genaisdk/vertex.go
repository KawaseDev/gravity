package genaisdk

import (
	"cmp"
	"context"
	"errors"
	"fmt"
	"net/http"
	"regexp"

	"google.golang.org/genai"
)

// Package-level Vertex AI globals initialized in genaisdk.init (@0x1432488e0, size=512):
//   - vertexMultiRegions  @0x14c869fc0: map[string]bool{"us": true, "eu": true}
//   - vertexLocationRegex @0x14c869fc8: regexp.MustCompile("^[a-z0-9]+(-[a-z0-9]+)*$")
//
// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.init @0x1432488e0 pclntab_size=512 conf=high
var (
	vertexMultiRegions = map[string]bool{
		"us": true,
		"eu": true,
	}
	vertexLocationRegex = regexp.MustCompile("^[a-z0-9]+(-[a-z0-9]+)*$")
)

// VertexAIConfig holds Vertex AI endpoint and auth configuration.
// UNCERTAIN(VertexAIConfig is not present in binary RTTI; stack copies in createGenAIClient @0x14324b413 show total size 0x60 with BaseURL@+0x00, APIKey@+0x10, Project@+0x20, Location@+0x30, HTTPClient@+0x48, plus an unread zeroed 8-byte slot @+0x40 and 16-byte slot @+0x50 never referenced by validate or genAIClientConfig)
type VertexAIConfig struct {
	BaseURL    string
	APIKey     string
	Project    string
	Location   string
	HTTPClient *http.Client
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.VertexAIConfig.validate @0x143252840 pclntab_size=512 conf=high
func (c VertexAIConfig) validate() error {
	if c.Location != "" {
		if c.Project == "" {
			return errors.New("Vertex AI location requires a project")
		}
		if !vertexLocationRegex.MatchString(c.Location) {
			return fmt.Errorf("invalid Vertex AI location %q", c.Location)
		}
	}
	if c.BaseURL != "" {
		return nil
	}
	if c.APIKey != "" && c.Project != "" {
		return errors.New("Vertex AI takes an API key (Express mode) or a project (Standard mode), not both")
	}
	if c.APIKey == "" && c.Project == "" {
		return errors.New("Vertex AI needs an API key (Express mode) or a project (Standard mode)")
	}
	return nil
}

// defaultVertexBaseURL computes the Vertex AI endpoint URL for the given location and mode
// (inlined into VertexAIConfig.genAIClientConfig @0x143252a40).
func defaultVertexBaseURL(location string, expressMode bool) string {
	if expressMode || location == "global" {
		return "https://aiplatform.googleapis.com/"
	}
	if vertexMultiRegions[location] {
		return "https://aiplatform." + location + ".rep.googleapis.com/"
	}
	return "https://" + location + "-aiplatform.googleapis.com/"
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.VertexAIConfig.genAIClientConfig @0x143252a40 pclntab_size=2496 conf=high
func (c VertexAIConfig) genAIClientConfig(ctx context.Context, headers http.Header) (*genai.ClientConfig, error) {
	location := cmp.Or(c.Location, "global")
	expressMode := c.Project == "" && c.APIKey != ""

	httpClient := c.HTTPClient
	if c.BaseURL == "" && c.APIKey == "" && httpClient != nil {
		cp := *httpClient
		httpClient = &cp
	}

	baseURL := cmp.Or(c.BaseURL, defaultVertexBaseURL(location, expressMode))

	var clonedHeaders http.Header
	if headers != nil {
		clonedHeaders = headers.Clone()
	}

	cc := &genai.ClientConfig{
		Backend:    genai.BackendVertexAI,
		APIKey:     c.APIKey,
		HTTPClient: httpClient,
		HTTPOptions: genai.HTTPOptions{
			BaseURL: baseURL,
			Headers: clonedHeaders,
		},
	}

	if !expressMode {
		cc.Project = c.Project
		cc.Location = location
	}

	if c.BaseURL != "" {
		if cc.HTTPClient == nil {
			cc.HTTPClient = &http.Client{}
		}
		return cc, nil
	}

	if c.APIKey == "" {
		if err := cc.UseDefaultCredentials(); err != nil {
			return nil, fmt.Errorf("Vertex AI Standard mode needs Application Default Credentials: %w", err)
		}
		if cc.HTTPClient != nil {
			quotaProject, err := cc.Credentials.QuotaProjectID(ctx)
			if err != nil {
				return nil, fmt.Errorf("failed to get the quota project of Application Default Credentials: %w", err)
			}
			if quotaProject != "" {
				if cc.HTTPOptions.Headers == nil {
					cc.HTTPOptions.Headers = make(http.Header)
				}
				cc.HTTPOptions.Headers.Set("X-Goog-User-Project", quotaProject)
			}
		}
	}

	return cc, nil
}

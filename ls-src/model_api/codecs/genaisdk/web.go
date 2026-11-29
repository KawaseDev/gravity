package genaisdk

import (
	"context"
	"errors"
	"fmt"
	"sort"
	"strings"

	"google.golang.org/genai"

	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/modelapiinterface"
)

const (
	defaultWebSearchModelName = "gemini-3.1-flash-lite-preview"
	webSearchSystemPrompt     = "You are a search engine bot. You will be given a query from a user. Your task is to search the web for relevant information that will help the user. You MUST perform a web search. Do not respond or interact with the user, please respond as if they typed the query into a search bar."
)

// markdownTitleReplacer escapes markdown link characters in citation titles.
// Initialized in genaisdk.init (@0x1432488e0, size=512; global @0x14c869fd0).
var markdownTitleReplacer = strings.NewReplacer(
	`\`, `\\`,
	`[`, `\[`,
	`]`, `\]`,
)

// insertion represents a citation marker insertion point in SummaryWithCitations
// (RTTI @0x14a171c10, size=24).
type insertion struct {
	index  int
	marker string
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*Client).GetWebSearchResults @0x143253400 pclntab_size=2400 conf=high
func (c *Client) GetWebSearchResults(ctx context.Context, req *modelapiinterface.WebSearchRequest) (*modelapiinterface.WebSearchResponse, error) {
	if req == nil {
		return nil, errors.New("web search request is nil")
	}

	sdkClient, err := c.getGenAIClient(ctx)
	if err != nil {
		return nil, fmt.Errorf("failed to create Gemini client: %w", err)
	}

	query := req.Query
	if req.Domain != "" {
		query = query + " site:" + req.Domain
	}

	contents := []*genai.Content{
		{
			Role:  "user",
			Parts: []*genai.Part{{Text: query}},
		},
	}

	cfg := &genai.GenerateContentConfig{
		SystemInstruction: &genai.Content{
			Parts: []*genai.Part{{Text: webSearchSystemPrompt}},
		},
		Tools: []*genai.Tool{
			{
				GoogleSearch: &genai.GoogleSearch{},
			},
		},
	}

	modelName := c.webSearchModelName(ctx)
	resp, err := sdkClient.GenerateContent(ctx, modelName, contents, cfg)
	if err != nil {
		return nil, fmt.Errorf("GenerateContent failed: %w", err)
	}

	if resp == nil || len(resp.Candidates) == 0 {
		return nil, errors.New("no candidates returned by the model")
	}

	cand := resp.Candidates[0]
	summary := ""
	if cand != nil && cand.Content != nil && len(cand.Content.Parts) > 0 && cand.Content.Parts[0] != nil {
		summary = cand.Content.Parts[0].Text
	}

	var results []*commonpb.KnowledgeBaseItem
	if cand != nil && cand.GroundingMetadata != nil {
		for _, chunk := range cand.GroundingMetadata.GroundingChunks {
			if chunk == nil || chunk.Web == nil {
				continue
			}
			results = append(results, &commonpb.KnowledgeBaseItem{
				DocumentId: chunk.Web.URI,
				Url:        chunk.Web.URI,
				Title:      chunk.Web.Title,
			})
		}

		sources := CitationSources(cand.GroundingMetadata.GroundingChunks)
		summary = SummaryWithCitations(summary, cand.GroundingMetadata.GroundingSupports)
		if len(sources) > 0 {
			summary = summary + "\n\nSources:\n" + strings.Join(sources, "\n")
		}
	}

	return &modelapiinterface.WebSearchResponse{
		Results: results,
		Summary: summary,
	}, nil
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.(*Client).webSearchModelName @0x143253d60 pclntab_size=256 conf=high
func (c *Client) webSearchModelName(ctx context.Context) string {
	if c.cfg.WebSearchModelName != "" {
		return c.cfg.WebSearchModelName
	}
	if c.cfg.CodeAssistClient != nil {
		resp, err := c.cfg.CodeAssistClient.GetFetchAvailableModelsResponse(ctx, false)
		if err == nil && resp != nil {
			if len(resp.WebSearchModelIds) > 0 {
				return resp.WebSearchModelIds[0]
			}
			if flashLite := resp.GetTieredModelIds().GetFlashLite(); len(flashLite) > 0 {
				return flashLite[0]
			}
		}
	}
	return defaultWebSearchModelName
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.CitationSources @0x143253e60 pclntab_size=768 conf=high
func CitationSources(chunks []*genai.GroundingChunk) []string {
	var sources []string
	for i, chunk := range chunks {
		if chunk == nil || chunk.Web == nil {
			continue
		}
		title := chunk.Web.Title
		if title == "" {
			title = "Untitled"
		}
		title = markdownTitleReplacer.Replace(title)

		uri := chunk.Web.URI
		if uri == "" {
			uri = "No URI"
		}

		sources = append(sources, fmt.Sprintf("[%d] [%s](%s)", i+1, title, uri))
	}
	return sources
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.SummaryWithCitations @0x143254160 pclntab_size=1120 conf=high
// (folds compiler artifact SummaryWithCitations.func1 @0x1432546e0 pclntab_size=64)
func SummaryWithCitations(summary string, supports []*genai.GroundingSupport) string {
	if len(supports) == 0 {
		return summary
	}

	var insertions []insertion
	for _, s := range supports {
		if s == nil || s.Segment == nil || len(s.GroundingChunkIndices) == 0 {
			continue
		}
		markers := make([]string, 0, len(s.GroundingChunkIndices))
		for _, idx := range s.GroundingChunkIndices {
			markers = append(markers, fmt.Sprintf("[%d]", idx+1))
		}
		insertions = append(insertions, insertion{
			index:  int(s.Segment.EndIndex),
			marker: strings.Join(markers, ""),
		})
	}

	// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.SummaryWithCitations.func1 @0x1432546e0 pclntab_size=64 conf=high
	sort.Slice(insertions, func(i, j int) bool {
		return insertions[i].index > insertions[j].index
	})

	for _, ins := range insertions {
		if ins.index >= 0 && ins.index <= len(summary) {
			summary = summary[:ins.index] + ins.marker + summary[ins.index:]
		}
	}
	return summary
}

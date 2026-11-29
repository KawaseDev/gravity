// Package websearch builds CCPA web-search GenerateContent requests and formats
// AI Platform master GenerateContent responses into modelapiinterface.WebSearchResponse
// values with inline citations and Markdown source lists.
package websearch

import (
	"cmp"
	"errors"
	"fmt"
	"slices"
	"strings"
	"unicode/utf8"

	"google.golang.org/protobuf/proto"

	contentpb "lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	masterpb "lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	toolpb "lsrestored/gen/google/cloud/aiplatform/master/tool_go_proto"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/modelapiinterface"
)

// SystemInstruction is the system prompt attached to CCPA web-search requests.
//
// UNCERTAIN(constant name; exact 282-byte string literal verified at .rdata 0x1442b9e4c)
const SystemInstruction = "You are a search engine bot. You will be given a query from a user. Your task is to search the web for relevant information that will help the user. You MUST perform a web search. Do not respond or interact with the user, please respond as if they typed the query into a search bar."

// markdownLinkTextReplacer escapes backslashes and square brackets in Markdown link titles.
// Stored at binary global 0x14c868c70.
var markdownLinkTextReplacer *strings.Replacer

// orig: google3/third_party/jetski/model_api/common/websearch/websearch.init @0x14255d8a0 pclntab_size=352 conf=high
func init() {
	markdownLinkTextReplacer = strings.NewReplacer(
		`\`, `\\`,
		`[`, `\[`,
		`]`, `\]`,
	)
}

// CCPARequestParams holds the inputs for NewCCPARequest.
//
// UNCERTAIN(struct type name and exact field names are not in runtime RTTI because this 104-byte struct is passed by value and never boxed; exact size=104, field types, and byte offsets +0x00..+0x64 are verified from NewCCPARequest @0x14255da00 and (*CodeAssistClient).GetWebSearchResults @0x142db2698)
type CCPARequestParams struct {
	Project               string
	RequestID             string
	Model                 string
	UserAgent             string
	Query                 string
	Domain                string
	UseEnterpriseSearch   bool
	MaxImageSearchResults int32
}

// insertion records a citation marker to insert at a byte offset in the summary string.
// Matches websearch.insertion in runtime RTTI (@0x14a161c20, size=24: +0x00 index int, +0x08 marker string).
type insertion struct {
	index  int
	marker string
}

// orig: google3/third_party/jetski/model_api/common/websearch/websearch.NewCCPARequest @0x14255da00 pclntab_size=1568 conf=high
func NewCCPARequest(params CCPARequestParams) *v1internalpb.GenerateContentRequest {
	query := params.Query
	if domain := strings.TrimSpace(params.Domain); domain != "" {
		query = query + " site:" + domain
	}

	var tool *toolpb.Tool
	if params.UseEnterpriseSearch {
		tool = &toolpb.Tool{
			EnterpriseWebSearch: &toolpb.EnterpriseWebSearch{},
		}
	} else {
		googleSearch := &toolpb.Tool_GoogleSearch{}
		if params.MaxImageSearchResults > 0 {
			googleSearch.EnhancedContent = &toolpb.EnhancedContent{
				ImageSearch: &toolpb.EnhancedContent_ImageSearch{
					MaxResultCount: params.MaxImageSearchResults,
				},
			}
		}
		tool = &toolpb.Tool{
			GoogleSearch: googleSearch,
		}
	}

	return &v1internalpb.GenerateContentRequest{
		Project:     params.Project,
		RequestId:   params.RequestID,
		Model:       params.Model,
		UserAgent:   params.UserAgent,
		RequestType: "web_search",
		Request: &masterpb.GenerateContentRequest{
			SystemInstruction: &contentpb.Content{
				Role: "user",
				Parts: []*contentpb.Part{
					{Data: &contentpb.Part_Text{Text: SystemInstruction}},
				},
			},
			Contents: []*contentpb.Content{
				{
					Role: "user",
					Parts: []*contentpb.Part{
						{Data: &contentpb.Part_Text{Text: query}},
					},
				},
			},
			Tools: []*toolpb.Tool{tool},
			GenerationConfig: &contentpb.GenerationConfig{
				CandidateCount: proto.Int32(1),
			},
		},
	}
}

// orig: google3/third_party/jetski/model_api/common/websearch/websearch.FormatMasterResponse @0x14255e020 pclntab_size=2048 conf=high
func FormatMasterResponse(resp *masterpb.GenerateContentResponse) (*modelapiinterface.WebSearchResponse, error) {
	candidates := resp.GetCandidates()
	if len(candidates) == 0 {
		return nil, errors.New("no candidates returned from GenerateContent")
	}

	candidate := candidates[0]
	parts := candidate.GetContent().GetParts()
	partOffsets := make([]int, len(parts))
	var summaryBuilder strings.Builder
	for i, part := range parts {
		if part.GetThought() || part.GetText() == "" {
			partOffsets[i] = -1
			continue
		}
		partOffsets[i] = summaryBuilder.Len()
		summaryBuilder.WriteString(part.GetText())
	}

	summary := summaryBuilder.String()
	if strings.TrimSpace(summary) == "" {
		return nil, errors.New("no summary returned from GenerateContent")
	}

	gm := candidate.GetGroundingMetadata()
	if gm == nil {
		return &modelapiinterface.WebSearchResponse{
			Summary: summary,
		}, nil
	}

	chunks := gm.GetGroundingChunks()
	var results []*commonpb.KnowledgeBaseItem
	for _, chunk := range chunks {
		web := chunk.GetWeb()
		if web == nil {
			continue
		}
		url := strings.TrimSpace(web.GetUri())
		if url == "" {
			continue
		}
		title := collapseWhitespace(web.GetTitle())
		results = append(results, &commonpb.KnowledgeBaseItem{
			DocumentId: url,
			Url:        url,
			Title:      title,
		})
	}

	summary = summaryWithCitations(summary, parts, partOffsets, chunks, gm.GetGroundingSupports())
	if sources := citationSources(chunks); len(sources) > 0 {
		summary = summary + "\n\nSources:\n" + strings.Join(sources, "\n")
	}

	return &modelapiinterface.WebSearchResponse{
		Results: results,
		Summary: summary,
	}, nil
}

// orig: google3/third_party/jetski/model_api/common/websearch/websearch.citationSources @0x14255e820 pclntab_size=1152 conf=high
func citationSources(chunks []*contentpb.GroundingChunk) []string {
	var sources []string
	for i, chunk := range chunks {
		web := chunk.GetWeb()
		if web == nil {
			continue
		}
		title := collapseWhitespace(web.GetTitle())
		if title == "" {
			title = "Untitled"
		}
		title = markdownLinkTextReplacer.Replace(title)
		url := escapeMarkdownDestination(web.GetUri())
		if url == "" {
			sources = append(sources, fmt.Sprintf("[%d] %s", i+1, title))
		} else {
			sources = append(sources, fmt.Sprintf("[%d] [%s](%s)", i+1, title, url))
		}
	}
	return sources
}

// orig: google3/third_party/jetski/model_api/common/websearch/websearch.summaryWithCitations @0x14255eca0 pclntab_size=1312 conf=high
// Folded compiler artifacts:
//   - google3/third_party/jetski/model_api/common/websearch/websearch.summaryWithCitations.func1 @0x14255f960 pclntab_size=64 (slices.SortStableFunc comparator)
//   - slices.stableCmpFunc[go.shape.struct { websearch.index int; websearch.marker string }] @0x14255f9a0 pclntab_size=1248
//   - slices.symMergeCmpFunc[go.shape.struct { websearch.index int; websearch.marker string }] @0x14255fe80 pclntab_size=1504
//   - slices.rotateCmpFunc[go.shape.struct { websearch.index int; websearch.marker string }] @0x142560460 pclntab_size=768
func summaryWithCitations(
	summary string,
	parts []*contentpb.Part,
	partOffsets []int,
	chunks []*contentpb.GroundingChunk,
	supports []*contentpb.GroundingSupport,
) string {
	var insertions []insertion
	for _, support := range supports {
		offset, ok := resolveCitationOffset(support.GetSegment(), parts, partOffsets, summary)
		if !ok {
			continue
		}
		var marker strings.Builder
		for _, chunkIdx := range support.GetGroundingChunkIndices() {
			if chunkIdx < 0 || int(chunkIdx) >= len(chunks) {
				continue
			}
			if chunks[chunkIdx].GetWeb() == nil {
				continue
			}
			fmt.Fprintf(&marker, "[%d]", chunkIdx+1)
		}
		if marker.Len() == 0 {
			continue
		}
		insertions = append(insertions, insertion{
			index:  offset,
			marker: marker.String(),
		})
	}

	slices.SortStableFunc(insertions, func(a, b insertion) int {
		return cmp.Compare(a.index, b.index)
	})

	result := summary
	for i := len(insertions) - 1; i >= 0; i-- {
		ins := insertions[i]
		result = result[:ins.index] + ins.marker + result[ins.index:]
	}
	return result
}

// orig: google3/third_party/jetski/model_api/common/websearch/websearch.resolveCitationOffset @0x14255f1c0 pclntab_size=1280 conf=high
func resolveCitationOffset(
	segment *contentpb.Segment,
	parts []*contentpb.Part,
	partOffsets []int,
	summary string,
) (int, bool) {
	if segment == nil {
		return 0, false
	}

	partIdx := int(segment.GetPartIndex())
	startIdx := int(segment.GetStartIndex())
	endIdx := int(segment.GetEndIndex())
	segText := segment.GetText()

	if partIdx >= 0 && partIdx < len(parts) && parts[partIdx].GetThought() {
		return 0, false
	}

	if partIdx >= 0 && partIdx < len(parts) && partOffsets[partIdx] >= 0 {
		partText := parts[partIdx].GetText()
		if startIdx >= 0 && endIdx >= startIdx && endIdx > 0 && endIdx <= len(partText) &&
			(segText == "" || partText[startIdx:endIdx] == segText) {
			return clampRuneStart(summary, partOffsets[partIdx]+endIdx), true
		}
	}

	if segText == "" {
		return 0, false
	}

	limit := partIdx
	if limit < 0 {
		limit = 0
	}
	if limit > len(parts) {
		limit = len(parts)
	}
	for i := 0; i < limit; i++ {
		if partOffsets[i] < 0 {
			continue
		}
		partText := parts[i].GetText()
		if startIdx >= 0 && endIdx >= startIdx && endIdx <= len(partText) && partText[startIdx:endIdx] == segText {
			return clampRuneStart(summary, partOffsets[i]+endIdx), true
		}
	}

	if idx := strings.Index(summary, segText); idx >= 0 {
		return clampRuneStart(summary, idx+len(segText)), true
	}
	return 0, false
}

// orig: google3/third_party/jetski/model_api/common/websearch/websearch.clampRuneStart (inlined in resolveCitationOffset @0x14255f1c0) conf=high
func clampRuneStart(s string, offset int) int {
	for offset < len(s) && !utf8.RuneStart(s[offset]) {
		offset++
	}
	return offset
}

// orig: google3/third_party/jetski/model_api/common/websearch/websearch.collapseWhitespace @0x14255f6c0 pclntab_size=96 conf=high
func collapseWhitespace(s string) string {
	return strings.Join(strings.Fields(s), " ")
}

// orig: google3/third_party/jetski/model_api/common/websearch/websearch.escapeMarkdownDestination @0x14255f720 pclntab_size=576 conf=high
func escapeMarkdownDestination(raw string) string {
	trimmed := strings.TrimSpace(raw)
	if trimmed == "" {
		return ""
	}
	var b strings.Builder
	b.Grow(len(trimmed))
	for i := 0; i < len(trimmed); i++ {
		c := trimmed[i]
		if c <= 0x20 || c == 0x7f || c == '(' || c == ')' || c == '<' || c == '>' || c == '\\' {
			fmt.Fprintf(&b, "%%%02X", c)
		} else {
			b.WriteByte(c)
		}
	}
	return b.String()
}

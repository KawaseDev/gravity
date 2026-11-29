package websearch

import (
	"strings"
	"testing"
	"unsafe"

	"google.golang.org/protobuf/proto"

	contentpb "lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	masterpb "lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
)

func TestStructLayouts(t *testing.T) {
	var p CCPARequestParams
	if got := unsafe.Sizeof(p); got != 104 {
		t.Fatalf("CCPARequestParams size = %d, want 104", got)
	}
	checks := []struct {
		name string
		got  uintptr
		want uintptr
	}{
		{"Project", unsafe.Offsetof(p.Project), 0x00},
		{"RequestID", unsafe.Offsetof(p.RequestID), 0x10},
		{"Model", unsafe.Offsetof(p.Model), 0x20},
		{"UserAgent", unsafe.Offsetof(p.UserAgent), 0x30},
		{"Query", unsafe.Offsetof(p.Query), 0x40},
		{"Domain", unsafe.Offsetof(p.Domain), 0x50},
		{"UseEnterpriseSearch", unsafe.Offsetof(p.UseEnterpriseSearch), 0x60},
		{"MaxImageSearchResults", unsafe.Offsetof(p.MaxImageSearchResults), 0x64},
	}
	for _, tc := range checks {
		if tc.got != tc.want {
			t.Errorf("CCPARequestParams.%s offset = 0x%x, want 0x%x", tc.name, tc.got, tc.want)
		}
	}

	var ins insertion
	if got := unsafe.Sizeof(ins); got != 24 {
		t.Fatalf("insertion size = %d, want 24", got)
	}
	if got := unsafe.Offsetof(ins.index); got != 0 {
		t.Errorf("insertion.index offset = %d, want 0", got)
	}
	if got := unsafe.Offsetof(ins.marker); got != 8 {
		t.Errorf("insertion.marker offset = %d, want 8", got)
	}
	if len(SystemInstruction) != 282 {
		t.Errorf("len(SystemInstruction) = %d, want 282", len(SystemInstruction))
	}
}

func TestNewCCPARequest_GoogleSearch(t *testing.T) {
	req := NewCCPARequest(CCPARequestParams{
		Project:               "proj-123",
		RequestID:             "req-456",
		Model:                 "gemini-2.5-flash-lite",
		UserAgent:             "antigravity/1.0",
		Query:                 "golang slices",
		Domain:                "  go.dev \t\n",
		UseEnterpriseSearch:   false,
		MaxImageSearchResults: 5,
	})

	if req.GetProject() != "proj-123" {
		t.Errorf("Project = %q, want %q", req.GetProject(), "proj-123")
	}
	if req.GetRequestId() != "req-456" {
		t.Errorf("RequestId = %q, want %q", req.GetRequestId(), "req-456")
	}
	if req.GetModel() != "gemini-2.5-flash-lite" {
		t.Errorf("Model = %q, want %q", req.GetModel(), "gemini-2.5-flash-lite")
	}
	if req.GetUserAgent() != "antigravity/1.0" {
		t.Errorf("UserAgent = %q, want %q", req.GetUserAgent(), "antigravity/1.0")
	}
	if req.GetRequestType() != "web_search" {
		t.Errorf("RequestType = %q, want %q", req.GetRequestType(), "web_search")
	}

	inner := req.GetRequest()
	if inner == nil {
		t.Fatal("Request is nil")
	}
	sys := inner.GetSystemInstruction()
	if sys == nil || sys.GetRole() != "user" || len(sys.GetParts()) != 1 || sys.GetParts()[0].GetText() != SystemInstruction {
		t.Fatalf("unexpected SystemInstruction: %+v", sys)
	}
	contents := inner.GetContents()
	if len(contents) != 1 || contents[0].GetRole() != "user" || len(contents[0].GetParts()) != 1 {
		t.Fatalf("unexpected Contents: %+v", contents)
	}
	if got := contents[0].GetParts()[0].GetText(); got != "golang slices site:go.dev" {
		t.Errorf("query text = %q, want %q", got, "golang slices site:go.dev")
	}

	tools := inner.GetTools()
	if len(tools) != 1 {
		t.Fatalf("len(Tools) = %d, want 1", len(tools))
	}
	if tools[0].GetEnterpriseWebSearch() != nil {
		t.Errorf("expected nil EnterpriseWebSearch, got %+v", tools[0].GetEnterpriseWebSearch())
	}
	gs := tools[0].GetGoogleSearch()
	if gs == nil {
		t.Fatal("expected non-nil GoogleSearch")
	}
	if got := gs.GetEnhancedContent().GetImageSearch().GetMaxResultCount(); got != 5 {
		t.Errorf("ImageSearch.MaxResultCount = %d, want 5", got)
	}
	if got := inner.GetGenerationConfig().GetCandidateCount(); got != 1 {
		t.Errorf("CandidateCount = %d, want 1", got)
	}
}

func TestNewCCPARequest_NoDomainNoImages(t *testing.T) {
	req := NewCCPARequest(CCPARequestParams{
		Query:                 "weather today",
		Domain:                "   \t  ",
		MaxImageSearchResults: 0,
	})
	inner := req.GetRequest()
	if got := inner.GetContents()[0].GetParts()[0].GetText(); got != "weather today" {
		t.Errorf("query text = %q, want %q", got, "weather today")
	}
	gs := inner.GetTools()[0].GetGoogleSearch()
	if gs == nil {
		t.Fatal("expected GoogleSearch tool")
	}
	if gs.GetEnhancedContent() != nil {
		t.Errorf("expected nil EnhancedContent when MaxImageSearchResults <= 0, got %+v", gs.GetEnhancedContent())
	}
}

func TestNewCCPARequest_EnterpriseWebSearch(t *testing.T) {
	req := NewCCPARequest(CCPARequestParams{
		Project:               "ent-proj",
		Model:                 "gemini-2.5-flash",
		Query:                 "internal docs",
		UseEnterpriseSearch:   true,
		MaxImageSearchResults: 5,
	})
	tools := req.GetRequest().GetTools()
	if len(tools) != 1 {
		t.Fatalf("len(Tools) = %d, want 1", len(tools))
	}
	if tools[0].GetEnterpriseWebSearch() == nil {
		t.Error("expected non-nil EnterpriseWebSearch")
	}
	if tools[0].GetGoogleSearch() != nil {
		t.Errorf("expected nil GoogleSearch when UseEnterpriseSearch is true, got %+v", tools[0].GetGoogleSearch())
	}
}

func TestFormatMasterResponse_Errors(t *testing.T) {
	tests := []struct {
		name    string
		resp    *masterpb.GenerateContentResponse
		wantErr string
	}{
		{
			name:    "nil response",
			resp:    nil,
			wantErr: "no candidates returned from GenerateContent",
		},
		{
			name:    "empty candidates",
			resp:    &masterpb.GenerateContentResponse{},
			wantErr: "no candidates returned from GenerateContent",
		},
		{
			name: "nil candidate",
			resp: &masterpb.GenerateContentResponse{
				Candidates: []*contentpb.Candidate{nil},
			},
			wantErr: "no summary returned from GenerateContent",
		},
		{
			name: "thought only parts",
			resp: &masterpb.GenerateContentResponse{
				Candidates: []*contentpb.Candidate{
					{
						Content: &contentpb.Content{
							Parts: []*contentpb.Part{
								{Thought: true, Data: &contentpb.Part_Text{Text: "hidden reasoning"}},
							},
						},
					},
				},
			},
			wantErr: "no summary returned from GenerateContent",
		},
		{
			name: "whitespace only summary",
			resp: &masterpb.GenerateContentResponse{
				Candidates: []*contentpb.Candidate{
					{
						Content: &contentpb.Content{
							Parts: []*contentpb.Part{
								{Data: &contentpb.Part_Text{Text: "  \n\t  "}},
							},
						},
					},
				},
			},
			wantErr: "no summary returned from GenerateContent",
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := FormatMasterResponse(tc.resp)
			if err == nil {
				t.Fatalf("expected error %q, got nil (resp=%+v)", tc.wantErr, got)
			}
			if err.Error() != tc.wantErr {
				t.Errorf("error = %q, want %q", err.Error(), tc.wantErr)
			}
			if got != nil {
				t.Errorf("expected nil response on error, got %+v", got)
			}
		})
	}
}

func TestFormatMasterResponse_NoGroundingMetadata(t *testing.T) {
	resp := &masterpb.GenerateContentResponse{
		Candidates: []*contentpb.Candidate{
			{
				Content: &contentpb.Content{
					Parts: []*contentpb.Part{
						{Thought: true, Data: &contentpb.Part_Text{Text: "thinking..."}},
						{Data: &contentpb.Part_Text{Text: "  Go is great. "}},
					},
				},
			},
		},
	}

	got, err := FormatMasterResponse(resp)
	if err != nil {
		t.Fatalf("FormatMasterResponse error: %v", err)
	}
	if len(got.Results) != 0 {
		t.Errorf("Results len = %d, want 0", len(got.Results))
	}
	if got.Summary != "  Go is great. " {
		t.Errorf("Summary = %q, want untrimmed %q", got.Summary, "  Go is great. ")
	}
}

func TestFormatMasterResponse_FullCitationsAndSources(t *testing.T) {
	resp := &masterpb.GenerateContentResponse{
		Candidates: []*contentpb.Candidate{
			{
				Content: &contentpb.Content{
					Parts: []*contentpb.Part{
						{Thought: true, Data: &contentpb.Part_Text{Text: "Go 1.26 is fast."}},
						{Data: &contentpb.Part_Text{Text: "Go 1.26 is fast."}},
						{Data: &contentpb.Part_Text{Text: ""}},
						{Data: &contentpb.Part_Text{Text: " It adds tools."}},
					},
				},
				GroundingMetadata: &contentpb.GroundingMetadata{
					GroundingChunks: []*contentpb.GroundingChunk{
						nil,
						{
							ChunkType: &contentpb.GroundingChunk_Web_{
								Web: &contentpb.GroundingChunk_Web{
									Uri:   proto.String("  https://go.dev/doc(1)  "),
									Title: proto.String("  Go [Docs]\n\\Guide  "),
								},
							},
						},
						{
							ChunkType: &contentpb.GroundingChunk_Web_{
								Web: &contentpb.GroundingChunk_Web{
									Uri:   proto.String("   "),
									Title: proto.String("No URL Source"),
								},
							},
						},
						{
							ChunkType: &contentpb.GroundingChunk_Web_{
								Web: &contentpb.GroundingChunk_Web{
									Uri:   proto.String("https://example.com/a b"),
									Title: proto.String("   "),
								},
							},
						},
					},
					GroundingSupports: []*contentpb.GroundingSupport{
						// Targets thought part 0 -> must be dropped, not matched via fallback.
						{
							Segment: &contentpb.Segment{
								PartIndex:  0,
								StartIndex: 0,
								EndIndex:   16,
								Text:       "Go 1.26 is fast.",
							},
							GroundingChunkIndices: []int32{1},
						},
						// Primary match on part 1 with mixed valid/invalid chunk indices.
						{
							Segment: &contentpb.Segment{
								PartIndex:  1,
								StartIndex: 0,
								EndIndex:   16,
								Text:       "Go 1.26 is fast.",
							},
							GroundingChunkIndices: []int32{-1, 0, 1, 2, 99},
						},
						// Primary match on part 3.
						{
							Segment: &contentpb.Segment{
								PartIndex:  3,
								StartIndex: 1,
								EndIndex:   15,
								Text:       "It adds tools.",
							},
							GroundingChunkIndices: []int32{3},
						},
					},
				},
			},
		},
	}

	got, err := FormatMasterResponse(resp)
	if err != nil {
		t.Fatalf("FormatMasterResponse error: %v", err)
	}

	// Only chunks with non-empty trimmed URI become KnowledgeBaseItems.
	if len(got.Results) != 2 {
		t.Fatalf("len(Results) = %d, want 2: %+v", len(got.Results), got.Results)
	}
	if got.Results[0].GetDocumentId() != "https://go.dev/doc(1)" ||
		got.Results[0].GetUrl() != "https://go.dev/doc(1)" ||
		got.Results[0].GetTitle() != `Go [Docs] \Guide` {
		t.Errorf("Results[0] = %+v", got.Results[0])
	}
	if got.Results[1].GetDocumentId() != "https://example.com/a b" ||
		got.Results[1].GetUrl() != "https://example.com/a b" ||
		got.Results[1].GetTitle() != "" {
		t.Errorf("Results[1] = %+v", got.Results[1])
	}

	wantSummary := strings.Join([]string{
		"Go 1.26 is fast.[2][3] It adds tools.[4]",
		"",
		"Sources:",
		`[2] [Go \[Docs\] \\Guide](https://go.dev/doc%281%29)`,
		"[3] No URL Source",
		"[4] [Untitled](https://example.com/a%20b)",
	}, "\n")
	if got.Summary != wantSummary {
		t.Errorf("Summary =\n%s\n\nwant:\n%s", got.Summary, wantSummary)
	}
}

func TestFormatMasterResponse_NonWebChunksOnlyNoSourcesSection(t *testing.T) {
	resp := &masterpb.GenerateContentResponse{
		Candidates: []*contentpb.Candidate{
			{
				Content: &contentpb.Content{
					Parts: []*contentpb.Part{
						{Data: &contentpb.Part_Text{Text: "Plain answer."}},
					},
				},
				GroundingMetadata: &contentpb.GroundingMetadata{
					GroundingChunks: []*contentpb.GroundingChunk{
						{},
						nil,
					},
				},
			},
		},
	}
	got, err := FormatMasterResponse(resp)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if got.Summary != "Plain answer." {
		t.Errorf("Summary = %q, want %q", got.Summary, "Plain answer.")
	}
	if len(got.Results) != 0 {
		t.Errorf("Results = %+v, want empty", got.Results)
	}
}

func TestSummaryWithCitations_StableSameOffsetOrdering(t *testing.T) {
	parts := []*contentpb.Part{
		{Data: &contentpb.Part_Text{Text: "Alpha beta."}},
	}
	partOffsets := []int{0}
	chunks := []*contentpb.GroundingChunk{
		{ChunkType: &contentpb.GroundingChunk_Web_{Web: &contentpb.GroundingChunk_Web{Uri: proto.String("https://a.test")}}},
		{ChunkType: &contentpb.GroundingChunk_Web_{Web: &contentpb.GroundingChunk_Web{Uri: proto.String("https://b.test")}}},
		{ChunkType: &contentpb.GroundingChunk_Web_{Web: &contentpb.GroundingChunk_Web{Uri: proto.String("https://c.test")}}},
	}
	supports := []*contentpb.GroundingSupport{
		{
			Segment:               &contentpb.Segment{PartIndex: 0, StartIndex: 6, EndIndex: 11, Text: "beta."},
			GroundingChunkIndices: []int32{2},
		},
		{
			Segment:               &contentpb.Segment{PartIndex: 0, StartIndex: 0, EndIndex: 5, Text: "Alpha"},
			GroundingChunkIndices: []int32{0},
		},
		{
			Segment:               &contentpb.Segment{PartIndex: 0, StartIndex: 0, EndIndex: 5, Text: "Alpha"},
			GroundingChunkIndices: []int32{1},
		},
		// Valid segment offset, but no valid web chunk indices -> marker.Len() == 0 skipped.
		{
			Segment:               &contentpb.Segment{PartIndex: 0, StartIndex: 0, EndIndex: 5, Text: "Alpha"},
			GroundingChunkIndices: []int32{-1, 99},
		},
		nil,
	}

	got := summaryWithCitations("Alpha beta.", parts, partOffsets, chunks, supports)
	want := "Alpha[1][2] beta.[3]"
	if got != want {
		t.Errorf("summaryWithCitations = %q, want %q", got, want)
	}
}

func TestResolveCitationOffset(t *testing.T) {
	parts := []*contentpb.Part{
		{Thought: true, Data: &contentpb.Part_Text{Text: "thought"}},
		{Data: &contentpb.Part_Text{Text: "Hello 🌍!"}},
		{Data: &contentpb.Part_Text{Text: ""}},
		{Data: &contentpb.Part_Text{Text: " Second part."}},
	}
	// "Hello 🌍!" is 6 + 4 + 1 = 11 bytes.
	partOffsets := []int{-1, 0, -1, 11}
	summary := "Hello 🌍! Second part."

	tests := []struct {
		name    string
		seg     *contentpb.Segment
		wantOff int
		wantOK  bool
	}{
		{
			name:    "nil segment",
			seg:     nil,
			wantOff: 0,
			wantOK:  false,
		},
		{
			name:    "thought part rejected immediately",
			seg:     &contentpb.Segment{PartIndex: 0, StartIndex: 0, EndIndex: 5, Text: "Hello"},
			wantOff: 0,
			wantOK:  false,
		},
		{
			name:    "primary match with empty text and positive endIdx",
			seg:     &contentpb.Segment{PartIndex: 1, StartIndex: 0, EndIndex: 5, Text: ""},
			wantOff: 5,
			wantOK:  true,
		},
		{
			name:    "primary match empty text with zero endIdx fails",
			seg:     &contentpb.Segment{PartIndex: 1, StartIndex: 0, EndIndex: 0, Text: ""},
			wantOff: 0,
			wantOK:  false,
		},
		{
			name:    "primary match clamps mid-UTF8 rune to next rune start",
			seg:     &contentpb.Segment{PartIndex: 1, StartIndex: 0, EndIndex: 8, Text: ""},
			wantOff: 10, // byte 6..9 is 🌍 (4 bytes), so byte 8 clamps forward to byte 10 ('!')
			wantOK:  true,
		},
		{
			name:    "fallback2 finds earlier part when partIndex points to empty part",
			seg:     &contentpb.Segment{PartIndex: 2, StartIndex: 0, EndIndex: 5, Text: "Hello"},
			wantOff: 5,
			wantOK:  true,
		},
		{
			name:    "fallback2 finds earlier part when partIndex exceeds len(parts)",
			seg:     &contentpb.Segment{PartIndex: 99, StartIndex: 1, EndIndex: 7, Text: "Second"},
			wantOff: 11 + 7,
			wantOK:  true,
		},
		{
			name:    "fallback3 uses strings.Index when offsets invalid",
			seg:     &contentpb.Segment{PartIndex: 1, StartIndex: 50, EndIndex: 56, Text: "Second"},
			wantOff: strings.Index(summary, "Second") + len("Second"),
			wantOK:  true,
		},
		{
			name:    "fallback3 negative partIndex falls through to strings.Index",
			seg:     &contentpb.Segment{PartIndex: -1, StartIndex: 0, EndIndex: 6, Text: "Second"},
			wantOff: strings.Index(summary, "Second") + len("Second"),
			wantOK:  true,
		},
		{
			name:    "fallback3 missing text returns false",
			seg:     &contentpb.Segment{PartIndex: 1, StartIndex: 0, EndIndex: 3, Text: "XYZ"},
			wantOff: 0,
			wantOK:  false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			off, ok := resolveCitationOffset(tc.seg, parts, partOffsets, summary)
			if ok != tc.wantOK || off != tc.wantOff {
				t.Errorf("resolveCitationOffset = (%d, %v), want (%d, %v)", off, ok, tc.wantOff, tc.wantOK)
			}
		})
	}
}

func TestClampRuneStart(t *testing.T) {
	s := "aé中🌍"
	// Byte offsets: 'a'=0, 'é'=1..2, '中'=3..5, '🌍'=6..9, end=10
	cases := map[int]int{
		0:  0,
		1:  1,
		2:  3,
		3:  3,
		4:  6,
		5:  6,
		6:  6,
		7:  10,
		8:  10,
		9:  10,
		10: 10,
	}
	for in, want := range cases {
		if got := clampRuneStart(s, in); got != want {
			t.Errorf("clampRuneStart(%q, %d) = %d, want %d", s, in, got, want)
		}
	}
}

func TestCollapseWhitespace(t *testing.T) {
	tests := []struct {
		in   string
		want string
	}{
		{"", ""},
		{"   \t\r\n  ", ""},
		{"hello", "hello"},
		{"  hello\t\n  world   ! ", "hello world !"},
		{"foo\u00a0\u3000bar", "foo bar"},
	}
	for _, tc := range tests {
		if got := collapseWhitespace(tc.in); got != tc.want {
			t.Errorf("collapseWhitespace(%q) = %q, want %q", tc.in, got, tc.want)
		}
	}
}

func TestEscapeMarkdownDestination(t *testing.T) {
	tests := []struct {
		in   string
		want string
	}{
		{"", ""},
		{"  \t\n ", ""},
		{"https://example.com/path?a=1&b=2#frag", "https://example.com/path?a=1&b=2#frag"},
		{"  https://example.com/a (b)<c>\\d  ", "https://example.com/a%20%28b%29%3Cc%3E%5Cd"},
		{"http://x/\x00\x09\x1f\x20\x7f", "http://x/%00%09%1F%20%7F"},
		{"https://example.com/café/中文", "https://example.com/café/中文"},
	}
	for _, tc := range tests {
		if got := escapeMarkdownDestination(tc.in); got != tc.want {
			t.Errorf("escapeMarkdownDestination(%q) = %q, want %q", tc.in, got, tc.want)
		}
	}
}

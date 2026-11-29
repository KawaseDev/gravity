package cloudproxy

import (
	"errors"
	"strings"
	"testing"

	"google.golang.org/protobuf/proto"

	rapv1mainpb "lsrestored/gen/google/gca/aicode/v1main_remote_agent_proxy_go_proto"
	geminipb "lsrestored/gen/third_party/gemini_coder/proto/gemini_coder_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	rappb "lsrestored/gen/third_party/jetski/remote_agent_proxy_pb/remote_agent_proxy_go_proto"
)

func textItem(s string) *commonpb.TextOrScopeItem {
	return &commonpb.TextOrScopeItem{
		Chunk: &commonpb.TextOrScopeItem_Text{Text: s},
	}
}

func scopeItem() *commonpb.TextOrScopeItem {
	return &commonpb.TextOrScopeItem{
		Chunk: &commonpb.TextOrScopeItem_Item{Item: &commonpb.ContextScopeItem{}},
	}
}

func inlineMedia(mime string, data []byte) *commonpb.Media {
	return &commonpb.Media{
		MimeType: mime,
		Payload:  &commonpb.Media_InlineData{InlineData: data},
	}
}

func boolPtr(v bool) *bool { return &v }

func TestIsContinueExecution(t *testing.T) {
	tests := []struct {
		name string
		req  *lspb.SendUserCascadeMessageRequest
		want bool
	}{
		{name: "nil", req: nil, want: true},
		{
			name: "metadata_only",
			req: &lspb.SendUserCascadeMessageRequest{
				CascadeId:       "c-1",
				ClientMessageId: "m-1",
				Tags:            []string{"t1"},
			},
			want: true,
		},
		{
			name: "with_items",
			req:  &lspb.SendUserCascadeMessageRequest{Items: []*commonpb.TextOrScopeItem{textItem("")}},
			want: false,
		},
		{
			name: "with_media",
			req:  &lspb.SendUserCascadeMessageRequest{Media: []*commonpb.Media{{}}},
			want: false,
		},
		{
			name: "with_artifact_comments",
			req:  &lspb.SendUserCascadeMessageRequest{ArtifactComments: []*commonpb.ArtifactComment{{}}},
			want: false,
		},
		{
			name: "with_file_diff_comments",
			req:  &lspb.SendUserCascadeMessageRequest{FileDiffComments: []*commonpb.FileDiffComment{{}}},
			want: false,
		},
		{
			name: "with_file_comments",
			req:  &lspb.SendUserCascadeMessageRequest{FileComments: []*commonpb.FileComment{{}}},
			want: false,
		},
		{
			name: "with_additional_steps",
			req:  &lspb.SendUserCascadeMessageRequest{AdditionalSteps: []*geminipb.Step{{}}},
			want: false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			if got := isContinueExecution(tc.req); got != tc.want {
				t.Fatalf("isContinueExecution() = %v, want %v", got, tc.want)
			}
		})
	}
}

func TestHasPromptItem(t *testing.T) {
	tests := []struct {
		name string
		item *commonpb.TextOrScopeItem
		want bool
	}{
		{name: "nil", item: nil, want: false},
		{name: "empty", item: &commonpb.TextOrScopeItem{}, want: false},
		{name: "whitespace_text", item: textItem(" \t\n "), want: false},
		{name: "non_empty_text", item: textItem(" hello "), want: true},
		{
			name: "nil_scope_item",
			item: &commonpb.TextOrScopeItem{Chunk: &commonpb.TextOrScopeItem_Item{Item: nil}},
			want: false,
		},
		{name: "non_nil_scope_item", item: scopeItem(), want: true},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			if got := hasPromptItem(tc.item); got != tc.want {
				t.Fatalf("hasPromptItem() = %v, want %v", got, tc.want)
			}
		})
	}
}

func TestHasSendContent(t *testing.T) {
	tests := []struct {
		name string
		req  *rapv1mainpb.SendUserCascadeMessageRequest
		want bool
	}{
		{name: "nil", req: nil, want: false},
		{name: "empty", req: &rapv1mainpb.SendUserCascadeMessageRequest{}, want: false},
		{
			name: "whitespace_text_and_empty_media",
			req: &rapv1mainpb.SendUserCascadeMessageRequest{
				MessageText: "   \n\t ",
				Items:       []*commonpb.TextOrScopeItem{nil, textItem("  ")},
				Media:       []*commonpb.Media{nil, {Uri: "file:///tmp/a.png"}, inlineMedia("image/png", nil)},
			},
			want: false,
		},
		{
			name: "message_text",
			req:  &rapv1mainpb.SendUserCascadeMessageRequest{MessageText: "hi"},
			want: true,
		},
		{
			name: "prompt_item_text",
			req:  &rapv1mainpb.SendUserCascadeMessageRequest{Items: []*commonpb.TextOrScopeItem{textItem("x")}},
			want: true,
		},
		{
			name: "prompt_item_scope",
			req:  &rapv1mainpb.SendUserCascadeMessageRequest{Items: []*commonpb.TextOrScopeItem{scopeItem()}},
			want: true,
		},
		{
			name: "inline_media",
			req:  &rapv1mainpb.SendUserCascadeMessageRequest{Media: []*commonpb.Media{inlineMedia("image/png", []byte{1})}},
			want: true,
		},
		{
			name: "artifact_comments",
			req:  &rapv1mainpb.SendUserCascadeMessageRequest{ArtifactComments: []*commonpb.ArtifactComment{{}}},
			want: true,
		},
		{
			name: "file_diff_comments",
			req:  &rapv1mainpb.SendUserCascadeMessageRequest{FileDiffComments: []*commonpb.FileDiffComment{{}}},
			want: true,
		},
		{
			name: "file_comments",
			req:  &rapv1mainpb.SendUserCascadeMessageRequest{FileComments: []*commonpb.FileComment{{}}},
			want: true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			if got := hasSendContent(tc.req); got != tc.want {
				t.Fatalf("hasSendContent() = %v, want %v", got, tc.want)
			}
		})
	}
}

func TestHasStartContent(t *testing.T) {
	tests := []struct {
		name string
		req  *rapv1mainpb.StartCascadeRequest
		want bool
	}{
		{name: "nil", req: nil, want: false},
		{name: "empty", req: &rapv1mainpb.StartCascadeRequest{}, want: false},
		{
			name: "whitespace_and_non_inline_media",
			req: &rapv1mainpb.StartCascadeRequest{
				InitialPrompt: " \n ",
				Items:         []*commonpb.TextOrScopeItem{textItem("  ")},
				Media:         []*commonpb.Media{{Uri: "https://example.com/a.png"}, inlineMedia("image/png", []byte{})},
			},
			want: false,
		},
		{
			name: "initial_prompt",
			req:  &rapv1mainpb.StartCascadeRequest{InitialPrompt: "go"},
			want: true,
		},
		{
			name: "scope_item",
			req:  &rapv1mainpb.StartCascadeRequest{Items: []*commonpb.TextOrScopeItem{scopeItem()}},
			want: true,
		},
		{
			name: "inline_media",
			req:  &rapv1mainpb.StartCascadeRequest{Media: []*commonpb.Media{inlineMedia("image/jpeg", []byte{0xff})}},
			want: true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			if got := hasStartContent(tc.req); got != tc.want {
				t.Fatalf("hasStartContent() = %v, want %v", got, tc.want)
			}
		})
	}
}

func TestMediaSubtype(t *testing.T) {
	tests := []struct {
		mime string
		want string
	}{
		{"image/jpeg", "jpeg"},
		{"image/svg+xml", "svg"},
		{"image/png; charset=utf-8", "png"},
		{"image/webp+extra; q=0.9", "webp"},
		{"image/  gif  ", "gif"},
		{"", "png"},
		{"noslash", "png"},
		{"image/", "png"},
		{"image/   ", "png"},
		{"image/+xml", "png"},
		{"image/; charset=utf-8", "png"},
	}
	for _, tc := range tests {
		if got := mediaSubtype(tc.mime); got != tc.want {
			t.Errorf("mediaSubtype(%q) = %q, want %q", tc.mime, got, tc.want)
		}
	}
}

func TestNameCommentMedia(t *testing.T) {
	orig0 := inlineMedia("image/jpeg", []byte{1, 2})
	orig1 := &commonpb.Media{MimeType: "image/png", Uri: "file:///no-inline.png"}
	orig2 := inlineMedia("image/svg+xml; charset=utf-8", []byte{3})
	orig3 := inlineMedia("", []byte{4})

	input := "Look (referencing image 0) and (referencing image 1) and attached as image 2. Also attached as image 3. Again (referencing image 0)"
	media := []*commonpb.Media{orig0, orig1, orig2, orig3}

	gotText, gotMedia := nameCommentMedia(input, media)

	wantText := "Look (referencing image 0, attached as the file image-0.jpeg) and (referencing image 1) and attached as image 2 (the file image-2.svg). Also attached as image 3 (the file image-3.png). Again (referencing image 0, attached as the file image-0.jpeg)"
	if gotText != wantText {
		t.Fatalf("gotText = %q\nwant    = %q", gotText, wantText)
	}
	if len(gotMedia) != 4 {
		t.Fatalf("len(gotMedia) = %d, want 4", len(gotMedia))
	}
	if gotMedia[0].GetDisplayName() != "image-0.jpeg" {
		t.Errorf("gotMedia[0].DisplayName = %q, want image-0.jpeg", gotMedia[0].GetDisplayName())
	}
	if orig0.GetDisplayName() != "" {
		t.Errorf("orig0 was mutated: DisplayName = %q", orig0.GetDisplayName())
	}
	if gotMedia[1] != orig1 || gotMedia[1].GetDisplayName() != "" {
		t.Errorf("non-inline media should be preserved unmodified")
	}
	if gotMedia[2].GetDisplayName() != "image-2.svg" {
		t.Errorf("gotMedia[2].DisplayName = %q, want image-2.svg", gotMedia[2].GetDisplayName())
	}
	if gotMedia[3].GetDisplayName() != "image-3.png" {
		t.Errorf("gotMedia[3].DisplayName = %q, want image-3.png", gotMedia[3].GetDisplayName())
	}

	// Empty media returns unchanged string and empty slice.
	emptyText, emptyMedia := nameCommentMedia("plain", nil)
	if emptyText != "plain" || len(emptyMedia) != 0 {
		t.Fatalf("empty case: got (%q, len=%d)", emptyText, len(emptyMedia))
	}
}

func TestBuildTypedProxyPrompt(t *testing.T) {
	// Nil request.
	if p := buildTypedProxyPrompt(nil); p.text != "" || p.items != nil || p.media != nil {
		t.Fatalf("nil req: got %+v", p)
	}

	// Whitespace-only text is cleared to "".
	wsReq := &lspb.SendUserCascadeMessageRequest{
		Items: []*commonpb.TextOrScopeItem{textItem("   \n\t ")},
	}
	if p := buildTypedProxyPrompt(wsReq); p.text != "" || p.items != nil {
		t.Fatalf("whitespace req: got %+v", p)
	}

	// Non-whitespace text preserves untrimmed whitespace; text-only items yields nil items.
	textOnlyReq := &lspb.SendUserCascadeMessageRequest{
		Items: []*commonpb.TextOrScopeItem{textItem("  hello  ")},
		Media: []*commonpb.Media{inlineMedia("image/png", []byte{9})},
	}
	p := buildTypedProxyPrompt(textOnlyReq)
	if p.text != "  hello  " {
		t.Fatalf("expected untrimmed text preserved, got %q", p.text)
	}
	if p.items != nil {
		t.Fatalf("expected nil items when no scope item present, got %v", p.items)
	}
	if len(p.media) != 1 {
		t.Fatalf("expected media forwarded, got len=%d", len(p.media))
	}

	// Scope item present clones Items slice.
	inItems := []*commonpb.TextOrScopeItem{textItem("fix "), scopeItem()}
	scopedReq := &lspb.SendUserCascadeMessageRequest{Items: inItems}
	sp := buildTypedProxyPrompt(scopedReq)
	if len(sp.items) != 2 {
		t.Fatalf("expected 2 cloned items, got %d", len(sp.items))
	}
	sp.items[0] = textItem("mutated")
	if inItems[0].GetText() != "fix " {
		t.Fatalf("input Items slice was aliased/mutated")
	}
}

func TestBuildProxyPrompt(t *testing.T) {
	origRender := RenderReviewCommentsFn
	t.Cleanup(func() { RenderReviewCommentsFn = origRender })

	t.Run("prepends_comments_and_media_with_scope_items", func(t *testing.T) {
		var seenInput *cortexpb.CortexStepUserInput
		RenderReviewCommentsFn = func(in *cortexpb.CortexStepUserInput) (string, []*commonpb.Media) {
			seenInput = in
			return "Comment (referencing image 0)", []*commonpb.Media{
				inlineMedia("image/jpeg", []byte{0xaa}),
			}
		}

		userMedia := inlineMedia("image/png", []byte{0xbb})
		req := &lspb.SendUserCascadeMessageRequest{
			Items:            []*commonpb.TextOrScopeItem{textItem("user msg"), scopeItem()},
			Media:            []*commonpb.Media{userMedia},
			ArtifactComments: []*commonpb.ArtifactComment{{}},
			FileDiffComments: []*commonpb.FileDiffComment{{}},
			FileComments:     []*commonpb.FileComment{{}},
		}

		p := buildProxyPrompt(req)
		if seenInput == nil || len(seenInput.ArtifactComments) != 1 || len(seenInput.FileDiffComments) != 1 || len(seenInput.FileComments) != 1 {
			t.Fatalf("RenderReviewCommentsFn did not receive all comment slices: %+v", seenInput)
		}

		wantRendered := "Comment (referencing image 0, attached as the file image-0.jpeg)"
		if p.text != wantRendered+"\n\nuser msg" {
			t.Fatalf("p.text = %q, want %q", p.text, wantRendered+"\n\nuser msg")
		}
		if len(p.items) != 3 {
			t.Fatalf("len(p.items) = %d, want 3", len(p.items))
		}
		if p.items[0].GetText() != wantRendered+"\n\n" {
			t.Fatalf("p.items[0].Text = %q, want %q", p.items[0].GetText(), wantRendered+"\n\n")
		}
		if len(p.media) != 2 {
			t.Fatalf("len(p.media) = %d, want 2", len(p.media))
		}
		if p.media[0].GetDisplayName() != "image-0.jpeg" || p.media[1] != userMedia {
			t.Fatalf("comment media not prepended before user media: %+v", p.media)
		}
	})

	t.Run("rendered_comments_with_empty_user_text", func(t *testing.T) {
		RenderReviewCommentsFn = func(_ *cortexpb.CortexStepUserInput) (string, []*commonpb.Media) {
			return "Only comments", nil
		}
		p := buildProxyPrompt(&lspb.SendUserCascadeMessageRequest{})
		if p.text != "Only comments" {
			t.Fatalf("p.text = %q, want %q", p.text, "Only comments")
		}
		if p.items != nil {
			t.Fatalf("p.items = %v, want nil", p.items)
		}
	})

	t.Run("empty_rendered_still_prepends_comment_media", func(t *testing.T) {
		RenderReviewCommentsFn = func(_ *cortexpb.CortexStepUserInput) (string, []*commonpb.Media) {
			return "", []*commonpb.Media{inlineMedia("image/gif", []byte{1})}
		}
		userMedia := inlineMedia("image/png", []byte{2})
		p := buildProxyPrompt(&lspb.SendUserCascadeMessageRequest{
			Items: []*commonpb.TextOrScopeItem{textItem("hi")},
			Media: []*commonpb.Media{userMedia},
		})
		if p.text != "hi" {
			t.Fatalf("p.text = %q, want %q", p.text, "hi")
		}
		if len(p.media) != 2 || p.media[0].GetDisplayName() != "image-0.gif" || p.media[1] != userMedia {
			t.Fatalf("unexpected media: %+v", p.media)
		}
	})
}

func TestBuildTitleRequest(t *testing.T) {
	origCompact := CompactConversationTitleRequestFn
	t.Cleanup(func() { CompactConversationTitleRequestFn = origCompact })

	compactCalls := 0
	CompactConversationTitleRequestFn = func(req *rapv1mainpb.GenerateConversationTitleRequest) *rapv1mainpb.GenerateConversationTitleRequest {
		compactCalls++
		return req
	}

	// Fallback used when req is nil or text is whitespace-only.
	got := buildTitleRequest(nil, "fallback title")
	if got.GetPrompt() != "fallback title" || got.GetItems() != nil {
		t.Fatalf("nil req: got prompt=%q items=%v", got.GetPrompt(), got.GetItems())
	}

	gotWS := buildTitleRequest(&lspb.SendUserCascadeMessageRequest{
		Items: []*commonpb.TextOrScopeItem{textItem(" \n ")},
	}, "fallback2")
	if gotWS.GetPrompt() != "fallback2" || gotWS.GetItems() != nil {
		t.Fatalf("whitespace req: got prompt=%q items=%v", gotWS.GetPrompt(), gotWS.GetItems())
	}

	// Non-empty text wins over fallback; scope items are cloned.
	inItems := []*commonpb.TextOrScopeItem{textItem("  real prompt  "), scopeItem()}
	gotScoped := buildTitleRequest(&lspb.SendUserCascadeMessageRequest{Items: inItems}, "unused fallback")
	if gotScoped.GetPrompt() != "  real prompt  " {
		t.Fatalf("got prompt=%q, want %q", gotScoped.GetPrompt(), "  real prompt  ")
	}
	if len(gotScoped.GetItems()) != 2 {
		t.Fatalf("len(items) = %d, want 2", len(gotScoped.GetItems()))
	}
	gotScoped.Items[0] = textItem("changed")
	if inItems[0].GetText() != "  real prompt  " {
		t.Fatalf("input items slice was mutated")
	}
	if compactCalls != 3 {
		t.Fatalf("CompactConversationTitleRequestFn called %d times, want 3", compactCalls)
	}
}

func TestBuildSendRequest(t *testing.T) {
	t.Run("nil_req_is_continue_execution", func(t *testing.T) {
		got := buildSendRequest("casc-1", nil)
		if got.GetCascadeId() != "casc-1" || !got.GetContinueExecution() || got.GetConfigOverrides() != nil || got.GetPermissionsConfig() != nil {
			t.Fatalf("unexpected nil req result: %+v", got)
		}
	})

	t.Run("continue_execution_omits_config_overrides_but_keeps_permissions_ask", func(t *testing.T) {
		req := &lspb.SendUserCascadeMessageRequest{
			DeliveryStrategy: cortexpb.MessageDeliveryStrategy(1),
			Tags:             []string{"t1"},
			ClientMessageId:  "cm-1",
			CascadeConfig: &cortexpb.CascadeConfig{
				PlannerConfig: &cortexpb.CascadePlannerConfig{
					PlanModel: commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
					ToolConfig: &cortexpb.CascadeToolConfig{
						PermissionConfig: &cortexpb.PermissionConfig{
							EffectiveGrants: &commonpb.PermissionGrantsConfig{
								Allow: []string{"allow-ignored"},
								Deny:  []string{"deny-ignored"},
								Ask:   []string{"ask-tool"},
							},
						},
					},
				},
			},
		}
		got := buildSendRequest("casc-2", req)
		if !got.GetContinueExecution() {
			t.Fatalf("expected ContinueExecution=true")
		}
		if got.GetConfigOverrides() != nil {
			t.Fatalf("expected nil ConfigOverrides on continue execution, got %+v", got.GetConfigOverrides())
		}
		wantPerm := &commonpb.PermissionGrantsConfig{Ask: []string{"ask-tool"}}
		if !proto.Equal(got.GetPermissionsConfig(), wantPerm) {
			t.Fatalf("PermissionsConfig = %+v, want %+v", got.GetPermissionsConfig(), wantPerm)
		}
		if got.GetClientMessageId() != "cm-1" || got.GetDeliveryStrategy() != cortexpb.MessageDeliveryStrategy(1) {
			t.Fatalf("unexpected metadata fields: %+v", got)
		}
	})

	t.Run("plan_model_precedence_and_requested_model_fallback", func(t *testing.T) {
		reqPlan := &lspb.SendUserCascadeMessageRequest{
			Items: []*commonpb.TextOrScopeItem{textItem("hello")},
			CascadeConfig: &cortexpb.CascadeConfig{
				PlannerConfig: &cortexpb.CascadePlannerConfig{
					PlanModel: commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
					RequestedModel: &commonpb.ModelOrAlias{
						Choice: &commonpb.ModelOrAlias_Model{Model: commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH},
					},
				},
			},
		}
		gotPlan := buildSendRequest("c-plan", reqPlan)
		if gotPlan.GetContinueExecution() {
			t.Fatalf("expected ContinueExecution=false")
		}
		if gotPlan.GetConfigOverrides().GetModel() != commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO || gotPlan.GetConfigOverrides().GetAutonomous() {
			t.Fatalf("unexpected overrides: %+v", gotPlan.GetConfigOverrides())
		}

		reqFallback := &lspb.SendUserCascadeMessageRequest{
			Items: []*commonpb.TextOrScopeItem{textItem("hello")},
			CascadeConfig: &cortexpb.CascadeConfig{
				PlannerConfig: &cortexpb.CascadePlannerConfig{
					RequestedModel: &commonpb.ModelOrAlias{
						Choice: &commonpb.ModelOrAlias_Model{Model: commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH},
					},
				},
			},
		}
		gotFallback := buildSendRequest("c-fb", reqFallback)
		if gotFallback.GetConfigOverrides().GetModel() != commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH {
			t.Fatalf("expected fallback RequestedModel, got %+v", gotFallback.GetConfigOverrides())
		}
	})

	t.Run("forwards_comments_and_media_without_rendering", func(t *testing.T) {
		ac := &commonpb.ArtifactComment{}
		fdc := &commonpb.FileDiffComment{}
		fc := &commonpb.FileComment{}
		m := inlineMedia("image/png", []byte{7})
		req := &lspb.SendUserCascadeMessageRequest{
			Items:            []*commonpb.TextOrScopeItem{textItem("review"), scopeItem()},
			Media:            []*commonpb.Media{m},
			ArtifactComments: []*commonpb.ArtifactComment{ac},
			FileDiffComments: []*commonpb.FileDiffComment{fdc},
			FileComments:     []*commonpb.FileComment{fc},
			Tags:             []string{"a", "b"},
			ClientMessageId:  "cid",
		}
		got := buildSendRequest("c-full", req)
		if got.GetMessageText() != "review" || len(got.GetItems()) != 2 || len(got.GetMedia()) != 1 {
			t.Fatalf("unexpected prompt fields: %+v", got)
		}
		if len(got.GetArtifactComments()) != 1 || len(got.GetFileDiffComments()) != 1 || len(got.GetFileComments()) != 1 {
			t.Fatalf("comments not forwarded")
		}
		if got.GetConfigOverrides() != nil {
			t.Fatalf("expected nil ConfigOverrides when no model specified")
		}
	})
}

func TestBuildStartRequest(t *testing.T) {
	t.Run("nil_inputs", func(t *testing.T) {
		got := buildStartRequest(nil, commonpb.AgentPermissionPreset_AGENT_PERMISSION_PRESET_UNSPECIFIED, nil)
		if got.GetEnvironment() != nil || got.GetConfigOverrides() != nil || got.GetPermissionsConfig() != nil || got.GetWorkspaceUris() != nil {
			t.Fatalf("unexpected non-nil fields on nil input: %+v", got)
		}
	})

	t.Run("capsule_environment_and_full_fields", func(t *testing.T) {
		startReq := &lspb.StartCascadeRequest{
			WorkspaceUris:  []string{"file:///ignored"},
			RequestedModel: commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH,
			ProjectEnvConfig: &lspb.ProjectEnvironmentConfig{
				ProjectId: "proj-42",
			},
			CloudOptions: &lspb.StartCascadeRequest_CloudOptions{
				EnvironmentType:   lspb.StartCascadeRequest_CloudOptions_ENVIRONMENT_TYPE_CAPSULE,
				CapsuleId:         "cap-9",
				ExecutionIdentity: "exec-id",
			},
		}
		sendReq := &lspb.SendUserCascadeMessageRequest{
			Items:           []*commonpb.TextOrScopeItem{textItem("start task"), scopeItem()},
			Tags:            []string{"tag1"},
			ClientMessageId: "cm-start",
			CascadeConfig: &cortexpb.CascadeConfig{
				PlannerConfig: &cortexpb.CascadePlannerConfig{
					PlanModel:  commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
					Autonomous: boolPtr(true),
					ToolConfig: &cortexpb.CascadeToolConfig{
						PermissionConfig: &cortexpb.PermissionConfig{
							EffectiveGrants: &commonpb.PermissionGrantsConfig{
								Allow: []string{"ignored"},
								Ask:   []string{"shell"},
							},
						},
					},
				},
			},
		}

		got := buildStartRequest(startReq, commonpb.AgentPermissionPreset_AGENT_PERMISSION_PRESET_TURBO, sendReq)
		if got.GetInitialPrompt() != "start task" || len(got.GetItems()) != 2 {
			t.Fatalf("unexpected prompt: text=%q items=%d", got.GetInitialPrompt(), len(got.GetItems()))
		}
		if got.GetWorkspaceUris() != nil {
			t.Fatalf("WorkspaceUris must remain nil, got %v", got.GetWorkspaceUris())
		}
		if got.GetProjectId() != "proj-42" || got.GetClientMessageId() != "cm-start" || len(got.GetTags()) != 1 {
			t.Fatalf("unexpected metadata: %+v", got)
		}
		wantEnv := &rappb.Environment{
			ExecutionIdentity: "exec-id",
			Provider: &rappb.Environment_Capsule{
				Capsule: &rappb.Environment_CapsuleConfig{CapsuleId: "cap-9"},
			},
		}
		if !proto.Equal(got.GetEnvironment(), wantEnv) {
			t.Fatalf("Environment = %+v, want %+v", got.GetEnvironment(), wantEnv)
		}
		wantOverrides := &rappb.ConfigOverrides{
			Model:            commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_PRO,
			Autonomous:       true,
			PermissionPreset: commonpb.AgentPermissionPreset_AGENT_PERMISSION_PRESET_TURBO,
		}
		if !proto.Equal(got.GetConfigOverrides(), wantOverrides) {
			t.Fatalf("ConfigOverrides = %+v, want %+v", got.GetConfigOverrides(), wantOverrides)
		}
		wantPerm := &commonpb.PermissionGrantsConfig{Ask: []string{"shell"}}
		if !proto.Equal(got.GetPermissionsConfig(), wantPerm) {
			t.Fatalf("PermissionsConfig = %+v, want %+v", got.GetPermissionsConfig(), wantPerm)
		}
	})

	t.Run("environment_variants_and_override_combinations", func(t *testing.T) {
		// ExecutionIdentity alone -> non-nil Environment with nil Provider.
		gotExec := buildStartRequest(&lspb.StartCascadeRequest{
			CloudOptions: &lspb.StartCascadeRequest_CloudOptions{ExecutionIdentity: "id-only"},
		}, commonpb.AgentPermissionPreset_AGENT_PERMISSION_PRESET_UNSPECIFIED, nil)
		if gotExec.GetEnvironment().GetExecutionIdentity() != "id-only" || gotExec.GetEnvironment().GetProvider() != nil {
			t.Fatalf("unexpected env: %+v", gotExec.GetEnvironment())
		}

		// Capsule type with empty CapsuleId still sets Provider.
		gotEmptyCap := buildStartRequest(&lspb.StartCascadeRequest{
			CloudOptions: &lspb.StartCascadeRequest_CloudOptions{
				EnvironmentType: lspb.StartCascadeRequest_CloudOptions_ENVIRONMENT_TYPE_CAPSULE,
			},
		}, commonpb.AgentPermissionPreset_AGENT_PERMISSION_PRESET_UNSPECIFIED, nil)
		if gotEmptyCap.GetEnvironment().GetCapsule() == nil {
			t.Fatalf("expected non-nil Capsule provider even when CapsuleId is empty")
		}

		// Preset alone creates ConfigOverrides.
		gotPresetOnly := buildStartRequest(nil, commonpb.AgentPermissionPreset_AGENT_PERMISSION_PRESET_AUTO, nil)
		wantPresetOnly := &rappb.ConfigOverrides{
			PermissionPreset: commonpb.AgentPermissionPreset_AGENT_PERMISSION_PRESET_AUTO,
		}
		if !proto.Equal(gotPresetOnly.GetConfigOverrides(), wantPresetOnly) {
			t.Fatalf("ConfigOverrides = %+v, want %+v", gotPresetOnly.GetConfigOverrides(), wantPresetOnly)
		}

		// Autonomous alone creates ConfigOverrides.
		gotAutoOnly := buildStartRequest(nil, commonpb.AgentPermissionPreset_AGENT_PERMISSION_PRESET_UNSPECIFIED, &lspb.SendUserCascadeMessageRequest{
			CascadeConfig: &cortexpb.CascadeConfig{
				PlannerConfig: &cortexpb.CascadePlannerConfig{Autonomous: boolPtr(true)},
			},
		})
		if !gotAutoOnly.GetConfigOverrides().GetAutonomous() || gotAutoOnly.GetConfigOverrides().GetModel() != commonpb.Model_MODEL_UNSPECIFIED {
			t.Fatalf("unexpected autonomous-only overrides: %+v", gotAutoOnly.GetConfigOverrides())
		}

		// Fallback to startReq.RequestedModel when plannerCfg has no model.
		gotStartModel := buildStartRequest(&lspb.StartCascadeRequest{
			RequestedModel: commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH_LITE,
		}, commonpb.AgentPermissionPreset_AGENT_PERMISSION_PRESET_UNSPECIFIED, nil)
		if gotStartModel.GetConfigOverrides().GetModel() != commonpb.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH_LITE {
			t.Fatalf("expected fallback to startReq.RequestedModel, got %+v", gotStartModel.GetConfigOverrides())
		}
	})
}

func TestBuildWatchAgentTopic(t *testing.T) {
	tests := []struct {
		name      string
		agentID   string
		sessionID string
		topic     lspb.WatchAgentRemoteSessionTopic
		want      *rapv1mainpb.WatchTopic
		wantErr   string
	}{
		{
			name:    "unspecified_empty_session_routes_to_sessions",
			agentID: "agent-1",
			topic:   lspb.WatchAgentRemoteSessionTopic_WATCH_AGENT_REMOTE_SESSION_TOPIC_UNSPECIFIED,
			want: &rapv1mainpb.WatchTopic{
				Target: &rapv1mainpb.WatchTopic_AgentRemoteSessions_{
					AgentRemoteSessions: &rapv1mainpb.WatchTopic_AgentRemoteSessions{AgentId: "agent-1"},
				},
			},
		},
		{
			name:      "unspecified_with_session_routes_to_session_messages",
			agentID:   "agent-1",
			sessionID: "sess-1",
			topic:     lspb.WatchAgentRemoteSessionTopic_WATCH_AGENT_REMOTE_SESSION_TOPIC_UNSPECIFIED,
			want: &rapv1mainpb.WatchTopic{
				Target: &rapv1mainpb.WatchTopic_AgentRemoteSessionMessages_{
					AgentRemoteSessionMessages: &rapv1mainpb.WatchTopic_AgentRemoteSessionMessages{
						AgentId:   "agent-1",
						SessionId: "sess-1",
					},
				},
			},
		},
		{
			name:    "sessions_ok",
			agentID: "agent-2",
			topic:   lspb.WatchAgentRemoteSessionTopic_WATCH_AGENT_REMOTE_SESSION_TOPIC_SESSIONS,
			want: &rapv1mainpb.WatchTopic{
				Target: &rapv1mainpb.WatchTopic_AgentRemoteSessions_{
					AgentRemoteSessions: &rapv1mainpb.WatchTopic_AgentRemoteSessions{AgentId: "agent-2"},
				},
			},
		},
		{
			name:      "sessions_rejects_session_id",
			agentID:   "agent-2",
			sessionID: "sess-bad",
			topic:     lspb.WatchAgentRemoteSessionTopic_WATCH_AGENT_REMOTE_SESSION_TOPIC_SESSIONS,
			wantErr:   "session_id must be empty for SESSIONS topic",
		},
		{
			name:      "session_messages_ok",
			agentID:   "agent-3",
			sessionID: "sess-3",
			topic:     lspb.WatchAgentRemoteSessionTopic_WATCH_AGENT_REMOTE_SESSION_TOPIC_SESSION_MESSAGES,
			want: &rapv1mainpb.WatchTopic{
				Target: &rapv1mainpb.WatchTopic_AgentRemoteSessionMessages_{
					AgentRemoteSessionMessages: &rapv1mainpb.WatchTopic_AgentRemoteSessionMessages{
						AgentId:   "agent-3",
						SessionId: "sess-3",
					},
				},
			},
		},
		{
			name:    "session_messages_requires_session_id",
			agentID: "agent-3",
			topic:   lspb.WatchAgentRemoteSessionTopic_WATCH_AGENT_REMOTE_SESSION_TOPIC_SESSION_MESSAGES,
			wantErr: "session_id is required for SESSION_MESSAGES topic",
		},
		{
			name:    "coordination_ok",
			agentID: "agent-4",
			topic:   lspb.WatchAgentRemoteSessionTopic_WATCH_AGENT_REMOTE_SESSION_TOPIC_COORDINATION,
			want: &rapv1mainpb.WatchTopic{
				Target: &rapv1mainpb.WatchTopic_AgentCoordination_{
					AgentCoordination: &rapv1mainpb.WatchTopic_AgentCoordination{AgentId: "agent-4"},
				},
			},
		},
		{
			name:      "coordination_rejects_session_id",
			agentID:   "agent-4",
			sessionID: "sess-bad",
			topic:     lspb.WatchAgentRemoteSessionTopic_WATCH_AGENT_REMOTE_SESSION_TOPIC_COORDINATION,
			wantErr:   "session_id must be empty for COORDINATION topic",
		},
		{
			name:    "conversations_ok",
			agentID: "agent-5",
			topic:   lspb.WatchAgentRemoteSessionTopic_WATCH_AGENT_REMOTE_SESSION_TOPIC_CONVERSATIONS,
			want: &rapv1mainpb.WatchTopic{
				Target: &rapv1mainpb.WatchTopic_AgentConversations_{
					AgentConversations: &rapv1mainpb.WatchTopic_AgentConversations{AgentId: "agent-5"},
				},
			},
		},
		{
			name:      "conversations_rejects_session_id",
			agentID:   "agent-5",
			sessionID: "sess-bad",
			topic:     lspb.WatchAgentRemoteSessionTopic_WATCH_AGENT_REMOTE_SESSION_TOPIC_CONVERSATIONS,
			wantErr:   "session_id must be empty for CONVERSATIONS topic",
		},
		{
			name:    "unknown_topic",
			agentID: "agent-6",
			topic:   lspb.WatchAgentRemoteSessionTopic(99),
			wantErr: "unknown watch topic 99",
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := buildWatchAgentTopic(tc.agentID, tc.sessionID, tc.topic)
			if tc.wantErr != "" {
				if err == nil {
					t.Fatalf("expected error containing %q, got nil (topic=%+v)", tc.wantErr, got)
				}
				if !errors.Is(err, ErrInvalidArgument) {
					t.Fatalf("expected error wrapping ErrInvalidArgument, got %v", err)
				}
				if !strings.Contains(err.Error(), tc.wantErr) {
					t.Fatalf("error = %q, want substring %q", err.Error(), tc.wantErr)
				}
				if got != nil {
					t.Fatalf("expected nil WatchTopic on error, got %+v", got)
				}
				return
			}
			if err != nil {
				t.Fatalf("unexpected error: %v", err)
			}
			if !proto.Equal(got, tc.want) {
				t.Fatalf("WatchTopic = %+v, want %+v", got, tc.want)
			}
		})
	}
}

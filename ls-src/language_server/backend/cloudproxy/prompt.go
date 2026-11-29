package cloudproxy

import (
	"cmp"
	"fmt"
	"slices"
	"strings"

	"google.golang.org/protobuf/proto"

	rapv1mainpb "lsrestored/gen/google/gca/aicode/v1main_remote_agent_proxy_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
)

// orig: google3/third_party/jetski/language_server/backend/cloudproxy/cloudproxy.buildProxyPrompt @0x1435acb80 pclntab_size=1472 conf=high
func buildProxyPrompt(req *lspb.SendUserCascadeMessageRequest) proxyPrompt {
	p := buildTypedProxyPrompt(req)
	rendered, commentMedia := nameCommentMedia(RenderReviewCommentsFn(&cortexpb.CortexStepUserInput{
		ArtifactComments: req.GetArtifactComments(),
		FileDiffComments: req.GetFileDiffComments(),
		FileComments:     req.GetFileComments(),
	}))
	if rendered != "" {
		if p.text == "" {
			p.text = rendered
		} else {
			p.text = rendered + "\n\n" + p.text
		}
		if p.items != nil {
			p.items = append([]*commonpb.TextOrScopeItem{
				{Chunk: &commonpb.TextOrScopeItem_Text{Text: rendered + "\n\n"}},
			}, p.items...)
		}
	}
	if len(commentMedia) > 0 {
		merged := append([]*commonpb.Media(nil), commentMedia...)
		p.media = append(merged, p.media...)
	}
	return p
}

// orig: google3/third_party/jetski/language_server/backend/cloudproxy/cloudproxy.buildTitleRequest @0x1435ad140 pclntab_size=736 conf=high
func buildTitleRequest(req *lspb.SendUserCascadeMessageRequest, fallbackPrompt string) *rapv1mainpb.GenerateConversationTitleRequest {
	text, _ := ConvertMentionsToPromptFn(req.GetItems(), true)
	if strings.TrimSpace(text) == "" {
		text = ""
	}
	var items []*commonpb.TextOrScopeItem
	if slices.ContainsFunc(req.GetItems(), func(item *commonpb.TextOrScopeItem) bool { return item.GetItem() != nil }) {
		items = slices.Clone(req.GetItems())
	}
	return CompactConversationTitleRequestFn(&rapv1mainpb.GenerateConversationTitleRequest{
		Prompt: cmp.Or(text, fallbackPrompt),
		Items:  items,
	})
}

// orig: google3/third_party/jetski/language_server/backend/cloudproxy/cloudproxy.buildTypedProxyPrompt @0x1435ade40 pclntab_size=640 conf=high
func buildTypedProxyPrompt(req *lspb.SendUserCascadeMessageRequest) proxyPrompt {
	text, _ := ConvertMentionsToPromptFn(req.GetItems(), true)
	if strings.TrimSpace(text) == "" {
		text = ""
	}
	var items []*commonpb.TextOrScopeItem
	if slices.ContainsFunc(req.GetItems(), func(item *commonpb.TextOrScopeItem) bool { return item.GetItem() != nil }) {
		items = slices.Clone(req.GetItems())
	}
	return proxyPrompt{
		text:  text,
		items: items,
		media: req.GetMedia(),
	}
}

// orig: google3/third_party/jetski/language_server/backend/cloudproxy/cloudproxy.nameCommentMedia @0x1435ae0c0 pclntab_size=1280 conf=high
func nameCommentMedia(rendered string, media []*commonpb.Media) (string, []*commonpb.Media) {
	named := make([]*commonpb.Media, len(media))
	for i, m := range media {
		named[i] = m
		if len(m.GetInlineData()) == 0 {
			continue
		}
		name := fmt.Sprintf("image-%d.%s", i, mediaSubtype(m.GetMimeType()))
		cloned := proto.Clone(m).(*commonpb.Media)
		cloned.DisplayName = name
		named[i] = cloned
		rendered = strings.ReplaceAll(
			rendered,
			fmt.Sprintf("(referencing image %d)", i),
			fmt.Sprintf("(referencing image %d, attached as the file %s)", i, name),
		)
		rendered = strings.ReplaceAll(
			rendered,
			fmt.Sprintf("attached as image %d.", i),
			fmt.Sprintf("attached as image %d (the file %s).", i, name),
		)
	}
	return rendered, named
}

// orig: google3/third_party/jetski/language_server/backend/cloudproxy/cloudproxy.mediaSubtype @0x1435ae5c0 pclntab_size=160 conf=high
func mediaSubtype(mimeType string) string {
	_, after, _ := strings.Cut(mimeType, "/")
	before, _, _ := strings.Cut(after, "+")
	before, _, _ = strings.Cut(before, ";")
	sub := strings.TrimSpace(before)
	if sub == "" {
		return "png"
	}
	return sub
}

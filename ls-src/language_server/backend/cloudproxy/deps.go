// Package cloudproxy restores the M8 remote-agent proxy request-builder
// subset of google3/third_party/jetski/language_server/backend/cloudproxy/cloudproxy
// from language-server.exe.
//
// Original source files represented in this M8 subset (from pclntab):
//   - third_party/jetski/language_server/backend/cloudproxy/cascade.go
//   - third_party/jetski/language_server/backend/cloudproxy/prompt.go
//   - third_party/jetski/language_server/backend/cloudproxy/sessions.go
package cloudproxy

import (
	"errors"
	"strings"

	rapv1mainpb "lsrestored/gen/google/gca/aicode/v1main_remote_agent_proxy_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
)

// ErrInvalidArgument mirrors the backend sentinel error at global @0x14c7566d0
// (*errors.errorString = "invalid argument"), copied into cloudproxy.init
// (@0x14356d900) and wrapped via fmt.Errorf("%w: ...", ErrInvalidArgument) in
// buildWatchAgentTopic (@0x1435b77a0).
// Replace with google3/third_party/jetski/language_server/backend once restored.
var ErrInvalidArgument = errors.New("invalid argument")

// proxyPrompt is the 64-byte value struct returned by buildTypedProxyPrompt and
// buildProxyPrompt and consumed by buildSendRequest and buildStartRequest.
//
// UNCERTAIN(struct/field names inferred; unexported value type absent from RTTI,
// exact ABI layout verified from disassembly: 64B = string + []*TextOrScopeItem + []*Media)
type proxyPrompt struct {
	text  string
	items []*commonpb.TextOrScopeItem
	media []*commonpb.Media
}

// Replaceable hooks for sibling-package helpers not yet restored under ls-src:
//   - ConvertMentionsToPromptFn:
//     google3/third_party/jetski/language_server/chat/chat.ConvertMentionsToPrompt @0x14191cc40
//   - RenderReviewCommentsFn:
//     google3/third_party/jetski/cortex/utils/utils.RenderReviewComments @0x141a07ac0
//   - CompactConversationTitleRequestFn:
//     google3/third_party/jetski/language_server/code_assist_client/codeassistclient.CompactConversationTitleRequest @0x142d8afe0
var (
	ConvertMentionsToPromptFn         = defaultConvertMentionsToPrompt
	RenderReviewCommentsFn            = defaultRenderReviewComments
	CompactConversationTitleRequestFn = defaultCompactConversationTitleRequest
)

// defaultConvertMentionsToPrompt is a minimal stand-in for
// chat.ConvertMentionsToPrompt (@0x14191cc40): concatenates Text chunks and
// collects non-nil ContextScopeItem mentions.
func defaultConvertMentionsToPrompt(items []*commonpb.TextOrScopeItem, _ bool) (string, []*commonpb.ContextScopeItem) {
	var b strings.Builder
	var scopeItems []*commonpb.ContextScopeItem
	for _, it := range items {
		if it == nil {
			continue
		}
		switch c := it.Chunk.(type) {
		case *commonpb.TextOrScopeItem_Text:
			b.WriteString(c.Text)
		case *commonpb.TextOrScopeItem_Item:
			scopeItems = append(scopeItems, c.Item)
		}
	}
	return b.String(), scopeItems
}

// defaultRenderReviewComments is a minimal stand-in for
// cortex/utils.RenderReviewComments (@0x141a07ac0).
func defaultRenderReviewComments(_ *cortexpb.CortexStepUserInput) (string, []*commonpb.Media) {
	return "", nil
}

// defaultCompactConversationTitleRequest is a minimal stand-in for
// codeassistclient.CompactConversationTitleRequest (@0x142d8afe0), which in the
// binary truncates Prompt and item text to 4096 runes (0x1000).
func defaultCompactConversationTitleRequest(req *rapv1mainpb.GenerateConversationTitleRequest) *rapv1mainpb.GenerateConversationTitleRequest {
	return req
}

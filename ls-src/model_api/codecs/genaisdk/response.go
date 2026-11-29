package genaisdk

import (
	"encoding/json"
	"fmt"

	"github.com/google/uuid"
	"google.golang.org/genai"

	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/modelapiinterface"
)

// isBlockedReasonSpecified reports whether a PromptFeedback block reason is set and non-unspecified
// (inlined into convertGeminiResponseToModelResponseChunk @0x143250d00).
func isBlockedReasonSpecified(reason genai.BlockedReason) bool {
	return reason != "" && reason != genai.BlockedReasonUnspecified
}

// convertFinishReason maps a GenAI FinishReason to commonpb.StopReason
// (inlined into convertGeminiResponseToModelResponseChunk @0x143250d00).
func convertFinishReason(reason genai.FinishReason) commonpb.StopReason {
	switch reason {
	case genai.FinishReasonStop:
		return commonpb.StopReason_STOP_REASON_STOP_PATTERN
	case genai.FinishReasonMaxTokens:
		return commonpb.StopReason_STOP_REASON_MAX_TOKENS
	case genai.FinishReasonSPII,
		genai.FinishReasonSafety,
		genai.FinishReasonBlocklist,
		genai.FinishReasonRecitation,
		genai.FinishReasonImageSafety,
		genai.FinishReasonProhibitedContent:
		return commonpb.StopReason_STOP_REASON_CONTENT_FILTER
	case genai.FinishReasonLanguage,
		genai.FinishReasonTooManyToolCalls:
		return commonpb.StopReason_STOP_REASON_ERROR
	case genai.FinishReasonUnexpectedToolCall,
		genai.FinishReasonMalformedFunctionCall:
		return commonpb.StopReason_STOP_REASON_IMPROPER_FORMAT
	default:
		return commonpb.StopReason_STOP_REASON_UNSPECIFIED
	}
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.convertGeminiResponseToModelResponseChunk @0x143250d00 pclntab_size=4384 conf=high
func convertGeminiResponseToModelResponseChunk(resp *genai.GenerateContentResponse) *modelapiinterface.ModelResponseChunk {
	chunk := &modelapiinterface.ModelResponseChunk{
		ID:            resp.ResponseID,
		ResponseModel: resp.ModelVersion,
	}

	if len(resp.Candidates) > 0 {
		chunk.ProviderAssignedMessageID = resp.ResponseID
	}

	var citations []*commonpb.Citation
	for _, cand := range resp.Candidates {
		if cand == nil {
			continue
		}
		if cand.CitationMetadata != nil {
			for _, cit := range cand.CitationMetadata.Citations {
				if cit == nil {
					continue
				}
				citations = append(citations, &commonpb.Citation{
					StartIndex: cit.StartIndex,
					EndIndex:   cit.EndIndex,
					Uri:        cit.URI,
					Title:      cit.Title,
					License:    cit.License,
				})
			}
		}

		if cand.Content != nil {
			for _, part := range cand.Content.Parts {
				if part == nil {
					continue
				}
				if part.FunctionCall == nil && part.ToolCall == nil && part.ToolResponse == nil && len(part.ThoughtSignature) > 0 {
					chunk.DeltaSignature = append(chunk.DeltaSignature, part.ThoughtSignature...)
				}

				if part.Text != "" {
					if part.Thought {
						chunk.DeltaThinking += part.Text
					} else {
						chunk.DeltaText += part.Text
					}
				} else if part.FunctionCall != nil {
					fc := part.FunctionCall
					argsBytes, err := json.Marshal(fc.Args)
					if err != nil {
						ReportErrorFn(fmt.Errorf("failed to marshal function call args for tool %q: %w", fc.Name, err))
						log.Errorf("failed to marshal function call args for tool %q: %v", fc.Name, err)
						continue
					}
					id := fc.ID
					if id == "" {
						id = uuid.New().String()
					}
					chunk.DeltaToolCalls = append(chunk.DeltaToolCalls, &commonpb.ChatToolCall{
						Id:                id,
						Name:              fc.Name,
						ArgumentsJson:     string(argsBytes),
						ThinkingSignature: part.ThoughtSignature,
					})
				}
			}
		}

		if cand.FinishReason != "" {
			chunk.StopReason = convertFinishReason(cand.FinishReason)
			chunk.StopMessage = cand.FinishMessage
		}
	}

	if len(citations) > 0 {
		chunk.CitationMetadata = &commonpb.CitationMetadata{
			Citations: citations,
		}
	}

	if len(resp.Candidates) == 0 && resp.PromptFeedback != nil && isBlockedReasonSpecified(resp.PromptFeedback.BlockReason) {
		chunk.StopReason = commonpb.StopReason_STOP_REASON_CONTENT_FILTER
		msg := resp.PromptFeedback.BlockReasonMessage
		if msg == "" {
			msg = string(resp.PromptFeedback.BlockReason)
		}
		chunk.StopMessage = msg
	}

	chunk.Usage = mapUsageMetadata(resp)
	if chunk.Usage != nil {
		if resp.ResponseID != "" {
			chunk.Usage.MessageId = resp.ResponseID
			chunk.Usage.ResponseId = resp.ResponseID
		}
		chunk.DeltaTokens = uint32(chunk.Usage.ResponseOutputTokens)
	}

	return chunk
}

// sanitizeTokenCount clamps negative int32 token counts to 0 (inlined into mapUsageMetadata).
func sanitizeTokenCount(v int32) uint64 {
	if v < 0 {
		return 0
	}
	return uint64(v)
}

// mapModality maps genai.MediaModality to commonpb.Modality (inlined into mapUsageMetadata).
func mapModality(m genai.MediaModality) commonpb.Modality {
	switch m {
	case genai.MediaModalityText:
		return commonpb.Modality_TEXT
	case genai.MediaModalityImage:
		return commonpb.Modality_IMAGE
	case genai.MediaModalityVideo:
		return commonpb.Modality_VIDEO
	case genai.MediaModalityAudio:
		return commonpb.Modality_AUDIO
	case genai.MediaModalityDocument:
		return commonpb.Modality_DOCUMENT
	default:
		return commonpb.Modality_MODALITY_UNSPECIFIED
	}
}

// mapModalityTokenDetails converts GenAI modality token breakdowns to proto ModalityTokenCount slices
// (inlined into mapUsageMetadata).
func mapModalityTokenDetails(details []*genai.ModalityTokenCount) []*commonpb.ModalityTokenCount {
	if len(details) == 0 {
		return nil
	}
	out := make([]*commonpb.ModalityTokenCount, 0, len(details))
	for _, d := range details {
		if d == nil {
			continue
		}
		out = append(out, &commonpb.ModalityTokenCount{
			Modality:   mapModality(d.Modality),
			TokenCount: sanitizeTokenCount(d.TokenCount),
		})
	}
	return out
}

// orig: google3/third_party/jetski/model_api/codecs/genaisdk/genaisdk.mapUsageMetadata @0x143251e20 pclntab_size=2592 conf=high
func mapUsageMetadata(resp *genai.GenerateContentResponse) *commonpb.ModelUsageStats {
	if resp == nil || resp.UsageMetadata == nil {
		return nil
	}
	um := resp.UsageMetadata

	promptTokens := max(um.PromptTokenCount, 0)
	cachedTokens := max(um.CachedContentTokenCount, 0)
	inputTokens := max(promptTokens-cachedTokens, 0)

	responseOutput := sanitizeTokenCount(um.CandidatesTokenCount)
	thinkingOutput := sanitizeTokenCount(um.ThoughtsTokenCount)
	outputTokens := responseOutput + thinkingOutput

	return &commonpb.ModelUsageStats{
		InputTokens:                uint64(inputTokens),
		OutputTokens:               outputTokens,
		ThinkingOutputTokens:       thinkingOutput,
		ResponseOutputTokens:       responseOutput,
		CacheReadTokens:            uint64(cachedTokens),
		PromptTokensDetails:        mapModalityTokenDetails(um.PromptTokensDetails),
		CacheTokensDetails:         mapModalityTokenDetails(um.CacheTokensDetails),
		CandidatesTokensDetails:    mapModalityTokenDetails(um.CandidatesTokensDetails),
		ToolUsePromptTokensDetails: mapModalityTokenDetails(um.ToolUsePromptTokensDetails),
	}
}

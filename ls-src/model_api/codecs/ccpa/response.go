package ccpa

import (
	"encoding/json"
	"errors"
	"fmt"

	"github.com/google/uuid"

	contentpb "lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	predictionpb "lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/modelapiinterface"
)

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.ConvertResponse @0x14256b680 pclntab_size=6656 conf=high
func ConvertResponse(resp *v1internalpb.GenerateContentResponse) (*modelapiinterface.ModelResponseChunk, error) {
	if resp == nil {
		return nil, errors.New("nil CCPA response")
	}

	inner := resp.GetResponse()
	chunk := &modelapiinterface.ModelResponseChunk{
		ID:                    inner.GetResponseId(),
		ResponseModel:         inner.GetModelVersion(),
		TraceID:               resp.GetTraceId(),
		DeltaCustomExtensions: safetySignalsToCustomExtensions(resp.GetMetadata().GetSafetySignals()),
	}
	if len(inner.GetCandidates()) > 0 {
		chunk.ProviderAssignedMessageID = inner.GetResponseId()
	}
	if len(resp.GetConsumedCredits()) > 0 {
		chunk.ConsumedCredits = resp.GetConsumedCredits()
	}
	if inner == nil {
		return chunk, nil
	}

	var citations []*commonpb.Citation
	var sources []*commonpb.Source
	var supports []*commonpb.GroundingSupport

	for _, cand := range inner.GetCandidates() {
		for _, c := range cand.GetCitationMetadata().GetCitations() {
			citations = append(citations, &commonpb.Citation{
				StartIndex: c.GetStartIndex(),
				EndIndex:   c.GetEndIndex(),
				Uri:        c.GetUri(),
				Title:      c.GetTitle(),
				License:    c.GetLicense(),
			})
		}

		if gm := cand.GetGroundingMetadata(); gm != nil {
			for _, gc := range gm.GetGroundingChunks() {
				sources = append(sources, extractGroundingSource(gc))
			}
			for _, gs := range gm.GetGroundingSupports() {
				if gs == nil {
					continue
				}
				sup := &commonpb.GroundingSupport{
					SourceIndices: gs.GetGroundingChunkIndices(),
				}
				if seg := gs.GetSegment(); seg != nil {
					start := seg.GetStartIndex()
					end := seg.GetEndIndex()
					sup.StartIndex = &start
					sup.EndIndex = &end
					sup.SegmentText = seg.GetText()
				}
				supports = append(supports, sup)
			}
		}

		for _, part := range cand.GetContent().GetParts() {
			if text := part.GetText(); text != "" {
				isRawThought := part.GetRawThought()
				if !isRawThought {
					if cm := part.GetCustomMetadata(); cm != nil {
						if rawVal := cm.GetFields()["raw_thought"]; rawVal != nil && rawVal.GetBoolValue() {
							isRawThought = true
						}
					}
				}
				if isRawThought {
					chunk.DeltaRawThinking += text
				} else if part.GetThought() {
					chunk.DeltaThinking += text
					chunk.DeltaRawGeneration += text
				} else {
					chunk.DeltaText += text
					chunk.DeltaRawGeneration += text
				}
				if sig := part.GetThoughtSignature(); len(sig) > 0 {
					chunk.DeltaSignature = append(chunk.DeltaSignature, sig...)
				}
				continue
			}

			if fc := part.GetFunctionCall(); fc != nil {
				if partialArgs := fc.GetPartialArgs(); len(partialArgs) > 0 {
					for _, pa := range partialArgs {
						chunk.DeltaToolCalls = append(chunk.DeltaToolCalls, &commonpb.ChatToolCall{
							ArgumentsJson: pa.GetStringValue(),
						})
					}
					continue
				}

				var argsJSON string
				if fc.GetArgs() != nil {
					b, err := json.Marshal(fc.GetArgs())
					if err != nil {
						return nil, fmt.Errorf("failed to marshal tool arguments: %w", err)
					}
					argsJSON = string(b)
				}
				callID := fc.GetId()
				if callID == "" {
					callID = uuid.New().String()
				}
				chunk.DeltaToolCalls = append(chunk.DeltaToolCalls, &commonpb.ChatToolCall{
					Id:                callID,
					Name:              fc.GetName(),
					ArgumentsJson:     argsJSON,
					ThinkingSignature: part.GetThoughtSignature(),
				})
				continue
			}

			if part.GetToolCall() != nil || part.GetToolResponse() != nil {
				continue
			}

			if sig := part.GetThoughtSignature(); len(sig) > 0 {
				chunk.DeltaSignature = append(chunk.DeltaSignature, sig...)
			}
		}

		if fr := cand.GetFinishReason(); fr != contentpb.Candidate_FINISH_REASON_UNSPECIFIED {
			switch fr {
			case contentpb.Candidate_FINISH_REASON_UNSPECIFIED:
				chunk.StopReason = commonpb.StopReason_STOP_REASON_UNSPECIFIED
			case contentpb.Candidate_STOP:
				chunk.StopReason = commonpb.StopReason_STOP_REASON_STOP_PATTERN
			case contentpb.Candidate_MAX_TOKENS,
				contentpb.Candidate_CONTINUATION:
				chunk.StopReason = commonpb.StopReason_STOP_REASON_MAX_TOKENS
			case contentpb.Candidate_SAFETY,
				contentpb.Candidate_RECITATION,
				contentpb.Candidate_BLOCKLIST,
				contentpb.Candidate_PROHIBITED_CONTENT,
				contentpb.Candidate_SPII,
				contentpb.Candidate_MODEL_ARMOR,
				contentpb.Candidate_IMAGE_SAFETY,
				contentpb.Candidate_IMAGE_PROHIBITED_CONTENT,
				contentpb.Candidate_IMAGE_RECITATION:
				chunk.StopReason = commonpb.StopReason_STOP_REASON_CONTENT_FILTER
			case contentpb.Candidate_MALFORMED_FUNCTION_CALL,
				contentpb.Candidate_UNEXPECTED_TOOL_CALL:
				chunk.StopReason = commonpb.StopReason_STOP_REASON_IMPROPER_FORMAT
			case contentpb.Candidate_TOO_MANY_TOOL_CALLS:
				chunk.StopReason = commonpb.StopReason_STOP_REASON_ERROR
			case contentpb.Candidate_OTHER,
				contentpb.Candidate_IMAGE_OTHER,
				contentpb.Candidate_NO_IMAGE,
				contentpb.Candidate_MALFORMED_RESPONSE:
				chunk.StopReason = commonpb.StopReason_STOP_REASON_OTHER
			default:
				chunk.StopReason = commonpb.StopReason_STOP_REASON_OTHER
			}
			chunk.StopMessage = cand.GetFinishMessage()
		}
	}

	if len(citations) > 0 {
		chunk.CitationMetadata = &commonpb.CitationMetadata{
			Citations: citations,
		}
	}
	if len(sources) > 0 || len(supports) > 0 {
		chunk.GroundingMetadata = &commonpb.GroundingMetadata{
			Sources:           sources,
			GroundingSupports: supports,
		}
	}

	if len(inner.GetCandidates()) == 0 && inner.GetPromptFeedback().GetBlockReason() != 0 {
		chunk.StopReason = commonpb.StopReason_STOP_REASON_CONTENT_FILTER
		chunk.StopMessage = inner.GetPromptFeedback().GetBlockReasonMessage()
		if chunk.StopMessage == "" {
			chunk.StopMessage = inner.GetPromptFeedback().GetBlockReason().String()
		}
	}

	if usage := inner.GetUsageMetadata(); usage != nil {
		chunk.Usage = mapMasterUsageMetadata(usage, inner.GetResponseId())
		chunk.DeltaTokens = uint32(chunk.Usage.ResponseOutputTokens)
	}

	return chunk, nil
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.ExtractGeneratedImage @0x14256d080 pclntab_size=640 conf=high
func ExtractGeneratedImage(resp *predictionpb.GenerateContentResponse) (*modelapiinterface.ImageGenerationResponse, error) {
	if resp == nil {
		return nil, errors.New("no response in generate content result")
	}
	for _, cand := range resp.GetCandidates() {
		for _, part := range cand.GetContent().GetParts() {
			if blob := part.GetInlineData(); blob != nil {
				return &modelapiinterface.ImageGenerationResponse{
					GeneratedMedia: &commonpb.Media{
						MimeType: blob.GetMimeType(),
						Payload: &commonpb.Media_InlineData{
							InlineData: blob.GetData(),
						},
					},
					ModelName: resp.GetModelVersion(),
				}, nil
			}
		}
	}
	return nil, errors.New("no image generated in response")
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.mapMasterUsageMetadata @0x14256d300 pclntab_size=864 conf=high
func mapMasterUsageMetadata(meta *predictionpb.GenerateContentResponse_UsageMetadata, responseID string) *commonpb.ModelUsageStats {
	if meta == nil {
		return nil
	}
	promptTokens := max(int32(0), meta.GetPromptTokenCount())
	cachedTokens := max(int32(0), meta.GetCachedContentTokenCount())
	thoughtsTokens := max(int32(0), meta.GetThoughtsTokenCount())
	candidatesTokens := max(int32(0), meta.GetCandidatesTokenCount())

	uncachedInput := max(int32(0), promptTokens-cachedTokens)
	thinkingOut := uint64(thoughtsTokens)
	responseOut := uint64(candidatesTokens)

	stats := &commonpb.ModelUsageStats{
		InputTokens:                uint64(uncachedInput),
		OutputTokens:               thinkingOut + responseOut,
		ThinkingOutputTokens:       thinkingOut,
		ResponseOutputTokens:       responseOut,
		CacheReadTokens:            uint64(cachedTokens),
		PromptTokensDetails:        mapMasterModalityTokenDetails(meta.GetPromptTokensDetails()),
		CacheTokensDetails:         mapMasterModalityTokenDetails(meta.GetCacheTokensDetails()),
		CandidatesTokensDetails:    mapMasterModalityTokenDetails(meta.GetCandidatesTokensDetails()),
		ToolUsePromptTokensDetails: mapMasterModalityTokenDetails(meta.GetToolUsePromptTokensDetails()),
	}
	if responseID != "" {
		stats.MessageId = responseID
		stats.ResponseId = responseID
	}
	return stats
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.mapMasterModalityTokenDetails @0x14256d660 pclntab_size=544 conf=high
func mapMasterModalityTokenDetails(details []*contentpb.ModalityTokenCount) []*commonpb.ModalityTokenCount {
	if len(details) == 0 {
		return nil
	}
	out := make([]*commonpb.ModalityTokenCount, 0, len(details))
	for _, d := range details {
		if d == nil {
			continue
		}
		var mod commonpb.Modality
		switch d.GetModality() {
		case contentpb.Modality_TEXT:
			mod = commonpb.Modality_TEXT
		case contentpb.Modality_IMAGE:
			mod = commonpb.Modality_IMAGE
		case contentpb.Modality_VIDEO:
			mod = commonpb.Modality_VIDEO
		case contentpb.Modality_AUDIO:
			mod = commonpb.Modality_AUDIO
		case contentpb.Modality_DOCUMENT:
			mod = commonpb.Modality_DOCUMENT
		default:
			mod = commonpb.Modality_MODALITY_UNSPECIFIED
		}
		out = append(out, &commonpb.ModalityTokenCount{
			Modality:   mod,
			TokenCount: uint64(max(int32(0), d.GetTokenCount())),
		})
	}
	return out
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.extractGroundingSource @0x14256d880 pclntab_size=480 conf=high
func extractGroundingSource(chunk *contentpb.GroundingChunk) *commonpb.Source {
	src := &commonpb.Source{
		ReferenceId: chunk.GetGenericReference().GetId(),
	}
	if web := chunk.GetWeb(); web != nil {
		src.Web = &commonpb.WebSource{
			Uri:     web.GetUri(),
			Title:   web.GetTitle(),
			Snippet: web.GetText(),
		}
	}
	return src
}

package ccpa

import (
	"bytes"
	"slices"

	"google.golang.org/protobuf/proto"

	contentpb "lsrestored/gen/google/cloud/aiplatform/master/content_go_proto"
	predictionpb "lsrestored/gen/google/cloud/aiplatform/master/prediction_service_go_proto"
	v1internalpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	"lsrestored/model_api/common/continuation"
)

// ccpaWireAdapter holds per-stream continuation state for CCPA responses
// (RTTI size=128).
type ccpaWireAdapter struct {
	lastModelVersion               string
	lastTraceID                    string
	lastPromptTokensDetails        []*contentpb.ModalityTokenCount
	lastCacheTokensDetails         []*contentpb.ModalityTokenCount
	lastToolUsePromptTokensDetails []*contentpb.ModalityTokenCount
	lastCandidatesTokensDetails    []*contentpb.ModalityTokenCount
}

// NewContinuationWireAdapter returns a continuation.WireAdapter configured for
// CCPA v1internal GenerateContentRequest/GenerateContentResponse streams.
// In the binary this constructor is inlined in
// codeassistclient.openCCPAContinuationStream (@0x142d77980..0x142d77b25),
// binding method values (*ccpaWireAdapter).processResponse-fm (@0x1425745a0)
// and (*ccpaWireAdapter).newSyntheticMaxTokens-fm (@0x142574600).
func NewContinuationWireAdapter() continuation.WireAdapter[*v1internalpb.GenerateContentRequest, *v1internalpb.GenerateContentResponse] {
	adapter := &ccpaWireAdapter{}
	return continuation.WireAdapter[*v1internalpb.GenerateContentRequest, *v1internalpb.GenerateContentResponse]{
		CloneRequestWithToken: cloneCCPARequestWithContinuationToken,
		ProcessResponse:       adapter.processResponse,
		NewSyntheticMaxTokens: adapter.newSyntheticMaxTokens,
	}
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.cloneCCPARequestWithContinuationToken @0x14256fd80 pclntab_size=1120 conf=high
func cloneCCPARequestWithContinuationToken(baseReq *v1internalpb.GenerateContentRequest, token []byte, requestID string) *v1internalpb.GenerateContentRequest {
	if baseReq == nil {
		return nil
	}

	inner := &predictionpb.GenerateContentRequest{
		ContinuationToken: bytes.Clone(token),
	}
	if baseInner := baseReq.GetRequest(); baseInner != nil {
		continuation.CopyReflectFieldsExcept(
			inner.ProtoReflect(),
			baseInner.ProtoReflect(),
			"contents",
			"tools",
			"system_instruction",
			"generation_config",
			"continuation_token",
		)
		inner.Contents = baseInner.Contents
		inner.Tools = baseInner.Tools
		inner.SystemInstruction = baseInner.SystemInstruction
		if baseInner.GenerationConfig != nil {
			inner.GenerationConfig = proto.Clone(baseInner.GenerationConfig).(*contentpb.GenerationConfig)
		}
	}

	outer := &v1internalpb.GenerateContentRequest{
		RequestId: requestID,
		Request:   inner,
	}
	continuation.CopyReflectFieldsExcept(
		outer.ProtoReflect(),
		baseReq.ProtoReflect(),
		"request_id",
		"request",
	)
	return outer
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.(*ccpaWireAdapter).processResponse @0x1425701e0 pclntab_size=1472 conf=high
func (a *ccpaWireAdapter) processResponse(resp *v1internalpb.GenerateContentResponse, orch *continuation.Orchestrator) error {
	if resp == nil {
		return nil
	}
	if resp.TraceId != "" {
		a.lastTraceID = resp.TraceId
	}
	inner := resp.Response
	if inner == nil {
		return nil
	}
	if inner.ModelVersion != "" {
		a.lastModelVersion = inner.ModelVersion
	}

	if len(inner.Candidates) == 0 {
		blocked := inner.GetPromptFeedback().GetBlockReason() != 0
		usage := inner.UsageMetadata
		if blocked || (usage != nil && orch.LegSawCandidate()) {
			var in continuation.CandidateInput
			if blocked {
				in.HasContent = true
				in.FinishReason = continuation.FinishReasonOther
			}
			if usage != nil {
				in.HasUsage = true
				in.PromptTokens = usage.PromptTokenCount
				in.CachedTokens = usage.CachedContentTokenCount
				in.ThoughtsTokens = usage.ThoughtsTokenCount
				in.CandidatesTokens = usage.CandidatesTokenCount
			}
			outcome := orch.RecordCandidate(in)
			a.applyUsageOutcome(usage, outcome)
		} else if usage != nil && orch.HasPriorLeg() {
			if snap, ok := orch.LastUsage(); ok {
				a.replayUsageSnapshot(usage, snap)
			} else {
				inner.UsageMetadata = nil
			}
		}
		return nil
	}

	cand := inner.Candidates[0]
	origFinish := cand.GetFinishReason()

	hasContent := false
	for _, p := range cand.GetContent().GetParts() {
		if p == nil || p.Data == nil {
			continue
		}
		if tp, ok := p.Data.(*contentpb.Part_Text); ok {
			if tp.Text != "" {
				hasContent = true
				break
			}
			continue
		}
		hasContent = true
		break
	}

	var finishKind continuation.FinishReasonKind
	switch origFinish {
	case contentpb.Candidate_FINISH_REASON_UNSPECIFIED:
		finishKind = continuation.FinishReasonNone
	case contentpb.Candidate_CONTINUATION:
		finishKind = continuation.FinishReasonContinuation
	case contentpb.Candidate_MAX_TOKENS:
		finishKind = continuation.FinishReasonMaxTokens
	default:
		finishKind = continuation.FinishReasonOther
	}

	in := continuation.CandidateInput{
		ContinuationToken: cand.GetContinuationToken(),
		HasContent:        hasContent,
		FinishReason:      finishKind,
	}
	if usage := inner.UsageMetadata; usage != nil {
		in.HasUsage = true
		in.PromptTokens = usage.PromptTokenCount
		in.CachedTokens = usage.CachedContentTokenCount
		in.ThoughtsTokens = usage.ThoughtsTokenCount
		in.CandidatesTokens = usage.CandidatesTokenCount
	}

	outcome := orch.RecordCandidate(in)
	a.applyUsageOutcome(inner.UsageMetadata, outcome)

	if outcome.SuppressFinishReason {
		cand.FinishReason = contentpb.Candidate_FINISH_REASON_UNSPECIFIED
		cand.FinishMessage = nil
		return nil
	}
	if origFinish == contentpb.Candidate_CONTINUATION {
		cand.FinishReason = contentpb.Candidate_MAX_TOKENS
	}
	if cand.FinishReason != contentpb.Candidate_FINISH_REASON_UNSPECIFIED && cand.Content == nil {
		cand.Content = &contentpb.Content{Role: "model"}
	}
	return nil
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.(*ccpaWireAdapter).applyUsageOutcome @0x1425707a0 pclntab_size=1760 conf=high
func (a *ccpaWireAdapter) applyUsageOutcome(usage *predictionpb.GenerateContentResponse_UsageMetadata, outcome continuation.CandidateOutcome) {
	if !outcome.HasUsage || usage == nil {
		return
	}
	if outcome.Usage.ReuseInitialDetails {
		usage.PromptTokensDetails = slices.Clone(a.lastPromptTokensDetails)
		usage.CacheTokensDetails = slices.Clone(a.lastCacheTokensDetails)
		usage.ToolUsePromptTokensDetails = slices.Clone(a.lastToolUsePromptTokensDetails)
	} else {
		a.lastPromptTokensDetails = slices.Clone(usage.PromptTokensDetails)
		a.lastCacheTokensDetails = slices.Clone(usage.CacheTokensDetails)
		a.lastToolUsePromptTokensDetails = slices.Clone(usage.ToolUsePromptTokensDetails)
	}
	a.lastCandidatesTokensDetails = slices.Clone(usage.CandidatesTokensDetails)

	usage.PromptTokenCount = outcome.Usage.PinnedPromptTokenCount
	usage.CachedContentTokenCount = outcome.Usage.PinnedCachedContentTokenCount
	usage.ThoughtsTokenCount = int32(outcome.Usage.ThinkingOutputTokens)
	usage.CandidatesTokenCount = int32(outcome.Usage.ResponseOutputTokens)
	usage.TotalTokenCount = outcome.Usage.TotalTokenCount
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.(*ccpaWireAdapter).replayUsageSnapshot @0x142570e80 pclntab_size=1056 conf=high
func (a *ccpaWireAdapter) replayUsageSnapshot(usage *predictionpb.GenerateContentResponse_UsageMetadata, snap continuation.UsageSnapshot) {
	if usage == nil {
		return
	}
	usage.PromptTokensDetails = slices.Clone(a.lastPromptTokensDetails)
	usage.CacheTokensDetails = slices.Clone(a.lastCacheTokensDetails)
	usage.ToolUsePromptTokensDetails = slices.Clone(a.lastToolUsePromptTokensDetails)
	usage.CandidatesTokensDetails = slices.Clone(a.lastCandidatesTokensDetails)

	usage.PromptTokenCount = snap.PinnedPromptTokenCount
	usage.CachedContentTokenCount = snap.PinnedCachedContentTokenCount
	usage.ThoughtsTokenCount = int32(snap.ThinkingOutputTokens)
	usage.CandidatesTokenCount = int32(snap.ResponseOutputTokens)
	usage.TotalTokenCount = snap.TotalTokenCount
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.(*ccpaWireAdapter).newSyntheticMaxTokens @0x1425712a0 pclntab_size=736 conf=high
func (a *ccpaWireAdapter) newSyntheticMaxTokens(orch *continuation.Orchestrator) *v1internalpb.GenerateContentResponse {
	var usage *predictionpb.GenerateContentResponse_UsageMetadata
	if orch != nil {
		if snap, ok := orch.LastUsage(); ok {
			usage = &predictionpb.GenerateContentResponse_UsageMetadata{}
			a.replayUsageSnapshot(usage, snap)
		}
	}
	return &v1internalpb.GenerateContentResponse{
		TraceId: a.lastTraceID,
		Response: &predictionpb.GenerateContentResponse{
			ModelVersion: a.lastModelVersion,
			Candidates: []*contentpb.Candidate{
				{
					Content:      &contentpb.Content{Role: "model"},
					FinishReason: contentpb.Candidate_MAX_TOKENS,
				},
			},
			UsageMetadata: usage,
		},
	}
}

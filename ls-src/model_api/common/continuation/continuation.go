// Package continuation implements mid-stream continuation orchestration and
// multi-leg streaming for model API responses.
package continuation

import (
	"bytes"
	"context"
	"errors"
	"io"
	"math/rand/v2"
	"slices"
	"strings"
	"time"

	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
	"google.golang.org/protobuf/reflect/protoreflect"

	"lsrestored/model_api/transports"
)

const (
	DefaultMaxContinuationAttempts   = 32
	DefaultMaxMidStreamRetries       = 3
	DefaultMidStreamRetryBaseBackoff = 100 * time.Millisecond

	maxMidStreamRetryBackoff = 5 * time.Second
	maxMidStreamRetryDelay   = 60 * time.Second
	maxMidStreamRetryShift   = 6
)

// FinishReasonKind normalizes codec-specific candidate finish reasons for
// continuation orchestration.
type FinishReasonKind uint8

const (
	FinishReasonNone FinishReasonKind = iota
	FinishReasonContinuation
	FinishReasonMaxTokens
	FinishReasonOther
)

// Config configures continuation limits, output token budget, and mid-stream
// retry backoff for an Orchestrator.
type Config struct {
	InitialMaxOutputTokens    int32
	MaxContinuationAttempts   int
	MaxMidStreamRetries       int
	MidStreamRetryBaseBackoff time.Duration
}

// CandidateInput captures the normalized metadata of a streamed candidate chunk.
type CandidateInput struct {
	ContinuationToken []byte
	HasContent        bool
	FinishReason      FinishReasonKind
	HasUsage          bool
	PromptTokens      int32
	CachedTokens      int32
	ThoughtsTokens    int32
	CandidatesTokens  int32
}

// UsageSnapshot captures pinned prompt/cache counts and cumulative output token
// counts across continuation legs.
type UsageSnapshot struct {
	InputTokens                   uint64
	CacheReadTokens               uint64
	PinnedPromptTokenCount        int32
	PinnedCachedContentTokenCount int32
	ThinkingOutputTokens          uint64
	ResponseOutputTokens          uint64
	OutputTokens                  uint64
	TotalTokenCount               int32
	CapturedInitialDetails        bool
	ReuseInitialDetails           bool
}

// CandidateOutcome reports the aggregated usage snapshot and whether the
// candidate's MAX_TOKENS/CONTINUATION finish reason should be suppressed because
// another continuation leg will follow.
type CandidateOutcome struct {
	HasUsage             bool
	Usage                UsageSnapshot
	SuppressFinishReason bool
}

type legState struct {
	thinkingTokens           uint64
	responseTokens           uint64
	checkpointThinkingTokens uint64
	checkpointResponseTokens uint64
	lastFinishReason         FinishReasonKind
	hasCheckpoint            bool
	sawCandidate             bool
}

// Orchestrator tracks continuation checkpoints, token accounting across legs,
// and mid-stream retry/resume decisions.
type Orchestrator struct {
	latestContinuationToken    []byte
	initialInputTokens         uint64
	initialCacheReadTokens     uint64
	priorLegsThinkingTokens    uint64
	priorLegsResponseTokens    uint64
	leg                        legState
	lastUsage                  UsageSnapshot
	maxContinuationAttempts    int
	continuationCount          int
	maxMidStreamRetries        int
	midStreamRetryCount        int
	midStreamRetryBaseBackoff  time.Duration
	initialMaxOutputTokens     int32
	lastMidStreamErr           error
	hasPriorLeg                bool
	hasInitialInputTokens      bool
	hasLastUsage               bool
	suppressedMaxTokensReason  bool
	hasUncheckpointedChunks    bool
	resumingFromMidStreamError bool
}

type legEndDecision struct {
	shouldContinue         bool
	isMidStreamRetry       bool
	emitSyntheticMaxTokens bool
	retryDelay             time.Duration
	err                    error
}

type dialErrorDecision struct {
	shouldRetry            bool
	emitSyntheticMaxTokens bool
	retryDelay             time.Duration
	err                    error
}

func newOrchestrator(cfg Config) Orchestrator {
	return Orchestrator{
		maxContinuationAttempts:   max(0, cfg.MaxContinuationAttempts),
		maxMidStreamRetries:       max(0, cfg.MaxMidStreamRetries),
		midStreamRetryBaseBackoff: max(0, cfg.MidStreamRetryBaseBackoff),
		initialMaxOutputTokens:    cfg.InitialMaxOutputTokens,
	}
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.CopyReflectFieldsExcept @0x14255b600 pclntab_size=512 conf=high
func CopyReflectFieldsExcept(dst, src protoreflect.Message, skip ...string) {
	if dst == nil || src == nil || !dst.IsValid() || !src.IsValid() {
		return
	}
	// Folded closure CopyReflectFieldsExcept.func1 @0x14255c9c0 (pclntab_size=384).
	src.Range(func(fd protoreflect.FieldDescriptor, v protoreflect.Value) bool {
		if slices.Contains(skip, string(fd.Name())) {
			return true
		}
		dst.Set(fd, v)
		return true
	})
	if unknown := src.GetUnknown(); len(unknown) > 0 {
		dst.SetUnknown(bytes.Clone(unknown))
	}
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.(*Orchestrator).RecordCandidate @0x14255b800 pclntab_size=1184 conf=high
func (o *Orchestrator) RecordCandidate(in CandidateInput) CandidateOutcome {
	var out CandidateOutcome
	o.leg.sawCandidate = true
	o.resumingFromMidStreamError = false
	o.lastMidStreamErr = nil

	if in.HasContent && o.leg.lastFinishReason == FinishReasonNone {
		o.clearSuppressedMaxTokensStopReason()
	}

	if len(in.ContinuationToken) > 0 {
		sameToken := bytes.Equal(o.latestContinuationToken, in.ContinuationToken)
		o.latestContinuationToken = bytes.Clone(in.ContinuationToken)
		o.hasUncheckpointedChunks = false
		o.leg.hasCheckpoint = true
		if !sameToken {
			o.midStreamRetryCount = 0
		}
	} else if in.HasContent {
		o.hasUncheckpointedChunks = true
		if o.leg.lastFinishReason != FinishReasonNone && in.FinishReason == FinishReasonNone {
			o.clearSuppressedMaxTokensStopReason()
		}
	}

	if in.HasUsage {
		promptTokens := max(int32(0), in.PromptTokens)
		cachedTokens := max(int32(0), in.CachedTokens)
		thoughtsTokens := uint64(max(int32(0), in.ThoughtsTokens))
		candidatesTokens := uint64(max(int32(0), in.CandidatesTokens))

		o.leg.thinkingTokens = thoughtsTokens
		o.leg.responseTokens = candidatesTokens
		if len(in.ContinuationToken) > 0 || (!o.hasUncheckpointedChunks && o.leg.hasCheckpoint) {
			o.leg.checkpointThinkingTokens = o.leg.thinkingTokens
			o.leg.checkpointResponseTokens = o.leg.responseTokens
		}

		uncachedInput := uint64(max(int32(0), promptTokens-cachedTokens))
		var snap UsageSnapshot
		if o.hasPriorLeg {
			if o.hasInitialInputTokens {
				snap.InputTokens = o.initialInputTokens
				snap.CacheReadTokens = o.initialCacheReadTokens
				snap.ReuseInitialDetails = true
			} else {
				snap.InputTokens = uncachedInput
				snap.CacheReadTokens = uint64(cachedTokens)
			}
		} else {
			o.initialInputTokens = uncachedInput
			o.initialCacheReadTokens = uint64(cachedTokens)
			o.hasInitialInputTokens = true
			snap.InputTokens = uncachedInput
			snap.CacheReadTokens = uint64(cachedTokens)
			snap.CapturedInitialDetails = true
		}

		snap.PinnedPromptTokenCount = int32(snap.InputTokens + snap.CacheReadTokens)
		snap.PinnedCachedContentTokenCount = int32(snap.CacheReadTokens)
		snap.ThinkingOutputTokens = o.priorLegsThinkingTokens + o.leg.thinkingTokens
		snap.ResponseOutputTokens = o.priorLegsResponseTokens + o.leg.responseTokens
		snap.OutputTokens = snap.ThinkingOutputTokens + snap.ResponseOutputTokens
		snap.TotalTokenCount = snap.PinnedPromptTokenCount + int32(snap.OutputTokens)

		o.lastUsage = snap
		o.hasLastUsage = true
		out.HasUsage = true
		out.Usage = snap
	} else if len(in.ContinuationToken) > 0 {
		o.leg.checkpointThinkingTokens = o.leg.thinkingTokens
		o.leg.checkpointResponseTokens = o.leg.responseTokens
	}

	if in.FinishReason != FinishReasonNone {
		o.leg.lastFinishReason = in.FinishReason
		o.clearSuppressedMaxTokensStopReason()
		if (in.FinishReason == FinishReasonContinuation || in.FinishReason == FinishReasonMaxTokens) && o.shouldContinueOnLegEnd() {
			o.suppressedMaxTokensReason = true
			out.SuppressFinishReason = true
		}
	}

	return out
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.(*Orchestrator).canResumeOnError @0x14255bca0 pclntab_size=448 conf=high
func (o *Orchestrator) canResumeOnError(ctx context.Context, err error, classifyRetry func(error) (bool, time.Duration)) (bool, time.Duration) {
	if o.hasUncheckpointedChunks || len(o.latestContinuationToken) == 0 {
		return false, 0
	}
	if o.leg.lastFinishReason != FinishReasonNone && !o.suppressedMaxTokensReason {
		return false, 0
	}
	if o.maxContinuationAttempts <= 0 || o.continuationCount > o.maxContinuationAttempts || o.midStreamRetryCount >= o.maxMidStreamRetries {
		return false, 0
	}
	if ctx.Err() != nil {
		return false, 0
	}
	if err == nil || errors.Is(err, io.EOF) || errors.Is(err, context.Canceled) {
		return false, 0
	}
	if transports.IsResourceExhaustedError(err) {
		return false, 0
	}
	if classifyRetry == nil {
		return false, 0
	}
	retryable, delay := classifyRetry(err)
	if !retryable || delay > maxMidStreamRetryDelay {
		return false, 0
	}
	return true, delay
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.(*Orchestrator).evaluateLegEnd @0x14255be60 pclntab_size=1248 conf=high
func (o *Orchestrator) evaluateLegEnd(ctx context.Context, err error, classifyRetry func(error) (bool, time.Duration)) legEndDecision {
	if err == nil || errors.Is(err, io.EOF) {
		if o.resumingFromMidStreamError && !o.leg.sawCandidate && !o.suppressedMaxTokensReason {
			if o.lastMidStreamErr != nil {
				err = o.lastMidStreamErr
			} else {
				err = io.ErrUnexpectedEOF
			}
		} else {
			if o.shouldContinueOnLegEnd() {
				o.commitLegBoundaryTokens()
				return legEndDecision{shouldContinue: true}
			}
			if o.suppressedMaxTokensReason {
				o.clearSuppressedMaxTokensStopReason()
				o.resumingFromMidStreamError = false
				o.lastMidStreamErr = nil
				return legEndDecision{emitSyntheticMaxTokens: true}
			}
			return legEndDecision{}
		}
	}

	if (o.continuationCount > 0 || o.resumingFromMidStreamError) && !o.hasUncheckpointedChunks && isContinuationBudgetExhaustedError(err) {
		o.clearSuppressedMaxTokensStopReason()
		o.resumingFromMidStreamError = false
		o.lastMidStreamErr = nil
		return legEndDecision{emitSyntheticMaxTokens: true}
	}

	if retryable, delay := o.canResumeOnError(ctx, err, classifyRetry); retryable {
		o.recordMidStreamRetry(err)
		o.commitCheckpointTokens(err)
		return legEndDecision{
			shouldContinue:   true,
			isMidStreamRetry: true,
			retryDelay:       delay,
			err:              err,
		}
	}

	return legEndDecision{err: err}
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.(*Orchestrator).evaluateDialError @0x14255c340 pclntab_size=416 conf=high
func (o *Orchestrator) evaluateDialError(ctx context.Context, err error, classifyRetry func(error) (bool, time.Duration)) dialErrorDecision {
	if err == nil {
		err = io.ErrUnexpectedEOF
	}
	if isContinuationBudgetExhaustedError(err) {
		o.clearSuppressedMaxTokensStopReason()
		o.resumingFromMidStreamError = false
		o.lastMidStreamErr = nil
		return dialErrorDecision{emitSyntheticMaxTokens: true}
	}
	if retryable, delay := o.canResumeOnError(ctx, err, classifyRetry); retryable {
		o.recordMidStreamRetry(err)
		return dialErrorDecision{
			shouldRetry: true,
			retryDelay:  delay,
			err:         err,
		}
	}
	return dialErrorDecision{err: err}
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.(*Orchestrator).HasPriorLeg @0x14255c4e0 pclntab_size=32 conf=high
func (o *Orchestrator) HasPriorLeg() bool {
	return o.hasPriorLeg
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.(*Orchestrator).LegSawCandidate @0x14255c500 pclntab_size=32 conf=high
func (o *Orchestrator) LegSawCandidate() bool {
	return o.leg.sawCandidate
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.(*Orchestrator).LastUsage @0x14255c520 pclntab_size=96 conf=high
func (o *Orchestrator) LastUsage() (UsageSnapshot, bool) {
	return o.lastUsage, o.hasLastUsage
}

func (o *Orchestrator) clearSuppressedMaxTokensStopReason() {
	o.suppressedMaxTokensReason = false
}

func (o *Orchestrator) continuationToken() []byte {
	return bytes.Clone(o.latestContinuationToken)
}

func (o *Orchestrator) hasRemainingOutputTokenBudget() bool {
	if o.initialMaxOutputTokens <= 0 {
		return true
	}
	totalOutput := o.priorLegsThinkingTokens + o.priorLegsResponseTokens + o.leg.thinkingTokens + o.leg.responseTokens
	return totalOutput < uint64(o.initialMaxOutputTokens)
}

func (o *Orchestrator) shouldContinueOnLegEnd() bool {
	return o.leg.hasCheckpoint &&
		!o.hasUncheckpointedChunks &&
		len(o.latestContinuationToken) > 0 &&
		o.continuationCount < o.maxContinuationAttempts &&
		(o.leg.lastFinishReason == FinishReasonContinuation || o.leg.lastFinishReason == FinishReasonMaxTokens) &&
		o.hasRemainingOutputTokenBudget()
}

func (o *Orchestrator) commitLegBoundaryTokens() {
	o.priorLegsThinkingTokens += o.leg.thinkingTokens
	o.priorLegsResponseTokens += o.leg.responseTokens
	o.continuationCount++
	o.hasPriorLeg = true
	o.resumingFromMidStreamError = false
	o.lastMidStreamErr = nil
	o.resetCurrentLegCounters()
}

func (o *Orchestrator) commitCheckpointTokens(err error) {
	o.priorLegsThinkingTokens += o.leg.checkpointThinkingTokens
	o.priorLegsResponseTokens += o.leg.checkpointResponseTokens
	o.continuationCount++
	o.hasPriorLeg = true
	o.resumingFromMidStreamError = true
	o.lastMidStreamErr = err
	o.resetCurrentLegCounters()
}

func (o *Orchestrator) recordMidStreamRetry(err error) {
	o.midStreamRetryCount++
	if o.resumingFromMidStreamError {
		o.lastMidStreamErr = err
	}
}

func (o *Orchestrator) resetCurrentLegCounters() {
	o.leg = legState{}
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.sleepForMidStreamRetry @0x14255c580 pclntab_size=640 conf=high
func sleepForMidStreamRetry(ctx context.Context, attempt int, baseBackoff, minDelay time.Duration) error {
	if ctx.Err() != nil {
		return ctx.Err()
	}
	var delay time.Duration
	if baseBackoff > 0 {
		shift := attempt - 1
		if shift < 0 {
			shift = 0
		}
		if shift > maxMidStreamRetryShift {
			shift = maxMidStreamRetryShift
		}
		backoff := baseBackoff << shift
		if backoff > maxMidStreamRetryBackoff {
			backoff = maxMidStreamRetryBackoff
		}
		half := backoff / 2
		if half > 0 {
			delay = half + rand.N(half)
		} else {
			delay = backoff
		}
	}
	if minDelay > delay {
		delay = minDelay
	}
	if delay <= 0 {
		return nil
	}
	timer := time.NewTimer(delay)
	// Folded defer wrapper sleepForMidStreamRetry.deferwrap1 @0x14255cb40 (pclntab_size=64).
	defer timer.Stop()
	select {
	case <-timer.C:
		return nil
	case <-ctx.Done():
		return ctx.Err()
	}
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.isContinuationBudgetExhaustedError @0x14255c800 pclntab_size=448 conf=high
func isContinuationBudgetExhaustedError(err error) bool {
	if err == nil {
		return false
	}
	var code codes.Code
	var transportErr *transports.TransportError
	if errors.As(err, &transportErr) && transportErr != nil {
		code = transportErr.CanonicalCode()
	} else if st, ok := status.FromError(err); ok {
		code = st.Code()
	} else {
		code = codes.Unknown
	}
	if code != codes.InvalidArgument && code != codes.OutOfRange {
		return false
	}
	msg := strings.ToLower(err.Error())
	return (strings.Contains(msg, "max_output_tokens") && strings.Contains(msg, "has already been exhausted")) ||
		strings.Contains(msg, "the input token count exceeds the maximum number of tokens allowed") ||
		strings.Contains(msg, "more than the max tokens limit allowed")
}

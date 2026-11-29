package continuation

import (
	"context"
	"errors"
	"io"
	"net/http"
	"sync"
	"time"

	"github.com/google/uuid"
	"google.golang.org/protobuf/proto"

	"lsrestored/internal/shim/log"
	"lsrestored/model_api/transports"
)

// WireAdapter adapts a concrete proto request/response pair to the generic
// continuation Stream.
type WireAdapter[Req, Resp proto.Message] struct {
	CloneRequestWithToken func(baseReq Req, token []byte, requestID string) Req
	ProcessResponse       func(resp Resp, orch *Orchestrator) error
	NewSyntheticMaxTokens func(orch *Orchestrator) Resp
}

// StreamConfig configures a multi-leg continuation Stream.
type StreamConfig[Req, Resp proto.Message] struct {
	Ctx                 context.Context
	Transport           transports.ProtoTransport[Req, Resp]
	BaseMeta            transports.CallMetadata
	BaseRequest         Req
	InitialReceiver     transports.ProtoReceiver[Resp]
	Adapter             WireAdapter[Req, Resp]
	OrchestratorConfig  *Config
	NextRequestID       func() string
	HoldLastChunkForEOF bool
	OnLegEndChunk       func(Resp, error) error
	OnTrailingEOF       func(*Orchestrator) (Resp, bool)
	OnLegOpen           func(int, transports.CallMetadata)
}

// Stream implements transports.ProtoReceiver[Resp] across multiple continuation
// and mid-stream retry legs.
type Stream[Req, Resp proto.Message] struct {
	ctx                 context.Context
	cancelStream        context.CancelFunc
	transport           transports.ProtoTransport[Req, Resp]
	baseMeta            transports.CallMetadata
	baseReq             Req
	adapter             WireAdapter[Req, Resp]
	orch                Orchestrator
	nextRequestID       func() string
	holdLastChunk       bool
	onLegEndChunk       func(Resp, error) error
	onTrailingEOF       func(*Orchestrator) (Resp, bool)
	onLegOpen           func(int, transports.CallMetadata)
	streamMu            sync.Mutex
	recv                transports.ProtoReceiver[Resp]
	cancelLeg           context.CancelFunc
	closed              bool
	hasHeld             bool
	heldResp            Resp
	pendingStreamEndErr error
	streamDone          bool
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.NewStream[go.shape.*uint8,go.shape.*uint8] @0x142571740 pclntab_size=2240 conf=high
func NewStream[Req, Resp proto.Message](cfg StreamConfig[Req, Resp]) (*Stream[Req, Resp], error) {
	if cfg.InitialReceiver == nil && cfg.Transport == nil {
		return nil, errors.New("continuation: either Transport or InitialReceiver must be provided")
	}

	parentCtx := cfg.Ctx
	if parentCtx == nil {
		parentCtx = context.Background()
	}
	streamCtx, cancelStream := context.WithCancel(parentCtx)

	canContinue := cfg.Transport != nil && cfg.Adapter.CloneRequestWithToken != nil
	var orchCfg Config
	if cfg.OrchestratorConfig != nil {
		orchCfg = *cfg.OrchestratorConfig
		if !canContinue {
			orchCfg.MaxContinuationAttempts = 0
			orchCfg.MaxMidStreamRetries = 0
		}
	} else if canContinue {
		orchCfg = Config{
			MaxContinuationAttempts:   DefaultMaxContinuationAttempts,
			MaxMidStreamRetries:       DefaultMaxMidStreamRetries,
			MidStreamRetryBaseBackoff: DefaultMidStreamRetryBaseBackoff,
		}
	}

	nextRequestID := cfg.NextRequestID
	if nextRequestID == nil {
		nextRequestID = uuid.NewString
	}
	holdLastChunk := cfg.HoldLastChunkForEOF || cfg.OnLegEndChunk != nil || cfg.OnTrailingEOF != nil

	s := &Stream[Req, Resp]{
		ctx:           streamCtx,
		cancelStream:  cancelStream,
		transport:     cfg.Transport,
		baseMeta:      cfg.BaseMeta.Clone(),
		baseReq:       cfg.BaseRequest,
		adapter:       cfg.Adapter,
		orch:          newOrchestrator(orchCfg),
		nextRequestID: nextRequestID,
		holdLastChunk: holdLastChunk,
		onLegEndChunk: cfg.OnLegEndChunk,
		onTrailingEOF: cfg.OnTrailingEOF,
		onLegOpen:     cfg.OnLegOpen,
	}

	if cfg.InitialReceiver != nil {
		s.recv = cfg.InitialReceiver
		return s, nil
	}

	legCtx, cancelLeg := context.WithCancel(streamCtx)
	recv, err := cfg.Transport.Stream(legCtx, s.baseMeta.Clone(), cfg.BaseRequest)
	if err != nil {
		cancelLeg()
		cancelStream()
		return nil, err
	}
	if recv == nil {
		cancelLeg()
		cancelStream()
		return nil, errors.New("continuation: Transport.Stream returned nil ProtoReceiver")
	}
	s.recv = recv
	s.cancelLeg = cancelLeg
	return s, nil
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.(*Stream[go.shape.*uint8,go.shape.*uint8]).classifyTransportRetryError @0x142572000 pclntab_size=288 conf=high
func (s *Stream[Req, Resp]) classifyTransportRetryError(err error) (bool, time.Duration) {
	if err == nil || s.transport == nil {
		return false, 0
	}
	if transports.IsResourceExhaustedError(err) {
		return false, 0
	}
	res := s.transport.ClassifyTransportError(err)
	if !res.IsRetryable {
		return false, 0
	}
	delay := max(time.Duration(0), res.MinimumSleepDuration)
	if retryDelay, ok := transports.ExtractRetryDelay(err); ok && retryDelay > delay {
		delay = retryDelay
	}
	return true, delay
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.(*Stream[go.shape.*uint8,go.shape.*uint8]).openNextContinuationLeg @0x142572120 pclntab_size=1856 conf=high
func (s *Stream[Req, Resp]) openNextContinuationLeg() (bool, Resp, error) {
	s.releaseLeg()
	var zero Resp
	for {
		if _, err := s.closedState(); err != nil {
			return false, zero, err
		}

		reqID := s.nextRequestID()
		meta := s.baseMeta.Clone()
		meta.RequestID = reqID
		if s.onLegOpen != nil {
			s.onLegOpen(s.orch.continuationCount+1, meta)
		}

		nextReq := s.adapter.CloneRequestWithToken(s.baseReq, s.orch.continuationToken(), reqID)
		legCtx, cancelLeg := context.WithCancel(s.ctx)
		nextRecv, err := s.transport.Stream(legCtx, meta, nextReq)
		if err != nil {
			cancelLeg()
			// Folded method value openNextContinuationLeg.func1 @0x142571600 (pclntab_size=96).
			decision := s.orch.evaluateDialError(s.ctx, err, s.classifyTransportRetryError)
			if decision.emitSyntheticMaxTokens {
				return false, s.syntheticMaxTokens(), nil
			}
			if !decision.shouldRetry {
				return false, zero, decision.err
			}
			log.WarningContextf(
				s.ctx,
				"Retrying continuation stream dial after error (leg=%d, retry=%d/%d): %v",
				s.orch.continuationCount,
				s.orch.midStreamRetryCount,
				s.orch.maxMidStreamRetries,
				decision.err,
			)
			if sleepErr := sleepForMidStreamRetry(s.ctx, s.orch.midStreamRetryCount, s.orch.midStreamRetryBaseBackoff, decision.retryDelay); sleepErr != nil {
				return false, zero, sleepErr
			}
			continue
		}

		if nextRecv == nil {
			cancelLeg()
			return false, zero, errors.New("continuation: Transport.Stream returned nil ProtoReceiver")
		}
		if !s.setLeg(nextRecv, cancelLeg) {
			return false, zero, s.closedErr()
		}
		return true, zero, nil
	}
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.(*Stream[go.shape.*uint8,go.shape.*uint8]).tryContinueStream @0x142572860 pclntab_size=1152 conf=high
func (s *Stream[Req, Resp]) tryContinueStream(err error) (bool, Resp, error) {
	var zero Resp
	if !s.canOpenContinuationLeg() {
		return false, zero, nil
	}
	// Folded method value tryContinueStream.func1 @0x142571660 (pclntab_size=96).
	decision := s.orch.evaluateLegEnd(s.ctx, err, s.classifyTransportRetryError)
	if decision.emitSyntheticMaxTokens {
		return false, s.syntheticMaxTokens(), nil
	}
	if !decision.shouldContinue {
		return false, zero, decision.err
	}
	if decision.isMidStreamRetry {
		log.WarningContextf(
			s.ctx,
			"Resuming stream generation from continuation checkpoint after mid-stream error (leg=%d, retry=%d/%d): %v",
			s.orch.continuationCount,
			s.orch.midStreamRetryCount,
			s.orch.maxMidStreamRetries,
			decision.err,
		)
		if sleepErr := sleepForMidStreamRetry(s.ctx, s.orch.midStreamRetryCount, s.orch.midStreamRetryBaseBackoff, decision.retryDelay); sleepErr != nil {
			return false, zero, sleepErr
		}
	} else {
		log.V(2).InfoContextf(s.ctx, "Continuing stream generation (leg=%d)", s.orch.continuationCount)
	}
	return s.openNextContinuationLeg()
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.(*Stream[go.shape.*uint8,go.shape.*uint8]).recvHoldLastChunk @0x142572ce0 pclntab_size=2656 conf=high
func (s *Stream[Req, Resp]) recvHoldLastChunk() (Resp, error) {
	var zero Resp
	for {
		if s.pendingStreamEndErr != nil {
			endErr := s.pendingStreamEndErr
			s.pendingStreamEndErr = nil
			if _, closedErr := s.closedState(); closedErr != nil {
				s.streamDone = true
				_ = s.release()
				if !errors.Is(endErr, io.EOF) && errors.Is(endErr, closedErr) {
					return zero, endErr
				}
				return zero, closedErr
			}

			continued, synth, nextErr := s.tryContinueStream(endErr)
			if continued {
				continue
			}

			_, closedErr := s.closedState()
			if !isNilMessage(synth) {
				s.streamDone = true
				_ = s.release()
				if closedErr != nil {
					return zero, closedErr
				}
				return synth, nil
			}
			if nextErr != nil {
				s.streamDone = true
				_ = s.release()
				return zero, nextErr
			}
			if errors.Is(endErr, io.EOF) {
				if s.onTrailingEOF != nil {
					if trailing, ok := s.onTrailingEOF(&s.orch); ok && !isNilMessage(trailing) {
						s.streamDone = true
						_ = s.release()
						if closedErr != nil {
							return zero, closedErr
						}
						return trailing, nil
					}
				}
				s.streamDone = true
				_ = s.release()
				if closedErr != nil {
					return zero, closedErr
				}
				return zero, io.EOF
			}
			s.streamDone = true
			_ = s.release()
			return zero, endErr
		}

		recv, err := s.activeLeg()
		if err != nil {
			s.hasHeld = false
			s.heldResp = zero
			s.streamDone = true
			_ = s.release()
			return zero, err
		}

		resp, err := recv.Recv()
		if err != nil {
			if closed, closedErr := s.closedState(); closedErr != nil {
				resolvedErr := closedErr
				if !errors.Is(err, io.EOF) && errors.Is(err, closedErr) {
					resolvedErr = err
				}
				if !closed && s.hasHeld {
					held := s.heldResp
					s.hasHeld = false
					s.heldResp = zero
					if s.adapter.ProcessResponse != nil {
						if procErr := s.adapter.ProcessResponse(held, &s.orch); procErr != nil {
							s.streamDone = true
							_ = s.release()
							return zero, procErr
						}
					}
					s.pendingStreamEndErr = resolvedErr
					return held, nil
				}
				s.hasHeld = false
				s.heldResp = zero
				s.streamDone = true
				_ = s.release()
				return zero, resolvedErr
			}

			if s.hasHeld {
				held := s.heldResp
				s.hasHeld = false
				s.heldResp = zero
				if s.adapter.ProcessResponse != nil {
					if procErr := s.adapter.ProcessResponse(held, &s.orch); procErr != nil {
						s.streamDone = true
						_ = s.release()
						return zero, procErr
					}
				}
				if s.onLegEndChunk != nil {
					if endChunkErr := s.onLegEndChunk(held, err); endChunkErr != nil {
						s.streamDone = true
						_ = s.release()
						return zero, endChunkErr
					}
				}
				s.pendingStreamEndErr = err
				return held, nil
			}
			s.pendingStreamEndErr = err
			continue
		}

		if closed, closedErr := s.closedState(); closed {
			s.hasHeld = false
			s.heldResp = zero
			s.streamDone = true
			_ = s.release()
			return zero, closedErr
		}
		if isNilMessage(resp) {
			continue
		}
		if !s.hasHeld {
			s.hasHeld = true
			s.heldResp = resp
			continue
		}

		prev := s.heldResp
		s.heldResp = resp
		if s.adapter.ProcessResponse != nil {
			if procErr := s.adapter.ProcessResponse(prev, &s.orch); procErr != nil {
				s.hasHeld = false
				s.heldResp = zero
				s.streamDone = true
				_ = s.release()
				return zero, procErr
			}
		}
		return prev, nil
	}
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.isNilMessage[go.shape.*uint8] @0x142573740 pclntab_size=96 conf=high
func isNilMessage[T proto.Message](msg T) bool {
	if any(msg) == nil {
		return true
	}
	return !msg.ProtoReflect().IsValid()
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.(*Stream[go.shape.*uint8,go.shape.*uint8]).recvDirect @0x1425737a0 pclntab_size=928 conf=high
func (s *Stream[Req, Resp]) recvDirect() (Resp, error) {
	var zero Resp
	for {
		recv, err := s.activeLeg()
		if err != nil {
			s.streamDone = true
			_ = s.release()
			return zero, err
		}

		resp, err := recv.Recv()
		if err != nil {
			if _, closedErr := s.closedState(); closedErr != nil {
				s.streamDone = true
				_ = s.release()
				if !errors.Is(err, io.EOF) && errors.Is(err, closedErr) {
					return zero, err
				}
				return zero, closedErr
			}

			continued, synth, nextErr := s.tryContinueStream(err)
			if continued {
				continue
			}

			_, closedErr := s.closedState()
			s.streamDone = true
			_ = s.release()
			if !isNilMessage(synth) {
				if closedErr != nil {
					return zero, closedErr
				}
				return synth, nil
			}
			if nextErr != nil {
				return zero, nextErr
			}
			if errors.Is(err, io.EOF) {
				return zero, io.EOF
			}
			return zero, err
		}

		if closed, closedErr := s.closedState(); closed {
			s.streamDone = true
			_ = s.release()
			return zero, closedErr
		}
		if isNilMessage(resp) {
			continue
		}
		if s.adapter.ProcessResponse != nil {
			if procErr := s.adapter.ProcessResponse(resp, &s.orch); procErr != nil {
				s.streamDone = true
				_ = s.release()
				return zero, procErr
			}
		}
		return resp, nil
	}
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.(*Stream[go.shape.*uint8,go.shape.*uint8]).Recv @0x142573b40 pclntab_size=128 conf=high
// orig: google3/third_party/jetski/model_api/common/continuation/continuation.(*Stream[*google3/google/internal/cloud/code/v1internal/v1internal_prediction_service_go_proto.GenerateContentRequest,*google3/google/internal/cloud/code/v1internal/v1internal_prediction_service_go_proto.GenerateContentResponse]).Recv @0x1425744e0 pclntab_size=64 conf=high
func (s *Stream[Req, Resp]) Recv() (Resp, error) {
	if s.streamDone {
		var zero Resp
		return zero, io.EOF
	}
	if s.holdLastChunk {
		return s.recvHoldLastChunk()
	}
	return s.recvDirect()
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.(*Stream[*google3/google/internal/cloud/code/v1internal/v1internal_prediction_service_go_proto.GenerateContentRequest,*google3/google/internal/cloud/code/v1internal/v1internal_prediction_service_go_proto.GenerateContentResponse]).Close @0x142574520 pclntab_size=64 conf=high
func (s *Stream[Req, Resp]) Close() error {
	return s.release()
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.(*Stream[go.shape.*uint8,go.shape.*uint8]).release @0x142573bc0 pclntab_size=352 conf=high
func (s *Stream[Req, Resp]) release() error {
	s.streamMu.Lock()
	s.closed = true
	recv := s.recv
	cancelLeg := s.cancelLeg
	cancelStream := s.cancelStream
	s.recv = nil
	s.cancelLeg = nil
	s.cancelStream = nil
	s.streamMu.Unlock()

	if cancelLeg != nil {
		cancelLeg()
	}
	if cancelStream != nil {
		cancelStream()
	}
	if recv != nil {
		return recv.Close()
	}
	return nil
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.(*Stream[go.shape.*uint8,go.shape.*uint8]).releaseLeg @0x142573d20 pclntab_size=288 conf=high
func (s *Stream[Req, Resp]) releaseLeg() {
	s.streamMu.Lock()
	recv := s.recv
	cancelLeg := s.cancelLeg
	s.recv = nil
	s.cancelLeg = nil
	s.streamMu.Unlock()

	if cancelLeg != nil {
		cancelLeg()
	}
	if recv != nil {
		_ = recv.Close()
	}
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.(*Stream[go.shape.*uint8,go.shape.*uint8]).setLeg @0x142573e40 pclntab_size=704 conf=high
func (s *Stream[Req, Resp]) setLeg(recv transports.ProtoReceiver[Resp], cancelLeg context.CancelFunc) bool {
	s.streamMu.Lock()
	prevRecv := s.recv
	prevCancel := s.cancelLeg
	reject := s.closed || s.ctx.Err() != nil || recv == nil
	if reject {
		s.recv = nil
		s.cancelLeg = nil
	} else {
		s.recv = recv
		s.cancelLeg = cancelLeg
	}
	s.streamMu.Unlock()

	if prevCancel != nil {
		prevCancel()
	}
	if prevRecv != nil {
		_ = prevRecv.Close()
	}
	if reject {
		if cancelLeg != nil {
			cancelLeg()
		}
		if recv != nil {
			_ = recv.Close()
		}
		return false
	}
	return true
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.(*Stream[go.shape.*uint8,go.shape.*uint8]).closedState @0x142574100 pclntab_size=384 conf=high
func (s *Stream[Req, Resp]) closedState() (bool, error) {
	s.streamMu.Lock()
	// Folded defer wrapper closedState.deferwrap1 @0x1425716c0 (pclntab_size=64).
	defer s.streamMu.Unlock()
	if err := s.ctx.Err(); err != nil {
		return s.closed, err
	}
	if s.closed {
		return true, context.Canceled
	}
	return false, nil
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.(*Stream[go.shape.*uint8,go.shape.*uint8]).activeLeg @0x142574280 pclntab_size=416 conf=high
func (s *Stream[Req, Resp]) activeLeg() (transports.ProtoReceiver[Resp], error) {
	s.streamMu.Lock()
	// Folded defer wrapper activeLeg.deferwrap1 @0x142571700 (pclntab_size=64).
	defer s.streamMu.Unlock()
	if s.closed || s.recv == nil {
		return nil, s.closedErr()
	}
	return s.recv, nil
}

// orig: google3/third_party/jetski/model_api/common/continuation/continuation.(*Stream[go.shape.*uint8,go.shape.*uint8]).Header @0x142574420 pclntab_size=192 conf=high
// orig: google3/third_party/jetski/model_api/common/continuation/continuation.(*Stream[*google3/google/internal/cloud/code/v1internal/v1internal_prediction_service_go_proto.GenerateContentRequest,*google3/google/internal/cloud/code/v1internal/v1internal_prediction_service_go_proto.GenerateContentResponse]).Header @0x142574560 pclntab_size=64 conf=high
func (s *Stream[Req, Resp]) Header() http.Header {
	s.streamMu.Lock()
	recv := s.recv
	s.streamMu.Unlock()
	if recv != nil {
		return recv.Header()
	}
	return nil
}

func (s *Stream[Req, Resp]) canOpenContinuationLeg() bool {
	return s.transport != nil && s.adapter.CloneRequestWithToken != nil
}

func (s *Stream[Req, Resp]) closedErr() error {
	if err := s.ctx.Err(); err != nil {
		return err
	}
	return context.Canceled
}

func (s *Stream[Req, Resp]) syntheticMaxTokens() Resp {
	if s.adapter.NewSyntheticMaxTokens == nil {
		var zero Resp
		return zero
	}
	return s.adapter.NewSyntheticMaxTokens(&s.orch)
}

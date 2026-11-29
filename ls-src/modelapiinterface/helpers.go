package modelapiinterface

import (
	"context"
	"errors"
	"reflect"
	"strings"

	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
)

const maxUnwrapDepth = 32

// Static package-level error sentinels in .data:
//   - 0x14c756c70 (backing errorString @0x14c756ca0, .rdata @0x14423931a len 61)
//   - 0x14c756c80 (backing errorString @0x14c756cb0, .rdata @0x14425350d len 69)
//   - 0x14c756c90 (backing errorString @0x14c756cc0, .rdata @0x144253552 len 69)
//
// UNCERTAIN(package-level error variable names are not retained in stripped symbols; xrefs show each global is only referenced inside its corresponding helper in this package)
var (
	errNotModelInfosClient         = errors.New("modelapiinterface: client does not implement ModelInfosClient")
	errNotCascadeModelConfigClient = errors.New("modelapiinterface: client does not implement CascadeModelConfigClient")
	errNotVideoSummarizationClient = errors.New("modelapiinterface: client does not implement VideoSummarizationClient")
)

// orig: google3/third_party/jetski/modelapiinterface/modelapiinterface.isNilClient @0x141dd0000 pclntab_size=288 conf=high
func isNilClient(client ModelAPI) bool {
	if client == nil {
		return true
	}
	v := reflect.ValueOf(client)
	switch v.Kind() {
	case reflect.Chan, reflect.Func, reflect.Interface, reflect.Map, reflect.Pointer, reflect.Slice:
		return v.IsNil()
	default:
		return false
	}
}

// Generic instantiations observed in pclntab (all identical 672-byte shape bodies):
//   - @0x141dd0ca0 (VideoUnderstandingClient)
//   - @0x141dd0f40 (WebSearchClient)
//   - @0x141dd11e0 (ImageGenerationClient)
//   - @0x141dd1480 (VideoSummarizationClient)
//   - @0x141dd1720 (CommitMessageModelClient)
//   - @0x141dd19c0 (ModelRerouteClient)
//   - @0x141dd1c60 (CascadeModelConfigClient)
//   - @0x141dd1f00 (ModelInfosClient)
//
// orig: google3/third_party/jetski/modelapiinterface/modelapiinterface.unwrapAs @0x141dd0ca0 pclntab_size=672 conf=high
func unwrapAs[T any](client ModelAPI) (T, bool) {
	var zero T
	var seen [maxUnwrapDepth]any
	for i := 0; i < maxUnwrapDepth; i++ {
		if isNilClient(client) {
			return zero, false
		}
		if reflect.ValueOf(client).Comparable() {
			for j := 0; j < i; j++ {
				if seen[j] == any(client) {
					return zero, false
				}
			}
			seen[i] = client
		}
		if target, ok := any(client).(T); ok {
			return target, true
		}
		w, ok := client.(Wrapper)
		if !ok {
			return zero, false
		}
		client = w.Unwrap()
	}
	return zero, false
}

// Inlined in binary (pclntab inline-tree symbol:
// google3/third_party/jetski/modelapiinterface/modelapiinterface.AsImageGenerationClient,
// calling unwrapAs[ImageGenerationClient] @0x141dd11e0 from CreateLanguageServerAndServe @0x143abf1c6).
func AsImageGenerationClient(client ModelAPI) ImageGenerationClient {
	if c, ok := unwrapAs[ImageGenerationClient](client); ok {
		return c
	}
	return nil
}

// Inlined in binary (pclntab inline-tree symbol:
// google3/third_party/jetski/modelapiinterface/modelapiinterface.AsVideoUnderstandingClient,
// calling unwrapAs[VideoUnderstandingClient] @0x141dd0ca0 from CreateLanguageServerAndServe @0x143abf1fa).
func AsVideoUnderstandingClient(client ModelAPI) VideoUnderstandingClient {
	if c, ok := unwrapAs[VideoUnderstandingClient](client); ok {
		return c
	}
	return nil
}

// Inlined in binary (pclntab inline-tree symbol:
// google3/third_party/jetski/modelapiinterface/modelapiinterface.AsWebSearchClient,
// calling unwrapAs[WebSearchClient] @0x141dd0f40 from CreateLanguageServerAndServe @0x143abf22f).
func AsWebSearchClient(client ModelAPI) WebSearchClient {
	if c, ok := unwrapAs[WebSearchClient](client); ok {
		return c
	}
	return nil
}

// orig: google3/third_party/jetski/modelapiinterface/modelapiinterface.GetModelInfos @0x141dd0120 pclntab_size=160 conf=high
func GetModelInfos(ctx context.Context, client ModelAPI) ([]*commonpb.ModelInfo, error) {
	if c, ok := unwrapAs[ModelInfosClient](client); ok {
		return c.GetModelInfos(ctx)
	}
	return nil, errNotModelInfosClient
}

// orig: google3/third_party/jetski/modelapiinterface/modelapiinterface.GetCascadeModelConfigData @0x141dd01c0 pclntab_size=160 conf=high
func GetCascadeModelConfigData(ctx context.Context, client ModelAPI) (*commonpb.CascadeModelConfigData, error) {
	if c, ok := unwrapAs[CascadeModelConfigClient](client); ok {
		return c.GetCascadeModelConfigData(ctx)
	}
	return nil, errNotCascadeModelConfigClient
}

// orig: google3/third_party/jetski/modelapiinterface/modelapiinterface.GetDeprecatedModelReroute @0x141dd0260 pclntab_size=160 conf=high
func GetDeprecatedModelReroute(ctx context.Context, client ModelAPI, model commonpb.Model) (commonpb.Model, error) {
	if c, ok := unwrapAs[ModelRerouteClient](client); ok {
		return c.GetDeprecatedModelReroute(ctx, model)
	}
	return model, nil
}

// orig: google3/third_party/jetski/modelapiinterface/modelapiinterface.GetCommitMessageModelEnum @0x141dd0300 pclntab_size=160 conf=high
func GetCommitMessageModelEnum(ctx context.Context, client ModelAPI) (commonpb.Model, error) {
	if c, ok := unwrapAs[CommitMessageModelClient](client); ok {
		return c.GetCommitMessageModelEnum(ctx)
	}
	return commonpb.Model_MODEL_UNSPECIFIED, nil
}

// orig: google3/third_party/jetski/modelapiinterface/modelapiinterface.GetVideoSummarization @0x141dd03a0 pclntab_size=192 conf=high
func GetVideoSummarization(ctx context.Context, client ModelAPI, req *VideoSummarizationRequest) (*VideoSummarizationResponse, error) {
	if c, ok := unwrapAs[VideoSummarizationClient](client); ok {
		return c.GetVideoSummarization(ctx, req)
	}
	return nil, errNotVideoSummarizationClient
}

// GenerateNonStreaming runs a streaming Generate call and concatenates DeltaText across chunks.
// If maxBytes > 0 and accumulated length exceeds maxBytes, it cancels the derived context,
// drains remaining stream items, ignores stream.Err(), and returns the accumulated text.
// Compiler artifact GenerateNonStreaming.deferwrap1 (@0x141dd0c60, size=64) is `defer stream.Close()`.
//
// orig: google3/third_party/jetski/modelapiinterface/modelapiinterface.GenerateNonStreaming @0x141dd0460 pclntab_size=1120 conf=high
func GenerateNonStreaming(ctx context.Context, client ModelAPI, req *ModelRequest, maxBytes int) (string, error) {
	ctx, cancel := context.WithCancel(ctx)
	defer cancel()

	stream, err := client.Generate(ctx, req)
	if err != nil {
		return "", err
	}
	defer stream.Close()

	var b strings.Builder
	stoppedEarly := false
	for stream.Receive() {
		chunk := stream.Msg()
		if chunk == nil {
			continue
		}
		b.WriteString(chunk.DeltaText)
		if maxBytes > 0 && b.Len() > maxBytes {
			stoppedEarly = true
			break
		}
	}
	if stoppedEarly {
		cancel()
		for stream.Receive() {
		}
		return b.String(), nil
	}
	if err := stream.Err(); err != nil {
		return "", err
	}
	return b.String(), nil
}

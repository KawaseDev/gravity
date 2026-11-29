// Original source file in pclntab:
//   - third_party/jetski/language_server/modelapiccpa/experiments.go
package modelapiccpa

import (
	"context"
	"sync"
	"time"

	"lsrestored/experiments"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
)

// mendelPollInterval is the background polling cadence for the lazy Mendel
// state cache (0xdf8475800 ns = 60s, verified at newLazyMendelResolver @0x1439ace5c).
const mendelPollInterval = time.Minute

// newLazyMendelResolver creates a FeatureProviderResolver backed by an
// experiments.MendelStateCache that starts polling lazily on first resolution,
// along with a stop function to terminate background polling.
//
// orig: google3/third_party/jetski/language_server/modelapiccpa/modelapiccpa.newLazyMendelResolver @0x1439ace40 pclntab_size=288 conf=high
// Folded artifacts:
//   - newLazyMendelResolver.func1 @0x1439aed60 pclntab_size=192
//   - newLazyMendelResolver.func1.1 @0x1439aee20 pclntab_size=128
func newLazyMendelResolver(client experiments.MendelClient) (FeatureProviderResolver, func()) {
	cache := experiments.NewMendelStateCache(client, mendelPollInterval, "")
	var startOnce sync.Once
	resolver := func(ctx context.Context, model commonpb.Model) experiments.FeatureProvider {
		startOnce.Do(func() {
			cache.Start(context.WithoutCancel(ctx))
		})
		return experiments.NewMendelAdapter(ctx, cache, model)
	}
	return resolver, cache.Stop
}

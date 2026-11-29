// Original source file in pclntab:
//   - third_party/jetski/language_server/platform/model_provider_beyond_stub.go
package platform

import (
	"context"
	"io"

	v1internalpredpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	seatpb "lsrestored/gen/third_party/jetski/seat_management_pb/seat_management_go_proto"
)

// getInternalOverrideModelInfo is the external-build stub corresponding to the
// linker-elided unexported method on *StaticModelProvider (visible in
// *platform.StaticModelProvider RTTI @0x1495d8550 with nil type/code).
// UNCERTAIN(exact return signature of linker-elided stub method; (nil, false) dead-folds cleanly in getOverrideModelInfo)
func (p *StaticModelProvider) getInternalOverrideModelInfo() (*commonpb.ModelInfo, bool) {
	return nil, false
}

// BeyondModelProvider is the no-op external-build stub for internal Beyond model
// discovery (RTTI @0x149e88c28, size=0, itab @0x14aa30da0).
type BeyondModelProvider struct{}

var (
	_ ModelConfigProvider = (*BeyondModelProvider)(nil)
	_ io.Closer           = (*BeyondModelProvider)(nil)
)

// orig: google3/third_party/jetski/language_server/platform/platform.NewBeyondModelProvider (inlined zero-size stub constructor in setUpClients @0x143ab2b45) conf=med
// UNCERTAIN(inlined zero-size stub constructor; unused parameters from internal Beyond build were elided by the compiler in setUpClients)
func NewBeyondModelProvider() *BeyondModelProvider {
	return &BeyondModelProvider{}
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*BeyondModelProvider).GetUserStatus @0x143247a60 pclntab_size=128 conf=high
func (p *BeyondModelProvider) GetUserStatus(ctx context.Context, forceRefresh bool) (*seatpb.GetUserStatusResponse, error) {
	return &seatpb.GetUserStatusResponse{
		UserStatus: &commonpb.UserStatus{},
	}, nil
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*BeyondModelProvider).FetchAvailableModels @0x143247ae0 pclntab_size=64 conf=high
func (p *BeyondModelProvider) FetchAvailableModels(ctx context.Context, forceRefresh bool) (*v1internalpredpb.FetchAvailableModelsResponse, error) {
	return &v1internalpredpb.FetchAvailableModelsResponse{}, nil
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*BeyondModelProvider).Close @0x143247b20 pclntab_size=32 conf=high
func (p *BeyondModelProvider) Close() error {
	return nil
}

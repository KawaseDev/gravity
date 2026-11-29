// Original source file in pclntab:
//   - third_party/jetski/language_server/platform/model_provider.go
package platform

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"strings"

	"google.golang.org/protobuf/proto"

	v1internalpredpb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_prediction_service_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	seatpb "lsrestored/gen/third_party/jetski/seat_management_pb/seat_management_go_proto"
	defaultmodels "lsrestored/models/defaults"
	"lsrestored/models/geminimodels"
)

// googleAPIError mirrors platform.googleAPIError (RTTI @0x149fb6fa0, size=16).
type googleAPIError struct {
	Error struct {
		Message string `json:"message"`
	} `json:"error"`
}

// extractErrorMessage extracts the nested Google API JSON error message from err
// when present, falling back to err.Error().
//
// orig: google3/third_party/jetski/language_server/platform/platform.extractErrorMessage @0x143246360 pclntab_size=352 conf=high
func extractErrorMessage(err error) string {
	if err == nil {
		return ""
	}
	msg := err.Error()
	if idx := strings.Index(msg, "{"); idx != -1 {
		var apiErr googleAPIError
		if json.Unmarshal([]byte(msg[idx:]), &apiErr) == nil && apiErr.Error.Message != "" {
			return apiErr.Error.Message
		}
	}
	return err.Error()
}

// ModelConfigProvider provides user status and available model catalog responses
// (RTTI @0x149f410a0, 2 methods).
type ModelConfigProvider interface {
	GetUserStatus(ctx context.Context, forceRefresh bool) (*seatpb.GetUserStatusResponse, error)
	FetchAvailableModels(ctx context.Context, forceRefresh bool) (*v1internalpredpb.FetchAvailableModelsResponse, error)
}

// ModelClient is the backend client interface consumed by CCPAModelProvider and
// GatewayModelProvider (RTTI @0x149f41030, 2 methods; satisfied by
// *codeassistclient.CodeAssistClient).
type ModelClient interface {
	GetUserStatus(ctx context.Context, forceRefresh bool) (*lspb.GetUserStatusResponse, error)
	GetFetchAvailableModelsResponse(ctx context.Context, forceRefresh bool) (*v1internalpredpb.FetchAvailableModelsResponse, error)
}

// CCPAModelProvider delegates model catalog and user status queries to a
// CCPA-backed ModelClient (RTTI @0x149fb6dc0, size=16, itab @0x14aa30d50).
type CCPAModelProvider struct {
	client ModelClient
}

var _ ModelConfigProvider = (*CCPAModelProvider)(nil)

// orig: google3/third_party/jetski/language_server/platform/platform.NewCCPAModelProvider (inlined in setUpClients @0x143ab2968) conf=high
func NewCCPAModelProvider(client ModelClient) *CCPAModelProvider {
	return &CCPAModelProvider{client: client}
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*CCPAModelProvider).GetUserStatus @0x1432464c0 pclntab_size=160 conf=high
func (p *CCPAModelProvider) GetUserStatus(ctx context.Context, forceRefresh bool) (*seatpb.GetUserStatusResponse, error) {
	resp, err := p.client.GetUserStatus(ctx, forceRefresh)
	if err != nil {
		return nil, err
	}
	return &seatpb.GetUserStatusResponse{
		UserStatus: resp.UserStatus,
	}, nil
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*CCPAModelProvider).FetchAvailableModels @0x143246560 pclntab_size=96 conf=high
func (p *CCPAModelProvider) FetchAvailableModels(ctx context.Context, forceRefresh bool) (*v1internalpredpb.FetchAvailableModelsResponse, error) {
	return p.client.GetFetchAvailableModelsResponse(ctx, forceRefresh)
}

// StaticModelProvider serves a single overridden model entry resolved from
// either a "gemini-api://" prefix or defaultmodels.GetModelInfosWithOverride
// (RTTI @0x149fb6f28, size=16, itab @0x14aa30dc8).
type StaticModelProvider struct {
	modelOverride string
}

var _ ModelConfigProvider = (*StaticModelProvider)(nil)

// orig: google3/third_party/jetski/language_server/platform/platform.NewStaticModelProvider (inlined in setUpClients @0x143ab2bb8) conf=high
func NewStaticModelProvider(modelOverride string) *StaticModelProvider {
	return &StaticModelProvider{modelOverride: modelOverride}
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*StaticModelProvider).getOverrideModelInfo @0x1432465c0 pclntab_size=544 conf=high
func (p *StaticModelProvider) getOverrideModelInfo() (*commonpb.ModelInfo, error) {
	if info, ok := p.getInternalOverrideModelInfo(); ok {
		return info, nil
	}
	if strings.HasPrefix(p.modelOverride, "gemini-api://") {
		modelName := strings.TrimPrefix(p.modelOverride, "gemini-api://")
		return &commonpb.ModelInfo{
			ModelId:     commonpb.Model_MODEL_GOOGLE_GEMINI_INTERNAL_BYOM,
			ModelName:   modelName,
			DisplayName: modelName,
		}, nil
	}
	for _, info := range defaultmodels.GetModelInfosWithOverride(p.modelOverride) {
		if info.ModelName == p.modelOverride {
			return info, nil
		}
	}
	return nil, fmt.Errorf("model override %q not found in defaults", p.modelOverride)
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*StaticModelProvider).GetUserStatus @0x1432467e0 pclntab_size=736 conf=high
func (p *StaticModelProvider) GetUserStatus(ctx context.Context, forceRefresh bool) (*seatpb.GetUserStatusResponse, error) {
	modelInfo, err := p.getOverrideModelInfo()
	if err != nil {
		return nil, err
	}
	return &seatpb.GetUserStatusResponse{
		UserStatus: &commonpb.UserStatus{
			CascadeModelConfigData: &commonpb.CascadeModelConfigData{
				ClientModelConfigs: []*commonpb.ClientModelConfig{
					{
						Label: "Custom Model: " + modelInfo.DisplayName,
						ModelOrAlias: &commonpb.ModelOrAlias{
							Choice: &commonpb.ModelOrAlias_Model{
								Model: modelInfo.ModelId,
							},
						},
					},
				},
				DefaultOverrideModelConfig: &commonpb.DefaultOverrideModelConfig{
					ModelOrAlias: &commonpb.ModelOrAlias{
						Choice: &commonpb.ModelOrAlias_Model{
							Model: modelInfo.ModelId,
						},
					},
				},
			},
		},
	}, nil
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*StaticModelProvider).FetchAvailableModels @0x143246ac0 pclntab_size=1184 conf=high
func (p *StaticModelProvider) FetchAvailableModels(ctx context.Context, forceRefresh bool) (*v1internalpredpb.FetchAvailableModelsResponse, error) {
	modelInfo, err := p.getOverrideModelInfo()
	if err != nil {
		return nil, err
	}
	models := map[string]*v1internalpredpb.ModelDetails{
		p.modelOverride: {
			Model:           modelInfo.ModelId,
			DisplayName:     "Custom Model: " + modelInfo.DisplayName,
			MaxTokens:       modelInfo.MaxTokens,
			MaxOutputTokens: modelInfo.MaxOutputTokens,
		},
	}
	return &v1internalpredpb.FetchAvailableModelsResponse{
		Models:              models,
		DefaultAgentModelId: p.modelOverride,
		TieredModelIds: &v1internalpredpb.TieredModelConfig{
			FlashLite: []string{p.modelOverride},
			Flash:     []string{p.modelOverride},
			Pro:       []string{p.modelOverride},
		},
		AgentModelSorts: []*v1internalpredpb.ModelSort{
			{
				DisplayName: "Default",
				Groups: []*v1internalpredpb.ModelGroup{
					{
						DisplayName: "Default",
						ModelIds:    []string{p.modelOverride},
					},
				},
			},
		},
	}, nil
}

// GeminiModelProvider serves the built-in Gemini model catalog
// (RTTI @0x149e88c88, size=0, itab @0x14aa30d78).
type GeminiModelProvider struct{}

var _ ModelConfigProvider = (*GeminiModelProvider)(nil)

// orig: google3/third_party/jetski/language_server/platform/platform.NewGeminiModelProvider (inlined zero-size constructor in setUpClients @0x143ab2adf) conf=high
func NewGeminiModelProvider() *GeminiModelProvider {
	return &GeminiModelProvider{}
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*GeminiModelProvider).GetUserStatus @0x143246f60 pclntab_size=64 conf=high
func (p *GeminiModelProvider) GetUserStatus(ctx context.Context, forceRefresh bool) (*seatpb.GetUserStatusResponse, error) {
	return &seatpb.GetUserStatusResponse{}, nil
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*GeminiModelProvider).FetchAvailableModels @0x143246fa0 pclntab_size=32 conf=high
func (p *GeminiModelProvider) FetchAvailableModels(ctx context.Context, forceRefresh bool) (*v1internalpredpb.FetchAvailableModelsResponse, error) {
	return geminimodels.Catalog(), nil
}

// GatewayModelProvider delegates model catalog and user status queries to a
// gateway-backed ModelClient (RTTI @0x149fb6e38, size=16, itab @0x14aa30d00).
type GatewayModelProvider struct {
	client ModelClient
}

var _ ModelConfigProvider = (*GatewayModelProvider)(nil)

// orig: google3/third_party/jetski/language_server/platform/platform.NewGatewayModelProvider (inlined in setUpClients @0x143ab2a25) conf=high
func NewGatewayModelProvider(client ModelClient) *GatewayModelProvider {
	return &GatewayModelProvider{client: client}
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*GatewayModelProvider).GetUserStatus @0x143246fc0 pclntab_size=160 conf=high
func (p *GatewayModelProvider) GetUserStatus(ctx context.Context, forceRefresh bool) (*seatpb.GetUserStatusResponse, error) {
	resp, err := p.client.GetUserStatus(ctx, forceRefresh)
	if err != nil {
		return nil, err
	}
	return &seatpb.GetUserStatusResponse{
		UserStatus: resp.UserStatus,
	}, nil
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*GatewayModelProvider).FetchAvailableModels @0x143247060 pclntab_size=96 conf=high
func (p *GatewayModelProvider) FetchAvailableModels(ctx context.Context, forceRefresh bool) (*v1internalpredpb.FetchAvailableModelsResponse, error) {
	return p.client.GetFetchAvailableModelsResponse(ctx, forceRefresh)
}

// MergedModelProvider merges responses across an ordered list of
// ModelConfigProvider instances (RTTI @0x149fb6eb0, size=24, itab @0x14aa30df0).
type MergedModelProvider struct {
	providers []ModelConfigProvider
}

var (
	_ ModelConfigProvider = (*MergedModelProvider)(nil)
	_ io.Closer           = (*MergedModelProvider)(nil)
)

// orig: google3/third_party/jetski/language_server/platform/platform.NewMergedModelProvider (inlined in setUpClients @0x143ab2ce0) conf=high
func NewMergedModelProvider(providers ...ModelConfigProvider) *MergedModelProvider {
	return &MergedModelProvider{providers: providers}
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*MergedModelProvider).GetUserStatus @0x1432470c0 pclntab_size=1216 conf=high
func (p *MergedModelProvider) GetUserStatus(ctx context.Context, forceRefresh bool) (*seatpb.GetUserStatusResponse, error) {
	var merged *commonpb.UserStatus
	var firstErrMsg *string
	for _, provider := range p.providers {
		resp, err := provider.GetUserStatus(ctx, forceRefresh)
		if err != nil {
			if firstErrMsg == nil {
				msg := extractErrorMessage(err)
				firstErrMsg = &msg
			}
			continue
		}
		if resp == nil || resp.UserStatus == nil {
			continue
		}
		if merged == nil {
			merged = proto.Clone(resp.UserStatus).(*commonpb.UserStatus)
			continue
		}
		if resp.UserStatus.CascadeModelConfigData == nil {
			continue
		}
		if merged.CascadeModelConfigData == nil {
			merged.CascadeModelConfigData = proto.Clone(resp.UserStatus.CascadeModelConfigData).(*commonpb.CascadeModelConfigData)
			continue
		}
		merged.CascadeModelConfigData.ClientModelConfigs = append(
			merged.CascadeModelConfigData.ClientModelConfigs,
			resp.UserStatus.CascadeModelConfigData.ClientModelConfigs...,
		)
		if resp.UserStatus.CascadeModelConfigData.DefaultOverrideModelConfig != nil {
			merged.CascadeModelConfigData.DefaultOverrideModelConfig = proto.Clone(
				resp.UserStatus.CascadeModelConfigData.DefaultOverrideModelConfig,
			).(*commonpb.DefaultOverrideModelConfig)
		}
		if resp.UserStatus.CascadeModelConfigData.ErrorMessage != nil {
			merged.CascadeModelConfigData.ErrorMessage = resp.UserStatus.CascadeModelConfigData.ErrorMessage
		}
	}
	if merged == nil {
		merged = &commonpb.UserStatus{}
	}
	if firstErrMsg != nil {
		if merged.CascadeModelConfigData == nil {
			merged.CascadeModelConfigData = &commonpb.CascadeModelConfigData{}
		}
		if merged.CascadeModelConfigData.ErrorMessage == nil {
			merged.CascadeModelConfigData.ErrorMessage = firstErrMsg
		}
	}
	return &seatpb.GetUserStatusResponse{
		UserStatus: merged,
	}, nil
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*MergedModelProvider).FetchAvailableModels @0x143247580 pclntab_size=256 conf=high
func (p *MergedModelProvider) FetchAvailableModels(ctx context.Context, forceRefresh bool) (*v1internalpredpb.FetchAvailableModelsResponse, error) {
	merged := &v1internalpredpb.FetchAvailableModelsResponse{}
	for _, provider := range p.providers {
		resp, err := provider.FetchAvailableModels(ctx, forceRefresh)
		if err != nil || resp == nil {
			continue
		}
		proto.Merge(merged, resp)
	}
	return merged, nil
}

// orig: google3/third_party/jetski/language_server/platform/platform.(*MergedModelProvider).Close @0x143247680 pclntab_size=992 conf=high
func (p *MergedModelProvider) Close() error {
	if p == nil {
		return nil
	}
	var errs []error
	for _, provider := range p.providers {
		if closer, ok := provider.(io.Closer); ok {
			if err := closer.Close(); err != nil {
				errs = append(errs, err)
			}
		}
	}
	return errors.Join(errs...)
}

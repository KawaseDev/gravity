package model_config

import (
	codeium_common_go_proto "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
)

type modelCost struct {
	CostPerInputMtok      float32
	CostPerOutputMtok     float32
	CostPerCacheWriteMtok float32
	CostPerCacheReadMtok  float32
}

// Folded map init: google3/third_party/jetski/models/model_config/model_config.map.init.0 @0x140f3c080 pclntab_size=672
var modelCosts = map[codeium_common_go_proto.Model]*modelCost{
	codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH: {
		CostPerInputMtok:     0.3,
		CostPerOutputMtok:    2.5,
		CostPerCacheReadMtok: 0.0375,
	},
	codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_FLASH_THINKING: {
		CostPerInputMtok:     0.3,
		CostPerOutputMtok:    2.5,
		CostPerCacheReadMtok: 0.0375,
	},
	codeium_common_go_proto.Model_MODEL_GOOGLE_GEMINI_2_5_PRO: {
		CostPerInputMtok:     1.25,
		CostPerOutputMtok:    10.0,
		CostPerCacheReadMtok: 0.31,
	},
	codeium_common_go_proto.Model_MODEL_CLAUDE_4_SONNET: {
		CostPerInputMtok:      3.0,
		CostPerOutputMtok:     15.0,
		CostPerCacheWriteMtok: 3.75,
		CostPerCacheReadMtok:  0.3,
	},
	codeium_common_go_proto.Model_MODEL_CLAUDE_4_SONNET_THINKING: {
		CostPerInputMtok:      3.0,
		CostPerOutputMtok:     15.0,
		CostPerCacheWriteMtok: 3.75,
		CostPerCacheReadMtok:  0.3,
	},
}

// orig: google3/third_party/jetski/models/model_config/model_config.GetCostForUsage (inlined; model_cost.go:53) conf=high
func GetCostForUsage(usage *codeium_common_go_proto.ModelUsageStats) float32 {
	if usage == nil {
		return 0
	}
	cost, ok := modelCosts[usage.Model]
	if !ok {
		return 0
	}
	var total float32
	total += float32(usage.InputTokens) * cost.CostPerInputMtok / 1_000_000
	total += float32(usage.OutputTokens) * cost.CostPerOutputMtok / 1_000_000
	total += float32(usage.CacheWriteTokens) * cost.CostPerCacheWriteMtok / 1_000_000
	total += float32(usage.CacheReadTokens) * cost.CostPerCacheReadMtok / 1_000_000
	return total
}

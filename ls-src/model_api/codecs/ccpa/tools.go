package ccpa

import (
	"encoding/json"
	"fmt"
	"strconv"
	"strings"

	"google.golang.org/protobuf/types/known/structpb"

	openapipb "lsrestored/gen/google/cloud/aiplatform/master/openapi_go_proto"
	toolpb "lsrestored/gen/google/cloud/aiplatform/master/tool_go_proto"
	chatpb "lsrestored/gen/third_party/jetski/chat_pb/chat_go_proto"
	"lsrestored/model_api/common/jsonschema"
)

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.buildFunctionDeclarations @0x14256da60 pclntab_size=2656 conf=high
func buildFunctionDeclarations(tools []*chatpb.ChatToolDefinition, useOpenAPISchema bool) ([]*toolpb.FunctionDeclaration, error) {
	if len(tools) == 0 {
		return nil, nil
	}

	decls := make([]*toolpb.FunctionDeclaration, 0, len(tools))
	for _, t := range tools {
		fd := &toolpb.FunctionDeclaration{
			Name:        t.GetName(),
			Description: t.GetDescription(),
		}

		if useOpenAPISchema {
			schema, err := paramsToSchema(t.GetJsonSchemaString())
			if err != nil {
				return nil, wrapInvalidArgument(fmt.Errorf("failed to parse tool schema: %w", err))
			}
			fd.Parameters = schema
		} else {
			var schemaMap map[string]any
			if err := json.Unmarshal([]byte(t.GetJsonSchemaString()), &schemaMap); err != nil {
				return nil, wrapInvalidArgument(fmt.Errorf("failed to unmarshal tool schema: %w", err))
			}
			jsonschema.DedupeRequired(schemaMap)
			val, err := structpb.NewValue(schemaMap)
			if err != nil {
				return nil, wrapInvalidArgument(fmt.Errorf("failed to convert tool schema: %w", err))
			}
			fd.ParametersJsonSchema = val
		}

		if respSchemaStr := strings.TrimSpace(t.GetResponseJsonSchemaString()); respSchemaStr != "" {
			var respSchema any
			if err := json.Unmarshal([]byte(respSchemaStr), &respSchema); err != nil {
				return nil, wrapInvalidArgument(fmt.Errorf("failed to unmarshal tool response schema: %w", err))
			}
			m, isMap := respSchema.(map[string]any)
			if !isMap || len(m) > 0 {
				jsonschema.DedupeRequired(respSchema)
				val, err := structpb.NewValue(respSchema)
				if err != nil {
					return nil, wrapInvalidArgument(fmt.Errorf("failed to convert tool response schema: %w", err))
				}
				fd.ResponseJsonSchema = val
			}
		}

		decls = append(decls, fd)
	}
	return decls, nil
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.buildToolConfig @0x14256e4c0 pclntab_size=928 conf=high
func buildToolConfig(toolChoice *chatpb.ChatToolChoice, isGemini bool) (*toolpb.ToolConfig, error) {
	if toolChoice == nil {
		return nil, nil
	}

	if toolName := toolChoice.GetToolName(); toolName != "" {
		return &toolpb.ToolConfig{
			FunctionCallingConfig: &toolpb.FunctionCallingConfig{
				Mode:                 toolpb.FunctionCallingConfig_ANY,
				AllowedFunctionNames: []string{toolName},
			},
		}, nil
	}

	if opt := toolChoice.GetOptionName(); opt != "" {
		var mode toolpb.FunctionCallingConfig_Mode
		switch opt {
		case "auto":
			if isGemini {
				mode = toolpb.FunctionCallingConfig_VALIDATED
			} else {
				mode = toolpb.FunctionCallingConfig_AUTO
			}
		case "none":
			mode = toolpb.FunctionCallingConfig_NONE
		case "required":
			mode = toolpb.FunctionCallingConfig_ANY
		default:
			return nil, wrapInvalidArgument(fmt.Errorf("unsupported tool choice option: %v", opt))
		}
		return &toolpb.ToolConfig{
			FunctionCallingConfig: &toolpb.FunctionCallingConfig{
				Mode: mode,
			},
		}, nil
	}

	return nil, nil
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.paramsToSchema @0x14256e860 pclntab_size=320 conf=high
func paramsToSchema(jsonSchema string) (*openapipb.Schema, error) {
	var m map[string]any
	if err := json.Unmarshal([]byte(jsonSchema), &m); err != nil {
		return nil, fmt.Errorf("failed to unmarshal JSON schema: %w", err)
	}
	return convertMapToSchema(m)
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.convertMapToSchema @0x14256e9a0 pclntab_size=4800 conf=high
func convertMapToSchema(m map[string]any) (*openapipb.Schema, error) {
	s := &openapipb.Schema{}

	if typeStr, ok := m["type"].(string); ok {
		s.Type = convertJSONTypeToOpenAPIType(typeStr)
	}
	if title, ok := m["title"].(string); ok {
		s.Title = title
	}
	if desc, ok := m["description"].(string); ok {
		s.Description = desc
	}
	if nullable, ok := m["nullable"].(bool); ok {
		s.Nullable = nullable
	}

	if props, ok := m["properties"].(map[string]any); ok {
		s.Properties = make(map[string]*openapipb.Schema, len(props))
		for k, v := range props {
			propMap, ok := v.(map[string]any)
			if !ok {
				continue
			}
			propSchema, err := convertMapToSchema(propMap)
			if err != nil {
				return nil, err
			}
			s.Properties[k] = propSchema
		}
		if s.Type == openapipb.Type_TYPE_UNSPECIFIED {
			s.Type = openapipb.Type_OBJECT
		}
	}

	if propOrdering, ok := m["propertyOrdering"].([]any); ok {
		ordering := make([]string, 0, len(propOrdering))
		for _, item := range propOrdering {
			if str, ok := item.(string); ok {
				ordering = append(ordering, str)
			}
		}
		if len(ordering) > 0 {
			s.PropertyOrdering = ordering
		}
	}

	if items, ok := m["items"].(map[string]any); ok {
		itemSchema, err := convertMapToSchema(items)
		if err != nil {
			return nil, err
		}
		s.Items = itemSchema
		if s.Type == openapipb.Type_TYPE_UNSPECIFIED {
			s.Type = openapipb.Type_ARRAY
		}
	}

	if reqList, ok := m["required"].([]any); ok {
		seen := make(map[string]bool, len(reqList))
		required := make([]string, 0, len(reqList))
		for _, item := range reqList {
			reqName, ok := item.(string)
			if !ok || seen[reqName] {
				continue
			}
			if s.Properties == nil {
				continue
			}
			if _, exists := s.Properties[reqName]; !exists {
				continue
			}
			seen[reqName] = true
			required = append(required, reqName)
		}
		if len(required) > 0 {
			s.Required = required
		}
	}

	if enumVals, ok := m["enum"].([]any); ok {
		enums := make([]string, 0, len(enumVals))
		for _, item := range enumVals {
			switch v := item.(type) {
			case string:
				enums = append(enums, v)
			case float64:
				enums = append(enums, strconv.FormatFloat(v, 'f', -1, 64))
			case bool:
				if v {
					enums = append(enums, "true")
				} else {
					enums = append(enums, "false")
				}
			}
		}
		if len(enums) > 0 {
			s.Enum = enums
		}
	}

	if defVal, ok := m["default"]; ok {
		pbVal, err := structpb.NewValue(defVal)
		if err != nil {
			return nil, fmt.Errorf("failed to convert schema default: %w", err)
		}
		s.Default = pbVal
	}

	if exVal, ok := m["example"]; ok {
		pbVal, err := structpb.NewValue(exVal)
		if err != nil {
			return nil, fmt.Errorf("failed to convert schema example: %w", err)
		}
		s.Example = pbVal
	}

	if format, ok := m["format"].(string); ok {
		s.Format = format
	}
	if pattern, ok := m["pattern"].(string); ok {
		s.Pattern = pattern
	}
	if minimum, ok := m["minimum"].(float64); ok {
		s.Minimum = minimum
	}
	if maximum, ok := m["maximum"].(float64); ok {
		s.Maximum = maximum
	}
	if minLen, ok := m["minLength"].(float64); ok {
		if n := int64(minLen); n > 0 {
			s.MinLength = n
		}
	}
	if maxLen, ok := m["maxLength"].(float64); ok {
		if n := int64(maxLen); n > 0 {
			s.MaxLength = n
		}
	}
	if minItems, ok := m["minItems"].(float64); ok {
		if n := int64(minItems); n > 0 {
			s.MinItems = n
		}
	}
	if maxItems, ok := m["maxItems"].(float64); ok {
		if n := int64(maxItems); n > 0 {
			s.MaxItems = n
		}
	}
	if minProps, ok := m["minProperties"].(float64); ok {
		if n := int64(minProps); n > 0 {
			s.MinProperties = n
		}
	}
	if maxProps, ok := m["maxProperties"].(float64); ok {
		if n := int64(maxProps); n > 0 {
			s.MaxProperties = n
		}
	}

	return s, nil
}

// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.convertJSONTypeToOpenAPIType @0x14256fc60 pclntab_size=288 conf=high
func convertJSONTypeToOpenAPIType(jsonType string) openapipb.Type {
	switch strings.ToLower(jsonType) {
	case "string":
		return openapipb.Type_STRING
	case "number":
		return openapipb.Type_NUMBER
	case "integer":
		return openapipb.Type_INTEGER
	case "boolean":
		return openapipb.Type_BOOLEAN
	case "array":
		return openapipb.Type_ARRAY
	case "object":
		return openapipb.Type_OBJECT
	case "null":
		return openapipb.Type_NULL
	default:
		return openapipb.Type_TYPE_UNSPECIFIED
	}
}

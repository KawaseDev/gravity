// Package jsonschema provides JSON Schema normalization utilities used by model API codecs.
package jsonschema

// orig: google3/third_party/jetski/model_api/common/jsonschema/jsonschema.DedupeRequired @0x142560760 pclntab_size=1664 conf=high
func DedupeRequired(node any) {
	switch v := node.(type) {
	case map[string]any:
		if req, ok := v["required"].([]any); ok {
			seen := make(map[string]bool, len(req))
			deduped := make([]any, 0, len(req))
			for _, item := range req {
				if s, ok := item.(string); ok {
					if seen[s] {
						continue
					}
					seen[s] = true
				}
				deduped = append(deduped, item)
			}
			v["required"] = deduped
		}
		for _, mapKey := range [...]string{"properties", "$defs", "definitions"} {
			if sub, ok := v[mapKey].(map[string]any); ok {
				for _, child := range sub {
					DedupeRequired(child)
				}
			}
		}
		for _, listKey := range [...]string{"anyOf", "oneOf", "allOf"} {
			if list, ok := v[listKey].([]any); ok {
				for _, child := range list {
					DedupeRequired(child)
				}
			}
		}
		if items, ok := v["items"]; ok {
			DedupeRequired(items)
		}
		if ap, ok := v["additionalProperties"]; ok {
			DedupeRequired(ap)
		}
	case []any:
		for _, child := range v {
			DedupeRequired(child)
		}
	}
}

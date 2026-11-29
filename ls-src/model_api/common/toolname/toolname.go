// Package toolname sanitizes tool names for model APIs with 64-character identifier limits
// and reverses them back to original names on tool calls.
package toolname

import (
	"encoding/json"
	"fmt"
	"regexp"
	"strings"
)

const maxToolNameLen = 64

var invalidToolNameChars *regexp.Regexp

// orig: google3/third_party/jetski/model_api/common/toolname/toolname.init @0x14255cbe0 pclntab_size=96 conf=high
func init() {
	invalidToolNameChars = regexp.MustCompile(`[^a-zA-Z0-9_-]`)
}

// Mapper tracks sanitized -> original tool names to detect collisions and reverse-map calls.
type Mapper struct {
	sanitizedToOriginal map[string]string
}

// NewMapper allocates an initialized Mapper (inlined in callers in the original binary).
func NewMapper() *Mapper {
	return &Mapper{
		sanitizedToOriginal: make(map[string]string),
	}
}

// orig: google3/third_party/jetski/model_api/common/toolname/toolname.(*Mapper).Sanitize @0x14255cc40 pclntab_size=640 conf=high
func (m *Mapper) Sanitize(name string) (string, error) {
	sanitized := invalidToolNameChars.ReplaceAllString(name, "_")
	if len(sanitized) > maxToolNameLen {
		sanitized = sanitized[len(sanitized)-maxToolNameLen:]
	}
	if prev, ok := m.sanitizedToOriginal[sanitized]; ok && prev != name {
		return "", fmt.Errorf(
			"tool names %q and %q both map to %q after sanitizing and capping to %d characters; rename one so they stay distinct",
			prev, name, sanitized, maxToolNameLen,
		)
	}
	if m.sanitizedToOriginal == nil {
		m.sanitizedToOriginal = make(map[string]string)
	}
	m.sanitizedToOriginal[sanitized] = name
	return sanitized, nil
}

// orig: google3/third_party/jetski/model_api/common/toolname/toolname.(*Mapper).Original @0x14255cec0 pclntab_size=128 conf=high
func (m *Mapper) Original(sanitized string) string {
	if orig, ok := m.sanitizedToOriginal[sanitized]; ok {
		return orig
	}
	return sanitized
}

// orig: google3/third_party/jetski/model_api/common/toolname/toolname.(*Mapper).SanitizeToolDescription @0x14255cf40 pclntab_size=1024 conf=high
func (m *Mapper) SanitizeToolDescription(toolName, desc string) (string, error) {
	if desc == "" {
		return "", nil
	}
	if toolName != "retriever:expand_tools" && toolName != "retriever_expand_tools" {
		return desc, nil
	}
	lines := strings.Split(desc, "\n")
	for i, line := range lines {
		trimmed := strings.TrimSpace(line)
		if !strings.HasPrefix(trimmed, "- ") {
			continue
		}
		rest := strings.TrimPrefix(trimmed, "- ")
		var namePart, suffix string
		if before, after, ok := strings.Cut(rest, ": "); ok {
			namePart = strings.TrimSpace(before)
			suffix = ": " + after
		} else {
			namePart = strings.TrimSpace(rest)
		}
		if namePart == "" {
			continue
		}
		sanitized, err := m.Sanitize(namePart)
		if err != nil {
			return "", err
		}
		indent := line[:len(line)-len(strings.TrimLeft(line, " \t"))]
		lines[i] = indent + "- " + sanitized + suffix
	}
	return strings.Join(lines, "\n"), nil
}

// orig: google3/third_party/jetski/model_api/common/toolname/toolname.(*Mapper).SanitizeExpandToolsResponse @0x14255d340 pclntab_size=992 conf=high
func (m *Mapper) SanitizeExpandToolsResponse(raw string) (string, error) {
	if strings.TrimSpace(raw) == "" {
		return raw, nil
	}
	var doc map[string]any
	if err := json.Unmarshal([]byte(raw), &doc); err != nil {
		return raw, nil
	}
	if respObj, ok := doc["response"].(map[string]any); ok {
		if name, ok := respObj["name"].(string); ok {
			if name != "retriever:expand_tools" && name != "retriever_expand_tools" {
				return raw, nil
			}
		}
	}
	decls := findFunctionDeclarations(doc)
	if len(decls) == 0 {
		return raw, nil
	}
	for _, elem := range decls {
		decl, ok := elem.(map[string]any)
		if !ok {
			continue
		}
		name, ok := decl["name"].(string)
		if !ok || name == "" {
			continue
		}
		sanitized, err := m.Sanitize(name)
		if err != nil {
			return "", err
		}
		decl["name"] = sanitized
	}
	out, err := json.Marshal(doc)
	if err != nil {
		return "", err
	}
	return string(out), nil
}

// orig: google3/third_party/jetski/model_api/common/toolname/toolname.findFunctionDeclarations @0x14255d720 pclntab_size=384 conf=high
func findFunctionDeclarations(node any) []any {
	switch v := node.(type) {
	case map[string]any:
		if decls, ok := v["function_declarations"].([]any); ok {
			return decls
		}
		for _, child := range v {
			if found := findFunctionDeclarations(child); found != nil {
				return found
			}
		}
	case []any:
		for _, child := range v {
			if found := findFunctionDeclarations(child); found != nil {
				return found
			}
		}
	}
	return nil
}

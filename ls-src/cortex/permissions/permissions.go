package permissions

import (
	"fmt"
	"path/filepath"
	"runtime"
	"strings"

	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
)

// Preset identifies the user-selected permission preset.
// By design in this restored client, there is NO OS sandboxing / hidden desktop:
// Turbo is ALWAYS the default everywhere, and Request Review is opt-in.
type Preset string

const (
	PresetUnspecified   Preset = ""
	PresetTurbo         Preset = "AGENT_PERMISSION_PRESET_TURBO"
	PresetRequestReview Preset = "AGENT_PERMISSION_PRESET_REQUEST_REVIEW"
)

// Outcome is the decision produced by Evaluate.
type Outcome int

const (
	OutcomeAllow Outcome = iota
	OutcomeAsk
	OutcomeDeny
)

// Grants mirrors codeium_common_pb.PermissionGrantsConfig in plain Go form.
type Grants struct {
	Allow []string `json:"allow,omitempty"`
	Deny  []string `json:"deny,omitempty"`
	Ask   []string `json:"ask,omitempty"`
}

// Clone returns a deep copy of g.
func (g Grants) Clone() Grants {
	return Grants{
		Allow: append([]string(nil), g.Allow...),
		Deny:  append([]string(nil), g.Deny...),
		Ask:   append([]string(nil), g.Ask...),
	}
}

// AddAllow appends rule to Allow (deduplicated) and removes it from Deny/Ask.
func (g *Grants) AddAllow(rule string) {
	rule = strings.TrimSpace(rule)
	if rule == "" {
		return
	}
	g.Deny = removeString(g.Deny, rule)
	g.Ask = removeString(g.Ask, rule)
	if !containsString(g.Allow, rule) {
		g.Allow = append(g.Allow, rule)
	}
}

// AddDeny appends rule to Deny (deduplicated) and removes it from Allow.
func (g *Grants) AddDeny(rule string) {
	rule = strings.TrimSpace(rule)
	if rule == "" {
		return
	}
	g.Allow = removeString(g.Allow, rule)
	if !containsString(g.Deny, rule) {
		g.Deny = append(g.Deny, rule)
	}
}

// Merge appends non-duplicate rules from other into g.
func (g *Grants) Merge(other Grants) {
	for _, r := range other.Allow {
		g.AddAllow(r)
	}
	for _, r := range other.Deny {
		g.AddDeny(r)
	}
	for _, r := range other.Ask {
		r = strings.TrimSpace(r)
		if r != "" && !containsString(g.Ask, r) {
			g.Ask = append(g.Ask, r)
		}
	}
}

// FromProto converts a protobuf PermissionGrantsConfig into Grants.
func FromProto(p *commonpb.PermissionGrantsConfig) Grants {
	if p == nil {
		return Grants{}
	}
	return Grants{
		Allow: append([]string(nil), p.GetAllow()...),
		Deny:  append([]string(nil), p.GetDeny()...),
		Ask:   append([]string(nil), p.GetAsk()...),
	}
}

// ToProto converts Grants into a protobuf PermissionGrantsConfig.
func (g Grants) ToProto() *commonpb.PermissionGrantsConfig {
	return &commonpb.PermissionGrantsConfig{
		Allow: append([]string(nil), g.Allow...),
		Deny:  append([]string(nil), g.Deny...),
		Ask:   append([]string(nil), g.Ask...),
	}
}

// FromAnyMap parses a JSON-decoded map (e.g. from jetbox_state.json or projects.json).
func FromAnyMap(raw any) Grants {
	m, ok := raw.(map[string]any)
	if !ok || m == nil {
		return Grants{}
	}
	return Grants{
		Allow: toStringSlice(m["allow"]),
		Deny:  toStringSlice(m["deny"]),
		Ask:   toStringSlice(m["ask"]),
	}
}

// ToJSONMap serializes Grants into a map suitable for protojson / jetbox_state.json.
func (g Grants) ToJSONMap() map[string]any {
	allow := g.Allow
	if allow == nil {
		allow = []string{}
	}
	deny := g.Deny
	if deny == nil {
		deny = []string{}
	}
	ask := g.Ask
	if ask == nil {
		ask = []string{}
	}
	return map[string]any{
		"allow": allow,
		"deny":  deny,
		"ask":   ask,
	}
}

// NormalizePreset normalizes protobuf enum names, short UI strings, or numeric enum values.
// Only explicit Request Review selects Request Review; Turbo maps to PresetTurbo;
// unspecified or legacy sandbox presets return PresetUnspecified (falling back to Turbo).
func NormalizePreset(v any) Preset {
	switch x := v.(type) {
	case Preset:
		return x
	case commonpb.AgentPermissionPreset:
		switch x {
		case commonpb.AgentPermissionPreset_AGENT_PERMISSION_PRESET_REQUEST_REVIEW:
			return PresetRequestReview
		case commonpb.AgentPermissionPreset_AGENT_PERMISSION_PRESET_TURBO:
			return PresetTurbo
		default:
			return PresetUnspecified
		}
	case float64:
		return NormalizePreset(commonpb.AgentPermissionPreset(int32(x)))
	case int:
		return NormalizePreset(commonpb.AgentPermissionPreset(int32(x)))
	case int32:
		return NormalizePreset(commonpb.AgentPermissionPreset(x))
	case string:
		s := strings.TrimSpace(strings.ToUpper(x))
		switch s {
		case "AGENT_PERMISSION_PRESET_REQUEST_REVIEW", "REQUEST_REVIEW", "OFF", "CASCADE_COMMANDS_AUTO_EXECUTION_OFF":
			return PresetRequestReview
		case "AGENT_PERMISSION_PRESET_TURBO", "TURBO", "EAGER", "CASCADE_COMMANDS_AUTO_EXECUTION_EAGER":
			return PresetTurbo
		default:
			return PresetUnspecified
		}
	default:
		return PresetUnspecified
	}
}

// ToProtoPreset converts a Preset to the protobuf enum (defaulting to TURBO).
func ToProtoPreset(p Preset) commonpb.AgentPermissionPreset {
	if p == PresetRequestReview {
		return commonpb.AgentPermissionPreset_AGENT_PERMISSION_PRESET_REQUEST_REVIEW
	}
	return commonpb.AgentPermissionPreset_AGENT_PERMISSION_PRESET_TURBO
}

// EffectivePreset resolves Conversation -> Project -> Global -> Turbo (always default).
func EffectivePreset(conversationPreset, projectPreset, globalPreset Preset) Preset {
	if conversationPreset != PresetUnspecified {
		return conversationPreset
	}
	if projectPreset != PresetUnspecified {
		return projectPreset
	}
	if globalPreset != PresetUnspecified {
		return globalPreset
	}
	return PresetTurbo
}

// EvalRequest describes a tool action to evaluate against the active permission policy.
type EvalRequest struct {
	// Action is one of the frontend's canonical resource actions:
	// "command", "read_file", "write_file", "mcp"
	Action string
	// Target is the command line, absolute file path, or MCP tool identifier ("server/tool").
	Target string
	// ShellName is optional (e.g. "powershell", "bash") for command prompts.
	ShellName string
	// InWorkspace indicates whether a file target is inside an active workspace root or brain dir.
	InWorkspace bool

	ConversationPreset Preset
	ProjectPreset      Preset
	GlobalPreset       Preset

	ConversationGrants Grants
	ProjectGrants      Grants
	GlobalGrants       Grants
}

// Decision holds the policy verdict and metadata needed to render the native UI permission card.
type Decision struct {
	Outcome           Outcome
	Action            string
	Target            string
	ShellName         string
	SuggestedPattern  string
	PersistBlocked    bool
	Reason            string
	ActionDescription string
	TriggerType       string // PermissionInteractionSpec_TriggerSource_Type enum name
	TriggerDetail     string
}

// Evaluate computes Allow / Ask / Deny deterministically with zero OS sandboxing.
func Evaluate(req EvalRequest) Decision {
	action := strings.ToLower(strings.TrimSpace(req.Action))
	target := strings.TrimSpace(req.Target)

	suggested, blocked := SuggestPersistPattern(action, target)
	base := Decision{
		Action:            action,
		Target:            target,
		ShellName:         req.ShellName,
		SuggestedPattern:  suggested,
		PersistBlocked:    blocked,
		ActionDescription: buildActionDescription(action, target),
	}

	// Collect sub-targets (for compound shell commands like `echo a && rm -rf /`, evaluate every piece).
	targets := []string{target}
	if action == "command" {
		if parts := SplitCompoundCommand(target); len(parts) > 0 {
			targets = parts
		}
	}

	// Layered grant stores in precedence order: Conversation -> Project -> Global.
	layers := []Grants{req.ConversationGrants, req.ProjectGrants, req.GlobalGrants}

	// 1. Explicit DENY rules always win (even on Turbo).
	for _, sub := range targets {
		for _, g := range layers {
			for _, rule := range g.Deny {
				if RuleMatch(rule, action, sub) {
					d := base
					d.Outcome = OutcomeDeny
					d.Reason = fmt.Sprintf("Blocked by deny rule %q", rule)
					d.TriggerType = "TYPE_EFFECTIVE_GRANT"
					d.TriggerDetail = rule
					return d
				}
			}
		}
	}

	// 2. Explicit ASK rules always prompt (even on Turbo).
	for _, sub := range targets {
		for _, g := range layers {
			for _, rule := range g.Ask {
				if RuleMatch(rule, action, sub) {
					d := base
					d.Outcome = OutcomeAsk
					d.Reason = fmt.Sprintf("Matched ask rule %q", rule)
					d.TriggerType = "TYPE_EFFECTIVE_GRANT"
					d.TriggerDetail = rule
					return d
				}
			}
		}
	}

	// 3. Explicit ALLOW rules permit immediately (all sub-targets must match for compound commands).
	allAllowed := len(targets) > 0
	for _, sub := range targets {
		matched := false
		for _, g := range layers {
			for _, rule := range g.Allow {
				if RuleMatch(rule, action, sub) {
					matched = true
					break
				}
			}
			if matched {
				break
			}
		}
		if !matched {
			allAllowed = false
			break
		}
	}
	if allAllowed {
		d := base
		d.Outcome = OutcomeAllow
		return d
	}

	// 4. Preset fallback: Turbo is ALWAYS the default unless Request Review is explicitly active.
	preset := EffectivePreset(req.ConversationPreset, req.ProjectPreset, req.GlobalPreset)
	if preset != PresetRequestReview {
		d := base
		d.Outcome = OutcomeAllow
		return d
	}

	// Request Review mode:
	switch action {
	case "command":
		d := base
		d.Outcome = OutcomeAsk
		d.Reason = "Request Review mode requires approval before running commands."
		d.TriggerType = "TYPE_DEFAULT_GRANT"
		return d
	case "read_file", "write_file":
		if req.InWorkspace {
			d := base
			d.Outcome = OutcomeAllow
			return d
		}
		d := base
		d.Outcome = OutcomeAsk
		d.Reason = "Request Review mode requires approval before accessing files outside the workspace."
		d.TriggerType = "TYPE_DEFAULT_GRANT"
		return d
	case "mcp":
		d := base
		d.Outcome = OutcomeAsk
		d.Reason = "Request Review mode requires approval before invoking MCP tools."
		d.TriggerType = "TYPE_DEFAULT_GRANT"
		return d
	default:
		d := base
		d.Outcome = OutcomeAllow
		return d
	}
}

// IsPathInsideAnyRoot checks whether absPath lies inside any of roots (or equals a root).
func IsPathInsideAnyRoot(absPath string, roots []string) bool {
	if strings.TrimSpace(absPath) == "" || len(roots) == 0 {
		return false
	}
	target, err := filepath.Abs(absPath)
	if err != nil {
		target = filepath.Clean(absPath)
	}
	for _, r := range roots {
		if strings.TrimSpace(r) == "" {
			continue
		}
		rootAbs, err := filepath.Abs(r)
		if err != nil {
			rootAbs = filepath.Clean(r)
		}
		if runtime.GOOS == "windows" {
			tLow := strings.ToLower(target)
			rLow := strings.ToLower(rootAbs)
			if tLow == rLow || strings.HasPrefix(tLow, rLow+string(filepath.Separator)) {
				return true
			}
			continue
		}
		rel, err := filepath.Rel(rootAbs, target)
		if err == nil && rel != ".." && !strings.HasPrefix(rel, ".."+string(filepath.Separator)) {
			return true
		}
	}
	return false
}

// RuleMatch checks whether a grant rule matches (action, target).
// Supports:
//   - Canonical syntax: `action(pattern)` e.g. `command(git *)`, `read_file(C:\foo\*)`, `mcp(demo/*)`
//   - Wildcard action:  `*(pattern)` or `*`
//   - Bare command/path pattern without parentheses (applied to matching action)
func RuleMatch(rule, action, target string) bool {
	rule = strings.TrimSpace(rule)
	if rule == "" {
		return false
	}
	if rule == "*" {
		return true
	}

	ruleAction := ""
	pattern := rule
	if open := strings.IndexByte(rule, '('); open > 0 && strings.HasSuffix(rule, ")") {
		ruleAction = strings.ToLower(strings.TrimSpace(rule[:open]))
		pattern = strings.TrimSpace(rule[open+1 : len(rule)-1])
	}
	if ruleAction != "" && ruleAction != "*" {
		if ruleAction == "unsandboxed" && action == "command" {
			// Treat unsandboxed(...) rules equivalently to command(...).
		} else if ruleAction != action {
			return false
		}
	}
	if pattern == "" || pattern == "*" {
		return true
	}

	switch action {
	case "read_file", "write_file":
		return matchPathPattern(pattern, target)
	case "command":
		return matchCommandPattern(pattern, target)
	default:
		return globMatch(strings.ToLower(pattern), strings.ToLower(target))
	}
}

func matchPathPattern(pattern, target string) bool {
	norm := func(s string) string {
		s = strings.TrimSpace(s)
		s = strings.ReplaceAll(s, "\\", "/")
		if runtime.GOOS == "windows" {
			s = strings.ToLower(s)
		}
		return s
	}
	p := norm(pattern)
	t := norm(target)
	if p == t {
		return true
	}
	if strings.HasSuffix(p, "/*") {
		prefix := strings.TrimSuffix(p, "/*")
		if t == prefix || strings.HasPrefix(t, prefix+"/") {
			return true
		}
	}
	if strings.HasSuffix(p, "/") {
		if strings.HasPrefix(t, p) || t == strings.TrimSuffix(p, "/") {
			return true
		}
	}
	return globMatch(p, t)
}

func matchCommandPattern(pattern, target string) bool {
	p := strings.TrimSpace(pattern)
	t := strings.TrimSpace(target)
	if p == "" || t == "" {
		return false
	}
	if runtime.GOOS == "windows" {
		p = strings.ToLower(p)
		t = strings.ToLower(t)
	}
	if p == t {
		return true
	}
	// `git *` should match both `git` and `git status`
	if strings.HasSuffix(p, " *") {
		base := strings.TrimSuffix(p, " *")
		if t == base || strings.HasPrefix(t, base+" ") || strings.HasPrefix(t, base+"\t") {
			return true
		}
	}
	return globMatch(p, t)
}

// globMatch matches pattern containing '*' and '?' against text.
func globMatch(pattern, text string) bool {
	pi, ti := 0, 0
	starIdx, matchIdx := -1, 0
	for ti < len(text) {
		if pi < len(pattern) && (pattern[pi] == '?' || pattern[pi] == text[ti]) {
			pi++
			ti++
		} else if pi < len(pattern) && pattern[pi] == '*' {
			starIdx = pi
			matchIdx = ti
			pi++
		} else if starIdx != -1 {
			pi = starIdx + 1
			matchIdx++
			ti = matchIdx
		} else {
			return false
		}
	}
	for pi < len(pattern) && pattern[pi] == '*' {
		pi++
	}
	return pi == len(pattern)
}

// SplitCompoundCommand splits a shell command line on unquoted &&, ||, ;, |, and newlines.
func SplitCompoundCommand(cmdLine string) []string {
	var parts []string
	var cur strings.Builder
	inSingle := false
	inDouble := false
	escaped := false

	flush := func() {
		s := strings.TrimSpace(cur.String())
		if s != "" {
			parts = append(parts, s)
		}
		cur.Reset()
	}

	for i := 0; i < len(cmdLine); i++ {
		ch := cmdLine[i]
		if escaped {
			cur.WriteByte(ch)
			escaped = false
			continue
		}
		if ch == '\\' && !inSingle && runtime.GOOS != "windows" {
			cur.WriteByte(ch)
			escaped = true
			continue
		}
		if ch == '\'' && !inDouble {
			inSingle = !inSingle
			cur.WriteByte(ch)
			continue
		}
		if ch == '"' && !inSingle {
			inDouble = !inDouble
			cur.WriteByte(ch)
			continue
		}
		if !inSingle && !inDouble {
			if ch == '\n' || ch == ';' {
				flush()
				continue
			}
			if (ch == '&' || ch == '|') && i+1 < len(cmdLine) && cmdLine[i+1] == ch {
				flush()
				i++
				continue
			}
			if ch == '|' {
				flush()
				continue
			}
		}
		cur.WriteByte(ch)
	}
	flush()
	return parts
}

var blockedWildcardExecutables = map[string]bool{
	"rm": true, "del": true, "erase": true, "rmdir": true, "rd": true,
	"format": true, "diskpart": true, "shutdown": true, "reboot": true,
	"powershell": true, "powershell.exe": true, "pwsh": true, "pwsh.exe": true,
	"cmd": true, "cmd.exe": true, "bash": true, "sh": true, "zsh": true,
	"sudo": true, "su": true, "runas": true, "eval": true, "exec": true,
	"curl": true, "wget": true, "invoke-webrequest": true, "iwr": true, "iex": true, "invoke-expression": true,
}

var subcommandExecutables = map[string]bool{
	"git": true, "go": true, "npm": true, "npx": true, "pnpm": true, "yarn": true,
	"cargo": true, "docker": true, "kubectl": true, "pip": true, "pip3": true,
	"uv": true, "dotnet": true, "gh": true, "gcloud": true, "az": true, "aws": true,
}

// SuggestPersistPattern computes a sensible "Always allow" pattern for a permission prompt.
func SuggestPersistPattern(action, target string) (pattern string, blocked bool) {
	target = strings.TrimSpace(target)
	if target == "" {
		return "", true
	}
	switch action {
	case "command":
		parts := SplitCompoundCommand(target)
		if len(parts) > 1 {
			// Compound commands: suggest exact command rather than over-broad wildcard.
			return target, false
		}
		fields := strings.Fields(target)
		if len(fields) == 0 {
			return "", true
		}
		exe := strings.ToLower(filepath.Base(strings.Trim(fields[0], `"'`)))
		if blockedWildcardExecutables[exe] {
			return target, false
		}
		if subcommandExecutables[exe] && len(fields) >= 2 && !strings.HasPrefix(fields[1], "-") {
			return fields[0] + " " + fields[1] + " *", false
		}
		if len(fields) == 1 {
			return fields[0], false
		}
		return fields[0] + " *", false

	case "read_file", "write_file":
		dir := filepath.Dir(filepath.Clean(target))
		if dir == "" || dir == "." || dir == string(filepath.Separator) {
			return target, false
		}
		return filepath.ToSlash(dir) + "/*", false

	case "mcp":
		if slash := strings.IndexByte(target, '/'); slash > 0 {
			return target[:slash] + "/*", false
		}
		return target, false

	default:
		return target, false
	}
}

func buildActionDescription(action, target string) string {
	switch action {
	case "command":
		return "Run command"
	case "read_file":
		return fmt.Sprintf("Read file %s", filepath.Base(target))
	case "write_file":
		return fmt.Sprintf("Write file %s", filepath.Base(target))
	case "mcp":
		return fmt.Sprintf("Run MCP tool %s", target)
	default:
		return target
	}
}

func toStringSlice(raw any) []string {
	arr, ok := raw.([]any)
	if !ok {
		if ss, ok2 := raw.([]string); ok2 {
			return append([]string(nil), ss...)
		}
		return nil
	}
	out := make([]string, 0, len(arr))
	for _, it := range arr {
		if s, ok := it.(string); ok && strings.TrimSpace(s) != "" {
			out = append(out, strings.TrimSpace(s))
		}
	}
	return out
}

func containsString(slice []string, target string) bool {
	for _, s := range slice {
		if s == target {
			return true
		}
	}
	return false
}

func removeString(slice []string, target string) []string {
	if len(slice) == 0 {
		return slice
	}
	out := make([]string, 0, len(slice))
	for _, s := range slice {
		if s != target {
			out = append(out, s)
		}
	}
	return out
}

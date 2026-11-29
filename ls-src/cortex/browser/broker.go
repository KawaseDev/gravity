package browser

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"net/url"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"github.com/google/uuid"

	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
)

const defaultBrowserActionTimeout = 45 * time.Second

// WindowSubscription represents one connected Antigravity Hub / Electron browser window
// subscribed via SubscribeToAgentBrowserRequests.
type WindowSubscription struct {
	WindowID                    string
	Surface                     string
	OpenConversationIDs         []string
	DisplayedRootConversationID string
	SupportsIsolatedWorld       bool
	SupportsScripts             bool
	BackendInstructions         string
	SendCh                      chan *lspb.AgentBrowserWireRequest
}

// ExecuteResult holds the decoded response from FulfillAgentBrowserRequest.
type ExecuteResult struct {
	OK            bool
	ResultJSON    string
	Error         string
	ErrorCode     string
	WindowID      string
	ScreenshotPNG []byte
}

// HostFacts tracks host-verified browser execution evidence for a browser subagent
// conversation, emitted to its parent as a BROWSER_HOST_FACTS system message
// (mirroring cortex/ext/plugins/browser/hostfacts @0x1424421a0).
type HostFacts struct {
	mu                   sync.Mutex
	SubagentID           string
	VisitedOrigins       map[string]struct{}
	BlockedOrigins       map[string]string // origin -> reason/code
	UserDeclinedSites    map[string]string // site -> instruction
	LastOrigin           string
	LatestScreenshotPath string
	StepCount            int
	OpenConversationID   string
}

func newHostFacts(subagentID string) *HostFacts {
	return &HostFacts{
		SubagentID:        subagentID,
		VisitedOrigins:    make(map[string]struct{}),
		BlockedOrigins:    make(map[string]string),
		UserDeclinedSites: make(map[string]string),
	}
}

// RecordOrigin records a step-end URL's origin and returns true if a cross-domain navigation occurred.
func (hf *HostFacts) RecordOrigin(rawURL string) (origin string, crossDomain bool) {
	origin = NormalizeHTTPOrigin(rawURL)
	if origin == "" {
		return "", false
	}
	hf.mu.Lock()
	defer hf.mu.Unlock()
	prev := hf.LastOrigin
	hf.VisitedOrigins[origin] = struct{}{}
	hf.LastOrigin = origin
	return origin, prev != "" && prev != origin
}

// RecordBlocked records an origin that was blocked (policy, auth, payment, or unreachable).
func (hf *HostFacts) RecordBlocked(rawURL, reason string) {
	origin := NormalizeHTTPOrigin(rawURL)
	if origin == "" {
		origin = strings.TrimSpace(rawURL)
	}
	if origin == "" {
		return
	}
	hf.mu.Lock()
	hf.BlockedOrigins[origin] = reason
	hf.mu.Unlock()
}

// RecordDeclined records a site declined by the user or stopped via USER_TAKEOVER.
func (hf *HostFacts) RecordDeclined(site, instruction string) {
	site = strings.TrimSpace(site)
	if site == "" {
		site = "(active page)"
	}
	hf.mu.Lock()
	hf.UserDeclinedSites[site] = strings.TrimSpace(instruction)
	hf.mu.Unlock()
}

// RecordScreenshot stores the latest host-written screenshot path.
func (hf *HostFacts) RecordScreenshot(path string) {
	if path == "" {
		return
	}
	hf.mu.Lock()
	hf.LatestScreenshotPath = path
	hf.mu.Unlock()
}

// NextStep increments and returns the 1-based browser step counter.
func (hf *HostFacts) NextStep() int {
	hf.mu.Lock()
	defer hf.mu.Unlock()
	hf.StepCount++
	return hf.StepCount
}

// FormatSummary renders the host-verified BROWSER_HOST_FACTS payload delivered to the parent.
func (hf *HostFacts) FormatSummary() string {
	hf.mu.Lock()
	defer hf.mu.Unlock()

	visited := make([]string, 0, len(hf.VisitedOrigins))
	for o := range hf.VisitedOrigins {
		visited = append(visited, o)
	}
	sort.Strings(visited)

	blocked := make([]string, 0, len(hf.BlockedOrigins))
	for o, r := range hf.BlockedOrigins {
		if r != "" {
			blocked = append(blocked, fmt.Sprintf("%s (%s)", o, r))
		} else {
			blocked = append(blocked, o)
		}
	}
	sort.Strings(blocked)

	declined := make([]string, 0, len(hf.UserDeclinedSites))
	for s, instr := range hf.UserDeclinedSites {
		if instr != "" {
			declined = append(declined, fmt.Sprintf("%s: %s", s, instr))
		} else {
			declined = append(declined, s)
		}
	}
	sort.Strings(declined)

	var sb strings.Builder
	fmt.Fprintf(&sb, "[BROWSER_HOST_FACTS subagent=%s]\n", hf.SubagentID)
	if len(visited) > 0 {
		fmt.Fprintf(&sb, "- Step-end origins visited: %s\n", strings.Join(visited, ", "))
	} else {
		sb.WriteString("- Step-end origins visited: (none)\n")
	}
	if len(blocked) > 0 {
		fmt.Fprintf(&sb, "- Blocked origins: %s\n", strings.Join(blocked, ", "))
	}
	if len(declined) > 0 {
		fmt.Fprintf(&sb, "- User-declined / takeover sites: %s\n", strings.Join(declined, "; "))
	}
	if hf.LatestScreenshotPath != "" {
		fmt.Fprintf(&sb, "- Latest screenshot: %s\n", hf.LatestScreenshotPath)
	}
	return strings.TrimRight(sb.String(), "\n")
}

// NormalizeHTTPOrigin extracts scheme://host[:port] for http(s) URLs.
func NormalizeHTTPOrigin(rawURL string) string {
	rawURL = strings.TrimSpace(rawURL)
	if rawURL == "" {
		return ""
	}
	u, err := url.Parse(rawURL)
	if err != nil || u.Host == "" {
		return ""
	}
	scheme := strings.ToLower(u.Scheme)
	if scheme != "http" && scheme != "https" {
		return ""
	}
	return scheme + "://" + strings.ToLower(u.Host)
}

// Broker routes AgentBrowserWireRequests between backend browser subagents/RPCs and
// connected Electron Hub windows (mirroring agentbrowser.StreamBroker @0x141d43e60).
type Broker struct {
	mu               sync.RWMutex
	windows          map[string]*WindowSubscription
	pending          map[string]chan *lspb.AgentBrowserWireResponse
	hostFacts        map[string]*HostFacts // subagentID -> HostFacts
	openConversation string
	closed           atomic.Bool
}

// NewBroker creates a new webview browser broker.
func NewBroker() *Broker {
	return &Broker{
		windows:   make(map[string]*WindowSubscription),
		pending:   make(map[string]chan *lspb.AgentBrowserWireResponse),
		hostFacts: make(map[string]*HostFacts),
	}
}

// Close disconnects all windows and fails pending requests cleanly.
func (b *Broker) Close() {
	if b == nil || b.closed.Swap(true) {
		return
	}
	b.mu.Lock()
	for id, ch := range b.pending {
		close(ch)
		delete(b.pending, id)
	}
	b.windows = make(map[string]*WindowSubscription)
	b.mu.Unlock()
}

// Subscribe registers a Hub window and returns its subscription and unsubscribe func.
func (b *Broker) Subscribe(req *lspb.SubscribeToAgentBrowserRequestsRequest) (*WindowSubscription, func()) {
	winID := strings.TrimSpace(req.GetWindowId())
	if winID == "" {
		winID = "hub-" + uuid.NewString()[:8]
	}
	sub := &WindowSubscription{
		WindowID:                    winID,
		Surface:                     req.GetSurface(),
		OpenConversationIDs:         append([]string(nil), req.GetOpenConversationIds()...),
		DisplayedRootConversationID: req.GetDisplayedRootConversationId(),
		SupportsIsolatedWorld:       req.GetSupportsIsolatedWorld(),
		SupportsScripts:             req.GetSupportsScripts(),
		BackendInstructions:         req.GetBackendInstructions(),
		SendCh:                      make(chan *lspb.AgentBrowserWireRequest, 32),
	}
	b.mu.Lock()
	b.windows[winID] = sub
	b.mu.Unlock()

	return sub, func() {
		b.mu.Lock()
		if cur, ok := b.windows[winID]; ok && cur == sub {
			delete(b.windows, winID)
		}
		b.mu.Unlock()
	}
}

// UpdateSubscription updates a connected Hub window's displayed root conversation and capabilities.
func (b *Broker) UpdateSubscription(req *lspb.UpdateAgentBrowserSubscriptionRequest) {
	if b == nil || req == nil {
		return
	}
	winID := strings.TrimSpace(req.GetWindowId())
	b.mu.Lock()
	if sub, ok := b.windows[winID]; ok {
		if req.GetDisplayedRootConversationId() != "" {
			sub.DisplayedRootConversationID = req.GetDisplayedRootConversationId()
		}
		sub.SupportsIsolatedWorld = req.GetSupportsIsolatedWorld()
		sub.SupportsScripts = req.GetSupportsScripts()
	}
	b.mu.Unlock()
}

// Fulfill delivers an AgentBrowserWireResponse from the Electron Hub back to the waiting caller.
func (b *Broker) Fulfill(resp *lspb.AgentBrowserWireResponse) error {
	if b == nil || resp == nil {
		return errors.New("received nil agent browser response")
	}
	reqID := strings.TrimSpace(resp.GetRequestId())
	if reqID == "" {
		return errors.New("agent browser response missing request_id")
	}
	b.mu.Lock()
	ch, ok := b.pending[reqID]
	if ok {
		delete(b.pending, reqID)
	}
	b.mu.Unlock()
	if !ok {
		return nil
	}
	select {
	case ch <- resp:
	default:
	}
	return nil
}

// HasConnectedWindow reports whether at least one Electron Hub browser window is subscribed.
func (b *Broker) HasConnectedWindow() bool {
	if b == nil {
		return false
	}
	b.mu.RLock()
	defer b.mu.RUnlock()
	return len(b.windows) > 0
}

// SetOpenConversation records which conversation currently has the browser panel open.
func (b *Broker) SetOpenConversation(cascadeID string) {
	if b == nil {
		return
	}
	b.mu.Lock()
	b.openConversation = strings.TrimSpace(cascadeID)
	b.mu.Unlock()
}

// OpenConversation returns the conversation ID that most recently opened the browser panel.
func (b *Broker) OpenConversation() string {
	if b == nil {
		return ""
	}
	b.mu.RLock()
	defer b.mu.RUnlock()
	return b.openConversation
}

// BackendInstructions returns the live Hub browser instructions advertised by a connected window.
func (b *Broker) BackendInstructions(rootConvID string) (instructions string, supportsScripts bool) {
	if b == nil {
		return "", false
	}
	b.mu.RLock()
	defer b.mu.RUnlock()
	if win := b.pickWindowLocked(rootConvID, nil); win != nil {
		return win.BackendInstructions, win.SupportsScripts
	}
	return "", false
}

// HostFactsFor returns (creating if needed) the HostFacts tracker for subagentID.
func (b *Broker) HostFactsFor(subagentID string) *HostFacts {
	if b == nil || subagentID == "" {
		return nil
	}
	b.mu.Lock()
	defer b.mu.Unlock()
	hf, ok := b.hostFacts[subagentID]
	if !ok {
		hf = newHostFacts(subagentID)
		b.hostFacts[subagentID] = hf
	}
	return hf
}

// ConsumeHostFacts returns the formatted BROWSER_HOST_FACTS text for subagentID (if any).
func (b *Broker) ConsumeHostFacts(subagentID string) string {
	if b == nil || subagentID == "" {
		return ""
	}
	b.mu.RLock()
	hf := b.hostFacts[subagentID]
	b.mu.RUnlock()
	if hf == nil {
		return ""
	}
	return hf.FormatSummary()
}

func (b *Broker) pickWindowLocked(rootConvID string, exclude map[string]bool) *WindowSubscription {
	var best *WindowSubscription
	for id, sub := range b.windows {
		if exclude != nil && exclude[id] {
			continue
		}
		if rootConvID != "" && sub.DisplayedRootConversationID == rootConvID {
			return sub
		}
		if rootConvID != "" {
			for _, openID := range sub.OpenConversationIDs {
				if openID == rootConvID {
					return sub
				}
			}
		}
		if best == nil {
			best = sub
		}
	}
	return best
}

// Execute dispatches one browser action to a connected Electron Hub window and awaits its fulfillment.
func (b *Broker) Execute(
	ctx context.Context,
	cascadeID string,
	rootConvID string,
	action string,
	params map[string]any,
) (*ExecuteResult, error) {
	if b == nil {
		return nil, errors.New("browser broker not configured")
	}
	if params == nil {
		params = map[string]any{}
	}
	paramsBytes, err := json.Marshal(params)
	if err != nil {
		return nil, fmt.Errorf("marshal browser params: %w", err)
	}

	tried := make(map[string]bool)
	for attempt := 0; attempt < 3; attempt++ {
		b.mu.Lock()
		win := b.pickWindowLocked(rootConvID, tried)
		if win == nil {
			b.mu.Unlock()
			return nil, errors.New("no built-in browser window connected; open Antigravity Hub to use the browser subagent")
		}
		tried[win.WindowID] = true
		reqID := uuid.NewString()
		ch := make(chan *lspb.AgentBrowserWireResponse, 1)
		b.pending[reqID] = ch
		b.mu.Unlock()

		wireReq := &lspb.AgentBrowserWireRequest{
			RequestId:          reqID,
			CascadeId:          cascadeID,
			RootConversationId: rootConvID,
			Action:             action,
			ParamsJson:         string(paramsBytes),
			TargetWindowId:     win.WindowID,
		}
		select {
		case win.SendCh <- wireReq:
		case <-ctx.Done():
			b.cancelPending(reqID)
			return nil, ctx.Err()
		}

		tctx, cancel := context.WithTimeout(ctx, defaultBrowserActionTimeout)
		var resp *lspb.AgentBrowserWireResponse
		select {
		case r, ok := <-ch:
			cancel()
			if !ok || r == nil {
				return nil, errors.New("browser connection closed while waiting for response")
			}
			resp = r
		case <-tctx.Done():
			cancel()
			b.cancelPending(reqID)
			return nil, fmt.Errorf("browser action %q timed out: %w", action, tctx.Err())
		}

		if !resp.GetOk() && resp.GetErrorCode() == "WRONG_WINDOW" {
			// Try another connected window if this window didn't own rootConvID.
			continue
		}
		return &ExecuteResult{
			OK:            resp.GetOk(),
			ResultJSON:    resp.GetResultJson(),
			Error:         resp.GetError(),
			ErrorCode:     resp.GetErrorCode(),
			WindowID:      resp.GetWindowId(),
			ScreenshotPNG: resp.GetScreenshotPng(),
		}, nil
	}
	return nil, errors.New("no connected Hub window owns this conversation")
}

func (b *Broker) cancelPending(reqID string) {
	b.mu.Lock()
	delete(b.pending, reqID)
	b.mu.Unlock()
}

// ProvisionSandbox ensures <artifactDir>/browser_sandbox/{uploads,references,downloads,screenshots} exist.
func ProvisionSandbox(artifactDir string) (sandboxRoot string, err error) {
	if artifactDir == "" {
		return "", errors.New("artifact directory is not configured")
	}
	sandboxRoot = filepath.Join(artifactDir, "browser_sandbox")
	for _, sub := range []string{"uploads", "references", "downloads", "screenshots"} {
		if err := os.MkdirAll(filepath.Join(sandboxRoot, sub), 0o755); err != nil {
			return "", err
		}
	}
	return sandboxRoot, nil
}

// WipeUploads deletes staged files inside <artifactDir>/browser_sandbox/uploads/
// (called automatically on cross-domain navigation and browser subagent turn exit).
func WipeUploads(artifactDir string) {
	if artifactDir == "" {
		return
	}
	uploadsDir := filepath.Join(artifactDir, "browser_sandbox", "uploads")
	entries, err := os.ReadDir(uploadsDir)
	if err != nil {
		return
	}
	for _, e := range entries {
		_ = os.RemoveAll(filepath.Join(uploadsDir, e.Name()))
	}
}

package language_server

import (
	"bufio"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"slices"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"

	"connectrpc.com/connect"
	"google.golang.org/protobuf/proto"

	jetskipb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_jetski_service_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	configpb "lsrestored/gen/third_party/jetski/config_pb/config_go_proto"
	cortexpb "lsrestored/gen/third_party/jetski/cortex_pb/cortex_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
)

// ---- Sidecar Lifecycle Manager ----

type persistedSidecarRecord struct {
	ID         string            `json:"id"`
	Command    string            `json:"command,omitempty"`
	Builtin    string            `json:"builtin,omitempty"`
	Args       []string          `json:"args,omitempty"`
	Env        map[string]string `json:"env,omitempty"`
	Display    string            `json:"displayName,omitempty"`
	Desc       string            `json:"description,omitempty"`
	HasWebUI   bool              `json:"hasWebUi,omitempty"`
	RestartPol string            `json:"restartPolicy,omitempty"`
	Enabled    bool              `json:"enabled,omitempty"`
	ArgValues  map[string]string `json:"argumentValues,omitempty"`
	PluginPath string            `json:"pluginPath,omitempty"`
	IsBundled  bool              `json:"isBundled,omitempty"`
}

type liveSidecar struct {
	id         string
	cfg        *cortexpb.SidecarConfig
	userCfg    *cortexpb.SidecarUserConfig
	pluginPath string
	isBundled  bool

	status      cortexpb.SidecarStatus
	lastError   string
	errorSource cortexpb.SidecarErrorSource
	startTimeMs int64
	webPort     int32
	baseURL     string

	cancelFn   context.CancelFunc
	cmd        *exec.Cmd
	logLines   []string
	logSubs    map[chan string]struct{}
	events     []*cortexpb.SidecarEvent
	activeFile string
}

type sidecarManager struct {
	mu         sync.Mutex
	appDataDir string
	storePath  string
	logsDir    string
	items      map[string]*liveSidecar
	subs       map[chan struct{}]struct{}
}

func newSidecarManager(appDataDir string) *sidecarManager {
	m := &sidecarManager{
		appDataDir: appDataDir,
		storePath:  filepath.Join(appDataDir, "sidecars.json"),
		logsDir:    filepath.Join(appDataDir, "logs", "sidecars"),
		items:      make(map[string]*liveSidecar),
		subs:       make(map[chan struct{}]struct{}),
	}
	m.loadPersisted()
	return m
}

func (m *sidecarManager) loadPersisted() {
	if m.storePath == "" {
		return
	}
	raw, err := os.ReadFile(m.storePath)
	if err != nil {
		return
	}
	var recs []persistedSidecarRecord
	if json.Unmarshal(raw, &recs) != nil {
		return
	}
	for _, r := range recs {
		if r.ID == "" {
			continue
		}
		cfg := &cortexpb.SidecarConfig{
			DisplayName:   r.Display,
			Description:   r.Desc,
			Args:          append([]string(nil), r.Args...),
			Env:           r.Env,
			HasWebUi:      r.HasWebUI,
			RestartPolicy: r.RestartPol,
		}
		if r.Command != "" {
			cfg.Mode = &cortexpb.SidecarConfig_Command{Command: r.Command}
		} else if r.Builtin != "" {
			cfg.Mode = &cortexpb.SidecarConfig_Builtin{Builtin: r.Builtin}
		}
		en := r.Enabled
		m.items[r.ID] = &liveSidecar{
			id:         r.ID,
			cfg:        cfg,
			userCfg:    &cortexpb.SidecarUserConfig{Enabled: &en, ArgumentValues: r.ArgValues},
			pluginPath: r.PluginPath,
			isBundled:  r.IsBundled,
			status:     cortexpb.SidecarStatus_SIDECAR_STATUS_STOPPED,
			logSubs:    make(map[chan string]struct{}),
		}
	}
}

func (m *sidecarManager) savePersistedLocked() {
	if m.storePath == "" {
		return
	}
	_ = os.MkdirAll(filepath.Dir(m.storePath), 0o755)
	recs := make([]persistedSidecarRecord, 0, len(m.items))
	for _, sc := range m.items {
		r := persistedSidecarRecord{
			ID:         sc.id,
			Display:    sc.cfg.GetDisplayName(),
			Desc:       sc.cfg.GetDescription(),
			Args:       append([]string(nil), sc.cfg.GetArgs()...),
			Env:        sc.cfg.GetEnv(),
			HasWebUI:   sc.cfg.GetHasWebUi(),
			RestartPol: sc.cfg.GetRestartPolicy(),
			Command:    sc.cfg.GetCommand(),
			Builtin:    sc.cfg.GetBuiltin(),
			PluginPath: sc.pluginPath,
			IsBundled:  sc.isBundled,
		}
		if sc.userCfg != nil {
			r.Enabled = sc.userCfg.GetEnabled()
			r.ArgValues = sc.userCfg.GetArgumentValues()
		}
		recs = append(recs, r)
	}
	sort.Slice(recs, func(i, j int) bool { return recs[i].ID < recs[j].ID })
	if b, err := json.MarshalIndent(recs, "", "  "); err == nil {
		_ = os.WriteFile(m.storePath, b, 0o600)
	}
}

func (m *sidecarManager) subscribe() (<-chan struct{}, func()) {
	ch := make(chan struct{}, 8)
	m.mu.Lock()
	m.subs[ch] = struct{}{}
	m.mu.Unlock()
	return ch, func() {
		m.mu.Lock()
		delete(m.subs, ch)
		m.mu.Unlock()
	}
}

func (m *sidecarManager) notify() {
	m.mu.Lock()
	subs := make([]chan struct{}, 0, len(m.subs))
	for ch := range m.subs {
		subs = append(subs, ch)
	}
	m.mu.Unlock()
	for _, ch := range subs {
		select {
		case ch <- struct{}{}:
		default:
		}
	}
}

func (m *sidecarManager) Close() {
	if m == nil {
		return
	}
	m.mu.Lock()
	for _, sc := range m.items {
		m.stopSidecarLocked(sc)
	}
	m.mu.Unlock()
}

// syncFromPlugins scans installed plugins for manifest-declared `sidecars` definitions
// so plugin-bundled sidecars automatically appear in SubscribeToSidecars.
func (m *sidecarManager) syncFromPlugins(plugins []*lspb.Plugin) {
	if m == nil {
		return
	}
	type manifestSidecar struct {
		Command     string            `json:"command"`
		Args        []string          `json:"args"`
		Env         map[string]string `json:"env"`
		DisplayName string            `json:"displayName"`
		Description string            `json:"description"`
		HasWebUI    bool              `json:"hasWebUi"`
	}
	type manifestDoc struct {
		Sidecars map[string]manifestSidecar `json:"sidecars"`
	}

	changed := false
	m.mu.Lock()
	for _, p := range plugins {
		if p == nil || p.GetPath() == "" {
			continue
		}
		pDir := fileURIToPath(p.GetPath())
		if info, err := os.Stat(pDir); err == nil && !info.IsDir() {
			pDir = filepath.Dir(pDir)
		}
		for _, cand := range []string{
			filepath.Join(pDir, "plugin.json"),
			filepath.Join(pDir, ".claude-plugin", "plugin.json"),
			filepath.Join(pDir, "sidecars.json"),
		} {
			raw, err := os.ReadFile(cand)
			if err != nil {
				continue
			}
			var doc manifestDoc
			if json.Unmarshal(raw, &doc) != nil || len(doc.Sidecars) == 0 {
				continue
			}
			for sid, spec := range doc.Sidecars {
				fullID := sid
				if p.GetName() != "" && !strings.Contains(sid, "/") {
					fullID = p.GetName() + "/" + sid
				}
				if _, exists := m.items[fullID]; exists {
					continue
				}
				cfg := &cortexpb.SidecarConfig{
					DisplayName: spec.DisplayName,
					Description: spec.Description,
					Args:        append([]string(nil), spec.Args...),
					Env:         spec.Env,
					HasWebUi:    spec.HasWebUI,
				}
				if cfg.DisplayName == "" {
					cfg.DisplayName = sid
				}
				if spec.Command != "" {
					cfg.Mode = &cortexpb.SidecarConfig_Command{Command: spec.Command}
				}
				dis := false
				m.items[fullID] = &liveSidecar{
					id:         fullID,
					cfg:        cfg,
					userCfg:    &cortexpb.SidecarUserConfig{Enabled: &dis},
					pluginPath: pDir,
					isBundled:  true,
					status:     cortexpb.SidecarStatus_SIDECAR_STATUS_STOPPED,
					logSubs:    make(map[chan string]struct{}),
				}
				changed = true
			}
		}
	}
	m.mu.Unlock()
	if changed {
		m.notify()
	}
}

func (m *sidecarManager) snapshot() []*cortexpb.SidecarStatusInfo {
	m.mu.Lock()
	defer m.mu.Unlock()
	out := make([]*cortexpb.SidecarStatusInfo, 0, len(m.items))
	for _, sc := range m.items {
		info := &cortexpb.SidecarStatusInfo{
			SidecarId:   sc.id,
			Config:      proto.Clone(sc.cfg).(*cortexpb.SidecarConfig),
			Status:      sc.status,
			LastError:   sc.lastError,
			StartTimeMs: sc.startTimeMs,
			WebPort:     sc.webPort,
			BaseUrl:     sc.baseURL,
			ErrorSource: sc.errorSource,
			IsBundled:   sc.isBundled,
			PluginPath:  sc.pluginPath,
		}
		if sc.userCfg != nil {
			info.UserConfig = proto.Clone(sc.userCfg).(*cortexpb.SidecarUserConfig)
		}
		out = append(out, info)
	}
	sort.Slice(out, func(i, j int) bool { return out[i].SidecarId < out[j].SidecarId })
	return out
}

func resolveSidecarPlaceholders(s, pluginPath string, args map[string]string) string {
	out := strings.ReplaceAll(s, "${CLAUDE_PLUGIN_ROOT}", pluginPath)
	out = strings.ReplaceAll(out, "${PLUGIN_ROOT}", pluginPath)
	for k, v := range args {
		out = strings.ReplaceAll(out, "${"+k+"}", v)
		out = strings.ReplaceAll(out, "{{"+k+"}}", v)
	}
	return out
}

func (m *sidecarManager) resolveConfigLocked(sc *liveSidecar, overrideArgs map[string]string) *cortexpb.SidecarConfig {
	resolved := proto.Clone(sc.cfg).(*cortexpb.SidecarConfig)
	mergedArgs := make(map[string]string)
	for _, def := range sc.cfg.GetArguments() {
		if sa := def.GetStringArg(); sa != nil && sa.GetDefaultValue() != "" {
			mergedArgs[def.GetKey()] = sa.GetDefaultValue()
		}
	}
	if sc.userCfg != nil {
		for k, v := range sc.userCfg.GetArgumentValues() {
			mergedArgs[k] = v
		}
	}
	for k, v := range overrideArgs {
		mergedArgs[k] = v
	}

	if cmdStr := resolved.GetCommand(); cmdStr != "" {
		resolved.Mode = &cortexpb.SidecarConfig_Command{
			Command: resolveSidecarPlaceholders(cmdStr, sc.pluginPath, mergedArgs),
		}
	}
	for i, a := range resolved.Args {
		resolved.Args[i] = resolveSidecarPlaceholders(a, sc.pluginPath, mergedArgs)
	}
	if len(resolved.Env) > 0 {
		newEnv := make(map[string]string, len(resolved.Env))
		for k, v := range resolved.Env {
			newEnv[k] = resolveSidecarPlaceholders(v, sc.pluginPath, mergedArgs)
		}
		resolved.Env = newEnv
	}
	return resolved
}

func pickFreeLoopbackPort() int32 {
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		return 0
	}
	port := int32(ln.Addr().(*net.TCPAddr).Port)
	_ = ln.Close()
	return port
}

func (m *sidecarManager) appendLogLocked(sc *liveSidecar, line string, logFile *os.File) {
	sc.logLines = append(sc.logLines, line)
	if len(sc.logLines) > 2000 {
		sc.logLines = sc.logLines[len(sc.logLines)-2000:]
	}
	if logFile != nil {
		_, _ = logFile.WriteString(line + "\n")
	}
	for ch := range sc.logSubs {
		select {
		case ch <- line + "\n":
		default:
		}
	}
}

func (m *sidecarManager) stopSidecarLocked(sc *liveSidecar) {
	if sc.cancelFn != nil {
		sc.cancelFn()
		sc.cancelFn = nil
	}
	if sc.cmd != nil && sc.cmd.Process != nil {
		_ = sc.cmd.Process.Kill()
		sc.cmd = nil
	}
	sc.status = cortexpb.SidecarStatus_SIDECAR_STATUS_STOPPED
	sc.webPort = 0
	sc.baseURL = ""
}

func (m *sidecarManager) startSidecarLocked(sc *liveSidecar) error {
	m.stopSidecarLocked(sc)
	resolved := m.resolveConfigLocked(sc, nil)
	cmdBin := strings.TrimSpace(resolved.GetCommand())
	if cmdBin == "" {
		sc.status = cortexpb.SidecarStatus_SIDECAR_STATUS_ERRORED
		sc.lastError = "sidecar has no executable command"
		sc.errorSource = cortexpb.SidecarErrorSource_SIDECAR_ERROR_SOURCE_MANAGER
		sc.events = append(sc.events, &cortexpb.SidecarEvent{
			TimestampMs: time.Now().UnixMilli(),
			Error:       sc.lastError,
		})
		return errors.New(sc.lastError)
	}

	runCtx, cancel := context.WithCancel(context.Background())
	cmd := exec.CommandContext(runCtx, cmdBin, resolved.GetArgs()...)
	if sc.pluginPath != "" {
		cmd.Dir = sc.pluginPath
	}
	env := append([]string(nil), os.Environ()...)
	var webPort int32
	if resolved.GetHasWebUi() {
		webPort = pickFreeLoopbackPort()
		if webPort > 0 {
			env = append(env, "PORT="+strconv.Itoa(int(webPort)), "SIDECAR_PORT="+strconv.Itoa(int(webPort)))
		}
	}
	for k, v := range resolved.GetEnv() {
		env = append(env, k+"="+v)
	}
	cmd.Env = env

	stdout, err := cmd.StdoutPipe()
	if err != nil {
		cancel()
		return err
	}
	stderr, err := cmd.StderrPipe()
	if err != nil {
		cancel()
		return err
	}
	if err := cmd.Start(); err != nil {
		cancel()
		sc.status = cortexpb.SidecarStatus_SIDECAR_STATUS_ERRORED
		sc.lastError = err.Error()
		sc.errorSource = cortexpb.SidecarErrorSource_SIDECAR_ERROR_SOURCE_PROCESS
		sc.events = append(sc.events, &cortexpb.SidecarEvent{
			TimestampMs: time.Now().UnixMilli(),
			Error:       err.Error(),
		})
		return err
	}

	nowMs := time.Now().UnixMilli()
	sc.cancelFn = cancel
	sc.cmd = cmd
	sc.status = cortexpb.SidecarStatus_SIDECAR_STATUS_RUNNING
	sc.lastError = ""
	sc.errorSource = cortexpb.SidecarErrorSource_SIDECAR_ERROR_SOURCE_UNSPECIFIED
	sc.startTimeMs = nowMs
	sc.webPort = webPort
	if webPort > 0 {
		sc.baseURL = fmt.Sprintf("http://127.0.0.1:%d", webPort)
	}
	sc.events = append(sc.events, &cortexpb.SidecarEvent{
		TimestampMs:                 nowMs,
		CommandInvocationTimestampMs: nowMs,
	})
	if len(sc.events) > 200 {
		sc.events = sc.events[len(sc.events)-200:]
	}

	// Open persistent log file for this sidecar run.
	safeID := strings.NewReplacer("/", "_", "\\", "_", ":", "_").Replace(sc.id)
	dir := filepath.Join(m.logsDir, safeID)
	_ = os.MkdirAll(dir, 0o755)
	logFilename := fmt.Sprintf("sidecar-%s.log", time.Now().UTC().Format("20060102-150405"))
	sc.activeFile = logFilename
	logFile, _ := os.OpenFile(filepath.Join(dir, logFilename), os.O_CREATE|os.O_APPEND|os.O_WRONLY, 0o600)

	pipeReader := func(r io.Reader) {
		scanner := bufio.NewScanner(r)
		scanner.Buffer(make([]byte, 0, 16*1024), 512*1024)
		for scanner.Scan() {
			line := scanner.Text()
			m.mu.Lock()
			m.appendLogLocked(sc, line, logFile)
			m.mu.Unlock()
		}
	}
	go func() {
		var wg sync.WaitGroup
		wg.Add(2)
		go func() { defer wg.Done(); pipeReader(stdout) }()
		go func() { defer wg.Done(); pipeReader(stderr) }()
		waitErr := cmd.Wait()
		wg.Wait()
		if logFile != nil {
			_ = logFile.Close()
		}
		m.mu.Lock()
		if sc.cmd == cmd {
			sc.cmd = nil
			sc.cancelFn = nil
			if runCtx.Err() != nil {
				sc.status = cortexpb.SidecarStatus_SIDECAR_STATUS_STOPPED
			} else if waitErr != nil {
				sc.status = cortexpb.SidecarStatus_SIDECAR_STATUS_ERRORED
				sc.lastError = waitErr.Error()
				sc.errorSource = cortexpb.SidecarErrorSource_SIDECAR_ERROR_SOURCE_PROCESS
				sc.events = append(sc.events, &cortexpb.SidecarEvent{
					TimestampMs: time.Now().UnixMilli(),
					Error:       waitErr.Error(),
				})
			} else {
				sc.status = cortexpb.SidecarStatus_SIDECAR_STATUS_STOPPED
			}
		}
		m.mu.Unlock()
		m.notify()
	}()
	return nil
}

func (m *sidecarManager) manage(req *lspb.ManageSidecarRequest) error {
	id := strings.TrimSpace(req.GetSidecarId())
	if id == "" {
		return errors.New("sidecar_id is required")
	}
	m.mu.Lock()
	sc := m.items[id]

	switch req.GetAction() {
	case lspb.SidecarAction_SIDECAR_ACTION_CREATE:
		cfg := req.GetConfig()
		if cfg == nil {
			cfg = &cortexpb.SidecarConfig{DisplayName: id}
		}
		en := true
		sc = &liveSidecar{
			id:      id,
			cfg:     proto.Clone(cfg).(*cortexpb.SidecarConfig),
			userCfg: &cortexpb.SidecarUserConfig{Enabled: &en, ArgumentValues: req.GetArgumentValues()},
			status:  cortexpb.SidecarStatus_SIDECAR_STATUS_STOPPED,
			logSubs: make(map[chan string]struct{}),
		}
		m.items[id] = sc
		m.savePersistedLocked()
		_ = m.startSidecarLocked(sc)

	case lspb.SidecarAction_SIDECAR_ACTION_UPDATE:
		if sc == nil {
			en := false
			sc = &liveSidecar{
				id:      id,
				cfg:     &cortexpb.SidecarConfig{DisplayName: id},
				userCfg: &cortexpb.SidecarUserConfig{Enabled: &en},
				status:  cortexpb.SidecarStatus_SIDECAR_STATUS_STOPPED,
				logSubs: make(map[chan string]struct{}),
			}
			m.items[id] = sc
		}
		if req.GetConfig() != nil {
			sc.cfg = proto.Clone(req.GetConfig()).(*cortexpb.SidecarConfig)
		}
		if len(req.GetArgumentValues()) > 0 {
			if sc.userCfg == nil {
				sc.userCfg = &cortexpb.SidecarUserConfig{}
			}
			sc.userCfg.ArgumentValues = req.GetArgumentValues()
		}
		wasRunning := sc.status == cortexpb.SidecarStatus_SIDECAR_STATUS_RUNNING
		m.savePersistedLocked()
		if wasRunning {
			_ = m.startSidecarLocked(sc)
		}

	case lspb.SidecarAction_SIDECAR_ACTION_DELETE:
		if sc != nil {
			m.stopSidecarLocked(sc)
			delete(m.items, id)
			m.savePersistedLocked()
		}

	case lspb.SidecarAction_SIDECAR_ACTION_ENABLE:
		if sc == nil {
			m.mu.Unlock()
			return fmt.Errorf("sidecar %q not found", id)
		}
		en := true
		if sc.userCfg == nil {
			sc.userCfg = &cortexpb.SidecarUserConfig{}
		}
		sc.userCfg.Enabled = &en
		m.savePersistedLocked()
		_ = m.startSidecarLocked(sc)

	case lspb.SidecarAction_SIDECAR_ACTION_DISABLE:
		if sc != nil {
			en := false
			if sc.userCfg == nil {
				sc.userCfg = &cortexpb.SidecarUserConfig{}
			}
			sc.userCfg.Enabled = &en
			m.stopSidecarLocked(sc)
			m.savePersistedLocked()
		}

	case lspb.SidecarAction_SIDECAR_ACTION_RESTART, lspb.SidecarAction_SIDECAR_ACTION_RUN_NOW:
		if sc == nil {
			m.mu.Unlock()
			return fmt.Errorf("sidecar %q not found", id)
		}
		if err := m.startSidecarLocked(sc); err != nil {
			m.mu.Unlock()
			m.notify()
			return err
		}

	case lspb.SidecarAction_SIDECAR_ACTION_UPDATE_ARGS:
		if sc == nil {
			m.mu.Unlock()
			return fmt.Errorf("sidecar %q not found", id)
		}
		if sc.userCfg == nil {
			sc.userCfg = &cortexpb.SidecarUserConfig{}
		}
		sc.userCfg.ArgumentValues = req.GetArgumentValues()
		wasRunning := sc.status == cortexpb.SidecarStatus_SIDECAR_STATUS_RUNNING
		m.savePersistedLocked()
		if wasRunning {
			_ = m.startSidecarLocked(sc)
		}
	}

	m.mu.Unlock()
	m.notify()
	return nil
}

// ---- Sidecar RPC Handlers ----

func (s *Server) handleSubscribeToSidecars(ctx context.Context, w http.ResponseWriter, wp wireProtocol) {
	sw := startStream(w, wp)
	if s.rt == nil || s.rt.sidecars == nil {
		_ = sw.sendProto(&lspb.SubscribeToSidecarsResponse{})
		<-ctx.Done()
		sw.end()
		return
	}
	s.rt.sidecars.syncFromPlugins(s.discoverPlugins(ctx, nil))
	ch, unsub := s.rt.sidecars.subscribe()
	defer unsub()

	sendNow := func() error {
		return sw.sendProto(&lspb.SubscribeToSidecarsResponse{
			Sidecars: s.rt.sidecars.snapshot(),
		})
	}
	if err := sendNow(); err != nil {
		return
	}
	for {
		select {
		case <-ch:
			if err := sendNow(); err != nil {
				return
			}
		case <-ctx.Done():
			sw.end()
			return
		}
	}
}

func (s *Server) handleGetSidecars(ctx context.Context, w http.ResponseWriter, wp wireProtocol) {
	if s.rt == nil || s.rt.sidecars == nil {
		writeUnaryProto(w, wp, &lspb.SubscribeToSidecarsResponse{})
		return
	}
	s.rt.sidecars.syncFromPlugins(s.discoverPlugins(ctx, nil))
	writeUnaryProto(w, wp, &lspb.SubscribeToSidecarsResponse{
		Sidecars: s.rt.sidecars.snapshot(),
	})
}

func (s *Server) handleManageSidecar(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.ManageSidecarRequest, *lspb.ManageSidecarRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	if err := s.rt.sidecars.manage(creq.Msg); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, err))
		return
	}
	writeUnaryProto(w, wp, &lspb.ManageSidecarResponse{})
}

func (s *Server) handleResolveSidecarConfig(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.ResolveSidecarConfigRequest, *lspb.ResolveSidecarConfigRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	m := s.rt.sidecars
	m.mu.Lock()
	sc := m.items[req.GetSidecarId()]
	var resolved *cortexpb.SidecarConfig
	if sc != nil {
		resolved = m.resolveConfigLocked(sc, req.GetArgumentValues())
	}
	m.mu.Unlock()
	if resolved == nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, fmt.Errorf("sidecar %q not found", req.GetSidecarId())))
		return
	}
	writeUnaryProto(w, wp, &lspb.ResolveSidecarConfigResponse{ResolvedConfig: resolved})
}

func (s *Server) handleGetSidecarEvents(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetSidecarEventsRequest, *lspb.GetSidecarEventsRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	m := s.rt.sidecars
	m.mu.Lock()
	sc := m.items[creq.Msg.GetSidecarId()]
	var events []*cortexpb.SidecarEvent
	if sc != nil {
		events = make([]*cortexpb.SidecarEvent, len(sc.events))
		for i, ev := range sc.events {
			events[i] = proto.Clone(ev).(*cortexpb.SidecarEvent)
		}
	}
	m.mu.Unlock()
	writeUnaryProto(w, wp, &lspb.GetSidecarEventsResponse{Events: events})
}

func (s *Server) handleListSidecarLogFiles(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.ListSidecarLogFilesRequest, *lspb.ListSidecarLogFilesRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	safeID := strings.NewReplacer("/", "_", "\\", "_", ":", "_").Replace(creq.Msg.GetSidecarId())
	dir := filepath.Join(s.rt.sidecars.logsDir, safeID)
	entries, err := os.ReadDir(dir)
	var names []string
	if err == nil {
		for _, e := range entries {
			if !e.IsDir() && strings.HasSuffix(e.Name(), ".log") {
				names = append(names, e.Name())
			}
		}
		sort.Sort(sort.Reverse(sort.StringSlice(names)))
	}
	writeUnaryProto(w, wp, &lspb.ListSidecarLogFilesResponse{LogFilenames: names})
}

func (s *Server) handleGetSidecarLogs(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetSidecarLogsRequest, *lspb.GetSidecarLogsRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	sw := startStream(w, wp)
	tail := int(req.GetTailLines())
	if tail <= 0 {
		tail = 200
	}

	// If an explicit historical log file is requested, read & stream its tail and close.
	if fn := strings.TrimSpace(req.GetLogFilename()); fn != "" {
		safeID := strings.NewReplacer("/", "_", "\\", "_", ":", "_").Replace(req.GetSidecarId())
		p := filepath.Join(s.rt.sidecars.logsDir, safeID, filepath.Base(fn))
		if raw, rerr := os.ReadFile(p); rerr == nil {
			lines := strings.Split(strings.TrimRight(string(raw), "\n"), "\n")
			if len(lines) > tail {
				lines = lines[len(lines)-tail:]
			}
			_ = sw.sendProto(&lspb.GetSidecarLogsResponse{Logs: strings.Join(lines, "\n") + "\n"})
		}
		sw.end()
		return
	}

	m := s.rt.sidecars
	m.mu.Lock()
	sc := m.items[req.GetSidecarId()]
	if sc == nil {
		m.mu.Unlock()
		sw.end()
		return
	}
	initial := append([]string(nil), sc.logLines...)
	if len(initial) > tail {
		initial = initial[len(initial)-tail:]
	}
	logCh := make(chan string, 64)
	sc.logSubs[logCh] = struct{}{}
	m.mu.Unlock()

	defer func() {
		m.mu.Lock()
		delete(sc.logSubs, logCh)
		m.mu.Unlock()
	}()

	if len(initial) > 0 {
		if err := sw.sendProto(&lspb.GetSidecarLogsResponse{Logs: strings.Join(initial, "\n") + "\n"}); err != nil {
			return
		}
	}
	for {
		select {
		case chunk := <-logCh:
			if err := sw.sendProto(&lspb.GetSidecarLogsResponse{Logs: chunk}); err != nil {
				return
			}
		case <-ctx.Done():
			sw.end()
			return
		}
	}
}

// ---- Customization Editing & Custom Paths ----

func (s *Server) handleUpdateCustomization(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.UpdateCustomizationRequest, *lspb.UpdateCustomizationRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	op := req.GetOperation()
	targetPath := fileURIToPath(req.GetPath())

	switch c := req.Customization.(type) {
	case *lspb.UpdateCustomizationRequest_Plugin:
		pItem := c.Plugin
		key := pItem.GetName()
		if key == "" && targetPath != "" {
			key = filepath.Base(targetPath)
		}
		if op == lspb.CustomizationPathsOperation_CUSTOMIZATION_PATHS_OPERATION_REMOVE {
			if targetPath != "" {
				_ = os.RemoveAll(targetPath)
			}
			if key != "" {
				s.setPluginUserConfig(key, nil)
			}
		} else if key != "" {
			enabled := !pItem.GetDisabled()
			s.patchPluginUserConfig(key, func(uc *configpb.PluginUserConfig) {
				uc.Enabled = proto.Bool(enabled)
			})
		}
		s.notifyPluginsAndReloadMCP(ctx)

	case *lspb.UpdateCustomizationRequest_Agent:
		aItem := c.Agent
		if targetPath == "" && aItem.GetName() != "" {
			targetPath = filepath.Join(s.rt.resolvedConfigDir, "agents", aItem.GetName()+".json")
		}
		if targetPath != "" {
			if op == lspb.CustomizationPathsOperation_CUSTOMIZATION_PATHS_OPERATION_REMOVE {
				_ = os.Remove(targetPath)
			} else {
				_ = os.MkdirAll(filepath.Dir(targetPath), 0o755)
				raw, merr := pjsonMarshal.Marshal(aItem)
				if merr == nil {
					_ = os.WriteFile(targetPath, raw, 0o644)
				}
			}
		}
		s.rt.plugins.notifyPluginsChanged()

	default:
		if op == lspb.CustomizationPathsOperation_CUSTOMIZATION_PATHS_OPERATION_REMOVE && targetPath != "" {
			_ = os.Remove(targetPath)
		}
	}

	writeUnaryProto(w, wp, &lspb.UpdateCustomizationResponse{})
}

func (s *Server) customizationPathsFileFor(typ commonpb.RefreshCustomizationType, isGlobal bool) string {
	scope := "workspace"
	if isGlobal {
		scope = "global"
	}
	typeName := strings.ToLower(strings.TrimPrefix(typ.String(), "REFRESH_CUSTOMIZATION_TYPE_"))
	if typeName == "" || typeName == "unspecified" {
		typeName = "all"
	}
	return filepath.Join(s.rt.resolvedAppDataDir, "customization_paths", scope+"_"+typeName+".json")
}

func readCustomizationPathsFile(p string) []string {
	raw, err := os.ReadFile(p)
	if err != nil {
		return nil
	}
	var paths []string
	if json.Unmarshal(raw, &paths) == nil {
		return paths
	}
	// Fallback: newline-separated text file.
	for _, line := range strings.Split(string(raw), "\n") {
		if t := strings.TrimSpace(line); t != "" && !strings.HasPrefix(t, "#") {
			paths = append(paths, t)
		}
	}
	return paths
}

func (s *Server) handleListCustomizationPathsByFile(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.ListCustomizationPathsByFileRequest, *lspb.ListCustomizationPathsByFileRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	p := s.customizationPathsFileFor(req.GetType(), req.GetIsGlobal())
	paths := readCustomizationPathsFile(p)
	res := map[string]*lspb.CustomizationPathsList{
		p: {Paths: paths},
	}
	writeUnaryProto(w, wp, &lspb.ListCustomizationPathsByFileResponse{
		PathsFiles: res,
	})
}

func (s *Server) handleUpdateCustomizationPathsFile(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.UpdateCustomizationPathsFileRequest, *lspb.UpdateCustomizationPathsFileRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	p := fileURIToPath(req.GetFilePath())
	if p == "" {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, errors.New("file_path is required")))
		return
	}
	current := readCustomizationPathsFile(p)
	var updated []string
	switch req.GetOperation() {
	case lspb.CustomizationPathsOperation_CUSTOMIZATION_PATHS_OPERATION_ADD:
		updated = append(updated, current...)
		for _, addP := range req.GetPaths() {
			if addP != "" && !slices.Contains(updated, addP) {
				updated = append(updated, addP)
			}
		}
	case lspb.CustomizationPathsOperation_CUSTOMIZATION_PATHS_OPERATION_REMOVE:
		for _, cur := range current {
			if !slices.Contains(req.GetPaths(), cur) {
				updated = append(updated, cur)
			}
		}
	default: // SET
		updated = append([]string(nil), req.GetPaths()...)
	}

	if err := os.MkdirAll(filepath.Dir(p), 0o755); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
		return
	}
	b, _ := json.MarshalIndent(updated, "", "  ")
	if err := os.WriteFile(p, b, 0o600); err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, err))
		return
	}
	writeUnaryProto(w, wp, &lspb.UpdateCustomizationPathsFileResponse{})
}

// ---- Command Plugin Resolution & Build With Google Plugins ----

func extractCommandExecutable(commandLine string) string {
	fields := strings.Fields(commandLine)
	for _, f := range fields {
		// Skip leading env assignments (FOO=bar) and wrappers (sudo, env, npx).
		if strings.Contains(f, "=") && !strings.HasPrefix(f, "-") && !strings.HasPrefix(f, "/") {
			continue
		}
		lower := strings.ToLower(filepath.Base(f))
		if lower == "sudo" || lower == "env" || lower == "command" || lower == "nohup" {
			continue
		}
		lower = strings.TrimSuffix(lower, ".exe")
		lower = strings.TrimSuffix(lower, ".cmd")
		lower = strings.TrimSuffix(lower, ".bat")
		return lower
	}
	return ""
}

func (s *Server) handleResolveCommandPlugin(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.ResolveCommandPluginRequest, *lspb.ResolveCommandPluginRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	exe := extractCommandExecutable(creq.Msg.GetCommandLine())
	if exe == "" {
		writeUnaryProto(w, wp, &lspb.ResolveCommandPluginResponse{})
		return
	}

	plugins := s.discoverPlugins(ctx, nil)
	for _, p := range plugins {
		if p == nil {
			continue
		}
		pName := strings.ToLower(p.GetName())
		matched := pName == exe || strings.TrimSuffix(pName, "-cli") == exe || strings.TrimSuffix(pName, "-plugin") == exe
		if !matched && p.GetPath() != "" {
			pDir := fileURIToPath(p.GetPath())
			if info, serr := os.Stat(pDir); serr == nil && !info.IsDir() {
				pDir = filepath.Dir(pDir)
			}
			// Check plugin bin/ folder for matching executable name.
			for _, ext := range []string{"", ".exe", ".cmd", ".sh", ".js", ".py"} {
				if _, serr := os.Stat(filepath.Join(pDir, "bin", exe+ext)); serr == nil {
					matched = true
					break
				}
			}
		}
		if matched {
			disp := p.GetDisplayName()
			if disp == "" {
				disp = p.GetName()
			}
			writeUnaryProto(w, wp, &lspb.ResolveCommandPluginResponse{
				Plugin: &commonpb.PluginRef{
					Name:        p.GetName(),
					DisplayName: disp,
					Logo:        p.GetLogo(),
				},
			})
			return
		}
	}
	writeUnaryProto(w, wp, &lspb.ResolveCommandPluginResponse{})
}

func (s *Server) handleGetBuildWithGooglePlugins(ctx context.Context, w http.ResponseWriter, wp wireProtocol) {
	if s.codeAssistClient != nil {
		if resp, err := s.codeAssistClient.GetBuildWithGooglePlugins(ctx, nil); err == nil && resp != nil && len(resp.GetPlugins()) > 0 {
			writeUnaryProto(w, wp, resp)
			return
		}
	}
	// Fallback: synthesize BuildWithGooglePlugin entries from the official marketplace catalog.
	var out []*jetskipb.BuildWithGooglePlugin
	if sr, err := s.searchMarketplaceInternal(ctx, &lspb.SearchMarketplaceRequest{}); err == nil && sr != nil {
		for _, item := range sr.GetCustomizations() {
			if item == nil {
				continue
			}
			if !strings.Contains(strings.ToLower(item.GetMarketplace()), "official") &&
				!strings.Contains(strings.ToLower(item.GetId()), "official") {
				continue
			}
			out = append(out, &jetskipb.BuildWithGooglePlugin{
				CatalogId:  item.GetId(),
				Visibility: jetskipb.BuildWithGooglePlugin_PUBLIC,
				Plugin: &jetskipb.AgentPlugin{
					Name:        item.GetDisplayName(),
					Uid:         item.GetId(),
					Description: item.GetDescription(),
					Link:        item.GetHomepage(),
					LogoUri:     item.GetLogo(),
				},
			})
		}
	}
	writeUnaryProto(w, wp, &lspb.GetBuildWithGooglePluginsResponse{Plugins: out})
}

func (s *Server) handleDownloadBuildWithGooglePlugin(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.DownloadBuildWithGooglePluginRequest, *lspb.DownloadBuildWithGooglePluginRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	pluginID := strings.TrimSpace(creq.Msg.GetPluginId())
	if pluginID == "" {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, errors.New("plugin_id is required")))
		return
	}

	entry, err := s.lookupMarketplaceEntry(ctx, pluginID)
	if err != nil || entry == nil {
		// Try matching by official plugin prefix or short name.
		if sr, serr := s.searchMarketplaceInternal(ctx, &lspb.SearchMarketplaceRequest{
			Query: pluginID,
		}); serr == nil && sr != nil {
			for _, it := range sr.GetCustomizations() {
				if it.GetId() == pluginID || strings.EqualFold(it.GetDisplayName(), pluginID) || strings.HasSuffix(it.GetId(), "/"+pluginID) {
					entry = it
					break
				}
			}
		}
	}
	if entry == nil {
		writeUnaryProto(w, wp, &lspb.DownloadBuildWithGooglePluginResponse{
			Success: false,
			Message: fmt.Sprintf("Build with Google plugin %q not found in catalog", pluginID),
		})
		return
	}

	destPath, _, instErr := s.installMarketplaceEntry(ctx, entry, "", true)
	if instErr != nil {
		writeUnaryProto(w, wp, &lspb.DownloadBuildWithGooglePluginResponse{
			Success: false,
			Message: instErr.Error(),
		})
		return
	}
	s.notifyPluginsAndReloadMCP(ctx)
	writeUnaryProto(w, wp, &lspb.DownloadBuildWithGooglePluginResponse{
		Success: true,
		Message: fmt.Sprintf("Installed %s to %s", entry.GetDisplayName(), destPath),
	})
}

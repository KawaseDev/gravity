package language_server

import (
	"bytes"
	"context"
	"errors"
	"fmt"
	"net/http"
	"os"
	"os/exec"
	"runtime"
	"sort"
	"strings"
	"sync"
	"time"

	"connectrpc.com/connect"
	"github.com/google/uuid"
	"google.golang.org/protobuf/types/known/timestamppb"

	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
)

const maxTerminalScrollbackBytes = 512 * 1024 // 512 KiB ring scrollback per terminal

type termEvent struct {
	output   []byte
	exitCode *int32
	title    string
	cwd      string
}

type terminalSession struct {
	id             string
	conversationID string
	projectID      string
	workspaceURI   string
	splitGroupID   string
	createdAt      time.Time
	proc           ptyProcess

	mu           sync.Mutex
	title        string
	cwd          string
	scrollback   []byte
	exited       bool
	exitCode     int32
	inputStreams map[string]int64 // input_stream_id -> acked_offset
	subs         map[chan termEvent]struct{}
	done         chan struct{}
}

type terminalManager struct {
	mu       sync.RWMutex
	sessions map[string]*terminalSession
}

func newTerminalManager() *terminalManager {
	return &terminalManager{
		sessions: make(map[string]*terminalSession),
	}
}

func (m *terminalManager) Close() {
	if m == nil {
		return
	}
	m.mu.Lock()
	list := make([]*terminalSession, 0, len(m.sessions))
	for _, s := range m.sessions {
		list = append(list, s)
	}
	m.sessions = make(map[string]*terminalSession)
	m.mu.Unlock()
	for _, s := range list {
		s.close()
	}
}

func (s *terminalSession) info() *lspb.TerminalInfo {
	s.mu.Lock()
	defer s.mu.Unlock()
	return &lspb.TerminalInfo{
		TerminalId:     s.id,
		Pid:            int32(s.proc.PID()),
		Title:          s.title,
		ConversationId: s.conversationID,
		ProjectId:      s.projectID,
		Cwd:            s.cwd,
		SplitGroupId:   s.splitGroupID,
		WorkspaceUri:   s.workspaceURI,
		CreatedAt:      timestamppb.New(s.createdAt),
	}
}

func (s *terminalSession) publish(ev termEvent) {
	s.mu.Lock()
	if len(ev.output) > 0 {
		s.scrollback = append(s.scrollback, ev.output...)
		if len(s.scrollback) > maxTerminalScrollbackBytes {
			s.scrollback = append([]byte(nil), s.scrollback[len(s.scrollback)-maxTerminalScrollbackBytes:]...)
		}
		// Extract OSC 0 / OSC 2 terminal title updates if present.
		if t := parseOSCTitle(ev.output); t != "" && t != s.title {
			s.title = t
			ev.title = t
		}
	}
	for ch := range s.subs {
		select {
		case ch <- ev:
		default:
		}
	}
	s.mu.Unlock()
}

func (s *terminalSession) subscribe() (scrollback []byte, exited bool, exitCode int32, title string, ch chan termEvent, unsub func()) {
	ch = make(chan termEvent, 128)
	s.mu.Lock()
	if len(s.scrollback) > 0 {
		scrollback = append([]byte(nil), s.scrollback...)
	}
	exited = s.exited
	exitCode = s.exitCode
	title = s.title
	if !exited {
		s.subs[ch] = struct{}{}
	}
	s.mu.Unlock()
	return scrollback, exited, exitCode, title, ch, func() {
		s.mu.Lock()
		delete(s.subs, ch)
		s.mu.Unlock()
	}
}

func (s *terminalSession) startLoops() {
	go func() {
		buf := make([]byte, 8192)
		for {
			n, err := s.proc.Read(buf)
			if n > 0 {
				chunk := append([]byte(nil), buf[:n]...)
				s.publish(termEvent{output: chunk})
			}
			if err != nil {
				break
			}
		}
	}()
	go func() {
		code, _ := s.proc.Wait()
		ec := int32(code)
		s.mu.Lock()
		s.exited = true
		s.exitCode = ec
		for ch := range s.subs {
			select {
			case ch <- termEvent{exitCode: &ec}:
			default:
			}
		}
		s.subs = make(map[chan termEvent]struct{})
		s.mu.Unlock()
		close(s.done)
	}()
}

func (s *terminalSession) close() {
	_ = s.proc.Close()
}

func parseOSCTitle(data []byte) string {
	// Look for ESC ] 0 ; <title> BEL or ESC ] 2 ; <title> BEL
	for _, prefix := range [][]byte{{0x1b, ']', '0', ';'}, {0x1b, ']', '2', ';'}} {
		if idx := bytes.Index(data, prefix); idx >= 0 {
			rest := data[idx+len(prefix):]
			end := bytes.IndexByte(rest, 0x07)
			if end < 0 {
				end = bytes.Index(rest, []byte{0x1b, '\\'})
			}
			if end > 0 && end < 128 {
				return strings.TrimSpace(string(rest[:end]))
			}
		}
	}
	return ""
}

func (s *Server) ensureTerminalManager() *terminalManager {
	if s == nil || s.rt == nil {
		return nil
	}
	s.rt.mu.Lock()
	defer s.rt.mu.Unlock()
	if s.rt.terminals == nil {
		s.rt.terminals = newTerminalManager()
	}
	return s.rt.terminals
}

func (s *Server) handleCreateTerminal(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.CreateTerminalRequest, *lspb.CreateTerminalRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	tm := s.ensureTerminalManager()

	cwd := fileURIToPath(req.GetWorkspaceUri())
	if cwd == "" && req.GetConversationId() != "" && s.rt != nil && s.rt.cascade != nil {
		if conv, ok := s.rt.cascade.GetConversation(req.GetConversationId()); ok && len(conv.WorkspacePaths) > 0 {
			cwd = conv.WorkspacePaths[0]
		}
	}
	if cwd == "" && s.rt != nil {
		cwd = s.rt.opts.DefaultWorkDir
	}
	if cwd == "" {
		cwd, _ = os.UserHomeDir()
	}

	splitGroupID := ""
	if splitFrom := strings.TrimSpace(req.GetSplitFromTerminalId()); splitFrom != "" {
		tm.mu.RLock()
		if src, ok := tm.sessions[splitFrom]; ok {
			splitGroupID = src.splitGroupID
			if cwd == "" {
				cwd = src.cwd
			}
		}
		tm.mu.RUnlock()
	}
	if splitGroupID == "" {
		splitGroupID = uuid.NewString()
	}

	proc, err := spawnInteractivePTY(cwd, 120, 30)
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInternal, fmt.Errorf("create terminal: %w", err)))
		return
	}

	wsURI := req.GetWorkspaceUri()
	if wsURI == "" && cwd != "" {
		wsURI = pathToFileURI(cwd)
	}
	sess := &terminalSession{
		id:             uuid.NewString(),
		conversationID: req.GetConversationId(),
		projectID:      req.GetProjectId(),
		workspaceURI:   wsURI,
		splitGroupID:   splitGroupID,
		createdAt:      time.Now().UTC(),
		proc:           proc,
		title:          proc.Title(),
		cwd:            cwd,
		inputStreams:   make(map[string]int64),
		subs:           make(map[chan termEvent]struct{}),
		done:           make(chan struct{}),
	}
	tm.mu.Lock()
	tm.sessions[sess.id] = sess
	tm.mu.Unlock()
	sess.startLoops()

	writeUnaryProto(w, wp, &lspb.CreateTerminalResponse{Terminal: sess.info()})
}

func (s *Server) handleListTerminals(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.ListTerminalsRequest, *lspb.ListTerminalsRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	tm := s.ensureTerminalManager()

	filterConv := strings.TrimSpace(req.GetConversationId())
	filterProj := strings.TrimSpace(req.GetProjectId())
	filterWS := strings.TrimSpace(req.GetWorkspaceUri())

	tm.mu.RLock()
	var list []*lspb.TerminalInfo
	for _, sess := range tm.sessions {
		if filterConv != "" && sess.conversationID != filterConv {
			continue
		}
		if filterProj != "" && sess.projectID != filterProj {
			continue
		}
		if filterWS != "" && !strings.EqualFold(sess.workspaceURI, filterWS) {
			continue
		}
		list = append(list, sess.info())
	}
	tm.mu.RUnlock()
	sort.Slice(list, func(i, j int) bool {
		return list[i].GetCreatedAt().AsTime().Before(list[j].GetCreatedAt().AsTime())
	})
	writeUnaryProto(w, wp, &lspb.ListTerminalsResponse{Terminals: list})
}

func (s *Server) handleSendTerminalInput(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.SendTerminalInputRequest, *lspb.SendTerminalInputRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	tm := s.ensureTerminalManager()

	tm.mu.RLock()
	sess, ok := tm.sessions[req.GetTerminalId()]
	tm.mu.RUnlock()
	if !ok {
		writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, fmt.Errorf("terminal %q not found", req.GetTerminalId())))
		return
	}

	var ackedOffset int64
	switch act := req.GetAction().(type) {
	case *lspb.SendTerminalInputRequest_Resize:
		if act.Resize != nil {
			_ = sess.proc.Resize(int(act.Resize.GetCols()), int(act.Resize.GetRows()))
		}
	case *lspb.SendTerminalInputRequest_Input:
		data := act.Input
		streamID := req.GetInputStreamId()
		offset := req.GetInputOffset()
		sess.mu.Lock()
		if streamID != "" {
			cur := sess.inputStreams[streamID]
			if offset < cur {
				// Skip already-acked prefix on retry.
				skip := cur - offset
				if skip >= int64(len(data)) {
					ackedOffset = cur
					sess.mu.Unlock()
					writeUnaryProto(w, wp, &lspb.SendTerminalInputResponse{AckedOffset: ackedOffset})
					return
				}
				data = data[skip:]
				offset = cur
			}
		}
		sess.mu.Unlock()

		if len(data) > 0 {
			if _, err := sess.proc.Write(data); err != nil {
				writeUnaryError(w, wp, connect.NewError(connect.CodeFailedPrecondition, err))
				return
			}
		}
		ackedOffset = offset + int64(len(data))
		if streamID != "" {
			sess.mu.Lock()
			if ackedOffset > sess.inputStreams[streamID] {
				sess.inputStreams[streamID] = ackedOffset
			}
			ackedOffset = sess.inputStreams[streamID]
			sess.mu.Unlock()
		}
	}
	writeUnaryProto(w, wp, &lspb.SendTerminalInputResponse{AckedOffset: ackedOffset})
}

func (s *Server) handleStreamTerminalOutput(w http.ResponseWriter, r *http.Request, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.StreamTerminalOutputRequest, *lspb.StreamTerminalOutputRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	termID := creq.Msg.GetTerminalId()
	tm := s.ensureTerminalManager()
	tm.mu.RLock()
	sess, ok := tm.sessions[termID]
	tm.mu.RUnlock()
	if !ok {
		writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, fmt.Errorf("terminal %q not found", termID)))
		return
	}

	sw := startStream(w, wp)
	scrollback, exited, exitCode, title, ch, unsub := sess.subscribe()
	defer unsub()

	if title != "" {
		_ = sw.sendProto(&lspb.StreamTerminalOutputResponse{
			Event: &lspb.StreamTerminalOutputResponse_Title{Title: title},
		})
	}
	if len(scrollback) > 0 {
		if err := sw.sendProto(&lspb.StreamTerminalOutputResponse{
			IsScrollback: true,
			Event:        &lspb.StreamTerminalOutputResponse_Output{Output: scrollback},
		}); err != nil {
			return
		}
	}
	if exited {
		_ = sw.sendProto(&lspb.StreamTerminalOutputResponse{
			Event: &lspb.StreamTerminalOutputResponse_ExitCode{ExitCode: exitCode},
		})
		sw.end()
		return
	}

	for {
		select {
		case <-r.Context().Done():
			sw.end()
			return
		case ev := <-ch:
			if len(ev.output) > 0 {
				if err := sw.sendProto(&lspb.StreamTerminalOutputResponse{
					Event: &lspb.StreamTerminalOutputResponse_Output{Output: ev.output},
				}); err != nil {
					return
				}
			}
			if ev.title != "" {
				if err := sw.sendProto(&lspb.StreamTerminalOutputResponse{
					Event: &lspb.StreamTerminalOutputResponse_Title{Title: ev.title},
				}); err != nil {
					return
				}
			}
			if ev.cwd != "" {
				if err := sw.sendProto(&lspb.StreamTerminalOutputResponse{
					Event: &lspb.StreamTerminalOutputResponse_Cwd{Cwd: ev.cwd},
				}); err != nil {
					return
				}
			}
			if ev.exitCode != nil {
				_ = sw.sendProto(&lspb.StreamTerminalOutputResponse{
					Event: &lspb.StreamTerminalOutputResponse_ExitCode{ExitCode: *ev.exitCode},
				})
				sw.end()
				return
			}
		case <-sess.done:
			sess.mu.Lock()
			ec := sess.exitCode
			sess.mu.Unlock()
			_ = sw.sendProto(&lspb.StreamTerminalOutputResponse{
				Event: &lspb.StreamTerminalOutputResponse_ExitCode{ExitCode: ec},
			})
			sw.end()
			return
		}
	}
}

func (s *Server) handleCloseTerminal(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.CloseTerminalRequest, *lspb.CloseTerminalRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	termID := creq.Msg.GetTerminalId()
	tm := s.ensureTerminalManager()
	tm.mu.Lock()
	sess, ok := tm.sessions[termID]
	if ok {
		delete(tm.sessions, termID)
	}
	tm.mu.Unlock()
	if ok && sess != nil {
		sess.close()
	}
	writeUnaryProto(w, wp, &lspb.CloseTerminalResponse{})
}

func (s *Server) handleRunCommandRPC(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.RunCommandRequest, *lspb.RunCommandRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	cmdName := strings.TrimSpace(req.GetCommand())
	if cmdName == "" {
		writeUnaryError(w, wp, connect.NewError(connect.CodeInvalidArgument, errors.New("command is required")))
		return
	}
	timeout := time.Duration(req.GetTimeoutMs()) * time.Millisecond
	if timeout <= 0 {
		timeout = 60 * time.Second
	}
	cctx, cancel := context.WithTimeout(ctx, timeout)
	defer cancel()

	cmd := exec.CommandContext(cctx, cmdName, req.GetArgs()...)
	if cwd := strings.TrimSpace(req.GetCwd()); cwd != "" {
		cmd.Dir = cwd
	} else if s.rt != nil && s.rt.opts.DefaultWorkDir != "" {
		cmd.Dir = s.rt.opts.DefaultWorkDir
	}
	var stdout, stderr bytes.Buffer
	cmd.Stdout = &stdout
	cmd.Stderr = &stderr
	runErr := cmd.Run()

	exitCode := int32(0)
	timedOut := errors.Is(cctx.Err(), context.DeadlineExceeded)
	if runErr != nil {
		var ee *exec.ExitError
		if errors.As(runErr, &ee) {
			exitCode = int32(ee.ExitCode())
		} else if timedOut {
			exitCode = -1
		} else {
			exitCode = 1
			if stderr.Len() == 0 {
				stderr.WriteString(runErr.Error())
			}
		}
	}
	writeUnaryProto(w, wp, &lspb.RunCommandResponse{
		Stdout:   stdout.String(),
		Stderr:   stderr.String(),
		ExitCode: exitCode,
		TimedOut: timedOut,
	})
}

func (s *Server) handleValidateTerminalSetupScript(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.ValidateTerminalSetupScriptRequest, *lspb.ValidateTerminalSetupScriptRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	script := strings.TrimSpace(req.GetSetupCommand())
	if script == "" {
		writeUnaryProto(w, wp, &lspb.ValidateTerminalSetupScriptResponse{ExitCode: 0})
		return
	}
	cctx, cancel := context.WithTimeout(ctx, 30*time.Second)
	defer cancel()

	var cmd *exec.Cmd
	if runtime.GOOS == "windows" {
		cmd = exec.CommandContext(cctx, "powershell.exe", "-NoProfile", "-NonInteractive", "-Command", script)
	} else {
		cmd = exec.CommandContext(cctx, "/bin/sh", "-c", script)
	}
	if cwd := strings.TrimSpace(req.GetCwd()); cwd != "" {
		cmd.Dir = cwd
	} else if s.rt != nil && s.rt.opts.DefaultWorkDir != "" {
		cmd.Dir = s.rt.opts.DefaultWorkDir
	}
	out, runErr := cmd.CombinedOutput()
	exitCode := int32(0)
	if runErr != nil {
		var ee *exec.ExitError
		if errors.As(runErr, &ee) {
			exitCode = int32(ee.ExitCode())
		} else {
			exitCode = 1
		}
	}
	writeUnaryProto(w, wp, &lspb.ValidateTerminalSetupScriptResponse{
		ExitCode: exitCode,
		Output:   out,
	})
}

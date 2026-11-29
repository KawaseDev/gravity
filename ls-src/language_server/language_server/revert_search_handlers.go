package language_server

import (
	"context"
	"net/http"
	"path/filepath"

	"connectrpc.com/connect"

	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
)

func (s *Server) handleGetRevertPreview(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetRevertPreviewRequest, *lspb.GetRevertPreviewRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	previews, err := s.rt.cascade.GetRevertPreview(req.GetCascadeId(), int(req.GetStepIndex()))
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, err))
		return
	}
	writeUnaryProto(w, wp, &lspb.GetRevertPreviewResponse{
		CodeEditPreviews: previews,
	})
}

func (s *Server) handleRevertToCascadeStep(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.RevertToCascadeStepRequest, *lspb.RevertToCascadeStepRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	meta, err := s.rt.cascade.RevertToCascadeStepEx(
		req.GetCascadeId(),
		int(req.GetStepIndex()),
		req.GetConversationOnly(),
	)
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, err))
		return
	}
	writeUnaryProto(w, wp, &lspb.RevertToCascadeStepResponse{
		Metadata: meta,
	})
}

func (s *Server) handleUpdateConversationAnnotations(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.UpdateConversationAnnotationsRequest, *lspb.UpdateConversationAnnotationsRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	seen := make(map[string]bool)
	var ids []string
	if id := req.GetCascadeId(); id != "" {
		seen[id] = true
		ids = append(ids, id)
	}
	for _, id := range req.GetCascadeIds() {
		if id != "" && !seen[id] {
			seen[id] = true
			ids = append(ids, id)
		}
	}
	merge := req.GetMergeAnnotations()
	if ann := req.GetAnnotations(); ann != nil {
		for _, id := range ids {
			s.rt.cascade.ApplyConversationAnnotations(id, ann, merge)
		}
	}
	writeUnaryProto(w, wp, &lspb.UpdateConversationAnnotationsResponse{})
}

func (s *Server) handleSearchConversations(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.SearchConversationsRequest, *lspb.SearchConversationsRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	results := s.rt.cascade.SearchConversations(req.GetQuery(), int(req.GetLimit()), req.GetFilters())
	writeUnaryProto(w, wp, &lspb.SearchConversationsResponse{
		Results: results,
	})
}

func (s *Server) handleForkConversation(ctx context.Context, w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.ForkConversationRequest, *lspb.ForkConversationRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	targetURIs := append([]string(nil), req.GetSourceWorkspaceUris()...)
	var warnings []string

	if req.GetTargetForkWorkspace() == lspb.ForkTarget_FORK_TARGET_NEW_WORKTREE {
		src, ok := s.rt.cascade.GetConversation(req.GetSourceCascadeId())
		repoURI := ""
		if len(targetURIs) > 0 {
			repoURI = targetURIs[0]
		} else if ok && len(src.WorkspaceURIs) > 0 {
			repoURI = src.WorkspaceURIs[0]
		}
		if repoURI != "" {
			wtURI, _, wtErr := s.createGitWorktree(ctx, repoURI, "", "")
			if wtErr == nil && wtURI != "" {
				targetURIs = []string{wtURI}
			} else if wtErr != nil {
				warnings = append(warnings, "worktree creation failed, forked in current workspace: "+wtErr.Error())
			}
		}
	}

	forked, cutIdx, err := s.rt.cascade.ForkConversation(
		req.GetSourceCascadeId(),
		int(req.GetForkAtStepIndex()),
		targetURIs,
		"",
		"",
	)
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, err))
		return
	}

	wsURI := ""
	wsName := ""
	if len(forked.WorkspaceURIs) > 0 {
		wsURI = forked.WorkspaceURIs[0]
	}
	if len(forked.WorkspacePaths) > 0 {
		wsName = filepath.Base(forked.WorkspacePaths[0])
	}
	writeUnaryProto(w, wp, &lspb.ForkConversationResponse{
		NewCascadeId:      forked.ID,
		NewWorkspaceUri:   wsURI,
		NewWorkspaceName:  wsName,
		ForkedAtStepIndex: int32(cutIdx),
		NewProjectId:      forked.ProjectID,
		NewEnvironmentId:  forked.EnvironmentID,
		Warnings:          warnings,
	})
}

func (s *Server) handleConvertTrajectoryToMarkdown(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.ConvertTrajectoryToMarkdownRequest, *lspb.ConvertTrajectoryToMarkdownRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	cid := req.GetConversationId()
	if cid == "" && req.GetTrajectory() != nil {
		cid = req.GetTrajectory().GetCascadeId()
	}
	md, err := s.rt.cascade.ConvertTrajectoryToMarkdown(cid)
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, err))
		return
	}
	writeUnaryProto(w, wp, &lspb.ConvertTrajectoryToMarkdownResponse{
		Markdown: md,
	})
}

func (s *Server) handleJetboxWriteSummary(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.JetboxWriteSummaryRequest, *lspb.JetboxWriteSummaryRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	s.rt.cascade.UpsertSummaryFromExternal(creq.Msg.GetCascadeId(), creq.Msg.GetSummary())
	writeUnaryProto(w, wp, &lspb.JetboxWriteSummaryResponse{})
}

func (s *Server) handleJetboxDeleteSummary(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.JetboxDeleteSummaryRequest, *lspb.JetboxDeleteSummaryRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	if id := creq.Msg.GetCascadeId(); id != "" {
		s.rt.cascade.DeleteCascadeTrajectory(id)
	}
	writeUnaryProto(w, wp, &lspb.JetboxDeleteSummaryResponse{})
}

func (s *Server) handleGetTrajectoryFileDiffs(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetTrajectoryFileDiffsRequest, *lspb.GetTrajectoryFileDiffsRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	diffs, unavail := s.rt.cascade.GetTrajectoryFileDiffs(creq.Msg.GetConversationId(), creq.Msg.GetFileUris())
	writeUnaryProto(w, wp, &lspb.GetTrajectoryFileDiffsResponse{
		Diffs:           diffs,
		UnavailableUris: unavail,
	})
}

func (s *Server) handleGetTurnDiff(w http.ResponseWriter, rawBody []byte, wp wireProtocol) {
	creq, err := unmarshalProtoReq[lspb.GetTurnDiffRequest, *lspb.GetTurnDiffRequest](rawBody, wp)
	if err != nil {
		writeUnaryError(w, wp, err)
		return
	}
	req := creq.Msg
	resp, err := s.rt.cascade.GetTurnDiff(
		req.GetConversationId(),
		req.GetStepIndex(),
		req.GetStatsOnly(),
		req.GetFileUris(),
	)
	if err != nil {
		writeUnaryError(w, wp, connect.NewError(connect.CodeNotFound, err))
		return
	}
	writeUnaryProto(w, wp, resp)
}

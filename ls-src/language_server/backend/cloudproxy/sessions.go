package cloudproxy

import (
	"fmt"

	rapv1mainpb "lsrestored/gen/google/gca/aicode/v1main_remote_agent_proxy_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
)

// orig: google3/third_party/jetski/language_server/backend/cloudproxy/cloudproxy.buildWatchAgentTopic @0x1435b77a0 pclntab_size=2304 conf=high
func buildWatchAgentTopic(
	agentID, sessionID string,
	topic lspb.WatchAgentRemoteSessionTopic,
) (*rapv1mainpb.WatchTopic, error) {
	switch topic {
	case lspb.WatchAgentRemoteSessionTopic_WATCH_AGENT_REMOTE_SESSION_TOPIC_UNSPECIFIED:
		if sessionID != "" {
			return &rapv1mainpb.WatchTopic{
				Target: &rapv1mainpb.WatchTopic_AgentRemoteSessionMessages_{
					AgentRemoteSessionMessages: &rapv1mainpb.WatchTopic_AgentRemoteSessionMessages{
						AgentId:   agentID,
						SessionId: sessionID,
					},
				},
			}, nil
		}
		return &rapv1mainpb.WatchTopic{
			Target: &rapv1mainpb.WatchTopic_AgentRemoteSessions_{
				AgentRemoteSessions: &rapv1mainpb.WatchTopic_AgentRemoteSessions{
					AgentId: agentID,
				},
			},
		}, nil

	case lspb.WatchAgentRemoteSessionTopic_WATCH_AGENT_REMOTE_SESSION_TOPIC_SESSIONS:
		if sessionID != "" {
			return nil, fmt.Errorf("%w: session_id must be empty for SESSIONS topic", ErrInvalidArgument)
		}
		return &rapv1mainpb.WatchTopic{
			Target: &rapv1mainpb.WatchTopic_AgentRemoteSessions_{
				AgentRemoteSessions: &rapv1mainpb.WatchTopic_AgentRemoteSessions{
					AgentId: agentID,
				},
			},
		}, nil

	case lspb.WatchAgentRemoteSessionTopic_WATCH_AGENT_REMOTE_SESSION_TOPIC_SESSION_MESSAGES:
		if sessionID == "" {
			return nil, fmt.Errorf("%w: session_id is required for SESSION_MESSAGES topic", ErrInvalidArgument)
		}
		return &rapv1mainpb.WatchTopic{
			Target: &rapv1mainpb.WatchTopic_AgentRemoteSessionMessages_{
				AgentRemoteSessionMessages: &rapv1mainpb.WatchTopic_AgentRemoteSessionMessages{
					AgentId:   agentID,
					SessionId: sessionID,
				},
			},
		}, nil

	case lspb.WatchAgentRemoteSessionTopic_WATCH_AGENT_REMOTE_SESSION_TOPIC_COORDINATION:
		if sessionID != "" {
			return nil, fmt.Errorf("%w: session_id must be empty for COORDINATION topic", ErrInvalidArgument)
		}
		return &rapv1mainpb.WatchTopic{
			Target: &rapv1mainpb.WatchTopic_AgentCoordination_{
				AgentCoordination: &rapv1mainpb.WatchTopic_AgentCoordination{
					AgentId: agentID,
				},
			},
		}, nil

	case lspb.WatchAgentRemoteSessionTopic_WATCH_AGENT_REMOTE_SESSION_TOPIC_CONVERSATIONS:
		if sessionID != "" {
			return nil, fmt.Errorf("%w: session_id must be empty for CONVERSATIONS topic", ErrInvalidArgument)
		}
		return &rapv1mainpb.WatchTopic{
			Target: &rapv1mainpb.WatchTopic_AgentConversations_{
				AgentConversations: &rapv1mainpb.WatchTopic_AgentConversations{
					AgentId: agentID,
				},
			},
		}, nil

	default:
		return nil, fmt.Errorf("%w: unknown watch topic %v", ErrInvalidArgument, topic)
	}
}

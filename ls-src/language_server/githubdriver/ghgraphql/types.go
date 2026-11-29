package ghgraphql

import (
	"fmt"
	"net/url"
	"regexp"
	"strings"
	"unicode/utf8"
)

// orig: google3/third_party/jetski/language_server/githubdriver/ghgraphql/ghgraphql.init @0x14389f920 pclntab_size=96 conf=high
// Package initializer compiling the GitHub owner/repo identifier pattern (types.go:21).
var identifierPattern = regexp.MustCompile(`^[A-Za-z0-9._-]{1,100}$`)

// PullRequestRef identifies a GitHub pull request on a specific host.
type PullRequestRef struct {
	Host   string
	Owner  string
	Repo   string
	Number int32
}

// orig: google3/third_party/jetski/language_server/githubdriver/ghgraphql/ghgraphql.PullRequestRef.CanonicalKey @0x1438a2700 pclntab_size=416 conf=high
// orig: google3/third_party/jetski/language_server/githubdriver/ghgraphql/ghgraphql.(*PullRequestRef).CanonicalKey @0x1438a2fe0 pclntab_size=288 conf=high
// Note: (*PullRequestRef).CanonicalKey @0x1438a2fe0 is the compiler-generated pointer-receiver wrapper.
func (r PullRequestRef) CanonicalKey() PullRequestRef {
	return PullRequestRef{
		Host:   NormalizeHost(r.Host),
		Owner:  strings.ToLower(strings.TrimSpace(r.Owner)),
		Repo:   strings.ToLower(strings.TrimSpace(r.Repo)),
		Number: r.Number,
	}
}

// PullRequestState mirrors language_server_pb.GitHubPullRequestState values 0..4.
type PullRequestState int

// Enum integer values verified from mapGraphQLPullRequestState and
// language_server.gitHubPullRequestStatusProto; exact Go constant identifiers are
// inferred from language_server_go_proto.GitHubPullRequestState.
const (
	PullRequestStateUnspecified PullRequestState = iota // 0
	PullRequestStateOpen                                // 1
	PullRequestStateDraft                               // 2
	PullRequestStateMerged                              // 3
	PullRequestStateClosed                              // 4
)

// ErrorCode mirrors language_server_pb.GitHubPullRequestErrorCode values 0..7.
type ErrorCode int

// Enum integer values verified from ghgraphql error constructors, githubdriver, and
// language_server.gitHubPullRequestErrorProto; exact Go constant identifiers are
// inferred from language_server_go_proto.GitHubPullRequestErrorCode.
const (
	ErrorCodeUnspecified      ErrorCode = iota // 0
	ErrorCodeNotSignedIn                       // 1
	ErrorCodeCorpAuthRequired                  // 2
	ErrorCodeNotFound                          // 3
	ErrorCodeRateLimited                       // 4
	ErrorCodeHostNotAllowed                    // 5
	ErrorCodeUnsupported                       // 6
	ErrorCodeFailed                            // 7
)

// AuthRemedy mirrors language_server_pb.GitHubAuthRemedy values 0..4.
type AuthRemedy int

// Enum integer values verified from githubdriver and
// language_server.gitHubPullRequestErrorProto; exact Go constant identifiers are
// inferred from language_server_go_proto.GitHubAuthRemedy.
const (
	AuthRemedyUnspecified         AuthRemedy = iota // 0
	AuthRemedyRunGHAuthLogin                        // 1
	AuthRemedyFixGHToken                            // 2
	AuthRemedyConnectGitHubPlugin                   // 3
	AuthRemedyGrantAppRepoAccess                    // 4
)

// PullRequestError describes a structured failure fetching a pull request or batch.
type PullRequestError struct {
	Code               ErrorCode
	Message            string
	RetryAfterSeconds  int32
	Remedy             AuthRemedy
	ActionURL          string
	RepositoryNotFound bool
}

// orig: google3/third_party/jetski/language_server/githubdriver/ghgraphql/ghgraphql.(*PullRequestError).Error @0x1438a28a0 pclntab_size=32 conf=high
func (e *PullRequestError) Error() string {
	if e == nil {
		return ""
	}
	return e.Message
}

// PullRequestStatus holds fetched metadata or an error for a single PullRequestRef.
type PullRequestStatus struct {
	Ref         PullRequestRef
	URL         string
	Title       string
	State       PullRequestState
	AuthorLogin string
	HeadRefName string
	BaseRefName string
	Body        string
	Error       *PullRequestError
}

// orig: google3/third_party/jetski/language_server/githubdriver/ghgraphql/ghgraphql.NormalizeHost @0x1438a28c0 pclntab_size=64 conf=high
func NormalizeHost(host string) string {
	return strings.ToLower(strings.TrimSpace(host))
}

// orig: google3/third_party/jetski/language_server/githubdriver/ghgraphql/ghgraphql.IsValidIdentifier @0x1438a2900 pclntab_size=192 conf=high
func IsValidIdentifier(s string) bool {
	if !identifierPattern.MatchString(s) {
		return false
	}
	if s == "." || strings.Contains(s, "..") {
		return false
	}
	return true
}

// orig: google3/third_party/jetski/language_server/githubdriver/ghgraphql/ghgraphql.CanonicalPullRequestURL @0x1438a29c0 pclntab_size=480 conf=high
func CanonicalPullRequestURL(ref PullRequestRef) string {
	return fmt.Sprintf(
		"https://%s/%s/%s/pull/%d",
		NormalizeHost(ref.Host),
		url.PathEscape(ref.Owner),
		url.PathEscape(ref.Repo),
		ref.Number,
	)
}

// orig: google3/third_party/jetski/language_server/githubdriver/ghgraphql/ghgraphql.SanitizePullRequestURL @0x1438a2ba0 pclntab_size=384 conf=high
func SanitizePullRequestURL(rawURL string, ref PullRequestRef) string {
	u, err := url.Parse(strings.TrimSpace(rawURL))
	if err != nil || u.Scheme != "https" || NormalizeHost(u.Hostname()) != NormalizeHost(ref.Host) || u.User != nil {
		return CanonicalPullRequestURL(ref)
	}
	return u.String()
}

// orig: google3/third_party/jetski/language_server/githubdriver/ghgraphql/ghgraphql.TruncateBody @0x1438a2d20 pclntab_size=416 conf=high
func TruncateBody(body string, maxRunes int) string {
	cleaned := strings.ReplaceAll(strings.TrimSpace(body), "\r\n", "\n")
	if maxRunes <= 0 || cleaned == "" {
		return ""
	}
	if utf8.RuneCountInString(cleaned) <= maxRunes {
		return cleaned
	}
	runes := []rune(cleaned)
	if maxRunes <= 3 {
		return string(runes[:maxRunes])
	}
	return string(runes[:maxRunes-3]) + "..."
}

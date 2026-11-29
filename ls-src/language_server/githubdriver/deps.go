// Package githubdriver restores google3/third_party/jetski/language_server/githubdriver/githubdriver
// from language-server.exe.
//
// It manages allowlisted GitHub host configurations ("github.com", "depot.code.corp.goog"),
// credential resolution with singleflight + TTL caching (env vars and sanitized `gh auth token`
// CLI fallback), rejected-auth and rate-limit backoff tracking, and batched GraphQL pull request
// fetching with per-fingerprint PR status caching.
package githubdriver

import (
	"context"
	"net/http"
	"os"
	"os/exec"
	"strings"
	"time"

	"lsrestored/language_server/githubdriver/ghgraphql"
)

// Direct type aliases & wrappers to lsrestored/language_server/githubdriver/ghgraphql.
type (
	PullRequestState   = ghgraphql.PullRequestState
	ErrorCode          = ghgraphql.ErrorCode
	AuthRemedy         = ghgraphql.AuthRemedy
	PullRequestRef     = ghgraphql.PullRequestRef
	PullRequestError   = ghgraphql.PullRequestError
	PullRequestStatus  = ghgraphql.PullRequestStatus
	RequestPayload     = ghgraphql.RequestPayload
	graphQLPostRequest = ghgraphql.PostOptions
)

const (
	PullRequestStateUnspecified = ghgraphql.PullRequestStateUnspecified
	PullRequestStateOpen        = ghgraphql.PullRequestStateOpen
	PullRequestStateDraft       = ghgraphql.PullRequestStateDraft
	PullRequestStateMerged      = ghgraphql.PullRequestStateMerged
	PullRequestStateClosed      = ghgraphql.PullRequestStateClosed

	ErrorCodeUnspecified      = ghgraphql.ErrorCodeUnspecified
	ErrorCodeNotSignedIn      = ghgraphql.ErrorCodeNotSignedIn
	ErrorCodeCorpAuthRequired = ghgraphql.ErrorCodeCorpAuthRequired
	ErrorCodeNotFound         = ghgraphql.ErrorCodeNotFound
	ErrorCodeRateLimited      = ghgraphql.ErrorCodeRateLimited
	ErrorCodeHostNotAllowed   = ghgraphql.ErrorCodeHostNotAllowed
	ErrorCodeUnsupported      = ghgraphql.ErrorCodeUnsupported
	ErrorCodeFailed           = ghgraphql.ErrorCodeFailed

	AuthRemedyUnspecified         = ghgraphql.AuthRemedyUnspecified
	AuthRemedyRunGHAuthLogin      = ghgraphql.AuthRemedyRunGHAuthLogin
	AuthRemedyFixGHToken          = ghgraphql.AuthRemedyFixGHToken
	AuthRemedyConnectGitHubPlugin = ghgraphql.AuthRemedyConnectGitHubPlugin
	AuthRemedyGrantAppRepoAccess  = ghgraphql.AuthRemedyGrantAppRepoAccess

	ghgraphqlMaxResponseBytes = 4 * 1024 * 1024
)

func ghgraphqlNormalizeHost(host string) string { return ghgraphql.NormalizeHost(host) }
func ghgraphqlIsValidIdentifier(s string) bool  { return ghgraphql.IsValidIdentifier(s) }

func ghgraphqlBuildPullRequestBatchQuery(refs []PullRequestRef) ([]byte, error) {
	return ghgraphql.BuildPullRequestBatchQuery(refs)
}

func ghgraphqlParsePullRequestBatchResponse(host string, refs []PullRequestRef, body []byte) ([]PullRequestStatus, *PullRequestError) {
	return ghgraphql.ParsePullRequestBatchResponse(host, refs, body)
}

func ghgraphqlPostGraphQL(ctx context.Context, req graphQLPostRequest, payload []byte) (int, http.Header, []byte, error) {
	return ghgraphql.PostGraphQL(ctx, req, payload)
}

func ghgraphqlIsHTTPForbiddenRateLimited(header http.Header, body []byte) bool {
	return ghgraphql.IsHTTPForbiddenRateLimited(header, body)
}

func ghgraphqlParseRateLimitWait(header http.Header, now time.Time) time.Duration {
	return ghgraphql.ParseRateLimitWait(header, now)
}

// --- Stand-ins for OUT-of-scope utility packages shellenv and jexec ---

func shellenvLookPathWithLoginFallback(name string, lookPath func(string) (string, error)) (path string, loginPATH string, ok bool) {
	if lookPath == nil {
		lookPath = exec.LookPath
	}
	p, err := lookPath(name)
	if err != nil {
		return "", "", false
	}
	return p, "", true
}

func shellenvEnvWithLoginPATH(env []string, loginPATH string) []string {
	if loginPATH == "" {
		return env
	}
	out := make([]string, 0, len(env)+1)
	replaced := false
	for _, entry := range env {
		if idx := strings.IndexByte(entry, '='); idx > 0 && strings.EqualFold(entry[:idx], "PATH") {
			if !replaced {
				out = append(out, entry[:idx+1]+loginPATH)
				replaced = true
			}
			continue
		}
		out = append(out, entry)
	}
	if !replaced {
		out = append(out, "PATH="+loginPATH)
	}
	return out
}

type jexecCmd struct {
	*exec.Cmd
	host bool
}

func (c *jexecCmd) Run() error {
	return c.Cmd.Run()
}

var jexecCommandHost = func(ctx context.Context, name string, args ...string) *jexecCmd {
	return &jexecCmd{
		Cmd:  exec.CommandContext(ctx, name, args...),
		host: true,
	}
}

var osEnviron = os.Environ

package ghgraphql

import (
	"encoding/json"
	"fmt"
	"strings"
)

const maxPullRequestBodyRunes = 500

// RequestPayload is the JSON request body posted to a GitHub GraphQL endpoint.
type RequestPayload struct {
	Query     string         `json:"query"`
	Variables map[string]any `json:"variables"`
}

type graphQLPRBatchResponse struct {
	Data   map[string]*graphQLPRRepositoryEnvelope `json:"data"`
	Errors []graphQLErrorItem                      `json:"errors"`
}

type graphQLPRRepositoryEnvelope struct {
	PullRequest *graphQLPullRequestNode `json:"pullRequest"`
}

type graphQLPullRequestNode struct {
	Title       string `json:"title"`
	URL         string `json:"url"`
	State       string `json:"state"`
	IsDraft     bool   `json:"isDraft"`
	HeadRefName string `json:"headRefName"`
	BaseRefName string `json:"baseRefName"`
	Body        string `json:"body"`
	Author      *struct {
		Login string `json:"login"`
	} `json:"author"`
}

type graphQLErrorItem struct {
	Type    string `json:"type"`
	Message string `json:"message"`
	Path    []any  `json:"path"`
}

// orig: google3/third_party/jetski/language_server/githubdriver/ghgraphql/ghgraphql.BuildPullRequestBatchQuery @0x14389f980 pclntab_size=1856 conf=high
func BuildPullRequestBatchQuery(refs []PullRequestRef) ([]byte, error) {
	var varDecls strings.Builder
	var selections strings.Builder
	variables := make(map[string]any, len(refs)*3)

	for i, ref := range refs {
		if i > 0 {
			varDecls.WriteString(", ")
		}
		fmt.Fprintf(&varDecls, "$owner%d: String!, $repo%d: String!, $number%d: Int!", i, i, i)
		fmt.Fprintf(
			&selections,
			"  pr%d: repository(owner: $owner%d, name: $repo%d) { pullRequest(number: $number%d) { title url state isDraft headRefName baseRefName body author { login } } }\n",
			i, i, i, i,
		)
		variables[fmt.Sprintf("owner%d", i)] = ref.Owner
		variables[fmt.Sprintf("repo%d", i)] = ref.Repo
		variables[fmt.Sprintf("number%d", i)] = ref.Number
	}

	query := fmt.Sprintf("query(%s) {\n%s}", varDecls.String(), selections.String())
	return json.Marshal(RequestPayload{
		Query:     query,
		Variables: variables,
	})
}

// orig: google3/third_party/jetski/language_server/githubdriver/ghgraphql/ghgraphql.ParsePullRequestBatchResponse @0x1438a00c0 pclntab_size=3456 conf=high
func ParsePullRequestBatchResponse(host string, refs []PullRequestRef, body []byte) ([]PullRequestStatus, *PullRequestError) {
	var resp graphQLPRBatchResponse
	if err := json.Unmarshal(body, &resp); err != nil {
		return nil, &PullRequestError{
			Code:    ErrorCodeFailed,
			Message: fmt.Sprintf("Invalid GraphQL response from %s.", host),
		}
	}

	if len(resp.Data) == 0 {
		if isGraphQLRateLimited(resp.Errors) {
			return nil, &PullRequestError{
				Code:    ErrorCodeRateLimited,
				Message: fmt.Sprintf("GitHub API rate limit exceeded on %s.", host),
			}
		}
		return nil, &PullRequestError{
			Code:    ErrorCodeFailed,
			Message: fmt.Sprintf("GitHub GraphQL query failed on %s.", host),
		}
	}

	errorsByAlias, globalErrors := indexGraphQLErrorsByAlias(resp.Errors)
	statuses := make([]PullRequestStatus, len(refs))

	for i, ref := range refs {
		alias := fmt.Sprintf("pr%d", i)
		env, hasAlias := resp.Data[alias]
		if env != nil && env.PullRequest != nil {
			statuses[i] = nodeToPullRequestStatus(ref, env.PullRequest)
			continue
		}

		aliasErrs := errorsByAlias[alias]
		if len(aliasErrs) == 0 {
			aliasErrs = globalErrors
		}

		var prErr *PullRequestError
		if hasAlias || len(aliasErrs) > 0 {
			prErr = classifyAliasGraphQLError(host, aliasErrs)
		} else {
			prErr = &PullRequestError{
				Code:    ErrorCodeFailed,
				Message: fmt.Sprintf("GitHub GraphQL query failed on %s.", host),
			}
		}

		statuses[i] = PullRequestStatus{
			Ref:   ref,
			Error: prErr,
		}
	}

	return statuses, nil
}

// orig: google3/third_party/jetski/language_server/githubdriver/ghgraphql/ghgraphql.nodeToPullRequestStatus @0x1438a0e40 pclntab_size=896 conf=high
func nodeToPullRequestStatus(ref PullRequestRef, node *graphQLPullRequestNode) PullRequestStatus {
	var authorLogin string
	if node.Author != nil {
		authorLogin = strings.TrimSpace(node.Author.Login)
	}
	return PullRequestStatus{
		Ref:         ref,
		URL:         SanitizePullRequestURL(node.URL, ref),
		Title:       strings.TrimSpace(node.Title),
		State:       mapGraphQLPullRequestState(node.State, node.IsDraft),
		AuthorLogin: authorLogin,
		HeadRefName: strings.TrimSpace(node.HeadRefName),
		BaseRefName: strings.TrimSpace(node.BaseRefName),
		Body:        TruncateBody(node.Body, maxPullRequestBodyRunes),
	}
}

// orig: google3/third_party/jetski/language_server/githubdriver/ghgraphql/ghgraphql.mapGraphQLPullRequestState @0x1438a11c0 pclntab_size=192 conf=high
func mapGraphQLPullRequestState(state string, isDraft bool) PullRequestState {
	switch strings.ToUpper(strings.TrimSpace(state)) {
	case "OPEN":
		if isDraft {
			return PullRequestStateDraft
		}
		return PullRequestStateOpen
	case "CLOSED":
		return PullRequestStateClosed
	case "MERGED":
		return PullRequestStateMerged
	default:
		return PullRequestStateUnspecified
	}
}

// Inlined into ParsePullRequestBatchResponse; exact function name recovered from pclntab
// (google3/third_party/jetski/language_server/githubdriver/ghgraphql/ghgraphql.indexGraphQLErrorsByAlias).
func indexGraphQLErrorsByAlias(errs []graphQLErrorItem) (map[string][]graphQLErrorItem, []graphQLErrorItem) {
	byAlias := make(map[string][]graphQLErrorItem)
	var global []graphQLErrorItem
	for _, item := range errs {
		if len(item.Path) == 0 {
			global = append(global, item)
			continue
		}
		alias, ok := item.Path[0].(string)
		if !ok || alias == "" {
			global = append(global, item)
			continue
		}
		byAlias[alias] = append(byAlias[alias], item)
	}
	return byAlias, global
}

// orig: google3/third_party/jetski/language_server/githubdriver/ghgraphql/ghgraphql.isGraphQLRateLimited @0x1438a1280 pclntab_size=288 conf=high
func isGraphQLRateLimited(errs []graphQLErrorItem) bool {
	for _, item := range errs {
		if strings.EqualFold(item.Type, "RATE_LIMITED") {
			return true
		}
		lower := strings.ToLower(item.Message)
		if strings.Contains(lower, "rate limit") || strings.Contains(lower, "abuse detection") {
			return true
		}
	}
	return false
}

// orig: google3/third_party/jetski/language_server/githubdriver/ghgraphql/ghgraphql.classifyAliasGraphQLError @0x1438a13a0 pclntab_size=1024 conf=high
func classifyAliasGraphQLError(host string, errs []graphQLErrorItem) *PullRequestError {
	if isGraphQLRateLimited(errs) {
		return &PullRequestError{
			Code:    ErrorCodeRateLimited,
			Message: fmt.Sprintf("GitHub API rate limit exceeded on %s.", host),
		}
	}

	for _, item := range errs {
		switch strings.ToUpper(strings.TrimSpace(item.Type)) {
		case "FORBIDDEN", "INSUFFICIENT_SCOPES":
			return &PullRequestError{
				Code:    ErrorCodeFailed,
				Message: fmt.Sprintf("GitHub token lacks permission to read this repository on %s.", host),
			}
		case "NOT_FOUND":
			return &PullRequestError{
				Code:               ErrorCodeNotFound,
				Message:            "Pull request not found or not accessible.",
				RepositoryNotFound: len(item.Path) == 1,
			}
		}
	}

	if len(errs) > 0 {
		return &PullRequestError{
			Code:    ErrorCodeFailed,
			Message: fmt.Sprintf("GitHub GraphQL query failed on %s.", host),
		}
	}
	return &PullRequestError{
		Code:    ErrorCodeNotFound,
		Message: "Pull request not found or not accessible.",
	}
}

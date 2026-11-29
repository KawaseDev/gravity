package ghgraphql

import (
	"encoding/json"
	"strings"
	"testing"
)

func TestBuildPullRequestBatchQuery(t *testing.T) {
	refs := []PullRequestRef{
		{Host: "github.com", Owner: "octocat", Repo: "hello-world", Number: 10},
		{Host: "github.com", Owner: "google", Repo: "go", Number: 99},
	}

	raw, err := BuildPullRequestBatchQuery(refs)
	if err != nil {
		t.Fatalf("BuildPullRequestBatchQuery error: %v", err)
	}

	var payload RequestPayload
	if err := json.Unmarshal(raw, &payload); err != nil {
		t.Fatalf("unmarshal payload: %v", err)
	}

	wantQuery := "query($owner0: String!, $repo0: String!, $number0: Int!, $owner1: String!, $repo1: String!, $number1: Int!) {\n" +
		"  pr0: repository(owner: $owner0, name: $repo0) { pullRequest(number: $number0) { title url state isDraft headRefName baseRefName body author { login } } }\n" +
		"  pr1: repository(owner: $owner1, name: $repo1) { pullRequest(number: $number1) { title url state isDraft headRefName baseRefName body author { login } } }\n" +
		"}"
	if payload.Query != wantQuery {
		t.Fatalf("Query mismatch:\ngot:\n%s\nwant:\n%s", payload.Query, wantQuery)
	}

	if len(payload.Variables) != 6 {
		t.Fatalf("len(Variables) = %d, want 6", len(payload.Variables))
	}
	if payload.Variables["owner0"] != "octocat" || payload.Variables["repo0"] != "hello-world" || payload.Variables["number0"] != float64(10) {
		t.Errorf("unexpected vars for pr0: %+v", payload.Variables)
	}
	if payload.Variables["owner1"] != "google" || payload.Variables["repo1"] != "go" || payload.Variables["number1"] != float64(99) {
		t.Errorf("unexpected vars for pr1: %+v", payload.Variables)
	}
}

func TestParsePullRequestBatchResponse_BatchLevelErrors(t *testing.T) {
	refs := []PullRequestRef{{Host: "github.com", Owner: "octocat", Repo: "hello", Number: 1}}

	t.Run("invalid JSON", func(t *testing.T) {
		statuses, prErr := ParsePullRequestBatchResponse("github.com", refs, []byte("{not-json"))
		if statuses != nil || prErr == nil {
			t.Fatalf("got (%v, %v), want (nil, err)", statuses, prErr)
		}
		if prErr.Code != ErrorCodeFailed || prErr.Message != "Invalid GraphQL response from github.com." {
			t.Fatalf("unexpected err: %+v", prErr)
		}
	})

	t.Run("empty data rate limited by type", func(t *testing.T) {
		body := []byte(`{"errors":[{"type":"RATE_LIMITED","message":"slow down"}]}`)
		_, prErr := ParsePullRequestBatchResponse("github.com", refs, body)
		if prErr == nil || prErr.Code != ErrorCodeRateLimited || prErr.Message != "GitHub API rate limit exceeded on github.com." {
			t.Fatalf("unexpected err: %+v", prErr)
		}
	})

	t.Run("empty data rate limited by message", func(t *testing.T) {
		body := []byte(`{"data":{},"errors":[{"type":"OTHER","message":"You triggered an ABUSE DETECTION mechanism"}]}`)
		_, prErr := ParsePullRequestBatchResponse("github.com", refs, body)
		if prErr == nil || prErr.Code != ErrorCodeRateLimited {
			t.Fatalf("unexpected err: %+v", prErr)
		}
	})

	t.Run("empty data generic failure", func(t *testing.T) {
		body := []byte(`{"errors":[{"type":"INTERNAL","message":"boom"}]}`)
		_, prErr := ParsePullRequestBatchResponse("github.com", refs, body)
		if prErr == nil || prErr.Code != ErrorCodeFailed || prErr.Message != "GitHub GraphQL query failed on github.com." {
			t.Fatalf("unexpected err: %+v", prErr)
		}
	})
}

func TestParsePullRequestBatchResponse_SuccessAndStates(t *testing.T) {
	refs := []PullRequestRef{
		{Host: "github.com", Owner: "org", Repo: "r", Number: 1},
		{Host: "github.com", Owner: "org", Repo: "r", Number: 2},
		{Host: "github.com", Owner: "org", Repo: "r", Number: 3},
		{Host: "github.com", Owner: "org", Repo: "r", Number: 4},
		{Host: "github.com", Owner: "org", Repo: "r", Number: 5},
	}

	longBody := strings.Repeat("x", 600)
	respJSON := `{
		"data": {
			"pr0": {"pullRequest": {"title": "  Open PR ", "url": "https://github.com/org/r/pull/1", "state": "open", "isDraft": false, "headRefName": " feat ", "baseRefName": " main ", "body": "` + longBody + `", "author": {"login": " alice "}}},
			"pr1": {"pullRequest": {"title": "Draft PR", "url": "https://evil.example/org/r/pull/2", "state": "OPEN", "isDraft": true, "headRefName": "wip", "baseRefName": "main", "body": "a\r\nb", "author": null}},
			"pr2": {"pullRequest": {"title": "Merged PR", "url": "https://github.com/org/r/pull/3", "state": "MERGED", "isDraft": false}},
			"pr3": {"pullRequest": {"title": "Closed PR", "url": "https://github.com/org/r/pull/4", "state": "CLOSED", "isDraft": false}},
			"pr4": {"pullRequest": {"title": "Unknown PR", "url": "https://github.com/org/r/pull/5", "state": "WEIRD", "isDraft": false}}
		}
	}`

	statuses, prErr := ParsePullRequestBatchResponse("github.com", refs, []byte(respJSON))
	if prErr != nil {
		t.Fatalf("unexpected batch err: %+v", prErr)
	}
	if len(statuses) != 5 {
		t.Fatalf("len(statuses) = %d, want 5", len(statuses))
	}

	if statuses[0].State != PullRequestStateOpen || statuses[0].Title != "Open PR" || statuses[0].AuthorLogin != "alice" ||
		statuses[0].HeadRefName != "feat" || statuses[0].BaseRefName != "main" || len(statuses[0].Body) != 500 || !strings.HasSuffix(statuses[0].Body, "...") {
		t.Errorf("unexpected status[0]: %+v", statuses[0])
	}
	if statuses[1].State != PullRequestStateDraft || statuses[1].AuthorLogin != "" || statuses[1].Body != "a\nb" ||
		statuses[1].URL != "https://github.com/org/r/pull/2" {
		t.Errorf("unexpected status[1]: %+v", statuses[1])
	}
	if statuses[2].State != PullRequestStateMerged {
		t.Errorf("status[2].State = %v, want Merged", statuses[2].State)
	}
	if statuses[3].State != PullRequestStateClosed {
		t.Errorf("status[3].State = %v, want Closed", statuses[3].State)
	}
	if statuses[4].State != PullRequestStateUnspecified {
		t.Errorf("status[4].State = %v, want Unspecified", statuses[4].State)
	}
}

func TestParsePullRequestBatchResponse_PerAliasErrors(t *testing.T) {
	refs := []PullRequestRef{
		{Host: "github.com", Owner: "org", Repo: "missing-repo", Number: 1},
		{Host: "github.com", Owner: "org", Repo: "repo", Number: 2},
		{Host: "github.com", Owner: "org", Repo: "forbidden", Number: 3},
		{Host: "github.com", Owner: "org", Repo: "scopes", Number: 4},
		{Host: "github.com", Owner: "org", Repo: "ratelimited", Number: 5},
		{Host: "github.com", Owner: "org", Repo: "null-no-err", Number: 6},
		{Host: "github.com", Owner: "org", Repo: "omitted-no-err", Number: 7},
		{Host: "github.com", Owner: "org", Repo: "unknown-err", Number: 8},
	}

	respJSON := `{
		"data": {
			"pr0": null,
			"pr1": {"pullRequest": null},
			"pr2": null,
			"pr3": null,
			"pr4": null,
			"pr5": {"pullRequest": null},
			"pr7": null
		},
		"errors": [
			{"type": "NOT_FOUND", "message": "Could not resolve to a Repository", "path": ["pr0"]},
			{"type": "NOT_FOUND", "message": "Could not resolve to a PullRequest", "path": ["pr1", "pullRequest"]},
			{"type": "FORBIDDEN", "message": "forbidden", "path": ["pr2"]},
			{"type": "INSUFFICIENT_SCOPES", "message": "missing repo scope", "path": ["pr3"]},
			{"type": "OTHER", "message": "API rate limit exceeded", "path": ["pr4"]},
			{"type": "INTERNAL", "message": "something failed", "path": ["pr7"]}
		]
	}`

	statuses, prErr := ParsePullRequestBatchResponse("github.com", refs, []byte(respJSON))
	if prErr != nil {
		t.Fatalf("unexpected batch err: %+v", prErr)
	}

	// pr0: NOT_FOUND with path len 1 -> RepositoryNotFound=true
	if statuses[0].Error == nil || statuses[0].Error.Code != ErrorCodeNotFound || !statuses[0].Error.RepositoryNotFound {
		t.Errorf("pr0 error = %+v, want NotFound + RepositoryNotFound=true", statuses[0].Error)
	}
	// pr1: NOT_FOUND with path len 2 -> RepositoryNotFound=false
	if statuses[1].Error == nil || statuses[1].Error.Code != ErrorCodeNotFound || statuses[1].Error.RepositoryNotFound {
		t.Errorf("pr1 error = %+v, want NotFound + RepositoryNotFound=false", statuses[1].Error)
	}
	// pr2: FORBIDDEN
	if statuses[2].Error == nil || statuses[2].Error.Code != ErrorCodeFailed ||
		statuses[2].Error.Message != "GitHub token lacks permission to read this repository on github.com." {
		t.Errorf("pr2 error = %+v, want permission failed", statuses[2].Error)
	}
	// pr3: INSUFFICIENT_SCOPES
	if statuses[3].Error == nil || statuses[3].Error.Code != ErrorCodeFailed ||
		statuses[3].Error.Message != "GitHub token lacks permission to read this repository on github.com." {
		t.Errorf("pr3 error = %+v, want permission failed", statuses[3].Error)
	}
	// pr4: rate limited
	if statuses[4].Error == nil || statuses[4].Error.Code != ErrorCodeRateLimited {
		t.Errorf("pr4 error = %+v, want RateLimited", statuses[4].Error)
	}
	// pr5: alias present as null pullRequest with no errors -> NotFound
	if statuses[5].Error == nil || statuses[5].Error.Code != ErrorCodeNotFound || statuses[5].Error.RepositoryNotFound {
		t.Errorf("pr5 error = %+v, want NotFound (RepositoryNotFound=false)", statuses[5].Error)
	}
	// pr6: alias absent from data with no errors -> Failed
	if statuses[6].Error == nil || statuses[6].Error.Code != ErrorCodeFailed ||
		statuses[6].Error.Message != "GitHub GraphQL query failed on github.com." {
		t.Errorf("pr6 error = %+v, want Failed", statuses[6].Error)
	}
	// pr7: unknown error type -> Failed
	if statuses[7].Error == nil || statuses[7].Error.Code != ErrorCodeFailed ||
		statuses[7].Error.Message != "GitHub GraphQL query failed on github.com." {
		t.Errorf("pr7 error = %+v, want Failed", statuses[7].Error)
	}
}

func TestParsePullRequestBatchResponse_GlobalFallbackErrors(t *testing.T) {
	refs := []PullRequestRef{
		{Host: "github.com", Owner: "org", Repo: "ok", Number: 1},
		{Host: "github.com", Owner: "org", Repo: "missing", Number: 2},
	}

	// Non-string path[0] and empty path are routed to globalErrors and used when an alias has no alias-specific errors.
	respJSON := `{
		"data": {
			"pr0": {"pullRequest": {"title": "OK", "url": "https://github.com/org/ok/pull/1", "state": "OPEN"}}
		},
		"errors": [
			{"type": "INTERNAL", "message": "empty path"},
			{"type": "RATE_LIMITED", "message": "global limit", "path": [123]}
		]
	}`

	statuses, prErr := ParsePullRequestBatchResponse("github.com", refs, []byte(respJSON))
	if prErr != nil {
		t.Fatalf("unexpected batch err: %+v", prErr)
	}
	if statuses[0].Error != nil || statuses[0].Title != "OK" {
		t.Fatalf("unexpected status[0]: %+v", statuses[0])
	}
	if statuses[1].Error == nil || statuses[1].Error.Code != ErrorCodeRateLimited {
		t.Fatalf("status[1].Error = %+v, want RateLimited from global error", statuses[1].Error)
	}
}

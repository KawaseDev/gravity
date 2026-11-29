package ghgraphql

import (
	"strings"
	"testing"
)

func TestPullRequestRefCanonicalKey(t *testing.T) {
	ref := PullRequestRef{
		Host:   "  GitHub.COM  ",
		Owner:  "  Octo-Cat ",
		Repo:   "\tHello.World\n",
		Number: 42,
	}
	want := PullRequestRef{
		Host:   "github.com",
		Owner:  "octo-cat",
		Repo:   "hello.world",
		Number: 42,
	}
	if got := ref.CanonicalKey(); got != want {
		t.Fatalf("value CanonicalKey() = %+v, want %+v", got, want)
	}
	ptr := &ref
	if got := ptr.CanonicalKey(); got != want {
		t.Fatalf("pointer CanonicalKey() = %+v, want %+v", got, want)
	}
}

func TestPullRequestErrorError(t *testing.T) {
	var nilErr *PullRequestError
	if got := nilErr.Error(); got != "" {
		t.Fatalf("nil.Error() = %q, want empty", got)
	}
	err := &PullRequestError{
		Code:    ErrorCodeNotFound,
		Message: "Pull request not found or not accessible.",
	}
	if got := err.Error(); got != err.Message {
		t.Fatalf("Error() = %q, want %q", got, err.Message)
	}
}

func TestNormalizeHost(t *testing.T) {
	cases := map[string]string{
		"GitHub.com":              "github.com",
		"  DEPOT.CODE.CORP.GOOG ": "depot.code.corp.goog",
		"":                        "",
	}
	for in, want := range cases {
		if got := NormalizeHost(in); got != want {
			t.Errorf("NormalizeHost(%q) = %q, want %q", in, got, want)
		}
	}
}

func TestIsValidIdentifier(t *testing.T) {
	valid := []string{
		"a",
		"octocat",
		"my-org_1.2",
		".github",
		"foo.",
		strings.Repeat("a", 100),
	}
	for _, s := range valid {
		if !IsValidIdentifier(s) {
			t.Errorf("IsValidIdentifier(%q) = false, want true", s)
		}
	}

	invalid := []string{
		"",
		".",
		"..",
		"a..b",
		"foo/bar",
		"foo bar",
		"foo$bar",
		"über",
		strings.Repeat("a", 101),
	}
	for _, s := range invalid {
		if IsValidIdentifier(s) {
			t.Errorf("IsValidIdentifier(%q) = true, want false", s)
		}
	}
}

func TestCanonicalPullRequestURL(t *testing.T) {
	ref := PullRequestRef{
		Host:   " GitHub.COM ",
		Owner:  "my org",
		Repo:   "repo/name",
		Number: 123,
	}
	want := "https://github.com/my%20org/repo%2Fname/pull/123"
	if got := CanonicalPullRequestURL(ref); got != want {
		t.Fatalf("CanonicalPullRequestURL() = %q, want %q", got, want)
	}
}

func TestSanitizePullRequestURL(t *testing.T) {
	ref := PullRequestRef{
		Host:   "GitHub.com",
		Owner:  "octocat",
		Repo:   "hello-world",
		Number: 7,
	}
	canonical := "https://github.com/octocat/hello-world/pull/7"

	cases := []struct {
		name string
		raw  string
		want string
	}{
		{
			name: "valid matching https URL with whitespace",
			raw:  "  https://github.com/octocat/hello-world/pull/7  ",
			want: "https://github.com/octocat/hello-world/pull/7",
		},
		{
			name: "valid matching https URL with port",
			raw:  "https://GITHUB.COM:443/octocat/hello-world/pull/7",
			want: "https://GITHUB.COM:443/octocat/hello-world/pull/7",
		},
		{
			name: "http scheme rejected",
			raw:  "http://github.com/octocat/hello-world/pull/7",
			want: canonical,
		},
		{
			name: "different host rejected",
			raw:  "https://evil.example/octocat/hello-world/pull/7",
			want: canonical,
		},
		{
			name: "userinfo rejected",
			raw:  "https://user:pass@github.com/octocat/hello-world/pull/7",
			want: canonical,
		},
		{
			name: "malformed URL falls back",
			raw:  "://bad-url",
			want: canonical,
		},
		{
			name: "empty URL falls back",
			raw:  "",
			want: canonical,
		},
	}

	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			if got := SanitizePullRequestURL(tc.raw, ref); got != tc.want {
				t.Errorf("SanitizePullRequestURL(%q) = %q, want %q", tc.raw, got, tc.want)
			}
		})
	}
}

func TestTruncateBody(t *testing.T) {
	cases := []struct {
		name     string
		body     string
		maxRunes int
		want     string
	}{
		{name: "empty", body: "", maxRunes: 10, want: ""},
		{name: "whitespace only", body: "  \r\n\t ", maxRunes: 10, want: ""},
		{name: "non-positive max", body: "hello", maxRunes: 0, want: ""},
		{name: "negative max", body: "hello", maxRunes: -5, want: ""},
		{name: "crlf normalized", body: "  a\r\nb\r\nc  ", maxRunes: 10, want: "a\nb\nc"},
		{name: "exact fit", body: "12345", maxRunes: 5, want: "12345"},
		{name: "truncated with ellipsis", body: "abcdefghij", maxRunes: 7, want: "abcd..."},
		{name: "maxRunes <= 3 no ellipsis", body: "abcdef", maxRunes: 3, want: "abc"},
		{name: "maxRunes == 1", body: "abcdef", maxRunes: 1, want: "a"},
		{name: "multibyte runes", body: "你好世界测试文本", maxRunes: 6, want: "你好世..."},
		{name: "multibyte exact fit", body: "你好世界", maxRunes: 4, want: "你好世界"},
	}

	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			if got := TruncateBody(tc.body, tc.maxRunes); got != tc.want {
				t.Errorf("TruncateBody(%q, %d) = %q, want %q", tc.body, tc.maxRunes, got, tc.want)
			}
		})
	}
}

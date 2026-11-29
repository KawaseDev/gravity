package mperrors

import (
	"errors"
	"testing"
)

func TestUserVisibleError(t *testing.T) {
	inner := errors.New("backend detail")
	err := &UserVisibleError{
		Message:        "quota exceeded",
		HTTPStatusCode: 429,
		Internal:       inner,
	}
	if err.Error() != "quota exceeded" {
		t.Fatalf("Error() = %q, want %q", err.Error(), "quota exceeded")
	}
	if err.HTTPStatusCode != 429 || err.Internal != inner {
		t.Fatalf("unexpected fields: %+v", err)
	}
}

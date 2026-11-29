// Package detach is a thin stand-in for google3/go/context/detach.
package detach

import "context"

// Context returns a copy of parent that is never canceled when parent is canceled.
func Context(parent context.Context) context.Context {
	return context.WithoutCancel(parent)
}

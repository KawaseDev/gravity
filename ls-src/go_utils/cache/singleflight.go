package cache

import "sync"

type singleflightCall struct {
	wg       sync.WaitGroup
	val      any
	err      error
	dups     int
	panicked bool
	panicVal any
}

// singleflightGroup is an internal stand-in for
// google3/third_party/golang/go_sync/singleflight.Group
// (equivalent to golang.org/x/sync/singleflight.Group) so this package builds
// without adding golang.org/x/sync to go.mod.
type singleflightGroup struct {
	mu sync.Mutex
	m  map[string]*singleflightCall
}

func (g *singleflightGroup) Do(key string, fn func() (any, error)) (v any, err error, shared bool) {
	g.mu.Lock()
	if g.m == nil {
		g.m = make(map[string]*singleflightCall)
	}
	if c, ok := g.m[key]; ok {
		c.dups++
		g.mu.Unlock()
		c.wg.Wait()
		if c.panicked {
			panic(c.panicVal)
		}
		return c.val, c.err, true
	}
	c := new(singleflightCall)
	c.wg.Add(1)
	g.m[key] = c
	g.mu.Unlock()

	g.doCall(c, key, fn)
	if c.panicked {
		panic(c.panicVal)
	}
	return c.val, c.err, c.dups > 0
}

func (g *singleflightGroup) doCall(c *singleflightCall, key string, fn func() (any, error)) {
	normalReturn := false
	recovered := false
	defer func() {
		if !normalReturn && !recovered {
			c.panicked = true
			c.panicVal = "singleflight: Goexit"
		}
		g.mu.Lock()
		if g.m[key] == c {
			delete(g.m, key)
		}
		g.mu.Unlock()
		c.wg.Done()
	}()

	func() {
		defer func() {
			if !normalReturn {
				if r := recover(); r != nil {
					c.panicked = true
					c.panicVal = r
					recovered = true
				}
			}
		}()
		c.val, c.err = fn()
		normalReturn = true
	}()
}

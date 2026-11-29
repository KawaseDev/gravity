// Package inputcompletion restores
// google3/third_party/jetski/language_server/inputcompletion/inputcompletion
// from language-server.exe (original source:
// third_party/jetski/language_server/inputcompletion/sidecar.go).
package inputcompletion

import (
	"net/http"
	"sync"
	"time"
)

// defaultTransportNoProxy mirrors
// google3/third_party/jetski/transport/transport.DefaultTransportNoProxy,
// which was inlined into inputcompletion.init (@0x1437b3300).
// Replace with the restored jetski/transport package when available.
func defaultTransportNoProxy() *http.Transport {
	t := http.DefaultTransport.(*http.Transport).Clone()
	t.Proxy = nil
	return t
}

// rateSometimes mirrors google3/third_party/golang/go_time/rate/rate.Sometimes
// ((*Sometimes).Do @0x141a78da0), avoiding a go.mod edit to add
// golang.org/x/time/rate.
type rateSometimes struct {
	First    int
	Every    int
	Interval time.Duration

	mu    sync.Mutex
	count int
	last  time.Time
}

// Do invokes f on the first call, on the first First calls, every Every calls,
// or whenever at least Interval has elapsed since the previous invocation.
func (s *rateSometimes) Do(f func()) {
	s.mu.Lock()
	defer s.mu.Unlock()

	run := false
	switch {
	case s.count == 0:
		run = true
	case s.First > 0 && s.count < s.First:
		run = true
	case s.Every > 0 && s.count%s.Every == 0:
		run = true
	case s.Interval > 0 && time.Since(s.last) >= s.Interval:
		run = true
	}

	if run {
		f()
		if s.Interval > 0 {
			s.last = time.Now()
		}
	}
	s.count++
}

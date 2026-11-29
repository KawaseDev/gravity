// Package log is a thin stand-in for google3/base/go/log and jetski/log.
package log

import (
	"context"
	stdlog "log"
	"sync/atomic"
)

type Level int32

var verbosity atomic.Int32

func SetVerbosity(v Level) { verbosity.Store(int32(v)) }

type Verbose bool

func V(l Level) Verbose { return Verbose(verbosity.Load() >= int32(l)) }

func (v Verbose) Infof(format string, args ...any) {
	if v {
		stdlog.Printf("[INFO] "+format, args...)
	}
}
func (v Verbose) Info(args ...any) {
	if v {
		stdlog.Print(append([]any{"[INFO] "}, args...)...)
	}
}
func (v Verbose) InfoContextf(ctx context.Context, format string, args ...any) {
	if v {
		stdlog.Printf("[INFO] "+format, args...)
	}
}

func Info(args ...any)                                                 { stdlog.Print(append([]any{"[INFO] "}, args...)...) }
func Infof(format string, args ...any)                                 { stdlog.Printf("[INFO] "+format, args...) }
func InfoContext(ctx context.Context, args ...any)                     { Info(args...) }
func InfoContextf(ctx context.Context, format string, args ...any)     { Infof(format, args...) }
func Warning(args ...any)                                              { stdlog.Print(append([]any{"[WARN] "}, args...)...) }
func Warningf(format string, args ...any)                              { stdlog.Printf("[WARN] "+format, args...) }
func WarningContext(ctx context.Context, args ...any)                  { Warning(args...) }
func WarningContextf(ctx context.Context, format string, args ...any)  { Warningf(format, args...) }
func Error(args ...any)                                                { stdlog.Print(append([]any{"[ERR] "}, args...)...) }
func Errorf(format string, args ...any)                                { stdlog.Printf("[ERR] "+format, args...) }
func ErrorContext(ctx context.Context, args ...any)                    { Error(args...) }
func ErrorContextf(ctx context.Context, format string, args ...any)    { Errorf(format, args...) }
func Fatal(args ...any)                                                { stdlog.Fatal(args...) }
func Fatalf(format string, args ...any)                                { stdlog.Fatalf(format, args...) }

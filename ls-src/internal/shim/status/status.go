// Package status is a thin stand-in for google3/util/task/go/status and google3/net/goa/oneplatform/errordetail.
package status

import (
	"fmt"

	"google.golang.org/grpc/codes"
	grpcstatus "google.golang.org/grpc/status"
)

func Errorf(c codes.Code, format string, args ...any) error {
	return grpcstatus.Errorf(c, format, args...)
}

func Error(c codes.Code, msg string) error {
	return grpcstatus.Error(c, msg)
}

func Code(err error) codes.Code {
	return grpcstatus.Code(err)
}

func Newf(c codes.Code, format string, args ...any) *grpcstatus.Status {
	return grpcstatus.New(c, fmt.Sprintf(format, args...))
}

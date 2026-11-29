// Package requestorigin extracts outbound remote-control request origin metadata from HTTP headers.
package requestorigin

import (
	"context"
	"net/http"

	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
)

type remoteControlContextKey struct{}

const (
	HeaderViaRemoteControl       = "X-Jetski-Via-Remote-Control"
	HeaderRemoteControlUserAgent = "X-Jetski-Remote-Control-User-Agent"
	HeaderRemoteControlTransport = "X-Jetski-Remote-Control-Transport"
	maxUserAgentLen              = 1024
)

// orig: google3/third_party/jetski/language_server/requestorigin/requestorigin.Details @0x14309b5c0 pclntab_size=320 conf=high
func Details(h http.Header) *commonpb.RemoteControlDetails {
	if h.Get(HeaderViaRemoteControl) != "true" {
		return nil
	}
	details := &commonpb.RemoteControlDetails{}
	if ua := h.Get(HeaderRemoteControlUserAgent); len(ua) <= maxUserAgentLen {
		details.UserAgent = ua
	}
	switch h.Get(HeaderRemoteControlTransport) {
	case "webchannel":
		details.Transport = commonpb.RemoteControlDetails_TRANSPORT_WEB_CHANNEL
	case "datachannel":
		details.Transport = commonpb.RemoteControlDetails_TRANSPORT_WEB_RTC_DATA_CHANNEL
	}
	return details
}

// Context helpers (inlined in original; remoteControlContextKey verified in typedump).
func WithDetails(ctx context.Context, d *commonpb.RemoteControlDetails) context.Context {
	return context.WithValue(ctx, remoteControlContextKey{}, d)
}

func FromContext(ctx context.Context) *commonpb.RemoteControlDetails {
	d, _ := ctx.Value(remoteControlContextKey{}).(*commonpb.RemoteControlDetails)
	return d
}

package telemetryclient

import (
	"context"
	"time"

	jetskiextpb "lsrestored/gen/devtools/jetski/telemetry/extensions/jetski_telemetry_extensions_go_proto"
	telemetrypb "lsrestored/gen/devtools/jetski/telemetry/telemetry_go_proto"
	"lsrestored/language_server/metadata_provider"
)

// LogAnalyticsEvent stamps client metadata and client_event_time_ms onto a
// JetskiTelemetryExtension and enqueues it on the Clearcut logger when telemetry
// is enabled (no-op when opted out via shouldRedactUserData).
func (c *AntigravityClient) LogAnalyticsEvent(ctx context.Context, eventCode int32, eventType string, extra map[string]string) error {
	if c == nil || c.logger == nil {
		return nil
	}
	if c.shouldRedactUserData != nil && c.shouldRedactUserData() {
		return nil
	}
	copied := make(map[string]string, len(extra)+1)
	for k, v := range extra {
		copied[k] = v
	}
	if eventType != "" {
		copied["event_type"] = eventType
	}
	ext := &telemetrypb.JetskiTelemetryExtension{
		Payload: &telemetrypb.JetskiTelemetryExtension_AnalyticsEventMetadata{
			AnalyticsEventMetadata: &jetskiextpb.AnalyticsEventMetadata{
				Extra: buildExtraMetadata(copied),
			},
		},
	}
	setMetadataFields(ext, metadata_provider.SafeGetMetadata())
	stampClientEventTime(ext, time.Now())
	if payloadIsOptedOut(ext) {
		return nil
	}
	return c.logger.Log(ctx, eventCode, ext)
}

// Flush uploads any buffered Clearcut events immediately without stopping the logger.
func (c *AntigravityClient) Flush() error {
	if c == nil {
		return nil
	}
	if cl, ok := c.logger.(*clearcutLogger); ok {
		cl.mu.Lock()
		client := cl.client
		stopped := cl.stopped
		cl.mu.Unlock()
		if !stopped && client != nil {
			return client.Flush()
		}
	}
	return nil
}

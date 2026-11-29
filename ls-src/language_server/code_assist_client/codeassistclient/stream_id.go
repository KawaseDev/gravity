package codeassistclient

import (
	"context"
	"encoding/base64"
	"fmt"
	"net/http"
	"strings"
)

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.(*CodeAssistClient).isProdEnv @0x142daec20 pclntab_size=96 conf=high
func (c *CodeAssistClient) isProdEnv(ctx context.Context) bool {
	return isProdEndpoint(c.AuthProvider.GetEndpointURL(ctx))
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.isProdEndpoint @0x142daec80 pclntab_size=224 conf=high
func isProdEndpoint(endpointURL string) bool {
	return !strings.Contains(endpointURL, "staging") &&
		!strings.Contains(endpointURL, "autopush") &&
		!strings.Contains(endpointURL, "sandbox") &&
		!strings.Contains(endpointURL, "localhost")
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.getStreamID @0x142daed60 pclntab_size=288 conf=high
func getStreamID(subclient string, isProd bool) string {
	env := "nonprod"
	if isProd {
		env = "prod"
	}
	if subclient != "" {
		return fmt.Sprintf("antigravity.%s.env_%s.tier_paid", subclient, env)
	}
	return fmt.Sprintf("antigravity.env_%s.tier_paid", env)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.createStreamIDMetadata @0x142daee80 pclntab_size=320 conf=high
func createStreamIDMetadata(streamID string) string {
	buf := make([]byte, 0, len(streamID)+2)
	buf = append(buf, 0x0a, byte(len(streamID)))
	buf = append(buf, streamID...)
	return base64.StdEncoding.EncodeToString(buf)
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.addInternalVertexMetadataHeader @0x142daefc0 pclntab_size=288 conf=high
func addInternalVertexMetadataHeader(req *http.Request, isProd bool) {
	streamID := getStreamID(SubclientType, isProd)
	req.Header.Set("X-Goog-Ext-525006001-bin", createStreamIDMetadata(streamID))
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.SetGatewayStreamIDHeader @0x142daf0e0 pclntab_size=416 conf=high
func SetGatewayStreamIDHeader(req *http.Request, endpointURL string) {
	sub := "gateway"
	if SubclientType != "" {
		sub = SubclientType + "_gateway"
	}
	streamID := getStreamID(sub, isProdEndpoint(endpointURL))
	req.Header.Set("X-Goog-Ext-525006001-bin", createStreamIDMetadata(streamID))
}

// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.newStreamContext @0x142da3a60 pclntab_size=160 conf=high
// Closure newStreamContext.func1 @0x142db9aa0 (size=64) folded inline.
func newStreamContext(parent context.Context) (context.Context, context.CancelFunc) {
	ctx, cancel := context.WithCancelCause(parent)
	return ctx, func() {
		cancel(errStreamClosed)
	}
}

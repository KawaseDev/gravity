package ccpa

import (
	"fmt"
	"strconv"
	"strings"

	"github.com/google/uuid"
)

const (
	fnvOffset64 uint64 = 0xcbf29ce484222325
	fnvPrime64  uint64 = 0x100000001b3
)

// HashSessionID computes a deterministic 64-bit FNV-1a hash of conversationID
// and formats it as a signed base-10 integer string for the CCPA session_id
// wire field. An empty conversationID returns "".
//
// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.HashSessionID @0x1425652a0 pclntab_size=160 conf=high
func HashSessionID(conversationID string) string {
	if conversationID == "" {
		return ""
	}
	h := fnvOffset64
	for i := 0; i < len(conversationID); i++ {
		h ^= uint64(conversationID[i])
		h *= fnvPrime64
	}
	return strconv.FormatInt(int64(h), 10)
}

// ComputeRequestID builds the CCPA wire request_id string.
//
// If requestType is empty it defaults to "unknown". If trajectoryID is
// non-empty, the result is either
// "<requestType>/<normalizedConvID>/<timestampMs>/<trajectoryID>/<stepIndex>"
// (when conversationID is non-empty) or
// "<requestType>/<timestampMs>/<trajectoryID>/<stepIndex>".
// Otherwise a random UUIDv4 is generated and formatted as "<requestType>/<uuid>".
//
// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.ComputeRequestID @0x142565340 pclntab_size=928 conf=high
func ComputeRequestID(requestType, conversationID string, timestampMs int64, trajectoryID string, stepIndex int32) string {
	convID := normalizeConversationID(conversationID)
	if requestType == "" {
		requestType = "unknown"
	}
	if trajectoryID != "" {
		if convID != "" {
			return fmt.Sprintf("%v/%v/%v/%v/%v", requestType, convID, timestampMs, trajectoryID, stepIndex)
		}
		return fmt.Sprintf("%v/%v/%v/%v", requestType, timestampMs, trajectoryID, stepIndex)
	}
	return fmt.Sprintf("%v/%v", requestType, uuid.New())
}

// normalizeConversationID strips a prefix up to and including the last '/' if
// and only if the trailing segment parses as a valid UUID.
//
// orig: google3/third_party/jetski/model_api/codecs/ccpa/ccpa.normalizeConversationID @0x1425656e0 pclntab_size=224 conf=high
func normalizeConversationID(conversationID string) string {
	idx := strings.LastIndexByte(conversationID, '/')
	if idx < 0 {
		return conversationID
	}
	suffix := conversationID[idx+1:]
	if _, err := uuid.Parse(suffix); err == nil {
		return suffix
	}
	return conversationID
}

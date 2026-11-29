package clearcut

import (
	"crypto/rand"
	"encoding/binary"
	"net/http"
	"sync"
	"time"

	"google.golang.org/protobuf/proto"

	clearcut_go_client_telemetry_go_proto "lsrestored/gen/logs/proto/wireless/android/play/playlog/clearcut_go_client_telemetry_go_proto"
	log_source_enum_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/log_source_enum_go_proto"
)

const (
	metaloggerTickInterval    = time.Minute
	metaloggerMaxWindowAge    = time.Hour
	metaloggerMinSizeFlushAge = 5 * time.Minute
	metaloggerMaxWindowBytes  = 1 << 20 // 1 MiB (0x100000)
)

type metalogEventType int

const (
	metalogEventRecordLogged metalogEventType = 0
)

type uploadEventType int

const (
	uploadEventNoEvents                                     uploadEventType = 0
	uploadEventDropRequestSerialization                     uploadEventType = 1
	uploadEventRetryableHTTPRequestCreationError            uploadEventType = 2
	uploadEventHTTPStatus                                   uploadEventType = 3
	uploadEventRetryableHTTPTimeout                         uploadEventType = 4
	uploadEventRetryableUninstrumentedError                 uploadEventType = 5
	uploadEventRetryableHTTPClientInvalidErrorType          uploadEventType = 6
	uploadEventRetryableClientFailedHTTPRequestConstruction uploadEventType = 7
	uploadEventRetryableAuthFailure                         uploadEventType = 8
	uploadEventRetryableHTTPTooManyRedirects                uploadEventType = 9
	uploadEventRetryableTLSFailure                          uploadEventType = 10
	uploadEventRetryable                                    uploadEventType = 11
	uploadEventDropRequestOversize                          uploadEventType = 12
	uploadEventDropAuthFailure                              uploadEventType = 13
	uploadEventDrop                                         uploadEventType = 14
	uploadEventDropResponseReadFailure                      uploadEventType = 15
	uploadEventDropResponseDeserialization                  uploadEventType = 16
	uploadEventSuccess                                      uploadEventType = 17
	uploadEventEventsRemovedFromBuffer                      uploadEventType = 18
	uploadEventPayloadSizeBytes                             uploadEventType = 19
	uploadEventHTTPRequestContentBytes                      uploadEventType = 20
)

// Package-level shared metalogger client registry (globals @0x14c8d64f0, @0x14c866208, @0x14c8d64f8).
var (
	sharedMetaloggerMu       sync.Mutex
	sharedMetaloggerClient   *Client
	sharedMetaloggerRefCount int
)

type metalogger struct {
	mu                sync.Mutex
	logSource         log_source_enum_go_proto.LogSource
	loggerID          int64
	sequenceNumber    int32
	refTime           time.Time
	refTimeMs         int64
	windowStartTime   time.Time
	hasNewDataToFlush bool
	currentWindow     *clearcut_go_client_telemetry_go_proto.ClearcutGolangTelemetryWindow
	currentWindowSize int
	errorTypes        []string
	errorTypeIndex    map[string]int32
	internalClient    *Client
	monitoredClient   *Client
	done              chan struct{}
	wg                sync.WaitGroup
	stopped           bool
}

type uploadTracker struct {
	parent      *metalogger
	uploadMsg   *clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload
	errTypeName *string
}

// orig: google3/wireless/android/play/playlog/go/clearcut.generateLoggerID @0x141db86c0 pclntab_size=96 conf=high
func generateLoggerID(unixSec int64) int64 {
	var b [4]byte
	_, _ = rand.Read(b[:])
	return (unixSec << 32) | int64(binary.BigEndian.Uint32(b[:]))
}

// orig: google3/wireless/android/play/playlog/go/clearcut.newMetalogger @0x141db8720 pclntab_size=1312 conf=high
func newMetalogger(
	logSource log_source_enum_go_proto.LogSource,
	refTime time.Time,
	serverURL string,
	syslog Syslog,
	overrideHTTPClient *http.Client,
	monitoredClient *Client,
) *metalogger {
	refTimeMs := refTime.UTC().UnixNano() / int64(time.Millisecond)
	loggerID := generateLoggerID(refTime.UTC().Unix())

	m := &metalogger{
		logSource:       logSource,
		loggerID:        loggerID,
		refTime:         refTime,
		refTimeMs:       refTimeMs,
		windowStartTime: refTime,
		errorTypeIndex:  make(map[string]int32),
		monitoredClient: monitoredClient,
		done:            make(chan struct{}),
	}

	m.currentWindow = &clearcut_go_client_telemetry_go_proto.ClearcutGolangTelemetryWindow{
		LoggerId:          proto.Int64(loggerID),
		SequenceNumber:    proto.Int32(m.sequenceNumber),
		LogSource:         logSource.Enum(),
		WindowStartTimeMs: proto.Int64(refTimeMs),
	}
	m.currentWindowSize = proto.Size(m.currentWindow)
	m.internalClient = registerMetalogger(m, serverURL, syslog, overrideHTTPClient)

	m.wg.Add(1)
	go m.loop()
	return m
}

// orig: google3/wireless/android/play/playlog/go/clearcut.registerMetalogger @0x141db8c40 pclntab_size=704 conf=high
func registerMetalogger(_ *metalogger, serverURL string, syslog Syslog, overrideHTTPClient *http.Client) *Client {
	sharedMetaloggerMu.Lock()
	defer sharedMetaloggerMu.Unlock()
	if sharedMetaloggerClient == nil {
		sharedMetaloggerClient = newInternalClient(ClientOptions{
			ServerURL:          serverURL,
			LogSource:          log_source_enum_go_proto.LogSource_CLEARCUT_GOLANG_METALOG,
			LogSourceName:      "",
			Syslog:             syslog,
			OverrideHTTPClient: overrideHTTPClient,
		})
	}
	sharedMetaloggerRefCount++
	return sharedMetaloggerClient
}

// orig: google3/wireless/android/play/playlog/go/clearcut.unregisterMetalogger @0x141db8f00 pclntab_size=224 conf=high
func unregisterMetalogger(_ *metalogger) {
	sharedMetaloggerMu.Lock()
	sharedMetaloggerRefCount--
	var clientToStop *Client
	if sharedMetaloggerRefCount <= 0 {
		clientToStop = sharedMetaloggerClient
		sharedMetaloggerClient = nil
		sharedMetaloggerRefCount = 0
	}
	sharedMetaloggerMu.Unlock()
	if clientToStop != nil {
		_ = clientToStop.FlushAndStop()
	}
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*metalogger).loop @0x141db8fe0 pclntab_size=320 conf=high
func (m *metalogger) loop() {
	defer m.wg.Done()
	ticker := time.NewTicker(metaloggerTickInterval)
	defer ticker.Stop()

	for {
		select {
		case <-ticker.C:
			m.checkPeriodicFlush()
		case <-m.done:
			return
		}
	}
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*metalogger).checkPeriodicFlush @0x141db9120 pclntab_size=256 conf=high
func (m *metalogger) checkPeriodicFlush() {
	m.mu.Lock()
	if m.stopped {
		m.mu.Unlock()
		return
	}
	elapsed := time.Now().Sub(m.windowStartTime)
	shouldFlush := elapsed >= metaloggerMaxWindowAge || (elapsed >= metaloggerMinSizeFlushAge && m.currentWindowSize > metaloggerMaxWindowBytes)
	m.mu.Unlock()
	if shouldFlush {
		m.flush()
	}
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*metalogger).recordEvent @0x141db9220 pclntab_size=288 conf=high
func (m *metalogger) recordEvent(eventType metalogEventType, count int32) {
	if count <= 0 {
		return
	}
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.stopped {
		return
	}
	if eventType == metalogEventRecordLogged {
		m.hasNewDataToFlush = true
		m.currentWindow.NumRecordsLogged = proto.Int32(m.currentWindow.GetNumRecordsLogged() + count)
	}
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*metalogger).timeToMs (inlined in startUpload, generateNewTelemetryWindow, flush, stop, finishUpload) conf=high
func (m *metalogger) timeToMs(t time.Time) int64 {
	return m.refTimeMs + t.Sub(m.refTime).Milliseconds()
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*metalogger).startUpload @0x141db9340 pclntab_size=672 conf=high
func (m *metalogger) startUpload(eventsAttempted, eventsBacklogged int32) *uploadTracker {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.stopped {
		return nil
	}
	uploadMsg := &clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload{
		UploadStartTimeMs: proto.Int64(m.timeToMs(time.Now())),
		EventsAttempted:   proto.Int32(eventsAttempted),
	}
	if eventsBacklogged > 0 {
		uploadMsg.EventsBacklogged = proto.Int32(eventsBacklogged)
	}
	return &uploadTracker{
		parent:    m,
		uploadMsg: uploadMsg,
	}
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*metalogger).generateNewTelemetryWindow @0x141db95e0 pclntab_size=320 conf=high
func (m *metalogger) generateNewTelemetryWindow() *clearcut_go_client_telemetry_go_proto.ClearcutGolangTelemetryWindow {
	m.sequenceNumber++
	now := time.Now()
	return &clearcut_go_client_telemetry_go_proto.ClearcutGolangTelemetryWindow{
		LoggerId:          proto.Int64(m.loggerID),
		SequenceNumber:    proto.Int32(m.sequenceNumber),
		LogSource:         m.logSource.Enum(),
		WindowStartTimeMs: proto.Int64(m.timeToMs(now)),
	}
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*metalogger).flush @0x141db9720 pclntab_size=992 conf=high
func (m *metalogger) flush() {
	m.mu.Lock()
	if !m.hasNewDataToFlush {
		m.mu.Unlock()
		return
	}
	now := time.Now()
	m.currentWindow.WindowEndTimeMs = proto.Int64(m.timeToMs(now))

	windowToFlush := m.currentWindow
	errorTypesToFlush := m.errorTypes
	m.currentWindow = m.generateNewTelemetryWindow()
	m.currentWindowSize = proto.Size(m.currentWindow)
	m.errorTypes = nil
	m.errorTypeIndex = make(map[string]int32)
	m.windowStartTime = now
	m.hasNewDataToFlush = false
	internalClient := m.internalClient
	m.mu.Unlock()

	if internalClient == nil || windowToFlush == nil {
		return
	}

	var debugging *clearcut_go_client_telemetry_go_proto.ClearcutGolangClientTelemetry_TelemetryDebugging
	if len(errorTypesToFlush) > 0 {
		debugging = &clearcut_go_client_telemetry_go_proto.ClearcutGolangClientTelemetry_TelemetryDebugging{
			ErrorTypes: errorTypesToFlush,
		}
	}
	telemetry := &clearcut_go_client_telemetry_go_proto.ClearcutGolangClientTelemetry{
		TelemetryWindows:   []*clearcut_go_client_telemetry_go_proto.ClearcutGolangTelemetryWindow{windowToFlush},
		TelemetryDebugging: debugging,
	}
	internalClient.Log(0, telemetry)
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*metalogger).stop @0x141db9b00 pclntab_size=1248 conf=high
func (m *metalogger) stop() {
	m.mu.Lock()
	if m.stopped {
		m.mu.Unlock()
		return
	}
	m.stopped = true
	close(m.done)
	m.mu.Unlock()

	m.wg.Wait()

	var remainingBuffered int32
	if m.monitoredClient != nil {
		remainingBuffered = m.monitoredClient.bufferedCount()
	}

	m.mu.Lock()
	nowMs := m.timeToMs(time.Now())
	if m.currentWindow == nil {
		m.currentWindow = m.generateNewTelemetryWindow()
	}
	uploads := m.currentWindow.GetUploads()
	if len(uploads) == 0 || uploads[len(uploads)-1].GetEventsBacklogged() != remainingBuffered {
		finalUpload := &clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload{
			UploadStartTimeMs: proto.Int64(nowMs),
			UploadEndTimeMs:   proto.Int64(nowMs),
			EventsAttempted:   proto.Int32(0),
			UploadResult:      clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload_UPLOAD_RESULT_NO_EVENTS_TO_UPLOAD.Enum(),
		}
		if remainingBuffered > 0 {
			finalUpload.EventsBacklogged = proto.Int32(remainingBuffered)
		}
		uploads = append(uploads, finalUpload)
		m.currentWindow.Uploads = uploads
	}
	uploads[len(uploads)-1].IsFinal = proto.Bool(true)
	m.currentWindow.IsFinal = proto.Bool(true)
	m.hasNewDataToFlush = true
	m.mu.Unlock()

	m.flush()
	unregisterMetalogger(m)
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*uploadTracker).recordEvent @0x141db9fe0 pclntab_size=1568 conf=high
func (ut *uploadTracker) recordEvent(eventType uploadEventType, count int64) {
	if ut == nil || ut.uploadMsg == nil {
		return
	}
	ut.parent.mu.Lock()
	defer ut.parent.mu.Unlock()

	switch eventType {
	case uploadEventNoEvents:
		ut.uploadMsg.UploadResult = clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload_UPLOAD_RESULT_NO_EVENTS_TO_UPLOAD.Enum()
	case uploadEventDropRequestSerialization:
		ut.uploadMsg.UploadResult = clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload_UPLOAD_RESULT_DROP_REQUEST_SERIALIZATION.Enum()
		if count > 0 {
			ut.uploadMsg.DroppedBySerialization = proto.Int32(ut.uploadMsg.GetDroppedBySerialization() + int32(count))
		}
	case uploadEventRetryableHTTPRequestCreationError:
		ut.uploadMsg.UploadResult = clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload_UPLOAD_RESULT_RETRYABLE_HTTP_REQUEST_CREATION_ERROR.Enum()
	case uploadEventHTTPStatus:
		ut.uploadMsg.HttpStatus = proto.Int32(int32(count))
	case uploadEventRetryableHTTPTimeout:
		ut.uploadMsg.UploadResult = clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload_UPLOAD_RESULT_RETRYABLE_HTTP_TIMEOUT.Enum()
	case uploadEventRetryableUninstrumentedError:
		ut.uploadMsg.UploadResult = clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload_UPLOAD_RESULT_RETRYABLE_UNINSTRUMENTED_ERROR.Enum()
	case uploadEventRetryableHTTPClientInvalidErrorType:
		ut.uploadMsg.UploadResult = clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload_UPLOAD_RESULT_RETRYABLE_HTTP_CLIENT_INVALID_ERROR_TYPE.Enum()
	case uploadEventRetryableClientFailedHTTPRequestConstruction:
		ut.uploadMsg.UploadResult = clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload_UPLOAD_RESULT_RETRYABLE_CLIENT_FAILED_HTTP_REQUEST_CONSTRUCTION.Enum()
	case uploadEventRetryableAuthFailure:
		ut.uploadMsg.UploadResult = clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload_UPLOAD_RESULT_RETRYABLE_AUTH_FAILURE.Enum()
	case uploadEventRetryableHTTPTooManyRedirects:
		ut.uploadMsg.UploadResult = clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload_UPLOAD_RESULT_RETRYABLE_HTTP_TOO_MANY_REDIRECTS.Enum()
	case uploadEventRetryableTLSFailure:
		ut.uploadMsg.UploadResult = clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload_UPLOAD_RESULT_RETRYABLE_TLS_FAILURE.Enum()
	case uploadEventRetryable:
		ut.uploadMsg.UploadResult = clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload_UPLOAD_RESULT_RETRYABLE.Enum()
	case uploadEventDropRequestOversize:
		ut.uploadMsg.UploadResult = clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload_UPLOAD_RESULT_DROP_REQUEST_OVERSIZE.Enum()
		if count > 0 {
			ut.uploadMsg.DroppedByNotSuccessNotRetryable = proto.Int32(ut.uploadMsg.GetDroppedByNotSuccessNotRetryable() + int32(count))
		}
	case uploadEventDropAuthFailure:
		ut.uploadMsg.UploadResult = clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload_UPLOAD_RESULT_DROP_AUTH_FAILURE.Enum()
		if count > 0 {
			ut.uploadMsg.DroppedByNotSuccessNotRetryable = proto.Int32(ut.uploadMsg.GetDroppedByNotSuccessNotRetryable() + int32(count))
		}
	case uploadEventDrop:
		ut.uploadMsg.UploadResult = clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload_UPLOAD_RESULT_DROP.Enum()
		if count > 0 {
			ut.uploadMsg.DroppedByNotSuccessNotRetryable = proto.Int32(ut.uploadMsg.GetDroppedByNotSuccessNotRetryable() + int32(count))
		}
	case uploadEventDropResponseReadFailure:
		ut.uploadMsg.UploadResult = clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload_UPLOAD_RESULT_DROP_RESPONSE_READ_FAILURE.Enum()
		if count > 0 {
			ut.uploadMsg.DroppedByReadFailure = proto.Int32(ut.uploadMsg.GetDroppedByReadFailure() + int32(count))
		}
	case uploadEventDropResponseDeserialization:
		ut.uploadMsg.UploadResult = clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload_UPLOAD_RESULT_DROP_RESPONSE_DESERIALIZATION.Enum()
		if count > 0 {
			ut.uploadMsg.DroppedByDeserialization = proto.Int32(ut.uploadMsg.GetDroppedByDeserialization() + int32(count))
		}
	case uploadEventSuccess:
		ut.uploadMsg.UploadResult = clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload_UPLOAD_RESULT_SUCCESS.Enum()
		if count > 0 {
			ut.uploadMsg.EventsUploaded = proto.Int32(ut.uploadMsg.GetEventsUploaded() + int32(count))
		}
	case uploadEventEventsRemovedFromBuffer:
		if count > 0 {
			ut.uploadMsg.EventsRemovedFromBuffer = proto.Int32(ut.uploadMsg.GetEventsRemovedFromBuffer() + int32(count))
		}
	case uploadEventPayloadSizeBytes:
		if count > 0 {
			ut.uploadMsg.UploadPayloadSizeBytes = proto.Int64(count)
		}
	case uploadEventHTTPRequestContentBytes:
		if count > 0 {
			ut.uploadMsg.HttpRequestContentBytes = proto.Int64(count)
		}
	}
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*uploadTracker).recordErrorType @0x141dba600 pclntab_size=320 conf=high
func (ut *uploadTracker) recordErrorType(errTypeName string) {
	if ut == nil || ut.uploadMsg == nil {
		return
	}
	ut.parent.mu.Lock()
	defer ut.parent.mu.Unlock()
	ut.errTypeName = &errTypeName
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*uploadTracker).finishUpload @0x141dba740 pclntab_size=1216 conf=high
func (ut *uploadTracker) finishUpload() {
	if ut == nil || ut.uploadMsg == nil {
		return
	}
	now := time.Now()
	ut.uploadMsg.UploadEndTimeMs = proto.Int64(ut.parent.timeToMs(now))

	ut.parent.mu.Lock()
	if ut.parent.stopped {
		ut.parent.mu.Unlock()
		return
	}

	if ut.errTypeName != nil {
		errName := *ut.errTypeName
		idx, ok := ut.parent.errorTypeIndex[errName]
		if !ok {
			idx = int32(len(ut.parent.errorTypes))
			ut.parent.errorTypes = append(ut.parent.errorTypes, errName)
			ut.parent.errorTypeIndex[errName] = idx
			ut.parent.currentWindowSize += len(errName) + 2
		}
		ut.uploadMsg.UploadDebugDetails = &clearcut_go_client_telemetry_go_proto.GolangTelemetryUpload_UploadDebugDetails{
			ErrorTypeIndex: proto.Int32(idx),
		}
	}

	uploadSize := proto.Size(ut.uploadMsg)
	ut.parent.currentWindow.Uploads = append(ut.parent.currentWindow.Uploads, ut.uploadMsg)
	ut.parent.hasNewDataToFlush = true
	ut.parent.currentWindowSize += uploadSize

	elapsed := now.Sub(ut.parent.windowStartTime)
	shouldFlush := elapsed >= metaloggerMaxWindowAge || (elapsed >= metaloggerMinSizeFlushAge && ut.parent.currentWindowSize > metaloggerMaxWindowBytes)
	if shouldFlush {
		ut.parent.wg.Add(1)
	}
	ut.parent.mu.Unlock()

	if shouldFlush {
		go func() {
			defer ut.parent.wg.Done()
			ut.parent.flush()
		}()
	}
}

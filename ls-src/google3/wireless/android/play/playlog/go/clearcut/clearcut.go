// Package clearcut implements the Clearcut Go telemetry upload client restored from
// google3/wireless/android/play/playlog/go/clearcut.
package clearcut

import (
	"bytes"
	"context"
	"crypto/tls"
	"errors"
	"fmt"
	"io"
	"net/http"
	"slices"
	"sync"
	"time"

	"golang.org/x/oauth2"
	"google.golang.org/protobuf/proto"
	"google.golang.org/protobuf/reflect/protoreflect"

	client_analytics_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/client_analytics_go_proto"
	client_info_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/client_info/client_info_go_proto"
	log_source_enum_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/log_source_enum_go_proto"
	"lsrestored/google3/security/cacerts/for_connecting_to_google/go/cacerts"
)

const (
	defaultUploadPeriod             = 5 * time.Second
	defaultMaxEventsPerUpload       = 200
	defaultMaxAuthenticationRetries = 3
)

// nowFunc is a package-level clock hook (glob[0x14c750fd8] -> time.Now) used by Log and makeRequest.
var nowFunc = time.Now

// Syslog is the logging interface required by ClientOptions.
type Syslog interface {
	Error(...interface{})
	Fatal(...interface{})
	Verbose(...interface{})
}

type httpClientIface interface {
	Do(*http.Request) (*http.Response, error)
}

// DiagnosticCallback is invoked with batch outcome metadata on drops (and optionally on non-drops).
type DiagnosticCallback func(*DiagnosticContext)

// RecordBatchStatusCode classifies the high-level outcome of a record batch.
type RecordBatchStatusCode int

// UNCERTAIN(const-names-erased-by-compiler: exact integer values 1..3 verified from RecordBatchStatusCodeFromDetail @0x141db5c80 and cel.(*Client).onDiagnosticEvent-fm @0x14367d1e0)
const (
	RecordBatchStatusCodeUnknown   RecordBatchStatusCode = 0
	RecordBatchStatusCodeSucceeded RecordBatchStatusCode = 1
	RecordBatchStatusCodeRetried   RecordBatchStatusCode = 2
	RecordBatchStatusCodeDropped   RecordBatchStatusCode = 3
)

// RecordBatchStatusDetail provides a fine-grained reason for a batch outcome.
type RecordBatchStatusDetail int

// UNCERTAIN(const-names-erased-by-compiler: exact integer values 1..16 verified from Log @0x141db5814, upload @0x141db6d6c..0x141db7bde, and translateHTTPClientDoError @0x141db8319..0x141db85da)
const (
	RecordBatchStatusDetailUnknown                                   RecordBatchStatusDetail = 0
	RecordBatchStatusDetailSuccess                                   RecordBatchStatusDetail = 1
	RecordBatchStatusDetailRetryableHTTPRequestCreationError         RecordBatchStatusDetail = 2
	RecordBatchStatusDetailRetryableClientFailedHTTPRequestConstruct RecordBatchStatusDetail = 3
	RecordBatchStatusDetailRetryableAuthFailure                      RecordBatchStatusDetail = 4
	RecordBatchStatusDetailRetryableHTTPTimeout                      RecordBatchStatusDetail = 5
	RecordBatchStatusDetailRetryableHTTPTooManyRedirects             RecordBatchStatusDetail = 6
	RecordBatchStatusDetailRetryableTLSFailure                       RecordBatchStatusDetail = 7
	RecordBatchStatusDetailRetryableHTTPClientInvalidErrorType       RecordBatchStatusDetail = 8
	RecordBatchStatusDetailRetryableUninstrumentedError              RecordBatchStatusDetail = 9
	RecordBatchStatusDetailRetryableHTTP                             RecordBatchStatusDetail = 10
	RecordBatchStatusDetailDropAuthFailure                           RecordBatchStatusDetail = 11
	RecordBatchStatusDetailDropRequestSerialization                  RecordBatchStatusDetail = 12
	RecordBatchStatusDetailDropRequestOversize                       RecordBatchStatusDetail = 13
	RecordBatchStatusDetailDropHTTP                                  RecordBatchStatusDetail = 14
	RecordBatchStatusDetailDropInconclusive                          RecordBatchStatusDetail = 15
	RecordBatchStatusDetailDropBufferFull                            RecordBatchStatusDetail = 16
)

// RecordBatchStatusCodeFromDetail maps a detailed batch status to its coarse status code.
// orig: google3/wireless/android/play/playlog/go/clearcut.RecordBatchStatusCodeFromDetail (inlined in (*Client).flush @0x141db5c80) conf=high
func RecordBatchStatusCodeFromDetail(detail RecordBatchStatusDetail) RecordBatchStatusCode {
	if detail == RecordBatchStatusDetailSuccess {
		return RecordBatchStatusCodeSucceeded
	}
	if detail >= RecordBatchStatusDetailRetryableHTTPRequestCreationError && detail <= RecordBatchStatusDetailRetryableHTTP {
		return RecordBatchStatusCodeRetried
	}
	return RecordBatchStatusCodeDropped
}

// DroppedEntry describes a single event dropped from the client buffer or upload batch.
type DroppedEntry struct {
	EventCode int32
	Record    *protoreflect.ProtoMessage
}

// DiagnosticContext describes the outcome of a Log or upload batch operation.
type DiagnosticContext struct {
	Status          RecordBatchStatusCode
	Detail          RecordBatchStatusDetail
	RecordsAffected int32
	DroppedRecords  []DroppedEntry
}

// ClientOptions configures a Clearcut Client.
type ClientOptions struct {
	ServerURL                         string
	LogSource                         log_source_enum_go_proto.LogSource
	LogSourceName                     string
	Syslog                            Syslog
	TLS                               bool
	OverrideHTTPClient                *http.Client
	MaxAuthenticationRetries          int
	MaxEventsPerUpload                int
	MaxBytesPerUpload                 int64
	MaxBufferedEvents                 int
	MaxBufferedBytes                  int64
	EnableMetalogger                  bool
	DiagnosticCallback                DiagnosticCallback
	CallDiagnosticCallbackForNonDrops bool
}

type logMsg struct {
	wallTime  time.Time
	eventCode int32
	ext       protoreflect.ProtoMessage
	size      int64
}

// Client buffers log events and periodically uploads them as Clearcut LogRequest protobufs.
type Client struct {
	serverURL                 string
	logSource                 log_source_enum_go_proto.LogSource
	logSourceName             string
	clientInfo                *client_info_go_proto.ClientInfo
	authToken                 *oauth2.Token
	uploadPeriod              time.Duration
	maxEventsPerUpload        int
	maxBytesPerUpload         int64
	maxAuthenticationRetries  int
	authenticationRetriesLeft int
	maxBufferedEvents         int
	maxBufferedBytes          int64
	buffered                  []*logMsg
	bufferedBytes             int64
	bufferFullDrops           int64
	reportedBufferFullDrops   int64
	diagnosticCallback        DiagnosticCallback
	alwaysCallDiagCallback    bool
	mu                        sync.Mutex
	httpClient                httpClientIface
	done                      chan struct{}
	wg                        sync.WaitGroup
	syslog                    Syslog
	metalogger                *metalogger
}

// orig: google3/wireless/android/play/playlog/go/clearcut.newInternalClient @0x141db4c60 pclntab_size=992 conf=high
func newInternalClient(opts ClientOptions) *Client {
	httpClient := &http.Client{
		Transport: &http.Transport{},
	}
	if opts.OverrideHTTPClient != nil {
		httpClient = opts.OverrideHTTPClient
	} else if opts.TLS {
		rootCAs := cacerts.GetRootCerts()
		httpClient.Transport = &http.Transport{
			TLSClientConfig: &tls.Config{
				RootCAs: rootCAs,
			},
		}
	}

	maxEventsPerUpload := opts.MaxEventsPerUpload
	if maxEventsPerUpload <= 0 {
		maxEventsPerUpload = defaultMaxEventsPerUpload
	}

	maxAuthRetries := opts.MaxAuthenticationRetries
	if maxAuthRetries < 0 {
		maxAuthRetries = 0
	} else if maxAuthRetries == 0 {
		maxAuthRetries = defaultMaxAuthenticationRetries
	}

	clientInfo := &client_info_go_proto.ClientInfo{
		ClientType: client_info_go_proto.ClientInfo_GO.Enum(),
	}

	c := &Client{
		serverURL:                 opts.ServerURL,
		logSource:                 opts.LogSource,
		logSourceName:             opts.LogSourceName,
		clientInfo:                clientInfo,
		uploadPeriod:              defaultUploadPeriod,
		maxEventsPerUpload:        maxEventsPerUpload,
		maxBytesPerUpload:         opts.MaxBytesPerUpload,
		maxAuthenticationRetries:  maxAuthRetries,
		authenticationRetriesLeft: maxAuthRetries,
		maxBufferedEvents:         opts.MaxBufferedEvents,
		maxBufferedBytes:          opts.MaxBufferedBytes,
		diagnosticCallback:        opts.DiagnosticCallback,
		alwaysCallDiagCallback:    opts.CallDiagnosticCallbackForNonDrops,
		httpClient:                httpClient,
		done:                      make(chan struct{}),
		syslog:                    opts.Syslog,
	}

	c.wg.Add(1)
	go c.loop()
	return c
}

// orig: google3/wireless/android/play/playlog/go/clearcut.NewWithOptions @0x141db5040 pclntab_size=480 conf=high
func NewWithOptions(opts ClientOptions) *Client {
	c := newInternalClient(opts)
	c.mu.Lock()
	defer c.mu.Unlock()
	if opts.EnableMetalogger {
		c.metalogger = newMetalogger(
			opts.LogSource,
			time.Now(),
			opts.ServerURL,
			opts.Syslog,
			opts.OverrideHTTPClient,
			c,
		)
	}
	return c
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*Client).SetClientInfo @0x141db5220 pclntab_size=448 conf=high
func (c *Client) SetClientInfo(ci *client_info_go_proto.ClientInfo) error {
	if ci.ClientType == nil {
		ci.ClientType = client_info_go_proto.ClientInfo_GO.Enum()
	}
	if ci.GetClientType() != client_info_go_proto.ClientInfo_GO {
		return errors.New(fmt.Sprint("ClientInfo.ClientType must be GO, not ", ci.GetClientType()))
	}
	c.mu.Lock()
	c.clientInfo = ci
	c.mu.Unlock()
	return nil
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*Client).SetAuthToken @0x141db53e0 pclntab_size=384 conf=high
func (c *Client) SetAuthToken(tok *oauth2.Token) error {
	if !tok.Valid() {
		return errors.New(fmt.Sprint("Auth token is invalid: ", tok))
	}
	c.mu.Lock()
	c.authToken = tok
	c.mu.Unlock()
	return nil
}

// Flush triggers an immediate synchronous upload of any buffered Clearcut events.
func (c *Client) Flush() error {
	return c.flush()
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*Client).FlushAndStop @0x141db5560 pclntab_size=128 conf=high
func (c *Client) FlushAndStop() error {
	close(c.done)
	c.wg.Wait()
	err := c.flush()
	if c.metalogger != nil {
		c.metalogger.stop()
	}
	return err
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*Client).LogWithEventCode @0x141db55e0 pclntab_size=64 conf=high
func (c *Client) LogWithEventCode(eventCode int32) {
	c.Log(eventCode, nil)
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*Client).bufferFullLocked (inlined in (*Client).Log @0x141db5767) conf=high
func (c *Client) bufferFullLocked(newEventSize int64) bool {
	if c.maxBufferedEvents > 0 && len(c.buffered) >= c.maxBufferedEvents {
		return true
	}
	if c.maxBufferedBytes > 0 && len(c.buffered) > 0 && c.bufferedBytes+newEventSize > c.maxBufferedBytes {
		return true
	}
	return false
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*Client).Log @0x141db5620 pclntab_size=1152 conf=high
func (c *Client) Log(eventCode int32, ext protoreflect.ProtoMessage) {
	var msgSize int64
	if ext != nil && (c.maxBufferedBytes > 0 || c.maxBytesPerUpload > 0) {
		msgSize = int64(proto.Size(ext))
	}

	c.mu.Lock()
	if c.bufferFullLocked(msgSize) {
		c.bufferFullDrops++
		cb := c.diagnosticCallback
		c.mu.Unlock()
		if cb != nil {
			cb(&DiagnosticContext{
				Status:          RecordBatchStatusCodeDropped,
				Detail:          RecordBatchStatusDetailDropBufferFull,
				RecordsAffected: 1,
				DroppedRecords: []DroppedEntry{
					{
						EventCode: eventCode,
						Record:    &ext,
					},
				},
			})
		}
		return
	}

	wallTime := nowFunc().UTC()
	c.buffered = append(c.buffered, &logMsg{
		wallTime:  wallTime,
		eventCode: eventCode,
		ext:       ext,
		size:      msgSize,
	})
	c.bufferedBytes += msgSize
	ml := c.metalogger
	c.mu.Unlock()

	if ml != nil {
		ml.recordEvent(metalogEventRecordLogged, 1)
	}
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*Client).LogEvent @0x141db5aa0 pclntab_size=96 conf=high
func (c *Client) LogEvent(ext protoreflect.ProtoMessage) {
	c.Log(0, ext)
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*Client).uploadBatchLenLocked (inlined in (*Client).flush @0x141db5b69,0x141db62d9) conf=high
func (c *Client) uploadBatchLenLocked() int {
	n := len(c.buffered)
	if n > c.maxEventsPerUpload {
		n = c.maxEventsPerUpload
	}
	if c.maxBytesPerUpload <= 0 {
		return n
	}
	var totalBytes int64
	for i := 0; i < n; i++ {
		totalBytes += c.buffered[i].size
		if i > 0 && totalBytes > c.maxBytesPerUpload {
			return i
		}
	}
	return n
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*Client).flush @0x141db5b00 pclntab_size=2080 conf=high
func (c *Client) flush() error {
	c.mu.Lock()
	batchLen := c.uploadBatchLenLocked()
	batch := c.buffered[:batchLen]
	backlogged := len(c.buffered) - batchLen
	ml := c.metalogger
	c.mu.Unlock()

	var tracker *uploadTracker
	if ml != nil && len(batch) > 0 {
		tracker = ml.startUpload(int32(len(batch)), int32(backlogged))
	}

	n, detail, err := c.upload(batch, tracker)
	status := RecordBatchStatusCodeFromDetail(detail)
	shouldCallDiag := c.diagnosticCallback != nil && (c.alwaysCallDiagCallback || status == RecordBatchStatusCodeDropped)

	c.mu.Lock()
	var cb DiagnosticCallback
	var droppedMsgs []*logMsg
	if shouldCallDiag {
		cb = c.diagnosticCallback
		if status == RecordBatchStatusCodeDropped {
			droppedMsgs = slices.Clone(c.buffered[:n])
		}
	}
	for _, msg := range c.buffered[:n] {
		c.bufferedBytes -= msg.size
	}
	clear(c.buffered[:n])
	c.buffered = c.buffered[n:]

	newDrops := c.bufferFullDrops - c.reportedBufferFullDrops
	c.reportedBufferFullDrops = c.bufferFullDrops
	c.mu.Unlock()

	if newDrops > 0 {
		c.syslog.Error(fmt.Sprintf("Clearcut dropped %d events because the upload buffer was full", newDrops))
	}

	if tracker != nil {
		if n > 0 {
			tracker.recordEvent(uploadEventEventsRemovedFromBuffer, int64(n))
		}
		tracker.finishUpload()
	}

	if cb != nil {
		var droppedEntries []DroppedEntry
		for _, msg := range droppedMsgs {
			droppedEntries = append(droppedEntries, DroppedEntry{
				EventCode: msg.eventCode,
				Record:    &msg.ext,
			})
		}
		cb(&DiagnosticContext{
			Status:          status,
			Detail:          detail,
			RecordsAffected: int32(n),
			DroppedRecords:  droppedEntries,
		})
	}

	return err
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*Client).loop @0x141db6320 pclntab_size=544 conf=high
func (c *Client) loop() {
	defer c.wg.Done()
	for {
		c.mu.Lock()
		period := c.uploadPeriod
		c.mu.Unlock()

		select {
		case <-time.After(period):
			if err := c.flush(); err != nil {
				c.syslog.Error(err)
			}
		case <-c.done:
			return
		}
	}
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*Client).bufferedCount @0x141db6540 pclntab_size=192 conf=high
func (c *Client) bufferedCount() int32 {
	c.mu.Lock()
	defer c.mu.Unlock()
	return int32(len(c.buffered))
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*Client).makeEvent @0x141db6600 pclntab_size=640 conf=high
func (c *Client) makeEvent(msg *logMsg) *client_analytics_go_proto.LogEvent {
	ev := &client_analytics_go_proto.LogEvent{
		EventTimeMs: proto.Int64(msg.wallTime.UnixNano() / int64(time.Millisecond)),
	}
	if msg.eventCode != 0 {
		ev.EventCode = proto.Int32(msg.eventCode)
	}
	if msg.ext != nil {
		b, err := proto.Marshal(msg.ext)
		ev.SourceExtension = b
		if err != nil {
			c.syslog.Fatal(err)
		}
	}
	return ev
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*Client).makeRequest @0x141db6880 pclntab_size=1152 conf=high
func (c *Client) makeRequest(msgs []*logMsg) *client_analytics_go_proto.LogRequest {
	c.mu.Lock()
	logSource := c.logSource
	logSourceName := c.logSourceName
	clientInfo := c.clientInfo
	c.mu.Unlock()

	reqTimeMs := nowFunc().UTC().UnixNano() / int64(time.Millisecond)
	req := &client_analytics_go_proto.LogRequest{
		RequestTimeMs: proto.Int64(reqTimeMs),
		ClientInfo:    clientInfo,
		LogSource:     logSource.Enum(),
		LogEvent:      make([]*client_analytics_go_proto.LogEvent, len(msgs)),
	}
	if logSourceName != "" {
		req.LogSourceName = proto.String(logSourceName)
	}
	for i, msg := range msgs {
		req.LogEvent[i] = c.makeEvent(msg)
	}
	return req
}

// orig: google3/wireless/android/play/playlog/go/clearcut.isRetryableErrorCode (inlined in (*Client).upload @0x141db750d) conf=high
func isRetryableErrorCode(statusCode int) bool {
	return statusCode == http.StatusRequestTimeout ||
		statusCode == http.StatusTooManyRequests ||
		statusCode >= http.StatusInternalServerError
}

// orig: google3/wireless/android/play/playlog/go/clearcut.(*Client).upload @0x141db6d00 pclntab_size=4064 conf=high
func (c *Client) upload(msgs []*logMsg, tracker *uploadTracker) (int, RecordBatchStatusDetail, error) {
	if len(msgs) == 0 {
		if tracker != nil {
			tracker.recordEvent(uploadEventNoEvents, 0)
		}
		return 0, RecordBatchStatusDetailSuccess, nil
	}

	req := c.makeRequest(msgs)
	c.syslog.Verbose("Uploading a batch of ", len(req.GetLogEvent()), " ", req.GetLogSource().String(), " events to Clearcut")

	data, err := proto.Marshal(req)
	if err != nil {
		if tracker != nil {
			tracker.recordEvent(uploadEventDropRequestSerialization, int64(len(msgs)))
		}
		return len(msgs), RecordBatchStatusDetailDropRequestSerialization, err
	}
	if tracker != nil {
		tracker.recordEvent(uploadEventPayloadSizeBytes, int64(len(data)))
	}

	c.mu.Lock()
	authRetriesLeft := c.authenticationRetriesLeft
	serverURL := c.serverURL
	authToken := c.authToken
	maxAuthRetries := c.maxAuthenticationRetries
	c.mu.Unlock()

	httpReq, err := http.NewRequestWithContext(context.Background(), http.MethodPost, serverURL, bytes.NewReader(data))
	if err != nil {
		if tracker != nil {
			tracker.recordEvent(uploadEventRetryableHTTPRequestCreationError, 0)
		}
		return 0, RecordBatchStatusDetailRetryableHTTPRequestCreationError, err
	}
	httpReq.Header.Add("Content-Type", "application/octet-stream")
	if authToken != nil {
		authToken.SetAuthHeader(httpReq)
	}
	if tracker != nil {
		tracker.recordEvent(uploadEventHTTPRequestContentBytes, httpReq.ContentLength)
	}

	resp, err := c.httpClient.Do(httpReq)
	if err != nil {
		eventType, detail, errTypeName := translateHTTPClientDoError(err)
		if tracker != nil {
			tracker.recordEvent(eventType, 0)
			if eventType == uploadEventRetryableUninstrumentedError || eventType == uploadEventRetryableHTTPClientInvalidErrorType {
				tracker.recordErrorType(errTypeName)
			}
		}
		return 0, detail, err
	}
	defer resp.Body.Close()

	if tracker != nil {
		tracker.recordEvent(uploadEventHTTPStatus, int64(resp.StatusCode))
	}

	var retryAuth bool
	var authRetryMsg string
	if resp.StatusCode == http.StatusUnauthorized {
		c.mu.Lock()
		prevLeft := c.authenticationRetriesLeft
		if prevLeft > 0 {
			c.authenticationRetriesLeft = prevLeft - 1
			authRetryMsg = fmt.Sprintf(" (auth retries left: %d)", c.authenticationRetriesLeft)
		}
		c.mu.Unlock()
		retryAuth = prevLeft > 0
	}

	if retryAuth || isRetryableErrorCode(resp.StatusCode) {
		eventType := uploadEventRetryable
		detail := RecordBatchStatusDetailRetryableHTTP
		if resp.StatusCode == http.StatusUnauthorized {
			eventType = uploadEventRetryableAuthFailure
			detail = RecordBatchStatusDetailRetryableAuthFailure
		}
		if tracker != nil {
			tracker.recordEvent(eventType, int64(len(msgs)))
		}
		return 0, detail, fmt.Errorf("Clearcut responded with HTTP code: %d%s", resp.StatusCode, authRetryMsg)
	}

	if resp.StatusCode != http.StatusOK {
		eventType := uploadEventDrop
		detail := RecordBatchStatusDetailDropHTTP
		switch resp.StatusCode {
		case http.StatusUnauthorized:
			eventType = uploadEventDropAuthFailure
			detail = RecordBatchStatusDetailDropAuthFailure
		case http.StatusRequestEntityTooLarge:
			eventType = uploadEventDropRequestOversize
			detail = RecordBatchStatusDetailDropRequestOversize
		}
		if tracker != nil {
			tracker.recordEvent(eventType, int64(len(msgs)))
		}
		return len(msgs), detail, fmt.Errorf("Clearcut responded with HTTP code: %d", resp.StatusCode)
	}

	if authRetriesLeft < maxAuthRetries {
		c.mu.Lock()
		c.authenticationRetriesLeft = c.maxAuthenticationRetries
		c.mu.Unlock()
	}

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		if tracker != nil {
			tracker.recordEvent(uploadEventDropResponseReadFailure, int64(len(msgs)))
		}
		return len(msgs), RecordBatchStatusDetailDropInconclusive, err
	}

	var logResp client_analytics_go_proto.LogResponse
	if err := proto.Unmarshal(body, &logResp); err != nil {
		if tracker != nil {
			tracker.recordEvent(uploadEventDropResponseDeserialization, int64(len(msgs)))
		}
		return len(msgs), RecordBatchStatusDetailDropInconclusive, err
	}

	if tracker != nil {
		tracker.recordEvent(uploadEventSuccess, int64(len(msgs)))
	}

	nextWait := time.Duration(logResp.GetNextRequestWaitMillis()) * time.Millisecond
	c.mu.Lock()
	if nextWait > defaultUploadPeriod {
		c.uploadPeriod = nextWait
	} else {
		c.uploadPeriod = defaultUploadPeriod
	}
	c.mu.Unlock()

	return len(msgs), RecordBatchStatusDetailSuccess, nil
}

// Package cel implements the Client Error Logging (CEL) Clearcut telemetry client
// restored from google3/devtools/jetski/telemetry/cel/cel.
package cel

import (
	"net/http"
	"os"
	"runtime"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"google.golang.org/protobuf/proto"

	client_event_metadata_go_proto "lsrestored/gen/frameworks/client/logging/proto/client_event_metadata_go_proto"
	cel_client_info_go_proto "lsrestored/gen/frameworks/client/logging/proto/client_info_go_proto"
	client_log_event_go_proto "lsrestored/gen/frameworks/client/logging/proto/client_log_event_go_proto"
	eventid_go_proto "lsrestored/gen/logs/eventid/eventid_go_proto"
	logrecord_go_proto "lsrestored/gen/logs/java/logrecord_go_proto"
	antigravity_extension_go_proto "lsrestored/gen/logs/proto/wireless/performance/mobile/desktop/antigravity_extension_go_proto"
	desktop_extension_metric_go_proto "lsrestored/gen/logs/proto/wireless/performance/mobile/desktop/extension_metric_go_proto"
	playlog_client_info_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/client_info/client_info_go_proto"
	desktop_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/client_info/desktop_go_proto"
	log_source_enum_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/log_source_enum_go_proto"
	"lsrestored/google3/wireless/android/play/playlog/go/clearcut"
	"lsrestored/internal/shim/log"
)

const (
	celServerURL             = "https://play.googleapis.com/log"
	defaultMaxBytesPerUpload = 120 * 1024 * 1024 // 0x7800000
	maxInFlightEvents        = 1000              // 0x3e8
	javaLevelSevere          = 1000              // java.util.logging.Level.SEVERE (0x3e8)
)

// Client sends structured error telemetry events to Clearcut under CLIENT_LOGGING_PROD (327).
type Client struct {
	mu                sync.Mutex
	cc                *clearcut.Client
	drainWG           sync.WaitGroup
	stopped           bool
	maxBytes          int64
	overrideHTTP      *http.Client
	getVersion        func() string
	appName           string
	getActualIDEName  func() string
	getUserTierID     func() string
	getInstallationID func() string
	inFlightEvents    atomic.Int64
	dropLogOnce       sync.Once
	shutdownOnce      sync.Once
	shutdownErr       error
}

// New creates a CEL Client backed by Clearcut with a default 120 MiB per-upload cap.
// orig: google3/devtools/jetski/telemetry/cel/cel.New @0x14367ae00 pclntab_size=384 conf=high
func New(
	getVersion func() string,
	appName string,
	getActualIDEName func() string,
	getUserTierID func() string,
	getInstallationID func() string,
	overrideHTTP *http.Client,
) *Client {
	c := &Client{
		maxBytes:          defaultMaxBytesPerUpload,
		overrideHTTP:      overrideHTTP,
		getVersion:        getVersion,
		appName:           appName,
		getActualIDEName:  getActualIDEName,
		getUserTierID:     getUserTierID,
		getInstallationID: getInstallationID,
	}
	c.cc = c.newClearcutClient(defaultMaxBytesPerUpload)
	return c
}

// newClearcutClient initializes a Clearcut client configured for CLIENT_LOGGING_PROD (327)
// with DesktopClientInfo metadata and diagnostic accounting.
// orig: google3/devtools/jetski/telemetry/cel/cel.(*Client).newClearcutClient @0x14367aaa0 pclntab_size=864 conf=high
func (c *Client) newClearcutClient(maxBytes int64) *clearcut.Client {
	opts := clearcut.ClientOptions{
		ServerURL:                         celServerURL,
		LogSource:                         log_source_enum_go_proto.LogSource_CLIENT_LOGGING_PROD,
		Syslog:                            &g3Syslog{},
		OverrideHTTPClient:                c.overrideHTTP,
		MaxBytesPerUpload:                 maxBytes,
		DiagnosticCallback:                c.onDiagnosticEvent,
		CallDiagnosticCallbackForNonDrops: true,
	}
	cc := clearcut.NewWithOptions(opts)

	version := strings.TrimSpace(c.getVersion())
	if version == "" {
		version = "unknown"
	}

	// runtime.GOOS folds to "windows" in the analyzed Windows binary (@0x143fde34e).
	clientInfo := &playlog_client_info_go_proto.ClientInfo{
		ClientType: playlog_client_info_go_proto.ClientInfo_GO.Enum(),
		DesktopClientInfo: &desktop_go_proto.DesktopClientInfo{
			Os:                    proto.String(runtime.GOOS),
			ApplicationBuild:      proto.String(version),
			ApplicationIdentifier: proto.String(c.appName),
		},
	}
	_ = cc.SetClientInfo(clientInfo)
	return cc
}

// SetMaxBytesPerUpload swaps the underlying Clearcut client to apply a new per-upload byte cap
// and asynchronously flushes and stops the previous client.
// orig: google3/devtools/jetski/telemetry/cel/cel.(*Client).SetMaxBytesPerUpload @0x14367a940 pclntab_size=352 conf=high
// folded: google3/devtools/jetski/telemetry/cel/cel.(*Client).SetMaxBytesPerUpload.func1 @0x14367d0a0 pclntab_size=128
// folded: google3/devtools/jetski/telemetry/cel/cel.(*Client).SetMaxBytesPerUpload.func1.deferwrap1 @0x14367d120 pclntab_size=64
func (c *Client) SetMaxBytesPerUpload(maxBytes int64) {
	if maxBytes < 0 {
		maxBytes = 0
	}

	c.mu.Lock()
	if c.stopped || c.maxBytes == maxBytes {
		c.mu.Unlock()
		return
	}
	oldCC := c.cc
	c.maxBytes = maxBytes
	c.cc = c.newClearcutClient(maxBytes)
	c.drainWG.Add(1)
	c.mu.Unlock()

	go func() {
		defer c.drainWG.Done()
		_ = oldCC.FlushAndStop()
	}()
}

// Shutdown stops accepting new error events, waits for any replaced Clearcut clients to drain,
// and flushes and stops the active Clearcut client. Safe to call multiple times.
// orig: google3/devtools/jetski/telemetry/cel/cel.(*Client).Shutdown @0x14367a8c0 pclntab_size=128 conf=high
// folded: google3/devtools/jetski/telemetry/cel/cel.(*Client).Shutdown.func1 @0x14367cfe0 pclntab_size=192
func (c *Client) Shutdown() error {
	c.shutdownOnce.Do(func() {
		c.mu.Lock()
		c.stopped = true
		cc := c.cc
		c.mu.Unlock()

		c.drainWG.Wait()
		c.shutdownErr = cc.FlushAndStop()
	})
	return c.shutdownErr
}

// tryAcquireSlot reserves one in-flight event slot up to maxInFlightEvents (1000).
// orig: google3/devtools/jetski/telemetry/cel/cel.(*Client).tryAcquireSlot (inlined in (*Client).LogError @0x14367afbf; *cel.Client method table @0x1492f6668) conf=high
func (c *Client) tryAcquireSlot() bool {
	for {
		cur := c.inFlightEvents.Load()
		if cur >= maxInFlightEvents {
			return false
		}
		if c.inFlightEvents.CompareAndSwap(cur, cur+1) {
			return true
		}
	}
}

// onDiagnosticEvent releases in-flight event slots when Clearcut finishes or drops a batch.
// orig: google3/devtools/jetski/telemetry/cel/cel.(*Client).onDiagnosticEvent (inlined in (*Client).onDiagnosticEvent-fm @0x14367d1e0 pclntab_size=96) conf=high
func (c *Client) onDiagnosticEvent(diag *clearcut.DiagnosticContext) {
	if diag == nil || diag.RecordsAffected <= 0 || diag.Status == clearcut.RecordBatchStatusCodeRetried {
		return
	}
	for {
		cur := c.inFlightEvents.Load()
		next := cur - int64(diag.RecordsAffected)
		if next < 0 {
			next = 0
		}
		if c.inFlightEvents.CompareAndSwap(cur, next) {
			return
		}
	}
}

// LogError builds a ClientLogEvent containing a Java-format LogRecordProto and AntigravityExtension
// metric extension, then enqueues it on the underlying Clearcut client.
// orig: google3/devtools/jetski/telemetry/cel/cel.(*Client).LogError @0x14367af80 pclntab_size=3712 conf=high
// folded: google3/devtools/jetski/telemetry/cel/cel.(*Client).LogError.func1 @0x14367d160 pclntab_size=128
func (c *Client) LogError(errorType, message, stacktrace, errorID, severity string) {
	if !c.tryAcquireSlot() {
		c.dropLogOnce.Do(func() {
			log.Warningf("Dropping CEL telemetry events: in-flight buffer reached limit (maxEvents=%d)", maxInFlightEvents)
		})
		return
	}

	version := strings.TrimSpace(c.getVersion())
	if version == "" {
		version = "unknown"
	}
	ideName := c.getActualIDEName()

	log.V(2).Infof("CEL: Sending error - type=%s ideName=%s appName=%s version=%s severity=%s", errorType, ideName, c.appName, version, severity)

	// runtime.GOOS folds to "windows" in the analyzed Windows binary (@0x143fde34e).
	clientInfo := &playlog_client_info_go_proto.ClientInfo{
		ClientType: playlog_client_info_go_proto.ClientInfo_GO.Enum(),
		DesktopClientInfo: &desktop_go_proto.DesktopClientInfo{
			Os:                    proto.String(runtime.GOOS),
			ApplicationBuild:      proto.String(version),
			ApplicationIdentifier: proto.String(c.appName),
		},
	}

	eventID := &eventid_go_proto.EventIdMessage{
		TimeUsec:  proto.Int64(time.Now().UnixMicro()),
		ServerIp:  proto.Uint32(0),
		ProcessId: proto.Uint32(uint32(os.Getpid() & 0xffffff)),
	}

	logRecord := &logrecord_go_proto.LogRecordProto{
		EventId:          eventID,
		ThreadName:       proto.String("main"),
		Level:            proto.Int32(javaLevelSevere),
		SourceClassName:  proto.String(errorType),
		SourceMethodName: proto.String(ideName),
		Message:          proto.String(message),
	}
	if stacktrace != "" {
		logRecord.Thrown = buildThrowableProto(errorType, message, stacktrace)
	}

	var sev antigravity_extension_go_proto.AntigravityExtension_Severity
	switch strings.ToUpper(severity) {
	case "LOW":
		sev = antigravity_extension_go_proto.AntigravityExtension_LOW
	case "HIGH":
		sev = antigravity_extension_go_proto.AntigravityExtension_HIGH
	case "MEDIUM":
		sev = antigravity_extension_go_proto.AntigravityExtension_MEDIUM
	default:
		sev = antigravity_extension_go_proto.AntigravityExtension_MEDIUM
	}

	agExt := &antigravity_extension_go_proto.AntigravityExtension{
		ClientType: clientTypeFromIDEName(ideName).Enum(),
		Severity:   sev.Enum(),
	}
	if c.getInstallationID != nil {
		if instID := c.getInstallationID(); instID != "" {
			agExt.InstallationId = proto.String(instID)
		}
	}
	if c.getUserTierID != nil {
		if tierID := c.getUserTierID(); tierID != "" {
			agExt.UserTier = userTierFromID(tierID).Enum()
		}
	}
	if errorID != "" {
		agExt.ErrorId = proto.String(errorID)
	}

	metricExt := &desktop_extension_metric_go_proto.MetricExtension{}
	proto.SetExtension(metricExt, antigravity_extension_go_proto.E_DesktopAntigravityExtension, agExt)

	metadata := &client_event_metadata_go_proto.ClientEventMetadata{
		ClientInfo: &cel_client_info_go_proto.ClientInfo{
			ApplicationName:        proto.String(c.appName),
			ApplicationVersionName: proto.String(version),
		},
	}

	event := &client_log_event_go_proto.ClientLogEvent{
		DesktopMetricExtension: metricExt,
		Metadata:               metadata,
		LogRecord:              logRecord,
	}
	if err := proto.CheckInitialized(event); err != nil {
		log.Errorf("CEL event not fully initialized: %v", err)
	}

	eventCode := int32(time.Now().Unix() % 10000)

	c.mu.Lock()
	if c.stopped {
		c.mu.Unlock()
		c.inFlightEvents.Add(-1)
		return
	}
	_ = c.cc.SetClientInfo(clientInfo)
	c.cc.Log(eventCode, event)
	c.mu.Unlock()
}

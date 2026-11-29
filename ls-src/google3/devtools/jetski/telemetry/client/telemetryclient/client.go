package telemetryclient

import (
	"context"
	"errors"
	"fmt"
	"math"
	"net/http"
	"runtime"
	"sync"
	"sync/atomic"

	"golang.org/x/oauth2"
	"google.golang.org/protobuf/proto"

	telemetrypb "lsrestored/gen/devtools/jetski/telemetry/telemetry_go_proto"
	client_info_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/client_info/client_info_go_proto"
	desktop_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/client_info/desktop_go_proto"
	log_source_enum_go_proto "lsrestored/gen/wireless/android/play/playlog/proto/log_source_enum_go_proto"
	"lsrestored/google3/wireless/android/play/playlog/go/clearcut"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/installationid"
	"lsrestored/language_server/metadata_provider"
)

const (
	defaultExternalMaxBytesPerUpload int64 = 120 << 20 // 0x7800000 (120 MiB)
	internalMaxBytesPerUpload        int64 = 64 << 20  // 0x4000000 (64 MiB)
	internalMaxEventsPerUpload       int   = 10000     // 0x2710
	defaultMaxBufferedEvents         int   = 100000    // 0x186a0
	defaultMaxBufferedBytes          int64 = 512 << 20 // 0x20000000 (512 MiB)

	desktopApplicationIdentifier = "antigravity_desktop"
)

// externalMaxBytesPerUpload holds the dynamic batch byte cap for non-internal
// Clearcut log sources (original global *atomic.Int64 @ 0x14c868198).
var externalMaxBytesPerUpload *atomic.Int64

// orig: google3/devtools/jetski/telemetry/client/telemetryclient.init @0x1436a6120 pclntab_size=96 conf=high
func init() {
	v := new(atomic.Int64)
	v.Store(defaultExternalMaxBytesPerUpload)
	externalMaxBytesPerUpload = v
}

// SetExternalMaxBytesPerUploadMiB sets the external Clearcut upload batch byte
// cap from a MiB setting (<= 0 disables the byte cap).
// Inlined in google3/third_party/jetski/language_server/language_server.CreateLanguageServerAndServe.func8 @0x143af1000 (flag "clearcut-external-max-bytes-per-upload-mib", default 120).
func SetExternalMaxBytesPerUploadMiB(mib int64) {
	if mib <= 0 {
		externalMaxBytesPerUpload.Store(0)
		return
	}
	const maxMiB = math.MaxInt64 >> 20 // 0x7ffffffffff
	if mib > maxMiB {
		mib = maxMiB
	}
	externalMaxBytesPerUpload.Store(mib << 20)
}

// fqdnFunc resolves the host FQDN for JETSKI_INTERNAL Clearcut events.
// UNCERTAIN(corp-fqdn-dep-unrestored: original calls google3/corp/platforms/fqdn.FQDN @0x143672fa0,
// which is Google-corp-only and out of scope; hooked here for offline testing and future wiring).
var fqdnFunc = func() (string, error) {
	return "", nil
}

// celClientIface represents the subset of *cel.Client methods invoked by
// NewAntigravityClient, ApplyExternalBatchByteCapSetting, and Shutdown.
// google3/devtools/jetski/telemetry/cel is outside M6 scope.
type celClientIface interface {
	SetMaxBytesPerUpload(maxBytes int64)
	Shutdown() error
}

// newCELClientFunc is the factory hook for google3/devtools/jetski/telemetry/cel.New (@0x14367ae00).
// Nil by default until cel is restored or injected in tests.
var newCELClientFunc func(
	getVersion func() string,
	appName string,
	getActualIDEName func() string,
	getUserTierID func() string,
	getInstallationID func() string,
	overrideHTTPClient *http.Client,
) celClientIface

// AntigravitySyslog implements clearcut.Syslog backed by the language server logger.
// Layout verified in typedump: size=0, align=1.
type AntigravitySyslog struct{}

// Fatal logs a Clearcut fatal message at ERROR severity (severity=2 in base/go/log.ctxlogf)
// rather than terminating the language server process.
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.(*AntigravitySyslog).Fatal @0x1436a6180 pclntab_size=256 conf=high
func (*AntigravitySyslog) Fatal(args ...any) {
	log.Errorf("%v", fmt.Sprint(args...))
}

// Error logs a Clearcut error message at ERROR severity (severity=2 in base/go/log.ctxlogf).
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.(*AntigravitySyslog).Error @0x1436a6280 pclntab_size=256 conf=high
func (*AntigravitySyslog) Error(args ...any) {
	log.Errorf("%v", fmt.Sprint(args...))
}

// Verbose logs a Clearcut verbose message at V(2) INFO verbosity.
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.(*AntigravitySyslog).Verbose @0x1436a6380 pclntab_size=320 conf=high
func (*AntigravitySyslog) Verbose(args ...any) {
	log.V(2).Infof("%v", fmt.Sprint(args...))
}

// TelemetryLogger is the logging sink interface used by AntigravityClient.
// Layout verified in typedump: interface{ Log(context.Context, int32, *JetskiTelemetryExtension) error; Shutdown() error }.
type TelemetryLogger interface {
	Log(ctx context.Context, eventID int32, ext *telemetrypb.JetskiTelemetryExtension) error
	Shutdown() error
}

// clearcutLogger wraps a *clearcut.Client with dynamic batch-byte-cap rotation
// and optional corp FQDN host stamping for JETSKI_INTERNAL logs.
// Layout verified in typedump: size=200 (mu @+0x00, client @+0x08, drainWG @+0x10,
// stopped @+0x20, opts @+0x28, logSource @+0xb0, maxBytes @+0xb8, includeFQDN @+0xc0).
type clearcutLogger struct {
	mu          sync.Mutex
	client      *clearcut.Client
	drainWG     sync.WaitGroup
	stopped     bool
	opts        clearcut.ClientOptions
	logSource   log_source_enum_go_proto.LogSource
	maxBytes    int64
	includeFQDN bool
}

// Log stamps HostIdentifier with the machine FQDN when includeFQDN is enabled
// (LogSource_JETSKI_INTERNAL), then enqueues the extension on the Clearcut client.
// Folded compiler artifact: (*clearcutLogger).Log.deferwrap1 @0x1436b14c0 (pclntab_size=64).
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.(*clearcutLogger).Log @0x1436a64c0 pclntab_size=544 conf=high
func (l *clearcutLogger) Log(_ context.Context, eventID int32, ext *telemetrypb.JetskiTelemetryExtension) error {
	if l.includeFQDN {
		if host, err := fqdnFunc(); err == nil && host != "" {
			ext.HostIdentifier = proto.String(host)
		}
	}

	l.mu.Lock()
	defer l.mu.Unlock()
	if l.stopped {
		return nil
	}
	l.client.Log(eventID, ext)
	return nil
}

// setExternalMaxBytesPerUpload rotates the underlying *clearcut.Client with a new
// MaxBytesPerUpload cap for non-internal log sources and drains the previous client
// asynchronously under drainWG.
// Folded compiler artifacts:
//   - (*clearcutLogger).setExternalMaxBytesPerUpload.func1 @0x1436b1500 (pclntab_size=128)
//   - (*clearcutLogger).setExternalMaxBytesPerUpload.func1.deferwrap1 @0x1436b1580 (pclntab_size=64)
//
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.(*clearcutLogger).setExternalMaxBytesPerUpload @0x1436a66e0 pclntab_size=640 conf=high
func (l *clearcutLogger) setExternalMaxBytesPerUpload(maxBytes int64) {
	if l.logSource == log_source_enum_go_proto.LogSource_JETSKI_INTERNAL {
		return
	}
	if maxBytes < 0 {
		maxBytes = 0
	}

	l.mu.Lock()
	if l.stopped || l.maxBytes == maxBytes {
		l.mu.Unlock()
		return
	}
	opts := l.opts
	opts.MaxBytesPerUpload = maxBytes
	oldClient := l.client
	l.maxBytes = maxBytes
	l.client = clearcut.NewWithOptions(opts)
	l.drainWG.Add(1)
	l.mu.Unlock()

	go func(old *clearcut.Client) {
		defer l.drainWG.Done()
		_ = old.FlushAndStop()
	}(oldClient)
}

// Shutdown marks the logger stopped, waits for any draining rotated clients,
// and flushes/stops the active Clearcut client.
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.(*clearcutLogger).Shutdown @0x1436a6960 pclntab_size=192 conf=high
func (l *clearcutLogger) Shutdown() error {
	l.mu.Lock()
	if l.stopped {
		l.mu.Unlock()
		return nil
	}
	l.stopped = true
	client := l.client
	l.mu.Unlock()

	l.drainWG.Wait()
	return client.FlushAndStop()
}

// AntigravityClient owns the primary Clearcut telemetry logger, optional CEL error
// logger, redaction predicate, and auth/gzip-wrapped HTTP client.
// Layout verified in typedump: size=48 (logger @+0x00, celClient @+0x10,
// shouldRedactUserData @+0x18, overrideHTTPClient @+0x20, deferred @+0x28).
// Note: deferred redaction (*deferredRedaction @+0x28) and Record* wrappers are OUT per M6.
type AntigravityClient struct {
	logger               TelemetryLogger
	celClient            celClientIface
	shouldRedactUserData func() bool
	overrideHTTPClient   *http.Client
}

// NewAntigravityClient creates a Clearcut-backed AntigravityClient configured with
// auth+gzip transport wrapping, source-specific batch limits, and CEL client setup.
// Folded compiler artifacts:
//   - NewAntigravityClient.func1 @0x1436b1b80 (pclntab_size=64): actualIDEName(SafeGetMetadata())
//   - NewAntigravityClient.func2 @0x1436b1bc0 (pclntab_size=64): SafeGetMetadata().GetUserTierId()
//   - NewAntigravityClient.func3 @0x1436b1c00 (pclntab_size=32): installationid.Get()
//
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.NewAntigravityClient @0x1436a7140 pclntab_size=1888 conf=high
func NewAntigravityClient(
	logSource log_source_enum_go_proto.LogSource,
	getOAuthTokenFunc func() *oauth2.Token,
	shouldRedactUserData func() bool,
	overrideHTTPClient *http.Client,
	enableMetalogger bool,
) *AntigravityClient {
	httpClient := overrideHTTPClient
	if httpClient != nil {
		if getOAuthTokenFunc != nil {
			if _, ok := httpClient.Transport.(*clearcutAuthTransport); !ok {
				clientCopy := *httpClient
				base := clientCopy.Transport
				if base == nil {
					base = http.DefaultTransport
				}
				clientCopy.Transport = &clearcutAuthTransport{
					base:              base,
					getOAuthTokenFunc: getOAuthTokenFunc,
				}
				httpClient = &clientCopy
			}
		}
	} else if getOAuthTokenFunc != nil {
		httpClient = &http.Client{
			Transport: &clearcutAuthTransport{
				base:              http.DefaultTransport,
				getOAuthTokenFunc: getOAuthTokenFunc,
			},
		}
	} else {
		clientCopy := http.Client{
			Transport: &http.Transport{},
		}
		base := clientCopy.Transport
		if base == nil {
			base = http.DefaultTransport
		}
		clientCopy.Transport = &clearcutAuthTransport{
			base:              base,
			getOAuthTokenFunc: nil,
		}
		httpClient = &clientCopy
	}

	var maxBytes int64
	var maxEvents int
	if logSource == log_source_enum_go_proto.LogSource_JETSKI_INTERNAL {
		maxBytes = internalMaxBytesPerUpload
		maxEvents = internalMaxEventsPerUpload
	} else {
		maxBytes = externalMaxBytesPerUpload.Load()
	}

	opts := clearcut.ClientOptions{
		ServerURL:          clearcutServerURL,
		LogSource:          logSource,
		Syslog:             &AntigravitySyslog{},
		OverrideHTTPClient: httpClient,
		MaxEventsPerUpload: maxEvents,
		MaxBytesPerUpload:  maxBytes,
		MaxBufferedEvents:  defaultMaxBufferedEvents,
		MaxBufferedBytes:   defaultMaxBufferedBytes,
		EnableMetalogger:   enableMetalogger,
	}
	ccClient := clearcut.NewWithOptions(opts)
	_ = ccClient.SetClientInfo(&client_info_go_proto.ClientInfo{
		ClientType: client_info_go_proto.ClientInfo_GO.Enum(),
		DesktopClientInfo: &desktop_go_proto.DesktopClientInfo{
			Os:                    proto.String(runtime.GOOS),
			ApplicationBuild:      proto.String(ideVersion()),
			ApplicationIdentifier: proto.String(desktopApplicationIdentifier),
		},
	})

	logger := &clearcutLogger{
		client:      ccClient,
		opts:        opts,
		logSource:   logSource,
		maxBytes:    maxBytes,
		includeFQDN: logSource == log_source_enum_go_proto.LogSource_JETSKI_INTERNAL,
	}

	var celClient celClientIface
	if newCELClientFunc != nil {
		celClient = newCELClientFunc(
			ideVersion,
			desktopApplicationIdentifier,
			func() string {
				return actualIDEName(metadata_provider.SafeGetMetadata())
			},
			func() string {
				return metadata_provider.SafeGetMetadata().GetUserTierId()
			},
			func() string {
				return installationid.Get()
			},
			httpClient,
		)
		if celClient != nil {
			celClient.SetMaxBytesPerUpload(externalMaxBytesPerUpload.Load())
		}
	}

	return &AntigravityClient{
		logger:               logger,
		celClient:            celClient,
		shouldRedactUserData: shouldRedactUserData,
		overrideHTTPClient:   httpClient,
	}
}

// ApplyExternalBatchByteCapSetting propagates the current externalMaxBytesPerUpload
// setting to both the primary clearcutLogger and the CEL client.
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.(*AntigravityClient).ApplyExternalBatchByteCapSetting @0x1436a78a0 pclntab_size=128 conf=high
func (c *AntigravityClient) ApplyExternalBatchByteCapSetting() {
	maxBytes := externalMaxBytesPerUpload.Load()
	if cl, ok := c.logger.(*clearcutLogger); ok {
		cl.setExternalMaxBytesPerUpload(maxBytes)
	}
	if c.celClient != nil {
		c.celClient.SetMaxBytesPerUpload(maxBytes)
	}
}

// NewClearcutClient creates a standalone *clearcut.Client sharing this client's
// wrapped HTTP client and stamped with GO / DesktopClientInfo wire identity.
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.(*AntigravityClient).NewClearcutClient @0x1436a7c40 pclntab_size=736 conf=high
func (c *AntigravityClient) NewClearcutClient(logSource log_source_enum_go_proto.LogSource) *clearcut.Client {
	var maxBytes int64
	var maxEvents int
	if logSource == log_source_enum_go_proto.LogSource_JETSKI_INTERNAL {
		maxBytes = internalMaxBytesPerUpload
		maxEvents = internalMaxEventsPerUpload
	} else {
		maxBytes = externalMaxBytesPerUpload.Load()
	}

	client := clearcut.NewWithOptions(clearcut.ClientOptions{
		ServerURL:          clearcutServerURL,
		LogSource:          logSource,
		Syslog:             &AntigravitySyslog{},
		OverrideHTTPClient: c.overrideHTTPClient,
		MaxEventsPerUpload: maxEvents,
		MaxBytesPerUpload:  maxBytes,
		MaxBufferedEvents:  defaultMaxBufferedEvents,
		MaxBufferedBytes:   defaultMaxBufferedBytes,
	})

	_ = client.SetClientInfo(&client_info_go_proto.ClientInfo{
		ClientType: client_info_go_proto.ClientInfo_GO.Enum(),
		DesktopClientInfo: &desktop_go_proto.DesktopClientInfo{
			Os:                    proto.String(runtime.GOOS),
			ApplicationBuild:      proto.String(ideVersion()),
			ApplicationIdentifier: proto.String(desktopApplicationIdentifier),
		},
	})
	return client
}

// Shutdown flushes and stops the primary logger and (concurrently, if present)
// the CEL client, joining any errors.
// Note: deferred redaction closeDeferred (@0x1436b0b20) is omitted (OUT per M6 redaction logic).
// Folded compiler artifact: (*AntigravityClient).Shutdown.func1 @0x1436b1720 (pclntab_size=96).
// orig: google3/devtools/jetski/telemetry/client/telemetryclient.(*AntigravityClient).Shutdown @0x1436a89a0 pclntab_size=768 conf=high
func (c *AntigravityClient) Shutdown() error {
	if c.celClient != nil {
		celErrCh := make(chan error, 1)
		go func() {
			celErrCh <- c.celClient.Shutdown()
		}()
		loggerErr := c.logger.Shutdown()
		celErr := <-celErrCh
		return errors.Join(loggerErr, celErr)
	}
	return c.logger.Shutdown()
}

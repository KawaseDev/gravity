package marketplace

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"regexp"
	"strings"
	"time"

	"lsrestored/language_server/code_assist_client/codeassistclient"
)

const (
	maxArchiveBytes       = 64 << 20 // 64 MiB (rodata @0x1449d0378)
	archiveAttemptTimeout = 5 * time.Minute
	archiveRetryWindow    = 1 * time.Minute
	maxArchiveRedirects   = 5
)

// archiveHTTPClient is the HTTP client used to download plugin archives.
// Original global: @0x14c751180 -> @0x14c7c03f0 (Transport: nil, Timeout: 0).
var archiveHTTPClient *http.Client

// archiveFetchDiag carries structured telemetry diagnostics for archive fetch
// and unpack operations (size=48).
type archiveFetchDiag struct {
	HTTPStatus int
	Stage      string
	Reason     string
	Attempts   int
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.init @0x14311fc40 pclntab_size=224 conf=high
func init() {
	errInvalidCachePath = errors.New("invalid marketplace cache path")
	dirSegmentRe = regexp.MustCompile(`^[A-Za-z0-9]([A-Za-z0-9._+-]*[A-Za-z0-9_+-])?$`)
	entryIDRe = regexp.MustCompile(`^[^/\s]+/plugin/[^/\s]+$`)
	archiveHTTPClient = &http.Client{
		// Folds init.func1 @0x14313b400 (size=160).
		CheckRedirect: func(req *http.Request, via []*http.Request) error {
			if len(via) >= maxArchiveRedirects {
				return fmt.Errorf("archive url redirected more than %d times", maxArchiveRedirects)
			}
			return checkArchiveURL(req.URL)
		},
	}
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.fetchArchiveWithDiag @0x143128560 pclntab_size=1856 conf=high
func fetchArchiveWithDiag(ctx context.Context, rawURL, expectedSHA256 string) ([]byte, archiveFetchDiag, error) {
	if expectedSHA256 == "" {
		return nil, archiveFetchDiag{
			Stage:  "url_validation",
			Reason: "missing_sha256",
		}, errors.New("archive has no sha256 to verify against")
	}
	u, err := url.Parse(rawURL)
	if err != nil {
		return nil, archiveFetchDiag{
			Stage:  "url_validation",
			Reason: "invalid_url",
		}, fmt.Errorf("archive url is not a url: %w", err)
	}
	if err := checkArchiveURL(u); err != nil {
		return nil, archiveFetchDiag{
			Stage:  "url_validation",
			Reason: "non_https_url",
		}, err
	}

	start := time.Now()
	data, diag, err := fetchArchiveAttempt(ctx, rawURL, expectedSHA256, false)
	diag.Attempts = 1
	if err == nil || ctx.Err() != nil || time.Since(start) >= archiveRetryWindow {
		return data, diag, err
	}

	retryable := false
	switch diag.Reason {
	case "timeout", "network_error", "sha256_mismatch":
		retryable = true
	case "http_status_error":
		retryable = diag.HTTPStatus >= 500 && diag.HTTPStatus < 600
	}
	if !retryable {
		return data, diag, err
	}

	data, diag, err = fetchArchiveAttempt(ctx, rawURL, expectedSHA256, true)
	diag.Attempts = 2
	return data, diag, err
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.fetchArchiveAttempt @0x143128ca0 pclntab_size=1120 conf=high
func fetchArchiveAttempt(ctx context.Context, rawURL, expectedSHA256 string, noCache bool) ([]byte, archiveFetchDiag, error) {
	data, diag, err := downloadArchive(ctx, rawURL, noCache)
	if err != nil {
		return nil, diag, err
	}
	sum := sha256.Sum256(data)
	actual := hex.EncodeToString(sum[:])
	if actual != expectedSHA256 {
		diag.Stage = "sha256_verify"
		diag.Reason = "sha256_mismatch"
		return nil, diag, fmt.Errorf("archive %q does not match its checksum: expected %s, got %s", rawURL, expectedSHA256, actual)
	}
	return data, diag, nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.downloadArchive @0x143129100 pclntab_size=3712 conf=high
func downloadArchive(ctx context.Context, rawURL string, noCache bool) ([]byte, archiveFetchDiag, error) {
	reqCtx, cancel := context.WithTimeout(ctx, archiveAttemptTimeout)
	// Folds downloadArchive.deferwrap1 @0x14313ba40 (size=64).
	defer cancel()

	req, err := http.NewRequestWithContext(reqCtx, http.MethodGet, rawURL, nil)
	if err != nil {
		return nil, archiveFetchDiag{
			Stage:  "url_validation",
			Reason: "invalid_url",
		}, fmt.Errorf("failed to request archive %q: %w", rawURL, err)
	}
	req.Header.Set("User-Agent", codeassistclient.UserAgent(reqCtx, "", "", false))
	if noCache {
		req.Header.Set("Cache-Control", "no-cache")
	}

	resp, err := archiveHTTPClient.Do(req)
	if err != nil {
		reason := classifyHTTPFetchError(err)
		if strings.Contains(err.Error(), "is not https") {
			reason = "non_https_redirect"
		} else if strings.Contains(err.Error(), "redirected more than") {
			reason = "too_many_redirects"
		}
		return nil, archiveFetchDiag{
			Stage:  "http_download",
			Reason: reason,
		}, fmt.Errorf("failed to fetch archive %q: %w", rawURL, err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return nil, archiveFetchDiag{
			HTTPStatus: resp.StatusCode,
			Stage:      "http_download",
			Reason:     "http_status_error",
		}, fmt.Errorf("archive %q returned status %d", rawURL, resp.StatusCode)
	}

	data, err := io.ReadAll(io.LimitReader(resp.Body, maxArchiveBytes+1))
	if err != nil {
		return nil, archiveFetchDiag{
			HTTPStatus: resp.StatusCode,
			Stage:      "http_download",
			Reason:     classifyHTTPFetchError(err),
		}, fmt.Errorf("failed to read archive %q: %w", rawURL, err)
	}
	if len(data) > maxArchiveBytes {
		return nil, archiveFetchDiag{
			HTTPStatus: resp.StatusCode,
			Stage:      "http_download",
			Reason:     "archive_too_large",
		}, fmt.Errorf("archive %q is larger than %d bytes", rawURL, maxArchiveBytes)
	}
	return data, archiveFetchDiag{HTTPStatus: resp.StatusCode}, nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.checkArchiveURL @0x143129f80 pclntab_size=160 conf=high
func checkArchiveURL(u *url.URL) error {
	if u.Scheme != "https" {
		return fmt.Errorf("archive url %q is not https", u.Redacted())
	}
	return nil
}

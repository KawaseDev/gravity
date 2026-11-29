// Package language_server implements Antigravity's local backend server wiring,
// client selection, identity setup, and sign-in/account RPC handlers.
package language_server

import (
	"context"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"

	"github.com/google/uuid"
	"google.golang.org/protobuf/proto"

	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/installationid"
	"lsrestored/language_server/metadata_provider"
)

// defaultMetadata is used by setUpMetadataProvider when running in standalone mode
// with no pre-supplied metadata (original global @0x14c865e78, built in language_server.init @0x1439ec4e0
// from static Metadata_builder @0x144abab40).
var defaultMetadata = &commonpb.Metadata{
	IdeName:          "jetski",
	IdeVersion:       "1.11.0",
	ExtensionName:    "jetski",
	ExtensionVersion: "1.11.0",
}

// appDataDirFunc resolves the application data directory (corresponds to
// google3/third_party/oneharness/internal/fs/local.AppDataDir).
// Overridable in tests so real user profiles are never touched.
var appDataDirFunc = defaultAppDataDir

func defaultAppDataDir() (string, error) {
	if dir := os.Getenv("ANTIGRAVITY_APP_DATA_DIR"); dir != "" {
		return dir, nil
	}
	base, err := os.UserConfigDir()
	if err != nil {
		return "", err
	}
	return filepath.Join(base, "antigravity"), nil
}

// metadataStdin overrides os.Stdin for unit tests of setUpMetadataProvider.
var metadataStdin io.Reader = os.Stdin

// orig: google3/third_party/jetski/language_server/language_server.setUpInstallationID @0x143ab05c0 pclntab_size=2208 conf=high
func setUpInstallationID(ctx context.Context, logInstallationID bool) error {
	appDataDir, err := appDataDirFunc()
	if err != nil {
		return err
	}
	idPath := filepath.Join(appDataDir, "installation_id")
	data, err := os.ReadFile(idPath)
	if err == nil {
		if id, parseErr := uuid.ParseBytes(data); parseErr == nil {
			s := id.String()
			installationid.Set(s)
			if logInstallationID {
				log.Infof("Installation ID: %s", s)
			}
			return nil
		}
		// Original calls errorreport.ReportError(parseErr) and falls through to regenerate.
	} else if !errors.Is(err, os.ErrNotExist) {
		return err
	}

	if err := os.MkdirAll(appDataDir, 0o777); err != nil {
		return err
	}
	id, err := uuid.NewRandom()
	if err != nil {
		panic(err)
	}
	s := id.String()
	if err := os.WriteFile(idPath, []byte(s), 0o644); err != nil {
		return err
	}
	installationid.Set(s)
	if logInstallationID {
		log.Infof("Installation ID: %s", s)
	}
	return nil
}

// orig: google3/third_party/jetski/language_server/language_server.setUpMetadataProvider @0x143ab0e60 pclntab_size=1184 conf=high
func setUpMetadataProvider(ctx context.Context, metadata *commonpb.Metadata, standalone bool, productName string) error {
	_ = ctx
	if metadata == nil {
		if standalone {
			metadata = defaultMetadata
		} else {
			data, err := io.ReadAll(metadataStdin)
			if err != nil || len(data) == 0 {
				return fmt.Errorf("Failed to read initial metadata from stdin: %s", err)
			}
			metadata = &commonpb.Metadata{}
			if err := proto.Unmarshal(data, metadata); err != nil {
				return fmt.Errorf("Failed to unmarshal initial Protobuf metadata from stdin: %v", err)
			}
		}
	}

	if productName != "" && metadata.GetProductName() == "" {
		cloned := proto.Clone(metadata).(*commonpb.Metadata)
		cloned.ProductName = productName
		metadata = cloned
	}

	metadata_provider.Initialize(metadata)
	return nil
}

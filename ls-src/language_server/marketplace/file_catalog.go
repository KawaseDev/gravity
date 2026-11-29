package marketplace

import (
	"context"
	"fmt"
	"os"
	"strings"

	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
)

// fileCatalog serves a marketplace directly from a local marketplace.json file.
// Original type: marketplace.fileCatalog (size=32).
type fileCatalog struct {
	name string
	path string
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*fileCatalog).Source @0x14312cfe0 pclntab_size=32 conf=high
func (c *fileCatalog) Source() string {
	return c.path
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*fileCatalog).List @0x14312d000 pclntab_size=448 conf=high
func (c *fileCatalog) List(ctx context.Context) ([]*lspb.MarketplaceCustomization, error) {
	data, err := os.ReadFile(c.path)
	if err != nil {
		return nil, fmt.Errorf("failed to read marketplace %q: %w", c.path, err)
	}
	if len(data) > maxManifestBytes {
		return nil, fmt.Errorf("marketplace %q is larger than %d bytes", c.path, maxManifestBytes)
	}
	entries, _, _, err := parseManifest(ctx, c.name, data, true)
	if err != nil {
		return nil, err
	}
	return entries, nil
}

// orig: google3/third_party/jetski/language_server/marketplace/marketplace.(*fileCatalog).ResolveRename @0x14312d1c0 pclntab_size=672 conf=high
func (c *fileCatalog) ResolveRename(ctx context.Context, id string) (string, bool, error) {
	if !strings.HasPrefix(id, c.name+"/") {
		return "", false, nil
	}
	data, err := os.ReadFile(c.path)
	if err != nil {
		return "", false, fmt.Errorf("failed to read marketplace %q: %w", c.path, err)
	}
	if len(data) > maxManifestBytes {
		return "", false, fmt.Errorf("marketplace %q is larger than %d bytes", c.path, maxManifestBytes)
	}
	renames, err := parseManifestRenames(ctx, c.name, data)
	if err != nil {
		return "", false, err
	}
	target, ok := renames[id]
	return target, ok, nil
}

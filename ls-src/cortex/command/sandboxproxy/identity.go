package sandboxproxy

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"strconv"
	"strings"
	"time"

	"lsrestored/cortex/utils/authstore"
	netboxpb "lsrestored/gen/third_party/jetski/project_pb/netbox_config_go_proto"
	"lsrestored/internal/shim/log"
)

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.storeIdentityForKey @0x141455260 pclntab_size=640 conf=high
func storeIdentityForKey(auth *netboxpb.NetboxAuth, key string, store authstore.Store) error {
	idCfg := auth.GetIdentity()
	if idCfg == nil {
		return nil
	}
	cfg := convertAuthConfig(auth)
	if cfg == nil {
		return errors.New("auth entry declares no credential mechanism to authenticate the identity probe")
	}
	req, err := newIdentityRequest(idCfg)
	if err != nil {
		return err
	}
	if err := cfg.Inject(req, key, store, nil); err != nil {
		return fmt.Errorf("failed to authenticate identity probe: %w", err)
	}
	val, err := doIdentityProbe(req, idCfg.GetJsonPath())
	if err != nil {
		return err
	}
	return store.Set(key+"_IDENTITY", val)
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.storeIdentityWithBearer @0x1414554e0 pclntab_size=608 conf=high
func storeIdentityWithBearer(idCfg *netboxpb.IdentityProbeConfig, bearerToken, key string, store authstore.Store) error {
	if idCfg == nil {
		return nil
	}
	req, err := newIdentityRequest(idCfg)
	if err != nil {
		return err
	}
	req.Header.Set("Authorization", "Bearer "+bearerToken)
	val, err := doIdentityProbe(req, idCfg.GetJsonPath())
	if err != nil {
		return err
	}
	return store.Set(key+"_IDENTITY", val)
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.newIdentityRequest @0x141455740 pclntab_size=416 conf=high
func newIdentityRequest(idCfg *netboxpb.IdentityProbeConfig) (*http.Request, error) {
	req, err := http.NewRequestWithContext(context.Background(), http.MethodGet, idCfg.GetUrl(), nil)
	if err != nil {
		return nil, fmt.Errorf("invalid identity probe URL: %w", err)
	}
	req.Header.Set("Accept", "application/json")
	return req, nil
}

// Folded artifacts:
//   - doIdentityProbe.func1 @0x1414749a0 (pclntab_size=32)
//   - doIdentityProbe.deferwrap1 @0x141472c40 (pclntab_size=64)
//
// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.doIdentityProbe @0x1414558e0 pclntab_size=1280 conf=high
func doIdentityProbe(req *http.Request, fieldPath string) (string, error) {
	client := &http.Client{
		Timeout: 10 * time.Second,
		CheckRedirect: func(*http.Request, []*http.Request) error {
			return http.ErrUseLastResponse
		},
	}
	resp, err := client.Do(req)
	if err != nil {
		return "", fmt.Errorf("identity probe request failed: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return "", fmt.Errorf("identity probe returned %s", resp.Status)
	}
	body, err := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	if err != nil {
		return "", fmt.Errorf("failed to read identity probe response: %w", err)
	}
	val, err := jsonPathValue(body, fieldPath)
	if err != nil {
		return "", fmt.Errorf("identity probe response: %w", err)
	}
	return val, nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.credentialStillValid @0x141455de0 pclntab_size=960 conf=high
func credentialStillValid(ctx context.Context, rule AuthRule, store authstore.Store) bool {
	if rule.Identity == nil || store == nil {
		return false
	}
	req, err := newIdentityRequest(rule.Identity)
	if err != nil {
		return false
	}
	if rule.usingLegacy && !hostCoveredBy(req.URL.Hostname(), rule.legacyHosts) {
		return false
	}
	req = req.WithContext(ctx)
	cfg := rule.Config
	if oauthCfg, ok := cfg.(OAuth2Config); ok {
		oauthCfg.Interactive = false
		cfg = oauthCfg
	}
	if cfg == nil {
		return false
	}
	if err := cfg.Inject(req, rule.StorageKey, store, nil); err != nil {
		return false
	}
	_, err = doIdentityProbe(req, rule.Identity.GetJsonPath())
	return err == nil
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.storeIdentityBestEffort @0x1414561a0 pclntab_size=288 conf=high
func storeIdentityBestEffort(auth *netboxpb.NetboxAuth, key string, store authstore.Store) {
	if err := storeIdentityForKey(auth, key, store); err != nil {
		log.Warningf("Failed to fetch account identity (display only, sign-in unaffected): %v", err)
	}
}

// orig: google3/third_party/jetski/cortex/command/sandboxproxy/sandboxproxy.jsonPathValue @0x1414562c0 pclntab_size=1408 conf=high
func jsonPathValue(body []byte, path string) (string, error) {
	var root any
	if err := json.Unmarshal(body, &root); err != nil {
		return "", fmt.Errorf("not valid JSON: %w", err)
	}
	cur := root
	for _, seg := range strings.Split(path, ".") {
		obj, ok := cur.(map[string]any)
		if !ok {
			return "", fmt.Errorf("field %q of path %q is not an object", seg, path)
		}
		next, ok := obj[seg]
		if !ok {
			return "", fmt.Errorf("field %q of path %q not found", seg, path)
		}
		cur = next
	}
	switch v := cur.(type) {
	case string:
		if v == "" {
			return "", fmt.Errorf("field at path %q is empty", path)
		}
		return v, nil
	case float64:
		return strconv.FormatFloat(v, 'f', -1, 64), nil
	default:
		return "", fmt.Errorf("field at path %q is not a string or number", path)
	}
}

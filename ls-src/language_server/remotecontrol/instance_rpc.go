package remotecontrol

import (
	"bytes"
	"context"
	"crypto/tls"
	"fmt"
	"io"
	"net/http"
	"strings"

	"google.golang.org/protobuf/encoding/protojson"
	"google.golang.org/protobuf/proto"
	"google.golang.org/protobuf/types/known/fieldmaskpb"

	apipb "lsrestored/gen/devtools/jetski/boq/api/proto/api_go_proto"
	"lsrestored/internal/shim/log"
	"lsrestored/language_server/code_assist_client/codeassistclient"
)

// orig: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.UpdateInstanceMetadata @0x1430b6180 pclntab_size=3136 conf=high
// folds: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.UpdateInstanceMetadata.deferwrap1 @0x1430cd660 pclntab_size=64
func UpdateInstanceMetadata(ctx context.Context, proxyURL, instanceID, newName string, authProvider codeassistclient.AuthProvider) error {
	if strings.TrimSpace(newName) == "" {
		return fmt.Errorf("newName is empty")
	}
	if proxyURL == "" {
		return fmt.Errorf("proxyURL is empty")
	}
	if !strings.HasPrefix(proxyURL, "http://") && !strings.HasPrefix(proxyURL, "https://") {
		proxyURL = "https://" + proxyURL
	}

	var httpClient *http.Client
	if authProvider != nil {
		var err error
		httpClient, err = authProvider.GetHTTPClient(ctx, nil)
		if err != nil {
			log.ErrorContextf(ctx, "%s Failed to get HTTP client from auth provider: %v", logTag(instanceID), err)
		}
	}
	if httpClient == nil {
		httpClient = &http.Client{
			Transport: &http.Transport{
				TLSClientConfig: &tls.Config{
					InsecureSkipVerify: shouldSkipTLSVerify(proxyURL),
				},
			},
		}
	}

	reqProto := &apipb.UpdateInstanceRequest{
		InstanceId: proto.String(instanceID),
		Metadata: &apipb.InstanceMetadata{
			Name: proto.String(newName),
		},
		UpdateMask: &fieldmaskpb.FieldMask{
			Paths: []string{"metadata.name"},
		},
	}
	body, err := protojson.Marshal(reqProto)
	if err != nil {
		return fmt.Errorf("failed to marshal request: %w", err)
	}

	endpoint := proxyURL + "/v1internal:updateInstance"
	httpReq, err := http.NewRequestWithContext(ctx, http.MethodPost, endpoint, bytes.NewReader(body))
	if err != nil {
		return fmt.Errorf("failed to create HTTP request: %w", err)
	}

	httpReq.Header.Set("Content-Type", "application/json")
	if authProvider != nil {
		authProvider.SetHTTPHeaders(httpReq)
	}

	resp, err := httpClient.Do(httpReq)
	if err != nil {
		return fmt.Errorf("failed to send request: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		respBody, _ := io.ReadAll(resp.Body)
		return fmt.Errorf("request failed with status %d: %s", resp.StatusCode, string(respBody))
	}
	return nil
}

// orig: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.DeleteInstance @0x1430b6dc0 pclntab_size=3008 conf=high
// folds: google3/third_party/jetski/language_server/remotecontrol/remotecontrol.DeleteInstance.deferwrap1 @0x1430cd6a0 pclntab_size=64
func DeleteInstance(ctx context.Context, proxyURL, instanceID string, authProvider codeassistclient.AuthProvider) error {
	if proxyURL == "" {
		return fmt.Errorf("proxyURL is empty")
	}
	if instanceID == "" {
		return fmt.Errorf("instanceID is empty")
	}
	if !strings.HasPrefix(proxyURL, "http://") && !strings.HasPrefix(proxyURL, "https://") {
		proxyURL = "https://" + proxyURL
	}

	var httpClient *http.Client
	if authProvider != nil {
		var err error
		httpClient, err = authProvider.GetHTTPClient(ctx, nil)
		if err != nil {
			log.ErrorContextf(ctx, "%s Failed to get HTTP client from auth provider: %v", logTag(instanceID), err)
		}
	}
	if httpClient == nil {
		httpClient = &http.Client{
			Transport: &http.Transport{
				TLSClientConfig: &tls.Config{
					InsecureSkipVerify: shouldSkipTLSVerify(proxyURL),
				},
			},
		}
	}

	reqProto := &apipb.DeleteInstanceRequest{
		InstanceId: proto.String(instanceID),
	}
	body, err := protojson.Marshal(reqProto)
	if err != nil {
		return fmt.Errorf("failed to marshal request: %w", err)
	}

	endpoint := proxyURL + "/v1internal:deleteInstance"
	httpReq, err := http.NewRequestWithContext(ctx, http.MethodPost, endpoint, bytes.NewReader(body))
	if err != nil {
		return fmt.Errorf("failed to create HTTP request: %w", err)
	}

	httpReq.Header.Set("Content-Type", "application/json")
	if authProvider != nil {
		authProvider.SetHTTPHeaders(httpReq)
	}

	resp, err := httpClient.Do(httpReq)
	if err != nil {
		return fmt.Errorf("failed to send request: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		respBody, _ := io.ReadAll(resp.Body)
		return fmt.Errorf("request failed with status %d: %s", resp.StatusCode, string(respBody))
	}
	_, _ = io.Copy(io.Discard, resp.Body)
	return nil
}

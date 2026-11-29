package codeassistclient

import (
	"encoding/base64"
	"encoding/json"
	"fmt"
	"strings"

	"golang.org/x/oauth2"
)

// OIDCClaims represents the subset of OIDC ID token JWT payload claims decoded by Antigravity.
type OIDCClaims struct {
	Subject string `json:"sub,omitempty"`
	Email   string `json:"email,omitempty"`
	Name    string `json:"name,omitempty"`
}

// parseIDToken decodes the unverified payload segment of a JWT ID token.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.parseIDToken @0x142d57bc0 pclntab_size=608 conf=high
func parseIDToken(idToken string) (*OIDCClaims, error) {
	parts := strings.Split(idToken, ".")
	if len(parts) != 3 {
		return nil, fmt.Errorf("invalid token format")
	}
	payload, err := base64.RawURLEncoding.DecodeString(parts[1])
	if err != nil {
		return nil, fmt.Errorf("failed to decode payload: %w", err)
	}
	var claims OIDCClaims
	if err := json.Unmarshal(payload, &claims); err != nil {
		return nil, fmt.Errorf("failed to unmarshal claims: %w", err)
	}
	return &claims, nil
}

// ExtractOIDCClaims extracts and decodes OIDC claims from the oauth2.Token's "id_token" extra field.
// orig: google3/third_party/jetski/language_server/code_assist_client/codeassistclient.ExtractOIDCClaims @0x142d57e20 pclntab_size=384 conf=high
func ExtractOIDCClaims(token *oauth2.Token) (*OIDCClaims, error) {
	if token == nil {
		return nil, fmt.Errorf("token is nil")
	}
	idToken, _ := token.Extra("id_token").(string)
	if idToken == "" {
		return nil, fmt.Errorf("id_token not found in token extra fields")
	}
	return parseIDToken(idToken)
}

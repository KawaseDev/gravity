package metadata_provider

import (
	"errors"
	"fmt"
	"strconv"
	"strings"
	"unicode/utf8"
)

// Local faithful port of OUT-package google3/third_party/jetski/go_utils/go_utils.ParseIdeVersion
// (@0x140b8ab40) and its supporting semver helpers (ParseJetBrainsVersion @0x140b89900,
// ParseVersion @0x140b891a0, Version.String @0x140b88f00, ParseGenericIdentifier @0x140b88e00,
// ParseNumericIdentifier @0x140b88ce0, ValidateIdentifier @0x140b88b60).
// Kept private here because go_utils/go_utils is OUT of restoration scope in COVERAGE.csv.

type semverVersion struct {
	major      uint64
	minor      uint64
	patch      uint64
	prerelease []string
	build      []string
}

func (v semverVersion) String() string {
	out := fmt.Sprintf("%d.%d.%d", v.major, v.minor, v.patch)
	if len(v.prerelease) > 0 {
		out += "-" + strings.Join(v.prerelease, ".")
	}
	if len(v.build) > 0 {
		out += "+" + strings.Join(v.build, ".")
	}
	return out
}

func validateIdentifier(s string) error {
	if s == "" {
		return errors.New("identifier cannot be empty string")
	}
	for _, r := range s {
		if (r >= '0' && r <= '9') || (r >= 'a' && r <= 'z') || (r >= 'A' && r <= 'Z') || r == '-' {
			continue
		}
		return fmt.Errorf("invalid character %q in identifier %s", r, s)
	}
	return nil
}

func parseNumericIdentifier(s string) (uint64, error) {
	if err := validateIdentifier(s); err != nil {
		return 0, err
	}
	if s == "0" {
		return 0, nil
	}
	r, _ := utf8.DecodeRuneInString(s)
	if r == '0' {
		return 0, fmt.Errorf("non-zero numeric identifiers cannot start with 0: %s", s)
	}
	return strconv.ParseUint(s, 10, 64)
}

func parseGenericIdentifier(s string) (string, error) {
	allDigits := true
	for _, r := range s {
		if r < '0' || r > '9' {
			allDigits = false
			break
		}
	}
	if allDigits {
		n, err := parseNumericIdentifier(s)
		if err != nil {
			return "", err
		}
		return strconv.FormatUint(n, 10), nil
	}
	if err := validateIdentifier(s); err != nil {
		return "", err
	}
	return s, nil
}

func parseVersion(raw string, normalizeOddMinor bool) (semverVersion, error) {
	raw = strings.TrimPrefix(raw, "Visual Studio Code ")
	var v semverVersion

	plusParts := strings.SplitN(raw, "+", 2)
	if len(plusParts) > 1 {
		buildParts := strings.Split(plusParts[1], ".")
		v.build = make([]string, len(buildParts))
		for i, part := range buildParts {
			if err := validateIdentifier(part); err != nil {
				return semverVersion{}, err
			}
			v.build[i] = part
		}
	}

	dashParts := strings.SplitN(plusParts[0], "-", 2)
	if len(dashParts) > 1 {
		preParts := strings.Split(dashParts[1], ".")
		v.prerelease = make([]string, len(preParts))
		for i, part := range preParts {
			id, err := parseGenericIdentifier(part)
			if err != nil {
				return semverVersion{}, err
			}
			v.prerelease[i] = id
		}
	}

	coreParts := strings.Split(dashParts[0], ".")
	if len(coreParts) != 3 {
		return semverVersion{}, fmt.Errorf("failed to parse version %s: must have exactly major.minor.patch", raw)
	}

	major, err := parseNumericIdentifier(coreParts[0])
	if err != nil {
		return semverVersion{}, fmt.Errorf("failed to parse major version: %w", err)
	}
	v.major = major

	minor, err := parseNumericIdentifier(coreParts[1])
	if err != nil {
		return semverVersion{}, fmt.Errorf("failed to parse minor version: %w", err)
	}
	if normalizeOddMinor && minor%2 == 1 {
		minor--
	}
	v.minor = minor

	patch, err := parseNumericIdentifier(coreParts[2])
	if err != nil {
		return semverVersion{}, fmt.Errorf("failed to parse patch version: %w", err)
	}
	v.patch = patch

	return v, nil
}

func parseJetBrainsVersion(ideVersion, extensionVersion string) (semverVersion, error) {
	v, err := parseVersion(ideVersion, true)
	if err == nil {
		return v, nil
	}
	v, err = parseVersion(extensionVersion, true)
	if err != nil {
		return semverVersion{}, err
	}
	return v, nil
}

func parseIdeVersion(productName, ideVersion, extensionVersion string) (string, error) {
	normalizedProduct := strings.ToLower(strings.TrimSpace(productName))
	var (
		parsed semverVersion
		err    error
	)
	if normalizedProduct == "ide" {
		parsed, err = parseJetBrainsVersion(ideVersion, extensionVersion)
	} else {
		parsed, err = parseVersion(ideVersion, false)
	}
	if err != nil {
		if normalizedProduct == "cli" || normalizedProduct == "hub" {
			return ideVersion, nil
		}
		return ideVersion, fmt.Errorf("failed to parse IDE version %s for product %s: %w", ideVersion, productName, err)
	}
	return parsed.String(), nil
}

package authstore

import (
	"errors"
	"os"
)

// Errors mirroring vendored google3/third_party/golang/github_com/zalando/go_keyring/v/v0/keyring:
//   - keyring.ErrNotFound      @ 0x14c7580d0: "secret not found in keyring"
//   - keyring.ErrSetDataTooBig @ 0x14c7580e0: "data passed to Set was too big"
var (
	errKeyringNotFound      = errors.New("secret not found in keyring")
	errKeyringSetDataTooBig = errors.New("data passed to Set was too big")
)

// Windows Credential Manager limits enforced by vendored zalando/go-keyring
// keyring.windowsKeychain.Set @ 0x14115c2e0:
//   - len(secret) > 2560 (0xa00, CRED_MAX_CREDENTIAL_BLOB_SIZE) -> ErrSetDataTooBig
//   - len(service) >= 512 (0x200) -> ErrSetDataTooBig
//
// TargetName in wincred is formatted as service + ":" + user.
const (
	windowsKeychainMaxSecretBytes  = 2560 // 0xa00
	windowsKeychainMaxServiceBytes = 512  // 0x200
)

// keyringBackend abstracts the package-level provider interface of vendored
// zalando/go-keyring (glob[0x14c7580c0]) without introducing external module
// dependencies or accessing the host OS credential manager.
type keyringBackend interface {
	Get(service, user string) (string, error)
	Set(service, user, password string) error
	Delete(service, user string) error
}

// stubKeyringBackend is the default non-intrusive OS-stub backend.
// It never touches Windows Credential Manager / macOS Keychain / Secret Service,
// causing keychainAvailable() to fail cleanly and fall back to file-based storage
// unless another keyringBackend is injected.
type stubKeyringBackend struct{}

func (stubKeyringBackend) Get(service, user string) (string, error) {
	return "", errors.New("OS keyring backend not linked (stub)")
}

func (stubKeyringBackend) Set(service, user, password string) error {
	return errors.New("OS keyring backend not linked (stub)")
}

func (stubKeyringBackend) Delete(service, user string) error {
	return errors.New("OS keyring backend not linked (stub)")
}

// activeKeyring is the package-level keyring provider (mirrors keyring.provider @ 0x14c7580c0).
var activeKeyring keyringBackend = stubKeyringBackend{}

// userConfigDir wraps os.UserConfigDir so unit tests can redirect storage paths
// without touching real profile directories.
var userConfigDir = os.UserConfigDir

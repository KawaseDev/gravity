package mperrors

// UserVisibleError carries an error message intended to be surfaced directly to
// end users along with an associated HTTP status code and optional internal cause
// (RTTI @0x14a3a6910, size=40).
type UserVisibleError struct {
	Message        string
	HTTPStatusCode int
	Internal       error
}

// Error returns the user-visible error message.
// orig: google3/cloud/developer_experience/cloudcode/pkg/modelproxy/mperrors.(*UserVisibleError).Error @0x142c6d440 pclntab_size=32 conf=high
func (e *UserVisibleError) Error() string {
	return e.Message
}

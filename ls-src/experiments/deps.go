package experiments

import (
	"context"
	"errors"
	"reflect"

	"lsrestored/internal/shim/log"
)

// Sibling-package hooks to wire once go_utils/errorreport and oneharness/internal/goutils are restored.
var (
	// ReportErrorContextFn hooks google3/third_party/jetski/go_utils/errorreport/errorreport.ReportErrorContext @0x140b6d0a0.
	ReportErrorContextFn = func(ctx context.Context, err error) {
		if err == nil || errors.Is(err, context.Canceled) {
			return
		}
		log.ErrorContext(ctx, err)
	}
)

// isNil mirrors google3/third_party/oneharness/internal/goutils/goutils.IsNil @0x140b5fe20
// and goutils.isNilStruct @0x140b5fc00, detecting untyped nil, typed-nil reference kinds,
// and single-embedded-field wrapper structs whose embedded field is nil.
func isNil(v any) bool {
	if v == nil {
		return true
	}
	return isNilValue(reflect.ValueOf(v))
}

func isNilValue(v reflect.Value) bool {
	if !v.IsValid() {
		return true
	}
	switch v.Kind() {
	case reflect.Chan, reflect.Func, reflect.Interface, reflect.Map, reflect.Pointer, reflect.Slice:
		return v.IsNil()
	case reflect.UnsafePointer:
		return v.Pointer() == 0
	case reflect.Struct:
		if v.NumField() == 1 && v.Type().Field(0).Anonymous {
			return isNilValue(v.Field(0))
		}
		return false
	default:
		return false
	}
}

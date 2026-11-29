package cel

import (
	"regexp"
	"strconv"
	"strings"

	"google.golang.org/protobuf/proto"

	logrecord_go_proto "lsrestored/gen/logs/java/logrecord_go_proto"
)

// Package-level compiled stacktrace regexes initialized in cel.init.
// orig: google3/devtools/jetski/telemetry/cel/cel.init @0x14367a800 pclntab_size=192 conf=high
var (
	goFuncLineRegex = regexp.MustCompile(`^(.+)\((.*)\)$`)
	goFileLineRegex = regexp.MustCompile(`^\t(.+):(\d+)(?: \+0x[0-9a-fA-F]+)?$`)
	jsLineColRegex  = regexp.MustCompile(`:\d+(:\d+)?$`)
)

type javaStackFrame struct {
	funcName string
	file     string
	lineNum  int32
}

// parseGoStacktrace parses a Go stacktrace string into a header summary and stack frames.
// orig: google3/devtools/jetski/telemetry/cel/cel.parseGoStacktrace @0x14367be00 pclntab_size=1728 conf=high
func parseGoStacktrace(stacktrace string) (string, []javaStackFrame) {
	lines := strings.Split(stacktrace, "\n")

	var headerLines []string
	var frames []javaStackFrame
	inHeader := true

	for i := 0; i < len(lines); i++ {
		line := lines[i]
		if strings.TrimSpace(line) == "" {
			continue
		}

		if inHeader {
			if !goFuncLineRegex.MatchString(line) && !strings.HasPrefix(line, "created by ") {
				if len(headerLines) > 0 &&
					strings.HasPrefix(line, "goroutine ") &&
					strings.Contains(line, "[") &&
					strings.HasSuffix(line, ":") {
					continue
				}
				headerLines = append(headerLines, line)
				continue
			}
			inHeader = false
		}

		var fileLine string
		if i+1 < len(lines) && strings.HasPrefix(lines[i+1], "\t") {
			fileLine = lines[i+1]
			i++
		}

		file := "unknown"
		var lineNum int32
		if fileLine != "" {
			if matches := goFileLineRegex.FindStringSubmatch(fileLine); len(matches) > 2 {
				file = matches[1]
				if n, err := strconv.Atoi(matches[2]); err == nil {
					lineNum = int32(n)
				}
			}
		}

		funcName := line
		if matches := goFuncLineRegex.FindStringSubmatch(line); len(matches) > 1 {
			funcName = matches[1]
		}

		frames = append(frames, javaStackFrame{
			funcName: funcName,
			file:     file,
			lineNum:  lineNum,
		})
	}

	header := strings.Join(headerLines, "\n")
	if header == "" {
		header = "Go Stacktrace"
	}
	return header, frames
}

// parseJSStacktrace parses a V8/Chrome ("at ...") or Firefox/Safari ("fn@url:line:col") JS stacktrace.
// Returns (nil, false) if any line matches a Go file:line entry; otherwise returns (frames, true).
// orig: google3/devtools/jetski/telemetry/cel/cel.parseJSStacktrace @0x14367c4c0 pclntab_size=992 conf=high
func parseJSStacktrace(stacktrace string) ([]javaStackFrame, bool) {
	lines := strings.Split(stacktrace, "\n")
	var frames []javaStackFrame

	for _, line := range lines {
		if goFileLineRegex.MatchString(line) {
			return nil, false
		}

		trimmed := strings.TrimSpace(line)
		var funcName string
		if rest, ok := strings.CutPrefix(trimmed, "at "); ok {
			if !jsLineColRegex.MatchString(rest) {
				funcName, _, _ = strings.Cut(rest, " (")
			}
		} else {
			before, after, found := strings.Cut(trimmed, "@")
			if !found || !jsLineColRegex.MatchString(after) || strings.ContainsAny(before, " \t/\\:") {
				continue
			}
			funcName = before
		}

		if funcName == "" {
			funcName = "<anonymous>"
		}
		frames = append(frames, javaStackFrame{
			funcName: funcName,
			file:     "unknown",
		})
	}

	return frames, true
}

// filterInternalFrames strips leading internal runtime/telemetry/utility frames.
// If all frames are internal, returns the original slice unchanged.
// orig: google3/devtools/jetski/telemetry/cel/cel.filterInternalFrames @0x14367c8a0 pclntab_size=544 conf=high
func filterInternalFrames(frames []javaStackFrame) []javaStackFrame {
	internalPrefixes := [7]string{
		"runtime.",
		"google3/third_party/jetski/go_utils/",
		"google3/third_party/jetski/go_utils.",
		"google3/third_party/jetski/connect_utils/",
		"google3/third_party/jetski/connect_utils.",
		"google3/devtools/jetski/telemetry/client/",
		"google3/devtools/jetski/telemetry/client.",
	}

	i := 0
	for i < len(frames) {
		isInternal := false
		for _, prefix := range internalPrefixes {
			if strings.HasPrefix(frames[i].funcName, prefix) {
				isInternal = true
				break
			}
		}
		if !isInternal {
			break
		}
		i++
	}

	filtered := frames[i:]
	if len(filtered) == 0 {
		return frames
	}
	return filtered
}

// buildThrowableProto converts a JS or Go stacktrace into a Java ThrowableProto.
// orig: google3/devtools/jetski/telemetry/cel/cel.buildThrowableProto @0x14367cac0 pclntab_size=1312 conf=high
func buildThrowableProto(errorType, message, stacktrace string) *logrecord_go_proto.ThrowableProto {
	frames, ok := parseJSStacktrace(stacktrace)
	if !ok {
		_, frames = parseGoStacktrace(stacktrace)
		frames = filterInternalFrames(frames)
	}

	var elements []*logrecord_go_proto.ThrowableBlockProto_StackTraceElement
	for _, frame := range frames {
		var declaringClass, methodName string
		if idx := strings.LastIndex(frame.funcName, "."); idx >= 0 {
			declaringClass = frame.funcName[:idx]
			methodName = frame.funcName[idx+1:]
		} else {
			declaringClass = frame.funcName
			methodName = frame.funcName
		}

		elements = append(elements, &logrecord_go_proto.ThrowableBlockProto_StackTraceElement{
			DeclaringClass: proto.String(declaringClass),
			MethodName:     proto.String(methodName),
			FileName:       proto.String(frame.file),
			LineNumber:     proto.Int32(frame.lineNum),
		})
	}

	outermost := &logrecord_go_proto.ThrowableBlockProto{
		OriginalClass:     proto.String(errorType),
		Message:           proto.String(message),
		Stacktraceelement: elements,
	}
	return &logrecord_go_proto.ThrowableProto{
		Outermost: outermost,
	}
}

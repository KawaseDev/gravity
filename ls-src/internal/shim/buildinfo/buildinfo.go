// Package buildinfo holds the linker-stamped (-X) build variables recovered from
// google3/base/go/build and main in backend-research/language-server.exe.
// All values below were extracted directly from the .data string-header table
// at 0x14c753bc0..0x14c7540c0 and verified against google3/base/go/build.{map.init.0,ClientInfo,Summary}.
package buildinfo

// Linker-stamped build variables from backend-research/language-server.exe.
// Each variable lists its .data VA, pointed .rdata VA, and byte length.
var (
	// JetboxVersion: .data 0x14c753bc0 -> .rdata 0x1449d1bf8 len 7 (read by main.main)
	JetboxVersion = "0.0.0.0"

	// GoToolchainDir: .data 0x14c753da0 -> .rdata 0x1449e3730 len 17
	GoToolchainDir = "third_party/go/gc"

	// RuntimeVersion: .data 0x14c753db0 -> .rdata 0x144a4b100 len 85
	RuntimeVersion = "go1.28-20261102-RC01 cl/1012564305 +298f53e483 X:boringcrypto,nogolistexportnewformat"

	// GoDebugDefault: .data 0x14c753e90 -> .rdata 0x144a55d00 len 114
	// (read by runtime.{godebugNotify,parseRuntimeDebugVars,reparsedebugvars})
	GoDebugDefault = "cryptocustomrand=1,httpservecontentkeepheaders=1,randseednop=0,rsa1024min=0,x509negativeserial=1,x509usepolicies=0"

	// BuildLocation: .data 0x14c753f40 -> .rdata 0x144a54500 len 106 (default "redacted@redacted:.")
	BuildLocation = "kokoro-dedicated@libaz13.prod.google.com:/google/src/cloud/buildrabbit-username/buildrabbit-client/google3"

	// BuildTool: .data 0x14c753f50 -> .rdata 0x144a0b660 len 56 (default "unknown")
	BuildTool = "Blaze, release blaze-2026.11.17-1 (mainline @1023177556)"

	// BuildDirectory: .data 0x14c753f60 -> .rdata 0x144a15000 len 65 (default ".")
	BuildDirectory = "/google/src/cloud/buildrabbit-username/buildrabbit-client/google3"

	// BuildHost: .data 0x14c753f70 -> .rdata 0x1449f4f90 len 23 (default "redacted")
	BuildHost = "libaz13.prod.google.com"

	// BuildLabel: .data 0x14c753f80 -> .rdata 0x1449cfe83 len 0 (default "")
	BuildLabel = ""

	// BuildClient: .data 0x14c753f90 -> .rdata 0x1449d1bd0 len 7 (default "redacted")
	BuildClient = "(SrcFS)"

	// BuildTimestamp: .data 0x14c753fa0 -> .rdata 0x1449d1c50 len 10 (default "0")
	BuildTimestamp = "1795794371"

	// BuildChangelist: .data 0x14c753fb0 -> .rdata 0x1449d1c40 len 10 (default "")
	// Wire-visible: read directly by codeassistclient.userAgent to emit "cl=1031268331",
	// and by main.main (--version) and protobuf/internal/detrand.init.0.
	BuildChangelist = "1031268331"

	// BuildChangelistMint: .data 0x14c753fc0 -> .rdata 0x1449cfe84 len 1 (default "unknown"; "1"="mint", "0"="modified")
	BuildChangelistMint = "1"

	// BuildDepotPath: .data 0x14c753fd0 -> .rdata 0x144a150a0 len 68 (default "redacted")
	BuildDepotPath = "//depot/branches/antigravity_web_release_branch/1030397722.1/google3"

	// BuildTarget: .data 0x14c753fe0 -> .rdata 0x144a0b620 len 56 (default "unknown")
	BuildTarget = "//third_party/jetski/cmd/language_server:language_server"

	// BuildCompiler: .data 0x14c753ff0 -> .rdata 0x144a09aa0 len 48 (default "unknown")
	BuildCompiler = "//third_party/go/gc:gc_linux_amd64_windows_amd64"

	// BuildID: .data 0x14c754000 -> .rdata 0x1449fc6c0 len 36 (default "unknown")
	BuildID = "c2636c05-d9cd-4220-9f84-452367e2556c"

	// BuildPGOProfile: .data 0x14c754010 -> .rdata 0x1449cff0c len 4 (default "unknown")
	BuildPGOProfile = "none"

	// BuildGoProtobufOFSOverrides: .data 0x14c754020 -> .rdata 0x1449cff14 len 4 (default "unknown")
	BuildGoProtobufOFSOverrides = "none"

	// BuildMode: .data 0x14c754030 -> .rdata 0x1449cff28 len 5 (default "unknown")
	BuildMode = "plain"

	// BuildToolchain: .data 0x14c754040 -> .rdata 0x144a09ae0 len 48 (default "unknown")
	BuildToolchain = "//third_party/go/gc:gc_linux_amd64_windows_amd64"

	// BuildGoExperiment: .data 0x14c754050 -> .rdata 0x144a4afe0 len 82 (default "unknown")
	BuildGoExperiment = "boringcrypto,greenteagc,mapsplitgroup,nogolistexportnewformat,randomizedheapbase64"

	// BuildCitcSnapshot / WorkspaceInfo fields: .data 0x14c754060..0x14c754090 (default "unknown")
	BuildCitcSnapshot = "unknown"
	BuildCitcField1   = "unknown"
	BuildCitcField2   = "unknown"
	BuildCitcField3   = "unknown"

	// BuildSourceURI: .data 0x14c7540a0 -> .rdata 0x144a569e0 len 123 (default "unknown")
	BuildSourceURI = "googlefile:/google_src/files/1031268331/depot/branches/antigravity_web_release_branch/1030397722.1/OVERLAY_READONLY/google3"

	// BuildCoverage: .data 0x14c7540b0 -> .rdata 0x1449cfe86 len 1 (default "0")
	BuildCoverage = "0"

	// BuildBaselineChangelist: .data 0x14c7540c0 -> .rdata 0x1449d1c30 len 10 (default "")
	BuildBaselineChangelist = "1030397722"
)

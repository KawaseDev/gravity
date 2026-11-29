# Cross-OS build script for the restored Antigravity Agent v2 Language Server.
# Generates the Go 1.27 TLS ClientHello overlay (100% Go 1.28 wire parity) and
# builds native binaries for Windows, Linux, and macOS into ls-src/bin/.
param(
    [string[]]$Targets = @("windows/amd64", "linux/amd64", "linux/arm64", "darwin/amd64", "darwin/arm64")
)

$ErrorActionPreference = "Stop"
$lsSrc = Split-Path -Parent $PSScriptRoot
Push-Location $lsSrc
try {
    Write-Host "[1/2] Generating Go 1.27 -> 1.28 TLS ClientHello overlay..." -ForegroundColor Cyan
    go run ./tools/tlsoverlay
    if ($LASTEXITCODE -ne 0) { throw "tlsoverlay failed" }

    $overlay = Join-Path $lsSrc "_work\tlsoverlay\overlay.json"
    New-Item -ItemType Directory -Force -Path (Join-Path $lsSrc "bin") | Out-Null

    Write-Host "[2/2] Building targets: $($Targets -join ', ')" -ForegroundColor Cyan
    foreach ($t in $Targets) {
        $parts = $t.Split("/")
        $goos = $parts[0]
        $goarch = $parts[1]
        $ext = ""
        if ($goos -eq "windows") { $ext = ".exe" }

        $outName = "language-server-restored-$goos-$goarch$ext"
        $outPath = Join-Path $lsSrc "bin\$outName"

        $env:GOOS = $goos
        $env:GOARCH = $goarch
        $env:CGO_ENABLED = "0"
        Write-Host "  Building $goos/$goarch -> bin\$outName"
        go build -overlay $overlay -o $outPath ./cmd/language_server
        if ($LASTEXITCODE -ne 0) { throw "Build failed for $t" }

        if ($goos -eq "windows" -and $goarch -eq "amd64") {
            Copy-Item -Force $outPath (Join-Path $lsSrc "bin\language-server-restored.exe")
        }
    }
    Remove-Item Env:GOOS -ErrorAction SilentlyContinue
    Remove-Item Env:GOARCH -ErrorAction SilentlyContinue
    Remove-Item Env:CGO_ENABLED -ErrorAction SilentlyContinue
    Write-Host "ALL TARGETS BUILT SUCCESSFULLY." -ForegroundColor Green
} finally {
    Pop-Location
}

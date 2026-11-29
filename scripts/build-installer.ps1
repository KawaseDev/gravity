# Builds the complete standalone packaged Windows desktop app and self-extracting
# Windows installer for Antigravity:
#   1. dist-release/win-unpacked/Antigravity.exe      (unpacked packaged app)
#   2. dist-release/Antigravity-<ver>-win-x64-portable.zip
#   3. dist-release/Antigravity-Setup-<ver>-x64.exe   (standalone Windows installer)
#
# Layout inside win-unpacked/ matches Electron's packaged contract:
#   Antigravity.exe                 (Electron v45+ PE with Antigravity icon.ico)
#   resources/app/                  (electron/dist + package.json + icons + prod node_modules)
#   resources/bin/language_server.exe  (Go LS with Go 1.28 TLS ClientHello overlay)
#   resources/web/                  (Vite React 18 + Tailwind v4 Hub UI bundle)
param(
    [switch]$SkipRebuild,
    [switch]$DirOnly,
    [string]$OutputDir = ""
)

$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent $PSScriptRoot
$lsSrc = Join-Path $repoRoot "ls-src"
$electronSrcDir = Join-Path $repoRoot "electron"
$webDist = Join-Path $repoRoot "app\dist"
$lsBin = Join-Path $lsSrc "bin\language-server-restored.exe"

$pkgMeta = Get-Content (Join-Path $electronSrcDir "package.json") -Raw | ConvertFrom-Json
$appVersion = if ($pkgMeta.version) { $pkgMeta.version } else { "2.34.0" }

if ([string]::IsNullOrWhiteSpace($OutputDir)) {
    $OutputDir = Join-Path $repoRoot "dist-release"
}
$unpackedDir = Join-Path $OutputDir "win-unpacked"
$portableZip = Join-Path $OutputDir "Antigravity-$appVersion-win-x64-portable.zip"
$installerExe = Join-Path $OutputDir "Antigravity-Setup-$appVersion-x64.exe"

# Helper: Win32 PE icon resource patcher (embeds icon.ico into RT_ICON / RT_GROUP_ICON #1)
function Patch-ExeIcon([string]$ExePath, [string]$IcoPath) {
    if (-not (Test-Path $IcoPath)) { return }
    if (-not ("AntigravityPkgPeIconPatcher" -as [type])) {
        Add-Type @"
using System;
using System.Collections.Generic;
using System.IO;
using System.Runtime.InteropServices;

public static class AntigravityPkgPeIconPatcher {
    private const ushort LANG_EN_US = 0x0409;
    private static readonly IntPtr RT_ICON = new IntPtr(3);
    private static readonly IntPtr RT_GROUP_ICON = new IntPtr(14);
    private delegate bool EnumResNameProc(IntPtr hModule, IntPtr lpszType, IntPtr lpszName, IntPtr lParam);

    [DllImport("kernel32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
    private static extern IntPtr LoadLibraryEx(string lpFileName, IntPtr hFile, uint dwFlags);
    [DllImport("kernel32.dll", SetLastError = true)]
    private static extern bool FreeLibrary(IntPtr hModule);
    [DllImport("kernel32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
    private static extern bool EnumResourceNames(IntPtr hModule, IntPtr lpszType, EnumResNameProc lpEnumFunc, IntPtr lParam);
    [DllImport("kernel32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
    private static extern IntPtr BeginUpdateResource(string pFileName, bool bDeleteExistingResources);
    [DllImport("kernel32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
    private static extern bool UpdateResource(IntPtr hUpdate, IntPtr lpType, IntPtr lpName, ushort wLanguage, byte[] lpData, uint cbData);
    [DllImport("kernel32.dll", SetLastError = true)]
    private static extern bool EndUpdateResource(IntPtr hUpdate, bool fDiscard);

    public static void PatchIcon(string exePath, string icoPath) {
        byte[] ico = File.ReadAllBytes(icoPath);
        if (ico.Length < 6 || BitConverter.ToUInt16(ico, 0) != 0 || BitConverter.ToUInt16(ico, 2) != 1) {
            throw new InvalidDataException("Invalid ICO file: " + icoPath);
        }
        ushort count = BitConverter.ToUInt16(ico, 4);
        if (count == 0 || ico.Length < 6 + count * 16) {
            throw new InvalidDataException("Truncated ICO directory: " + icoPath);
        }
        var existingIconIds = new List<IntPtr>();
        IntPtr hMod = LoadLibraryEx(exePath, IntPtr.Zero, 0x00000002);
        if (hMod != IntPtr.Zero) {
            try {
                EnumResourceNames(hMod, RT_ICON, (m, t, n, p) => {
                    if ((long)n < 65536) existingIconIds.Add(n);
                    return true;
                }, IntPtr.Zero);
            } finally {
                FreeLibrary(hMod);
            }
        }
        IntPtr hUpd = BeginUpdateResource(exePath, false);
        if (hUpd == IntPtr.Zero) {
            throw new InvalidOperationException("BeginUpdateResource failed: Win32=" + Marshal.GetLastWin32Error());
        }
        bool committed = false;
        try {
            foreach (var oldId in existingIconIds) {
                UpdateResource(hUpd, RT_ICON, oldId, LANG_EN_US, null, 0);
            }
            byte[] grp = new byte[6 + count * 14];
            grp[2] = 1;
            grp[4] = (byte)(count & 0xFF);
            grp[5] = (byte)((count >> 8) & 0xFF);
            for (ushort i = 0; i < count; i++) {
                int srcOff = 6 + i * 16;
                int dstOff = 6 + i * 14;
                uint bytesInRes = BitConverter.ToUInt32(ico, srcOff + 8);
                uint imageOffset = BitConverter.ToUInt32(ico, srcOff + 12);
                byte[] frame = new byte[bytesInRes];
                Buffer.BlockCopy(ico, (int)imageOffset, frame, 0, (int)bytesInRes);
                ushort iconId = (ushort)(i + 1);
                if (!UpdateResource(hUpd, RT_ICON, new IntPtr(iconId), LANG_EN_US, frame, (uint)frame.Length)) {
                    throw new InvalidOperationException("UpdateResource(RT_ICON) failed: Win32=" + Marshal.GetLastWin32Error());
                }
                Buffer.BlockCopy(ico, srcOff, grp, dstOff, 12);
                grp[dstOff + 12] = (byte)(iconId & 0xFF);
                grp[dstOff + 13] = (byte)((iconId >> 8) & 0xFF);
            }
            if (!UpdateResource(hUpd, RT_GROUP_ICON, new IntPtr(1), LANG_EN_US, grp, (uint)grp.Length)) {
                throw new InvalidOperationException("UpdateResource(RT_GROUP_ICON) failed: Win32=" + Marshal.GetLastWin32Error());
            }
            if (!EndUpdateResource(hUpd, false)) {
                throw new InvalidOperationException("EndUpdateResource failed: Win32=" + Marshal.GetLastWin32Error());
            }
            committed = true;
        } finally {
            if (!committed) {
                EndUpdateResource(hUpd, true);
            }
        }
    }
}
"@
    }
    [AntigravityPkgPeIconPatcher]::PatchIcon($ExePath, $IcoPath)
}

# 1. Build frontend, Electron host, and Go language server (unless -SkipRebuild and already present)
if ((-not $SkipRebuild) -or (-not (Test-Path (Join-Path $webDist "index.html")))) {
    Write-Host "[1/5] Building frontend (app/src -> app/dist)..." -ForegroundColor Cyan
    Push-Location $repoRoot
    try {
        if (-not (Test-Path (Join-Path $repoRoot "app\node_modules"))) {
            npm --prefix app ci --no-audit --no-fund
            if ($LASTEXITCODE -ne 0) { throw "npm --prefix app ci failed" }
        }
        npm run build:app
        if ($LASTEXITCODE -ne 0) { throw "npm run build:app failed" }
    } finally {
        Pop-Location
    }
}

if ((-not $SkipRebuild) -or (-not (Test-Path (Join-Path $electronSrcDir "dist\main.js")))) {
    Write-Host "[2/5] Building Electron host (electron/src -> electron/dist)..." -ForegroundColor Cyan
    Push-Location $repoRoot
    try {
        if (-not (Test-Path (Join-Path $repoRoot "node_modules"))) {
            npm ci --no-audit --no-fund
            if ($LASTEXITCODE -ne 0) { throw "npm ci failed" }
        }
        npm run build:electron
        if ($LASTEXITCODE -ne 0) { throw "npm run build:electron failed" }
    } finally {
        Pop-Location
    }
}

if ((-not $SkipRebuild) -or (-not (Test-Path $lsBin))) {
    Write-Host "[3/5] Building language_server.exe with Go 1.28 TLS overlay..." -ForegroundColor Cyan
    Push-Location $lsSrc
    try {
        go run ./tools/tlsoverlay
        if ($LASTEXITCODE -ne 0) { throw "tlsoverlay failed" }
        go build -overlay _work\tlsoverlay\overlay.json -o $lsBin ./cmd/language_server
        if ($LASTEXITCODE -ne 0) { throw "go build language_server failed" }
    } finally {
        Pop-Location
    }
}

# 2. Ensure Electron runtime + production node_modules exist (reuses launch_electron.ps1 cache)
$rtDir = Join-Path $lsSrc "_work\electron_runtime"
$electronDistDir = Join-Path $rtDir "node_modules\electron\dist"
if (-not (Test-Path (Join-Path $electronDistDir "electron.exe"))) {
    Write-Host "Bootstrapping Electron runtime via launch_electron.ps1 -DryRun..." -ForegroundColor Cyan
    & (Join-Path $lsSrc "tools\launch_electron.ps1") -DryRun
    if ($LASTEXITCODE -ne 0) { throw "Failed to bootstrap Electron runtime" }
}

# 3. Stage standalone packaged app in dist-release/win-unpacked/
Write-Host "[4/5] Staging standalone packaged app -> $unpackedDir ..." -ForegroundColor Cyan
New-Item -ItemType Directory -Force -Path $OutputDir | Out-Null
if (Test-Path $unpackedDir) {
    Remove-Item -Recurse -Force $unpackedDir
}
New-Item -ItemType Directory -Force -Path $unpackedDir | Out-Null

# Copy Electron runtime files (skip dev-only backup/stamp files and default_app.asar)
Get-ChildItem -Path $electronDistDir | ForEach-Object {
    if ($_.Name -in @("electron.exe", "electron.orig.exe", "electron.exe.icon-stamp", "Antigravity.exe")) {
        return
    }
    Copy-Item -Recurse -Force $_.FullName (Join-Path $unpackedDir $_.Name)
}
$defaultAsar = Join-Path $unpackedDir "resources\default_app.asar"
if (Test-Path $defaultAsar) {
    Remove-Item -Force $defaultAsar
}

# Create branded Antigravity.exe from pristine Electron binary and embed icon.ico
$baseElectronExe = Join-Path $electronDistDir "electron.orig.exe"
if (-not (Test-Path $baseElectronExe)) {
    $baseElectronExe = Join-Path $electronDistDir "electron.exe"
}
$targetExe = Join-Path $unpackedDir "Antigravity.exe"
Copy-Item -Force $baseElectronExe $targetExe
$icoPath = Join-Path $electronSrcDir "icon.ico"
Patch-ExeIcon -ExePath $targetExe -IcoPath $icoPath

# Stage resources/app/ (Electron main process + production node_modules excluding electron)
$resDir = Join-Path $unpackedDir "resources"
$resAppDir = Join-Path $resDir "app"
New-Item -ItemType Directory -Force -Path $resAppDir | Out-Null
Copy-Item -Recurse -Force (Join-Path $electronSrcDir "dist") (Join-Path $resAppDir "dist")
foreach ($asset in @("package.json", "icon.ico", "icon.png", "trayTemplate.png", "trayTemplate@2x.png")) {
    $src = Join-Path $electronSrcDir $asset
    if (Test-Path $src) {
        Copy-Item -Force $src (Join-Path $resAppDir $asset)
    }
}

$rtNodeModules = Join-Path $rtDir "node_modules"
$dstNodeModules = Join-Path $resAppDir "node_modules"
New-Item -ItemType Directory -Force -Path $dstNodeModules | Out-Null
Get-ChildItem -Path $rtNodeModules | ForEach-Object {
    if ($_.Name -in @("electron", ".bin", ".package-lock.json")) {
        return
    }
    Copy-Item -Recurse -Force $_.FullName (Join-Path $dstNodeModules $_.Name)
}

# Stage resources/bin/language_server.exe
$resBinDir = Join-Path $resDir "bin"
New-Item -ItemType Directory -Force -Path $resBinDir | Out-Null
Copy-Item -Force $lsBin (Join-Path $resBinDir "language_server.exe")

# Stage resources/web/ (Hub frontend bundle auto-discovered by language_server.exe)
$resWebDir = Join-Path $resDir "web"
Copy-Item -Recurse -Force $webDist $resWebDir

Write-Host "Packaged app ready: $targetExe" -ForegroundColor Green

if ($DirOnly) {
    Write-Host "DirOnly set; skipping portable ZIP and standalone installer." -ForegroundColor Yellow
    exit 0
}

# 4. Compile standalone installer/uninstaller stub first so Uninstall.exe is bundled cleanly
Write-Host "[5/5] Building uninstaller stub, portable archive, and standalone Windows installer..." -ForegroundColor Cyan
$stubExe = Join-Path $OutputDir ".installer-stub.exe"
if (Test-Path $stubExe) { Remove-Item -Force $stubExe }
Push-Location $lsSrc
try {
    go build -ldflags "-s -w -X main.appVersion=$appVersion" -o $stubExe ./cmd/installer
    if ($LASTEXITCODE -ne 0) { throw "go build installer stub failed" }
} finally {
    Pop-Location
}
Patch-ExeIcon -ExePath $stubExe -IcoPath $icoPath
Copy-Item -Force $stubExe (Join-Path $unpackedDir "Uninstall.exe")

# Build portable ZIP (includes Uninstall.exe)
if (Test-Path $portableZip) { Remove-Item -Force $portableZip }
Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory(
    $unpackedDir,
    $portableZip,
    [System.IO.Compression.CompressionLevel]::Optimal,
    $false
)

# Concatenate PE stub + ZIP archive -> self-extracting standalone installer .exe
if (Test-Path $installerExe) { Remove-Item -Force $installerExe }
$outStream = [System.IO.File]::Open($installerExe, [System.IO.FileMode]::Create, [System.IO.FileAccess]::Write)
try {
    foreach ($part in @($stubExe, $portableZip)) {
        $inStream = [System.IO.File]::OpenRead($part)
        try {
            $inStream.CopyTo($outStream)
        } finally {
            $inStream.Dispose()
        }
    }
} finally {
    $outStream.Dispose()
}
Remove-Item -Force $stubExe -ErrorAction SilentlyContinue

$zipMB = [math]::Round((Get-Item $portableZip).Length / 1MB, 1)
$exeMB = [math]::Round((Get-Item $installerExe).Length / 1MB, 1)
Write-Host ""
Write-Host "Standalone packaging complete!" -ForegroundColor Green
Write-Host "  Unpacked app : $targetExe" -ForegroundColor Green
Write-Host "  Portable ZIP : $portableZip ($zipMB MB)" -ForegroundColor Green
Write-Host "  Setup EXE    : $installerExe ($exeMB MB)" -ForegroundColor Green

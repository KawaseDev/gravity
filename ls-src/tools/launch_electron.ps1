# Launches the Gravity Electron Agent v2 desktop app pointed at
# our Go language server binary (ls-src/bin/language-server-restored.exe)
# and our own Vite + React 18 + Tailwind v4 frontend build (app/dist).
#
# Automatically installs Electron + electron/package.json dependencies into an
# isolated runtime under ls-src/_work/electron_runtime/ on first run, stages
# electron/{dist,package.json,icon.png,trayTemplate*.png} next to node_modules/,
# and uses an isolated --user-data-dir so it never collides with an existing
# official Antigravity Desktop instance.
param(
    [switch]$Rebuild,
    [switch]$DryRun,
    [string]$UserDataDir = ""
)

$ErrorActionPreference = "Stop"
$lsSrc = Split-Path -Parent $PSScriptRoot
$repoRoot = Split-Path -Parent $lsSrc
$lsBin = Join-Path $lsSrc "bin\language-server-restored.exe"
$webDist = Join-Path $repoRoot "app\dist"
$electronSrcDir = Join-Path $repoRoot "electron"

$rtDir = Join-Path $lsSrc "_work\electron_runtime"
$appDir = Join-Path $rtDir "app"
$electronExe = Join-Path $rtDir "node_modules\electron\dist\electron.exe"

if ([string]::IsNullOrWhiteSpace($UserDataDir)) {
    $UserDataDir = Join-Path $lsSrc "_work\electron_userdata"
}

if ($Rebuild -or -not (Test-Path (Join-Path $webDist "index.html"))) {
    Write-Host "Building Vite frontend (app/src -> app/dist)..." -ForegroundColor Cyan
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

if ($Rebuild -or -not (Test-Path (Join-Path $electronSrcDir "dist\main.js"))) {
    Write-Host "Building Electron host (electron/src -> electron/dist)..." -ForegroundColor Cyan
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

if ($Rebuild -or -not (Test-Path $lsBin)) {
    Write-Host "Building language-server-restored.exe with Go 1.28 TLS ClientHello overlay..." -ForegroundColor Cyan
    Push-Location $lsSrc
    try {
        go run ./tools/tlsoverlay
        if ($LASTEXITCODE -ne 0) { throw "tlsoverlay failed" }
        go build -overlay _work\tlsoverlay\overlay.json -o $lsBin ./cmd/language_server
        if ($LASTEXITCODE -ne 0) { throw "go build failed" }
    } finally {
        Pop-Location
    }
}

# 1. Ensure Electron (>= v45 for modern Chromium CSS mask/Tailwind v4 rendering) + all runtime
#    dependencies from electron/package.json exist in ls-src/_work/electron_runtime.
$requiredElectronMajor = 45
$needElectronInstall = (-not (Test-Path $electronExe)) -or (-not (Test-Path (Join-Path $rtDir "node_modules\electron-log")))
if (-not $needElectronInstall) {
    $installedElectronPkg = Join-Path $rtDir "node_modules\electron\package.json"
    if (Test-Path $installedElectronPkg) {
        try {
            $ver = (Get-Content $installedElectronPkg -Raw | ConvertFrom-Json).version
            $major = [int](($ver -split '\.')[0])
            if ($major -lt $requiredElectronMajor) {
                Write-Host "Upgrading Electron runtime from v$ver to ^$requiredElectronMajor.0.0 ..." -ForegroundColor Yellow
                $needElectronInstall = $true
            }
        } catch {
            $needElectronInstall = $true
        }
    } else {
        $needElectronInstall = $true
    }
}
if ($needElectronInstall) {
    Write-Host "Installing Electron runtime dependencies into $rtDir ..." -ForegroundColor Cyan
    New-Item -ItemType Directory -Force -Path $rtDir | Out-Null
    $srcPkg = Get-Content (Join-Path $electronSrcDir "package.json") -Raw | ConvertFrom-Json
    $deps = [ordered]@{}
    foreach ($p in $srcPkg.dependencies.PSObject.Properties) {
        $deps[$p.Name] = $p.Value
    }
    $deps["electron"] = "^$requiredElectronMajor.0.0"
    $rtPkg = [ordered]@{
        name         = "gravity-electron-runtime"
        private      = $true
        dependencies = $deps
    }
    ($rtPkg | ConvertTo-Json -Depth 5) | Set-Content -Encoding UTF8 (Join-Path $rtDir "package.json")
    Push-Location $rtDir
    try {
        npm install --no-audit --no-fund
        if ($LASTEXITCODE -ne 0) { throw "npm install failed in $rtDir" }
        $installScript = Join-Path $rtDir "node_modules\electron\install.js"
        if ((-not (Test-Path $electronExe)) -and (Test-Path $installScript)) {
            Write-Host "Downloading Electron binary via electron/install.js ..." -ForegroundColor Cyan
            node $installScript
            if ($LASTEXITCODE -ne 0) { throw "electron/install.js failed" }
        }
    } finally {
        Pop-Location
    }
}
if (-not (Test-Path $electronExe)) {
    throw "Electron binary not found at $electronExe after install"
}

# 2. Stage electron/dist + root assets right next to node_modules/ so Electron's CJS loader resolves all deps.
New-Item -ItemType Directory -Force -Path $appDir | Out-Null
if (Test-Path (Join-Path $appDir "dist")) {
    Remove-Item -Recurse -Force (Join-Path $appDir "dist")
}
Copy-Item -Recurse -Force (Join-Path $electronSrcDir "dist") (Join-Path $appDir "dist")
foreach ($asset in @("package.json", "icon.ico", "icon.png", "trayTemplate.png", "trayTemplate@2x.png")) {
    $src = Join-Path $electronSrcDir $asset
    if (Test-Path $src) {
        Copy-Item -Force $src (Join-Path $appDir $asset)
    }
}
New-Item -ItemType Directory -Force -Path $UserDataDir | Out-Null

# 3. Embed icon.ico directly into our isolated electron.exe PE resources (keeping the filename
#    electron.exe so Electron keeps app.isPackaged = false, preserving gravity-dev isolation,
#    node_modules resolution, and CODEIUM_LANGUAGE_SERVER_BIN while showing the Gravity logo
#    on Windows taskbar, Alt-Tab, and window titlebars).
$launchExe = $electronExe
$icoSrc = Join-Path $appDir "icon.ico"
if (Test-Path $icoSrc) {
    $distDir = Split-Path -Parent $electronExe
    $origExe = Join-Path $distDir "electron.orig.exe"
    foreach ($staleName in @("Antigravity.exe", "Gravity.exe")) {
        $staleBranded = Join-Path $distDir $staleName
        if (Test-Path $staleBranded) {
            Remove-Item -Force $staleBranded -ErrorAction SilentlyContinue
        }
    }
    if (-not (Test-Path $origExe)) {
        Copy-Item -Force $electronExe $origExe
    }
    $stampFile = Join-Path $distDir "electron.exe.icon-stamp"
    $expectedStamp = "$((Get-FileHash -Algorithm SHA256 $origExe).Hash):$((Get-FileHash -Algorithm SHA256 $icoSrc).Hash)"
    $currentStamp = if (Test-Path $stampFile) { (Get-Content $stampFile -Raw).Trim() } else { "" }
    if ($currentStamp -ne $expectedStamp) {
        try {
            Copy-Item -Force $origExe $electronExe
            if (-not ("AntigravityPeIconPatcher" -as [type])) {
                Add-Type @"
using System;
using System.Collections.Generic;
using System.IO;
using System.Runtime.InteropServices;

public static class AntigravityPeIconPatcher {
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

    [DllImport("shell32.dll")]
    private static extern void SHChangeNotify(int wEventId, uint uFlags, IntPtr dwItem1, IntPtr dwItem2);

    public static void PatchIcon(string exePath, string icoPath) {
        byte[] ico = File.ReadAllBytes(icoPath);
        if (ico.Length < 6 || BitConverter.ToUInt16(ico, 0) != 0 || BitConverter.ToUInt16(ico, 2) != 1) {
            throw new InvalidDataException("Invalid ICO file: " + icoPath);
        }
        ushort count = BitConverter.ToUInt16(ico, 4);
        if (count == 0 || ico.Length < 6 + count * 16) {
            throw new InvalidDataException("Truncated ICO directory: " + icoPath);
        }

        // Collect existing RT_ICON integer IDs so we remove any stale Electron frames.
        var existingIconIds = new List<IntPtr>();
        IntPtr hMod = LoadLibraryEx(exePath, IntPtr.Zero, 0x00000002); // LOAD_LIBRARY_AS_DATAFILE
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
            grp[0] = 0; grp[1] = 0;
            grp[2] = 1; grp[3] = 0; // type = ICO
            grp[4] = (byte)(count & 0xFF);
            grp[5] = (byte)((count >> 8) & 0xFF);

            for (ushort i = 0; i < count; i++) {
                int srcOff = 6 + i * 16;
                int dstOff = 6 + i * 14;
                uint bytesInRes = BitConverter.ToUInt32(ico, srcOff + 8);
                uint imageOffset = BitConverter.ToUInt32(ico, srcOff + 12);
                if (imageOffset + bytesInRes > (uint)ico.Length) {
                    throw new InvalidDataException("ICO frame out of bounds");
                }
                byte[] frame = new byte[bytesInRes];
                Buffer.BlockCopy(ico, (int)imageOffset, frame, 0, (int)bytesInRes);
                ushort iconId = (ushort)(i + 1);
                if (!UpdateResource(hUpd, RT_ICON, new IntPtr(iconId), LANG_EN_US, frame, (uint)frame.Length)) {
                    throw new InvalidOperationException("UpdateResource(RT_ICON) failed: Win32=" + Marshal.GetLastWin32Error());
                }
                // GRPICONDIRENTRY: first 12 bytes match ICONDIRENTRY, followed by 2-byte nID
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
            SHChangeNotify(0x08000000, 0x0000, IntPtr.Zero, IntPtr.Zero); // SHCNE_ASSOCCHANGED
        } finally {
            if (!committed) {
                EndUpdateResource(hUpd, true);
            }
        }
    }
}
"@
            }
            [AntigravityPeIconPatcher]::PatchIcon($electronExe, $icoSrc)
            Set-Content -Encoding ASCII -NoNewline -Path $stampFile -Value $expectedStamp
        } catch {
            Write-Warning "Could not refresh electron.exe icon resource (may be in use): $($_.Exception.Message)"
        }
    }
}

$env:CODEIUM_LANGUAGE_SERVER_BIN = $lsBin
$env:ANTIGRAVITY_WEB_DIST = $webDist
$env:AGY_CLI_FORCE_FILE_TOKEN_STORAGE = "true"

Write-Host "Electron Runtime            = $launchExe" -ForegroundColor Green
Write-Host "Staged App Dir              = $appDir" -ForegroundColor Green
Write-Host "User Data Dir               = $UserDataDir" -ForegroundColor Green
Write-Host "CODEIUM_LANGUAGE_SERVER_BIN = $env:CODEIUM_LANGUAGE_SERVER_BIN" -ForegroundColor Green
Write-Host "ANTIGRAVITY_WEB_DIST        = $env:ANTIGRAVITY_WEB_DIST" -ForegroundColor Green
Write-Host "LS --stamp                  = $(& $lsBin --stamp)" -ForegroundColor Green

if ($DryRun) {
    Write-Host "DryRun set; exiting without starting Electron."
    exit 0
}

$proc = Start-Process -FilePath $launchExe -ArgumentList @($appDir, "--user-data-dir=$UserDataDir") -NoNewWindow -PassThru
$proc.WaitForExit()
exit $proc.ExitCode

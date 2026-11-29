import { execFile, spawn } from "child_process";
import { app, shell, session } from "electron";
import * as fs from "fs";
import path from "path";
import * as readline from "readline";
import { PassThrough } from "stream";
import { promisify } from "util";
import { getActiveLsPort, getActiveLsCsrfToken, getActiveLsBaseUrl, mintActiveLsBootstrapToken, setActiveLanguageServerAuth, appendWslAuthEnvForwarding, redactSensitiveArgsForLog } from "./authBootstrap";
import { getLsLogPath, getAppDataDirName, getActivePortFilePath } from "./paths";
import { setupNodeWrapper } from "./utils";
import { WSL_EXE, wslShellArgs } from "./wsl";
import { baseLsArgs } from "./lsDefaults";
import { LoginShellEnvReads } from "./loginShellEnvReads";
// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------
const LS_STARTUP_TIMEOUT_MS = 60000;
// ---------------------------------------------------------------------------
// Crash Monitoring Constants
// ---------------------------------------------------------------------------
const RESTART_WINDOW_MS = 60000;
const MAX_RESTARTS = 3;
const RESTART_COOLDOWN_MS = 2000;
const MAX_STDERR_BUFFER = 100000;
/** Exit code used by `language_server` when requesting an immediate self-restart. */
const LS_RESTART_EXIT_CODE = 42;
const CRASH_TRIGGER_PHRASES = [
    'panic:',
    'fatal error:',
    'unexpected fault address',
    'runtime:',
    'running GoogleExitFunction',
    'panic serving',
];
const isWindows = process.platform === 'win32';
const binName = isWindows ? 'language_server.exe' : 'language_server';
export const LS_BINARY =
    process.env.CODEIUM_LANGUAGE_SERVER_BIN ||
    (app?.isPackaged && process.resourcesPath
        ? path.join(process.resourcesPath, 'bin', binName)
        : path.join(__dirname, '..', 'bin', binName));
/**
 * Gets the build CL of the language server by running it with --stamp.
 */
export function getLsCL() {
    return new Promise((resolve) => {
        execFile(LS_BINARY, ['--stamp'], (error, stdout, _stderr) => {
            if (error) {
                console.error('Failed to get LS stamp:', error);
                resolve('');
                return;
            }
            const match = /Built at CL: (\d+)/.exec(stdout);
            if (match) {
                resolve(match[1]);
            }
            else {
                resolve('');
            }
        });
    });
}
// Pattern: "listening on <proto> port at <N> for HTTP or HTTPS"
const PORT_PATTERN = /listening on \w+ port at (\d+) for HTTP(S)?\b/i;
// Pattern: OAuth authorization URL
const AUTH_URL_PATTERN = /https:\/\/accounts\.google\.com\/o\/oauth2\/auth\S+/;
// Pattern: URL the LS asks the host to open (printed instead of opening a
// browser when ANTIGRAVITY_VSCODE_HOST=1 is set, e.g. sign-in in WSL mode).
const OPEN_URL_PATTERN = /ANTIGRAVITY_OPEN_URL: (\S+)/;
/** Returns the validated http(s) URL from an ANTIGRAVITY_OPEN_URL line, if any. */
export function extractOpenUrl(line) {
    const m = OPEN_URL_PATTERN.exec(line);
    if (!m || !URL.canParse(m[1])) {
        return null;
    }
    return /^https?:$/.test(new URL(m[1]).protocol) ? m[1] : null;
}
// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------
let _lsProcess = null;
let _intentionalTermination = false;
let _restartCount = 0;
let _lastRestartTime = 0;
let _lsStdinIsLiveness = false;
let _killLsPromise = null;
/** Returns the active language server process, or null if not running. */
export function getLsProcess() {
    return _lsProcess;
}
/** Returns the active language server port, or 0 if not running. */
export function getLsPort() {
    return getActiveLsPort();
}
/** Returns the active language server admin CSRF token held in main-process memory. */
export function getLsCsrfToken() {
    return getActiveLsCsrfToken();
}
/** Returns the base URL (e.g. `https://127.0.0.1:54321`) of the active language server, if running. */
export function getLsBaseUrl() {
    return getActiveLsBaseUrl();
}
/** Mints a single-use UI bootstrap token from `POST /auth/mint` on the active language server. */
export async function mintLanguageServerBootstrapToken() {
    return mintActiveLsBootstrapToken();
}
/** Clears the language server process reference (call after killing it). */
export function clearLsProcess() {
    _lsProcess = null;
}
// ---------------------------------------------------------------------------
// Crash log extraction
// ---------------------------------------------------------------------------
/**
 * Extract lines after a crash trigger phrase from a list of stderr lines.
 * Returns all lines from the first trigger phrase onwards.
 */
function getLinesAfterCrash(lines) {
    const crashLines = [];
    let foundTrigger = false;
    for (const line of lines) {
        if (CRASH_TRIGGER_PHRASES.some((phrase) => line.includes(phrase))) {
            foundTrigger = true;
        }
        if (foundTrigger) {
            crashLines.push(line);
        }
    }
    return crashLines;
}
/**
 * Best-effort extraction of the crash stack trace from buffered stderr.
 * Returns the stack trace string, or undefined if no trigger phrase was found.
 */
export function extractCrashStackTrace(stderr) {
    const lines = stderr.split('\n');
    const crashLines = getLinesAfterCrash(lines);
    return crashLines.length > 0 ? crashLines.join('\n') : undefined;
}
/**
 * Sets environment variables for bundled node modules so the language
 * server can find them.
 *
 * NOTE: If you add a new module that needs to be executed this way:
 * 1. Add it to `asarUnpack` in `package.json` so it is available on the filesystem.
 * 2. Add it to `modules` in the callsite of setupNodeModules.
 */
function setupNodeModules(env, modules) {
    for (const mod of modules) {
        let entryPoint = '';
        if (!app.isPackaged) {
            entryPoint = path.join(__dirname, '..', 'node_modules', mod.name, ...mod.relativePath);
        }
        else {
            const asarUnpacked = path.join(process.resourcesPath, 'app.asar.unpacked', 'node_modules', mod.name, ...mod.relativePath);
            entryPoint = fs.existsSync(asarUnpacked)
                ? asarUnpacked
                : path.join(__dirname, '..', 'node_modules', mod.name, ...mod.relativePath);
        }
        env[mod.envVar] = entryPoint;
    }
}
// Not with the shell-env package: the process-wide exit and signal hooks of
// its execa dependency reset Electron's SIGTERM handling, after which a
// SIGTERM killed the app without running before-quit (so the language server
// was not shut down).
const shellEnvReads = new LoginShellEnvReads(false);
/**
 * Starts loading the login-shell env (spawns an interactive shell, which can
 * take seconds with heavy rc files) so it overlaps app startup instead of
 * blocking the LS spawn. Consumed by the next startLanguageServer call, which
 * waits 10 s at most; later calls (LS restarts) reload it so rc edits are
 * still picked up, unless a read is still running.
 */
export function prefetchShellEnv() {
    shellEnvReads.prefetch();
}
/**
 * Spawn the language server and resolve with a LanguageServerHandle once
 * the LS reports its HTTP port. Rejects on timeout or unexpected exit
 * during startup.
 *
 * After resolving, callers should monitor `handle.exitPromise` to detect
 * crashes that occur after startup.
 */
export async function startLanguageServer(port, csrf, options = {}) {
    const { headless, hostBridgeUrl, hostBridgeToken, wsl } = options;
    const loginShellEnv = await shellEnvReads.take();
    if (_intentionalTermination) {
        throw new Error('Language server startup aborted during shutdown');
    }
    return new Promise((resolve, reject) => {
        const logStream = fs.createWriteStream(getLsLogPath(), { flags: 'w' });
        setActiveLanguageServerAuth({ csrfToken: csrf });
        // We need to pass the override flags because the LS is running in standalone mode.
        // Secrets (CSRF token and host bridge token) are passed via child env / stdin
        // rather than CLI argv so they are never exposed in `ps` or `/proc/<pid>/cmdline`.
        const args = [
            ...baseLsArgs({
                ideVersion: app.getVersion(),
                httpsServerPort: port,
                appDataDir: getAppDataDirName(),
            }),
            '--enable_sidecars',
        ];
        // Point the LS at the main process' host bridge server. The LS tolerates
        // these being absent, but we always pass them when the server is up.
        const hasHostBridgeToken = Boolean(hostBridgeUrl && hostBridgeToken);
        if (hasHostBridgeToken) {
            args.push(`--host_bridge_url=${hostBridgeUrl}`, '--read_host_bridge_token_from_stdin');
        }
        if (headless) {
            args.push('--headless');
        }
        let spawnCmd = LS_BINARY;
        let spawnArgs = args;
        if (wsl) {
            // ANTIGRAVITY_VSCODE_HOST=1 makes the LS print sign-in URLs
            // --exit_on_stdin_close ties the LS lifetime to our stdin pipe
            args.push('--exit_on_stdin_close');
            spawnCmd = WSL_EXE;
            spawnArgs = wslShellArgs(wsl.distro, `ANTIGRAVITY_VSCODE_HOST=1 exec "${wsl.binaryPath}" "$@"`, args);
        }
        // Electron apps don't inherit shell environment variables when they are not launched through the terminal.
        // We need to load the shell env explicitly so the language server can discover tools in the user's environment.
        const env = { ...process.env, ...loginShellEnv };
        env['ANTIGRAVITY_SERVER_CSRF_TOKEN'] = csrf;
        env['AGY_REQUIRE_AUTHENTICATED_UI_BOOTSTRAP'] = '1';
        if (wsl) {
            appendWslAuthEnvForwarding(env);
        }
        if (app.commandLine?.hasSwitch?.('remote-debugging-port')) {
            // Pass the path without reading it so LS discovers the opt-in debug port lazily.
            env['AGY_BROWSER_ACTIVE_PORT_FILE'] = getActivePortFilePath();
        }
        else {
            delete env['AGY_BROWSER_ACTIVE_PORT_FILE'];
            delete env['AGY_BROWSER_WS_URL'];
        }
        setupNodeWrapper(env);
        setupNodeModules(env, [
            {
                name: 'chrome-devtools-mcp',
                envVar: 'CHROME_DEVTOOLS_MCP_JS',
                relativePath: ['build', 'src', 'bin', 'chrome-devtools-mcp.js'],
            },
        ]);
        // Disable implicit cd4a.config.json discovery/watch, usage telemetry, and
        // detached npm update checks in Hub-spawned chrome-devtools-mcp processes.
        env['CHROME_DEVTOOLS_MCP_NO_CONFIG_DISCOVERY'] = '1';
        env['CHROME_DEVTOOLS_MCP_NO_USAGE_STATISTICS'] = '1';
        env['CHROME_DEVTOOLS_MCP_NO_UPDATE_CHECKS'] = '1';
        console.log(`Spawning: ${spawnCmd} ${redactSensitiveArgsForLog(spawnArgs).join(' ')}`);
        _lsProcess = spawn(spawnCmd, spawnArgs, {
            stdio: ['pipe', 'pipe', 'pipe'],
            env,
        });
        _lsStdinIsLiveness = !!wsl;
        _lsProcess.stdin?.on?.('error', () => {
            // Ignore EPIPE if the child exits before consuming stdin.
        });
        if (hasHostBridgeToken && hostBridgeToken) {
            if (wsl) {
                // `--exit_on_stdin_close` is true: `readHostTokensFromStdin` returns
                // immediately after line 1, and stdin must stay open for liveness.
                _lsProcess.stdin?.write?.(`${hostBridgeToken}\n`);
            }
            else if (headless) {
                // `--exit_on_stdin_close` is false, and stdin stays open for headless
                // OAuth input: send line 1 + empty line 2 so LS startup does not block.
                _lsProcess.stdin?.write?.(`${hostBridgeToken}\n\n`);
            }
            else {
                // Desktop local mode: write hostBridgeToken + empty line 2 and close stdin.
                _lsProcess.stdin?.end?.(`${hostBridgeToken}\n\n`);
            }
        }
        else if (!headless && !wsl) {
            // Close stdin immediately — the LS may block waiting for metadata on stdin.
            // In WSL mode stdin must stay open: it is the LS's liveness signal.
            _lsProcess.stdin?.end?.();
        }
        const combined = new PassThrough();
        _lsProcess.stdout.pipe(combined, { end: false });
        _lsProcess.stderr.pipe(combined, { end: false });
        // Buffer stderr for crash log extraction (ring buffer)
        const stderrChunks = [];
        let stderrLength = 0;
        _lsProcess.stderr.on('data', (data) => {
            const str = data.toString();
            stderrChunks.push(str);
            stderrLength += str.length;
            while (stderrChunks.length > 0 && stderrLength > MAX_STDERR_BUFFER) {
                stderrLength -= stderrChunks.shift().length;
            }
        });
        let resolved = false;
        let logStreamEnded = false;
        const timer = setTimeout(() => {
            if (!resolved) {
                resolved = true;
                reject(new Error(`Timeout: language server did not report its port within ${LS_STARTUP_TIMEOUT_MS / 1000}s`));
            }
        }, LS_STARTUP_TIMEOUT_MS);
        const rl = readline.createInterface({ input: combined, crlfDelay: Infinity });
        rl.on('close', () => {
            if (!logStreamEnded) {
                logStreamEnded = true;
                logStream.end();
            }
        });
        rl.on('line', (line) => {
            if (!logStreamEnded) {
                logStream.write(line + '\n');
            }
            if (!resolved) {
                const m = PORT_PATTERN.exec(line);
                if (m) {
                    resolved = true;
                    clearTimeout(timer);
                    const actualPort = parseInt(m[1], 10);
                    setActiveLanguageServerAuth({ port: actualPort, csrfToken: csrf });
                    resolve({
                        port: actualPort,
                        process: _lsProcess,
                        exitPromise,
                    });
                }
            }
            const authMatch = AUTH_URL_PATTERN.exec(line);
            if (authMatch) {
                console.log('\n' + '='.repeat(60));
                console.log('  Please visit the following URL to authorize.');
                console.log('  After authorizing, paste the authorization code below.');
                console.log(`  ${authMatch[0]}`);
                console.log('='.repeat(60) + '\n');
            }
            const openUrl = extractOpenUrl(line);
            if (openUrl) {
                console.log(`Opening URL requested by the language server: ${openUrl}`);
                void shell.openExternal(openUrl);
            }
        });
        // Exit promise — resolves whenever the process exits (whether during
        // startup or after). Includes crash stack trace extraction.
        const proc = _lsProcess;
        const exitPromise = new Promise((exitResolve) => {
            proc.on('exit', (code, signal) => {
                if (_lsProcess === proc) {
                    clearLsProcess();
                }
                if (!logStreamEnded) {
                    logStreamEnded = true;
                    logStream.end();
                }
                const fullStderr = stderrChunks.join('');
                const crashStackTrace = extractCrashStackTrace(fullStderr);
                // If we haven't resolved the startup promise yet, reject it.
                if (!resolved) {
                    resolved = true;
                    clearTimeout(timer);
                    reject(new Error(`Language server exited unexpectedly (code=${code}, signal=${signal})`));
                }
                exitResolve({ code, signal, crashStackTrace });
            });
        });
    });
}
/** Sets whether the termination was intentional (suppresses crash reports). */
export function setIntentionalTermination(value) {
    _intentionalTermination = value;
}
/**
 * Start the language server AND set up the restart monitoring loop.
 * Resolves with the handle on first successful startup.
 */
export async function startAndMonitorLanguageServer(port, csrf, options = {}) {
    setIntentionalTermination(false); // Reset
    const handle = await startLanguageServer(port, csrf, options);
    setActiveLanguageServerAuth({ port: handle.port, csrfToken: csrf });
    if (options.onPortChanged) {
        options.onPortChanged(handle.port);
    }
    monitorLsCrashInternal(handle, port, csrf, options);
    return handle;
}
function monitorLsCrashInternal(handle, port, csrf, options) {
    void handle.exitPromise.then(async (exitInfo) => {
        clearLsProcess();
        setActiveLanguageServerAuth({ port: 0 });
        options.onExited?.();
        if (_intentionalTermination) {
            return;
        }
        const { code, signal, crashStackTrace } = exitInfo;
        const isSelfRestart = code === LS_RESTART_EXIT_CODE && !signal;
        if (isSelfRestart) {
            console.log(`Language server exited for restart (code ${LS_RESTART_EXIT_CODE}). Restarting…`);
        }
        else {
            const summary = signal
                ? `killed by signal ${signal}`
                : `exited with code ${code}`;
            console.error(`\nLanguage server crashed: ${summary}`);
            if (crashStackTrace) {
                console.error('--- Crash Stack Trace ---');
                console.error(crashStackTrace);
                console.error('--- End Crash Stack trace ---');
            }
            const now = Date.now();
            if (now - _lastRestartTime > RESTART_WINDOW_MS) {
                _restartCount = 0;
            }
            _lastRestartTime = now;
            if (_restartCount >= MAX_RESTARTS) {
                const msg = `Language server crashed ${MAX_RESTARTS} times in a row. Giving up.`;
                console.error(msg);
                setActiveLanguageServerAuth({ port: 0, csrfToken: '' });
                return;
            }
            _restartCount++;
            console.log(`Attempting restart ${_restartCount}/${MAX_RESTARTS} in ${RESTART_COOLDOWN_MS / 1000}s...`);
            await sleep(RESTART_COOLDOWN_MS);
        }
        if (_intentionalTermination) {
            return;
        }
        try {
            // Pass the same options and main-process CSRF token through so main-process
            // RPC clients (ActuatorService, MendelFlagSync) stay authenticated across
            // restarts while each window re-mints a fresh #t= token on the new port.
            const newHandle = await startLanguageServer(port, csrf, options);
            setActiveLanguageServerAuth({ port: newHandle.port, csrfToken: csrf });
            if (options.onPortChanged) {
                options.onPortChanged(newHandle.port);
            }
            // Recurse
            monitorLsCrashInternal(newHandle, port, csrf, options);
        }
        catch (err) {
            if (!_intentionalTermination) {
                console.error(`Failed to restart language server: ${err.message}`);
            }
            setActiveLanguageServerAuth({ port: 0, csrfToken: '' });
        }
    });
}
function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
export async function killLanguageServer() {
    setIntentionalTermination(true);
    if (_killLsPromise) {
        return _killLsPromise;
    }
    _killLsPromise = (async () => {
        const proc = getLsProcess();
        if (!proc) {
            return;
        }
        if ((proc.exitCode ?? null) !== null ||
            (proc.signalCode ?? null) !== null) {
            clearLsProcess();
            return;
        }
        const pid = proc.pid;
        console.log('Shutting down language server…');
        const exitPromise = new Promise((resolve) => {
            proc.once('exit', () => {
                resolve();
            });
        });
        if (_lsStdinIsLiveness && proc.stdin && !proc.stdin.destroyed) {
            // WSL: a Windows SIGTERM only reaches the wsl.exe relay, not the LS in
            // the distro. Closing stdin triggers the LS's --exit_on_stdin_close
            // graceful shutdown instead.
            proc.stdin.end();
        }
        else if (process.platform === 'win32' && pid !== undefined) {
            // Kill the full Windows process tree (agy-node.cmd -> Antigravity.exe,
            // MCP servers, sidecars, tsserver) while parent-child links are intact.
            await promisify(execFile)('taskkill', ['/pid', String(pid), '/T', '/F'], {
                timeout: 5000,
                windowsHide: true,
            }).catch(() => {
                proc.kill('SIGTERM');
            });
        }
        else {
            proc.kill('SIGTERM');
        }
        const result = await Promise.race([
            exitPromise.then(() => 'exited'),
            sleep(5000).then(() => 'timeout'),
        ]);
        if (result === 'timeout' && pid !== undefined) {
            console.warn(`Language server (PID ${pid}) did not exit gracefully within 5s. Sending SIGKILL.`);
            try {
                process.kill(pid, 'SIGKILL');
            }
            catch {
                // Process already dead or exited
            }
        }
        clearLsProcess();
    })().finally(() => {
        clearLsProcess();
        setActiveLanguageServerAuth({ port: 0, csrfToken: '' });
        _killLsPromise = null;
    });
    return _killLsPromise;
}
/**
 * Sets up certificate verification in Electron to trust local connections
 * (127.0.0.1 or localhost) used by the language server.
 */
export function setupLocalCertTrust() {
    session.defaultSession.setCertificateVerifyProc((request, callback) => {
        if (request.hostname === '127.0.0.1' || request.hostname === 'localhost') {
            callback(0); // Accept
        }
        else {
            callback(-3); // Default validation
        }
    });
}

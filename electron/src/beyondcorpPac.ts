import { app, session } from "electron";
import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { isScriptJailSession } from "./scriptJail";
/**
 * Chrome Web Store / enterprise force-installed extension IDs for the BeyondCorp
 * proxy extension (production first, followed by development).
 */
export const BEYONDCORP_EXTENSION_IDS = [
    'aihpiglmnhnhijdnjghpfnlledckkhja',
    'mnhjodcoklifmaholfognbdkgohlcbmg',
];
/** Filename of the bundled PAC script inside the unpacked extension directory. */
export const BEYONDCORP_PAC_FILENAME = 'beyondcorp_bundled.pac.js';
/**
 * Default persistent partition used by the built-in `<webview>` browser before
 * user identity resolves (must match `ANONYMOUS_BROWSER_PARTITION` in AUIT).
 */
export const ANONYMOUS_WEBVIEW_PARTITION = 'persist:hub-browser-anonymous';
const WEBVIEW_PARTITION_DIR_PREFIX = 'hub-browser-';
const PROFILE_DIR_RE = /^(Default|Profile \d+)$/;
const XUP_PROXY_DIRECTIVE_RE = /(?:^|\s|;)(?:HTTPS|PROXY)\s+[^;]*xup\./i;
const XUP_PROXY_ENTRY_RE = /^(?:HTTPS|PROXY)\s+[^;]*xup\./i;
function resolveDefaultAppDataPath() {
    try {
        return app.getPath('appData');
    }
    catch {
        return '';
    }
}
function listSubdirectories(dirPath) {
    try {
        return fs
            .readdirSync(dirPath, { withFileTypes: true })
            .filter((entry) => entry.isDirectory())
            .map((entry) => entry.name);
    }
    catch {
        return [];
    }
}
function isNonEmptyRegularFile(filePath) {
    try {
        const stat = fs.statSync(filePath);
        return stat.isFile() && stat.size > 0;
    }
    catch {
        return false;
    }
}
/**
 * Returns candidate Chrome `User Data` directories for the given platform in
 * channel priority order (Stable, Beta, Canary/Unstable).
 */
export function getChromeUserDataDirs(platform = process.platform, appDataPath, localAppDataPath = process.env.LOCALAPPDATA, homePath = os.homedir()) {
    switch (platform) {
        case 'darwin': {
            const base = appDataPath ?? resolveDefaultAppDataPath();
            if (!base) {
                return [];
            }
            return [
                path.join(base, 'Google', 'Chrome'),
                path.join(base, 'Google', 'Chrome Beta'),
                path.join(base, 'Google', 'Chrome Canary'),
            ];
        }
        case 'linux': {
            const base = appDataPath ?? resolveDefaultAppDataPath();
            if (!base) {
                return [];
            }
            return [
                path.join(base, 'google-chrome'),
                path.join(base, 'google-chrome-beta'),
                path.join(base, 'google-chrome-unstable'),
            ];
        }
        case 'win32': {
            const base = localAppDataPath ||
                appDataPath ||
                (homePath ? path.join(homePath, 'AppData', 'Local') : '');
            if (!base) {
                return [];
            }
            return [
                path.join(base, 'Google', 'Chrome', 'User Data'),
                path.join(base, 'Google', 'Chrome Beta', 'User Data'),
                path.join(base, 'Google', 'Chrome SxS', 'User Data'),
            ];
        }
        default:
            return [];
    }
}
/**
 * Scans candidate Chrome `User Data` directories for the unpacked BeyondCorp
 * extension's bundled PAC file (`beyondcorp_bundled.pac.js`).
 *
 * Inspects `Default` before numerically sorted `Profile N` directories and
 * selects the highest version directory containing a non-empty PAC file.
 * Returns `null` when the extension is absent.
 */
export function findBeyondCorpPacFile(userDataDirs) {
    // Phase 1 reads the force-installed Chrome extension's bundled PAC file from
    // the local disk; Phase 2 will transition to native OS-level MDM / Managed
    // Preferences policy keys (ProxyPacUrl, AutoSelectCertificateForUrls).
    const candidateDirs = userDataDirs ?? getChromeUserDataDirs();
    for (const userDataDir of candidateDirs) {
        const profiles = listSubdirectories(userDataDir)
            .filter((name) => PROFILE_DIR_RE.test(name))
            .sort((a, b) => {
            if (a === b) {
                return 0;
            }
            if (a === 'Default') {
                return -1;
            }
            if (b === 'Default') {
                return 1;
            }
            return a.localeCompare(b, undefined, { numeric: true });
        });
        for (const profile of profiles) {
            for (const extId of BEYONDCORP_EXTENSION_IDS) {
                const extDir = path.join(userDataDir, profile, 'Extensions', extId);
                const versions = listSubdirectories(extDir).sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
                for (const version of versions) {
                    const pacPath = path.join(extDir, version, BEYONDCORP_PAC_FILENAME);
                    if (isNonEmptyRegularFile(pacPath)) {
                        return pacPath;
                    }
                }
            }
        }
    }
    return null;
}
/**
 * Wraps `FindProxyForURL` in the given PAC script source so any `xup.` proxy
 * entry is stripped from the directive list, falling back to `'DIRECT'` only
 * when no non-`xup.` directives remain.
 */
export function wrapBeyondCorpPacScript(rawPacJs) {
    // XUP proxy endpoints challenge clients with HTTP 407 Proxy Authentication
    // Required, which relies on the Chrome extension's webRequest.onAuthRequired
    // listener that does not run inside an Electron <webview>. Stripping xup
    // directives (and falling back to DIRECT only if nothing else remains)
    // avoids 407 failures on third-party SaaS domains while preserving any
    // non-xup fallback routes (such as l2-uberproxy and up.gcp).
    return `${rawPacJs}
;(function() {
  if (typeof FindProxyForURL !== 'function') {
    return;
  }
  var originalFindProxyForURL = FindProxyForURL;
  var xupProxyDirectiveRe = ${XUP_PROXY_DIRECTIVE_RE.toString()};
  var xupProxyEntryRe = ${XUP_PROXY_ENTRY_RE.toString()};
  FindProxyForURL = function(url, host) {
    var result = originalFindProxyForURL(url, host);
    if (typeof result !== 'string' || !xupProxyDirectiveRe.test(result)) {
      return result;
    }
    var entries = result.split(';');
    var filtered = [];
    for (var i = 0; i < entries.length; i++) {
      var entry = entries[i].trim();
      if (entry && !xupProxyEntryRe.test(entry)) {
        filtered.push(entry);
      }
    }
    return filtered.length > 0 ? filtered.join('; ') : 'DIRECT';
  };
})();
`;
}
/**
 * Locates the local BeyondCorp PAC file, wraps it with `wrapBeyondCorpPacScript`,
 * and encodes it as a base64 `data:application/x-ns-proxy-autoconfig` URI.
 * Returns `null` if no valid PAC file is found or reading fails.
 */
export function loadBeyondCorpPacDataUri(userDataDirs) {
    const pacPath = findBeyondCorpPacFile(userDataDirs);
    if (!pacPath) {
        return null;
    }
    try {
        const rawPacJs = fs.readFileSync(pacPath, 'utf8');
        if (!rawPacJs || !rawPacJs.trim()) {
            return null;
        }
        const wrapped = wrapBeyondCorpPacScript(rawPacJs);
        return `data:application/x-ns-proxy-autoconfig;base64,${Buffer.from(wrapped, 'utf8').toString('base64')}`;
    }
    catch {
        return null;
    }
}
/**
 * Creates a `<webview>` session proxy configurator that resolves the PAC `data:`
 * URI at most once, skips `session.defaultSession`, holds in-flight initial
 * requests via `webRequest.onBeforeRequest` until `session.setProxy` resolves,
 * and applies `session.setProxy` at most once per `Session` instance.
 */
export function createWebviewProxyConfigurator(resolvePacDataUri = () => loadBeyondCorpPacDataUri(), options) {
    const configuredSessions = new WeakMap();
    let hasResolvedPacDataUri = false;
    let cachedPacDataUri = null;
    return (targetSession) => {
        const resolvedDefaultSession = options?.defaultSession !== undefined
            ? options.defaultSession
            : session?.defaultSession;
        if (!targetSession ||
            (resolvedDefaultSession && targetSession === resolvedDefaultSession) ||
            isScriptJailSession(targetSession)) {
            return Promise.resolve();
        }
        const existingPromise = configuredSessions.get(targetSession);
        if (existingPromise) {
            return existingPromise;
        }
        if (!hasResolvedPacDataUri) {
            hasResolvedPacDataUri = true;
            cachedPacDataUri = resolvePacDataUri();
            if (!cachedPacDataUri) {
                console.info('[BeyondCorpPAC] No local BeyondCorp PAC file found; skipping webview proxy configuration.');
            }
        }
        if (!cachedPacDataUri) {
            return Promise.resolve();
        }
        let releaseHold;
        const holdGate = new Promise((resolve) => {
            releaseHold = resolve;
        });
        if (targetSession.webRequest?.onBeforeRequest) {
            targetSession.webRequest.onBeforeRequest((_details, callback) => {
                void holdGate.then(() => {
                    callback({});
                });
            });
        }
        const proxyPromise = Promise.resolve(targetSession.setProxy({ pacScript: cachedPacDataUri }))
            .catch((err) => {
            configuredSessions.delete(targetSession);
            console.warn('[BeyondCorpPAC] Failed to configure webview session proxy:', err);
        })
            .finally(() => {
            if (targetSession.webRequest?.onBeforeRequest) {
                targetSession.webRequest.onBeforeRequest(null);
            }
            releaseHold();
        });
        configuredSessions.set(targetSession, proxyPromise);
        return proxyPromise;
    };
}
/**
 * Default `<webview>` session proxy configurator used by the main process.
 */
export const configureWebviewSessionProxy = createWebviewProxyConfigurator();
/**
 * Pre-configures the BeyondCorp PAC proxy on `persist:hub-browser-anonymous`
 * and any existing `persist:hub-browser-*` account partitions on disk before
 * any `BrowserWindow` or `<webview>` is created.
 */
export async function preconfigureWebviewPartitionProxies(options) {
    const configureSession = options?.configureSession ?? configureWebviewSessionProxy;
    const fromPartition = options?.fromPartition ??
        (typeof session?.fromPartition === 'function'
            ? (partition) => session.fromPartition(partition)
            : undefined);
    if (!fromPartition) {
        return;
    }
    const partitions = new Set([ANONYMOUS_WEBVIEW_PARTITION]);
    let userDataPath = options?.userDataPath;
    if (userDataPath === undefined) {
        try {
            userDataPath = app.getPath('userData');
        }
        catch {
            userDataPath = '';
        }
    }
    if (userDataPath) {
        const partitionsDir = path.join(userDataPath, 'Partitions');
        for (const dirName of listSubdirectories(partitionsDir)) {
            if (dirName.startsWith(WEBVIEW_PARTITION_DIR_PREFIX)) {
                partitions.add(`persist:${dirName}`);
            }
        }
    }
    await Promise.all([...partitions].map((partition) => configureSession(fromPartition(partition))));
}

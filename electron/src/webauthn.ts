import { BrowserWindow, dialog, session } from "electron";
import * as path from "path";
import { registerCableWebAuthnIpcHandlers, recordWebviewUserActivation } from "./cablev2";
import { resolveHubWindowFromWebContents, getFocusedHubWindow, getHubWindows } from "./utils";
/** Absolute path to the compiled `<webview>` WebAuthn frame preload script. */
export const WEBVIEW_WEBAUTHN_PRELOAD_PATH = path.join(__dirname, 'webviewWebAuthnPreload.js');
const ELECTRON_LOG_PRELOAD_ID = 'electron-log-preload';
const ELECTRON_LOG_PRELOAD_FILE_RE = /(?:^|[\\/])electron-log-preload\.js$/i;
/**
 * Removes any `electron-log` renderer preload script from a non-default
 * `<webview>` session so `<webview>` frames do not expose `window.__electronLog`.
 */
export function stripElectronLogPreloadFromSession(targetSession) {
    if (!targetSession) {
        return;
    }
    if (typeof targetSession.getPreloadScripts === 'function' &&
        typeof targetSession.unregisterPreloadScript === 'function') {
        for (const script of targetSession.getPreloadScripts()) {
            if (script.id === ELECTRON_LOG_PRELOAD_ID ||
                ELECTRON_LOG_PRELOAD_FILE_RE.test(script.filePath ?? '')) {
                targetSession.unregisterPreloadScript(script.id);
            }
        }
    }
    else if (typeof targetSession.getPreloads === 'function' &&
        typeof targetSession.setPreloads === 'function') {
        const current = targetSession.getPreloads();
        const filtered = current.filter((filePath) => !ELECTRON_LOG_PRELOAD_FILE_RE.test(filePath));
        if (filtered.length !== current.length) {
            targetSession.setPreloads(filtered);
        }
    }
}
/**
 * Configures macOS `caBLEv2` Hybrid Transport IPC handlers for WebAuthn
 * requests (`navigator.credentials.get`). No-op on non-macOS platforms.
 *
 * Note: macOS Touch ID / Secure Enclave (`app.configureWebAuthn`) is not
 * enabled because `keychain-access-groups` is a restricted Apple entitlement
 * enforced by AMFI against an embedded `.provisionprofile`, which terminates
 * Developer-ID-signed desktop distributions that do not bundle a provisioning
 * profile.
 */
export function configurePlatformWebAuthn(options) {
    const platform = options?.platform ?? process.platform;
    if (platform !== 'darwin') {
        return;
    }
    const registerCableIpc = options?.registerCableIpc ?? registerCableWebAuthnIpcHandlers;
    registerCableIpc();
}
/**
 * Attaches user-activation listeners (`before-input-event` and `input-event`)
 * to a `<webview>` guest `WebContents` so main-process `caBLEv2` IPC handlers
 * can enforce recent user interaction before presenting the passkey QR modal.
 */
export function attachWebviewWebAuthnUserActivationTracking(contents) {
    if (!contents || typeof contents.on !== 'function') {
        return;
    }
    contents.on('before-input-event', () => {
        recordWebviewUserActivation(contents.id);
    });
    contents.on('input-event', (_event, inputEvent) => {
        const type = inputEvent?.type;
        if (!type ||
            type === 'mouseDown' ||
            type === 'mouseUp' ||
            type === 'rawKeyDown' ||
            type === 'keyDown' ||
            type === 'char' ||
            type === 'gestureTap') {
            recordWebviewUserActivation(contents.id);
        }
    });
}
/**
 * Formats a human-readable label for a discoverable WebAuthn credential in the
 * account selection dialog.
 */
export function formatWebAuthnAccountLabel(account, index) {
    const name = account.name?.trim();
    const displayName = account.displayName?.trim();
    if (displayName && name && displayName !== name) {
        return `${displayName} (${name})`;
    }
    if (name) {
        return name;
    }
    if (displayName) {
        return displayName;
    }
    return `Account ${index + 1}`;
}
/**
 * Resolves the owning `BrowserWindow` for a `select-webauthn-account` event's
 * originating `WebFrameMain`, traversing `<webview>` `hostWebContents` when
 * the request originates inside an embedded `<webview>`.
 */
function resolveWindowFromWebAuthnFrame(frame) {
    if (!frame || typeof frame !== 'object') {
        return null;
    }
    const frameContents = frame.webContents;
    if (!frameContents) {
        return null;
    }
    const resolved = resolveHubWindowFromWebContents(frameContents);
    if (resolved) {
        return resolved;
    }
    const hostContents = frameContents.hostWebContents ?? frameContents;
    if (typeof BrowserWindow?.fromWebContents === 'function') {
        return (BrowserWindow.fromWebContents(hostContents) ??
            BrowserWindow.fromWebContents(frameContents) ??
            null);
    }
    return null;
}
/**
 * Creates an idempotent `Session` configurator that registers a
 * `'select-webauthn-account'` listener and (for non-default `<webview>`
 * sessions) registers the frame WebAuthn preload script at most once per
 * `Session` instance.
 */
export function createWebAuthnSessionConfigurator(options) {
    const configuredSessions = new WeakSet();
    const isHeadless = options?.isHeadless ??
        (() => process.env.ELECTRON_OZONE_PLATFORM_HINT === 'headless');
    const getParentWindow = options?.getParentWindow ??
        (() => {
            return getFocusedHubWindow() ?? getHubWindows()[0] ?? null;
        });
    const showMessageBox = options?.showMessageBox ??
        ((win, boxOptions) => dialog.showMessageBox(win, boxOptions));
    return (targetSession) => {
        if (!targetSession || typeof targetSession.on !== 'function') {
            return;
        }
        const resolvedDefaultSession = options?.defaultSession !== undefined
            ? options.defaultSession
            : session?.defaultSession;
        if (resolvedDefaultSession !== targetSession) {
            stripElectronLogPreloadFromSession(targetSession);
        }
        if (configuredSessions.has(targetSession)) {
            return;
        }
        configuredSessions.add(targetSession);
        if (resolvedDefaultSession !== targetSession &&
            typeof targetSession.registerPreloadScript === 'function') {
            try {
                targetSession.registerPreloadScript({
                    type: 'frame',
                    filePath: WEBVIEW_WEBAUTHN_PRELOAD_PATH,
                });
            }
            catch (err) {
                console.warn('[WebAuthn] Failed to register <webview> WebAuthn preload script:', err);
            }
        }
        targetSession.on('select-webauthn-account', (_event, details, callback) => {
            // Electron leaves the WebAuthn assertion pending until `callback` is
            // invoked and cancels with NotAllowedError if no listener responds.
            let settled = false;
            const respondOnce = (credentialId) => {
                if (settled) {
                    return;
                }
                settled = true;
                callback(credentialId ?? null);
            };
            void (async () => {
                let selectedCredentialId = null;
                try {
                    const accounts = details?.accounts ?? [];
                    if (accounts.length === 0) {
                        selectedCredentialId = null;
                        return;
                    }
                    if (accounts.length === 1) {
                        selectedCredentialId = accounts[0].credentialId;
                        return;
                    }
                    if (isHeadless()) {
                        selectedCredentialId = accounts[0].credentialId;
                        return;
                    }
                    const win = resolveWindowFromWebAuthnFrame(details?.frame) ?? getParentWindow();
                    if (!win || win.isDestroyed?.()) {
                        selectedCredentialId = null;
                        return;
                    }
                    const accountLabels = accounts.map((acc, idx) => formatWebAuthnAccountLabel(acc, idx));
                    const cancelIndex = accountLabels.length;
                    const rpLabel = details.relyingPartyId || 'this site';
                    const result = await showMessageBox(win, {
                        type: 'question',
                        title: 'Choose a Passkey',
                        message: `Sign in to ${rpLabel}`,
                        detail: 'Select a passkey account to continue:',
                        buttons: [...accountLabels, 'Cancel'],
                        defaultId: 0,
                        cancelId: cancelIndex,
                    });
                    if (result.response >= 0 && result.response < accounts.length) {
                        selectedCredentialId = accounts[result.response].credentialId;
                    }
                    else {
                        selectedCredentialId = null;
                    }
                }
                catch (err) {
                    console.warn('[WebAuthn] Failed to select WebAuthn account:', err);
                    selectedCredentialId = null;
                }
                finally {
                    respondOnce(selectedCredentialId);
                }
            })();
        });
    };
}
/**
 * Default `Session` WebAuthn configurator used by the main process.
 */
export const configureSessionWebAuthn = createWebAuthnSessionConfigurator();

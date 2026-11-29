/**
 * Which WebContents may use loopback WebRTC (the computer pane's preview,
 * P3-1). `--allow-loopback-in-peer-connection` is process-wide, so it is
 * paired with an allowlist (rt-security P2-SEC-P3H-1):
 *
 * - every WebContents starts on `default_public_interface_only` (no loopback
 *   or LAN candidates): popups, webview guests, views, offscreen pages;
 * - only a Hub UI window registered at creation (utils.createWindow) gets
 *   `default`, and only while its main frame shows the Hub UI origin; any
 *   other navigation puts it back first;
 * - the preview IPC accepts only those WebContents (previewIpc.ts).
 */
import { app, webContents } from "electron";
import { WINDOW_ORIGIN } from "../constants";
const RESTRICTED = 'default_public_interface_only';
const viewers = new Set();
let configured = false;
/** The LS port the Hub UI is served on (0 while unknown). */
let lsPort = () => 0;
/**
 * True for the Hub UI: https://127.0.0.1:<the LS port>/ (the LS-served app;
 * no other local TLS server qualifies, and nothing does while the port is
 * unknown), or the DEV_URL origin in development.
 */
export function isHubUiUrl(url, devUrl = process.env.DEV_URL, port = lsPort()) {
    let u;
    try {
        u = new URL(url);
    }
    catch {
        return false;
    }
    if (devUrl) {
        try {
            if (u.origin === new URL(devUrl).origin) {
                return true;
            }
        }
        catch {
            // a bad DEV_URL allows nothing extra
        }
    }
    const hub = new URL(WINDOW_ORIGIN);
    return (u.protocol === hub.protocol &&
        u.hostname === hub.hostname &&
        Number.isInteger(port) &&
        port > 0 &&
        u.port === String(port));
}
/** The WebRTC IP handling policy a WebContents gets. */
export function previewPolicyFor(registered, url, devUrl, port) {
    return registered && isHubUiUrl(url, devUrl, port) ? 'default' : RESTRICTED;
}
/** May this WebContents signal with the desktop host? */
export function isPreviewViewer(wc) {
    return (configured &&
        !wc.isDestroyed() &&
        viewers.has(wc.id) &&
        wc.getType() === 'window' &&
        isHubUiUrl(wc.getURL()));
}
/**
 * Turns loopback WebRTC on for the Hub UI only. Call before the app is
 * ready; darwin with the preview on.
 */
export function configurePreviewWebRtc(enabled, currentLsPort) {
    if (process.platform !== 'darwin' || !enabled || configured) {
        return;
    }
    configured = true;
    lsPort = currentLsPort;
    app.commandLine.appendSwitch('allow-loopback-in-peer-connection');
    app.on('web-contents-created', (_event, wc) => {
        wc.setWebRTCIPHandlingPolicy(RESTRICTED);
    });
}
let agentsActive = false;
/** Whether some agent works on the computer now (for the pane's auto-open). */
export function previewAgentsActive() {
    return agentsActive;
}
/**
 * Tells the Hub UI windows whether some agent works on the computer now
 * (`computer-preview:active`), so the Agents pane can auto-open without a
 * session. Sent on change only, to registered windows showing the Hub UI.
 */
export function setPreviewAgentsActive(active) {
    if (active === agentsActive) {
        return;
    }
    agentsActive = active;
    if (!configured) {
        return;
    }
    for (const wc of webContents.getAllWebContents()) {
        if (isPreviewViewer(wc)) {
            wc.send('computer-preview:active', active);
        }
    }
}
/** Most actor ids sent to the UI (the LS caps concurrent agents far lower). */
export const MAX_ACTIVE_AGENT_IDS = 32;
const ACTOR_ID = /^[\x21-\x7e]{1,128}$/;
/** Well-formed actor ids, de-duplicated, sorted and capped. */
export function activeAgentIds(ids) {
    return [
        ...new Set(ids.filter((x) => typeof x === 'string' && ACTOR_ID.test(x))),
    ]
        .sort()
        .slice(0, MAX_ACTIVE_AGENT_IDS);
}
let activeAgents = [];
/** The agents holding a computer lease that the user did not stop. */
export function previewActiveAgents() {
    return [...activeAgents];
}
/**
 * Tells the Hub UI windows which agents hold a computer lease and were not
 * stopped (`computer-preview:active-agents`), so the Agents pane can auto-open
 * per new agent without a session. Sent on change only, to registered windows
 * showing the Hub UI.
 */
export function setPreviewActiveAgents(ids) {
    const next = activeAgentIds(ids);
    if (next.join('\n') === activeAgents.join('\n')) {
        return;
    }
    activeAgents = next;
    if (!configured) {
        return;
    }
    for (const wc of webContents.getAllWebContents()) {
        if (isPreviewViewer(wc)) {
            wc.send('computer-preview:active-agents', [...next]);
        }
    }
}
/** Registers a Hub UI window's WebContents (from utils.createWindow). */
export function registerPreviewViewer(wc) {
    if (!configured) {
        return;
    }
    const id = wc.id;
    viewers.add(id);
    const apply = (url) => {
        if (!wc.isDestroyed()) {
            wc.setWebRTCIPHandlingPolicy(previewPolicyFor(viewers.has(id), url));
        }
    };
    // Restrict before a main-frame navigation leaves the Hub UI; re-check once
    // it committed.
    wc.on('did-start-navigation', (details) => {
        if (details.isMainFrame) {
            apply(details.url);
        }
    });
    wc.on('did-navigate', (_e, url) => apply(url));
    wc.once('destroyed', () => viewers.delete(id));
    apply(wc.getURL());
}

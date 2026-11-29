/**
 * Local signaling for the computer pane's live preview (P3-1): the renderer
 * (preload `window.agyComputerPreview`) opens a WebRTC session with the
 * embedded desktop host over IPC. Renderer <-> main only; media never
 * touches IPC.
 *
 * Only the top frame of a registered local Hub UI window showing the Hub UI
 * may call it (previewViewers.ts; not SSH windows, popups, webview guests or
 * subframes), and
 * a session belongs to the webContents that opened it: only
 * it can answer, renew or close it, and its sessions close when it goes
 * away. SDP is never logged.
 *
 * Stop all / Stop agent (`computer-preview:stop-all`, `:stop-agent`) take the
 * same host path as the viewer's DataChannel messages but need no session,
 * so the Agents pane can stop agents while the preview is down.
 */
import { ipcMain } from "electron";
import { isRemoteContents } from "../remote/remoteWindowSecurity";
import { isActorId } from "../desktopHost/protocol";
import { computerPreview, stopAllComputerAgents, stopComputerAgent, previewSidecarMissing } from "./index";
import { registerComputerPermissionsIpc } from "./permissionsIpc";
import { isPreviewViewer, previewAgentsActive, previewActiveAgents } from "./previewViewers";
const owners = new Map();
const watched = new Set();
/** Previews whose session closes we already listen to (owner cleanup). */
const hooked = new WeakSet();
function checkSender(e) {
    const wc = e.sender;
    if (wc.getType() !== 'window' ||
        e.senderFrame !== wc.mainFrame ||
        // An SSH window shows another computer's Hub, never this desktop.
        isRemoteContents(wc) ||
        !isPreviewViewer(wc)) {
        throw new Error('computer preview: not allowed from this frame');
    }
    return wc;
}
function owned(e, sessionId) {
    const wc = checkSender(e);
    if (typeof sessionId !== 'string' || owners.get(sessionId) !== wc.id) {
        throw new Error('computer preview: unknown session');
    }
    return sessionId;
}
function preview() {
    const p = computerPreview();
    if (!p) {
        throw new Error('computer preview is not available');
    }
    return p;
}
export const STOP_CHANNELS = Object.freeze({
    stopAll: 'computer-preview:stop-all',
    stopAgent: 'computer-preview:stop-agent',
});
/**
 * Stop all / Stop agent for the Hub UI. With computer use off they resolve
 * as no-ops (nothing can run), so the Agents pane's Stop never errors.
 */
export function registerComputerStopIpc(computerUseOn) {
    if (!computerUseOn) {
        ipcMain.handle(STOP_CHANNELS.stopAll, () => { });
        ipcMain.handle(STOP_CHANNELS.stopAgent, () => { });
        return;
    }
    ipcMain.handle(STOP_CHANNELS.stopAll, async (e) => {
        checkSender(e);
        await stopAllComputerAgents('Agents pane Stop');
    });
    ipcMain.handle(STOP_CHANNELS.stopAgent, (e, actorId) => {
        checkSender(e);
        if (!isActorId(actorId)) {
            throw new Error('computer preview: bad actor id');
        }
        stopComputerAgent(actorId);
    });
}
/** The failure for an open with no preview running. */
export function previewUnavailable(sidecarMissing) {
    return sidecarMissing
        ? {
            ok: false,
            error: {
                code: 'SIDECAR_MISSING',
                message: 'live preview unavailable: agy-desktop-rtc is not installed',
            },
        }
        : {
            ok: false,
            error: {
                code: 'UNAVAILABLE',
                message: 'computer preview is not available',
            },
        };
}
/** The failure for an open that threw (never SDP: an error message only). */
export function previewOpenFailed(err) {
    const message = (err instanceof Error ? err.message : String(err)).slice(0, 200);
    // DesktopHelper fails what waits on a child that never spawned this way.
    const code = /helper spawn error/.test(message)
        ? 'SPAWN_FAILED'
        : 'OPEN_FAILED';
    return { ok: false, error: { code, message } };
}
export function registerComputerPreviewIpc() {
    // The permission onboarding card (macOS TCC); works with the preview off.
    registerComputerPermissionsIpc();
    ipcMain.handle('computer-preview:open', async (e) => {
        const wc = checkSender(e);
        const p = computerPreview();
        if (!p) {
            return previewUnavailable(previewSidecarMissing());
        }
        if (!hooked.has(p)) {
            hooked.add(p);
            // TTL expiry, PC failure, DataChannel close: forget the owner too.
            p.onClosed((sid) => owners.delete(sid));
        }
        let offer;
        try {
            offer = await p.open();
        }
        catch (err) {
            console.warn('[ComputerUse] preview open failed:', err);
            return previewOpenFailed(err);
        }
        if (wc.isDestroyed()) {
            // The window went away while the offer was gathered.
            p.close(offer.sessionId);
            throw new Error('computer preview: the window closed');
        }
        owners.set(offer.sessionId, wc.id);
        if (!watched.has(wc.id)) {
            watched.add(wc.id);
            const id = wc.id;
            wc.once('destroyed', () => {
                watched.delete(id);
                for (const [sid, owner] of [...owners]) {
                    if (owner === id) {
                        owners.delete(sid);
                        computerPreview()?.close(sid);
                    }
                }
            });
        }
        return { ok: true, ...offer };
    });
    ipcMain.handle('computer-preview:get-active', (e) => {
        checkSender(e);
        return previewAgentsActive();
    });
    ipcMain.handle('computer-preview:get-active-agents', (e) => {
        checkSender(e);
        return previewActiveAgents();
    });
    ipcMain.handle('computer-preview:answer', async (e, sessionId, sdp) => {
        await preview().answer(owned(e, sessionId), sdp);
    });
    ipcMain.handle('computer-preview:renew', (e, sessionId) => {
        const id = owned(e, sessionId);
        const ok = preview().renew(id);
        if (!ok) {
            owners.delete(id);
        }
        return ok;
    });
    ipcMain.handle('computer-preview:close', (e, sessionId) => {
        let id;
        try {
            id = owned(e, sessionId);
        }
        catch {
            return; // closing something unknown is a no-op
        }
        owners.delete(id);
        computerPreview()?.close(id);
    });
}

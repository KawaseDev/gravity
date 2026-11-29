/**
 * Sandboxed preload bridge for `agy-browser-stream://capture/`.
 * Uses `import type` only from `./capturePage` so CommonJS emits zero relative
 * `require` calls under `sandbox: true`.
 */
import { contextBridge, ipcRenderer } from "electron";
export const BROWSER_STREAM_COMMAND_CHANNEL = 'agy-browser-stream:command';
export const BROWSER_STREAM_ACK_CHANNEL = 'agy-browser-stream:ack';
export const BROWSER_STREAM_EVENT_CHANNEL = 'agy-browser-stream:event';
const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
/** Builds the `window.agyBrowserCapture` bridge over narrow IPC channels. */
export function createCapturePreloadBridge(ipc) {
    return {
        onCommand: (handler) => {
            if (typeof handler !== 'function') {
                return () => { };
            }
            let active = true;
            const fn = (_e, p) => {
                if (active && isObj(p)) {
                    handler(p);
                }
            };
            ipc.on(BROWSER_STREAM_COMMAND_CHANNEL, fn);
            return () => {
                if (active) {
                    active = false;
                    ipc.removeListener(BROWSER_STREAM_COMMAND_CHANNEL, fn);
                }
            };
        },
        ackCommand: (ack) => {
            if (isObj(ack)) {
                ipc.send(BROWSER_STREAM_ACK_CHANNEL, ack);
            }
        },
        sendEvent: (event) => {
            if (isObj(event)) {
                ipc.send(BROWSER_STREAM_EVENT_CHANNEL, event);
            }
        },
    };
}
const win = globalThis.window;
if ((process.type === 'renderer' ||
    (typeof win === 'object' && win !== null)) &&
    typeof contextBridge?.exposeInMainWorld === 'function' &&
    typeof ipcRenderer?.on === 'function' &&
    typeof ipcRenderer?.removeListener === 'function' &&
    typeof ipcRenderer?.send === 'function') {
    contextBridge.exposeInMainWorld('agyBrowserCapture', createCapturePreloadBridge({
        on: ipcRenderer.on.bind(ipcRenderer),
        removeListener: ipcRenderer.removeListener.bind(ipcRenderer),
        send: ipcRenderer.send.bind(ipcRenderer),
    }));
}

/**
 * Preload script — runs in every BrowserWindow before the page loads.
 * Exposes a minimal, secure API via contextBridge so the renderer can
 * communicate with the main-process auto-updater without nodeIntegration.
 */
import { ipcRenderer, webFrame, webUtils, contextBridge } from "electron";
const updaterAPI = {
    onStateChanged: (callback) => {
        const handler = (_event, state) => {
            callback(state);
        };
        ipcRenderer.on('updater:state-changed', handler);
        // Return unsubscribe function
        return () => {
            ipcRenderer.removeListener('updater:state-changed', handler);
        };
    },
    applyUpdate: () => ipcRenderer.invoke('updater:apply'),
    quitAndInstall: () => ipcRenderer.invoke('updater:quit-and-install'),
    checkForUpdates: () => ipcRenderer.invoke('updater:check-for-updates'),
    getState: () => ipcRenderer.invoke('updater:get-state'),
};
let deviceChooserSubscriberCount = 0;
const dialogAPI = {
    showOpenDialog: () => ipcRenderer.invoke('dialog:open-workspace'),
    showOpenMultipleFolderDialog: () => ipcRenderer.invoke('dialog:open-workspaces'),
};
const notificationAPI = {
    send: (options) => ipcRenderer.invoke('notification:send', options),
    openSystemPreferences: () => ipcRenderer.invoke('notification:open-system-preferences'),
    onClicked: (callback) => {
        const handler = (_event, payload) => {
            callback(payload);
        };
        ipcRenderer.on('notification:clicked', handler);
        return () => {
            ipcRenderer.removeListener('notification:clicked', handler);
        };
    },
};
const storageAPI = {
    getItems: () => ipcRenderer.invoke('storage:get-items'),
    updateItems: (changes) => ipcRenderer.invoke('storage:update-items', changes),
    onChanged: (callback) => {
        const handler = (_event, changes) => {
            callback(changes);
        };
        ipcRenderer.on('storage:changed', handler);
        return () => {
            ipcRenderer.removeListener('storage:changed', handler);
        };
    },
};
const logsAPI = {
    getElectronLogs: () => ipcRenderer.invoke('logs:electron'),
};
const extensionsAPI = {
    sendAuthorities: (authoritiesMap) => ipcRenderer.invoke('extensions:send-authorities', authoritiesMap),
};
const deepLinkAPI = {
    onDeepLink: (callback) => {
        const handler = (_event, url) => {
            callback(url);
        };
        ipcRenderer.on('deep-link', handler);
        return () => {
            ipcRenderer.removeListener('deep-link', handler);
        };
    },
    getStoredDeepLink: () => ipcRenderer.invoke('deep-link:get-stored'),
};
const agentAPI = {
    updateActiveAgentCount: (count) => ipcRenderer.invoke('agent:update-active-count', count),
};
// Native API
// Mirrors utils.ts's WCV_THREE_LAYER_STACK_ARG: a sandboxed preload can't
// import it. Declared before `wcvBrowserAPI`, which reads it at load time.
export const WCV_THREE_LAYER_STACK_ARG = '--agy-wcv-three-layer-stack=1';
function subscribeIpcChannel(channel, callback) {
    const handler = (_event, payload) => {
        callback(payload);
    };
    ipcRenderer.on(channel, handler);
    return () => {
        ipcRenderer.removeListener(channel, handler);
    };
}
const wcvBrowserAPI = {
    isThreeLayerStack: Array.isArray(process.argv) &&
        process.argv.includes(WCV_THREE_LAYER_STACK_ARG),
    acquire: (req) => ipcRenderer.invoke('wcv:acquire', req),
    show: (tabKey, boundsCss, options) => options !== undefined
        ? ipcRenderer.invoke('wcv:show', tabKey, boundsCss, options)
        : ipcRenderer.invoke('wcv:show', tabKey, boundsCss),
    hide: (tabKey) => ipcRenderer.invoke('wcv:hide', tabKey),
    setBounds: (tabKey, boundsCss, options) => {
        if (options !== undefined) {
            ipcRenderer.send('wcv:set-bounds-sync', tabKey, boundsCss, options);
        }
        else {
            ipcRenderer.send('wcv:set-bounds-sync', tabKey, boundsCss);
        }
        return Promise.resolve();
    },
    setThemeColor: (color) => ipcRenderer.invoke('wcv:set-theme-color', color),
    setPinned: (tabKey, pinned) => ipcRenderer.invoke('wcv:set-pinned', tabKey, pinned),
    setAgentControlling: (tabKey, active) => ipcRenderer.invoke('wcv:set-agent-controlling', tabKey, active),
    setOverlayActive: (tabKey, active) => ipcRenderer.invoke('wcv:set-overlay-active', tabKey, active),
    setPortalOverlayOpen: (open) => ipcRenderer.invoke('wcv:set-portal-overlay-open', open),
    elevate: (tabKey, reason, focusBrowser) => ipcRenderer.invoke('wcv:elevate', tabKey, reason, focusBrowser),
    setDragOver: (tabKey, active) => ipcRenderer.invoke('wcv:set-drag-over', tabKey, active),
    demote: (tabKey, reason) => ipcRenderer.invoke('wcv:demote', tabKey, reason),
    find: (tabKey, text, options, token) => ipcRenderer.invoke('wcv:find', tabKey, text, options, token),
    stopFind: (tabKey, action) => ipcRenderer.invoke('wcv:stop-find', tabKey, action),
    focusHub: (tabKey) => ipcRenderer.invoke('wcv:focus-hub', tabKey),
    navigate: (tabKey, url) => ipcRenderer.invoke('wcv:navigate', tabKey, url),
    control: (tabKey, action) => ipcRenderer.invoke('wcv:control', tabKey, action),
    sendMouse: (tabKey, params, coordSpace) => coordSpace !== undefined
        ? ipcRenderer.invoke('wcv:send-mouse', tabKey, params, coordSpace)
        : ipcRenderer.invoke('wcv:send-mouse', tabKey, params),
    sendKey: (tabKey, params) => ipcRenderer.invoke('wcv:send-key', tabKey, params),
    insertText: (tabKey, text) => ipcRenderer.invoke('wcv:insert-text', tabKey, text),
    setViewportSize: (tabKey, size) => ipcRenderer.invoke('wcv:set-viewport-size', tabKey, size),
    capturePage: (tabKey) => ipcRenderer.invoke('wcv:capture-page', tabKey),
    dispose: (tabKey) => ipcRenderer.invoke('wcv:dispose', tabKey),
    onGuestEvent: (cb) => subscribeIpcChannel('wcv:guest-event', cb),
    onZOrderChanged: (cb) => subscribeIpcChannel('wcv:z-order-changed', cb),
    onShortcutForwarded: (cb) => subscribeIpcChannel('wcv:shortcut-forwarded', cb),
    onCursorChanged: (cb) => subscribeIpcChannel('wcv:cursor-changed', cb),
    pushCursorState: (k, s) => ipcRenderer.invoke('wcv:push-cursor-state', k, s),
    onRemoteControlCommand: (cb) => subscribeIpcChannel('wcv:remote-control-command', cb),
    ackRemoteControlCommand: (a) => ipcRenderer.invoke('wcv:remote-control-command-ack', a),
    reclaimRemoteControl: (k, opts) => opts !== undefined
        ? ipcRenderer.invoke('wcv:reclaim-remote-control', k, opts)
        : ipcRenderer.invoke('wcv:reclaim-remote-control', k),
};
let promptRequestSubscriberCount = 0;
const electronNativeAPI = {
    getZoomLevel: () => webFrame.getZoomFactor(),
    getPathForFile: (file) => webUtils.getPathForFile(file),
    setTitleBarOverlay: (options) => ipcRenderer.invoke('window:set-title-bar-overlay', options),
    minimize: () => ipcRenderer.invoke('window:minimize'),
    maximize: () => ipcRenderer.invoke('window:maximize'),
    unmaximize: () => ipcRenderer.invoke('window:unmaximize'),
    isMaximized: () => ipcRenderer.invoke('window:is-maximized'),
    close: () => ipcRenderer.invoke('window:close'),
    toggleDevTools: () => ipcRenderer.invoke('window:toggle-devtools'),
    zoomIn: () => {
        void ipcRenderer.invoke('window:zoom-in');
    },
    zoomOut: () => {
        void ipcRenderer.invoke('window:zoom-out');
    },
    resetZoom: () => {
        void ipcRenderer.invoke('window:reset-zoom');
    },
    openExternal: (url) => ipcRenderer.invoke('shell:open-external', url),
    revealInFilePicker: (path) => ipcRenderer.invoke('shell:reveal-in-file-picker', path),
    onWebviewDeviceChooserEvent: (callback) => {
        if (++deviceChooserSubscriberCount === 1) {
            ipcRenderer.send('webview:device-chooser-subscriber-state', true);
        }
        const unsubscribe = subscribeIpcChannel('webview:device-chooser-event', callback);
        let active = true;
        return () => {
            if (!active) {
                return;
            }
            active = false;
            unsubscribe();
            if (--deviceChooserSubscriberCount === 0) {
                ipcRenderer.send('webview:device-chooser-subscriber-state', false);
            }
        };
    },
    respondWebviewDeviceChooser: (requestId, resolution) => ipcRenderer.invoke('webview:device-chooser-response', requestId, resolution),
    getWebviewMemoryUsage: (webContentsIds) => ipcRenderer.invoke('webview:get-memory-usage', webContentsIds),
    getDefaultDownloadDirectory: () => ipcRenderer.invoke('dialog:get-default-download-dir'),
    showContextMenu: (items) => ipcRenderer.invoke('window:show-context-menu', items),
    closeContextMenu: () => ipcRenderer.invoke('window:close-context-menu'),
    executeJavaScriptInIsolatedWorld: (wcId, worldId, code) => ipcRenderer.invoke('webview:execute-js-isolated-world', wcId, worldId, code),
    scriptJailProtocol: 2,
    listWebviewFrames: (wcId, options) => ipcRenderer.invoke('webview:list-frames', wcId, options),
    executeJavaScriptInFrameIsolatedWorld: (wcId, frameId, code, expectedOrigin, options) => ipcRenderer.invoke('webview:execute-js-frame-isolated-world', wcId, frameId, code, expectedOrigin, options),
    runScriptInJail: (req) => ipcRenderer.invoke('script-jail:run', req),
    abortScriptJail: (jailId) => ipcRenderer.invoke('script-jail:abort', jailId),
    warmScriptJail: () => ipcRenderer.invoke('script-jail:warm'),
    subscribeWebviewSecurityState: (webContentsId, callback) => {
        // The push channel and the initial fetch can race; `seq` orders them.
        let latestSeq = 0;
        let subscribed = true;
        const deliver = (state) => {
            if (!subscribed ||
                !state ||
                state.webContentsId !== webContentsId ||
                state.seq <= latestSeq) {
                return;
            }
            latestSeq = state.seq;
            callback(state);
        };
        const handler = (_event, state) => {
            deliver(state);
        };
        ipcRenderer.on('webview:security-state-changed', handler);
        void ipcRenderer
            .invoke('webview:get-security-state', webContentsId)
            .then(deliver, () => undefined);
        return () => {
            subscribed = false;
            ipcRenderer.removeListener('webview:security-state-changed', handler);
        };
    },
    allowWebviewCertificate: (webContentsId, url) => ipcRenderer.invoke('webview:allow-certificate', webContentsId, url),
    clearWebviewSiteData: (webContentsId, origin) => ipcRenderer.invoke('webview:clear-site-data', webContentsId, origin),
    onWebviewOpenNewTab: (callback) => {
        const handler = (_event, url, webContentsId) => {
            callback(url, webContentsId);
        };
        ipcRenderer.on('webview:open-new-tab', handler);
        return () => {
            ipcRenderer.removeListener('webview:open-new-tab', handler);
        };
    },
    setWebviewDownloadDirectory: (webContentsId, downloadDir) => ipcRenderer.invoke('webview:set-download-dir', webContentsId, downloadDir),
    setWebviewAgentControlled: (webContentsId, active) => ipcRenderer.invoke('webview:set-agent-controlled', webContentsId, active),
    openWebviewDownload: (downloadId) => ipcRenderer.invoke('webview:open-download', downloadId),
    showWebviewDownloadInFolder: (downloadId) => ipcRenderer.invoke('webview:show-download-in-folder', downloadId),
    cancelWebviewDownload: (downloadId) => ipcRenderer.invoke('webview:cancel-download', downloadId),
    resolveWebviewDownload: (downloadId, approve) => ipcRenderer.invoke('webview:resolve-download', downloadId, approve),
    selectDownloadDirectory: (defaultPath) => ipcRenderer.invoke('dialog:select-download-dir', defaultPath),
    onWebviewFaviconUpdated: (callback) => {
        const handler = (_event, payload) => {
            callback(payload);
        };
        ipcRenderer.on('webview:favicon-updated', handler);
        return () => {
            ipcRenderer.removeListener('webview:favicon-updated', handler);
        };
    },
    onWebviewDownloadProgress: (callback) => {
        const handler = (_event, payload) => {
            callback(payload);
        };
        ipcRenderer.on('webview:download-progress', handler);
        return () => {
            ipcRenderer.removeListener('webview:download-progress', handler);
        };
    },
    setWebviewDialogPolicy: (webContentsId, policy) => ipcRenderer.invoke('webview:set-dialog-policy', webContentsId, policy),
    handleWebviewDialog: (webContentsId, decision) => ipcRenderer.invoke('webview:handle-javascript-dialog', webContentsId, decision),
    onWebviewDialogOpening: (callback) => subscribeIpcChannel('webview:javascript-dialog-opening', callback),
    getWebviewNetworkRequests: (webContentsId) => ipcRenderer.invoke('webview:get-network-requests', webContentsId),
    clearWebviewNetworkRequests: (webContentsId) => ipcRenderer.invoke('webview:clear-network-requests', webContentsId),
    onWebviewNetworkRequest: (callback) => subscribeIpcChannel('webview:network-request-updated', callback),
    onWebviewPromptRequest: (callback) => {
        promptRequestSubscriberCount += 1;
        if (promptRequestSubscriberCount === 1) {
            ipcRenderer.send('webview:prompt-subscriber-state', true);
        }
        const unsubscribe = subscribeIpcChannel('webview:prompt-request', callback);
        let active = true;
        return () => {
            if (!active) {
                return;
            }
            active = false;
            unsubscribe();
            promptRequestSubscriberCount = Math.max(0, promptRequestSubscriberCount - 1);
            if (promptRequestSubscriberCount === 0) {
                ipcRenderer.send('webview:prompt-subscriber-state', false);
            }
        };
    },
    respondWebviewPrompt: (promptId, value) => ipcRenderer.invoke('webview:prompt-response', promptId, value),
    setWebviewFileChooserPolicy: (webContentsId, policy) => ipcRenderer.invoke('webview:set-file-chooser-policy', webContentsId, policy),
    handleWebviewFileChooser: (webContentsId, decision) => ipcRenderer.invoke('webview:handle-file-chooser', webContentsId, decision),
    setWebviewInputFiles: (webContentsId, request) => ipcRenderer.invoke('webview:set-input-files', webContentsId, request),
    resolveWebviewUploadFiles: (request) => ipcRenderer.invoke('webview:resolve-upload-files', request),
    onWebviewFileChooserOpened: (callback) => subscribeIpcChannel('webview:file-chooser-opened', callback),
    setWebviewWebMcpEnabled: (enabled) => ipcRenderer.invoke('webview:webmcp-set-enabled', enabled),
    listWebviewWebMcpTools: (webContentsId, origin) => ipcRenderer.invoke('webview:webmcp-list-tools', webContentsId, origin),
    callWebviewWebMcpTool: (webContentsId, origin, params) => ipcRenderer.invoke('webview:webmcp-call-tool', webContentsId, origin, params),
    cancelWebviewWebMcpToolCall: (webContentsId, callId) => ipcRenderer.invoke('webview:webmcp-cancel-tool-call', webContentsId, callId),
    wcvBrowser: wcvBrowserAPI,
};
// SSH windows (a switch in additionalArguments): the LS and its paths are
// remote, so laptop file APIs are hidden and the toolkit uses remote ones.
const BACKEND_SWITCH = '--agy-backend=';
const isRemoteWindow = process.argv
    .find((a) => a.startsWith(BACKEND_SWITCH))
    ?.slice(BACKEND_SWITCH.length) === 'ssh';
// SSH windows have no script jail.
if (!isRemoteWindow) {
    ipcRenderer.on('agy-script-jail:port', (event, payload) => {
        window.postMessage({
            type: 'agy-script-jail-port',
            jailId: payload?.jailId,
        }, '*', event.ports);
    });
}
const ideAPI = {
    isInstalled: () => ipcRenderer.invoke('ide:is-installed'),
};
const wslAPI = {
    getState: () => ipcRenderer.invoke('wsl:get-state'),
    connect: (distro) => ipcRenderer.invoke('wsl:connect', distro),
};
const desktopMicAPI = {
    getAccessStatus: () => ipcRenderer.invoke('mic:get-access-status'),
    requestAccess: () => ipcRenderer.invoke('mic:request-access'),
    openSystemPreferences: () => ipcRenderer.invoke('mic:open-system-preferences'),
};
function createLocalSshRemoteAPI() {
    const progressCallbacks = new Map();
    // A random start: a connect from before a reload can't match a new call.
    let lastRequestId = Math.floor(Math.random() * 2 ** 30);
    ipcRenderer.on('ssh:progress', (_event, progress) => {
        const callback = typeof progress?.requestId === 'number'
            ? progressCallbacks.get(progress.requestId)
            : undefined;
        if (callback && typeof progress?.message === 'string') {
            try {
                callback(progress.message);
            }
            catch {
                // The page's callback failed; the connect goes on.
            }
        }
    });
    return {
        kind: 'local',
        getState: () => ipcRenderer.invoke('ssh:get-state'),
        listHosts: (options) => ipcRenderer.invoke('ssh:list-hosts', { configFile: options?.configFile }),
        chooseConfigFile: () => ipcRenderer.invoke('ssh:choose-config-file'),
        // Only these fields cross, as plain values.
        forgetRecentHost: (entry) => ipcRenderer.invoke('ssh:forget-recent-host', {
            host: entry?.host,
            configFile: entry?.configFile,
        }),
        connect: async (host, options) => {
            const requestId = ++lastRequestId;
            const onProgress = options?.onProgress;
            if (typeof onProgress === 'function') {
                progressCallbacks.set(requestId, onProgress);
            }
            try {
                return await ipcRenderer.invoke('ssh:connect', host, {
                    requestId,
                    intent: options?.intent,
                    configFile: options?.configFile,
                });
            }
            catch {
                // The main process refused the call: still a result, not a rejection.
                return {
                    ok: false,
                    code: 'UNKNOWN',
                    message: "Couldn't connect to the SSH host. See the app log.",
                };
            }
            finally {
                progressCallbacks.delete(requestId);
            }
        },
    };
}
function createRemoteSshRemoteAPI() {
    const intentCallbacks = new Set();
    const takeIntent = async () => {
        let intent;
        try {
            intent = await ipcRenderer.invoke('ssh:take-intent');
        }
        catch {
            // The page is going away, or its window is no longer an SSH window.
            return;
        }
        if (intent !== 'newProject') {
            return;
        }
        for (const callback of [...intentCallbacks]) {
            try {
                callback(intent);
            }
            catch {
                // The page's callback failed.
            }
        }
    };
    ipcRenderer.on('ssh:intent', () => {
        if (intentCallbacks.size > 0) {
            void takeIntent();
        }
    });
    return {
        kind: 'ssh',
        getState: () => ipcRenderer.invoke('ssh:get-state'),
        stopServer: () => ipcRenderer.invoke('ssh:stop-server'),
        onIntent: (callback) => {
            if (typeof callback !== 'function') {
                return () => { };
            }
            intentCallbacks.add(callback);
            void takeIntent();
            return () => {
                intentCallbacks.delete(callback);
            };
        },
        openLocalWindow: async () => {
            try {
                await ipcRenderer.invoke('ssh:open-local-window');
            }
            catch {
                // Refused, e.g. while this window isn't focused.
            }
        },
    };
}
function actorIdsOf(v) {
    return Array.isArray(v)
        ? v.filter((x) => typeof x === 'string').slice(0, 32)
        : [];
}
function permissionsOf(v) {
    const o = (v && typeof v === 'object' ? v : {});
    return {
        accessibility: o['accessibility'] === true,
        screenRecording: o['screenRecording'] === true,
        screenRecordingNeedsRelaunch: o['screenRecordingNeedsRelaunch'] === true,
    };
}
const PANE_REGISTRATIONS = [
    'prompted',
    'already-granted',
    'skipped',
    'failed',
];
function openSettingsResultOf(v) {
    const o = (v && typeof v === 'object' ? v : {});
    const r = PANE_REGISTRATIONS.find((x) => x === o['registered']);
    return {
        registered: r ?? 'failed',
        promptedThisSession: o['promptedThisSession'] === true,
    };
}
const computerPreviewAPI = {
    open: async () => {
        const r = await ipcRenderer.invoke('computer-preview:open');
        // previewIpc.ts's PreviewOpenResult: a failure rejects as before, now
        // with a stable code first ("SIDECAR_MISSING: ...") the pane can show.
        if (r?.ok === false) {
            throw new Error(`${r.error?.code}: ${r.error?.message}`);
        }
        return { sessionId: r.sessionId, type: r.type, sdp: r.sdp };
    },
    answer: (sessionId, sdp) => ipcRenderer.invoke('computer-preview:answer', sessionId, sdp),
    renew: (sessionId) => ipcRenderer.invoke('computer-preview:renew', sessionId),
    close: (sessionId) => ipcRenderer.invoke('computer-preview:close', sessionId),
    getActive: () => ipcRenderer.invoke('computer-preview:get-active'),
    onActive: (callback) => {
        const handler = (_event, active) => {
            callback(active === true);
        };
        ipcRenderer.on('computer-preview:active', handler);
        return () => {
            ipcRenderer.removeListener('computer-preview:active', handler);
        };
    },
    getActiveAgents: async () => actorIdsOf(await ipcRenderer.invoke('computer-preview:get-active-agents')),
    onActiveAgents: (callback) => {
        const handler = (_event, ids) => {
            callback(actorIdsOf(ids));
        };
        ipcRenderer.on('computer-preview:active-agents', handler);
        return () => {
            ipcRenderer.removeListener('computer-preview:active-agents', handler);
        };
    },
    getPermissions: async () => permissionsOf(await ipcRenderer.invoke('computer-permissions:get')),
    openPermissionSettings: async (pane) => {
        if (pane !== 'accessibility' && pane !== 'screenRecording') {
            throw new Error('openPermissionSettings: unknown pane');
        }
        return openSettingsResultOf(await ipcRenderer.invoke('computer-permissions:open-settings', pane));
    },
    relaunchApp: async () => {
        await ipcRenderer.invoke('computer-permissions:relaunch');
    },
    stopAll: async () => {
        await ipcRenderer.invoke('computer-preview:stop-all');
    },
    stopAgent: async (actorId) => {
        await ipcRenderer.invoke('computer-preview:stop-agent', actorId);
    },
};
contextBridge.exposeInMainWorld('nativeNotifications', notificationAPI);
contextBridge.exposeInMainWorld('nativeStorage', storageAPI);
contextBridge.exposeInMainWorld('agent', agentAPI);
// Sidecar UIs: the toolkit maps them to plugin:// only where this exists. A
// local window's send sets the laptop's map; an SSH window's only refreshes
// its host's, which main builds from the host's server (remoteSidecars.ts).
contextBridge.exposeInMainWorld('extensions', extensionsAPI);
if (isRemoteWindow) {
    // No laptop-only APIs (updater, logs, deep links with auth codes; main
    // refuses them too). Of electronNative, no built-in browser,
    // script jail or getPathForFile: dropped files get uploaded
    // instead of passing laptop paths to the remote agent. Remote paths can't
    // be shown in Finder either.
    // The toolkit uses window.sshRemote only where window.electronNative exists.
    const remoteNative = {
        getZoomLevel: electronNativeAPI.getZoomLevel,
        setTitleBarOverlay: electronNativeAPI.setTitleBarOverlay,
        minimize: electronNativeAPI.minimize,
        maximize: electronNativeAPI.maximize,
        unmaximize: electronNativeAPI.unmaximize,
        isMaximized: electronNativeAPI.isMaximized,
        close: electronNativeAPI.close,
        toggleDevTools: electronNativeAPI.toggleDevTools,
        zoomIn: electronNativeAPI.zoomIn,
        zoomOut: electronNativeAPI.zoomOut,
        resetZoom: electronNativeAPI.resetZoom,
        openExternal: electronNativeAPI.openExternal,
        showContextMenu: electronNativeAPI.showContextMenu,
        closeContextMenu: electronNativeAPI.closeContextMenu,
        revealInFilePicker: () => Promise.resolve(),
    };
    contextBridge.exposeInMainWorld('electronNative', remoteNative);
    contextBridge.exposeInMainWorld('sshRemote', createRemoteSshRemoteAPI());
    // Read-only, so a mic blocked in the OS settings says so here too: the
    // toolkit takes the bridge only with all three methods. requestAccess reads
    // the status (main refuses mic:request-access): getUserMedia shows the OS
    // prompt once the user allows this host the mic.
    // The toolkit's contract (useVoiceBridge.ts's hostMayAsk): in an SSH window
    // desktopMic means the Hub asks once per host before the mic opens, so
    // voice waits on getUserMedia with no timeout until it first opens. The
    // mic permission reads granted until the user says Don't Allow, and denied
    // after; a refusal that still reads granted is "no answer" (an unfocused
    // window, an answer within the arming time, a closed window or dropped
    // host), which voice offers to try again. The question may also wait for
    // another sheet on the window. Change these and voice in SSH windows breaks.
    // TODO(nathanjuan): An explicit sshRemote.getMicAnswer?() instead.
    const remoteDesktopMic = {
        getAccessStatus: desktopMicAPI.getAccessStatus,
        requestAccess: desktopMicAPI.getAccessStatus,
        openSystemPreferences: desktopMicAPI.openSystemPreferences,
    };
    contextBridge.exposeInMainWorld('desktopMic', remoteDesktopMic);
}
else {
    contextBridge.exposeInMainWorld('electronUpdater', updaterAPI);
    contextBridge.exposeInMainWorld('dialog', dialogAPI);
    contextBridge.exposeInMainWorld('logs', logsAPI);
    contextBridge.exposeInMainWorld('deepLink', deepLinkAPI);
    contextBridge.exposeInMainWorld('electronNative', electronNativeAPI);
    contextBridge.exposeInMainWorld('ide', ideAPI);
    contextBridge.exposeInMainWorld('wsl', wslAPI);
    contextBridge.exposeInMainWorld('desktopMic', desktopMicAPI);
    contextBridge.exposeInMainWorld('sshRemote', createLocalSshRemoteAPI());
    // Computer pane live preview: this computer's desktop host, local only.
    contextBridge.exposeInMainWorld('agyComputerPreview', computerPreviewAPI);
}
const HEX6_RE = /^#[0-9a-fA-F]{6}$/;
const HEX3_RE = /^#([0-9a-fA-F])([0-9a-fA-F])([0-9a-fA-F])$/;
const RGB_RE = /^rgba?\(\s*(\d{1,3})\s*(?:,|\s)\s*(\d{1,3})\s*(?:,|\s)\s*(\d{1,3})(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/i;
const CSS_VAR_RE = /^var\(\s*(--[^,\s)]+)(?:\s*,\s*(.+))?\)$/;
function parseCssColorToHex6(raw) {
    const s = raw.trim();
    if (!s) {
        return undefined;
    }
    if (HEX6_RE.test(s)) {
        return s.toUpperCase();
    }
    const h3 = HEX3_RE.exec(s);
    if (h3) {
        return `#${h3[1]}${h3[1]}${h3[2]}${h3[2]}${h3[3]}${h3[3]}`.toUpperCase();
    }
    const rgb = RGB_RE.exec(s);
    if (!rgb) {
        return undefined;
    }
    if (rgb[4] !== undefined) {
        const a = rgb[4].endsWith('%')
            ? Number(rgb[4].slice(0, -1)) / 100
            : Number(rgb[4]);
        if (!Number.isFinite(a) || a < 1) {
            return undefined;
        }
    }
    const h2 = (v) => Math.max(0, Math.min(255, Math.round(Number(v))))
        .toString(16)
        .padStart(2, '0');
    return `#${h2(rgb[1])}${h2(rgb[2])}${h2(rgb[3])}`.toUpperCase();
}
// TODO(yushis): Push `wcvBrowser.setThemeColor` directly from toolkit `themeProvider`
// and remove this interim `:root` `--background` MutationObserver bridge.
function installHubSurfaceThemeAutoSync() {
    const g = globalThis;
    if (!g.document ||
        typeof g.getComputedStyle !== 'function' ||
        (g.top && g.self && g.top !== g.self)) {
        return;
    }
    let lastSyncedHex = '';
    let observedRoot = null;
    const syncNow = () => {
        const rootEl = g.document?.documentElement;
        if (!rootEl) {
            return;
        }
        if (observedRoot !== rootEl && typeof g.MutationObserver === 'function') {
            observedRoot = rootEl;
            new g.MutationObserver(syncNow).observe(rootEl, {
                attributes: true,
                attributeFilter: ['style', 'class', 'data-theme'],
            });
        }
        const style = g.getComputedStyle?.(rootEl);
        let cur = style?.getPropertyValue?.('--background')?.trim() ?? '';
        for (let depth = 0; depth < 3 && cur; depth++) {
            const hex = parseCssColorToHex6(cur);
            if (hex) {
                cur = hex;
                break;
            }
            const m = CSS_VAR_RE.exec(cur);
            if (!m) {
                break;
            }
            cur = style?.getPropertyValue?.(m[1])?.trim() || m[2]?.trim() || '';
        }
        const hex = parseCssColorToHex6(cur);
        if (hex && hex !== lastSyncedHex) {
            lastSyncedHex = hex;
            void Promise.resolve(ipcRenderer.invoke('wcv:set-theme-color', hex)).catch(() => undefined);
        }
    };
    syncNow();
    g.document.addEventListener?.('DOMContentLoaded', syncNow);
    g.addEventListener?.('load', syncNow);
}
const FLAG_KEY = 'jetski.developer.customFlagOverrides';
const MIG_KEY = `${FLAG_KEY}.migrated`;
const WRITE_EV = 'agy-flag-overrides-write';
const parseFlags = (v) => {
    try {
        const p = typeof v === 'string' ? JSON.parse(v) : null;
        return p && typeof p === 'object' && !Array.isArray(p) ? String(v) : null;
    }
    catch {
        return null;
    }
};
/** Hydrates and mirrors `jetski.developer.customFlagOverrides` via `app_storage.json` across ephemeral LS ports. */
function installCustomFlagOverridesSync() {
    const g = globalThis;
    const h = g.location?.hostname;
    const okHost = !g.location ||
        (/^https?:$/.test(g.location.protocol ?? '') &&
            (h === '127.0.0.1' || h === 'localhost'));
    if (!okHost || (g.top && g.self && g.top !== g.self)) {
        return;
    }
    // Own writes not yet acknowledged; their broadcasts are echoed back before
    // the reply, so any broadcast seen meanwhile is superseded by our write.
    let pending = 0;
    const persist = (v) => {
        pending++;
        void Promise.resolve(ipcRenderer.invoke('storage:update-items', {
            [FLAG_KEY]: v,
            [MIG_KEY]: 'true',
        }))
            .catch(() => { })
            .finally(() => pending--);
    };
    const runMain = (js) => void Promise.resolve(webFrame.executeJavaScript?.(js)).catch(() => { });
    let s;
    let last = null;
    let suppress = false;
    try {
        if (!g.localStorage?.getItem || !g.localStorage.setItem) {
            return;
        }
        s = g.localStorage;
        const m = ipcRenderer.sendSync?.('storage:get-items-sync');
        if (!m || typeof m !== 'object') {
            // Untrusted sender or IPC failure: never treat as a fresh install.
            return;
        }
        const kv = m;
        const migrated = MIG_KEY in kv || FLAG_KEY in kv;
        const disk = parseFlags(kv[FLAG_KEY]);
        const localRaw = s.getItem(FLAG_KEY);
        const local = parseFlags(localRaw);
        last = migrated ? disk : local;
        if (disk !== null && localRaw !== disk) {
            s.setItem(FLAG_KEY, disk);
        }
        else if (!migrated && local !== null) {
            persist(local);
        }
        else if (migrated && disk === null && localRaw !== null) {
            s.removeItem?.(FLAG_KEY);
        }
    }
    catch {
        return;
    }
    const syncOut = () => {
        try {
            const raw = suppress ? undefined : s.getItem(FLAG_KEY);
            const next = raw ? parseFlags(raw) : null;
            const valid = raw === null || next !== null;
            if (raw !== undefined && valid && next !== last) {
                last = next;
                persist(next);
            }
        }
        catch {
            // Ignore storage access errors during unload.
        }
    };
    // Not `storage`: that fires when another window on the same origin wrote
    // the shared localStorage, and that window persists its own change.
    [WRITE_EV, 'pagehide', 'beforeunload'].forEach((ev) => g.addEventListener?.(ev, syncOut));
    g.addEventListener?.('visibilitychange', syncOut);
    const kJson = JSON.stringify(FLAG_KEY);
    runMain(`(()=>{const P=window.Storage?.prototype,L=window.localStorage,K=${kJson},E=${JSON.stringify(WRITE_EV)};if(!P||!L||P.__agyFlagHook)return;Object.defineProperty(P,'__agyFlagHook',{value:1});const n=()=>{window.dispatchEvent(new Event(E))},si=P.setItem,ri=P.removeItem,cl=P.clear;P.setItem=function(k,v){si.call(this,k,v);if(this===L&&String(k)===K)n()};P.removeItem=function(k){ri.call(this,k);if(this===L&&String(k)===K)n()};P.clear=function(){cl.call(this);if(this===L)n()}})()`);
    ipcRenderer.on('storage:changed', (_e, changes) => {
        const raw = changes && FLAG_KEY in changes ? changes[FLAG_KEY] : undefined;
        const next = raw === null ? null : parseFlags(raw);
        if (raw === undefined || (raw !== null && next === null)) {
            return;
        }
        try {
            const cur = s.getItem(FLAG_KEY);
            if (cur === next) {
                last = next;
                return;
            }
            // A local value not yet persisted (or a newer write from another window
            // sharing this origin) wins over a possibly stale broadcast.
            if (pending > 0 || cur !== last) {
                return;
            }
            last = next;
            suppress = true;
            if (next === null) {
                s.removeItem?.(FLAG_KEY);
            }
            else {
                s.setItem(FLAG_KEY, next);
            }
            runMain(`window.dispatchEvent(new StorageEvent('storage',{key:${kJson},newValue:${JSON.stringify(next)},storageArea:window.localStorage}))`);
        }
        catch {
            // Ignore teardown write failures.
        }
        finally {
            suppress = false;
        }
    });
}
// wcvZOrderController.ts's WCV_HUB_*: a sandboxed preload can't import them.
export const WCV_HUB_CURSOR_HOLE_STATE_CHANNEL = 'wcv:hub-cursor-hole-state';
export const WCV_HUB_PROBE_POINT_CHANNEL = 'wcv:hub-probe-point';
export const WCV_HUB_PROBE_POINT_RESPONSE_CHANNEL = 'wcv:hub-probe-point-response';
const ACTIVE_HOLE_SEL = '[data-browser-hole]:not([data-browser-hole="false"])';
const CAP_PASSIVE = { capture: true, passive: true };
const OBS_OPTS = { childList: true, subtree: true, attributes: true };
const isFin = (v) => typeof v === 'number' && isFinite(v);
const isPosInt = (v) => isFin(v) && v > 0 && v % 1 === 0;
const normZoom = (z) => (isFin(z) && z > 0 ? z : 1);
/** Returns `true` iff window DIP `(dipX, dipY)` hits a leaf `[data-browser-hole]` placeholder. */
export function isBareBrowserHoleAtDip(dipX, dipY, doc, rawZoom) {
    const [efp, qs] = [doc?.elementFromPoint, doc?.querySelector];
    const okArgs = isFin(dipX) && isFin(dipY) && typeof efp === 'function';
    if (!okArgs || (typeof qs === 'function' && !qs.call(doc, ACTIVE_HOLE_SEL))) {
        return false;
    }
    const z = normZoom(rawZoom);
    const [cx, cy] = [dipX / z, dipY / z];
    const el = isFin(cx) && isFin(cy) ? efp.call(doc, cx, cy) : null;
    const attr = el?.hasAttribute?.('data-browser-hole')
        ? (el.getAttribute?.('data-browser-hole') ?? 'false')
        : 'false';
    return attr !== 'false' && attr !== '';
}
/** Installs top-frame bare-hole cursor reporting and point-probe responses in flag-on Hub windows. */
export function installWcvThreeLayerHoleReporter(deps) {
    const glob = globalThis;
    const isMain = deps?.isMainFrame ?? process.isMainFrame;
    const argv = deps?.argv ?? process.argv;
    const g = deps && 'win' in deps ? deps.win : (glob.window ?? glob);
    const topOk = g && (g.top === undefined || g.top === (g.self ?? g));
    const hasArg = Array.isArray(argv) && argv.includes(WCV_THREE_LAYER_STACK_ARG);
    const canListen = topOk && typeof g?.addEventListener === 'function';
    if (isMain === false || !hasArg || !canListen) {
        return () => { };
    }
    const ipc = deps?.ipc ?? ipcRenderer;
    const readZoom = deps?.getZoomFactor ?? (() => webFrame.getZoomFactor?.());
    const getZoom = () => normZoom(readZoom());
    const getDoc = () => (deps && 'doc' in deps ? deps.doc : g.document);
    const Obs = g.MutationObserver ?? glob.MutationObserver;
    const hitAt = (x, y) => isBareBrowserHoleAtDip(x, y, getDoc(), getZoom());
    let [disposed, lastSent, rafId] = [false, false, null];
    let lastDip = null;
    let pending = null;
    let [obs, domTarget] = [null, null];
    const flush = () => {
        const [reason, cur] = [pending, lastDip];
        rafId = pending = null;
        if (!disposed && reason && cur) {
            const isHole = hitAt(cur.dipX, cur.dipY);
            const changed = isHole !== lastSent;
            lastSent = isHole;
            if (changed || (reason !== 'stationary-overlay' && isHole)) {
                ipc.send(WCV_HUB_CURSOR_HOLE_STATE_CHANNEL, { ...cur, isHole, reason });
            }
        }
    };
    const schedule = (reason) => {
        if (!disposed && lastDip) {
            pending = reason !== 'stationary-overlay' ? reason : (pending ?? reason);
            const anim = g.requestAnimationFrame ? g : glob;
            if (rafId === null) {
                rafId = anim.requestAnimationFrame?.(flush) ?? null;
            }
        }
    };
    const updateCursor = (ev, reason) => {
        if (!disposed && isFin(ev?.clientX) && isFin(ev?.clientY)) {
            const z = getZoom();
            const [dipX, dipY] = [ev.clientX * z, ev.clientY * z];
            if (isFin(dipX) && isFin(dipY)) {
                lastDip = { dipX, dipY };
                schedule(reason);
            }
        }
    };
    const onMove = (ev) => updateCursor(ev, 'pointermove');
    const onDrag = (ev) => {
        if (ev?.isTrusted !== false) {
            updateCursor(ev, 'dragover');
        }
    };
    const onStationary = () => schedule('stationary-overlay');
    const onProbe = (_ev, req) => {
        const r = !Array.isArray(req) && typeof req === 'object' ? req : null;
        const [id, x, y] = [r?.requestId, r?.dipX, r?.dipY];
        if (!disposed && isPosInt(id) && isFin(x) && isFin(y)) {
            const isHole = hitAt(x, y);
            [lastDip, lastSent] = [{ dipX: x, dipY: y }, isHole];
            ipc.send(WCV_HUB_PROBE_POINT_RESPONSE_CHANNEL, { requestId: id, isHole });
        }
    };
    const attachObs = () => {
        const root = !disposed && !obs ? getDoc()?.documentElement : null;
        if (root && typeof Obs === 'function') {
            (obs = new Obs(onStationary)).observe(root, OBS_OPTS);
        }
        return Boolean(obs);
    };
    const onReady = () => {
        domTarget?.removeEventListener?.('DOMContentLoaded', onReady);
        domTarget = null;
        attachObs();
    };
    const passive = { passive: true };
    g.addEventListener?.('pointermove', onMove, CAP_PASSIVE);
    g.addEventListener?.('dragenter', onDrag, CAP_PASSIVE);
    g.addEventListener?.('dragover', onDrag, CAP_PASSIVE);
    g.addEventListener?.('resize', onStationary, passive);
    g.addEventListener?.('scroll', onStationary, CAP_PASSIVE);
    ipc.on?.(WCV_HUB_PROBE_POINT_CHANNEL, onProbe);
    if (!attachObs() && typeof Obs === 'function') {
        const curDoc = getDoc();
        domTarget = typeof curDoc?.addEventListener === 'function' ? curDoc : g;
        domTarget.addEventListener?.('DOMContentLoaded', onReady);
    }
    return () => {
        if (!disposed) {
            disposed = true;
            domTarget?.removeEventListener?.('DOMContentLoaded', onReady);
            obs?.disconnect();
            if (rafId !== null) {
                (g.cancelAnimationFrame ? g : glob).cancelAnimationFrame?.(rafId);
            }
            domTarget = obs = rafId = pending = null;
            g.removeEventListener?.('pointermove', onMove, CAP_PASSIVE);
            g.removeEventListener?.('dragenter', onDrag, CAP_PASSIVE);
            g.removeEventListener?.('dragover', onDrag, CAP_PASSIVE);
            g.removeEventListener?.('resize', onStationary, passive);
            g.removeEventListener?.('scroll', onStationary, CAP_PASSIVE);
            const off = ipc.removeListener ?? ipc.off;
            off?.call(ipc, WCV_HUB_PROBE_POINT_CHANNEL, onProbe);
        }
    };
}
// Not SSH windows: no built-in browser tabs; flag overrides are the laptop's.
if (!isRemoteWindow) {
    installHubSurfaceThemeAutoSync();
    installCustomFlagOverridesSync();
    installWcvThreeLayerHoleReporter();
}

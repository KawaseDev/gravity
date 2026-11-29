/**
 * Shared Electron mock for all test files.
 *
 * This file is automatically used by Vitest when a test calls
 * `vi.mock('electron')` without a factory argument, because it lives
 * in the `__mocks__` directory.
 *
 * Individual tests can still override specific properties on these
 * mock objects in their `beforeEach` or `vi.hoisted` blocks.
 */
import { vi } from "vitest";
export const app = {
    whenReady: vi.fn().mockReturnValue({
        then: vi.fn().mockImplementation(function (cb) {
            this.cb = cb;
            return { catch: vi.fn() };
        }),
    }),
    on: vi.fn(),
    quit: vi.fn(),
    relaunch: vi.fn(),
    isPackaged: true,
    getAppPath: vi.fn().mockReturnValue('/mock/path'),
    getPath: vi.fn().mockReturnValue('/mock/user/data'),
    getVersion: vi.fn().mockReturnValue('1.0.0'),
    getName: vi.fn().mockReturnValue('App'),
    commandLine: {
        appendSwitch: vi.fn(),
        getSwitchValue: vi.fn().mockReturnValue(''),
        hasSwitch: vi.fn().mockReturnValue(false),
    },
    dock: {
        show: vi.fn(),
        hide: vi.fn(),
        setIcon: vi.fn(),
        setMenu: vi.fn(),
    },
    setActivationPolicy: vi.fn(),
    requestSingleInstanceLock: vi.fn().mockReturnValue(true),
    isDefaultProtocolClient: vi.fn().mockReturnValue(false),
    setAsDefaultProtocolClient: vi.fn().mockReturnValue(true),
    isReady: vi.fn().mockReturnValue(true),
    focus: vi.fn(),
    getAppMetrics: vi.fn().mockReturnValue([]),
};
function createMockContainerView() {
    const children = [];
    let visible = true;
    let bounds = { x: 0, y: 0, width: 0, height: 0 };
    return {
        children,
        addChildView: vi.fn((view, index) => {
            const existing = children.indexOf(view);
            if (existing >= 0) {
                children.splice(existing, 1);
            }
            if (typeof index === 'number' && index >= 0 && index <= children.length) {
                children.splice(index, 0, view);
            }
            else {
                children.push(view);
            }
        }),
        removeChildView: vi.fn((view) => {
            const idx = children.indexOf(view);
            if (idx >= 0) {
                children.splice(idx, 1);
            }
        }),
        setBounds: vi.fn((next) => {
            bounds = { ...next };
        }),
        getBounds: vi.fn(() => ({ ...bounds })),
        setVisible: vi.fn((next) => {
            visible = Boolean(next);
        }),
        getVisible: vi.fn(() => visible),
        setBackgroundColor: vi.fn(),
        on: vi.fn(),
        off: vi.fn(),
    };
}
const _mockBrowserWindowInstance = {
    loadURL: vi.fn(),
    once: vi.fn(),
    close: vi.fn(),
    show: vi.fn(),
    showInactive: vi.fn(),
    focus: vi.fn(),
    setTitle: vi.fn(),
    isMinimized: vi.fn().mockReturnValue(false),
    isMaximized: vi.fn().mockReturnValue(false),
    isFullScreen: vi.fn().mockReturnValue(false),
    maximize: vi.fn(),
    unmaximize: vi.fn(),
    setFullScreen: vi.fn(),
    restore: vi.fn(),
    on: vi.fn(),
    off: vi.fn(),
    isDestroyed: vi.fn().mockReturnValue(false),
    getBounds: vi
        .fn()
        .mockReturnValue({ x: 100, y: 100, width: 1400, height: 900 }),
    getNormalBounds: vi
        .fn()
        .mockReturnValue({ x: 100, y: 100, width: 1400, height: 900 }),
    getContentSize: vi.fn().mockReturnValue([1000, 800]),
    setBackgroundColor: vi.fn(),
    contentView: createMockContainerView(),
    webContents: {
        id: 1,
        isDestroyed: vi.fn().mockReturnValue(false),
        getType: vi.fn().mockReturnValue('window'),
        getURL: vi.fn().mockReturnValue('https://127.0.0.1:1234/'),
        send: vi.fn(),
        postMessage: vi.fn(),
        on: vi.fn(),
        off: vi.fn(),
        once: vi.fn(),
        removeListener: vi.fn(),
        setWindowOpenHandler: vi.fn(),
        getZoomLevel: vi.fn().mockReturnValue(0),
        setZoomLevel: vi.fn(),
        getZoomFactor: vi.fn().mockReturnValue(1),
        setVisualZoomLevelLimits: vi.fn().mockResolvedValue(undefined),
        isLoadingMainFrame: vi.fn().mockReturnValue(false),
    },
};
export const BaseWindow = Object.assign(vi.fn().mockImplementation(function () {
    return {
        ..._mockBrowserWindowInstance,
        contentView: createMockContainerView(),
    };
}), {
    getAllWindows: vi.fn().mockReturnValue([]),
    getFocusedWindow: vi.fn().mockReturnValue(null),
});
export const BrowserWindow = Object.assign(vi.fn().mockImplementation(function () {
    return _mockBrowserWindowInstance;
}), {
    getAllWindows: vi.fn().mockReturnValue([_mockBrowserWindowInstance]),
    getFocusedWindow: vi.fn().mockReturnValue(_mockBrowserWindowInstance),
    fromWebContents: vi.fn().mockReturnValue(null),
});
export const View = vi.fn().mockImplementation(function () {
    return createMockContainerView();
});
let _nextMockWebContentsViewId = 10000;
export const WebContentsView = vi.fn().mockImplementation(function () {
    const id = _nextMockWebContentsViewId++;
    let visible = true;
    let zoomFactor = 1;
    let bounds = { x: 0, y: 0, width: 0, height: 0 };
    return {
        webContents: {
            id,
            loadURL: vi.fn().mockResolvedValue(undefined),
            reload: vi.fn(),
            insertCSS: vi.fn().mockResolvedValue('mock-css-key'),
            removeInsertedCSS: vi.fn().mockResolvedValue(undefined),
            executeJavaScript: vi.fn().mockResolvedValue({ ok: true }),
            postMessage: vi.fn(),
            send: vi.fn(),
            on: vi.fn(),
            off: vi.fn(),
            once: vi.fn(),
            removeListener: vi.fn(),
            getType: vi.fn().mockReturnValue('window'),
            getURL: vi.fn().mockReturnValue('https://127.0.0.1:1234/'),
            setWebRTCIPHandlingPolicy: vi.fn(),
            setWindowOpenHandler: vi.fn(),
            setIgnoreMenuShortcuts: vi.fn(),
            setZoomMode: vi.fn(),
            getZoomLevel: vi.fn().mockReturnValue(0),
            setZoomLevel: vi.fn(),
            getZoomFactor: vi.fn(() => zoomFactor),
            setZoomFactor: vi.fn((next) => {
                zoomFactor = next;
            }),
            setVisualZoomLevelLimits: vi.fn().mockResolvedValue(undefined),
            toggleDevTools: vi.fn(),
            getOSProcessId: vi.fn().mockReturnValue(12345),
            isDestroyed: vi.fn().mockReturnValue(false),
            isLoadingMainFrame: vi.fn().mockReturnValue(false),
            close: vi.fn(),
            destroy: vi.fn(),
        },
        setBounds: vi.fn((next) => {
            bounds = { ...next };
        }),
        getBounds: vi.fn(() => ({ ...bounds })),
        setVisible: vi.fn((next) => {
            visible = Boolean(next);
        }),
        getVisible: vi.fn(() => visible),
        setBackgroundColor: vi.fn(),
    };
});
export const MessageChannelMain = vi.fn().mockImplementation(function () {
    return {
        port1: {
            postMessage: vi.fn(),
            close: vi.fn(),
            on: vi.fn(),
            once: vi.fn(),
            start: vi.fn(),
        },
        port2: {
            postMessage: vi.fn(),
            close: vi.fn(),
            on: vi.fn(),
            once: vi.fn(),
            start: vi.fn(),
        },
    };
});
export const dialog = {
    showErrorBox: vi.fn(),
    showMessageBox: vi.fn(),
    showOpenDialog: vi.fn().mockResolvedValue({ canceled: true, filePaths: [] }),
};
export const ipcMain = {
    handle: vi.fn(),
    removeHandler: vi.fn(),
    on: vi.fn(),
    removeListener: vi.fn(),
};
export const protocol = {
    registerSchemesAsPrivileged: vi.fn(),
    handle: vi.fn(),
};
const _mockNativeImage = {
    setTemplateImage: vi.fn(),
};
export const nativeImage = {
    createFromPath: vi.fn().mockReturnValue(_mockNativeImage),
    createFromBuffer: vi.fn().mockReturnValue({
        isEmpty: vi.fn().mockReturnValue(true),
    }),
};
export const Tray = vi.fn().mockImplementation(function () {
    return {
        setToolTip: vi.fn(),
        setContextMenu: vi.fn(),
        on: vi.fn(),
        destroy: vi.fn(),
    };
});
export const MenuItem = vi.fn().mockImplementation(function (options) {
    Object.assign(this, options);
});
const _mockMenuInstance = {
    items: [
        {
            label: 'File',
            submenu: {
                insert: vi.fn(),
            },
        },
    ],
    getMenuItemById: vi.fn().mockReturnValue({ label: '' }),
    popup: vi.fn(),
};
export const Menu = Object.assign(vi.fn().mockImplementation(function () {
    this.items = [];
    this.append = (item) => {
        this.items.push(item);
    };
}), {
    buildFromTemplate: vi.fn().mockReturnValue(_mockMenuInstance),
    getApplicationMenu: vi.fn().mockReturnValue(_mockMenuInstance),
    setApplicationMenu: vi.fn(),
});
const _mockNotificationInstance = {
    show: vi.fn(),
    on: vi.fn(),
};
export const Notification = Object.assign(vi.fn().mockImplementation(function () {
    return _mockNotificationInstance;
}), {
    // Static method
    isSupported: vi.fn().mockReturnValue(true),
    // Expose the mock instance for assertions
    _mockInstance: _mockNotificationInstance,
});
export const shell = {
    openExternal: vi.fn().mockResolvedValue(undefined),
    openPath: vi.fn().mockResolvedValue(''),
    showItemInFolder: vi.fn(),
};
export const systemPreferences = {
    getMediaAccessStatus: vi.fn().mockReturnValue('granted'),
    isTrustedAccessibilityClient: vi.fn().mockReturnValue(true),
    askForMediaAccess: vi.fn().mockResolvedValue(true),
};
export const contextBridge = {
    exposeInMainWorld: vi.fn(),
};
export const ipcRenderer = {
    invoke: vi.fn(),
    send: vi.fn(),
    on: vi.fn(),
    removeListener: vi.fn(),
    sendSync: vi.fn(),
};
export const session = {
    defaultSession: {
        on: vi.fn(),
        setProxy: vi.fn().mockResolvedValue(undefined),
        closeAllConnections: vi.fn().mockResolvedValue(undefined),
        setCertificateVerifyProc: vi.fn(),
    },
    fromPartition: vi.fn().mockImplementation(() => {
        let preloadScripts = [];
        let legacyPreloads = [];
        return {
            on: vi.fn(),
            setProxy: vi.fn().mockResolvedValue(undefined),
            getPreloadScripts: vi.fn(() => [...preloadScripts]),
            registerPreloadScript: vi.fn((script) => {
                const id = script.id ?? `preload-${preloadScripts.length + 1}`;
                preloadScripts.push({
                    id,
                    filePath: script.filePath,
                    type: script.type,
                });
                return id;
            }),
            unregisterPreloadScript: vi.fn((id) => {
                preloadScripts = preloadScripts.filter((s) => s.id !== id);
            }),
            getPreloads: vi.fn(() => [...legacyPreloads]),
            setPreloads: vi.fn((preloads) => {
                legacyPreloads = [...preloads];
            }),
            setPermissionRequestHandler: vi.fn(),
            setPermissionCheckHandler: vi.fn(),
            webRequest: {
                onBeforeRequest: vi.fn(),
            },
            protocol: {
                handle: vi.fn(),
            },
        };
    }),
};
export const webContents = {
    fromId: vi.fn(),
};
export const webFrame = {
    executeJavaScript: vi.fn().mockResolvedValue(undefined),
    getZoomFactor: vi.fn().mockReturnValue(1),
};
const _mockDisplay = {
    id: 1,
    bounds: { x: 0, y: 0, width: 1920, height: 1080 },
    workArea: { x: 0, y: 0, width: 1920, height: 1050 },
    workAreaSize: { width: 1920, height: 1050 },
    scaleFactor: 1,
};
export const screen = {
    getAllDisplays: vi.fn().mockReturnValue([_mockDisplay]),
    getPrimaryDisplay: vi.fn().mockReturnValue(_mockDisplay),
    getDisplayMatching: vi.fn().mockReturnValue(_mockDisplay),
};
export const webUtils = {
    getPathForFile: vi.fn().mockReturnValue('/mock/file/path'),
};
/** Electron's own updater; electron-updater emits 'before-quit-for-update' on it. */
export const autoUpdater = {
    on: vi.fn(),
    once: vi.fn(),
    off: vi.fn(),
    emit: vi.fn(),
};

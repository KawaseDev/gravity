/**
 * The headless desktop host (`node dist/desktopHost/main.js`): serves the
 * `computer` actuator on a machine that runs no Hub (P3 §7). No Electron.
 *
 * Configuration (env):
 * - AGY_LS_PORT / AGY_LS_CSRF: the language server's port and CSRF token
 *   (required);
 * - AGY_DESKTOP_HELPER / AGY_DESKTOP_RTC / AGY_DESKTOP_SCRIPT: paths of
 *   agy-desktop-helper, the agy-desktop-rtc sidecar and agy-desktop-script
 *   (default: ../../bin next to this file; script mode only when the script
 *   binary is there and its sandbox selftest passes);
 * - AGY_MAX_PREVIEW_SLOTS: windows the preview shows at once (1..12,
 *   default 6);
 * - AGY_DESKTOP_HOST_DIR: state (actuator id, pause; default
 *   ~/.agy-desktop-host);
 * - AGY_DESKTOP_ENDPOINT=0 or the kill-switch file: unsubscribed.
 *
 * The live preview needs a viewer to signal with: local signaling is the
 * Hub's IPC, remote signaling the `computer_viewer` actuator (P3-2). The
 * headless host serves remote viewers with AGY_DESKTOP_REMOTE_VIEW=1 (off by
 * default); AGY_DESKTOP_PREVIEW=1 alone runs the frame path for tests.
 */
import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { createNodeActuatorClient } from "./actuatorClient";
import { persistedActuatorId, filePauseStore } from "./config";
import { startDesktopHost } from "./host";
import { clampVideoSlots } from "./protocol";
/** The config from the environment, or an error message. */
export function headlessConfig(env = process.env) {
    const port = Number(env.AGY_LS_PORT);
    if (!Number.isInteger(port) || port <= 0 || port > 65535) {
        return 'AGY_LS_PORT must be the language server port';
    }
    const csrf = env.AGY_LS_CSRF ?? '';
    if (!csrf) {
        return 'AGY_LS_CSRF must be the language server CSRF token';
    }
    return {
        port,
        csrf,
        helperPath: env.AGY_DESKTOP_HELPER ||
            path.join(__dirname, '..', '..', 'bin', 'agy-desktop-helper'),
        rtcPath: env.AGY_DESKTOP_RTC ||
            path.join(__dirname, '..', '..', 'bin', 'agy-desktop-rtc'),
        scriptPath: env.AGY_DESKTOP_SCRIPT ||
            path.join(__dirname, '..', '..', 'bin', 'agy-desktop-script'),
        stateDir: env.AGY_DESKTOP_HOST_DIR || path.join(os.homedir(), '.agy-desktop-host'),
        preview: env.AGY_DESKTOP_PREVIEW === '1' || env.AGY_DESKTOP_REMOTE_VIEW === '1',
        remoteView: env.AGY_DESKTOP_REMOTE_VIEW === '1',
        previewSlots: clampVideoSlots(env.AGY_MAX_PREVIEW_SLOTS),
    };
}
export async function runHeadless(cfg) {
    fs.mkdirSync(cfg.stateDir, { recursive: true, mode: 0o700 });
    const conn = { port: cfg.port, csrf: cfg.csrf };
    const { client, transports } = createNodeActuatorClient({
        clientName: 'desktop-host',
        clientVersion: '0.0.0',
        connection: () => conn,
    });
    const host = startDesktopHost({
        client,
        clientName: 'desktop-host',
        helperPath: cfg.helperPath,
        scriptPath: fs.existsSync(cfg.scriptPath) ? cfg.scriptPath : undefined,
        actuatorId: persistedActuatorId(path.join(cfg.stateDir, 'desktop_endpoint_id')),
        pauseStore: filePauseStore(path.join(cfg.stateDir, 'desktop_pause.json')),
        preview: cfg.preview
            ? { rtcPath: cfg.rtcPath, maxSlots: cfg.previewSlots }
            : undefined,
        remoteView: cfg.remoteView
            ? {
                desktopLabel: os.hostname(),
                pairingFile: path.join(cfg.stateDir, 'desktop_view_pairings.json'),
            }
            : undefined,
    });
    client.start();
    return async () => {
        await host.stop();
        try {
            await client.stop();
        }
        finally {
            transports.close();
        }
    };
}
if (require.main === module) {
    const cfg = headlessConfig();
    if (typeof cfg === 'string') {
        console.error(`[DesktopHost] ${cfg}`);
        process.exit(2);
    }
    if (process.platform !== 'darwin') {
        console.error('[DesktopHost] macOS only');
        process.exit(2);
    }
    void runHeadless(cfg).then((stop) => {
        let stopping = false;
        const quit = () => {
            if (stopping) {
                return;
            }
            stopping = true;
            void stop().finally(() => process.exit(0));
        };
        process.on('SIGINT', quit);
        process.on('SIGTERM', quit);
    });
}

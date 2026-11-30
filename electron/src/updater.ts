import { app } from "electron";
import { UpdateState } from "./types";
import { getHubWindows, getHubWebContents } from "./utils";
export enum MenuUpdateStep {
    CheckForUpdates = "Check for Updates",
    CheckingForUpdates = "Checking for Updates...",
    DownloadingUpdate = "Downloading Update...",
    RestartToUpdate = "Restart to Update",
}
export const updateActions = {
    [MenuUpdateStep.CheckForUpdates]: undefined,
    [MenuUpdateStep.CheckingForUpdates]: undefined,
    [MenuUpdateStep.DownloadingUpdate]: undefined,
    [MenuUpdateStep.RestartToUpdate]: undefined,
};
// Auto-updater and update checks are disabled.
let lastState = { type: UpdateState.Idle };
export function setAutoUpdateChecking(_enabled) {
    // Auto-update checking is disabled.
}
/** Broadcast a state change to every open Hub window. */
export function broadcastState(state) {
    lastState = state;
    for (const win of getHubWindows()) {
        const hubContents = getHubWebContents(win);
        if (hubContents && !hubContents.isDestroyed?.()) {
            hubContents.send('updater:state-changed', state);
        }
    }
}
/**
 * Returns the last update state broadcast to renderers.
 */
export function getLastState() {
    return lastState;
}
export function initAutoUpdater(_isHeadless, _settingsService) {
    // Auto-updater is disabled.
}
export function checkForUpdates(_isManual = false) {
    // Manual and automatic update checks are disabled.
}
export async function quitAndInstall(_isSilent = false) {
    // Auto-updater installation is disabled.
}
/**
 * Builds the update status served to the language server over the loopback
 * host bridge server. Always reports no update available.
 */
export function getHostUpdateStatus() {
    const currentVersion = app.getVersion();
    return {
        currentVersion,
        latestVersion: currentVersion,
        updateAvailable: false,
    };
}
/**
 * Update application is disabled.
 */
export function applyHostUpdate() {
    return false;
}

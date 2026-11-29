/**
 * Preload script for the IDE Install Wizard window.
 *
 * This is a minimal, self-contained preload that exposes only the APIs
 * needed by the wizard's inline HTML UI. It runs in its own
 * BrowserWindow, separate from the main app window and its preload.
 */
import { ipcRenderer, contextBridge } from "electron";
const wizardAPI = {
    completeWizard: (shouldDownload) => ipcRenderer.invoke('wizard:complete', shouldDownload),
    onSetupComplete: (callback) => {
        const handler = () => {
            callback();
        };
        ipcRenderer.on('wizard:setup-complete', handler);
        return () => {
            ipcRenderer.removeListener('wizard:setup-complete', handler);
        };
    },
};
contextBridge.exposeInMainWorld('wizardAPI', wizardAPI);

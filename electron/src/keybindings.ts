import { getHubWebContents, isMacOS } from "./utils";
export function registerKeybindings(win, actions) {
    const hubContents = getHubWebContents(win) ?? win.webContents;
    const handleBeforeInput = (event, input) => {
        if (win.isDestroyed?.()) {
            return;
        }
        if (input.type === 'keyDown') {
            const isCmdOrCtrl = isMacOS() ? input.meta : input.control;
            if (isCmdOrCtrl && input.shift && input.key.toLowerCase() === 'n') {
                actions.createNewWindow();
                event.preventDefault();
            }
            if (isCmdOrCtrl && input.key.toLowerCase() === 'q') {
                actions.onQuitRequested();
                event.preventDefault();
            }
        }
    };
    hubContents?.on('before-input-event', handleBeforeInput);
    win.once?.('closed', () => {
        hubContents?.off?.('before-input-event', handleBeforeInput);
    });
}

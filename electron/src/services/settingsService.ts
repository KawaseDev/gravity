import { SleepBlocker } from "../utils";
// Setting keys
export enum SettingKey {
    RUN_IN_BACKGROUND = "runInBackground",
    KEEP_COMPUTER_AWAKE = "keepComputerAwake",
    AUTO_CHECK_FOR_UPDATES = "autoCheckForUpdates",
}
// Default values
export const DEFAULTS = new Map([
    // The following setting is only on by default for macOS because closing
    // all windows without quitting is standard macOS behavior. On Linux and
    // Windows, tray icons are less discoverable or unsupported by default,
    // and closing all windows is expected to quit the application.
    [SettingKey.RUN_IN_BACKGROUND, process.platform === 'darwin'],
    [SettingKey.KEEP_COMPUTER_AWAKE, false],
    [SettingKey.AUTO_CHECK_FOR_UPDATES, false],
]);
/**
 * A thin wrapper around StorageManager to listen for changes
 * in settings and apply their side effects.
 */
export class SettingsService {
    constructor(storageManager) {
        this.storageManager = storageManager;
        this.storageManager.onDidChange((changes) => {
            this.applySideEffects(changes);
        });
        void this.initialize();
    }
    async initialize() {
        const items = await this.storageManager.getItems();
        this.applySideEffects(items);
    }
    applySideEffects(settings) {
        const val = settings[SettingKey.KEEP_COMPUTER_AWAKE];
        if (val !== undefined) {
            const preventSleep = val === null
                ? DEFAULTS.get(SettingKey.KEEP_COMPUTER_AWAKE)
                : val === 'true';
            SleepBlocker.getInstance().shouldKeepComputerAwake(preventSleep);
        }
    }
    async getSetting(key) {
        const items = await this.storageManager.getItems();
        return items[key] === 'true';
    }
    onSettingChanged(key, listener) {
        return this.storageManager.onDidChange((changes) => {
            const val = changes[key];
            if (val !== undefined) {
                listener(val === null ? DEFAULTS.get(key) : val === 'true');
            }
        });
    }
}

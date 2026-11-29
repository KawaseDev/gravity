import * as fs from "fs";
import * as os from "os";
import * as path from "path";
/**
 * Candidate install locations of Official Google Chrome (stable channel),
 * most specific first. Only stable is listed: Beta/Dev/Canary auto-update to
 * versions the policy proxy has not been validated against.
 */
export function officialChromeCandidates(platform, _env, homedir) {
    switch (platform) {
        case 'darwin': {
            const bundle = path.posix.join('Google Chrome.app', 'Contents', 'MacOS', 'Google Chrome');
            return [
                path.posix.join('/Applications', bundle),
                path.posix.join(homedir, 'Applications', bundle),
            ];
        }
        case 'linux':
            return [
                '/usr/bin/google-chrome-stable',
                '/usr/bin/google-chrome',
                '/opt/google/chrome/chrome',
            ];
        case 'win32':
            // Chrome's --remote-debugging-pipe on stdio fds 3/4 is not supported on Windows.
            return [];
        default:
            return [];
    }
}
/** Returns the first installed Official Google Chrome binary, or undefined. */
export function findOfficialChrome(discovery = defaultDiscoveryEnv()) {
    return officialChromeCandidates(discovery.platform, discovery.env, discovery.homedir).find((candidate) => discovery.isExecutable(candidate));
}
function defaultDiscoveryEnv() {
    return {
        platform: process.platform,
        env: process.env,
        homedir: os.homedir(),
        isExecutable: (file) => {
            try {
                fs.accessSync(file, process.platform === 'win32' ? fs.constants.F_OK : fs.constants.X_OK);
                return true;
            }
            catch {
                return false;
            }
        },
    };
}

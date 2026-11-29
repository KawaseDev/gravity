import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..');
const ELECTRON_DIST = path.join(ROOT, 'electron', 'dist');

const t0 = Date.now();
fs.rmSync(ELECTRON_DIST, { recursive: true, force: true });

const tscBin = path.join(ROOT, 'node_modules', 'typescript', 'bin', 'tsc');
execFileSync(process.execPath, [tscBin, '-p', path.join(ROOT, 'tsconfig.electron.json')], {
  cwd: ROOT,
  stdio: 'inherit',
});

let count = 0;
function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.js')) count++;
  }
}
walk(ELECTRON_DIST);
console.log(`Compiled ${count} Electron TypeScript files via tsc -> electron/dist/ in ${((Date.now() - t0) / 1000).toFixed(2)}s`);

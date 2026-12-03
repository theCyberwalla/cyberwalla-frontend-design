import { cpSync, existsSync, lstatSync, mkdirSync, mkdtempSync, renameSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const primary = 'cyberwalla-frontend-design';
const names = ['cyberwalla-design', 'cyberwalla-formatmenu', 'cyberwalla-formatpage', 'cyberwalla-app', 'visual-check'];
const [destination, flag, ...extra] = process.argv.slice(2);
if (!destination || destination.startsWith('--') || (flag && flag !== '--backup-existing') || extra.length) {
  console.error('Usage: node install.mjs <skills directory> [--backup-existing]');
  process.exit(2);
}
const target = resolve(destination);
if (target === root || target.startsWith(root + (process.platform === 'win32' ? '\\' : '/'))) {
  throw new Error('Choose a skills directory outside this checkout.');
}
mkdirSync(target, { recursive: true });
const all = [primary, ...names];
const present = (p) => {
  try { lstatSync(p); return true; } catch (e) { if (e.code === 'ENOENT') return false; throw e; }
};
const collisions = all.filter((name) => present(join(target, name)));
if (collisions.length && !flag) {
  throw new Error('Existing skills left unchanged: ' + collisions.join(', ') + '. Use --backup-existing to preserve and replace them.');
}
const stage = mkdtempSync(join(target, '.cyberwalla-install-'));
const displaced = [];
const installed = [];
let backup;
try {
  for (const name of names) cpSync(join(root, 'companions', name), join(stage, name), { recursive: true });
  mkdirSync(join(stage, primary));
  for (const file of ['SKILL.md', 'LICENSE.txt', 'NOTICE.md', 'kit']) {
    cpSync(join(root, file), join(stage, primary, file), { recursive: true });
  }
  if (collisions.length) backup = mkdtempSync(join(target, '.cyberwalla-backup-'));
  for (const name of collisions) {
    renameSync(join(target, name), join(backup, name));
    displaced.push(name);
  }
  for (const name of all) {
    const into = join(target, name);
    if (present(into)) throw new Error('Destination changed while installing: ' + name);
    renameSync(join(stage, name), into);
    installed.push(name);
  }
} catch (err) {
  for (const name of installed.reverse()) renameSync(join(target, name), join(stage, name));
  for (const name of displaced.reverse()) renameSync(join(backup, name), join(target, name));
  throw err;
} finally {
  // The installer owns only its uniquely named staging directory.
  rmSync(stage, { recursive: true, force: true });
}
console.log('Installed ' + all.length + ' skills into ' + target);
if (backup) console.log('Previous copies preserved in ' + backup);


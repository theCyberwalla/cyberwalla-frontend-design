import assert from 'node:assert/strict';
import {spawn, spawnSync} from 'node:child_process';
import {existsSync, readFileSync, mkdtempSync, copyFileSync} from 'node:fs';
import {createServer} from 'node:http';
import {tmpdir} from 'node:os';
import {dirname, extname, resolve, sep, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const stage = mkdtempSync(join(tmpdir(),'cyberwalla-verify-'));
const target = join(stage,'skills');
const install = join(root,'install.mjs');
const call = (script,...args) => spawnSync(process.execPath,[script,...args],{encoding:'utf8',timeout:30000});
const good = result => assert.equal(result.status,0,result.stderr || String(result.error));
const names = ['cyberwalla-frontend-design','cyberwalla-design','cyberwalla-formatmenu','cyberwalla-formatpage','cyberwalla-app','visual-check'];
good(call(install,target));
for (const n of names) assert.match(readFileSync(join(target,n,'SKILL.md'),'utf8'),new RegExp('^name: '+n+'$','m'));
const refused = call(install,target);
assert.notEqual(refused.status,0);
assert.match(refused.stderr,/left unchanged/);
const replaced = call(install,target,'--backup-existing');
good(replaced);
const backup = replaced.stdout.trim().split(/\r?\n/).at(-1).replace(/^Previous copies preserved in /,'');
for (const n of names) assert.ok(existsSync(join(backup,n,'SKILL.md')));
const pages = [
  '/cyberwalla-frontend-design/kit/starter.html',
  '/cyberwalla-formatmenu/kit/example-menu.html',
  '/cyberwalla-formatpage/kit/example-page.html'
];
for (const page of pages) {
  const html = readFileSync(join(target,page),'utf8');
  for (const m of html.matchAll(/\b(src|href)="([^"]+)"/g)) {
    const value = m[2];
    if (value.startsWith('#') || (m[1] === 'href' && (/^https:/.test(value) || value === '/'))) continue;
    assert.ok(!/^[a-z]+:|^\/\//i.test(value), 'Remote asset: '+value);
    const resource = new URL(value,'http://localhost'+page).pathname;
    assert.ok(existsSync(join(target,resource)), 'Missing example asset: '+resource);
    if (resource.endsWith('.css')) {
      const css = readFileSync(join(target,resource),'utf8');
      for (const u of css.matchAll(/url\(\s*['"]?([^'")\s]+)['"]?\s*\)/g)) {
        if (u[1].startsWith('data:')) continue;
        assert.ok(!/^[a-z]+:|^\/\//i.test(u[1]), 'Remote CSS asset: '+u[1]);
        assert.ok(existsSync(join(target,new URL(u[1],'http://localhost'+resource).pathname)), 'Missing CSS asset: '+u[1]);
      }
    }
  }
}
good(call(join(target,'cyberwalla-app/scripts/egress-check.mjs'),join(target,'cyberwalla-frontend-design/kit')));
const noSource = call(join(target,'cyberwalla-formatpage/scripts/sync-kit.mjs'));
assert.equal(noSource.status,2);
assert.match(noSource.stderr,/Usage:/);
console.log('PASS: six-skill clean install, overwrite protection and backups, three linked examples, starter egress scan, and explicit maintenance path.');
if (!process.argv.includes('--browser')) process.exit(0);

const guide = '/cyberwalla-front-end-bundle.html';
copyFileSync(join(root,'docs','cyberwalla-front-end-bundle.html'),join(target,guide));
pages.push(guide);
const mime = {'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.woff2':'font/woff2','.png':'image/png'};
const server = createServer((req,res) => {
  const path = resolve(target,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
  if (!path.startsWith(target+sep) || !mime[extname(path)] || !existsSync(path)) {
    if (req.url === '/favicon.ico') { res.writeHead(204).end(); return; }
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200,{'Content-Type':mime[extname(path)]}).end(readFileSync(path));
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
try {
  const out = join(stage,'screenshots');
  const args = [join(target,'visual-check/scripts/shots.mjs'),'--out',out,'--wait','200'];
  for (const page of pages) args.push('--url','http://127.0.0.1:'+server.address().port+page);
  const child = spawn(process.execPath,args,{stdio:'inherit',windowsHide:true,timeout:120000});
  const code = await new Promise((ok,fail)=>{child.once('error',fail);child.once('close',ok);});
  assert.equal(code,0);
  const report = JSON.parse(readFileSync(join(out,'report.json'),'utf8'));
  assert.equal(report.length,16);
  for (const r of report) {
    assert.equal(r.appliedTheme,r.theme,JSON.stringify(r));
    assert.equal(r.overflowX,false,JSON.stringify(r));
    assert.deepEqual(r.errors,[],JSON.stringify(r));
    assert.deepEqual(r.thirdParty,[],JSON.stringify(r));
  }
  console.log('PASS: 16 browser checks across three examples and the published-guide artifact, two widths and two themes. Report: '+join(out,'report.json'));
} finally {
  server.close();
}


#!/usr/bin/env node
// Screenshots through a headless Edge/Chrome over the DevTools protocol.
// No dependencies: needs Node 22+ (global WebSocket and fetch).
//
//   node shots.mjs --url http://localhost:8080/ --out ./shots --name home
//
// See ../SKILL.md for the options.

import { spawn, execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { writeSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const SIZES = {
  desktop: { width: 1440, height: 900, scale: 1, mobile: false },
  laptop: { width: 1280, height: 800, scale: 1, mobile: false },
  tablet: { width: 768, height: 1024, scale: 2, mobile: true },
  phone: { width: 390, height: 844, scale: 2, mobile: true },
};

const BROWSERS = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/microsoft-edge',
];

function parseArgs(argv) {
  const opts = { urls: [], out: './shots', name: 'page', sizes: 'desktop,phone', themes: 'light,dark', wait: 600, port: 0 };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const next = () => argv[++i];
    if (a === '--url') opts.urls.push(next());
    else if (a === '--out') opts.out = next();
    else if (a === '--name') opts.name = next();
    else if (a === '--sizes') opts.sizes = next();
    else if (a === '--themes') opts.themes = next();
    else if (a === '--wait') opts.wait = Number(next());
    else if (a === '--port') opts.port = Number(next());
    else if (a === '--eval') opts.eval = next();
    else if (a === '--eval-file') opts.evalFile = next();
    else if (a === '--click') opts.click = next();
    else if (a === '--profile') opts.profile = next();
    else if (a === '--browser') opts.browser = next();
    else if (a === '--full') opts.full = true;
    else if (a === '--keep-cache') opts.keepCache = true;
    else throw new Error(`Unknown option: ${a}`);
  }
  if (!opts.urls.length) throw new Error('Pass at least one --url');
  return opts;
}

function parseSize(name) {
  if (SIZES[name]) return { name, ...SIZES[name] };
  const m = /^(\d+)x(\d+)$/.exec(name);
  if (!m) throw new Error(`Unknown size: ${name}`);
  const width = Number(m[1]);
  return { name, width, height: Number(m[2]), scale: 1, mobile: width < 768 };
}

// "http://host/#/roles=roles" -> { url, label: 'roles' }. A trailing =label is
// only treated as a label when it has no URL punctuation in it.
function parseUrl(spec, fallback, index, total) {
  const m = /^(.*)=([A-Za-z0-9_-]+)$/.exec(spec);
  if (m && /^[a-z]+:/i.test(m[1])) return { url: m[1], label: m[2] };
  return { url: spec, label: total > 1 ? `${fallback}${index + 1}` : fallback };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// The browser picks a free port and writes it to DevToolsActivePort in its profile
// folder. Reading it from there means we always attach to the browser we started,
// never to another session's headless browser that happens to hold a fixed port.
async function devtoolsUrl(profile, deadline) {
  const file = join(profile, 'DevToolsActivePort');
  while (Date.now() < deadline) {
    try {
      const [port, path] = (await readFile(file, 'utf8')).trim().split(/\s+/);
      if (port && path) {
        for (const host of ['127.0.0.1', '[::1]']) {
          try {
            const res = await fetch(`http://${host}:${port}/json/version`, { signal: AbortSignal.timeout(1000) });
            if (res.ok) return (await res.json()).webSocketDebuggerUrl;
          } catch {}
        }
      }
    } catch {}
    await sleep(150);
  }
  throw new Error('Could not reach the DevTools port of the browser within 20 seconds.');
}

function connect(wsUrl) {
  return new Promise((resolveConn, reject) => {
    const ws = new WebSocket(wsUrl);
    let id = 0;
    const pending = new Map();
    const listeners = new Set();
    ws.onerror = () => reject(new Error('DevTools socket error'));
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { ok, fail } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) fail(new Error(`${msg.error.message}${msg.error.data ? `: ${msg.error.data}` : ''}`));
        else ok(msg.result);
      } else if (msg.method) {
        for (const fn of listeners) fn(msg);
      }
    };
    ws.onopen = () =>
      resolveConn({
        send(method, params = {}, sessionId) {
          return new Promise((ok, fail) => {
            const mid = ++id;
            pending.set(mid, { ok, fail });
            ws.send(JSON.stringify({ id: mid, method, params, ...(sessionId ? { sessionId } : {}) }));
          });
        },
        on(fn) {
          listeners.add(fn);
          return () => listeners.delete(fn);
        },
        close: () => ws.close(),
      });
  });
}

// The process we spawn is only a launcher on Windows: the real browser runs under
// another pid. So ask the browser to close over DevTools, then make sure nothing
// that was started with this profile folder is left (a leftover holds the port
// and makes the next run fail).
async function closeBrowser(cdp, profile) {
  try {
    await Promise.race([cdp?.send('Browser.close'), sleep(2000)]);
  } catch {}
  await sleep(500);
  if (process.platform !== 'win32') return;
  const needle = profile.replace(/'/g, "''");
  const ps = `Get-CimInstance Win32_Process | Where-Object { $_.Name -match '^(msedge|chrome)\.exe$' -and $_.CommandLine -like '*${needle}*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }`;
  await new Promise((done) => execFile('powershell.exe', ['-NoProfile', '-Command', ps], { timeout: 5000, windowsHide: true }, () => done()));
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const sizes = opts.sizes.split(',').map((s) => parseSize(s.trim()));
  const themes = opts.themes.split(',').map((s) => s.trim());
  const pages = opts.urls.map((u, i) => parseUrl(u, opts.name, i, opts.urls.length));
  const userScript = opts.evalFile ? await readFile(opts.evalFile, 'utf8') : opts.eval;

  const exe = opts.browser ?? process.env.CHROME_PATH ?? BROWSERS.find((p) => existsSync(p));
  if (!exe) throw new Error('No browser found. Pass --browser "<path to msedge.exe or chrome.exe>".');

  const out = resolve(opts.out);
  await mkdir(out, { recursive: true });
  const tempProfile = opts.profile ? null : await mkdtemp(join(tmpdir(), 'shots-profile-'));
  const profile = resolve(opts.profile ?? tempProfile);

  await rm(join(profile, 'DevToolsActivePort'), { force: true });
  const child = spawn(
    exe,
    ['--headless=new', `--remote-debugging-port=${opts.port}`, `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--disable-extensions', 'about:blank'],
    { stdio: 'ignore', detached: false },
  );

  child.unref();

  const report = [];
  let cdp;
  try {
    cdp = await connect(await devtoolsUrl(profile, Date.now() + 20000));
    const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
    const send = (method, params) => cdp.send(method, params, sessionId);

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Log.enable');
    await send('Network.enable');
    if (!opts.keepCache) await send('Network.setCacheDisabled', { cacheDisabled: true });

    let errors = [];
    let requests = [];
    cdp.on((msg) => {
      if (msg.sessionId !== sessionId) return;
      if (msg.method === 'Runtime.exceptionThrown') {
        const d = msg.params.exceptionDetails;
        errors.push(d.exception?.description?.split('\n')[0] ?? d.text);
      } else if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') {
        errors.push(`${msg.params.entry.text}${msg.params.entry.url ? ` (${msg.params.entry.url})` : ''}`);
      } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
        errors.push(msg.params.args.map((a) => a.value ?? a.description ?? '').join(' '));
      } else if (msg.method === 'Network.requestWillBeSent') {
        requests.push(msg.params.request.url);
      }
    });

    const trace = (...m) => process.env.SHOTS_DEBUG && console.error('[shots]', ...m);
    const waitFor = (method, ms) =>
      new Promise((done) => {
        const timer = setTimeout(() => {
          off();
          done(false);
        }, ms);
        const off = cdp.on((msg) => {
          if (msg.sessionId === sessionId && msg.method === method) {
            clearTimeout(timer);
            off();
            done(true);
          }
        });
      });

    // Go through about:blank first: a hash-only change does not reload the page.
    const load = async (url) => {
      const blank = waitFor('Page.loadEventFired', 3000);
      await send('Page.navigate', { url: 'about:blank' });
      await blank;
      const loaded = waitFor('Page.loadEventFired', 30000);
      const nav = await send('Page.navigate', { url });
      if (nav.errorText) throw new Error(`Could not load ${url}: ${nav.errorText}`);
      if (!(await loaded)) trace('no load event within 30s, continuing', url);
    };

    const evaluate = async (expression) => {
      const res = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (res.exceptionDetails) throw new Error(res.exceptionDetails.exception?.description ?? res.exceptionDetails.text);
      return res.result.value;
    };

    let themeScript;
    let cleaned = new Set();
    for (const theme of themes) {
      if (themeScript) await send('Page.removeScriptToEvaluateOnNewDocument', { identifier: themeScript });
      themeScript = (
        await send('Page.addScriptToEvaluateOnNewDocument', {
          source: `try { localStorage.setItem('theme', ${JSON.stringify(theme)}); } catch (e) {}`,
        })
      ).identifier;
      await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: theme === 'dark' ? 'dark' : 'light' }] });

      for (const size of sizes) {
        await send('Emulation.setDeviceMetricsOverride', { width: size.width, height: size.height, deviceScaleFactor: size.scale, mobile: size.mobile });
        await send('Emulation.setTouchEmulationEnabled', size.mobile ? { enabled: true, maxTouchPoints: 5 } : { enabled: false });

        for (const page of pages) {
          errors = [];
          requests = [];
          trace('load', page.url, size.name, theme);
          await load(page.url);

          // A service worker installed by an earlier run (kept profile) would serve
          // old files. Drop it once per origin, then load again from the network.
          const origin = new URL(page.url).origin;
          if (!opts.keepCache && !cleaned.has(origin) && /^https?:/.test(page.url)) {
            cleaned.add(origin);
            const had = await evaluate(`(async () => {
              let n = 0;
              if (navigator.serviceWorker) for (const r of await navigator.serviceWorker.getRegistrations()) { await r.unregister(); n++; }
              if (self.caches) for (const k of await caches.keys()) { await caches.delete(k); n++; }
              return n;
            })()`).catch(() => 0);
            if (had) {
              errors = [];
              requests = [];
              await load(page.url);
            }
          }

          await sleep(opts.wait);
          if (userScript) await evaluate(`(async () => { ${userScript}\n })()`);
          if (opts.click) await evaluate(`document.querySelector(${JSON.stringify(opts.click)})?.click()`);
          if (userScript || opts.click) await sleep(300);

          const metrics = await evaluate(`({
            theme: document.documentElement.getAttribute('data-theme'),
            overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
            scrollWidth: document.documentElement.scrollWidth,
            title: document.title,
          })`);

          trace('capture');
          const shot = { format: 'png' };
          if (opts.full) {
            const { cssContentSize } = await send('Page.getLayoutMetrics');
            shot.captureBeyondViewport = true;
            shot.clip = { x: 0, y: 0, width: size.width, height: Math.min(Math.ceil(cssContentSize.height), 16000), scale: 1 };
          }
          const { data } = await send('Page.captureScreenshot', shot);
          const file = join(out, `${page.label}-${size.name}-${theme}.png`);
          await writeFile(file, Buffer.from(data, 'base64'));

          const thirdParty = [...new Set(requests.filter((u) => /^https?:/.test(u) && new URL(u).origin !== origin))];
          report.push({
            file,
            url: page.url,
            size: `${size.width}x${size.height}`,
            theme,
            appliedTheme: metrics.theme,
            title: metrics.title,
            overflowX: metrics.overflowX ? `yes (content is ${metrics.scrollWidth}px wide)` : false,
            errors: [...new Set(errors)],
            thirdParty,
          });
        }
      }
    }
  } finally {
    await closeBrowser(cdp, profile);
    cdp?.close();
    if (tempProfile) {
      await sleep(300);
      await rm(tempProfile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => {});
    }
  }

  // Synchronous write: the process exits straight after, and a piped stdout would be cut short.
  const json = JSON.stringify(report, null, 2);
  await writeFile(join(out, 'report.json'), json);
  writeSync(1, json + String.fromCharCode(10));
  const problems = report.filter((r) => r.errors.length || r.overflowX || r.thirdParty.length).length;
  writeSync(2, `${report.length} screenshot(s) in ${out}${problems ? `; ${problems} with something to look at (errors, overflow or third-party requests)` : ''}` + String.fromCharCode(10));
}

main().then(
  () => process.exit(0),
  (e) => {
    console.error(e.message);
    process.exit(1);
  },
);

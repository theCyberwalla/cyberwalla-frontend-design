#!/usr/bin/env node
// Static zero-egress scan for a deployed app folder (Cyberwalla Verification Standard).
// No dependencies. Exit code 1 when a rule fails.
//
//   node egress-check.mjs <folder> [--allow-origin https://cyberwalla.com ...]

import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

const args = process.argv.slice(2);
const allow = [];
let root;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--allow-origin') allow.push(args[++i].replace(/\/$/, ''));
  else root = args[i];
}
if (!root || !existsSync(root)) {
  console.error('Usage: node egress-check.mjs <folder> [--allow-origin <origin> ...]');
  process.exit(2);
}
root = resolve(root);

const SKIP_DIRS = new Set(['node_modules', '.git', '.claude', '.wrangler', 'docs', 'tests', 'scripts']);
const TEXT = ['.js', '.mjs', '.html', '.css', '.webmanifest', '.json', '.svg'];
// XML namespaces and schema identifiers are names, not requests.
const HARMLESS = [/^https?:\/\/www\.w3\.org\//, /^https?:\/\/json-schema\.org\//, /^https?:\/\/schema\.org/, /^https?:\/\/(localhost|127\.0\.0\.1)/];

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) out.push(...(await walk(join(dir, entry.name))));
    } else if (TEXT.some((e) => entry.name.endsWith(e))) out.push(join(dir, entry.name));
  }
  return out;
}

const rel = (f) => relative(root, f).split(sep).join('/');
const stripJsComments = (code) => code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`\\])\/\/.*$/gm, '$1');
const lineOf = (text, index) => text.slice(0, index).split('\n').length;

const failures = [];
const review = [];
const fail = (rule, file, line, detail) => failures.push({ rule, where: `${file}:${line}`, detail });

const files = await walk(root);
for (const file of files) {
  const name = rel(file);
  const raw = await readFile(file, 'utf8');
  const isJs = /\.m?js$/.test(name);
  const isHtml = name.endsWith('.html');
  const code = isJs ? stripJsComments(raw) : raw;
  // A vendored, minified library is reported once rather than line by line.
  const vendored = /(^|\/)(vendor|lib|third[-_]?party)\//.test(name);

  if (isJs) {
    for (const m of code.matchAll(/\bimport\s*\(/g)) fail('dynamic import()', name, lineOf(code, m.index), 'modules must load with the page');
    for (const m of code.matchAll(/\b(XMLHttpRequest|WebSocket|EventSource|sendBeacon|RTCPeerConnection)\b/g)) {
      if (name.endsWith('sw.js') || name.endsWith('service-worker.js')) continue;
      fail('network API', name, lineOf(code, m.index), m[1]);
    }
    for (const m of code.matchAll(/\bfetch\s*\(([^)]{0,80})/g)) {
      if (name.endsWith('sw.js') || name.endsWith('service-worker.js')) continue;
      review.push({ where: `${name}:${lineOf(code, m.index)}`, call: `fetch(${m[1].trim()}` });
    }
  }

  if (isHtml) {
    for (const m of raw.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)) {
      if (m[1].trim() && !/type=["']application\/(ld\+)?json["']/i.test(m[0])) fail('inline script', name, lineOf(raw, m.index), 'move to a file (strict CSP)');
    }
    for (const m of raw.matchAll(/\sstyle=["']/gi)) fail('inline style attribute', name, lineOf(raw, m.index), 'move to the stylesheet (strict CSP)');
    for (const m of raw.matchAll(/<style\b[^>]*>/gi)) fail('inline <style> block', name, lineOf(raw, m.index), 'move to the stylesheet (strict CSP)');
  }

  const seen = new Set();
  for (const m of code.matchAll(/\bhttps?:\/\/[^\s"'`)<>\\]+/g)) {
    const url = m[0];
    if (HARMLESS.some((re) => re.test(url))) continue;
    let origin;
    try {
      const parsed = new URL(url);
      // 'https://' in a placeholder or a validation message is not a destination.
      if (!/[a-z0-9-]+.[a-z]{2,}$/i.test(parsed.hostname)) continue;
      origin = parsed.origin;
    } catch {
      continue;
    }
    if (allow.includes(origin)) continue;
    const key = `${origin}`;
    if (vendored && seen.has(key)) continue;
    seen.add(key);
    fail('third-party URL', name, lineOf(code, m.index), url.slice(0, 100));
  }
}

// Headers: Cloudflare reads _headers from the asset folder.
const headersPath = join(root, '_headers');
if (!existsSync(headersPath)) {
  fail('no _headers file', '_headers', 1, 'add a Content-Security-Policy');
} else {
  const headers = await readFile(headersPath, 'utf8');
  const csp = /Content-Security-Policy:\s*(.+)/i.exec(headers)?.[1];
  if (!csp) fail('no Content-Security-Policy', '_headers', 1, '');
  else {
    const directive = (n) => new RegExp(`(?:^|;)\\s*${n}\\s+([^;]+)`).exec(csp)?.[1]?.trim();
    const dflt = directive('default-src');
    for (const name of ['script-src', 'style-src', 'connect-src']) {
      const value = directive(name) ?? dflt;
      if (!value) fail('CSP', '_headers', 1, `${name} is not restricted`);
      else if (/'unsafe-inline'|'unsafe-eval'|\*|https?:/.test(value)) fail('CSP', '_headers', 1, `${name} allows ${value}`);
    }
  }
}

console.log(`Scanned ${files.length} files in ${root}`);
if (review.length) {
  console.log(`\nfetch() calls to review (${review.length}). Allowed only for same-origin data requested at startup:`);
  for (const r of review) console.log(`  ${r.where}  ${r.call}`);
}
if (failures.length) {
  console.log(`\nFAIL: ${failures.length} finding(s)`);
  const byRule = Map.groupBy(failures, (f) => f.rule);
  for (const [rule, list] of byRule) {
    console.log(`\n  ${rule} (${list.length})`);
    for (const f of list.slice(0, 25)) console.log(`    ${f.where}${f.detail ? `  ${f.detail}` : ''}`);
    if (list.length > 25) console.log(`    ... and ${list.length - 25} more`);
  }
  process.exit(1);
}
console.log('\nPASS: no egress findings in the source. Confirm in the browser as well (visual-check reports third-party requests).');

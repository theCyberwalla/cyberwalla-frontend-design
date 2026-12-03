// Refreshes the kit/ folders of cyberwalla-formatpage and cyberwalla-formatmenu
// from the Cyberwalla site, which is the source of truth for the format.
//
//   node sync-kit.mjs <path to the site repo> [--ref <local git ref>]
//
// Reads the explicitly given working directory or local Git ref; does not fetch.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const skills = resolve(here, "..", "..");
const [dir, flag, requestedRef, ...extra] = process.argv.slice(2);
if (!dir || dir.startsWith("--") || (flag && (flag !== "--ref" || !requestedRef || requestedRef.startsWith("-"))) || extra.length) {
  console.error("Usage: node sync-kit.mjs <site-checkout> [--ref <local-git-ref>]");
  process.exit(2);
}
const site = resolve(dir);
if (!existsSync(site)) {
  console.error(`Site repo not found at ${site}. The bundled kit is unchanged.`);
  process.exit(1);
}

const ref = requestedRef ? execFileSync("git", ["-C", site, "rev-parse", "--verify", requestedRef + "^{commit}"], { encoding: "utf8" }).trim() : null;

function read(file, binary = false) {
  if (ref) {
    const out = execFileSync("git", ["-C", site, "show", `${ref}:${file}`], { maxBuffer: 64 * 1024 * 1024 });
    return binary ? out : out.toString("utf8").replace(/\r\n/g, "\n");
  }
  const out = readFileSync(join(site, file));
  return binary ? out : out.toString("utf8").replace(/\r\n/g, "\n");
}

// The text from one marker up to (not including) the next; `to` null runs to the end.
function cut(text, from, to, file) {
  const a = text.indexOf(from);
  if (a < 0) throw new Error(`${file}: marker not found: ${from}`);
  if (to === null) return text.slice(a);
  const b = text.indexOf(to, a + from.length);
  if (b < 0) throw new Error(`${file}: marker not found: ${to}`);
  return text.slice(a, b);
}

const stamp = `Synced from the Cyberwalla site (${ref ? `${ref}` : "working files"}) on ${new Date().toISOString().slice(0, 10)}. Do not edit: run scripts/sync-kit.mjs.`;
const names = (js) => [...js.matchAll(/^(?:function|const)\s+([A-Za-z0-9_]+)/gm)].map((m) => m[1]);
const exportsFooter = (js) => `\n// Lets a build script use the helpers: const kit = require("./figures.js").\nif (typeof module !== "undefined") module.exports = { ${names(js).join(", ")} };\n`;

const pathsJs = read("paths.js");
const guidesJs = read("guides.js");
const pathsCss = read("paths.css");
const guidesCss = read("guides.css");
const font = read("assets/fonts/inter-latin.woff2", true);

const arrow = cut(pathsJs, "const lpArrow", "// ── Diagrams", "paths.js");
const diagrams = cut(pathsJs, "// ── Diagrams", "// Small marks for the index rows", "paths.js");
const glyphs = cut(pathsJs, "// Small marks for the index rows", "// ── Content", "paths.js");
const kitList = cut(pathsJs, "function lpKitList", "function pathPage", "paths.js");
const railNav = cut(pathsJs, "// ── In-page navigation", null, "paths.js");
const icons = cut(guidesJs, "// ── Icons", "// ── Pages", "guides.js");
const reviewed = cut(guidesJs, "const gdMonths", "function guidesPage", "guides.js");
const tip = cut(guidesJs, "// ── Chart readout", null, "guides.js");

const rowsBody = `${arrow}${glyphs}`;
const rowsJs = `// ${stamp}\n// The arrow and the row glyphs for a menu page. Source: paths.js.\n\n${rowsBody}${exportsFooter(rowsBody)}`;
const figuresBody = `${arrow}${diagrams}${glyphs}${kitList}\n${icons}${reviewed}`;
const figuresJs = `// ${stamp}\n// Markup helpers for a document page: every figure, table, callout and list\n// the guides and learning paths use. Each returns an HTML string and touches\n// nothing in the page, so they run in a browser or in Node. Sources: paths.js\n// and guides.js.\n\n${figuresBody}${exportsFooter(figuresBody)}`;
const behaviorJs = `// ${stamp}\n// Page behaviour for a hash-routed site, where "#/route" is the address and a\n// section cannot be reached with a plain #anchor: rail links carry\n// data-lp-jump="<section id>", and the page calls lpWatchSections() after it\n// renders. Also the hover readout for chart marks. Sources: paths.js, guides.js.\n// A static page uses rail-static.js instead of the first half of this file.\n\n${railNav}\n${tip}`;
const css = (text) => `/* ${stamp} */\n${text}`;

const out = {
  "cyberwalla-formatmenu/kit/paths.css": css(pathsCss),
  "cyberwalla-formatmenu/kit/rows.js": rowsJs,
  "cyberwalla-formatmenu/kit/fonts/inter-latin.woff2": font,
  "cyberwalla-formatpage/kit/paths.css": css(pathsCss),
  "cyberwalla-formatpage/kit/guides.css": css(guidesCss),
  "cyberwalla-formatpage/kit/figures.js": figuresJs,
  "cyberwalla-formatpage/kit/behavior.js": behaviorJs,
  "cyberwalla-formatpage/kit/fonts/inter-latin.woff2": font,
};
for (const [file, body] of Object.entries(out)) {
  const target = join(skills, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, body);
  console.log(`wrote ${file}`);
}
console.log(stamp);

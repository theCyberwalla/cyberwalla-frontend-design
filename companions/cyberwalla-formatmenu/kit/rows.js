// Synced from the Cyberwalla site (origin/main bb4bad6a) on 2026-12-03. Do not edit: run scripts/sync-kit.mjs.
// The arrow and the row glyphs for a menu page. Source: paths.js.

const lpArrow = '<span class="lp-arrow" aria-hidden="true">&rarr;</span>';

// A label followed by the arrow, bound to the label's last word so the arrow
// never wraps onto a line of its own.
function lpWithArrow(text) {
  const cut = text.lastIndexOf(" ") + 1;
  return `${text.slice(0, cut)}<span class="lp-nowrap">${text.slice(cut)}${lpArrow}</span>`;
}

// Small marks for the index rows. Each echoes its path's main diagram.
const lpGlyphs = {
  quad: `<svg viewBox="0 0 96 72" aria-hidden="true"><rect class="g-fill" x="17" y="5" width="29" height="29" rx="3"/><rect class="g-line" x="50" y="5" width="29" height="29" rx="3"/><rect class="g-line" x="17" y="38" width="29" height="29" rx="3"/><rect class="g-line" x="50" y="38" width="29" height="29" rx="3"/></svg>`,
  gate: `<svg viewBox="0 0 96 72" aria-hidden="true"><path class="g-dash" d="M10 18H62M10 36H62M10 54H62"/><rect class="g-fill" x="68" y="6" width="7" height="60" rx="3.5"/></svg>`,
  rings: `<svg viewBox="0 0 96 72" aria-hidden="true"><circle class="g-dash" cx="48" cy="36" r="32"/><circle class="g-line" cx="48" cy="36" r="21"/><circle class="g-fill" cx="48" cy="36" r="10"/></svg>`,
  grid: `<svg viewBox="0 0 96 72" aria-hidden="true">${[0, 1, 2, 3]
    .map((row) => [0, 1, 2, 3].map((col) => `<rect class="g-fill" x="${17 + col * 16}" y="${5 + row * 16}" width="14" height="14" rx="2" opacity="${(0.12 + ((col + 3 - row) / 6) * 0.88).toFixed(2)}"/>`).join(""))
    .join("")}</svg>`,
  // Training courses (app.js) use these two and `grid`.
  tiles: `<svg viewBox="0 0 96 72" aria-hidden="true"><rect class="g-fill" x="14" y="8" width="36" height="56" rx="3"/><rect class="g-line" x="54" y="8" width="28" height="26" rx="3"/><rect class="g-line" x="54" y="38" width="28" height="26" rx="3"/></svg>`,
  chat: `<svg viewBox="0 0 96 72" aria-hidden="true"><rect class="g-line" x="12" y="8" width="50" height="24" rx="12"/><rect class="g-fill" x="34" y="40" width="50" height="24" rx="12"/></svg>`,
  // Guides (guides.js).
  lock: `<svg viewBox="0 0 96 72" aria-hidden="true"><path class="g-line" d="M35 34V24a13 13 0 0 1 26 0v10"/><rect class="g-fill" x="28" y="34" width="40" height="30" rx="4"/></svg>`,
  device: `<svg viewBox="0 0 96 72" aria-hidden="true"><rect class="g-line" x="20" y="10" width="56" height="40" rx="3"/><path class="g-line" d="M10 60H86"/><rect class="g-fill" x="37" y="21" width="22" height="18" rx="2"/></svg>`,
  stack: `<svg viewBox="0 0 96 72" aria-hidden="true"><rect class="g-dash" x="18" y="8" width="60" height="14" rx="3"/><rect class="g-line" x="18" y="29" width="60" height="14" rx="3"/><rect class="g-fill" x="18" y="50" width="60" height="14" rx="3"/></svg>`,
  spark: `<svg viewBox="0 0 96 72" aria-hidden="true"><circle class="g-dash" cx="48" cy="36" r="32"/><path class="g-fill" d="M48 12 54 30 72 36 54 42 48 60 42 42 24 36 42 30z"/></svg>`,
  checks: `<svg viewBox="0 0 96 72" aria-hidden="true"><rect class="g-fill" x="16" y="8" width="14" height="14" rx="2"/><rect class="g-line" x="16" y="29" width="14" height="14" rx="2"/><rect class="g-line" x="16" y="50" width="14" height="14" rx="2"/><path class="g-line" d="M40 15H80M40 36H80M40 57H68"/></svg>`,
  ends: `<svg viewBox="0 0 96 72" aria-hidden="true"><circle class="g-line" cx="16" cy="36" r="10"/><circle class="g-line" cx="80" cy="36" r="10"/><path class="g-dash" d="M28 36H68"/><rect class="g-fill" x="39" y="27" width="18" height="18" rx="3"/></svg>`,
  streak: `<svg viewBox="0 0 96 72" aria-hidden="true"><circle class="g-fill" cx="18" cy="24" r="7"/><circle class="g-fill" cx="38" cy="24" r="7"/><circle class="g-fill" cx="58" cy="24" r="7"/><circle class="g-fill" cx="78" cy="24" r="7"/><circle class="g-line" cx="18" cy="48" r="7"/><circle class="g-line" cx="38" cy="48" r="7"/><circle class="g-line" cx="58" cy="48" r="7"/><circle class="g-line" cx="78" cy="48" r="7"/></svg>`,
  // Tools (app.js).
  page: `<svg viewBox="0 0 96 72" aria-hidden="true"><rect class="g-line" x="26" y="6" width="44" height="60" rx="3"/><rect class="g-fill" x="34" y="16" width="20" height="7" rx="2"/><path class="g-line" d="M34 34H62M34 44H62M34 54H52"/></svg>`,
  bookmark: `<svg viewBox="0 0 96 72" aria-hidden="true"><rect class="g-line" x="14" y="12" width="68" height="48" rx="3"/><path class="g-fill" d="M54 12h16v28l-8-7-8 7z"/><path class="g-line" d="M24 30H44M24 42H44"/></svg>`,
  capture: `<svg viewBox="0 0 96 72" aria-hidden="true"><path class="g-line" d="M14 22V10H26M70 10H82V22M82 50V62H70M26 62H14V50"/><rect class="g-fill" x="29" y="23" width="38" height="26" rx="3"/></svg>`,
  pages: `<svg viewBox="0 0 96 72" aria-hidden="true"><path class="g-line" d="M34 58H23a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3h33a3 3 0 0 1 3 3v5"/><rect class="g-line" x="34" y="14" width="42" height="52" rx="3"/><path class="g-line" d="M42 26H68M42 50H68M42 58H58"/><rect class="g-fill" x="42" y="34" width="26" height="8" rx="2"/></svg>`,
  // Products (app.js); the risk register shares `grid`.
  launcher: `<svg viewBox="0 0 96 72" aria-hidden="true"><rect class="g-fill" x="18" y="6" width="16" height="16" rx="3"/><rect class="g-line" x="40" y="6" width="16" height="16" rx="3"/><rect class="g-line" x="62" y="6" width="16" height="16" rx="3"/><rect class="g-line" x="18" y="28" width="16" height="16" rx="3"/><rect class="g-line" x="40" y="28" width="16" height="16" rx="3"/><rect class="g-line" x="62" y="28" width="16" height="16" rx="3"/><rect class="g-line" x="18" y="50" width="16" height="16" rx="3"/><rect class="g-line" x="40" y="50" width="16" height="16" rx="3"/><rect class="g-line" x="62" y="50" width="16" height="16" rx="3"/></svg>`,
  dash: `<svg viewBox="0 0 96 72" aria-hidden="true"><rect class="g-line" x="14" y="8" width="68" height="56" rx="3"/><rect class="g-fill" x="22" y="16" width="22" height="14" rx="2"/><rect class="g-line" x="50" y="16" width="24" height="14" rx="2"/><path class="g-line" d="M25 56V46M37 56V40M49 56V48M61 56V42M71 56V38"/></svg>`,
  shield: `<svg viewBox="0 0 96 72" aria-hidden="true"><path class="g-line" d="M48 6 22 16v20c0 16 11 25 26 30 15-5 26-14 26-30V16z"/><circle class="g-fill" cx="48" cy="34" r="9"/></svg>`,
  photo: `<svg viewBox="0 0 96 72" aria-hidden="true"><rect class="g-line" x="14" y="10" width="68" height="52" rx="3"/><path class="g-line" d="M14 52 36 32l16 14 10-8 20 16"/><circle class="g-fill" cx="64" cy="24" r="7"/></svg>`,
  sealed: `<svg viewBox="0 0 96 72" aria-hidden="true"><rect class="g-line" x="24" y="6" width="48" height="60" rx="3"/><path class="g-line" d="M32 18H64M32 28H54"/><path class="g-line" d="M42 42v-4a6 6 0 0 1 12 0v4"/><rect class="g-fill" x="38" y="42" width="20" height="16" rx="3"/></svg>`,
  envelope: `<svg viewBox="0 0 96 72" aria-hidden="true"><rect class="g-line" x="14" y="12" width="68" height="48" rx="3"/><path class="g-line" d="M14 14 48 36 82 14"/><circle class="g-fill" cx="48" cy="42" r="9"/></svg>`,
  // The Vault mark (the faceted V guarding one core), drawn in the glyph set's line style.
  vaultmark: `<svg viewBox="0 0 96 72" aria-hidden="true"><path class="g-line" d="M17 10l19 5 12 51 12-51 19-5-31 56z"/><path class="g-fill" d="M48 12l7 10-7 10-7-10z"/></svg>`,
  vault: `<svg viewBox="0 0 96 72" aria-hidden="true"><rect class="g-line" x="16" y="8" width="64" height="56" rx="4"/><circle class="g-line" cx="48" cy="36" r="17"/><circle class="g-fill" cx="48" cy="36" r="7"/></svg>`,
  board: `<svg viewBox="0 0 96 72" aria-hidden="true"><rect class="g-line" x="12" y="8" width="20" height="56" rx="3"/><rect class="g-line" x="38" y="8" width="20" height="56" rx="3"/><rect class="g-line" x="64" y="8" width="20" height="56" rx="3"/><rect class="g-fill" x="42" y="14" width="12" height="12" rx="2"/><path class="g-line" d="M17 18H27M17 28H27M69 18H79"/></svg>`,
  branch: `<svg viewBox="0 0 96 72" aria-hidden="true"><path class="g-line" d="M40 31 21 18M40 41 21 54M56 31 75 18M56 41 75 54"/><circle class="g-line" cx="16" cy="14" r="6"/><circle class="g-line" cx="16" cy="58" r="6"/><circle class="g-line" cx="80" cy="14" r="6"/><circle class="g-line" cx="80" cy="58" r="6"/><circle class="g-fill" cx="48" cy="36" r="10"/></svg>`,
  steps: `<svg viewBox="0 0 96 72" aria-hidden="true"><rect class="g-line" x="16" y="44" width="18" height="20" rx="2"/><rect class="g-line" x="39" y="30" width="18" height="34" rx="2"/><rect class="g-fill" x="62" y="14" width="18" height="50" rx="2"/></svg>`,
  globe: `<svg viewBox="0 0 96 72" aria-hidden="true"><circle class="g-line" cx="48" cy="36" r="30"/><path class="g-line" d="M18 36H78M48 6c-13 8-13 52 0 60M48 6c13 8 13 52 0 60"/><circle class="g-fill" cx="62" cy="22" r="7"/></svg>`,
  cross: `<svg viewBox="0 0 96 72" aria-hidden="true"><rect class="g-line" x="20" y="29" width="14" height="14" rx="2"/><rect class="g-line" x="36" y="29" width="14" height="14" rx="2"/><rect class="g-line" x="68" y="29" width="14" height="14" rx="2"/><rect class="g-line" x="52" y="13" width="14" height="14" rx="2"/><rect class="g-line" x="52" y="45" width="14" height="14" rx="2"/><rect class="g-fill" x="52" y="29" width="14" height="14" rx="2"/></svg>`,
};


// Lets a build script use the helpers: const kit = require("./figures.js").
if (typeof module !== "undefined") module.exports = { lpArrow, lpWithArrow, lpGlyphs };

// Synced from the Cyberwalla site (origin/main bb4bad6a) on 2026-12-03. Do not edit: run scripts/sync-kit.mjs.
// Markup helpers for a document page: every figure, table, callout and list
// the guides and learning paths use. Each returns an HTML string and touches
// nothing in the page, so they run in a browser or in Node. Sources: paths.js
// and guides.js.

const lpArrow = '<span class="lp-arrow" aria-hidden="true">&rarr;</span>';

// A label followed by the arrow, bound to the label's last word so the arrow
// never wraps onto a line of its own.
function lpWithArrow(text) {
  const cut = text.lastIndexOf(" ") + 1;
  return `${text.slice(0, cut)}<span class="lp-nowrap">${text.slice(cut)}${lpArrow}</span>`;
}

// ── Diagrams ──────────────────────────────────────────────────────
// Built from HTML and CSS wherever there is text, so labels stay readable on
// a phone and follow the theme. Inline SVG is used only for pure geometry.

// The frame every diagram sits in, so border, caption, and spacing match.
function lpFigure(body, caption) {
  return `
    <figure class="lp-fig">
      <div class="lp-fig-body">${body}</div>
      <figcaption>${caption}</figcaption>
    </figure>`;
}

// What goes wrong on the left, the stage that stops it on the right.
function lpChain(rows) {
  return `
    <div class="lp-chain">
      <div class="lp-chain-head" aria-hidden="true"><span>What goes wrong</span><span></span><span>What stops it</span></div>
      <ol>
        ${rows
          .map(
            ([threat, stage, stop], i) => `
        <li>
          <p class="lp-chain-threat"><span class="lp-sr">Goes wrong: </span>${threat}</p>
          <span class="lp-chain-link" aria-hidden="true"></span>
          <p class="lp-chain-stop"><span class="lp-sr">Stopped by stage ${i + 1}: </span><strong><span class="lp-num" aria-hidden="true">${i + 1}</span>${stage}</strong>${stop}</p>
        </li>`,
          )
          .join("")}
      </ol>
    </div>`;
}

// Big numerals with a line of explanation each (the 3-2-1 backup rule).
function lpNumerals(items) {
  return `
    <div class="lp-numerals">
      ${items
        .map(
          ([n, title, text]) => `
      <div class="lp-numeral">
        <span class="lp-numeral-n">${n}</span>
        <span class="lp-numeral-t">${title}</span>
        <p>${text}</p>
      </div>`,
        )
        .join("")}
    </div>`;
}

// An ordered strip of short steps joined by a line.
function lpSequence(items) {
  return `
    <ol class="lp-seq">
      ${items.map(([title, text]) => `<li><strong>${title}</strong><span>${text}</span></li>`).join("")}
    </ol>`;
}

// The 5×5 grid from the Risk Register app, with the same bands, and one
// example risk before and after treatment.
function lpHeatmap() {
  const band = (s) => (s >= 15 ? "crit" : s >= 8 ? "high" : s >= 4 ? "med" : "low");
  let cells = "";
  for (let likelihood = 5; likelihood >= 1; likelihood--) {
    for (let impact = 1; impact <= 5; impact++) {
      const score = likelihood * impact;
      const mark = impact === 4 && likelihood === 4 ? " is-before" : impact === 4 && likelihood === 2 ? " is-after" : "";
      cells += `<span class="lp-heat-cell ${band(score)}${mark}">${score}</span>`;
    }
  }
  const ticks = (from, to, step) => {
    let out = "";
    for (let n = from; n !== to + step; n += step) out += `<span>${n}</span>`;
    return out;
  };
  return `
    <div class="lp-heat-wrap">
      <div class="lp-heat" role="img" aria-label="A five by five grid. Likelihood runs from 1 at the bottom to 5 at the top, and impact from 1 on the left to 5 on the right. Each cell shows likelihood multiplied by impact, from 1 to 25. An example risk starts at likelihood 4 and impact 4, a score of 16, and drops to likelihood 2 and impact 4, a score of 8, after treatment.">
        <span class="lp-heat-ylabel">Likelihood</span>
        <div class="lp-heat-yticks">${ticks(5, 1, -1)}</div>
        <div class="lp-heat-grid">
          ${cells}
          <svg class="lp-heat-arrow" viewBox="0 0 5 5" aria-hidden="true">
            <path d="M3.82 2.03V2.86" />
            <polygon points="3.82,3 3.73,2.82 3.91,2.82" />
          </svg>
        </div>
        <div class="lp-heat-xticks">${ticks(1, 5, 1)}</div>
        <span class="lp-heat-xlabel">Impact</span>
      </div>
      <div class="lp-heat-notes">
        <ul class="lp-heat-legend">
          <li><span class="lp-heat-key low"></span>Low, 1 to 3</li>
          <li><span class="lp-heat-key med"></span>Medium, 4 to 7</li>
          <li><span class="lp-heat-key high"></span>High, 8 to 14</li>
          <li><span class="lp-heat-key crit"></span>Critical, 15 to 25</li>
        </ul>
        <p><span class="lp-heat-key is-before"></span><strong>Before.</strong> Email protected by a password alone. Likelihood 4 &times; impact 4 = 16, Critical.</p>
        <p><span class="lp-heat-key is-after"></span><strong>After.</strong> Multi-factor authentication is on. Likelihood 2 &times; impact 4 = 8, High.</p>
      </div>
    </div>`;
}

// One risk sentence split into its three parts.
function lpStatement(parts) {
  return `
    <p class="lp-statement">
      ${parts.map(([label, text]) => `<span><span class="lp-statement-k">${label}</span><span class="lp-statement-v">${text}</span></span>`).join("")}
    </p>`;
}

// A short set of terms with a definition and an example each.
function lpTerms(items) {
  return `
    <dl class="lp-terms">
      ${items.map(([term, text, example]) => `<div><dt>${term}</dt><dd>${text}<span>${example}</span></dd></div>`).join("")}
    </dl>`;
}

// Concentric zones of control, with the legend as real text beside them.
function lpRings(zones) {
  return `
    <div class="lp-rings">
      <svg class="lp-rings-svg" viewBox="0 0 320 320" role="img" aria-label="Four concentric zones, numbered 1 at the center to 4 at the edge. Arrows point from the outer zones toward the center.">
        <defs>
          <marker id="lpRingArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0 10 5 0 10z" />
          </marker>
        </defs>
        <circle class="lp-ring-4" cx="160" cy="160" r="152" />
        <circle class="lp-ring-3" cx="160" cy="160" r="114" />
        <circle class="lp-ring-2" cx="160" cy="160" r="76" />
        <circle class="lp-ring-1" cx="160" cy="160" r="38" />
        <g class="lp-ring-n">
          <text x="160" y="165.5">1</text>
          <text x="160" y="108.5">2</text>
          <text x="160" y="70.5">3</text>
          <text x="160" y="32.5">4</text>
        </g>
        <g class="lp-ring-arrows">
          <line x1="59" y1="261" x2="113" y2="207" marker-end="url(#lpRingArrow)" />
          <line x1="261" y1="261" x2="207" y2="207" marker-end="url(#lpRingArrow)" />
        </g>
      </svg>
      <ol class="lp-rings-legend">
        ${zones
          .map(
            ([title, text], i) => `
        <li>
          <span class="lp-zone-n z${i + 1}" aria-hidden="true">${i + 1}</span>
          <div><strong>${title}</strong><p>${text}</p></div>
        </li>`,
          )
          .join("")}
      </ol>
    </div>`;
}

// A two-by-two grid. `cells` runs top-left, top-right, bottom-left,
// bottom-right; each carries its own position label for the stacked phone
// layout, where the row and column headers are hidden. `start` is the cell
// drawn in the accent, the top-left unless told otherwise; pass null when
// no cell should stand out.
function lpQuad({ cols, rows, cells, start = 0 }) {
  const cell = ([pos, title, text], i) => `
      <div class="lp-quad-cell${i === start ? " is-start" : ""}">
        <p class="lp-quad-pos">${pos}</p>
        <p class="lp-quad-title">${title}</p>
        <p>${text}</p>
      </div>`;
  return `
    <div class="lp-quad">
      <span></span>
      <span class="lp-quad-col">${cols[0]}</span>
      <span class="lp-quad-col">${cols[1]}</span>
      <span class="lp-quad-row">${rows[0]}</span>
      ${cell(cells[0], 0)}${cell(cells[1], 1)}
      <span class="lp-quad-row">${rows[1]}</span>
      ${cell(cells[2], 2)}${cell(cells[3], 3)}
    </div>`;
}

// Tiers of increasing sensitivity, each with the rule that applies to it.
function lpTiers(items) {
  return `
    <ol class="lp-tiers">
      ${items
        .map(
          ([name, examples, rule], i) => `
      <li>
        <span class="lp-tier-bar" style="--lp-tier:${[0.22, 0.55, 1][i]}" aria-hidden="true"></span>
        <div class="lp-tier-name"><strong>${name}</strong><span>${examples}</span></div>
        <p class="lp-tier-rule">${rule}</p>
      </li>`,
        )
        .join("")}
    </ol>`;
}

// The explicit roles keep this a table for assistive tech on a phone, where
// the CSS restacks it into one labeled block per row.
function lpTable(label, head, rows) {
  return `
    <div class="lp-table-wrap">
      <table class="lp-table" role="table" aria-label="${label}">
        <thead role="rowgroup"><tr role="row">${head.map((h) => `<th scope="col" role="columnheader">${h}</th>`).join("")}</tr></thead>
        <tbody role="rowgroup">
          ${rows
            .map(
              ([first, ...rest]) =>
                `<tr role="row"><th scope="row" role="rowheader">${first}</th>${rest.map((c, i) => `<td role="cell" data-label="${head[i + 1]}">${c}</td>`).join("")}</tr>`,
            )
            .join("")}
        </tbody>
      </table>
    </div>`;
}

// Table cell marks: filled for protected, hollow for readable, with the word
// alongside so the meaning never depends on color.
const lpSafe = '<span class="lp-mark is-safe">Protected</span>';
const lpOpen = '<span class="lp-mark is-open">Readable</span>';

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

function lpKitList(title, items) {
  if (!items.length) return "";
  return `
    <div>
      <h3>${title}</h3>
      <ul class="lp-kit-list">
        ${items.map(([href, name, text]) => `<li><a href="${href}"><strong>${lpWithArrow(name)}</strong><span>${text}</span></a></li>`).join("")}
      </ul>
    </div>`;
}


// ── Icons ─────────────────────────────────────────────────────────
// Line icons for flow steps and sequence actors, drawn on a 24-unit grid in
// the current text color. They ship inline, like every other image here, so
// the page asks no other server for anything.
const gdIcons = {
  laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19.5h20"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M11 18.2h2"/>',
  server: '<rect x="3.5" y="4" width="17" height="7" rx="1.5"/><rect x="3.5" y="13" width="17" height="7" rx="1.5"/><path d="M7.2 7.5h.01M7.2 16.5h.01"/>',
  cloud: '<path d="M7.2 18.5a4.6 4.6 0 0 1-.7-9.15 6 6 0 0 1 11.6 1.4 3.9 3.9 0 0 1-.6 7.75z"/>',
  key: '<circle cx="8" cy="15.5" r="4"/><path d="M11 12.5 19.5 4M16.2 7.3l2.8 2.8M13.6 9.9l2.2 2.2"/>',
  lock: '<rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  unlock: '<rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.6-1.8"/>',
  shield: '<path d="M12 3 5 6v6c0 4 3 6.5 7 8 4-1.5 7-4 7-8V6z"/>',
  person: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20.5c.6-3.7 3.4-5.7 7-5.7s6.4 2 7 5.7"/>',
  people: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3 20c.5-3.3 2.9-5.1 6-5.1s5.5 1.8 6 5.1"/><path d="M15.5 5.6a3.2 3.2 0 0 1 0 5.8M17.5 15.3c1.9.6 3.2 2.2 3.5 4.7"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7.5 8 6 8-6"/>',
  chat: '<path d="M4.5 5h15a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5H10.5L6 20v-3.5H4.5A1.5 1.5 0 0 1 3 15V6.5A1.5 1.5 0 0 1 4.5 5z"/>',
  file: '<path d="M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v4h4"/>',
  folder: '<path d="M3.5 7a1.5 1.5 0 0 1 1.5-1.5h4l2 2.5h8a1.5 1.5 0 0 1 1.5 1.5V18a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 18z"/>',
  drive: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M3.5 14h17M7.5 16.7h.01M10.5 16.7h.01"/>',
  database: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
  archive: '<rect x="3.5" y="4.5" width="17" height="4.5" rx="1"/><path d="M5 9v9.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
  router: '<path d="M5 11.5a10 10 0 0 1 14 0M8.2 14.7a5.4 5.4 0 0 1 7.6 0M12 18.5h.01"/>',
  building: '<path d="M5 21V4.5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1V21M15 10h3a1 1 0 0 1 1 1v10M3 21h18M9 7.5h2M9 11h2M9 14.5h2"/>',
  bug: '<rect x="8" y="8" width="8" height="11" rx="4"/><path d="M9.5 5.5 11 8M14.5 5.5 13 8M8 12H4.5M8 16H5M16 12h3.5M16 16h3M12 12v7"/>',
  mask: '<path d="M3.5 8c2.8-1.3 5.7-1.3 8.5 0 2.8-1.3 5.7-1.3 8.5 0-.3 5-2.3 8-5.2 8-1.5 0-2.4-1.2-3.3-2.4-.9 1.2-1.8 2.4-3.3 2.4-2.9 0-4.9-3-5.2-8z"/><path d="M7 11.5h2.5M14.5 11.5H17"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  "eye-off": '<path d="M9.9 5.7A9 9 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a15 15 0 0 1-2.7 3.5M6.2 7.4A15 15 0 0 0 2.5 12S6 18.5 12 18.5a9 9 0 0 0 3.9-.9M4 4l16 16M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  bot: '<rect x="5" y="7" width="14" height="12" rx="3"/><path d="M12 3.5V7M9.2 12v1.2M14.8 12v1.2M9.5 16h5M2.5 12.5v2.5M21.5 12.5v2.5"/>',
  spark: '<path d="M12 3.5 13.8 9.2 19.5 11l-5.7 1.8L12 18.5l-1.8-5.7L4.5 11l5.7-1.8z"/><path d="M18.5 16.5v4M16.5 18.5h4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
  sync: '<path d="M20 11a8 8 0 0 0-14.3-3.8M4 4v4h4M4 13a8 8 0 0 0 14.3 3.8M20 20v-4h-4"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  cross: '<path d="M6 6l12 12M18 6 6 18"/>',
  alert: '<path d="M12 4 2.8 19.5h18.4z"/><path d="M12 10v4.2M12 17h.01"/>',
  usb: '<path d="M9 2.5h6v6H9z"/><path d="M6.5 8.5h11v8a4 4 0 0 1-4 4h-3a4 4 0 0 1-4-4z"/><path d="M12 12.5v3.5"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M14.8 9.3c-.5-.9-1.5-1.5-2.8-1.5-1.7 0-2.9.9-2.9 2.1 0 2.9 5.9 1.3 5.9 4.2 0 1.2-1.2 2.1-3 2.1-1.4 0-2.5-.6-3-1.6M12 6v1.8M12 16.2V18"/>',
  code: '<path d="m8.5 7.5-5 4.5 5 4.5M15.5 7.5l5 4.5-5 4.5M13.5 5l-3 14"/>',
  print: '<path d="M7 8.5V3.5h10v5M7 17H5a1.5 1.5 0 0 1-1.5-1.5V10A1.5 1.5 0 0 1 5 8.5h14a1.5 1.5 0 0 1 1.5 1.5v5.5A1.5 1.5 0 0 1 19 17h-2"/><path d="M7 13.5h10v7H7z"/>',
};

function gdIcon(name) {
  const paths = gdIcons[name];
  if (!paths) return "";
  return `<svg class="gd-ico" viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;
}

// ── Figures ───────────────────────────────────────────────────────
// Same rule as the learning paths: anything with words in it is HTML and CSS,
// so it stays readable on a phone and follows the theme. SVG is kept for
// pure geometry, keyed to a legend written as real text.

// The frame every figure sits in. Charts name where their numbers come from.
function gdFigure(body, caption, source) {
  return `
    <figure class="lp-fig gd-fig">
      <div class="lp-fig-body">${body}</div>
      <figcaption>${caption}${source ? `<span class="gd-src">Source: ${source}</span>` : ""}</figcaption>
    </figure>`;
}

function gdFormat({ unit = "", prefix = "", format }) {
  return format || ((value) => `${prefix}${value.toLocaleString("en-US")}${unit}`);
}

// Is row i, or the row with this label, one of the highlighted ones?
function gdIsKey(highlight, label, i) {
  if (highlight === undefined || highlight === null) return false;
  const list = [].concat(highlight);
  return list.includes(i) || list.includes(label);
}

// Horizontal bars for comparing sizes: one row per thing, value at the tip.
// Rows are [label, value, note]. `highlight` (an index, a label, or a list
// of either) turns the chart into "this one against the rest". `track` draws
// each bar against a full-width track, for shares of a whole (set max: 100).
function gdBars(options) {
  const { rows, max, highlight, track = false, valueWidth } = options;
  const top = max || Math.max(...rows.map((row) => row[1]));
  const show = gdFormat(options);
  const emphasis = highlight !== undefined && highlight !== null;
  return `
    <ul class="gd-bars${track ? " has-track" : ""}${emphasis ? " has-emphasis" : ""}"${valueWidth ? ` style="--gd-val:${valueWidth}"` : ""}>
      ${rows
        .map(
          ([label, value, note], i) => `
      <li${gdIsKey(highlight, label, i) ? ' class="is-key"' : ""}>
        <span class="gd-bars-label">${label}${note ? `<small>${note}</small>` : ""}</span>
        <span class="gd-bars-plot"><span class="gd-bar-track"><span class="gd-bar" style="--v:${Math.max(0, Math.min(1, value / top)).toFixed(4)}"></span></span><span class="gd-bars-value">${show(value)}</span></span>
      </li>`,
        )
        .join("")}
    </ul>`;
}

// Two bars per row, for a like-for-like comparison of two groups.
// `series` names the two groups; rows are [label, first, second].
function gdPairs(options) {
  const { series, rows, max, valueWidth } = options;
  const top = max || Math.max(...rows.flatMap((row) => [row[1], row[2]]));
  const show = gdFormat(options);
  const bar = (value, which, name) =>
    `<span class="gd-bars-plot"><span class="gd-bar-track"><span class="gd-bar ${which}" style="--v:${Math.max(0, Math.min(1, value / top)).toFixed(4)}"></span></span><span class="gd-bars-value"><span class="lp-sr">${name}: </span>${show(value)}</span></span>`;
  return `
    <div class="gd-pairs"${valueWidth ? ` style="--gd-val:${valueWidth}"` : ""}>
      <p class="gd-legend" aria-hidden="true"><span><i class="gd-key is-a"></i>${series[0]}</span><span><i class="gd-key is-b"></i>${series[1]}</span></p>
      <ul class="gd-bars">
        ${rows
          .map(
            ([label, first, second]) => `
        <li>
          <span class="gd-bars-label">${label}</span>
          <span class="gd-pair">${bar(first, "is-a", series[0])}${bar(second, "is-b", series[1])}</span>
        </li>`,
          )
          .join("")}
      </ul>
    </div>`;
}

// Columns for a short run of periods. Points are [period, value]. With more
// than six, only the first, the last, and any highlighted column carry a
// printed value; the rest show theirs on hover or focus.
function gdTrend(options) {
  const { points, max, highlight } = options;
  const top = max || Math.max(...points.map((point) => point[1]));
  const show = gdFormat(options);
  const last = points.length - 1;
  return `
    <ol class="gd-trend" style="--n:${points.length}">
      ${points
        .map(([period, value], i) => {
          const key = gdIsKey(highlight, period, i);
          const printed = points.length <= 6 || i === 0 || i === last || key;
          return `
      <li class="${key ? "is-key" : ""}" tabindex="0" data-gd-tip="${period}: ${show(value)}">
        <span class="gd-trend-value${printed ? "" : " lp-sr"}">${show(value)}</span>
        <span class="gd-col" style="--v:${Math.max(0, Math.min(1, value / top)).toFixed(4)}"></span>
        <span class="gd-trend-x">${period}</span>
      </li>`;
        })
        .join("")}
    </ol>`;
}

// A row of headline numbers. Items are [figure, what it counts, note].
function gdStats(items) {
  return `
    <div class="gd-stats">
      ${items
        .map(
          ([figure, label, note]) => `
      <div class="gd-stat">
        <span class="gd-stat-n">${figure}</span>
        <span class="gd-stat-t">${label}</span>
        ${note ? `<p>${note}</p>` : ""}
      </div>`,
        )
        .join("")}
    </div>`;
}

// Boxes joined by arrows: how one thing becomes the next. Steps are
// [title, text, icon]. `key` is the index of the step that matters most.
function gdFlow(steps, key) {
  return `
    <ol class="gd-flow" style="--n:${steps.length}">
      ${steps
        .map(
          ([title, text, icon], i) => `
      <li${i === key ? ' class="is-key"' : ""}>${icon ? gdIcon(icon) : ""}<strong>${title}</strong>${text ? `<span>${text}</span>` : ""}</li>`,
        )
        .join("")}
    </ol>`;
}

// Who sends what to whom, in order. `actors` are [name, icon]. Each step is
// [from, to, text, kind], where from and to are actor indexes. A step whose
// from and to match is a note on that actor; from "all" is a note across the
// whole width. `kind` is "key" for the step that matters or "back" for a
// reply. On a phone the columns give way to a list that names both ends.
function gdSeq({ actors, steps }) {
  const name = (i) => actors[i][0];
  return `
    <div class="gd-seq" style="--n:${actors.length}">
      <div class="gd-seq-actors" aria-hidden="true">${actors.map(([label, icon]) => `<span><span>${icon ? gdIcon(icon) : ""}${label}</span></span>`).join("")}</div>
      <ol>
        ${steps
          .map(([from, to, text, kind]) => {
            const cls = kind ? ` is-${kind}` : "";
            if (from === "all") return `<li class="is-note${cls}"><span class="gd-seq-note" style="grid-column:1/-1">${text}</span></li>`;
            if (from === to) {
              return `<li class="is-note${cls}"><span class="gd-seq-who">${name(from)}</span><span class="gd-seq-note" style="grid-column:${from + 1}">${text}</span></li>`;
            }
            const lo = Math.min(from, to);
            const hi = Math.max(from, to);
            return `
        <li class="${from > to ? "is-rtl" : ""}${cls}">
          <span class="gd-seq-who">${name(from)} to ${name(to)}</span>
          <span class="gd-seq-msg" style="grid-column:${lo + 1}/${hi + 2};--span:${hi - lo + 1}"><span class="gd-seq-text"><span>${text}</span></span><span class="gd-seq-line" aria-hidden="true"></span></span>
        </li>`;
          })
          .join("")}
      </ol>
    </div>`;
}

// Dated events down a line. Items are [when, title, text, key].
function gdTimeline(items) {
  return `
    <ol class="gd-timeline">
      ${items
        .map(
          ([when, title, text, key]) => `
      <li${key ? ' class="is-key"' : ""}>
        <span class="gd-timeline-when">${when}</span>
        <div><strong>${title}</strong>${text ? `<p>${text}</p>` : ""}</div>
      </li>`,
        )
        .join("")}
    </ol>`;
}

// Two lists side by side: what it does and does not do, before and after.
// Each side is [title, items, kind]; kind "yes" ticks its items, "no"
// crosses them, and anything else leaves a plain dash.
function gdSplit(left, right) {
  const side = ([title, items, kind]) => `
      <div class="gd-split-side${kind ? ` is-${kind}` : ""}">
        <p class="gd-split-title">${title}</p>
        <ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>`;
  return `<div class="gd-split">${side(left)}${side(right)}</div>`;
}

// Stops along a scale that runs from one extreme to the other. Stops are
// [title, text]; `mark` is the index of the one to point at.
function gdSpectrum({ from, to, stops, mark }) {
  const last = Math.max(1, stops.length - 1);
  return `
    <div class="gd-spectrum" style="--n:${stops.length}">
      <p class="gd-spectrum-ends" aria-hidden="true"><span>${from}</span><span>${to}</span></p>
      <ol>
        ${stops
          .map(
            ([title, text], i) => `
        <li${i === mark ? ' class="is-key"' : ""} style="--s:${(0.16 + (0.84 * i) / last).toFixed(2)}">
          <strong>${title}</strong>
          <span>${text}</span>
        </li>`,
          )
          .join("")}
      </ol>
    </div>`;
}

// Bands stacked from the outside in, or from the top of a stack down.
// Items are [title, text, state]; state is "key" (the layer the figure is
// about), "soft" (covered), or "open" (exposed, drawn dashed).
function gdLayers(items) {
  return `
    <ol class="gd-layers">
      ${items
        .map(
          ([title, text, state]) => `
      <li${state ? ` class="is-${state}"` : ""}><strong>${title}</strong><span>${text}</span></li>`,
        )
        .join("")}
    </ol>`;
}

// Decision rules. Rows are [situation, choice, reason].
function gdIfThen(rows) {
  return `
    <dl class="gd-ifthen">
      ${rows
        .map(
          ([situation, choice, reason]) => `
      <div>
        <dt><span class="gd-ifthen-k">If</span>${situation}</dt>
        <dd><strong>${choice}</strong>${reason ? `<span>${reason}</span>` : ""}</dd>
      </div>`,
        )
        .join("")}
    </dl>`;
}

// Numbered steps with room for detail. Items are [title, text, meta], where
// meta is a short tag such as the time a step takes.
function gdSteps(items) {
  return `
    <ol class="gd-steps">
      ${items
        .map(
          ([title, text, meta]) => `
      <li>
        <p class="gd-steps-title"><strong>${title}</strong>${meta ? `<span class="gd-steps-meta">${meta}</span>` : ""}</p>
        ${text ? `<div class="gd-steps-text">${text}</div>` : ""}
      </li>`,
        )
        .join("")}
    </ol>`;
}

// A numbered pin for a drawing, matching the numbers in its legend.
function gdPin(n, x, y) {
  return `<g class="a-pin"><circle cx="${x}" cy="${y}" r="11"/><text x="${x}" y="${y + 4.6}">${n}</text></g>`;
}

// A drawing with a numbered legend beside it. `art` is SVG markup for the
// given viewBox, drawn with the a-* classes in guides.css and marked with
// gdPin(); `label` describes the drawing for people who cannot see it.
// Legend items are [title, text], in pin order.
function gdKeyed({ art, label, legend, viewBox = "0 0 320 240" }) {
  return `
    <div class="gd-keyed">
      <svg class="gd-art" viewBox="${viewBox}" role="img" aria-label="${label}">${art}</svg>
      <ol class="gd-keyed-legend">
        ${legend
          .map(
            ([title, text], i) => `
        <li>
          <span class="gd-n" aria-hidden="true">${i + 1}</span>
          <div><strong>${title}</strong>${text ? `<p>${text}</p>` : ""}</div>
        </li>`,
          )
          .join("")}
      </ol>
    </div>`;
}

// A short aside in the flow of the text. kind is "key" for the one point to
// take away (marked with a dot), "warn" for a mistake to avoid (marked with
// the alert icon), or "note" (unmarked).
function gdCallout(title, html, kind = "note") {
  const mark = kind === "warn" ? gdIcon("alert") : kind === "key" ? '<span class="gd-callout-dot" aria-hidden="true"></span>' : "";
  return `
    <aside class="gd-callout is-${kind}">
      <p class="gd-callout-title">${mark}${title}</p>
      ${html}
    </aside>`;
}

// A list the reader can work through.
function gdChecklist(items) {
  return `<ul class="lp-done gd-check">${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

// A table-cell mark: "yes" is filled, "part" half filled, "no" hollow. The
// word beside it carries the meaning, so it never depends on the shape.
function gdMark(kind, text) {
  return `<span class="gd-mark is-${kind}">${text}</span>`;
}

const gdMonths = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function gdReviewed(date) {
  const [year, month] = date.split("-").map(Number);
  return `${gdMonths[month - 1]} ${year}`;
}


// Lets a build script use the helpers: const kit = require("./figures.js").
if (typeof module !== "undefined") module.exports = { lpArrow, lpWithArrow, lpFigure, lpChain, lpNumerals, lpSequence, lpHeatmap, lpStatement, lpTerms, lpRings, lpQuad, lpTiers, lpTable, lpSafe, lpOpen, lpGlyphs, lpKitList, gdIcons, gdIcon, gdFigure, gdFormat, gdIsKey, gdBars, gdPairs, gdTrend, gdStats, gdFlow, gdSeq, gdTimeline, gdSplit, gdSpectrum, gdLayers, gdIfThen, gdSteps, gdPin, gdKeyed, gdCallout, gdChecklist, gdMark, gdMonths, gdReviewed };

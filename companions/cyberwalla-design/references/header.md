# The shared Cyberwalla header

Snapshot of `docs/header-handoff-prompt.md in the Cyberwalla site checkout` (main-site commit f15a8dc, 2026-10-04). It is written as a hand-off prompt for an agent working in another app's repo. The live site at https://cyberwalla.com and that file are the source of truth: if they are newer, follow them and refresh this copy.

One instruction in it is specific to hand-offs: "Do not commit, push or deploy." Follow the current session's instructions on that instead.

---

# Task: give this app the exact same header menu as cyberwalla.com

## 1. Goal

Cyberwalla is a family of separate sites. The main site is **https://cyberwalla.com** (a static, hash-routed single-page site). Other apps live on their own subdomains in their own repos, for example `https://localfirstapps.cyberwalla.com` and `https://articles.cyberwalla.com`.

You are working on **one of those other apps**. Replace its top title bar / header / navigation with a copy of the main site's header, so that a visitor moving between the sites sees the same bar in the same place, looking and behaving the same way.

**The live site is the source of truth for exact current parity.** Use this full reference offline and label it as a snapshot. Copy the bull and Inter from cyberwalla-frontend-design/kit/. Open https://cyberwalla.com next to your work and compare. If anything in this prompt disagrees with what you see there, trust the live site and tell me about the difference.

## 2. Scope

- Do: add the header exactly as specified below, as the first thing in `<body>`, and make the minimum changes the host page needs to accommodate it.
- Do not: add, remove, rename or reorder menu items; restyle the header "to fit the app"; add dependencies, a framework or a build step for it; or touch unrelated parts of the app.
- If the app already has its own header or toolbar, the Cyberwalla header **replaces its title bar**. Any app-specific controls (save, export, settings, ...) move into a toolbar inside the page, below the header, styled by the app. Never put app controls in the Cyberwalla header.
- Do not commit, push or deploy unless the current task authorizes it.

## 3. The menu: what it says and where each item goes

Left to right on desktop. **Every main-site link is an absolute URL**, because this app runs on a different origin. The main site uses `#/...` hash routes, which would just scroll this page if copied as-is. All links open in the same tab (no `target="_blank"`).

| # | Item | Label | Links to | Notes |
|---|------|-------|----------|-------|
| 1 | Logo + wordmark | Cyberwalla ("Cyber" in ink colour, "walla" in brand red) | `https://cyberwalla.com/` | Bull logo image, then the wordmark |
| 2 | Link | Home | `https://cyberwalla.com/` | |
| 3 | Dropdown | Vision | `https://cyberwalla.com/#/vision` | The label itself is a link. Opens a submenu on hover/focus (desktop) or via a caret button (mobile) |
| 3a | ↳ submenu | Overview | `https://cyberwalla.com/#/vision` | |
| 3b | ↳ submenu | Verified | `https://cyberwalla.com/#/verified` | |
| 3c | ↳ submenu | Privacy by Design | `https://cyberwalla.com/#/privacy-by-design` | |
| 4 | Link | Apps | `https://cyberwalla.com/#/apps` | |
| 5 | Link | Tools | `https://cyberwalla.com/#/tools` | |
| 6 | Link | Training | `https://cyberwalla.com/#/training` | |
| 7 | Link | Guides | `https://cyberwalla.com/#/guides` | |
| 8 | Link | Paths | `https://cyberwalla.com/#/paths` | |
| 9 | Link | Local First Apps | `https://localfirstapps.cyberwalla.com/` | A different subdomain |
| 10 | Link | Articles | `https://articles.cyberwalla.com/` | A different subdomain |
| 11 | Link | About | `https://cyberwalla.com/#/about` | |
| 12 | Icon button | (moon / sun icon, no text) | none: toggles light/dark theme | Far right, outside the nav |

**Highlighting the current site.** The highlighted item is the "you are here" marker (pale red pill, dark-red text). On the main site Home is highlighted on the home page. On this app, highlight the item that represents *this site*, if there is one:

- on `localfirstapps.cyberwalla.com`: give the **Local First Apps** link `class="active"` and `aria-current="page"`;
- on `articles.cyberwalla.com`: do the same to **Articles**;
- on any other app that has no item in the menu: highlight nothing (and do **not** highlight Home).

Do not highlight Vision/Apps/etc. just because this app is conceptually related to them.

## 4. How it should look and behave

**Desktop (viewport wider than 1080px)**
- One row. Logo + wordmark pinned left, the nav centred in the remaining space, the theme button pinned right. Content is aligned to a 76rem-wide centred column (the header's side padding is `max(1rem, (100vw - 76rem) / 2)`), with a 1rem minimum gutter.
- Sticky to the top of the viewport while scrolling, over a slightly translucent, blurred background, with a 1px bottom border.
- Nav items are bold 0.92rem text in a muted grey; hover and active turn the text dark red on a pale red rounded pill.
- "Vision" shows a small chevron after the label. Hovering it, or keyboard-focusing anything inside it, opens a white rounded dropdown with the three submenu items. The dropdown must stay open while the pointer travels from the label down into it (see the hover bridge in the CSS).
- Moon icon in light mode, sun icon in dark mode: the icon shows the theme you would switch *to*.

**Collapsed (viewport 1080px or narrower)**
- Nav is hidden; a bordered hamburger button appears. Tapping it shows the nav as a full-width vertical list under the logo row. The "Vision" row gets a bordered caret button on its right that expands/collapses the three submenu items inline (indented); tapping the "Vision" text itself still navigates.
- The breakpoint is **1080px**, not the usual 768/940. The menu needs about 1050px to sit on one line. Do not change it.
- Replicate these two mobile layout quirks, because they are how the main site looks today: (a) when the menu is closed, the hamburger sits between the logo and the theme button rather than hard right; (b) when the menu is open, the theme button drops onto its own row below the last link, left-aligned. This falls out of the DOM order (logo, hamburger, nav, theme button) plus `justify-content: space-between` and `flex-wrap`. Do not "fix" it by reordering.

**Theme**
- Light is the default. Dark is available through the toggle. The choice is stored in `localStorage` under the key `theme` with the value `light` or `dark`, and is applied to `<html data-theme="...">` by a tiny inline script in `<head>` **before first paint**, so there is no flash of the wrong theme.
- `localStorage` is per-origin, so each subdomain remembers its own choice (the preference does not follow the visitor from cyberwalla.com to a subdomain). That is a known limitation; do not try to solve it here.
- If the app already has its own theme mechanism, wire the header's toggle into it rather than creating a second one, but the end state must be the same: `data-theme` on `<html>`, `theme` key in `localStorage`, light by default, and **the whole app, not just the header, follows the toggle.** If the app has no dark theme at all, tell me, because that is a bigger job than this prompt covers; ship the header with working toggle and flag it.

## 5. Assets you need to copy (do not hotlink)

Copy these three files into the app's own static assets. Do not point at cyberwalla.com for them: cross-origin fonts need CORS headers that are not guaranteed, and you do not want this app's header to break when the other site is down. If you have no access to the Cyberwalla repo, download them from the public URLs; if you cannot, stop and ask me.

| File | Repo path (`Cyberwalla site checkout/`) | Public URL |
|------|------|------|
| Logo, 910×849 PNG, 561 KB | `assets\cyberwalla-bull.png` | https://cyberwalla.com/assets/cyberwalla-bull.png |
| Inter (latin) | `assets\fonts\inter-latin.woff2` | https://cyberwalla.com/assets/fonts/inter-latin.woff2 |
| Inter (latin-ext) | `assets\fonts\inter-latin-ext.woff2` | https://cyberwalla.com/assets/fonts/inter-latin-ext.woff2 |

The logo is shown at about 42px wide. You may downscale it to 96px wide (keep the aspect ratio) to save bandwidth; keep the PNG format and transparency. If the app already self-hosts the same Inter files, reuse them instead of adding duplicates.

The snippets below assume `/assets/cyberwalla-bull.png` and `/assets/fonts/*.woff2`. Change those paths to match the app's layout (and use relative paths if the app is served from a sub-path or from `file://`).

## 6. The code

Everything is namespaced (`cwh-` classes, `--cwh-` variables) and the header carries its own small reset, so it does not depend on, or get broken by, the host app's CSS. Use these blocks **verbatim**: the exact numbers are the point. Some of the look comes from layout interactions (for example the spacing of the three hamburger bars comes from `inline-grid` + `place-items`), so "approximately the same" will visibly drift.

### 6a. In `<head>`: theme before first paint, plus fonts

If the app already has a pre-paint theme script, merge instead of duplicating.

```html head
<script>
  (function () {
    var t = "light";
    try {
      var saved = localStorage.getItem("theme");
      if (saved === "dark" || saved === "light") t = saved;
    } catch (e) {}
    document.documentElement.setAttribute("data-theme", t);
  })();
</script>
<link rel="preload" href="/assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin />
<link rel="stylesheet" href="/cw-header.css" />
```

### 6b. The markup: first child of `<body>`

```html header
<header class="cwh" data-cwh>
  <a class="cwh-brand" href="https://cyberwalla.com/">
    <img
      class="cwh-brand-mark"
      src="/assets/cyberwalla-bull.png"
      width="48"
      height="45"
      alt="Cyberwalla geometric bull logo"
    />
    <span class="cwh-brand-name"><span class="cwh-brand-1">Cyber</span><span class="cwh-brand-2">walla</span></span>
  </a>
  <button class="cwh-menu-button" type="button" aria-label="Toggle menu">
    <span></span>
    <span></span>
    <span></span>
  </button>
  <nav class="cwh-nav" aria-label="Primary">
    <a href="https://cyberwalla.com/">Home</a>
    <div class="cwh-group">
      <a class="cwh-group-label" href="https://cyberwalla.com/#/vision" aria-haspopup="true" aria-expanded="false">Vision</a>
      <button class="cwh-group-toggle" type="button" aria-label="Toggle Vision submenu" aria-expanded="false"><span class="cwh-caret"></span></button>
      <div class="cwh-submenu" role="menu">
        <a href="https://cyberwalla.com/#/vision" role="menuitem">Overview</a>
        <a href="https://cyberwalla.com/#/verified" role="menuitem">Verified</a>
        <a href="https://cyberwalla.com/#/privacy-by-design" role="menuitem">Privacy by Design</a>
      </div>
    </div>
    <a href="https://cyberwalla.com/#/apps">Apps</a>
    <a href="https://cyberwalla.com/#/tools">Tools</a>
    <a href="https://cyberwalla.com/#/training">Training</a>
    <a href="https://cyberwalla.com/#/guides">Guides</a>
    <a href="https://cyberwalla.com/#/paths">Paths</a>
    <a href="https://localfirstapps.cyberwalla.com/">Local First Apps</a>
    <a href="https://articles.cyberwalla.com/">Articles</a>
    <a href="https://cyberwalla.com/#/about">About</a>
  </nav>
  <button class="cwh-theme-toggle" type="button" aria-pressed="false" aria-label="Switch to dark theme" title="Switch to dark theme">
    <svg class="cwh-theme-icon cwh-theme-icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
    <svg class="cwh-theme-icon cwh-theme-icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
  </button>
</header>
```

Apply the "current site" highlight from section 3 by adding `class="active" aria-current="page"` to the one matching link. Nothing else in the markup changes per app.

### 6c. The styles: `cw-header.css`

```css cw-header.css
/* Cyberwalla header: copy of the cyberwalla.com site header. Keep in sync with the
   main site; do not restyle per app. */

/* Inter, self-hosted (same two files and unicode ranges as the main site) */
@font-face {
  font-family: "Inter";
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
  src: url("/assets/fonts/inter-latin.woff2") format("woff2");
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA,
    U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193,
    U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: "Inter";
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
  src: url("/assets/fonts/inter-latin-ext.woff2") format("woff2");
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF,
    U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB,
    U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
}

/* Tokens, scoped to the header so they cannot collide with the host app's variables */
.cwh {
  --cwh-ink: #121722;
  --cwh-ink-2: #253044;
  --cwh-muted: #5e6b7d;
  --cwh-line: #dbe3ea;
  --cwh-panel: #ffffff;
  --cwh-teal: #0f766e;
  --cwh-teal-dark: #115e59;
  --cwh-logo-red: #c1121f;
  --cwh-logo-red-dark: #8a0d16;
  --cwh-header-bg: rgba(251, 252, 248, 0.9);
  --cwh-header-line: rgba(219, 227, 234, 0.82);
  --cwh-tint-hover: #fdeaea;
  --cwh-radius: 8px;
}

:root[data-theme="dark"] .cwh {
  --cwh-ink: #e8edf4;
  --cwh-ink-2: #c9d3e0;
  --cwh-muted: #9aa8ba;
  --cwh-line: #2a3446;
  --cwh-panel: #171e29;
  --cwh-teal: #2bb3a6;
  --cwh-teal-dark: #5fd0c5;
  --cwh-logo-red-dark: #ff8a92;
  --cwh-header-bg: rgba(15, 20, 28, 0.9);
  --cwh-header-line: rgba(42, 52, 70, 0.9);
  --cwh-tint-hover: #2a1a1d;
}

/* Scoped reset: the main site relies on these page-level defaults. Pseudo-elements are
   deliberately NOT given border-box, to match the main site. */
.cwh,
.cwh * {
  box-sizing: border-box;
}

.cwh a {
  color: inherit;
  text-decoration: none;
}

.cwh button {
  font: inherit;
}

/* Bar */
.cwh {
  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin: 0;
  border-bottom: 1px solid var(--cwh-header-line);
  background: var(--cwh-header-bg);
  padding: 0.8rem max(1rem, calc((100vw - 76rem) / 2));
  backdrop-filter: blur(14px);
  color: var(--cwh-ink);
  font-family:
    Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI",
    sans-serif;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.6;
  text-align: left;
}

/* Brand */
.cwh-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-weight: 800;
}

.cwh-brand-mark {
  display: block;
  width: 2.6rem;
  height: auto;
  max-width: none;
  flex: 0 0 auto;
  filter: drop-shadow(0 6px 14px rgba(193, 18, 31, 0.22));
  transition:
    filter 180ms ease,
    transform 180ms ease;
}

.cwh-brand:hover .cwh-brand-mark {
  filter: drop-shadow(0 9px 20px rgba(193, 18, 31, 0.34));
  transform: translateY(-1px);
}

.cwh-brand-name {
  font-size: 1.32rem;
  font-weight: 800;
  letter-spacing: -0.022em;
  line-height: 1;
}

.cwh-brand-1 {
  color: var(--cwh-ink);
}

.cwh-brand-2 {
  color: var(--cwh-logo-red);
}

/* Nav */
.cwh-nav {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.cwh-nav a {
  border-radius: var(--cwh-radius);
  color: var(--cwh-muted);
  font-size: 0.92rem;
  font-weight: 700;
  padding: 0.45rem 0.65rem;
  white-space: nowrap;
}

.cwh-nav a.active,
.cwh-nav a:hover {
  background: var(--cwh-tint-hover);
  color: var(--cwh-logo-red-dark);
}

.cwh-menu-button {
  display: none;
}

.cwh-group {
  position: relative;
  display: flex;
  align-items: center;
}

.cwh-group-label {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

.cwh-group-label::after {
  content: "";
  width: 0.42rem;
  height: 0.42rem;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: translateY(-2px) rotate(45deg);
  opacity: 0.7;
}

.cwh-group-toggle {
  display: none;
}

.cwh-submenu {
  position: absolute;
  top: calc(100% + 0.35rem);
  left: 0;
  min-width: 12rem;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.4rem;
  background: var(--cwh-panel);
  border: 1px solid var(--cwh-line);
  border-radius: var(--cwh-radius);
  box-shadow: 0 12px 30px rgba(10, 14, 21, 0.14);
  display: none;
  z-index: 60;
}

/* Invisible bridge over the 0.35rem gap between label and dropdown, so the pointer
   does not lose :hover (and close the menu) while moving down into it. */
.cwh-submenu::before {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: -0.45rem;
  height: 0.45rem;
}

.cwh-group:hover .cwh-submenu,
.cwh-group:focus-within .cwh-submenu {
  display: flex;
}

/* Theme toggle */
.cwh-theme-toggle {
  border: 1px solid var(--cwh-line);
  border-radius: var(--cwh-radius);
  background: var(--cwh-panel);
  color: var(--cwh-ink-2);
  cursor: pointer;
  display: inline-grid;
  flex: 0 0 auto;
  width: 2.4rem;
  height: 2.4rem;
  margin: 0;
  padding: 0;
  place-items: center;
}

.cwh-theme-toggle:hover {
  border-color: var(--cwh-teal);
  color: var(--cwh-teal-dark);
}

/* The icon shows the theme you would switch to: moon in light, sun in dark. */
.cwh-theme-icon {
  width: 1.15rem;
  height: 1.15rem;
}

.cwh-theme-icon-sun,
:root[data-theme="dark"] .cwh-theme-icon-moon {
  display: none;
}

:root[data-theme="dark"] .cwh-theme-icon-sun {
  display: block;
}

/* Collapsed layout. The nav needs about 1050px to sit on one line, so it collapses
   to the menu button at 1080px. Do not change this breakpoint. */
@media (max-width: 1080px) {
  .cwh {
    align-items: flex-start;
    flex-wrap: wrap;
  }

  .cwh-menu-button {
    display: inline-grid;
    width: 2.4rem;
    height: 2.4rem;
    margin: 0;
    padding: 1px 6px;
    place-items: center;
    border: 1px solid var(--cwh-line);
    border-radius: var(--cwh-radius);
    background: var(--cwh-panel);
    cursor: pointer;
  }

  .cwh-menu-button span {
    display: block;
    width: 1.05rem;
    height: 2px;
    background: var(--cwh-ink);
  }

  .cwh-nav {
    display: none;
    width: 100%;
    align-items: stretch;
    flex-direction: column;
  }

  .cwh-nav.open {
    display: flex;
  }

  .cwh-group {
    flex-wrap: wrap;
    justify-content: space-between;
  }

  .cwh-group-label {
    flex: 1;
  }

  .cwh-group-label::after {
    display: none;
  }

  .cwh-group-toggle {
    display: inline-grid;
    place-items: center;
    width: 2.4rem;
    height: 2.4rem;
    margin: 0;
    padding: 1px 6px;
    border: 1px solid var(--cwh-line);
    border-radius: var(--cwh-radius);
    background: var(--cwh-panel);
    cursor: pointer;
  }

  .cwh-group-toggle .cwh-caret {
    width: 0.5rem;
    height: 0.5rem;
    border-right: 2px solid var(--cwh-ink);
    border-bottom: 2px solid var(--cwh-ink);
    transform: translateY(-2px) rotate(45deg);
    transition: transform 0.15s ease;
  }

  .cwh-group.open .cwh-group-toggle .cwh-caret {
    transform: translateY(2px) rotate(-135deg);
  }

  .cwh-submenu {
    position: static;
    display: none;
    width: 100%;
    min-width: 0;
    border: none;
    box-shadow: none;
    padding: 0.15rem 0 0.15rem 0.9rem;
  }

  .cwh-submenu::before {
    display: none;
  }

  .cwh-group:hover .cwh-submenu,
  .cwh-group:focus-within .cwh-submenu {
    display: none;
  }

  .cwh-group.open .cwh-submenu {
    display: flex;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cwh *,
  .cwh *::before,
  .cwh *::after {
    transition-duration: 0.01ms !important;
  }
}
```

### 6d. The script: `cw-header.js`, loaded at the end of `<body>`

```js cw-header.js
// Cyberwalla header behaviour: collapsed-menu button, Vision submenu caret, theme toggle.
(function () {
  var header = document.querySelector("[data-cwh]");
  if (!header) return;

  var nav = header.querySelector(".cwh-nav");
  var menuButton = header.querySelector(".cwh-menu-button");
  var themeToggle = header.querySelector(".cwh-theme-toggle");
  var root = document.documentElement;

  menuButton.addEventListener("click", function () {
    nav.classList.toggle("open");
  });

  // Collapsed layout: the caret toggles the Vision submenu without navigating; the
  // label beside it still navigates to the overview page normally.
  header.querySelectorAll(".cwh-group-toggle").forEach(function (toggle) {
    toggle.addEventListener("click", function (event) {
      event.preventDefault();
      var group = toggle.closest(".cwh-group");
      var open = group.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      var label = group.querySelector(".cwh-group-label");
      if (label) label.setAttribute("aria-expanded", String(open));
    });
  });

  function syncThemeToggle() {
    var dark = root.getAttribute("data-theme") === "dark";
    // The icon (moon in light, sun in dark) is swapped by CSS off data-theme, so only
    // the accessible name and tooltip need updating here.
    var label = dark ? "Switch to light theme" : "Switch to dark theme";
    themeToggle.setAttribute("aria-pressed", String(dark));
    themeToggle.setAttribute("aria-label", label);
    themeToggle.title = label;
  }

  themeToggle.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {}
    syncThemeToggle();
    // If the host app needs to react to a theme change beyond CSS, hook in here.
  });

  syncThemeToggle();
})();
```

## 7. Integrating it into the host page

1. **First child of `<body>`.** `position: sticky` only works when the header is a direct child of a container that is taller than the viewport. If an ancestor has `overflow: hidden/auto` or the page is a fixed-height app shell (`height: 100vh` with internally scrolling panes), sticky will not behave. In that case keep the header as a normal block at the top and size the app area below it as `calc(100vh - header height)` or with a flex column (`header` flex-shrink 0, content `flex: 1; min-height: 0`), so you do not get a double scrollbar. Desktop header height is **65.4px**; when the collapsed menu is open it grows (about 551px with the Vision submenu closed), so prefer flex over a hard-coded height.
2. **Root font size must be 16px.** All sizes are in `rem`. If the host sets `html { font-size: 62.5% }` or similar, convert every `rem` in the header CSS to the equivalent px (×16) rather than changing the host.
3. **Delete, don't hide, the old header.** Remove the old markup, its CSS and its JS. Check for leftover rules that style bare `header`, `nav`, `a` or `button` elements at higher specificity or with `!important`, and for a body `padding-top` that was reserving space for an old fixed header.
4. **Stacking.** The header is `z-index: 50`. Anything of the host's that must overlay it (modals, toasts, drawers) needs a higher z-index. Any other sticky element pinned to `top: 0` will collide with the header; pin it at `top: 65.4px` (desktop) or make it non-sticky on the collapsed layout.
5. **Content column.** The header content aligns to a centred 76rem column on its own. Do not widen or narrow the header to match this app's content width. If the app's content column is a different width, that mismatch stays; tell me.
6. **Page background.** The bar is 90% opaque over the page, so the page background shows through. The main site's page background is `#fbfcf8` (light) and `#0f141c` (dark). If this app's background is very different, say so in your report; do not change the app's palette for this task.
7. **CSP.** If the app sends a Content-Security-Policy that forbids inline scripts, move the 6a theme script to an external file loaded synchronously (no `defer`/`async`) in `<head>` so it still runs before first paint.
8. **Page title / favicon / `theme-color`** are not part of this task.

## 8. Deliberate differences from the main site's current CSS

These are intentional and invisible; keep them, and do not "correct" the snippet back:

- The dropdown has a transparent hover bridge (`.cwh-submenu::before`). On the main site the 0.35rem gap between the "Vision" label and its dropdown breaks `:hover`, so a slow pointer closes the menu on the way down.
- The hamburger, and the submenu caret button, have `cursor: pointer`.
- The hamburger and caret buttons set `margin: 0; padding: 1px 6px` explicitly. That is the browser default the main site gets implicitly; spelling it out stops a host app's `button { padding: ... }` rule from changing them. Do not "tidy" it to `padding: 0`: the three hamburger bars are spread across the button's content box, so changing the padding moves the outer two bars.
- The current-site link also gets `aria-current="page"`.

## 9. Verify before you report back

Compare your result against https://cyberwalla.com in a real browser at each width below, in **both** themes (toggle with the moon/sun button):

| Viewport | Expect |
|---|---|
| 1440px | One row. Header 65.4px tall. Logo mark ≈ 41.6×38.8px. Nav links 14.72px bold. Theme button 38.4×38.4px. |
| 1081px | Still one row, nothing wrapped or clipped (the tightest width). |
| 1080px | Collapsed: hamburger visible, nav hidden. |
| 390px | Closed: logo left, hamburger, theme button right. Open (tap hamburger): full-width list, Vision row with a caret button, theme button on its own row below. |

Then check:

- [ ] All 12 items are present, in the order and with the labels in section 3; none renamed or reordered.
- [ ] Click every link; each lands on the URL in section 3 (main-site items land on the main site, **not** on a hash on this page).
- [ ] The correct item (or none) is highlighted for this app, per section 3. Home is **not** highlighted.
- [ ] Desktop: hover "Vision", then move the pointer *slowly* straight down into "Overview". The dropdown stays open. Keyboard: Tab to "Vision": dropdown opens; the items are reachable by Tab.
- [ ] Collapsed: hamburger opens/closes the nav; the caret opens/closes the Vision submenu (chevron flips); tapping the word "Vision" navigates and does not just toggle.
- [ ] Theme toggle: switches the header **and the whole app**; icon swaps; survives a reload without a flash of the other theme; `localStorage.theme` is `"light"` or `"dark"`. With nothing stored, the page loads light.
- [ ] Both Inter files and the logo load from this app's own origin (Network tab: no requests to cyberwalla.com for assets). No console errors. No horizontal scrollbar at 390px.
- [ ] The header looks right when this app's own CSS loads *after* the header's. Nothing in the app's CSS changes the header's size, colour or spacing.
- [ ] Zoom to 200%: the layout collapses to the hamburger form cleanly.

## 10. What to send back

1. The list of files you added or changed.
2. Anything in the host app that forced a deviation from section 6, with the reason.
3. Anything on the live site that differed from this prompt.
4. Anything you could not verify.

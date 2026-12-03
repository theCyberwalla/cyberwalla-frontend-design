---
name: cyberwalla-frontend-design
description: Design and build a new web page or web UI for Amir with Cyberwalla branding and themes built in - the bull logo and wordmark, the paper-and-red palette in light and dark with a saved toggle, self-hosted Inter, zero third-party requests - plus Gemini's method for strong layout, type and copy. Use when creating or redesigning any page, landing page, showcase, index, intranet page, internal tool or app screen for Cyberwalla, the intranet (thinkeresting.io) or one of his products, and when a page needs "our branding" or "our theme". Read cyberwalla-design first for his taste rules; use cyberwalla-formatmenu or cyberwalla-formatpage when the page is a menu or a document.
license: Apache-2.0 (see LICENSE.txt and NOTICE.md)
metadata:
  adapted-from: gemini-frontend-design 1.0.0 (Google Gemini, Apache-2.0)
  version: "1.0.0"
---

# Cyberwalla frontend design

Gemini's frontend-design method with the decisions already made for Cyberwalla. Gemini asks you to commit to a visual direction. Here the direction is fixed: the brand. What you still design for each page is **proportion, type scale, layout rhythm and copy**. That is where pages succeed or fail with Amir.

Order of authority when rules disagree:

1. The repo's own `DESIGN.md`, if it has one.
2. `cyberwalla-design`: his taste rules and rejections. Read it before this skill.
3. `cyberwalla-formatmenu` / `cyberwalla-formatpage`, when the page is a menu or a document.
4. This skill.

Install all six skills together. The five companions are siblings after installation. From a checkout, read their SKILL.md files under companions/. Use their bundled kits offline; refresh only when maintaining the kits.

## 0. Start from the kit

`kit/` is the brand, ready to copy:

| File | What it is |
|---|---|
| `brand.css` | Inter `@font-face`, every colour token in light and dark, the type scale, motion, and the shared bar, wordmark, buttons, theme button and state dots |
| `theme-init.js` | Sets `data-theme` on `<html>` before first paint from `localStorage.theme`; light when nothing is stored |
| `theme-toggle.js` | Wires `[data-theme-toggle]` buttons, saves the choice and fires a `themechange` event for charts |
| `fonts/` | Inter, latin and latin-ext, variable weight |
| `img/` | `cyberwalla-bull.png` (96 px wide, transparent) and `favicon-32.png` |
| `starter.html` + `starter.css` | A working page that uses all of the above. Copy it as the skeleton |

Steps:

1. Copy `kit/` (minus `starter.*` once you have your own page) into the project's assets folder. Never link to the skill folder or to cyberwalla.com for assets.
2. In `<head>`, in this order: `theme-init.js` (synchronous), favicon, `brand.css`, then the page's own CSS, then `theme-toggle.js` with `defer`.
3. Write page CSS against the tokens (`--paper`, `--panel`, `--line`, `--ink`, `--ink-2`, `--muted`, `--accent`, `--text-*`, `--radius*`). Never a raw hex in page CSS, because then dark mode breaks.
4. A menu or document page: load the formatting kit's `paths.css` / `guides.css` after `brand.css`. The token names match, so it needs no `tokens.css`.

On **cyberwalla.com** itself, `styles.css` and the shared header already carry the brand: do not load `brand.css` there.

## 1. Brand and direction

-   **Palette ("paper and rail").** Warm paper `#fbfcf8` is the page; white panels with a `#dbe3ea` hairline sit on it; ink `#121722` / `#253044` / `#5e6b7d`. Apps add a charcoal rail `#111722` for navigation. Dark: paper `#0f141c`, panel `#171e29`, ink `#e8edf4`. This is a chosen brand, not the beige reflex Gemini warns about; do not "explore beyond" it.
-   **One accent: logo red** `#c1121f` (dark `#ef5a5f`). It marks the primary action, the current item, focus, and the one filled shape in a glyph. No second hue for decoration, series or sections. Teal is retired. No gradients.
-   **Logo and wordmark.** The bull image, then the wordmark: "Cyber" in ink, "walla" in red (`.cw-wordmark` + `.cw-wordmark-red`). A product page adds its name after a hairline (`.cw-product`). The bar's wordmark is the strongest thing in it. Alt text is empty when the wordmark sits beside the logo.
-   **Which header:**
    - A page on `*.cyberwalla.com` carries an exact copy of the site header (see `cyberwalla-design/references/header.md`). Do not use `.cw-bar` there.
    - The intranet, internal tools and standalone products use `.cw-bar`: logo + wordmark left, a few text links, the theme button right, all on one line.
    - Apps with many views use the charcoal rail for navigation and keep the brand in it.
-   **Themes.** Light is the default. Both themes ship, the toggle is visible on every page, and it changes the whole page, charts included (listen for `themechange`). Never a dark-only page.
-   **Where the design effort goes.** Proportion and scale (a confident `h1`), a type-led layout, generous paper, hairlines, and short, exact copy. His benchmark question is "what would a 1% site look like?"

## 2. Type

-   **Inter only**, self-hosted from the kit. No second family, no Google Fonts, no `preconnect`. Code samples may use the system monospace stack.
-   **Three body sizes**: `--text-heading`, `--text-body`, `--text-sm`. The `h1` (`--text-display`) and the wordmark sit outside that limit. Differentiate `h3`, labels and buttons by weight and colour, not new sizes. Allow a fourth, compact step only in a dense data table.
-   Nothing under 13 px above the fold. Body paragraphs and lists stay at one size; there is no oversized lead paragraph followed by smaller ones (a lede in `--muted` at body size is fine). Body text measure is at most 65ch.
-   **Sentence case** for everything: headings, buttons, labels, table headers. No ALL CAPS and no letter-spaced captions. Tighten display tracking (`-0.02em` to `-0.04em`).
-   **Tabular figures only where numbers form a column** (`.cw-num`, `td.num`). Setting `tabular-nums` on the body widens Inter's hyphens: "sample-vulns.csv" renders as "sample - vulns.csv".

## 3. The opening screen

-   **No hero for working pages.** Indexes, directories, showcases, dashboards, tools, docs and intranet pages open straight into content: `h1`, one or two lines of lede, then the content. No banner, no stats strip, no image.
-   **Landing pages** (a product, the mission) earn a type-led hero:
    - A big `h1` across the content width, not trapped in half of a 50/50 split.
    - At most 25 words of supporting copy and one primary action. A second, plain button only when there are two real paths.
    - No KPI strip under it, no stock photo, no gradient, no "roadmap" row.
-   **Lead with the goal.** Cyberwalla copy leads with digital and data sovereignty for people (privacy, owning your data), said through everyday things: photos, notes, records. The apps and "local-first" come second, as the how.
-   **Sustain it.** The second screen keeps the same restraint and rhythm all the way to the footer. Do not fall into a three-column card grid after screen one.

## 4. Imagery and motion

-   **No photos, no generated images, no external image URLs.** Visuals are drawn:
    - Inline SVG line glyphs, one stroke weight, with exactly one red filled shape per glyph. Reuse `lpGlyphs` from `cyberwalla-formatmenu/kit/rows.js` first.
    - Or real screenshots of the product, saved in the project.
-   **Icons** come from an SVG sprite or inline SVG. No arrow, tick or cross characters standing in for icons, and no emoji.
-   **Motion** is brief and functional: 140 to 240 ms, `var(--ease-out)`, on `transform`, `opacity` or colours only. Never `transition: all`. No idle loops and no scroll-jacking on working pages. `brand.css` already honours `prefers-reduced-motion`.
-   **Depth is flat.** Tone and hairlines separate things; a soft shadow (`--shadow-overlay`) is only for dialogs, menus and toasts. No panel inside a panel.

## 5. Patterns to avoid

-   **No eyebrows, chips, badges or pills** above headings, on images or in rows. Metadata goes in plain type (a facts list, a muted line). Group with area headings instead of per-item category labels.
-   **No card grids** for lists of things: use rows (`cyberwalla-formatmenu`). No nested cards.
-   **Buttons:**
    - One red primary per view; destructive is a black fill (`.is-danger`); every other button is a white button with a hairline.
    - Paired buttons match in height, radius and weight.
    - Targets are 44 px on touch.
    - Choosing a mode or filter uses tabs, a segmented control, radios or `<select>`, not a wall of buttons.
-   **States are a dot or icon plus words** (`.cw-state.is-ok`). No tinted banners and no coloured stripe down a card. Only a destructive warning gets a tinted background (`--accent-soft`).
-   **No decorative numbering** (`01`, `02`, Roman numerals) unless the steps really are a sequence. No fake "live" dots or "scroll" cues.
-   **Copy:**
    - Direct and specific.
    - No "seamless", "elevate", "reimagined" or stacked adjectives.
    - No marketing tone in guides.
    - No em dashes or spaced en dashes in copy you write; leave his own text as he wrote it.
-   **No inline `style` attributes and nothing from another origin**: fonts, scripts, images, analytics, `@import`, CDN libraries. Vendor any library into the project. Most of his apps run a strict CSP and carry the "Verified: zero egress" badge (see `cyberwalla-app`).

## 6. Before calling it done

1.  **Audit the code and copy:**
    -   [ ] Kit copied into the project; `theme-init.js` first in `<head>`; no hex colours in page CSS
    -   [ ] The right header for where it lives (site header on cyberwalla.com, `.cw-bar` elsewhere), logo and wordmark present
    -   [ ] Light by default; toggle visible, persists as `theme`, changes the whole page; no flash on reload
    -   [ ] One accent; paired controls match; states are dot plus words
    -   [ ] Working pages open into content; any hero is type-led, with at most 25 words and one primary action
    -   [ ] Inter only; three body sizes; sentence case; nothing under 13 px above the fold; tabular figures only in columns
    -   [ ] No eyebrows, chips, badges, card grids, gradients, stock imagery, emoji or decorative numbering
    -   [ ] No em dashes in written copy; no `transition: all`; reduced motion honoured
    -   [ ] No inline styles; zero requests to another origin
2.  **Look at it rendered.** Use `visual-check` at 1440 and 390 in light and dark, and scroll past the first screen. Check that:
    - the report shows no console errors, no `thirdParty` requests and no `overflowX`;
    - the bar stays on one line;
    - no text is clipped and nothing collides;
    - the second screen holds the same quality as the first.

    Fix everything in one focused pass, then show Amir before and after screenshots.

## Attribution

Adapted from `gemini-frontend-design` by Google (github.com/google-gemini/demolab, `skills/gemini-frontend-design`), licensed under Apache 2.0. See `NOTICE.md` for what changed.

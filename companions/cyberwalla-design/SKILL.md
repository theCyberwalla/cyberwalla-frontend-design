---
name: cyberwalla-design
description: Amir's house design rules for every web UI he owns (Cyberwalla site and apps, Career Manager, Countries of the World, intranet pages, internal tools, HTML docs). Use before designing, restyling, auditing or polishing any page, component, button, colour, layout, header or theme for him, and whenever he says something looks ugly, busy, unpolished, inconsistent or "created by AI". Also use when adding the shared Cyberwalla header or a light/dark toggle. Read it before any other design skill (Impeccable, Taste, frontend-design): it says what he has already rejected.
---

# Cyberwalla design

These rules come from what Amir approved and rejected across several projects. He has rejected work that passed two accessibility and design audits, so audit scores do not predict his approval. What does: a surface system that looks planned, and restraint.

If the repo has its own `DESIGN.md`, read it first and treat it as the authority for that app. This skill covers what is common to all of them.

## How he judges a screen

1. **Colour consistency first.** Mixed surface tints (white chrome around a warm off-white page) read to him as unplanned. His words for it: "ugly", "not well-organized or well-thought-out".
2. **Visible organization.** One most-important thing, then a path to go deeper. A page with seven equal sections is "too busy".
3. **Symmetry and sizing of controls.** Paired buttons that differ in size, weight or shape get called out ("no symmetry between them").
4. **Does it look templated?** "Looks like it was created by AI" is a rejection. Card grids, stock-image heroes, roadmap strips and gradient accents trigger it.

## Design top-down, in this order

Decide each level before touching the next. Most of his rejections trace to components that were fine sitting on a surface system nobody chose.

1. **Surfaces.** The site's warm paper `#fbfcf8` is the page, white panels with a hairline sit on it (as cards do on cyberwalla.com), and the app's navigation is a charcoal rail `#111722`. There is no white sheet inset in a frame and no rounded pane: he rejected the blue-grey frame and the big rounded sheet on 2026-10-24 ("the white and yellow clash", "the rounded look of the pane"). Chrome recedes; the rail is dark so the paper reads as the page.
2. **One accent.** Apps and the site both use the logo red `#c1121f` (dark theme `#ef5a5f`). Teal is retired for apps (decided 2026-10-24; he disliked "the bluish and green combo"). Buttons: the one primary action on a view is a red fill; destructive actions are a black fill (the inverse surface), so red never means two things on one screen; everything else is a white button with a hairline border. No second accent hue for series or states.
3. **Type.** Inter, self-hosted. Hierarchy from weight and a short size scale. Sentence case labels; no uppercase, no letter-spaced captions. Tabular numerals for figures in columns.
4. **Layout.** One primary action per view. Cut before adding. Content responds to its container.
5. **Components**, last.

## Rules that hold everywhere

- **Light is the default theme.** Ship light and dark with a visible toggle. Store the choice in `localStorage` key `theme` (`light` | `dark`), set `data-theme` on `<html>` from a script in `<head>` before first paint, and use light when nothing is stored. Under a strict CSP that script is an external file loaded synchronously, not inline. The toggle must change the whole page, not only the header.
- **States are a dot or icon plus words.** No tinted banners, no coloured stripe down the side of a card. Only a destructive warning gets a tinted background.
- **Flat.** Depth comes from tone (frame, sheet, well) and hairlines. A soft offset shadow means "this floats" and is for dialogs, menus and toasts only. No panel inside a panel.
- **Icons are drawn**, one stroke weight, from an SVG sprite. No arrow, tick or cross characters standing in for icons, and no emoji.
- **Buttons in a group match**: same height, radius and weight; primary is the accent fill, the rest are neutral. 44px targets on touch.
- **No inline styles and nothing from another origin.** Most of these apps run a strict CSP and carry the zero-egress badge (see the `cyberwalla-app` skill).
- **Check 390px and 1440px, both themes**, before showing anything. Use the `visual-check` skill.

Reference palette ("paper and rail", the option he chose from three rendered mockups on 2026-10-24): paper `#fbfcf8`, panel `#ffffff`, well `#f4f5f0`, track `#eaece6`, hairline `#dbe3ea`, field edge `#6f7c8c`, ink `#121722` / `#253044` / `#5e6b7d`, rail `#111722` with text `#c9d3e0`, white for the current item and `#ff6b6b` on its icon; accent `#c1121f`, hover `#8a0d16`, tint `#fdeaea`. Dark: paper `#0f141c`, panel `#171e29`, ink `#e8edf4`, accent `#ef5a5f`, rail `#0b0f15`. Radii: 8px panels, 6px controls, 10px dialogs. The full token set, component specs and a hand-off prompt for restyling an older app are in `theCyberwalla/new-app-evaluations` (`starter-kit/app/css/app.css`, `design/tokens.md`, `design/restyle-handoff-prompt.md`). Career Manager's blue-grey and teal system is the previous standard and is to be migrated, not copied.

## The shared Cyberwalla header

Sites and apps on `*.cyberwalla.com` carry an exact copy of the main site's header. Read `references/header.md` before adding or touching it. The short version:

- Copy it verbatim (`cwh-` classes, `--cwh-` tokens, 1080px breakpoint). Do not restyle, reorder or rename items, and never put app controls in it.
- The live site is the source for exact current parity. Use the bundled reference snapshot offline and call it a snapshot if comparisons are unavailable.
- Its layout and markup are the site's. Its colours may be pointed at the host app's tokens through the `--cwh-` variables so the bar belongs to the app's frame (Career Manager does this). The red of the logo and wordmark stays.
- Standalone apps inside the monorepo (`applications/<name>/`) need a Home link back to the site.

## Copy and landing pages

- Lead with the goal, not the products: **digital and data sovereignty for people**, meaning privacy and owning your own data, said through everyday things (photos, notes, records). Local-first and the apps come second, as the how.
- No app grid on the home page. Learning paths are the one catalogue block that stays there.
- Short copy, type-led layout, one accent. His benchmark question is "what would a 1% site look like?"
- Guides and articles must help the reader and must not read as marketing.

## How to work with him on design

- At a real fork in visual direction, show two or three options with rendered previews and a recommendation, then build the chosen one without further check-ins. Do not ask about details that have a sensible default.
- Finish with before and after screenshots.
- When he says discard, revert the working tree straight away and confirm what the preview server is showing.
- Do not run a design skill's launcher or installer that downloads a binary without asking. Impeccable's `scripts/impeccable` does this; read its reference files by hand instead. The Taste skill targets React and Tailwind landing pages and does not fit these apps.

## Before you call it done

- [ ] One neutral family; content is the brightest surface; chrome recedes
- [ ] One accent; states are dots or icons with words
- [ ] Paired controls match in size and weight
- [ ] Light by default; toggle persists and changes the whole page; no flash on reload
- [ ] 390px and 1440px in both themes, no horizontal scroll
- [ ] No inline styles, no third-party requests
- [ ] The repo's own design test passes, if it has one (`npm test`)

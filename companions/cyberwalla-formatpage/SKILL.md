---
name: cyberwalla-formatpage
description: Format a Cyberwalla document page - the leaf page a reader ends on, laid out like a guide, learning path, training module, article or the Vision page (header facts, main figure, section rail, short version). Use when building or converting any long-form page for a Cyberwalla property, when merging several pages into one, or when Amir says a page should follow the guides format. Takes a mode - layout, writing (default) or accuracy. For the index that links to these pages, use cyberwalla-formatmenu.
---

# Cyberwalla document page

A document page is where a reader ends up: one subject, read top to bottom, with a rail to move around it. Every guide, learning path, training module and article on Cyberwalla uses this one layout, and so does the Vision page.

`kit/example-page.html` is a complete working page. Open it before writing markup, and copy its structure.

## Mode

Take the mode from the request; when none is given, use **writing**.

| Mode | What it covers |
|---|---|
| `layout` | Structure and components only. The words stay as they are. |
| `writing` | Layout, plus the text rewritten to the house voice in `references/writing.md`. |
| `accuracy` | Writing, plus every claim checked as `references/writing.md` sets out under "Accuracy mode". |

Say which mode you used when you report back.

## Anatomy

Inside `<article class="lp lp-doc gd">`, in order:

1. **Head** `header.lp-head`
   - `nav.lp-crumb`: a link to the menu page, a slash, then the category.
   - `h1`: the title. The stylesheet caps it near 20 characters a line, so keep it short.
   - `p.lp-lede`: one or two sentences on what the page covers and why it matters.
   - `dl.lp-facts`: exactly three facts as `div > dt + dd`. Guides use *Who it is for*, *Reading time*, *Last reviewed*. Paths use *Who it is for*, *Suggested pace*, *You finish with*. Pick three that a reader would want before starting.
2. **Main figure**, one `figure.lp-fig`, showing the single idea the page is about. Leave it out if no figure would carry information.
3. **Body** `div.lp-body`, holding:
   - **Rail** `nav.lp-rail`: "On this page", then one link per section, in order. Use a shorter label than the heading when the heading is long.
   - **Main** `div.lp-main`, holding the sections.
4. **Sections**, each `section.lp-prose` with an `id` and `tabindex="-1"`:
   - **The short version** first: `ul.lp-done.gd-takeaways` of four to six full sentences that stand on their own.
   - **Content sections** add class `gd-sec` and open with an `h2`. Inside them use `h3`, paragraphs, lists, and the components in `references/components.md`.
   - **Sources**, when the page makes factual claims: a line saying when they were checked, then `ol.gd-sources`.
   - **On this site**: `div.lp-kit` listing related apps, guides and paths, one sentence each.
5. **Next** `nav.lp-next`: one large link to the next page, and one text link back to the menu page.

Aim for five to ten content sections. Fewer than four and the rail is not earning its place; more than twelve and the page is two pages.

## Components

Figures, tables, callouts and lists come from the helpers in `kit/figures.js`. `references/components.md` says which to use for what, with the data each takes. Read it before choosing a figure. Do not invent a component while one of these fits, and do not write figure markup by hand when a helper produces it.

## Steps

1. **Find the target**, because the wiring differs:
   - *The Cyberwalla site, hash-routed* (`#/name`): styles and helpers are already loaded. Rail links carry `data-lp-jump="<section id>"`, and the page function ends by calling `lpWatchSections()`. Prefix section ids so they cannot collide (`gd-`, `vn-`). To open at a section from elsewhere, route `#/name/<section>` and scroll there with `behavior: "instant"`, because the site sets smooth scrolling. `visionPage` in `app.js` is the model for a one-off page, `guides.js` for a collection whose text loads on demand.
   - *The Cyberwalla site, static file* (`articles/<name>/index.html`): link `styles.css`, `paths.css`, `guides.css`; rail links are plain `#anchors`; load the shared article script. Do not load `kit/tokens.css`.
   - *Another property*: copy `kit/tokens.css`, `kit/paths.css`, `kit/guides.css`, `kit/fonts/` and `kit/rail-static.js` into it, load the styles in that order, and use plain `#anchors`. If the property has its own tokens, map the names in `tokens.css` onto them. Keep red as the default. The legacy teal is-app class is only for projects that deliberately retain that older palette.
2. **Use the bundled kit offline.** Maintainers can run node <cyberwalla-formatpage>/scripts/sync-kit.mjs <path-to-site-checkout> to refresh both kits together.
3. **Inventory the source.** List every point, table, figure and link the source material contains. When merging pages, note what is said more than once. Done when nothing in the source is unaccounted for.
4. **Outline before writing**: title, lede, three facts, the main figure, and the section list with rail labels. Each section makes one point, and the sections read in order as one argument.
5. **Write or convert**, in the chosen mode. Say each thing once, in the section where it belongs. When converting, anything from the source that does not appear on the new page is named as dropped.
6. **Retire what the page replaces.** Old addresses redirect to the new page, or to the matching section. Links, menus, footers and the sitemap point at the new address. Styles, scripts and helpers that only the old pages used are deleted. Cached file versions (`?v=`) are bumped.
7. **Check it** at 390px and 1440px in light and dark: no sideways scroll, no console errors, no request to another origin, every rail link lands on its section, and the old addresses arrive where they should. Show Amir before and after screenshots when converting.

## Before calling it done

- [ ] One `h1`, a lede, exactly three facts
- [ ] The short version comes first and makes sense on its own
- [ ] Every section has an id, a rail entry and an `h2` that states its point
- [ ] Every figure has a caption, and every chart names its source
- [ ] One accent; states are an icon or dot with words; no tinted banners
- [ ] Sentence case; no uppercase, no letter-spaced labels, no emoji
- [ ] Light by default, with the property's visible theme toggle changing the whole page
- [ ] No inline styles beyond the custom properties the helpers set, nothing loaded from another origin
- [ ] The mode used is stated, and in accuracy mode so is anything that could not be verified

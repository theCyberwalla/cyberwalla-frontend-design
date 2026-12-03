---
name: cyberwalla-formatmenu
description: Format a Cyberwalla menu page - the index that lists items as rows and links to their pages, as Guides, Paths, Training, Products, Tools and Articles do. Use when building a new index, listing or catalogue page for any Cyberwalla property, when converting a card grid or link list into the row format, or when Amir says a listing should look like the guides or paths page. For the page a row leads to, use cyberwalla-formatpage.
---

# Cyberwalla menu page

A menu page lists things and sends the reader to one of them. It is a list of **rows**, never a grid of cards: Amir rejected card grids as templated. Type and hairlines carry the layout, and one accent marks one element per row.

`kit/example-menu.html` is a complete working page. Open it before writing markup, and copy its structure.

## Anatomy

In order, inside `<main class="lp">` (or `<div class="lp">`):

1. **Head** `header.lp-head`: one `h1` naming the collection, then one `p.lp-lede` of one or two sentences saying what the items are and what a reader gets from them.
2. **Filters** `nav.lp-tabs`, optional: a single row of text links, the current one marked `aria-current="true"`. Only when there is something to filter.
3. **Index** `section.lp-index` with an `aria-label`: one `article.lp-row` per item.
4. **Second group**, optional: `header.lp-sub` (an `h2` and one line) followed by another `section.lp-index`.
5. **Closing note** `section.lp-how`, optional: an `h2` and a `dl.lp-how-list` of three terms explaining how the items work. The Paths page has one.

No hero image, no buttons, no badges or pills, no counts, no "featured" item.

## A row

```html
<article class="lp-row">
  <div class="lp-glyph"><!-- svg from kit/rows.js --></div>
  <div class="lp-row-main">
    <p class="lp-row-for">Security</p>
    <h2><a href="...">Choosing a Password Manager</a></h2>
    <p class="lp-row-desc">One sentence on what it covers.</p>
  </div>
  <ul class="lp-row-stages lp-row-facts">
    <li><span class="lp-row-fact-k">Length</span><span>35 min read</span></li>
    <li><span class="lp-row-fact-k">Reviewed</span><span>October 2026</span></li>
    <li><span class="lp-row-fact-k">For</span><span>Who it is for</span></li>
  </ul>
  <span class="lp-arrow" aria-hidden="true">&rarr;</span>
</article>
```

- **Glyph.** A small line drawing from `lpGlyphs` in `kit/rows.js`. Reuse one that fits before drawing another. A new glyph uses `viewBox="0 0 96 72"`, `aria-hidden="true"`, and only the classes `g-line`, `g-dash` and `g-fill`, with exactly one `g-fill` shape: that is the row's one spot of accent.
- **Eyebrow** `p.lp-row-for`: the category or the audience, a few words, sentence case.
- **Title.** The link goes on the title only. The stylesheet stretches it over the whole row.
- **Description.** One sentence. If it needs two, the item is two items or the sentence is doing a fact's job.
- **Right column**, one of two forms, the same form on every row of the page:
  - **Facts** `ul.lp-row-stages.lp-row-facts`: up to three label and value pairs. Every row uses the same labels in the same order, and a row leaves a fact out when it has no value.
  - **Stages** `ol.lp-row-stages`: the item's own steps as a short numbered list, when the item is a sequence (a learning path).
- **Arrow** `span.lp-arrow`.

Two variations exist on the site: a row with two destinations (`article.lp-row.is-static`, no title link, a `p.lp-row-actions` holding two `a.lp-link-text` links in place of the arrow, as on Tools), and the brief index for a home page (`section.lp-index.is-brief`, titles as `h3`, no right column).

## Steps

1. **Find the target.** Say which of these it is, because the wiring differs:
   - *The Cyberwalla site, hash-routed* (a page drawn by JavaScript at `#/name`): the styles are already loaded. Write a row function and a page function beside the existing ones (`guidesPage` in `guides.js`, `appRow` in `app.js`), keep the items in a data array, and add the route. Follow the repo's branch and pull-request workflow.
   - *The Cyberwalla site, static file* (`articles/index.html`): link `styles.css`, `paths.css` and the shared header; do not load `kit/tokens.css`.
   - *Another property*: copy `kit/tokens.css`, `kit/paths.css` and `kit/fonts/` into it and load them in that order. If the property has its own tokens, map the names in `tokens.css` onto them. Keep red as the default. The legacy teal is-app class is only for projects that deliberately retain that older palette.
2. **Use the bundled kit offline.** Maintainers can run node <cyberwalla-formatpage>/scripts/sync-kit.mjs <path-to-site-checkout> to refresh both kits together.
3. **List every item** with its title, destination, eyebrow, one-sentence description and facts. Choose the fact labels once for the whole page. Done when every item has all of these, or the gap has been raised with Amir.
4. **Build the page**, or convert it. When converting, every item and every link on the old page appears on the new one or is named as dropped; images, badges, pills and per-card buttons go; styles and helpers that only the old layout used are deleted.
5. **Update what points here**: the menu entry, the footer, the sitemap, and the breadcrumb of each page the rows lead to.
6. **Check it** at 390px and 1440px in light and dark: no sideways scroll, no console errors, no request to another origin. Show Amir before and after screenshots when converting.

## Before calling it done

- [ ] Rows, not cards; one `h1`; lede of one or two sentences
- [ ] Every row has the same right-column form and the same fact labels
- [ ] One accent shape per glyph, and no other colour on the page
- [ ] Sentence case everywhere; no uppercase, no letter-spaced labels, no emoji
- [ ] Light by default, with the property's visible theme toggle changing the whole page
- [ ] No inline styles, nothing loaded from another origin

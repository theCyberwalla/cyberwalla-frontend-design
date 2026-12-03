# Components

Every helper is in `kit/figures.js` and returns an HTML string. In Node: `const kit = require("./kit/figures.js")`. On the Cyberwalla site they are globals from `paths.js` (`lp…`) and `guides.js` (`gd…`).

Two rules hold for all of them. Anything with words in it is HTML and CSS, so it stays readable on a phone and follows the theme; SVG is kept for pure geometry, keyed to a legend written as real text. And colour is one accent against neutrals: the accent marks the one thing a figure is about.

## The frame

Wrap any figure in `gdFigure(body, caption, source)`. The caption says what the reader should take from the figure, in a full sentence. `source` is required for a chart and names where the numbers come from.

Tables, callouts, steps, decision rules and checklists go straight into the section without a frame.

## Choosing one

| To show | Use | Takes |
|---|---|---|
| Two arrangements side by side, or does and does not | `gdSplit(left, right)` | each side `[title, items, kind]`; kind `"yes"` ticks, `"no"` crosses, none leaves a dash |
| How one thing becomes the next | `gdFlow(steps, key)` | steps `[title, text, icon]`; `key` is the index that matters |
| Who sends what to whom, in order | `gdSeq({ actors, steps })` | actors `[name, icon]`; steps `[from, to, text, kind]` |
| Instructions to follow | `gdSteps(items)` | `[title, html, meta]`; meta is a short tag such as the time a step takes |
| A list to work through | `gdChecklist(items)` | strings |
| If this, then that | `gdIfThen(rows)` | `[situation, choice, reason]` |
| A drawing with numbered parts | `gdKeyed({ art, label, legend, viewBox })` | `art` is SVG using the `a-` classes below, marked with `gdPin(n, x, y)`; legend `[title, text]` in pin order |
| Layers, outside in or top down | `gdLayers(items)` | `[title, text, state]`; state `"key"`, `"soft"` or `"open"` |
| Positions along a scale | `gdSpectrum({ from, to, stops, mark })` | stops `[title, text]` |
| Dated events | `gdTimeline(items)` | `[when, title, text, key]` |
| Comparing sizes | `gdBars({ rows, unit, highlight, max, track })` | rows `[label, value, note]` |
| Two groups, like for like | `gdPairs({ series, rows })` | rows `[label, first, second]` |
| A short run of periods | `gdTrend({ points, highlight })` | points `[period, value]` |
| A few headline numbers | `gdStats(items)` | `[figure, what it counts, note]` |
| Rows and columns of facts | `lpTable(label, head, rows)` | first cell of each row is its header; restacks on a phone |
| Terms with a definition and example | `lpTerms(items)` | `[term, text, example]` |
| A two by two | `lpQuad({ cols, rows, cells, start })` | cells `[position, title, text]` |
| Tiers of rising sensitivity | `lpTiers(items)` | `[name, examples, rule]`, three tiers |
| Big numerals with a line each | `lpNumerals(items)` | `[n, title, text]` |
| A short strip of steps | `lpSequence(items)` | `[title, text]` |
| Related apps, guides, paths | `lpKitList(title, items)` | `[href, name, text]`; several side by side in `div.lp-kit` |

Table cells that mean yes, partly or no use `gdMark("yes" | "part" | "no", text)`: the word carries the meaning and the mark only supports it.

## Callouts

`gdCallout(title, html, kind)`:

- `"key"`: the one point to take away from a section. At most one per section.
- `"warn"`: a mistake to avoid.
- `"note"` (the default): an aside, such as what is true today as against planned.

A callout holds a sentence or two. If it needs a list of five things, it is a section.

## Drawing for `gdKeyed`

Draw on a `0 0 320 240` grid with these classes only, so the drawing follows the theme:

| Class | Draws |
|---|---|
| `a-line` | a solid outline in the ink colour |
| `a-thin` | a lighter line, for detail and arrows |
| `a-dash` | a dashed line: absent, optional or blocked |
| `a-paper` | a filled surface with an outline, such as a screen |
| `a-soft` | a soft accent fill, placed under `a-accent` |
| `a-accent` | an accent outline: the one thing the drawing is about |
| `a-fill`, `a-ink` | small solid marks |

Put pins beside what they mark, not on top of it, and keep them 12 units clear of the edge. Write the `label` as a full description for someone who cannot see the drawing.

## Icons

`gdIcon(name)` draws a line icon from `gdIcons`. Use them in `gdFlow` and `gdSeq` only, and reuse an existing name before adding one. No emoji, and no arrow, tick or cross characters standing in for icons.

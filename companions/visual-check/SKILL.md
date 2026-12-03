---
name: visual-check
description: Take reliable screenshots of a web page at desktop and phone sizes in light and dark themes, with a fresh cache, and report console errors, horizontal overflow and third-party requests. Use whenever a UI change needs to be looked at, for before/after comparisons, "check it at phone width", "I don't see the changes", dark-mode checks, verifying a deployed site, or any time the Browser pane's own screenshots come out tiled, tiny or stale. Use it before telling Amir a visual change is done.
---

# Visual check

`scripts/shots.mjs` starts its own headless Edge (or Chrome, whichever is already installed) on a free port, drives it over the DevTools protocol, and closes it afterwards. It never attaches to a browser another session started. Nothing to install: it needs only Node 22 or newer.

Use a fresh browser profile and an explicitly identified preview to avoid stale service workers or capturing a different checkout.

## Run it

```bash
node "<skill-dir>/scripts/shots.mjs" --url http://localhost:8080/ --out <folder> --name home
```

That writes four PNGs (`home-desktop-light.png`, `home-desktop-dark.png`, `home-phone-light.png`, `home-phone-dark.png`) and prints a JSON report. Then Read the PNGs to look at them.

| Option | Default | Meaning |
|---|---|---|
| `--url` | required | Page to load. Repeat `--url` for several pages; add `=label` after a URL to name it, e.g. `--url "http://localhost:8080/#/roles=roles"` |
| `--out` | `./shots` | Output folder. Use the session scratchpad unless the images belong in the repo |
| `--name` | `page` | File name prefix when a URL has no label |
| `--sizes` | `desktop,phone` | Any of `desktop` (1440x900), `laptop` (1280x800), `tablet` (768x1024), `phone` (390x844 at 2x, touch), or `WxH` |
| `--themes` | `light,dark` | Sets `localStorage.theme` and `prefers-color-scheme` before the page loads |
| `--full` | off | Capture the whole page height instead of the viewport |
| `--wait` | `600` | Milliseconds to wait after load |
| `--eval` | none | JavaScript to run in the page before the shot (open a dialog, seed data, scroll). May be async. Use `--eval-file` for longer scripts |
| `--click` | none | CSS selector to click before the shot |
| `--profile` | throwaway | Browser profile folder. Pass one to keep IndexedDB data between runs (seed once, shoot many times) |
| `--keep-cache` | off | By default each run unregisters service workers, deletes CacheStorage and disables the HTTP cache so the shot shows the files on disk |

The report lists, per shot: console errors and uncaught exceptions, whether the page scrolls horizontally (`overflowX`), and every request to another origin (`thirdParty`). For zero-egress apps `thirdParty` must be empty.

## Working pattern

1. **Use the available preview tool or start the target project’s documented local server.** Verify which checkout and port it serves. Use --browser or CHROME_PATH when the browser is not detected.
2. **Before** shots first, if you are about to change something: `--name before`.
3. Make the change, then **after** shots with the same options.
4. Read both sets. Look at them yourself before showing Amir: check the surface colours, paired controls, clipped text, and the phone layout in particular.
5. Show him the before and after for the views that changed. He expects this at the end of any design work.

For an app that needs data, seed through `--eval`. Career Manager serves a seeder at `/__dev/seed.js` in local development: `--eval "await import('/__dev/seed.js')"` with a `--profile` folder, then shoot other routes against the same profile. Use a second, empty profile for empty states.

## Checking a deployed site

Point `--url` at the live address. The run starts with no cache, so it shows what a new visitor gets. If the live page is old, the problem is the deploy, not the browser (see the `ship` skill). If the live page is new but Amir still sees the old one, his browser has the previous service worker: one or two reloads fix it. Never tell him to clear site data on a local-first app, because that deletes his data.

## If it fails

- "No browser found": pass `--browser "<path to msedge.exe or chrome.exe>"`.
- "Could not reach the browser's DevTools port": the browser did not start. Check the `--browser` path, and that the `--profile` folder is not open in another running browser.
- Blank or half-loaded shot: raise `--wait`, or wait for something specific in `--eval` (`await new Promise(r => setTimeout(r, 1500))`).
- Fonts look wrong on `file://` pages: serve the folder over HTTP instead.

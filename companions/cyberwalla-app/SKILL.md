---
name: cyberwalla-app
description: Conventions, scaffold and checks for Amir's web apps - static, local-first, no login, vanilla JS, Cloudflare static hosting, zero-egress "Verified" badge. Use when starting any new app or tool for him, choosing a stack, adding storage, import/export or a service worker, wiring Cloudflare deploys, adding an app to the Cyberwalla catalogue, checking whether an app qualifies for the Verified badge, or reviewing an app for privacy and network egress. Use it before proposing a framework, a build step, a dependency, a server or authentication.
---

# Cyberwalla app

Amir has built the same kind of app many times and has rejected the same suggestions many times: a login, a backend, a build step, a bundled library. This skill is the starting point so a new app matches the others on day one.

## Pick the stack first

| The app is | Stack |
|---|---|
| A personal or public tool where one person's data lives in one browser (the default, and everything on cyberwalla.com) | **Local-first static**, described below |
| Multi-user, or meant to be sold to organisations | His **SaaS spine**: Flask and Postgres, React and Tailwind, Docker Compose, row-level security, argon2id, server-side sessions, roles from day one. Staging on cwlinux1. SSO, OAuth and MFA come at the market-readiness stage, not early. Use the target project’s written standard when available. SaaS is separate from this design bundle |
| A PowerShell or desktop utility | Plain script, nothing to download or unblock. No bundled DLLs or executables. Write `.ps1` files as ASCII, UTF-8 with BOM, and test under Windows PowerShell 5.1 |

If a spec he hands you assumes the wrong row (it has happened: a Flask spec for what became a static app), raise it before building.

Across all three: **do not add an external binary, package or CDN without asking.** He treats "nothing to download or trust" as a feature.

## Local-first static: the shape

- **Vanilla HTML, CSS and ES modules.** No framework, no bundler, no runtime dependencies. `node --test` for pure logic. A zero-dependency dev server that applies the same headers as production.
- **No login and no backend.** Data lives in IndexedDB behind a small wrapper (localStorage only for preferences). If a feature truly needs a server (a shared scoreboard), keep it to one narrow Worker route, make it optional, and mark the app `verified: false`.
- **Import and export are required**, because the browser is the only copy:
  - JSON backup with an envelope: `{ app, format, schemaVersion, appVersion, exportedAt, data }`. Import shows a dry-run preview and offers merge or replace. Use this envelope for new apps; older apps differ, so do not copy theirs.
  - Schema migrations run on open and on import. Test them.
  - Remind the user to back up; never suggest "Clear site data".
- **Service worker** precaches the shell. Its cache name carries the app version, and both are bumped together on every release (see the `ship` skill). Generate the precache list from the files on disk and test that it is current.
- **Strict headers** in `_headers`: `default-src 'self'`, no inline scripts or styles, `connect-src 'self'`, `frame-ancestors 'none'`, `Referrer-Policy: no-referrer`, a locked-down `Permissions-Policy`. The theme script is therefore an external file loaded synchronously in `<head>`.
- **Design**: follow the `cyberwalla-design` skill. Light by default, persisted toggle, shared Cyberwalla header, self-hosted Inter.
- **Docs** go in `docs/`, not the app root.

For a portable starting point, copy cyberwalla-frontend-design/kit into the target app, rename starter.html to index.html, and use the included _headers if deploying static files to Cloudflare. The app tree below is a convention; add offline caching only if the app calls for it.

```
<app>/
  app/            everything the browser gets (the only folder deployed)
    index.html  manifest.webmanifest  sw.js  _headers
    css/  js/  assets/fonts/
  scripts/        serve.mjs, sync-shell.mjs, dev/ (seeders, served only locally)
  tests/          node --test
  docs/           specs, write-ups, DESIGN.md
  wrangler.jsonc  package.json  README.md
```

## Hosting

Cloudflare Workers static assets, deployed by Workers Builds on push to `main`.

- Standalone app: its own repo under `theCyberwalla`, `wrangler.jsonc` with `assets.directory` pointing at `./app` and a `custom_domain` route such as `<name>.cyberwalla.com`. Build command `npm test`, deploy command `npx wrangler deploy`.
- App inside the main site: `main-site-checkout/applications\<name>\`. The whole repo root is uploaded, so anything that must not be public goes in `.assetsignore` (`.git/`, `.claude/`, `docs/`, env files). No file over 25 MiB, and no large binaries in git at all: the history counts.
- Commit `wrangler.jsonc` so branch builds work.
- Some apps are developed in their own repo and synced into the site by a script (`cisoportal`, `mindmap`). Edit the source repo, never the deployed copy, or the next sync reverts it.

When the app is ready to be listed, add its card to the catalogue in `main-site-checkout/app.js`, its URL to `sitemap.xml`, and, if it qualifies, its evidence row on the Verified page. Use a branch and a pull request for that repo.

## The Verified badge: zero egress

The standard: the app loads all of its own files with the page, makes **no network requests after load**, and never talks to another origin. An app that cannot meet it is listed with `verified: false`; do not stretch the definition.

Check it two ways.

**1. Source scan**

```bash
node "<skill-dir>/scripts/egress-check.mjs" <path to the deployed folder>
```

It fails on dynamic `import()`, network APIs other than `fetch`, third-party URLs in code, markup or styles, inline scripts and style attributes, and a missing or loose Content-Security-Policy. It lists every `fetch()` call for you to judge: same-origin reference data loaded at startup is allowed; anything fetched later on user action is not. Pass `--allow-origin https://cyberwalla.com` for the header's links to the family sites.

**2. In the browser**

Run the `visual-check` skill against the app. Its report lists every request to another origin (`thirdParty`), which must be empty. Then use the app for a minute with DevTools open on the Network tab and confirm nothing is requested after the initial load.

For a new app, port `tests/egress.test.js` from Career Manager so the check runs on every build.

## Security review

He is a security professional and these apps are his public work. Before a release that adds a new kind of input or output:

- Imported files are untrusted: validate shape and size, never `innerHTML` imported text, never `eval`.
- Anything rendered from user data goes through text nodes or an escaping helper.
- Exports contain personal data: name the file clearly, never upload it anywhere.
- If a Worker route exists: validate and bound every input, rate-limit, parameterised queries only, no secrets in the repo, bot protection on public write endpoints.
- Run the built-in `security-review` skill on the diff.

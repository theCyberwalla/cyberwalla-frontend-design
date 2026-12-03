# The Cyberwalla front-end bundle

December 3, 2026 · Internal setup guide

## The short version

One private GitHub checkout now contains the branded front-end skill, all five companion skills and the assets they need. The old setup copied the brand kit but left agents looking for companion instructions and machine-specific paths. The new installer puts all six in the same skill directory. No package-manager install or separate skill repo is needed.

## What ships

| Skill | What it supplies |
| --- | --- |
| cyberwalla-frontend-design | Bull, wordmark, red/paper palette, self-hosted Inter, theme files and starter page |
| cyberwalla-design | House design rules and a bundled shared-header snapshot |
| cyberwalla-formatmenu | Menu layout, rows, glyphs and sample menu |
| cyberwalla-formatpage | Document layout, figures, section rail, writing guidance and sample document |
| cyberwalla-app | Local-first app conventions and a static egress checker |
| visual-check | Desktop and phone screenshots, console errors, overflow and third-party request checks |

The flow is private GitHub checkout → install six sibling skills → copy needed assets into a project → verify the rendered page. The bundle installs design files, not accounts, cloud credentials or application data.

## Install or update

1. Clone [the private repository](https://github.com/theCyberwalla/cyberwalla-frontend-design) using a GitHub account with access.
2. From the checkout run `node install.mjs "$HOME/.claude/skills"` for Claude Code. For another bot, replace the destination with that bot’s skills directory.
3. If those skill folders are already installed, add `--backup-existing` to preserve the existing folders before replacing them. Without that flag the installer stops without overwriting.
4. Reload the agent’s skills. Node.js 22 or newer is needed for the installer and checks. For a manual, no-Node install, copy the five folders in `companions/` beside the primary folder and put the root `SKILL.md`, `kit/`, `LICENSE.txt` and `NOTICE.md` in the primary folder.

To undo an update, move the six new folders aside and restore the originals from the backup directory the installer prints. If this was a first install, move aside only the six folders it created.

## Verify and maintain

Run `node verify.mjs` to test clean installation, backup behavior, linked assets, and the starter’s static egress check. Run `node verify.mjs --browser` to check the three sample pages at desktop and phone sizes in light and dark. Browser checks require a local Chrome, Chromium or Edge; set `CHROME_PATH` if it isn't discovered.

The samples, fonts and kit work offline. Only the optional refresh of the menu and document kits needs a site checkout. Use an explicit checkout path; the refresher does not fetch. For exact parity with the public site’s header, compare the bundled snapshot with the live header before shipping.

The clean-install checks and all 12 sample-page browser combinations passed: 1440 px and 390 px, light and dark, with no recorded console errors, horizontal overflow, or third-party requests.

The daily briefing was not switched to this skill. This package does not change any schedules or deploy any apps.


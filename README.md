# Cyberwalla front-end design

Cyberwalla’s adaptation of Google’s Gemini front-end design skill. One checkout includes all six skills, the bull and favicon, self-hosted Inter, both themes, starter pages, the shared-header reference, local egress checks, and screenshot tooling.

## Install the full bundle

From a checkout of this private repository, run one of these with Node.js 22 or newer:

```sh
node install.mjs ~/.claude/skills
node install.mjs ~/.agents/skills
node install.mjs /path/to/your/bot/skills
```

PowerShell example: `node install.mjs "$HOME/.claude/skills"`. If the agent already has an earlier copy, append `--backup-existing`; the installer keeps the previous folders together in a dated-by-filesystem backup directory. Without the flag it refuses to overwrite. Restart or reload the agent’s skill inventory as needed.

To install without Node, put this repository’s root `SKILL.md`, `kit/`, `LICENSE.txt`, and `NOTICE.md` in a folder named `cyberwalla-frontend-design`, and copy each subfolder of `companions/` beside it into the same skills directory. Keep the six as siblings. No npm install, package registry, external font requests, or separate skill repository is required.

## Included

| Skill | Use |
| --- | --- |
| [cyberwalla-frontend-design](SKILL.md) | Brand guidance, logo, fonts, themes and starter |
| [cyberwalla-design](companions/cyberwalla-design/SKILL.md) | House design rules and offline shared-header snapshot |
| [cyberwalla-formatmenu](companions/cyberwalla-formatmenu/SKILL.md) | Menu/list layout, row and glyph helpers |
| [cyberwalla-formatpage](companions/cyberwalla-formatpage/SKILL.md) | Document layout, figures, rail and writing guidance |
| [cyberwalla-app](companions/cyberwalla-app/SKILL.md) | Local-first app conventions and egress checker |
| [visual-check](companions/visual-check/SKILL.md) | Screenshots and console, overflow, and third-party request checks |

Open [the starter](kit/starter.html), [menu example](companions/cyberwalla-formatmenu/kit/example-menu.html), or [document example](companions/cyberwalla-formatpage/kit/example-page.html) locally. For a real app, copy assets into its own project; don’t run production pages off the skill directory. The compact starter is self-contained as a folder. The supplied Cloudflare `_headers` is an example for a static deployment, not a deploy action. The full marketing header is a bundled snapshot, not a guarantee that it matches the current live navigation; compare with the live site when the design calls for exact parity.

## Tools and maintenance

- Node 22+ runs the installer, egress check and screenshot helper. For screenshots, use an installed Chromium-family browser; pass `--browser /path/to/executable` if it is not discovered. No browser is downloaded by the bundle.
- The menu/page kits already contain their assets. Refreshing them is optional and requires an explicit checkout of the Cyberwalla site. It does not fetch automatically.
- Cloudflare, deployment credentials, account integrations, and app-specific code are not part of this design bundle.

See [NOTICE.md](NOTICE.md), [LICENSE.txt](LICENSE.txt) and [Inter’s license](kit/fonts/OFL.txt). The Cyberwalla logo and favicon are not covered by the Apache license.

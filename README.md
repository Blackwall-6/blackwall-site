# blackwall-site

Public site for Blackwall: the experimental Xbox Series X|S title runner for
Windows x64. Static, no trackers, no cookies, published on GitHub Pages.

Live: https://blackwall-6.github.io/blackwall-site/

The runner core is a private repository, `Blackwall-6/blackwall-core`, and the
task board is a second private repository, `Blackwall-6/blackwall-plan-tasks`.
Neither can be read without an invitation. The way in is the Blackwall Discord
(<https://discord.gg/eeuYhcP3av>): join it, say what you want to work on, and a
maintainer sends the invitation to both. This site repository is public and
accepts public pull requests.

## What exists today

No build is published yet: there is no release, no download and no installer.
Testing on other people's machines is not open at this stage.

## Stack

- Vite 5 + Vue 3 + TypeScript (`vue-tsc` is not used; `tsc --noEmit` covers the
  `.ts` files and Vite compiles the single-file components).
- No UI framework and no webfonts: one global stylesheet with CSS custom
  properties in `src/styles/base.css`, component styles scoped per component.
- Visual language: the BLACKWALL industrial security design system in
  `design-system/` (palette, typography, HUD framing, no rounded corners). The
  site uses the system font stacks, so no webfont requests are made.
- English is the default language. The PT/EN toggle lives in the header and the
  choice is kept in `localStorage`; a first visit is always English.

## Commands

```sh
npm ci            # install exactly what package-lock.json pins
npm run dev       # dev server at http://localhost:5173/blackwall-site/
npm run build     # tsc, then vite build into dist/
npm run preview   # serve the built dist/
npm run status    # refresh the status snapshot from the task board
npm run verify    # build, serve dist under /blackwall-site/, drive it in Chromium
```

`npm run verify` is the check that matters before a pull request: it rebuilds the
site, serves `dist/` under the same path prefix GitHub Pages uses, and asserts
the default language, the status section data, the tabs, the language toggle, no
console errors, no failed requests and no horizontal overflow at 390px. It writes
screenshots to `test-results/`.

## Page structure

One page, sections in this order:

| Section | Component | Data |
|---|---|---|
| Sticky header, scroll progress, current-section marker | `AppHeader.vue` | nav labels in `en.ts` / `pt.ts` |
| Hero, stage chips, four figure cards, pipeline panel | `HeroSection.vue` | `status.json` for the figures |
| Project status: stage cards with percentages, gates, task progress, CI | `StatusSection.vue` | `status.json` |
| Six cards describing the runner layers | `FeatureSection.vue` | `features` in `en.ts` / `pt.ts` |
| Simple / Advanced / Ranking tabs | `ContentTabs.vue` | `tabs` in `en.ts` / `pt.ts` |
| FAQ accordion | `FaqSection.vue` | `faq` in `en.ts` / `pt.ts` |
| Contribution band, steps, local commands, rules | `ContributeSection.vue` | `contribute` in `en.ts` / `pt.ts` |
| Footer with project, contribution and licence links | `AppFooter.vue` | `ui.footer` |

Every string exists twice, once per language. `src/content/types.ts` is the
contract: adding a field there forces both files to supply it, so the build
fails on a half-translated change.

## The status snapshot

The status section (`src/components/StatusSection.vue`) renders
`src/content/status.json`:

- `stages`: plan stages and their state.
- `gates`: the repository gates (G1, G2, G3) and whether the last CI run on
  `main` passed.
- `tracks` / `totals`: task counts per track, from the task issues
  (closed = done, open with the `blocked` label = blocked, open with the
  `in-progress` label = active, the rest = queued).
- `ci`: the last `CI` workflow run on `main`.

The page never calls the GitHub API at runtime: reading a private repository
from a public page is not possible, and a static snapshot keeps the build
offline and reproducible. `npm run status` regenerates the file with the local
`gh` login (or `BLACKWALL_STATUS_TOKEN`), and the refreshed file is committed
with the change that moved the numbers. When `gh` is missing or the call fails,
the script keeps the committed snapshot and exits without touching anything.

Stage states are a plan decision, not something the API reports, so they live at
the top of `scripts/build-status.mjs` (`STAGES`, `CURRENT_STAGE`).

## Deploy

`.github/workflows/pages.yml` builds and publishes on every push to `main`, and
can be run by hand (`workflow_dispatch`):

1. `npm ci`, then `npm run build`.
2. The build fails if `dist/index.html` does not reference `/blackwall-site/`.
3. `dist/` is uploaded as the Pages artifact and deployed.
4. On a pull request the same job builds but does not deploy, installs
   Chromium and runs `npm run verify`, so a broken page is caught before the
   merge that would publish it.

`dist/` is not tracked: `.gitignore` keeps it out and the workflow owns it. The
site is served from `https://blackwall-6.github.io/blackwall-site/`, so
`vite.config.ts` sets `base: '/blackwall-site/'`; changing that base without
changing the repository name breaks every asset URL.

Pages must stay on **GitHub Actions** as its source (`gh api
repos/Blackwall-6/blackwall-site/pages` reports `"build_type": "workflow"`). If it
is switched to "deploy from a branch", Pages publishes the repository root,
which has no built assets, and the site renders as an empty page with the title
only. The workflow publishes a build artifact, so the source setting is part of
the contract.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before your first pull request. In short:
open an issue first, one subject per pull request, English, both languages, no
game data, and `npm run verify` passing before you push.

## License

GPL-3.0-or-later, like the rest of the organisation. The full licence text is
in [LICENSE](LICENSE).

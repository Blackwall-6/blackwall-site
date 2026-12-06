# Blackwall site fix report

English report. No commit or push was made; the owner decides whether to branch, commit, and open a PR for Shard review.

## What I changed (file:line)

- `src/content/types.ts:70` — Added `pipeline: { label: string; hint: string; steps: { what: string; note: string }[] }` to `UiStrings.hero` so the hero pipeline block is typed and localizable.
- `src/content/en.ts:206` — Added English pipeline label ("Pipeline"), hint ("x64 · GDK"), and the five pipeline steps (title.exe, PE loader, D3D12.X → D3D12, RDNA2 → DXIL, Host GPU).
- `src/content/pt.ts:206` — Added Portuguese pipeline label ("Pipeline"), hint ("x64 · GDK"), and translated the five pipeline steps (Carregador PE, secções/importações, dispositivo/filas, shaders, GPU do host/frame apresentado). Technical terms (title.exe, D3D12.X → D3D12, RDNA2 → DXIL, x64 · GDK) kept in English intentionally.
- `src/components/HeroSection.vue` — Replaced the hardcoded English `pipelineSteps` array with `computed(() => props.ui.hero.pipeline.steps)`, replaced the hardcoded "pipeline" label with `{{ ui.hero.pipeline.label }}`, replaced the hardcoded "x64 · GDK" hint with `{{ ui.hero.pipeline.hint }}`, and changed the step `v-for` key from `step.id` (no longer present) to the index `i`.

## Bugs found and fixed

1. **Untranslated strings (hero pipeline, Portuguese locale).** `HeroSection.vue` hardcoded the pipeline stage labels and the "pipeline"/"x64 · GDK" hint in English only. When the site was switched to Português, the pipeline block stayed in English while everything else translated. Fixed by moving the pipeline data into the localized `UiStrings.hero` and rendering it from `props.ui` (same object that already switches languages).

## What I confirmed (no change needed)

- **Navbar overlap / z-index.** `src/components/AppHeader.vue:129` sets `.site-header` to `position: sticky; top: 0; z-index: 15`. The header is a single shared component used by `src/App.vue` for all three tabs (Simple/Advanced/Ranking), so z-index 15 is consistent across every tab. It paints above the content wraps (`z-10`) within the same `#app` stacking context (z-1), and nothing between the header and the viewport establishes a clipping/overflow stacking context, so scrolling content cannot paint over the header. The existing z-index 15 fix is sufficient; no change required. (Header background remains translucent `rgba(7,10,15,0.82)` glass by design — content shows *through* it but never *over* it.)
- **active-tab / data-current.** `src/App.vue:74` passes `:active-tab="activeTab"`; `AppHeader.vue:8` declares the `activeTab` prop (default `'simple'`); `AppHeader.vue:89` sets `:data-current="link.tab === null ? current === link.section : activeTab === link.tab"`. Tab links (Simple/Advanced/Ranking) highlight via `activeTab`; section links (Status/FAQ/Contribute) highlight via scroll-driven `current`. Clicking a header tab or the in-page tablist keeps both in sync. Verified tabs switch content and the language toggle works. No change required.
- **Links.** Every internal anchor resolves to an element with a matching id (`#top`, `#status`, `#content`, `#features`, `#faq`, `#contribute`). External links (GitHub repo/source, Discord, contribute guide/issues) are unchanged.
- **Assets/meta/accessibility.** `public/favicon.svg` exists; `index.html` has charset, viewport (`width=device-width, initial-scale=1.0`), theme-color, description, og tags, and `<title>`; `document.documentElement.lang` follows the language toggle (`en` / `pt-PT`). Inline SVGs use `aria-hidden="true"`; the brand link has an `aria-label`; no missing `alt` text (no `` tags).
- **Build/runtime hygiene.** `tsc --noEmit` clean; `npm run build` clean; Playwright verify (`npm run verify`) passes all checks: no console errors, no failed requests, no horizontal overflow at 390px (mobile), tabs switch, FAQ accordion opens, all sections/gates/tracks render, PT toggle works.

## Left for the owner to decide

1. **Mobile header navigation (≤720px).** `AppHeader.vue:296-303` hides every nav link except `.source` below 720px (Status, Simple, Advanced, Ranking, FAQ, Contribute all disappear; only the Source button and EN/PT toggle remain). On phones there is no header link to Status/FAQ — visitors can only switch tabs via the in-page tablist once they reach `#content`. This appears intentional (minimal header) but is a navigation gap. If desired, add a hamburger menu or keep at least Status accessible. Design decision — I did not change it.
2. **Header opacity.** The stuck header is translucent glass (`rgba(7,10,15,0.82)`). If the owner wants fully opaque so nothing shows through while scrolling, adjust `background` in `AppHeader.vue:130`. Style decision — I did not change it.

## Verification performed

- `npx tsc --noEmit` — exit 0
- `npm run build` (vite) — exit 0
- `npm run verify` (headless Chromium against the production build at the `/blackwall-site/` Pages base path) — all 29 checks passed, including "no console errors" and "no failed requests"

No commit or push was made, per instructions.
# G. Delivery Roadmap

> **Revised 2026-12-05.** Every item below was checked against the code on `ux-audit` @ `eb96407`. Items marked ⚠ were corrected; items marked 🆕 are new. "Corrections that supersede D/H" (near the end) lists what changed in the companion docs.

Principle (unchanged): every item is a small, shippable PR (S ≤1h, M ≤half day). No item mixes token fixes with refactors. Order = reader impact first, fragility second, polish last. Each wave ships on its own unless a dependency is noted.

## What this revision changes

| # | Finding from the review | Effect on the plan |
|---|---|---|
| 1 | Light mode has **two** sources of truth: `:root` and `[data-theme="light"]` (`variables.css:612`, 61 tokens). `theme-init.js` always sets `data-theme`, so readers see the second block: bg `hsl(220,20%,98%)`, surface `100%`, meta `52%`. D-tokens measured contrast against `:root`. | 🆕 1.2b collapses the duplicate. ⚠ 2.1 must land in the block readers see. Proposed values re-verified on the real background (still pass). |
| 2 | F-01 file list is wrong: `adr-verdict.css` has no `prefers-color-scheme` block. The five broken files are tldr-box, pros-cons, sse-event-examples, tech-characteristics, rail-infographic. All five have `[data-theme="dark"]` twins, so deletion is safe. | ⚠ 1.1 file list corrected |
| 3 | F-02's 254px/512px hero jump at 1440 comes from `.home-container` width (critical: 720px at every width; full CSS ≥1024px: 1200px via `compact-desktop.css`), not token drift. Copying token blocks would fix the colour flash but not the jump. | ⚠ 1.4 rescoped; simpler option B added |
| 4 | `@media (prefers-contrast: more) { :root {…} }` (`variables.css:714`) comes after `[data-theme="dark"]`, so light About-page accents leak into dark mode. Blue card text computes to **1.34:1**. | 🆕 1.3 (P1) |
| 5 | Swup is already self-hosted (`assets/js/vendor/swup.umd.js`); the CDN comment in `app.js` is out of date. Only Mermaid and Fuse/DOMPurify still use the CDN. Mermaid is on a floating `@11`. | ⚠ 3.3 shrinks to two S items + version pin |
| 6 | A global `prefers-reduced-motion` guard already exists (`variables.css:705`) that neutralises all CSS animation and transitions. What's left is JS-driven motion (carousel autoplay, scrollspy smooth scroll). | ⚠ 3.2 rescoped |
| 7 | CARE step dim at 0.55 computes to 3.81:1, which still fails AA. 0.61 is the minimum; 0.65 gives 5.24:1. | ⚠ 3.4 value changed |
| 8 | No CI job runs Playwright (`hugo.yml` only builds and deploys). `playwright.config.js` has no `webServer`. H's `audio-player.spec.js` and `carousel.spec.js` don't exist yet. | 🆕 Wave T (tests first, red → green) |
| 9 | Wave 0 shipped, but 0.1 only partly: diagram pages still reload on theme toggle (Mermaid bakes colours into SVG). | 🆕 2.6 closes F-08 |
| 10 | `themes/frontier/layouts/_default/baseof.html` never renders because the site's `layouts/_default/baseof.html` overrides it. It's stale (Playfair/Outfit fonts, Insights/Blueprints nav), but Wave 0 edited both. | 🆕 1.0 retires it before 2.4/2.6/3.3 touch baseof |

```mermaid
flowchart LR
  T1[T.1 config] --> T3[T.3 red specs]
  T3 --> W1
  subgraph W1[Wave 1 — one source of truth]
    A10[1.0 retire theme baseof]
    A11[1.1 component blocks]
    A12[1.2 dark duplicate] --> A12b[1.2b light duplicate] --> A13[1.3 contrast-more leak]
    A14[1.4 critical CSS]
  end
  A12b --> B21[2.1 contrast tokens]
  A10 --> B24[2.4 dialog]
  A10 --> B26[2.6 Mermaid re-theme]
  A10 --> C33[3.3 vendoring]
  T2[T.2 CI job] -. parallel .-> W1
```

## Wave 0: quick wins (shipped in `eb96407`, not yet deployed)

| # | Change | Status | Remaining |
|---|---|---|---|
| 0.1 | Remove theme-toggle `location.reload()` | ◐ Partial: removed except on pages containing `.mermaid` | Diagram articles still reload: audio stops, scroll resets → **2.6** |
| 0.2 | Banner PNG → WebP, drop preload | ✅ 1,555,020 B → 55,418 B; preload removed; duplicate PNG deleted | H-8 (home total < 350KB) not yet measured. Check the banner's small baked-in captions are still legible after the lossy encode |
| 0.3 | Undefined `--text-3xs` | ✅ replaced with `--text-2xs` | — |
| 0.4 | `999px` → `--radius-pill` | ✅ | — |

**Deploy note:** `hugo.yml` deploys on push to `experiment/mobile-native`. `ux-audit` is 2 commits ahead, so Wave 0 isn't live until it's merged there.

## 🆕 Wave T: test harness first (BDD gate for Waves 1–3)

| # | Change | Files | Effort |
|---|---|---|---|
| T.1 | Add `webServer` (`hugo server -p 50944`) and the `tablet` (768×1024) and `dark` (`colorScheme:'dark'`) projects from H §A | `hugo-site/playwright.config.js` | S |
| T.2 | Run Playwright in CI before deploy (or on PRs to `experiment/mobile-native`). Doesn't block Wave 1; run it in parallel. Without it, H's "green in CI" criteria can only be checked locally | `.github/workflows/hugo.yml` | M |
| T.3 | Write the Wave 1 guard specs first and watch them fail: `theme-mix.spec.js` (4 OS×site combos plus `contrast:'more'` emulation if the installed Playwright supports it), `first-paint.spec.js` (body background and hero box identical before and after full CSS, value-agnostic) | `hugo-site/tests/` | S–M |

## Wave 1: P0 correctness (one source of truth per theme)

| # | Change | Files | Effort | Fixes |
|---|---|---|---|---|
| 🆕 1.0 | Retire the shadowed theme `baseof.html` (delete it, or replace it with a one-line "overridden by site layouts" stub) so later baseof changes are made once | `themes/frontier/layouts/_default/baseof.html` | S | maintenance |
| ⚠ 1.1 | Delete the un-scoped `prefers-color-scheme: dark` blocks in **tldr-box, pros-cons, sse-event-examples, tech-characteristics, rail-infographic** (verified: each has a `[data-theme="dark"]` twin). `adr-verdict.css` needs no change | 5 files in `assets/css/extended/` | S | **F-01 (P0)** |
| 1.2 | Delete the `@media (prefers-color-scheme: dark) { :root }` duplicate (`variables.css:423–521`). Verified safe: the only differences from `[data-theme="dark"]` are `--border` (already aliased in `:root` line 48) and `--shadow-hover` (attribute block only) | `variables.css` | S | F-17 |
| 🆕 1.2b | Collapse the light duplicate: move the 5 differing `[data-theme="light"]` values into `:root` (bg `20%/98%`, surface `20%/100%`, meta `52%`, both active filter-chip colours), then delete the block and its two twins (mobile at line 688, prefers-contrast at line 739). **Decision:** this keeps what readers see today, so there's no visual change. Its original reason, beating the prefers-dark query, goes away with 1.2 | `variables.css` | S | F-17 (light half) |
| 🆕 1.3 | Scope the `prefers-contrast: more` block at line 714 to `:root:not([data-theme="dark"])` so light accents stop leaking into dark mode. Blue About cards go from 1.34:1 back to the dark-mode 5.09:1 | `variables.css` | S | new P1 (WCAG 1.4.3) |
| ⚠ 1.4 | **Critical CSS. Option B first:** drop the async split. Load `style.css` + `extended-all.css` render-blocking (measured 8KB + 22KB gzip from the current build) and delete `critical.css` plus the preload/onload/noscript trick. This removes the whole drift class. Keep it if lab-throttled LCP stays ≤ 2.5s. **Fallback option A:** keep critical.css, port both theme token blocks **and** the ≥1024px `.home-container` rules (`premium-hero.css:72`, `compact-desktop.css:12`), and rely on `first-paint.spec.js` to catch future drift | `layouts/_default/baseof.html`, `critical.css` | S (B) / M (A) | **F-02 (P0)** |

Wave 1 done when T.3 specs are green in all four projects and the 29-test baseline holds.

## Wave 2: P1 accessibility & controls

| # | Change | Files | Effort | Fixes |
|---|---|---|---|---|
| ⚠ 2.1 | Contrast tokens from D, applied to `:root` after 1.2b (or to `[data-theme="light"]` if 1.2b slips; editing `:root` alone changes nothing for readers today). Light: meta 42%, muted 40%, brand-dim 45%. Dark: on-brand `hsl(220,25%,8%)`, brand-dim 60%. Re-verified on the real backgrounds: meta 5.38 / 5.64, brand-dim 5.18 / 5.42, on-brand 6.54, dark brand-dim 5.84 / 5.35. Then visually check `--color-on-brand` in dark mode: 22 uses across 7 files (buttons, active chips, Mermaid, work hub) | `variables.css` (+ critical.css if option A) | S | F-03, F-04 |
| 2.2 | Show Rewind/Forward below 480px: delete `display:none` at `audio-player.css:284–287`. The base `.btn-icon` `min-width/min-height: 44px` already gives the target size. Also delete the dead 32px/36px width rules in the same block. Let the row wrap | `audio-player.css` | S | F-07 |
| ⚠ 2.3 | Carousel dots: 44px hit area, 14px visual | `content-responsive.css:422` | S | F-05 |
| ⚠ 2.4 | Mermaid fullscreen: rebuild on native `<dialog>` + `showModal()`. That provides modal semantics, focus containment, inert background and Escape with no hand-written focus trap. Add `aria-label`, return focus to the trigger on close, and give buttons `min-height: 44px` | inline script in `layouts/_default/baseof.html` (~line 420) + `mermaid.css` | M | F-06, F-13 |
| ⚠ 2.5 | `pre` base colour inside `.highlight` → `--code-fg` | `premium-hero.css:787` | S | F-11 |
| 🆕 2.6 | Re-theme Mermaid without reloading: keep each diagram's source in a `data-` attribute before first render, re-render with the new theme on toggle, then delete the remaining reload listener | `layouts/_default/baseof.html` | M | F-08 (remainder) |

## Wave 3: P2 consistency & robustness

| # | Change | Files | Effort | Fixes |
|---|---|---|---|---|
| ⚠ 3.1 | Scrollspy: use the measured header height for the scroll offset **and** the IntersectionObserver `rootMargin`. `ROOT_MARGIN` is currently fixed at load from the 56px constant, so rebuild the observer on resize. `scrollToSection` should use `behavior:'auto'` under reduced motion | `scrollspy.js` | S | F-10 |
| ⚠ 3.2 | Reduced motion, JS only (CSS is already covered globally at `variables.css:705`): start carousel autoplay paused under `prefers-reduced-motion` (pause button already exists, `app.js:116`), and confirm the CARE playhead jumps instead of animating | `app.js`, `care-story.js` | S | audit pass item |
| ⚠ 3.3 | (a) Replace `if (!Swup) throw` with a guard so features still start without Swup, and fix the out-of-date comment. (b) Vendor Fuse 7.0.0 + DOMPurify 3.1.7 as files under `assets/js/vendor/` (same pattern as Swup, no build step), plus a "Search unavailable" state. (c) Pin Mermaid `@11` → `@11.12.2` (matches `package.json`). Vendoring Mermaid stays deferred: on failure the code fence still shows | `app.js`, `search-overlay.js`, `baseof.html` | S+S+S | F-14, F-15 |
| ⚠ 3.4 | CARE inactive step opacity 0.35 → **0.65** (0.55 still fails at 3.81:1) | `care-story.css:82` | S | F-12 |
| 3.5 | `--color-on-photo` token pair for hero text | `variables.css`, `premium-hero.css` | S | F-19 |

## Wave 4: P3 hygiene (batch when convenient)

| # | Change | Fixes |
|---|---|---|
| 4.1 | Breakpoint convention sweep (`max-width:767.98px` / `min-width:768px`) | F-16 |
| 4.2 | search-overlay.css: legacy tokens → Frontier; delete dead `.dark` selectors; z `9999` → `--z-overlay` | F-21 |
| 4.3 | About page: opacity → meta colour; mobile h2 → scale size | F-20 |
| 4.4 | Dead chat CSS; dedupe card-category/section-title; out-of-date brand-guidelines claims (bg row is actually correct at 20%/98%, "P2 implemented") | F-22 |
| 🆕 4.5 | Remove unused `@fontsource-variable/outfit` and `playfair-display` npm deps (site self-hosts IBM Plex); delete the already-scoped, now redundant prefers-dark block in `mermaid.css:322` after a rule-by-rule diff with its `[data-theme="dark"]` twins | drift |

## 🆕 Evidence & screenshots

The pack has two screenshots, both captured **before** Wave 0 (04:23 / 04:33 UTC; `eb96407` at 04:54 UTC). They're baselines (home dark 1440, mobile hero light 375) and don't show any finding, so the WebP swap hasn't been visually checked either.

**Per-wave definition of done:** before/after pairs in `screenshots/wave-N/`:
- Wave 1: article with TLDR + pros/cons at OS-dark + site-light (F-01); home 1440 at first paint vs settled (F-02); About at dark + increased contrast (1.3).
- Wave 2: meta text and a dark-mode primary button (2.1); audio bar at 375 (2.2); Mermaid dialog open (2.4).

**Observations from the two screenshots** (not verified, not in B):
- **V-1** (dark 1440): the CARE stage shows as an empty dotted panel at first view, with ~150px of dead space above the section. If this isn't capture timing, draw keyframe 0 as a static poster before the reader scrolls. P2 candidate.
- **V-2** (both): the banner has "The CARE Architecture Method" and step captions baked into the image. Captions are ~7px at 1440 and illegible at 375, can't be read by assistive tech, and repeat the CARE section. Consider a caption-free crop. P3.
- **V-3** (dark 1440): "Work" shows a rectangular outline while "Home" is active. Probably focus left from a mouse click; check nav focus styles use `:focus-visible`. P3.

## Corrections that supersede D and H

- **D, light table:** "Current" values come from `:root`; readers get `[data-theme="light"]` (bg `hsl(220,20%,98%)`, surface `hsl(220,20%,100%)`, meta `hsl(220,10%,52%)`). The audit's live readings (meta 3.76 / 3.93, brand-dim 3.63) match these values exactly, so the difference isn't glass compositing. Proposed values still pass.
- **D, structural fix 4:** reversed. `20%/98%` is the shipped light background; `14%/96%` is the overridden `:root` value.
- **H B.2:** don't assert `hsl(220,14%,96%)`. Assert that body `background-color` and the hero bounding box match before and after full CSS (value-agnostic, survives token changes).
- **H C:** `audio-player.spec.js` and `carousel.spec.js` are new files, not extensions. Existing specs: care-story, scrollspy-mobile, social-links, travel-and-transport, work-hub.
- **H E:** "green in CI" depends on T.2.
- **B F-05:** dot CSS lives in `content-responsive.css`, not premium-hero.css. **B F-15:** Swup is self-hosted. **F §5:** fonts are self-hosted IBM Plex, not Outfit/Playfair.

## Explicitly deferred

- INP field measurement / RUM (needs production traffic; lab TBT proxy only).
- Vendoring Mermaid (multi-MB; fails safely to the code fence; pinned in 3.3c).
- Full `!important` reduction in mermaid.css (196): separate mechanical pass.
- Mermaid + search a11y beyond the fullscreen dialog.

Each wave = one approval + one commit batch. Nothing in Waves 2–4 risks regressions in reader tasks if it slips.

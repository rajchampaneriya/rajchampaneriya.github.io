# G. Delivery Roadmap

Principle: every item is a small, shippable PR (S ≤1h, M ≤half day). No item mixes token fixes with refactors. Order = reader impact first, fragility second, polish last. Each wave is independently shippable; nothing in a later wave depends on an earlier one except where noted.

## Wave 0 — Quick wins (ship first, zero risk)

| # | Change | Files | Effort | Fixes |
|---|---|---|---|---|
| 0.1 | Delete theme-toggle `location.reload()` | `baseof.html:673-675` | S | F-08 |
| 0.2 | Re-encode hero banner: PNG→WebP ≤150KB, drop its `<link rel=preload>` | `static/`, `baseof.html`, `premium-hero.css` | S | F-09 |
| 0.3 | Define or remove undefined `--text-3xs` | `variables.css` or `premium-hero.css:1205` | S | F-19 |
| 0.4 | `999px`→`--radius-pill` in adr-verdict.css | `adr-verdict.css` | S | F-22 |

## Wave 1 — P0 correctness (the two blockers)

| # | Change | Files | Effort | Fixes |
|---|---|---|---|---|
| 1.1 | Delete un-scoped `prefers-color-scheme: dark` blocks in the 6 component files (tldr-box, pros-cons, adr-verdict, sse-event-examples, tech-characteristics, rail-infographic); keep their `[data-theme="dark"]` rules | 6 files in `assets/css/extended/` | S | **F-01 (P0)** |
| 1.2 | Delete the ~90-line `prefers-color-scheme: dark { :root }` duplicate in variables.css (keep `[data-theme="dark"]`) — prerequisite: confirm theme-init.js always sets the attribute (already verified in audit) | `variables.css` | S | F-17 |
| 1.3 | Regenerate critical.css from the real token sheet: same `--color-bg`/`--home-padding-mobile` values as variables.css, add `[data-theme="dark"]` block | `themes/frontier/assets/css/critical.css` (+ build step note in CLAUDE.md) | M | **F-02 (P0)** |

Note: 1.1+1.2 together make "one source of truth per theme" true site-wide; 1.3 then becomes mechanical (copy the two blocks).

## Wave 2 — P1 accessibility & controls

| # | Change | Files | Effort | Fixes |
|---|---|---|---|---|
| 2.1 | Contrast tokens per deliverable D: light `--color-text-meta` 42%, `--color-text-muted` 40%, `--color-brand-dim` 45%; dark `--color-on-brand` hsl(220,25%,8%), `--color-brand-dim` 60% | `variables.css` (5 lines) | S | F-03, F-04 |
| 2.2 | Show audio Rewind/Forward on <480px at ≥44px (wrap controls row) | `audio-player.css` | S | F-07 |
| 2.3 | Carousel dots: 44px hit area, 14px visual | carousel CSS | S | F-05 |
| 2.4 | Mermaid fullscreen: role="dialog" + aria-modal + aria-label, focus in on open, Tab trap, restore on close, Escape (already works); buttons min-height 44px | mermaid theme JS + CSS | M | F-06, F-13 |
| 2.5 | `pre` base color inside `.highlight` → readable (near-white); keeps chroma token colors | `main.css` or code CSS | S | F-11 |

## Wave 3 — P2 consistency & robustness

| # | Change | Files | Effort | Fixes |
|---|---|---|---|---|
| 3.1 | Scrollspy: derive activation offset from measured header height (same function as scroll offset); add explicit `prefers-reduced-motion` check in `scrollToSection` | `themes/frontier/assets/js/scrollspy.js` | S | F-10, NV item |
| 3.2 | Reduced-motion guards: wrap scroll-reveal, carousel fades, overlay fades in `@media (prefers-reduced-motion: reduce)` (pattern exists in care-story.css) | `scroll-animations.css`, overlay/carousel CSS | S | audit pass item |
| 3.3 | Bundle Swup, Fuse, DOMPurify, Mermaid locally via Hugo js.Build (swup + mermaid already npm deps); wrap Swup init in try/feature-check instead of `throw`; search shows "Search unavailable" on load failure | `baseof.html`, `package.json`, `app.js`, `search-overlay.js` | M | F-14, F-15 |
| 3.4 | Care-step dim opacity 0.35→0.55 | `care-story.css` | S | F-12 |
| 3.5 | `--color-on-photo` token pair for hero text (replace `#000`/`#fff`) | `variables.css`, `premium-hero.css` | S | F-19 |

## Wave 4 — P3 hygiene (batch opportunistically)

| # | Change | Fixes |
|---|---|---|
| 4.1 | Breakpoint convention sweep: `max-width:767.98px` + `min-width:768px` (no visual change; prevents future overlap bugs) | F-16 |
| 4.2 | search-overlay.css: legacy token island → Frontier tokens; delete dead `.dark` selectors; z 9999 → `--z-overlay` | F-21 |
| 4.3 | About-page: opacity→meta color on time/trusted-label; h2 mobile → scale size | F-20 |
| 4.4 | Delete dead chat CSS in main.css; dedupe card-category/section-title; update stale brand-guidelines claims (bg value, "P2 implemented") | F-22 |

## Explicitly deferred

- INP field measurement / RUM (needs production traffic; lab TBT proxy only).
- Safari/Firefox reduced-motion verification (3.1 makes it moot by guarding in JS).
- Full `!important` reduction in mermaid.css (196) — separate mechanical pass, not this engagement.
- Mermaid + search a11y beyond fullscreen dialog (results list semantics fine as links).

Each wave = one approval + one commit batch. Nothing in Waves 2–4 risks regressions in reader tasks if it slips.

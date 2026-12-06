# E. Design System — Mapped to Existing Tokens

Every recommendation reuses a token that already exists in `variables.css`. Where code diverges from tokens today, the fix is "use the token", not "add a token". Gap list at the end.

## Typography (existing scale — keep)

| Token | Value | Role |
|---|---|---|
| `--text-4xl` | clamp(2.25rem … 3rem) | (available; currently little used) |
| `--text-3xl` | clamp(2rem … 2.5rem) | h1, hero headline |
| `--text-2xl` | clamp(1.5rem … 2rem) | section titles |
| `--text-xl` | clamp(1.25rem … 1.5rem) | card titles |
| `--text-lg` | clamp(1.125rem … 1.25rem) | subtitles, serif lede |
| `--text-base` | clamp(1rem … 1.125rem) | body |
| `--text-sm` | clamp(0.875rem … 1rem) | meta (`--text-meta` aliases this) |
| `--text-xs` | clamp(0.75rem … 0.875rem) | labels (`--text-label`), badges |
| `--text-2xs` | clamp(0.625rem … 0.75rem) | certification badges |

Weights: `--fw-normal/medium/semibold/bold/extrabold` (400–800); `--font-weight-heading` = bold. Headings: 800 h1, 700 h2–h3, 600 h4–h6; letter-spacing −0.03em h1, −0.02em h2–h3.

**Known gap:** about-page h2 measures 18.2px on mobile (vs h1 32px) — h2 should map `--text-2xl` (24–32px) per the scale; check the about-page override.

**Do not use:** `--text-3xs` (referenced at `premium-hero.css:1205`, **undefined** — silently falls back to inherited size). Define it or remove the reference (F-19).

## Spacing (existing — keep)

`--space-2xs/xs/sm/md/lg/xl/2xl` = 0.25/0.5/1/1.5/2.5/4/6rem. Component aliases already exist: `--content-padding-mobile` (= space-md), `--gap`, `--content-section-gap`, `--footer-inner-gap`, `--footer-gap` (= space-lg).

## Radius (existing — keep)

`--radius-2xs` 3px (diagram labels), `--radius-xs` 6px (badges), `--radius-sm` 8px, `--radius-card` 10px (cards), `--radius-md` 16px (feed cards, fixed bars), `--radius-lg` 32px, `--radius-pill` 100px.

**Retire raw values:** `adr-verdict.css` `border-radius: 999px` → `--radius-pill` (F-22).

## Elevation (existing — keep)

`--shadow-sm/md/lg`; `--shadow-hover` (theme-aware, uses `--color-brand-glow`). Glass panel = `--color-surface-glass` + `blur(16px)` + `--color-border` + `--radius-md` per brand guidelines.

## Motion (existing — keep + one JS guard)

| Token | Value | Use |
|---|---|---|
| `--transition-fast` | 0.18s ease-out | hovers, chips, toggles |
| `--transition-medium` | 0.25s ease-out | panels, player bar, overlays |
| `--transition-slow` | 0.35s ease-out | scroll-reveal, CARE steps |

Rules:
- CSS animations/transitions: wrap in `@media (prefers-reduced-motion: reduce)` (pattern already in `care-story.css` — extend to scroll-reveal, carousels, overlay fades).
- JS scrolling: `scrollspy.js scrollToSection` should check `matchMedia('(prefers-reduced-motion: reduce)')` and pass `behavior:'auto'` (Chromium already defers; Safari/Firefox NV — make it explicit, F-10/NV).

## Z-index (existing — keep)

`--z-header` 50 → `--z-chat` 101 → `--z-nav` 1000 → `--z-player` 1001 → `--z-scroll-top` 1002 → `--z-overlay` 2000 → `--z-overlay-content` 2001 → `--z-dialog` 10000. No magic numbers; audit found no violations in new code (search overlay hardcodes 9999 — migrate to `--z-overlay`).

## Touch targets (existing — enforce)

`--touch-target-min: 44px` for every interactive control at every viewport. Current violations: audio Rewind/Forward (0×0 <480px), carousel dots (14px), Mermaid fullscreen (36px) + "Zoom out" (26px h). Pattern: keep the small visual, grow the hit area (`padding` or `::before` inset).

## Component states (existing patterns — standardise)

| Component | Rest | Hover | Active/selected | Focus |
|---|---|---|---|---|
| Text links | `--color-brand` | `--color-brand-dim` | — | `--focus-ring-color` 2px |
| Primary button | bg `--color-brand`, text `--color-on-brand` | bg `--color-brand-dark` | pressed: same −1px translate | ring |
| Text/outline button | `--color-brand` | `--color-brand-dim` | `aria-pressed="true"` + `is-active` | ring |
| Filter chips | pill `--color-pill-bg`/border, text `--color-brand` | `--color-brand-glow` tint | `is-active` + `aria-pressed` (work-hub pattern — the reference implementation) | ring |
| Nav item | muted | `--color-brand` | `.active` = brand | ring |
| Cards | `--color-surface`, `--radius-md`, `--shadow-sm` | `--shadow-hover` | — | ring on inner link |

Work-hub chips (work.html + work-hub.js) are the canonical state implementation: `is-active` class + `aria-pressed` + count in markup, status line via `aria-live="polite"`. Copy that pattern; don't invent new ones.

## Focus & selection

`--focus-ring-color` (= brand), `--focus-ring-offset`, `--focus-ring-width` for `:focus-visible`; `--selection-bg/-text`. Verified: rings render 2px solid at 6.71:1 (dark). Apply the same tokens to the Mermaid dialog controls currently missing them.

## Gap list (all small, all additive or deletion)

1. `--text-3xs` undefined but referenced — define in variables.css or delete reference.
2. Hero-over-photo text has no tokens (`--color-on-photo` pair proposed in D).
3. `9999px`/`999px` radii and z-index literals to migrate (2 files).
4. About-page h2 mobile size below scale.
5. `search-overlay.css` legacy token island (`--blue-bg` etc.) → Frontier tokens (F-21).

No new scales, no new systems — the existing one is good; the work is compliance, not redesign.

# D. Light/Dark Semantic Colour Tokens

Contrast ratios computed with the WCAG relative-luminance formula (same function used live in the audit browser). "Live" = measured on rendered page during audit; "computed" = from exact HSL values. Both shown where they differ; the rendered composites (glass panels, alpha) explain live numbers running lower.

Targets: ≥4.5:1 body/label text; ≥3:1 large text, controls, focus, graphics.

## Light theme — current vs proposed

| Token | Current (variables.css) | On `--color-bg` hsl(220,14%,96%) | On `--color-surface` hsl(220,16%,99%) | Verdict |
|---|---|---|---|---|
| `--color-text-main` | hsl(220,30%,12%) | ~16:1 | ~16:1 | pass |
| `--color-text-muted` | hsl(220,10%,42%) | 5.14 | 5.51 | pass (live 5.37) |
| `--color-text-meta` | hsl(220,10%,48%) | **4.14 (live 3.76)** | **4.44 (live 3.93)** | **fail** |
| `--color-brand` | hsl(215,65%,38%) | 6.56 (live 6.91) | ~7:1 | pass |
| `--color-brand-dim` | hsl(215,40%,55%) | **3.46 (live 3.63)** | **3.72** | **fail** |
| `--color-heading` | = `--color-brand` | pass | pass | pass |
| `--color-border` | hsla(220,30%,12%,0.08) | decorative | decorative | n/a (non-text) |

### Proposed light changes (2 tokens, 1 new ordering)

| Token | Proposed | On bg | On surface | Rationale |
|---|---|---|---|---|
| `--color-text-meta` | **hsl(220,10%,42%)** | 5.14 | 5.51 | matches muted-lightness; meta hierarchy moves to *size/weight*, not colour — current 48→42 delta invisible to readers, contrast now comfortable |
| `--color-text-muted` | **hsl(220,10%,40%)** | 5.53 | 5.94 | one step darker so muted vs meta keeps a distinction after the change above |
| `--color-brand-dim` | **hsl(215,40%,45%)** | 4.94 | 5.30 | keeps "lighter than brand" relation (brand 38% > dim 45% lightness) while passing 4.5:1; hover states still read as brand |

Before/after: meta 3.76→5.14 (live basis), brand-dim 3.63→4.94 (live basis). Both flip fail→pass with no layout change.

## Dark theme — current vs proposed

| Token | Current | Contrast | Verdict |
|---|---|---|---|
| `--color-text-main` | hsl(220,20%,94%) | ~15:1 on bg | pass |
| `--color-text-muted` | hsl(220,12%,65%) | 7.43 live | pass |
| `--color-text-meta` | hsl(220,12%,72%) | 9.24 live | pass |
| `--color-brand` | hsl(215,75%,65%) | 6.66 on bg (live 6.71) | pass (as text/link) |
| `--color-brand-dim` | hsl(215,50%,50%) | **4.08 on bg / 3.74 on surface** | **fail** |
| `--color-on-brand` | hsl(0,0%,100%) white | **2.85 on brand (live 2.84)** | **fail — text on buttons/tags** |

### Proposed dark changes (2 tokens)

| Token | Proposed | Contrast | Rationale |
|---|---|---|---|
| `--color-on-brand` | **hsl(220,25%,8%)** (near-black, same hue as bg) | **6.54 on brand** | standard dark-mode pattern: dark ink on light-blue fill; `--color-brand` stays 65% for links (6.66 pass), so only surfaces where brand is a *background* change |
| `--color-brand-dim` | **hsl(215,50%,60%)** | 5.84 bg / 5.35 surface | stays visibly dimmer than brand 65%, passes both surfaces |

Before/after: on-brand 2.84→6.54; brand-dim 4.08→5.84.

## Tokens that stay (verified pass, both themes)

`--color-bg`, `--color-surface`, `--color-surface-glass`, `--color-surface-elevated`, `--color-border`, `--color-brand-dark`, `--color-brand-glow`, `--focus-ring-color` (6.71:1 dark / NV light), `--selection-*`, code-block token set (chroma spans measured 15.49:1).

## Structural token fixes (from findings, not colour values)

1. **Delete the `@media (prefers-color-scheme: dark) { :root … }` duplicate** in variables.css (~90 lines ≡ `[data-theme="dark"]` block). `theme-init.js` always sets `data-theme` pre-CSS, so the attribute block alone is sufficient. One source of truth (F-17).
2. **Same scoping fix in the six extended files** (tldr-box, pros-cons, adr-verdict, sse-event-examples, tech-characteristics, rail-infographic): remove their un-scoped prefers-dark blocks, keep only `[data-theme="dark"]` rules (F-01).
3. **`--color-on-photo` pair** (new): hero text over imagery currently hardcodes `#000`/`#fff` + text-shadow. Give it tokens (`--color-on-photo: hsl(220,30%,12%)` light / `hsl(0,0%,100%)` dark) so theme work and the "no raw hex" guideline stay enforceable (F-19).
4. Critical CSS must embed the same values as variables.css (14%/96% is the truth; brand-guidelines.md's 20%/98% table row is stale — update the doc when tokens land).

All proposed values are compute-verified; before committing, re-run the live spot-checks from B-findings on a real build.

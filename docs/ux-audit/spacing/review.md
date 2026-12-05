# Spacing & Rhythm Review — rajc.work

> Senior UX/UI design review of margins, padding, gaps, rhythm, responsive spacing and density across every page type. Measured live (Playwright/Chromium) at **375 / 768 / 1440** on `ux-audit` @ 82f5fda + working tree, `hugo server -p 50944`. Evidence: `../screenshots/spacing/`.
>
> Per the brief: **no changes implemented** — findings + correction plan only. Visual assessment first; the existing layout is largely sound, so this is a *compliance* plan, not a redesign.

## Method

For each page type (Home, /work/, About, blog article, project article, search overlay, footer) I measured computed styles at the three breakpoints: container gutters, card insets, grid gaps, section rhythm, heading margins. Every finding was traced to its winning CSS rule (selector + file:line), not just observed. Labels: **Observed** (measured in browser), **Inferred** (from rule analysis), **Needs Verification** (not measurable here).

## The spacing scale (already defined, already good)

`variables.css:115–123`:

| Token | Value | Used for |
|---|---|---|
| `--space-2xs` | 0.25rem (4px) | micro gaps (chip internals) |
| `--space-xs` | 0.5rem (8px) | small gaps, card-content inset |
| `--space-sm` | 1rem (16px) | heading-after, mobile feed gap |
| `--space-md` | 1.5rem (24px) | gutters, feed gaps, section-after |
| `--space-lg` | 2.5rem (40px) | large section breaks |
| `--space-xl` | 4rem (64px) | hero/story breaks |
| `--space-2xl` | 6rem (96px) | About section rhythm |

Plus layout aliases: `--content-padding-mobile` (= md, 24px), `--content-padding-tablet` (24px), `--content-padding-desktop` (1.75rem = 28px), `--content-heading-after` (= sm), `--content-section-gap` (= md).

**Verdict: keep this scale.** It's a clean 4-8-16-24-40-64-96 rhythm, tokens exist, and most sheets use them. The problems below are places where *overrides* fight the scale — the fix is deleting overrides, not inventing new values. No new tokens needed.

---

## Findings

### S-1 — Mobile container gutters collapse to 4–8px (P0, severity: high)

**Observed** (blog article, 375px):
- `main#swup` computed `padding-left: 4px`; `.post-content` `padding: 4px`
- First paragraph sits **9px** from the viewport edge (4 + 4 + rounding) — `screenshots/spacing/spacing-article-375-insets.png`
- Same on the travel project page and the search page footer container (`.site-footer .container` `pl: 4px`)
- At 768px: 24px/24px — token-faithful. Desktop 1440px: 28px — token-faithful.

**Root cause** (Inferred from rule analysis, selectors verified in browser):
`content-responsive.css` declares, inside `@media (max-width: 767px)` (line 13) and `@media (max-width: 399px)` (line 58):

```css
.container, main.container, main#swup.container { padding-left: 0.5rem; /* then 0.25rem */ }
```

The selector list **includes `main#swup.container`**, so it ties the specificity of main.css's `main#swup.container` rule (main.css:86–91) and — being in a later-loaded sheet — wins over the `max(1.25rem, var(--content-padding-mobile), env(safe-area-inset-left, 0))` floor. Result: 8px at ≤767px, 4px at ≤399px instead of the intended 24px floor (with the token's safe-area protection gone too, since the override replaces the whole `max()`).

The same blocks force `.post-content` / `.page-content` to `padding: 0.5rem` / `0.25rem`, overriding the token-faithful `--content-padding-mobile` from main.css:501–505.

**Why it matters**: 8px total gutter (4px each side at ≤399px) is below any comfortable reading inset; text nearly touches both the viewport edge and its card edge. This is the single worst spacing defect on the site and it affects *every* article, project page and the footer on small phones.

**Evidence**: `spacing-article-375-insets.png`, `spacing-article-375-4px-pad.png` (earlier capture).

### S-2 — Desktop prose line measure is unbounded (~105 chars) (P1, severity: medium-high)

**Observed** (blog article, 1440px): `.post-content p` width **1230px** at 18px font ≈ 105+ characters per line. No `max-width`/measure cap exists anywhere (checked computed styles + all `post-content` rules in both sheets).

**Why it matters**: optimal body-measure is 45–75 chars; 105+ measurably hurts reading speed and comprehension. At 768 the measure is fine (611px). This is a *spacing/containment* defect, not a type defect: the container is capped at 1400px but nothing inside it is.

**Evidence**: `spacing-article-1440-wide-measure.png`.

### S-3 — Card horizontal inset (8px) vs vertical inset (24–28px) imbalance (P1, severity: medium)

**Observed** (feed/work cards, all breakpoints identical):
- `.feed-card` computed `padding: 24px 0` (mobile) / `28px 0` (tablet+) — main.css:901 `padding: var(--content-padding-mobile) 0`
- `.feed-card .card-content` `padding: 0 var(--space-xs)` — main.css:916

So text inside a card sits **24px from the card's top edge but only 8px from its left/right edges**. On a bordered, rounded card (radius 16px) the 8px horizontal inset looks under-padded against the 24px vertical — the imbalance is visible on /work/ and the home feed.

**Inferred**: the `0` horizontal padding on `.feed-card` looks like it was meant to let `.card-content` own the horizontal inset, but `.card-content` got `--space-xs` (8px) instead of `--space-md` (24px).

### S-4 — h1 spacing differs per page type without reason (P2, severity: low-medium)

**Observed** (375px, computed):
| Page | h1 margin-bottom |
|---|---|
| /work/ | 16px (`h1` base, `--space-md`) |
| About | 8px (inherits `(max-width: 768px) .post-header h1 { margin-bottom: var(--space-xs) }`, enterprise.css:508–510) |
| blog article | 8px (same rule — *intended*: title sits close above its meta row) |
| project article | 8px (same rule) |

The mobile rule is deliberate for articles (h1 → meta line tight pairing) but About inherits it only because About reuses `.post-header`; its h1 is followed by a description paragraph, not a meta row, so the same 8px reads as cramped there. Desktop: work 16px vs about 16px (fine — `--content-heading-after`).

**Inferred**: acceptable everywhere except About, where the tight value was designed for a different context (see also F-20 in B-findings).

### S-5 — Home section rhythm uses three different inter-section values (P2, severity: low)

**Observed** (1440px and 375px, identical): between major sections the gaps are `hero→trust 16px` (trust section pt/pb 16), `→impact 40px` (`--space-lg`), `→CARE 64px` (`--space-xl`), `→latest 40px` (24px section margin + collapsed h2 mt 24). The *sequence* 16 → 40 → 64 → 40 has no ramp logic; each boundary was styled locally (premium-hero.css).

**Inferred**: partially intentional (CARE is the hero moment and deserves the biggest break) but the 16px hero→trust gap and the asymmetry (40 in, 24 out around CARE) are drift, not design. Mobile (`max-width: 768px` in premium-hero.css:1223) also drops the latest-feed card gap to 16px while /work/'s identical cards stay at 24px — the two pages show the same card component with different rhythm at the same viewport.

### S-6 — Search overlay: input row and results don't share an inset (P2, severity: low)

**Observed** (375px, overlay open):
- `.search-overlay-input-wrap` padding `8px/12px` (12px = the F-21 "12px island" in search-overlay.css — the only sheet still using raw 12px)
- results list left edge at x=9 while the input's left edge is at x=68 (input-wrap is width-capped and centered; the results column is not, so they don't align)
- result item inner padding `10px/12px`, `margin-bottom: 2px` (raw values)

**Inferred**: minor, but the misalignment between the search field and its results column is visible, and the 2px/10px/12px raw values are outside the token scale in the one component that never got tokenised (matches F-21's z-index/token findings for this file).

### S-7 — Verified clean (no action)

- **Gutters at ≥768px**: 24px (768) / 28px (1440) on every measured page — matches `--content-padding-*` exactly.
- **Article vertical rhythm**: `--content-section-gap` (24px) between every block; h2 `mt 24 / mb 16`; tables, blockquotes, code all 24. Excellent and tokenised.
- **About section rhythm**: every h2 `margin-top: 96px` (`--space-2xl`), `mb 24` — the most consistent page on the site.
- **Filter chips** (/work/): `min-height: var(--touch-target-min)` = 44px, `gap: var(--space-xs)`, `margin-top: var(--space-md)` — fully tokenised.
- **Footer**: `.site-footer` pt/pb 16px, mt 40px (`--space-lg`), inner grid gap 24px — tokenised and consistent. (Its *container* inherits the S-1 mobile 4px, tracked under S-1.)
- **Grid gaps**: `.feed-grid` = `--space-md` (24px) at all breakpoints per main.css:893–898; home's 16px at ≤768px is a scoped, deliberate tighter stack (premium-hero.css:1223) — downgraded from a finding during verification.

---

## Severity & priority summary

| ID | Finding | Pages affected | Severity | Effort |
|---|---|---|---|---|
| S-1 | Mobile gutter collapse (4px ≤399, 8px ≤767) via `main#swup.container` override | all articles, projects, search, footer | **P0** | S |
| S-2 | Desktop measure 1230px / ~105cpl, no cap | all articles + projects ≥1024px | **P1** | S |
| S-3 | Card inset 24/8 imbalance (v vs h) | home feed, /work/ | **P1** | S |
| S-4 | About h1 8px inherits article meta-pairing rule | About | P2 | S |
| S-5 | Home inter-section gaps 16/40/64/40 unpatterned | Home | P2 | S–M |
| S-6 | Search overlay misalignment + 12px raw island | search overlay | P2 | S |

Effort: S ≤ 1h, M ≤ half day.

---

## Correction plan (page-wise, in order)

Nothing below invents new values. Every fix either deletes an override so the *existing* token wins, or points one rule at an existing token.

### 1. Articles + projects + search + footer — fix S-1 (one PR, S)

In `content-responsive.css`, delete the `main.container, main#swup.container` selectors from both media blocks (lines 15–17, 59–61) — keep `.container` only if a tighter *non-main* container is truly wanted (recommend: delete the whole container block; `.single-post` and `.post-content` rules decide the final insets). Then delete the `.post-content`/`.page-content`/`.post-content > div`/`.content-callout` padding overrides in both blocks (lines 33–54, 75–81) and let `--content-padding-mobile` (24px, safe-area-aware `max()`) from main.css apply.

Net effect: mobile total gutter goes 4→24px at ≤399px, 8→24px at ≤767px; text inset inside the card goes 4→24px. Deletion-only; no new CSS. Verify: blog article at 375 shows `padding-left: 24px` on `main#swup` and `.post-content`.

### 2. All content pages ≥1024px — fix S-2 (one PR, S)

Add one rule (in enterprise.css, where post-header/post-content lives):

```css
.post-content > * { max-width: 72ch; }  /* or a --measure token if preferred */
```

 ponytail note: `72ch` at 18px ≈ 830–900px depending on the font; if a token is preferred for consistency with the scale, add `--measure: 72ch` to variables.css — one token, one rule. Keep tables/diagrams/mermaid full-width: scope as `.post-content > p, .post-content > h2, …` if the blanket selector clips something; verify with the healthcare article's tables and the rail infographic page before shipping.

### 3. Home feed + /work/ — fix S-3 (one PR, S)

`main.css:916` `.feed-card .card-content { padding: 0 var(--space-xs) }` → `padding: 0 var(--space-md)` (8→24px), matching the card's own vertical `--content-padding-*`. One-line change; both pages share the component so both get fixed. Visual check at 375/768/1440 for crowding (24px horizontal inset on a 342px-wide card at 768 leaves ~294px of text width — fine).

### 4. About — fix S-4 (one PR, S)

In about-page.css add `.post-header--about .post-header__about-text h1 { margin-bottom: var(--space-sm); }` (8→16px) so About opts out of the article meta-pairing rule it never meant to inherit. Or move the enterprise.css mobile rule to target `.post-header:not(.post-header--about) h1` — prefer the former (additive scoped rule beats widening an existing selector's blast radius).

### 5. Home — fix S-5 (one PR, S–M)

Decide the ramp once in premium-hero.css: hero→trust to `--space-md` (16→24), keep impact→CARE at `--space-xl` 64, set CARE→latest to `--space-xl` 64 (40→64, symmetric in/out around the hero moment) or both sides `--space-lg` 40 — pick one pattern and apply to both boundaries. Also align mobile: either give home's latest-feed the same `--space-md` gap as /work/ at 375, or accept "home stacks tighter" and document it in the file header. Recommendation: make them match (delete the 1223 override); /work/ at 375 with 24px gaps is the calmer read.

### 6. Search overlay — fix S-6 (one PR, S, optional with F-21)

Fold into the existing search-overlay.css tokenisation pass (roadmap 4.2): `12px → var(--space-xs)`-based paddings where 12 is meant as 8+4, results column inherits the same `max-width` + centring as the input-wrap so field and results align, `2px` item margin → `var(--space-2xs)`. Lowest priority; only P2 because the misalignment is subtle on mobile.

### Verification per PR (matches H-acceptance style)

1. Blog article at 375/390/768: `getComputedStyle(main#swup).paddingLeft === '24px'`; text ≥ 24px inside card edge (S-1).
2. Healthcare article + rail page at 1440: paragraph width ≤ ~900px, tables/diagrams unclipped (S-2).
3. /work/ + home at 375/1440: `.card-content` horizontal inset 24px (S-3).
4. About at 375: h1→description gap 16px (S-4).
5. Playwright baseline: existing 29 specs stay green; add the S-1 assertion as a new spec (`spacing.spec.js`) since it's the one with reader impact and a history of regressing via specificity.

### What I'm deliberately *not* recommending

- **No new spacing scale** — the 4/8/16/24/40/64/96 scale is right; ~100 raw values found in the sweep are mostly `max()` safe-area floors (1.25rem/1.75rem — legit), 56px header constants, and the S-6 island. Sweeping them to tokens is Wave-4-style hygiene, not reader impact.
- **No density redesign** — current density (one comfortable reading column, generous card padding) matches the executive audience. S-2 is the only readability complaint.
- **No rhythm changes to About or article interiors** — measured token-perfect; leave them.

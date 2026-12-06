# C. Responsive Behaviour Matrix

All rows **Observed** in live browser (localhost:50944, Hugo server, branch `experiment/mobile-native`) unless marked *static* (read from CSS) or *NV* (not verified).

## Viewport matrix

| Behaviour | ≤480 phones | 481–767 large phones | 768–1023 tablets | ≥1024 desktop |
|---|---|---|---|---|
| Primary nav | bottom-nav (fixed, glass) | bottom-nav | bottom-nav (420px, centered) | desktop-top-nav (481px); bottom-nav `display:none` |
| Desktop nav | hidden | hidden | hidden (`display:none` at 768, 820) | visible ≥1024 |
| Horizontal overflow | none (320: scrollW 309; 375: 364) | none | none (768: 757 of 768… measured 809 of 820; 1023: clean) | none (1024: 1013; 1440, 1920: 1909) |
| Hero width | 253px @320 | fits | 661px @768 | 909px @1024 → 1152px @1920 (container 1200px) |
| Hero avatar | `display:none` @375 | *static*: hidden below breakpoint | visible | visible |
| Work grid | 1 column (flex, gap 24px) | 1 column | *NV* (not measured) | *NV* (not measured) |
| Audio player bar | centered, **Rewind/Forward hidden (0×0)** | all controls 44px | centered 640px, all 44px | centered 640px, all 44px |
| Theme toggle | 44×44 | 44×44 | 44×44 | 44×44 |
| Carousel | *NV* | *NV* | *NV* | dots 14px visual; auto-advance IO-gated |
| Search overlay | opens, input focused, Escape closes | same | same | same |
| Code blocks | scroll inside `pre` (lines overflow pre, not page) | same | same | same |
| Tables | `overflow-x:auto` wrapper (`.table-scroll-wrapper`) | same | same | same |

## Boundary behaviour (767/768, 1023/1024)

| Width | Bottom nav | Desktop nav | Notes |
|---|---|---|---|
| 767 | visible | hidden | mobile behaviour |
| 768 | visible | hidden | **overlap zone**: 18 `max-width:768px` + 25 `min-width:768px` blocks both apply; no visible breakage (source order wins) — *Observed* |
| 1023 | visible | hidden | mobile behaviour |
| 1024 | hidden | visible | **overlap zone**: 3 `max-width:1024px` + 26 `min-width:1024px` blocks both apply; nav swap clean — *Observed* |

Breakpoints (brand guidelines): 480 / 768 / 1024. **Convention decision needed (Phase 3):** pick `max-width: 767.98px` + `min-width: 768px` (or `>=768` mobile-first only) so boundaries stop double-firing.

## Touch-target matrix (measured)

| Control | 375 | 768 | 1024+ | Verdict |
|---|---|---|---|---|
| Bottom nav items | 44×56 | 44×56 | n/a (hidden) | pass |
| Work filter chips | 44 h | 44 h | 44 h | pass |
| Work search input | 44 h | 44 h | 44 h | pass |
| Theme toggle | 44×44 | 44×44 | 44×44 | pass |
| Audio Play / Speed / Close | 44×44 | 44×44 | 44×44 | pass |
| Audio Rewind/Forward | **0×0** | 44×44 | 44×44 | **fail <480** |
| Carousel dots | *NV* mobile | *NV* | **14×14** | **fail (site 44px target; AA min 24px)** |
| Mermaid fullscreen btn | *NV* | *NV* | **36px h** | miss site target |
| Scroll-to-top | 44×44 | 44×44 | 44×44 | pass |

## Input modes

- **Keyboard:** Tab order starts at desktop nav; visible focus ring 2px solid `--focus-ring-color` (6.71:1 on dark bg, 6.14:1 in header — pass). Search overlay: opens via header button; input auto-focused; Escape closes and returns focus to body — *Observed*.
- **Touch:** bottom nav/scroll-to-top/theme/audio all ≥44px except rows marked fail above. Carousel IO-pause verified (advances only in viewport).
- **Reduced motion:** Chromium honors `prefers-reduced-motion` for programmatic `scrollTo({behavior:'smooth'})` (instant jump *Observed*). `scrollspy.js` does not check the media query itself — Safari/Firefox NV. CSS transitions have `@media (prefers-reduced-motion: reduce)` guards in care-story.css; coverage elsewhere NV.

## Theme behaviour

| State | Result |
|---|---|
| OS dark + site dark | correct |
| OS light + site light | correct |
| OS light + site dark | correct (manual `[data-theme]` wins) |
| **OS dark + site light** | **broken** — component boxes (TLDR et al.) render dark bg + near-black text (F-01) |
| Toggle click | full `location.reload()` every time (F-08) |
| First paint, dark users | light first paint; inline critical CSS has no dark rules (F-02) |

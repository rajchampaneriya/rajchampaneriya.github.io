# H. Acceptance Criteria & Test Plan

Given/When/Then for every P0/P1 fix (roadmap G waves 0–2), plus the Playwright project/spec additions that make them CI-verifiable. Baseline at audit start: 29 passed / 1 skipped / 0 failed.

## A. Playwright project matrix (config change — do first)

`hugo-site/playwright.config.js` currently has `chromium` (desktop) + `mobile` (375×812). Add:

```js
projects: [
  { name: 'chromium', use: devices['Desktop Chrome'] },
  { name: 'mobile',  use: { ...devices['iPhone 12'], viewport: { width: 375, height: 812 } } },
  { name: 'tablet',  use: { ...devices['iPad (gen 7)'], viewport: { width: 768, height: 1024 } } },   // boundary 768
  { name: 'dark',    use: { ...devices['Desktop Chrome'], colorScheme: 'dark' } },                    // OS-dark
]
```

Dark-theme *system-preference* test needs OS-dark (project `dark`); *manual* theme is just `localStorage.setItem('theme','dark')` in a fixture — no extra project needed.

## B. Acceptance criteria

### 1. F-01 theme mixing (P0, wave 1.1/1.2)

- **Given** OS colour scheme is dark **and** the site theme is toggled to light **when** I open any article with a TLDR/pros-cons/ADR/SSE/tech-characteristics/rail box **then** the box background is a light token value (`--color-surface` family) and text is dark — ratio ≥4.5:1 (measure with the audit's luminance function).
- **Given** OS dark + site dark, or OS light + site light, or OS light + site dark **when** the same boxes render **then** each passes the same ≥4.5:1 check (no regression in the three currently-working combos).

### 2. F-02 critical CSS drift (P0, wave 1.3)

- **Given** a cold load of `/` under Slow-4G + 4×CPU emulation **when** I sample the hero's bounding box at first paint and again after full CSS applies **then** left/width differ by ≤16px.
- **Given** localStorage theme is dark **when** the first paint happens **then** page background is already dark (no light flash; assert `--color-bg` in the inline block equals variables.css value `hsl(220,14%,96%)` light / dark value for dark).

### 3. F-03/F-04 contrast tokens (P1, wave 2.1)

- **Given** light theme **when** computing contrast of `--color-text-meta` and `--color-brand-dim` against `--color-bg` and `--color-surface` **then** all four pairs ≥4.5:1.
- **Given** dark theme **when** computing contrast of `--color-on-brand` on `--color-brand` **then** ≥4.5:1; `--color-brand-dim` on bg/surface ≥4.5:1.

### 4. F-07 audio controls on mobile (P1, wave 2.2)

- **Given** viewport 375×812 and audio playing **when** I query the Rewind and Forward buttons **then** each has a ≥44px hit box (allow visual glyph smaller, hit area counted from padding/pseudo-element).
- **Given** 768 and 1024 viewports **when** the same check runs **then** still ≥44px (regression guard).

### 5. F-05 carousel dots (P1, wave 2.3)

- **Given** the stock-market-simulator page at any touch-classified viewport **when** I query each `.screenshot-carousel-dot` hit area **then** ≥44px min dimension.

### 6. F-06 Mermaid fullscreen dialog (P1, wave 2.4)

- **Given** the passkey-flow page **when** I click the fullscreen button **then** the dialog has `role="dialog"`, `aria-modal="true"`, an accessible name, and focus is inside it.
- **Given** the dialog is open **when** I press Tab repeatedly **then** focus never leaves the dialog.
- **Given** the dialog is open **when** I press Escape **then** the dialog closes and focus returns to the trigger.
- **Given** the dialog is open **when** I query its buttons **then** each hit area ≥44px tall.

### 7. F-08 theme toggle reload (P0-adjacent quick win, wave 0.1)

- **Given** any page with audio playing **when** I click the theme toggle **then** `performance.getEntriesByType('navigation')[0].type` is still the original type (no 'reload'), audio continues playing, and scroll position is preserved.

### 8. F-09 banner payload (P1, wave 0.2)

- **Given** a cold load of `/` **when** I sum transferSize of all resources **then** total < 350KB and no single image > 150KB.

### 9. F-10 scrollspy offset (P2 but user-visible, wave 3.1)

- **Given** the graph article at 1440×900 **when** I click the last scrollspy link and wait for scroll to settle **then** the active link's text matches the clicked link's text (active state follows the click, not the previous section).

## C. Proposed Playwright specs

| Spec file | Covers | Sketched cases |
|---|---|---|
| `tests/theme-mix.spec.js` *(new)* | 1 | colorScheme dark + localStorage light → tldr/pros/adr backgrounds light-family; 4 combos contrast ≥4.5 (uses inline luminance helper); toggle keeps playing audio + no reload entry |
| `tests/critical-css.spec.js` *(new)* | 2 | block async stylesheets (route abort) → hero box ≈ loaded box within 16px; dark localStorage → inline `--color-bg` is dark value |
| `tests/contrast.spec.js` *(new)* | 3 | compute token pairs from `:root`/`[data-theme]` computed styles in both themes ≥4.5 |
| `tests/audio-player.spec.js` *(extend)* | 4 | 375/768/1024: all five controls ≥44px; play persists across theme toggle |
| `tests/carousel.spec.js` *(extend)* | 5 | dots ≥44px hit area; IO pause behaviour (existing spec already covers advance) |
| `tests/mermaid-fullscreen.spec.js` *(new)* | 6 | role/aria/focus-trap/Escape/44px |
| `tests/scrollspy.spec.js` *(extend existing scrollspy-mobile)* | 9 | active link follows click at 1440; reduced-motion: programmatic scroll is instant (`prefers-reduced-motion` emulation) |
| `work-hub.spec.js`, `care-story.spec.js`, `travel-and-transport.spec.js` | regression | run unchanged under new `tablet` + `dark` projects — any failure there is a boundary/theme regression caught free |

## D. Manual verification checklist (once per wave, 15 min)

Not automatable cheaply — do by hand before shipping each wave:

1. Real iPhone Safari + Android Chrome: hero, /work/ filters, audio Listen, theme toggle (no reload flash).
2. OS dark + manual light on a real device (F-01 reproduction environment) — until `theme-mix.spec.js` passes reliably.
3. Screen-reader pass (VoiceOver): search overlay announce, Mermaid dialog name + close button, work-hub status announcements (aria-live already present).
4. Slow-4G DevTools throttling: home first paint vs settled layout (F-02 visual check).

## E. Exit criteria for the engagement

- All P0/P1 findings fixed and their Given/When/Then cases green in CI under all four projects.
- No regression in the 29-test baseline (plus extensions added above).
- Field/lab numbers recorded once after Wave 1: LCP, CLS, TBT on home (lab-throttled label).

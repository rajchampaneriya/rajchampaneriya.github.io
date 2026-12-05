# F. Loading Spec

Goal: every reader task works at the same quality tier on mobile/tablet/desktop, both themes. Measured basis: audit findings F-02, F-08, F-09, F-14, F-15. Lab values below were taken on unthrottled localhost (labelled lab-unthrottled); they rank problems, they do not predict field numbers. Field targets from the brief: LCP ≤2.5s, CLS ≤0.1, INP ≤200ms.

## 1. Critical CSS (P0 — fixes F-02)

Current: inlined critical.css is light-only; token values drift from variables.css (`--color-bg` 14%→20% lightness, `--home-padding-mobile` space-sm→content-padding-mobile); async full CSS then reflows the hero (measured: left 392→138px, width 640→1152px).

Spec:
- Critical CSS = real token sheet + both theme blocks (`:root` light + `[data-theme="dark"]`; theme-init.js guarantees the attribute pre-paint). Rebuild it from the shipped `variables.css`, ideally generated, not hand-maintained.
- Above-the-fold layout for each template (home, work hub, article, project, about) must match between critical and full CSS: same padding tokens, same grid/flex containers, same font sizes. The async sheet may only *add* below-the-fold rules.
- Acceptance: hero's position at first paint within 16px of its post-load position (lab, Slow 4G emulation); no light→dark flash for dark users; CLS ≤0.1 on home.

## 2. Hero banner image (P1 — fixes F-09)

Current: `home-page-banner 1.png`, 1,555,020 bytes PNG, referenced 4× in premium-hero.css backgrounds + preloaded in baseof.html. Measured transfer 1,518.6KB on every home visit. It is decorative (CSS background), not the LCP element (LCP is `care-story__question` text).

Spec:
- Convert to WebP/AVIF target ≤150KB (it's a decorative gradient-style banner; 10:1 reduction is realistic). `cwebp -q 70` first attempt; if it still exceeds budget, a CSS gradient can replace it entirely — compare both.
- Remove the `<link rel="preload">` once it's a background (backgrounds don't need preload hints; preload currently steals bandwidth from the LCP path).
- Acceptance: home total transfer drops from ~1.7MB to <350KB; LCP resource starts loading before 500ms of nav start (throttled lab).

## 3. Theme switching (P1 — fixes F-08)

Current: toggle triggers `location.reload()` (measured: `performance.navigationType === 'reload'` on every toggle).

Spec:
- Delete the reload. `setTheme()` in app.js already updates `data-theme`, theme-color meta, icon, aria-label. Verify the meta `page-github-repo`, nav active state, and audio player survive a same-page theme swap (they should — none read theme), then remove the baseof.html handler.
- Acceptance: toggle flips theme in <100ms without navigation; audio keeps playing; scroll position preserved; `performance.navigationType` stays 'navigate'/'traverse'.

## 4. Third-party dependencies (P2 — fixes F-14, F-15)

Current: Swup, Mermaid v11, Fuse 7.0, DOMPurify 3.1.7 load from jsdelivr. Swup failure throws in app.js line 3 → all page features die. Search failure is silent (`console.error` only).

Spec:
- Bundle locally via Hugo js.Build (swup and mermaid are already npm deps in package.json; add fuse.js + dompurify). Same versions, vendored files under the theme's asset pipeline. CDN removed.
- Dependency-init failures must degrade visibly: search shows "Search unavailable right now" in the overlay; Swup failure falls back to normal MPA navigation (it already degrades to real links — just don't `throw`; wrap init in a feature check).
- Acceptance: with network requests to CDNs blocked, all pages still navigate (real links), search shows its unavailable state, Mermaid blocks show the pre-render code fence (current no-JS behaviour).

## 5. Fonts & preloads

Current: Outfit + Playfair Display variable fonts via @fontsource, preloaded; `swap` display. No metric overrides detected (no FOUT shift findings).

Spec: keep. Only addition: once critical CSS matches the real sheet (§1), re-measure; if font swap still moves text, add `size-adjust`/ascent overrides. No speculative work now.

## 6. JS boot order (unchanged design, documented)

theme-init.js (blocking, tiny) → critical CSS inline → async full CSS → app.js module: Swup init → feature inits on `DOMContentLoaded` + Swup `page:view` (scrollspy, work hub, CARE, carousels, audio re-detect). Inline scripts in swapped content never run — all page features must keep registering from app.js (current pattern, keep).

## 7. Measurement protocol (for Phase 3 verification)

- Lab: Playwright, Chrome, Slow 4G + 4× CPU throttle, cold cache, both themes; record LCP, CLS, TBT (INP proxy), total transfer. Label all numbers "lab-throttled".
- Field (later): enable Chrome RUM or simple `sendBeacon` paint metrics if wanted; not part of this engagement's phases.

Priority for delivery: §1 critical CSS → §3 theme reload → §2 banner → §4 bundling. §1 and §3 unlock the biggest perceived-speed wins for the least code.

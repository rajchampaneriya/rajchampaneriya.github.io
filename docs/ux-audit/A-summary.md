# A. Executive Summary

**Scope audited:** home, /work/ (+ filters/search), /about/, 2 articles, 3 projects; header/nav, audio player, search overlay, CARE story, Mermaid viewer, carousel, footer. Viewports 320–1920 incl. 767/768/1023/1024 boundaries; light + dark; keyboard + touch. Baseline e2e: 29 passed, 1 skipped, 0 failed.

**Top 5 problems**

1. **Theme mixing bug (P0):** with OS set to dark and site toggled to light, component boxes (TLDR, pros/cons, ADR verdict, SSE, tech-characteristics, rail) render dark backgrounds with near-black text — unreadable. Cause: un-scoped `@media (prefers-color-scheme: dark)` blocks in six extended CSS files. Observed, measured (`rgba(32,44,60,.4)` bg + `rgb(21,28,40)` text).
2. **Critical/async CSS drift (P0):** inlined critical CSS is light-only and uses drifted tokens (`--color-bg` 14%→20% lightness, `--home-padding-mobile` 1rem→1.5rem). Full CSS arrival moves the hero 254px left and 512px wider; dark users additionally get a light first paint that flips.
3. **Contrast failures (P1):** light-mode meta text 3.76–3.93:1, brand-dim 3.63:1; dark-mode text-on-brand 2.84:1, brand-dim 4.09:1 — all below AA.
4. **Controls below target size (P1):** carousel dots 14px, Mermaid fullscreen button 36px/26px high, and Rewind/Forward audio controls completely hidden (0×0) below 480px.
5. **Heavy, fragile page load (P1):** 1.52MB hero PNG preloaded on every visit; search/Mermaid/Swup load from CDN with no fallback (silent failure offline); every theme toggle triggers a full `location.reload()`.

Layout is otherwise solid: no horizontal overflow at any tested width; nav/audio targets mostly ≥44px; work-hub filters, shareable URLs, search and carousel all function correctly in both themes.

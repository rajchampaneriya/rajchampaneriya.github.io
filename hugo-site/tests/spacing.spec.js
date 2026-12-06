const { test, expect } = require('@playwright/test');

// Vertical rhythm guard. The rendered gap between consecutive content blocks
// must land on the token scale (variables.css:115-123, plus the 28px desktop
// gutter). First failures are expected: review the baseline snapshots before
// changing anything. Snapshots record what was measured; they are not truth.

const SCALE = [0, 4, 8, 16, 24, 28, 40, 64, 96];

test.describe('Spacing: vertical gaps follow the scale', () => {
  for (const [slug, path] of [['home', '/'], ['work', '/work/'], ['about', '/about/']]) {
    test(`Given ${path}, then vertical gaps follow the scale`, async ({ page }, testInfo) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const gaps = await page.evaluate(() => {
        const els = [...document.querySelectorAll('main :is(h1,h2,h3,p,li,img,pre,table,button)')]
          .filter(e => e.checkVisibility() && e.getBoundingClientRect().height)
          .map(e => ({ e, r: e.getBoundingClientRect() }))
          .sort((a, b) => a.r.top - b.r.top);
        const name = e => `${e.tagName}.${e.classList[0] || ''} "${e.textContent.trim().slice(0, 25)}"`;
        const out = [];
        let prev = els[0];
        for (const cur of els.slice(1)) {
          const px = Math.round(cur.r.top - prev.r.bottom);
          if (px > 0) out.push({ px, from: name(prev.e), to: name(cur.e) });
          if (cur.r.bottom > prev.r.bottom) prev = cur;
        }
        return out;
      });
      const bad = gaps.filter(g => !SCALE.some(s => Math.abs(g.px - s) <= 2));
      expect.soft(bad).toEqual([]);
      expect(JSON.stringify(gaps, null, 1)).toMatchSnapshot(`gaps-${testInfo.project.name}-${slug}.txt`);
    });
  }
});

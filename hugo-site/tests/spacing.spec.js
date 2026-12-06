const { test, expect } = require('@playwright/test');

const SCALE = [0, 4, 8, 16, 24, 28, 40, 64, 96];

// Runs in the browser: sibling gaps and vertical padding inside <main>.
function measure(scale) {
  const mark = px => (scale.some(s => Math.abs(px - s) <= 2) ? '' : ' !off-scale');
  const name = e => {
    const cls = [...e.classList].find(c => !/^(in-view|scroll-reveal)/.test(c));
    return e.tagName.toLowerCase() + (cls ? '.' + cls : '');
  };
  const inFlow = e => {
    const s = getComputedStyle(e);
    return e.checkVisibility() && e.getBoundingClientRect().height > 0 &&
      !['absolute', 'fixed', 'sticky'].includes(s.position) && s.display !== 'inline';
  };
  const lines = new Set();
  const main = document.querySelector('main');
  for (const parent of [main, ...main.querySelectorAll('*')]) {
    if (parent.closest('[data-care-story], svg, pre, table')) continue;
    if (!parent.checkVisibility()) continue;
    const s = getComputedStyle(parent);
    for (const side of ['Top', 'Bottom']) {
      const px = Math.round(parseFloat(s['padding' + side]));
      if (px) lines.add(`${name(parent)} padding-${side.toLowerCase()} ${px}${mark(px)}`);
    }
    const kids = [...parent.children].filter(inFlow);
    for (let i = 1; i < kids.length; i++) {
      if (kids[i].matches('[data-care-story]') || kids[i - 1].matches('[data-care-story]')) continue;
      const a = kids[i - 1].getBoundingClientRect();
      const b = kids[i].getBoundingClientRect();
      const px = Math.round(b.top - a.bottom);
      if (px < 0) continue; // side by side or overlapping
      lines.add(`${name(parent)}: ${name(kids[i - 1])} -> ${name(kids[i])} ${px}${mark(px)}`);
    }
  }
  return [...lines].sort().join('\n') + '\n';
}

test.describe('Spacing rhythm', () => {
  for (const [slug, path] of [['home', '/'], ['work', '/work/'], ['about', '/about/']]) {
    test(`Given ${path}, when it settles, then spacing matches the approved baseline`, async ({ page }, testInfo) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path);
      await page.addStyleTag({
        content: '*{animation:none!important;transition:none!important}.scroll-reveal{transform:none!important;opacity:1!important}',
      });
      await page.evaluate(async () => {
        await document.fonts.ready;
        const imgs = [...document.querySelectorAll('main img')];
        imgs.forEach(i => (i.loading = 'eager'));
        await Promise.all(imgs.map(i => i.decode().catch(() => {})));
      });
      const report = await page.evaluate(measure, SCALE);
      expect(report).toMatchSnapshot(`spacing-${testInfo.project.name}-${slug}.txt`);
    });
  }
});

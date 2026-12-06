const { test, expect } = require('@playwright/test');

// Blank space beside the text is invisible to the vertical spacing checks.
// This checks the other axis: on desktop, prose fills the card it sits in.
test.describe('Article column', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('Given a blog article on desktop, then the prose fills its card and lines up with the title', async ({ page }) => {
    await page.goto('/blog/2026/02/india-tech-2-0/');
    const box = sel => page.locator(sel).first().boundingBox();
    const card = await box('.post-content');
    const para = await box('.post-content > p');
    const title = await box('.post-header');
    const padding = await page.locator('.post-content').evaluate(e => {
      const s = getComputedStyle(e);
      return parseFloat(s.paddingLeft) + parseFloat(s.paddingRight);
    });
    expect(para.width / (card.width - padding)).toBeGreaterThan(0.9);
    expect(Math.abs(title.x - card.x)).toBeLessThanOrEqual(2);
  });
});

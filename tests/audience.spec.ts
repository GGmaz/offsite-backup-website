import { test, expect } from '@playwright/test';

test('Serbian audience cards link to existing sections without overflow', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('#audience article');
  await expect(cards).toHaveCount(3);
  await expect(page.locator('#audience a')).toHaveText(['Zatražite procenu prostora', 'Proverite kompatibilnost', 'Pogledajte pakete']);
  for (const [index, target] of ['#contact', '#contact', '#pricing'].entries()) {
    await expect(cards.nth(index).locator('a')).toHaveAttribute('href', target);
    await expect(page.locator(target)).toHaveCount(1);
  }
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 375, 768, 864, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    expect(await page.locator('#audience').evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  }
  await page.goto('/en/');
  await expect(page.locator('#audience')).toHaveCount(0);
});

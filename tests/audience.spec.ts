import { test, expect } from '@playwright/test';

test('Serbian audience cards link to the inspection page and existing sections without overflow', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('#audience article');
  await expect(cards).toHaveCount(3);
  await expect(page.locator('#audience a')).toHaveText(['Backup snimaka tehničkog pregleda', 'Proverite kompatibilnost', 'Pogledajte pakete']);
  for (const [index, target] of ['/backup-snimaka-tehnickog-pregleda/', '#contact', '#pricing'].entries()) {
    await expect(cards.nth(index).locator('a')).toHaveAttribute('href', target);
    if (target.startsWith('#')) await expect(page.locator(target)).toHaveCount(1);
  }
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 375, 768, 864, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    expect(await page.locator('#audience').evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  }
  await cards.first().locator('a').click();
  await expect(page).toHaveURL(/\/backup-snimaka-tehnickog-pregleda\/$/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://ebackup.pro/backup-snimaka-tehnickog-pregleda/');
  await expect(page.locator('.risks article')).toHaveCount(3);
  await page.locator('input[type="range"]').press('ArrowRight');
  await expect(page.locator('output')).toHaveText('10:25');
  await expect(page.locator('dialog')).toHaveCount(0);
  await page.getByRole('link', { name: 'Zatražite ponudu', exact: true }).first().click();
  await expect(page.locator('#package')).toHaveValue('consultation');
  await expect(page.locator('#message')).toHaveValue(/tehničkog pregleda/);
  await page.goto('/en/');
  await expect(page.locator('#audience')).toHaveCount(0);
});

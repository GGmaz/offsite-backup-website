import { test, expect } from '@playwright/test';

for (const javaScriptEnabled of [true, false]) {
  test.describe(`Legacy English link with JavaScript ${javaScriptEnabled ? 'enabled' : 'disabled'}`, () => {
    test.use({ javaScriptEnabled });
    test('opens the canonical English page', async ({ page }) => {
      await page.goto('/index-en.html', { waitUntil: 'commit' });
      await expect(page).toHaveURL('/en/');
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://ebackup.pro/en/');
    });
  });
}

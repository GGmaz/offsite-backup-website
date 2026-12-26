import { test, expect } from '@playwright/test';

const disasterMessage =
  'Please send me a quote for offsite backup and recovery after a fire, flood, earthquake or equipment theft. How would we restore our data to replacement equipment?';

test('English topics preserve language, scenario and quote context', async ({ page, request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const [selector, topic, message, label] of [
    ['.risk-grid a', 'ransomware-protection', /ransomware/, '09:00'],
    ['.risk-grid a:nth-child(2)', 'disaster-recovery', disasterMessage, 'Flood'],
    ['.risk-grid a:nth-child(3)', 'disaster-recovery', disasterMessage, 'Theft'],
    ['#audience a', 'vehicle-inspection-video-backup', /vehicle inspection/, ''],
  ] as const) {
    await page.goto('/en/');
    await expect(page.locator('#capacity-title')).toContainText('15 TB');
    await expect(page.locator('#audience article')).toHaveCount(3);
    await page.locator(selector).first().click();
    const url = 'https://ebackup.pro/en/' + topic + '/';
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', url);
    await expect(page.locator('link[hreflang=en]')).toHaveAttribute('href', url);
    expect(sitemap).toContain('<loc>' + url + '</loc>');
    if (label) await expect(page.locator('[aria-pressed=true]')).toHaveText(label);
    else await expect(page.getByRole('combobox').nth(1)).toHaveValue('10:24');
    const viewport = page.viewportSize()!;
    for (const width of [320, 375, 390, 1440]) {
      await page.setViewportSize({ width, height: 820 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
    await page.setViewportSize(viewport);
    const main = page.getByRole('main');
    await main.getByRole('link', { name: 'Request a quote', exact: true }).click();
    await expect(page.locator('#message')).toHaveValue(message);
    await expect(page.locator('#package')).toHaveValue('consultation');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  }
});

import { test, expect } from '@playwright/test';

test('Serbian risk cards open recovery examples and preserve contact links', async ({ page,request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const cards = page.locator('.risk-grid a');
  await page.goto('/');
  await expect(cards).toHaveCount(3);
  const viewport = page.viewportSize()!;
  for (const width of [320,390,768,864,1200]) {
    await page.setViewportSize({ width, height: 850 });
    expect(await page.locator('.risks').evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  }
  await page.setViewportSize(viewport);
  for (const [index, label] of ['09:00','Poplava','Krađa'].entries()) {
    await cards.nth(index).click();
    await expect(page.locator('[aria-pressed=true]')).toHaveText(label);
    const url = 'https://ebackup.pro' + new URL(page.url()).pathname;
    expect(sitemap).toContain('<loc>' + url + '</loc>');
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href',url);
    await page.locator('.tabs button').last().click();
    await expect(page.locator('.widget p')).toContainText(index ? 'Objekat' : '11:00');
    await page.locator('summary').nth(1).click();
    await expect(page.locator('details').nth(1).locator('p')).toBeVisible();
    await expect(page.locator('dialog')).toHaveCount(0);
    await page.getByRole('link', { name: 'Zatražite ponudu', exact: true }).last().click();
    await expect(page.locator('#package')).toHaveValue('consultation');
    await expect(page.locator('#message')).toHaveValue(index ? /zamensku opremu/ : /ransomware/);
    await expect(page.locator('#contact')).toBeVisible();
    await page.goto('/');
  }
  await page.goto('/en/');
  await expect(cards).toHaveCount(0);
  await expect(page.locator('.service-card')).toHaveCount(3);
});

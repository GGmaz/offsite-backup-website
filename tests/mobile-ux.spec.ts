import { test, expect } from '@playwright/test';

for (const en of [false, true]) {
  test(`Mobile solutions, contact and scenario persistence (${en ? 'en' : 'sr'})`, async ({page}) => {
    const home = en ? '/en/' : '/';
    await page.emulateMedia({reducedMotion: 'reduce'});
    await page.setViewportSize({width:320,height:568});
    await page.goto(home);
    await page.locator('.menu-toggle').click();
    const links = page.locator('.mobile-drawer .solutions a:visible');
    await expect(links).toHaveCount(3);
    await links.first().click();
    const controls = page.locator('main select, main button:visible');
    await expect(page.getByRole('combobox')).toHaveCount(3);
    for (const control of await controls.all()) {
      expect((await control.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    }
    await page.locator('.menu-toggle').click();
    await page.locator('#main-nav .header-actions > a').click();
    await expect(page.locator('#inquiry-context')).toContainText(en ? 'Vehicle inspection' : 'tehničkog pregleda');
    await expect(page.locator('#full-name')).toBeInViewport({ratio:1});
    await expect.poll(() => page.locator('#message').evaluate(el => el.scrollHeight - el.clientHeight)).toBeLessThanOrEqual(1);
    await page.goto(home);
    await page.locator('.risk-grid a').last().click();
    const selected = page.locator('button[aria-pressed=true]');
    await expect(selected).toHaveText(en ? 'Theft' : 'Krađa');
    await page.locator('main a[href="#tok"]').click();
    await expect(page).toHaveURL(/#tok$/);
    await expect(selected).toHaveText(en ? 'Theft' : 'Krađa');
  });
}

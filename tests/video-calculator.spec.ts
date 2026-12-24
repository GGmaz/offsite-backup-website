import { expect, test } from '@playwright/test';

const routes = [
  { path: '/kalkulator-backupa/', alternate: '/en/video-backup-calculator/', pricing: '/#pricing', lang: 'sr-Latn',
    heading: 'Kalkulator za backup snimaka', defaultStorage: '7,3 TB', durationLabel: 'Trajanje slanja',
    largeStorage: '18,25 TB', cameraStorage: '10,512 TB', switchLanguage: 'English', comparePricing: 'Uporedite pakete i cene' },
  { path: '/en/video-backup-calculator/', alternate: '/kalkulator-backupa/', pricing: '/en/#pricing', lang: 'en',
    heading: 'Video backup calculator', defaultStorage: '7.3 TB', durationLabel: 'Upload time',
    largeStorage: '18.25 TB', cameraStorage: '10.512 TB', switchLanguage: 'Srpski', comparePricing: 'Compare plans and pricing' },
] as const;

for (const route of routes) {
  test(`Pricing and the video calculator link to each other (${route.lang})`, async ({ page }, testInfo) => {
    await page.setViewportSize(testInfo.project.name === 'phone' ? { width: 320, height: 812 } : { width: 1280, height: 900 });
    await page.goto(route.pricing);
    const calculator = page.locator('#pricing .section-intro').getByRole('link', { name: route.heading });
    await expect(calculator).toHaveAttribute('href', route.path);
    await expect(calculator).toBeVisible();
    expect((await calculator.boundingBox())?.height).toBeGreaterThanOrEqual(44);
    await calculator.click();
    await expect(page).toHaveURL(route.path);
    const pricing = page.getByRole('link', { name: route.comparePricing });
    await expect(pricing).toHaveAttribute('href', route.pricing);
    await expect(pricing).toBeVisible();
    expect((await pricing.boundingBox())?.height).toBeGreaterThanOrEqual(44);
    await pricing.click();
    await expect(page).toHaveURL(route.pricing);
    await expect(page.locator('#pricing-heading')).toBeVisible();
  });

  test(`Video calculator estimates and contact handoff (${route.lang})`, async ({ page }, testInfo) => {
    let submissions = 0;
    await page.route('https://formspree.io/**', request => {
      submissions++;
      return request.abort();
    });
    if (testInfo.project.name === 'phone') {
      await page.setViewportSize({ width: route.lang === 'en' ? 390 : 320, height: 812 });
    } else {
      await page.setViewportSize({ width: 1280, height: 900 });
    }
    await page.goto(route.path);
    await expect(page.getByRole('heading', { level: 1, name: route.heading })).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('lang', route.lang);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://ebackup.pro' + route.path);
    await expect(page.locator('link[rel="alternate"]').filter({ visible: false }).first()).toBeAttached();
    await expect(page.locator(`link[rel="alternate"][href="https://ebackup.pro${route.alternate}"]`).first()).toBeAttached();

    const storage = page.locator('[data-storage]');
    const duration = page.locator('[data-duration]');
    const speed = page.locator('[data-field="uploadMbps"]');
    const fit = page.locator('[data-fit]');
    const daily = page.locator('[data-field="daily"]');
    const reserve = page.locator('[data-field="reserve"]');
    const prepare = page.locator('[data-prepare]');
    const message = page.locator('#message');

    await expect(storage).toHaveText(route.defaultStorage);
    await expect(speed).toHaveValue('10');
    await expect(duration).toHaveText('4 h 27 min');
    await expect(fit).toHaveText('Premium');
    await reserve.fill('10');
    await expect(duration).toHaveText('4 h 27 min');
    await expect(storage).not.toHaveText(route.defaultStorage);
    await reserve.fill('0');

    await speed.fill('1');
    await expect(duration).toHaveText('44 h 27 min');
    await expect(page.locator('[data-slow-upload]')).toBeVisible();
    await daily.fill('10.8');
    await expect(duration).toHaveText('24 h');
    await expect(page.locator('[data-slow-upload]')).toBeHidden();
    await daily.fill('20');
    await speed.fill('25,5');
    await expect(duration).toHaveText('1 h 45 min');
    await speed.fill('3000');
    await expect(duration).toHaveText('< 1 min');
    await speed.fill('10.0');
    await expect(duration).toHaveText('4 h 27 min');

    await daily.fill('13,698630136986');
    await expect(fit).toHaveText('Standard');
    await daily.fill('13,69864');
    await expect(storage).toHaveText('> 5 TB');
    await expect(fit).toHaveText('Premium');
    await daily.fill('41.0959');
    await expect(storage).toHaveText('> 15 TB');
    await daily.fill('50');
    await expect(storage).toHaveText(route.largeStorage);

    await speed.fill('0');
    await expect(storage).toHaveText('—');
    await expect(duration).toHaveText('—');
    await expect(prepare).toBeHidden();
    await expect(page.locator('#calculator-error')).toBeVisible();
    await speed.fill('10');
    await prepare.click();
    await expect(page.locator('#contact-heading')).toBeFocused();
    await expect(page.locator('#package')).toHaveValue('consultation');
    await expect(message).toHaveValue(new RegExp(route.largeStorage.replace('.', '\\.')));
    await expect(message).toHaveValue(/10 Mb\/s/);
    await expect(message).toHaveValue(new RegExp(route.durationLabel + ': 11 h 7 min'));

    await message.fill('Custom inquiry text');
    await daily.fill('20');
    await prepare.click();
    await expect(message).toHaveValue('Custom inquiry text');
    await expect(page.locator('[data-append]')).toBeVisible();
    await page.locator('[data-append]').click();
    await expect(message).toHaveValue(/^Custom inquiry text/);
    await expect(message).toHaveValue(new RegExp(route.defaultStorage.replace('.', '\\.')));
    await expect(page.locator('#package')).toHaveValue('Premium');

    await page.locator('[data-mode="cameras"]').click();
    await expect(storage).toHaveText(route.cameraStorage);
    await expect(page.locator('[data-transfer]')).toHaveText(route.lang === 'en' ? '28.8 GB' : '28,8 GB');
    await expect(duration).toHaveText('6 h 24 min');
    await expect(page.locator('[data-field="daily"]')).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
    await page.locator('footer').getByRole('link', { name: route.switchLanguage }).click();
    await expect(page).toHaveURL(route.alternate);
    await expect(page.locator('[data-mode="cameras"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(speed).toHaveValue('10');
    await expect(duration).toHaveText('6 h 24 min');
    expect(submissions).toBe(0);
  });

  test(`Legacy calculator inputs carry over without reusing upload hours (${route.lang})`, async ({ page }) => {
    await page.addInitScript(() => {
      sessionStorage.setItem('video-backup-calculator-v1', JSON.stringify({
        mode: 'daily',
        fields: { daily: '36', days: '365', reserve: '10', upload: '2' },
      }));
    });
    await page.goto(route.path);
    await expect(page.locator('[data-field="daily"]')).toHaveValue('36');
    await expect(page.locator('[data-field="reserve"]')).toHaveValue('10');
    await expect(page.locator('[data-field="uploadMbps"]')).toHaveValue('10');
    await expect(page.locator('[data-duration]')).toHaveText('8 h');
  });
}

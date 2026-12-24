import { expect, test } from '@playwright/test';
const topics = [
  ['backup-snimaka-tehnickog-pregleda', 'vehicle-inspection-video-backup'],
  ['zastita-podataka-od-ransomware-napada', 'ransomware-protection'],
  ['oporavak-podataka-posle-katastrofe', 'disaster-recovery'],
];

for (const en of [false, true]) {
  const locale = en ? 'en' : 'sr';
  const home = en ? '/en/' : '/';
  const otherHome = en ? '/' : '/en/';
  const guide = en ? '/en/backup-guide/' : '/vodic-za-backup-podataka/';
  const about = en ? '/en/about/' : '/o-nama/';
  const topicRoutes = Object.values(topics).map(([srPath, enPath]) => home + (en ? enPath : srPath) + '/');

  test(`Global navigation and topic routes (${locale})`, async ({ page }) => {
    const errors: Error[] = [];
    page.on('pageerror', error => errors.push(error));
    await page.setViewportSize({ width: 1024, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(home);
    const nav = page.locator('#main-nav');
    const details = nav.locator('.solutions');
    const disclosure = details.locator('summary');
    const toggle = page.locator('.menu-toggle');
    await expect(toggle).toBeHidden();
    await expect(nav.locator('.nav-links a:visible')).toHaveCount(3);
    await expect(nav.locator('.nav-links a:visible')).toHaveText(en ? ['Pricing', 'Backup guide', 'About us'] : ['Paketi i cene', 'Vodič', 'O nama']);
    await expect(disclosure).toHaveText(en ? 'Solutions' : 'Rešenja');
    if (await page.evaluate(() => navigator.maxTouchPoints > 0)) await disclosure.tap();
    else await disclosure.click();
    await expect(details.locator('a:visible')).toHaveCount(4);
    await expect(details.locator('a').first()).toHaveAttribute('href', '#about');
    for (const [index, route] of topicRoutes.entries()) {
      await expect(details.locator('a').nth(index + 1)).toHaveAttribute('href', route);
    }
    await page.keyboard.press('Tab');
    await expect(details.locator('a').first()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(disclosure).toBeFocused();
    await expect(details.locator('a').first()).toBeHidden();
    await disclosure.press('Space');
    await page.locator('.wordmark').click();
    await expect(details.locator('a').first()).toBeHidden();
    for (const route of [guide, about]) {
      await page.goto(route);
      await expect(nav.locator('.nav-links a[aria-current=page]')).toHaveAttribute('href', route);
    }

    for (const [index, [srPath, enPath]] of Object.values(topics).entries()) {
      const parameter = ['tehnicki-pregled', 'ransomware', 'katastrofa'][index];
      const paired = otherHome + (en ? srPath : enPath) + '/';
      await page.goto(topicRoutes[index]);
      await expect(nav).toBeVisible();
      await expect(nav.locator(`a[lang="${en ? 'sr-Latn' : 'en'}"]`)).toHaveAttribute('href', paired);
      await expect(details.locator('a[aria-current=page]')).toHaveAttribute('href', topicRoutes[index]);
      await expect(page.locator(`main a[href="#tok"]`).first()).toBeVisible();
      for (const fragment of index === 0 ? ['tok', 'pravila', 'faq'] : ['faq']) {
        await page.locator(`.topic-shortcuts a[href="#${fragment}"]`).click();
        await expect(page).toHaveURL(new RegExp(`#${fragment}$`));
        const target = page.locator(`#${fragment}`);
        await expect(target).toBeInViewport();
        expect((await target.boundingBox())!.y).toBeGreaterThanOrEqual((await page.locator('.header').boundingBox())!.height);
      }
      await expect(nav.locator('.header-actions > a')).toHaveAttribute('href', `${home}?upit=${parameter}#contact`);
    }

    await page.setViewportSize({ width: 768, height: 610 });
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(nav.locator('.nav-links a:visible')).toHaveCount(6);
    await expect(details.locator('a:visible')).toHaveCount(3);
    await expect(details.locator('a[aria-current=page]')).toBeVisible();
    await expect(nav.locator('.nav-links a').last()).toHaveAttribute('href', `${home}#faq`);
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(page.locator('.mobile-drawer')).toBeHidden();
    await expect(nav).toBeVisible();
    await expect(details.locator('a').first()).toBeHidden();

    await page.setViewportSize({ width: 320, height: 400 });
    await page.goto(topicRoutes[0]);
    await toggle.click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    expect(await nav.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
    await expect(nav.locator('.nav-links a').first()).toHaveAttribute('href', `${home}#about`);
    await page.keyboard.press('Tab');
    await expect(nav.locator('.nav-links a').first()).toBeFocused();
    await nav.locator('.header-actions > a').click();
    await expect(page).toHaveURL(`${home}?upit=tehnicki-pregled#contact`);
    await expect(page.locator('#inquiry-context')).toBeVisible();
    expect(errors).toEqual([]);
  });

  test(`Solutions links without JavaScript (${locale})`, async ({ browser }, testInfo) => {
    const context = await browser.newContext({
      baseURL: testInfo.project.use.baseURL,
      javaScriptEnabled: false,
      reducedMotion: 'reduce',
    });
    try {
      const page = await context.newPage();
      for (const width of [375, 1024]) {
        await page.setViewportSize({ width, height: 740 });
        await page.goto(home);
        const nav = page.locator('#main-nav');
        await expect(nav.locator('a[href="#pricing"]')).toBeVisible();
        await nav.locator('summary').click();
        await nav.locator(`a[href="${topicRoutes[0]}"]`).click();
        await expect(page).toHaveURL(topicRoutes[0]);
        await expect(nav.locator('.header-actions > a')).toHaveAttribute('href', `${home}?upit=tehnicki-pregled#contact`);
      }
    } finally {
      await context.close();
    }
  });
}

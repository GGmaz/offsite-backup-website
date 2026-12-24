import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const base = '/';
test('retired routes return 404', async ({ request }) => {
  for (const route of ['old/', 'old/en/']) {
    const response = await request.get(base + route);
    expect(response.status()).toBe(404);
  }
});
for (const locale of ['', 'en/']) {
  test(`${locale || 'sr'} locale, pricing selection and inquiry accessibility`, async ({ page }) => {
    await page.goto(base + locale);
    await expect(page.locator('html')).toHaveAttribute('lang', locale ? 'en' : 'sr-Latn');
    await page.reload();
    for (const pkg of ['Basic', 'Standard', 'Premium', 'consultation']) {
      const packageToggle = page.locator(`[aria-controls="pricing-panel-${pkg}"]`);
      if (await packageToggle.isVisible()) await packageToggle.click();
      await page.locator(`a[data-package="${pkg}"]:visible`).click();
      await expect(page.locator('#package')).toHaveValue(pkg);
      await expect(page).toHaveURL(new RegExp(`${locale}#contact$`));
    }
    await page.locator('#package').selectOption('Basic');
    await expect(page.locator('#package')).toHaveValue('Basic');
    for (const [id, value] of [['full-name', 'Test Person'], ['company', 'Test Center'], ['email', 'test@example.com'], ['phone', '+381123456']]) await page.locator(`#${id}`).fill(value);
    if (await page.locator('form#inquiry-form').count() === 0) {
      const requests: string[] = [];
      page.on('request', req => requests.push(req.url()));
      const url = page.url();
      await page.locator('.inquiry-fields button').click();
      for (const id of ['full-name', 'company', 'email', 'phone']) await page.locator(`#${id}`).press('Enter');
      await expect(page).toHaveURL(url);
      expect(requests).toEqual([]);
    }
    expect(await page.evaluate(() => localStorage.length)).toBe(0);
    const summary = page.locator('main summary').first();
    await summary.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('main details').first()).toHaveAttribute('open', '');
    const results = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
    expect(results.violations).toEqual([]);
  });
}
test('language links, mobile navigation and responsive widths', async ({ page }) => {
  await page.goto(base);
  const menu = page.locator('.menu-toggle');
  if (await menu.isVisible()) {
    await menu.click();
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await menu.click();
    await page.locator('#main-nav a[href="#technical"]').click();
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await menu.click();
  }
  await page.locator('.languages a[lang="en"]').click();
  await expect(page).toHaveURL(base + 'en/');
  if (await menu.isVisible()) await menu.click();
  await page.locator('.languages a[lang="sr-Latn"]').click();
  await expect(page).toHaveURL(base);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
  for (const locale of ['', 'en/']) {
    await page.goto(base + locale);
    for (const width of [320, 375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      const heroButtons = page.locator('.hero-buttons');
      if (width < 768) {
        for (const label of await heroButtons.locator('.desktop-label').all()) await expect(label).toBeHidden();
        for (const label of await heroButtons.locator('.mobile-label').all()) await expect(label).toBeVisible();
        const primary = await heroButtons.locator('.button').boundingBox();
        const secondary = await heroButtons.locator('.how-link').boundingBox();
        expect(primary).not.toBeNull();
        expect(secondary).not.toBeNull();
        expect(Math.abs(primary!.width - secondary!.width)).toBeLessThan(1);
        expect(Math.abs(primary!.height - secondary!.height)).toBeLessThan(1);
        expect(secondary!.y - primary!.y - primary!.height).toBeCloseTo(12, 0);
      } else {
        for (const label of await heroButtons.locator('.mobile-label').all()) await expect(label).toBeHidden();
      }
      await page.screenshot({ path: `test-results/layout-${locale ? 'en' : 'sr'}-${test.info().project.name}-${width}.png`, fullPage: true });
    }
    // 1280px display at 200% browser zoom exposes a 640px CSS viewport.
    await page.setViewportSize({ width: 640, height: 450 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: `test-results/zoom-${locale ? 'en' : 'sr'}-${test.info().project.name}.png`, fullPage: true });
  }
});
test('assets and SEO use the deployment base', async ({ page, request }) => {
  const errors: string[] = [];
  page.on('response', response => { if (response.status() >= 400) errors.push(response.url()); });
  for (const locale of ['', 'en/']) {
    await page.goto(base + locale);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://ebackup.pro${base}${locale}`);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', `https://ebackup.pro${base}${locale}`);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', `https://ebackup.pro/social-preview-${locale ? 'en' : 'sr'}.png`);
    const css = await page.locator('link[rel="stylesheet"]').evaluateAll(links => links.map(link => link.getAttribute('href')));
    // Preview serves built CSS; dev mode injects styles instead.
    for (const href of css) expect(href).toMatch(/^\/_astro\//);
    const imagePaths = await page.locator('img').evaluateAll(images => images.map(img => img.getAttribute('src')));
    for (const src of imagePaths) expect(src).toMatch(/^\/images\//);
    await expect(page.locator('link[rel="preload"][as="font"]')).toHaveAttribute('href', '/fonts/inter-latin.woff2');
    const localUrls = await page.locator('[href], [src]').evaluateAll(elements => elements.flatMap(el => [el.getAttribute('href'), el.getAttribute('src')]).filter(Boolean));
    for (const url of localUrls) {
      expect(url).not.toContain('/offsite-backup-website/');
      expect(url).not.toMatch(/^\/\//);
    }
    await expect(page.locator('h1')).toHaveCount(1);
    const urls = await page.locator('link[rel="alternate"]').evaluateAll(links => links.map(link => link.getAttribute('href')));
    expect(urls).toEqual([`https://ebackup.pro${base}`, `https://ebackup.pro${base}en/`, `https://ebackup.pro${base}`]);
  }
  expect(errors).toEqual([]);
  for (const asset of ['/fonts/inter-latin.woff2', '/fonts/inter-latin-ext.woff2', '/images/security-hero.webp', '/images/lan-ict-logo.png', '/images/support-desk.webp']) {
    expect((await request.get(asset)).status()).toBe(200);
  }
  const sitemap = await request.get(base + 'sitemap.xml');
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain(`https://ebackup.pro${base}en/`);
  expect(await (await request.get(base + 'robots.txt')).text()).toContain(`https://ebackup.pro${base}sitemap.xml`);
});
test('without JavaScript navigation and inquiry fallback work', async ({ browser }) => {
  const context = await browser.newContext({ baseURL: process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:4321', javaScriptEnabled: false, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(base);
  await expect(page.locator('.technical-items')).toBeVisible();
  await expect(page.locator('#pricing-panel-Premium')).toBeVisible();
  await expect(page.locator('.diagram-home .architecture')).toBeVisible();
  await page.locator('#main-nav a[href="#pricing"]').click();
  await page.locator('a[data-package="Basic"]').click();
  const url = page.url();
  // The configured form uses a native POST fallback; intercept it to avoid email.
  let submitted = false;
  await page.route('https://formspree.io/f/**', async route => {
    submitted = true;
    expect(route.request().method()).toBe('POST');
    expect(route.request().postData()).toContain('email=test%40example.com');
    await route.fulfill({ contentType: 'text/html', body: '<p>Submission accepted by test</p>' });
  });
  const configured = await page.locator('form#inquiry-form').count() > 0;
  await page.locator('#full-name').fill('Private test');
  await page.locator('#full-name').press('Enter');
  if (configured) {
    await page.locator('#company').fill('Test company');
    await page.locator('#email').fill('test@example.com');
    await page.locator('#phone').fill('+381123456');
    await page.locator('.inquiry-fields button').click();
    await expect(page.locator('body')).toHaveText('Submission accepted by test');
    expect(submitted).toBe(true);
  } else {
    await page.locator('.inquiry-fields button').click();
    await expect(page).toHaveURL(url);
    expect(submitted).toBe(false);
  }
  await context.close();
});

for (const locale of ['', 'en/']) {
  test(`${locale || 'sr'} mobile drawers and exclusive accordions`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(base + locale);
    const header = page.locator('.header');
    const menu = page.locator('.menu-toggle');
    const drawer = page.locator('.mobile-drawer');
    await expect(page.locator('.hero-image')).toBeHidden();
    await expect(page.locator('.trust-item')).toHaveCount(5);
    const positions = await page.locator('.trust-item').evaluateAll(items => items.map(item => {
      const { top, left, width } = item.getBoundingClientRect();
      return { top, left, width };
    }));
    expect(positions[0].top).toBe(positions[1].top);
    expect(positions[2].top).toBe(positions[3].top);
    expect(positions[2].top).toBeGreaterThan(positions[0].top);
    expect(positions[4].top).toBeGreaterThan(positions[2].top);
    expect(positions[1].left).toBeGreaterThan(positions[0].left);
    expect(positions[4].width).toBeGreaterThan(positions[0].width * 2);
    await page.evaluate(() => window.scrollTo(0, 250));
    await expect(header).toHaveClass(/header-hidden/);
    await page.evaluate(() => window.scrollTo(0, 200));
    await expect(header).not.toHaveClass(/header-hidden/);
    await menu.click();
    await expect(drawer).toBeVisible();
    await expect(page.locator('html')).toHaveClass(/mobile-menu-open/);
    await expect(page.locator('.drawer-close')).toBeFocused();
    await page.screenshot({ path: `test-results/mobile-menu-${locale ? 'en' : 'sr'}-${test.info().project.name}.png` });
    const navLinks = drawer.locator('.nav-links a');
    const linkPositions = await navLinks.evaluateAll(links => links.map(link => link.getBoundingClientRect().top));
    expect(linkPositions.every((top, i) => i === 0 || top > linkPositions[i - 1])).toBe(true);
    await page.keyboard.press('Shift+Tab');
    await expect(drawer.locator('.header-actions > a')).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();
    await expect(menu).toBeFocused();
    await expect(page.locator('html')).not.toHaveClass(/mobile-menu-open/);
    await menu.click();
    await page.mouse.click(4, 400);
    await expect(drawer).toBeHidden();
    await menu.click();
    await navLinks.filter({ hasText: locale ? 'Technical specifications' : 'Tehničke specifikacije' }).click();
    await expect(drawer).toBeHidden();
    await expect(page).toHaveURL(/#technical$/);
    const technicalButtons = page.locator('.architecture [data-architecture-toggle]');
    await expect(page.locator('.diagram-home .architecture')).toBeVisible();
    await expect(page.locator('.technical-items')).toBeHidden();
    await expect(technicalButtons).toHaveCount(4);
    await expect(technicalButtons.first()).toHaveCSS('display', 'flex');
    const stepWidths = await technicalButtons.evaluateAll(buttons => buttons.map(button => button.getBoundingClientRect().width));
    expect(Math.max(...stepWidths) - Math.min(...stepWidths)).toBeLessThan(1);
    await expect(technicalButtons.first().locator('.expand-chevron')).toBeVisible();
    await page.locator('#technical').screenshot({ path: `test-results/mobile-technical-${locale ? 'en' : 'sr'}-${test.info().project.name}.png` });
    for (const button of await technicalButtons.all()) await expect(button).toHaveAttribute('aria-expanded', 'false');
    await technicalButtons.first().focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#technical-panel-0')).toBeVisible();
    await expect(page.locator('.architecture figcaption')).toBeVisible();
    await technicalButtons.nth(1).click();
    await expect(page.locator('#technical-panel-0')).toBeHidden();
    await expect(page.locator('#technical-panel-1')).toBeVisible();
    await expect(page.locator('#technical-panel-1 h3')).toHaveCount(1);
    await technicalButtons.nth(2).click();
    await expect(page.locator('#technical-panel-1')).toBeHidden();
    await expect(page.locator('#technical-panel-2')).toBeVisible();
    await technicalButtons.nth(3).click();
    await expect(page.locator('#technical-panel-2')).toBeHidden();
    await expect(page.locator('#technical-panel-3 h3')).toHaveCount(2);
    await technicalButtons.nth(3).click();
    await expect(page.locator('#technical-panel-3')).toBeHidden();
    await expect(technicalButtons.nth(3)).toHaveAttribute('aria-expanded', 'false');
    if (await page.evaluate(() => matchMedia('(hover: none)').matches)) {
      await expect(technicalButtons.nth(3)).toHaveCSS('background-color', 'rgb(255, 255, 255)');
      await expect(technicalButtons.nth(3)).toHaveCSS('border-top-color', 'rgb(220, 229, 240)');
    }
    const prices = page.locator('.pricing-grid [data-accordion-toggle]');
    for (const price of await prices.all()) {
      await expect(price.locator('.mobile-capacity')).toBeVisible();
      const premium = await price.getAttribute('aria-controls') === 'pricing-panel-Premium';
      await expect(price.locator('.mobile-setup')).toContainText(premium ? (locale ? 'Free' : 'Besplatno') : '€50');
    }
    await expect(prices.first().locator('.expand-chevron')).toBeVisible();
    for (const button of await prices.all()) await expect(button).toHaveAttribute('aria-expanded', 'false');
    await prices.first().click();
    await expect(page.locator('#pricing-panel-Basic')).toBeVisible();
    await prices.nth(1).click();
    await page.locator('#pricing').screenshot({ path: `test-results/mobile-pricing-${locale ? 'en' : 'sr'}-${test.info().project.name}.png` });
    await expect(page.locator('#pricing-panel-Basic')).toBeHidden();
    await expect(page.locator('#pricing-panel-Standard')).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
    expect(results.violations).toEqual([]);
    await page.screenshot({ path: `test-results/mobile-expanded-${locale ? 'en' : 'sr'}-${test.info().project.name}.png`, fullPage: true });
    await page.setViewportSize({ width: 768, height: 900 });
    await expect(page.locator('.hero-image')).toBeVisible();
    await expect(page.locator('.diagram-home .architecture')).toBeVisible();
    await expect(prices.first()).toBeHidden();
    await expect(technicalButtons.first()).toBeHidden();
    await expect(page.locator('.technical-items')).toBeVisible();
    for (const pkg of ['Basic', 'Standard', 'Premium']) await expect(page.locator(`#pricing-panel-${pkg}`)).toBeVisible();
    await page.setViewportSize({ width: 767, height: 900 });
    await expect(prices.first()).toBeVisible();
    await expect(page.locator('#pricing-panel-Standard')).toBeHidden();
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await menu.click();
    await page.setViewportSize({ width: 1024, height: 900 });
    await expect(drawer).toBeHidden();
    await expect(page.locator('html')).not.toHaveClass(/mobile-menu-open/);
    await expect(page.locator('.header-inner #main-nav')).toHaveCount(1);
  });
}

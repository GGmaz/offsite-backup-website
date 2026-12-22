import { test, expect } from '@playwright/test';

for (const en of [false, true]) {
  test(`Inspection recovery simulation in ${en ? 'English' : 'Serbian'}`, async ({ page }) => {
    const route = en ? '/en/vehicle-inspection-video-backup/' : '/backup-snimaka-tehnickog-pregleda/';
    await page.goto(route);
    const fields = page.getByRole('combobox');
    const date = fields.nth(0), time = fields.nth(1), lane = fields.nth(2);
    const restore = page.getByRole('button', { name: en ? /restore from backup/i : /vrati snimak iz kopije/i });
    await time.selectOption('09:30');
    await restore.click();
    await expect(time).toHaveAttribute('aria-invalid', 'true');
    await expect(time).toBeFocused();
    await time.selectOption('10:36');
    await date.selectOption('14');
    await lane.selectOption('01');
    await restore.click();
    const requested = page.getByRole('button', { name: /10:36/ });
    await expect(requested).toHaveAttribute('aria-pressed', 'true', {timeout: 8000});
    await expect(page.getByText(en ? 'LANE 01' : 'LINIJA 01', {exact:true})).toBeVisible();
    for (const moment of ['10:10', '10:40', '10:36']) {
      const button = page.getByRole('button', { name: new RegExp(moment) });
      await button.click();
      await expect(button).toHaveAttribute('aria-pressed', 'true');
      await expect(page.getByText(new RegExp('14.*' + moment + ':00'))).toBeVisible();
    }
    await page.getByRole('button', { name: /ponovi|reset|again|repeat|restart/i }).click();
    await expect(date).toHaveValue('15');
    await expect(time).toHaveValue('10:24');
    await expect(lane).toHaveValue('02');
    await expect(page).toHaveURL(route);
  });
}

import { test, expect } from '@playwright/test';
test('phone entry, edit, invalid and expired code, resend, profile, logout', async ({ page }) => {
  await page.clock.install();
  await page.goto('/account');
  const submit = page.locator('form button[type=submit]');
  const mobile = page.getByLabel('شماره موبایل', { exact: true });
  await mobile.fill('0912');
  await submit.click();
  await expect(page.getByRole('alert')).toContainText('۱۱ رقم');
  await mobile.fill('۰۹۱۲۳۴۵۶۷۸۹');
  await submit.click();
  await page.getByText('ویرایش شماره').click();
  await expect(mobile).toHaveValue('09123456789');
  await submit.click();
  const otp = page.getByLabel('کد ۶ رقمی');
  await otp.fill('000000');
  await submit.click();
  await expect(page.getByRole('alert')).toContainText('درست نیست');
  await page.clock.fastForward(121000);
  await expect(page.getByRole('alert')).toContainText('منقضی');
  await page.getByText('دریافت مجدد کد').click();
  const code = await page.getByTestId('demo-code').innerText();
  await otp.fill(code);
  await submit.click();
  await expect(page.getByRole('heading', { name: 'پروفایل من' })).toBeVisible();
  await page.reload();
  await expect(page.getByText('0912•••6789')).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem('foodism-account'))).not.toContain('09123456789');
  await page.getByRole('button', { name: 'خروج' }).click();
  await expect(mobile).toBeVisible();
});
test('branded missing pages and portfolio link', async ({ page }) => {
  for (const url of ['/lost', '/product/missing', '/menu/missing']) {
    await page.goto(url);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('۴۰۴');
  }
  await expect(page.locator('footer').getByRole('link', { name: /علی رضایی/ })).toHaveAttribute(
    'href',
    'https://www.alirezaeii.ir/fa',
  );
  await page.getByRole('main').getByText('دیدن منو').click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('منوی غذاها');
});
test('hero is preloaded once and API worker is deferred', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.hero-food img').first()).toHaveJSProperty('naturalWidth', 512);
  expect(
    await page.evaluate(() =>
      performance
        .getEntriesByType('resource')
        .filter((r) => r.name.endsWith('/assets/hero.webp'))
        .map((r) => (r as PerformanceResourceTiming).initiatorType),
    ),
  ).toEqual(['link']);
  expect(await page.evaluate(() => navigator.serviceWorker.controller)).toBeNull();
  await expect(page.locator('.food-reveal')).toHaveCount(0);
});
test('active mobile icon lifts outside dock and follows the selected tab', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/');
  const dock = page.locator('.mobile-nav');
  await dock.getByText('منو', { exact: true }).click();
  await page.mouse.move(0, 0);
  await expect(page).toHaveURL(/\/menu$/);
  await expect
    .poll(() =>
      dock.evaluate(
        (el) =>
          el.querySelector('[aria-current=page] .dock-icon')!.getBoundingClientRect().top -
          el.getBoundingClientRect().top,
      ),
    )
    .toBeLessThan(-10);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

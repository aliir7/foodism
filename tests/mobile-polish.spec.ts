import { test, expect } from '@playwright/test';

test('RTL combos snap by one card, wrap, and adapt to the viewport', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto('/offers');
  const rail = page.getByTestId('combo-rail');
  const next = page.getByRole('button', { name: 'کمبوی بعد' });
  const previous = page.getByRole('button', { name: 'کمبوی قبل' });
  const current = page.locator('section[aria-label="کمبوهای اقتصادی"] [aria-current=true]');
  const offset = () => rail.evaluate((el) => Math.round(Math.abs(el.scrollLeft) / el.clientWidth));
  await next.click();
  await expect.poll(offset).toBe(1);
  await expect(current).toHaveAccessibleName('نمایش صفحه ۲');
  await previous.click();
  await expect.poll(offset).toBe(0);
  await previous.click();
  await expect.poll(offset).toBe(2);
  await expect(current).toHaveAccessibleName('نمایش صفحه ۳');
  await page.setViewportSize({ width: 768, height: 960 });
  await expect(page.getByRole('button', { name: /نمایش صفحه/ })).toHaveCount(2);
  await page.setViewportSize({ width: 1280, height: 900 });
  await expect(next).toHaveCount(0);
  expect(await rail.evaluate((el) => el.clientWidth === el.scrollWidth)).toBe(true);
});

test('header and independent sections keep separate responsive spacing', async ({ page }) => {
  await page.goto('/contact');
  const attribution = page.locator('.leaflet-control-attribution');
  await expect(attribution).toContainText('OpenStreetMap');
  await expect(attribution).not.toContainText('Leaflet');
  for (const [width, top, gap] of [
    [390, 56, 48],
    [768, 64, 56],
    [1280, 80, 64],
  ]) {
    await page.setViewportSize({ width, height: 844 });
    await expect(page.locator('main')).toHaveCSS('padding-top', top + 'px');
    await expect(page.locator('main')).toHaveCSS('row-gap', gap + 'px');
  }
});

test('pressing a dock tab keeps a single active indicator until navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/product/classic-burger');
  const dock = page.locator('.mobile-nav');
  const active = dock.locator('[aria-current=page]');
  await expect(active).toHaveText('منو');
  const offers = dock.getByRole('link', { name: 'ویژه‌ها' });
  await offers.hover();
  await page.mouse.down();
  await expect(offers.locator('.dock-icon')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(active).toHaveText('منو');
  await page.mouse.up();
  await expect(active).toHaveText('ویژه‌ها');
  await expect(dock.locator('.dock-indicator')).toHaveCount(1);
});

test('favorite and cart notices support undo, including extras', async ({ page }) => {
  await page.goto('/product/classic-burger');
  const heart = page.getByRole('button', { name: 'علاقه‌مندی' });
  await heart.click();
  const toast = page.locator('[data-sonner-toast][data-front=true]');
  await expect(toast).toContainText('به علاقه‌مندی‌ها اضافه شد');
  await heart.click();
  await expect(toast).toContainText('از علاقه‌مندی‌ها حذف شد');
  await toast.getByText('بازگردانی').click();
  await expect(heart).toHaveAttribute('aria-pressed', 'true');
  await expect(toast).toHaveCount(0);
  await page.getByLabel('پنیر اضافه').check();
  await page.getByRole('button', { name: /افزودن به سبد خرید/ }).click();
  await page.goto('/cart');
  await page.getByRole('button', { name: 'حذف برگر کلاسیک' }).click();
  await toast.getByText('بازگردانی').click();
  await expect(page.getByText('پنیر اضافه')).toBeVisible();
});

test('demo tracking resumes after reload, announces dispatch and restores the order', async ({ page }) => {
  const start = new Date('2026-12-10T12:00:00Z');
  await page.clock.install({ time: start });
  await page.addInitScript((date) => {
    if (localStorage.getItem('foodism-account')) return;
    const order = {
      id: 'FD-TEST',
      date,
      lines: [
        { slug: 'classic-burger', quantity: 2, extras: ['cheese'] },
        { slug: 'duo', quantity: 1, extras: [] },
      ],
      total: 1400000,
      address: 'تهران',
      receipt: { amounts: [668000, 792000], delivery: 40000, discount: 100000 },
      coupon: 'DUO20',
    };
    localStorage.setItem(
      'foodism-account',
      JSON.stringify({ state: { orders: [order], name: '', favorites: [] }, version: 0 }),
    );
  }, start.toISOString());
  await page.goto('/order/FD-TEST');
  const stage = page.locator('[aria-current=step]');
  await expect(stage).toHaveText('ثبت سفارش');
  await page.clock.fastForward(11000);
  await expect(stage).toHaveText('آماده‌سازی');
  await page.reload();
  await expect(stage).toHaveText('آماده‌سازی');
  await page.clock.fastForward(35000);
  await expect(stage).toHaveText('ارسال');
  await expect(page.getByRole('status')).toContainText('به پیک تحویل داده شد');
  await expect(page.getByText('مسیر پیک')).toBeVisible();
  await page.clock.fastForward(46000);
  await expect(stage).toHaveText('تحویل');
  await expect(page.getByText('مسیر پیک')).toHaveCount(0);
  await expect(page.getByText('۱۰۰,۰۰۰', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'سفارش دوباره' }).click();
  await expect(page.getByText('پنیر اضافه')).toBeVisible();
  await expect(page.getByText('کمبوی دونفره', { exact: true })).toBeVisible();
  await expect(page.getByTestId('cart-count').first()).toHaveText('۳');
});

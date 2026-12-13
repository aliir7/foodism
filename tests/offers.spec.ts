import { test, expect } from '@playwright/test';
test('custom meal and coupon survive refresh and checkout', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-10T12:00:00Z'));
  await page.goto('/offers');
  const builder = page.locator('#builder');
  for (const name of ['چیکن برگر', 'سیب‌زمینی', 'لیموناد'])
    await builder.getByRole('button', { name: new RegExp(name) }).click();
  await builder.getByRole('button', { name: 'افزودن کمبوی من' }).click();
  await page.getByRole('button', { name: 'افزودن کمبوی دونفره' }).click();
  await page.locator('.ticket').filter({ hasText: 'DUO20' }).getByText('اعمال کد').click();
  await page.goto('/cart');
  await expect(page.getByText('کمبوی من', { exact: true })).toBeVisible();
  await expect(page.getByLabel('کد تخفیف')).toHaveValue('DUO20');
  await page.reload();
  await expect(page.locator('aside .price bdi').last()).toHaveText('۱,۰۲۸,۱۸۰');
  await page.getByText('ادامه به پرداخت').click();
  await page.getByLabel('نام آزمایشی').fill('کاربر تست');
  await page.getByLabel('شماره تماس آزمایشی').fill('09123456789');
  await page.getByLabel('آدرس آزمایشی').fill('تهران');
  await page.getByRole('button', { name: 'ثبت سفارش آزمایشی' }).click();
  await expect(page.getByText('سفارش شما با موفقیت ثبت شد!')).toBeVisible();
  await expect(page.locator('main .price bdi')).toHaveText('۱,۰۲۸,۱۸۰');
});
test('contact validates input and identifies simulated delivery', async ({ page }) => {
  await page.goto('/contact');
  await expect(page.locator('.leaflet-marker-icon svg')).toBeVisible();
  await page.getByRole('button', { name: 'ارسال پیام' }).click();
  await expect(page.getByRole('alert')).toContainText('موبایل');
  await page.getByLabel('نام', { exact: true }).fill('کاربر');
  await page.getByLabel('موبایل', { exact: true }).fill('۰۹۱۲۳۴۵۶۷۸۹');
  await page.getByRole('combobox', { name: 'موضوع' }).click();
  await page.getByRole('option', { name: 'پیشنهاد' }).click();
  await page.getByLabel('پیام', { exact: true }).fill('پیام آزمایشی');
  await page.getByRole('button', { name: 'ارسال پیام' }).click();
  await expect(page.locator('form')).toContainText('ارسال نشد');
});

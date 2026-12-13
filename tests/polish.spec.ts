import {test,expect} from '@playwright/test';
test('toast and new about/footer',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'افزودن برگر کلاسیک',exact:true}).click();
 await expect(page.getByRole('status').filter({hasText:'برگر کلاسیک به سبد اضافه شد'})).toBeVisible();
 await page.getByRole('button',{name:'بستن اعلان'}).click();
 await expect(page.getByText('برگر کلاسیک به سبد اضافه شد')).toHaveCount(0);
 await page.goto('/about');await expect(page.getByRole('heading',{name:'درباره فودیسم'})).toBeVisible();
 await expect(page.locator('footer').getByText('علی رضایی')).toBeVisible();
 await expect(page.getByText('فودیسم یک برند مفهومی و پروژه پورتفولیو است.',{exact:false})).toBeVisible();
});

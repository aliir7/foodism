import {test,expect} from '@playwright/test';
test('home and cart',async({page})=>{await page.goto('/');await expect(page.getByRole('heading',{name:'فودیسم',exact:true})).toBeVisible();await page.getByRole('button',{name:'افزودن برگر کلاسیک'}).click();await page.goto('/cart');await expect(page.getByText('برگر کلاسیک')).toBeVisible();});

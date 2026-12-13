import {test,expect} from '@playwright/test';
test('home and cart',async({page})=>{await page.goto('/');await expect(page.getByTestId('hero-slide').getByRole('heading',{name:'فودیسم',level:1,exact:true})).toBeVisible();await page.getByRole('button',{name:'افزودن برگر کلاسیک'}).click();await page.goto('/cart');await expect(page.getByText('برگر کلاسیک')).toBeVisible();});

import {test,expect} from '@playwright/test';
test('Persian typography, prices and telephone direction',async({page})=>{
 await page.setViewportSize({width:320,height:700});await page.goto('/');
 await page.evaluate(()=>document.fonts.ready);expect(await page.evaluate(()=>document.fonts.check('700 16px Dastkhat','فودیسم'))).toBe(true);
 await page.getByRole('button',{name:'افزودن برگر کلاسیک',exact:true}).click();await page.goto('/cart');
 await expect(page.locator('.price bdi').first()).toHaveText('۲۸۹,۰۰۰');await expect(page.locator('.price bdi').first()).toHaveAttribute('dir','ltr');
 await expect(page.locator('footer bdi')).toHaveText('۰۲۱-۱۲۳۴۵۶۷۸');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

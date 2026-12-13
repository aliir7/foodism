import {test,expect} from '@playwright/test';
test('Persian typography, prices and telephone direction',async({page})=>{
 await page.setViewportSize({width:320,height:700});await page.goto('/');
 await page.evaluate(()=>document.fonts.ready);expect(await page.evaluate(async()=>{const faces=await document.fonts.load('700 16px Dastkhat','فودیسم');return faces.some(face=>face.status==='loaded')})).toBe(true);
 await page.getByRole('button',{name:'افزودن برگر کلاسیک',exact:true}).click();await page.goto('/cart');
 await expect(page.locator('.price bdi').first()).toHaveText('۲۸۹,۰۰۰');await expect(page.locator('.price bdi').first()).toHaveAttribute('dir','ltr');
 await expect(page.locator('footer bdi')).toHaveText('۰۲۱-۱۲۳۴۵۶۷۸');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('cart totals and checkout stay usable at narrow widths',async({page},info)=>{
 await page.setViewportSize({width:320,height:700});await page.goto('/product/special-hotdog');
 await page.getByRole('button',{name:'افزایش تعداد'}).click();await page.getByRole('button',{name:'افزایش تعداد'}).click();await page.getByRole('button',{name:/افزودن به سبد خرید/}).click();
 await page.goto('/cart');await expect(page.locator('.price bdi').first()).toHaveText('۵۹۷,۰۰۰');await expect(page.locator('.price bdi').last()).toHaveText('۶۳۷,۰۰۰');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
 await page.screenshot({path:info.outputPath('cart-320.png'),fullPage:true,animations:'disabled'});
 await page.getByRole('link',{name:/ادامه به پرداخت/}).click();await page.getByLabel('شماره تماس آزمایشی').fill('۰۹۱۲۳۴۵۶۷۸۹');expect(await page.getByLabel('شماره تماس آزمایشی').evaluate((el:HTMLInputElement)=>el.validity.valid)).toBe(true);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
 await page.screenshot({path:info.outputPath('checkout-320.png'),fullPage:true,animations:'disabled'});
});

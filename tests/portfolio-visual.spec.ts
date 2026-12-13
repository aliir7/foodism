import {test,expect,type Page} from '@playwright/test';
async function capture(page:Page,path:string,fullPage=true){
 await page.evaluate(async()=>{await document.fonts.ready;await Promise.all(Array.from(document.images,img=>img.decode()))});
 await page.screenshot({path,fullPage,animations:'disabled'});
}
test('portfolio visual journey and stable hero layout',async({page},info)=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 const hero=page.getByTestId('hero-slide');await expect(hero.getByRole('heading',{level:1})).toHaveCount(1);
 await page.evaluate(()=>document.fonts.ready);const initial=await hero.boundingBox();
 await page.getByRole('button',{name:'اسلاید بعد',exact:true}).click();
 await expect(hero.getByRole('heading',{name:'طعم تازه',level:1})).toBeVisible();
 const next=await hero.boundingBox();expect(Math.abs((next?.height??0)-(initial?.height??0))).toBeLessThanOrEqual(1);
 await capture(page,info.outputPath('hero-slide-2.png'),false);
 await page.goto('/about');await expect(page.getByRole('heading',{name:'درباره فودیسم',level:1})).toBeVisible();
 await page.evaluate(()=>document.fonts.ready);await capture(page,info.outputPath('about.png'));
 const width=page.viewportSize()!.width;expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 await page.goto('/product/classic-burger');await page.getByRole('button',{name:/افزودن به سبد خرید/}).click();
 await expect(page.getByRole('status').filter({hasText:'برگر کلاسیک به سبد اضافه شد'})).toBeVisible();await capture(page,info.outputPath('toast.png'),false);
 await page.goto('/cart');await expect(page.getByRole('heading',{name:'سبد خرید',level:1})).toBeVisible();await expect(page.locator('main article img').first()).toHaveJSProperty('naturalWidth',512);await capture(page,info.outputPath('cart.png'));
 await page.getByRole('link',{name:/ادامه به پرداخت/}).click();await page.getByLabel('نام آزمایشی').fill('کاربر تست');await page.getByLabel('شماره تماس آزمایشی').fill('09123456789');await page.getByLabel('آدرس آزمایشی').fill('آدرس نمونه');
 await capture(page,info.outputPath('checkout.png'));
 await page.getByRole('button',{name:'ثبت سفارش آزمایشی'}).click();await expect(page.getByText('سفارش شما با موفقیت ثبت شد!')).toBeVisible();
 await capture(page,info.outputPath('success.png'));
});

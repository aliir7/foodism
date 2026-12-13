import { it, expect } from 'vitest';
import { custom, lookup, featured, combos, steps } from './deals';
import { addLine } from './cart-model';
import { subtotal, discount, expires, total } from './order';
import { products } from './data';
it('builds every valid combo from catalog prices', () => {
  expect(products.length).toBe(14);
  for (const main of steps[0].items)
    for (const side of steps[1].items)
      for (const drink of steps[2].items) {
        const d = custom([main, side, drink])!;
        expect(lookup(d.slug)).toEqual(d);
        expect(d.price).toBe(d.original * 0.9);
      }
  expect([featured, ...combos].map((c) => c.original)).toEqual([573000, 547000, 817000, 937000]);
});
it('rejects forged combos and prevents extras on deals', () => {
  expect(addLine({}, 'custom:cola:cola:cola')).toEqual({});
  expect(addLine({}, 'custom:spicy:fries')).toEqual({});
  expect(addLine({}, 'duo', 1, ['cheese']).duo.extras).toEqual([]);
});
it('checks coupon scope, expiry and minimum before delivery', () => {
  const single = Object.values(addLine({}, 'classic-burger'));
  const mixed = Object.values(addLine(addLine({}, 'duo', 2), 'tenders'));
  expect(discount(single, 'FOOD15', expires - 1)).toBe(0);
  expect(discount(mixed, 'FOOD15', expires - 1)).toBe(49350);
  expect(discount(mixed, 'DUO20', expires - 1)).toBe(261440);
  expect(discount(mixed, 'DUO20', expires)).toBe(0);
  expect(total(mixed, 'invalid')).toBe(subtotal(mixed) + 40000);
});

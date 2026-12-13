import { lookup, food } from './deals';
export const extras = [
  { id: 'cheese', name: 'پنیر اضافه', price: 45000 },
  { id: 'bacon', name: 'بیکن', price: 79000 },
  { id: 'fries', name: 'سیب‌زمینی کوچک', price: 49000 },
];
export type Line = { slug: string; quantity: number; extras: string[] };
export type Order = {
  id: string;
  lines: Line[];
  total: number;
  date: string;
  name: string;
  address: string;
  payment: string;
  coupon?: string;
  receipt?: { amounts: number[]; delivery: number; discount: number };
};
export const lineKey = (slug: string, ids: string[]) => [slug, ...[...new Set(ids)].sort()].join('|');
export const linePrice = (line: Line) =>
  ((lookup(line.slug)?.price ?? 0) +
    extras.filter((e) => line.extras.includes(e.id)).reduce((s, e) => s + e.price, 0)) *
  line.quantity;
export const subtotal = (lines: Line[]) => lines.reduce((s, l) => s + linePrice(l), 0);
export const delivery = (lines: Line[]) => (lines.length ? 40000 : 0);
export const total = (lines: Line[], code = '') => subtotal(lines) + delivery(lines) - discount(lines, code);
export const category = (slug: string) =>
  (
    ({
      'classic-burger': 'burger',
      'special-hotdog': 'hotdog',
      pepperoni: 'pizza',
      'grilled-chicken': 'sandwich',
      'double-burger': 'burger',
      spicy: 'burger',
      'cheese-pizza': 'pizza',
      tenders: 'chicken',
      wings: 'chicken',
      fries: 'snack',
      rings: 'snack',
      cola: 'drink',
      lemonade: 'drink',
      popcorn: 'snack',
    }) as Record<string, string>
  )[slug] ?? 'burger';
export const categories = [
  ['all', 'همه'],
  ['burger', 'برگر'],
  ['hotdog', 'هات‌داگ'],
  ['pizza', 'پیتزا'],
  ['sandwich', 'ساندویچ'],
  ['chicken', 'مرغ'],
  ['snack', 'پیش‌غذا'],
  ['drink', 'نوشیدنی'],
];
export const coupons = [
  {
    code: 'FOOD15',
    rule: '۱۵٪ تخفیف منوی تکی از ۳۰۰ هزار تومان',
    min: 300000,
    rate: 15,
    eligible: (id: string) => !!food(id),
  },
  {
    code: 'DUO20',
    rule: '۲۰٪ تخفیف بیشتر روی یک کمبوی دونفره یا بیشتر',
    min: 1,
    rate: 20,
    eligible: (id: string) => id === 'duo',
  },
];
export const expires = Date.parse('2027-03-21T00:00:00+03:30');
export function discount(lines: Line[], code: string, now = Date.now()) {
  const c = coupons.find((c) => c.code === code);
  if (!c || now >= expires) return 0;
  const base = subtotal(lines.filter((l) => c.eligible(l.slug)));
  return base >= c.min ? Math.round((base * c.rate) / 100) : 0;
}

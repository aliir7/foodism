import { products, type Product } from './data';
export const steps = [
  {
    label: 'غذای اصلی',
    items: [
      'classic-burger',
      'spicy',
      'double-burger',
      'special-hotdog',
      'grilled-chicken',
      'pepperoni',
      'cheese-pizza',
      'tenders',
      'wings',
    ],
  },
  { label: 'پیش‌غذا', items: ['fries', 'rings', 'popcorn'] },
  { label: 'نوشیدنی', items: ['cola', 'lemonade'] },
];
export const food = (id: string) => products.find((p) => p.slug === id)!;
export type Deal = Product & { original: number; percent: number; parts: string[] };
function deal(slug: string, name: string, percent: number, parts: string[], image = slug): Deal {
  const original = parts.reduce((sum, id) => sum + food(id).price, 0);
  const description = [...new Set(parts)]
    .map((id) => (parts.filter((x) => x === id).length === 2 ? 'دو ' : '') + food(id).name)
    .join('، ');
  return {
    slug,
    name,
    image,
    description,
    original,
    parts,
    percent,
    price: Math.round((original * (100 - percent)) / 100),
  };
}
export const featured = deal('today', 'کمبوی امروز', 20, ['double-burger', 'fries', 'cola']);
export const combos = [
  deal('crispy', 'کمبوی ترد', 15, ['tenders', 'fries', 'lemonade']),
  deal('duo', 'کمبوی دونفره', 20, ['classic-burger', 'classic-burger', 'rings', 'cola', 'cola']),
  deal('party', 'دورهمی', 18, ['pepperoni', 'wings', 'fries', 'cola', 'cola']),
];
export function custom(parts: string[]) {
  if (parts.length !== steps.length || !steps.every((s, i) => s.items.includes(parts[i]))) return;
  return deal(['custom', ...parts].join(':'), 'کمبوی من', 10, parts, food(parts[0]).image);
}
export function lookup(slug: string): Product | undefined {
  if (typeof slug !== 'string') return;
  if (slug.startsWith('custom:')) return custom(slug.split(':').slice(1));
  return food(slug) ?? [featured, ...combos].find((c) => c.slug === slug);
}
export const canCustomize = (id: string) => steps[0].items.includes(id);

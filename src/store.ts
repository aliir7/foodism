import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type Line, type Order } from './order';
import { addLine, removeLine, countItems, countProduct } from './cart-model';
import { lookup } from './deals';
import { notify } from './toast';
function afterRemoval(lines: Record<string, Line>) {
  return Object.keys(lines).length ? { lines } : { lines, coupon: '' };
}
type Cart = {
  coupon: string;
  setCoupon: (coupon: string) => void;
  lines: Record<string, Line>;
  add: (slug: string, quantity?: number, extras?: string[]) => void;
  remove: (key: string) => void;
  drop: (key: string) => void;
  repeat: (items: Line[]) => void;
  clear: () => void;
};
function removeCartItem(key: string, all = false) {
  const { lines, coupon } = useCart.getState();
  const line = lines[key];
  if (!line) return;
  const remaining = removeLine(lines, key, all);
  useCart.setState(afterRemoval(remaining));
  if (remaining[key]) return;
  notify('محصول از سبد حذف شد', 'info', () => {
    useCart.setState((current) => ({
      lines: addLine(current.lines, line.slug, line.quantity, line.extras),
      coupon: current.coupon || (Object.keys(current.lines).length ? '' : coupon),
    }));
  });
}
export const useCart = create<Cart>()(
  persist(
    (set) => ({
      coupon: '',
      setCoupon: (coupon) => set({ coupon }),
      lines: {},
      add: (slug, quantity = 1, extras = []) => {
        const before = useCart.getState().lines;
        const after = addLine(before, slug, quantity, extras);
        if (after === before) {
          if (lookup(slug)) notify('حداکثر تعداد این محصول در سبد خرید است', 'info');
          return;
        }
        set({ lines: after });
        notify((lookup(slug)?.name ?? 'محصول') + ' به سبد اضافه شد');
      },
      remove: (key) => removeCartItem(key),
      drop: (key) => removeCartItem(key, true),
      repeat: (items) => {
        const before = useCart.getState().lines;
        const lines = items.reduce(
          (cart, line) => addLine(cart, line.slug, line.quantity, line.extras),
          before,
        );
        const requested = items.reduce((sum, line) => sum + line.quantity, 0);
        const added = countItems(lines) - countItems(before);
        set({ lines });
        if (added === requested) notify('اقلام سفارش به سبد اضافه شدند');
        else notify(added ? 'بخشی از سفارش به سبد اضافه شد' : 'افزودن اقلام این سفارش ممکن نیست', 'info');
      },
      clear: () => set({ lines: {}, coupon: '' }),
    }),
    { name: 'foodism-cart-v3' },
  ),
);
export const useCartCount = () => useCart((s) => countItems(s.lines));
export const useProductCount = (slug: string) => useCart((s) => countProduct(s.lines, slug));
type Account = {
  favorites: string[];
  orders: Order[];
  name: string;
  toggle: (slug: string) => void;
  saveOrder: (order: Order) => void;
  signIn: (name: string) => void;
};
export const useAccount = create<Account>()(
  persist(
    (set) => ({
      favorites: [],
      orders: [],
      name: '',
      toggle: (slug) => {
        const { favorites } = useAccount.getState();
        const removed = favorites.includes(slug);
        set({ favorites: removed ? favorites.filter((x) => x !== slug) : [...favorites, slug] });
        const undo = () =>
          set((s) => (s.favorites.includes(slug) ? s : { favorites: [...s.favorites, slug] }));
        notify(
          (lookup(slug)?.name ?? 'محصول') +
            (removed ? ' از علاقه‌مندی‌ها حذف شد' : ' به علاقه‌مندی‌ها اضافه شد'),
          'favorite',
          removed ? undo : undefined,
          'favorite-' + slug,
        );
      },
      saveOrder: (order) => set((s) => ({ orders: [order, ...s.orders] })),
      signIn: (name) => set({ name }),
    }),
    { name: 'foodism-account' },
  ),
);

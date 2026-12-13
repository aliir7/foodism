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
  clear: () => void;
};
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
      remove: (key) => set((s) => afterRemoval(removeLine(s.lines, key))),
      drop: (key) => {
        const before = useCart.getState().lines;
        if (!before[key]) return;
        set(afterRemoval(removeLine(before, key, true)));
        notify('محصول از سبد حذف شد', 'info');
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
      toggle: (slug) =>
        set((s) => ({
          favorites: s.favorites.includes(slug)
            ? s.favorites.filter((x) => x !== slug)
            : [...s.favorites, slug],
        })),
      saveOrder: (order) => set((s) => ({ orders: [order, ...s.orders] })),
      signIn: (name) => set({ name }),
    }),
    { name: 'foodism-account' },
  ),
);

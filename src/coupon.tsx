import { useState, useEffect } from 'react';
import { Copy, Check, TicketPercent } from 'lucide-react';
import { coupons, discount, expires, type Line } from './order';
import { money } from './data';
import { notify } from './toast';
import { useCart } from './store';
export function useExpiry() {
  const [expired, set] = useState(Date.now() >= expires);
  useEffect(() => {
    if (expired) return;
    const id = setInterval(() => set(Date.now() >= expires), 1000);
    return () => clearInterval(id);
  }, [expired]);
  return expired;
}
function useApply() {
  const set = useCart((s) => s.setCoupon);
  const lines = useCart((s) => s.lines);
  return (input: string) => {
    const code = input.trim().toUpperCase();
    const offer = coupons.find((c) => c.code === code);
    if (!offer || Date.now() >= expires) {
      notify('کد نامعتبر یا منقضی است', 'error');
      return;
    }
    if (!discount(Object.values(lines), code)) {
      notify(offer.rule, 'info');
      return;
    }
    set(code);
    notify('تخفیف روی سبد خرید اعمال شد');
  };
}
export function CouponInput() {
  const [text, set] = useState('');
  const code = useCart((s) => s.coupon);
  const save = useCart((s) => s.setCoupon);
  const apply = useApply();
  return (
    <form
      className="mb-4 flex gap-2 rounded-2xl bg-card p-3"
      onSubmit={(e) => {
        e.preventDefault();
        apply(text);
      }}
    >
      <input
        aria-label="کد تخفیف"
        className="min-w-0 flex-1 rounded-xl bg-white px-3 text-right uppercase"
        dir="ltr"
        placeholder="کد تخفیف"
        value={code || text}
        readOnly={!!code}
        onChange={(e) => set(e.target.value)}
      />
      {code ? (
        <button
          type="button"
          className="p-3 text-red-700"
          onClick={() => {
            save('');
            set('');
          }}
        >
          حذف کد
        </button>
      ) : (
        <button className="rounded-xl bg-brand-purple p-3 text-white">اعمال</button>
      )}
    </form>
  );
}
function Remaining() {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const seconds = Math.max(0, Math.floor((expires - now) / 1000));
  const clock = [Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60]
    .map((n) => money(n).padStart(2, '۰'))
    .join(':');
  return (
    <p className="text-center text-sm lg:col-span-2">
      زمان باقی‌مانده برای استفاده از کدها{' '}
      <strong className="inline-block rounded-xl bg-brand-purple px-3 py-1 text-white tabular-nums">
        {money(Math.floor(seconds / 86400))} روز و <bdi dir="ltr">{clock}</bdi>
      </strong>
    </p>
  );
}
export function Tickets() {
  const [copied, set] = useState('');
  const apply = useApply();
  const code = useCart((s) => s.coupon);
  const lines = useCart((s) => s.lines);
  const expired = useExpiry();
  useEffect(() => {
    if (copied) {
      const i = setTimeout(() => set(''), 1800);
      return () => clearTimeout(i);
    }
  }, [copied]);
  if (expired) return null;
  return (
    <section aria-label="کدهای تخفیف" className="grid card-gap lg:grid-cols-2">
      {coupons.map((c) => (
        <article
          key={c.code}
          className="ticket flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-dashed border-brand-mid bg-white card-pad"
        >
          <div className="flex-1 basis-40">
            <strong>{c.rule}</strong>
            <p className="mt-1 text-xs">تا پایان ۲۹ اسفند ۱۴۰۵</p>
          </div>
          <button
            aria-label={'کپی ' + c.code}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(c.code);
                set(c.code);
                notify('کد کپی شد');
              } catch {
                notify('کد را دستی وارد کنید: ' + c.code, 'info');
              }
            }}
            className="flex items-center gap-2 rounded-xl bg-brand-yellow p-3 font-black"
          >
            {c.code}
            {copied === c.code ? <Check size={18} /> : <Copy size={18} />}
          </button>
          <button
            className="flex items-center gap-1 py-3 text-sm font-bold text-brand-purple"
            onClick={() => apply(c.code)}
          >
            <TicketPercent size={18} />
            {code === c.code && discount(Object.values(lines), code) ? 'اعمال شد' : 'اعمال کد'}
          </button>
        </article>
      ))}
      <Remaining />
    </section>
  );
}

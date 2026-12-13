import { CouponInput, useExpiry } from './coupon';
import { discount } from './order';
import { lookup, canCustomize } from './deals';
import { useState, type ReactNode } from 'react';
import { Link, useNavigate, useParams, useLocation } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import {
  Heart,
  Trash2,
  Check,
  Minus,
  Plus,
  ChevronLeft,
  ShoppingBag,
  MapPin,
  Wallet,
  Truck,
  Clock,
  ShieldCheck,
  ArrowRight,
  CreditCard,
  Receipt,
} from 'lucide-react';
import { products, money, type Product } from './data';
import { categories, category, extras, linePrice, subtotal, delivery, total, type Line } from './order';
import { useCart, useAccount } from './store';
import { getProducts, createOrder } from './api';
import { Header } from './header';
import { Button, ProductCard, FoodImage, Price } from './ui';
import { CurvedSurface } from './shapes';
import { notify } from './toast';
export const field = 'w-full rounded-xl border border-brand-purple/10 bg-card p-3';
const panel = 'rounded-3xl bg-card p-4 shadow-food lg:p-6';
const linkButton =
  'inline-flex items-center justify-center gap-2 rounded-full bg-brand-yellow px-5 py-3 font-bold';
export function Shell({ children, title }: { children: ReactNode; title: string }) {
  return (
    <>
      <div className="relative isolate pb-8 lg:pb-12">
        <CurvedSurface shape="inner" className="text-brand-purple" />
        <Header />
      </div>
      <main className="mx-auto min-h-[50vh] max-w-5xl px-2 py-6 lg:px-8 lg:py-10">
        <h1 className="mb-6 text-2xl font-black lg:text-4xl">{title}</h1>
        {children}
      </main>
    </>
  );
}
export function Quantity({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <div
      dir="rtl"
      role="group"
      aria-label="تعداد محصول"
      className="inline-flex items-center gap-2 rounded-full bg-cream p-1"
    >
      <button
        type="button"
        aria-label="کاهش تعداد"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        className="grid size-10 place-items-center rounded-full bg-white disabled:opacity-40"
      >
        <Minus size={16} />
      </button>
      <bdi dir="ltr" aria-live="polite" className="min-w-5 text-center tabular-nums">
        {money(value)}
      </bdi>
      <button
        type="button"
        aria-label="افزایش تعداد"
        disabled={value >= 99}
        onClick={() => onChange(value + 1)}
        className="grid size-10 place-items-center rounded-full bg-brand-yellow disabled:opacity-40"
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
function Cards({ items }: { items: Product[] }) {
  const navigate = useNavigate();
  const add = useCart((s) => s.add);
  return items.length ? (
    <div className="grid grid-cols-2 gap-3 pt-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
      {items.map((p) => (
        <ProductCard
          key={p.slug}
          product={p}
          onAdd={() => add(p.slug)}
          onOpen={() => navigate('/product/' + p.slug)}
        />
      ))}
    </div>
  ) : (
    <p className="py-10 text-center">غذایی پیدا نشد.</p>
  );
}
export function MenuPage() {
  const { category: current = 'all' } = useParams();
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('default');
  const result = useQuery({ queryKey: ['products'], queryFn: getProducts });
  const items = (result.data ?? []).filter(
    (p) => (current === 'all' || category(p.slug) === current) && p.name.includes(query.trim()),
  );
  if (sort === 'cheap') items.sort((a, b) => a.price - b.price);
  if (sort === 'expensive') items.sort((a, b) => b.price - a.price);
  return (
    <Shell title="منوی غذاها">
      <label className="block">
        جستجوی غذا
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={field + ' mt-2'}
          placeholder="نام غذا"
        />
      </label>
      {
        <nav aria-label="دسته‌بندی غذاها" className="my-4 flex flex-wrap gap-2">
          {categories.map(([id, label]) => (
            <Link
              key={id}
              to={id === 'all' ? '/menu' : '/menu/' + id}
              className={
                'rounded-full px-4 py-2 text-sm ' + (id === current ? 'bg-brand-yellow font-bold' : 'bg-card')
              }
            >
              {label}
            </Link>
          ))}
        </nav>
      }
      <label className="flex items-center gap-2 text-sm">
        مرتب‌سازی
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-xl bg-card p-2">
          <option value="default">محبوب‌ترین</option>
          <option value="cheap">ارزان‌ترین</option>
          <option value="expensive">گران‌ترین</option>
        </select>
      </label>
      {result.isPending ? (
        <div role="status" className="grid grid-cols-2 gap-3 py-6 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-44 animate-pulse rounded-3xl bg-brand-purple/10" />
          ))}
          <span className="sr-only">در حال دریافت منو</span>
        </div>
      ) : result.isError ? (
        <Button onClick={() => result.refetch()}>تلاش دوباره</Button>
      ) : (
        <Cards items={items} />
      )}
    </Shell>
  );
}
export function Detail() {
  const { slug } = useParams();
  return <DetailContent key={slug} slug={slug ?? ''} />;
}
function DetailContent({ slug }: { slug: string }) {
  const p = products.find((x) => x.slug === slug);
  const [quantity, setQuantity] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);
  const [added, setAdded] = useState(false);
  const add = useCart((s) => s.add);
  const favorite = useAccount((s) => s.favorites.includes(slug));
  const toggle = useAccount((s) => s.toggle);
  if (!p) return <Info title="محصول پیدا نشد" body="از منوی غذاها انتخاب کنید." />;
  return (
    <Shell title={p.name}>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div className="relative isolate p-6 pb-12">
          <CurvedSurface shape="hero" />
          <FoodImage product={p} className="mx-auto w-full max-w-sm" />
          <button
            aria-label="علاقه‌مندی"
            aria-pressed={favorite}
            onClick={() => toggle(slug)}
            className="absolute end-4 top-4 rounded-full bg-card p-3"
          >
            <Heart fill={favorite ? 'currentColor' : 'none'} />
          </button>
        </div>
        <div className={panel}>
          <p>{p.description}</p>
          <div className="my-5 flex flex-wrap items-center justify-between gap-2">
            <strong>
              <Price amount={p.price} />
            </strong>
            <Quantity value={quantity} onChange={setQuantity} />
          </div>
          {canCustomize(slug) && (
            <>
              <h2 className="mb-3 font-black">افزودنی‌ها</h2>
              {extras.map((e) => (
                <label key={e.id} className="flex items-center gap-3 border-b border-brand-purple/10 py-3">
                  <input
                    type="checkbox"
                    checked={selected.includes(e.id)}
                    onChange={() =>
                      setSelected((s) => (s.includes(e.id) ? s.filter((x) => x !== e.id) : [...s, e.id]))
                    }
                    className="size-5 accent-brand-purple"
                  />
                  <span className="flex-1">{e.name}</span>
                  <span>
                    <Price amount={e.price} />
                  </span>
                </label>
              ))}
            </>
          )}
          <Button
            className="mt-5 w-full"
            onClick={() => {
              add(slug, quantity, selected);
              setAdded(true);
            }}
          >
            افزودن به سبد خرید · <Price amount={linePrice({ slug, quantity, extras: selected })} />
          </Button>
          {added && (
            <p role="status" className="mt-3">
              به سبد اضافه شد.{' '}
              <Link className="underline" to="/cart">
                مشاهده سبد خرید
              </Link>
            </p>
          )}
        </div>
      </div>
    </Shell>
  );
}
function OrderSteps({ current }: { current: 0 | 1 | 2 }) {
  return (
    <ol
      aria-label="مراحل سفارش"
      className="mb-6 grid grid-cols-3 gap-1 rounded-2xl bg-card p-2 text-center shadow-food"
    >
      {['سبد خرید', 'ثبت سفارش', 'تأیید سفارش'].map((label, i) => (
        <li
          key={label}
          aria-current={i === current ? 'step' : undefined}
          className={
            'flex min-w-0 flex-col items-center gap-1 rounded-xl p-2 text-xs ' +
            (i === current
              ? 'bg-brand-yellow font-black'
              : i < current
                ? 'text-brand-purple'
                : 'text-brand-ink/65')
          }
        >
          <span
            className={
              'grid size-7 place-items-center rounded-full ' +
              (i === current ? 'bg-brand-purple text-white' : 'bg-cream')
            }
          >
            {i < current ? <Check size={16} /> : money(i + 1)}
          </span>
          {label}
        </li>
      ))}
    </ol>
  );
}
export function Summary({ lines }: { lines: Line[] }) {
  const code = useCart((s) => s.coupon);
  const saved = discount(lines, code);
  useExpiry();
  return (
    <section className={panel + ' space-y-4'}>
      <div className="flex items-center gap-2 border-b border-brand-purple/10 pb-3">
        <Receipt size={21} className="text-brand-purple" />
        <h2 className="font-black">خلاصه سفارش</h2>
      </div>
      {code && (
        <p className="text-sm text-brand-purple">
          {saved ? (
            <>
              تخفیف {code} · <Price amount={saved} />
            </>
          ) : (
            'کد با این سبد یا تاریخ معتبر نیست و اعمال نمی‌شود'
          )}
        </p>
      )}
      {[
        ['جمع سفارش', subtotal(lines)],
        ['هزینه ارسال', delivery(lines)],
        ['مبلغ قابل پرداخت', total(lines, code)],
      ].map(([label, price], i) => (
        <div
          key={label}
          className={
            'flex flex-wrap items-baseline justify-between gap-2 ' +
            (i === 2 ? 'rounded-xl bg-brand-yellow/40 p-3 font-black' : 'text-sm')
          }
        >
          <span>{label}</span>
          <span>
            <Price amount={Number(price)} />
          </span>
        </div>
      ))}
    </section>
  );
}
export function CartPage() {
  const lines = useCart((s) => s.lines);
  const add = useCart((s) => s.add);
  const remove = useCart((s) => s.remove);
  const drop = useCart((s) => s.drop);
  const items = Object.entries(lines);
  return (
    <Shell title="سبد خرید">
      <OrderSteps current={0} />
      {!items.length ? (
        <div className={panel + ' mx-auto max-w-lg py-9 text-center'}>
          <span className="mx-auto grid size-24 place-items-center rounded-full bg-brand-yellow/40 text-brand-purple">
            <ShoppingBag size={42} />
          </span>
          <p className="mt-5 text-xl font-black">سبد خرید شما خالی است.</p>
          <p className="my-3 text-sm text-brand-ink/75">یک انتخاب خوشمزه منتظرته!</p>
          <Link className={linkButton} to="/menu">
            انتخاب غذا <ChevronLeft size={18} />
          </Link>
        </div>
      ) : (
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold">
                {money(items.reduce((sum, [, l]) => sum + l.quantity, 0))} عدد غذا در سبد
              </p>
              <Link to="/menu" className="text-sm font-bold text-brand-purple underline underline-offset-4">
                ادامه خرید
              </Link>
            </div>
            {items.map(([key, l]) => {
              const p = lookup(l.slug);
              if (!p) return null;
              return (
                <article
                  key={key}
                  className={
                    panel + ' grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2 gap-y-3 lg:gap-4'
                  }
                >
                  <FoodImage product={p} className="row-span-2 w-[clamp(3.5rem,18vw,6rem)] shrink-0" />
                  <div className="min-w-0">
                    <Link
                      to={'parts' in p ? '/offers' : '/product/' + p.slug}
                      className="font-black leading-7"
                    >
                      {p.name}
                    </Link>
                    {'parts' in p && <p className="text-xs leading-6">{p.description}</p>}
                    {l.extras.length > 0 && (
                      <p className="text-xs leading-6 text-brand-ink/70">
                        {extras
                          .filter((e) => l.extras.includes(e.id))
                          .map((e) => e.name)
                          .join('، ')}
                      </p>
                    )}
                    <p className="text-sm">
                      <Price amount={linePrice(l)} />
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={'حذف ' + p.name}
                    onClick={() => drop(key)}
                    className="grid size-10 shrink-0 place-items-center rounded-full bg-red-50 text-red-700 hover:bg-red-100"
                  >
                    <Trash2 size={18} />
                  </button>
                  <div className="col-span-2">
                    <Quantity
                      value={l.quantity}
                      onChange={(n) => (n > l.quantity ? add(l.slug, 1, l.extras) : remove(key))}
                    />
                  </div>
                </article>
              );
            })}
            <div className="flex items-center gap-3 rounded-2xl bg-brand-purple/5 p-4 text-sm">
              <Truck size={24} className="shrink-0 text-brand-purple" />
              <span>سفارش آزمایشی شما با هزینه ارسال ثابت محاسبه می‌شود.</span>
            </div>
          </div>
          <aside className="min-w-0 lg:sticky lg:top-4">
            <CouponInput />
            <Summary lines={Object.values(lines)} />
            <Link className={linkButton + ' mt-4 w-full shadow-food'} to="/checkout">
              ادامه به پرداخت <ChevronLeft size={18} />
            </Link>
            <p className="mt-3 flex items-center justify-center gap-2 text-xs text-brand-ink/70">
              <ShieldCheck size={17} /> پرداخت صرفاً نمایشی است
            </p>
          </aside>
        </div>
      )}
    </Shell>
  );
}
export function Checkout() {
  const code = useCart((s) => s.coupon);
  const lines = Object.values(useCart((s) => s.lines));
  const clear = useCart((s) => s.clear);
  const save = useAccount((s) => s.saveOrder);
  const navigate = useNavigate();
  const [payment, setPayment] = useState('online');
  const mutation = useMutation({
    mutationFn: createOrder,
    onSuccess: (order) => {
      save(order);
      clear();
      notify('سفارش آزمایشی با موفقیت ثبت شد');
      navigate('/order/success', { state: { id: order.id }, replace: true });
    },
    onError: () => notify('ثبت سفارش ناموفق بود. دوباره تلاش کنید.', 'error'),
  });
  return (
    <Shell title="پرداخت سفارش">
      <OrderSteps current={1} />
      {!lines.length ? (
        <Link className={linkButton} to="/menu">
          ابتدا غذا انتخاب کنید
        </Link>
      ) : (
        <>
          <Link
            to="/cart"
            className="mb-4 inline-flex items-center gap-1 text-sm font-bold text-brand-purple"
          >
            <ArrowRight size={16} /> بازگشت به سبد خرید
          </Link>
          <form
            className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]"
            onSubmit={(e) => {
              e.preventDefault();
              if (mutation.isPending) return;
              const f = new FormData(e.currentTarget);
              mutation.mutate({
                lines,
                coupon: discount(lines, code) ? code : undefined,
                name: String(f.get('name')),
                address: String(f.get('address')),
                payment,
              });
            }}
          >
            <div className="space-y-4">
              <div className={panel + ' space-y-4'}>
                <h2 className="flex items-center gap-2 font-black">
                  <MapPin size={22} className="text-brand-purple" /> مشخصات تحویل
                </h2>
                <p className="rounded-xl bg-brand-yellow/25 p-3 text-xs leading-6">
                  سفارش و پرداخت صرفاً شبیه‌سازی هستند. اطلاعات واقعی وارد نکنید.
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block text-sm font-bold">
                    نام آزمایشی
                    <input
                      name="name"
                      required
                      maxLength={80}
                      className={field + ' mt-2 font-normal'}
                      placeholder="مثلاً کاربر تست"
                    />
                  </label>
                  <label className="block text-sm font-bold">
                    شماره تماس آزمایشی
                    <input
                      name="phone"
                      required
                      type="tel"
                      dir="ltr"
                      inputMode="tel"
                      pattern="[0-9۰-۹٠-٩]{11}"
                      placeholder="09123456789"
                      className={field + ' mt-2 font-normal'}
                    />
                  </label>
                </div>
                <label className="block text-sm font-bold">
                  آدرس آزمایشی
                  <textarea
                    name="address"
                    required
                    maxLength={300}
                    rows={3}
                    className={field + ' mt-2 font-normal'}
                    placeholder="آدرس نمونه را وارد کنید"
                  />
                </label>
                <div className="flex items-center gap-3 rounded-2xl bg-cream p-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-yellow">
                    <Clock size={20} />
                  </span>
                  <div>
                    <p className="text-sm font-bold">زمان تقریبی نمایشی</p>
                    <p className="text-xs">۴۰ تا ۴۵ دقیقه</p>
                  </div>
                </div>
              </div>
              <fieldset className={panel}>
                <legend className="sr-only">روش پرداخت</legend>
                <h2 className="mb-4 flex items-center gap-2 font-black">
                  <Wallet size={22} className="text-brand-purple" /> روش پرداخت
                </h2>
                {[
                  { id: 'online', label: 'پرداخت آنلاین نمایشی', Icon: CreditCard },
                  { id: 'cash', label: 'پرداخت در محل نمایشی', Icon: Truck },
                ].map(({ id, label, Icon }) => (
                  <label
                    key={id}
                    className={
                      'mt-2 flex cursor-pointer items-center gap-3 rounded-2xl border p-3 text-sm transition ' +
                      (payment === id ? 'border-brand-purple bg-brand-purple/5' : 'border-brand-purple/10')
                    }
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={payment === id}
                      onChange={() => setPayment(id)}
                      className="accent-brand-purple"
                    />
                    <Icon size={20} className="shrink-0 text-brand-purple" />
                    {label}
                  </label>
                ))}
              </fieldset>
            </div>
            <aside className="min-w-0 lg:sticky lg:top-4">
              <Summary lines={lines} />
              <Button type="submit" disabled={mutation.isPending} className="mt-4 w-full">
                {mutation.isPending ? 'در حال ثبت…' : 'ثبت سفارش آزمایشی'}
              </Button>
              {mutation.isError && (
                <p role="alert" className="mt-3 text-red-700">
                  ثبت سفارش ناموفق بود. دوباره تلاش کنید.
                </p>
              )}
            </aside>
          </form>
        </>
      )}
    </Shell>
  );
}
export function Success() {
  const { state } = useLocation();
  const order = useAccount((s) => s.orders.find((o) => o.id === state?.id) ?? s.orders[0]);
  return (
    <Shell title="نتیجه سفارش">
      <OrderSteps current={2} />
      <div className={panel + ' mx-auto max-w-lg text-center'}>
        {order ? (
          <>
            <div className="relative mx-auto grid size-28 place-items-center rounded-full bg-brand-yellow/35">
              <Check className="rounded-full bg-brand-yellow p-4 text-brand-purple" size={76} />
            </div>
            <h2 className="my-5 text-2xl font-black">سفارش شما با موفقیت ثبت شد!</h2>
            <div className="my-4 space-y-2 rounded-2xl bg-cream p-4">
              <p className="text-sm">کد سفارش</p>
              <strong dir="ltr" className="block text-xl">
                {order.id}
              </strong>
              <p className="font-bold">
                <Price amount={order.total} />
              </p>
            </div>
            <p className="mb-5 text-sm">هیچ پرداخت واقعی انجام نشده است.</p>
            <Link className={linkButton + ' w-full'} to={'/order/' + order.id}>
              پیگیری سفارش <ChevronLeft size={18} />
            </Link>
          </>
        ) : (
          <p>سفارشی ثبت نشده است.</p>
        )}
        <Link className="mt-4 block underline" to="/">
          بازگشت به خانه
        </Link>
      </div>
    </Shell>
  );
}
export function Tracking() {
  const { id } = useParams();
  const order = useAccount((s) => s.orders.find((o) => o.id === id));
  return (
    <Shell title="پیگیری سفارش">
      {order ? (
        <div className={panel}>
          <p dir="ltr">{order.id}</p>
          <p className="my-3 font-bold">
            مبلغ: <Price amount={order.total} />
          </p>
          <ol className="space-y-4">
            {['سفارش ثبت شد', 'در حال آماده‌سازی', 'ارسال سفارش', 'تحویل'].map((x, i) => (
              <li key={x} className={'flex items-center gap-3 ' + (i === 0 ? 'font-bold' : 'opacity-50')}>
                <span className="rounded-full bg-brand-yellow px-3 py-1">{money(i + 1)}</span>
                {x}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm">وضعیت نمایشی است و ارسال واقعی وجود ندارد.</p>
        </div>
      ) : (
        <p>سفارش پیدا نشد.</p>
      )}
    </Shell>
  );
}
export function Favorites() {
  const favorites = useAccount((s) => s.favorites);
  return (
    <Shell title="علاقه‌مندی‌ها">
      <Cards items={products.filter((p) => favorites.includes(p.slug))} />
    </Shell>
  );
}
export function Account() {
  const { name, signIn, orders } = useAccount();
  return (
    <Shell title="حساب کاربری">
      {name ? (
        <div className={panel}>
          <h2 className="font-bold">سلام {name}</h2>
          <button className="my-3 underline" onClick={() => signIn('')}>
            خروج از حساب نمایشی
          </button>
        </div>
      ) : (
        <form
          className={panel + ' max-w-md'}
          onSubmit={(e) => {
            e.preventDefault();
            signIn(String(new FormData(e.currentTarget).get('name')).trim());
          }}
        >
          <label>
            نام نمایشی
            <input name="name" required className={field + ' my-3'} />
          </label>
          <Button type="submit">ورود آزمایشی</Button>
          <p className="mt-3 text-sm">بدون احراز هویت واقعی</p>
        </form>
      )}
      <Link className={linkButton + ' my-4'} to="/favorites">
        علاقه‌مندی‌ها
      </Link>
      <h2 className="mb-3 text-xl font-black">تاریخچه سفارش‌ها</h2>
      {orders.length ? (
        orders.map((o) => (
          <Link
            key={o.id}
            to={'/order/' + o.id}
            className={panel + ' mb-3 flex flex-wrap justify-between gap-2'}
          >
            <span dir="ltr">{o.id}</span>
            <span>
              <Price amount={o.total} />
            </span>
          </Link>
        ))
      ) : (
        <p>هنوز سفارشی ندارید.</p>
      )}
    </Shell>
  );
}
export function Info({ title, body }: { title: string; body: string }) {
  return (
    <Shell title={title}>
      <div className={panel}>
        <p>{body}</p>
        <Link className={linkButton + ' mt-5'} to="/menu">
          منوی غذاها
        </Link>
      </div>
    </Shell>
  );
}

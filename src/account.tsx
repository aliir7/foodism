import { notify } from './toast';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Heart,
  LogOut,
  MessageCircleMore,
  RotateCcw,
  Smartphone,
  UserRound,
  ReceiptText,
  Pencil,
} from 'lucide-react';
import { money } from './data';
import { Price, Button } from './ui';
import { InnerHeader } from './header';
import { useAccount } from './store';
import { BrandMark } from './brand';

const digits = (s: string) =>
  s.replace(/[۰-۹٠-٩]/g, (d) => String(d.charCodeAt(0) % 16)).replace(/[\s-]/g, '');
const formatPhone = (s: string) => s.replace(/^(\d{4})(\d{3})(\d{4})$/, '$1 $2 $3');
const lifetime = 120;
const cooldown = 30;
type Challenge = { code: string; created: number };
function Login() {
  const signIn = useAccount((s) => s.signIn);
  const [mobile, changeMobile] = useState('');
  const [challenge, setChallenge] = useState<Challenge>();
  const [error, setError] = useState('');
  const [otp, setOtp] = useState('');
  const [now, setNow] = useState(Date.now);
  const input = useRef<HTMLInputElement>(null);
  const elapsed = challenge ? Math.floor((now - challenge.created) / 1000) : 0;
  const left = Math.max(0, lifetime - elapsed);
  useEffect(() => {
    if (!challenge) return;
    input.current?.focus({ preventScroll: true });
    const id = setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t - challenge.created >= lifetime * 1000) clearInterval(id);
    }, 500);
    return () => clearInterval(id);
  }, [challenge]);
  function issue() {
    if (!/^09\d{9}$/.test(mobile)) {
      setError('شماره موبایل باید ۱۱ رقم باشد و با ۰۹ شروع شود.');
      input.current?.focus();
      return;
    }
    const created = Date.now();
    const code = String(100000 + Math.floor(Math.random() * 900000));
    setNow(created);
    setOtp('');
    setError('');
    setChallenge({ code, created });
  }
  return (
    <div className="mx-auto grid max-w-4xl overflow-hidden rounded-[2rem] bg-card shadow-food md:grid-cols-[1.1fr_1fr]">
      <form
        className="min-w-0 px-5 py-7 lg:p-10"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (!challenge) {
            issue();
            return;
          }
          if (Date.now() - challenge.created >= lifetime * 1000) {
            setNow(Date.now());
            return;
          }
          if (otp !== challenge.code) {
            setError('کد تأیید درست نیست. دوباره امتحان کن.');
            input.current?.select();
            return;
          }
          notify('با موفقیت وارد شدی');
          signIn(mobile.slice(0, 4) + '•••' + mobile.slice(-4));
        }}
      >
        <div className="mb-5 flex items-center justify-between">
          <span className="grid size-12 place-items-center rounded-2xl bg-brand-yellow">
            {challenge ? <MessageCircleMore /> : <Smartphone />}
          </span>
          <span className="text-sm font-bold text-brand-mid">مرحله {challenge ? '۲' : '۱'} از ۲</span>
        </div>
        <h1 className="text-2xl font-black text-brand-purple lg:text-3xl">
          {challenge ? 'کد تأیید رو وارد کن' : 'ورود به فودیسم'}
        </h1>
        <div key={challenge?.created ?? 'mobile'} className="hero-slide">
          {challenge ? (
            <div className="my-4 flex flex-wrap items-center justify-between gap-2">
              <bdi dir="ltr">{formatPhone(mobile)}</bdi>
              <button
                type="button"
                className="inline-flex items-center gap-1 py-2 text-sm font-bold text-brand-mid"
                onClick={() => {
                  setChallenge(undefined);
                  setError('');
                  setOtp('');
                  requestAnimationFrame(() => input.current?.focus());
                }}
              >
                <Pencil size={15} />
                ویرایش شماره
              </button>
            </div>
          ) : (
            <p className="my-4 text-sm leading-7">
              برای دیدن سفارش‌ها و غذاهای محبوبت، شماره موبایلت رو وارد کن.
            </p>
          )}
          <label className="block text-sm font-bold" htmlFor="phone-step">
            {challenge ? 'کد ۶ رقمی' : 'شماره موبایل'}
          </label>
          <input
            id="phone-step"
            ref={input}
            dir="ltr"
            type={challenge ? 'text' : 'tel'}
            autoComplete={challenge ? 'one-time-code' : 'tel-national'}
            inputMode="numeric"
            aria-invalid={!!error}
            aria-describedby="login-note login-error"
            placeholder={challenge ? '------' : '0912 345 6789'}
            className={
              'mt-2 h-14 w-full min-w-0 rounded-2xl border border-brand-purple/20 bg-white px-3 text-center font-bold tabular-nums aria-invalid:border-red-600 ' +
              (challenge ? 'text-2xl tracking-[.38em]' : 'text-xl tracking-wider')
            }
            value={challenge ? otp : mobile}
            onChange={(e) => {
              setError('');
              const v = digits(e.target.value);
              if (/^\d*$/.test(v) && v.length <= (challenge ? 6 : 11)) (challenge ? setOtp : changeMobile)(v);
            }}
          />
          <div id="login-error" role="alert" className="mt-2 text-sm text-red-800 empty:hidden">
            {challenge && !left ? 'کد منقضی شد. کد جدید بگیر.' : error}
          </div>
          {challenge && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-cream p-3 text-sm">
              <span>
                کد آزمایشی{' '}
                <strong dir="ltr" data-testid="demo-code" className="tracking-wider">
                  {challenge.code}
                </strong>
              </span>
              <span>{money(left)} ثانیه</span>
            </div>
          )}
          <Button
            disabled={!!challenge && (!left || otp.length !== 6)}
            type="submit"
            className="mt-5 flex min-h-12 w-full items-center justify-center gap-2"
          >
            {challenge ? 'تأیید و ورود' : 'دریافت کد تأیید'}
            <ArrowLeft size={18} />
          </Button>
          {challenge && (
            <button
              type="button"
              disabled={elapsed < cooldown}
              className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 text-sm font-bold text-brand-purple disabled:opacity-65"
              onClick={issue}
            >
              <RotateCcw size={16} />
              دریافت مجدد کد {elapsed < cooldown && 'تا ' + money(cooldown - elapsed) + ' ثانیه دیگر'}
            </button>
          )}
        </div>
        <p id="login-note" className="mt-4 text-xs leading-6 text-brand-ink/75">
          ورود آزمایشی است. کد همین‌جا نمایش داده می‌شود و پیامکی ارسال نمی‌شود.
        </p>
      </form>
      <div
        aria-hidden="true"
        className="relative hidden flex-col items-center justify-center overflow-hidden bg-brand-purple p-7 text-center text-white md:flex"
      >
        <BrandMark className="size-16" />
        <p className="mt-3 text-3xl font-black">خوش اومدی!</p>
        <div className="relative mt-3 w-full max-w-72">
          <div className="absolute inset-[10%] rounded-full bg-brand-yellow" />
          <img src="/assets/spicy.webp" alt="" className="hero-slide relative w-full drop-shadow-xl" />
        </div>
      </div>
    </div>
  );
}
function Profile() {
  const { name, signIn, orders, favorites } = useAccount();
  return (
    <div className="hero-slide mx-auto max-w-2xl">
      <section className="rounded-3xl bg-card card-pad shadow-food">
        <div className="flex flex-wrap items-center gap-3">
          <span className="grid size-12 place-items-center rounded-full bg-brand-yellow">
            <UserRound />
          </span>
          <div>
            <h1 className="text-xl font-black">پروفایل من</h1>
            <bdi dir="ltr" className="text-sm">
              {name}
            </bdi>
          </div>
          <button
            onClick={() => signIn('')}
            className="ms-auto flex items-center gap-1 py-3 text-sm text-red-800"
          >
            <LogOut size={18} />
            خروج
          </button>
        </div>
        <Link
          className="mt-6 md:mt-8 flex items-center gap-2 rounded-2xl bg-cream p-4 font-bold"
          to="/favorites"
        >
          <Heart size={20} />
          علاقه‌مندی‌ها ({money(favorites.length)})<ArrowLeft size={18} className="ms-auto" />
        </Link>
      </section>
      <h2 className="mb-6 lg:mb-8 section-before flex items-center gap-2 text-xl font-black">
        <ReceiptText />
        سفارش‌های این دستگاه
      </h2>
      {orders.length ? (
        orders.map((o) => (
          <Link
            className="mb-4 md:mb-5 lg:mb-6 flex flex-wrap justify-between gap-2 rounded-2xl bg-white p-4"
            key={o.id}
            to={'/order/' + o.id}
          >
            <bdi dir="ltr">{o.id}</bdi>
            <Price amount={o.total} />
          </Link>
        ))
      ) : (
        <section className="rounded-3xl bg-card p-6 text-center">
          <p>هنوز سفارشی ثبت نکردی.</p>
          <Link className="mt-4 inline-flex rounded-full bg-brand-yellow px-6 py-3 font-bold" to="/menu">
            انتخاب غذا
          </Link>
        </section>
      )}
    </div>
  );
}
export default function Account() {
  const name = useAccount((s) => s.name);
  return (
    <>
      <InnerHeader />
      <main className="px-1 page-space">{/^09\d{2}•••\d{4}$/.test(name) ? <Profile /> : <Login />}</main>
    </>
  );
}

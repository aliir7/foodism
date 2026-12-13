import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CurvedSurface } from './shapes';
import { Search, Menu, X, User } from 'lucide-react';
import { CartBadge } from './cart-badge';
import { BrandMark, Wordmark } from './brand';
export const nav = [
  ['/', 'خانه'],
  ['/menu', 'منوی غذاها'],
  ['/offers', 'پیشنهادهای ویژه'],
  ['/about', 'درباره ما'],
  ['/contact', 'تماس با ما'],
];
export function Brand() {
  return (
    <Link
      to="/"
      aria-label="فودیسم، خانه"
      className="inline-flex shrink-0 text-[1.35rem] text-brand-yellow lg:text-3xl"
    >
      <Wordmark />
    </Link>
  );
}
export function InnerHeader() {
  return (
    <div className="relative isolate z-20 pb-8 lg:pb-12">
      <CurvedSurface shape="inner" className="text-brand-purple" />
      <Header />
    </div>
  );
}
export function Header({ light = false }: { light?: boolean } = {}) {
  const [openPath, setOpenPath] = useState<string | null>(null);
  const { pathname } = useLocation();
  const open = openPath === pathname;
  return (
    <>
      <header
        style={light ? { color: 'var(--color-brand-purple)' } : undefined}
        className="relative z-20 flex min-h-16 items-center justify-between gap-2 px-3 py-3 text-white lg:min-h-20 lg:px-14"
      >
        <button
          type="button"
          className="grid size-10 shrink-0 place-items-center lg:hidden"
          aria-label={open ? 'بستن منو' : 'منو'}
          aria-expanded={open}
          aria-controls={open ? 'mobile-header-menu' : undefined}
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          {open ? <X /> : <Menu />}
        </button>
        {light ? (
          <Link to="/" className="inline-flex items-center gap-1 text-xl font-black lg:text-3xl">
            <BrandMark className="size-10 lg:size-14" />
            فودیسم
          </Link>
        ) : (
          <Brand />
        )}
        <nav aria-label="ناوبری اصلی دسکتاپ" className="hidden items-center gap-8 text-sm font-bold lg:flex">
          {nav.map(([url, label]) => (
            <NavLink
              end={url === '/'}
              key={url}
              to={url}
              className={({ isActive }) =>
                'relative py-2 ' +
                (isActive
                  ? 'after:absolute after:inset-x-0 after:-bottom-1 after:h-1 after:rounded-full after:bg-brand-yellow'
                  : '')
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2 lg:gap-3">
          <Link
            to="/account"
            aria-label="پروفایل"
            className="hidden size-11 place-items-center rounded-full bg-white/15 hover:bg-white/25 lg:grid"
          >
            <User size={21} />
          </Link>
          <Link
            to="/menu"
            aria-label="جستجو"
            className="grid size-9 place-items-center rounded-full bg-white/15 lg:size-11"
          >
            <Search size={20} />
          </Link>
          <Link
            to="/cart"
            aria-label="سبد خرید"
            className="flex h-10 items-center gap-2 rounded-full bg-brand-yellow px-3 text-brand-ink lg:px-5"
          >
            <CartBadge />
            <span className="hidden font-bold lg:inline">سبد خرید</span>
          </Link>
        </div>
      </header>
      {open && (
        <nav
          id="mobile-header-menu"
          aria-label="منوی موبایل"
          onKeyDown={(e) => {
            if (e.key === 'Escape') setOpenPath(null);
          }}
          className="absolute inset-x-3 z-30 rounded-2xl bg-brand-purple p-3 text-white shadow-xl lg:hidden"
        >
          {nav.map(([url, label]) => (
            <Link
              onClick={() => setOpenPath(null)}
              className="block rounded-xl p-3 hover:bg-white/10"
              key={url}
              to={url}
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}

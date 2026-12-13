import { lazy, Suspense } from 'react';
const Offers = lazy(() => import('./offers'));
const Contact = lazy(() => import('./contact'));
import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, NavLink, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Home, Grid2X2, ShoppingCart, Tag, User } from 'lucide-react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MenuPage, Detail, CartPage, Checkout, Success, Tracking, Account, Favorites, Info } from './pages';
import { AboutPage } from './about';
import { Footer } from './footer';
import { ToastHost } from './toast';
import { PromoBanner } from './promo';
import './styles.css';
import { Hero } from './hero';
import { ProductRail } from './product-rail';
import { CartBadge } from './cart-badge';
function Landing() {
  const navigate = useNavigate();
  return (
    <main>
      <Hero />
      <div className="mx-auto max-w-[1250px] px-1 py-5 lg:px-10 lg:py-8">
        <ProductRail />
        <PromoBanner onOrder={() => navigate('/offers')} />
      </div>
    </main>
  );
}
export function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <div className="app-frame mx-auto max-w-[1500px] px-3 pt-3 lg:px-6">
      <Suspense
        fallback={
          <div className="min-h-screen" role="status">
            در حال بارگذاری…
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/product/:slug" element={<Detail />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order/success" element={<Success />} />
          <Route path="/order/:id" element={<Tracking />} />
          <Route path="/menu/:category" element={<MenuPage />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/auth" element={<Account />} />
          <Route path="/account/orders" element={<Account />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/account" element={<Account />} />
          <Route path="*" element={<Info title="صفحه پیدا نشد" body="به منوی غذاها برگردید." />} />
        </Routes>
      </Suspense>
      <Footer />
      <nav
        aria-label="ناوبری اصلی موبایل"
        className="mobile-nav fixed inset-x-3 z-30 flex justify-around rounded-3xl border border-brand-purple/10 bg-card p-2 shadow-xl lg:hidden"
      >
        {[
          { to: '/', label: 'خانه', Icon: Home },
          { to: '/menu', label: 'منو', Icon: Grid2X2 },
          { to: '/offers', label: 'ویژه‌ها', Icon: Tag },
          { to: '/cart', label: 'سبد خرید', Icon: ShoppingCart },
          { to: '/account', label: 'پروفایل', Icon: User },
        ].map(({ to, label, Icon }) => (
          <NavLink
            end={to === '/'}
            key={to}
            to={to}
            className={({ isActive }) =>
              'flex min-h-12 min-w-0 flex-col items-center gap-1 rounded-xl px-1 py-2 text-xs whitespace-nowrap aria-current:bg-brand-yellow hover:bg-brand-yellow ' +
              (isActive ? 'bg-brand-yellow font-bold' : '')
            }
          >
            {to === '/cart' ? <CartBadge /> : <Icon size={22} />}
            {label}
          </NavLink>
        ))}
      </nav>
      <ToastHost />
    </div>
  );
}
const client = new QueryClient({ defaultOptions: { queries: { retry: 1, staleTime: 60000 } } });
async function bootstrap() {
  const { worker } = await import('./mocks/browser');
  await worker.start({ onUnhandledRequest: 'bypass' });
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <QueryClientProvider client={client}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </QueryClientProvider>
    </StrictMode>,
  );
}
bootstrap().catch(() => {
  document.getElementById('root')!.textContent =
    'راه‌اندازی سرویس آزمایشی ناموفق بود. npm install را دوباره اجرا کنید و از localhost یا HTTPS استفاده کنید.';
});

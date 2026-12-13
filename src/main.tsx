import { lazy, Suspense } from 'react';
import { NotFound } from './not-found';
import { Reveal } from './reveal';
import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Home, Grid2X2, ShoppingCart, Tag, User } from 'lucide-react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MenuPage, Detail, CartPage, Checkout, Success, Favorites } from './pages';
import { AboutPage } from './about';
import { Footer } from './footer';
import { ToastHost } from './toast';
import { PromoBanner } from './promo';
import './styles.css';
import { Hero } from './hero';
import { ProductRail } from './product-rail';
import { CartBadge } from './cart-badge';
const Tracking = lazy(() => import('./tracking'));
const Account = lazy(() => import('./account'));
const Offers = lazy(() => import('./offers'));
const Contact = lazy(() => import('./contact'));
function Landing() {
  const navigate = useNavigate();
  return (
    <main>
      <Hero />
      <div className="mx-auto max-w-[1250px] px-1 py-5 lg:px-10 lg:py-8">
        <Reveal delay={75}>
          <ProductRail />
        </Reveal>
        <Reveal delay={110}>
          <PromoBanner onOrder={() => navigate('/offers')} />
        </Reveal>
      </div>
    </main>
  );
}
const tabs = [
  { to: '/', label: 'خانه', Icon: Home },
  { to: '/menu', label: 'منو', Icon: Grid2X2 },
  { to: '/offers', label: 'ویژه‌ها', Icon: Tag },
  { to: '/cart', label: 'سبد خرید', Icon: ShoppingCart },
  { to: '/account', label: 'پروفایل', Icon: User },
];
const relatedTabs: Record<string, string> = {
  product: 'menu',
  checkout: 'cart',
  auth: 'account',
  favorites: 'account',
  order: 'account',
};
export function App() {
  const { pathname } = useLocation();
  const section = pathname.split('/')[1];
  const active = tabs.findIndex((tab) => tab.to === '/' + (relatedTabs[section] ?? section));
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
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Footer />
      <nav
        aria-label="ناوبری اصلی موبایل"
        className="mobile-nav fixed inset-x-3 z-30 grid grid-cols-5 rounded-3xl border border-brand-purple/10 bg-card shadow-xl lg:hidden"
      >
        {active >= 0 && (
          <span
            aria-hidden="true"
            className="dock-indicator"
            style={{ transform: 'translateX(' + -100 * active + '%)' }}
          />
        )}
        {tabs.map(({ to, label, Icon }, i) => (
          <Link aria-current={active === i ? 'page' : undefined} key={to} to={to} className="dock-tab">
            <span className="dock-icon">{to === '/cart' ? <CartBadge /> : <Icon size={22} />}</span>
            <span>{label}</span>
          </Link>
        ))}
      </nav>
      <ToastHost />
    </div>
  );
}
const client = new QueryClient({ defaultOptions: { queries: { retry: 1, staleTime: 60000 } } });
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={client}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);

import { Link } from 'react-router-dom';
import { Home, Utensils, Pizza, CupSoda } from 'lucide-react';
import { InnerHeader } from './header';
export function NotFound() {
  return (
    <>
      <InnerHeader />
      <main className="mx-auto max-w-3xl px-3 page-space text-center">
        <div
          aria-hidden="true"
          dir="ltr"
          className="hero-slide relative mx-auto flex max-w-xl items-center justify-center text-[clamp(6rem,23vw,13rem)] font-black leading-none text-brand-purple"
        >
          <Pizza className="absolute left-[3%] top-0 -rotate-12 text-brand-mid/40" size={38} />
          ۴<img className="w-[36%] rotate-12 drop-shadow-lg" src="/assets/cheese.webp" alt="" />۴
          <CupSoda className="absolute bottom-0 right-[4%] rotate-12 text-brand-mid/40" size={40} />
        </div>
        <h1 className="mt-7 text-2xl font-black lg:text-4xl">
          <span className="sr-only">۴۰۴ · </span>این صفحه توی منو نیست!
        </h1>
        <p className="my-4 text-sm leading-7">شاید آدرس اشتباهه یا صفحه جابه‌جا شده. از اینجا ادامه بده.</p>
        <div className="flex flex-wrap justify-center gap-3 font-bold">
          <Link to="/menu" className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-6 py-3">
            <Utensils size={18} />
            دیدن منو
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-brand-purple px-6 py-3 text-white"
          >
            <Home size={18} />
            صفحه اصلی
          </Link>
        </div>
      </main>
    </>
  );
}

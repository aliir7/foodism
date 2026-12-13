import { Link } from 'react-router-dom';
import { ArrowUp, Code2, Pizza, Sandwich, IceCreamCone, CupSoda, Drumstick, Croissant } from 'lucide-react';
import { BrandMark } from './brand';
import { nav } from './header';
import { BranchInfo } from './branch';
export function Footer() {
  return (
    <footer className="relative mt-28 rounded-b-3xl bg-brand-purple px-5 pb-6 text-white lg:mt-36 lg:px-[7%]">
      <svg
        className="absolute inset-x-0 bottom-[calc(100%-1px)] h-12 w-full lg:h-20"
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          className="text-brand-purple"
          d="M0 50Q95 0 231 37T525 37T810 37T1070 35Q1155 8 1200 34V80H0Z"
        />
      </svg>
      <div className="relative flex min-h-28 flex-col items-start justify-center gap-3 pb-6 md:flex-row md:items-center md:gap-7">
        <img
          src="/assets/footer-fries.webp"
          alt=""
          className="absolute -left-4 bottom-5 w-[34%] max-w-48 -rotate-12 drop-shadow-xl md:left-0 md:max-w-[18%]"
        />
        <Pizza className="absolute right-0 hidden rotate-12 opacity-25 lg:block" size={65} />
        <IceCreamCone className="absolute left-[22%] hidden -rotate-12 opacity-25 lg:block" size={50} />
        <h2 className="text-xl font-black md:text-3xl lg:text-4xl">هنوز گرسنه‌ای؟</h2>
        <Link
          to="/menu"
          className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-3 text-sm font-black text-brand-ink transition hover:-translate-y-1"
        >
          <Sandwich size={20} />
          مشاهده منو
        </Link>
      </div>
      <div className="relative grid gap-6 py-7 md:grid-cols-3">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 text-white/15">
          <CupSoda
            size={48}
            className="absolute left-[8%] top-[29%] -rotate-12 md:left-auto md:right-[23%] md:top-[40%]"
          />
          <Drumstick
            size={46}
            className="absolute bottom-[13%] left-[7%] rotate-12 md:left-[39%] md:bottom-[17%]"
          />
          <Croissant size={42} className="absolute left-[2%] top-[6%] hidden -rotate-12 lg:block" />
        </div>
        <div className="flex items-center justify-between gap-2 md:block">
          <Link to="/" className="inline-flex items-center gap-1 text-2xl font-black lg:text-4xl">
            <BrandMark className="size-11 lg:size-16" />
            فودیسم
          </Link>
          <p className="text-xs leading-6 md:mt-3 md:text-base">
            فست‌فودی خوشمزه
            <br />
            برای همه سلیقه‌ها
          </p>
        </div>
        <div className="md:px-6">
          <h3 className="font-black">دسترسی سریع</h3>
          <div className="mt-2 grid grid-cols-2 text-sm md:grid-cols-1">
            {nav.slice(1).map(([url, label]) => (
              <Link className="py-2 hover:text-brand-yellow" to={url} key={url}>
                {label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-black">ارتباط با ما</h3>
          <BranchInfo small />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <p>تمامی حقوق برای فودیسم محفوظ است.</p>
        <a href="https://www.alirezaeii.ir/fa" className="inline-flex items-center gap-2">
          <Code2 className="text-brand-yellow" />
          طراحی و توسعه <strong>علی رضایی</strong>
        </a>
        <button
          aria-label="بازگشت به بالا"
          className="rounded-full bg-white/10 p-3"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ArrowUp size={18} />
        </button>
      </div>
    </footer>
  );
}

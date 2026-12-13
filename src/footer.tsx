import { Link } from 'react-router-dom';
import { ArrowUp, Code2, Pizza, Sandwich, IceCreamCone, CupSoda, Drumstick, Croissant } from 'lucide-react';
import { BrandMark } from './brand';
import { nav } from './header';
import { BranchInfo } from './branch';
export function Footer() {
  return (
    <footer className="relative mt-32 rounded-b-3xl bg-brand-purple px-4 pb-6 md:px-7 text-white lg:mt-36 lg:px-[7%]">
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
      <div className="relative flex min-h-32 flex-col items-start justify-start gap-3 md:flex-row md:items-center md:justify-center md:gap-6 md:pb-6 lg:min-h-28">
        <div className="fries-signature">
          <img
            src="/assets/footer-fries.webp"
            alt=""
            className="absolute left-1/2 top-0 w-full -translate-x-1/2 -translate-y-1/2 -rotate-12 drop-shadow-xl"
          />
          <p className="text-center text-xs font-bold leading-6 md:text-sm lg:hidden">
            حال خوب،<br/>یه لقمه نزدیک‌تر
          </p>
        </div>
        <Pizza className="absolute right-0 hidden rotate-12 opacity-25 lg:block" size={65} />
        <IceCreamCone className="absolute left-[22%] hidden -rotate-12 opacity-25 lg:block" size={50} />
        <h2 className="text-lg font-black min-[360px]:text-xl md:text-2xl lg:text-4xl">هنوز گرسنه‌ای؟</h2>
        <Link
          to="/menu"
          className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-4 md:px-5 py-3 text-sm font-black text-brand-ink transition hover:-translate-y-1"
        >
          <Sandwich size={20} />
          مشاهده منو
        </Link>
      </div>
      <div className="relative grid gap-6 pb-5 md:grid-cols-[1fr_1fr_1.3fr] md:pt-5 lg:grid-cols-3 lg:py-7">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 text-white/15">
          <CupSoda
            size={48}
            className="absolute left-[10%] top-[6%] -rotate-12 md:left-auto md:right-[20%] md:top-[40%]"
          />
          <Drumstick
            size={46}
            className="absolute bottom-[13%] left-[7%] rotate-12 md:left-[42%] md:bottom-[17%]"
          />
          <Croissant size={42} className="absolute left-[2%] top-[6%] hidden -rotate-12 lg:block" />
        </div>
        <div className="flex items-center gap-2 md:block">
          <Link to="/" className="inline-flex items-center gap-1 text-2xl font-black lg:text-4xl">
            <BrandMark className="size-11 lg:size-16" />
            فودیسم
          </Link>
          <p className="mt-3 hidden leading-7 lg:block">
            حال خوب،
            <br />
            یه لقمه نزدیک‌تر
          </p>
        </div>
        <div className="md:px-3 lg:px-6">
          <h3 className="font-black">دسترسی سریع</h3>
          <div className="mt-2 grid grid-cols-2 gap-x-4 text-sm md:grid-cols-1">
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
      <div className="mt-4 grid grid-cols-[1fr_auto] items-center gap-2 text-xs md:flex md:justify-between">
        <p>تمامی حقوق برای فودیسم محفوظ است.</p>
        <a href="https://www.alirezaeii.ir/fa" className="inline-flex items-center gap-2">
          <Code2 className="text-brand-yellow" />
          طراحی و توسعه <strong>علی رضایی</strong>
        </a>
        <button
          aria-label="بازگشت به بالا"
          className="col-start-2 row-start-1 row-span-2 rounded-full bg-white/10 p-3"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ArrowUp size={18} />
        </button>
      </div>
    </footer>
  );
}

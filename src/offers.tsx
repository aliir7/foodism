import { useState } from 'react';
import { motion, AnimatePresence, MotionConfig, useReducedMotion } from 'motion/react';
import {
  ShoppingCart,
  Plus,
  Minus,
  Check,
  ArrowLeft,
  Utensils,
  Pizza,
  CupSoda,
  Sandwich,
} from 'lucide-react';
import { food, steps, custom, featured, combos, type Deal } from './deals';
import { InnerHeader } from './header';
import { money } from './data';
import { Price } from './ui';
import { useCart } from './store';
import { Tickets } from './coupon';
function Buy({ deal, compact = false }: { deal: Deal; compact?: boolean }) {
  const count = useCart((s) => s.lines[deal.slug]?.quantity ?? 0);
  const add = useCart((s) => s.add);
  const remove = useCart((s) => s.remove);
  return count ? (
    <div className="inline-flex items-center gap-2 rounded-full bg-white p-1 text-brand-ink shadow-food">
      <button
        className="grid size-10 place-items-center rounded-full bg-brand-yellow"
        aria-label={'افزایش ' + deal.name}
        onClick={() => add(deal.slug)}
      >
        <Plus size={19} />
      </button>
      <strong aria-live="polite">{money(count)}</strong>
      <button
        className="grid size-10 place-items-center"
        aria-label={'کاهش ' + deal.name}
        onClick={() => remove(deal.slug)}
      >
        <Minus size={19} />
      </button>
    </div>
  ) : (
    <button
      aria-label={'افزودن ' + deal.name}
      className={
        'inline-flex min-h-12 items-center justify-center gap-2 bg-brand-yellow font-black text-brand-ink transition-transform active:scale-95 ' +
        (compact ? 'size-12 rounded-2xl' : 'rounded-full px-6')
      }
      onClick={() => add(deal.slug)}
    >
      {compact ? (
        <Plus />
      ) : (
        <>
          <ShoppingCart size={21} />
          افزودن به سبد
        </>
      )}
    </button>
  );
}
function Pricing({ deal }: { deal: Deal }) {
  return (
    <div>
      <del className="block text-xs opacity-75">{money(deal.original)}</del>
      <strong className="text-lg">
        <Price amount={deal.price} />
      </strong>
    </div>
  );
}
export function Builder() {
  const [step, go] = useState(0);
  const [parts, set] = useState<string[]>([]);
  const result = custom(parts);
  const sum = parts.reduce((s, id) => s + food(id).price, 0);
  const reduced = useReducedMotion();
  return (
    <section
      id="builder"
      className="grid scroll-mt-4 gap-5 rounded-[2rem] bg-white p-4 shadow-food lg:grid-cols-[1.4fr_1fr] lg:p-8"
    >
      <div className="min-w-0">
        <h2 className="text-2xl font-black text-brand-purple lg:text-3xl">کمبوی خودتو بساز!</h2>
        <p className="mt-2 text-sm">سه انتخاب، ۱۰٪ تخفیف روی کل ترکیب</p>
        <div className="my-5 flex gap-1">
          {steps.map((s, i) => (
            <button
              key={s.label}
              disabled={i > parts.length}
              aria-current={i === step ? 'step' : undefined}
              onClick={() => go(i)}
              className="flex min-h-12 flex-1 items-center justify-center gap-1 rounded-xl bg-cream text-xs font-bold disabled:opacity-60 aria-current:bg-brand-purple aria-current:text-white lg:text-base"
            >
              {parts[i] ? <Check size={15} /> : money(i + 1)} {s.label}
            </button>
          ))}
        </div>
        <div className="grid max-h-64 grid-cols-2 gap-2 overflow-y-auto p-1 md:grid-cols-3">
          {steps[step].items.map((id) => {
            const p = food(id);
            return (
              <button
                key={id}
                aria-pressed={parts[step] === id}
                className="rounded-2xl border-2 border-cream p-2 text-sm transition hover:bg-cream aria-pressed:border-brand-yellow"
                onClick={() => {
                  const next = parts.slice();
                  next[step] = id;
                  set(next);
                  go(Math.min(step + 1, 2));
                }}
              >
                <img className="mx-auto size-16 object-contain" src={'/assets/' + p.image + '.webp'} alt="" />
                <strong className="block">{p.name}</strong>
                <Price className="text-xs" amount={p.price} />
              </button>
            );
          })}
        </div>
      </div>
      <div className="flex min-w-0 flex-col items-center justify-center rounded-3xl bg-cream p-4 text-center">
        <div className="relative mx-auto flex h-36 w-full max-w-xs items-center justify-center" dir="ltr">
          {!parts.length && <Utensils size={62} className="text-brand-mid/30" />}
          <AnimatePresence>
            {parts.map((id, i) => (
              <motion.img
                key={id}
                initial={reduced ? false : { scale: 0.8, y: -14, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={reduced ? undefined : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.24 }}
                className={
                  'absolute object-contain drop-shadow-lg ' +
                  ['bottom-0 left-[21%] z-10 h-28 w-[58%]', 'left-0 h-28 w-[42%]', 'right-0 h-36 w-[38%]'][i]
                }
                src={'/assets/' + food(id).image + '.webp'}
                alt={food(id).name}
              />
            ))}
          </AnimatePresence>
        </div>
        <div className="mt-3 space-y-2" aria-live="polite">
          <p className="text-sm">
            {parts.map((i) => food(i).name).join(' + ') || 'اول غذای اصلی رو انتخاب کن'}
          </p>
          {result ? (
            <>
              <Pricing deal={result} />
              <p className="text-sm text-green-800">
                <Price amount={sum - result.price} /> صرفه‌جویی
              </p>
              <Buy deal={result} />
            </>
          ) : (
            <p className="font-bold">
              جمع انتخاب‌ها · <Price amount={sum} />
            </p>
          )}
        </div>
        {parts.length > 0 && (
          <button
            className="mt-2 p-2 text-sm underline"
            onClick={() => {
              set([]);
              go(0);
            }}
          >
            شروع دوباره
          </button>
        )}
      </div>
    </section>
  );
}
export default function Offers() {
  const reduced = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      <InnerHeader />
      <main>
        <section className="deal-hero relative isolate section-before rounded-t-3xl grid items-center overflow-hidden bg-brand-purple px-4 pt-5 pb-14 text-center text-white md:grid-cols-2 md:px-[6%] lg:pb-20">
          <Pizza className="absolute right-[5%] top-8 -z-10 rotate-12 opacity-20" size={62} />
          <CupSoda className="absolute bottom-24 left-[3%] -z-10 -rotate-12 opacity-20" size={70} />
          <Sandwich className="absolute bottom-[18%] right-[8%] -z-10 hidden opacity-20 md:block" size={64} />
          <div className="z-10">
            <h1 className="text-2xl font-black lg:text-4xl">پیشنهادهای ویژه</h1>
            <h2 className="my-2 text-[clamp(2rem,5.4vw,5rem)] font-black leading-snug text-brand-yellow">
              {featured.name}
            </h2>
            <p className="mb-4 text-sm lg:text-lg">{featured.description}</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Pricing deal={featured} />
              <Buy deal={featured} />
            </div>
            <a href="#builder" className="mt-3 inline-flex items-center gap-2 p-2 text-sm font-bold">
              کمبوی خودتو بساز <ArrowLeft size={17} />
            </a>
          </div>
          <div className="relative order-first mx-auto w-full max-w-lg md:order-last">
            <img
              className="hero-slide mx-auto h-[clamp(14rem,33vw,29rem)] w-full object-contain drop-shadow-xl"
              src="/assets/today.webp"
              alt={featured.name}
            />
            <span className="burst absolute right-[7%] top-[10%] grid size-20 rotate-12 place-content-center bg-brand-yellow text-sm font-black text-brand-ink lg:size-28 lg:text-xl">
              <span className="text-2xl lg:text-4xl">۲۰٪</span>تخفیف
            </span>
          </div>
          <svg
            className="absolute bottom-[-1px] h-10 w-full lg:h-16"
            viewBox="0 0 1200 80"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              fill="var(--color-cream)"
              d="M0 37Q100 0 230 41T515 39T803 41T1050 37Q1140 9 1200 29V80H0Z"
            />
          </svg>
        </section>
        <div className="mx-auto max-w-6xl page-space section-stack lg:px-6">
          <section>
            <h2 className="mb-4 text-center text-2xl font-black text-brand-purple lg:text-4xl">
              کمبوهای اقتصادی
            </h2>
            <div className="combo-rail flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-4 pt-2 md:grid md:grid-cols-3">
              {combos.map((d, i) => (
                <motion.article
                  key={d.slug}
                  initial={reduced ? false : { y: 12, opacity: 0.7 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.32, delay: 0.055 * i }}
                  className="group relative flex w-[78%] max-w-xs shrink-0 snap-center flex-col rounded-[1.6rem] bg-white p-4 text-center shadow-food md:w-auto md:max-w-none"
                >
                  <span className="absolute left-3 top-4 z-10 -rotate-6 rounded-xl bg-brand-mid px-3 py-1 text-sm font-bold text-white">
                    {money(d.percent)}٪ تخفیف
                  </span>
                  <img
                    src={'/assets/' + d.image + '.webp'}
                    className="mx-auto h-48 w-full object-contain transition-transform duration-300 group-hover:scale-105 lg:h-60"
                    alt={d.name}
                  />
                  <h3 className="text-xl font-black text-brand-purple lg:text-2xl">{d.name}</h3>
                  <p className="mb-3 mt-1 text-sm leading-6">{d.description}</p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-brand-purple/10 pt-3">
                    <Pricing deal={d} />
                    <Buy deal={d} compact />
                  </div>
                  <p className="mt-2 text-start text-xs text-green-800">
                    <Price amount={d.original - d.price} /> صرفه‌جویی
                  </p>
                </motion.article>
              ))}
            </div>
          </section>
          <Tickets />
          <Builder />
        </div>
      </main>
    </MotionConfig>
  );
}

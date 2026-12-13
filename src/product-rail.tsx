import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { products, money } from './data';
import { ProductCard } from './ui';
import { useCart } from './store';

export function ProductCarousel({ children, combos = false }: { children: ReactNode; combos?: boolean }) {
  const title = combos ? 'کمبوهای اقتصادی' : 'محبوب‌های فودیسم';
  const label = combos ? 'کمبوی' : 'محصول';
  const rail = useRef<HTMLDivElement>(null);
  const step = useRef(0);
  const [last, setLast] = useState(0);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const el = rail.current!;
    const measure = () => {
      const width = el.firstElementChild?.getBoundingClientRect().width ?? 0;
      step.current = width + parseFloat(getComputedStyle(el).columnGap);
      if (!step.current) return;
      const end = Math.round((el.scrollWidth - el.clientWidth) / step.current);
      setLast(end);
      setIndex(Math.min(end, Math.round(Math.abs(el.scrollLeft) / step.current)));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    return () => observer.disconnect();
  }, []);
  function go(next: number) {
    const target = (next + last + 1) % (last + 1);
    rail.current?.scrollTo({
      left: -target * step.current,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }
  const arrow =
    'grid size-11 place-items-center rounded-full bg-brand-mid text-white transition active:scale-90 hover:bg-brand-purple';
  return (
    <section aria-label={title} aria-roledescription="اسلایدر">
      <div className="flex min-h-11 items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-lg font-black lg:text-3xl">
          <svg
            className="h-7 w-5 shrink-0 text-brand-yellow lg:h-10 lg:w-8"
            viewBox="0 0 24 32"
            aria-hidden="true"
          >
            <path fill="currentColor" d="M22 0 2 14 17 10ZM24 15 1 17 24 22ZM18 32 3 21 9 31Z" />
          </svg>
          {title}
        </h2>
        {last > 0 && (
          <div className="flex gap-2">
            <button type="button" aria-label={label + ' قبل'} onClick={() => go(index - 1)} className={arrow}>
              <ChevronRight size={20} />
            </button>
            <button type="button" aria-label={label + ' بعد'} onClick={() => go(index + 1)} className={arrow}>
              <ChevronLeft size={20} />
            </button>
          </div>
        )}
      </div>
      <div
        ref={rail}
        data-testid={combos ? 'combo-rail' : 'product-rail'}
        onScroll={(e) => {
          if (step.current)
            setIndex(Math.min(last, Math.round(Math.abs(e.currentTarget.scrollLeft) / step.current)));
        }}
        className={
          'product-rail -mx-1 flex snap-x snap-mandatory overflow-x-auto px-1 pb-5 ' +
          (combos ? 'combo-rail card-gap pt-6 lg:pt-8 lg:-mb-5' : 'gap-3 pt-4 lg:gap-5 lg:pt-5')
        }
      >
        {children}
      </div>
      {combos && last > 0 && (
        <div className="-my-3 flex justify-center">
          {Array.from({ length: last + 1 }, (_, i) => (
            <button
              type="button"
              key={i}
              aria-label={'نمایش صفحه ' + money(i + 1)}
              aria-current={i === index ? 'true' : undefined}
              className="grid size-11 place-items-center rounded-full"
              onClick={() => go(i)}
            >
              <span
                className={
                  'h-2 rounded-full transition-[width,background-color] ' +
                  (index === i ? 'w-6 bg-brand-mid' : 'w-2 bg-brand-purple/25')
                }
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export function ProductRail() {
  const add = useCart((s) => s.add);
  const navigate = useNavigate();
  return (
    <ProductCarousel>
      {products.map((p) => (
        <div key={p.slug} className="rail-item flex min-w-0 shrink-0 flex-col snap-start">
          <ProductCard product={p} onAdd={() => add(p.slug)} onOpen={() => navigate('/product/' + p.slug)} />
        </div>
      ))}
    </ProductCarousel>
  );
}

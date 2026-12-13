import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Bike,
  Check,
  ChefHat,
  Clock3,
  House,
  MapPin,
  ReceiptText,
  RotateCcw,
  ShoppingBag,
  Store,
} from 'lucide-react';
import { Shell } from './pages';
import { CurvedSurface } from './shapes';
import { Price } from './ui';
import { useAccount, useCart } from './store';
import { delivery, extras, lineKey, linePrice, type Order } from './order';
import { money } from './data';
import { lookup } from './deals';
import { notify } from './toast';

const stages = [
  { at: 0, label: 'ثبت سفارش', title: 'سفارش ثبت شد', art: 'receipt', Icon: ReceiptText },
  { at: 10, label: 'آماده‌سازی', title: 'غذات داره آماده می‌شه', art: 'chef', Icon: ChefHat },
  { at: 45, label: 'ارسال', title: 'پیک توی راهه!', art: 'rider', Icon: Bike },
  { at: 90, label: 'تحویل', title: 'تحویل شد، نوش جان!', art: 'delivered', Icon: ShoppingBag },
];
const duration = stages[stages.length - 1].at;
const panel = 'rounded-3xl bg-card card-pad shadow-food';

function Timeline({ current }: { current: number }) {
  return (
    <ol aria-label="مراحل سفارش" className="relative grid grid-cols-4">
      <li
        aria-hidden="true"
        className="absolute inset-x-[12.5%] top-5 h-1 overflow-hidden rounded-full bg-brand-purple/10 md:top-6"
      >
        <span
          className="block h-full origin-right bg-brand-mid transition-transform duration-500"
          style={{ transform: 'scaleX(' + current / (stages.length - 1) + ')' }}
        />
      </li>
      {stages.map(({ label, Icon }, i) => {
        const Symbol = i < current ? Check : Icon;
        return (
          <li
            key={label}
            aria-current={i === current ? 'step' : undefined}
            className={
              'relative flex flex-col items-center gap-3 text-center text-xs md:text-base ' +
              (i === current
                ? 'font-black text-brand-purple'
                : i < current
                  ? 'font-bold'
                  : 'text-brand-ink/70')
            }
          >
            <span
              className={
                'grid size-11 place-items-center rounded-full transition-colors duration-300 md:size-13 ' +
                (i === current
                  ? 'bg-brand-yellow text-brand-purple ring-4 ring-brand-yellow/25'
                  : i < current
                    ? 'bg-brand-mid text-white'
                    : 'bg-card ring-2 ring-inset ring-brand-purple/15')
              }
            >
              <Symbol size={22} />
            </span>
            {i < current && <span className="sr-only">انجام شده</span>}
            {label}
          </li>
        );
      })}
    </ol>
  );
}

function DeliveryRoute({ progress }: { progress: number }) {
  // Follow the two streets in the local illustration, in its unrotated coordinate system.
  const distance = progress * 500;
  const x = 100 + Math.min(distance, 220) + Math.max(0, distance - 330);
  const y = distance < 220 ? 240 : Math.min(350, 240 + distance - 220);
  return (
    <section className={panel}>
      <div className="mb-6 flex items-center justify-between gap-2 lg:mb-8">
        <h2 className="text-xl font-black">مسیر پیک</h2>
        <span className="text-xs text-brand-purple">موقعیت شبیه‌سازی‌شده</span>
      </div>
      <svg
        role="img"
        aria-label="مسیر نمایشی از فودیسم تا مقصد"
        className="w-full rounded-2xl"
        viewBox="0 100 640 316"
      >
        <image href="/assets/neighborhood.svg" width="640" height="480" />
        <g transform="rotate(-12 320 240)">
          <path
            d="M100 240H320V350H490"
            fill="none"
            stroke="#842584"
            strokeWidth="8"
            strokeDasharray="4 16"
            strokeLinecap="round"
          />
          <path
            d="M100 240H320V350H490"
            fill="none"
            stroke="#56105e"
            strokeWidth="9"
            strokeLinejoin="round"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - progress}
            className="transition-[stroke-dashoffset] duration-1000 ease-linear"
          />
          {[
            [100, 240],
            [490, 350],
          ].map(([cx, cy], i) => {
            const Icon = i ? House : Store;
            return (
              <g key={cx} transform={'translate(' + cx + ' ' + cy + ') rotate(12)'}>
                <circle r="30" fill="#56105e" stroke="white" strokeWidth="5" />
                <Icon x="-15" y="-15" size={30} color="white" />
              </g>
            );
          })}
          <g
            style={{ transform: 'translate(' + x + 'px,' + y + 'px) rotate(12deg)' }}
            className="transition-transform duration-1000 ease-linear"
          >
            <circle cy="-45" r="36" fill="#ffd126" stroke="white" strokeWidth="5" />
            <Bike x="-21" y="-66" size={42} color="#56105e" />
          </g>
        </g>
      </svg>
    </section>
  );
}

function Progress({ date }: { date: string }) {
  const start = Date.parse(date);
  const elapsed = () => Math.min(duration, Math.max(0, Math.floor((Date.now() - start) / 1000)));
  const [seconds, setSeconds] = useState(elapsed);
  const done = seconds >= duration;
  useEffect(() => {
    if (done) return;
    const timer = setInterval(() => setSeconds(elapsed()), 1000);
    return () => clearInterval(timer);
  }, [done, start]);
  const current = stages.filter((stage) => seconds >= stage.at).length - 1;
  const stage = stages[current];
  const previous = useRef(current);
  useEffect(() => {
    if (current === 2 && previous.current < 2) notify('سفارشت به پیک تحویل داده شد', 'dispatch');
    previous.current = current;
  }, [current]);
  return (
    <div className="grid gap-6 md:gap-8">
      <section className="relative isolate flex flex-col items-center gap-3 px-4 pt-6 pb-12 text-center text-white md:flex-row md:justify-around md:gap-8 md:px-10 md:py-12 md:text-start">
        <CurvedSurface shape="hero" />
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-brand-yellow">
            <Clock3 size={15} />
            رهگیری آزمایشی
          </span>
          <h2 aria-live="polite" className="mt-3 text-2xl font-black leading-relaxed md:text-3xl lg:text-4xl">
            {stage.title}
          </h2>
          <p className="mt-2 text-sm leading-7 text-white/90 md:text-base">
            {done ? (
              'این سفارش آزمایشی تکمیل شد.'
            ) : (
              <>
                تا تحویل تقریبی{' '}
                <strong className="ms-1 inline-block min-w-16 text-lg text-brand-yellow tabular-nums">
                  {money(duration - seconds)} ثانیه
                </strong>
              </>
            )}
          </p>
        </div>
        <div className="relative isolate size-40 shrink-0 md:size-52 lg:size-60">
          <div className="absolute inset-[8%] -z-10 rounded-full bg-brand-yellow" />
          <img
            key={stage.art}
            alt=""
            className="hero-slide size-full object-contain drop-shadow-lg"
            width={496}
            height={496}
            src={'/assets/status-' + stage.art + '.webp'}
          />
        </div>
      </section>
      <Timeline current={current} />
      {current === 2 && <DeliveryRoute progress={(seconds - stage.at) / (duration - stage.at)} />}
    </div>
  );
}

function Receipt({ order }: { order: Order }) {
  const repeat = useCart((s) => s.repeat);
  const navigate = useNavigate();
  const amounts = order.receipt?.amounts ?? order.lines.map(linePrice);
  const sum = amounts.reduce((a, b) => a + b, 0);
  const fee = order.receipt?.delivery ?? delivery(order.lines);
  const saved = order.receipt?.discount ?? Math.max(0, sum + fee - order.total);
  return (
    <section>
      <h2 className="mb-6 flex items-center gap-2 text-xl font-black lg:mb-8 lg:text-2xl">
        <ReceiptText />
        جزئیات سفارش
      </h2>
      <div className="grid items-start gap-6 md:gap-8 lg:grid-cols-[1.4fr_1fr]">
        <ul className={panel + ' grid gap-6'}>
          {order.lines.map((line, i) => {
            const item = lookup(line.slug);
            const options = extras
              .filter((e) => line.extras.includes(e.id))
              .map((e) => e.name)
              .join('، ');
            return (
              <li key={lineKey(line.slug, line.extras)} className="flex items-center gap-3">
                {item && (
                  <img
                    alt=""
                    width={80}
                    height={80}
                    className="size-16 shrink-0 object-contain md:size-20"
                    src={'/assets/' + item.image + '.webp'}
                  />
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-black">
                      {item?.name ?? 'محصول'} × {money(line.quantity)}
                    </h3>
                    <Price className="text-sm font-bold" amount={amounts[i]} />
                  </div>
                  {item && 'parts' in item && <p className="mt-2 text-sm leading-7">{item.description}</p>}
                  {options && <p className="mt-2 text-sm leading-7">{options}</p>}
                </div>
              </li>
            );
          })}
        </ul>
        <div className={panel + ' grid gap-4 text-sm'}>
          <p className="flex gap-2 leading-7 [overflow-wrap:anywhere]">
            <MapPin size={20} className="mt-1 shrink-0 text-brand-mid" />
            {order.address}
          </p>
          <div className="flex justify-between">
            جمع اقلام <Price amount={sum} />
          </div>
          {saved > 0 && (
            <div className="flex flex-wrap justify-between text-green-800">
              <span>تخفیف {order.coupon}</span>
              <Price amount={saved} />
            </div>
          )}
          <div className="flex justify-between">
            هزینه ارسال <Price amount={fee} />
          </div>
          <div className="flex flex-wrap justify-between gap-2 text-base font-black text-brand-purple">
            مبلغ نهایی <Price amount={order.total} />
          </div>
          <button
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-brand-yellow px-4 py-3 font-black transition active:scale-95"
            onClick={() => {
              repeat(order.lines);
              navigate('/cart');
            }}
          >
            <RotateCcw size={18} />
            سفارش دوباره
          </button>
        </div>
      </div>
    </section>
  );
}

export default function Tracking() {
  const { id } = useParams();
  const order = useAccount((s) => s.orders.find((o) => o.id === id));
  return (
    <Shell title="پیگیری سفارش">
      {order ? (
        <div className="section-stack">
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm">
              <span>
                کد سفارش{' '}
                <bdi dir="ltr" className="font-black text-brand-mid">
                  {order.id}
                </bdi>
              </span>
              <time dateTime={order.date}>
                {new Date(order.date).toLocaleString('fa-IR', {
                  day: 'numeric',
                  month: 'long',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </time>
            </div>
            <Progress date={order.date} key={order.id} />
          </div>
          <Receipt order={order} />
        </div>
      ) : (
        <div className={panel + ' text-center'}>
          <p>سفارش پیدا نشد.</p>
          <Link className="mt-4 inline-block font-bold text-brand-mid" to="/menu">
            بازگشت به منو
          </Link>
        </div>
      )}
    </Shell>
  );
}

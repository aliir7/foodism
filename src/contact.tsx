import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Navigation, Send } from 'lucide-react';
import { ChoiceSelect } from './choice-select';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { branch, BranchInfo } from './branch';
import { InnerHeader } from './header';
import { ensureMocks } from './mock-ready';
import { Reveal } from './reveal';
import { BrandMark } from './brand';
const { lat, lng } = branch;
const routes = [
  ['نشان', 'https://neshan.org/maps/@' + lat + ',' + lng + ',16z,0p'],
  ['بلد', 'https://balad.ir/location?latitude=' + lat + '&longitude=' + lng],
  ['گوگل مپ', 'https://www.google.com/maps/dir/?api=1&destination=' + lat + ',' + lng],
];
function MapView() {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, set] = useState(false);
  const [pin] = useState(() => document.createElement('div'));
  useEffect(() => {
    const map = L.map(ref.current!, { scrollWheelZoom: false }).setView([lat, lng], 16);
    map.attributionControl.setPrefix(false);
    const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    });
    let loaded = false;
    const fallback = L.imageOverlay(
      '/assets/neighborhood.svg',
      [
        [lat - 0.004, lng - 0.006],
        [lat + 0.004, lng + 0.006],
      ],
      { pane: 'tilePane', zIndex: 0 },
    );
    tiles
      .on('tileload', () => {
        loaded = true;
        set(false);
        fallback.remove();
      })
      .on('load', () => {
        if (!loaded) {
          set(true);
          fallback.addTo(map);
          map.dragging.disable();
          map.touchZoom.disable();
          map.doubleClickZoom.disable();
          map.keyboard.disable();
          map.zoomControl.remove();
        }
      })
      .addTo(map);
    const icon = L.divIcon({ className: '', iconSize: [56, 56], iconAnchor: [28, 56], html: pin });
    L.marker([lat, lng], { icon, title: 'فودیسم' }).addTo(map);
    const resize = new ResizeObserver(() => map.invalidateSize());
    resize.observe(ref.current!);
    return () => {
      resize.disconnect();
      map.remove();
    };
  }, [pin]);
  return (
    <div className="min-w-0">
      {createPortal(
        <div className="size-14 rotate-45 rounded-full rounded-br-none bg-brand-purple p-1 shadow-xl">
          <BrandMark className="-rotate-45" />
        </div>,
        pin,
      )}
      <div className="relative isolate overflow-hidden rounded-3xl shadow-food">
        <div ref={ref} dir="ltr" aria-label="نقشه شعبه" className="h-64 lg:h-80" />
        {failed && (
          <p className="absolute inset-x-0 bottom-6 z-[999] bg-white/90 p-2 text-center text-sm">
            نمای شماتیک محله · نقشه آنلاین در دسترس نیست
          </p>
        )}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1 text-sm font-bold">
          <Navigation size={17} />
          مسیریابی
        </span>
        {routes.map(([label, href]) => (
          <a
            target="_blank"
            rel="noopener noreferrer"
            key={label}
            href={href}
            className="rounded-full bg-brand-purple px-3 py-3 text-xs font-bold text-white"
          >
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}
const schema = z.object({
  name: z.string().trim().min(2).max(70),
  mobile: z.string().regex(/^[0۰٠][9۹٩][0-9۰-۹٠-٩]{9}$/),
  topic: z.string().min(1),
  message: z.string().trim().min(5).max(1000),
});
export function ContactForm() {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema), defaultValues: { topic: '' } });
  const [status, set] = useState('');
  const input = 'min-h-12 w-full min-w-0 rounded-xl border border-brand-purple/20 bg-white px-3 text-sm';
  return (
    <form
      className="rounded-3xl bg-card card-pad shadow-food"
      noValidate
      onChange={() => set('')}
      onSubmit={handleSubmit(async (data) => {
        try {
          await ensureMocks();
          const r = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
          });
          if (!r.ok || !(await r.json()).simulated) throw Error();
          reset();
          set('فرم با موفقیت بررسی شد. پیامی به رستوران ارسال نشد.');
        } catch {
          set('بررسی پیام ممکن نشد. دوباره تلاش کنید.');
        }
      })}
    >
      <h2 className="text-xl font-black">خوشحال می‌شیم نظرت رو بدونیم</h2>
      <p className="mt-2 mb-6 text-xs leading-6 lg:mt-3 lg:mb-8">
        ارسال پیام شبیه‌سازی می‌شود. از مشخصات نمونه استفاده کنید.
      </p>
      <div className="grid card-gap md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.7fr_auto]">
        <input aria-label="نام" placeholder="نام" {...register('name')} className={input} />
        <input
          aria-label="موبایل"
          placeholder="موبایل"
          type="tel"
          dir="ltr"
          {...register('mobile')}
          className={input + ' text-right'}
        />
        <Controller
          control={control}
          name="topic"
          render={({ field, fieldState }) => (
            <ChoiceSelect
              label="موضوع"
              name={field.name}
              value={field.value}
              buttonRef={field.ref}
              invalid={fieldState.invalid}
              onBlur={field.onBlur}
              onChange={(value) => {
                field.onChange(value);
                set('');
              }}
              options={[
                ['پیگیری سفارش', 'پیگیری سفارش'],
                ['پیشنهاد', 'پیشنهاد'],
                ['سایر', 'سایر'],
              ]}
            />
          )}
        />
        <textarea
          rows={1}
          placeholder="پیام"
          aria-label="پیام"
          {...register('message')}
          className={input + ' py-3'}
        />
        <button
          disabled={isSubmitting}
          className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-purple px-4 font-bold text-white"
        >
          <Send size={18} />
          {isSubmitting ? 'در حال بررسی…' : 'ارسال پیام'}
        </button>
      </div>
      {Object.keys(errors).length > 0 && (
        <p role="alert" className="mt-3 text-sm text-red-800">
          {errors.name && 'نام بین ۲ تا ۷۰ حرف باشد. '}
          {errors.mobile && 'موبایل ۱۱ رقمی با ۰۹ وارد کنید. '}
          {errors.topic && 'موضوع را انتخاب کنید. '}
          {errors.message && 'پیام بین ۵ تا ۱۰۰۰ حرف باشد.'}
        </p>
      )}
      <p role="status" className="mt-3 text-sm empty:hidden">
        {status}
      </p>
    </form>
  );
}
export default function Contact() {
  const [now, set] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => set(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);
  const hour = Number(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tehran', hour: '2-digit', hourCycle: 'h23' }).format(
      now,
    ),
  );
  const open = hour >= branch.opens && hour < branch.closes;
  return (
    <>
      <InnerHeader />
      <main className="mx-auto max-w-6xl px-2 page-space section-stack lg:px-6">
        <div className="grid items-center gap-6 md:gap-8 md:grid-cols-[2fr_3fr] lg:gap-16">
          <div>
            <h1 className="text-3xl font-black text-brand-purple lg:text-5xl">تماس با فودیسم</h1>
            <p
              className={
                'my-6 lg:my-8 inline-flex items-center gap-2 text-sm font-bold ' +
                (open ? 'text-green-800' : 'text-red-800')
              }
            >
              <span className="size-2 rounded-full bg-current" />
              {open ? 'الان بازیم' : 'الان بسته‌ایم'}
            </p>
            <BranchInfo />
            <p className="mt-2 text-xs text-brand-ink/70">اطلاعات و موقعیت شعبه نمونه هستند.</p>
          </div>
          <MapView />
        </div>
        <Reveal delay={90}>
          <ContactForm />
        </Reveal>
      </main>
    </>
  );
}

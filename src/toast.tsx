import { toast, Toaster } from 'sonner';
import { CheckCircle2, AlertCircle, X, ShoppingBag, Heart, Bike } from 'lucide-react';

const icons = {
  success: CheckCircle2,
  error: AlertCircle,
  info: ShoppingBag,
  favorite: Heart,
  dispatch: Bike,
};
export function notify(
  message: string,
  kind: keyof typeof icons = 'success',
  undo?: () => void,
  id?: string,
) {
  const Icon = icons[kind];
  const error = kind === 'error';
  toast.custom(
    (key) => (
      <div
        className="flex items-center gap-2 rounded-2xl border border-brand-purple/10 bg-card p-2.5 text-brand-ink shadow-xl"
        role={error ? 'alert' : 'status'}
      >
        <span
          className={
            'grid size-10 shrink-0 place-items-center rounded-full ' +
            (error ? 'bg-red-100 text-red-700' : 'bg-brand-yellow text-brand-purple')
          }
        >
          <Icon size={21} fill={kind === 'favorite' && !undo ? 'currentColor' : 'none'} />
        </span>
        <p className="flex-1 text-sm font-bold leading-6">{message}</p>
        {undo && (
          <button
            type="button"
            className="min-h-11 px-1 text-sm font-black text-brand-mid"
            onClick={() => {
              toast.dismiss(key);
              undo();
            }}
          >
            بازگردانی
          </button>
        )}
        <button
          type="button"
          aria-label="بستن اعلان"
          onClick={() => toast.dismiss(key)}
          className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-cream"
        >
          <X size={18} />
        </button>
      </div>
    ),
    { id: id ?? (undo ? undefined : message), duration: undo ? 8000 : error ? 7000 : 3200 },
  );
}

export function ToastHost() {
  return (
    <Toaster
      customAriaLabel="اعلان‌ها"
      dir="rtl"
      position="bottom-center"
      className="food-toasts"
      offset={{ bottom: 'var(--notice-offset)' }}
      mobileOffset={{ bottom: 'var(--notice-offset)', left: 12, right: 12 }}
      gap={10}
      visibleToasts={3}
      swipeDirections={['right', 'left', 'bottom']}
    />
  );
}

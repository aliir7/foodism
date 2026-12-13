import { Clock, MapPin, Phone } from 'lucide-react';
import { notify } from './toast';

function Instagram({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export const branch = {
  address: 'تهران، سعادت‌آباد، بلوار دریا، خیابان مطهری، پلاک ۲۴',
  lat: 35.7756,
  lng: 51.3781,
  phone: '۰۲۱-۱۲۳۴۵۶۷۸',
  tel: '',
  instagram: '@foodism.example',
  instagramUrl: '',
  opens: 11,
  closes: 23,
};
export function BranchInfo({ small = false }: { small?: boolean }) {
  const { address, phone, tel, instagram, instagramUrl, opens, closes } = branch;
  const hours = (n: number) => n.toLocaleString('fa-IR');
  return (
    <ul
      className={
        small
          ? 'mt-4 space-y-3 text-xs leading-6'
          : 'divide-y divide-brand-purple/10 text-sm leading-7 lg:text-base'
      }
    >
      {[
        {
          Icon: MapPin,
          label: small ? (
            address
          ) : (
            <button
              className="text-start"
              title="کپی آدرس"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(address);
                  notify('آدرس کپی شد');
                } catch {
                  notify('امکان کپی خودکار وجود ندارد', 'info');
                }
              }}
            >
              {address} <span className="text-xs font-bold text-brand-mid">کپی آدرس</span>
            </button>
          ),
        },
        { Icon: Clock, label: 'هر روز از ' + hours(opens) + ' تا ' + hours(closes) },
        {
          Icon: Phone,
          label: tel ? (
            <a href={'tel:' + tel}>
              <bdi dir="ltr">{phone}</bdi>
            </a>
          ) : (
            <bdi dir="ltr">{phone}</bdi>
          ),
        },
        {
          Icon: Instagram,
          label: instagramUrl ? (
            <a dir="ltr" href={instagramUrl}>
              {instagram}
            </a>
          ) : (
            <span dir="ltr">{instagram}</span>
          ),
        },
      ].map(({ Icon, label }, i) => (
        <li className={'flex items-center gap-3 ' + (small ? '' : 'py-3')} key={i}>
          <span
            className={small ? 'text-brand-yellow' : 'rounded-xl bg-brand-purple/5 p-2 text-brand-purple'}
          >
            <Icon size={small ? 16 : 21} />
          </span>
          {label}
        </li>
      ))}
    </ul>
  );
}

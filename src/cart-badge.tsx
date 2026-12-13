import {ShoppingCart} from 'lucide-react';
import {money} from './data';
import {useCartCount} from './store';
export function CartBadge({className=''}:{className?:string}){const count=useCartCount();return <span className={'pointer-events-none relative inline-flex shrink-0 '+className}><ShoppingCart size={23}/><span data-testid="cart-count" aria-label={`${money(count)} کالا`} aria-live="polite" dir="ltr" className="absolute -end-2 -top-2 grid min-w-5 place-items-center rounded-full border border-card bg-brand-mid px-1 text-[11px] font-bold leading-5 text-white tabular-nums">{money(count)}</span></span>}

import type {Meta,StoryObj} from '@storybook/react-vite';
import {MemoryRouter} from 'react-router-dom';
import {Hero} from './hero';
import {CurvedSurface} from './shapes';
import {CartBadge} from './cart-badge';
import {ProductCard} from './ui';
import {products} from './data';
import {useCart} from './store';
function Demo(){const add=useCart(s=>s.add);const clear=useCart(s=>s.clear);return <div className="space-y-4 p-5"><div className="flex items-center justify-between"><span className="rounded-full bg-brand-yellow p-3"><CartBadge/></span><button type="button" className="underline" onClick={clear}>پاک کردن سبد</button></div><ProductCard product={products[0]} onAdd={()=>add(products[0].slug)} onOpen={()=>{}}/></div>}
const meta={title:'Foodism/Refinement',component:Hero,tags:['autodocs'],parameters:{layout:'fullscreen'},decorators:[Story=><MemoryRouter><div dir="rtl" className="bg-cream p-3"><Story/></div></MemoryRouter>]} satisfies Meta<typeof Hero>;
export default meta;
type Story=StoryObj<typeof meta>;
export const AutoplayHero:Story={args:{interval:5000}};
export const MobileHero:Story={args:{interval:5000},decorators:[Story=><div className="mx-auto max-w-[390px]"><Story/></div>]};
export const SVGSurfaces:Story={render:()=> <div className="grid gap-4 p-4">{(['hero','promo','footer','inner'] as const).map(shape=><div key={shape} className={'relative isolate grid h-48 place-items-center '+(shape==='promo'?'text-brand-yellow':'text-brand-purple')}><CurvedSurface shape={shape}/><span className="rounded-full bg-card px-4 py-2 text-brand-ink">{shape}</span></div>)}</div>};
export const InteractiveCart:Story={render:()=> <div className="mx-auto max-w-[250px]"><Demo/></div>};

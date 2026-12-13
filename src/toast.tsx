import {useEffect} from 'react';
import {create} from 'zustand';
import {CheckCircle2,AlertCircle,X,ShoppingBag} from 'lucide-react';
type Kind='success'|'error'|'info';
type Notice={id:number;message:string;kind:Kind};
let nextId=0;
const useNotices=create<{items:Notice[];push:(message:string,kind:Kind)=>void;dismiss:(id:number)=>void}>(set=>({
 items:[],
 push:(message,kind)=>set(s=>({items:[...s.items.filter(n=>n.message!==message),{id:++nextId,message,kind}].slice(-3)})),
 dismiss:id=>set(s=>({items:s.items.filter(n=>n.id!==id)}))
}));
export function notify(message:string,kind:Kind='success'){useNotices.getState().push(message,kind)}
function Toast({notice}:{notice:Notice}){
 const dismiss=useNotices(s=>s.dismiss);
 useEffect(()=>{const timer=window.setTimeout(()=>dismiss(notice.id),notice.kind==='error'?7000:3600);return()=>window.clearTimeout(timer)},[dismiss,notice.id,notice.kind]);
 const Icon=notice.kind==='error'?AlertCircle:notice.kind==='info'?ShoppingBag:CheckCircle2;
 return <div className="toast-enter pointer-events-auto flex items-center gap-3 rounded-2xl border border-brand-purple/10 bg-card p-3 text-brand-ink shadow-xl" role={notice.kind==='error'?'alert':'status'}><span className={'grid size-10 shrink-0 place-items-center rounded-full '+(notice.kind==='error'?'bg-red-100 text-red-700':'bg-brand-yellow text-brand-purple')}><Icon size={21}/></span><p className="flex-1 text-sm font-bold leading-6">{notice.message}</p><button type="button" aria-label="بستن اعلان" onClick={()=>dismiss(notice.id)} className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-cream"><X size={18}/></button></div>
}
export function ToastHost(){const items=useNotices(s=>s.items);return <div aria-label="اعلان‌ها" className="pointer-events-none fixed inset-x-3 bottom-[calc(6.5rem+env(safe-area-inset-bottom,0px))] z-50 mx-auto flex max-w-sm flex-col gap-2 lg:inset-x-auto lg:end-6 lg:bottom-6 lg:w-full">{items.map(notice=><Toast key={notice.id} notice={notice}/>)}</div>}

import {useId} from 'react';
type Shape = 'hero' | 'promo' | 'footer' | 'inner';
const paths: Record<Shape,{mobile:string;desktop:string}> = {
  hero:{mobile:'M0 45Q0 0 42 0H558Q600 0 600 45V850C600 925 526 932 450 941C350 953 312 1000 209 974C124 953 78 923 37 943Q0 962 0 912Z',desktop:'M0 55Q0 0 30 0H570Q600 0 600 55V780C600 940 550 952 478 929C398 901 359 940 304 969C218 1013 171 949 114 914C60 880 32 958 11 934Q0 920 0 865Z'},
  promo:{mobile:'M0 145C0 10 54 0 115 38S226 80 300 48S430 0 510 24Q600 31 600 175V830Q600 980 504 970C415 944 357 914 283 960S121 988 61 952Q0 923 0 810Z',desktop:'M0 300C0 65 34 1 101 12S217 118 300 76S400 -12 468 66S600 -60 600 300V690C600 969 553 1000 492 962S395 856 306 939S194 990 111 918S0 1070 0 690Z'},
  footer:{mobile:'M0 110Q0 23 62 37C156 55 193 -15 300 9S433 77 529 37Q600 19 600 110V950Q600 1000 555 1000H45Q0 1000 0 950Z',desktop:'M0 240Q0 25 36 39C117 69 162 25 235 47S360 75 440 27S600 -18 600 240V940Q600 1000 575 1000H25Q0 1000 0 940Z'},
  inner:{mobile:'M0 120Q0 0 45 0H555Q600 0 600 120V800C600 990 500 860 430 940S250 1000 145 910S0 1000 0 800Z',desktop:'M0 200Q0 0 25 0H575Q600 0 600 200V780C600 955 540 955 450 900S320 995 220 925S0 1010 0 780Z'}
};
export function CurvedSurface({shape,className=''}:{shape:Shape;className?:string}){
 const id=useId(); const fill=shape==='hero'?`url(#${id})`:'currentColor';
 return <svg aria-hidden="true" focusable="false" viewBox="0 0 600 1000" preserveAspectRatio="none" className={`pointer-events-none absolute inset-0 -z-10 size-full ${className}`}>
  {shape==='hero'&&<defs><radialGradient id={id} cx="42%" cy="50%" r="78%"><stop stopColor="#842584"/><stop offset=".8" stopColor="#56105e"/><stop offset="1" stopColor="#49104f"/></radialGradient></defs>}
  <path className="lg:hidden" fill={fill} d={paths[shape].mobile}/><path className="hidden lg:block" fill={fill} d={paths[shape].desktop}/>
  {shape==='promo'&&<><defs><clipPath id={`${id}-clip`}><path className="lg:hidden" d={paths.promo.mobile}/><path className="hidden lg:block" d={paths.promo.desktop}/></clipPath></defs><g clipPath={`url(#${id}-clip)`} fill="#842584"><path d="M0 460Q50 520 54 730T117 1000H0Z"/><path d="M600 470Q561 580 554 745T508 1000H600Z"/></g></>}
 </svg>;
}

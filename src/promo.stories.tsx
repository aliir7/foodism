import type {Meta,StoryObj} from '@storybook/react-vite';
import {PromoBanner} from './promo';
const meta={title:'Foodism/Sections/PromoBanner',component:PromoBanner,tags:['autodocs'],parameters:{layout:'fullscreen'},args:{onOrder:()=>{}}} satisfies Meta<typeof PromoBanner>;
export default meta;
export const Mobile:StoryObj<typeof meta>={decorators:[Story=><div className="mx-auto w-full max-w-[390px] p-3"><Story/></div>]};
export const Desktop:StoryObj<typeof meta>={decorators:[Story=><div className="mx-auto max-w-6xl p-4"><Story/></div>]};

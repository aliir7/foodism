import type {Meta,StoryObj} from '@storybook/react-vite';
import {MemoryRouter} from 'react-router-dom';
import {useState} from 'react';
import {Quantity,Summary,Shell} from './pages';
const meta={title:'Foodism/Patterns/Order',component:Summary,parameters:{layout:'fullscreen'},decorators:[Story=><MemoryRouter><div dir="rtl" className="mx-auto max-w-md p-4"><Story/></div></MemoryRouter>]} satisfies Meta<typeof Summary>;
export default meta;
type Story=StoryObj<typeof meta>;
export const OrderSummary:Story={args:{lines:[{slug:'classic-burger',quantity:2,extras:['cheese']}]}};
export const Empty:Story={args:{lines:[]}};
function InteractiveQuantity(){const [value,setValue]=useState(1);return <Quantity value={value} onChange={setValue}/>}
export const QuantityControl:Story={args:{lines:[]},render:()=> <InteractiveQuantity/>};
export const CurvedPage:Story={args:{lines:[]},render:()=> <Shell title="صفحه داخلی"><p>نمونه ساختار صفحه داخلی فودیسم</p></Shell>};

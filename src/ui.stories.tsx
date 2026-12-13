import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,ProductCard,Wave} from './ui';
import {products} from './data';
const meta={title:'Foodism/Components',component:ProductCard,tags:['autodocs']} satisfies Meta<typeof ProductCard>;
export default meta;
type Story=StoryObj<typeof meta>;
export const Product:Story={args:{product:products[0],onAdd:()=>{},onOpen:()=>{}},decorators:[Story=><div className="w-52 p-4"><Story/></div>]};
export const Actions:Story={args:Product.args,render:()=> <div className="flex gap-3"><Button>سفارش غذا</Button><Button disabled>غیرفعال</Button></div>};
export const CurvedSection:Story={args:Product.args,render:()=> <div className="w-80 bg-cream"><div className="h-24 bg-brand-purple"/><Wave className="h-12 text-brand-purple"/></div>};

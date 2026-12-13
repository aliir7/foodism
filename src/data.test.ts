import {describe,it,expect} from 'vitest';
import {products,money} from './data';
describe('mock catalog',()=>{it('has unique slugs',()=>expect(new Set(products.map(p=>p.slug)).size).toBe(products.length));it('formats Persian currency',()=>expect(money(1000)).toBe('۱٬۰۰۰'));});

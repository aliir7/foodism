import {describe,it,expect} from 'vitest';
import {products,money} from './data';
describe('mock catalog',()=>{it('has unique slugs',()=>expect(new Set(products.map(p=>p.slug)).size).toBe(products.length));it('formats Persian currency with baseline commas',()=>{expect(money(1000)).toBe('۱,۰۰۰');expect(money(1365000)).toBe('۱,۳۶۵,۰۰۰');expect(money(0)).toBe('۰');});});

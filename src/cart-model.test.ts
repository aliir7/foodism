import {describe,it,expect} from 'vitest';
import {addLine,countItems,countProduct,removeLine} from './cart-model';
import {lineKey,total} from './order';
describe('cart regression',()=>{
 it('adds first item',()=>expect(countItems(addLine({},'classic-burger'))).toBe(1));
 it('accumulates repeated clicks',()=>{let lines={};for(let i=0;i<5;i++)lines=addLine(lines,'classic-burger');expect(countItems(lines)).toBe(5);expect(Object.keys(lines)).toHaveLength(1)});
 it('counts total quantities rather than distinct lines',()=>{const lines=addLine(addLine({},'classic-burger',3),'pepperoni',2);expect(countItems(lines)).toBe(5)});
 it('merges same options and keeps variants separate',()=>{let lines=addLine({},'classic-burger',2,['bacon','cheese']);lines=addLine(lines,'classic-burger',1,['cheese','bacon']);lines=addLine(lines,'classic-burger');expect(Object.keys(lines)).toHaveLength(2);expect(countProduct(lines,'classic-burger')).toBe(4)});
 it('removes last item and deletes variants',()=>{let lines=addLine({},'classic-burger',2);lines=removeLine(lines,lineKey('classic-burger',[]));expect(countItems(lines)).toBe(1);lines=removeLine(lines,lineKey('classic-burger',[]));expect(countItems(lines)).toBe(0)});
 it('caps at 99 and rejects invalid quantities and products',()=>{let lines=addLine({},'classic-burger',100);lines=addLine(lines,'classic-burger',-1);lines=addLine(lines,'invalid');expect(countItems(lines)).toBe(99)});
 it('preserves correct totals with extras',()=>expect(total(Object.values(addLine({},'classic-burger',2,['cheese'])))).toBe(708000));
});

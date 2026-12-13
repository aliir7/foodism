import { ensureMocks } from './mock-ready';
import type { Product } from './data';
import type { Order, Line } from './order';
async function request<T>(url: string, options?: RequestInit): Promise<T> {
  await ensureMocks();
  const response = await fetch(url, options);
  if (!response.ok) throw new Error('ارتباط با سرویس آزمایشی ناموفق بود');
  return response.json() as Promise<T>;
}
export const getProducts = () => request<Product[]>('/api/products');
export const createOrder = (body: {
  coupon?: string;
  lines: Line[];
  name: string;
  address: string;
  payment: string;
}) =>
  request<Order>('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

import { lookup, canCustomize } from '../deals';
import { discount } from '../order';
import { http, HttpResponse, delay } from 'msw';
import { products } from '../data';
import { total, type Order, type Line, extras } from '../order';
export const handlers = [
  http.post('/api/contact', async () => {
    await delay(400);
    return HttpResponse.json({ simulated: true });
  }),
  http.get('/api/products', async () => {
    await delay(250);
    return HttpResponse.json(products);
  }),
  http.post('/api/orders', async ({ request }) => {
    await delay(500);
    const body = (await request.json()) as {
      coupon?: string;
      lines: Line[];
      name: string;
      address: string;
      payment: string;
    };
    if (
      !Array.isArray(body.lines) ||
      !body.lines.length ||
      !body.name?.trim() ||
      !body.address?.trim() ||
      !['online', 'cash'].includes(body.payment) ||
      body.lines.some(
        (l) =>
          !l ||
          !lookup(l.slug) ||
          !Number.isInteger(l.quantity) ||
          l.quantity < 1 ||
          l.quantity > 99 ||
          !Array.isArray(l.extras) ||
          l.extras.some((e) => !canCustomize(l.slug) || !extras.some((x) => x.id === e)),
      )
    )
      return HttpResponse.json({ message: 'اطلاعات سفارش نامعتبر است' }, { status: 400 });
    if (body.coupon && !discount(body.lines, body.coupon))
      return HttpResponse.json({ message: 'کد نامعتبر است' }, { status: 400 });
    const order: Order = {
      ...body,
      id: 'FD-' + crypto.randomUUID().slice(0, 8).toUpperCase(),
      total: total(body.lines, body.coupon),
      date: new Date().toISOString(),
    };
    return HttpResponse.json(order, { status: 201 });
  }),
];

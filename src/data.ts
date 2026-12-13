export type Product = { slug: string; name: string; price: number; image: string; description: string };
export const products: Product[] = [
  {
    slug: 'classic-burger',
    name: 'برگر کلاسیک',
    price: 289000,
    image: 'burger',
    description: 'برگر گوشت، پنیر، کاهو و گوجه با سس مخصوص فودیسم.',
  },
  {
    slug: 'special-hotdog',
    name: 'هات داگ ویژه',
    price: 199000,
    image: 'hotdog',
    description: 'هات داگ گریل شده با سس مخصوص.',
  },
  {
    slug: 'pepperoni',
    name: 'پیتزا پپرونی',
    price: 439000,
    image: 'pizza',
    description: 'پیتزا پپرونی با پنیر موزارلا.',
  },
  {
    slug: 'grilled-chicken',
    name: 'ساندویچ مرغ گریل',
    price: 249000,
    image: 'sandwich',
    description: 'مرغ گریل شده و سبزیجات تازه.',
  },
  {
    slug: 'double-burger',
    name: 'دابل برگر مخصوص',
    price: 399000,
    image: 'hero',
    description: 'دو لایه گوشت گریل‌شده، پنیر، سبزیجات و سس مخصوص.',
  },
  {
    slug: 'popcorn',
    name: 'پاپ‌کورن کره‌ای',
    price: 99000,
    image: 'popcorn-cut',
    description: 'پاپ‌کورن ترد با طعم کره.',
  },
  {
    slug: 'spicy',
    image: 'spicy',
    name: 'چیکن برگر اسپایسی',
    price: 299000,
    description: 'مرغ سوخاری تند، کاهو و سس فلفلی در نان کنجدی.',
  },
  {
    slug: 'cheese-pizza',
    image: 'cheese',
    name: 'پیتزا چهار پنیر',
    price: 419000,
    description: 'موزارلا، پارمزان، گودا و چدار با ریحان تازه.',
  },
  {
    slug: 'tenders',
    image: 'tenders',
    name: 'فیله سوخاری',
    price: 329000,
    description: 'چهار تکه فیله مرغ با روکش ترد و ادویه مخصوص.',
  },
  {
    slug: 'wings',
    image: 'wings',
    name: 'بال مرغ باربیکیو',
    price: 279000,
    description: 'بال مرغ برشته با سس دودی باربیکیو.',
  },
  {
    slug: 'fries',
    image: 'fries',
    name: 'سیب‌زمینی سرخ‌کرده',
    price: 129000,
    description: 'یک پرس سیب‌زمینی طلایی با نمک دریایی.',
  },
  {
    slug: 'rings',
    image: 'rings',
    name: 'پیاز حلقه‌ای',
    price: 149000,
    description: 'حلقه‌های پیاز با روکش سوخاری و پاپریکا.',
  },
  {
    slug: 'cola',
    image: 'cola',
    name: 'نوشابه کولا',
    price: 45000,
    description: 'یک لیوان کولای خنک با یخ.',
  },
  {
    slug: 'lemonade',
    image: 'lemonade',
    name: 'لیموناد تازه',
    price: 89000,
    description: 'آب لیموی تازه، نعنا و یخ.',
  },
];
const persianNumber = new Intl.NumberFormat('fa-IR', { numberingSystem: 'arabext' });
// Baseline comma instead of raised Arabic thousands separator.
export const money = (n: number) =>
  persianNumber
    .formatToParts(n)
    .map((part) => (part.type === 'group' ? ',' : part.value))
    .join('');

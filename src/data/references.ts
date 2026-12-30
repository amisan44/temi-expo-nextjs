export type ReferenceCategory = 'all' | 'main' | 'interior' | 'top';

export interface ReferenceItem {
  page: number;
  src: string;
  title: string;
  category: Exclude<ReferenceCategory, 'all'>;
}

export const REFERENCE_ITEMS: ReferenceItem[] = [
  { page: 1, src: '/renders/render-01.webp', title: 'جلد طرح و مشخصات نمایشگاه', category: 'main' },
  { page: 2, src: '/renders/render-02.webp', title: 'پرسپکتیو قهرمان و ورودی اکووات', category: 'main' },
  { page: 3, src: '/renders/render-03.webp', title: 'نمای ۵ و ۷ سال ضمانت', category: 'main' },
  { page: 4, src: '/renders/render-04.webp', title: 'نمای جلو، فریم فلزی و مش‌بندی', category: 'main' },
  { page: 5, src: '/renders/render-05.webp', title: 'زاویهٔ دوم نمای جلو و دیوار تابلوها', category: 'main' },
  { page: 6, src: '/renders/render-06.webp', title: 'دیوار خارجی و قاب About Us', category: 'main' },
  { page: 7, src: '/renders/render-07.webp', title: 'پرسپکتیو نورگیر و فضای سبز', category: 'main' },
  { page: 8, src: '/renders/render-08.webp', title: 'نمای پشت و تیغه‌های تیررس', category: 'main' },
  { page: 9, src: '/renders/render-09.webp', title: 'نمای بسته‌شدن کنسول و تابلوها', category: 'main' },
  { page: 10, src: '/renders/render-10.webp', title: 'کریدور داخلی و نورهای خطی', category: 'interior' },
  { page: 11, src: '/renders/render-11.webp', title: 'گالری پروژه‌ها و میزهای گرد', category: 'interior' },
  { page: 12, src: '/renders/render-12.webp', title: 'نمای نزدیک مش‌بندی و ورودی', category: 'interior' },
  { page: 13, src: '/renders/render-13.webp', title: 'سالن استقبال و لوستر روبانی', category: 'interior' },
  { page: 14, src: '/renders/render-14.webp', title: 'پرسپکتیو هوایی و سقف کنسول', category: 'top' },
  { page: 15, src: '/renders/render-15.webp', title: 'پرسپکتیو هوایی اتاق‌های داخلی', category: 'top' },
  { page: 16, src: '/renders/render-16.webp', title: 'پلان بام و پوشش‌های سقفی', category: 'top' },
  { page: 17, src: '/renders/render-17.webp', title: 'پلان توزیع فضاها و مبلمان', category: 'top' },
  { page: 18, src: '/renders/render-18.webp', title: 'پلان اجرایی روی شبکهٔ مدولار', category: 'top' },
];

export const CATEGORY_LABELS: Record<ReferenceCategory, string> = {
  all: 'همهٔ صفحات',
  main: 'نماهای خارجی',
  interior: 'فضای داخلی',
  top: 'پلان و نمای بالا',
};

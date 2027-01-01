export interface SiteSettingsDTO {
  brandName: string;
  brandEn: string;
  brandTagline: string;
  legalName: string;
  logoUrl: string;
  faviconUrl: string;
  salesPhone1: string;
  salesPhone2: string;
  officePhone1: string;
  officePhone2: string;
  officeAddress: string;
  socialTelegram: string;
  socialInstagram: string;
  socialWhatsapp: string;
  socialLinkedin: string;
  socialAparat: string;
  socialBale: string;
  aboutBackdropUrl: string;
  aboutInnerImages: string[];
  aboutOuterImages: string[];
  internationalImages: string[];
}

export interface NavMenuItemDTO {
  id: number;
  label: string;
  href: string;
  sortOrder: number;
  isActive: boolean;
  openInNewTab: boolean;
}

export interface PageSeoDTO {
  id: number;
  pagePath: string;
  pageLabel: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  canonicalUrl: string;
  robots: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  schemaJson: string;
  updatedAt?: string;
}

export interface ConsultationLeadDTO {
  id: number;
  fullName: string;
  companyName: string;
  phone: string;
  exhibitionScope: string;
  exhibitionName: string;
  boothArea: string;
  status: 'new' | 'contacted' | 'quoted' | 'archived';
  adminNote: string;
  ipAddress?: string;
  createdAt: string;
}

export interface PortfolioProjectDTO {
  id: number;
  slug: string;
  title: string;
  clientBrand: string;
  exhibitionName: string;
  boothType: string;
  locationScope: 'iran' | 'international';
  city: string;
  boothArea: string;
  servicesProvided: string[];
  description: string;
  featuredImage: string;
  galleryImages: string[];
  sortOrder: number;
  isActive: boolean;
  createdAt?: string;
}

export const DEFAULT_PORTFOLIO_PROJECTS: Omit<PortfolioProjectDTO, 'id'>[] = [
  {
    slug: 'ecowat-tehran-exhibition-booth',
    title: 'غرفه اختصاصی صنایع روشنایی اکووات (ECOWAT)',
    clientBrand: 'صنایع روشنایی اکووات (ECOWAT)',
    exhibitionName: 'نمایشگاه بین‌المللی صنعت برق و روشنایی تهران',
    boothType: 'غرفه اختصاصی',
    locationScope: 'iran',
    city: 'تهران',
    boothArea: '۱۴۴ مترمربع',
    servicesProvided: [
      'طراحی سه‌بعدی و رندرینگ کامل',
      'ساخت سازه چوبی، فلزی و پارتیشن مشبک',
      'اتاق مذاکره شیشه‌ای VIP و فضای سبز',
      'نورپردازی خطی و اجرای صفر تا صد',
    ],
    description:
      'طراحی و اجرای مستقیم غرفه اختصاصی اکووات منطبق بر طرح سه‌بعدی مصوب؛ شامل تاج یکپارچه و لوگوی حجمی، راهروی میانی با لوورهای نوری، فریم‌های فلزی مشکی، دو کانتر پذیرش و اتاق VIP شیشه‌ای در محل دائمی نمایشگاه‌های بین‌المللی تهران.',
    featuredImage: '/images/ecowat/ecowat-6.webp',
    galleryImages: [
      '/images/ecowat/ecowat-1.webp',
      '/images/ecowat/ecowat-2.webp',
      '/images/ecowat/ecowat-3.webp',
      '/images/ecowat/ecowat-4.webp',
      '/images/ecowat/ecowat-5.webp',
    ],
    sortOrder: 1,
    isActive: true,
  },
  {
    slug: 'petro-energy-tehran-pavilion',
    title: 'پاویون اختصاصی هلدینگ توسعه پتروانرژی',
    clientBrand: 'هلدینگ توسعه پتروانرژی',
    exhibitionName: 'نمایشگاه بین‌المللی نفت، گاز، پالایش و پتروشیمی تهران',
    boothType: 'غرفه دوطبقه اختصاصی',
    locationScope: 'iran',
    city: 'تهران',
    boothArea: '۲۴۰ مترمربع',
    servicesProvided: [
      'طراحی معماری و سه‌بعدی',
      'سازه دوطبقه مهندسی',
      'نصب، نورپردازی و پشتیبانی کامل',
    ],
    description:
      'اجرای سازه با سقف کنسول بلند، تفکیک بخش معرفی دستاوردها و فضاهای مذاکره B2B منطبق با ضوابط فنی و گرید غرفه‌سازی نمایشگاه بین‌المللی تهران.',
    featuredImage: '/images/project-tehran.jpg',
    galleryImages: ['/images/hero-pavilion.jpg'],
    sortOrder: 2,
    isActive: true,
  },
  {
    slug: 'atisaz-isfahan-mashhad-modular-stand',
    title: 'غرفه مدولار سفارشی صنایع ساختمانی آتی‌ساز',
    clientBrand: 'گروه تولیدی آتی‌ساز',
    exhibitionName: 'نمایشگاه تخصصی صنعت ساختمان و معماری',
    boothType: 'غرفه مدولار سفارشی',
    locationScope: 'iran',
    city: 'اصفهان',
    boothArea: '۱۰۸ مترمربع',
    servicesProvided: [
      'طراحی مدولار چندچیدمانه',
      'ساخت در کارگاه اختصاصی تهران',
      'حمل، نصب و جمع‌آوری در شهرستان',
    ],
    description:
      'سازه مدولار مهندسی‌شده با قابلیت تغییر چیدمان برای استفاده مجدد در چندین نمایشگاه استانی از جمله اصفهان و مشهد با حفظ جلوه اختصاصی برند کارفرما.',
    featuredImage: '/images/project-mashhad-isfahan.jpg',
    galleryImages: [],
    sortOrder: 3,
    isActive: true,
  },
  {
    slug: 'arya-tech-dubai-international-booth',
    title: 'غرفه بین‌المللی شرکت دانش‌بنیان آریا ارتباط',
    clientBrand: 'آریا ارتباط گستر',
    exhibitionName: 'نمایشگاه بین‌المللی فناوری اطلاعات و مخابرات (GITEX)',
    boothType: 'غرفه اختصاصی',
    locationScope: 'international',
    city: 'دبی',
    boothArea: '۱۳۲ مترمربع',
    servicesProvided: [
      'طراحی اختصاصی و نقشه‌های اجرایی',
      'هماهنگی فنی با برگزارکننده بین‌المللی',
      'اجرای دکور، مالتی‌مدیا و نورپردازی',
    ],
    description:
      'طراحی و اجرای غرفه متناسب با استانداردهای فنی مرکز تجارت جهانی دبی برای نمایش راهکارهای نرم‌افزاری و میزبانی از هیئت‌های تجاری خارجی.',
    featuredImage: '/images/project-dubai.jpg',
    galleryImages: [],
    sortOrder: 4,
    isActive: true,
  },
  {
    slug: 'kimiya-polymer-istanbul-export-stand',
    title: 'غرفه صادراتی صنایع پلیمر و بسته‌بندی کیمیا',
    clientBrand: 'مجتمع پلیمر کیمیا',
    exhibitionName: 'نمایشگاه بین‌المللی پلاستیک و بسته‌بندی اوراسیا',
    boothType: 'غرفه اختصاصی',
    locationScope: 'international',
    city: 'استانبول',
    boothArea: '۹۶ مترمربع',
    servicesProvided: [
      'ایده‌پردازی و رندر سه‌بعدی',
      'ساخت استندهای نمایش محصول',
      'مدیریت ساخت و برپایی غرفه در ترکیه',
    ],
    description:
      'تمرکز بر نمایش ملموس نمونه محصولات صادراتی و اتاق مذاکره شیشه‌ای برای جلسات بازرگانی بین‌المللی در مرکز نمایشگاهی تویاپ استانبول.',
    featuredImage: '/images/project-istanbul.jpg',
    galleryImages: [],
    sortOrder: 5,
    isActive: true,
  },
  {
    slug: 'novatech-frankfurt-automotive-pavilion',
    title: 'غرفه دوطبقه گروه قطعات خودرو نواتک',
    clientBrand: 'گروه صنعتی نواتک',
    exhibitionName: 'نمایشگاه بین‌المللی خودرو و قطعات وابسته (Automechanika)',
    boothType: 'غرفه دوطبقه اختصاصی',
    locationScope: 'international',
    city: 'فرانکفورت',
    boothArea: '۲۱۰ مترمربع',
    servicesProvided: [
      'طراحی سه‌بعدی و نقشه‌های سازه',
      'اجرای صفر تا صد سازه و دکور در اروپا',
      'نورپردازی و تجهیز کامل',
    ],
    description:
      'طراحی مدرن دوطبقه با بهره‌گیری از متریال استاندارد اروپایی، ویترین‌های نورپردازی‌شده قطعات و لانژ اختصاصی مذاکرات تجاری در نمایشگاه فرانکفورت آلمان.',
    featuredImage: '/images/project-frankfurt.jpg',
    galleryImages: ['/images/project-munich.jpg'],
    sortOrder: 6,
    isActive: true,
  },
];

export const DEFAULT_ABOUT_INNER_IMAGES: string[] = [
  '/images/rahbar-backdrop.webp',
  '/images/ecowat/ecowat-1.webp',
  '/images/ecowat/ecowat-2.webp',
  '/images/ecowat/ecowat-3.webp',
  '/images/ecowat/ecowat-4.webp',
  '/images/ecowat/ecowat-5.webp',
  '/images/ecowat/ecowat-6.webp',
  '/images/project-tehran.jpg',
  '/images/project-dubai.jpg',
  '/images/project-istanbul.jpg',
  '/images/project-frankfurt.jpg',
  '/images/project-munich.jpg',
  '/images/project-mashhad-isfahan.jpg',
  '/images/hero-dark-booth.jpg',
  '/images/hero-pavilion.jpg',
  '/renders/render-02.webp',
  '/renders/render-03.webp',
  '/renders/render-04.webp',
];

export const DEFAULT_ABOUT_OUTER_IMAGES: string[] = [
  '/renders/render-05.webp',
  '/renders/render-06.webp',
  '/renders/render-07.webp',
  '/renders/render-08.webp',
  '/renders/render-09.webp',
  '/renders/render-10.webp',
  '/renders/render-11.webp',
  '/renders/render-12.webp',
  '/renders/render-13.webp',
  '/renders/render-14.webp',
  '/renders/render-15.webp',
  '/images/ecowat/ecowat-1.webp',
  '/images/ecowat/ecowat-3.webp',
  '/images/ecowat/ecowat-5.webp',
  '/images/project-tehran.jpg',
  '/images/project-dubai.jpg',
  '/images/project-frankfurt.jpg',
  '/images/rahbar-backdrop.webp',
];

export const DEFAULT_INTERNATIONAL_IMAGES: string[] = [
  '/images/project-frankfurt.jpg',
  '/images/project-dubai.jpg',
  '/images/project-istanbul.jpg',
  '/images/project-munich.jpg',
  '/images/hero-pavilion.jpg',
  '/images/hero-dark-booth.jpg',
  '/renders/render-02.webp',
  '/renders/render-04.webp',
  '/renders/render-06.webp',
  '/renders/render-07.webp',
  '/renders/render-11.webp',
  '/renders/render-13.webp',
];

export const DEFAULT_SITE_SETTINGS: SiteSettingsDTO = {
  brandName: 'تمی اکسپو',
  brandEn: 'TEMI EXPO',
  brandTagline: 'طراحی، ساخت و اجرای غرفه‌های نمایشگاهی · ۱۵ سال تجربه',
  legalName: 'ترسیم گران معماری یکتا',
  logoUrl: '',
  faviconUrl: '',
  salesPhone1: '09124792180',
  salesPhone2: '09011303540',
  officePhone1: '02144483904',
  officePhone2: '02144487954',
  officeAddress: 'تهران، میدان پونک، بعد از چهارراه به سمت شمال، اولین کوچه رمضانی، پلاک ۲۶، واحد ۵',
  socialTelegram: 'https://t.me/temiexpo',
  socialInstagram: 'https://instagram.com/temiexpo',
  socialWhatsapp: 'https://wa.me/989124792180',
  socialLinkedin: 'https://linkedin.com/company/temiexpo',
  socialAparat: 'https://aparat.com/temiexpo',
  socialBale: 'https://ble.ir/temiexpo',
  aboutBackdropUrl: '/images/rahbar-backdrop.webp',
  aboutInnerImages: DEFAULT_ABOUT_INNER_IMAGES,
  aboutOuterImages: DEFAULT_ABOUT_OUTER_IMAGES,
  internationalImages: DEFAULT_INTERNATIONAL_IMAGES,
};

export const DEFAULT_NAV_MENUS: Omit<NavMenuItemDTO, 'id'>[] = [
  { label: 'خدمات', href: '#services', sortOrder: 1, isActive: true, openInNewTab: false },
  { label: 'معرفی تمی اکسپو', href: '#about', sortOrder: 2, isActive: true, openInNewTab: false },
  { label: 'چرا تمی اکسپو', href: '#why-temi', sortOrder: 3, isActive: true, openInNewTab: false },
  { label: 'ایران و بین‌الملل', href: '#iran-coverage', sortOrder: 4, isActive: true, openInNewTab: false },
  { label: 'پروژه‌ها', href: '#projects', sortOrder: 5, isActive: true, openInNewTab: false },
  { label: 'رضایت‌نامه‌ها', href: '#testimonials', sortOrder: 6, isActive: true, openInNewTab: false },
  { label: 'سؤالات متداول', href: '#faq', sortOrder: 7, isActive: true, openInNewTab: false },
];

export const DEFAULT_HOME_SCHEMA = JSON.stringify(
  {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': 'https://temiexpo.com/#organization',
        name: 'تمی اکسپو | ترسیم گران معماری یکتا',
        alternateName: 'TEMI EXPO',
        url: 'https://temiexpo.com',
        image: 'https://temiexpo.com/images/hero-dark-booth.jpg',
        description:
          'تمی اکسپو با ۱۵ سال تجربه در صنعت غرفه‌سازی و دارای گرید غرفه‌سازی نمایشگاه بین‌المللی تهران، ارائه‌دهنده خدمات طراحی، ساخت و اجرای صفر تا صد غرفه‌های نمایشگاهی در تهران، سراسر ایران و خارج از کشور.',
        telephone: ['+982144483904', '+982144487954', '+989124792180', '+989011303540'],
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'میدان پونک، بعد از چهارراه به سمت شمال، اولین کوچه رمضانی، پلاک ۲۶، واحد ۵',
          addressLocality: 'تهران',
          addressCountry: 'IR',
        },
        areaServed: ['ایران', 'تهران', 'اصفهان', 'مشهد', 'شیراز', 'تبریز', 'کیش', 'بین‌المللی'],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'هزینه غرفه‌سازی نمایشگاهی چگونه محاسبه می‌شود؟',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'هزینه غرفه‌سازی به عوامل مختلفی مانند متراژ غرفه، نوع طراحی، پیچیدگی سازه، متریال مصرفی، نورپردازی، تجهیزات، چاپ و گرافیک و شرایط محل برگزاری نمایشگاه بستگی دارد.',
            },
          },
          {
            '@type': 'Question',
            name: 'آیا طراحی سه‌بعدی غرفه قبل از ساخت ارائه می‌شود؟',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'بله. طراحی سه‌بعدی و رندر غرفه بخشی از خدمات تخصصی تمی اکسپو است تا کارفرما پیش از شروع ساخت، فرم کلی غرفه، چیدمان فضاها، رنگ‌بندی و نورپردازی را بررسی کند.',
            },
          },
        ],
      },
    ],
  },
  null,
  2,
);

export const DEFAULT_PAGE_SEO_LIST: Omit<PageSeoDTO, 'id'>[] = [
  {
    pagePath: '/',
    pageLabel: 'صفحه اصلی (لندینگ غرفه‌سازی)',
    metaTitle: 'طراحی و ساخت غرفه نمایشگاهی با تمی اکسپو | شرکت غرفه‌سازی دارای گرید تهران',
    metaDescription:
      'تمی اکسپو (ترسیم گران معماری یکتا) با ۱۵ سال تجربه و دارای گرید غرفه‌سازی نمایشگاه بین‌المللی تهران؛ طراحی سه‌بعدی، ساخت در کارگاه اختصاصی و اجرای مستقیم غرفه‌های نمایشگاهی در تهران، سراسر ایران و خارج از کشور.',
    metaKeywords:
      'غرفه سازی نمایشگاهی, طراحی و ساخت غرفه نمایشگاهی, تمی اکسپو, شرکت غرفه سازی دارای گرید تهران, غرفه سازی در تهران, غرفه سازی مدولار, قیمت غرفه سازی نمایشگاهی, ترسیم گران معماری یکتا',
    canonicalUrl: 'https://temiexpo.com/',
    robots: 'index, follow, max-image-preview:large',
    ogTitle: 'طراحی و ساخت غرفه نمایشگاهی با تمی اکسپو | ۱۵ سال تجربه اجرایی',
    ogDescription:
      'از ایده‌پردازی و طراحی سه‌بعدی تا ساخت در کارگاه اختصاصی، نصب و جمع‌آوری غرفه در تهران، سراسر ایران و خارج از کشور.',
    ogImage: '/images/hero-dark-booth.jpg',
    schemaJson: DEFAULT_HOME_SCHEMA,
  },
  {
    pagePath: '/exhibition-stand-tehran',
    pageLabel: 'صفحه غرفه‌سازی در تهران',
    metaTitle: 'غرفه‌سازی در تهران | طراحی و ساخت غرفه نمایشگاه بین‌المللی تهران — تمی اکسپو',
    metaDescription:
      'خدمات تخصصی طراحی سه‌بعدی و ساخت غرفه در محل دائمی نمایشگاه‌های بین‌المللی تهران، شهر آفتاب و ایران‌مال با گرید رسمی غرفه‌سازی.',
    metaKeywords: 'غرفه سازی در تهران, غرفه سازی نمایشگاه بین المللی تهران, گرید غرفه سازی تهران',
    canonicalUrl: 'https://temiexpo.com/exhibition-stand-tehran',
    robots: 'index, follow',
    ogTitle: 'غرفه‌سازی در تهران | تمی اکسپو',
    ogDescription: 'اجرای مستقیم و بدون واسطه غرفه‌های نمایشگاهی در تهران با کارگاه اختصاصی.',
    ogImage: '/images/ecowat/ecowat-6.webp',
    schemaJson: JSON.stringify(
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'غرفه‌سازی نمایشگاهی در تهران',
        provider: { '@type': 'Organization', name: 'تمی اکسپو' },
        areaServed: 'تهران',
      },
      null,
      2,
    ),
  },
  {
    pagePath: '/exhibition-stand-isfahan',
    pageLabel: 'صفحه غرفه‌سازی در اصفهان',
    metaTitle: 'غرفه‌سازی در اصفهان | طراحی و اجرای غرفه نمایشگاه بین‌المللی اصفهان — تمی اکسپو',
    metaDescription:
      'طراحی و اجرای صفر تا صد غرفه‌های اختصاصی و مدولار در مرکز نمایشگاه‌های بین‌المللی اصفهان توسط تیم اجرایی تمی اکسپو.',
    metaKeywords: 'غرفه سازی در اصفهان, نمایشگاه بین المللی اصفهان, ساخت غرفه اصفهان',
    canonicalUrl: 'https://temiexpo.com/exhibition-stand-isfahan',
    robots: 'index, follow',
    ogTitle: 'غرفه‌سازی در اصفهان | تمی اکسپو',
    ogDescription: 'طراحی و اجرای مستقیم غرفه نمایشگاهی در اصفهان.',
    ogImage: '/images/ecowat/ecowat-6.webp',
    schemaJson: JSON.stringify(
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'غرفه‌سازی نمایشگاهی در اصفهان',
        provider: { '@type': 'Organization', name: 'تمی اکسپو' },
        areaServed: 'اصفهان',
      },
      null,
      2,
    ),
  },
];

/** تبدیل اعداد انگلیسی تلفن به ارقام فارسی برای نمایش زیبا در رابط کاربری */
export function toPersianDigits(input: string): string {
  const persian = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(input || '').replace(/\d/g, (d) => persian[Number(d)]);
}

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
};

export const DEFAULT_NAV_MENUS: Omit<NavMenuItemDTO, 'id'>[] = [
  { label: 'معرفی تمی اکسپو', href: '#about', sortOrder: 1, isActive: true, openInNewTab: false },
  { label: 'خدمات', href: '#services', sortOrder: 2, isActive: true, openInNewTab: false },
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

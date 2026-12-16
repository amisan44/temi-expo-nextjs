import type { Metadata } from 'next';
import '@fontsource/vazirmatn/100.css';
import '@fontsource/vazirmatn/200.css';
import '@fontsource/vazirmatn/300.css';
import '@fontsource/vazirmatn/400.css';
import '@fontsource/vazirmatn/500.css';
import '@fontsource/vazirmatn/600.css';
import '@fontsource/vazirmatn/700.css';
import '@fontsource/vazirmatn/800.css';
import '@fontsource/vazirmatn/900.css';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://temiexpo.com'),
  title: 'طراحی و ساخت غرفه نمایشگاهی با تمی اکسپو | شرکت غرفه‌سازی دارای گرید تهران',
  description:
    'تمی اکسپو (ترسیم گران معماری یکتا) با ۱۵ سال تجربه و دارای گرید غرفه‌سازی نمایشگاه بین‌المللی تهران؛ طراحی سه‌بعدی، ساخت در کارگاه اختصاصی و اجرای مستقیم غرفه‌های نمایشگاهی در تهران، سراسر ایران و خارج از کشور.',
  keywords: [
    'غرفه سازی نمایشگاهی',
    'طراحی و ساخت غرفه نمایشگاهی',
    'تمی اکسپو',
    'شرکت غرفه سازی دارای گرید تهران',
    'غرفه سازی در تهران',
    'غرفه سازی مدولار',
    'قیمت غرفه سازی نمایشگاهی',
    'غرفه سازی بین المللی',
    'ترسیم گران معماری یکتا',
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://temiexpo.com/',
  },
  openGraph: {
    type: 'website',
    locale: 'fa_IR',
    siteName: 'تمی اکسپو | TEMI EXPO',
    title: 'طراحی و ساخت غرفه نمایشگاهی با تمی اکسپو | ۱۵ سال تجربه اجرایی',
    description:
      'از ایده‌پردازی و طراحی سه‌بعدی تا ساخت در کارگاه اختصاصی، نصب و جمع‌آوری غرفه در تهران، سراسر ایران و خارج از کشور.',
    images: ['/images/hero-dark-booth.jpg'],
  },
};

const jsonLdSchema = {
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
        {
          '@type': 'Question',
          name: 'آیا تمی اکسپو غرفه‌سازی در شهرستان‌ها و خارج از ایران را انجام می‌دهد؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'بله. تمی اکسپو علاوه بر تهران، در شهرهایی مانند اصفهان، مشهد، شیراز، تبریز و کیش و همچنین در نمایشگاه‌های بین‌المللی خارج از کشور خدمات طراحی و اجرای غرفه ارائه می‌دهد.',
          },
        },
        {
          '@type': 'Question',
          name: 'چرا باید برای غرفه‌سازی از شرکت دارای گرید نمایشگاه بین‌المللی تهران استفاده کنیم؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'اجرای غرفه در محل دائمی نمایشگاه‌های بین‌المللی تهران تابع ضوابط و مقررات اجرایی است. تمی اکسپو دارای گرید غرفه‌سازی این مجموعه است و خدمات غرفه‌سازی را در چارچوب ضوابط مربوطه ارائه می‌دهد.',
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className="scroll-smooth dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
      </head>
      <body className="bg-[#070709] text-white antialiased selection:bg-[#ffc808] selection:text-[#070709] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

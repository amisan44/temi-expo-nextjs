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
import { getSiteSettingsSafe } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettingsSafe();
  const favicon = settings.faviconUrl && settings.faviconUrl.trim()
    ? settings.faviconUrl.trim()
    : undefined;

  return {
    metadataBase: new URL('https://temiexpo.com'),
    title: {
      default: `طراحی و ساخت غرفه نمایشگاهی با ${settings.brandName} | شرکت غرفه‌سازی دارای گرید تهران`,
      template: `%s`,
    },
    icons: favicon
      ? {
          icon: favicon,
          shortcut: favicon,
          apple: favicon,
        }
      : undefined,
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className="scroll-smooth dark">
      <body className="bg-[#070709] text-white antialiased selection:bg-[#ffc808] selection:text-[#070709] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

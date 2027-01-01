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
    <html lang="fa" dir="rtl" className="scroll-smooth">
      <body className="bg-[#c5c5c5] text-zinc-950 antialiased selection:bg-[#0b0b0e] selection:text-[#ffc808] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

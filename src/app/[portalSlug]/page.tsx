import { Metadata } from 'next';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, PhoneCall } from 'lucide-react';
import {
  ADMIN_COOKIE_NAME,
  getAdminSecretSlug,
  verifySignedSessionToken,
} from '@/lib/auth';
import {
  getActiveMenusSafe,
  getPageSeoByPathSafe,
  getSiteSettingsSafe,
} from '@/lib/db';
import { AdminPortalClient } from '@/components/admin/AdminPortalClient';
import { Navbar } from '@/components/Navbar';
import { FaqAndFinalContactSection } from '@/components/FaqAndFinalContactSection';

export const dynamic = 'force-dynamic';

/** مسیرهای قابل حدس مدیریت که همیشه باید 404 واقعی برگردانند تا پنل غیرقابل شناسایی باشد */
const BLOCKED_ADMIN_SLUGS = new Set([
  'admin',
  'wp-admin',
  'wp-login',
  'wp-login.php',
  'login',
  'panel',
  'dashboard',
  'administrator',
  'cpanel',
  'manager',
  'auth',
  'signin',
]);

interface SlugPageProps {
  params: { portalSlug: string };
}

export async function generateMetadata({ params }: SlugPageProps): Promise<Metadata> {
  const slug = decodeURIComponent(params.portalSlug || '');

  // اگر اسلاگ مخفی پنل ادمین باشد -> کاملاً noindex و بدون افشای عنوان
  if (slug === getAdminSecretSlug()) {
    return {
      title: 'درگاه امن مدیریت',
      robots: { index: false, follow: false, nocache: true },
    };
  }

  if (BLOCKED_ADMIN_SLUGS.has(slug.toLowerCase())) {
    return {
      title: 'صفحه یافت نشد | 404',
      robots: { index: false, follow: false },
    };
  }

  const pageSeo = await getPageSeoByPathSafe(`/${slug}`);
  if (!pageSeo) {
    return { title: 'صفحه یافت نشد' };
  }

  const keywords = pageSeo.metaKeywords
    ? pageSeo.metaKeywords.split(',').map((k) => k.trim()).filter(Boolean)
    : undefined;
  const noIndex = pageSeo.robots.toLowerCase().includes('noindex');

  return {
    title: pageSeo.metaTitle,
    description: pageSeo.metaDescription,
    keywords,
    alternates: pageSeo.canonicalUrl ? { canonical: pageSeo.canonicalUrl } : undefined,
    robots: {
      index: !noIndex,
      follow: !pageSeo.robots.toLowerCase().includes('nofollow'),
    },
    openGraph: {
      type: 'website',
      locale: 'fa_IR',
      title: pageSeo.ogTitle || pageSeo.metaTitle,
      description: pageSeo.ogDescription || pageSeo.metaDescription,
      images: pageSeo.ogImage ? [pageSeo.ogImage] : undefined,
    },
  };
}

export default async function DynamicSlugPage({ params }: SlugPageProps) {
  const slug = decodeURIComponent(params.portalSlug || '');

  // ۱) مسدودسازی قطعی تمام آدرس‌های قابل حدس ادمین (/admin, /login, /wp-admin, ...)
  if (BLOCKED_ADMIN_SLUGS.has(slug.toLowerCase())) {
    notFound();
  }

  // ۲) اگر دقیقاً برابر اسلاگ مخفی تنظیم‌شده در متغیر محیطی باشد -> نمایش پنل مدیریت
  if (slug === getAdminSecretSlug()) {
    const cookieStore = cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    const session = verifySignedSessionToken(token);

    return (
      <AdminPortalClient
        portalSlug={slug}
        initialAuthenticated={Boolean(session)}
        initialUsername={session?.usr}
      />
    );
  }

  // ۳) اگر در جدول `page_seo` صفحه‌ای برای این مسیر (مثلاً /exhibition-stand-tehran) تعریف شده باشد
  const pageSeo = await getPageSeoByPathSafe(`/${slug}`);
  if (!pageSeo) {
    notFound();
  }

  const [settings, menus] = await Promise.all([
    getSiteSettingsSafe(),
    getActiveMenusSafe(),
  ]);

  let validSchemaJson: string | null = null;
  if (pageSeo.schemaJson && pageSeo.schemaJson.trim()) {
    try {
      JSON.parse(pageSeo.schemaJson);
      validSchemaJson = pageSeo.schemaJson;
    } catch {
      validSchemaJson = null;
    }
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#070709] text-white relative">
      {validSchemaJson && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: validSchemaJson }}
        />
      )}

      <Navbar settings={settings} menus={menus} />

      <main className="pt-32 sm:pt-36">
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="glass-box-gold rounded-3xl p-7 sm:p-12 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-extrabold px-3.5 py-1.5 rounded-full bg-[#ffc808]/15 text-[#ffc808] border border-[#ffc808]/35">
                {pageSeo.pageLabel}
              </span>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-300 hover:text-[#ffc808]"
              >
                <ArrowRight className="w-4 h-4" />
                <span>بازگشت به صفحه اصلی {settings.brandName}</span>
              </Link>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-white leading-snug">
              {pageSeo.metaTitle}
            </h1>

            <p className="text-sm sm:text-base text-zinc-200 font-light leading-8">
              {pageSeo.metaDescription}
            </p>

            <div className="pt-4 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="px-6 py-3.5 rounded-2xl bg-[#ffc808] text-[#0b0b0e] font-black text-xs sm:text-sm shadow-gold"
              >
                دریافت مشاوره و استعلام هزینه غرفه‌سازی
              </a>
              <a
                href={`tel:${settings.salesPhone1}`}
                className="px-5 py-3.5 rounded-2xl glass-pill-dark text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-[#ffc808]" />
                <span>تماس مستقیم واحد فروش</span>
              </a>
            </div>
          </div>
        </section>

        <FaqAndFinalContactSection settings={settings} />
      </main>
    </div>
  );
}

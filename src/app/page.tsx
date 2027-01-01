import { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { ServicesStickySection } from '@/components/ServicesStickySection';
import { AboutAndServicesSection } from '@/components/AboutAndServicesSection';
import { WhyTemiAndProcessSection } from '@/components/WhyTemiAndProcessSection';
import { GeographyAndIndustriesSection } from '@/components/GeographyAndIndustriesSection';
import { ProjectsShowcase } from '@/components/ProjectsShowcase';
import { TestimonialsCardStackSection } from '@/components/TestimonialsCardStackSection';
import { FaqAndFinalContactSection } from '@/components/FaqAndFinalContactSection';
import {
  getActiveMenusSafe,
  getActiveProjectsSafe,
  getPageSeoByPathSafe,
  getSiteSettingsSafe,
} from '@/lib/db';
import { DEFAULT_PAGE_SEO_LIST } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const [settings, homeSeo] = await Promise.all([
    getSiteSettingsSafe(),
    getPageSeoByPathSafe('/'),
  ]);

  const seo = homeSeo || { id: 1, ...DEFAULT_PAGE_SEO_LIST[0] };
  const keywords = seo.metaKeywords
    ? seo.metaKeywords.split(',').map((k) => k.trim()).filter(Boolean)
    : undefined;
  const noIndex = seo.robots.toLowerCase().includes('noindex');

  return {
    title: seo.metaTitle,
    description: seo.metaDescription,
    keywords,
    robots: {
      index: !noIndex,
      follow: !seo.robots.toLowerCase().includes('nofollow'),
    },
    alternates: {
      canonical: seo.canonicalUrl || 'https://temiexpo.com/',
    },
    openGraph: {
      type: 'website',
      locale: 'fa_IR',
      siteName: `${settings.brandName} | ${settings.brandEn}`,
      title: seo.ogTitle || seo.metaTitle,
      description: seo.ogDescription || seo.metaDescription,
      images: [seo.ogImage || '/images/hero-dark-booth.jpg'],
    },
  };
}

export default async function HomePage() {
  const [settings, menus, homeSeo, projects] = await Promise.all([
    getSiteSettingsSafe(),
    getActiveMenusSafe(),
    getPageSeoByPathSafe('/'),
    getActiveProjectsSafe(),
  ]);

  const rawSchema = homeSeo?.schemaJson || DEFAULT_PAGE_SEO_LIST[0].schemaJson;
  let validSchemaJson: string | null = null;
  if (rawSchema && rawSchema.trim()) {
    try {
      JSON.parse(rawSchema);
      validSchemaJson = rawSchema;
    } catch {
      validSchemaJson = null;
    }
  }

  return (
    <div dir="rtl" className="min-h-screen w-full bg-[#c5c5c5] text-zinc-950 relative overflow-x-clip">
      {validSchemaJson && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: validSchemaJson }}
        />
      )}

      <Navbar settings={settings} menus={menus} />

      <main className="w-full">
        {/* بخش اول: Hero Section فول‌واید با صحنه تعاملی سه‌بعدی WebGL */}
        <HeroSection />

        {/* بخش خدمات غرفه‌سازی (Sticky Scroll Stack بلافاصله زیر هیرو) */}
        <ServicesStickySection />

        {/* بخش معرفی تمی اکسپو (Bloom Circles چرخشی متصل به تنظیمات پنل ادمین) */}
        <AboutAndServicesSection settings={settings} />

        {/* بخش چهارم: چرا تمی اکسپو؟ + بخش پنجم: مراحل همکاری اسکرولی */}
        <WhyTemiAndProcessSection />

        {/* بخش ششم: نقشه دقیق SVG ایران + بخش هفتم: گالری بین‌المللی EdgeBlurMarqueeHero + بخش هشتم: صنایع تحت پوشش */}
        <GeographyAndIndustriesSection settings={settings} projects={projects} />

        {/* بخش نهم: نمونه پروژه‌های غرفه‌سازی (گالری انیمیشنی سه‌بعدی متصل به MySQL) */}
        <ProjectsShowcase projects={projects} />

        {/* رضایت‌نامه‌های رسمی مشتریان به صورت Card Stack */}
        <TestimonialsCardStackSection />

        {/* بخش دهم: سؤالات متداول + بخش یازدهم: تماس با پس‌زمینه کره چرخان غرفه‌ها و فرم استعلام متصل به MySQL */}
        <FaqAndFinalContactSection settings={settings} projects={projects} />
      </main>
    </div>
  );
}

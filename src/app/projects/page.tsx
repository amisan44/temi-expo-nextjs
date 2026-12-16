import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FaqAndFinalContactSection } from "@/components/FaqAndFinalContactSection";
import { ProjectsArchiveClient } from "@/components/ProjectsArchiveClient";
import {
  getActiveMenusSafe,
  getActiveProjectsSafe,
  getPageSeoByPathSafe,
  getSiteSettingsSafe,
} from "@/lib/db";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeoByPathSafe("/projects");
  const isCustom = seo.pagePath === "/projects";

  return {
    title: isCustom
      ? seo.metaTitle
      : "آرشیو نمونه پروژه‌های غرفه‌سازی نمایشگاهی | تمی اکسپو",
    description: isCustom
      ? seo.metaDescription
      : "مشاهده تمام نمونه پروژه‌های طراحی و ساخت غرفه‌های نمایشگاهی تمی اکسپو در تهران، سایر شهرهای ایران و نمایشگاه‌های بین‌المللی خارج از کشور.",
  };
}

export default async function AllProjectsPage() {
  const [settings, menus, projects] = await Promise.all([
    getSiteSettingsSafe(),
    getActiveMenusSafe(),
    getActiveProjectsSafe(),
  ]);

  return (
    <div dir="rtl" className="min-h-screen bg-[#070709] bg-dark-grid text-white relative">
      <Navbar settings={settings} menus={menus} />

      <main className="pt-28 sm:pt-36">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
            <div className="flex items-center justify-center gap-3">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold px-4 py-1.5 rounded-full glass-pill-dark text-[#ffc808]">
                <Layers className="w-3.5 h-3.5" />
                <span>آرشیو کامل پورتفولیو {settings.brandName}</span>
              </span>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-300 hover:text-[#ffc808]"
              >
                <ArrowRight className="w-3.5 h-3.5" />
                <span>بازگشت به صفحه اصلی</span>
              </Link>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-white leading-snug">
              نمونه پروژه‌های طراحی و اجرای غرفه نمایشگاهی {settings.brandName}
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 font-light leading-8 text-center">
              با کلیک روی تصویر هر نمونه کار، نمای بزرگ آن نمایش داده می‌شود و با کلیک روی عنوان کارت، صفحه کامل مشخصات فنی و خدمات انجام‌شده پروژه در تب جدید باز می‌گردد.
            </p>
          </div>

          <ProjectsArchiveClient projects={projects} />
        </section>

        <FaqAndFinalContactSection settings={settings} />
      </main>
    </div>
  );
}

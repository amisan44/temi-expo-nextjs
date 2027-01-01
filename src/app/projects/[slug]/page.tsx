import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Building2,
  MapPin,
  Maximize2,
  Layers,
  CheckCircle2,
  PhoneCall,
  Globe,
  Award,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FaqAndFinalContactSection } from "@/components/FaqAndFinalContactSection";
import { ProjectDetailGalleryClient } from "@/components/ProjectDetailGalleryClient";
import {
  getActiveMenusSafe,
  getActiveProjectsSafe,
  getProjectBySlugSafe,
  getSiteSettingsSafe,
} from "@/lib/db";

export const dynamic = "force-dynamic";

interface ProjectPageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = await getProjectBySlugSafe(params.slug);
  if (!project) {
    return { title: "پروژه یافت نشد | تمی اکسپو" };
  }

  return {
    title: `${project.title} | نمونه پروژه غرفه‌سازی ${project.clientBrand} — تمی اکسپو`,
    description: `${project.description.slice(0, 165)} — طراحی و اجرای ${project.boothType} به متراژ ${project.boothArea} در ${project.exhibitionName} (${project.city}).`,
    openGraph: {
      type: "article",
      locale: "fa_IR",
      title: `${project.title} | تمی اکسپو`,
      description: project.description,
      images: [project.featuredImage],
    },
  };
}

export default async function SingleProjectPage({ params }: ProjectPageProps) {
  const project = await getProjectBySlugSafe(params.slug);
  if (!project) {
    notFound();
  }

  const [settings, menus, allProjects] = await Promise.all([
    getSiteSettingsSafe(),
    getActiveMenusSafe(),
    getActiveProjectsSafe(),
  ]);

  const relatedProjects = allProjects.filter((p) => p.id !== project.id).slice(0, 3);
  const scopeLabel =
    project.locationScope === "international" ? "خارج از ایران" : "ایران";

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    image: project.featuredImage,
    creator: {
      "@type": "Organization",
      name: `${settings.brandName} | ${settings.legalName}`,
    },
    locationCreated: {
      "@type": "Place",
      name: `${scopeLabel} - ${project.city}`,
    },
  };

  return (
    <div dir="rtl" className="min-h-screen bg-white bg-dark-grid text-zinc-950 relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />

      <Navbar settings={settings} menus={menus} />

      <main className="pt-28 sm:pt-36">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          {/* مسیر ناوبری (Breadcrumb) */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-600">
              <Link href="/" className="hover:text-zinc-950 font-semibold">
                صفحه اصلی
              </Link>
              <span>/</span>
              <Link href="/projects" className="hover:text-zinc-950 font-semibold">
                نمونه پروژه‌ها
              </Link>
              <span>/</span>
              <span className="px-2.5 py-0.5 rounded-md bg-[#0b0b0e] text-[#ffc808] font-bold">
                {project.title}
              </span>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0b0b0e] text-xs font-bold text-[#ffc808] hover:bg-zinc-800"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>مشاهده همه نمونه پروژه‌ها</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* ستون راست: گالری تصاویر بزرگ‌نماشونده + توضیحات کامل */}
            <div className="lg:col-span-7 space-y-6">
              <ProjectDetailGalleryClient
                featuredImage={project.featuredImage}
                galleryImages={project.galleryImages}
                title={project.title}
              />

              {/* باکس توضیحات پروژه */}
              <div className="glass-box rounded-3xl p-6 sm:p-8 space-y-4">
                <h2 className="text-lg sm:text-xl font-black text-zinc-950 flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center">
                    <Award className="w-4 h-4" />
                  </span>
                  <span>توضیحات طراحی و جزئیات اجرایی غرفه</span>
                </h2>
                <p className="text-sm sm:text-[15.5px] text-zinc-700 font-light leading-8">
                  {project.description}
                </p>
              </div>
            </div>

            {/* ستون چپ: جدول کامل ۸ فیلد مشخصات فنی نمونه کار */}
            <div className="lg:col-span-5 space-y-6">
              <div className="glass-box-gold rounded-3xl p-6 sm:p-8 space-y-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full bg-[#0b0b0e] text-[#ffc808] mb-3">
                    <Layers className="w-3.5 h-3.5" />
                    {project.boothType}
                  </span>
                  <h1 className="text-xl sm:text-3xl font-black text-zinc-950 leading-snug">
                    {project.title}
                  </h1>
                </div>

                {/* مشخصات دقیق پروژه طبق فیلدهای درخواستی ادمین */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl bg-zinc-50 border border-zinc-200">
                    <div className="text-[11px] text-zinc-600 flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-md bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center">
                        <Building2 className="w-3 h-3" />
                      </span>
                      <span>برند کارفرما</span>
                    </div>
                    <div className="text-xs sm:text-sm font-black text-zinc-950 mt-1.5">
                      {project.clientBrand}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-zinc-50 border border-zinc-200">
                    <div className="text-[11px] text-zinc-600 flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-md bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center">
                        <Layers className="w-3 h-3" />
                      </span>
                      <span>نوع غرفه</span>
                    </div>
                    <div className="text-xs sm:text-sm font-black text-zinc-950 mt-1.5">
                      {project.boothType}
                    </div>
                  </div>

                  <div className="sm:col-span-2 p-3.5 rounded-2xl bg-zinc-50 border border-zinc-200">
                    <div className="text-[11px] text-zinc-600 flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-md bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center">
                        <Award className="w-3 h-3" />
                      </span>
                      <span>نام نمایشگاه</span>
                    </div>
                    <div className="text-xs sm:text-sm font-black text-zinc-950 mt-1.5">
                      {project.exhibitionName}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-zinc-50 border border-zinc-200">
                    <div className="text-[11px] text-zinc-600 flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-md bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center">
                        <Globe className="w-3 h-3" />
                      </span>
                      <span>موقعیت برگزاری</span>
                    </div>
                    <div className="text-xs sm:text-sm font-black text-zinc-950 mt-1.5">
                      {scopeLabel}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-zinc-50 border border-zinc-200">
                    <div className="text-[11px] text-zinc-600 flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-md bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center">
                        <MapPin className="w-3 h-3" />
                      </span>
                      <span>شهر</span>
                    </div>
                    <div className="text-xs sm:text-sm font-black text-zinc-950 mt-1.5">
                      {project.city}
                    </div>
                  </div>

                  <div className="sm:col-span-2 p-3.5 rounded-2xl bg-[#0b0b0e] text-white flex items-center justify-between">
                    <div className="text-xs text-zinc-200 flex items-center gap-1.5">
                      <Maximize2 className="w-4 h-4 text-[#ffc808]" />
                      <span>متراژ غرفه اجراشده</span>
                    </div>
                    <div className="text-sm sm:text-base font-black text-[#ffc808]">
                      {project.boothArea}
                    </div>
                  </div>
                </div>

                {/* خدمات انجام‌شده */}
                {project.servicesProvided.length > 0 && (
                  <div className="pt-2 border-t border-zinc-200">
                    <div className="inline-block px-2.5 py-0.5 rounded-md bg-[#0b0b0e] text-xs font-extrabold text-[#ffc808] mb-3">
                      خدمات انجام‌شده در این پروژه:
                    </div>
                    <div className="space-y-2">
                      {project.servicesProvided.map((srv, idx) => (
                        <div
                          key={`${srv}-${idx}`}
                          className="flex items-center gap-2 text-xs sm:text-sm text-zinc-800"
                        >
                          <span className="w-5 h-5 rounded-md bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center shrink-0">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </span>
                          <span>{srv}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-3 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href="#contact"
                    className="py-3.5 px-4 rounded-2xl bg-[#0b0b0e] hover:bg-zinc-800 text-[#ffc808] font-black text-xs sm:text-sm text-center shadow-lg transition-all"
                  >
                    استعلام هزینه غرفه مشابه
                  </a>
                  <a
                    href={`tel:${settings.salesPhone1}`}
                    className="py-3.5 px-4 rounded-2xl bg-zinc-100 border border-zinc-300 hover:border-zinc-950 text-zinc-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center">
                      <PhoneCall className="w-3 h-3" />
                    </span>
                    <span>تماس با واحد فروش</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* سایر نمونه پروژه‌های پیشنهادی */}
          {relatedProjects.length > 0 && (
            <div className="mt-20 pt-12 border-t border-zinc-200">
              <h2 className="text-xl sm:text-2xl font-black text-zinc-950 mb-6">
                سایر نمونه پروژه‌های غرفه‌سازی {settings.brandName}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedProjects.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/projects/${rel.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group glass-box rounded-3xl p-3.5 border border-zinc-200 hover:border-zinc-950 transition-all"
                  >
                    <div className="aspect-video rounded-2xl overflow-hidden bg-[#121218]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={rel.featuredImage}
                        alt={rel.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-3 text-right">
                      <div className="inline-block px-2 py-0.5 rounded bg-[#0b0b0e] text-[11px] font-bold text-[#ffc808]">
                        {rel.exhibitionName}
                      </div>
                      <h3 className="text-sm font-black text-zinc-950 mt-2 group-hover:text-zinc-700 transition-colors">
                        {rel.title}
                      </h3>
                      <div className="text-xs text-zinc-600 mt-1.5">
                        {rel.clientBrand} · {rel.city} ({rel.boothArea})
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>

        <FaqAndFinalContactSection settings={settings} projects={allProjects} />
      </main>
    </div>
  );
}

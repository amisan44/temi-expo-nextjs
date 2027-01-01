"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Layers,
  ZoomIn,
  ArrowUpLeft,
  Maximize2,
  MapPin,
  X,
  PhoneCall,
  Building2,
} from "lucide-react";
import {
  ContainerAnimated,
  ContainerScroll,
  ContainerStagger,
  ContainerSticky,
  GalleryCol,
  GalleryContainer,
} from "@/components/ui/animated-gallery";
import { DEFAULT_PORTFOLIO_PROJECTS, PortfolioProjectDTO } from "@/lib/types";

interface ProjectsShowcaseProps {
  projects?: PortfolioProjectDTO[];
}

export const ProjectsShowcase: React.FC<ProjectsShowcaseProps> = ({ projects }) => {
  const [lightboxItem, setLightboxItem] = useState<{
    src: string;
    title: string;
    subtitle: string;
    slug: string;
  } | null>(null);

  const items: PortfolioProjectDTO[] =
    projects && projects.length > 0
      ? projects
      : DEFAULT_PORTFOLIO_PROJECTS.map((p, idx) => ({ id: idx + 1, ...p }));

  const paddedList: PortfolioProjectDTO[] = [];
  if (items.length > 0) {
    const minCards = Math.max(items.length, 9);
    for (let i = 0; i < minCards; i++) {
      paddedList.push(items[i % items.length]);
    }
  }

  const col1 = paddedList.filter((_, idx) => idx % 3 === 0);
  const col2 = paddedList.filter((_, idx) => idx % 3 === 1);
  const col3 = paddedList.filter((_, idx) => idx % 3 === 2);

  const renderPortfolioCard = (project: PortfolioProjectDTO, keySuffix: string) => {
    const locationLabel =
      project.locationScope === "international"
        ? `خارج از ایران · ${project.city}`
        : `ایران · ${project.city}`;

    return (
      <article
        key={`${project.id}-${keySuffix}`}
        className="group glass-box rounded-2xl sm:rounded-3xl p-2.5 sm:p-3 flex flex-col justify-between border border-zinc-200 hover:border-zinc-950 transition-all duration-300"
      >
        {/* بخش تصویر پروژه */}
        <div
          role="button"
          tabIndex={0}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setLightboxItem({
              src: project.featuredImage,
              title: project.title,
              subtitle: `${project.clientBrand} — ${project.exhibitionName}`,
              slug: project.slug,
            });
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setLightboxItem({
                src: project.featuredImage,
                title: project.title,
                subtitle: `${project.clientBrand} — ${project.exhibitionName}`,
                slug: project.slug,
              });
            }
          }}
          title="برای بزرگ‌نمایی تصویر کلیک کنید"
          className="relative aspect-video w-full rounded-xl sm:rounded-2xl overflow-hidden bg-[#121217] cursor-zoom-in"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.featuredImage}
            alt={`${project.title} - ${project.clientBrand}`}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none" />

          {/* نشان نوع غرفه (زرد روی مشکی) */}
          <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[#0b0b0e] border border-[#ffc808]/45 text-[#ffc808] text-[10px] sm:text-[11px] font-extrabold">
            {project.boothType}
          </span>

          {/* آیکون بزرگ‌نمایی تصویر */}
          <span className="absolute top-2.5 left-2.5 w-8 h-8 rounded-xl bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center transition-transform group-hover:scale-105">
            <ZoomIn className="w-4 h-4" />
          </span>

          {/* نشان متراژ */}
          <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-[#0b0b0e] text-white text-[10px] sm:text-xs font-bold flex items-center gap-1">
            <Maximize2 className="w-3 h-3 text-[#ffc808]" />
            <span>{project.boothArea}</span>
          </span>
        </div>

        {/* بخش اطلاعات پورتفولیو با فونت مشکی روی کارت سفید */}
        <Link
          href={`/projects/${project.slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block pt-3 px-1.5 pb-1 text-right group/link"
        >
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="inline-block px-2 py-0.5 rounded-md bg-[#0b0b0e] text-[#ffc808] font-bold truncate max-w-[62%]">
              {project.exhibitionName}
            </span>
            <span className="inline-flex items-center gap-1 text-zinc-600 font-semibold shrink-0">
              <MapPin className="w-3 h-3 text-zinc-900" />
              {locationLabel}
            </span>
          </div>

          <h3 className="mt-2 text-sm sm:text-base font-black text-zinc-950 group-hover/link:text-zinc-700 transition-colors leading-snug line-clamp-1">
            {project.title}
          </h3>

          <div className="mt-2 pt-2 border-t border-zinc-200 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-700 font-semibold truncate">
              <Building2 className="w-3.5 h-3.5 text-zinc-900 shrink-0" />
              <span className="truncate">{project.clientBrand}</span>
            </span>

            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#0b0b0e] text-[11px] font-extrabold text-[#ffc808] shrink-0">
              <span>مشاهده پروژه</span>
              <ArrowUpLeft className="w-3.5 h-3.5 transition-transform group-hover/link:-translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </span>
          </div>
        </Link>
      </article>
    );
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative bg-white bg-dark-grid border-t border-zinc-200"
    >
      <ContainerStagger className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 pt-20 sm:pt-28 -mb-6 sm:-mb-10 text-center">
        <ContainerAnimated>
          <span className="inline-flex items-center gap-2 text-xs font-extrabold px-4 py-1.5 rounded-full bg-[#0b0b0e] text-[#ffc808] mb-5 shadow-sm">
            <Layers className="w-3.5 h-3.5" />
            <span>پورتفولیو رسمی غرفه‌سازی تمی اکسپو</span>
          </span>
        </ContainerAnimated>

        <ContainerAnimated>
          <h2
            id="projects-heading"
            className="text-2xl sm:text-4xl md:text-5xl font-black text-zinc-950 leading-snug text-center"
          >
            نمونه پروژه‌های طراحی و اجرای{" "}
            <span className="inline-block bg-[#0b0b0e] text-[#ffc808] px-3 py-0.5 rounded-2xl">
              غرفه نمایشگاهی تمی اکسپو
            </span>
          </h2>
        </ContainerAnimated>

        <ContainerAnimated className="my-5 max-w-3xl mx-auto">
          <div className="space-y-2 text-sm sm:text-[15.5px] text-zinc-700 font-light leading-8">
            <p className="!text-center [text-align-last:center]">
              مشاهده پروژه‌های واقعی یکی از بهترین راه‌ها برای شناخت کیفیت طراحی، دقت ساخت و توان اجرایی یک شرکت غرفه‌سازی است. در این بخش می‌توانید نمونه‌هایی از پروژه‌های طراحی و ساخت غرفه نمایشگاهی{" "}
              <strong className="text-zinc-950 font-bold">تمی اکسپو</strong> را مشاهده کنید؛ با کلیک روی تصویر هر پروژه عکس بزرگ‌نمایی می‌شود و با کلیک روی عنوان کارت، صفحه اختصاصی همان پروژه در تب جدید باز می‌گردد.
            </p>
          </div>
        </ContainerAnimated>

        <ContainerAnimated className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Link
            href="/projects"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-2xl bg-[#0b0b0e] hover:bg-zinc-800 text-[#ffc808] font-black text-xs sm:text-sm shadow-lg transition-all"
          >
            <span>مشاهده تمام نمونه پروژه‌ها</span>
            <Layers className="w-4 h-4" />
          </Link>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-zinc-100 border border-zinc-300 hover:border-zinc-950 text-zinc-950 font-bold text-xs sm:text-sm transition-all"
          >
            <span className="w-5 h-5 rounded-full bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center">
              <PhoneCall className="w-3 h-3" />
            </span>
            <span>استعلام هزینه پروژه مشابه</span>
          </a>
        </ContainerAnimated>
      </ContainerStagger>

      {/* گالری سه‌بعدی اسکرولی برای دسکتاپ و تبلت */}
      <div className="hidden md:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ContainerScroll className="relative h-[270vh]">
          <ContainerSticky className="h-svh flex items-center py-8">
            <GalleryContainer>
              <GalleryCol yRange={["-8%", "4%"]} className="-mt-2">
                {col1.map((proj, idx) => renderPortfolioCard(proj, `c1-${idx}`))}
              </GalleryCol>

              <GalleryCol className="mt-[-18%]" yRange={["14%", "2%"]}>
                {col2.map((proj, idx) => renderPortfolioCard(proj, `c2-${idx}`))}
              </GalleryCol>

              <GalleryCol yRange={["-8%", "4%"]} className="-mt-2">
                {col3.map((proj, idx) => renderPortfolioCard(proj, `c3-${idx}`))}
              </GalleryCol>
            </GalleryContainer>
          </ContainerSticky>
        </ContainerScroll>
      </div>

      {/* نمایش ریسپانسیو و روان در موبایل */}
      <div className="md:hidden max-w-xl mx-auto px-4 pt-12 pb-20 space-y-4 relative z-10">
        {items.map((proj, idx) => renderPortfolioCard(proj, `mob-${idx}`))}
      </div>

      {/* مدال بزرگ‌نمایی تصویر (Lightbox) */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[90] bg-black/85 backdrop-blur-xl p-4 sm:p-8 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-white border-2 border-[#0b0b0e] rounded-3xl overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                aria-label="بستن بزرگ‌نمایی"
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 left-4 z-20 w-10 h-10 rounded-full bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="bg-[#09090d] max-h-[76vh] flex items-center justify-center overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={lightboxItem.src}
                  alt={lightboxItem.title}
                  className="w-full max-h-[76vh] object-contain"
                />
              </div>

              <div className="p-4 sm:p-5 bg-white border-t border-zinc-200 flex flex-wrap items-center justify-between gap-3">
                <div className="text-right">
                  <h4 className="text-sm sm:text-base font-black text-zinc-950">
                    {lightboxItem.title}
                  </h4>
                  <p className="text-xs text-zinc-600 mt-0.5">{lightboxItem.subtitle}</p>
                </div>

                <Link
                  href={`/projects/${lightboxItem.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setLightboxItem(null)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0b0b0e] text-[#ffc808] font-black text-xs transition-all"
                >
                  <span>مشاهده صفحه کامل نمونه پروژه</span>
                  <ArrowUpLeft className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

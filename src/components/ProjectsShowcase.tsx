"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Maximize2,
  Building2,
  Layers,
  CheckCircle2,
  ArrowUpLeft,
  X,
  Database,
  MapPin,
} from 'lucide-react';
import { MOCK_WP_PROJECTS, PortfolioProjectPost } from '../data/mockWordpressData';

export const ProjectsShowcase: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'tehran' | 'iran' | 'international'>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioProjectPost | null>(null);

  const tabs: { id: 'all' | 'tehran' | 'iran' | 'international'; label: string }[] = [
    { id: 'all', label: 'همه پروژه‌ها' },
    { id: 'tehran', label: 'تهران' },
    { id: 'iran', label: 'سایر شهرهای ایران' },
    { id: 'international', label: 'خارج از کشور' },
  ];

  const visibleProjects =
    filter === 'all'
      ? MOCK_WP_PROJECTS
      : MOCK_WP_PROJECTS.filter((p) => p.scopeCategory === filter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-20 sm:py-28 bg-[#070709] bg-dark-grid border-t border-white/[0.07]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro + Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl text-right">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold px-3.5 py-1.5 rounded-full glass-pill-dark text-[#ffc808] mb-4">
              <Database className="w-3.5 h-3.5" />
              <span>پورتفولیو پروژه‌ها · آماده اتصال به پست‌تایپ وردپرس</span>
            </span>

            <h2
              id="projects-heading"
              className="text-2xl sm:text-4xl font-black text-white leading-snug"
            >
              نمونه پروژه‌های طراحی و اجرای غرفه نمایشگاهی تمی اکسپو
            </h2>

            <div className="mt-4 space-y-2 text-sm sm:text-[15.5px] text-zinc-300 font-light leading-8">
              <p>
                مشاهده پروژه‌های واقعی یکی از بهترین راه‌ها برای شناخت کیفیت طراحی، دقت ساخت و توان اجرایی یک شرکت
                غرفه‌سازی است.
              </p>
              <p>
                در این بخش می‌توانید نمونه‌هایی از پروژه‌های طراحی و ساخت غرفه نمایشگاهی{' '}
                <strong className="text-white font-bold">تمی اکسپو</strong> را مشاهده کنید و با سبک طراحی، نوع متریال،
                جزئیات اجرایی و ویژگی‌های هر پروژه آشنا شوید. هر پروژه با توجه به هویت برند کارفرما، فضای اختصاص‌یافته و
                اهداف حضور در نمایشگاه طراحی و اجرا می‌شود.
              </p>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0">
            {tabs.map((t) => {
              const active = filter === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setFilter(t.id)}
                  className={`shrink-0 px-4 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-all ${
                    active
                      ? 'bg-[#ffc808] text-[#0b0b0e] shadow-gold'
                      : 'glass-pill-dark text-zinc-300 hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer glass-box rounded-3xl p-3.5 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/11] bg-[#141418]">
                    <img
                      src={project.featuredImage}
                      alt={`${project.title} - ${project.exhibitionName}`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Booth Type Badge */}
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-[#ffc808]/45 text-[#ffc808] text-[11px] font-extrabold">
                      {project.boothType}
                    </span>

                    {/* Area Badge */}
                    <span className="absolute bottom-3 right-3 px-3 py-1 rounded-xl bg-black/75 border border-white/15 text-white text-xs font-bold flex items-center gap-1.5">
                      <Maximize2 className="w-3.5 h-3.5 text-[#ffc808]" />
                      <span>{project.areaSqm} مترمربع</span>
                    </span>

                    <div className="absolute bottom-3 left-3 w-9 h-9 rounded-xl bg-[#ffc808] text-[#0b0b0e] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <ArrowUpLeft className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Structured Fields Required by Prompt */}
                  <div className="p-3.5 space-y-2.5 text-right">
                    <div className="text-xs font-bold text-[#ffc808]">{project.exhibitionName}</div>

                    <h3 className="text-base sm:text-lg font-black text-white leading-snug">
                      {project.title}
                    </h3>

                    <div className="pt-2 space-y-1.5 text-xs text-zinc-300 border-t border-white/10">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-zinc-400">برند کارفرما:</span>
                        <span className="font-bold text-zinc-100">{project.clientBrand}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-zinc-400">موقعیت:</span>
                        <span className="font-bold text-zinc-100">{project.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Services Performed Pills */}
                <div className="px-3.5 pb-2 pt-2 border-t border-white/10 flex flex-wrap gap-1.5">
                  {project.servicesProvided.slice(0, 3).map((srv) => (
                    <span
                      key={srv}
                      className="text-[11px] font-semibold px-2.5 py-0.5 rounded-lg bg-white/[0.06] text-zinc-200 border border-white/10"
                    >
                      {srv}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Archive CTA Button */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl glass-box-gold hover:bg-[#ffc808] hover:text-[#0b0b0e] text-[#ffc808] font-black text-sm sm:text-base transition-all"
          >
            <Layers className="w-4 h-4" />
            <span>مشاهده تمام نمونه پروژه‌ها</span>
          </button>
        </div>
      </div>

      {/* Project Details Glass Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md p-4 sm:p-6 flex items-center justify-center overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl glass-box rounded-3xl overflow-hidden my-auto max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                aria-label="بستن"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 left-4 z-20 w-10 h-10 rounded-full bg-black/70 border border-white/20 text-white hover:bg-[#ffc808] hover:text-[#0b0b0e] flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-6 bg-[#111116] min-h-[250px]">
                  <img
                    src={selectedProject.featuredImage}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-6 p-6 sm:p-8 text-right space-y-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full bg-[#ffc808]/20 text-[#ffc808] border border-[#ffc808]/40">
                    <MapPin className="w-3.5 h-3.5" />
                    {selectedProject.location}
                  </span>

                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    {selectedProject.title}
                  </h3>

                  <p className="text-sm text-zinc-300 leading-7">{selectedProject.description}</p>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10">
                      <div className="text-[11px] text-zinc-400">نام نمایشگاه</div>
                      <div className="text-xs font-bold text-white mt-1">
                        {selectedProject.exhibitionName}
                      </div>
                    </div>
                    <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10">
                      <div className="text-[11px] text-zinc-400 flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-[#ffc808]" />
                        نام برند کارفرما
                      </div>
                      <div className="text-xs font-bold text-white mt-1">
                        {selectedProject.clientBrand}
                      </div>
                    </div>
                    <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10">
                      <div className="text-[11px] text-zinc-400">متراژ غرفه</div>
                      <div className="text-xs font-bold text-[#ffc808] mt-1">
                        {selectedProject.areaSqm} مترمربع
                      </div>
                    </div>
                    <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10">
                      <div className="text-[11px] text-zinc-400">نوع غرفه</div>
                      <div className="text-xs font-bold text-white mt-1">
                        {selectedProject.boothType}
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-extrabold text-[#ffc808] mb-2">خدمات انجام‌شده:</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedProject.servicesProvided.map((s) => (
                        <div key={s} className="flex items-center gap-2 text-xs text-zinc-200">
                          <CheckCircle2 className="w-4 h-4 text-[#ffc808] shrink-0" />
                          <span>{s}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <a
                      href="#contact"
                      onClick={() => setSelectedProject(null)}
                      className="block w-full py-3.5 px-5 rounded-2xl bg-[#ffc808] text-[#0b0b0e] font-black text-sm text-center shadow-gold"
                    >
                      دریافت مشاوره و استعلام قیمت پروژه مشابه
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

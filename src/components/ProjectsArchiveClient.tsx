"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpLeft,
  Building2,
  MapPin,
  Maximize2,
  X,
  ZoomIn,
} from "lucide-react";
import { PortfolioProjectDTO } from "@/lib/types";

interface ProjectsArchiveClientProps {
  projects: PortfolioProjectDTO[];
}

export const ProjectsArchiveClient: React.FC<ProjectsArchiveClientProps> = ({
  projects,
}) => {
  const [filter, setFilter] = useState<"all" | "iran" | "international">("all");
  const [lightbox, setLightbox] = useState<PortfolioProjectDTO | null>(null);

  const filtered = projects.filter((p) =>
    filter === "all" ? true : p.locationScope === filter
  );

  return (
    <div className="space-y-8">
      {/* نوار فیلتر */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {[
          { key: "all", label: `همه پروژه‌ها (${projects.length})` },
          {
            key: "iran",
            label: `نمایشگاه‌های داخل ایران (${
              projects.filter((p) => p.locationScope === "iran").length
            })`,
          },
          {
            key: "international",
            label: `نمایشگاه‌های خارج از ایران (${
              projects.filter((p) => p.locationScope === "international").length
            })`,
          },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key as "all" | "iran" | "international")}
            className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all border ${
              filter === tab.key
                ? "bg-[#0b0b0e] text-[#ffc808] border-[#0b0b0e] shadow-md"
                : "glass-box border-zinc-400 text-zinc-900 hover:border-zinc-950"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* شبکه کارت‌های نمونه کار */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="group glass-box rounded-2xl p-3 flex flex-col justify-between border border-zinc-400/60 hover:border-zinc-950 transition-all"
          >
            <div
              role="button"
              tabIndex={0}
              onClick={() => setLightbox(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setLightbox(project);
                }
              }}
              className="relative aspect-video rounded-2xl overflow-hidden bg-[#121218] cursor-zoom-in"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.featuredImage}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none" />

              <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-2xl bg-[#0b0b0e] border border-[#ffc808]/40 text-[#ffc808] text-[11px] font-bold">
                {project.boothType}
              </span>

              <span className="absolute top-2.5 left-2.5 w-8 h-8 rounded-2xl bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center">
                <ZoomIn className="w-4 h-4" />
              </span>

              <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-xl bg-[#0b0b0e] text-white text-xs font-bold flex items-center gap-1">
                <Maximize2 className="w-3 h-3 text-[#ffc808]" />
                <span>{project.boothArea}</span>
              </span>
            </div>

            <Link
              href={`/projects/${project.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block pt-4 px-1.5 pb-1 text-right group/link"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-block px-2 py-0.5 rounded-xl bg-[#0b0b0e] text-[#ffc808] font-bold truncate max-w-[60%]">
                  {project.exhibitionName}
                </span>
                <span className="inline-flex items-center gap-1 text-zinc-700 font-semibold shrink-0">
                  <MapPin className="w-3 h-3 text-zinc-950" />
                  {project.city}
                </span>
              </div>

              <h2 className="mt-2 text-base font-black text-zinc-950 group-hover/link:text-zinc-700 transition-colors leading-snug">
                {project.title}
              </h2>

              <p className="mt-2 text-xs text-zinc-800 font-light leading-6 line-clamp-2">
                {project.description}
              </p>

              <div className="mt-3 pt-3 border-t border-zinc-400/50 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs text-zinc-800 font-semibold truncate">
                  <Building2 className="w-3.5 h-3.5 text-zinc-950 shrink-0" />
                  <span className="truncate">{project.clientBrand}</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-xl bg-[#0b0b0e] text-xs font-extrabold text-[#ffc808] shrink-0">
                  <span>صفحه پروژه</span>
                  <ArrowUpLeft className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>

      {/* لایت‌باکس زوم تصویر */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[90] bg-black/85 backdrop-blur-xl p-4 sm:p-8 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-[#e6e6e8] border-2 border-[#0b0b0e] rounded-2xl overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="absolute top-4 left-4 z-20 w-10 h-10 rounded-2xl bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="bg-[#09090d] max-h-[75vh] flex items-center justify-center overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={lightbox.featuredImage}
                  alt={lightbox.title}
                  className="w-full max-h-[75vh] object-contain"
                />
              </div>
              <div className="p-4 sm:p-5 bg-[#e6e6e8] border-t border-zinc-400/50 flex flex-wrap items-center justify-between gap-3">
                <div className="text-right">
                  <div className="text-sm sm:text-base font-black text-zinc-950">
                    {lightbox.title}
                  </div>
                  <div className="text-xs text-zinc-700 mt-0.5">
                    {lightbox.clientBrand} — {lightbox.exhibitionName}
                  </div>
                </div>
                <Link
                  href={`/projects/${lightbox.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setLightbox(null)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[#0b0b0e] text-[#ffc808] font-black text-xs"
                >
                  <span>مشاهده کامل پروژه</span>
                  <ArrowUpLeft className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

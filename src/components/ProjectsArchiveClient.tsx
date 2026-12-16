"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Maximize2,
  MapPin,
  Building2,
  ArrowUpLeft,
  ZoomIn,
  X,
  CheckCircle2,
} from "lucide-react";
import { PortfolioProjectDTO } from "@/lib/types";

interface ProjectsArchiveClientProps {
  projects: PortfolioProjectDTO[];
}

export const ProjectsArchiveClient: React.FC<ProjectsArchiveClientProps> = ({ projects }) => {
  const [filter, setFilter] = useState<"all" | "iran" | "international">("all");
  const [lightboxImg, setLightboxImg] = useState<{ src: string; title: string } | null>(null);

  const visible =
    filter === "all"
      ? projects
      : projects.filter((p) => p.locationScope === filter);

  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
        {(
          [
            { id: "all", label: `همه پروژه‌ها (${projects.length})` },
            {
              id: "iran",
              label: `داخل ایران (${projects.filter((p) => p.locationScope === "iran").length})`,
            },
            {
              id: "international",
              label: `خارج از ایران (${projects.filter((p) => p.locationScope === "international").length})`,
            },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-all ${
              filter === tab.id
                ? "bg-[#ffc808] text-[#0b0b0e] shadow-gold"
                : "glass-pill-dark text-zinc-300 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((project) => (
          <article
            key={project.id}
            className="group glass-box rounded-3xl p-3.5 flex flex-col justify-between hover:border-[#ffc808]/50 transition-all"
          >
            <div>
              <div
                onClick={() =>
                  setLightboxImg({ src: project.featuredImage, title: project.title })
                }
                className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-[#121218] cursor-zoom-in"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.featuredImage}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/75 border border-[#ffc808]/45 text-[#ffc808] text-[11px] font-extrabold">
                  {project.boothType}
                </span>

                <span className="absolute top-3 left-3 w-9 h-9 rounded-xl bg-black/75 border border-white/20 text-white group-hover:bg-[#ffc808] group-hover:text-[#0b0b0e] flex items-center justify-center transition-colors">
                  <ZoomIn className="w-4 h-4" />
                </span>

                <span className="absolute bottom-3 right-3 px-3 py-1 rounded-xl bg-black/75 border border-white/15 text-white text-xs font-bold flex items-center gap-1.5">
                  <Maximize2 className="w-3.5 h-3.5 text-[#ffc808]" />
                  <span>{project.boothArea}</span>
                </span>
              </div>

              <Link
                href={`/projects/${project.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3.5 space-y-2.5 text-right group/link"
              >
                <div className="text-xs font-bold text-[#ffc808]">
                  {project.exhibitionName}
                </div>
                <h2 className="text-base sm:text-lg font-black text-white group-hover/link:text-[#ffc808] transition-colors">
                  {project.title}
                </h2>
                <div className="pt-2 border-t border-white/10 space-y-1.5 text-xs text-zinc-300">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-zinc-400 inline-flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-[#ffc808]" />
                      برند کارفرما:
                    </span>
                    <span className="font-bold text-white">{project.clientBrand}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-zinc-400 inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#ffc808]" />
                      موقعیت و شهر:
                    </span>
                    <span className="font-bold text-white">
                      {project.locationScope === "international" ? "خارج از ایران" : "ایران"} ·{" "}
                      {project.city}
                    </span>
                  </div>
                </div>
              </Link>
            </div>

            <div className="px-3.5 pb-2 pt-2 border-t border-white/10 flex items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1">
                {project.servicesProvided.slice(0, 2).map((srv) => (
                  <span
                    key={srv}
                    className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-lg bg-white/[0.05] text-zinc-300"
                  >
                    <CheckCircle2 className="w-3 h-3 text-[#ffc808]" />
                    {srv}
                  </span>
                ))}
              </div>
              <Link
                href={`/projects/${project.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-[#ffc808] text-[#0b0b0e] flex items-center justify-center shrink-0 hover:scale-105 transition-transform"
                title="مشاهده جزئیات کامل در تب جدید"
              >
                <ArrowUpLeft className="w-4 h-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            className="fixed inset-0 z-[90] bg-black/90 backdrop-blur-xl p-4 flex items-center justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full glass-box-gold rounded-3xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setLightboxImg(null)}
                className="absolute top-4 left-4 z-10 w-10 h-10 rounded-full bg-black/80 text-white hover:bg-[#ffc808] hover:text-[#0b0b0e] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightboxImg.src}
                alt={lightboxImg.title}
                className="w-full max-h-[82vh] object-contain bg-[#08080c]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

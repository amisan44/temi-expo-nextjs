"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";

interface ProjectDetailGalleryProps {
  title: string;
  featuredImage: string;
  galleryImages: string[];
}

export const ProjectDetailGalleryClient: React.FC<ProjectDetailGalleryProps> = ({
  title,
  featuredImage,
  galleryImages,
}) => {
  const allImages = Array.from(
    new Set([featuredImage, ...(galleryImages || [])].filter(Boolean))
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  const currentSrc = allImages[activeIndex] || featuredImage;

  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % allImages.length);
  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + allImages.length) % allImages.length);

  return (
    <div className="space-y-4">
      {/* تصویر اصلی بزرگ با قابلیت کلیک برای زوم */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => setZoomOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setZoomOpen(true);
          }
        }}
        className="group relative aspect-video max-h-[540px] w-full rounded-2xl overflow-hidden bg-[#0e0e14] border-2 border-[#0b0b0e]/30 cursor-zoom-in shadow-2xl"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={currentSrc}
          alt={`${title} - تصویر ${activeIndex + 1}`}
          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />

        <div className="absolute bottom-4 left-4 px-3.5 py-2 rounded-2xl bg-[#0b0b0e] border border-[#ffc808]/40 text-xs font-bold text-[#ffc808] flex items-center gap-2">
          <ZoomIn className="w-4 h-4" />
          <span>کلیک برای بزرگ‌نمایی تمام‌صفحه</span>
        </div>

        {allImages.length > 1 && (
          <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-2xl bg-[#0b0b0e] text-xs font-bold text-white">
            تصویر {activeIndex + 1} از {allImages.length}
          </div>
        )}
      </div>

      {/* نوار بندانگشتی گالری */}
      {allImages.length > 1 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {allImages.map((imgUrl, idx) => (
            <button
              key={`${imgUrl}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative aspect-video rounded-2xl overflow-hidden border-2 transition-all ${
                idx === activeIndex
                  ? "border-[#0b0b0e] ring-2 ring-[#ffc808] scale-[1.02]"
                  : "border-zinc-400 opacity-75 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgUrl}
                alt={`${title} نمای ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* لایت‌باکس زوم گالری */}
      <AnimatePresence>
        {zoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
            className="fixed inset-0 z-[95] bg-black/92 backdrop-blur-xl p-4 sm:p-8 flex items-center justify-center"
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              className="absolute top-5 left-5 z-20 w-11 h-11 rounded-2xl bg-[#0b0b0e] border border-[#ffc808]/40 text-[#ffc808] flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>

            {allImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  className="absolute right-4 sm:right-8 z-20 w-11 h-11 rounded-2xl bg-[#0b0b0e] border border-[#ffc808]/40 text-[#ffc808] flex items-center justify-center"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  className="absolute left-4 sm:left-8 z-20 w-11 h-11 rounded-2xl bg-[#0b0b0e] border border-[#ffc808]/40 text-[#ffc808] flex items-center justify-center"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              </>
            )}

            <motion.img
              key={currentSrc}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              src={currentSrc}
              alt={title}
              className="max-h-[86vh] max-w-[92vw] object-contain rounded-2xl shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

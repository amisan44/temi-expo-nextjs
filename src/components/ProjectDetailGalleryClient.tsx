"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ZoomIn, X } from "lucide-react";

interface ProjectDetailGalleryClientProps {
  featuredImage: string;
  galleryImages: string[];
  title: string;
}

export const ProjectDetailGalleryClient: React.FC<ProjectDetailGalleryClientProps> = ({
  featuredImage,
  galleryImages,
  title,
}) => {
  const allImages = [featuredImage, ...galleryImages.filter((g) => g && g !== featuredImage)];
  const [activeImg, setActiveImg] = useState(featuredImage);
  const [zoomedImg, setZoomedImg] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <div
        onClick={() => setZoomedImg(activeImg)}
        className="group relative aspect-[16/10] w-full rounded-3xl overflow-hidden glass-box-gold cursor-zoom-in bg-[#0e0e14]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={activeImg}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
        />
        <span className="absolute top-4 left-4 px-3.5 py-2 rounded-xl bg-black/75 border border-white/20 text-white group-hover:bg-[#ffc808] group-hover:text-[#0b0b0e] text-xs font-bold inline-flex items-center gap-1.5 transition-colors">
          <ZoomIn className="w-4 h-4" />
          <span>کلیک برای بزرگ‌نمایی تصویر</span>
        </span>
      </div>

      {allImages.length > 1 && (
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
          {allImages.map((img, idx) => (
            <button
              key={`${img}-${idx}`}
              type="button"
              onClick={() => setActiveImg(img)}
              className={`relative aspect-video rounded-xl overflow-hidden border-2 transition-all ${
                activeImg === img
                  ? "border-[#ffc808] scale-[1.02]"
                  : "border-white/10 opacity-70 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt={`${title} ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      <AnimatePresence>
        {zoomedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedImg(null)}
            className="fixed inset-0 z-[95] bg-black/92 backdrop-blur-xl p-4 sm:p-8 flex items-center justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl w-full rounded-3xl overflow-hidden glass-box-gold"
            >
              <button
                type="button"
                onClick={() => setZoomedImg(null)}
                className="absolute top-4 left-4 z-10 w-10 h-10 rounded-full bg-black/80 text-white hover:bg-[#ffc808] hover:text-[#0b0b0e] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={zoomedImg}
                alt={title}
                className="w-full max-h-[85vh] object-contain bg-[#070709]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

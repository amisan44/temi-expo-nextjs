"use client";

import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  ShieldCheck,
  Wrench,
  ArrowLeft,
  Layers,
} from 'lucide-react';
import { BoothHeroStage } from './BoothHeroStage';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 overflow-hidden bg-[#070709] bg-dark-grid"
    >
      {/* Ambient Gold & Charcoal Glows on Black */}
      <motion.div
        animate={{ opacity: [0.16, 0.28, 0.16], scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-28 right-0 w-[340px] sm:w-[580px] h-[340px] sm:h-[580px] rounded-full bg-[#ffc808]/20 blur-[130px]"
      />
      <div className="pointer-events-none absolute bottom-0 left-0 w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] rounded-full bg-[#404041]/30 blur-[130px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* ستون سمت راست: متن‌ها، نشان‌های اعتماد و دکمه‌های تمی اکسپو */}
          <div className="lg:col-span-5 xl:col-span-6 text-right">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 glass-pill-dark px-4 py-2 rounded-full mb-5"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ffc808] opacity-85" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#ffc808]" />
              </span>
              <span className="text-xs sm:text-sm font-extrabold text-[#ffc808]">
                طراحی، ساخت و اجرای غرفه‌های نمایشگاهی
              </span>
            </motion.div>

            {/* Main H1 */}
            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.07 }}
              className="text-3xl sm:text-5xl xl:text-[50px] font-black text-white leading-[1.32] sm:leading-[1.24]"
            >
              طراحی و ساخت غرفه نمایشگاهی با{' '}
              <span className="text-[#ffc808]">تمی اکسپو</span>
            </motion.h1>

            {/* 3 Core Paragraphs (Exact Content) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14 }}
              className="mt-5 space-y-4 text-sm sm:text-[15.5px] text-zinc-300 font-light leading-8"
            >
              <p>
                حضور در نمایشگاه فرصتی ارزشمند برای معرفی برند، نمایش توانمندی‌ها و ایجاد ارتباط با مشتریان و شرکای
                تجاری است. <strong className="text-white font-bold">تمی اکسپو</strong> با{' '}
                <strong className="text-[#ffc808] font-bold">۱۵ سال تجربه در صنعت غرفه‌سازی</strong>، طراحی و اجرای
                غرفه‌های نمایشگاهی را از مرحله ایده‌پردازی و طراحی سه‌بعدی تا ساخت، نصب و جمع‌آوری بر عهده می‌گیرد.
              </p>
              <p>
                ما با تکیه بر تیم طراحی و مهندسی، <strong className="text-white font-semibold">کارگاه ساخت اختصاصی</strong>{' '}
                و <strong className="text-white font-semibold">اجرای مستقیم پروژه‌ها</strong>، غرفه‌هایی متناسب با هویت
                برند، اهداف تجاری و بودجه شما طراحی و اجرا می‌کنیم.
              </p>
              <p className="text-zinc-200 font-normal">
                از غرفه‌های اختصاصی و مدرن در نمایشگاه‌های تهران تا پروژه‌های نمایشگاهی در سراسر ایران و خارج از کشور،
                تمی اکسپو همراه شماست.
              </p>
            </motion.div>

            {/* 3 Trust Badges (Glass Boxes) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3"
            >
              <div className="glass-box rounded-2xl p-3.5 flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#ffc808]/15 border border-[#ffc808]/40 text-[#ffc808] flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-[13px] font-extrabold text-white">۱۵ سال تجربه</span>
              </div>

              <div className="glass-box rounded-2xl p-3.5 flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#ffc808]/15 border border-[#ffc808]/40 text-[#ffc808] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-[13px] font-extrabold text-white">
                  دارای گرید غرفه‌سازی تهران
                </span>
              </div>

              <div className="glass-box rounded-2xl p-3.5 flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#ffc808]/15 border border-[#ffc808]/40 text-[#ffc808] flex items-center justify-center shrink-0">
                  <Wrench className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-[13px] font-extrabold text-white">
                  اجرای مستقیم و بدون واسطه
                </span>
              </div>
            </motion.div>

            {/* Exact 2 Call-to-Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <a
                href="#contact"
                className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-[#ffc808] hover:bg-[#ffd235] text-[#0b0b0e] font-black text-sm sm:text-base shadow-gold transition-all overflow-hidden"
              >
                <span className="glass-sweep pointer-events-none absolute inset-y-0 w-16 bg-white/60 blur-sm" />
                <span>دریافت مشاوره و استعلام قیمت</span>
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl glass-box hover:border-[#ffc808]/50 text-white font-bold text-sm sm:text-base transition-all"
              >
                <Layers className="w-4 h-4 text-[#ffc808]" />
                <span>مشاهده نمونه پروژه‌ها</span>
              </a>
            </motion.div>
          </div>

          {/* ستون سمت چپ: صحنه سه‌بعدی WebGL/Three.js جدید شما (ecowat-booth.glb + تیزر مونتاژ + ۱۸ رندر) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14 }}
            className="lg:col-span-7 xl:col-span-6"
          >
            <BoothHeroStage />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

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
      className="relative w-full pt-24 sm:pt-32 pb-16 sm:pb-24 overflow-hidden bg-[#c5c5c5] bg-dark-grid"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* ستون سمت راست: متن‌ها، نشان‌های اعتماد و دکمه‌های تمی اکسپو */}
          <div className="lg:col-span-5 xl:col-span-5 text-right">
            {/* Eyebrow (زرد روی پس‌زمینه مشکی با rounded-2xl) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 bg-[#0b0b0e] px-4 py-2 rounded-2xl mb-5 shadow-md"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-sm bg-[#ffc808] opacity-85" />
                <span className="relative inline-flex rounded-sm h-2.5 w-2.5 bg-[#ffc808]" />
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
              className="text-2xl sm:text-4xl xl:text-[48px] font-black text-zinc-950 leading-[1.38] sm:leading-[1.3]"
            >
              طراحی و ساخت غرفه نمایشگاهی با{' '}
              <span className="inline-block bg-[#0b0b0e] text-[#ffc808] px-3.5 py-0.5 rounded-2xl shadow-sm">
                تمی اکسپو
              </span>
            </motion.h1>

            {/* 3 Core Paragraphs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14 }}
              className="mt-5 space-y-4 text-sm sm:text-[15.5px] text-zinc-900 font-light leading-8"
            >
              <p>
                حضور در نمایشگاه فرصتی ارزشمند برای معرفی برند، نمایش توانمندی‌ها و ایجاد ارتباط با مشتریان و شرکای
                تجاری است. <strong className="text-zinc-950 font-bold">تمی اکسپو</strong> با{' '}
                <strong className="inline-block bg-[#0b0b0e] text-[#ffc808] px-2 py-0.5 rounded-xl font-extrabold text-xs sm:text-sm">
                  ۱۵ سال تجربه در صنعت غرفه‌سازی
                </strong>
                ، طراحی و اجرای غرفه‌های نمایشگاهی را از مرحله ایده‌پردازی و طراحی سه‌بعدی تا ساخت، نصب و جمع‌آوری بر عهده می‌گیرد.
              </p>
              <p>
                ما با تکیه بر تیم طراحی و مهندسی، <strong className="text-zinc-950 font-semibold">کارگاه ساخت اختصاصی</strong>{' '}
                و <strong className="text-zinc-950 font-semibold">اجرای مستقیم پروژه‌ها</strong>، غرفه‌هایی متناسب با هویت
                برند، اهداف تجاری و بودجه شما طراحی و اجرا می‌کنیم.
              </p>
              <p className="text-zinc-950 font-normal">
                از غرفه‌های اختصاصی و مدرن در نمایشگاه‌های تهران تا پروژه‌های نمایشگاهی در سراسر ایران و خارج از کشور،
                تمی اکسپو همراه شماست.
              </p>
            </motion.div>

            {/* 3 Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3"
            >
              <div className="glass-box rounded-2xl p-3.5 flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-[13px] font-extrabold text-zinc-950">۱۵ سال تجربه</span>
              </div>

              <div className="glass-box rounded-2xl p-3.5 flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-[13px] font-extrabold text-zinc-950">
                  دارای گرید غرفه‌سازی تهران
                </span>
              </div>

              <div className="glass-box rounded-2xl p-3.5 flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center shrink-0">
                  <Wrench className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-[13px] font-extrabold text-zinc-950">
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
                className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-[#0b0b0e] hover:bg-zinc-800 text-[#ffc808] font-black text-sm sm:text-base shadow-lg transition-all overflow-hidden"
              >
                <span className="glass-sweep pointer-events-none absolute inset-y-0 w-16 bg-white/20 blur-sm" />
                <span>دریافت مشاوره و استعلام قیمت</span>
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl glass-box hover:border-zinc-950 text-zinc-950 font-bold text-sm sm:text-base transition-all"
              >
                <span className="w-6 h-6 rounded-xl bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center">
                  <Layers className="w-3.5 h-3.5" />
                </span>
                <span>مشاهده نمونه پروژه‌ها</span>
              </a>
            </motion.div>
          </div>

          {/* ستون سمت چپ: صحنه سه‌بعدی WebGL/Three.js فول‌واید */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14 }}
            className="lg:col-span-7 xl:col-span-7 w-full"
          >
            <BoothHeroStage />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

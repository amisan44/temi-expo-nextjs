"use client";

import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  ShieldCheck,
  Factory,
  Workflow,
  Palette,
  ClipboardCheck,
  Calculator,
  Clock,
  ArrowLeft,
} from 'lucide-react';
import { WHY_TEMI_ITEMS, COLLABORATION_STEPS } from '../data/mockWordpressData';

const whyIcons = [
  Award,
  ShieldCheck,
  Factory,
  Workflow,
  Palette,
  ClipboardCheck,
  Calculator,
  Clock,
];

/** چیدمان Bento Grid نامتقارن برای ۸ کارت در دسکتاپ (۱۲ ستونی، جمع هر ردیف = ۱۲) */
const bentoSpanClasses: string[] = [
  // Row 1: 5 + 7 = 12
  'lg:col-span-5',
  'lg:col-span-7',
  // Row 2: 4 + 4 + 4 = 12
  'lg:col-span-4',
  'lg:col-span-4',
  'lg:col-span-4',
  // Row 3: 6 + 3 + 3 = 12
  'lg:col-span-6',
  'lg:col-span-3',
  'lg:col-span-3',
];

export const WhyTemiAndProcessSection: React.FC = () => {
  return (
    <>
      {/* =====================================================================
          بخش چهارم: چرا تمی اکسپو؟ — به صورت Bento Grid شیشه‌ای مدرن
      ===================================================================== */}
      <section
        id="why-temi"
        aria-labelledby="why-temi-heading"
        className="relative py-20 sm:py-28 bg-[#0a0a0e] border-t border-white/[0.07] overflow-hidden"
      >
        <div className="pointer-events-none absolute -top-24 left-1/4 w-[480px] h-[480px] rounded-full bg-[#ffc808]/[0.08] blur-[140px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Intro */}
          <div className="max-w-4xl mx-auto text-center mb-14">
            <span className="inline-block text-xs font-extrabold px-3.5 py-1.5 rounded-full bg-[#ffc808]/15 text-[#ffc808] border border-[#ffc808]/35 mb-4">
              مزیت‌های رقابتی و زیرساخت اجرایی
            </span>
            <h2
              id="why-temi-heading"
              className="text-2xl sm:text-4xl font-black text-white leading-snug"
            >
              چرا طراحی و ساخت غرفه خود را به <span className="text-[#ffc808]">تمی اکسپو</span> بسپارید؟
            </h2>
            <div className="mt-5 space-y-3 text-sm sm:text-[15.5px] text-zinc-300 font-light leading-8">
              <p>
                انتخاب شرکت غرفه‌ساز، تصمیمی تأثیرگذار در کیفیت حضور شما در نمایشگاه است. هماهنگی میان طراحی، ساخت،
                مدیریت هزینه و زمان‌بندی اجرا اهمیت زیادی دارد؛ به‌خصوص زمانی که فرصت آماده‌سازی محدود است و غرفه باید
                در زمان مشخص برای افتتاح نمایشگاه آماده باشد.
              </p>
              <p className="text-zinc-200 font-normal">
                <strong className="text-white font-bold">تمی اکسپو</strong> با تکیه بر تجربه اجرایی و زیرساخت‌های
                اختصاصی، تلاش می‌کند تمام مراحل پروژه را با یک مدیریت منسجم پیش ببرد.
              </p>
            </div>
          </div>

          {/* 8-Card Asymmetric Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            {WHY_TEMI_ITEMS.map((item, idx) => {
              const Icon = whyIcons[idx] || Award;
              const isGoldFeatured = idx === 0 || idx === 1 || idx === 5;
              const spanCls = bentoSpanClasses[idx] || 'lg:col-span-4';

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.45, delay: idx * 0.045 }}
                  whileHover={{ y: -4 }}
                  className={`${spanCls} ${
                    isGoldFeatured ? 'glass-box-gold' : 'glass-box'
                  } rounded-[28px] p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden group`}
                >
                  {/* وکتور دکوراتیو ظریف پس‌زمینه برای کارت‌های عریض بنتو */}
                  {idx === 0 && (
                    <span className="pointer-events-none select-none absolute -bottom-5 -left-2 text-[92px] font-black text-[#ffc808]/[0.07] leading-none">
                      15+
                    </span>
                  )}
                  {idx === 1 && (
                    <svg
                      viewBox="0 0 180 90"
                      className="pointer-events-none absolute bottom-2 left-3 w-36 h-18 opacity-20 hidden sm:block"
                      fill="none"
                    >
                      <circle cx="135" cy="45" r="34" stroke="#ffc808" strokeWidth="1.5" strokeDasharray="4 4" />
                      <path d="M122 45 L132 54 L150 35" stroke="#ffc808" strokeWidth="2.5" />
                    </svg>
                  )}
                  {idx === 5 && (
                    <svg
                      viewBox="0 0 220 44"
                      className="pointer-events-none absolute bottom-3 left-4 w-44 h-9 opacity-25 hidden sm:block"
                      fill="none"
                    >
                      <line x1="10" y1="22" x2="210" y2="22" stroke="#ffc808" strokeWidth="1.5" strokeDasharray="4 4" />
                      {[20, 75, 130, 195].map((cx) => (
                        <circle key={cx} cx={cx} cy="22" r="4.5" fill="#ffc808" />
                      ))}
                    </svg>
                  )}

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#ffc808]/15 border border-[#ffc808]/40 text-[#ffc808] flex items-center justify-center group-hover:bg-[#ffc808] group-hover:text-[#0b0b0e] transition-colors">
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                      <span className="text-2xl font-black text-white/15 group-hover:text-[#ffc808]/80 transition-colors">
                        {item.num}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-300 font-light leading-7">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          بخش پنجم: مراحل همکاری با تمی اکسپو (۶ مرحله)
      ===================================================================== */}
      <section
        id="process"
        aria-labelledby="process-heading"
        className="relative py-20 sm:py-28 bg-[#070709] bg-dark-grid border-t border-white/[0.07]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="inline-block text-xs font-extrabold px-3.5 py-1.5 rounded-full glass-pill-dark text-[#ffc808] mb-4">
              نقشه راه شفاف همکاری
            </span>
            <h2
              id="process-heading"
              className="text-2xl sm:text-4xl font-black text-white leading-snug"
            >
              مراحل طراحی و ساخت غرفه نمایشگاهی از ابتدا تا تحویل
            </h2>
            <p className="mt-4 text-sm sm:text-[15.5px] text-zinc-300 font-light leading-8">
              برای اجرای موفق یک غرفه نمایشگاهی، لازم است تمام مراحل از ابتدا با برنامه‌ریزی مشخص پیش بروند. در{' '}
              <strong className="text-white font-bold">تمی اکسپو</strong>، فرآیند همکاری به‌گونه‌ای تنظیم شده است که
              کارفرما در هر مرحله از وضعیت پروژه و جزئیات اجرایی اطلاع داشته باشد.
            </p>
          </div>

          {/* خط ارتباطی متحرک بین مراحل */}
          <div className="hidden lg:block mb-6 px-12">
            <svg viewBox="0 0 1000 28" className="w-full h-7" fill="none">
              <line
                x1="30"
                y1="14"
                x2="970"
                y2="14"
                stroke="#ffffff"
                strokeOpacity="0.14"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <motion.line
                x1="970"
                y1="14"
                x2="30"
                y2="14"
                stroke="#ffc808"
                strokeWidth="3"
                pathLength={1}
                strokeDasharray="1"
                initial={{ strokeDashoffset: 1 }}
                whileInView={{ strokeDashoffset: 0 }}
                viewport={{ once: false, margin: '-60px' }}
                transition={{ duration: 2.2, ease: 'easeInOut' }}
              />
              {[950, 770, 590, 410, 230, 50].map((cx, i) => (
                <circle
                  key={i}
                  cx={cx}
                  cy="14"
                  r="5.5"
                  fill="#070709"
                  stroke="#ffc808"
                  strokeWidth="2.5"
                />
              ))}
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COLLABORATION_STEPS.map((st, idx) => (
              <motion.div
                key={st.step}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-box rounded-3xl p-6 sm:p-7 relative group"
              >
                <div className="flex items-center gap-3.5 mb-4">
                  <span className="w-10 h-10 rounded-2xl bg-[#ffc808] text-[#0b0b0e] font-black text-base flex items-center justify-center shadow-gold shrink-0">
                    {st.numFa}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                    {st.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 font-light leading-7">
                  {st.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-[#ffc808] hover:bg-[#ffd235] text-[#0b0b0e] font-black text-sm sm:text-base shadow-gold transition-all"
            >
              <span>برای شروع پروژه خود مشاوره بگیرید</span>
              <ArrowLeft className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

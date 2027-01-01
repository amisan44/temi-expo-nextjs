"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  X,
  Pause,
  Play,
  Quote,
  Calendar,
  Building2,
  UserCheck,
} from 'lucide-react';
import { CLIENT_TESTIMONIALS, TestimonialCertificate } from '../data/mockWordpressData';

export const TestimonialsCardStackSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [zoomedCert, setZoomedCert] = useState<TestimonialCertificate | null>(null);

  const total = CLIENT_TESTIMONIALS.length;

  useEffect(() => {
    if (isPaused || zoomedCert) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isPaused, zoomedCert, total]);

  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

  // محاسبه ترتیب کارت‌ها در پشته (Card Stack): کارت اول در جلو + ۳ کارت پشت سرش با عمق و شفافیت
  const visibleStack = [0, 1, 2, 3].map((offset) => {
    const idx = (activeIndex + offset) % total;
    return { item: CLIENT_TESTIMONIALS[idx], offset, realIndex: idx };
  });

  const activeCert = CLIENT_TESTIMONIALS[activeIndex];

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative py-20 sm:py-28 bg-white border-t border-zinc-200 overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* سرتیتر بخش رضایت‌نامه‌ها */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold px-4 py-1.5 rounded-full bg-[#0b0b0e] text-[#ffc808] mb-4 shadow-sm">
            <Award className="w-3.5 h-3.5" />
            <span>گواهی‌های حسن انجام کار · ترسیم گران معماری یکتا</span>
          </span>
          <h2
            id="testimonials-heading"
            className="text-2xl sm:text-4xl font-black text-zinc-950 leading-snug text-center"
          >
            رضایت‌نامه‌های رسمی مشتریان تمی اکسپو
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-700 font-light leading-8 !text-center [text-align-last:center]">
            اعتماد برندهای معتبر صنعتی، دانش‌بنیان و بازرگانی کشور به کیفیت ساخت، دقت اجرایی و تحویل به‌موقع غرفه‌های
            نمایشگاهی در <strong className="text-zinc-950 font-bold">تمی اکسپو</strong>.
          </p>
        </div>

        {/* چیدمان پشته کارت (Card Stack) در مرکز */}
        <div
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* ارتفاع نگهدارنده پشته کارت‌ها */}
          <div className="relative min-h-[600px] sm:min-h-[470px] pt-8 pb-4">
            {visibleStack
              .slice()
              .reverse()
              .map(({ item, offset, realIndex }) => {
                const isFront = offset === 0;
                const scale = 1 - offset * 0.045;
                const translateY = -offset * 18;
                const opacity = isFront ? 1 : Math.max(0.28, 0.78 - offset * 0.2);

                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 36, scale: 0.94 }}
                    animate={{
                      opacity,
                      y: translateY,
                      scale,
                      zIndex: 30 - offset,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 260,
                      damping: 26,
                    }}
                    onClick={() => {
                      if (!isFront) setActiveIndex(realIndex);
                    }}
                    className={`${
                      isFront ? 'relative' : 'absolute inset-x-0 top-8 cursor-pointer select-none pointer-events-auto'
                    } rounded-[30px] p-5 sm:p-8 transition-colors ${
                      isFront
                        ? 'glass-box-gold shadow-[0_26px_70px_rgba(11,11,14,0.16)]'
                        : 'glass-box border-zinc-200'
                    }`}
                    aria-hidden={!isFront}
                  >
                    {/* نوار پیشرفت چرخش خودکار روی کارت جلویی (زرد روی بستر مشکی) */}
                    {isFront && (
                      <div className="absolute top-0 inset-x-8 h-[4px] rounded-full bg-[#0b0b0e] overflow-hidden">
                        <motion.div
                          key={`${activeIndex}-${isPaused}`}
                          initial={{ width: '0%' }}
                          animate={{ width: isPaused || zoomedCert ? '0%' : '100%' }}
                          transition={{
                            duration: isPaused || zoomedCert ? 0.2 : 4.8,
                            ease: 'linear',
                          }}
                          className="h-full bg-[#ffc808]"
                        />
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
                      {/* ستون تصویر سربرگ رسمی رضایت‌نامه */}
                      <div className="md:col-span-5">
                        <div
                          onClick={(e) => {
                            if (!isFront) return;
                            e.stopPropagation();
                            setZoomedCert(item);
                          }}
                          className="group relative aspect-[3/4] max-h-[360px] mx-auto rounded-2xl overflow-hidden bg-zinc-50 border-2 border-zinc-300 shadow-xl cursor-zoom-in"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.imageSrc}
                            alt={`تصویر رضایت‌نامه رسمی ${item.companyName} از شرکت غرفه‌سازی تمی اکسپو`}
                            className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                            loading="lazy"
                          />
                          {isFront && (
                            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between px-3 py-2 rounded-xl bg-[#0b0b0e] text-[#ffc808] text-[11px] font-bold shadow-lg transition-transform group-hover:scale-[1.02]">
                              <span>بزرگ‌نمایی اصل رضایت‌نامه</span>
                              <ZoomIn className="w-4 h-4" />
                            </div>
                          )}
                        </div>
                      </div>

                      {/* ستون جزئیات و متن گواهی رضایت مشتری */}
                      <div className="md:col-span-7 text-right flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <span className="inline-flex items-center gap-1.5 text-xs font-black px-3 py-1 rounded-full bg-[#0b0b0e] text-[#ffc808]">
                              {item.brandTitle}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-600">
                              <span className="w-5 h-5 rounded-md bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center">
                                <Calendar className="w-3 h-3" />
                              </span>
                              <span>تاریخ گواهی: {item.dateFa}</span>
                            </span>
                          </div>

                          <h3 className="text-lg sm:text-2xl font-black text-zinc-950 leading-snug">
                            {item.companyName}
                          </h3>

                          <div className="mt-3 flex flex-col gap-1.5 text-xs sm:text-sm text-zinc-700">
                            <div className="inline-flex items-center gap-2">
                              <span className="w-6 h-6 rounded-lg bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center shrink-0">
                                <Building2 className="w-3.5 h-3.5" />
                              </span>
                              <span className="font-semibold text-zinc-900">{item.exhibition}</span>
                            </div>
                            <div className="inline-flex items-center gap-2 text-zinc-600">
                              <span className="w-6 h-6 rounded-lg bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center shrink-0">
                                <UserCheck className="w-3.5 h-3.5" />
                              </span>
                              <span>{item.representative}</span>
                            </div>
                          </div>

                          <div className="mt-5 p-4 sm:p-5 rounded-2xl bg-zinc-50 border border-zinc-200 relative">
                            <span className="inline-flex w-7 h-7 rounded-lg bg-[#0b0b0e] text-[#ffc808] items-center justify-center mb-2">
                              <Quote className="w-4 h-4" />
                            </span>
                            <p className="text-xs sm:text-[14.5px] text-zinc-800 font-light leading-7">
                              «{item.quote}»
                            </p>
                          </div>
                        </div>

                        {/* شمارنده کارت فعلی در پایین باکس */}
                        <div className="mt-5 pt-4 border-t border-zinc-200 flex items-center justify-between text-xs text-zinc-600">
                          <span>
                            گواهی{' '}
                            <strong className="px-1.5 py-0.5 rounded bg-[#0b0b0e] text-[#ffc808] font-black">
                              {activeIndex + 1}
                            </strong>{' '}
                            از <strong className="text-zinc-950">{total}</strong> رضایت‌نامه ثبت‌شده
                          </span>
                          <button
                            type="button"
                            onClick={() => setZoomedCert(activeCert)}
                            className="px-3 py-1.5 rounded-xl bg-[#0b0b0e] text-[#ffc808] hover:bg-zinc-800 font-extrabold inline-flex items-center gap-1.5 transition-colors"
                          >
                            <span>مشاهده کامل سربرگ و مهر</span>
                            <ZoomIn className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
          </div>

          {/* کنترل‌های چرخش دستی، توقف خودکار و انتخاب مستقیم شرکت‌ها */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="رضایت‌نامه قبلی"
                className="w-10 h-10 rounded-xl bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center hover:bg-zinc-800 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? 'ادامه چرخش خودکار' : 'توقف چرخش خودکار'}
                className="px-3.5 h-10 rounded-xl bg-[#0b0b0e] text-[#ffc808] inline-flex items-center gap-1.5 text-xs font-bold hover:bg-zinc-800 transition-colors"
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                <span>{isPaused ? 'ادامه چرخش خودکار' : 'چرخش خودکار فعال'}</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="رضایت‌نامه بعدی"
                className="w-10 h-10 rounded-xl bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center hover:bg-zinc-800 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>

            {/* دکمه‌های انتخاب سریع هر برند */}
            <div className="flex flex-wrap items-center gap-1.5">
              {CLIENT_TESTIMONIALS.map((cert, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-extrabold transition-all border ${
                      isCurrent
                        ? 'bg-[#0b0b0e] text-[#ffc808] border-[#0b0b0e]'
                        : 'bg-zinc-100 text-zinc-700 border-zinc-200 hover:border-zinc-950'
                    }`}
                  >
                    {cert.brandTitle.split('·')[0].trim()}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* لایت‌باکس بزرگ‌نمایی اصل نامه رضایت‌مندی با وضوح کامل */}
      <AnimatePresence>
        {zoomedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedCert(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full max-h-[92vh] bg-white border-2 border-[#0b0b0e] rounded-3xl p-4 sm:p-6 flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-zinc-200">
                <div>
                  <div className="text-sm sm:text-base font-black text-zinc-950">
                    {zoomedCert.companyName}
                  </div>
                  <div className="text-xs text-zinc-600 mt-0.5">{zoomedCert.exhibition}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setZoomedCert(null)}
                  aria-label="بستن تصویر"
                  className="w-9 h-9 rounded-xl bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="overflow-auto rounded-2xl bg-zinc-50 p-2 flex items-center justify-center border border-zinc-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={zoomedCert.imageSrc}
                  alt={`اصل گواهی رضایت‌نامه ${zoomedCert.companyName}`}
                  className="max-h-[75vh] w-auto object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

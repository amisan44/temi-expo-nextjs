"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Compass, Cuboid, ShieldCheck } from 'lucide-react';
import { TEMI_SERVICES } from '../data/mockWordpressData';
import {
  AboutTemiBlueprintSvg,
  AutoCadServiceSvg,
  Rotating3dBoothServiceSvg,
  LiveHallSupportServiceSvg,
} from './ServiceMotionSvgs';

const serviceIconMap: Record<string, React.ElementType> = {
  'booth-design': Compass,
  'booth-build-exec': Cuboid,
  'booth-supervision': ShieldCheck,
};

const serviceSvgMap: Record<string, React.FC> = {
  'booth-design': AutoCadServiceSvg,
  'booth-build-exec': Rotating3dBoothServiceSvg,
  'booth-supervision': LiveHallSupportServiceSvg,
};

export const AboutAndServicesSection: React.FC = () => {
  return (
    <>
      {/* =====================================================================
          بخش دوم: معرفی تمی اکسپو
      ===================================================================== */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="relative py-20 sm:py-28 bg-[#09090c] border-t border-white/[0.07] overflow-hidden"
      >
        <div className="pointer-events-none absolute top-1/3 -right-28 w-96 h-96 rounded-full bg-[#ffc808]/10 blur-[120px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="glass-box rounded-[32px] p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 text-right">
                <span className="inline-block text-xs font-extrabold px-3.5 py-1.5 rounded-full bg-[#ffc808]/15 text-[#ffc808] border border-[#ffc808]/35 mb-4">
                  معرفی تمی اکسپو
                </span>

                <h2
                  id="about-heading"
                  className="text-2xl sm:text-4xl font-black text-white leading-snug"
                >
                  تمی اکسپو؛ همراه شما در طراحی و اجرای غرفه‌های نمایشگاهی
                </h2>

                <div className="mt-6 space-y-4 text-sm sm:text-[15.5px] text-zinc-300 font-light leading-8">
                  <p>
                    غرفه نمایشگاهی تنها یک فضای فیزیکی برای معرفی محصولات نیست؛ بلکه بخشی از <strong className="text-white font-semibold">هویت بصری برند</strong> و فرصتی
                    برای ایجاد یک تجربه متمایز در ذهن بازدیدکنندگان است. طراحی اصولی و اجرای حرفه‌ای غرفه می‌تواند به
                    دیده‌شدن بهتر برند، معرفی مؤثر محصولات و ایجاد ارتباطات تجاری ارزشمند کمک کند.
                  </p>
                  <p>
                    <strong className="text-white font-bold">تمی اکسپو</strong> با پشتوانه <strong className="text-[#ffc808] font-bold">۱۵ سال تجربه</strong> در حوزه غرفه‌سازی و برخورداری از <strong className="text-white font-semibold">گرید غرفه‌سازی نمایشگاه
                    بین‌المللی تهران</strong>، خدمات طراحی، ساخت و اجرای غرفه‌های نمایشگاهی را به‌صورت یکپارچه ارائه می‌دهد.
                  </p>
                  <p>
                    در تمی اکسپو، هر پروژه بر اساس نیازهای اختصاصی کارفرما شکل می‌گیرد. نوع فعالیت کسب‌وکار، هویت برند،
                    متراژ زمین، موقعیت غرفه در سالن، محصولات قابل ارائه، نحوه تعامل با بازدیدکنندگان و بودجه اجرایی از
                    جمله عواملی هستند که در طراحی و برنامه‌ریزی پروژه مورد توجه قرار می‌گیرند.
                  </p>
                  <p className="text-zinc-100 font-normal">
                    تیم طراحی و مهندسی در کنار کارگاه ساخت و نیروهای اجرایی اختصاصی، تمام مراحل پروژه را مدیریت می‌کند
                    تا نتیجه نهایی با طرح تأییدشده و نیازهای کارفرما هماهنگ باشد.
                  </p>
                </div>

                <div className="mt-8">
                  <a
                    href="#why-temi"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#ffc808] hover:bg-[#ffd235] text-[#0b0b0e] font-black text-sm shadow-gold transition-all"
                  >
                    <span>آشنایی بیشتر با تمی اکسپو</span>
                    <ArrowLeft className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-5"
              >
                <AboutTemiBlueprintSvg />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          بخش سوم: خدمات غرفه‌سازی (۳ باکس شیشه‌ای با SVGهای اختصاصی)
      ===================================================================== */}
      <section
        id="services"
        aria-labelledby="services-heading"
        className="relative py-20 sm:py-28 bg-[#070709] bg-dark-dots border-t border-white/[0.07]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="inline-block text-xs font-extrabold px-3.5 py-1.5 rounded-full glass-pill-dark text-[#ffc808] mb-3">
              خدمات تخصصی ما
            </span>
            <h2
              id="services-heading"
              className="text-2xl sm:text-4xl font-black text-white leading-tight"
            >
              خدمات غرفه‌سازی <span className="text-[#ffc808]">تمی اکسپو</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
            {TEMI_SERVICES.map((service, idx) => {
              const Icon = serviceIconMap[service.id] || Compass;
              const SvgDiagram = serviceSvgMap[service.id];
              const isCenter = idx === 1;
              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  whileHover={{ y: -5 }}
                  className={`${
                    isCenter ? 'glass-box-gold' : 'glass-box'
                  } rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all`}
                >
                  <div>
                    {SvgDiagram && (
                      <div className="mb-5">
                        <SvgDiagram />
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-2xl bg-[#ffc808]/15 border border-[#ffc808]/40 text-[#ffc808] flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="text-base sm:text-lg font-black text-white leading-snug">
                          {service.num}. {service.title}
                        </h3>
                      </div>
                      <span className="text-2xl font-black text-white/10 select-none">
                        0{idx + 1}
                      </span>
                    </div>

                    <p className="text-sm sm:text-[14.5px] text-zinc-300 font-light leading-8">
                      {service.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

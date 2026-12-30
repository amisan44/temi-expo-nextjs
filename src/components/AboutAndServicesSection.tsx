"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { AboutTemiBlueprintSvg } from './ServiceMotionSvgs';

export const AboutAndServicesSection: React.FC = () => {
  return (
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
                  غرفه نمایشگاهی تنها یک فضای فیزیکی برای معرفی محصولات نیست؛ بلکه بخشی از{' '}
                  <strong className="text-white font-semibold">هویت بصری برند</strong> و فرصتی
                  برای ایجاد یک تجربه متمایز در ذهن بازدیدکنندگان است. طراحی اصولی و اجرای حرفه‌ای غرفه می‌تواند به
                  دیده‌شدن بهتر برند، معرفی مؤثر محصولات و ایجاد ارتباطات تجاری ارزشمند کمک کند.
                </p>
                <p>
                  <strong className="text-white font-bold">تمی اکسپو</strong> با پشتوانه{' '}
                  <strong className="text-[#ffc808] font-bold">۱۵ سال تجربه</strong> در حوزه غرفه‌سازی و برخورداری از{' '}
                  <strong className="text-white font-semibold">
                    گرید غرفه‌سازی نمایشگاه بین‌المللی تهران
                  </strong>
                  ، خدمات طراحی، ساخت و اجرای غرفه‌های نمایشگاهی را به‌صورت یکپارچه ارائه می‌دهد.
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
  );
};

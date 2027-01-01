"use client";

import React, { useMemo, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowLeft } from "lucide-react";
import {
  DEFAULT_ABOUT_INNER_IMAGES,
  DEFAULT_ABOUT_OUTER_IMAGES,
  DEFAULT_SITE_SETTINGS,
  SiteSettingsDTO,
} from "@/lib/types";

const INNER_R = 30;
const INNER_SIZE = 6.2;
const OUTER_R = 58;
const OUTER_SIZE = 7.2;
const OPEN = 3.6;

function fillRing(list: string[] | undefined, fallback: string[], targetCount = 18): string[] {
  const source = list && list.length > 0 ? list.filter(Boolean) : fallback;
  const safe = source.length > 0 ? source : fallback;
  const out: string[] = [];
  for (let i = 0; i < targetCount; i += 1) {
    out.push(safe[i % safe.length]);
  }
  return out;
}

function Wheel({
  images,
  radius,
  size,
  offset,
  scale,
  rotate,
  counter,
}: {
  images: string[];
  radius: number;
  size: number;
  offset: number;
  scale: MotionValue<number>;
  rotate: MotionValue<number>;
  counter: MotionValue<number>;
}) {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 left-1/2 z-[4] h-0 w-0"
      style={{ scale, rotate }}
    >
      {images.map((src, i) => {
        const angle = ((i / images.length) * 360 + offset) * (Math.PI / 180);
        return (
          <motion.div
            key={`${src}-${i}`}
            className="absolute -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-2 border-[#0b0b0e] bg-white shadow-[0_14px_34px_rgba(15,23,42,0.28)]"
            style={{
              left: `${(Math.cos(angle) * radius).toFixed(2)}vmin`,
              top: `${(Math.sin(angle) * radius).toFixed(2)}vmin`,
              width: `${size}vmin`,
              height: `${size}vmin`,
              rotate: counter,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt=""
              draggable={false}
              decoding="async"
              loading="lazy"
              className="h-full w-full object-cover select-none"
            />
          </motion.div>
        );
      })}
    </motion.div>
  );
}

interface AboutAndServicesSectionProps {
  settings?: SiteSettingsDTO;
}

export const AboutAndServicesSection: React.FC<AboutAndServicesSectionProps> = ({
  settings,
}) => {
  const trackRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const backdropSrc =
    settings?.aboutBackdropUrl?.trim() || DEFAULT_SITE_SETTINGS.aboutBackdropUrl;

  const innerRing = useMemo(
    () => fillRing(settings?.aboutInnerImages, DEFAULT_ABOUT_INNER_IMAGES, 18),
    [settings?.aboutInnerImages]
  );
  const outerRing = useMemo(
    () => fillRing(settings?.aboutOuterImages, DEFAULT_ABOUT_OUTER_IMAGES, 18),
    [settings?.aboutOuterImages]
  );

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const still = useMotionValue(0.45);
  const progress = reduce ? still : scrollYProgress;

  const wheelScale = useTransform(progress, [0, 1], [0, OPEN]);
  const innerRotate = useTransform(progress, [0, 1], [-45, 24]);
  const innerCounter = useTransform(innerRotate, (v) => -v);
  const outerRotate = useTransform(progress, [0, 1], [36, -28]);
  const outerCounter = useTransform(outerRotate, (v) => -v);

  const copyScale = useTransform(progress, [0, 0.45], [0.9, 1], { clamp: true });
  const groundScale = useTransform(progress, [0, 1], [1, 1.09]);

  return (
    <section
      id="about"
      ref={trackRef}
      aria-labelledby="about-heading"
      className={`relative w-full bg-white border-t border-zinc-200 ${
        reduce ? "min-h-screen" : "h-[300vh]"
      }`}
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* پس‌زمینه عکس غرفه راهبر با لایه روشن هماهنگ با سایت سفید */}
        <motion.img
          src={backdropSrc}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover select-none"
          style={{ scale: groundScale }}
        />

        {/* لایه روشن ملایم روی عکس تا هم غرفه پس‌زمینه دیده شود و هم تم سفید حفظ شود */}
        <div aria-hidden="true" className="absolute inset-0 z-[1] bg-white/55" />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.88)_0%,rgba(255,255,255,0.45)_55%,rgba(255,255,255,0.75)_100%)]"
        />

        {/* دو چرخ دایره‌ای از تصاویر غرفه‌ها که با اسکرول بزرگ می‌شوند و خلاف جهت هم می‌چرخند */}
        <Wheel
          images={outerRing}
          radius={OUTER_R}
          size={OUTER_SIZE}
          offset={10}
          scale={wheelScale}
          rotate={outerRotate}
          counter={outerCounter}
        />
        <Wheel
          images={innerRing}
          radius={INNER_R}
          size={INNER_SIZE}
          offset={0}
          scale={wheelScale}
          rotate={innerRotate}
          counter={innerCounter}
        />

        {/* محتوای متنی کاملاً وسط‌چین با فونت مشکی خوانا روی کارت شیشه‌ای سفید */}
        <motion.div
          style={{ scale: copyScale }}
          className="relative z-10 mx-auto flex max-w-4xl flex-col items-center justify-center px-4 sm:px-8 text-center"
        >
          <div className="w-full rounded-[32px] border border-zinc-200/90 bg-white/90 px-5 py-7 sm:px-10 sm:py-10 backdrop-blur-2xl shadow-[0_28px_80px_-20px_rgba(15,23,42,0.22)]">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#0b0b0e] px-4 py-1.5 text-xs sm:text-[13px] font-extrabold text-[#ffc808] shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ffc808]" />
              معرفی تمی اکسپو
            </span>

            <h2
              id="about-heading"
              className="mt-4 text-2xl sm:text-4xl lg:text-[42px] font-black text-zinc-950 leading-[1.38] text-center"
            >
              تمی اکسپو؛ همراه شما در طراحی و اجرای{' '}
              <span className="inline-block bg-[#0b0b0e] text-[#ffc808] px-3 py-0.5 rounded-xl">
                غرفه‌های نمایشگاهی
              </span>
            </h2>

            <div className="mt-5 space-y-3.5 text-xs sm:text-[15px] text-zinc-700 font-light leading-7 sm:leading-8 text-center">
              <p className="!text-center [text-align-last:center]">
                غرفه نمایشگاهی تنها یک فضای فیزیکی برای معرفی محصولات نیست؛ بلکه بخشی از{' '}
                <strong className="text-zinc-950 font-bold">هویت بصری برند</strong> و فرصتی برای ایجاد
                یک تجربه متمایز در ذهن بازدیدکنندگان است. طراحی اصولی و اجرای حرفه‌ای غرفه می‌تواند
                به دیده‌شدن بهتر برند، معرفی مؤثر محصولات و ایجاد ارتباطات تجاری ارزشمند کمک کند.
              </p>

              <p className="!text-center [text-align-last:center]">
                <strong className="text-zinc-950 font-bold">تمی اکسپو</strong> با پشتوانه{' '}
                <strong className="inline-block bg-[#0b0b0e] text-[#ffc808] px-2 py-0.5 rounded-lg font-extrabold text-xs sm:text-sm">
                  ۱۵ سال تجربه
                </strong>{' '}
                در حوزه غرفه‌سازی و برخورداری از{' '}
                <strong className="text-zinc-950 font-semibold">
                  گرید غرفه‌سازی نمایشگاه بین‌المللی تهران
                </strong>
                ، خدمات طراحی، ساخت و اجرای غرفه‌های نمایشگاهی را به‌صورت یکپارچه ارائه می‌دهد.
              </p>

              <p className="hidden sm:block !text-center [text-align-last:center]">
                در تمی اکسپو، هر پروژه بر اساس نیازهای اختصاصی کارفرما شکل می‌گیرد؛ نوع فعالیت
                کسب‌وکار، هویت برند، متراژ زمین، موقعیت غرفه در سالن، محصولات قابل ارائه، نحوه تعامل
                با بازدیدکنندگان و بودجه اجرایی در تمام مراحل طراحی تا اجرا مدیریت می‌شوند.
              </p>

              <p className="text-zinc-900 font-normal !text-center [text-align-last:center]">
                تیم طراحی و مهندسی در کنار کارگاه ساخت و نیروهای اجرایی اختصاصی، تمام مراحل پروژه را
                مدیریت می‌کند تا نتیجه نهایی با طرح تأییدشده و نیازهای کارفرما هماهنگ باشد.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#why-temi"
                className="group inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#0b0b0e] px-7 py-3.5 text-xs sm:text-sm font-black text-[#ffc808] shadow-lg transition-all hover:bg-zinc-800"
              >
                <span>آشنایی بیشتر با تمی اکسپو</span>
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-2xl border border-zinc-300 bg-white px-6 py-3.5 text-xs sm:text-sm font-bold text-zinc-950 transition-all hover:border-zinc-950"
              >
                مشاهده نمونه غرفه‌ها
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

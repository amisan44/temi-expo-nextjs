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

/* Radius and picture size of each wheel, in vmin, at scale 1.
   Inner wheel (18 circles) and outer wheel (18 circles) expand as one piece
   and counter-rotate smoothly across the scroll track until they pass the
   viewport edges, leaving the centered Persian copy crystal clear over the
   dimmed Rahbar exhibition backdrop. */
const INNER_R = 30;
const INNER_SIZE = 6.2;
const OUTER_R = 58;
const OUTER_SIZE = 7.2;
const OPEN = 3.6;

/** Normalize an admin-configured list into a full 18-slot ring */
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
            className="absolute -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-2 border-[#ffc808]/45 bg-[#101014] shadow-[0_12px_32px_rgba(0,0,0,0.75)]"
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
      className={`relative w-full bg-[#070709] border-t border-white/[0.08] ${
        reduce ? "min-h-screen" : "h-[300vh]"
      }`}
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* پس‌زمینه عکس غرفه آپلودشده شما با زوم نرم در طول اسکرول */}
        <motion.img
          src={backdropSrc}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover select-none"
          style={{ scale: groundScale }}
        />

        {/* لایه‌های تاریک‌کننده حرفه‌ای برای خوانایی ۱۰۰٪ تیتر و متن‌های سفید در مرکز */}
        <div aria-hidden="true" className="absolute inset-0 z-[1] bg-black/68" />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,rgba(7,7,9,0.78)_0%,rgba(7,7,9,0.52)_55%,rgba(7,7,9,0.88)_100%)]"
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

        {/* محتوای متنی کاملاً وسط‌چین با خوانایی بالا */}
        <motion.div
          style={{ scale: copyScale }}
          className="relative z-10 mx-auto flex max-w-4xl flex-col items-center justify-center px-4 sm:px-8 text-center"
        >
          <div className="w-full rounded-[32px] border border-white/15 bg-[#070709]/68 px-5 py-7 sm:px-10 sm:py-10 backdrop-blur-xl shadow-[0_28px_80px_rgba(0,0,0,0.85)]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#ffc808]/40 bg-[#ffc808]/15 px-4 py-1.5 text-xs sm:text-[13px] font-extrabold text-[#ffc808]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ffc808]" />
              معرفی تمی اکسپو
            </span>

            <h2
              id="about-heading"
              className="mt-4 text-2xl sm:text-4xl lg:text-[42px] font-black text-white leading-[1.34] text-center"
            >
              تمی اکسپو؛ همراه شما در طراحی و اجرای{' '}
              <span className="text-[#ffc808]">غرفه‌های نمایشگاهی</span>
            </h2>

            <div className="mt-5 space-y-3.5 text-xs sm:text-[15px] text-zinc-100 font-light leading-7 sm:leading-8 text-center">
              <p className="!text-center [text-align-last:center]">
                غرفه نمایشگاهی تنها یک فضای فیزیکی برای معرفی محصولات نیست؛ بلکه بخشی از{' '}
                <strong className="text-white font-bold">هویت بصری برند</strong> و فرصتی برای ایجاد
                یک تجربه متمایز در ذهن بازدیدکنندگان است. طراحی اصولی و اجرای حرفه‌ای غرفه می‌تواند
                به دیده‌شدن بهتر برند، معرفی مؤثر محصولات و ایجاد ارتباطات تجاری ارزشمند کمک کند.
              </p>

              <p className="!text-center [text-align-last:center]">
                <strong className="text-white font-bold">تمی اکسپو</strong> با پشتوانه{' '}
                <strong className="text-[#ffc808] font-bold">۱۵ سال تجربه</strong> در حوزه غرفه‌سازی
                و برخورداری از{' '}
                <strong className="text-white font-semibold">
                  گرید غرفه‌سازی نمایشگاه بین‌المللی تهران
                </strong>
                ، خدمات طراحی، ساخت و اجرای غرفه‌های نمایشگاهی را به‌صورت یکپارچه ارائه می‌دهد.
              </p>

              <p className="hidden sm:block !text-center [text-align-last:center]">
                در تمی اکسپو، هر پروژه بر اساس نیازهای اختصاصی کارفرما شکل می‌گیرد؛ نوع فعالیت
                کسب‌وکار، هویت برند، متراژ زمین، موقعیت غرفه در سالن، محصولات قابل ارائه، نحوه تعامل
                با بازدیدکنندگان و بودجه اجرایی در تمام مراحل طراحی تا اجرا مدیریت می‌شوند.
              </p>

              <p className="text-white font-normal !text-center [text-align-last:center]">
                تیم طراحی و مهندسی در کنار کارگاه ساخت و نیروهای اجرایی اختصاصی، تمام مراحل پروژه را
                مدیریت می‌کند تا نتیجه نهایی با طرح تأییدشده و نیازهای کارفرما هماهنگ باشد.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#why-temi"
                className="group inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#ffc808] px-7 py-3.5 text-xs sm:text-sm font-black text-[#0b0b0e] shadow-gold transition-all hover:bg-[#ffd235]"
              >
                <span>آشنایی بیشتر با تمی اکسپو</span>
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-2xl border border-white/20 bg-white/[0.06] px-6 py-3.5 text-xs sm:text-sm font-bold text-white transition-all hover:border-[#ffc808]/50 hover:text-[#ffc808]"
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

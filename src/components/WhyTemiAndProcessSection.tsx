"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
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
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { WHY_TEMI_ITEMS, COLLABORATION_STEPS } from "../data/mockWordpressData";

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

/* ============================================================================
   1. کامپوننت یک کارت روی کمان چرخنده (Arc Wheel Card) برای بخش «چرا تمی اکسپو؟»
============================================================================ */
const ARC_RADIUS_PX = 860;
const CARD_STEP_DEG = 26;

interface ArcWheelCardProps {
  item: (typeof WHY_TEMI_ITEMS)[number];
  idx: number;
  wheelAngle: MotionValue<number>;
  isActive: boolean;
  onSelect: () => void;
}

const ArcWheelCard: React.FC<ArcWheelCardProps> = ({
  item,
  idx,
  wheelAngle,
  isActive,
  onSelect,
}) => {
  const Icon = whyIcons[idx] || Award;
  const baseAngle = idx * CARD_STEP_DEG;

  const relAngle = useTransform(wheelAngle, (w) => baseAngle - w);

  const cardOpacity = useTransform(
    relAngle,
    [-72, -48, -24, 0, 24, 48, 72],
    [0, 0.3, 0.78, 1, 0.78, 0.3, 0]
  );
  const cardScale = useTransform(
    relAngle,
    [-56, -26, 0, 26, 56],
    [0.84, 0.93, 1.03, 0.93, 0.84]
  );

  return (
    <motion.div
      style={{
        rotate: relAngle,
        transformOrigin: `50% ${ARC_RADIUS_PX}px`,
        opacity: cardOpacity,
      }}
      className="pointer-events-none absolute left-1/2 top-4 -ml-[142px] sm:-ml-[175px] w-[284px] sm:w-[350px] will-change-transform"
    >
      <motion.article
        style={{ scale: cardScale }}
        onClick={onSelect}
        className={`pointer-events-auto cursor-pointer rounded-2xl p-5 sm:p-7 transition-all duration-300 ${
          isActive
            ? "glass-box-gold"
            : "glass-box hover:border-zinc-900/40"
        }`}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center shadow-md">
            <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <span
            className={`px-3 py-1 rounded-2xl text-lg sm:text-xl font-black tabular-nums select-none transition-colors ${
              isActive
                ? "bg-[#0b0b0e] text-[#ffc808]"
                : "bg-black/10 text-zinc-700"
            }`}
          >
            {item.num}
          </span>
        </div>

        <h3 className="text-base sm:text-lg font-black text-zinc-950 leading-snug mb-3 text-right">
          {item.title}
        </h3>

        <p className="text-xs sm:text-[14px] text-zinc-800 font-light leading-7">
          {item.description}
        </p>
      </motion.article>
    </motion.div>
  );
};

/* ============================================================================
   بخش چهارم: چرا طراحی و ساخت غرفه خود را به تمی اکسپو بسپارید؟
   (۸ کارت چیده‌شده به صورت کمان روی چرخ چرخنده با اسکرول در پس‌زمینه #c5c5c5)
============================================================================ */
const WhyTemiArcWheelSection: React.FC = () => {
  const trackRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeIdx, setActiveIdx] = useState(0);

  const totalItems = WHY_TEMI_ITEMS.length;
  const maxAngle = (totalItems - 1) * CARD_STEP_DEG;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.28,
  });

  const wheelAngle = useTransform(smoothProgress, [0.03, 0.97], [0, maxAngle]);
  const ringGearRotate = useTransform(smoothProgress, [0, 1], [0, -180]);

  useMotionValueEvent(wheelAngle, "change", (latest) => {
    const nearest = Math.max(
      0,
      Math.min(totalItems - 1, Math.round(latest / CARD_STEP_DEG))
    );
    if (nearest !== activeIdx) {
      setActiveIdx(nearest);
    }
  });

  const jumpToCard = (targetIdx: number) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = trackRef.current.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const ratio = 0.03 + (targetIdx / (totalItems - 1)) * 0.94;
    window.scrollTo({
      top: sectionTop + scrollable * ratio,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="why-temi"
      ref={trackRef}
      aria-labelledby="why-temi-heading"
      className={`relative w-full bg-[#c5c5c5] border-t border-zinc-400/50 ${
        prefersReducedMotion ? "py-20" : "h-[360vh]"
      }`}
    >
      <div
        className={
          prefersReducedMotion
            ? "w-full px-4 sm:px-6 lg:px-10 xl:px-14"
            : "sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden pt-20 sm:pt-24 pb-6"
        }
      >
        {/* هدر سکشن */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center relative z-20">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold px-3.5 py-1.5 rounded-2xl bg-[#0b0b0e] text-[#ffc808] mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            مزیت‌های رقابتی و زیرساخت اجرایی
          </span>
          <h2
            id="why-temi-heading"
            className="text-xl sm:text-4xl font-black text-zinc-950 leading-snug text-center"
          >
            چرا طراحی و ساخت غرفه خود را به{" "}
            <span className="inline-block bg-[#0b0b0e] text-[#ffc808] px-3 py-0.5 rounded-2xl">
              تمی اکسپو
            </span>{" "}
            بسپارید؟
          </h2>
          <p className="mt-2.5 max-w-3xl mx-auto text-xs sm:text-[14.5px] text-zinc-800 font-light leading-7 !text-center [text-align-last:center]">
            انتخاب شرکت غرفه‌ساز، تصمیمی تأثیرگذار در کیفیت حضور شما در نمایشگاه است.{" "}
            <strong className="text-zinc-950 font-bold">تمی اکسپو</strong> با تکیه بر ۱۵ سال تجربه
            اجرایی، گرید رسمی و کارگاه ساخت اختصاصی، تمام مراحل پروژه را با مدیریت یکپارچه پیش می‌برد.
          </p>
        </div>

        {prefersReducedMotion ? (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_TEMI_ITEMS.map((item, idx) => {
              const Icon = whyIcons[idx] || Award;
              return (
                <article key={item.id} className="glass-box rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-xl bg-[#0b0b0e] text-lg font-black text-[#ffc808]">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-zinc-950 mb-2">{item.title}</h3>
                  <p className="text-xs text-zinc-800 leading-7">{item.description}</p>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="relative flex-1 min-h-[360px] w-full flex flex-col justify-end overflow-hidden">
            {/* رینگ‌های معماری چرخ زیر کارت‌ها */}
            <motion.div
              aria-hidden="true"
              style={{ rotate: ringGearRotate }}
              className="pointer-events-none absolute left-1/2 top-[155px] sm:top-[165px] -ml-[860px] w-[1720px] h-[1720px] rounded-[860px] border border-dashed border-zinc-600/45"
            >
              <div className="absolute inset-8 rounded-[840px] border border-zinc-500/35" />
              {Array.from({ length: 24 }).map((_, tick) => (
                <span
                  key={tick}
                  style={{
                    transform: `rotate(${tick * 15}deg)`,
                    transformOrigin: "50% 860px",
                  }}
                  className="absolute left-1/2 top-0 -ml-0.5 h-3.5 w-1 rounded-sm bg-zinc-700/60"
                />
              ))}
            </motion.div>

            {/* نشانگر نقطه اوج کمان */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 z-20 flex flex-col items-center"
            >
              <span className="h-3 w-3 rounded-sm bg-[#0b0b0e] ring-4 ring-[#ffc808]" />
              <span className="h-3 w-px bg-zinc-900" />
            </div>

            {/* ۸ کارت روی کمان چرخ */}
            <div className="relative flex-1 w-full">
              {WHY_TEMI_ITEMS.map((item, idx) => (
                <ArcWheelCard
                  key={item.id}
                  item={item}
                  idx={idx}
                  wheelAngle={wheelAngle}
                  isActive={idx === activeIdx}
                  onSelect={() => jumpToCard(idx)}
                />
              ))}
            </div>

            {/* نوار دات‌ها و شمارنده پایین چرخ */}
            <div className="relative z-30 mx-auto mt-2 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 rounded-2xl border border-zinc-400/70 glass-box shadow-lg px-3 sm:px-4 py-2">
              {WHY_TEMI_ITEMS.map((item, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpToCard(idx)}
                    aria-label={`مزیت ${item.num}: ${item.title}`}
                    className={`h-7 rounded-2xl px-2.5 text-[11px] font-extrabold transition-all ${
                      active
                        ? "bg-[#0b0b0e] text-[#ffc808] shadow-sm scale-105"
                        : "bg-black/10 text-zinc-800 hover:text-zinc-950"
                    }`}
                  >
                    {item.num}
                  </button>
                );
              })}
              <span className="hidden sm:inline-block pr-2 text-[11px] font-medium text-zinc-700 border-r border-zinc-400/60">
                با اسکرول چرخ کمانی را بچرخانید
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/* ============================================================================
   بخش پنجم: مراحل طراحی و ساخت غرفه نمایشگاهی از ابتدا تا تحویل
   - مبتنی بر اسکرول (Sticky Scroll): با هر حرکت اسکرول یکی از ۶ گزینه هایلایت می‌شود و به گزینه بعدی می‌رود
============================================================================ */
const ProcessScrollRingSection: React.FC = () => {
  const sectionTrackRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const totalSteps = COLLABORATION_STEPS.length; // 6 مرحله
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: sectionTrackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      totalSteps - 1,
      Math.max(0, Math.floor(latest * totalSteps))
    );
    if (idx !== activeStepIndex) {
      setActiveStepIndex(idx);
    }
  });

  const jumpToStepScroll = (stepIdx: number) => {
    if (!sectionTrackRef.current) {
      setActiveStepIndex(stepIdx);
      return;
    }
    if (prefersReducedMotion) {
      setActiveStepIndex(stepIdx);
      return;
    }
    const rect = sectionTrackRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = sectionTrackRef.current.offsetHeight - window.innerHeight;
    if (scrollable <= 0) {
      setActiveStepIndex(stepIdx);
      return;
    }
    const ratio = (stepIdx + 0.35) / totalSteps;
    window.scrollTo({
      top: sectionTop + scrollable * ratio,
      behavior: "smooth",
    });
  };

  const litCount = activeStepIndex + 1;
  const activeStep = COLLABORATION_STEPS[activeStepIndex];
  const ringProgressRatio = litCount / totalSteps;
  const RING_R = 132;
  const RING_CIRCUMFERENCE = 2 * Math.PI * RING_R;

  return (
    <section
      id="process"
      ref={sectionTrackRef}
      aria-labelledby="process-heading"
      className={`relative w-full bg-[#c5c5c5] bg-dark-grid border-t border-zinc-400/50 ${
        prefersReducedMotion ? "py-20" : "h-[380vh]"
      }`}
    >
      <div
        className={
          prefersReducedMotion
            ? "w-full px-4 sm:px-6 lg:px-10 xl:px-14"
            : "sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden pt-16 sm:pt-20 pb-6"
        }
      >
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 relative z-10">
          {/* عنوان و توضیح سکشن */}
          <div className="max-w-4xl mx-auto text-center mb-5 sm:mb-8">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold px-3.5 py-1.5 rounded-2xl bg-[#0b0b0e] text-[#ffc808] mb-3 shadow-sm">
              نقشه راه شفاف همکاری · با اسکرول مراحل را دنبال کنید
            </span>
            <h2
              id="process-heading"
              className="text-xl sm:text-4xl font-black text-zinc-950 leading-snug text-center"
            >
              مراحل طراحی و ساخت غرفه نمایشگاهی از ابتدا تا تحویل
            </h2>
            <p className="mt-2.5 text-xs sm:text-[15px] text-zinc-800 font-light leading-7 sm:leading-8 !text-center [text-align-last:center]">
              برای اجرای موفق یک غرفه نمایشگاهی، تمام مراحل از ابتدا با برنامه‌ریزی مشخص پیش می‌روند. با اسکرول صفحه،
              یکی‌یکی ۶ مرحله هایلایت و باز می‌شوند تا حلقه کامل شود و به بخش بعدی برسید.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center">
            {/* سمت راست تصویر: حلقه طومارپیچ */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="relative w-[210px] h-[210px] sm:w-[290px] sm:h-[290px] lg:w-[335px] lg:h-[335px] rounded-2xl bg-[#0b0b0e] p-3 shadow-[0_28px_70px_-18px_rgba(11,11,14,0.42)] flex items-center justify-center select-none">
                <svg
                  viewBox="0 0 360 360"
                  className="w-full h-full overflow-visible"
                  aria-label="حلقه طومار مراحل غرفه‌سازی"
                >
                  <defs>
                    <linearGradient id="scrollRibbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ffe074" />
                      <stop offset="50%" stopColor="#ffc808" />
                      <stop offset="100%" stopColor="#b58900" />
                    </linearGradient>
                  </defs>

                  <circle
                    cx="180"
                    cy="180"
                    r={RING_R + 18}
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <circle
                    cx="180"
                    cy="180"
                    r={RING_R}
                    fill="none"
                    stroke="rgba(255,255,255,0.18)"
                    strokeWidth="10"
                  />

                  <motion.circle
                    cx="180"
                    cy="180"
                    r={RING_R}
                    fill="none"
                    stroke="url(#scrollRibbonGrad)"
                    strokeWidth="10"
                    strokeLinecap="round"
                    transform="rotate(-90 180 180)"
                    strokeDasharray={RING_CIRCUMFERENCE}
                    animate={{
                      strokeDashoffset: RING_CIRCUMFERENCE * (1 - ringProgressRatio),
                    }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  />

                  <motion.g
                    animate={{ rotate: activeStepIndex * 32 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: "180px 180px" }}
                  >
                    <path
                      d="M 180 38 C 264 46, 322 114, 310 190 C 298 266, 230 322, 158 310 C 86 298, 38 230, 52 156 C 64 90, 124 50, 180 60"
                      fill="none"
                      stroke="url(#scrollRibbonGrad)"
                      strokeWidth="3"
                      strokeOpacity="0.7"
                      strokeDasharray="18 10"
                    />
                    <path
                      d="M 180 64 C 246 70, 294 124, 286 192 C 278 252, 222 294, 162 286 C 104 278, 66 222, 76 162"
                      fill="none"
                      stroke="#ffc808"
                      strokeWidth="1.8"
                      strokeOpacity="0.45"
                    />
                    <g transform="translate(164, 24)">
                      <rect
                        x="0"
                        y="0"
                        width="32"
                        height="14"
                        rx="6"
                        fill="#18181c"
                        stroke="#ffc808"
                        strokeWidth="2"
                      />
                      <circle cx="7" cy="7" r="3" fill="#ffc808" />
                      <circle cx="25" cy="7" r="3" fill="#ffc808" />
                    </g>
                  </motion.g>

                  {COLLABORATION_STEPS.map((st, idx) => {
                    const angleRad = ((idx / totalSteps) * 360 - 90) * (Math.PI / 180);
                    const cx = 180 + Math.cos(angleRad) * RING_R;
                    const cy = 180 + Math.sin(angleRad) * RING_R;
                    const isLit = idx < litCount;
                    const isCurrent = idx === activeStepIndex;

                    return (
                      <g
                        key={st.step}
                        onClick={() => jumpToStepScroll(idx)}
                        className="cursor-pointer"
                      >
                        {isCurrent && (
                          <circle cx={cx} cy={cy} r="23" fill="rgba(255, 200, 8, 0.28)" />
                        )}
                        <circle
                          cx={cx}
                          cy={cy}
                          r="16"
                          fill={isLit ? "#ffc808" : "#0b0b0e"}
                          stroke={isLit ? "#ffe580" : "rgba(255,255,255,0.45)"}
                          strokeWidth={isCurrent ? "3.2" : "2.2"}
                        />
                        <text
                          x={cx}
                          y={cy + 4.5}
                          textAnchor="middle"
                          fontSize="13"
                          fontWeight="900"
                          fill={isLit ? "#0b0b0e" : "#f4f4f6"}
                        >
                          {st.numFa}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-10 sm:px-14 text-center">
                  <span className="text-[10px] sm:text-[11px] font-extrabold text-[#ffc808] tracking-wide">
                    مرحله {activeStep.numFa} از ۶
                  </span>
                  <span className="mt-1 text-xs sm:text-base font-black text-white leading-snug">
                    {activeStep.title}
                  </span>
                  <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-2xl border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] sm:text-[11px] font-bold text-zinc-200">
                    {litCount === totalSteps ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#ffc808]" />
                        <span className="text-[#ffc808]">حلقه کامل شد</span>
                      </>
                    ) : (
                      <span>اسکرول کنید ({activeStep.numFa}/۶)</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* سمت چپ تصویر: ۶ رول طوماری مراحل */}
            <div className="lg:col-span-7 space-y-2 sm:space-y-2.5">
              {COLLABORATION_STEPS.map((st, idx) => {
                const isActive = idx === activeStepIndex;
                const isPassed = idx < activeStepIndex;

                return (
                  <motion.div
                    key={st.step}
                    layout
                    onClick={() => jumpToStepScroll(idx)}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="relative cursor-pointer select-none"
                  >
                    <div
                      className={`relative flex items-stretch rounded-2xl transition-all duration-300 ${
                        isActive
                          ? "bg-[#0b0b0e] text-white border-2 border-[#0b0b0e] shadow-[0_20px_50px_-15px_rgba(11,11,14,0.4)]"
                          : isPassed
                          ? "glass-box text-zinc-950 border border-zinc-500/70"
                          : "glass-box text-zinc-800 opacity-80 hover:opacity-100"
                      }`}
                    >
                      <div
                        aria-hidden="true"
                        className={`w-3.5 sm:w-5 shrink-0 rounded-r-2xl border-l flex flex-col items-center justify-between py-2 ${
                          isActive
                            ? "bg-gradient-to-l from-[#ffc808] via-[#e6b400] to-[#9e7b00] border-[#ffe580]/40"
                            : isPassed
                            ? "bg-[#0b0b0e] border-zinc-700"
                            : "bg-zinc-400 border-zinc-500"
                        }`}
                      >
                        <span className="h-1.5 w-1.5 rounded-sm bg-black/50" />
                        <span className="h-1.5 w-1.5 rounded-sm bg-black/50" />
                      </div>

                      <div className="flex-1 px-3.5 py-2.5 sm:px-6 sm:py-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                            <span
                              className={`w-7 h-7 sm:w-9 sm:h-9 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-center shrink-0 transition-colors ${
                                isActive
                                  ? "bg-[#ffc808] text-[#0b0b0e]"
                                  : isPassed
                                  ? "bg-[#0b0b0e] text-[#ffc808]"
                                  : "bg-black/10 text-zinc-800"
                              }`}
                            >
                              {st.numFa}
                            </span>
                            <h3
                              className={`text-xs sm:text-base lg:text-lg font-black leading-snug ${
                                isActive ? "text-white" : "text-zinc-950"
                              }`}
                            >
                              {st.title}
                            </h3>
                          </div>

                          <span
                            className={`text-[10px] sm:text-[11px] font-extrabold px-2.5 py-1 rounded-2xl shrink-0 ${
                              isActive
                                ? "bg-[#ffc808] text-[#0b0b0e]"
                                : isPassed
                                ? "bg-[#0b0b0e] text-[#ffc808]"
                                : "bg-black/10 text-zinc-700"
                            }`}
                          >
                            {isActive ? "مرحله فعال" : isPassed ? "انجام شد" : "رول بسته"}
                          </span>
                        </div>

                        {isActive && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="mt-2.5 pt-2.5 border-t border-white/15">
                              <p className="text-xs sm:text-[14px] text-zinc-200 font-light leading-7">
                                {st.description}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </div>

                      <div
                        aria-hidden="true"
                        className={`w-3.5 sm:w-5 shrink-0 rounded-l-2xl border-r flex flex-col items-center justify-between py-2 ${
                          isActive
                            ? "bg-gradient-to-r from-[#ffc808] via-[#e6b400] to-[#9e7b00] border-[#ffe580]/40"
                            : isPassed
                            ? "bg-[#0b0b0e] border-zinc-700"
                            : "bg-zinc-400 border-zinc-500"
                        }`}
                      >
                        <span className="h-1.5 w-1.5 rounded-sm bg-black/50" />
                        <span className="h-1.5 w-1.5 rounded-sm bg-black/50" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              <div className="pt-2 flex justify-end">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-2xl bg-[#0b0b0e] hover:bg-zinc-800 text-[#ffc808] font-black text-xs sm:text-sm shadow-md transition-all"
                >
                  <span>برای شروع پروژه خود مشاوره بگیرید</span>
                  <ArrowLeft className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const WhyTemiAndProcessSection: React.FC = () => {
  return (
    <>
      <WhyTemiArcWheelSection />
      <ProcessScrollRingSection />
    </>
  );
};

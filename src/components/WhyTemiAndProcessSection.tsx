"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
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
  MousePointerClick,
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
const ARC_RADIUS_PX = 860; // شعاع دایره بزرگ زیر سکشن برای ایجاد فرم کمانی اصیل
const CARD_STEP_DEG = 26;  // فاصله زاویه‌ای بین هر یک از ۸ کارت روی چرخ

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

  // زاویه لحظه‌ای این کارت نسبت به نقطه اوج کمان (0 درجه در بالای چرخ)
  const relAngle = useTransform(wheelAngle, (w) => baseAngle - w);

  // محوشدگی و مقیاس نرم کارت‌ها وقتی از مرکز کمان فاصله می‌گیرند
  const cardOpacity = useTransform(
    relAngle,
    [-72, -48, -24, 0, 24, 48, 72],
    [0, 0.25, 0.72, 1, 0.72, 0.25, 0]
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
      className="pointer-events-none absolute left-1/2 top-4 -ml-[150px] sm:-ml-[175px] w-[300px] sm:w-[350px] will-change-transform"
    >
      <motion.article
        style={{ scale: cardScale }}
        onClick={onSelect}
        className={`pointer-events-auto cursor-pointer rounded-[28px] p-6 sm:p-7 transition-colors duration-300 ${
          isActive
            ? "glass-box-gold shadow-[0_28px_70px_rgba(255,200,8,0.22)]"
            : "glass-box hover:border-[#ffc808]/40"
        }`}
      >
        <div className="flex items-center justify-between mb-4">
          <div
            className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-colors ${
              isActive
                ? "bg-[#ffc808] border-[#ffc808] text-[#0b0b0e] shadow-gold"
                : "bg-[#ffc808]/15 border-[#ffc808]/40 text-[#ffc808]"
            }`}
          >
            <Icon className="w-6 h-6" />
          </div>
          <span
            className={`text-3xl font-black tabular-nums select-none transition-colors ${
              isActive ? "text-[#ffc808]" : "text-white/20"
            }`}
          >
            {item.num}
          </span>
        </div>

        <h3 className="text-base sm:text-lg font-black text-white leading-snug mb-3 text-right">
          {item.title}
        </h3>

        <p className="text-xs sm:text-[14px] text-zinc-300 font-light leading-7">
          {item.description}
        </p>
      </motion.article>
    </motion.div>
  );
};

/* ============================================================================
   بخش چهارم: چرا طراحی و ساخت غرفه خود را به تمی اکسپو بسپارید؟
   (۸ کارت چیده‌شده به صورت کمان روی چرخ چرخنده با اسکرول — جایگزین کامل بنتو گرید)
============================================================================ */
const WhyTemiArcWheelSection: React.FC = () => {
  const trackRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeIdx, setActiveIdx] = useState(0);

  const totalItems = WHY_TEMI_ITEMS.length; // 8 کارت
  const maxAngle = (totalItems - 1) * CARD_STEP_DEG; // 7 * 26 = 182 deg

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
      className={`relative bg-[#08080c] border-t border-white/[0.07] ${
        prefersReducedMotion ? "py-20" : "h-[360vh]"
      }`}
    >
      <div
        className={
          prefersReducedMotion
            ? "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
            : "sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden pt-20 sm:pt-24 pb-6"
        }
      >
        {/* پرتو طلایی پس‌زمینه */}
        <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[560px] h-[340px] rounded-full bg-[#ffc808]/[0.09] blur-[140px]" />

        {/* هدر سکشن */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-20">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold px-3.5 py-1.5 rounded-full bg-[#ffc808]/15 text-[#ffc808] border border-[#ffc808]/35 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            مزیت‌های رقابتی و زیرساخت اجرایی
          </span>
          <h2
            id="why-temi-heading"
            className="text-2xl sm:text-4xl font-black text-white leading-snug text-center"
          >
            چرا طراحی و ساخت غرفه خود را به{" "}
            <span className="text-[#ffc808]">تمی اکسپو</span> بسپارید؟
          </h2>
          <p className="mt-3 max-w-3xl mx-auto text-xs sm:text-[14.5px] text-zinc-300 font-light leading-7 !text-center [text-align-last:center]">
            انتخاب شرکت غرفه‌ساز، تصمیمی تأثیرگذار در کیفیت حضور شما در نمایشگاه است.{" "}
            <strong className="text-white font-bold">تمی اکسپو</strong> با تکیه بر ۱۵ سال تجربه
            اجرایی، گرید رسمی و کارگاه ساخت اختصاصی، تمام مراحل پروژه را با مدیریت یکپارچه پیش می‌برد.
          </p>
        </div>

        {prefersReducedMotion ? (
          /* حالت دسترسی‌پذیری Reduced Motion */
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_TEMI_ITEMS.map((item, idx) => {
              const Icon = whyIcons[idx] || Award;
              return (
                <article key={item.id} className="glass-box rounded-3xl p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#ffc808]/15 border border-[#ffc808]/40 text-[#ffc808] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-2xl font-black text-[#ffc808]">{item.num}</span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-xs text-zinc-300 leading-7">{item.description}</p>
                </article>
              );
            })}
          </div>
        ) : (
          /* صحنه چرخ کمانی ۸ کارته که با اسکرول می‌چرخد */
          <div className="relative flex-1 min-h-[370px] w-full flex flex-col justify-end overflow-hidden">
            {/* رینگ‌های معماری چرخ زیر کارت‌ها */}
            <motion.div
              aria-hidden="true"
              style={{ rotate: ringGearRotate }}
              className="pointer-events-none absolute left-1/2 top-[155px] sm:top-[165px] -ml-[860px] w-[1720px] h-[1720px] rounded-full border border-dashed border-[#ffc808]/30"
            >
              <div className="absolute inset-8 rounded-full border border-white/[0.07]" />
              {Array.from({ length: 24 }).map((_, tick) => (
                <span
                  key={tick}
                  style={{
                    transform: `rotate(${tick * 15}deg)`,
                    transformOrigin: "50% 860px",
                  }}
                  className="absolute left-1/2 top-0 -ml-0.5 h-3.5 w-1 rounded-full bg-[#ffc808]/40"
                />
              ))}
            </motion.div>

            {/* نشانگر نقطه اوج کمان */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 z-20 flex flex-col items-center"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffc808] shadow-[0_0_14px_#ffc808]" />
              <span className="h-3 w-px bg-gradient-to-b from-[#ffc808] to-transparent" />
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
            <div className="relative z-30 mx-auto mt-2 flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/15 bg-black/75 px-4 py-2 backdrop-blur-xl">
              {WHY_TEMI_ITEMS.map((item, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpToCard(idx)}
                    aria-label={`مزیت ${item.num}: ${item.title}`}
                    className={`h-7 rounded-full px-2.5 text-[11px] font-extrabold transition-all ${
                      active
                        ? "bg-[#ffc808] text-[#0b0b0e] shadow-gold scale-105"
                        : "bg-white/[0.06] text-zinc-400 hover:text-white"
                    }`}
                  >
                    {item.num}
                  </button>
                );
              })}
              <span className="hidden sm:inline-block pr-2 text-[11px] font-medium text-zinc-400 border-r border-white/10">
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
   - سمت چپ تصویر: کارت‌ها به صورت رول‌های طوماری (Scroll Rolls) که مرحله فعال باز و پدیدارتر می‌شود
   - سمت راست تصویر: حلقه بزرگ که طوماری به دور آن پیچیده شده + ۶ دایره توخالی که با حرکت ماوس یکی‌یکی روشن می‌شوند و پس از تکمیل حلقه به سکشن بعدی (#iran-coverage) منتقل می‌کند
============================================================================ */
const ProcessScrollRingSection: React.FC = () => {
  const totalSteps = COLLABORATION_STEPS.length; // ۶ مرحله
  const [litCount, setLitCount] = useState<number>(1);
  const [clarityBoost, setClarityBoost] = useState<number>(0.45);
  const [completedJump, setCompletedJump] = useState<boolean>(false);

  const lastPointerPosRef = useRef<{ x: number; y: number } | null>(null);
  const accumDistRef = useRef<number>(0);
  const autoScrolledRef = useRef<boolean>(false);

  const activeStepIndex = Math.min(totalSteps - 1, Math.max(0, litCount - 1));
  const activeStep = COLLABORATION_STEPS[activeStepIndex];

  // با هر حرکت ماوس: کارت اصلی شفاف‌تر و واضح‌تر پدیدار می‌شود و پس از طی آستانه حرکت، دایره بعدی روی حلقه روشن می‌شود
  const handleStageMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const prev = lastPointerPosRef.current;
    lastPointerPosRef.current = { x: e.clientX, y: e.clientY };
    if (!prev) return;

    const dist = Math.hypot(e.clientX - prev.x, e.clientY - prev.y);
    if (dist < 2) return;

    // هر حرکت ماوس شفافیت/وضوح رول فعال را به اوج می‌رساند
    setClarityBoost((c) => Math.min(1, c + dist / 140));

    accumDistRef.current += dist;
    const STEP_THRESHOLD_PX = 210; // مسافت نرم حرکت ماوس برای روشن شدن دایره بعدی

    if (accumDistRef.current >= STEP_THRESHOLD_PX) {
      accumDistRef.current = 0;
      setLitCount((prevLit) => {
        if (prevLit < totalSteps) {
          const nextLit = prevLit + 1;
          setClarityBoost(0.58);
          if (nextLit === totalSteps && !autoScrolledRef.current) {
            autoScrolledRef.current = true;
            setCompletedJump(true);
            // پس از کامل شدن تمام ۶ دایره حلقه، با مکث کوتاه برای دیده شدن تکمیل حلقه، نرم به سکشن بعدی می‌رود
            window.setTimeout(() => {
              const nextSec = document.getElementById("iran-coverage");
              if (nextSec) {
                nextSec.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }, 950);
          }
          return nextLit;
        }
        return prevLit;
      });
    }
  };

  const handleSelectStepManual = (stepIdx: number) => {
    accumDistRef.current = 0;
    const nextLit = stepIdx + 1;
    setLitCount(nextLit);
    setClarityBoost(1);
    if (nextLit < totalSteps) {
      setCompletedJump(false);
      autoScrolledRef.current = false;
    }
  };

  const handleResetRing = () => {
    accumDistRef.current = 0;
    autoScrolledRef.current = false;
    setCompletedJump(false);
    setLitCount(1);
    setClarityBoost(0.55);
  };

  const ringProgressRatio = litCount / totalSteps;
  const RING_R = 132;
  const RING_CIRCUMFERENCE = 2 * Math.PI * RING_R;

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      onMouseMove={handleStageMouseMove}
      className="relative py-20 sm:py-28 bg-[#070709] bg-dark-grid border-t border-white/[0.08] overflow-hidden"
    >
      {/* درخشش طلایی پشت حلقه طومار */}
      <div className="pointer-events-none absolute top-1/3 right-10 w-[420px] h-[420px] rounded-full bg-[#ffc808]/[0.08] blur-[140px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* عنوان و توضیح سکشن */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold px-3.5 py-1.5 rounded-full glass-pill-dark text-[#ffc808] mb-4">
            <MousePointerClick className="w-3.5 h-3.5" />
            نقشه راه تعاملی همکاری · با حرکت ماوس حلقه را کامل کنید
          </span>
          <h2
            id="process-heading"
            className="text-2xl sm:text-4xl font-black text-white leading-snug text-center"
          >
            مراحل طراحی و ساخت غرفه نمایشگاهی از ابتدا تا تحویل
          </h2>
          <p className="mt-4 text-sm sm:text-[15.5px] text-zinc-300 font-light leading-8 !text-center [text-align-last:center]">
            برای اجرای موفق یک غرفه نمایشگاهی، تمام مراحل از ابتدا با برنامه‌ریزی مشخص پیش می‌روند. ماوس خود را روی
            این بخش حرکت دهید تا طومار هر مرحله باز و پدیدارتر شود و دایره‌های حلقه تا رسیدن به بخش بعدی روشن شوند.
          </p>
        </div>

        {/* چیدمان دو ستونی RTL:
            - ستون اول در گرید RTL = سمت راست تصویر: حلقه با طومار پیچیده‌شده + ۶ دایره توخالی که یکی‌یکی روشن می‌شوند
            - ستون دوم در گرید RTL = سمت چپ تصویر: کارت‌ها به شکل رول‌های طوماری (Scroll Rolls) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* ==============================================================
              سمت راست تصویر: حلقه طومارپیچ با ۶ دایره توخالی مرحله‌ای
          ============================================================== */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-[320px] h-[320px] sm:w-[390px] sm:h-[390px] flex items-center justify-center select-none">
              <svg
                viewBox="0 0 360 360"
                className="w-full h-full overflow-visible"
                aria-label="حلقه طومار مراحل غرفه‌سازی"
              >
                <defs>
                  <linearGradient id="scrollRibbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffe074" />
                    <stop offset="50%" stopColor="#ffc808" />
                    <stop offset="100%" stopColor="#9a7200" />
                  </linearGradient>
                  <radialGradient id="ringCenterGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ffc808" stopOpacity="0.22" />
                    <stop offset="70%" stopColor="#ffc808" stopOpacity="0.04" />
                    <stop offset="100%" stopColor="#070709" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* هاله مرکزی */}
                <circle cx="180" cy="180" r="148" fill="url(#ringCenterGlow)" />

                {/* رینگ پایه بیرونی و داخلی */}
                <circle
                  cx="180"
                  cy="180"
                  r={RING_R + 22}
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="180"
                  cy="180"
                  r={RING_R}
                  fill="none"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="10"
                />

                {/* نوار پیشرفت طلایی روی حلقه */}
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
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                />

                {/* طومار (Scroll Ribbon) پیچیده‌شده به دور حلقه که با حرکت ماوس می‌چرخد و بازتر می‌شود */}
                <motion.g
                  animate={{ rotate: activeStepIndex * 28 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: "180px 180px" }}
                >
                  {/* نوارهای مارپیچ طومار به دور حلقه */}
                  <path
                    d="M 180 34 C 266 42, 326 112, 314 190 C 302 268, 232 326, 158 314 C 84 302, 34 232, 48 156 C 60 88, 122 46, 180 56"
                    fill="none"
                    stroke="url(#scrollRibbonGrad)"
                    strokeWidth="3.5"
                    strokeOpacity="0.65"
                    strokeDasharray="18 10"
                  />
                  <path
                    d="M 180 62 C 248 68, 298 124, 290 192 C 282 254, 224 298, 162 290 C 102 282, 62 224, 72 162"
                    fill="none"
                    stroke="#ffc808"
                    strokeWidth="2"
                    strokeOpacity="0.4"
                  />
                  {/* دو سر لوله‌شده طومار در اطراف حلقه */}
                  <g transform="translate(164, 22)">
                    <rect
                      x="0"
                      y="0"
                      width="32"
                      height="14"
                      rx="7"
                      fill="#1a1812"
                      stroke="#ffc808"
                      strokeWidth="2"
                    />
                    <circle cx="7" cy="7" r="3" fill="#ffc808" />
                    <circle cx="25" cy="7" r="3" fill="#ffc808" />
                  </g>
                </motion.g>

                {/* ۶ دایره توخالی به تعداد کارت‌ها روی محیط حلقه که با حرکت ماوس یکی‌یکی روشن می‌شوند */}
                {COLLABORATION_STEPS.map((st, idx) => {
                  const angleRad = ((idx / totalSteps) * 360 - 90) * (Math.PI / 180);
                  const cx = 180 + Math.cos(angleRad) * RING_R;
                  const cy = 180 + Math.sin(angleRad) * RING_R;
                  const isLit = idx < litCount;
                  const isCurrent = idx === activeStepIndex;

                  return (
                    <g
                      key={st.step}
                      onClick={() => handleSelectStepManual(idx)}
                      className="cursor-pointer"
                    >
                      {/* هاله دایره فعال */}
                      {isCurrent && (
                        <circle
                          cx={cx}
                          cy={cy}
                          r="24"
                          fill="rgba(255, 200, 8, 0.24)"
                        />
                      )}

                      {/* خود دایره (توخالی در حالت خاموش، پر و درخشان در حالت روشن) */}
                      <circle
                        cx={cx}
                        cy={cy}
                        r="16"
                        fill={isLit ? "#ffc808" : "#070709"}
                        stroke={isLit ? "#ffe580" : "rgba(255,255,255,0.42)"}
                        strokeWidth={isCurrent ? "3.2" : "2.2"}
                      />

                      {/* شماره فارسی داخل دایره */}
                      <text
                        x={cx}
                        y={cy + 4.5}
                        textAnchor="middle"
                        fontSize="13"
                        fontWeight="900"
                        fill={isLit ? "#0b0b0e" : "#d4d4d8"}
                      >
                        {st.numFa}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* اطلاعات مرکزی داخل حلقه طومار */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-14 text-center">
                <span className="text-[11px] font-extrabold text-[#ffc808] tracking-wide">
                  مرحله {activeStep.numFa} از ۶
                </span>
                <span className="mt-1.5 text-sm sm:text-base font-black text-white leading-snug">
                  {activeStep.title}
                </span>
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-[11px] font-bold text-zinc-300">
                  {litCount === totalSteps ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-300">حلقه کامل شد</span>
                    </>
                  ) : (
                    <span>ماوس را حرکت دهید</span>
                  )}
                </div>
              </div>
            </div>

            {/* کنترل وضعیت زیر حلقه */}
            <div className="mt-4 flex items-center gap-3">
              {completedJump && (
                <button
                  type="button"
                  onClick={handleResetRing}
                  className="px-4 py-2 rounded-xl border border-white/15 bg-white/[0.05] hover:border-[#ffc808]/50 text-xs font-bold text-zinc-200 transition-all"
                >
                  مرور دوباره طومار مراحل
                </button>
              )}
            </div>
          </div>

          {/* ==============================================================
              سمت چپ تصویر: کارت‌ها به صورت رول‌های طوماری (Scroll Rolls)
              که با حرکت ماوس رول اصلی بازتر و پدیدارتر می‌شود
          ============================================================== */}
          <div className="lg:col-span-7 space-y-3.5">
            {COLLABORATION_STEPS.map((st, idx) => {
              const isActive = idx === activeStepIndex;
              const isPassed = idx < activeStepIndex;

              return (
                <motion.div
                  key={st.step}
                  layout
                  onClick={() => handleSelectStepManual(idx)}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="relative cursor-pointer select-none"
                >
                  {/* بدنه رول طومار (با استوانه‌های لوله‌شده در دو طرف رول) */}
                  <div
                    className={`relative flex items-stretch rounded-[24px] transition-all duration-300 ${
                      isActive
                        ? "glass-box-gold shadow-[0_24px_65px_rgba(255,200,8,0.18)]"
                        : isPassed
                        ? "glass-box border-[#ffc808]/25 opacity-90"
                        : "bg-[#111116]/90 border border-white/10 opacity-65 hover:opacity-90"
                    }`}
                  >
                    {/* استوانه رول سمت راست طومار */}
                    <div
                      aria-hidden="true"
                      className={`w-4 sm:w-5 shrink-0 rounded-r-[23px] border-l flex flex-col items-center justify-between py-2.5 ${
                        isActive
                          ? "bg-gradient-to-l from-[#ffc808] via-[#d9a400] to-[#6e5200] border-[#ffe580]/40"
                          : isPassed
                          ? "bg-gradient-to-l from-[#ffc808]/55 to-[#3a3012] border-[#ffc808]/25"
                          : "bg-gradient-to-l from-zinc-700 to-zinc-900 border-white/10"
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-black/50" />
                      <span className="h-1.5 w-1.5 rounded-full bg-black/50" />
                    </div>

                    {/* محتوای داخلی رول طومار */}
                    <div className="flex-1 px-4 py-3.5 sm:px-6 sm:py-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-9 h-9 rounded-xl font-black text-sm flex items-center justify-center shrink-0 transition-colors ${
                              isActive
                                ? "bg-[#ffc808] text-[#0b0b0e] shadow-gold"
                                : isPassed
                                ? "bg-[#ffc808]/20 text-[#ffc808] border border-[#ffc808]/40"
                                : "bg-white/[0.06] text-zinc-400 border border-white/10"
                            }`}
                          >
                            {st.numFa}
                          </span>
                          <h3
                            className={`text-sm sm:text-lg font-black leading-snug ${
                              isActive ? "text-white" : "text-zinc-200"
                            }`}
                          >
                            {st.title}
                          </h3>
                        </div>

                        <span
                          className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full ${
                            isActive
                              ? "bg-[#ffc808]/20 text-[#ffc808]"
                              : isPassed
                              ? "bg-emerald-500/15 text-emerald-300"
                              : "bg-white/[0.04] text-zinc-500"
                          }`}
                        >
                          {isActive ? "طومار باز" : isPassed ? "تکمیل شد" : "رول بسته"}
                        </span>
                      </div>

                      {/* متن کامل کارت اصلی که با باز شدن رول و حرکت ماوس شفاف‌تر و پدیدارتر می‌شود */}
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{
                            opacity: Math.max(0.55, clarityBoost),
                            height: "auto",
                          }}
                          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                          style={{
                            filter: `blur(${((1 - clarityBoost) * 2.2).toFixed(2)}px)`,
                          }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3.5 pt-3.5 border-t border-[#ffc808]/25">
                            <p className="text-xs sm:text-[14.5px] text-zinc-100 font-light leading-8">
                              {st.description}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </div>

                    {/* استوانه رول سمت چپ طومار */}
                    <div
                      aria-hidden="true"
                      className={`w-4 sm:w-5 shrink-0 rounded-l-[23px] border-r flex flex-col items-center justify-between py-2.5 ${
                        isActive
                          ? "bg-gradient-to-r from-[#ffc808] via-[#d9a400] to-[#6e5200] border-[#ffe580]/40"
                          : isPassed
                          ? "bg-gradient-to-r from-[#ffc808]/55 to-[#3a3012] border-[#ffc808]/25"
                          : "bg-gradient-to-r from-zinc-700 to-zinc-900 border-white/10"
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-black/50" />
                      <span className="h-1.5 w-1.5 rounded-full bg-black/50" />
                    </div>
                  </div>
                </motion.div>
              );
            })}

            <div className="pt-4 flex justify-end">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-[#ffc808] hover:bg-[#ffd235] text-[#0b0b0e] font-black text-xs sm:text-sm shadow-gold transition-all"
              >
                <span>برای شروع پروژه خود مشاوره بگیرید</span>
                <ArrowLeft className="w-4 h-4" />
              </a>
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

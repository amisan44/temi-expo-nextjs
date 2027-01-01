"use client";

import React, { useId, useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

export type StickyServicesTheme = "auto" | "light" | "dark";
export type ServicePreviewVariant =
  | "identities"
  | "systems"
  | "guidelines"
  | "toolkits"
  | "direction"
  | "prototyping"
  | "spatial"
  | "designops";

export interface CardColorPalette {
  lightSurface: string;
  darkSurface: string;
  lightGradient: string;
  darkGradient: string;
  spotlightColor: string;
  accentDot: string;
  badgeClasses: string;
  numberGlow: string;
}

export interface ServiceStackItem {
  id: string;
  indexLabel?: string;
  category: string;
  headline: string;
  description: string;
  highlights?: string[];
  previewVariant?: ServicePreviewVariant;
  customPreview?: React.ReactNode;
  palette?: CardColorPalette;
}

export interface StickyServicesStackProps
  extends React.HTMLAttributes<HTMLElement> {
  sectionEyebrow?: string;
  sectionTitle?: React.ReactNode;
  sectionIntro?: string;
  ctaLabel?: string;
  ctaHref?: string;
  onCtaClick?: React.MouseEventHandler<HTMLAnchorElement>;
  items?: ServiceStackItem[];
  cardCount?: number;
  theme?: StickyServicesTheme;
  enableStackDimming?: boolean;
  animatePreviews?: boolean;
}

export const CARD_PALETTES: CardColorPalette[] = [
  // 1. Clean Architectural Surface on #c5c5c5 + Black/Gold Badge
  {
    lightSurface: "bg-[#ebebed] text-zinc-950 border-zinc-400/60",
    darkSurface: "bg-[#0B0A08] text-zinc-50 border-[#ffc808]/25",
    lightGradient:
      "radial-gradient(80% 90% at 14% 14%, rgba(15, 23, 42, 0.05) 0%, rgba(244, 244, 246, 0.5) 55%, transparent 100%)",
    darkGradient:
      "radial-gradient(75% 85% at 15% 15%, rgba(255, 200, 8, 0.20) 0%, rgba(64, 64, 65, 0.16) 52%, transparent 100%)",
    spotlightColor: "rgba(15, 23, 42, 0.06)",
    accentDot: "bg-[#ffc808]",
    badgeClasses: "border-[#0b0b0e] bg-[#0b0b0e] text-[#ffc808]",
    numberGlow: "text-zinc-950",
  },
  // 2. Crisp Slate Surface on #c5c5c5 + Black/Gold Badge
  {
    lightSurface: "bg-[#e7e9ee] text-zinc-950 border-zinc-400/60",
    darkSurface: "bg-[#080B0F] text-zinc-50 border-cyan-400/20",
    lightGradient:
      "radial-gradient(80% 90% at 15% 15%, rgba(14, 165, 233, 0.08) 0%, rgba(241, 245, 249, 0.45) 55%, transparent 100%)",
    darkGradient:
      "radial-gradient(75% 85% at 15% 15%, rgba(34, 211, 238, 0.17) 0%, rgba(255, 200, 8, 0.07) 55%, transparent 100%)",
    spotlightColor: "rgba(14, 165, 233, 0.08)",
    accentDot: "bg-[#ffc808]",
    badgeClasses: "border-[#0b0b0e] bg-[#0b0b0e] text-[#ffc808]",
    numberGlow: "text-zinc-950",
  },
  // 3. Soft Mint-Grey Surface on #c5c5c5 + Black/Gold Badge
  {
    lightSurface: "bg-[#e7ecea] text-zinc-950 border-zinc-400/60",
    darkSurface: "bg-[#080D0B] text-zinc-50 border-emerald-400/20",
    lightGradient:
      "radial-gradient(80% 90% at 15% 15%, rgba(16, 185, 129, 0.08) 0%, rgba(240, 253, 250, 0.45) 55%, transparent 100%)",
    darkGradient:
      "radial-gradient(75% 85% at 15% 15%, rgba(16, 185, 129, 0.18) 0%, rgba(255, 200, 8, 0.08) 55%, transparent 100%)",
    spotlightColor: "rgba(16, 185, 129, 0.08)",
    accentDot: "bg-[#ffc808]",
    badgeClasses: "border-[#0b0b0e] bg-[#0b0b0e] text-[#ffc808]",
    numberGlow: "text-zinc-950",
  },
];

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface StickyServiceCardProps {
  item: ServiceStackItem;
  index: number;
  total: number;
  enableStackDimming: boolean;
  animatePreviews: boolean;
  prefersReducedMotion: boolean;
  isDarkForced: boolean;
}

function StickyServiceCard({
  item,
  index,
  total,
  enableStackDimming,
  animatePreviews,
  prefersReducedMotion,
  isDarkForced,
}: StickyServiceCardProps) {
  const cardRef = useRef<HTMLLIElement>(null);
  const headingId = useId();
  const isLast = index === total - 1;

  const palette = item.palette ?? CARD_PALETTES[index % CARD_PALETTES.length];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  const spotlightBg = useMotionTemplate`radial-gradient(560px circle at ${mouseX}px ${mouseY}px, ${palette.spotlightColor}, transparent 75%)`;

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.25,
  });

  const shouldDim = enableStackDimming && !prefersReducedMotion && !isLast;

  const overlayOpacity = useTransform(
    smoothProgress,
    [0.08, 0.88],
    shouldDim ? [0, 1] : [0, 0]
  );

  const cardScale = useTransform(
    smoothProgress,
    [0.08, 0.92],
    shouldDim ? [1, 0.968] : [1, 1]
  );

  const cardY = useTransform(
    smoothProgress,
    [0.08, 0.92],
    shouldDim ? [0, -14] : [0, 0]
  );

  const numberParallaxY = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -24]
  );

  const surfaceClasses = isDarkForced ? palette.darkSurface : palette.lightSurface;

  const dimOverlayClasses = isDarkForced
    ? "bg-[#050507]/70 backdrop-blur-[2px]"
    : "bg-zinc-900/12 backdrop-blur-[1px]";

  const stickyTopOffset = 88 + index * 20;

  return (
    <li
      ref={cardRef}
      className={cn(
        "sticky list-none px-3 sm:px-6 lg:px-10 xl:px-14",
        isLast ? "pb-4" : "mb-14 sm:mb-20 lg:mb-28"
      )}
      style={{
        top: `${stickyTopOffset}px`,
        zIndex: index + 1,
      }}
    >
      <motion.article
        aria-labelledby={headingId}
        onMouseMove={handleMouseMove}
        style={{
          scale: cardScale,
          y: cardY,
          transformOrigin: "top center",
        }}
        className={cn(
          "group relative flex min-h-[360px] sm:min-h-[400px] lg:min-h-[430px] w-full flex-col justify-center overflow-hidden rounded-2xl border shadow-[0_24px_60px_-20px_rgba(15,23,42,0.18)] will-change-transform",
          index > 0 && "shadow-[0_-16px_44px_rgba(15,23,42,0.14)]",
          surfaceClasses
        )}
      >
        {/* Top-edge dark accent line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-transparent via-[#0b0b0e]/35 to-transparent"
        />

        {/* Card mesh radial gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background: isDarkForced ? palette.darkGradient : palette.lightGradient,
          }}
        />

        {/* Mouse-tracking spotlight glow */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: spotlightBg }}
          />
        )}

        {/* Scroll stack dimming overlay */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: overlayOpacity }}
          className={cn("pointer-events-none absolute inset-0 z-20", dimOverlayClasses)}
        />

        {/* Main RTL Content Grid */}
        <div className="relative z-10 grid w-full grid-cols-1 gap-y-7 p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-x-8 lg:p-12">
          {/* Column 1 (Right in RTL): Large Editorial Number + Black/Gold Category Pill */}
          <div className="flex flex-row items-center justify-between gap-4 lg:col-span-3 lg:flex-col lg:items-start lg:justify-start">
            <div className="overflow-hidden">
              <motion.span
                style={{ y: numberParallaxY }}
                initial={
                  prefersReducedMotion
                    ? false
                    : { y: "40%", opacity: 0, filter: "blur(6px)" }
                }
                whileInView={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
                className={cn(
                  "block text-[4rem] leading-[0.88] font-black tracking-tight tabular-nums select-none sm:text-[5.5rem] lg:text-[7rem]",
                  palette.numberGlow
                )}
                aria-hidden="true"
              >
                {item.indexLabel ?? String(index + 1)}
              </motion.span>
            </div>

            <motion.span
              initial={prefersReducedMotion ? false : { y: 18, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: 0.05,
                ease: EDITORIAL_EASE,
              }}
              className={cn(
                "inline-flex items-center gap-2 rounded-2xl border px-3.5 py-1.5 text-xs font-extrabold shadow-sm sm:text-[13px]",
                palette.badgeClasses
              )}
            >
              <motion.span
                animate={
                  animatePreviews && !prefersReducedMotion
                    ? { scale: [1, 1.35, 1], opacity: [0.75, 1, 0.75] }
                    : undefined
                }
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={cn("h-2 w-2 rounded-sm", palette.accentDot)}
              />
              {item.category}
            </motion.span>
          </div>

          {/* Column 2 (Center in RTL): Headline, Justified Description & Service Highlights */}
          <div className="flex flex-col text-right lg:col-span-5">
            <div className="overflow-hidden">
              <motion.h3
                id={headingId}
                initial={
                  prefersReducedMotion
                    ? false
                    : { y: "28%", opacity: 0, filter: "blur(4px)" }
                }
                whileInView={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: 0.08,
                  ease: EDITORIAL_EASE,
                }}
                className="text-xl sm:text-2xl lg:text-3xl font-black text-zinc-950 leading-[1.35]"
              >
                {item.headline}
              </motion.h3>
            </div>

            <motion.p
              initial={prefersReducedMotion ? false : { y: 14, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.62,
                delay: 0.14,
                ease: EDITORIAL_EASE,
              }}
              className="mt-4 text-sm sm:text-[15.5px] leading-8 font-light text-zinc-700"
            >
              {item.description}
            </motion.p>

            {item.highlights && item.highlights.length > 0 && (
              <motion.div
                initial={prefersReducedMotion ? false : { y: 12, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: 0.2,
                  ease: EDITORIAL_EASE,
                }}
                className="mt-6 flex flex-wrap gap-2"
              >
                {item.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-xl border border-zinc-200 bg-zinc-100 px-3 py-1.5 text-xs font-bold text-zinc-800"
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>
            )}
          </div>

          {/* Column 3 (Left in RTL): Interactive / Animated SVG Preview Box */}
          <div className="lg:col-span-4">
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { y: 18, scale: 0.96, opacity: 0 }
              }
              whileInView={{ y: 0, scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={
                prefersReducedMotion ? undefined : { y: -4, scale: 1.015 }
              }
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 24,
                delay: 0.12,
              }}
              className="w-full"
            >
              {item.customPreview}
            </motion.div>
          </div>
        </div>
      </motion.article>
    </li>
  );
}

export const StickyServicesStack = React.forwardRef<
  HTMLElement,
  StickyServicesStackProps
>(
  (
    {
      sectionEyebrow = "خدمات تخصصی ما",
      sectionTitle,
      sectionIntro = "طراحی مهندسی، ساخت مستقیم در کارگاه اختصاصی و پشتیبانی کامل تا پایان نمایشگاه.",
      ctaLabel = "دریافت مشاوره و استعلام قیمت",
      ctaHref = "#contact",
      onCtaClick,
      items = [],
      cardCount,
      theme = "light",
      enableStackDimming = true,
      animatePreviews = true,
      className,
      ...rest
    },
    ref
  ) => {
    const prefersReducedMotion = Boolean(useReducedMotion());
    const sectionTitleId = useId();
    const containerRef = useRef<HTMLElement>(null);

    const isDarkForced = theme === "dark";

    const { scrollYProgress } = useScroll({
      target: containerRef,
      offset: ["start start", "end end"],
    });

    const scaleX = useSpring(scrollYProgress, {
      stiffness: 180,
      damping: 30,
      restDelta: 0.001,
    });

    const clampedCount =
      typeof cardCount === "number" && Number.isFinite(cardCount)
        ? Math.max(1, Math.min(items.length, Math.round(cardCount)))
        : items.length;
    const visibleItems = items.slice(0, clampedCount);

    return (
      <section
        ref={(node) => {
          (containerRef as React.MutableRefObject<HTMLElement | null>).current =
            node;
          if (typeof ref === "function") ref(node);
          else if (ref)
            (ref as React.MutableRefObject<HTMLElement | null>).current = node;
        }}
        aria-labelledby={sectionTitleId}
        className={cn(
          "relative w-full bg-[#c5c5c5] bg-dark-dots border-t border-zinc-400/50 py-14 sm:py-24 antialiased",
          className
        )}
        {...rest}
      >
        {/* Top sticky scroll progress bar */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="sticky top-0 z-40 h-[3px] w-full origin-right bg-[#0b0b0e]"
          />
        )}

        {/* Editorial Section Header (Full-Width) */}
        <header className="grid w-full grid-cols-1 gap-y-5 px-4 pb-10 sm:px-6 sm:pb-16 lg:grid-cols-12 lg:items-end lg:gap-x-8 lg:px-10 xl:px-14">
          <div className="lg:col-span-6 text-right">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold px-3.5 py-1.5 rounded-2xl bg-[#0b0b0e] text-[#ffc808] mb-3.5 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-sm bg-[#ffc808]" />
              {sectionEyebrow}
            </span>
            <h2
              id={sectionTitleId}
              className="text-2xl sm:text-4xl font-black text-zinc-950 leading-tight"
            >
              {sectionTitle}
            </h2>
          </div>

          <div className="lg:col-span-4 text-right">
            <p className="text-xs sm:text-sm leading-7 font-light text-zinc-800">
              {sectionIntro}
            </p>
          </div>

          <div className="lg:col-span-2 lg:flex lg:justify-end">
            {ctaLabel && (
              <motion.a
                whileHover={prefersReducedMotion ? undefined : { x: -3 }}
                href={ctaHref}
                onClick={onCtaClick}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#0b0b0e] px-4 py-2.5 text-xs sm:text-[13px] font-extrabold text-[#ffc808] hover:bg-zinc-800 shadow-md transition-all"
              >
                <span>{ctaLabel}</span>
                <span aria-hidden="true">↖</span>
              </motion.a>
            )}
          </div>
        </header>

        <ol className="relative m-0 flex flex-col p-0">
          {visibleItems.map((item, idx) => (
            <StickyServiceCard
              key={item.id}
              item={item}
              index={idx}
              total={visibleItems.length}
              enableStackDimming={enableStackDimming}
              animatePreviews={animatePreviews}
              prefersReducedMotion={prefersReducedMotion}
              isDarkForced={isDarkForced}
            />
          ))}
        </ol>
      </section>
    );
  }
);

StickyServicesStack.displayName = "StickyServicesStack";

export default StickyServicesStack;

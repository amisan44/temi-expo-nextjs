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
  // 1. Temi Solar Gold & Obsidian (#ffc808 + #070709)
  {
    lightSurface: "bg-[#FCF9F2] text-zinc-950 border-black/10",
    darkSurface: "bg-[#0B0A08] text-zinc-50 border-[#ffc808]/25",
    lightGradient:
      "radial-gradient(80% 90% at 14% 14%, rgba(255, 200, 8, 0.45) 0%, rgba(254, 240, 138, 0.25) 50%, transparent 100%)",
    darkGradient:
      "radial-gradient(75% 85% at 15% 15%, rgba(255, 200, 8, 0.20) 0%, rgba(64, 64, 65, 0.16) 52%, transparent 100%)",
    spotlightColor: "rgba(255, 200, 8, 0.16)",
    accentDot: "bg-[#ffc808]",
    badgeClasses:
      "border-[#ffc808]/35 bg-[#ffc808]/12 text-[#ffc808]",
    numberGlow: "text-[#ffc808]/90 drop-shadow-[0_0_28px_rgba(255,200,8,0.18)]",
  },
  // 2. Architectural Cyan & Smoked Charcoal
  {
    lightSurface: "bg-[#F2FAFD] text-zinc-950 border-black/10",
    darkSurface: "bg-[#080B0F] text-zinc-50 border-cyan-400/20",
    lightGradient:
      "radial-gradient(80% 90% at 15% 15%, rgba(103, 232, 249, 0.55) 0%, rgba(186, 230, 253, 0.3) 50%, transparent 100%)",
    darkGradient:
      "radial-gradient(75% 85% at 15% 15%, rgba(34, 211, 238, 0.17) 0%, rgba(255, 200, 8, 0.07) 55%, transparent 100%)",
    spotlightColor: "rgba(34, 211, 238, 0.14)",
    accentDot: "bg-cyan-400",
    badgeClasses:
      "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
    numberGlow: "text-cyan-100/90 drop-shadow-[0_0_28px_rgba(34,211,238,0.16)]",
  },
  // 3. Emerald Mint & Deep Obsidian
  {
    lightSurface: "bg-[#F3FAF8] text-zinc-950 border-black/10",
    darkSurface: "bg-[#080D0B] text-zinc-50 border-emerald-400/20",
    lightGradient:
      "radial-gradient(80% 90% at 15% 15%, rgba(110, 231, 183, 0.55) 0%, rgba(165, 243, 252, 0.3) 50%, transparent 100%)",
    darkGradient:
      "radial-gradient(75% 85% at 15% 15%, rgba(16, 185, 129, 0.18) 0%, rgba(255, 200, 8, 0.08) 55%, transparent 100%)",
    spotlightColor: "rgba(16, 185, 129, 0.14)",
    accentDot: "bg-emerald-400",
    badgeClasses:
      "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
    numberGlow: "text-emerald-100/90 drop-shadow-[0_0_28px_rgba(16,185,129,0.16)]",
  },
];

function NoiseTextureOverlay({
  isDarkForced,
  isLightForced,
}: {
  isDarkForced: boolean;
  isLightForced: boolean;
}) {
  const filterId = useId();
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-[2] overflow-hidden mix-blend-overlay",
        isDarkForced
          ? "opacity-[0.22]"
          : isLightForced
            ? "opacity-[0.28]"
            : "opacity-[0.28] dark:opacity-[0.22]"
      )}
    >
      <svg className="h-full w-full">
        <filter id={filterId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${filterId})`} />
      </svg>
    </div>
  );
}

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface StickyServiceCardProps {
  item: ServiceStackItem;
  index: number;
  total: number;
  enableStackDimming: boolean;
  animatePreviews: boolean;
  prefersReducedMotion: boolean;
  isDarkForced: boolean;
  isLightForced: boolean;
}

function StickyServiceCard({
  item,
  index,
  total,
  enableStackDimming,
  animatePreviews,
  prefersReducedMotion,
  isDarkForced,
  isLightForced,
}: StickyServiceCardProps) {
  const cardRef = useRef<HTMLLIElement>(null);
  const headingId = useId();
  const isLast = index === total - 1;

  const palette = item.palette ?? CARD_PALETTES[index % CARD_PALETTES.length];

  // Mouse-tracking spotlight motion values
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

  const surfaceClasses = isDarkForced
    ? palette.darkSurface
    : isLightForced
      ? palette.lightSurface
      : palette.darkSurface;

  const dimOverlayClasses = isDarkForced
    ? "bg-[#050507]/70 backdrop-blur-[2px]"
    : "bg-zinc-900/14 backdrop-blur-[1px]";

  // Slight offset below fixed navbar so sticky cards stack visibly with layered top edges
  const stickyTopOffset = 76 + index * 14;

  return (
    <li
      ref={cardRef}
      className="sticky list-none px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8"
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
          "group relative mx-auto w-full max-w-7xl overflow-hidden rounded-[28px] sm:rounded-[34px] border backdrop-blur-2xl will-change-transform",
          index > 0 && "shadow-[0_-22px_60px_rgba(0,0,0,0.82)]",
          surfaceClasses
        )}
      >
        {/* Top-edge subtle glass highlight line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[#ffc808]/45 to-transparent opacity-80"
        />

        {/* Card mesh radial gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background: isLightForced
              ? palette.lightGradient
              : palette.darkGradient,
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

        {/* Premium noise texture layer */}
        <NoiseTextureOverlay
          isDarkForced={isDarkForced}
          isLightForced={isLightForced}
        />

        {/* Scroll stack dimming overlay */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: overlayOpacity }}
          className={cn(
            "pointer-events-none absolute inset-0 z-20",
            dimOverlayClasses
          )}
        />

        {/* Main RTL Content Grid */}
        <div className="relative z-10 grid w-full grid-cols-1 gap-y-7 p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-x-8 lg:p-12">
          {/* Column 1 (Right in RTL): Large Editorial Number + Category Pill */}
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
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-extrabold backdrop-blur-md sm:text-[13px]",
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
                className={cn("h-2 w-2 rounded-full", palette.accentDot)}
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
                className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-[1.35]"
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
              className="mt-4 text-sm sm:text-[15.5px] leading-8 font-light text-zinc-300"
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
                    className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-zinc-200"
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
      theme = "dark",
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
    const isLightForced = theme === "light";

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
          "relative w-full bg-[#070709] bg-dark-dots border-t border-white/[0.07] py-16 sm:py-24 antialiased",
          className
        )}
        {...rest}
      >
        {/* Top sticky scroll progress bar */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="sticky top-0 z-40 h-[2px] w-full origin-right bg-gradient-to-l from-[#ffc808] via-amber-300 to-cyan-400 opacity-85"
          />
        )}

        {/* Editorial Section Header */}
        <header className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-y-5 px-4 pb-12 sm:px-6 sm:pb-16 lg:grid-cols-12 lg:items-end lg:gap-x-8 lg:px-8">
          <div className="lg:col-span-6 text-right">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold px-3.5 py-1.5 rounded-full glass-pill-dark text-[#ffc808] mb-3.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ffc808]" />
              {sectionEyebrow}
            </span>
            <h2
              id={sectionTitleId}
              className="text-2xl sm:text-4xl font-black text-white leading-tight"
            >
              {sectionTitle ?? (
                <>
                  خدمات غرفه‌سازی <span className="text-[#ffc808]">تمی اکسپو</span>
                </>
              )}
            </h2>
          </div>

          <div className="lg:col-span-4 text-right">
            <p className="text-xs sm:text-sm leading-7 font-light text-zinc-400">
              {sectionIntro}
            </p>
          </div>

          <div className="lg:col-span-2 lg:flex lg:justify-end">
            {ctaLabel && (
              <motion.a
                whileHover={prefersReducedMotion ? undefined : { x: -3 }}
                href={ctaHref}
                onClick={onCtaClick}
                className="inline-flex items-center gap-2 rounded-xl border border-[#ffc808]/40 bg-[#ffc808]/10 px-4 py-2.5 text-xs sm:text-[13px] font-extrabold text-[#ffc808] hover:bg-[#ffc808] hover:text-[#0b0b0e] transition-all"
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
              isLightForced={isLightForced}
            />
          ))}
        </ol>
      </section>
    );
  }
);

StickyServicesStack.displayName = "StickyServicesStack";

export default StickyServicesStack;

"use client";

import React, { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Download,
  Expand,
  Images,
  Layers,
  Maximize2,
  Minimize2,
  Orbit,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Sun,
  X,
} from "lucide-react";
import { BoothScene, ASSEMBLY_DURATION } from "@/scene/BoothScene";
import type { CameraPreset, LightingMode } from "@/scene/BoothScene";
import { REFERENCE_ITEMS } from "@/data/references";

const CAMERA_PRESETS: { id: CameraPreset; label: string }[] = [
  { id: "hero", label: "قهرمان" },
  { id: "front", label: "جلو" },
  { id: "left", label: "ضلع" },
  { id: "inside", label: "داخل" },
];

const CHAPTERS = [
  { end: 1.15, title: "آماده‌سازی فونداسیون و کف غرفه", en: "01 / FOUNDATION" },
  { end: 3.55, title: "دیوارها از بالا، چپ و راست به هم می‌رسند", en: "02 / WALLS & STRUCTURE" },
  { end: 5.65, title: "نصب کنسول سقفی و قفل شدن باندهای برند", en: "03 / CANOPY & BRANDING" },
  { end: 7.55, title: "فریم‌ها، مش‌بندی، چراغ‌ها و پنل‌های نما", en: "04 / FACADE & LIGHTING" },
  { end: 10.45, title: "پرواز دکوراسیون و چیدمان فضای داخلی", en: "05 / INTERIOR STYLING" },
  { end: Infinity, title: "غرفه کامل شد — چرخش آزاد ۳۶۰ درجه", en: "06 / INTERACTIVE 360°" },
];

function faNum(n: number) {
  return n.toLocaleString("fa-IR");
}

export const BoothHeroStage: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<BoothScene | null>(null);
  const stageWrapRef = useRef<HTMLDivElement>(null);
  const lastTimeUiRef = useRef(-1);
  const lastPlayingRef = useRef<boolean | null>(null);
  const playingRef = useRef(true);
  const resumeAfterModalRef = useRef(false);

  const renderBtnRef = useRef<HTMLButtonElement>(null);
  const closeModalBtnRef = useRef<HTMLButtonElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [ready, setReady] = useState(false);
  const [loadPct, setLoadPct] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [timeSec, setTimeSec] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [cutaway, setCutaway] = useState(false);
  const [lighting, setLighting] = useState<LightingMode>("warm");
  const [preset, setPreset] = useState<CameraPreset>("hero");
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [rendersOpen, setRendersOpen] = useState(false);
  const [renderIdx, setRenderIdx] = useState(1);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    let instance: BoothScene | null = null;
    try {
      instance = new BoothScene(el, {
        onTime: (sec, isPlaying) => {
          playingRef.current = isPlaying;
          const changedPlay = isPlaying !== lastPlayingRef.current;
          if (
            changedPlay ||
            Math.abs(sec - lastTimeUiRef.current) >= 0.06 ||
            sec === 0 ||
            sec >= ASSEMBLY_DURATION
          ) {
            lastTimeUiRef.current = sec;
            lastPlayingRef.current = isPlaying;
            setTimeSec(sec);
            setPlaying(isPlaying);
          }
        },
        onLoadProgress: (v) => setLoadPct(Math.round(v * 100)),
        onReady: () => setReady(true),
        onError: (msg) => setError(msg),
      });
      sceneRef.current = instance;
    } catch (e) {
      console.error(e);
      setError("مرورگر شما از WebGL پشتیبانی نمی‌کند؛ تصویر مرجع غرفه نمایش داده شده است.");
    }
    return () => {
      instance?.dispose();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    if (!rendersOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    resumeAfterModalRef.current = playingRef.current;
    if (playingRef.current) sceneRef.current?.togglePlay();

    const focusTimer = window.setTimeout(() => closeModalBtnRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setRendersOpen(false);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setRenderIdx((i) => (i + 1) % REFERENCE_ITEMS.length);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setRenderIdx((i) => (i - 1 + REFERENCE_ITEMS.length) % REFERENCE_ITEMS.length);
      } else if (e.key === "Home") {
        e.preventDefault();
        setRenderIdx(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setRenderIdx(REFERENCE_ITEMS.length - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      if (resumeAfterModalRef.current && !playingRef.current) sceneRef.current?.togglePlay();
      renderBtnRef.current?.focus();
    };
  }, [rendersOpen]);

  useEffect(() => {
    if (!rendersOpen) return;
    thumbRefs.current[renderIdx]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [renderIdx, rendersOpen]);

  const handleReplay = () => {
    if (cutaway) {
      setCutaway(false);
      sceneRef.current?.setCutaway(false);
    }
    sceneRef.current?.replay();
  };

  const togglePlay = () => sceneRef.current?.togglePlay();

  const jumpChapter = (sec: number) => {
    if (cutaway) {
      setCutaway(false);
      sceneRef.current?.setCutaway(false);
    }
    sceneRef.current?.seekTime(sec, true);
  };

  const jumpToComplete = () => sceneRef.current?.seekTime(ASSEMBLY_DURATION, false);

  const handleScrub = (value: number) => sceneRef.current?.seekTime(value / 100, false);

  const toggleAutoRotate = () => {
    const next = !autoRotate;
    setAutoRotate(next);
    sceneRef.current?.setAutoRotate(next);
  };

  const toggleCutaway = () => {
    const next = !cutaway;
    setCutaway(next);
    if (next && timeSec < ASSEMBLY_DURATION - 0.1)
      sceneRef.current?.seekTime(ASSEMBLY_DURATION, false);
    sceneRef.current?.setCutaway(next);
    if (next) {
      setPreset("inside");
      sceneRef.current?.goToPreset("inside");
    }
  };

  const toggleLighting = () => {
    const next: LightingMode = lighting === "warm" ? "studio" : "warm";
    setLighting(next);
    sceneRef.current?.setLightingMode(next);
  };

  const selectPreset = (p: CameraPreset) => {
    setPreset(p);
    if (timeSec < ASSEMBLY_DURATION - 0.1)
      sceneRef.current?.seekTime(ASSEMBLY_DURATION, false);
    if (p !== "inside" && cutaway) {
      setCutaway(false);
      sceneRef.current?.setCutaway(false);
    }
    sceneRef.current?.goToPreset(p);
  };

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await stageWrapRef.current?.requestFullscreen();
    } catch {
      setIsFullscreen(false);
    }
  };

  const openRenders = () => {
    setRenderIdx((prev) => (prev >= 0 ? prev : 1));
    setRendersOpen(true);
  };

  const chapter = CHAPTERS.find((c) => timeSec < c.end) || CHAPTERS[CHAPTERS.length - 1];
  const isComplete = timeSec >= ASSEMBLY_DURATION - 0.05;
  const pct = Math.round((timeSec / ASSEMBLY_DURATION) * 100);
  const secLabel = (Math.round(timeSec * 10) / 10).toLocaleString("fa-IR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  const currentRender = REFERENCE_ITEMS[renderIdx];

  return (
    <>
      <div
        ref={stageWrapRef}
        dir="rtl"
        className={`relative w-full overflow-hidden rounded-[28px] glass-box-gold flex flex-col justify-between ${
          isFullscreen
            ? "h-[100dvh] rounded-none bg-[#070709]"
            : "h-[520px] sm:h-[580px] lg:h-[630px] bg-[#070709]"
        }`}
      >
        {/* 3D Canvas Area */}
        <div className="relative flex-1 min-h-0 w-full">
          {/* Soft vignette */}
          <div
            className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(7,7,9,0.68)_100%)]"
            aria-hidden="true"
          />

          {(!ready || error) && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/poster-fallback.jpg"
                alt="رندر اصلی نمای غرفه اکووات در نمایشگاه برق"
                className="h-full w-full object-contain p-6 opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-[#070709]/50" />
            </div>
          )}

          <div
            ref={mountRef}
            role="region"
            tabIndex={0}
            aria-label="مدل سه‌بعدی تعاملی غرفه اکووات؛ برای چرخش با ماوس بکشید یا از کلیدهای جهت‌نما استفاده کنید"
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") {
                e.preventDefault();
                sceneRef.current?.rotateBy(0.14);
              }
              if (e.key === "ArrowRight") {
                e.preventDefault();
                sceneRef.current?.rotateBy(-0.14);
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                sceneRef.current?.rotateBy(0, 0.09);
              }
              if (e.key === "ArrowDown") {
                e.preventDefault();
                sceneRef.current?.rotateBy(0, -0.09);
              }
            }}
            className="h-full w-full cursor-grab outline-none focus-visible:ring-2 focus-visible:ring-[#ffc808] active:cursor-grabbing"
          />

          {/* Loading Progress */}
          {!ready && !error && (
            <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/15 bg-[#0c0c10]/90 px-5 py-3 text-center backdrop-blur-md">
              <p className="text-xs sm:text-sm font-bold text-white">
                در حال آماده‌سازی مدل سه‌بعدی…
              </p>
              <div className="mt-2 h-1.5 w-44 overflow-hidden rounded-2xl bg-white/10" dir="ltr">
                <div
                  className="h-full bg-[#ffc808] transition-all duration-200"
                  style={{ width: `${loadPct}%` }}
                />
              </div>
            </div>
          )}

          {error && (
            <div className="absolute left-1/2 top-4 z-20 -translate-x-1/2 rounded-xl border border-amber-300/40 bg-[#241e13]/95 px-4 py-2 text-xs text-amber-100 backdrop-blur-md">
              {error}
            </div>
          )}

          {/* Top Bar: Live Chapter Status (Left) + Replay & Cutaway Quick Actions (Right) */}
          <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex flex-wrap items-start justify-between gap-2 sm:inset-x-4 sm:top-4">
            {/* Quick Actions */}
            <div className="pointer-events-auto flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-2xl bg-[#ffc808] px-3.5 text-[11px] sm:text-xs font-black text-[#0b0b0e] shadow-gold hover:bg-[#ffd235] transition-all"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>پخش دوباره تیزر</span>
              </button>
              <button
                type="button"
                onClick={toggleCutaway}
                aria-pressed={cutaway}
                className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-2xl border px-3 text-[11px] sm:text-xs font-bold backdrop-blur-md transition-all ${
                  cutaway
                    ? "border-[#ffc808] bg-[#ffc808]/25 text-[#ffc808]"
                    : "border-white/20 bg-black/65 text-zinc-100 hover:border-[#ffc808]/50"
                }`}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{cutaway ? "نمایش سقف" : "دیدن داخل غرفه"}</span>
              </button>
            </div>

            {/* Live Chapter Pill */}
            <div className="max-w-full">
              <div className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-black/75 px-3 py-1.5 backdrop-blur-xl max-w-full">
                <span
                  className={`h-2 w-2 shrink-0 rounded-sm ${
                    isComplete
                      ? "bg-emerald-400"
                      : playing
                      ? "bg-[#ffc808] shadow-[0_0_12px_#ffc808]"
                      : "bg-white/70"
                  }`}
                />
                <span className="text-[10.5px] sm:text-[11px] font-bold text-zinc-100 truncate">{chapter.title}</span>
                {ready && (
                  <span className="text-[11px] font-extrabold text-[#ffc808] shrink-0">
                    {faNum(pct)}٪
                  </span>
                )}
              </div>
              <p
                className="mt-1 hidden text-left text-[10px] font-bold tracking-[0.16em] text-zinc-400 sm:block"
                dir="ltr"
              >
                {chapter.en} · {secLabel}s
              </p>
            </div>
          </div>

          {/* Left Floating Rail: Camera Presets + 18 PDF Renders Popup */}
          <div className="absolute bottom-3 left-3 z-20 flex flex-row items-center gap-1 rounded-2xl border border-white/15 bg-black/78 p-1.5 shadow-lg backdrop-blur-xl sm:bottom-4 sm:left-4 sm:flex-col sm:items-stretch">
            <span className="hidden px-2 pb-1 pt-0.5 text-center text-[10px] font-bold text-zinc-400 sm:block">
              زاویه دوربین
            </span>
            {CAMERA_PRESETS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectPreset(item.id)}
                aria-pressed={preset === item.id}
                className={`h-8 sm:h-9 cursor-pointer rounded-xl px-2.5 text-[11px] sm:text-xs font-extrabold transition-all ${
                  preset === item.id
                    ? "bg-[#ffc808] text-[#0b0b0e] shadow-sm"
                    : "text-zinc-200 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="mx-0.5 hidden h-px bg-white/15 sm:my-1 sm:block" aria-hidden="true" />

            <button
              ref={renderBtnRef}
              type="button"
              onClick={openRenders}
              aria-haspopup="dialog"
              aria-expanded={rendersOpen}
              title="مشاهده ۱۸ رندر اصلی غرفه در پنجره پاپاپ"
              className="inline-flex h-8 sm:h-9 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#ffc808]/40 bg-[#ffc808]/15 px-2.5 text-[11px] sm:text-xs font-black text-[#ffc808] hover:bg-[#ffc808] hover:text-[#0b0b0e] transition-all"
            >
              <Images className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>رندرها</span>
            </button>
          </div>
        </div>

        {/* Bottom Scrubbable Player Dock */}
        <div
          className="relative z-30 border-t border-white/10 bg-[#0d0d12]/95 px-3 py-2.5 backdrop-blur-2xl sm:px-4 sm:py-3"
          role="region"
          aria-label="پلیر تیزر سه‌بعدی غرفه"
        >
          {/* Timeline Range */}
          <div className="flex items-center gap-2.5" dir="ltr">
            <label htmlFor="teaser-timeline" className="text-[11px] font-bold text-zinc-400">
              شروع
            </label>
            <input
              id="teaser-timeline"
              type="range"
              min={0}
              max={Math.round(ASSEMBLY_DURATION * 100)}
              value={Math.round(timeSec * 100)}
              onChange={(e) => handleScrub(Number(e.target.value))}
              aria-label="نوار زمان تیزر شکل‌گیری غرفه"
              dir="ltr"
              className="timeline-range h-5 flex-1 cursor-pointer appearance-none bg-transparent"
              style={{ "--range-pct": `${pct}%` } as CSSProperties}
            />
            <span className="text-[11px] font-bold text-[#ffc808]">تکمیل</span>
          </div>

          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? "توقف تیزر" : "ادامه پخش تیزر"}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-[#ffc808] px-3 text-xs font-black text-[#0b0b0e] hover:bg-[#ffd235]"
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{playing ? "توقف" : isComplete ? "بازپخش" : "پخش"}</span>
              </button>

              <div
                className="flex items-center rounded-xl border border-white/15 bg-black/40 p-0.5"
                role="group"
                aria-label="پرش به مرحله از تیزر"
              >
                {(
                  [
                    {
                      key: "walls",
                      label: "دیوارها",
                      mobileLabel: "دیوار",
                      sec: 1.0,
                      active: timeSec >= 1.0 && timeSec < 3.6,
                    },
                    {
                      key: "roof",
                      label: "سقف و نما",
                      mobileLabel: "سقف",
                      sec: 3.6,
                      active: timeSec >= 3.6 && timeSec < 7.4,
                    },
                    {
                      key: "decor",
                      label: "دکوراسیون",
                      mobileLabel: "دکور",
                      sec: 7.4,
                      active: timeSec >= 7.4 && !isComplete,
                    },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => jumpChapter(m.sec)}
                    aria-pressed={m.active}
                    className={`h-8 cursor-pointer rounded-lg px-2 text-[11px] font-bold transition-colors sm:px-2.5 ${
                      m.active
                        ? "bg-[#ffc808] text-[#0b0b0e]"
                        : "text-zinc-300 hover:bg-white/10"
                    }`}
                  >
                    <span className="sm:hidden">{m.mobileLabel}</span>
                    <span className="hidden sm:inline">{m.label}</span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={jumpToComplete}
                title="رد کردن تیزر و دیدن مدل کامل"
                className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-xl bg-white/[0.07] px-2.5 text-[11px] font-bold text-zinc-200 hover:bg-white/15"
              >
                <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden xl:inline">نمای کامل</span>
              </button>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={toggleAutoRotate}
                aria-pressed={autoRotate}
                title="چرخش خودکار مدل پس از پایان تیزر"
                className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-xs font-semibold ${
                  autoRotate
                    ? "bg-[#ffc808]/20 text-[#ffc808]"
                    : "bg-white/[0.06] text-zinc-300 hover:bg-white/10"
                }`}
              >
                <Orbit className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={toggleCutaway}
                aria-pressed={cutaway}
                title="برداشتن سقف برای دیدن پلان داخلی"
                aria-label="برداشتن سقف غرفه"
                className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl ${
                  cutaway
                    ? "bg-[#ffc808]/20 text-[#ffc808]"
                    : "bg-white/[0.06] text-zinc-300 hover:bg-white/10"
                }`}
              >
                <Expand className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={toggleLighting}
                aria-pressed={lighting === "studio"}
                title={
                  lighting === "warm"
                    ? "تغییر به نور استودیویی سفید"
                    : "تغییر به نور گرم نمایشگاه"
                }
                aria-label="تغییر حالت نورپردازی"
                className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl ${
                  lighting === "studio"
                    ? "bg-[#ffc808]/20 text-[#ffc808]"
                    : "bg-white/[0.06] text-zinc-300 hover:bg-white/10"
                }`}
              >
                <Sun className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={toggleFullscreen}
                title={isFullscreen ? "خروج از تمام‌صفحه" : "تمام‌صفحه"}
                aria-label={isFullscreen ? "خروج از تمام‌صفحه" : "تمام‌صفحه کردن مدل سه‌بعدی"}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-white/[0.06] text-zinc-300 hover:bg-white/10"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-4 w-4" />
                ) : (
                  <Maximize2 className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() => sceneRef.current?.captureImage()}
                title="ذخیره تصویر نمای فعلی"
                aria-label="ذخیره تصویر نمای فعلی"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-white/[0.06] text-zinc-300 hover:bg-white/10"
              >
                <Camera className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Reference renders popup modal (18 pages) */}
      {rendersOpen && (
        <div
          dir="rtl"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="renders-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setRendersOpen(false);
          }}
        >
          <div className="flex max-h-[94dvh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#101015] shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6 sm:py-4">
              <div>
                <h2
                  id="renders-modal-title"
                  className="text-base font-extrabold text-white sm:text-xl"
                >
                  رندرهای اصلی طرح غرفه اکووات
                </h2>
                <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
                  مقایسه با مدل سه‌بعدی تعاملی · ۱۸ صفحه از فایل مرجع
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={currentRender.src}
                  download={`ecowat-render-page-${currentRender.page}.webp`}
                  aria-label="دانلود رندر فعلی"
                  title="دانلود رندر"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-2xl bg-white/10 px-3.5 text-xs font-bold text-zinc-100 hover:bg-[#ffc808] hover:text-[#0b0b0e] transition-colors"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">دانلود</span>
                </a>
                <button
                  ref={closeModalBtnRef}
                  type="button"
                  onClick={() => setRendersOpen(false)}
                  aria-label="بستن پنجره رندرها"
                  className="grid h-10 w-10 cursor-pointer place-items-center rounded-2xl bg-white/10 text-white hover:bg-[#ffc808] hover:text-[#0b0b0e] transition-colors"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#070709] px-2 py-3 sm:px-16 sm:py-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={currentRender.src}
                alt={`${currentRender.title} — رندر مرجع غرفه اکووات`}
                className="max-h-[54dvh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
              />
              <div className="pointer-events-none absolute bottom-5 right-4 rounded-2xl border border-white/15 bg-black/75 px-3 py-1.5 text-xs font-bold text-zinc-100 backdrop-blur-md sm:right-6">
                {currentRender.title} · صفحه {faNum(currentRender.page)}
              </div>

              <button
                type="button"
                onClick={() =>
                  setRenderIdx((i) => (i - 1 + REFERENCE_ITEMS.length) % REFERENCE_ITEMS.length)
                }
                aria-label="رندر قبلی"
                className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-2xl border border-white/20 bg-black/70 text-white backdrop-blur-md hover:bg-[#ffc808] hover:text-[#0b0b0e] sm:right-4"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setRenderIdx((i) => (i + 1) % REFERENCE_ITEMS.length)}
                aria-label="رندر بعدی"
                className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-2xl border border-white/20 bg-black/70 text-white backdrop-blur-md hover:bg-[#ffc808] hover:text-[#0b0b0e] sm:left-4"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            </div>

            <div
              ref={stripRef}
              className="filmstrip-scroll flex gap-2.5 overflow-x-auto border-t border-white/10 bg-[#101015] px-4 py-3"
              role="list"
              aria-label="انتخاب صفحه رندر"
            >
              {REFERENCE_ITEMS.map((item, i) => {
                const active = i === renderIdx;
                return (
                  <button
                    key={item.page}
                    ref={(el) => {
                      thumbRefs.current[i] = el;
                    }}
                    type="button"
                    role="listitem"
                    aria-current={active ? "true" : undefined}
                    aria-label={`صفحه ${faNum(item.page)}: ${item.title}`}
                    onClick={() => setRenderIdx(i)}
                    className={`w-28 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 text-right sm:w-32 transition-all ${
                      active
                        ? "border-[#ffc808] bg-[#ffc808]/10"
                        : "border-transparent bg-white/[0.03] hover:border-white/25"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.src}
                      alt=""
                      loading="lazy"
                      className="aspect-[2000/1369] w-full object-cover"
                    />
                    <span
                      className={`block px-2 py-1.5 text-xs font-bold ${
                        active ? "text-[#ffc808]" : "text-zinc-300"
                      }`}
                    >
                      صفحه {faNum(item.page)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

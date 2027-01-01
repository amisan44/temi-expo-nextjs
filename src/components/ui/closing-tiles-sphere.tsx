"use client";

/*
 * 3D Spherical Tile Field Backdrop inspired by ClosingTiles (floo.design / Andrii Boichuk, MIT).
 * Renders a turning chessboard of exhibition booth photographs on the inside of a 3D sphere,
 * supporting drag inertia, tile click zoom preview, and safe-zone wash around central content.
 */

import React, { useEffect, useRef, useState } from "react";

export type ClosingBoothTile = {
  src: string;
  title?: string;
  tag?: string;
};

export const DEFAULT_BOOTH_SPHERE_TILES: ClosingBoothTile[] = [
  { src: "/images/rahbar-backdrop.webp", title: "غرفه اختصاصی راهبر", tag: "نمایشگاه بین‌المللی تهران" },
  { src: "/images/ecowat/ecowat-1.webp", title: "غرفه اختصاصی اکووات (ECOWAT)", tag: "نمایشگاه صنعت برق تهران" },
  { src: "/images/ecowat/ecowat-2.webp", title: "نمای ورودی و کنسول اکووات", tag: "طراحی و اجرای تمی اکسپو" },
  { src: "/images/ecowat/ecowat-3.webp", title: "فضای مذاکره VIP اکووات", tag: "۱۴۴ مترمربع" },
  { src: "/images/ecowat/ecowat-4.webp", title: "پارتیشن مشبک و نورپردازی خطی", tag: "کارگاه اختصاصی تمی اکسپو" },
  { src: "/images/ecowat/ecowat-5.webp", title: "کانتر پذیرش و هویت بصری اکووات", tag: "اجرای مستقیم" },
  { src: "/images/ecowat/ecowat-6.webp", title: "سالن نمایش محصولات اکووات", tag: "نمایشگاه بین‌المللی تهران" },
  { src: "/images/project-tehran.jpg", title: "پاویون اختصاصی گروه صنعتی در تهران", tag: "تهران" },
  { src: "/images/project-dubai.jpg", title: "غرفه بین‌المللی در نمایشگاه دبی", tag: "امارات · دبی" },
  { src: "/images/project-istanbul.jpg", title: "غرفه صادراتی در نمایشگاه استانبول", tag: "ترکیه · استانبول" },
  { src: "/images/project-frankfurt.jpg", title: "غرفه دوطبقه در نمایشگاه فرانکفورت", tag: "آلمان · فرانکفورت" },
  { src: "/images/project-munich.jpg", title: "غرفه تخصصی در نمایشگاه مونیخ", tag: "آلمان · مونیخ" },
  { src: "/images/project-mashhad-isfahan.jpg", title: "غرفه اختصاصی نمایشگاه‌های استانی", tag: "اصفهان و مشهد" },
  { src: "/images/hero-dark-booth.jpg", title: "سازه مدرن نمایشگاهی تمی اکسپو", tag: "طراحی سه‌بعدی و ساخت" },
  { src: "/images/hero-pavilion.jpg", title: "پاویون اختصاصی نمایشگاهی", tag: "اجرای صفر تا صد" },
  { src: "/renders/render-02.webp", title: "طرح سه‌بعدی پرسپکتیو قهرمان اکووات", tag: "3D Design" },
  { src: "/renders/render-03.webp", title: "رندر مهندسی نمای جانبی غرفه", tag: "3D Design" },
  { src: "/renders/render-04.webp", title: "رندر فریم فلزی و مش‌بندی نما", tag: "3D Design" },
  { src: "/renders/render-06.webp", title: "رندر دیوار خارجی و قاب برندینگ", tag: "3D Design" },
  { src: "/renders/render-07.webp", title: "رندر نورگیر سقفی و فضای سبز غرفه", tag: "3D Design" },
  { src: "/renders/render-10.webp", title: "رندر کریدور داخلی و نورهای خطی", tag: "Interior 3D" },
  { src: "/renders/render-11.webp", title: "رندر گالری پروژه‌ها و میزهای مذاکره", tag: "Interior 3D" },
  { src: "/renders/render-13.webp", title: "رندر سالن استقبال و لوستر روبانی", tag: "Interior 3D" },
  { src: "/renders/render-14.webp", title: "رندر هوایی سقف کنسول غرفه", tag: "Aerial 3D" },
];

const RAD = Math.PI / 180;
const TAU = Math.PI * 2;
const clamp = (a: number, v: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp(0, (v - a) / (b - a), 1);
  return t * t * (3 - 2 * t);
};

type Rect = { x0: number; y0: number; x1: number; y1: number };
type SphereLayout = {
  F: number;
  w: number;
  h: number;
  W: number;
  H: number;
  safe: Rect;
  lat: number[];
  lon: number[];
  img: number[];
};

function computeSphereLayout(
  W: number,
  H: number,
  safe: Rect,
  rows: number,
  fov: number,
  fill: number,
  nImg: number
): SphereLayout {
  const F = Math.max(W, H * 1.15, 560) / 2 / Math.tan(clamp(25, fov, 65) * RAD);
  const span = 2 * Math.atan(Math.sqrt(W * H) / 2 / F);
  const l = clamp(0.7, Math.sqrt(W * H) / 1138, 1);
  const d = (span / clamp(2, rows * l, 16)) * 1.06;
  const c = clamp(0.4, fill, 0.9);
  const h = F * d * c;
  const w = (h * 4) / 3;
  const I = Math.min(
    Math.floor((74 * RAD) / d),
    Math.max(1, Math.ceil((Math.atan((H / 2) / F) + h / F / 2) / d) + 1)
  );
  const B = Math.cos(Math.min(I * d + h / F / 2, Math.PI / 2 - 0.02));
  const D = 2 * Math.max(2, Math.floor((Math.PI * B) / ((d * 4) / 3)));
  const j = TAU / D;
  const lat: number[] = [];
  const lon: number[] = [];
  const img: number[] = [];
  for (let V = -I; V <= I; V++) {
    for (let L = V & 1; L < D; L += 2) {
      lat.push(V * d);
      lon.push(L * j);
      img.push(((((L >> 1) + (V + I) * 5) % nImg) + nImg) % nImg);
    }
  }
  return { F, w, h, W, H, safe, lat, lon, img };
}

function computeTileWash(o: SphereLayout, lat: number, lon: number) {
  const { F, w, h, W, H } = o;
  const cl = Math.cos(lat);
  const sl = Math.sin(lat);
  const co = Math.cos(lon);
  const so = Math.sin(lon);
  const ctr = [F * cl * so, F * sl, F * cl * co];
  const ex = [co, 0, -so];
  const ey = [-sl * so, cl, -sl * co];
  const xs: number[] = [];
  const ys: number[] = [];
  for (const [a, b] of [
    [-1, 1],
    [1, 1],
    [1, -1],
    [-1, -1],
  ]) {
    const z = ctr[2] + (a * w * ex[2] + b * h * ey[2]) / 2;
    if (z < 0.15 * F) return 1;
    xs.push((F * (ctr[0] + (a * w * ex[0] + b * h * ey[0]) / 2)) / z);
    ys.push((-F * (ctr[1] + (a * w * ex[1] + b * h * ey[1]) / 2)) / z);
  }
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  const y0 = Math.min(...ys);
  const y1 = Math.max(...ys);
  if (x0 > W / 2 || x1 < -W / 2 || y0 > H / 2 || y1 < -H / 2) return 1;
  const A = cl * co;
  const mx = (F * cl * so) / A;
  const my = (-F * sl) / A;
  const edgeFade = 0.28 * smooth(0.75, 1.35, Math.hypot(mx / (W / 2), my / (H / 2)));
  const facing = cl * co - (w * Math.abs(so) + h * Math.abs(sl * co)) / 2 / F;
  return 1 - (1 - edgeFade) * smooth(0.14, 0.34, facing);
}

export interface ClosingBoothSphereBackdropProps {
  tiles?: ClosingBoothTile[];
  speed?: number;
  rows?: number;
  fov?: number;
  fill?: number;
}

export const ClosingBoothSphereBackdrop: React.FC<ClosingBoothSphereBackdropProps> = ({
  tiles = DEFAULT_BOOTH_SPHERE_TILES,
  speed = 1.25,
  rows = 9,
  fov = 47,
  fill = 0.86,
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const tileEls = useRef<(HTMLDivElement | null)[]>([]);
  const [lay, setLay] = useState<SphereLayout | null>(null);
  const [focusIdx, setFocusIdx] = useState<number>(-1);

  const activeTiles = tiles.length > 0 ? tiles : DEFAULT_BOOTH_SPHERE_TILES;

  useEffect(() => {
    const root = wrapRef.current;
    if (!root || !activeTiles.length) return;
    const update = () => {
      const r = root.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const safe = { x0: -120, y0: -80, x1: 120, y1: 80 };
      setLay(
        computeSphereLayout(r.width, r.height, safe, rows, fov, fill, activeTiles.length)
      );
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(root);
    return () => ro.disconnect();
  }, [rows, fov, fill, activeTiles.length]);

  useEffect(() => {
    const field = fieldRef.current;
    if (!lay || !field) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let t = 0;
    let drag = 0;
    let vel = 0;
    let push = 0;
    let last = performance.now();
    let raf = 0;
    let inView = true;
    let down: { x: number; id: number; moved: boolean } | null = null;

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
    });
    io.observe(field);

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!inView) {
        last = now;
        return;
      }
      const dt = Math.min(0.034, (now - last) / 1000);
      last = now;
      if (!reduce && focusIdx < 0) {
        t += dt * speed;
      }
      if (!down) {
        vel = reduce ? 0 : (vel + push) * 0.972;
        push *= 0.965;
        drag += vel * dt * 60;
      }
      for (let i = 0; i < lay.lat.length; i++) {
        const el = tileEls.current[i];
        if (!el) continue;
        let lon = (lay.lon[i] + 4 * RAD * t + drag) % TAU;
        if (lon < 0) lon += TAU;
        if (lon > Math.PI) lon -= TAU;
        const lat = lay.lat[i];
        const wsh = Math.abs(lon) > 1.45 ? 1 : computeTileWash(lay, lat, lon);
        if (wsh >= 0.995) {
          if (el.style.visibility !== "hidden") el.style.visibility = "hidden";
          continue;
        }
        el.style.visibility = "visible";
        el.style.opacity = ((1 - wsh) * 0.72).toFixed(3);
        el.style.transform = `translateZ(${lay.F}px) rotateY(${-lon}rad) rotateX(${-lat}rad) translateZ(${-lay.F}px)`;
      }
    };
    raf = requestAnimationFrame(frame);

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      down = { x: e.clientX, id: e.pointerId, moved: false };
      vel = push = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!down || e.pointerId !== down.id) return;
      const dx = e.clientX - down.x;
      if (!down.moved && Math.abs(dx) < 4) return;
      if (!down.moved) {
        down.moved = true;
        field.setPointerCapture(e.pointerId);
      }
      down.x = e.clientX;
      drag += dx / lay.F;
      push += ((dx / lay.F) * 0.24 - push) * 0.36;
    };
    const onUp = (e: PointerEvent) => {
      if (!down || e.pointerId !== down.id) return;
      const moved = down.moved;
      down = null;
      if (field.hasPointerCapture(e.pointerId)) field.releasePointerCapture(e.pointerId);
      if (!moved) {
        const hit = (
          document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null
        )?.closest("[data-booth-tile]");
        if (hit && field.contains(hit)) {
          setFocusIdx(Number((hit as HTMLElement).dataset.boothTile));
        }
      }
    };

    field.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      field.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [lay, speed, focusIdx]);

  useEffect(() => {
    if (focusIdx < 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFocusIdx(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [focusIdx]);

  const focusedTile =
    focusIdx >= 0 && lay ? activeTiles[lay.img[focusIdx]] : null;

  return (
    <div ref={wrapRef} className="absolute inset-0 overflow-hidden">
      {/* 3D Rotating Sphere of Booth Tiles */}
      <div
        ref={fieldRef}
        aria-hidden="true"
        className="absolute inset-0 cursor-grab active:cursor-grabbing touch-pan-y select-none transition-opacity duration-700"
        style={{
          perspective: lay ? `${lay.F}px` : undefined,
          opacity: lay ? 1 : 0,
        }}
      >
        <div
          className="absolute left-1/2 top-1/2 h-0 w-0"
          style={{ transformStyle: "preserve-3d" }}
        >
          {lay?.lat.map((_, i) => {
            const tile = activeTiles[lay.img[i]];
            return (
              <div
                key={i}
                ref={(el) => {
                  tileEls.current[i] = el;
                }}
                data-booth-tile={i}
                className="absolute overflow-hidden rounded-xl border border-zinc-900/20 bg-[#111115] shadow-md will-change-transform"
                style={{
                  width: lay.w,
                  height: lay.h,
                  left: -lay.w / 2,
                  top: -lay.h / 2,
                  visibility: "hidden",
                  backfaceVisibility: "hidden",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={tile.src}
                  alt=""
                  draggable={false}
                  decoding="async"
                  loading="lazy"
                  className="block h-full w-full object-cover pointer-events-none select-none"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Readability radial & vertical scrim adapted for the global WHITE theme so the turning booth sphere frames the contact section cleanly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.88)_0%,rgba(255,255,255,0.58)_55%,rgba(255,255,255,0.82)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent"
      />

      {/* Optional Lightbox when user clicks an exposed booth tile in the sphere */}
      {focusedTile && (
        <div
          className="fixed inset-0 z-50 flex cursor-zoom-out flex-col items-center justify-center gap-3 bg-black/85 p-5 backdrop-blur-md"
          onClick={() => setFocusIdx(-1)}
          role="dialog"
          aria-label={focusedTile.title || "پیش‌نمایش غرفه"}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={focusedTile.src}
            alt={focusedTile.title || ""}
            className="max-h-[75vh] w-[min(760px,90vw)] rounded-2xl border-2 border-[#0b0b0e] object-contain shadow-2xl"
          />
          {(focusedTile.title || focusedTile.tag) && (
            <div className="text-center rounded-2xl bg-[#0b0b0e] px-4 py-2">
              {focusedTile.title && (
                <div className="text-sm sm:text-base font-extrabold text-white">
                  {focusedTile.title}
                </div>
              )}
              {focusedTile.tag && (
                <div className="mt-1 text-xs font-bold text-[#ffc808]">
                  {focusedTile.tag}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ClosingBoothSphereBackdrop;

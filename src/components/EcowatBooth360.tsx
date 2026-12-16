"use client";

import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Cuboid,
  Eye,
  Hand,
  Layers,
  Pause,
  PenTool,
  Play,
  RotateCw,
  Sparkles,
  Tags,
} from 'lucide-react';

/* ---------------------------------------------------------------------------- */
/*  غرفه اختصاصی اکووات (ECOWAT) — طراحی سه‌بعدی و اجرای مستقیم تمی اکسپو         */
/*  ۱) چرخش ۳۶۰ درجه تعاملی روی رندرهای سه‌بعدی واقعی پروژه (Turntable + داخلی)   */
/*  ۲) اسکچ خطی سه‌بعدی SVG هماهنگ با همان زاویه ۳۶۰ درجه + مونتاژ قطعات           */
/*  ۳) تصاویر واقعی اجرای نهایی در سالن نمایشگاه                                  */
/* ---------------------------------------------------------------------------- */

export interface EcowatRenderFrame {
  id: string;
  src: string;
  label: string;
  angle: number; // 0..359 منطبق با زاویه مدل خطی SVG
  kind: 'orbit' | 'aerial' | 'interior';
}

export interface EcowatPhoto {
  src: string;
  label: string;
  angle: number;
}

/**
 * ۸ نمای چرخشی بیرونی ۳۶۰ درجه حول غرفه اکووات (مرتب‌شده بر اساس زاویه ساعتگرد/پادساعتگرد)
 */
export const ECOWAT_ORBIT_RENDERS: EcowatRenderFrame[] = [
  {
    id: 'r3',
    src: '/images/ecowat/renders/render-3.webp',
    label: 'نمای روبه‌رو؛ سردر ecowat، کانتر پذیرش و پارتیشن مشبک',
    angle: 0,
    kind: 'orbit',
  },
  {
    id: 'r1',
    src: '/images/ecowat/renders/render-1.webp',
    label: 'نمای سه‌ربع اصلی؛ دو کانتر پذیرش و گوشه شاخص برند',
    angle: 42,
    kind: 'orbit',
  },
  {
    id: 'r2',
    src: '/images/ecowat/renders/render-2.webp',
    label: 'نمای جانبی راست؛ شعار 5 & 7 سال گارانتی و لوستر خطی منحنی',
    angle: 90,
    kind: 'orbit',
  },
  {
    id: 'r8',
    src: '/images/ecowat/renders/render-8.webp',
    label: 'نمای سه‌ربع پشت؛ ترکیب حجم سفید و نوار نوری گرم مخفی',
    angle: 135,
    kind: 'orbit',
  },
  {
    id: 'r7',
    src: '/images/ecowat/renders/render-7.webp',
    label: 'نمای پشت و راهروی میانی با لوورهای نوری سقف',
    angle: 180,
    kind: 'orbit',
  },
  {
    id: 'r6',
    src: '/images/ecowat/renders/render-6.webp',
    label: 'نمای سه‌ربع چپ؛ اتاق مذاکره شیشه‌ای VIP و فلاورباکس بامبو',
    angle: 225,
    kind: 'orbit',
  },
  {
    id: 'r5',
    src: '/images/ecowat/renders/render-5.webp',
    label: 'نمای تمام‌رخ چپ؛ شیشه قدی VIP و پنجره سبز بامبو',
    angle: 270,
    kind: 'orbit',
  },
  {
    id: 'r4',
    src: '/images/ecowat/renders/render-4.webp',
    label: 'نمای سه‌ربع ورودی؛ فریم‌های فلزی مشکی و دیوار بافت‌دار',
    angle: 315,
    kind: 'orbit',
  },
];

/**
 * ۶ رندر تکمیلی: دید پرنده ایزومتریک (نمای کل پلان سقف باز) + فضاهای داخلی غرفه
 */
export const ECOWAT_EXTRA_RENDERS: EcowatRenderFrame[] = [
  {
    id: 'r13',
    src: '/images/ecowat/renders/render-13.webp',
    label: 'دید پرنده ۳ بعدی (ایزومتریک جلو) — پلان کامل و لوورهای سقفی',
    angle: 38,
    kind: 'aerial',
  },
  {
    id: 'r14',
    src: '/images/ecowat/renders/render-14.webp',
    label: 'دید پرنده ۳ بعدی (ایزومتریک پشت) — تفکیک زون VIP و راهرو',
    angle: 220,
    kind: 'aerial',
  },
  {
    id: 'r11',
    src: '/images/ecowat/renders/render-11.webp',
    label: 'طراحی داخلی؛ ورودی راهرو، کد QR کانتر و شبکه فلزی مدرن',
    angle: 0,
    kind: 'interior',
  },
  {
    id: 'r12',
    src: '/images/ecowat/renders/render-12.webp',
    label: 'طراحی داخلی؛ لوستر خطی معلق سینوسی و فضای مذاکره',
    angle: 78,
    kind: 'interior',
  },
  {
    id: 'r10',
    src: '/images/ecowat/renders/render-10.webp',
    label: 'طراحی داخلی؛ دیوار گالری پروژه‌ها و نور خطی کف راهرو',
    angle: 175,
    kind: 'interior',
  },
  {
    id: 'r9',
    src: '/images/ecowat/renders/render-9.webp',
    label: 'طراحی داخلی؛ نشیمن اختصاصی و دید به شیشه اتاق جلسات',
    angle: 185,
    kind: 'interior',
  },
];

export const ECOWAT_PHOTOS: EcowatPhoto[] = [
  { src: '/images/ecowat/ecowat-6.webp', label: 'اجرای واقعی — نمای سه‌ربع اصلی و هر دو کانتر', angle: 38 },
  { src: '/images/ecowat/ecowat-2.webp', label: 'اجرای واقعی — سردر و لوگوی حجمی نورانی ecowat', angle: 6 },
  { src: '/images/ecowat/ecowat-4.webp', label: 'اجرای واقعی — تایپوگرافی «روشن مثل روز»', angle: 54 },
  { src: '/images/ecowat/ecowat-5.webp', label: 'اجرای واقعی — فریم‌های فلزی مشکی و ورودی', angle: 315 },
  { src: '/images/ecowat/ecowat-3.webp', label: 'اجرای واقعی — اتاق مذاکره شیشه‌ای VIP و بامبو', angle: 235 },
  { src: '/images/ecowat/ecowat-1.webp', label: 'اجرای واقعی — نمای پشت؛ WE PRODUCE LIGHT و 5 & 7', angle: 135 },
];

/* ---------------------------------------------------------------------------- */
/*  هندسه اسکچ سه‌بعدی برداری (SVG Wireframe/Blueprint) منطبق بر پلان واقعی       */
/* ---------------------------------------------------------------------------- */

type Vec3 = [number, number, number];
type PartId =
  | 'platform'
  | 'walls'
  | 'roof'
  | 'louvers'
  | 'band'
  | 'frames'
  | 'counters'
  | 'glass'
  | 'details'
  | 'logo';

const PART_ORDER: PartId[] = [
  'platform',
  'walls',
  'roof',
  'louvers',
  'band',
  'frames',
  'counters',
  'glass',
  'details',
  'logo',
];

const PART_STAGE_FA: Record<PartId, string> = {
  platform: 'کف‌سازی و سکوی مشکی تراز',
  walls: 'دیوارهای حجمی سفید و راهروی میانی',
  roof: 'تاج یکپارچه L شکل غرفه',
  louvers: 'لوورهای مشکی و نور خطی سقف راهرو',
  band: 'نوارهای مشکی برندینگ و باکس نور مخفی',
  frames: 'فریم‌های فلزی مشکی مینیمال پیش‌فضا',
  counters: 'کانترهای پذیرش دوقلو و استند QR',
  glass: 'شیشه قدی اتاق مذاکره VIP و فلاورباکس بامبو',
  details: 'پارتیشن مشبک فلزی و لوستر منحنی معلق',
  logo: 'لوگوی حجمی ecowat و پروژکتورهای تاج',
};

const EXPLODE: Record<PartId, Vec3> = {
  platform: [0, -1.1, 0],
  walls: [0, 0, -1.5],
  roof: [0, 1.85, 0],
  louvers: [0, 2.2, -0.3],
  band: [0, 0.75, 0.9],
  frames: [0, -0.35, 1.85],
  counters: [0, -0.65, 1.65],
  glass: [-1.85, 0, 0],
  details: [0.5, 0.9, 0.5],
  logo: [0, 1.5, 0.6],
};

interface Face {
  part: PartId;
  pts: Vec3[];
  fill: string;
  stroke: string;
  sw?: number;
  fillOpacity?: number;
}
interface Line3 {
  part: PartId;
  pts: Vec3[];
  stroke: string;
  sw?: number;
  dash?: string;
  glow?: boolean;
}
interface Text3 {
  part: PartId;
  pos: Vec3;
  normal: Vec3;
  text: string;
  size: number;
  fill?: string;
  weight?: number;
  spacing?: number;
}
interface Label3 {
  anchor: Vec3;
  normal: Vec3;
  title: string;
  dx: number;
  dy: number;
}

const WALL_FILL = '#f4f1e8';
const CHARCOAL = '#1d1d22';
const GOLD = '#ffc808';

function box(
  out: Face[],
  part: PartId,
  [x1, y1, z1]: Vec3,
  [x2, y2, z2]: Vec3,
  fill: string,
  stroke = 'rgba(255,255,255,0.86)',
  fillOpacity = 0.09,
  sw = 1.05,
) {
  const quads: Vec3[][] = [
    [
      [x1, y1, z2],
      [x2, y1, z2],
      [x2, y2, z2],
      [x1, y2, z2],
    ],
    [
      [x2, y1, z1],
      [x1, y1, z1],
      [x1, y2, z1],
      [x2, y2, z1],
    ],
    [
      [x2, y1, z2],
      [x2, y1, z1],
      [x2, y2, z1],
      [x2, y2, z2],
    ],
    [
      [x1, y1, z1],
      [x1, y1, z2],
      [x1, y2, z2],
      [x1, y2, z1],
    ],
    [
      [x1, y2, z2],
      [x2, y2, z2],
      [x2, y2, z1],
      [x1, y2, z1],
    ],
    [
      [x1, y1, z1],
      [x2, y1, z1],
      [x2, y1, z2],
      [x1, y1, z2],
    ],
  ];
  quads.forEach((pts) => out.push({ part, pts, fill, stroke, sw, fillOpacity }));
}

function buildFaces(): Face[] {
  const f: Face[] = [];
  // ۱. سکوی کف مشکی‌ـ‌خاکستری
  box(f, 'platform', [-3.35, 0, -2.15], [3.35, 0.12, 2.15], '#2f2f36', 'rgba(255,200,8,0.8)', 0.48, 1.35);

  // ۲. حجم‌های اصلی بر اساس رندر دید پرنده (بلوک راست + راهرو میانی + بلوک VIP چپ)
  // دیوار راست بیرونی (شامل بخش 5&7)
  box(f, 'walls', [2.88, 0.12, -2.0], [3.12, 2.76, 0.25], WALL_FILL, 'rgba(255,255,255,0.82)', 0.08);
  // دیوار پشت سمت راست
  box(f, 'walls', [0.42, 0.12, -2.02], [3.12, 2.76, -1.82], WALL_FILL, 'rgba(255,255,255,0.82)', 0.08);
  // باکس نبش جلو-راست (پشت دو کانتر پذیرش)
  box(f, 'walls', [0.42, 0.12, 0.52], [2.22, 2.62, 1.35], WALL_FILL, 'rgba(255,255,255,0.88)', 0.12);
  // دیوار گالری میانی در طول راهرو
  box(f, 'walls', [0.32, 0.12, -1.78], [0.48, 2.65, 0.52], WALL_FILL, 'rgba(255,255,255,0.75)', 0.08);

  // بلوک سمت چپ (اتاق VIP + فضای بامبو + پیشخوان چپ)
  box(f, 'walls', [-3.15, 0.12, -2.02], [-0.58, 2.76, -1.84], WALL_FILL, 'rgba(255,255,255,0.82)', 0.08);
  box(f, 'walls', [-3.15, 0.12, 0.65], [-3.0, 2.76, 1.92], WALL_FILL, 'rgba(255,255,255,0.82)', 0.08);
  box(f, 'walls', [-2.98, 0.12, 0.92], [-0.58, 2.58, 1.15], WALL_FILL, 'rgba(255,255,255,0.82)', 0.1);
  box(f, 'walls', [-0.74, 0.12, -1.84], [-0.58, 2.65, 0.92], WALL_FILL, 'rgba(255,255,255,0.7)', 0.07);

  // ۳. تاج سقفی L-شکل طبق رندر دید پرنده (سقف پهن روی زون راست و پیشانی یکپارچه جلو)
  box(f, 'roof', [-3.28, 2.76, 1.32], [3.28, 3.06, 2.04], '#ffffff', 'rgba(255,255,255,0.95)', 0.15, 1.45);
  box(f, 'roof', [0.45, 2.76, -2.02], [3.28, 3.06, 1.32], '#ffffff', 'rgba(255,255,255,0.92)', 0.13, 1.35);
  box(f, 'roof', [-3.28, 2.76, -2.02], [-2.88, 3.04, 1.32], '#ffffff', 'rgba(255,255,255,0.85)', 0.11, 1.2);

  // ۴. لوورهای مشکی عرضی بالای راهروی میانی (مشخصه بارز رندرهای 13 و 14)
  [-1.55, -1.05, -0.55, -0.05, 0.45, 0.95].forEach((z) => {
    box(f, 'louvers', [-0.62, 2.68, z - 0.07], [0.46, 2.88, z + 0.07], CHARCOAL, 'rgba(255,200,8,0.75)', 0.78, 1.0);
  });

  // ۵. نوارهای مشکی برجسته برندینگ + زیرنوار باریک روی وجوه
  box(f, 'band', [0.38, 1.38, 1.35], [2.26, 2.0, 1.48], CHARCOAL, 'rgba(255,255,255,0.9)', 0.88, 1.25);
  box(f, 'band', [0.38, 1.08, 1.35], [2.26, 1.23, 1.45], CHARCOAL, 'rgba(255,255,255,0.55)', 0.82);
  box(f, 'band', [2.22, 1.38, 0.52], [2.34, 2.0, 1.48], CHARCOAL, 'rgba(255,255,255,0.9)', 0.88, 1.25);
  box(f, 'band', [3.12, 1.38, -2.0], [3.24, 2.0, 0.25], CHARCOAL, 'rgba(255,255,255,0.9)', 0.88, 1.25);
  box(f, 'band', [3.12, 1.08, -2.0], [3.22, 1.23, 0.25], CHARCOAL, 'rgba(255,255,255,0.55)', 0.82);
  box(f, 'band', [0.42, 1.38, -2.14], [3.22, 2.0, -2.02], CHARCOAL, 'rgba(255,255,255,0.9)', 0.88, 1.25);
  box(f, 'band', [-3.18, 1.38, -2.14], [-0.58, 2.0, -2.02], CHARCOAL, 'rgba(255,255,255,0.9)', 0.88, 1.25);
  box(f, 'band', [-3.26, 1.38, 0.65], [-3.15, 2.0, 1.92], CHARCOAL, 'rgba(255,255,255,0.9)', 0.88, 1.25);

  // ۶. کانترهای پذیرش دوقلو با نوار عمودی مشکی و کد QR
  box(f, 'counters', [0.55, 0.12, 1.56], [1.92, 0.86, 1.92], '#ffffff', 'rgba(255,255,255,0.92)', 0.18, 1.2);
  box(f, 'counters', [1.58, 0.12, 1.92], [1.86, 0.86, 1.98], CHARCOAL, 'rgba(255,200,8,0.85)', 0.92);
  box(f, 'counters', [2.36, 0.12, 0.62], [2.76, 0.86, 1.72], '#ffffff', 'rgba(255,255,255,0.92)', 0.18, 1.2);
  box(f, 'counters', [-2.55, 0.12, 1.48], [-1.25, 0.86, 1.86], '#ffffff', 'rgba(255,255,255,0.92)', 0.18, 1.2);

  // ۷. قاب شیشه قدی اتاق مذاکره VIP و فلاورباکس بامبو در ضلع چپ
  box(f, 'glass', [-3.2, 0.24, -0.55], [-3.06, 2.56, 0.58], '#bde8ff', 'rgba(189,232,255,0.95)', 0.16, 1.45);
  box(f, 'details', [-3.18, 0.12, -1.62], [-2.88, 0.68, -0.64], '#d9d9de', 'rgba(255,255,255,0.75)', 0.2);

  // میزهای گرد فضای مذاکره داخلی (از رندر ۱۲)
  box(f, 'details', [1.25, 0.12, -0.95], [1.85, 0.72, -0.35], '#ffffff', 'rgba(255,200,8,0.65)', 0.15);

  return f;
}

function buildLines(): Line3[] {
  const l: Line3[] = [];
  // نور خطی محیطی زیر تاج
  l.push({ part: 'logo', pts: [[-3.22, 2.73, 1.98], [3.22, 2.73, 1.98]], stroke: '#fff6cf', sw: 3.0, glow: true });
  l.push({ part: 'logo', pts: [[3.22, 2.73, 1.98], [3.22, 2.73, -1.96]], stroke: '#fff6cf', sw: 2.4, glow: true });

  // نورهای خطی داخل لوورهای راهرو + خط نوری مورب کف راهرو (رندرهای ۱۰ و ۱۱)
  [-1.55, -1.05, -0.55, -0.05, 0.45, 0.95].forEach((z) => {
    l.push({ part: 'louvers', pts: [[-0.58, 2.67, z], [0.42, 2.67, z]], stroke: '#fff6cf', sw: 1.8, glow: true });
  });
  l.push({ part: 'louvers', pts: [[0.2, 0.13, 1.85], [0.2, 0.13, -1.95]], stroke: GOLD, sw: 2.1, glow: true });

  // باکس نور مخفی گرم زیر نوارهای مشکی برند
  l.push({ part: 'logo', pts: [[0.4, 1.32, 1.49], [2.26, 1.32, 1.49]], stroke: GOLD, sw: 2.5, glow: true });
  l.push({ part: 'logo', pts: [[3.24, 1.32, -1.98], [3.24, 1.32, 0.24]], stroke: GOLD, sw: 2.3, glow: true });
  l.push({ part: 'logo', pts: [[0.44, 1.32, -2.15], [3.2, 1.32, -2.15]], stroke: GOLD, sw: 2.3, glow: true });

  // فریم‌های مشکی فلزی مینیمال ایستاده در جلو
  [-2.68, -0.95, 0.42].forEach((x) => {
    l.push({
      part: 'frames',
      pts: [
        [x, 0.12, 1.12],
        [x, 0.12, 2.02],
        [x, 2.75, 2.02],
        [x, 2.75, 1.12],
        [x, 0.12, 1.12],
      ],
      stroke: 'rgba(244,244,248,0.95)',
      sw: 2.3,
    });
  });

  // پارتیشن مشبک فلزی چهارخانه ورودی (رندر ۳ و ۱۱)
  for (let i = 0; i <= 4; i++) {
    const x = -0.55 + i * 0.22;
    l.push({ part: 'details', pts: [[x, 0.12, 1.15], [x, 2.22, 1.15]], stroke: 'rgba(255,200,8,0.75)', sw: 1.15 });
  }
  for (let j = 0; j <= 6; j++) {
    const y = 0.28 + j * 0.32;
    l.push({ part: 'details', pts: [[-0.55, y, 1.15], [0.33, y, 1.15]], stroke: 'rgba(255,200,8,0.75)', sw: 1.1 });
  }

  // لوستر سینوسی معلق داخل فضای راست (رندر ۲ و ۱۲)
  l.push({
    part: 'details',
    pts: [
      [0.95, 2.15, 0.25],
      [1.45, 2.15, -0.15],
      [2.05, 2.15, -0.05],
      [2.45, 2.15, -0.65],
      [1.85, 2.15, -1.25],
      [1.15, 2.15, -1.05],
    ],
    stroke: GOLD,
    sw: 2.6,
    glow: true,
  });

  // خط اندازه‌گذاری مهندسی دور پلتفرم
  l.push({ part: 'platform', pts: [[-3.35, 0.02, 2.38], [3.35, 0.02, 2.38]], stroke: GOLD, sw: 1, dash: '5 4' });
  l.push({ part: 'platform', pts: [[3.58, 0.02, -2.15], [3.58, 0.02, 2.15]], stroke: GOLD, sw: 1, dash: '5 4' });

  return l;
}

const TEXTS: Text3[] = [
  { part: 'logo', pos: [1.15, 3.28, 2.05], normal: [0, 0, 1], text: 'ecowat', size: 32, fill: '#ffffff', weight: 900, spacing: 1.2 },
  { part: 'band', pos: [1.32, 1.72, 1.5], normal: [0, 0, 1], text: 'اکوات · ecowat', size: 16, fill: '#ffffff', weight: 800 },
  { part: 'band', pos: [3.26, 1.74, -0.88], normal: [1, 0, 0], text: '5 & 7', size: 24, fill: '#ffffff', weight: 900 },
  { part: 'band', pos: [3.26, 1.46, -0.88], normal: [1, 0, 0], text: 'YEARS WARRANTY', size: 8, fill: GOLD, weight: 800, spacing: 1.3 },
  { part: 'band', pos: [1.82, 1.7, -2.16], normal: [0, 0, -1], text: 'اکوات · ecowat', size: 16, fill: '#ffffff', weight: 800 },
  { part: 'band', pos: [-1.88, 1.7, -2.16], normal: [0, 0, -1], text: 'ecowat', size: 15, fill: '#ffffff', weight: 800 },
  { part: 'glass', pos: [-3.24, 1.55, 0.02], normal: [-1, 0, 0], text: 'VIP ROOM', size: 12.5, fill: '#dff4ff', weight: 800, spacing: 1.5 },
];

const LABELS: Label3[] = [
  { anchor: [1.2, 3.06, 2.02], normal: [0, 0, 1], title: 'لوگوی حجمی سردر ecowat', dx: 54, dy: -32 },
  { anchor: [-0.08, 2.84, 0.2], normal: [0, 1, 0.4], title: 'لوورهای نوری سقف راهرو', dx: -68, dy: -34 },
  { anchor: [-0.1, 1.35, 1.15], normal: [0, 0, 1], title: 'پارتیشن فلزی مشبک ورودی', dx: -68, dy: 12 },
  { anchor: [1.25, 0.84, 1.92], normal: [0, 0, 1], title: 'کانترهای پذیرش دوقلو + QR', dx: 64, dy: 38 },
  { anchor: [1.9, 2.15, -0.45], normal: [1, 0, 0.3], title: 'لوستر سینوسی معلق', dx: 68, dy: -22 },
  { anchor: [3.2, 1.68, -0.88], normal: [1, 0, 0], title: 'نمای 5 & 7 سال گارانتی', dx: 68, dy: 14 },
  { anchor: [-3.15, 1.85, 0.02], normal: [-1, 0, 0], title: 'شیشه قدی اتاق مذاکره VIP', dx: -72, dy: -16 },
  { anchor: [-3.05, 0.95, -1.15], normal: [-1, 0, 0], title: 'فلاورباکس بامبو طبیعی', dx: -66, dy: 28 },
];

const FACES = buildFaces();
const LINES = buildLines();
const ASSEMBLY_MS = PART_ORDER.length * 140 + 680;

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const faNum = (v: number | string) => String(v).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
const normAngle = (a: number) => ((a % 360) + 360) % 360;

/** پیدا کردن نزدیک‌ترین فریم رندر چرخشی ۳۶۰ به زاویه فعلی */
function closestOrbitFrameIndex(deg: number): number {
  const a = normAngle(deg);
  let bestIdx = 0;
  let bestDist = 999;
  ECOWAT_ORBIT_RENDERS.forEach((f, idx) => {
    const diff = Math.abs((((a - f.angle) % 360) + 540) % 360 - 180);
    if (diff < bestDist) {
      bestDist = diff;
      bestIdx = idx;
    }
  });
  return bestIdx;
}

type ViewTab = 'render360' | 'sketchSvg' | 'hybrid' | 'realPhoto';

export const EcowatBooth360: React.FC = () => {
  // حالت پیش‌فرض طبق درخواست کاربر: نمایش ۳ بعدی در حال چرخش ۳۶۰ + امکان جابجایی فوری به اسکچ SVG، حالت ترکیبی و عکس اجراشده
  const [tab, setTab] = useState<ViewTab>('render360');
  const [angle, setAngle] = useState(38);
  const [pinnedExtraRender, setPinnedExtraRender] = useState<EcowatRenderFrame | null>(null);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [asmElapsed, setAsmElapsed] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [dragging, setDragging] = useState(false);

  const angleRef = useRef(38);
  const velocityRef = useRef(0);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);
  const lastInteractRef = useRef(0);
  const targetAngleRef = useRef<number | null>(null);
  const assemblyStartRef = useRef<number>(performance.now());
  const autoRef = useRef(autoRotate);
  autoRef.current = autoRotate;

  // پیش‌بارگذاری (Preload) تمام رندرهای ۳۶۰ تا هنگام چرخش با ماوس بدون هیچ چشمک‌زدنی جابه‌جا شوند
  useEffect(() => {
    [...ECOWAT_ORBIT_RENDERS, ...ECOWAT_EXTRA_RENDERS].forEach((frame) => {
      const img = new Image();
      img.src = frame.src;
    });
  }, []);

  const triggerSketchAssembly = () => {
    assemblyStartRef.current = performance.now();
    setAsmElapsed(0);
  };

  // هر بار که کاربر وارد تب اسکچ SVG یا حالت ترکیبی می‌شود اگر قبلاً مونتاژ تمام شده، یک مونتاژ سریع جذاب نشان می‌دهد
  const switchTab = (next: ViewTab) => {
    setTab(next);
    if (next === 'sketchSvg') {
      triggerSketchAssembly();
    }
    if (next === 'render360') {
      setPinnedExtraRender(null);
    }
  };

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      const now = performance.now();
      const elapsed = now - assemblyStartRef.current;
      setAsmElapsed(elapsed);

      if (!draggingRef.current) {
        if (targetAngleRef.current !== null) {
          const diff = ((targetAngleRef.current - angleRef.current + 540) % 360) - 180;
          angleRef.current += diff * 0.1;
          if (Math.abs(diff) < 0.45) {
            angleRef.current = targetAngleRef.current;
            targetAngleRef.current = null;
          }
        } else if (Math.abs(velocityRef.current) > 0.02) {
          angleRef.current += velocityRef.current;
          velocityRef.current *= 0.94;
        } else if (autoRef.current && now - lastInteractRef.current > 2200) {
          // سرعت چرخش نرم ۳۶۰ درجه هم برای رندر ۳ بعدی و هم برای اسکچ SVG
          angleRef.current += 0.22;
        }
      }

      setAngle(angleRef.current);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  /* ---------- محاسبات اسکچ سه‌بعدی SVG ---------- */
  const partProgress = (part: PartId) => {
    if (tab === 'hybrid') return 1; // در حالت اشعه ایکس/ترکیبی همیشه کامل و هم‌تراز باشد
    const idx = PART_ORDER.indexOf(part);
    return easeOutCubic(clamp01((asmElapsed - idx * 140) / 620));
  };

  const assembled = tab === 'hybrid' || asmElapsed >= ASSEMBLY_MS;
  const activeStage: PartId =
    PART_ORDER[Math.min(PART_ORDER.length - 1, Math.max(0, Math.floor(asmElapsed / 140)))];

  const rad = (angle * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const SCALE = 73;
  const CX = 320;
  const CY = 350;

  const applyPart = (p: Vec3, part: PartId): Vec3 => {
    const t = 1 - partProgress(part);
    if (t <= 0.001) return p;
    const e = EXPLODE[part];
    return [p[0] + e[0] * t, p[1] + e[1] * t, p[2] + e[2] * t];
  };

  const project = (p: Vec3) => {
    const x = p[0] * cos + p[2] * sin;
    const z = -p[0] * sin + p[2] * cos;
    return { x: CX + x * SCALE, y: CY - p[1] * SCALE + z * 26, z };
  };

  const rotNormalZ = (n: Vec3) => -n[0] * sin + n[2] * cos;

  const ptsAttr = (pts: Vec3[], part: PartId) =>
    pts
      .map((p) => {
        const s = project(applyPart(p, part));
        return `${s.x.toFixed(1)},${s.y.toFixed(1)}`;
      })
      .join(' ');

  const renderedFaces = FACES.map((f) => {
    const pr = f.pts.map((p) => project(applyPart(p, f.part)));
    const depth = pr.reduce((s, p) => s + p.z, 0) / pr.length;
    const shade = Math.min(1, Math.max(0.35, 0.66 + depth * 0.13));
    return { f, pr, depth, shade };
  }).sort((a, b) => a.depth - b.depth);

  // گیاهان بامبو و پلنترها در اسکچ
  const bambooStems: Vec3[] = [
    [-3.05, 0.68, -1.45],
    [-3.05, 0.68, -1.2],
    [-3.05, 0.68, -0.95],
  ];

  /* ---------- تعامل چرخش ۳۶۰ درجه با ماوس و لمس ---------- */
  const onPointerDown = (e: React.PointerEvent) => {
    if (tab === 'realPhoto') return;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    draggingRef.current = true;
    setDragging(true);
    setPinnedExtraRender(null);
    targetAngleRef.current = null;
    lastXRef.current = e.clientX;
    velocityRef.current = 0;
    lastInteractRef.current = performance.now();
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    angleRef.current += dx * 0.6;
    velocityRef.current = dx * 0.35;
    lastInteractRef.current = performance.now();
  };

  const endDrag = () => {
    draggingRef.current = false;
    setDragging(false);
    lastInteractRef.current = performance.now();
  };

  const goToAngle = (a: number) => {
    setPinnedExtraRender(null);
    lastInteractRef.current = performance.now();
    velocityRef.current = 0;
    targetAngleRef.current = a;
  };

  const displayAngle = Math.round(normAngle(angle));
  const activeOrbitIdx = closestOrbitFrameIndex(angle);
  const currentRenderFrame: EcowatRenderFrame =
    pinnedExtraRender ?? ECOWAT_ORBIT_RENDERS[activeOrbitIdx];
  const assemblyPercent = Math.round(clamp01(asmElapsed / ASSEMBLY_MS) * 100);

  /* ---------- المان SVG اسکچ قابل استفاده هم به‌صورت مستقل و هم به‌صورت لایه روی رندر ---------- */
  const renderSketchSvg = (isOverlay: boolean) => (
    <svg
      viewBox="0 0 640 460"
      className={`w-full h-full block ${isOverlay ? 'mix-blend-screen' : ''}`}
    >
      <defs>
        <filter id="ecoGlow360" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="ecoSketchFloor" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffc808" stopOpacity="0.16" />
          <stop offset="70%" stopColor="#ffc808" stopOpacity="0.03" />
          <stop offset="100%" stopColor="#ffc808" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* گرید مهندسی فقط در حالت اسکچ خالص */}
      {!isOverlay && (
        <>
          <g stroke="#ffffff" strokeOpacity="0.045">
            {Array.from({ length: 9 }, (_, i) => (
              <line key={`h${i}`} x1="0" y1={45 + i * 48} x2="640" y2={45 + i * 48} />
            ))}
            {Array.from({ length: 12 }, (_, i) => (
              <line key={`v${i}`} x1={36 + i * 54} y1="0" x2={36 + i * 54} y2="460" />
            ))}
          </g>
          <ellipse cx="320" cy="364" rx="280" ry="60" fill="url(#ecoSketchFloor)" />
        </>
      )}

      {/* کادر نشانه‌گذاری مهندسی چهار گوشه */}
      <g stroke={GOLD} strokeWidth="1.6" strokeOpacity="0.85" fill="none">
        <path d="M18 38 L18 16 L40 16" />
        <path d="M600 16 L622 16 L622 38" />
        <path d="M18 422 L18 444 L40 444" />
        <path d="M600 444 L622 444 L622 422" />
      </g>

      {/* وجوه سه‌بعدی مرتب‌شده بر اساس عمق */}
      {renderedFaces.map(({ f, pr, shade }, i) => (
        <polygon
          key={i}
          points={pr.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
          fill={f.fill}
          fillOpacity={
            (isOverlay ? (f.fillOpacity ?? 0.08) * 0.42 : f.fillOpacity ?? 0.1) *
            shade *
            Math.max(partProgress(f.part), 0.04)
          }
          stroke={isOverlay ? '#ffe066' : f.stroke}
          strokeWidth={f.sw ?? 1.1}
          strokeOpacity={(isOverlay ? 0.62 : 0.92) * (0.25 + 0.75 * partProgress(f.part))}
          strokeLinejoin="round"
        />
      ))}

      {/* خطوط معماری، لوورها، شبکه فلزی و نورهای خطی */}
      {LINES.map((ln, i) => (
        <polyline
          key={i}
          points={ptsAttr(ln.pts, ln.part)}
          fill="none"
          stroke={ln.stroke}
          strokeWidth={ln.sw ?? 1.2}
          strokeDasharray={ln.dash}
          strokeOpacity={partProgress(ln.part)}
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={ln.glow ? 'url(#ecoGlow360)' : undefined}
        />
      ))}

      {/* ساقه‌های بامبو در پنجره سبز جانبی */}
      {bambooStems.map((b, idx) => {
        const base = project(applyPart(b, 'details'));
        const top = project(applyPart([b[0], b[1] + 1.45, b[2]], 'details'));
        return (
          <g key={idx} opacity={partProgress('details')} stroke="#9ad97b" strokeWidth="1.4" fill="none">
            <line x1={base.x} y1={base.y} x2={top.x} y2={top.y} />
            <circle cx={top.x - 4} cy={top.y + 8} r="4" />
            <circle cx={top.x + 4} cy={top.y + 16} r="4.5" />
          </g>
        );
      })}

      {/* پروژکتورهای لبه بالای تاج */}
      {[-2.2, -0.8, 0.8, 2.2].map((x, idx) => {
        const s = project(applyPart([x, 3.1, 2.02], 'logo'));
        return (
          <circle
            key={idx}
            cx={s.x}
            cy={s.y}
            r="2.8"
            fill="#fff6cf"
            opacity={partProgress('logo')}
            filter="url(#ecoGlow360)"
          />
        );
      })}

      {/* نوشته‌های برند روی نماها */}
      {!isOverlay &&
        TEXTS.map((t, i) => {
          if (rotNormalZ(t.normal) < 0.16) return null;
          const s = project(applyPart(t.pos, t.part));
          return (
            <text
              key={i}
              x={s.x}
              y={s.y}
              textAnchor="middle"
              fontSize={t.size}
              fontWeight={t.weight ?? 800}
              fill={t.fill ?? '#fff'}
              letterSpacing={t.spacing ?? 0}
              opacity={partProgress(t.part)}
              style={{ fontFamily: 'Vazirmatn, sans-serif' }}
            >
              {t.text}
            </text>
          );
        })}

      {/* برچسب‌های فنی هوشمند */}
      {showLabels &&
        assembled &&
        LABELS.map((lb, i) => {
          if (rotNormalZ(lb.normal) < 0.22) return null;
          const s = project(lb.anchor);
          const lx = Math.min(560, Math.max(80, s.x + lb.dx));
          const ly = Math.min(428, Math.max(30, s.y + lb.dy));
          const w = Math.max(108, lb.title.length * 6.2 + 20);
          return (
            <g key={i}>
              <line
                x1={s.x}
                y1={s.y}
                x2={lx}
                y2={ly}
                stroke={GOLD}
                strokeWidth="1.1"
                strokeDasharray="3 3"
              />
              <circle cx={s.x} cy={s.y} r="3.2" fill={GOLD} />
              <rect
                x={lx - w / 2}
                y={ly - 11}
                width={w}
                height="22"
                rx="11"
                fill="#09090d"
                fillOpacity="0.88"
                stroke={GOLD}
                strokeOpacity="0.7"
              />
              <text
                x={lx}
                y={ly + 4}
                textAnchor="middle"
                fontSize="9.8"
                fontWeight="700"
                fill="#ffe98a"
                style={{ fontFamily: 'Vazirmatn, sans-serif' }}
              >
                {lb.title}
              </text>
            </g>
          );
        })}

      <text x="320" y="451" textAnchor="middle" fontSize="9" fill="#a1a1aa" letterSpacing="1.4">
        ECOWAT EXHIBITION PAVILION — 3D CAD SKETCH 1:50 · TEMI EXPO
      </text>
    </svg>
  );

  return (
    <div className="glass-box-gold rounded-[30px] p-3 sm:p-4 relative" dir="rtl">
      {/* ردیف بالای باکس: عنوان پروژه + سوییچر ۴ حالته (رندر ۳ بعدی ۳۶۰ / اسکچ SVG / اشعه ایکس / اجرای واقعی) */}
      <div className="flex flex-col gap-2.5 pb-3 mb-3 border-b border-white/10">
        <div className="flex items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2 min-w-0">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ffc808] opacity-80" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#ffc808]" />
            </span>
            <span className="text-xs font-extrabold text-zinc-100 truncate">
              از طراحی ۳ بعدی تا اجرای واقعی · غرفه اختصاصی{' '}
              <span dir="ltr" className="text-[#ffc808]">
                ECOWAT
              </span>
            </span>
          </div>

          <span
            dir="ltr"
            className="shrink-0 text-[11px] font-black px-2.5 py-0.5 rounded-full bg-[#ffc808]/15 border border-[#ffc808]/40 text-[#ffc808]"
          >
            360° · {displayAngle}°
          </span>
        </div>

        {/* تب‌های سوییچ سریع حالت نمایش */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-black/45 p-1.5 rounded-2xl border border-white/10">
          <button
            type="button"
            onClick={() => switchTab('render360')}
            className={`inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl text-[11px] font-extrabold transition-all ${
              tab === 'render360'
                ? 'bg-[#ffc808] text-[#0b0b0e] shadow-gold'
                : 'text-zinc-300 hover:text-white hover:bg-white/[0.05]'
            }`}
          >
            <Cuboid className="w-3.5 h-3.5 shrink-0" />
            <span>طرح ۳ بعدی ۳۶۰°</span>
          </button>

          <button
            type="button"
            onClick={() => switchTab('sketchSvg')}
            className={`inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl text-[11px] font-extrabold transition-all ${
              tab === 'sketchSvg'
                ? 'bg-[#ffc808] text-[#0b0b0e] shadow-gold'
                : 'text-zinc-300 hover:text-white hover:bg-white/[0.05]'
            }`}
          >
            <PenTool className="w-3.5 h-3.5 shrink-0" />
            <span>اسکچ خطی SVG</span>
          </button>

          <button
            type="button"
            onClick={() => switchTab('hybrid')}
            className={`inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl text-[11px] font-extrabold transition-all ${
              tab === 'hybrid'
                ? 'bg-[#ffc808] text-[#0b0b0e] shadow-gold'
                : 'text-zinc-300 hover:text-white hover:bg-white/[0.05]'
            }`}
          >
            <Layers className="w-3.5 h-3.5 shrink-0" />
            <span>ترکیب 3D + اسکچ</span>
          </button>

          <button
            type="button"
            onClick={() => switchTab('realPhoto')}
            className={`inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl text-[11px] font-extrabold transition-all ${
              tab === 'realPhoto'
                ? 'bg-[#ffc808] text-[#0b0b0e] shadow-gold'
                : 'text-zinc-300 hover:text-white hover:bg-white/[0.05]'
            }`}
          >
            <Camera className="w-3.5 h-3.5 shrink-0" />
            <span>اجرای واقعی</span>
          </button>
        </div>
      </div>

      {/* =================================================================== */}
      {/* بوم اصلی نمایش (Viewport)                                            */}
      {/* =================================================================== */}
      {tab === 'realPhoto' ? (
        /* حالت ۴: عکس‌های واقعی اجراشده در سالن */
        <div className="relative rounded-[22px] overflow-hidden aspect-[4/3] bg-[#0d0d12] border border-white/10">
          <img
            key={ECOWAT_PHOTOS[photoIdx].src}
            src={ECOWAT_PHOTOS[photoIdx].src}
            alt={`غرفه اجراشده اکووات توسط تمی اکسپو — ${ECOWAT_PHOTOS[photoIdx].label}`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />

          <div className="absolute bottom-3 inset-x-3 glass-box rounded-2xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] sm:text-xs font-extrabold text-white">
              {ECOWAT_PHOTOS[photoIdx].label}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  goToAngle(ECOWAT_PHOTOS[photoIdx].angle);
                  switchTab('render360');
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#ffc808] text-[#0b0b0e] text-[11px] font-black"
              >
                <Cuboid className="w-3.5 h-3.5" />
                <span>همین زاویه در 3D</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  goToAngle(ECOWAT_PHOTOS[photoIdx].angle);
                  switchTab('sketchSvg');
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/15 text-white text-[11px] font-bold hover:bg-white/25"
              >
                <PenTool className="w-3.5 h-3.5 text-[#ffc808]" />
                <span>اسکچ SVG</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* حالت‌های ۱، ۲ و ۳: رندر ۳۶۰ چرخشی / اسکچ خطی SVG / ترکیب هم‌زمان X-Ray */
        <div
          className={`relative rounded-[22px] overflow-hidden aspect-[4/3] bg-[#09090e] border border-white/10 select-none ${
            dragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{ touchAction: 'pan-y' }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          role="img"
          aria-label="نمایشگر تعاملی ۳۶۰ درجه طراحی سه‌بعدی و اسکچ مهندسی SVG غرفه اکووات"
        >
          {/* لایه زیرین: رندر ۳ بعدی واقعی در حال چرخش ۳۶۰ (برای تب render360 و hybrid) */}
          {(tab === 'render360' || tab === 'hybrid') && (
            <div className="absolute inset-0">
              {ECOWAT_ORBIT_RENDERS.map((frame, idx) => {
                const isVisible = !pinnedExtraRender && idx === activeOrbitIdx;
                return (
                  <img
                    key={frame.id}
                    src={frame.src}
                    alt={frame.label}
                    draggable={false}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                      isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    } ${tab === 'hybrid' ? 'brightness-[0.42] contrast-110' : ''}`}
                  />
                );
              })}

              {/* اگر کاربر یکی از رندرهای دید پرنده یا داخلی را پین کرده باشد */}
              {pinnedExtraRender && (
                <img
                  src={pinnedExtraRender.src}
                  alt={pinnedExtraRender.label}
                  draggable={false}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                    tab === 'hybrid' ? 'brightness-[0.42]' : ''
                  }`}
                />
              )}

              {/* هاله ظریف تیره پایین تصویر برای خوانایی کنترل‌ها */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

              {/* رینگ قطب‌نمای ۳۶۰ درجه پایین تصویر در حالت رندر ۳ بعدی */}
              {tab === 'render360' && (
                <svg
                  viewBox="0 0 640 90"
                  className="pointer-events-none absolute bottom-10 inset-x-0 w-full h-16 opacity-85"
                >
                  <ellipse
                    cx="320"
                    cy="48"
                    rx="235"
                    ry="24"
                    fill="none"
                    stroke="#ffc808"
                    strokeOpacity="0.45"
                    strokeWidth="1.4"
                    strokeDasharray="6 5"
                  />
                  {ECOWAT_ORBIT_RENDERS.map((f, idx) => {
                    const a = ((f.angle - angle) * Math.PI) / 180;
                    const px = 320 + Math.sin(a) * 235;
                    const py = 48 + Math.cos(a) * 24;
                    const active = !pinnedExtraRender && idx === activeOrbitIdx;
                    return (
                      <circle
                        key={f.id}
                        cx={px}
                        cy={py}
                        r={active ? 5.5 : 3}
                        fill={active ? '#ffc808' : '#ffffff'}
                        fillOpacity={active ? 1 : 0.45}
                      />
                    );
                  })}
                </svg>
              )}
            </div>
          )}

          {/* لایه رویی: اسکچ خطی سه‌بعدی SVG (مستقل در تب sketchSvg یا منطبق روی رندر در تب hybrid) */}
          {(tab === 'sketchSvg' || tab === 'hybrid') && (
            <div className="absolute inset-0">{renderSketchSvg(tab === 'hybrid')}</div>
          )}

          {/* نوار پیشرفت مونتاژ قطعات در حالت اسکچ SVG */}
          {tab === 'sketchSvg' && !assembled && (
            <div className="absolute top-3 inset-x-3 pointer-events-none">
              <div className="glass-box rounded-2xl px-3.5 py-2.5">
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                  <span className="text-[#ffc808]">
                    در حال ترسیم و مونتاژ اسکچ مهندسی… {PART_STAGE_FA[activeStage]}
                  </span>
                  <span className="text-white">{faNum(assemblyPercent)}٪</span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-white/10 overflow-hidden" dir="ltr">
                  <div
                    className="h-full rounded-full bg-[#ffc808] transition-[width] duration-150"
                    style={{ width: `${assemblyPercent}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* دکمه شناور سوییچ سریع بین رندر 3D و اسکچ خطی SVG در گوشه بالا */}
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
            {tab === 'render360' ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  switchTab('sketchSvg');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 hover:bg-[#ffc808] text-[#ffc808] hover:text-[#0b0b0e] border border-[#ffc808]/50 text-[11px] font-extrabold backdrop-blur-md transition-all shadow-lg"
              >
                <PenTool className="w-3.5 h-3.5" />
                <span>مشاهده اسکچ خطی SVG همین زاویه</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  switchTab('render360');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 hover:bg-[#ffc808] text-[#ffc808] hover:text-[#0b0b0e] border border-[#ffc808]/50 text-[11px] font-extrabold backdrop-blur-md transition-all shadow-lg"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>بازگشت به رندر ۳ بعدی چرخشی</span>
              </button>
            )}
          </div>

          {/* نوار توضیح پایین بوم */}
          <div className="pointer-events-none absolute bottom-2.5 inset-x-3 flex items-center justify-between gap-2">
            <span className="glass-pill-dark rounded-full px-3 py-1 text-[11px] font-bold text-zinc-100 truncate max-w-[72%]">
              {tab === 'sketchSvg'
                ? 'اسکچ برداری سه‌بعدی (SVG) — منطبق بر ابعاد اجرایی غرفه اکووات'
                : currentRenderFrame.label}
            </span>

            <span className="hidden sm:inline-flex items-center gap-1 glass-pill-dark rounded-full px-2.5 py-1 text-[10.5px] font-bold text-[#ffc808] shrink-0">
              <Hand className="w-3.5 h-3.5" />
              <span>بکشید و ۳۶۰° بچرخانید</span>
            </span>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* نوار کنترل‌های چرخش، مونتاژ و اسلایدر زاویه ۳۶۰ درجه                  */}
      {/* =================================================================== */}
      {tab !== 'realPhoto' && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setPinnedExtraRender(null);
              setAutoRotate((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl glass-box text-[11px] font-bold text-zinc-100 hover:border-[#ffc808]/50"
          >
            {autoRotate && !pinnedExtraRender ? (
              <Pause className="w-3.5 h-3.5 text-[#ffc808]" />
            ) : (
              <Play className="w-3.5 h-3.5 text-[#ffc808]" />
            )}
            <span>{autoRotate && !pinnedExtraRender ? 'توقف چرخش ۳۶۰°' : 'چرخش خودکار ۳۶۰°'}</span>
          </button>

          {tab === 'sketchSvg' && (
            <button
              type="button"
              onClick={triggerSketchAssembly}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#ffc808] text-[#0b0b0e] text-[11px] font-black hover:bg-[#ffd235]"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>بازپخش مونتاژ قطعات</span>
            </button>
          )}

          {(tab === 'sketchSvg' || tab === 'hybrid') && (
            <button
              type="button"
              onClick={() => setShowLabels((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl glass-box text-[11px] font-bold text-zinc-100"
            >
              <Tags className="w-3.5 h-3.5 text-[#ffc808]" />
              <span>{showLabels ? 'پنهان کردن برچسب‌ها' : 'برچسب‌های فنی'}</span>
            </button>
          )}

          <div className="flex items-center gap-2 flex-1 min-w-[155px] glass-box rounded-xl px-3 py-1.5">
            <span className="text-[10px] font-bold text-zinc-400 whitespace-nowrap">مدار ۳۶۰°</span>
            <input
              type="range"
              min={0}
              max={359}
              value={displayAngle}
              onChange={(e) => goToAngle(Number(e.target.value))}
              className="w-full accent-[#ffc808] cursor-pointer"
              aria-label="تنظیم زاویه چرخش ۳۶۰ درجه غرفه"
            />
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* گالری بندانگشتی نماهای تکمیلی: دید پرنده، داخل غرفه و عکس اجراشده    */}
      {/* =================================================================== */}
      <div className="mt-3 pt-2.5 border-t border-white/10">
        {tab === 'realPhoto' ? (
          <>
            <div className="flex items-center justify-between px-1 mb-2">
              <span className="text-[11px] font-extrabold text-zinc-300">
                ۶ زاویه واقعی از اجرای نهایی غرفه در سالن نمایشگاه:
              </span>
              <span className="text-[10px] text-zinc-400">کلیک روی هر زاویه</span>
            </div>
            <div className="grid grid-cols-6 gap-1.5">
              {ECOWAT_PHOTOS.map((p, i) => (
                <button
                  key={p.src}
                  type="button"
                  onClick={() => setPhotoIdx(i)}
                  className={`relative rounded-xl overflow-hidden aspect-[16/10] border transition-all ${
                    photoIdx === i
                      ? 'border-[#ffc808] ring-2 ring-[#ffc808]/40'
                      : 'border-white/15 opacity-70 hover:opacity-100'
                  }`}
                  title={p.label}
                >
                  <img src={p.src} alt={p.label} className="w-full h-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between px-1 mb-2">
              <span className="text-[11px] font-extrabold text-zinc-300 flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-[#ffc808]" />
                <span>نماهای دید پرنده (پلان بالا) و طراحی داخلی غرفه:</span>
              </span>
              {pinnedExtraRender && (
                <button
                  type="button"
                  onClick={() => setPinnedExtraRender(null)}
                  className="text-[10.5px] font-extrabold text-[#ffc808] hover:underline"
                >
                  بازگشت به مدار چرخش بیرونی ۳۶۰°
                </button>
              )}
            </div>

            <div className="grid grid-cols-6 gap-1.5">
              {ECOWAT_EXTRA_RENDERS.map((item) => {
                const isSelected = pinnedExtraRender?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setPinnedExtraRender(item);
                      angleRef.current = item.angle;
                      targetAngleRef.current = null;
                      if (tab === 'sketchSvg') {
                        // در تب اسکچ هم زاویه را با آن نما هم‌راستا می‌کند
                        setPinnedExtraRender(null);
                        goToAngle(item.angle);
                      }
                    }}
                    className={`group relative rounded-xl overflow-hidden aspect-[16/10] border transition-all ${
                      isSelected
                        ? 'border-[#ffc808] ring-2 ring-[#ffc808]/45'
                        : 'border-white/15 opacity-75 hover:opacity-100'
                    }`}
                    title={item.label}
                  >
                    <img
                      src={item.src}
                      alt={item.label}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      loading="lazy"
                    />
                    <span className="absolute bottom-0.5 right-0.5 px-1 py-0.2 rounded bg-black/75 text-[8.5px] font-bold text-[#ffc808]">
                      {item.kind === 'aerial' ? 'دید بالا' : 'داخلی'}
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default EcowatBooth360;

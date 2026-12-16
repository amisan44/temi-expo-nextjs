"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Globe2,
  ArrowUpLeft,
  ArrowLeft,
  Briefcase,
  CheckCircle2,
} from 'lucide-react';
import { COVERED_INDUSTRIES } from '../data/mockWordpressData';
import { iranProvinces, IranProvinceShape } from '../data/iranMap/iranProvinces';
import { iranBorder, caspianD, persianGulfD } from '../data/iranMap/iranMapData';

interface IranMapCity {
  id: string;
  name: string;
  provinceClass: string;
  provinceName: string;
  slugUrl: string;
  isCapital?: boolean;
  isPrimarySeo?: boolean;
  roleLabel: string;
  x: number;
  y: number;
}

/** مختصات دقیق شهرهای نمایشگاهی روی viewBox="20 0 970 960" مخزن masoudnemati/iran-map */
const IRAN_MAP_CITIES: IranMapCity[] = [
  {
    id: 'tehran',
    name: 'تهران',
    provinceClass: 'tehran',
    provinceName: 'استان تهران',
    slugUrl: '/exhibition-stand-tehran/',
    isCapital: true,
    isPrimarySeo: true,
    roleLabel: 'دفتر مرکزی تمی اکسپو · دارای گرید غرفه‌سازی نمایشگاه بین‌المللی تهران',
    x: 392,
    y: 274,
  },
  {
    id: 'isfahan',
    name: 'اصفهان',
    provinceClass: 'isfahan',
    provinceName: 'استان اصفهان',
    slugUrl: '/exhibition-stand-isfahan/',
    isPrimarySeo: true,
    roleLabel: 'طراحی و اجرای غرفه در نمایشگاه بین‌المللی اصفهان',
    x: 398,
    y: 445,
  },
  {
    id: 'mashhad',
    name: 'مشهد',
    provinceClass: 'khorasan-razavi',
    provinceName: 'استان خراسان رضوی',
    slugUrl: '/exhibition-stand-mashhad/',
    isPrimarySeo: true,
    roleLabel: 'اجرای پروژه‌های غرفه‌سازی در نمایشگاه بین‌المللی مشهد',
    x: 748,
    y: 212,
  },
  {
    id: 'shiraz',
    name: 'شیراز',
    provinceClass: 'fars',
    provinceName: 'استان فارس',
    slugUrl: '/exhibition-stand-shiraz/',
    isPrimarySeo: true,
    roleLabel: 'خدمات طراحی و ساخت غرفه در نمایشگاه بین‌المللی شیراز',
    x: 432,
    y: 622,
  },
  {
    id: 'tabriz',
    name: 'تبریز',
    provinceClass: 'azerbaijan-east',
    provinceName: 'استان آذربایجان شرقی',
    slugUrl: '/exhibition-stand-tabriz/',
    isPrimarySeo: true,
    roleLabel: 'اجرای سازه‌های نمایشگاهی در نمایشگاه بین‌المللی تبریز',
    x: 146,
    y: 122,
  },
  {
    id: 'kish',
    name: 'کیش',
    provinceClass: 'hormozgan',
    provinceName: 'منطقه آزاد کیش (هرمزگان)',
    slugUrl: '/exhibition-stand-kish/',
    isPrimarySeo: true,
    roleLabel: 'غرفه‌سازی تخصصی در مرکز نمایشگاه‌های بین‌المللی کیش',
    x: 491,
    y: 803,
  },
  {
    id: 'rasht',
    name: 'رشت',
    provinceClass: 'gilan',
    provinceName: 'استان گیلان',
    slugUrl: '/exhibition-stand-gilan/',
    roleLabel: 'پوشش اجرایی نمایشگاه‌های استان گیلان و شمال کشور',
    x: 282,
    y: 158,
  },
  {
    id: 'sari',
    name: 'ساری',
    provinceClass: 'mazandaran',
    provinceName: 'استان مازندران',
    slugUrl: '/exhibition-stand-mazandaran/',
    roleLabel: 'پوشش اجرایی نمایشگاه‌های بین‌المللی مازندران',
    x: 432,
    y: 218,
  },
  {
    id: 'karaj',
    name: 'کرج',
    provinceClass: 'alborz',
    provinceName: 'استان البرز',
    slugUrl: '/exhibition-stand-alborz/',
    roleLabel: 'اجرای غرفه‌ها و رویدادهای صنعتی استان البرز',
    x: 344,
    y: 250,
  },
  {
    id: 'kermanshah',
    name: 'کرمانشاه',
    provinceClass: 'kermanshah',
    provinceName: 'استان کرمانشاه',
    slugUrl: '/exhibition-stand-kermanshah/',
    roleLabel: 'پوشش نمایشگاه‌های غرب کشور',
    x: 138,
    y: 326,
  },
  {
    id: 'ahvaz',
    name: 'اهواز',
    provinceClass: 'khuzestan',
    provinceName: 'استان خوزستان',
    slugUrl: '/exhibition-stand-ahvaz/',
    roleLabel: 'غرفه‌سازی نمایشگاه‌های تخصصی نفت، گاز، حفاری و صنعت خوزستان',
    x: 238,
    y: 515,
  },
  {
    id: 'bushehr',
    name: 'بوشهر',
    provinceClass: 'bushehr',
    provinceName: 'استان بوشهر',
    slugUrl: '/exhibition-stand-bushehr/',
    roleLabel: 'غرفه‌سازی نمایشگاه‌های انرژی، پارس جنوبی و صنایع دریایی',
    x: 356,
    y: 668,
  },
  {
    id: 'yazd',
    name: 'یزد',
    provinceClass: 'yazd',
    provinceName: 'استان یزد',
    slugUrl: '/exhibition-stand-yazd/',
    roleLabel: 'پوشش نمایشگاه‌های صنعتی، معدن و کاشی و سرامیک یزد',
    x: 554,
    y: 472,
  },
  {
    id: 'kerman',
    name: 'کرمان',
    provinceClass: 'kerman',
    provinceName: 'استان کرمان',
    slugUrl: '/exhibition-stand-kerman/',
    roleLabel: 'پوشش نمایشگاه‌های معدنی و صنعتی جنوب شرق کشور',
    x: 642,
    y: 615,
  },
  {
    id: 'bandarabbas',
    name: 'بندرعباس',
    provinceClass: 'hormozgan',
    provinceName: 'استان هرمزگان',
    slugUrl: '/exhibition-stand-hormozgan/',
    roleLabel: 'غرفه‌سازی رویدادهای دریایی، بندری و منطقه آزاد قشم و هرمزگان',
    x: 604,
    y: 748,
  },
];

const LAKE_JAZMOURIAN_D =
  'M 735.39 728.39 C 739.32 725.48 744.50 726.12 749.09 726.06 C 748.87 730.23 748.85 734.76 746.25 738.27 C 744.31 740.90 742.24 743.89 739.07 745.09 C 735.82 743.00 735.87 738.59 734.78 735.26 C 734.53 733.01 733.02 729.97 735.39 728.39 Z';
const LAKE_QOM_D =
  'M 392.53 316.41 C 396.15 319.51 400.05 322.33 403.25 325.88 C 405.56 328.37 405.60 331.94 406.17 335.09 C 399.76 335.20 393.56 333.51 387.51 331.56 C 390.12 326.86 392.05 321.79 392.53 316.41 Z';
const LAKE_URMIA_D =
  'M 70.94 100.38 C 76.66 94.04 88.01 97.27 90.48 105.14 C 89.12 111.83 86.35 118.54 87.47 125.50 C 88.30 127.83 90.56 129.30 92.62 130.47 C 95.27 131.90 98.30 130.53 101.12 130.96 C 104.02 131.89 105.83 134.55 107.85 136.66 C 105.87 138.36 103.19 140.92 105.12 143.69 C 109.33 148.80 115.47 152.40 118.27 158.65 C 118.78 159.50 118.71 160.29 118.05 161.03 C 115.60 163.09 112.39 164.01 109.96 166.10 C 109.61 169.05 109.90 172.04 109.99 175.00 C 107.00 174.40 103.25 174.51 101.33 171.69 C 96.74 164.74 92.82 157.11 86.45 151.56 C 83.31 148.97 83.19 144.67 81.91 141.10 C 80.21 136.23 78.11 131.51 76.67 126.55 C 75.23 125.31 73.66 124.19 72.49 122.68 C 71.82 120.64 71.96 118.40 72.41 116.33 C 73.48 112.43 78.57 111.08 79.29 107.06 C 79.94 102.30 74.03 101.97 70.94 100.38 Z';

/* ============================================================================
   کره زمین سه‌بعدی در حال چرخش (3D Rotating SVG Globe) با خطوط پروازی از ایران به اروپا و آسیا
============================================================================ */
const RotatingGlobeSvg: React.FC = () => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      setPhase((p) => (p + 0.014) % (Math.PI * 2));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const centerLon = 54 + Math.sin(phase) * 20;
  const centerLat = 26;
  const R = 148;
  const CX = 220;
  const CY = 185;

  const projectGeo = (latDeg: number, lonDeg: number) => {
    const lat = (latDeg * Math.PI) / 180;
    const lon = ((lonDeg - centerLon) * Math.PI) / 180;
    const lat0 = (centerLat * Math.PI) / 180;

    const x = R * Math.cos(lat) * Math.sin(lon);
    const y = R * (Math.cos(lat0) * Math.sin(lat) - Math.sin(lat0) * Math.cos(lat) * Math.cos(lon));
    const z = Math.sin(lat0) * Math.sin(lat) + Math.cos(lat0) * Math.cos(lat) * Math.cos(lon);

    return { x: CX + x, y: CY - y, visible: z > -0.05, z };
  };

  const meridianShift = ((phase * 180) / Math.PI) * 1.4;
  const meridians: string[] = [];
  for (let m = -180; m < 180; m += 24) {
    const lonVal = ((m + meridianShift + 180) % 360) - 180 + centerLon;
    const pts: string[] = [];
    for (let lat = -75; lat <= 75; lat += 6) {
      const p = projectGeo(lat, lonVal);
      if (p.visible) pts.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`);
    }
    if (pts.length > 3) meridians.push(`M ${pts.join(' L ')}`);
  }

  const parallels: string[] = [];
  [-45, -20, 0, 22, 42, 62].forEach((lat) => {
    const pts: string[] = [];
    for (let lon = centerLon - 88; lon <= centerLon + 88; lon += 6) {
      const p = projectGeo(lat, lon);
      if (p.visible) pts.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`);
    }
    if (pts.length > 3) parallels.push(`M ${pts.join(' L ')}`);
  });

  const eurasiaLand: [number, number][] = [
    [37, -8],
    [48, -4],
    [55, 8],
    [60, 24],
    [64, 55],
    [60, 95],
    [48, 128],
    [35, 136],
    [23, 114],
    [12, 102],
    [8, 78],
    [24, 67],
    [26, 56],
    [14, 44],
    [31, 33],
    [41, 29],
    [40, 15],
  ];
  const eurasiaPts = eurasiaLand
    .map(([la, lo]) => projectGeo(la, lo))
    .filter((p) => p.visible)
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(' ');

  const iranOrigin = projectGeo(35.7, 51.4);

  const destinations = [
    { id: 'de', label: 'اروپا · آلمان', lat: 50.1, lon: 8.7 },
    { id: 'it', label: 'اروپا · ایتالیا', lat: 45.4, lon: 9.2 },
    { id: 'tr', label: 'ترکیه · استانبول', lat: 41.0, lon: 29.0 },
    { id: 'ae', label: 'آسیا · امارات (دبی)', lat: 25.2, lon: 55.3 },
    { id: 'cn', label: 'شرق آسیا · شانگهای', lat: 31.2, lon: 121.4 },
    { id: 'ru', label: 'اوراسیا · مسکو', lat: 55.7, lon: 37.6 },
  ];

  return (
    <svg
      viewBox="0 0 440 370"
      className="w-full h-auto"
      role="img"
      aria-label="کره زمین سه‌بعدی در حال چرخش با خطوط ارتباطی غرفه‌سازی بین‌المللی از ایران به کشورهای اروپا و آسیا"
    >
      <defs>
        <radialGradient id="globeSphereGrad" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#262837" />
          <stop offset="60%" stopColor="#101118" />
          <stop offset="100%" stopColor="#07070b" />
        </radialGradient>
        <radialGradient id="globeAtmosGlow" cx="50%" cy="50%" r="50%">
          <stop offset="72%" stopColor="#ffc808" stopOpacity="0" />
          <stop offset="92%" stopColor="#ffc808" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#ffc808" stopOpacity="0" />
        </radialGradient>
        <clipPath id="globeClip">
          <circle cx={CX} cy={CY} r={R} />
        </clipPath>
      </defs>

      <circle cx={CX} cy={CY} r={R + 24} fill="url(#globeAtmosGlow)" />

      <ellipse
        cx={CX}
        cy={CY}
        rx={R + 18}
        ry={54}
        transform={`rotate(-18 ${CX} ${CY})`}
        fill="none"
        stroke="#ffc808"
        strokeOpacity="0.22"
        strokeWidth="1.1"
        strokeDasharray="5 5"
      />

      <circle cx={CX} cy={CY} r={R} fill="url(#globeSphereGrad)" stroke="#ffc808" strokeOpacity="0.45" strokeWidth="1.6" />

      <g clipPath="url(#globeClip)">
        {eurasiaPts && (
          <polygon
            points={eurasiaPts}
            fill="#ffc808"
            fillOpacity="0.11"
            stroke="#ffc808"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
        )}

        {parallels.map((d, idx) => (
          <path key={`par-${idx}`} d={d} fill="none" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="0.9" />
        ))}

        {meridians.map((d, idx) => (
          <path key={`mer-${idx}`} d={d} fill="none" stroke="#ffffff" strokeOpacity="0.11" strokeWidth="0.9" />
        ))}
      </g>

      {destinations.map((dest, idx) => {
        const target = projectGeo(dest.lat, dest.lon);
        if (!target.visible || !iranOrigin.visible) return null;

        const midX = (iranOrigin.x + target.x) / 2;
        const midY = (iranOrigin.y + target.y) / 2 - 34;
        const arcPath = `M ${iranOrigin.x.toFixed(1)} ${iranOrigin.y.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(
          1,
        )} ${target.x.toFixed(1)} ${target.y.toFixed(1)}`;

        return (
          <g key={dest.id}>
            <path d={arcPath} fill="none" stroke="#ffc808" strokeOpacity="0.28" strokeWidth="1.3" strokeDasharray="3 3" />
            <motion.path
              d={arcPath}
              fill="none"
              stroke="#ffc808"
              strokeWidth="2.4"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="0.32 1"
              animate={{ strokeDashoffset: [1, -0.35] }}
              transition={{
                duration: 3.2,
                delay: idx * 0.4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            <circle cx={target.x} cy={target.y} r="7" fill="#ffc808" fillOpacity="0.2" />
            <circle cx={target.x} cy={target.y} r="3.5" fill="#ffffff" stroke="#ffc808" strokeWidth="1.4" />
            <text
              x={target.x}
              y={target.y - 10}
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill="#f4f4f6"
            >
              {dest.label}
            </text>
          </g>
        );
      })}

      {iranOrigin.visible && (
        <g>
          <motion.circle
            cx={iranOrigin.x}
            cy={iranOrigin.y}
            r="16"
            fill="#ffc808"
            fillOpacity="0.28"
            animate={{ scale: [0.85, 1.35, 0.85] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            style={{ transformOrigin: `${iranOrigin.x}px ${iranOrigin.y}px` }}
          />
          <circle cx={iranOrigin.x} cy={iranOrigin.y} r="6" fill="#ffc808" stroke="#0b0b0e" strokeWidth="2" />
          <rect
            x={iranOrigin.x - 30}
            y={iranOrigin.y + 9}
            width="60"
            height="17"
            rx="8"
            fill="#ffc808"
          />
          <text
            x={iranOrigin.x}
            y={iranOrigin.y + 20.5}
            textAnchor="middle"
            fontSize="9"
            fontWeight="800"
            fill="#0b0b0e"
          >
            ایران (تهران)
          </text>
        </g>
      )}

      <text x={CX} y="356" textAnchor="middle" fontSize="8.5" fontWeight="500" fill="#a1a1aa" letterSpacing="1">
        پوشش بین‌المللی نمایشگاه‌های اروپا و آسیا از مبدا ایران
      </text>
    </svg>
  );
};

export const GeographyAndIndustriesSection: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<IranMapCity>(IRAN_MAP_CITIES[0]);
  const [hoveredProvince, setHoveredProvince] = useState<IranProvinceShape | null>(null);

  const handleProvinceInteract = (prov: IranProvinceShape) => {
    const matchedCity = IRAN_MAP_CITIES.find((c) => c.provinceClass === prov.className);
    if (matchedCity) {
      setSelectedCity(matchedCity);
    }
  };

  return (
    <>
      {/* =====================================================================
          بخش ششم: غرفه‌سازی در تهران و تمام شهرهای ایران + نقشه کامل SVG ایران (۳۱ استان + دریای خزر و خلیج فارس)
      ===================================================================== */}
      <section
        id="iran-coverage"
        aria-labelledby="iran-heading"
        className="relative py-20 sm:py-28 bg-[#09090d] border-t border-white/[0.07] overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Right Content Column */}
            <div className="lg:col-span-6 text-right">
              <span className="inline-flex items-center gap-2 text-xs font-bold px-3.5 py-1.5 rounded-full bg-[#ffc808]/15 text-[#ffc808] border border-[#ffc808]/35 mb-4">
                <MapPin className="w-3.5 h-3.5" />
                <span>پوشش سراسری نمایشگاه‌های داخلی (۳۱ استان کشور)</span>
              </span>

              <h2
                id="iran-heading"
                className="text-2xl sm:text-4xl font-extrabold text-white leading-snug"
              >
                غرفه‌سازی در تهران و تمام شهرهای ایران
              </h2>

              <div className="mt-5 space-y-4 text-sm sm:text-[15.5px] text-zinc-300 font-light leading-8">
                <p>
                  تهران به دلیل میزبانی طیف گسترده‌ای از نمایشگاه‌های تخصصی و بین‌المللی، یکی از مهم‌ترین مراکز فعالیت
                  شرکت‌های غرفه‌سازی در کشور است. اجرای غرفه در این شهر نیازمند آشنایی با شرایط محل برگزاری، زمان‌بندی
                  سالن‌ها و الزامات فنی و اجرایی نمایشگاه‌هاست.
                </p>
                <p>
                  <strong className="text-white font-bold">تمی اکسپو</strong> با استقرار دفتر مرکزی در تهران و برخورداری
                  از <strong className="text-[#ffc808] font-bold">گرید غرفه‌سازی نمایشگاه بین‌المللی تهران</strong>،
                  خدمات طراحی و اجرای غرفه‌های نمایشگاهی را در این شهر ارائه می‌دهد.
                </p>
                <p>
                  علاوه بر تهران، امکان اجرای پروژه‌های نمایشگاهی در سایر شهرهای ایران نیز فراهم است.{' '}
                  <strong className="text-white font-semibold">اصفهان، مشهد، شیراز، تبریز و کیش</strong> از جمله شهرهای
                  مهمی هستند که تمی اکسپو آمادگی ارائه خدمات غرفه‌سازی در آن‌ها را دارد.
                </p>
                <p className="text-zinc-200 font-normal">
                  چه قصد حضور در یک نمایشگاه تخصصی در تهران را داشته باشید و چه برای معرفی برند خود در نمایشگاه‌های سایر
                  شهرها برنامه‌ریزی کنید، می‌توانید برای طراحی، ساخت و اجرای غرفه با تیم تمی اکسپو در ارتباط باشید.
                </p>
              </div>

              {/* شهرهای اصلی با قابلیت لینک به برگه‌های سئوی وردپرس */}
              <div className="mt-7">
                <div className="text-xs font-medium text-zinc-400 mb-3">
                  دسترسی سریع به صفحات اختصاصی شهرهای مهم ایران:
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {IRAN_MAP_CITIES.filter((c) => c.isPrimarySeo).map((city) => {
                    const active = selectedCity.id === city.id;
                    return (
                      <a
                        key={city.id}
                        href={city.slugUrl}
                        onClick={(e) => {
                          e.preventDefault();
                          setSelectedCity(city);
                        }}
                        onMouseEnter={() => setSelectedCity(city)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                          active
                            ? 'bg-[#ffc808] text-[#0b0b0e] border-[#ffc808] shadow-gold'
                            : 'glass-pill-dark text-zinc-200 hover:border-[#ffc808]/50'
                        }`}
                      >
                        <span>غرفه‌سازی در {city.name}</span>
                        <ArrowUpLeft className="w-3.5 h-3.5" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Left Column: نقشه دقیق و کامل SVG ایران با ۳۱ استان (masoudnemati/iran-map) */}
            <div className="lg:col-span-6">
              <div className="glass-box rounded-[30px] p-5 sm:p-6 relative">
                <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-white/10">
                  <span className="text-xs sm:text-sm font-bold text-[#ffc808]">
                    نقشه شهرهای تحت پوشش غرفه‌سازی در ایران
                  </span>
                  <span className="text-[11px] font-light text-zinc-300">
                    {hoveredProvince ? `استان: ${hoveredProvince.name}` : 'روی استان‌ها یا شهرها کلیک کنید'}
                  </span>
                </div>

                <div className="relative w-full aspect-[970/910] rounded-2xl bg-[#0a0b10] border border-white/10 overflow-hidden p-2 sm:p-3">
                  <svg
                    viewBox="20 0 970 960"
                    className="w-full h-full select-none"
                    role="img"
                    aria-label="نقشه کامل استان‌ها و شهرهای ایران تحت پوشش خدمات غرفه‌سازی تمی اکسپو"
                  >
                    {/* مرز کلی ایران */}
                    <g>
                      <path d={iranBorder} fill="#ffc808" fillOpacity="0.28" />
                    </g>

                    {/* ۳۱ استان دقیق ایران با تعامل موس */}
                    <g>
                      {iranProvinces.map((prov) => {
                        const isSelectedProvince = selectedCity.provinceClass === prov.className;
                        const isHoveredProvince = hoveredProvince?.id === prov.id;
                        const hasExhibitionHub = IRAN_MAP_CITIES.some(
                          (c) => c.provinceClass === prov.className && c.isPrimarySeo,
                        );

                        let fill = '#1b1d29';
                        if (isSelectedProvince) fill = '#524312';
                        else if (isHoveredProvince) fill = '#34374c';
                        else if (hasExhibitionHub) fill = '#242736';

                        return (
                          <path
                            key={prov.id}
                            d={prov.d}
                            fill={fill}
                            stroke={isSelectedProvince ? '#ffc808' : '#ffffff'}
                            strokeOpacity={isSelectedProvince ? 0.95 : 0.16}
                            strokeWidth={isSelectedProvince ? 2.6 : 1.1}
                            onMouseEnter={() => setHoveredProvince(prov)}
                            onMouseLeave={() => setHoveredProvince(null)}
                            onClick={() => handleProvinceInteract(prov)}
                            className="cursor-pointer transition-colors duration-200"
                          />
                        );
                      })}
                    </g>

                    {/* دریای خزر، خلیج فارس، دریای عمان و جزایر ایرانی */}
                    <g>
                      <path
                        d={caspianD}
                        fill="#38bdf8"
                        fillOpacity="0.16"
                        stroke="#38bdf8"
                        strokeOpacity="0.45"
                        strokeWidth="1.6"
                      />
                      <path
                        d={persianGulfD}
                        fill="#38bdf8"
                        fillOpacity="0.16"
                        stroke="#38bdf8"
                        strokeOpacity="0.45"
                        strokeWidth="1.6"
                      />
                    </g>

                    {/* دریاچه‌های ارومیه، قم و جازموریان */}
                    <g fill="#38bdf8" fillOpacity="0.24">
                      <path d={LAKE_URMIA_D} />
                      <path d={LAKE_QOM_D} />
                      <path d={LAKE_JAZMOURIAN_D} />
                    </g>

                    {/* عناوین دریای خزر و خلیج فارس */}
                    <text
                      x="388"
                      y="128"
                      textAnchor="middle"
                      fontSize="21"
                      fontWeight="700"
                      fill="#7dd3fc"
                      opacity="0.88"
                    >
                      دریای خزر
                    </text>
                    <text
                      x="385"
                      y="835"
                      textAnchor="middle"
                      fontSize="24"
                      fontWeight="800"
                      fill="#7dd3fc"
                      opacity="0.92"
                    >
                      خلیج فارس
                    </text>
                    <text
                      x="785"
                      y="915"
                      textAnchor="middle"
                      fontSize="20"
                      fontWeight="600"
                      fill="#7dd3fc"
                      opacity="0.78"
                    >
                      دریای عمان
                    </text>

                    {/* خطوط لجستیک و اعزام مستقیم از دفتر مرکزی تهران به شهرهای نمایشگاهی کشور */}
                    {IRAN_MAP_CITIES.filter((c) => !c.isCapital).map((city) => {
                      const isTarget = selectedCity.id === city.id;
                      return (
                        <motion.line
                          key={`line-${city.id}`}
                          x1={392}
                          y1={274}
                          x2={city.x}
                          y2={city.y}
                          stroke="#ffc808"
                          strokeOpacity={isTarget ? 0.95 : city.isPrimarySeo ? 0.42 : 0.18}
                          strokeWidth={isTarget ? 4.2 : 2}
                          strokeDasharray="8 8"
                          animate={{ strokeDashoffset: [0, -32] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                          className="pointer-events-none"
                        />
                      );
                    })}

                    {/* نشانگر شهرها روی نقشه دقیق ایران */}
                    {IRAN_MAP_CITIES.map((city) => {
                      const active = selectedCity.id === city.id;
                      const rDot = city.isCapital ? 13 : active ? 11 : city.isPrimarySeo ? 8.5 : 6.5;

                      return (
                        <g
                          key={city.id}
                          onClick={() => setSelectedCity(city)}
                          onMouseEnter={() => setSelectedCity(city)}
                          className="cursor-pointer"
                        >
                          {(active || city.isCapital) && (
                            <motion.circle
                              cx={city.x}
                              cy={city.y}
                              r={city.isCapital ? 28 : 24}
                              fill="#ffc808"
                              fillOpacity="0.28"
                              animate={{ scale: [0.85, 1.35, 0.85] }}
                              transition={{ duration: 2.2, repeat: Infinity }}
                              style={{ transformOrigin: `${city.x}px ${city.y}px` }}
                            />
                          )}

                          <circle
                            cx={city.x}
                            cy={city.y}
                            r={rDot}
                            fill={
                              city.isCapital || active
                                ? '#ffc808'
                                : city.isPrimarySeo
                                ? '#ffffff'
                                : '#d4d4d8'
                            }
                            stroke="#09090d"
                            strokeWidth="3.2"
                          />

                          {/* لیبل خوانا با پس‌زمینه نیمه‌شفاف برای جلوگیری از تداخل با خطوط استان‌ها */}
                          <g transform={`translate(${city.x}, ${city.y - (city.isCapital ? 24 : 20)})`}>
                            <rect
                              x="-42"
                              y="-17"
                              width="84"
                              height="24"
                              rx="8"
                              fill={city.isCapital || active ? '#ffc808' : '#09090d'}
                              fillOpacity={city.isCapital || active ? 0.96 : 0.78}
                              stroke={city.isCapital || active ? '#ffc808' : '#ffffff'}
                              strokeOpacity={city.isCapital || active ? 1 : 0.18}
                              strokeWidth="1.2"
                            />
                            <text
                              x="0"
                              y="0"
                              textAnchor="middle"
                              fontSize={city.isCapital || active ? '17.5' : city.isPrimarySeo ? '16' : '14.5'}
                              fontWeight={city.isCapital || active ? '800' : city.isPrimarySeo ? '700' : '500'}
                              fill={city.isCapital || active ? '#09090d' : '#f4f4f6'}
                            >
                              {city.name}
                            </text>
                          </g>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* کادر مشخصات شهر انتخاب‌شده */}
                <div className="mt-4 p-4 rounded-2xl bg-black/45 border border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-extrabold text-[#ffc808]">
                        غرفه‌سازی در {selectedCity.name}
                      </span>
                      <span className="text-[11px] font-light text-zinc-400">
                        ({selectedCity.provinceName})
                      </span>
                    </div>
                    <div className="text-xs font-light text-zinc-300 mt-1">{selectedCity.roleLabel}</div>
                  </div>
                  <a
                    href={selectedCity.slugUrl}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#ffc808]/15 border border-[#ffc808]/40 text-[#ffc808] text-xs font-bold hover:bg-[#ffc808] hover:text-[#0b0b0e] transition-all"
                  >
                    <span>استعلام اجرا در {selectedCity.name}</span>
                    <ArrowUpLeft className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          بخش هفتم: غرفه‌سازی خارج از کشور + کره زمین سه‌بعدی در حال گردش با خطوط از ایران به اروپا و آسیا
      ===================================================================== */}
      <section
        id="international"
        aria-labelledby="international-heading"
        className="relative py-20 sm:py-28 bg-[#070709] border-t border-white/[0.07] overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-box-gold rounded-[32px] p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* کره زمین در حال گردش با خطوط ارتباطی از ایران به اروپا و آسیا */}
              <div className="lg:col-span-5 order-2 lg:order-1">
                <div className="rounded-3xl bg-[#090a10] border border-white/10 p-3 sm:p-4">
                  <RotatingGlobeSvg />
                </div>
              </div>

              {/* متن بخش هفتم */}
              <div className="lg:col-span-7 order-1 lg:order-2 text-right">
                <span className="inline-flex items-center gap-2 text-xs font-bold px-3.5 py-1.5 rounded-full bg-[#ffc808]/20 text-[#ffc808] border border-[#ffc808]/40 mb-4">
                  <Globe2 className="w-3.5 h-3.5" />
                  <span>غرفه‌سازی برون‌مرزی در اروپا و آسیا</span>
                </span>

                <h2
                  id="international-heading"
                  className="text-2xl sm:text-4xl font-extrabold text-white leading-snug"
                >
                  طراحی و اجرای غرفه در نمایشگاه‌های بین‌المللی خارج از کشور
                </h2>

                <div className="mt-5 space-y-4 text-sm sm:text-[15.5px] text-zinc-200 font-light leading-8">
                  <p>
                    حضور در نمایشگاه‌های خارجی فرصت ارزشمندی برای معرفی محصولات، توسعه بازارهای صادراتی و ایجاد ارتباط
                    با مشتریان و شرکای تجاری بین‌المللی است. در چنین رویدادهایی، طراحی غرفه باید علاوه بر معرفی صحیح
                    هویت برند، با شرایط فنی و اجرایی محل برگزاری نیز هماهنگ باشد.
                  </p>
                  <p>
                    <strong className="text-white font-bold">تمی اکسپو</strong> امکان ارائه خدمات طراحی و اجرای غرفه در
                    خارج از ایران را دارد. برنامه‌ریزی هر پروژه بر اساس کشور میزبان، محل برگزاری نمایشگاه، متراژ غرفه،
                    ضوابط اجرایی، نوع سازه و امکانات مورد نیاز انجام می‌شود.
                  </p>
                  <p>
                    از طراحی اختصاصی و آماده‌سازی نقشه‌های اجرایی تا هماهنگی ساخت و برپایی غرفه، هدف ارائه راهکاری
                    متناسب با نیاز کسب‌وکار و شرایط نمایشگاه است.
                  </p>
                  <p className="text-[#ffc808] font-semibold">
                    برای بررسی امکان اجرای پروژه در کشور مورد نظر، اطلاعات نمایشگاه و مشخصات غرفه خود را با کارشناسان
                    تمی اکسپو در میان بگذارید.
                  </p>
                </div>

                <div className="mt-8">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-[#ffc808] hover:bg-[#ffd235] text-[#0b0b0e] font-extrabold text-sm sm:text-base shadow-gold transition-all"
                  >
                    <span>مشاوره غرفه‌سازی بین‌المللی</span>
                    <ArrowLeft className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          بخش هشتم: نمایشگاه‌ها و صنایع تحت پوشش
      ===================================================================== */}
      <section
        id="industries"
        aria-labelledby="industries-heading"
        className="relative py-20 sm:py-28 bg-[#0a0a0e] bg-dark-dots border-t border-white/[0.07]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="inline-flex items-center gap-2 text-xs font-bold px-3.5 py-1.5 rounded-full glass-pill-dark text-[#ffc808] mb-4">
              <Briefcase className="w-3.5 h-3.5" />
              <span>حوزه‌های قابل پوشش</span>
            </span>
            <h2
              id="industries-heading"
              className="text-2xl sm:text-4xl font-extrabold text-white leading-snug"
            >
              طراحی و ساخت غرفه برای نمایشگاه‌های تخصصی و عمومی
            </h2>
            <div className="mt-4 space-y-3 text-sm sm:text-[15.5px] text-zinc-300 font-light leading-8">
              <p>
                هر صنعت، مخاطبان و الزامات متفاوتی دارد. غرفه یک شرکت صنعتی ممکن است به فضای نمایش محصولات و تجهیزات
                نیاز داشته باشد، درحالی‌که یک برند فناوری به محیطی برای معرفی راهکارها و تعامل با بازدیدکنندگان احتیاج
                دارد.
              </p>
              <p>
                در <strong className="text-white font-bold">تمی اکسپو</strong>، طراحی غرفه بر اساس نوع فعالیت شرکت،
                ماهیت محصولات، اهداف بازاریابی و نحوه ارتباط با مخاطبان انجام می‌شود. توان اجرایی تمی اکسپو امکان طراحی
                و ساخت غرفه برای طیف گسترده‌ای از نمایشگاه‌ها را فراهم می‌کند؛ از جمله:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {COVERED_INDUSTRIES.map((ind, idx) => (
              <motion.div
                key={ind.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                whileHover={{ y: -3 }}
                className="glass-box rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 group"
              >
                <div className="flex items-center justify-between">
                  <CheckCircle2 className="w-4 h-4 text-[#ffc808]" />
                  <span className="text-xs font-bold text-white/25 group-hover:text-[#ffc808] transition-colors">
                    {ind.code}
                  </span>
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-white leading-7">
                  {ind.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

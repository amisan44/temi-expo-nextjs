"use client";

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Globe2,
  ArrowUpLeft,
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import { COVERED_INDUSTRIES } from '../data/mockWordpressData';
import { iranProvinces, IranProvinceShape } from '../data/iranMap/iranProvinces';
import { iranBorder, caspianD, persianGulfD } from '../data/iranMap/iranMapData';
import {
  DEFAULT_INTERNATIONAL_IMAGES,
  PortfolioProjectDTO,
  SiteSettingsDTO,
} from '@/lib/types';
import {
  EdgeBlurMarqueeHero,
  type EdgeBlurMarqueeImage,
} from './ui/edge-blur-marquee-hero';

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

interface GeographyAndIndustriesProps {
  settings?: SiteSettingsDTO;
  projects?: PortfolioProjectDTO[];
}

export const GeographyAndIndustriesSection: React.FC<GeographyAndIndustriesProps> = ({
  settings,
  projects,
}) => {
  const [selectedCity, setSelectedCity] = useState<IranMapCity>(IRAN_MAP_CITIES[0]);
  const [hoveredProvince, setHoveredProvince] = useState<IranProvinceShape | null>(null);

  const handleProvinceInteract = (prov: IranProvinceShape) => {
    const matchedCity = IRAN_MAP_CITIES.find((c) => c.provinceClass === prov.className);
    if (matchedCity) {
      setSelectedCity(matchedCity);
    }
  };

  /* تجمیع تصاویر غرفه‌های خارجی از پنل ادمین:
     ۱. پروژه‌های بین‌المللی ثبت‌شده در تب «مدیریت نمونه پروژه‌ها» (locationScope === 'international')
     ۲. لیست تصاویر غرفه‌های خارجی در تب «تنظیمات سایت» (settings.internationalImages)
     ۳. تصاویر پیش‌فرض در صورت خالی‌بودن */
  const internationalMarqueeRows = useMemo<EdgeBlurMarqueeImage[][]>(() => {
    const list: EdgeBlurMarqueeImage[] = [];
    const seen = new Set<string>();

    const pushImg = (src?: string, alt?: string) => {
      const clean = (src || '').trim();
      if (!clean || seen.has(clean)) return;
      seen.add(clean);
      list.push({ src: clean, alt: alt || 'غرفه نمایشگاهی بین‌المللی تمی اکسپو' });
    };

    if (projects && projects.length > 0) {
      projects
        .filter((p) => p.locationScope === 'international')
        .forEach((p) => {
          pushImg(p.featuredImage, `${p.title} - ${p.city}`);
          (p.galleryImages || []).forEach((g, idx) =>
            pushImg(g, `${p.title} (${p.city}) - تصویر ${idx + 2}`)
          );
        });
    }

    (settings?.internationalImages || []).forEach((src, idx) => {
      pushImg(src, `نمونه غرفه خارجی تمی اکسپو ${idx + 1}`);
    });

    if (list.length < 9) {
      DEFAULT_INTERNATIONAL_IMAGES.forEach((src, idx) => {
        pushImg(src, `غرفه بین‌المللی تمی اکسپو ${idx + 1}`);
      });
    }

    const row0: EdgeBlurMarqueeImage[] = [];
    const row1: EdgeBlurMarqueeImage[] = [];
    const row2: EdgeBlurMarqueeImage[] = [];

    list.forEach((item, idx) => {
      if (idx % 3 === 0) row0.push(item);
      else if (idx % 3 === 1) row1.push(item);
      else row2.push(item);
    });

    const ensureMin = (arr: EdgeBlurMarqueeImage[], min = 5) => {
      if (arr.length === 0) return list.slice(0, min);
      const out = [...arr];
      let i = 0;
      while (out.length < min) {
        out.push(arr[i % arr.length]);
        i += 1;
      }
      return out;
    };

    return [ensureMin(row0), ensureMin(row1), ensureMin(row2)];
  }, [projects, settings?.internationalImages]);

  return (
    <>
      {/* =====================================================================
          بخش ششم: غرفه‌سازی در تهران و تمام شهرهای ایران + نقشه کامل SVG ایران (فول‌واید)
      ===================================================================== */}
      <section
        id="iran-coverage"
        aria-labelledby="iran-heading"
        className="relative w-full py-16 sm:py-24 bg-[#c5c5c5] border-t border-zinc-400/50 overflow-hidden"
      >
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Right Content Column */}
            <div className="lg:col-span-6 text-right">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold px-3.5 py-1.5 rounded-2xl bg-[#0b0b0e] text-[#ffc808] mb-4 shadow-sm">
                <MapPin className="w-3.5 h-3.5" />
                <span>پوشش سراسری نمایشگاه‌های داخلی (۳۱ استان کشور)</span>
              </span>

              <h2
                id="iran-heading"
                className="text-2xl sm:text-4xl font-black text-zinc-950 leading-snug"
              >
                غرفه‌سازی در تهران و تمام شهرهای ایران
              </h2>

              <div className="mt-5 space-y-4 text-sm sm:text-[15.5px] text-zinc-900 font-light leading-8">
                <p>
                  تهران به دلیل میزبانی طیف گسترده‌ای از نمایشگاه‌های تخصصی و بین‌المللی، یکی از مهم‌ترین مراکز فعالیت
                  شرکت‌های غرفه‌سازی در کشور است. اجرای غرفه در این شهر نیازمند آشنایی با شرایط محل برگزاری، زمان‌بندی
                  سالن‌ها و الزامات فنی و اجرایی نمایشگاه‌هاست.
                </p>
                <p>
                  <strong className="text-zinc-950 font-bold">تمی اکسپو</strong> با استقرار دفتر مرکزی در تهران و برخورداری
                  از{' '}
                  <strong className="inline-block bg-[#0b0b0e] text-[#ffc808] px-2 py-0.5 rounded-xl font-extrabold text-xs sm:text-sm">
                    گرید غرفه‌سازی نمایشگاه بین‌المللی تهران
                  </strong>
                  ، خدمات طراحی و اجرای غرفه‌های نمایشگاهی را در این شهر ارائه می‌دهد.
                </p>
                <p>
                  علاوه بر تهران، امکان اجرای پروژه‌های نمایشگاهی در سایر شهرهای ایران نیز فراهم است.{' '}
                  <strong className="text-zinc-950 font-semibold">اصفهان، مشهد، شیراز، تبریز و کیش</strong> از جمله شهرهای
                  مهمی هستند که تمی اکسپو آمادگی ارائه خدمات غرفه‌سازی در آن‌ها را دارد.
                </p>
                <p className="text-zinc-950 font-normal">
                  چه قصد حضور در یک نمایشگاه تخصصی در تهران را داشته باشید و چه برای معرفی برند خود در نمایشگاه‌های سایر
                  شهرها برنامه‌ریزی کنید، می‌توانید برای طراحی، ساخت و اجرای غرفه با تیم تمی اکسپو در ارتباط باشید.
                </p>
              </div>

              <div className="mt-7">
                <div className="text-xs font-bold text-zinc-700 mb-3">
                  دسترسی سریع به صفحات اختصاصی شهرهای مهم ایران:
                </div>
                <div className="flex flex-wrap gap-2">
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
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all border ${
                          active
                            ? 'bg-[#0b0b0e] text-[#ffc808] border-[#0b0b0e] shadow-md'
                            : 'glass-box text-zinc-900 border-zinc-400/60 hover:border-zinc-950'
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

            {/* Left Column: نقشه دقیق و کامل SVG ایران */}
            <div className="lg:col-span-6">
              <div className="glass-box rounded-2xl p-4 sm:p-6 relative">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-zinc-400/50">
                  <span className="inline-block px-3 py-1 rounded-2xl bg-[#0b0b0e] text-xs font-extrabold text-[#ffc808]">
                    نقشه شهرهای تحت پوشش غرفه‌سازی در ایران
                  </span>
                  <span className="text-[11px] font-medium text-zinc-700">
                    {hoveredProvince ? `استان: ${hoveredProvince.name}` : 'روی استان‌ها یا شهرها کلیک کنید'}
                  </span>
                </div>

                <div className="relative w-full h-[350px] sm:h-[450px] lg:h-[520px] xl:h-[560px] rounded-2xl bg-[#0b0b0f] border border-zinc-900 overflow-hidden p-2 sm:p-3">
                  <svg
                    viewBox="20 0 970 960"
                    className="w-full h-full select-none"
                    role="img"
                    aria-label="نقشه کامل استان‌ها و شهرهای ایران تحت پوشش خدمات غرفه‌سازی تمی اکسپو"
                  >
                    <g>
                      <path d={iranBorder} fill="#ffc808" fillOpacity="0.28" />
                    </g>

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

                    <g fill="#38bdf8" fillOpacity="0.24">
                      <path d={LAKE_URMIA_D} />
                      <path d={LAKE_QOM_D} />
                      <path d={LAKE_JAZMOURIAN_D} />
                    </g>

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
                <div className="mt-4 p-4 rounded-2xl bg-[#0b0b0e] text-white flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-extrabold text-[#ffc808]">
                        غرفه‌سازی در {selectedCity.name}
                      </span>
                      <span className="text-[11px] font-light text-zinc-300">
                        ({selectedCity.provinceName})
                      </span>
                    </div>
                    <div className="text-xs font-light text-zinc-200 mt-1">{selectedCity.roleLabel}</div>
                  </div>
                  <a
                    href={selectedCity.slugUrl}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#ffc808] text-[#0b0b0e] text-xs font-black hover:bg-[#ffd235] transition-all"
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
          بخش هفتم: طراحی و اجرای غرفه در نمایشگاه‌های بین‌المللی خارج از کشور
          (الهام‌گرفته از EdgeBlurMarqueeHero با ۳ ردیف تصویر غرفه‌های خارجی قابل مدیریت از پنل ادمین)
      ===================================================================== */}
      <section
        id="international"
        aria-labelledby="international-heading"
        className="relative w-full h-[90vh] min-h-[660px] sm:min-h-[740px] max-h-[860px] bg-[#c5c5c5] border-t border-zinc-400/50 overflow-hidden"
      >
        <EdgeBlurMarqueeHero
          rowImages={internationalMarqueeRows}
          rows={3}
          directions={['ltr', 'rtl', 'ltr']}
          speed={34}
          draggable={true}
          hoverPause={false}
          cardWidth={350}
          cardHeight={255}
          phoneCardWidth={175}
          phoneCardHeight={132}
          cardGap={26}
          rowGap={24}
          radius={16}
          sharp={52}
          curve={90}
          depth={70}
          blur={18}
          stretch={140}
          smear={55}
          rainbow={75}
          wobble={18}
          sideFade={4}
          edgeFade={6}
          backdrop={true}
          backdropWidth={62}
          backdropHeight={74}
          backdropSoftness={22}
          backdropOpacity={92}
          backdropBlur={12}
          background="#c5c5c5"
          backdropColor="#dcdce0"
          contentWidth={820}
        >
          <div className="mx-auto w-full rounded-2xl border border-zinc-900/15 bg-[#ededf0]/90 px-4 py-5 sm:px-9 sm:py-8 backdrop-blur-xl shadow-[0_24px_60px_-20px_rgba(11,11,14,0.28)] text-center">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold px-3.5 py-1.5 rounded-2xl bg-[#0b0b0e] text-[#ffc808] mb-3.5 shadow-sm">
              <Globe2 className="w-3.5 h-3.5" />
              <span>غرفه‌سازی برون‌مرزی در اروپا، خاورمیانه و آسیا</span>
            </span>

            <h2
              id="international-heading"
              className="text-xl sm:text-3xl lg:text-4xl font-black text-zinc-950 leading-snug text-center"
            >
              طراحی و اجرای غرفه در نمایشگاه‌های{' '}
              <span className="inline-block bg-[#0b0b0e] text-[#ffc808] px-3 py-0.5 rounded-2xl">
                بین‌المللی خارج از کشور
              </span>
            </h2>

            <div className="mt-4 space-y-2.5 text-xs sm:text-[15px] text-zinc-900 font-light leading-7 sm:leading-8">
              <p className="!text-center [text-align-last:center]">
                حضور در نمایشگاه‌های خارجی فرصت ارزشمندی برای معرفی محصولات، توسعه بازارهای صادراتی و ایجاد ارتباط با
                مشتریان و شرکای تجاری بین‌المللی است. <strong className="text-zinc-950 font-bold">تمی اکسپو</strong> خدمات
                طراحی اختصاصی، نقشه‌های اجرایی، هماهنگی ساخت و برپایی غرفه در خارج از ایران را متناسب با ضوابط کشور میزبان
                ارائه می‌دهد.
              </p>
              <p className="hidden sm:block !text-center [text-align-last:center]">
                برای بررسی امکان اجرای پروژه در کشور مورد نظر، اطلاعات نمایشگاه و مشخصات غرفه خود را با کارشناسان تمی اکسپو
                در میان بگذارید. (می‌توانید ردیف‌های تصاویر غرفه‌های خارجی را با ماوس بکشید.)
              </p>
            </div>

            <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 sm:px-7 sm:py-3.5 rounded-2xl bg-[#0b0b0e] hover:bg-zinc-800 text-[#ffc808] font-black text-xs sm:text-sm shadow-lg transition-all"
              >
                <span>مشاوره غرفه‌سازی بین‌المللی</span>
                <ArrowLeft className="w-4 h-4" />
              </a>
              <a
                href="/projects"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 sm:py-3.5 rounded-2xl bg-white/85 border border-zinc-400 hover:border-zinc-950 text-zinc-950 font-bold text-xs sm:text-sm transition-all"
              >
                <span className="w-5 h-5 rounded-lg bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center">
                  <Layers className="w-3 h-3" />
                </span>
                <span>مشاهده غرفه‌های خارجی</span>
              </a>
            </div>
          </div>
        </EdgeBlurMarqueeHero>
      </section>

      {/* =====================================================================
          بخش هشتم: نمایشگاه‌ها و صنایع تحت پوشش (فول‌واید)
      ===================================================================== */}
      <section
        id="industries"
        aria-labelledby="industries-heading"
        className="relative w-full py-16 sm:py-24 bg-[#c5c5c5] bg-dark-dots border-t border-zinc-400/50"
      >
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-14">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold px-3.5 py-1.5 rounded-2xl bg-[#0b0b0e] text-[#ffc808] mb-4 shadow-sm">
              <Briefcase className="w-3.5 h-3.5" />
              <span>حوزه‌های قابل پوشش</span>
            </span>
            <h2
              id="industries-heading"
              className="text-2xl sm:text-4xl font-black text-zinc-950 leading-snug text-center"
            >
              طراحی و ساخت غرفه برای نمایشگاه‌های تخصصی و عمومی
            </h2>
            <div className="mt-4 space-y-3 text-sm sm:text-[15.5px] text-zinc-900 font-light leading-8">
              <p className="!text-center [text-align-last:center]">
                هر صنعت، مخاطبان و الزامات متفاوتی دارد. غرفه یک شرکت صنعتی ممکن است به فضای نمایش محصولات و تجهیزات
                نیاز داشته باشد، درحالی‌که یک برند فناوری به محیطی برای معرفی راهکارها و تعامل با بازدیدکنندگان احتیاج
                دارد.
              </p>
              <p className="!text-center [text-align-last:center]">
                در <strong className="text-zinc-950 font-bold">تمی اکسپو</strong>، طراحی غرفه بر اساس نوع فعالیت شرکت،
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
                  <span className="w-7 h-7 rounded-xl bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4" />
                  </span>
                  <span className="px-2.5 py-0.5 rounded-xl bg-black/10 text-xs font-extrabold text-zinc-800 group-hover:bg-[#0b0b0e] group-hover:text-[#ffc808] transition-colors">
                    {ind.code}
                  </span>
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-zinc-950 leading-7">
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

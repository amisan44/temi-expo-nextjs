"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/* ============================================================================
   ۱. طراحی غرفه نمایشگاهی — محیط نرم‌افزار مهندسی اتوکد (AutoCAD Workspace SVG)
============================================================================ */
export const AutoCadServiceSvg: React.FC = () => (
  <svg
    viewBox="0 0 360 195"
    className="w-full h-auto aspect-[360/195] max-h-[260px] lg:max-h-[280px] rounded-2xl bg-[#0a0c12] border border-white/10"
    role="img"
    aria-label="محیط طراحی مهندسی اتوکد غرفه نمایشگاهی تمی اکسپو با کراس‌هیر، لایه‌ها و خط فرمان"
  >
    {/* نوار ابزار بالایی محیط اتوکد */}
    <rect x="0" y="0" width="360" height="22" fill="#161821" />
    <line x1="0" y1="22" x2="360" y2="22" stroke="#ffffff" strokeOpacity="0.1" />
    <circle cx="13" cy="11" r="3.5" fill="#ff5f56" />
    <circle cx="24" cy="11" r="3.5" fill="#ffbd2e" />
    <circle cx="35" cy="11" r="3.5" fill="#27c93f" />
    <rect x="48" y="5" width="74" height="12" rx="3" fill="#ffc808" fillOpacity="0.18" stroke="#ffc808" strokeOpacity="0.5" strokeWidth="0.8" />
    <text x="85" y="13.5" textAnchor="middle" fontSize="6.8" fontWeight="800" fill="#ffc808">
      LAYER: BOOTH_3D
    </text>
    <text x="295" y="13.5" textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#9ca3af">
      AUTOCAD · DWG 1:50
    </text>

    {/* گرید مهندسی محیط اتوکد */}
    <g stroke="#2c3548" strokeOpacity="0.45" strokeWidth="0.6">
      {[44, 66, 88, 110, 132, 154].map((y) => (
        <line key={`gy-${y}`} x1="0" y1={y} x2="360" y2={y} />
      ))}
      {[36, 72, 108, 144, 180, 216, 252, 288, 324].map((x) => (
        <line key={`gx-${x}`} x1={x} y1="22" x2={x} y2="172" />
      ))}
    </g>

    {/* نماد UCS اتوکد گوشه پایین چپ */}
    <g transform="translate(26, 158)">
      <line x1="0" y1="0" x2="22" y2="0" stroke="#22c55e" strokeWidth="1.4" />
      <text x="25" y="3" fontSize="7" fontWeight="800" fill="#22c55e">
        X
      </text>
      <line x1="0" y1="0" x2="0" y2="-22" stroke="#ef4444" strokeWidth="1.4" />
      <text x="-3" y="-25" fontSize="7" fontWeight="800" fill="#ef4444">
        Y
      </text>
      <rect x="-2.5" y="-2.5" width="5" height="5" fill="none" stroke="#ffffff" strokeWidth="1" />
    </g>

    {/* ViewCube گوشه بالا راست اتوکد */}
    <g transform="translate(324, 46)">
      <polygon points="0,-12 13,-5 0,2 -13,-5" fill="#262936" stroke="#ffc808" strokeWidth="0.9" />
      <polygon points="-13,-5 0,2 0,15 -13,8" fill="#1b1d27" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="0.8" />
      <polygon points="13,-5 0,2 0,15 13,8" fill="#323646" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="0.8" />
      <text x="0" y="-3" textAnchor="middle" fontSize="5.2" fontWeight="900" fill="#ffc808">
        TOP
      </text>
    </g>

    {/* پلان و نمای فنی غرفه در حال ترسیم در اتوکد */}
    {/* کادر بیرونی زمین غرفه */}
    <rect
      x="88"
      y="48"
      width="176"
      height="96"
      fill="#ffc808"
      fillOpacity="0.03"
      stroke="#38bdf8"
      strokeWidth="1.3"
    />

    {/* زون اتاق VIP با هاشور مهندسی */}
    <rect x="94" y="54" width="58" height="44" fill="none" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1.1" />
    <line x1="94" y1="68" x2="108" y2="54" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="0.8" />
    <line x1="94" y1="82" x2="122" y2="54" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="0.8" />
    <line x1="94" y1="96" x2="136" y2="54" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="0.8" />
    <text x="123" y="79" textAnchor="middle" fontSize="7" fontWeight="800" fill="#38bdf8">
      VIP ZONE
    </text>

    {/* کانترها و قوس ورودی در حال ترسیم پویا */}
    <motion.path
      d="M 162 54 L 256 54 L 256 136 L 198 136 A 36 36 0 0 1 162 100 Z"
      fill="none"
      stroke="#ffc808"
      strokeWidth="1.8"
      pathLength={1}
      strokeDasharray="1"
      animate={{ strokeDashoffset: [0.85, 0, 0, 0.85] }}
      transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
    />

    {/* کانتر پذیرش جلو */}
    <rect x="102" y="118" width="46" height="16" fill="none" stroke="#ffc808" strokeWidth="1.2" />

    {/* خطوط اندازه‌گذاری دقیق (CAD Dimensions) */}
    <g stroke="#a3e635" strokeWidth="0.9">
      <line x1="88" y1="38" x2="264" y2="38" />
      <line x1="88" y1="34" x2="88" y2="43" />
      <line x1="264" y1="34" x2="264" y2="43" />
    </g>
    <rect x="148" y="31" width="56" height="12" rx="2" fill="#0a0c12" />
    <text x="176" y="39.5" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#a3e635">
      12000 mm
    </text>

    {/* نشانگر کراس‌هیر متحرک اتوکد + نقطه OSNAP */}
    <motion.g
      animate={{
        x: [162, 256, 198, 162],
        y: [54, 54, 136, 54],
      }}
      transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <line x1="-26" y1="0" x2="26" y2="0" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="0.9" />
      <line x1="0" y1="-26" x2="0" y2="26" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="0.9" />
      <rect x="-4" y="-4" width="8" height="8" fill="none" stroke="#ffc808" strokeWidth="1.4" />
    </motion.g>

    {/* نوار Command Line پایین اتوکد */}
    <rect x="0" y="173" width="360" height="22" fill="#14161f" />
    <line x1="0" y1="173" x2="360" y2="173" stroke="#ffffff" strokeOpacity="0.12" />
    <text x="348" y="187" textAnchor="end" fontSize="7.2" fontWeight="600" fill="#ffc808">
      Command: _PLINE Specify next point [Ortho ON · OSNAP]: 1200,800
    </text>
  </svg>
);

/* ============================================================================
   ۲. ساخت و اجرای غرفه در نمایشگاه — غرفه کامل متحرک سه‌بعدی در حال چرخش ۳۶۰ درجه
============================================================================ */
export const Rotating3dBoothServiceSvg: React.FC = () => {
  const [deg, setDeg] = useState(25);

  useEffect(() => {
    let raf = 0;
    const animate = () => {
      setDeg((prev) => (prev + 0.45) % 360);
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  const rad = (deg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  const proj = (x: number, y: number, z: number) => {
    const rx = x * cos + z * sin;
    const rz = -x * sin + z * cos;
    return {
      px: 180 + rx * 28,
      py: 138 - y * 27 + rz * 10.5,
      depth: rz,
    };
  };

  const poly = (pts: [number, number, number][]) =>
    pts
      .map(([x, y, z]) => {
        const p = proj(x, y, z);
        return `${p.px.toFixed(1)},${p.py.toFixed(1)}`;
      })
      .join(' ');

  // جعبه‌های سه‌بعدی غرفه کامل در حال چرخش (کف + دیوارهای حجمی + اتاق VIP + کانتر + تاج نورانی)
  const faces: { pts: [number, number, number][]; fill: string; stroke: string; sw?: number }[] = [
    // سکوی کف
    {
      pts: [
        [-2.8, 0, -1.9],
        [2.8, 0, -1.9],
        [2.8, 0, 1.9],
        [-2.8, 0, 1.9],
      ],
      fill: '#23232c',
      stroke: '#ffc808',
      sw: 1.6,
    },
    // دیوار پشتی
    {
      pts: [
        [-2.5, 0, -1.6],
        [2.5, 0, -1.6],
        [2.5, 2.5, -1.6],
        [-2.5, 2.5, -1.6],
      ],
      fill: 'rgba(244,241,232,0.14)',
      stroke: 'rgba(255,255,255,0.8)',
    },
    // دیوار جانبی چپ
    {
      pts: [
        [-2.5, 0, -1.6],
        [-2.5, 0, 0.8],
        [-2.5, 2.5, 0.8],
        [-2.5, 2.5, -1.6],
      ],
      fill: 'rgba(244,241,232,0.12)',
      stroke: 'rgba(255,255,255,0.75)',
    },
    // اتاق مذاکره شیشه‌ای داخلی
    {
      pts: [
        [0.6, 0, -1.5],
        [2.4, 0, -1.5],
        [2.4, 2.1, -1.5],
        [0.6, 2.1, -1.5],
      ],
      fill: 'rgba(56,189,248,0.12)',
      stroke: 'rgba(186,230,253,0.85)',
    },
    {
      pts: [
        [0.6, 0, -0.1],
        [2.4, 0, -0.1],
        [2.4, 2.1, -0.1],
        [0.6, 2.1, -0.1],
      ],
      fill: 'rgba(56,189,248,0.16)',
      stroke: 'rgba(186,230,253,0.9)',
    },
    // ستون شاخص جلو-راست
    {
      pts: [
        [2.2, 0, 1.4],
        [2.6, 0, 1.4],
        [2.6, 2.6, 1.4],
        [2.2, 2.6, 1.4],
      ],
      fill: 'rgba(255,200,8,0.22)',
      stroke: '#ffc808',
    },
    // کانتر پذیرش جلو
    {
      pts: [
        [-1.9, 0, 1.35],
        [-0.3, 0, 1.35],
        [-0.3, 0.85, 1.35],
        [-1.9, 0.85, 1.35],
      ],
      fill: 'rgba(255,255,255,0.2)',
      stroke: '#ffc808',
      sw: 1.4,
    },
    {
      pts: [
        [-1.9, 0.85, 0.95],
        [-0.3, 0.85, 0.95],
        [-0.3, 0.85, 1.35],
        [-1.9, 0.85, 1.35],
      ],
      fill: 'rgba(255,200,8,0.3)',
      stroke: '#ffc808',
    },
    // تاج سقفی معلق یکپارچه
    {
      pts: [
        [-2.7, 2.65, -1.75],
        [2.7, 2.65, -1.75],
        [2.7, 2.65, 1.65],
        [-2.7, 2.65, 1.65],
      ],
      fill: 'rgba(255,255,255,0.16)',
      stroke: '#ffc808',
      sw: 1.8,
    },
    // نوار پیشانی تاج
    {
      pts: [
        [-2.7, 2.65, 1.65],
        [2.7, 2.65, 1.65],
        [2.7, 2.95, 1.65],
        [-2.7, 2.95, 1.65],
      ],
      fill: 'rgba(28,28,34,0.88)',
      stroke: '#ffc808',
      sw: 1.5,
    },
  ];

  // مرتب‌سازی وجوه بر اساس عمق لحظه‌ای برای رندر تمیز سه‌بعدی
  const sortedFaces = faces
    .map((f) => {
      const avgZ = f.pts.reduce((acc, [x, y, z]) => acc + proj(x, y, z).depth, 0) / f.pts.length;
      return { ...f, avgZ };
    })
    .sort((a, b) => a.avgZ - b.avgZ);

  return (
    <svg
      viewBox="0 0 360 195"
      className="w-full h-auto aspect-[360/195] max-h-[260px] lg:max-h-[280px] rounded-2xl bg-[#0a0b10] border border-white/10"
      role="img"
      aria-label="مدل سه‌بعدی غرفه نمایشگاهی کامل در حال چرخش ۳۶۰ درجه"
    >
      <defs>
        <radialGradient id="boothTurntableGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffc808" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#ffc808" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* رینگ چرخان مدار ۳۶۰ روی زمین */}
      <ellipse cx="180" cy="146" rx="135" ry="34" fill="url(#boothTurntableGlow)" />
      <ellipse
        cx="180"
        cy="146"
        rx="124"
        ry="30"
        fill="none"
        stroke="#ffc808"
        strokeOpacity="0.4"
        strokeWidth="1.2"
        strokeDasharray="6 5"
      />

      {/* رندر وجوه غرفه کامل در حال چرخش */}
      {sortedFaces.map((f, idx) => (
        <polygon
          key={idx}
          points={poly(f.pts)}
          fill={f.fill}
          stroke={f.stroke}
          strokeWidth={f.sw ?? 1.15}
          strokeLinejoin="round"
        />
      ))}

      {/* برچسب زاویه چرخش زنده */}
      <rect x="14" y="12" width="108" height="20" rx="6" fill="#16171f" stroke="#ffc808" strokeOpacity="0.5" />
      <text x="68" y="25" textAnchor="middle" fontSize="8" fontWeight="800" fill="#ffc808">
        LIVE 360° · {Math.round(deg)}°
      </text>

      <rect x="244" y="12" width="102" height="20" rx="6" fill="#ffc808" fillOpacity="0.15" stroke="#ffc808" strokeOpacity="0.45" />
      <text x="295" y="25" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#ffffff">
        FULL TURNKEY
      </text>
    </svg>
  );
};

/* ============================================================================
   ۳. نظارت و پشتیبانی در نمایشگاه — غرفه فعال در سالن نمایشگاه با پایش زنده
============================================================================ */
export const LiveHallSupportServiceSvg: React.FC = () => (
  <svg
    viewBox="0 0 360 195"
    className="w-full h-auto aspect-[360/195] max-h-[260px] lg:max-h-[280px] rounded-2xl bg-[#0a0b10] border border-white/10"
    role="img"
    aria-label="غرفه فعال در سالن نمایشگاه همراه با نظارت کیفی و پشتیبانی فنی در طول برگزاری رویداد"
  >
    {/* خرپاهای سقفی سالن نمایشگاه */}
    <g stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1">
      <line x1="0" y1="24" x2="360" y2="24" />
      <line x1="0" y1="36" x2="360" y2="36" />
      {[20, 60, 100, 140, 180, 220, 260, 300, 340].map((tx) => (
        <path key={tx} d={`M ${tx} 24 L ${tx + 20} 36 L ${tx + 40} 24`} fill="none" />
      ))}
    </g>

    {/* خط کف سالن نمایشگاه و غرفه‌های مجاور */}
    <line x1="12" y1="162" x2="348" y2="162" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1.4" />
    <rect x="18" y="88" width="44" height="74" fill="#ffffff" fillOpacity="0.03" stroke="#ffffff" strokeOpacity="0.14" strokeDasharray="3 3" />
    <rect x="298" y="88" width="44" height="74" fill="#ffffff" fillOpacity="0.03" stroke="#ffffff" strokeOpacity="0.14" strokeDasharray="3 3" />

    {/* غرفه اصلی در سالن نمایشگاه */}
    {/* سکو */}
    <polygon points="74,162 286,162 276,154 84,154" fill="#272730" stroke="#ffc808" strokeWidth="1.3" />
    {/* ستون‌ها و دیوار پشتی غرفه */}
    <rect x="86" y="68" width="188" height="86" fill="#181920" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.2" />
    {/* تاج نورانی غرفه */}
    <rect x="78" y="54" width="204" height="15" rx="3" fill="#23242e" stroke="#ffc808" strokeWidth="1.7" />
    <text x="180" y="64.5" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#ffc808" letterSpacing="1.5">
      TEMI EXPO PAVILION
    </text>

    {/* پرتوهای نورپردازی فعال غرفه */}
    {[112, 180, 248].map((lx, i) => (
      <motion.polygon
        key={lx}
        points={`${lx - 5},69 ${lx + 5},69 ${lx + 24},152 ${lx - 24},152`}
        fill="#ffc808"
        animate={{ fillOpacity: [0.06, 0.2, 0.06] }}
        transition={{ duration: 2.6, delay: i * 0.4, repeat: Infinity }}
      />
    ))}

    {/* نمایشگر ویدئووال داخل غرفه و کانتر پذیرش */}
    <rect x="144" y="86" width="72" height="36" rx="3" fill="#0d0e14" stroke="#ffc808" strokeWidth="1.2" />
    <motion.polyline
      points="152,108 166,98 178,106 194,94 208,102"
      fill="none"
      stroke="#22c55e"
      strokeWidth="1.6"
      animate={{ opacity: [0.45, 1, 0.45] }}
      transition={{ duration: 1.8, repeat: Infinity }}
    />
    <rect x="98" y="128" width="42" height="26" rx="2" fill="#f4f4f6" fillOpacity="0.2" stroke="#ffffff" strokeOpacity="0.8" />

    {/* سیلوئت بازدیدکنندگان و کارشناس پشتیبانی فنی در غرفه */}
    <g fill="#ffffff" fillOpacity="0.78">
      <circle cx="118" cy="116" r="4.2" />
      <path d="M111 128 C111 122 125 122 125 128 Z" />
      <circle cx="236" cy="122" r="4.2" fill="#ffc808" />
      <path d="M228 154 L230 130 C230 126 242 126 242 130 L244 154 Z" fill="#ffc808" fillOpacity="0.85" />
    </g>

    {/* پالس رادار نظارت و سلامت عملکرد غرفه */}
    <motion.circle
      cx="274"
      cy="58"
      r="8"
      fill="none"
      stroke="#22c55e"
      strokeWidth="1.5"
      animate={{ r: [5, 18], opacity: [1, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
    />
    <circle cx="274" cy="58" r="4" fill="#22c55e" />

    {/* بج‌های وضعیت سلامت برق، سازه و نورپردازی */}
    <g transform="translate(14, 170)">
      <rect x="0" y="0" width="96" height="17" rx="5" fill="#14261c" stroke="#22c55e" strokeOpacity="0.6" />
      <text x="48" y="11.5" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#4ade80">
        ● LIGHTING & POWER OK
      </text>
    </g>
    <g transform="translate(242, 170)">
      <rect x="0" y="0" width="104" height="17" rx="5" fill="#231f12" stroke="#ffc808" strokeOpacity="0.6" />
      <text x="52" y="11.5" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#ffc808">
        ON-SITE SUPPORT 24/7
      </text>
    </g>
  </svg>
);

/* ============================================================================
   بخش دوم: دیاگرام مهندسی اکوسیستم یکپارچه تمی اکسپو
============================================================================ */
export const AboutTemiBlueprintSvg: React.FC = () => (
  <svg
    viewBox="0 0 540 380"
    className="w-full h-auto rounded-2xl bg-[#0b0b0f]/95 border border-white/10 p-2"
    role="img"
    aria-label="دیاگرام مهندسی یکپارچه تمی اکسپو شامل تیم طراحی و مهندسی، کارگاه ساخت اختصاصی، گرید نمایشگاه بین‌المللی تهران و اجرای مستقیم"
  >
    <defs>
      <pattern id="darkCadPattern" width="30" height="30" patternUnits="userSpaceOnUse">
        <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#ffffff" strokeOpacity="0.045" strokeWidth="0.8" />
      </pattern>
      <radialGradient id="centerHubGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ffc808" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#ffc808" stopOpacity="0" />
      </radialGradient>
    </defs>

    <rect width="540" height="380" rx="20" fill="url(#darkCadPattern)" />
    <circle cx="270" cy="190" r="145" fill="url(#centerHubGlow)" />

    <motion.circle
      cx="270"
      cy="190"
      r="128"
      fill="none"
      stroke="#ffc808"
      strokeOpacity="0.35"
      strokeWidth="1.4"
      strokeDasharray="8 6"
      animate={{ rotate: 360 }}
      transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
      style={{ transformOrigin: '270px 190px' }}
    />

    <circle cx="270" cy="190" r="88" fill="none" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1.2" />

    {[
      [270, 190, 270, 52],
      [270, 190, 435, 190],
      [270, 190, 270, 328],
      [270, 190, 105, 190],
    ].map(([x1, y1, x2, y2], idx) => (
      <motion.line
        key={idx}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="#ffc808"
        strokeWidth="2"
        strokeOpacity="0.55"
        strokeDasharray="5 4"
        animate={{ strokeDashoffset: [0, -18] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      />
    ))}

    <g transform="translate(270, 190)">
      <rect x="-66" y="-42" width="132" height="84" rx="18" fill="#16161b" stroke="#ffc808" strokeWidth="2" />
      <text x="0" y="-8" textAnchor="middle" fontSize="15" fontWeight="900" fill="#ffc808">
        تمی اکسپو
      </text>
      <text x="0" y="13" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">
        ۱۵ سال تجربه یکپارچه
      </text>
      <text x="0" y="29" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#a1a1aa">
        دارای گرید رسمی تهران
      </text>
    </g>

    <g transform="translate(270, 48)">
      <rect x="-78" y="-22" width="156" height="44" rx="12" fill="#232329" stroke="#ffffff" strokeOpacity="0.22" />
      <text x="0" y="-2" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffc808">
        تیم طراحی و مهندسی
      </text>
      <text x="0" y="13" textAnchor="middle" fontSize="8.5" fill="#d4d4d8">
        هویت برند · پلان · رندر 3D
      </text>
    </g>

    <g transform="translate(432, 190)">
      <rect x="-68" y="-26" width="136" height="52" rx="12" fill="#232329" stroke="#ffffff" strokeOpacity="0.22" />
      <text x="0" y="-4" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffc808">
        کارگاه ساخت اختصاصی
      </text>
      <text x="0" y="12" textAnchor="middle" fontSize="8.5" fill="#d4d4d8">
        تولید سازه و کنترل کیفیت
      </text>
    </g>

    <g transform="translate(270, 332)">
      <rect x="-82" y="-22" width="164" height="44" rx="12" fill="#232329" stroke="#ffffff" strokeOpacity="0.22" />
      <text x="0" y="-2" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffc808">
        اجرای مستقیم و بدون واسطه
      </text>
      <text x="0" y="13" textAnchor="middle" fontSize="8.5" fill="#d4d4d8">
        نصب، نورپردازی و پشتیبانی
      </text>
    </g>

    <g transform="translate(108, 190)">
      <rect x="-68" y="-26" width="136" height="52" rx="12" fill="#232329" stroke="#ffffff" strokeOpacity="0.22" />
      <text x="0" y="-4" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffc808">
        تناسب با اهداف و بودجه
      </text>
      <text x="0" y="12" textAnchor="middle" fontSize="8.5" fill="#d4d4d8">
        برنامه‌ریزی اختصاصی پروژه
      </text>
    </g>
  </svg>
);

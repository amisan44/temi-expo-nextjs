"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronDown,
  PhoneCall,
  Copy,
  Check,
  MapPin,
  Building2,
  Send,
  CheckCircle2,
  Share2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { TEMI_FAQS } from '../data/mockWordpressData';
import {
  DEFAULT_SITE_SETTINGS,
  PortfolioProjectDTO,
  SiteSettingsDTO,
  toPersianDigits,
} from '@/lib/types';
import {
  ClosingBoothSphereBackdrop,
  ClosingBoothTile,
  DEFAULT_BOOTH_SPHERE_TILES,
} from './ui/closing-tiles-sphere';

interface FaqAndFinalContactProps {
  settings?: SiteSettingsDTO;
  projects?: PortfolioProjectDTO[];
}

/* آیکون‌های برداری اختصاصی شبکه‌های اجتماعی ایرانی و بین‌المللی */
const SocialIcons = {
  telegram: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
      <path d="M21.9 4.6c.3-1.2-.8-2.1-1.9-1.7L2.6 9.7c-1.2.5-1.1 2.2.1 2.6l4.4 1.4 10.2-6.4c.5-.3.9.1.5.5l-8.3 7.5-.3 4.6c.4 0 .7-.2 1-.5l2.2-2.1 4.5 3.3c1 .6 2.1.2 2.4-1L21.9 4.6z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
      <path d="M12 2a9.9 9.9 0 0 0-8.5 15l-1.3 4.8 5-1.3A9.9 9.9 0 1 0 12 2zm5.5 14.1c-.2.6-1.2 1.1-1.8 1.2-.5.1-1.1.2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 1-2.3.3-.3.6-.4.8-.4h.6c.2 0 .5-.1.7.5.3.6.9 2.1 1 2.3.1.2.1.4 0 .6-.1.2-.2.4-.4.6-.2.2-.4.4-.5.6-.2.2-.4.4-.2.7.2.3.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.8.3.2.6.1.8-.1.2-.2.9-1.1 1.2-1.4.2-.3.5-.3.8-.2.3.1 2 .9 2.3 1.1.3.2.6.3.7.4.1.2.1.8-.1 1.4z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
      <path d="M6.9 8.5H3.6V20h3.3V8.5zM5.3 3.4a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13.4c0-3.2-1.7-4.7-4-4.7-1.8 0-2.7 1-3.1 1.7V8.5H10V20h3.3v-6.1c0-1.6.3-3.1 2.3-3.1s2 1.8 2 3.2V20H21v-6.6z" />
    </svg>
  ),
  aparat: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
      <path d="M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm-2.5 4.2a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4zm5 0a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4zM12 11a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-2.5 2.4a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4zm5 0a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4z" />
    </svg>
  ),
  bale: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
      <path d="M12 2.5C6.8 2.5 2.5 6.5 2.5 11.4c0 2.5 1.1 4.8 2.9 6.4-.2 1.3-.8 2.7-1.6 3.5 1.8.2 3.7-.3 5.1-1.1 1 .3 2 .4 3.1.4 5.2 0 9.5-4 9.5-8.9S17.2 2.5 12 2.5zm4.6 7.3-5.2 5.3a.9.9 0 0 1-1.3 0l-2.7-2.7a.9.9 0 1 1 1.3-1.3l2 2 4.6-4.6a.9.9 0 1 1 1.3 1.3z" />
    </svg>
  ),
};

export const FaqAndFinalContactSection: React.FC<FaqAndFinalContactProps> = ({
  settings,
  projects,
}) => {
  const site = settings || DEFAULT_SITE_SETTINGS;

  // ساخت آرایه کاشی‌های کروی چرخان از روی عکس غرفه‌های ثبت‌شده در پورتفولیو + دایره‌های معرفی + تصاویر پیش‌فرض
  const sphereTiles = React.useMemo<ClosingBoothTile[]>(() => {
    const dynamicTiles: ClosingBoothTile[] = [];
    const seen = new Set<string>();

    if (projects && projects.length > 0) {
      for (const p of projects) {
        if (p.featuredImage && !seen.has(p.featuredImage)) {
          seen.add(p.featuredImage);
          dynamicTiles.push({
            src: p.featuredImage,
            title: p.title,
            tag: `${p.exhibitionName} · ${p.city}`,
          });
        }
        for (const g of p.galleryImages || []) {
          if (g && !seen.has(g)) {
            seen.add(g);
            dynamicTiles.push({
              src: g,
              title: p.title,
              tag: p.clientBrand,
            });
          }
        }
      }
    }

    for (const img of [
      ...(site.aboutInnerImages || []),
      ...(site.aboutOuterImages || []),
    ]) {
      if (img && !seen.has(img)) {
        seen.add(img);
        dynamicTiles.push({ src: img, title: site.brandName });
      }
    }

    for (const def of DEFAULT_BOOTH_SPHERE_TILES) {
      if (!seen.has(def.src)) {
        seen.add(def.src);
        dynamicTiles.push(def);
      }
    }

    return dynamicTiles.length > 0 ? dynamicTiles : DEFAULT_BOOTH_SPHERE_TILES;
  }, [projects, site.aboutInnerImages, site.aboutOuterImages, site.brandName]);

  const [openFaqId, setOpenFaqId] = useState<number | null>(1);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [formState, setFormState] = useState({
    name: '',
    company: '',
    phone: '',
    exhibition: '',
    area: '',
    scope: 'تهران (نمایشگاه بین‌المللی / شهر آفتاب / ایران‌مال)',
    website_hp: '', // Honeypot ضد ربات
  });

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2200);
  };

  const socialItems = [
    { key: 'telegram', label: 'تلگرام', url: site.socialTelegram, icon: SocialIcons.telegram },
    { key: 'instagram', label: 'اینستاگرام', url: site.socialInstagram, icon: SocialIcons.instagram },
    { key: 'whatsapp', label: 'واتساپ', url: site.socialWhatsapp, icon: SocialIcons.whatsapp },
    { key: 'linkedin', label: 'لینکدین', url: site.socialLinkedin, icon: SocialIcons.linkedin },
    { key: 'aparat', label: 'آپارات', url: site.socialAparat, icon: SocialIcons.aparat },
    { key: 'bale', label: 'بله', url: site.socialBale, icon: SocialIcons.bale },
  ].filter((item) => item.url && item.url.trim().length > 0);

  const salesNumbers = [
    { display: toPersianDigits(site.salesPhone1), raw: site.salesPhone1, id: 'sales-1' },
    { display: toPersianDigits(site.salesPhone2), raw: site.salesPhone2, id: 'sales-2' },
  ].filter((n) => n.raw && n.raw.trim().length > 0);

  const officeNumbers = [
    { display: toPersianDigits(site.officePhone1), raw: site.officePhone1, id: 'office-1' },
    { display: toPersianDigits(site.officePhone2), raw: site.officePhone2, id: 'office-2' },
  ].filter((n) => n.raw && n.raw.trim().length > 0);

  const handleConsultationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch('/api/public/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || 'خطا در ثبت فرم. لطفاً مجدداً تلاش کنید.');
      } else {
        setFormSubmitted(true);
        setFormState({
          name: '',
          company: '',
          phone: '',
          exhibition: '',
          area: '',
          scope: 'تهران (نمایشگاه بین‌المللی / شهر آفتاب / ایران‌مال)',
          website_hp: '',
        });
      }
    } catch {
      setSubmitError('خطا در برقراری ارتباط با سرور.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* =====================================================================
          بخش دهم: سؤالات متداول غرفه‌سازی (۸ پرسش و پاسخ دقیق در تم سفید)
      ===================================================================== */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="relative py-20 sm:py-28 bg-white border-t border-zinc-200"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-extrabold px-4 py-1.5 rounded-full bg-[#0b0b0e] text-[#ffc808] mb-4 shadow-sm">
              پرسش‌های متداول کارفرمایان
            </span>
            <h2
              id="faq-heading"
              className="text-2xl sm:text-4xl font-black text-zinc-950 leading-snug"
            >
              سؤالات متداول درباره طراحی و ساخت غرفه نمایشگاهی
            </h2>
          </div>

          <div className="space-y-3.5">
            {TEMI_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl transition-all duration-300 ${
                    isOpen ? 'glass-box-gold' : 'glass-box'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full p-5 sm:p-6 text-right flex items-center justify-between gap-4"
                  >
                    <h3 className="text-sm sm:text-base font-extrabold text-zinc-950 leading-relaxed">
                      {faq.question}
                    </h3>
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? 'bg-[#0b0b0e] text-[#ffc808] rotate-180'
                          : 'bg-zinc-100 text-zinc-800'
                      }`}
                    >
                      <ChevronDown className="w-5 h-5" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-xs sm:text-sm text-zinc-700 font-light leading-8 border-t border-zinc-200">
                      <p className="pt-4">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          بخش یازدهم: تماس و دعوت به اقدام نهایی (پس‌زمینه سفید با کره چرخان کاشی‌های غرفه + متصل به MySQL)
      ===================================================================== */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative py-20 sm:py-28 bg-white border-t border-zinc-200 overflow-hidden"
      >
        {/* پس‌زمینه کره سه‌بعدی در حال چرخش با عکس‌های غرفه‌های نمایشگاهی */}
        <ClosingBoothSphereBackdrop tiles={sphereTiles} speed={1.25} rows={9} fov={47} fill={0.86} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pointer-events-none">
          {/* Top Heading Block */}
          <div className="max-w-3xl mx-auto text-center mb-14 pointer-events-auto rounded-3xl border border-zinc-200 bg-white/92 px-5 py-7 sm:px-9 backdrop-blur-xl shadow-xl">
            <span className="inline-block text-xs font-extrabold px-4 py-1.5 rounded-full bg-[#0b0b0e] text-[#ffc808] mb-4 shadow-sm">
              تماس با کارشناسان {site.brandName}
            </span>
            <h2
              id="contact-heading"
              className="text-2xl sm:text-4xl font-black text-zinc-950 leading-snug text-center"
            >
              برای حضور متفاوت در نمایشگاه، از همین امروز برنامه‌ریزی کنید
            </h2>
            <div className="mt-4 space-y-2.5 text-sm sm:text-[15.5px] text-zinc-700 font-light leading-8">
              <p className="!text-center [text-align-last:center]">
                اگر برای شرکت در یک نمایشگاه برنامه‌ریزی کرده‌اید و به دنبال طراحی و ساخت غرفه‌ای متناسب با هویت برند
                خود هستید، کارشناسان <strong className="text-zinc-950 font-bold">{site.brandName}</strong> آماده بررسی
                نیازهای پروژه و ارائه مشاوره به شما هستند.
              </p>
              <p className="!text-center [text-align-last:center]">
                از طراحی سه‌بعدی و انتخاب متریال تا ساخت، نصب و تحویل غرفه، در تمام مراحل کنار شما خواهیم بود. برای
                دریافت مشاوره و استعلام هزینه غرفه‌سازی با ما تماس بگیرید.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pointer-events-auto">
            {/* Right Column: Official Sales Numbers, Office Numbers, Address, Legal Entity & Socials */}
            <div className="lg:col-span-6 space-y-5 text-right">
              {/* ارتباط با واحد فروش */}
              {salesNumbers.length > 0 && (
                <div className="rounded-3xl p-6 bg-white/95 border-2 border-[#0b0b0e] shadow-xl backdrop-blur-xl">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-2xl bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center">
                        <PhoneCall className="w-5 h-5" />
                      </div>
                      <h3 className="text-base sm:text-lg font-black text-zinc-950">ارتباط با واحد فروش</h3>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        copyToClipboard(salesNumbers.map((s) => s.raw).join(' - '), 'sales-both')
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0b0b0e] hover:bg-zinc-800 text-[#ffc808] text-xs font-black transition-all"
                    >
                      {copiedKey === 'sales-both' ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>شماره‌ها کپی شد</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>کپی شماره‌های فروش</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {salesNumbers.map((num) => (
                      <div
                        key={num.id}
                        className="p-3.5 rounded-2xl bg-zinc-50 border border-zinc-200 flex items-center justify-between gap-2"
                      >
                        <a
                          href={`tel:${num.raw}`}
                          className="text-base sm:text-lg font-black text-zinc-950 hover:text-zinc-700 tracking-wider transition-colors"
                        >
                          {num.display}
                        </a>
                        <button
                          type="button"
                          onClick={() => copyToClipboard(num.raw, num.id)}
                          className="px-2.5 py-1.5 rounded-lg bg-[#0b0b0e] text-[#ffc808] text-xs font-bold flex items-center gap-1 transition-colors"
                        >
                          {copiedKey === num.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedKey === num.id ? 'کپی شد' : 'کپی'}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* تلفن دفتر */}
              {officeNumbers.length > 0 && (
                <div className="rounded-3xl p-6 bg-white/95 border border-zinc-200 shadow-lg backdrop-blur-xl">
                  <h3 className="text-base sm:text-lg font-black text-zinc-950 mb-4 flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center">
                      <PhoneCall className="w-4 h-4" />
                    </span>
                    <span>تلفن دفتر مرکزی</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {officeNumbers.map((tel) => (
                      <div
                        key={tel.id}
                        className="p-3.5 rounded-2xl bg-zinc-50 border border-zinc-200 flex items-center justify-between gap-2"
                      >
                        <a
                          href={`tel:${tel.raw}`}
                          className="text-base font-black text-zinc-950 hover:text-zinc-700 tracking-wider transition-colors"
                        >
                          {tel.display}
                        </a>
                        <button
                          type="button"
                          onClick={() => copyToClipboard(tel.raw, tel.id)}
                          className="px-2.5 py-1.5 rounded-lg bg-[#0b0b0e] text-[#ffc808] text-xs font-bold flex items-center gap-1 transition-colors"
                        >
                          {copiedKey === tel.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedKey === tel.id ? 'کپی شد' : 'کپی'}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* آدرس دفتر + نام حقوقی + شبکه‌های اجتماعی */}
              <div className="rounded-3xl p-6 bg-white/95 border border-zinc-200 shadow-lg backdrop-blur-xl space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="inline-block px-2 py-0.5 rounded-md bg-[#0b0b0e] text-xs font-extrabold text-[#ffc808] mb-1">
                      آدرس دفتر
                    </div>
                    <p className="text-sm text-zinc-800 leading-7">{site.officeAddress}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-200 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500">نام حقوقی شرکت</div>
                    <div className="text-sm sm:text-base font-black text-zinc-950 mt-0.5">
                      {site.legalName}
                    </div>
                  </div>
                </div>

                {/* شبکه‌های اجتماعی تنظیم‌شده در پنل ادمین */}
                {socialItems.length > 0 && (
                  <div className="pt-4 border-t border-zinc-200">
                    <div className="flex items-center gap-2 text-xs font-bold text-zinc-600 mb-3">
                      <span className="w-5 h-5 rounded-md bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center">
                        <Share2 className="w-3 h-3" />
                      </span>
                      <span>راه‌های ارتباطی در شبکه‌های اجتماعی:</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {socialItems.map((soc) => (
                        <a
                          key={soc.key}
                          href={soc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0b0b0e] hover:bg-zinc-800 text-[#ffc808] text-xs font-bold transition-all"
                        >
                          {soc.icon}
                          <span>{soc.label}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Left Column: فرم دریافت مشاوره و استعلام هزینه غرفه‌سازی (ذخیره در MySQL) */}
            <div className="lg:col-span-6 rounded-[30px] p-6 sm:p-8 bg-white/95 border border-zinc-200 shadow-xl backdrop-blur-xl">
              {formSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-2xl bg-[#0b0b0e] text-[#ffc808] mx-auto flex items-center justify-center shadow-lg">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="text-xl font-black text-zinc-950">
                    درخواست مشاوره و استعلام قیمت شما ثبت شد
                  </h3>
                  <p className="text-sm text-zinc-600 leading-7 max-w-md mx-auto">
                    کارشناسان واحد فروش {site.brandName} پس از بررسی اولیه مشخصات غرفه، در کوتاه‌ترین زمان با شما تماس
                    خواهند گرفت.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="px-6 py-3 rounded-xl bg-[#0b0b0e] text-xs font-bold text-[#ffc808]"
                  >
                    ثبت درخواست جدید
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleConsultationSubmit} className="space-y-4 text-right">
                  <div className="pb-3 border-b border-zinc-200">
                    <h3 className="text-lg sm:text-xl font-black text-zinc-950">
                      فرم دریافت مشاوره و استعلام هزینه غرفه‌سازی
                    </h3>
                    <p className="text-xs text-zinc-600 mt-1">
                      مشخصات اولیه نمایشگاه و غرفه خود را وارد کنید تا کارشناسان {site.brandName} با شما تماس بگیرند.
                    </p>
                  </div>

                  {/* Honeypot مخفی ضد ربات */}
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formState.website_hp}
                    onChange={(e) => setFormState({ ...formState, website_hp: e.target.value })}
                    className="hidden"
                  />

                  {submitError && (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-300 text-red-800 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-zinc-800 mb-1.5">
                        نام و نام خانوادگی *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="نام شما"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-300 focus:border-[#0b0b0e] outline-none text-sm text-zinc-950 placeholder:text-zinc-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-800 mb-1.5">
                        نام شرکت / برند
                      </label>
                      <input
                        type="text"
                        value={formState.company}
                        onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                        placeholder="نام مجموعه شما"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-300 focus:border-[#0b0b0e] outline-none text-sm text-zinc-950 placeholder:text-zinc-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-zinc-800 mb-1.5">
                        شماره تماس *
                      </label>
                      <input
                        type="tel"
                        required
                        dir="ltr"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        placeholder="0912..."
                        className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-300 focus:border-[#0b0b0e] outline-none text-sm text-right text-zinc-950 placeholder:text-zinc-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-800 mb-1.5">
                        محل برگزاری نمایشگاه
                      </label>
                      <select
                        value={formState.scope}
                        onChange={(e) => setFormState({ ...formState, scope: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-300 focus:border-[#0b0b0e] outline-none text-sm text-zinc-950"
                      >
                        <option>تهران (نمایشگاه بین‌المللی / شهر آفتاب / ایران‌مال)</option>
                        <option>سایر شهرهای ایران (اصفهان، مشهد، شیراز، تبریز، کیش...)</option>
                        <option>نمایشگاه بین‌المللی خارج از ایران</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-zinc-800 mb-1.5">
                        نام نمایشگاه
                      </label>
                      <input
                        type="text"
                        value={formState.exhibition}
                        onChange={(e) => setFormState({ ...formState, exhibition: e.target.value })}
                        placeholder="مثلاً: نمایشگاه صنعت ساختمان"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-300 focus:border-[#0b0b0e] outline-none text-sm text-zinc-950 placeholder:text-zinc-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-800 mb-1.5">
                        متراژ حدودی غرفه (مترمربع)
                      </label>
                      <input
                        type="text"
                        value={formState.area}
                        onChange={(e) => setFormState({ ...formState, area: e.target.value })}
                        placeholder="مثلاً: ۴۸ مترمربع"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-300 focus:border-[#0b0b0e] outline-none text-sm text-zinc-950 placeholder:text-zinc-400"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 px-6 rounded-2xl bg-[#0b0b0e] hover:bg-zinc-800 disabled:opacity-60 text-[#ffc808] font-black text-sm sm:text-base shadow-lg flex items-center justify-center gap-2 transition-all"
                  >
                    {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    <span>{submitting ? 'در حال ثبت درخواست...' : 'ثبت درخواست مشاوره و استعلام قیمت'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer (پس‌زمینه سفید یکدست با فونت مشکی و نشان‌های مشکی-زرد) */}
      <footer className="bg-white border-t border-zinc-200 pt-12 pb-24 md:pb-10 text-zinc-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2.5">
              {site.logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={site.logoUrl}
                  alt={site.brandName}
                  className="w-8 h-8 rounded-lg object-contain bg-[#0b0b0e] p-1 border border-zinc-800"
                />
              ) : (
                <span className="w-7 h-7 rounded-lg bg-[#0b0b0e] text-[#ffc808] font-black flex items-center justify-center">
                  T
                </span>
              )}
              <span className="text-zinc-950 font-extrabold">
                {site.brandName} | {site.legalName}
              </span>
            </div>

            {socialItems.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-2">
                {socialItems.map((soc) => (
                  <a
                    key={`footer-${soc.key}`}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={soc.label}
                    aria-label={soc.label}
                    className="w-9 h-9 rounded-xl bg-[#0b0b0e] hover:bg-zinc-800 text-[#ffc808] flex items-center justify-center transition-colors"
                  >
                    {soc.icon}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="pt-5 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
            <p className="text-center sm:text-right">{site.officeAddress}</p>
            <p className="text-center sm:text-left">
              دارای گرید غرفه‌سازی نمایشگاه بین‌المللی تهران · تمامی حقوق متعلق به {site.brandName} است.
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Floating Action Bar */}
      <div className="fixed bottom-3 inset-x-3 z-40 md:hidden">
        <div className="glass-box rounded-2xl p-2 flex items-center gap-2 border border-zinc-300 shadow-xl">
          <a
            href="#contact"
            className="flex-1 py-3 px-3 rounded-xl bg-[#0b0b0e] text-[#ffc808] font-black text-xs text-center shadow-md"
          >
            دریافت مشاوره و استعلام قیمت
          </a>
          <a
            href={`tel:${site.salesPhone1}`}
            className="py-3 px-4 rounded-xl bg-zinc-100 border border-zinc-300 text-zinc-950 font-bold text-xs flex items-center gap-1.5"
          >
            <span className="w-5 h-5 rounded-full bg-[#0b0b0e] text-[#ffc808] flex items-center justify-center">
              <PhoneCall className="w-3 h-3" />
            </span>
            <span>تماس فوری</span>
          </a>
        </div>
      </div>
    </>
  );
};

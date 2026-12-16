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
} from 'lucide-react';
import { TEMI_FAQS } from '../data/mockWordpressData';

export const FaqAndFinalContactSection: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<number | null>(1);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    company: '',
    phone: '',
    exhibition: '',
    area: '',
    scope: 'تهران',
  });

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2200);
  };

  return (
    <>
      {/* =====================================================================
          بخش دهم: سؤالات متداول غرفه‌سازی (۸ پرسش و پاسخ دقیق)
      ===================================================================== */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="relative py-20 sm:py-28 bg-[#09090d] border-t border-white/[0.07]"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-extrabold px-3.5 py-1.5 rounded-full bg-[#ffc808]/15 text-[#ffc808] border border-[#ffc808]/35 mb-4">
              پرسش‌های متداول کارفرمایان
            </span>
            <h2
              id="faq-heading"
              className="text-2xl sm:text-4xl font-black text-white leading-snug"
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
                    <h3 className="text-sm sm:text-base font-extrabold text-white leading-relaxed">
                      {faq.question}
                    </h3>
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? 'bg-[#ffc808] text-[#0b0b0e] rotate-180'
                          : 'bg-white/[0.07] text-zinc-200'
                      }`}
                    >
                      <ChevronDown className="w-5 h-5" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-xs sm:text-sm text-zinc-300 font-light leading-8 border-t border-white/10">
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
          بخش یازدهم: تماس و دعوت به اقدام نهایی (شماره‌ها، دکمه‌های کپی، آدرس و نام حقوقی)
      ===================================================================== */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative py-20 sm:py-28 bg-[#070709] bg-dark-grid border-t border-white/[0.07] overflow-hidden"
      >
        <div className="pointer-events-none absolute -bottom-28 right-1/4 w-[500px] h-[500px] rounded-full bg-[#ffc808]/15 blur-[140px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Top Heading Block */}
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="inline-block text-xs font-extrabold px-3.5 py-1.5 rounded-full glass-pill-dark text-[#ffc808] mb-4">
              تماس با کارشناسان تمی اکسپو
            </span>
            <h2
              id="contact-heading"
              className="text-2xl sm:text-4xl font-black text-white leading-snug"
            >
              برای حضور متفاوت در نمایشگاه، از همین امروز برنامه‌ریزی کنید
            </h2>
            <div className="mt-4 space-y-2.5 text-sm sm:text-[15.5px] text-zinc-300 font-light leading-8">
              <p>
                اگر برای شرکت در یک نمایشگاه برنامه‌ریزی کرده‌اید و به دنبال طراحی و ساخت غرفه‌ای متناسب با هویت برند
                خود هستید، کارشناسان <strong className="text-white font-bold">تمی اکسپو</strong> آماده بررسی نیازهای
                پروژه و ارائه مشاوره به شما هستند.
              </p>
              <p>
                از طراحی سه‌بعدی و انتخاب متریال تا ساخت، نصب و تحویل غرفه، در تمام مراحل کنار شما خواهیم بود. برای
                دریافت مشاوره و استعلام هزینه غرفه‌سازی با ما تماس بگیرید.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Right Column: Official Sales Numbers, Office Numbers, Address & Legal Entity */}
            <div className="lg:col-span-6 space-y-5 text-right">
              {/* ارتباط با واحد فروش */}
              <div className="glass-box-gold rounded-3xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-2xl bg-[#ffc808] text-[#0b0b0e] flex items-center justify-center">
                      <PhoneCall className="w-5 h-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-white">ارتباط با واحد فروش</h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => copyToClipboard('09124792180 - 09011303540', 'sales-both')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#ffc808] hover:bg-[#ffd235] text-[#0b0b0e] text-xs font-black transition-all"
                  >
                    {copiedKey === 'sales-both' ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>هر دو شماره کپی شد</span>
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
                  {[
                    { display: '۰۹۱۲۴۷۹۲۱۸۰', raw: '09124792180', id: 'sales-1' },
                    { display: '۰۹۰۱۱۳۰۳۵۴۰', raw: '09011303540', id: 'sales-2' },
                  ].map((num) => (
                    <div
                      key={num.id}
                      className="p-3.5 rounded-2xl bg-black/45 border border-white/12 flex items-center justify-between gap-2"
                    >
                      <a
                        href={`tel:${num.raw}`}
                        className="text-base sm:text-lg font-black text-white hover:text-[#ffc808] tracking-wider transition-colors"
                      >
                        {num.display}
                      </a>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(num.raw, num.id)}
                        className="px-2.5 py-1.5 rounded-lg bg-white/[0.08] hover:bg-[#ffc808] hover:text-[#0b0b0e] text-zinc-200 text-xs font-bold flex items-center gap-1 transition-colors"
                      >
                        {copiedKey === num.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedKey === num.id ? 'کپی شد' : 'کپی'}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* تلفن دفتر */}
              <div className="glass-box rounded-3xl p-6">
                <h3 className="text-base sm:text-lg font-black text-white mb-4 flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-[#ffc808]" />
                  <span>تلفن دفتر مرکزی</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { display: '۰۲۱۴۴۴۸۳۹۰۴', raw: '02144483904', id: 'office-1' },
                    { display: '۰۲۱۴۴۴۸۷۹۵۴', raw: '02144487954', id: 'office-2' },
                  ].map((tel) => (
                    <div
                      key={tel.id}
                      className="p-3.5 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between gap-2"
                    >
                      <a
                        href={`tel:${tel.raw}`}
                        className="text-base font-black text-white hover:text-[#ffc808] tracking-wider transition-colors"
                      >
                        {tel.display}
                      </a>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(tel.raw, tel.id)}
                        className="px-2.5 py-1.5 rounded-lg bg-white/[0.08] hover:bg-[#ffc808] hover:text-[#0b0b0e] text-zinc-200 text-xs font-bold flex items-center gap-1 transition-colors"
                      >
                        {copiedKey === tel.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedKey === tel.id ? 'کپی شد' : 'کپی'}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* آدرس دفتر + نام حقوقی شرکت */}
              <div className="glass-box rounded-3xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#ffc808]/15 border border-[#ffc808]/35 text-[#ffc808] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-[#ffc808] mb-1">آدرس دفتر</div>
                    <p className="text-sm text-zinc-200 leading-7">
                      تهران، میدان پونک، بعد از چهارراه به سمت شمال، اولین کوچه رمضانی، پلاک ۲۶، واحد ۵
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-white/[0.06] border border-white/10 text-[#ffc808] flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-400">نام حقوقی شرکت</div>
                    <div className="text-sm sm:text-base font-black text-white mt-0.5">
                      ترسیم گران معماری یکتا
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Left Column: Consultation & Price Inquiry Glass Form (WordPress Ready) */}
            <div className="lg:col-span-6 glass-box rounded-[30px] p-6 sm:p-8">
              {formSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-2xl bg-[#ffc808] text-[#0b0b0e] mx-auto flex items-center justify-center shadow-gold">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="text-xl font-black text-white">
                    درخواست مشاوره و استعلام قیمت شما ثبت شد
                  </h3>
                  <p className="text-sm text-zinc-300 leading-7 max-w-md mx-auto">
                    کارشناسان واحد فروش تمی اکسپو پس از بررسی اولیه مشخصات غرفه، در کوتاه‌ترین زمان با شما تماس خواهند
                    گرفت.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="px-6 py-3 rounded-xl glass-pill-dark text-xs font-bold text-white"
                  >
                    ثبت درخواست جدید
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setFormSubmitted(true);
                  }}
                  className="space-y-4 text-right"
                >
                  <div className="pb-3 border-b border-white/10">
                    <h3 className="text-lg sm:text-xl font-black text-white">
                      فرم دریافت مشاوره و استعلام هزینه غرفه‌سازی
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1">
                      مشخصات اولیه نمایشگاه و غرفه خود را وارد کنید تا کارشناسان تمی اکسپو با شما تماس بگیرند.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1.5">
                        نام و نام خانوادگی *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="نام شما"
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 focus:border-[#ffc808] outline-none text-sm text-white placeholder:text-zinc-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1.5">
                        نام شرکت / برند
                      </label>
                      <input
                        type="text"
                        value={formState.company}
                        onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                        placeholder="نام مجموعه شما"
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 focus:border-[#ffc808] outline-none text-sm text-white placeholder:text-zinc-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1.5">
                        شماره تماس *
                      </label>
                      <input
                        type="tel"
                        required
                        dir="ltr"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        placeholder="0912..."
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 focus:border-[#ffc808] outline-none text-sm text-right text-white placeholder:text-zinc-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1.5">
                        محل برگزاری نمایشگاه
                      </label>
                      <select
                        value={formState.scope}
                        onChange={(e) => setFormState({ ...formState, scope: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#111116] border border-white/15 focus:border-[#ffc808] outline-none text-sm text-white"
                      >
                        <option>تهران (نمایشگاه بین‌المللی / شهر آفتاب / ایران‌مال)</option>
                        <option>سایر شهرهای ایران (اصفهان، مشهد، شیراز، تبریز، کیش...)</option>
                        <option>نمایشگاه بین‌المللی خارج از ایران</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1.5">
                        نام نمایشگاه
                      </label>
                      <input
                        type="text"
                        value={formState.exhibition}
                        onChange={(e) => setFormState({ ...formState, exhibition: e.target.value })}
                        placeholder="مثلاً: نمایشگاه صنعت ساختمان"
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 focus:border-[#ffc808] outline-none text-sm text-white placeholder:text-zinc-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1.5">
                        متراژ حدودی غرفه (مترمربع)
                      </label>
                      <input
                        type="text"
                        value={formState.area}
                        onChange={(e) => setFormState({ ...formState, area: e.target.value })}
                        placeholder="مثلاً: ۴۸ مترمربع"
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 focus:border-[#ffc808] outline-none text-sm text-white placeholder:text-zinc-500"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-2xl bg-[#ffc808] hover:bg-[#ffd235] text-[#0b0b0e] font-black text-sm sm:text-base shadow-gold flex items-center justify-center gap-2 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>ثبت درخواست مشاوره و استعلام قیمت</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050507] border-t border-white/10 pt-12 pb-24 md:pb-10 text-zinc-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-[#ffc808] text-[#0b0b0e] font-black flex items-center justify-center">
              T
            </span>
            <span className="text-white font-extrabold">تمی اکسپو | ترسیم گران معماری یکتا</span>
          </div>
          <p className="text-center">
            دارای گرید غرفه‌سازی نمایشگاه بین‌المللی تهران · طراحی، ساخت و اجرای غرفه در ایران و خارج از کشور
          </p>
        </div>
      </footer>

      {/* Mobile Floating Glass Action Bar */}
      <div className="fixed bottom-3 inset-x-3 z-40 md:hidden">
        <div className="glass-box rounded-2xl p-2 flex items-center gap-2">
          <a
            href="#contact"
            className="flex-1 py-3 px-3 rounded-xl bg-[#ffc808] text-[#0b0b0e] font-black text-xs text-center shadow-gold"
          >
            دریافت مشاوره و استعلام قیمت
          </a>
          <a
            href="tel:09124792180"
            className="py-3 px-4 rounded-xl bg-white/10 border border-white/15 text-white font-bold text-xs flex items-center gap-1.5"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#ffc808]" />
            <span>تماس فوری</span>
          </a>
        </div>
      </div>
    </>
  );
};

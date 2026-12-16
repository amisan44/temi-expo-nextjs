"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PhoneCall,
  Menu,
  X,
  ArrowUpLeft,
  Compass,
} from 'lucide-react';
import {
  DEFAULT_NAV_MENUS,
  DEFAULT_SITE_SETTINGS,
  NavMenuItemDTO,
  SiteSettingsDTO,
  toPersianDigits,
} from '@/lib/types';

interface NavbarProps {
  settings?: SiteSettingsDTO;
  menus?: NavMenuItemDTO[];
}

export const Navbar: React.FC<NavbarProps> = ({ settings, menus }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const site = settings || DEFAULT_SITE_SETTINGS;
  const navLinks: NavMenuItemDTO[] =
    menus && menus.length > 0
      ? menus
      : DEFAULT_NAV_MENUS.map((m, idx) => ({ id: idx + 1, ...m }));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -36, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-2.5' : 'py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-box rounded-2xl sm:rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between">
            {/* Brand Logo (از تنظیمات دیتابیس یا لوگوی پیش‌فرض برداری) */}
            <a href="#hero" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#141418] border border-[#ffc808]/45 flex items-center justify-center overflow-hidden shadow-lg group-hover:scale-105 transition-transform">
                {site.logoUrl ? (
                  <img
                    src={site.logoUrl}
                    alt={site.brandName}
                    className="w-full h-full object-contain p-1"
                  />
                ) : (
                  <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
                    <path d="M6 10.5L18 5L30 10.5L18 16L6 10.5Z" fill="#ffc808" />
                    <path d="M14.5 16.5L18 18V31L14.5 29V16.5Z" fill="#ffffff" />
                    <path d="M21.5 16.5L18 18V31L21.5 29V16.5Z" fill="#ffc808" fillOpacity="0.82" />
                  </svg>
                )}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-base sm:text-lg font-black text-white tracking-tight">
                    {site.brandName}
                  </span>
                  <span className="text-[10px] font-extrabold tracking-widest uppercase px-2 py-0.5 rounded-md bg-[#ffc808]/15 text-[#ffc808] border border-[#ffc808]/40">
                    {site.brandEn}
                  </span>
                </div>
                <span className="text-[11px] text-zinc-400 hidden sm:block font-medium">
                  {site.brandTagline}
                </span>
              </div>
            </a>

            {/* Desktop Nav (پویا از جدول nav_menus دیتابیس) */}
            <nav aria-label="منوی اصلی" className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.openInNewTab ? '_blank' : undefined}
                  rel={link.openInNewTab ? 'noopener noreferrer' : undefined}
                  className="px-3 py-2 rounded-full text-xs xl:text-sm font-semibold text-zinc-300 hover:text-[#ffc808] hover:bg-white/[0.05] transition-all"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop Action Buttons */}
            <div className="hidden md:flex items-center gap-2.5">
              <a
                href={`tel:${site.officePhone1}`}
                dir="ltr"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold text-zinc-200 glass-pill-dark hover:border-[#ffc808]/50 transition-all"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#ffc808]" />
                <span>{toPersianDigits(site.officePhone1)}</span>
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-black bg-[#ffc808] text-[#0b0b0e] shadow-gold hover:bg-[#ffd235] transition-all"
              >
                <span>دریافت مشاوره و استعلام قیمت</span>
                <ArrowUpLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Mobile Menu Controls */}
            <div className="flex items-center gap-2 md:hidden">
              <a
                href="#contact"
                className="px-3 py-1.5 rounded-xl text-xs font-black bg-[#ffc808] text-[#0b0b0e]"
              >
                استعلام قیمت
              </a>
              <button
                type="button"
                aria-label="منوی موبایل"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-10 h-10 rounded-xl glass-pill-dark flex items-center justify-center text-white"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Glass Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-4 top-20 z-40 md:hidden glass-box rounded-3xl p-5"
          >
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.openInNewTab ? '_blank' : undefined}
                  rel={link.openInNewTab ? 'noopener noreferrer' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/[0.06] text-zinc-100 font-bold text-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-[#ffc808]">
                      <Compass className="w-4 h-4" />
                    </span>
                    <span>{link.label}</span>
                  </div>
                  <ArrowUpLeft className="w-4 h-4 text-zinc-400" />
                </a>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-1 gap-2.5">
              <a
                href={`tel:${site.salesPhone1}`}
                className="w-full py-3 px-4 rounded-2xl glass-pill-dark text-white font-bold text-sm flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-[#ffc808]" />
                <span>تماس مستقیم فروش: {toPersianDigits(site.salesPhone1)}</span>
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 px-4 rounded-2xl bg-[#ffc808] text-[#0b0b0e] font-black text-sm flex items-center justify-center gap-2 shadow-gold"
              >
                <span>دریافت مشاوره و استعلام قیمت</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
